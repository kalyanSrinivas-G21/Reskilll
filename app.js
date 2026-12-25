/* ==========================================================================
   Reskilll Certificate Verification & QR Recognition Engine
   Recognizes QR Unique IDs (RSK-2026-ML-001 / 002), certificate Student IDs
   (VFMQ-13BP-45BN / EKQL-07R1-FFXU), hash fragments, or path aliases.
   Triggers a lightweight completion confetti burst on valid load.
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
      qrPath: "/qr-kalyan.png",
      aliases: ["kalyan", "kalyansrinivas", "gurugubelli", "001", "1", "vfmq13bp45bn"],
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
      qrPath: "/qr-yesubabu.png",
      aliases: ["yesubabu", "veramalla", "002", "2", "ekql07r1ffxu"],
    },
  });

  const DEFAULT_ID = "RSK-2026-ML-001";

  function resolveRecord(rawInput) {
    if (!rawInput) return null;
    const normalized = String(rawInput).trim().toUpperCase();
    if (!normalized) return null;

    if (Object.prototype.hasOwnProperty.call(RECORDS, normalized)) {
      return RECORDS[normalized];
    }

    const compact = normalized.toLowerCase().replace(/[^a-z0-9]/g, "");
    for (const record of Object.values(RECORDS)) {
      if (record.id.toLowerCase().replace(/[^a-z0-9]/g, "") === compact) return record;
      if (record.studentId.toLowerCase().replace(/[^a-z0-9]/g, "") === compact) return record;
      if (record.aliases.includes(compact)) return record;
    }
    return null;
  }

  function extractQueryIdentifier() {
    const params = new URLSearchParams(window.location.search);
    const paramVal = params.get("id") || params.get("cert") || params.get("user") || params.get("uid");
    if (paramVal) return paramVal;

    const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, "").split("/").pop();
    if (pathSlug && pathSlug !== "index.html" && pathSlug !== "verify.html" && pathSlug !== "verify" && resolveRecord(pathSlug)) {
      return pathSlug;
    }

    const hashSlug = window.location.hash.replace(/^#\/?/, "");
    if (hashSlug && resolveRecord(hashSlug)) {
      return hashSlug;
    }

    return null;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function renderRecord(record, options) {
    const opts = options || {};
    document.title = `${record.fullName} — Reskilll Certificate Verification`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `Verified Reskilll internship certificate for ${record.fullName} (${record.project}, ${record.domain}, ${record.period}, Student ID: ${record.studentId}).`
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
      certImg.alt = `Internship completion certificate for ${record.fullName} — ${record.project} under ${record.domain}, ${record.period} (Student ID: ${record.studentId})`;
    }

    document.querySelectorAll("[data-download-cert]").forEach((anchor) => {
      anchor.setAttribute("href", record.certificatePath);
      anchor.setAttribute("download", record.downloadName);
    });

    document.querySelectorAll("[data-qr-card]").forEach((card) => {
      card.classList.toggle("is-active", card.getAttribute("data-qr-card") === record.id);
    });

    const input = document.getElementById("id-input");
    if (input && !opts.preserveInput) {
      input.value = record.id;
    }

    const banner = document.getElementById("not-found-banner");
    if (banner && !opts.keepAlert) {
      banner.hidden = true;
    }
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
     Initial Boot & Interactive ID Lookup
     ------------------------------------------------------------------------ */
  const rawQuery = extractQueryIdentifier();
  const matched = rawQuery ? resolveRecord(rawQuery) : null;

  if (rawQuery && !matched) {
    renderRecord(RECORDS[DEFAULT_ID], { preserveInput: true, keepAlert: true });
    const banner = document.getElementById("not-found-banner");
    const bannerText = document.getElementById("not-found-text");
    if (banner && bannerText) {
      bannerText.textContent = `"${rawQuery}" was not found. Showing the default record instead.`;
      banner.hidden = false;
    }
  } else {
    renderRecord(matched || RECORDS[DEFAULT_ID]);
    launchCelebration();
  }

  const form = document.getElementById("id-lookup-form");
  const input = document.getElementById("id-input");
  const feedback = document.getElementById("lookup-feedback");

  if (form && input && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = input.value.trim();
      const found = resolveRecord(query);

      if (!found) {
        feedback.textContent = `No record found for "${query || "empty ID"}". Try RSK-2026-ML-001, RSK-2026-ML-002, VFMQ-13BP-45BN, or EKQL-07R1-FFXU.`;
        feedback.classList.add("is-error");
        feedback.hidden = false;
        return;
      }

      feedback.textContent = `Verified ${found.id} (${found.studentId}) — showing ${found.fullName}.`;
      feedback.classList.remove("is-error");
      feedback.hidden = false;

      window.history.replaceState({}, "", `/verify.html?id=${encodeURIComponent(found.id)}`);
      renderRecord(found);
      window.scrollTo({ top: 0, behavior: "smooth" });
      launchCelebration();
    });
  }
})();
