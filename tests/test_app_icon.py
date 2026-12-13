"""The installed app icon must be Farida, at every Android density and in the browser."""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
RES = ROOT / "android" / "app" / "src" / "main" / "res"

LAUNCHER_SIZES = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
FOREGROUND_SIZES = {"mdpi": 108, "hdpi": 162, "xhdpi": 216, "xxhdpi": 324, "xxxhdpi": 432}


def test_browser_icon_is_farida_png():
    assert (ROOT / "public" / "favicon.png").is_file()
    assert not (ROOT / "public" / "favicon.ico").exists()
    head = (ROOT / "index.html").read_text(encoding="utf-8")
    assert '/favicon.png' in head
    assert '/favicon.ico' not in head


def test_android_launcher_icons_are_farida_sized():
    for density, size in LAUNCHER_SIZES.items():
        for name in ("ic_launcher.png", "ic_launcher_round.png"):
            path = RES / f"mipmap-{density}" / name
            assert path.is_file(), path
            assert Image.open(path).size == (size, size), (density, name)


def test_android_adaptive_foreground_is_farida_sized():
    for density, size in FOREGROUND_SIZES.items():
        path = RES / f"mipmap-{density}" / "ic_launcher_foreground.png"
        assert path.is_file(), path
        image = Image.open(path)
        assert image.size == (size, size), (density, image.size)
        assert image.mode == "RGBA"


def test_android_icon_background_is_farida_turquoise():
    values = (RES / "values" / "ic_launcher_background.xml").read_text(encoding="utf-8")
    assert "#14A296" in values


def test_launcher_icon_shows_farida_not_the_default_mark():
    image = Image.open(RES / "mipmap-xxxhdpi" / "ic_launcher.png").convert("RGB")
    corners = [image.getpixel(p) for p in ((4, 4), (187, 4), (4, 187), (187, 187))]
    # turquoise gradient corners, never the white default launcher background
    for r, g, b in corners:
        assert g > r and b > r, (r, g, b)
