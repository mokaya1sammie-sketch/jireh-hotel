from pathlib import Path
import sys
import qrcode
from qrcode.image.svg import SvgPathImage

LIVE_URL = "https://mokaya1sammie-sketch.github.io/jireh-hotel/"

OUTPUT_DIR = Path(__file__).resolve().parent.parent / "assets"
PNG_PATH = OUTPUT_DIR / "jireh-hotel-qr.png"
SVG_PATH = OUTPUT_DIR / "jireh-hotel-qr.svg"


def build_qr_codes(target_url: str) -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    # High-resolution PNG (~1200x1200 px) in Jireh Hotel forest green on white
    qr_png = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=32,
        border=4,
    )
    qr_png.add_data(target_url)
    qr_png.make(fit=True)

    img = qr_png.make_image(fill_color="#153628", back_color="#FFFFFF")
    img.save(PNG_PATH)

    # Vector SVG for large counter signs, posters, or drive-thru boards
    qr_svg = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=4,
        image_factory=SvgPathImage,
    )
    qr_svg.add_data(target_url)
    qr_svg.make(fit=True)

    svg_img = qr_svg.make_image()
    svg_img.save(SVG_PATH)

    print(f"Target URL : {target_url}")
    print(f"Saved PNG  : {PNG_PATH}")
    print(f"Saved SVG  : {SVG_PATH}")


if __name__ == "__main__":
    url = sys.argv[1].strip() if len(sys.argv) > 1 else LIVE_URL
    build_qr_codes(url)