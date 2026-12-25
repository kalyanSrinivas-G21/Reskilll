# Reskilll — Internship Portal & Certificate Verification

Two-page static web app sharing a cohesive high-contrast industrial-editorial design (`#fafaf7` warm paper, `#f0b31c` amber gold, `#000000` ink, `Anton` / `Chakra Petch` / `Inter Tight` / `JetBrains Mono`):

1. **Home Page (`index.html`)** — Generalized internship overview covering available domains, 4-week cohort periods/format, 4-step application roadmap, selection criteria, FAQ accordion, and certificate lookup form.
2. **Certificate Verification Page (`verify.html`)** — Opens automatically when either QR code is scanned (`/?id=...` redirects straight to `verify.html?id=...`) or when a Unique ID / Student ID is entered. Displays the matching student's details, full-resolution actual certificate with `Download Image`, dual QR reference cards, and a subtle completion confetti burst.

## Verified Records

| # | Student Name | QR Unique ID | Certificate Student ID | Project / Domain | Period | Certificate File | QR Code |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Gurugubelli Kalyan Srinivas | `RSK-2026-ML-001` | `VFMQ-13BP-45BN` | Product Recommendation System (Machine Learning) | Nov – Dec 2026 (4 Weeks) | `assets/kalyan-certificate.png` | `qr-kalyan.png` |
| 2 | Veramalla Yesubabu | `RSK-2026-ML-002` | `EKQL-07R1-FFXU` | Product Recommendation System (Machine Learning) | Nov – Dec 2026 (4 Weeks) | `assets/yesubabu-certificate.png` | `qr-yesubabu.png` |

## Project Structure

```text
/
  index.html                  # Page 1: Generalized Internship Home Page
  verify.html                 # Page 2: Certificate Verification Page
  styles.css                  # Shared design system for both pages
  app.js                      # QR/ID recognition + completion confetti
  vercel.json                 # Clean route rewrites (/verify, /kalyan, /yesubabu)
  assets/
    kalyan-certificate.png    # Actual certificate image
    yesubabu-certificate.png  # Actual certificate image
  qr-kalyan.png               # Encodes https://reskilll.vercel.app/?id=RSK-2026-ML-001
  qr-yesubabu.png             # Encodes https://reskilll.vercel.app/?id=RSK-2026-ML-002
  README.md
```

## How QR Routing Works

- `qr-kalyan.png` → `https://reskilll.vercel.app/?id=RSK-2026-ML-001` → redirects instantly to `/verify.html?id=RSK-2026-ML-001`
- `qr-yesubabu.png` → `https://reskilll.vercel.app/?id=RSK-2026-ML-002` → redirects instantly to `/verify.html?id=RSK-2026-ML-002`
- Visiting `https://reskilll.vercel.app/` with no `?id=` opens the generalized **Home Page**.
- Both the QR Unique IDs (`RSK-2026-ML-001` / `002`) and the certificate Student IDs (`VFMQ-13BP-45BN` / `EKQL-07R1-FFXU`) are accepted in the verification lookup forms.
