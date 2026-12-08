(function () {
  "use strict";

  const STORAGE_KEY = "ghoits_portfolio_custom_data_v4";
  const THEME_KEY = "ghoits_portfolio_theme_v1";
  const DEFAULT_DATA = cloneData(window.PORTFOLIO_DATA);
  let stateData = loadInitialData();
  let activeCertFilter = "all";

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitialData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...cloneData(DEFAULT_DATA),
          ...parsed,
          profile: { ...DEFAULT_DATA.profile, ...(parsed.profile || {}) }
        };
      }
    } catch (err) {
      console.warn("Gagal memuat data tersimpan:", err);
    }
    return cloneData(DEFAULT_DATA);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    const clean = String(name || "AQ")
      .replace(/\[.*?\]/g, "")
      .trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase() || "AQ";
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : ""), obj);
  }

  function applyTheme(theme) {
    const isLight = theme === "light";
    if (isLight) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light") {
      applyTheme("light");
    }
  }

  function renderBindings() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      const val = getNested(stateData, key);
      if (val !== undefined && val !== null) {
        el.textContent = val;
      }
    });

    const initials = getInitials(stateData.profile.fullName || stateData.profile.name);
    const brandAvatar = document.getElementById("brandAvatar");
    const cardMonogram = document.getElementById("cardMonogram");
    if (brandAvatar) brandAvatar.textContent = initials;
    if (cardMonogram) cardMonogram.textContent = initials;

    document.title = `${stateData.profile.fullName || stateData.profile.name} — Portofolio & Resume ${stateData.profile.role}`;
  }

  function renderHeroSpec() {
    const p = stateData.profile;
    const list = document.getElementById("heroSpecList");
    if (!list) return;

    const waDigits = p.whatsapp.replace(/\D/g, "");
    const rows = [
      { label: "Domisili", value: escapeHtml(p.location) },
      ...(p.address ? [{ label: "Alamat", value: escapeHtml(p.address) }] : []),
      { label: "Preferensi", value: escapeHtml(p.workPreference) },
      { label: "Bahasa", value: escapeHtml(p.languages) },
      {
        label: "Email",
        value: `<a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>`
      },
      {
        label: "Telepon / WA",
        value: `<a href="https://wa.me/${escapeHtml(waDigits)}" target="_blank" rel="noopener">${escapeHtml(p.phone)}</a>`
      }
    ];

    if (p.linkedin) {
      rows.push({
        label: "LinkedIn",
        value: `<a href="https://${escapeHtml(p.linkedin.replace(/^https?:\/\//, ""))}" target="_blank" rel="noopener">${escapeHtml(p.linkedin)}</a>`
      });
    }

    list.innerHTML = rows
      .map(
        (row) => `
      <div class="spec-row">
        <dt>${row.label}</dt>
        <dd>${row.value}</dd>
      </div>`
      )
      .join("");
  }

  const HIGHLIGHT_ICONS = [
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
  ];

  const SKILL_ICONS = [
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`
  ];

  function renderMetrics() {
    const el = document.getElementById("metricsStrip");
    if (!el) return;
    el.innerHTML = stateData.metrics
      .map(
        (m, idx) => `
      <div class="highlight-card">
        <div class="highlight-icon" aria-hidden="true">${HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length]}</div>
        <div>
          <div class="highlight-label">${escapeHtml(m.label)}</div>
          <div class="highlight-value">${escapeHtml(m.value)}</div>
          ${m.detail ? `<p class="highlight-detail">${escapeHtml(m.detail)}</p>` : ""}
        </div>
      </div>`
      )
      .join("");
  }

  function renderSkills() {
    const el = document.getElementById("skillsGrid");
    if (!el) return;
    el.innerHTML = stateData.skills
      .map(
        (group, idx) => `
      <article class="skill-card">
        <div class="skill-top">
          <div class="skill-head-left">
            <span class="skill-icon-box" aria-hidden="true">${SKILL_ICONS[idx % SKILL_ICONS.length]}</span>
            <h3 class="skill-cat">${escapeHtml(group.category)}</h3>
          </div>
          <span class="skill-num">${escapeHtml(group.index)}</span>
        </div>
        <ul class="skill-list">
          ${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function renderExperience() {
    const el = document.getElementById("experienceList");
    if (!el) return;
    el.innerHTML = stateData.experience
      .map(
        (exp) => `
      <article class="timeline-card">
        <div class="timeline-meta">
          <span class="timeline-period">${escapeHtml(exp.period)}</span>
          <span class="timeline-loc">${escapeHtml(exp.location)}</span>
        </div>
        <div>
          <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
          <p class="timeline-company">${escapeHtml(exp.company)}</p>
          <ul class="timeline-bullets">
            ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>
      </article>`
      )
      .join("");
  }

  function renderProjectPreview(proj) {
    if (proj.previewType === "dashboard") {
      return `
        <div class="project-preview" aria-hidden="true">
          <div class="pv-dash-row">
            <div class="pv-stat">
              <div class="pv-stat-k">Mode</div>
              <div class="pv-stat-v">Offline</div>
            </div>
            <div class="pv-stat">
              <div class="pv-stat-k">Output</div>
              <div class="pv-stat-v">QR + PNG</div>
            </div>
            <div class="pv-stat">
              <div class="pv-stat-k">Backup</div>
              <div class="pv-stat-v">JSON DB</div>
            </div>
          </div>
        </div>`;
    }
    if (proj.previewType === "clock") {
      return `
        <div class="project-preview" aria-hidden="true">
          <div class="pv-clock-box">
            <div class="pv-clock-time" data-live-clock>09:30 WIB</div>
            <div class="pv-clock-meta">
              <div>Jadwal Sholat Aktif</div>
              <div>PHP · Responsive UI</div>
            </div>
          </div>
        </div>`;
    }
    return `
      <div class="project-preview" aria-hidden="true">
        <div class="pv-term-box">
          <div class="pv-term-cmd">&gt; ping 192.168.1.50 -n 2</div>
          <div class="pv-term-ok">Reply from 192.168.1.50: time&lt;1ms · Printer Ready</div>
        </div>
      </div>`;
  }

  function updateLiveClocks() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    document.querySelectorAll("[data-live-clock]").forEach((el) => {
      el.textContent = `${hh}:${mm} WIB`;
    });
  }

  function renderProjects() {
    const el = document.getElementById("projectsGrid");
    if (!el) return;
    el.innerHTML = stateData.projects
      .map(
        (proj) => `
      <article class="project-card">
        <div>
          <div class="project-visual-bar">
            <span class="project-index-pill">${escapeHtml(proj.index)}</span>
            <span class="project-year-pill">${escapeHtml(proj.year)}</span>
          </div>
          ${renderProjectPreview(proj)}
          <div class="project-body">
            <p class="project-cat">${escapeHtml(proj.category)}</p>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-summary">${escapeHtml(proj.summary)}</p>
            <div class="project-impact">
              <strong>Dampak:</strong> ${escapeHtml(proj.impact)}
            </div>
          </div>
        </div>
        <div class="project-footer">
          <div class="tag-row">
            ${proj.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <button type="button" class="project-detail-btn" data-project-id="${escapeHtml(proj.id)}">
            Baca Detail Teknis →
          </button>
        </div>
      </article>`
      )
      .join("");

    el.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.getAttribute("data-project-id"));
      });
    });

    updateLiveClocks();
  }

  function renderCertificationsList() {
    const certEl = document.getElementById("certificationList");
    if (!certEl) return;

    const filtered = stateData.certifications.filter((c) =>
      activeCertFilter === "all" ? true : c.category === activeCertFilter
    );

    certEl.innerHTML = filtered
      .map(
        (cert) => `
      <div class="cert-item">
        <div class="cert-meta-row">
          <span class="cert-badge ${cert.category === "prestasi" ? "is-prestasi" : ""}">
            ${escapeHtml(cert.categoryLabel || "Sertifikat")}
          </span>
          <span class="cert-year">${escapeHtml(cert.year)}</span>
        </div>
        <div class="cert-title">${escapeHtml(cert.title)}</div>
        <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
        ${cert.credentialNo ? `<div class="cert-cred">No. Sertifikat: ${escapeHtml(cert.credentialNo)}</div>` : ""}
      </div>`
      )
      .join("");
  }

  function renderEducationAndCerts() {
    const eduEl = document.getElementById("educationList");
    const eduCount = document.getElementById("eduCountBadge");

    if (eduCount) {
      eduCount.textContent = `${stateData.education.length} Jenjang`;
    }

    if (eduEl) {
      eduEl.innerHTML = stateData.education
        .map(
          (edu, idx) => `
        <div class="edu-item ${edu.isPrimary || idx === 0 ? "is-primary" : ""}">
          <div class="edu-top">
            <div class="edu-school">${escapeHtml(edu.institution)}</div>
            <div class="edu-period">${escapeHtml(edu.period)}</div>
          </div>
          <div class="edu-degree">${escapeHtml(edu.degree)}</div>
          ${edu.notes ? `<p class="edu-note">${escapeHtml(edu.notes)}</p>` : ""}
        </div>`
        )
        .join("");
    }

    const allCount = stateData.certifications.length;
    const indCount = stateData.certifications.filter((c) => c.category === "industri").length;
    const presCount = stateData.certifications.filter((c) => c.category === "prestasi").length;

    const tabs = document.querySelectorAll("#certFilterTabs .cert-tab");
    tabs.forEach((tab) => {
      const f = tab.getAttribute("data-cert-filter");
      if (f === "all") tab.textContent = `Semua (${allCount})`;
      if (f === "industri") tab.textContent = `Industri & IT (${indCount})`;
      if (f === "prestasi") tab.textContent = `Prestasi (${presCount})`;
      tab.classList.toggle("is-active", f === activeCertFilter);
    });

    renderCertificationsList();
  }

  function renderContactActions() {
    const el = document.getElementById("contactActions");
    if (!el) return;
    const p = stateData.profile;
    const waNumber = p.whatsapp.replace(/\D/g, "");
    const waText = encodeURIComponent(
      `Halo ${p.fullName}, kami dari tim HRD ingin berdiskusi mengenai peluang kerja posisi ${p.role}.`
    );

    el.innerHTML = `
      <a class="btn contact-btn-light" href="mailto:${escapeHtml(p.email)}?subject=Undangan%20Wawancara%20-%20${encodeURIComponent(p.role)}">
        <span>Kirim Email</span>
        <span class="contact-val">${escapeHtml(p.email)}</span>
      </a>
      <a class="btn contact-btn-dark" href="https://wa.me/${escapeHtml(waNumber)}?text=${waText}" target="_blank" rel="noopener">
        <span>Chat WhatsApp HRD</span>
        <span class="contact-val">${escapeHtml(p.phone)}</span>
      </a>
      <button type="button" class="btn contact-btn-dark" id="btnPrintContact">
        <span>Unduh / Cetak CV Resmi (PDF)</span>
        <span class="contact-val">1 Halaman A4</span>
      </button>
    `;

    const printBtn = document.getElementById("btnPrintContact");
    if (printBtn) {
      printBtn.addEventListener("click", triggerPrintCV);
    }
  }

  function renderA4Resume() {
    const sheet = document.getElementById("a4ResumeSheet");
    if (!sheet) return;
    const p = stateData.profile;

    const industryCerts = stateData.certifications.filter((c) => c.category !== "prestasi");
    const achievementCerts = stateData.certifications.filter((c) => c.category === "prestasi");

    sheet.innerHTML = `
      <header class="cv-header">
        <div class="cv-header-main">
          <h1 class="cv-name">${escapeHtml(p.fullName)}</h1>
          <div class="cv-role">${escapeHtml(p.role)}</div>
          <div class="cv-address">${escapeHtml(p.address || p.location)}</div>
        </div>
        <div class="cv-contact-grid">
          <div class="cv-contact-item"><span class="cv-contact-lbl">Email</span><span>${escapeHtml(p.email)}</span></div>
          <div class="cv-contact-item"><span class="cv-contact-lbl">Telp / WA</span><span>${escapeHtml(p.phone)}</span></div>
          <div class="cv-contact-item"><span class="cv-contact-lbl">Domisili</span><span>${escapeHtml(p.location)}</span></div>
        </div>
      </header>

      <section class="cv-section">
        <h2 class="cv-section-title">Profil Profesional</h2>
        <p class="cv-summary">${escapeHtml(p.summary)}</p>
      </section>

      <section class="cv-section">
        <h2 class="cv-section-title">Pengalaman &amp; Praktik Kerja</h2>
        ${stateData.experience
          .map(
            (exp) => `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <div class="cv-entry-title">${escapeHtml(exp.role)} — <span style="font-weight:500;color:#334155;">${escapeHtml(exp.company)}</span></div>
              <div class="cv-entry-date">${escapeHtml(exp.period)}</div>
            </div>
            <ul class="cv-bullets">
              ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>`
          )
          .join("")}
      </section>

      <section class="cv-section">
        <h2 class="cv-section-title">Kompetensi Teknis &amp; Kerja</h2>
        <div class="cv-skills-cols">
          ${stateData.skills
            .map(
              (s) => `
            <div class="cv-skill-block">
              <h4>${escapeHtml(s.category)}</h4>
              <p>${s.items.map((i) => escapeHtml(i)).join("; ")}.</p>
            </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="cv-section">
        <h2 class="cv-section-title">Proyek Terpilih</h2>
        <div class="cv-list-rows">
          ${stateData.projects
            .map(
              (proj) => `
            <div class="cv-row-item">
              <div>
                <span class="cv-row-title">${escapeHtml(proj.title)}</span>
                <span class="cv-row-sub"> — ${escapeHtml(proj.impact)} (${proj.stack.slice(0, 4).map((t) => escapeHtml(t)).join(", ")})</span>
              </div>
              <div class="cv-entry-date">${escapeHtml(proj.year)}</div>
            </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="cv-section">
        <h2 class="cv-section-title">Pendidikan</h2>
        <div class="cv-edu-grid">
          ${stateData.education
            .map(
              (edu) => `
            <div class="cv-edu-cell">
              <div>
                <div class="cv-row-title">${escapeHtml(edu.institution)}</div>
                <div class="cv-row-note">${escapeHtml(edu.degree)}</div>
              </div>
              <div class="cv-entry-date">${escapeHtml(edu.period)}</div>
            </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="cv-section">
        <h2 class="cv-section-title">Sertifikat Resmi &amp; Penghargaan</h2>
        <div class="cv-cert-cols">
          <div>
            <div class="cv-cert-subhead">Industri &amp; Pelatihan IT</div>
            ${industryCerts
              .map(
                (c) => `
              <div class="cv-cert-mini">
                <strong>${escapeHtml(c.title)}</strong>
                <span class="cv-cert-mini-meta">${escapeHtml(c.issuer)} · ${escapeHtml(c.year)}${c.credentialNo ? ` · No. ${escapeHtml(c.credentialNo)}` : ""}</span>
              </div>`
              )
              .join("")}
          </div>
          <div>
            <div class="cv-cert-subhead">Prestasi Olahraga (O2SN &amp; Kejuaraan)</div>
            ${achievementCerts
              .map(
                (c) => `
              <div class="cv-cert-mini">
                <strong>${escapeHtml(c.title)}</strong>
                <span class="cv-cert-mini-meta">${escapeHtml(c.issuer)} · ${escapeHtml(c.year)}${c.credentialNo ? ` · No. ${escapeHtml(c.credentialNo)}` : ""}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
        <div class="cv-lang-line">
          <span><strong>Bahasa:</strong> ${escapeHtml(p.languages)}</span>
          <span><strong>Ketersediaan:</strong> ${escapeHtml(p.workPreference)}</span>
        </div>
      </section>
    `;
  }

  function renderAll() {
    renderBindings();
    renderHeroSpec();
    renderMetrics();
    renderSkills();
    renderExperience();
    renderProjects();
    renderEducationAndCerts();
    renderContactActions();
    renderA4Resume();
  }

  function setViewMode(mode) {
    const isCV = mode === "cv";
    document.body.classList.toggle("mode-cv", isCV);

    const btnPort = document.getElementById("btnModePortfolio");
    const btnCV = document.getElementById("btnModeCV");
    const nav = document.getElementById("portfolioNav");

    if (btnPort && btnCV) {
      btnPort.classList.toggle("is-active", !isCV);
      btnPort.setAttribute("aria-selected", String(!isCV));
      btnCV.classList.toggle("is-active", isCV);
      btnCV.setAttribute("aria-selected", String(isCV));
    }

    if (nav) {
      nav.style.visibility = isCV ? "hidden" : "visible";
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function triggerPrintCV() {
    setViewMode("cv");
    setTimeout(() => {
      window.print();
    }, 120);
  }

  function openProjectModal(projectId) {
    const proj = stateData.projects.find((p) => p.id === projectId);
    if (!proj) return;

    const modal = document.getElementById("projectModal");
    const meta = document.getElementById("modalMeta");
    const title = document.getElementById("modalTitle");
    const body = document.getElementById("modalBody");

    meta.textContent = `${proj.index} // ${proj.category} (${proj.year})`;
    title.textContent = proj.title;

    body.innerHTML = `
      <div class="modal-block">
        <h4>Permasalahan</h4>
        <p>${escapeHtml(proj.details.problem)}</p>
      </div>
      <div class="modal-block">
        <h4>Pendekatan &amp; Solusi</h4>
        <p>${escapeHtml(proj.details.solution)}</p>
      </div>
      <div class="modal-block">
        <h4>Hasil &amp; Komponen Utama</h4>
        <ul>
          ${proj.details.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
      </div>
      <div class="modal-block">
        <h4>Teknologi / Tools</h4>
        <div class="tag-row">
          ${proj.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
    `;

    modal.hidden = false;
  }

  function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (modal) modal.hidden = true;
  }

  function openEditor() {
    const drawer = document.getElementById("editorDrawer");
    const p = stateData.profile;
    const edu = stateData.education[0] || {};

    document.getElementById("edFullName").value = p.fullName || "";
    document.getElementById("edName").value = p.name || "";
    document.getElementById("edRole").value = p.role || "";
    document.getElementById("edLocation").value = p.location || "";
    if (document.getElementById("edAddress")) {
      document.getElementById("edAddress").value = p.address || "";
    }
    document.getElementById("edEmail").value = p.email || "";
    document.getElementById("edPhone").value = p.phone || "";
    document.getElementById("edHeadline").value = p.headline || "";
    document.getElementById("edSummary").value = p.summary || "";

    document.getElementById("edEduPeriod").value = edu.period || "";
    document.getElementById("edEduSchool").value = edu.institution || "";
    document.getElementById("edEduDegree").value = edu.degree || "";
    document.getElementById("edEduNotes").value = edu.notes || "";

    drawer.hidden = false;
  }

  function closeEditor() {
    const drawer = document.getElementById("editorDrawer");
    if (drawer) drawer.hidden = true;
  }

  function saveEditorChanges(event) {
    event.preventDefault();

    const phoneVal = document.getElementById("edPhone").value.trim();
    const digitsOnly = phoneVal.replace(/\D/g, "");
    const waFormatted = digitsOnly.startsWith("0") ? `62${digitsOnly.slice(1)}` : digitsOnly;

    stateData.profile = {
      ...stateData.profile,
      fullName: document.getElementById("edFullName").value.trim(),
      name: document.getElementById("edName").value.trim(),
      role: document.getElementById("edRole").value.trim(),
      location: document.getElementById("edLocation").value.trim(),
      address: document.getElementById("edAddress")
        ? document.getElementById("edAddress").value.trim()
        : stateData.profile.address,
      email: document.getElementById("edEmail").value.trim(),
      phone: phoneVal,
      whatsapp: waFormatted || stateData.profile.whatsapp,
      headline: document.getElementById("edHeadline").value.trim(),
      summary: document.getElementById("edSummary").value.trim()
    };

    stateData.education[0] = {
      ...stateData.education[0],
      period: document.getElementById("edEduPeriod").value.trim(),
      institution: document.getElementById("edEduSchool").value.trim(),
      degree: document.getElementById("edEduDegree").value.trim(),
      notes: document.getElementById("edEduNotes").value.trim()
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateData));
    renderAll();
    closeEditor();
    showToast("Data portofolio & CV berhasil diperbarui.");
  }

  function downloadDataJs() {
    const content =
      "/**\n * DATA PORTOFOLIO & RESUME — DIEKSPOR DARI EDITOR\n */\nwindow.PORTFOLIO_DATA = " +
      JSON.stringify(stateData, null, 2) +
      ";\n";
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "data.js";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("File data.js berhasil diunduh.");
  }

  function resetDataToDefault() {
    localStorage.removeItem(STORAGE_KEY);
    stateData = cloneData(DEFAULT_DATA);
    renderAll();
    closeEditor();
    showToast("Data dikembalikan ke bawaan awal.");
  }

  async function copyToClipboard(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} tersalin: ${text}`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  }

  function setupScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll("#portfolioNav a"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function bindEvents() {
    document.getElementById("btnModePortfolio")?.addEventListener("click", () => setViewMode("portfolio"));
    document.getElementById("btnModeCV")?.addEventListener("click", () => setViewMode("cv"));
    document.getElementById("btnViewCVFromHero")?.addEventListener("click", () => setViewMode("cv"));
    document.getElementById("btnBackToPortfolio")?.addEventListener("click", () => setViewMode("portfolio"));

    document.getElementById("btnPrintTop")?.addEventListener("click", triggerPrintCV);
    document.getElementById("btnPrintCard")?.addEventListener("click", triggerPrintCV);
    document.getElementById("btnPrintCV")?.addEventListener("click", () => window.print());

    document.getElementById("btnThemeToggle")?.addEventListener("click", () => {
      const isCurrentlyLight = document.documentElement.getAttribute("data-theme") === "light";
      applyTheme(isCurrentlyLight ? "dark" : "light");
    });

    document.getElementById("btnCopyEmailHero")?.addEventListener("click", () => {
      copyToClipboard(stateData.profile.email, "Email");
    });

    document.getElementById("btnCopyPhoneCard")?.addEventListener("click", () => {
      copyToClipboard(stateData.profile.phone, "Nomor WA");
    });

    document.querySelectorAll("#certFilterTabs .cert-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeCertFilter = tab.getAttribute("data-cert-filter") || "all";
        document.querySelectorAll("#certFilterTabs .cert-tab").forEach((t) => {
          t.classList.toggle("is-active", t === tab);
        });
        renderCertificationsList();
      });
    });

    document.getElementById("btnCloseModal")?.addEventListener("click", closeProjectModal);
    document.getElementById("projectModal")?.addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeProjectModal();
    });

    document.getElementById("btnOpenEditor")?.addEventListener("click", openEditor);
    document.getElementById("btnCloseEditor")?.addEventListener("click", closeEditor);
    document.getElementById("editorDrawer")?.addEventListener("click", (e) => {
      if (e.target.id === "editorDrawer") closeEditor();
    });
    document.getElementById("editorForm")?.addEventListener("submit", saveEditorChanges);
    document.getElementById("btnDownloadDataJs")?.addEventListener("click", downloadDataJs);
    document.getElementById("btnResetData")?.addEventListener("click", resetDataToDefault);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        closeEditor();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderAll();
    bindEvents();
    setupScrollSpy();
    setInterval(updateLiveClocks, 30000);
  });
})();
