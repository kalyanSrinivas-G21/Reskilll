# Reskilll — Internship Portal & QR Certificate Verification

Two-page static website sharing the same high-contrast industrial-editorial design (`#fafaf7` warm paper, `#f0b31c` amber gold, `#000000` ink):

1. **Home Page (`index.html`)** — Generalized internship overview covering available domains, 4-week cohort structure, steps to apply, selection process, and FAQ. Contains **no** direct links, forms, or example IDs exposing any individual certificate.
2. **Certificate Verification Page (`verify.html`)** — Accessible strictly via a valid issued QR code (`/?id=...` redirects straight to `/verify.html?id=...`). Opening `/verify.html` without a valid ID displays a **QR Access Only** locked screen and loads no certificate image. Valid scans display only that single student's verified details, uncropped certificate, `Download Image`, and a subtle completion confetti burst.

## Verified Records

| # | Student Name | ID | Certificate File | QR Code | Encoded URL |
| --- | --- | --- | --- | --- | --- |
| 1 | GURUGUBELLI KALYAN SRINIVAS | `VFMQ-13BP-45BN` | `assets/kalyan-certificate.png` | `qr-kalyan.png` | `https://reskilll.vercel.app/?id=VFMQ-13BP-45BN` |
| 2 | VEERAMALLA YESUBABU | `EKQL-07R1-FFXU` | `assets/yesubabu-certificate.png` | `qr-yesubabu.png` | `https://reskilll.vercel.app/?id=EKQL-07R1-FFXU` |

## Security Note

Because this project is deployed as a static frontend on Vercel with no backend database, removing UI links and locking `verify.html` prevents casual browsing, enumeration, and cross-student exposure, while keeping the site zero-backend. For cryptographic or server-enforced access control in the future, move record lookup and signed certificate URLs behind a backend API / serverless function.
