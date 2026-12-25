# Internship Completion Showcase

Static internship completion page for **Gurugubelli Kalyan Srinivas** (Machine Learning, November to December 2026), built strictly with pure HTML5 and CSS3.

## Project Structure

```text
/
  index.html
  styles.css
  assets/
    internship-certificate.png
  qr-code.png          # Generated separately after Vercel deployment
  README.md
```

## 1. Replace the Placeholder Certificate Image

The repository includes a clearly labeled placeholder at `assets/internship-certificate.png`.

1. Replace `assets/internship-certificate.png` with your actual certificate image, keeping the exact filename `internship-certificate.png`.
2. Use a high-resolution PNG (recommended: at least `1600px` wide) so text remains legible on all screens and when downloaded.
3. If your certificate is a `.jpg` or `.webp` file instead of `.png`, update both `href` / `download` on the `<a class="download-btn">` element and `src` on the `<img class="certificate-image">` element in `index.html`.

## 2. Deploy the Static Site to Vercel

Because the site uses pure HTML5 and CSS3 with no build step or frameworks, deploy the project root directly:

### Option A: Vercel CLI

```bash
npm install -g vercel
vercel --prod
```

When prompted:
- **Set up and deploy?** `Y`
- **In which directory is your code located?** `./`
- **Want to modify these settings?** `N` (no build command or output directory override needed)

### Option B: Vercel Dashboard (Git)

1. Push this project to GitHub, GitLab, or Bitbucket.
2. Open the Vercel dashboard and select **Add New… → Project**.
3. Import your repository with **Framework Preset** set to `Other`, **Build Command** left empty, and **Output Directory** set to `.`.
4. Click **Deploy** and copy the resulting public production URL (e.g., `https://your-project.vercel.app`).

## 3. Generate `qr-code.png` (Separate from the Website)

Generate `qr-code.png` only **after** you have your final public Vercel URL. Keeping generation outside the website ensures `index.html` and `styles.css` remain 100% pure HTML and CSS.

Ensure Python (`qrcode` and `Pillow`) is available:

```bash
pip install "qrcode[pil]"
```

Run the following command from the project root, replacing `<FINAL_VERCEL_URL>` with your deployed `https://...` URL:

```bash
python -c "import qrcode; qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H, box_size=28, border=4); qr.add_data('<FINAL_VERCEL_URL>'); qr.make(fit=True); img = qr.make_image(fill_color='#0f172a', back_color='#ffffff'); img.save('qr-code.png')"
```

This creates a high-resolution (~1000×1000 px or larger depending on URL length), scannable `qr-code.png` with dark navy modules on a white background and a standard 4-module quiet zone.

### Replacing `qr-code.png` if the URL Changes

If you later attach a custom domain or redeploy under a new Vercel URL:
1. Re-run the same `python -c ...` command with the new URL—it overwrites `qr-code.png` in place.
2. Re-verify the updated image with your phone before sharing or printing.

## 4. Test the QR Code with a Phone

1. Open `qr-code.png` at full size on your monitor or print it on white paper.
2. Open your phone's default **Camera** app (iOS or Android) and point it at the QR code with even lighting and no glare.
3. Confirm the on-screen link preview matches your exact `https://...` Vercel URL, then tap it.
4. On the loaded page, verify that:
   - Your name, green **Completed** badge, period, domain, and certificate image render cleanly without horizontal scrolling or cropping.
   - Tapping **Download Image** downloads `internship-certificate.png`.
