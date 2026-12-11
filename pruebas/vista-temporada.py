"""Vista previa de las temporadas y del panel /admin (capturas, sin servidor y sin tocar Firebase).
Uso: python3 pruebas/vista-temporada.py <carpeta_salida>
- Cada temporada se ve con ?temporada=<tema> (no lee ni guarda nada).
- El panel se prueba con un Firebase simulado (usuario administrador ficticio)."""
import asyncio, mimetypes, pathlib, sys, urllib.parse
from playwright.async_api import async_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SALIDA = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "vista")
SALIDA.mkdir(parents=True, exist_ok=True)
BASE = "http://sitio.local/"
GUARDADO = []

FALSO = {
    "firebase-app.js": "export const initializeApp = c => ({ c });",
    "firebase-auth.js": """export const getAuth = () => ({ currentUser: { uid: "jose" } });
export const signInWithEmailAndPassword = async () => {};
export const signOut = async () => {};
export const onAuthStateChanged = (a, cb) => setTimeout(() => cb({ uid: "jose" }), 50);""",
    "firebase-firestore.js": """export const getFirestore = () => ({});
export const doc = (db, ...p) => p.join("/");
export const serverTimestamp = () => "ahora";
export const getDoc = async r => r.startsWith("admins") ? { exists: () => true, data: () => ({}) }
  : { exists: () => true, data: () => ({ modo: "auto", manual: "", mensajes: {} }) };
export const setDoc = async (r, d) => { window.__guardado = d; };""",
}


async def servir(route):
    url = urllib.parse.urlparse(route.request.url)
    if url.netloc == "www.gstatic.com":
        nombre = url.path.rsplit("/", 1)[-1]
        return await route.fulfill(status=200, content_type="text/javascript", body=FALSO.get(nombre, ""))
    if url.netloc != "sitio.local":
        return await route.abort()          # Firestore real, mapas, etc.: bloqueados en la vista previa
    ruta = RAIZ / (url.path.lstrip("/") or "index.html")
    if ruta.is_dir():
        ruta = ruta / "index.html"
    if not ruta.exists():
        return await route.fulfill(status=404, body="")
    tipo = "text/javascript" if ruta.suffix in (".js", ".mjs") else (mimetypes.guess_type(str(ruta))[0] or "application/octet-stream")
    await route.fulfill(status=200, body=ruta.read_bytes(), content_type=tipo)


async def captura(nav, pagina, nombre, vp, escala=1, alto=None, accion=None):
    ctx = await nav.new_context(viewport=vp, device_scale_factor=escala)
    await ctx.route("**/*", servir)
    pg = await ctx.new_page()
    errores = []
    pg.on("pageerror", lambda e: errores.append(str(e)))
    await pg.goto(BASE + pagina)
    await pg.wait_for_timeout(2500)
    if accion:
        await accion(pg)
    clip = {"x": 0, "y": 0, "width": vp["width"], "height": alto} if alto else None
    await pg.screenshot(path=str(SALIDA / f"{nombre}.png"), clip=clip, full_page=bool(alto and alto > vp["height"]))
    print(nombre, "| errores JS:", errores or "ninguno")
    await ctx.close()


async def main():
    async with async_playwright() as p:
        nav = await p.chromium.launch()
        compu, cel = {"width": 1366, "height": 768}, {"width": 390, "height": 844}
        for tema in ["navidad", "amor", "madres", "independencia", "nino"]:
            await captura(nav, f"index.html?temporada={tema}", f"tema-{tema}-compu", compu, alto=260)
        await captura(nav, "delicias-vivi/index.html?temporada=nino", "tema-nino-vivi-celular", cel, 2, alto=520)

        async def guardar_manual(pg):
            await pg.click("input[name=modo][value=manual]")
            await pg.select_option("#manual", "amor")
            await pg.click("#guardar")
            await pg.wait_for_timeout(300)
            print("guardado:", await pg.evaluate("JSON.stringify(window.__guardado)"))
        await captura(nav, "admin/index.html", "panel-celular", cel, 2, alto=1500, accion=guardar_manual)
        await captura(nav, "admin/index.html", "panel-compu", {"width": 1366, "height": 900})
        await nav.close()

asyncio.run(main())
