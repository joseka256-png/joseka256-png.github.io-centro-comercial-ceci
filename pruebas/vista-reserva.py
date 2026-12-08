"""Vista previa del formulario de reserva del salón (capturas + mensaje de WhatsApp).
Sirve los archivos del repo desde disco con page.route (sin servidor). Uso: python3 pruebas/vista-reserva.py <carpeta_salida>"""
import asyncio, mimetypes, pathlib, sys, urllib.parse
from playwright.async_api import async_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SALIDA = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "vista")
SALIDA.mkdir(parents=True, exist_ok=True)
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
    tipo = mimetypes.guess_type(str(ruta))[0] or "application/octet-stream"
    if ruta.suffix in (".js", ".mjs"):
        tipo = "text/javascript"
    await route.fulfill(status=200, body=ruta.read_bytes(), content_type=tipo)


async def main():
    async with async_playwright() as p:
        nav = await p.chromium.launch()
        for nombre, vp in [("escritorio", {"width": 1366, "height": 900}), ("celular", {"width": 390, "height": 844})]:
            ctx = await nav.new_context(viewport=vp, device_scale_factor=2 if nombre == "celular" else 1)
            await ctx.route("**/*", servir)
            pg = await ctx.new_page()
            errores = []
            pg.on("pageerror", lambda e: errores.append(str(e)))
            await pg.goto(BASE + "index.html")
            await pg.wait_for_timeout(800)
            await pg.add_style_tag(content="*{transition:none!important;animation:none!important} header.barra,.wa-flotante{display:none!important}")
            await pg.evaluate("document.querySelectorAll('.aparecer').forEach(e => e.classList.add('visible'))")
            await (await pg.query_selector("#salon")).screenshot(path=str(SALIDA / f"salon-{nombre}.png"))

            await pg.click("#reserva button[type=submit]")
            print(nombre, "| aviso con formulario vacío:", await pg.inner_text("#reservaError"))

            f = "#reserva "
            await pg.fill(f + "[name=nombre]", "María Solano")
            await pg.fill(f + "[name=telefono]", "8888-8888")
            await pg.fill(f + "[name=fecha]", "2027-01-23")
            await pg.select_option(f + "[name=tipo]", "Otro")
            await pg.fill(f + "[name=tipoOtro]", "Graduación")
            await pg.fill(f + "[name=inicio]", "15:00")
            await pg.fill(f + "[name=fin]", "20:00")
            await pg.fill(f + "[name=personas]", "40")
            await pg.fill(f + "[name=ninos]", "15")
            await pg.click("text=Comida de Delicias Vivi")
            await pg.click("label.chip >> text=Decoración")
            await pg.fill(f + "[name=comentarios]", "Temática de unicornios, necesitamos llegar a las 2 p. m. a decorar.")
            await (await pg.query_selector("#reserva")).screenshot(path=str(SALIDA / f"formulario-lleno-{nombre}.png"))

            await pg.click("#reserva button[type=submit]")
            await pg.wait_for_timeout(800)
            url = WHATSAPP[-1]
            if nombre == "escritorio":
                print("Destino:", url.split("?")[0])
                print("Mensaje:\n" + urllib.parse.unquote(url.split("text=")[1]))
            print(nombre, "| errores JS:", errores or "ninguno")
            await ctx.close()
        await nav.close()

asyncio.run(main())
