/* ==========================================================================
   Reskilll Certificate Verification & QR Recognition Engine
   Accesses a single verified certificate ONLY when a valid QR Unique ID or
   exact certificate Student ID is supplied via the scanned QR URL.
   Does NOT expose other students, default certificates, or example IDs.
   ========================================================================== */

(function () {
  "use strict";

  const RECORDS = Object.freeze({
    "RSK-2026-ML-001": {
      id: "RSK-2026-ML-001",
      studentId: "VFMQ-13BP-45BN",
      nameLine1: "Gurugubelli",
      nameLine2: "Kalyan Srinivas",
      fullName: "Gurugubelli Kalyan Srinivas",
      domain: "Machine Learning",
      domainCode: "ML",
      project: "Product Recommendation System",
      duration: "4-Week Program · Supported by vivo & AICTE",
      period: "November to December 2026",
      periodShort: "Nov – Dec 2026",
      status: "Completed",
      certificatePath: "/assets/kalyan-certificate.png",
      downloadName: "kalyan-certificate.png",
    },
    "RSK-2026-ML-002": {
      id: "RSK-2026-ML-002",
      studentId: "EKQL-07R1-FFXU",
      nameLine1: "Veramalla",
      nameLine2: "Yesubabu",
      fullName: "Veramalla Yesubabu",
      domain: "Machine Learning",
      domainCode: "ML",
      project: "Product Recommendation System",
      duration: "4-Week Program · Supported by vivo & AICTE",
      period: "November to December 2026",
      periodShort: "Nov – Dec 2026",
      status: "Completed",
      certificatePath: "/assets/yesubabu-certificate.png",
      downloadName: "yesubabu-certificate.png",
    },
  });

  function resolveRecord(rawInput) {
    if (!rawInput) return null;
    const compact = String(rawInput).trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!compact) return null;

    for (const record of Object.values(RECORDS)) {
      if (record.id.replace(/[^A-Z0-9]/g, "") === compact) return record;
      if (record.studentId.replace(/[^A-Z0-9]/g, "") === compact) return record;
    }
    return null;
  }

  function extractQueryIdentifier() {
    const params = new URLSearchParams(window.location.search);
    const paramVal = params.get("id") || params.get("cert") || params.get("uid") || params.get("user");
    if (paramVal) return paramVal;

    const hashVal = window.location.hash.replace(/^#\/?/, "");
    if (hashVal && resolveRecord(hashVal)) {
      return hashVal;
    }

    const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, "").split("/").pop();
    if (pathSlug && pathSlug !== "index.html" && pathSlug !== "verify.html" && pathSlug !== "verify" && resolveRecord(pathSlug)) {
      return pathSlug;
    }

    return null;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function showLockedState(hasInvalidParam) {
    const locked = document.getElementById("locked-state");
    const verified = document.getElementById("verified-content");
    const lockedMsg = document.getElementById("locked-message");
    const certImg = document.getElementById("certificate-image");

    if (verified) verified.hidden = true;
    if (locked) locked.hidden = false;
    if (certImg) certImg.removeAttribute("src");

    if (lockedMsg && hasInvalidParam) {
      lockedMsg.textContent =
        "The QR code link could not be verified. Please scan an official QR code issued on the certificate.";
    }

    document.title = "Reskilll — QR Verification Required";
  }

  function renderRecord(record) {
    const locked = document.getElementById("locked-state");
    const verified = document.getElementById("verified-content");
    if (locked) locked.hidden = true;
    if (verified) verified.hidden = false;

    const navDetails = document.getElementById("nav-details");
    const navCert = document.getElementById("nav-certificate");
    const headerDownload = document.getElementById("header-download-btn");
    const headerHome = document.getElementById("header-home-btn");
    const footerCert = document.getElementById("footer-cert-link");

    if (navDetails) navDetails.hidden = false;
    if (navCert) navCert.hidden = false;
    if (headerDownload) headerDownload.hidden = false;
    if (headerHome) headerHome.hidden = true;
    if (footerCert) footerCert.hidden = false;

    document.title = `${record.fullName} — Reskilll Certificate Verification`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `Verified Reskilll internship certificate for ${record.fullName}.`
      );
    }

    setText("corner-domain", `DOMAIN // ${record.domainCode}`);
    setText("corner-id", `ID // ${record.id}`);
    setText("hero-status-text", record.status);
    setText("name-line-1", record.nameLine1);
    setText("name-line-2", record.nameLine2);
    setText("tagline-domain", record.domain);
    setText("tagline-project", record.project);
    setText("tagline-period", record.periodShort);
    setText("hero-period-short", record.periodShort);
    setText("hero-unique-id", record.id);

    setText("detail-domain", record.domain);
    setText("detail-project", record.project);
    setText("detail-period", record.period);
    setText("detail-duration", record.duration);
    setText("detail-id", record.id);
    setText("detail-student-id", `Student ID: ${record.studentId}`);
    setText("detail-status", record.status);

    setText("cert-file-label", record.certificatePath.replace(/^\//, ""));
    setText("cert-chrome-status", `${record.status} · ${record.id}`);
    setText("cert-caption", `${record.fullName} · ${record.project} · ${record.period}`);

    const certImg = document.getElementById("certificate-image");
    if (certImg) {
      certImg.src = record.certificatePath;
      certImg.alt = `Internship completion certificate for ${record.fullName} — ${record.project} under ${record.domain}, ${record.period}`;
    }

    document.querySelectorAll("[data-download-cert]").forEach((anchor) => {
      anchor.setAttribute("href", record.certificatePath);
      anchor.setAttribute("download", record.downloadName);
    });
  }

  /* ------------------------------------------------------------------------
     Lightweight Celebration Confetti Burst (small popping color papers)
     ------------------------------------------------------------------------ */
  function launchCelebration() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const canvas = document.getElementById("confetti-canvas");
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = [
      "#f0b31c",
      "#16a34a",
      "#111111",
      "#2563eb",
      "#f97316",
      "#fef08a",
    ];

    const width = window.innerWidth;
    const height = window.innerHeight;
    const count = width < 600 ? 52 : 84;
    const pieces = [];

    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      const originX = fromLeft ? width * (0.18 + Math.random() * 0.22) : width * (0.6 + Math.random() * 0.22);
      const originY = height * (0.28 + Math.random() * 0.14);
      const angle = (fromLeft ? -1 : 1) * (0.15 + Math.random() * 0.65) - Math.PI / 2;
      const speed = 5.5 + Math.random() * 8.5;

      pieces.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed * (0.9 + Math.random() * 0.5),
        vy: Math.sin(angle) * speed - 1.5,
        w: 6 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        tilt: Math.random() * Math.PI,
        vTilt: 0.08 + Math.random() * 0.1,
        gravity: 0.16 + Math.random() * 0.07,
        drag: 0.985,
      });
    }

    const startTime = performance.now();
    const duration = 2800;

    function tick(now) {
      const elapsed = now - startTime;
      const fadeProgress = elapsed > 1800 ? Math.min(1, (elapsed - 1800) / (duration - 1800)) : 0;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const p of pieces) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        p.tilt += p.vTilt;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.tilt));
        ctx.globalAlpha = 1 - fadeProgress;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (elapsed < duration) {
        window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    window.requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     Boot: strictly require a valid QR UID or exact Student ID
     ------------------------------------------------------------------------ */
  const rawQuery = extractQueryIdentifier();
  const matched = rawQuery ? resolveRecord(rawQuery) : null;

  if (!matched) {
    showLockedState(Boolean(rawQuery));
    return;
  }

  renderRecord(matched);
  launchCelebration();
})();
