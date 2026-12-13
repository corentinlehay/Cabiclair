"""Régénère les quatre affiches (public/img/*.webp) avec la scène de production.

Prérequis : `npm run dev -- --port 5179` lancé, puis `pip install playwright pillow`
et `python -m playwright install chromium`.
Usage : python tools/affiches.py
"""
import asyncio, base64, io
from playwright.async_api import async_playwright
from PIL import Image

AFFICHES = [
    # fichier, largeur, hauteur, densité, paramètres
    ("salle1-paysage", 1280, 800, 1.5, "p=0&o=landscape&tier=high&dpr=1.5"),
    ("salle2-paysage", 1280, 800, 1.5, "p=0.47&sp=1&o=landscape&tier=high&dpr=1.5"),
    ("salle1-portrait", 390, 844, 2, "p=0&o=portrait&tier=mid&dpr=2"),
    ("salle2-portrait", 390, 844, 2, "p=0.47&sp=1&o=portrait&tier=mid&dpr=2"),
]

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        for nom, w, h, d, q in AFFICHES:
            pg = await b.new_page(viewport={"width": w, "height": h}, device_scale_factor=d)
            await pg.goto(f"http://127.0.0.1:5179/tools/poster.html?{q}")
            await pg.wait_for_function("window.__ready === true", timeout=600000)
            url = await pg.evaluate("window.__shot()")
            img = Image.open(io.BytesIO(base64.b64decode(url.split(",")[1]))).convert("RGB")
            img.save(f"public/img/{nom}.webp", "WEBP", quality=88, method=6)
            print(nom, img.size)
            await pg.close()
        await b.close()

asyncio.run(main())
