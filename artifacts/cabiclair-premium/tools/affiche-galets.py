"""Régénère public/sculpture-depart.webp : la sculpture 3D dans son état de départ, fond transparent.

Lancer d'abord le serveur de dev :  PORT=5201 BASE_PATH=/ pnpm run dev
puis :  python tools/affiche-galets.py
"""
import asyncio, io
from playwright.async_api import async_playwright
from PIL import Image

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        pg = await b.new_page(viewport={"width": 520, "height": 520}, device_scale_factor=1.5)
        await pg.goto("http://127.0.0.1:5201/tools/affiche-galets.html")
        await pg.wait_for_function("window.__ready === true", timeout=120000)
        await pg.wait_for_timeout(500)
        png = await pg.locator("#root").screenshot(omit_background=True)
        img = Image.open(io.BytesIO(png)).convert("RGBA")
        img.save("public/sculpture-depart.webp", "WEBP", quality=86, method=6)
        print(img.size)
        await b.close()

asyncio.run(main())
