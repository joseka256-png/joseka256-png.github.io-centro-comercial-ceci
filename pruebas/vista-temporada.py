"""Vista previa de los adornos de temporada (capturas). Uso: python3 pruebas/vista-temporada.py <salida>"""

import asyncio, mimetypes, pathlib, sys, urllib.parse
from playwright.async_api import async_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SALIDA = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "vista")
SALIDA.mkdir(parents=True, exist_ok=True)
TEMA = {"v": None}
BASE = "http://sitio.local/"
WHATSAPP = []   # URLs de wa.me que el formulario intenta abrir (se bloquean, solo se leen)


async def servir(route):
    url = urllib.parse.urlparse(route.request.url)
    if url.netloc != "sitio.local":
        if url.netloc == "wa.me":
            WHATSAPP.append(route.request.url)
        return await route.abort()
    ruta = RAIZ / (url.path.lstrip("/") or "index.html")
    if ruta.is_dir():
        ruta = ruta / "index.html"
    if not ruta.exists():
        return await route.fulfill(status=404, body="")
    if TEMA["v"] is not None and ruta.name == "temporada-activa.js":
        return await route.fulfill(status=200, content_type="text/javascript", body=f'export const TEMPORADA = {{ activa: "{TEMA["v"][0]}", mensaje: "{TEMA["v"][1]}" }};')
    tipo = mimetypes.guess_type(str(ruta))[0] or "application/octet-stream"
    if ruta.suffix in (".js", ".mjs"):
        tipo = "text/javascript"
    await route.fulfill(status=200, body=ruta.read_bytes(), content_type=tipo)



async def main():
    async with async_playwright() as p:
        nav = await p.chromium.launch()
        casos = [("navidad", "¡Feliz Navidad les desea Ceci\'s! 🎄", "index.html", {"width":1366,"height":768}, 1),
                 ("navidad", "¡Feliz Navidad les desea Ceci\'s! 🎄", "delicias-vivi/index.html", {"width":390,"height":844}, 2),
                 ("amor", "¡Feliz Día del Amor y la Amistad! 💕", "index.html", {"width":390,"height":844}, 2)]
        for tema, msj, pagina, vp, esc in casos:
            TEMA["v"] = (tema, msj)
            ctx = await nav.new_context(viewport=vp, device_scale_factor=esc)
            await ctx.route("**/*", servir)
            pg = await ctx.new_page(); errores=[]
            pg.on("pageerror", lambda e: errores.append(str(e)))
            await pg.goto(BASE + pagina); await pg.wait_for_timeout(2500)
            nombre = f"{tema}-{pagina.split('/')[0].replace('index.html','inicio')}-{vp['width']}"
            await pg.screenshot(path=str(SALIDA / f"{nombre}.png"))
            print(nombre, "errores:", errores or "ninguno")
            await ctx.close()
        await nav.close()
asyncio.run(main())
