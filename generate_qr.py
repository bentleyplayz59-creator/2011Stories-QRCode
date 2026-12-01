from io import BytesIO
from pathlib import Path

import qrcode
import requests
from PIL import Image

TARGET_URL = "https://2011stories.com"
LOGO_URL = "https://assets.2011stories.com/logo.png"
OUTPUT_FILE = Path("qr-code.png")


def main():
    response = requests.get(LOGO_URL, timeout=30)
    response.raise_for_status()
    logo = Image.open(BytesIO(response.content)).convert("RGBA")

    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=18,
        border=4,
    )
    qr.add_data(TARGET_URL)
    qr.make(fit=True)
    image = qr.make_image(fill_color="#071629", back_color="white").convert("RGB")

    # A small white plate protects scan reliability beneath the centered logo.
    max_logo_size = int(image.width * 0.22)
    logo.thumbnail((max_logo_size, max_logo_size), Image.Resampling.LANCZOS)
    padding = max(12, int(image.width * 0.012))
    plate_size = max(logo.width, logo.height) + padding * 2
    plate = Image.new("RGBA", (plate_size, plate_size), (255, 255, 255, 255))
    plate.alpha_composite(logo, ((plate_size-logo.width)//2, (plate_size-logo.height)//2))
    image.paste(plate.convert("RGB"), ((image.width-plate_size)//2, (image.height-plate_size)//2))

    image.save(OUTPUT_FILE, format="PNG", optimize=True)
    print(f"Created {OUTPUT_FILE.resolve()} for {TARGET_URL}")
    print(f"Logo source: {LOGO_URL}")


if __name__ == "__main__":
    main()
