# 2011Stories QR Code

Generates a branded QR code for **https://2011stories.com** with the official logo from **https://assets.2011stories.com/logo.png** centered in the code.

## Download
Every successful GitHub Actions run uploads `2011stories-qr-code` as an artifact containing `qr-code.png`.

## Run locally
```bash
python -m pip install -r requirements.txt
python generate_qr.py
```

The workflow runs on pushes to `main` and can also be started manually from the Actions tab.
