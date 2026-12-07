/**
 * Dr. Öğr. Üyesi Emine Özlem Dengiz — Kurumsal Akademik Portfolyo
 * Dinamik Haber/Duyuru Motoru, Filtreleme ve TR/EN Dil Kontrolü
 */

(function () {
  "use strict";

  const DATA = window.ACADEMIC_DATA;
  const I18N = window.I18N;
  const CUSTOM_NEWS_KEY = "eod_custom_news_v1";
  const NEWS_AUTO_REFRESH_MS = 60000; // 60 saniyede bir data/news.json otomatik kontrol

  const state = {
    lang: localStorage.getItem("eod_lang") || "tr",
     theme: localStorage.getItem("eod_theme") || "light",
    pubFilter: "all",
    pubSearch: "",
    projFilter: "all",
    showAllProjects: false,
        showAllEducation: false,
    showAllExperience: false,
    showAllPubs: false,
    newsCategory: "all",
    feedNews: [...DATA.defaultNews],
    customNews: loadCustomNews(),
    lastChecked: null
  };

  let toastInstance = null;
  let addNewsModalInstance = null;
  let contactModalInstance = null;

  /* ========================================================================
     Helpers
     ======================================================================== */
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.tr[key] || key;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadCustomNews() {
    try {
      const raw = localStorage.getItem(CUSTOM_NEWS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomNews() {
    try {
      localStorage.setItem(CUSTOM_NEWS_KEY, JSON.stringify(state.customNews));
    } catch {
      /* ignore storage errors */
    }
  }

  function showToast(message) {
    const toastEl = document.getElementById("liveToast");
    const msgEl = document.getElementById("toastMessage");
    if (!toastEl || !msgEl) return;
    msgEl.textContent = message;
    if (!toastInstance) {
      toastInstance = new bootstrap.Toast(toastEl, { delay: 2800 });
    }
    toastInstance.show();
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      showToast(successMsg);
    } catch {
      showToast(text);
    }
  }

  function formatDateTR(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString(state.lang === "en" ? "en-US" : "tr-TR", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  }

  function isRecentItem(isoDate) {
    if (!isoDate) return false;
    const d = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(d.getTime())) return false;
    const diffDays = (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24);
    return diffDays <= 120; // Son 4 ay içerisindeki öğeler "YENİ" rozeti alır
  }

  function formatTimeNow() {
    return new Date().toLocaleTimeString(state.lang === "en" ? "en-GB" : "tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  /* ========================================================================
     Language Management
     ======================================================================== */
 function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("eod_theme", theme);
    const icon = document.getElementById("themeToggleIcon");
    if (icon) {
      icon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    }
  }
  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem("eod_lang", lang);

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.textContent = lang === "tr" ? "EN" : "TR";
    }

    const heroPrefix = document.getElementById("heroPrefix");
    if (heroPrefix) {
      heroPrefix.textContent = lang === "tr" ? DATA.profile.titleTr : DATA.profile.titleEn;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val) el.textContent = val;
    });

    const searchInput = document.getElementById("pubSearchInput");
    if (searchInput) {
      searchInput.placeholder = t("search_pubs_placeholder");
    }

    renderAllDynamicSections();
  }

  /* ========================================================================
     Dynamic Live News & Announcements Engine (data/news.json + localStorage)
     ======================================================================== */
  function getMergedNews() {
    const map = new Map();
    [...state.feedNews, ...state.customNews].forEach((item) => {
      map.set(item.id, item);
    });

    return Array.from(map.values()).sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) {
        return a.pinned ? -1 : 1;
      }
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
  }

  async function fetchNewsFeed(manualTrigger = false) {
    const refreshIcon = document.getElementById("refreshNewsIcon");
    if (manualTrigger && refreshIcon) {
      refreshIcon.classList.remove("spin-once");
      void refreshIcon.offsetWidth;
      refreshIcon.classList.add("spin-once");
    }

    try {
      // Cache-busting query string ile her seferinde en güncel news.json çekilir
      const response = await fetch(`data/news.json?t=${Date.now()}`, {
        cache: "no-store"
      });
      if (response.ok) {
        const json = await response.json();
        if (json && Array.isArray(json.items) && json.items.length > 0) {
          state.feedNews = json.items;
        }
      }
    } catch {
      // Doğrudan file:// ile açıldığında yedek veri sessizce kullanılır
    }

    state.lastChecked = formatTimeNow();
    const checkedEl = document.getElementById("newsLastChecked");
    if (checkedEl) checkedEl.textContent = state.lastChecked;

    renderNews();
    if (manualTrigger) {
      showToast(t("toast_news_refreshed"));
    }
  }

  function renderNews() {
    const grid = document.getElementById("newsGrid");
    const tickerEl = document.getElementById("tickerHeadline");
    if (!grid) return;

    const allNews = getMergedNews();

    // Update top ticker with the newest / pinned headline
    if (tickerEl && allNews.length > 0) {
      const topItem = allNews[0];
      const topTitle = state.lang === "en" ? (topItem.titleEn || topItem.titleTr) : topItem.titleTr;
      tickerEl.textContent = `${formatDateTR(topItem.date)} — ${topTitle}`;
    }

    const filtered = allNews.filter((item) => {
      return state.newsCategory === "all" || item.category === state.newsCategory;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="academic-card text-center py-5 text-secondary-custom">
            <i class="bi bi-megaphone fs-2 d-block mb-2 opacity-50"></i>
            ${escapeHtml(t("news_empty"))}
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const title = state.lang === "en" ? (item.titleEn || item.titleTr) : item.titleTr;
        const summary = state.lang === "en" ? (item.summaryEn || item.summaryTr) : item.summaryTr;
        const catLabel = t(`news_cat_${item.category}`) || item.category;
        const linkLabel =
          state.lang === "en"
            ? item.linkLabelEn || t("visit_link")
            : item.linkLabelTr || t("visit_link");
        const isExternal = item.link && item.link.startsWith("http");
        const recent = isRecentItem(item.date) || item.isCustom;

        return `
          <div class="col-md-6 col-lg-4">
            <article class="news-card ${item.pinned ? "is-pinned" : ""}">
              <div>
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                  <div class="d-flex flex-wrap align-items-center gap-1">
                    <span class="badge news-cat-${escapeHtml(item.category)} fw-semibold">${escapeHtml(catLabel)}</span>
                    ${
                      item.pinned
                        ? `<span class="badge bg-dark-subtle text-body fw-semibold"><i class="bi bi-pin-angle-fill me-1 text-samu-crimson"></i>${escapeHtml(t("news_badge_pinned"))}</span>`
                        : ""
                    }
                    ${
                      recent
                        ? `<span class="badge badge-new-crimson">${escapeHtml(t("news_badge_new"))}</span>`
                        : ""
                    }
                  </div>
                  <time class="small font-mono text-muted" datetime="${escapeHtml(item.date)}">
                    ${escapeHtml(formatDateTR(item.date))}
                  </time>
                </div>

                <h3 class="h6 fw-bold mb-2 lh-base">${escapeHtml(title)}</h3>
                <p class="small text-secondary-custom mb-3">${escapeHtml(summary)}</p>
              </div>

              <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                ${
                  item.link
                    ? `<a href="${escapeHtml(item.link)}" ${
                        isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""
                      } class="small fw-bold text-samu-navy text-decoration-none d-inline-flex align-items-center gap-1">
                        <span>${escapeHtml(linkLabel)}</span>
                        <i class="bi ${isExternal ? "bi-box-arrow-up-right" : "bi-arrow-right"}"></i>
                      </a>`
                    : `<span class="small text-muted font-mono"><i class="bi bi-check2-circle text-samu-teal me-1"></i>Güncel Kayıt</span>`
                }

                ${
                  item.isCustom
                    ? `<button type="button" class="btn btn-sm btn-link text-danger text-decoration-none p-0 small remove-custom-news-btn no-print" data-news-id="${escapeHtml(item.id)}">
                        <i class="bi bi-trash3 me-1"></i>${escapeHtml(t("news_delete_custom"))}
                      </button>`
                    : ""
                }
              </div>
            </article>
          </div>
        `;
      })
      .join("");

    grid.querySelectorAll(".remove-custom-news-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-news-id");
        state.customNews = state.customNews.filter((n) => n.id !== id);
        saveCustomNews();
        renderNews();
      });
    });
  }

  /* ========================================================================
     Render SDGs, Research, Education, Duties
     ======================================================================== */
  function renderSdgs() {
    const heroWrap = document.getElementById("heroSdgBadges");
    const aboutWrap = document.getElementById("aboutSdgList");

    if (heroWrap) {
      heroWrap.innerHTML = DATA.sdgs
        .map(
          (s) =>
            `<span class="sdg-pill" style="background-color:${s.color};" title="${escapeHtml(
              state.lang === "en" ? s.titleEn : s.titleTr
            )}">${escapeHtml(s.code)}</span>`
        )
        .join("");
    }

    if (aboutWrap) {
      aboutWrap.innerHTML = DATA.sdgs
        .map(
          (s) =>
            `<span class="sdg-pill" style="background-color:${s.color};">
              <span>${escapeHtml(s.code)}</span>
              <span class="fw-normal opacity-90">· ${escapeHtml(state.lang === "en" ? s.titleEn : s.titleTr)}</span>
            </span>`
        )
        .join("");
    }
  }

  function renderResearchGroups() {
    const container = document.getElementById("researchGroupsGrid");
    if (!container) return;

    container.innerHTML = DATA.researchGroups
      .map((grp) => {
        const title = state.lang === "en" ? grp.titleEn : grp.titleTr;
        const desc = state.lang === "en" ? grp.descEn : grp.descTr;
        return `
          <div class="col-md-6 col-xl-4">
            <div class="academic-card d-flex flex-column justify-content-between">
              <div>
                <div class="research-icon">
                  <i class="bi ${grp.icon}"></i>
                </div>
                <h3 class="h5 fw-bold mb-2">${escapeHtml(title)}</h3>
                <p class="small text-secondary-custom mb-3">${escapeHtml(desc)}</p>
              </div>
              <div class="d-flex flex-wrap gap-1 pt-2 border-top">
                ${grp.tags.map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join("")}
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

   function renderEducation() {
    const container = document.getElementById("educationTimeline");
    const toggleBtn = document.getElementById("toggleAllEducationBtn");
    if (!container) return;

    const visibleItems = state.showAllEducation ? DATA.education : DATA.education.slice(0, 2);

    container.innerHTML = visibleItems
      .map((ed) => {
        const period = state.lang === "en" && ed.periodEn ? ed.periodEn : ed.period;
        const degree = state.lang === "en" ? ed.degreeEn : ed.degreeTr;
        const dept = state.lang === "en" ? ed.departmentEn : ed.departmentTr;
        const thesis = state.lang === "en" && ed.thesisTitleEn ? ed.thesisTitleEn : ed.thesisTitle;

        return `
          <div class="col-md-6">
            <div class="academic-card p-3 d-flex flex-column justify-content-between">
              <div>
                <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
                  <span class="badge ${ed.highlight ? "badge-trdizin" : "badge-conf"} fw-semibold">${escapeHtml(degree)}</span>
                  <span class="font-mono small fw-semibold text-samu-teal">${escapeHtml(period)}</span>
                </div>
                <h3 class="h6 fw-bold mb-1">${escapeHtml(ed.institution)}</h3>
                <div class="small text-secondary-custom">${escapeHtml(dept)}</div>
              </div>
              ${
                thesis
                  ? `<div class="thesis-box mt-2 py-2 px-3 small">
                      <span class="fw-bold text-samu-navy d-block mb-1">
                        <i class="bi bi-journal-bookmark-fill me-1 text-samu-teal"></i>${escapeHtml(t("thesis_label"))}
                      </span>
                      <span>“${escapeHtml(thesis)}”</span>
                    </div>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");

    if (toggleBtn) {
      if (DATA.education.length <= 2) {
        toggleBtn.classList.add("d-none");
      } else {
        toggleBtn.classList.remove("d-none");
        toggleBtn.innerHTML = state.showAllEducation
          ? `<span>${escapeHtml(t("btn_show_less"))}</span> <i class="bi bi-chevron-up ms-1"></i>`
          : `<span>${escapeHtml(t("btn_show_all_education"))} (${DATA.education.length})</span> <i class="bi bi-chevron-down ms-1"></i>`;
      }
    }
  }
  function renderDuties() {
    const adminEl = document.getElementById("adminDutiesList");
    const expEl = document.getElementById("academicExperienceTimeline");
    const toggleBtn = document.getElementById("toggleAllExperienceBtn");

    if (adminEl) {
      adminEl.innerHTML = DATA.administrativeDuties
        .map((duty) => {
          const period = state.lang === "en" ? duty.periodEn : duty.period;
          const role = state.lang === "en" ? duty.roleEn : duty.roleTr;
          const unit = state.lang === "en" ? duty.unitEn : duty.unitTr;
          return `
            <div class="academic-card p-3 ${duty.active ? "border-start border-4 border-danger" : ""}">
              <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
                <span class="font-mono small fw-semibold text-samu-teal">${escapeHtml(period)}</span>
                ${
                  duty.active
                    ? `<span class="badge badge-scie">${escapeHtml(t("badge_active"))}</span>`
                    : ""
                }
              </div>
              <div class="fw-bold mb-1">${escapeHtml(role)}</div>
              <div class="small text-secondary-custom">${escapeHtml(unit)}</div>
            </div>
          `;
        })
        .join("");
    }

    if (expEl) {
      const visibleExp = state.showAllExperience
        ? DATA.academicExperience
        : DATA.academicExperience.slice(0, 3);

      expEl.innerHTML = visibleExp
        .map((exp) => {
          const period = state.lang === "en" ? exp.periodEn : exp.period;
          const role = state.lang === "en" ? exp.roleEn : exp.roleTr;
          const unit = state.lang === "en" ? exp.unitEn : exp.unitTr;
          return `
            <div class="timeline-item pb-3">
              <span class="timeline-dot" aria-hidden="true"></span>
              <div class="timeline-card p-3">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                  <span class="font-mono small fw-semibold text-samu-teal">${escapeHtml(period)}</span>
                  ${
                    exp.type === "industry"
                      ? `<span class="badge badge-scie">${escapeHtml(t("badge_industry"))}</span>`
                      : ""
                  }
                </div>
                <div class="fw-bold small mb-1">${escapeHtml(role)}</div>
                <div class="small text-secondary-custom">${escapeHtml(unit)}</div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    if (toggleBtn) {
      if (DATA.academicExperience.length <= 3) {
        toggleBtn.classList.add("d-none");
      } else {
        toggleBtn.classList.remove("d-none");
        toggleBtn.innerHTML = state.showAllExperience
          ? `<span>${escapeHtml(t("btn_show_less"))}</span> <i class="bi bi-chevron-up ms-1"></i>`
          : `<span>${escapeHtml(t("btn_show_all_experience"))} (${DATA.academicExperience.length})</span> <i class="bi bi-chevron-down ms-1"></i>`;
      }
    }
  }
  /* ========================================================================
     Publications (Filter + Live Search + APA Copy)
     ======================================================================== */
  function highlightAuthor(authors) {
    return escapeHtml(authors).replace(
      /(Dengiz,\s*E\.\s*Ö\.)/gi,
      '<strong class="text-samu-navy">$1</strong>'
    );
  }
  function renderPublications() {
    const container = document.getElementById("publicationsList");
    const toggleBtn = document.getElementById("toggleAllPubsBtn");
    if (!container) return;

    const query = state.pubSearch.trim().toLowerCase();

    const filtered = DATA.publications.filter((pub) => {
      const matchesFilter =
        state.pubFilter === "all" ||
        (state.pubFilter === "article" && pub.type === "article") ||
        (state.pubFilter === "conference" && pub.type === "conference") ||
        (state.pubFilter === "scie" && pub.indexCategory === "scie") ||
        (state.pubFilter === "trdizin" && pub.indexCategory === "trdizin");

      const hay = `${pub.title} ${pub.authors} ${pub.venue} ${pub.year} ${pub.indexes.join(" ")}`.toLowerCase();
      const matchesQuery = !query || hay.includes(query);

      return matchesFilter && matchesQuery;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="col-12">
          <div class="academic-card text-center py-5 text-secondary-custom">
            <i class="bi bi-search fs-2 d-block mb-2 opacity-50"></i>
            ${escapeHtml(t("empty_pubs"))}
          </div>
        </div>
      `;
      if (toggleBtn) toggleBtn.classList.add("d-none");
      return;
    }

    const isFiltered = state.pubFilter !== "all" || Boolean(query);
    const limit = state.showAllPubs || isFiltered ? filtered.length : 4;
    const visibleItems = filtered.slice(0, limit);

    container.innerHTML = visibleItems
      .map((pub) => {
        const indexBadges = pub.indexes
          .map((idx) => {
            let cls = "badge-conf";
            if (idx.includes("SCI") || idx.includes("Scopus")) cls = "badge-scie";
            else if (idx.includes("TR")) cls = "badge-trdizin";
            return `<span class="badge ${cls} fw-semibold">${escapeHtml(idx)}</span>`;
          })
          .join(" ");

        return `
          <div class="col-lg-6">
            <article class="pub-card h-100 d-flex flex-column justify-content-between p-3 ${pub.type === "article" ? "is-article" : ""}">
              <div>
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                  <div class="d-flex flex-wrap gap-1">${indexBadges}</div>
                  <span class="font-mono small fw-bold text-samu-navy">${pub.year}</span>
                </div>
                <h3 class="h6 fw-bold mb-1 lh-base">${escapeHtml(pub.title)}</h3>
                <div class="small text-secondary-custom mb-1">${highlightAuthor(pub.authors)}</div>
                <div class="small text-muted fst-italic mb-3">${escapeHtml(pub.venue)}</div>
              </div>
              <div class="d-flex flex-wrap align-items-center gap-2 pt-2 border-top no-print">
                <button
                  type="button"
                  class="btn btn-sm btn-outline-corporate py-1 px-2 copy-apa-btn"
                  data-apa="${escapeHtml(pub.apa)}"
                >
                  <i class="bi bi-quote me-1"></i>${escapeHtml(t("btn_copy_apa"))}
                </button>
                ${
                  pub.doi
                    ? `<a
                        href="https://doi.org/${encodeURIComponent(pub.doi)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn btn-sm btn-outline-corporate py-1 px-2 font-mono"
                      >
                        <i class="bi bi-link-45deg me-1"></i>DOI
                      </a>`
                    : ""
                }
              </div>
            </article>
          </div>
        `;
      })
      .join("");

    if (toggleBtn) {
      if (isFiltered || filtered.length <= 4) {
        toggleBtn.classList.add("d-none");
      } else {
        toggleBtn.classList.remove("d-none");
        toggleBtn.innerHTML = state.showAllPubs
          ? `<span>${escapeHtml(t("btn_show_less"))}</span> <i class="bi bi-chevron-up ms-1"></i>`
          : `<span>${escapeHtml(t("btn_show_all_pubs"))} (${filtered.length})</span> <i class="bi bi-chevron-down ms-1"></i>`;
      }
    }

    container.querySelectorAll(".copy-apa-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const apa = btn.getAttribute("data-apa");
        copyToClipboard(apa, t("toast_apa_copied"));
      });
    });
  }

  /* ========================================================================
     Patents & Funded Projects
     ======================================================================== */
  function renderPatents() {
    const container = document.getElementById("patentsGrid");
    if (!container) return;

    container.innerHTML = DATA.patents
      .map((pat) => {
        const status = state.lang === "en" ? pat.statusEn : pat.statusTr;
        const title = state.lang === "en" ? pat.titleEn : pat.title;
        const numLabel = state.lang === "en" ? pat.numberLabelEn : pat.numberLabelTr;
        const typeText = state.lang === "en" ? pat.typeEn : pat.typeTr;

        return `
          <div class="col-lg-6">
            <div class="patent-card ${pat.registered ? "is-granted" : "is-pending"}">
              <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
                <span class="badge ${pat.registered ? "badge-lead" : "badge-conf"} fw-semibold">
                  <i class="bi ${pat.registered ? "bi-patch-check-fill" : "bi-hourglass-split"} me-1"></i>
                  ${escapeHtml(status)}
                </span>
                <span class="font-mono small fw-bold text-samu-navy">${escapeHtml(pat.year)}</span>
              </div>
              <h4 class="h6 fw-bold mb-2 lh-base">${escapeHtml(title)}</h4>
              <div class="small text-secondary-custom mb-3">${escapeHtml(typeText)}</div>
              <div class="small font-mono pt-2 border-top d-flex justify-content-between">
                <span class="text-muted">${escapeHtml(numLabel)}:</span>
                <strong class="text-samu-navy">${escapeHtml(pat.number)}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderProjects() {
    const container = document.getElementById("projectsGrid");
    const toggleBtn = document.getElementById("toggleAllProjectsBtn");
    if (!container) return;

    const filtered = DATA.projects.filter((p) => {
      return state.projFilter === "all" || p.category === state.projFilter;
    });

    const limit = state.showAllProjects || state.projFilter !== "all" ? filtered.length : 6;
    const visibleItems = filtered.slice(0, limit);

    container.innerHTML = visibleItems
      .map((proj) => {
        const role = state.lang === "en" ? proj.roleEn : proj.roleTr;
        return `
          <div class="col-md-6 col-lg-4">
            <div class="project-card ${proj.isLead ? "is-lead" : ""}">
              <div>
                <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
                  <span class="badge badge-trdizin fw-semibold">${escapeHtml(proj.fund)}</span>
                  <span class="font-mono small text-muted">${escapeHtml(proj.period)}</span>
                </div>
                <h4 class="h6 fw-bold mb-3 lh-base">${escapeHtml(proj.title)}</h4>
              </div>
              <div class="pt-2 border-top d-flex justify-content-between align-items-center">
                <span class="badge ${proj.isLead ? "badge-lead" : "badge-conf"} fw-semibold">
                  ${escapeHtml(role)}
                </span>
                ${proj.isLead ? '<i class="bi bi-star-fill text-samu-crimson" title="Yürütücü"></i>' : ""}
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    if (toggleBtn) {
      if (state.projFilter !== "all" || filtered.length <= 6) {
        toggleBtn.classList.add("d-none");
      } else {
        toggleBtn.classList.remove("d-none");
        toggleBtn.innerHTML = state.showAllProjects
          ? `<span>${escapeHtml(t("btn_show_less_projects"))}</span> <i class="bi bi-chevron-up ms-1"></i>`
          : `<span>${escapeHtml(t("btn_show_all_projects"))} (${filtered.length})</span> <i class="bi bi-chevron-down ms-1"></i>`;
      }
    }
  }

  /* ========================================================================
     Courses Accordion & Recognition
     ======================================================================== */
  function renderCourses() {
    const container = document.getElementById("coursesAccordion");
    if (!container) return;

    container.innerHTML = DATA.courseGroups
      .map((grp, idx) => {
        const title = state.lang === "en" ? grp.titleEn : grp.titleTr;
        const expanded = idx === 0;
        return `
          <div class="accordion-item">
            <h3 class="accordion-header" id="heading-${grp.id}">
              <button
                class="accordion-button ${expanded ? "" : "collapsed"}"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapse-${grp.id}"
                aria-expanded="${expanded}"
                aria-controls="collapse-${grp.id}"
              >
                <i class="bi ${grp.icon} text-samu-teal me-2 fs-5"></i>
                <span class="me-auto">${escapeHtml(title)}</span>
                <span class="badge bg-secondary-subtle text-body me-2 font-mono">${grp.courses.length}</span>
              </button>
            </h3>
            <div
              id="collapse-${grp.id}"
              class="accordion-collapse collapse ${expanded ? "show" : ""}"
              aria-labelledby="heading-${grp.id}"
              data-bs-parent="#coursesAccordion"
            >
              <div class="accordion-body pt-2 pb-3">
                <div class="d-flex flex-wrap gap-2">
                  ${grp.courses
                    .map(
                      (c) =>
                        `<span class="course-chip"><i class="bi bi-check2-circle text-samu-teal"></i>${escapeHtml(c)}</span>`
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderRecognition() {
    const container = document.getElementById("recognitionList");
    if (!container) return;

    container.innerHTML = DATA.recognition
      .map((item) => {
        const badge = state.lang === "en" ? item.badgeEn : item.badgeTr;
        const period = state.lang === "en" ? item.periodEn : item.period;
        const subtitle = state.lang === "en" ? item.subtitleEn : item.subtitleTr;

        return `
          <div class="p-3 rounded-3 border bg-body-tertiary">
            <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
              <span class="badge badge-trdizin fw-semibold">${escapeHtml(badge)}</span>
              <span class="font-mono small text-muted">${escapeHtml(period)}</span>
            </div>
            <div class="fw-bold d-flex align-items-center gap-2 mb-1">
              <i class="bi ${item.icon} text-samu-teal"></i>
              <span>${escapeHtml(item.title)}</span>
            </div>
            <div class="small text-secondary-custom">${escapeHtml(subtitle)}</div>
            ${
              item.url
                ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="small fw-semibold text-samu-navy text-decoration-none d-inline-flex align-items-center gap-1 mt-2">
                    <span>${escapeHtml(t("visit_link"))}</span>
                    <i class="bi bi-box-arrow-up-right"></i>
                  </a>`
                : ""
            }
          </div>
        `;
      })
      .join("");
  }

  function renderAllDynamicSections() {
    renderSdgs();
    renderNews();
    renderResearchGroups();
    renderEducation();
    renderDuties();
    renderPublications();
    renderPatents();
    renderProjects();
    renderCourses();
    renderRecognition();
  }

  /* ========================================================================
     KPI Counters & Scroll Reveal
     ======================================================================== */
  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!("IntersectionObserver" in window)) return;

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-counter"), 10);
          if (Number.isNaN(target)) return;

          const duration = 700;
          const start = performance.now();
          function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target;
          }
          requestAnimationFrame(step);
          observer.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => obs.observe(c));
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((i) => i.classList.add("visible"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    items.forEach((el) => obs.observe(el));
  }

  /* ========================================================================
     Event Listeners & Initialization
     ======================================================================== */
  function bindEvents() {

    // Theme toggle

  /* ========================================================================
     Formal A4 Academic CV PDF Generator (Site çıktısı yerine gerçek CV PDF)
     ======================================================================== */
  function buildAcademicCvHtml() {
    const isEn = state.lang === "en";
    const p = DATA.profile;
    const titlePrefix = isEn ? p.titleEn : p.titleTr;
    const institution = isEn ? p.institutionEn : p.institutionTr;
    const faculty = isEn ? p.facultyEn : p.facultyTr;
    const dept = isEn ? p.departmentEn : p.departmentTr;
    const subdiv = isEn ? p.subdivisionEn : p.subdivisionTr;
    const summaryText = t("hero_summary");
    const allCourses = DATA.courseGroups.flatMap((g) => g.courses);

    const eduRows = DATA.education
      .map((ed) => {
        const period = isEn && ed.periodEn ? ed.periodEn : ed.period;
        const degree = isEn ? ed.degreeEn : ed.degreeTr;
        const edDept = isEn ? ed.departmentEn : ed.departmentTr;
        const thesis = isEn && ed.thesisTitleEn ? ed.thesisTitleEn : ed.thesisTitle;
        return `
          <div style="margin-bottom:7px; page-break-inside:avoid;">
            <div style="display:flex; justify-content:space-between; gap:10px;">
              <strong>${escapeHtml(degree)} — ${escapeHtml(ed.institution)}</strong>
              <span style="color:#1C7373; font-weight:600; white-space:nowrap;">${escapeHtml(period)}</span>
            </div>
            <div style="color:#415466;">${escapeHtml(edDept)}</div>
            ${
              thesis
                ? `<div style="margin-top:2px; padding-left:8px; border-left:2px solid #1C7373; color:#334155; font-size:10.5px;">
                    <strong>${escapeHtml(t("thesis_label"))}:</strong> “${escapeHtml(thesis)}”
                  </div>`
                : ""
            }
          </div>`;
      })
      .join("");

    const dutiesRows = [...DATA.administrativeDuties, ...DATA.academicExperience]
      .map((item) => {
        const period = isEn ? item.periodEn : item.period;
        const role = isEn ? item.roleEn : item.roleTr;
        const unit = isEn ? item.unitEn : item.unitTr;
        return `
          <div style="margin-bottom:6px; page-break-inside:avoid;">
            <div style="display:flex; justify-content:space-between; gap:10px;">
              <strong>${escapeHtml(role)}</strong>
              <span style="color:#1C7373; font-weight:600; white-space:nowrap;">${escapeHtml(period)}</span>
            </div>
            <div style="color:#415466;">${escapeHtml(unit)}</div>
          </div>`;
      })
      .join("");

    const patentRows = DATA.patents
      .map((pat) => {
        const title = isEn ? pat.titleEn : pat.title;
        const status = isEn ? pat.statusEn : pat.statusTr;
        const typeText = isEn ? pat.typeEn : pat.typeTr;
        return `
          <div style="margin-bottom:6px; page-break-inside:avoid;">
            <div style="display:flex; justify-content:space-between; gap:10px;">
              <strong>${escapeHtml(title)}</strong>
              <span style="color:#BB001B; font-weight:700; white-space:nowrap;">${escapeHtml(pat.year)} · ${escapeHtml(status)}</span>
            </div>
            <div style="color:#415466; font-size:10.5px;">${escapeHtml(typeText)} (${escapeHtml(pat.number)})</div>
          </div>`;
      })
      .join("");

    const pubRows = DATA.publications
      .map((pub, i) => {
        return `
          <div style="margin-bottom:6px; page-break-inside:avoid;">
            <span style="color:#044074; font-weight:700;">[${i + 1}]</span>
            <strong>${escapeHtml(pub.title)}</strong> —
            <span>${escapeHtml(pub.authors)}</span>
            <span style="color:#415466; font-style:italic;"> (${pub.year}). ${escapeHtml(pub.venue)}.</span>
            <span style="color:#1C7373; font-weight:600;"> [${escapeHtml(pub.indexes.join(", "))}]</span>
            ${pub.doi ? `<span style="color:#415466;"> DOI: ${escapeHtml(pub.doi)}</span>` : ""}
          </div>`;
      })
      .join("");

    const projectRows = DATA.projects
      .map((proj) => {
        const role = isEn ? proj.roleEn : proj.roleTr;
        return `
          <tr style="page-break-inside:avoid;">
            <td style="padding:4px 6px; border-bottom:1px solid #e2e8f0; white-space:nowrap; color:#1C7373; font-weight:600;">${escapeHtml(proj.period)}</td>
            <td style="padding:4px 6px; border-bottom:1px solid #e2e8f0; white-space:nowrap; font-weight:600;">${escapeHtml(proj.fund)}</td>
            <td style="padding:4px 6px; border-bottom:1px solid #e2e8f0;">${escapeHtml(proj.title)}</td>
            <td style="padding:4px 6px; border-bottom:1px solid #e2e8f0; white-space:nowrap; ${proj.isLead ? "color:#BB001B; font-weight:700;" : "color:#415466;"}">${escapeHtml(role)}</td>
          </tr>`;
      })
      .join("");

    const recRows = DATA.recognition
      .map((rec) => {
        const period = isEn ? rec.periodEn : rec.period;
        const sub = isEn ? rec.subtitleEn : rec.subtitleTr;
        return `
          <div style="margin-bottom:5px; page-break-inside:avoid;">
            <strong>${escapeHtml(rec.title)}</strong> (${escapeHtml(period)}) — <span style="color:#415466;">${escapeHtml(sub)}</span>
          </div>`;
      })
      .join("");

    const sectionTitle = (label) =>
      `<h2 style="font-size:12.5px; font-weight:700; color:#044074; text-transform:uppercase; letter-spacing:0.06em; border-bottom:1.5px solid #044074; padding-bottom:3px; margin:14px 0 8px 0; page-break-after:avoid;">${label}</h2>`;

    return `
      <div style="font-family:'Plus Jakarta Sans','Segoe UI',Arial,sans-serif; color:#0e1e2e; background:#ffffff; font-size:11px; line-height:1.48; padding:4px 6px;">
        <div style="border-top:5px solid #044074; border-bottom:2px solid #BB001B; padding:12px 0 10px 0; margin-bottom:12px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:14px;">
            <div>
              <div style="font-size:10px; font-weight:700; letter-spacing:0.09em; color:#1C7373; text-transform:uppercase;">
                ${escapeHtml(institution)} · ${escapeHtml(isEn ? "CURRICULUM VITAE" : "AKADEMİK ÖZGEÇMİŞ")}
              </div>
              <h1 style="font-size:21px; font-weight:800; color:#044074; margin:3px 0 4px 0;">
                ${escapeHtml(titlePrefix)} ${escapeHtml(p.fullName)}
              </h1>
              <div style="font-size:11.5px; font-weight:600; color:#334155;">
                ${escapeHtml(faculty)} · ${escapeHtml(dept)} (${escapeHtml(subdiv)})
              </div>
              <div style="font-size:10.5px; color:#415466; margin-top:6px;">
                <strong>E-posta:</strong> ${escapeHtml(p.email)} &nbsp;|&nbsp;
                <strong>ORCID:</strong> ${escapeHtml(p.orcidId)} &nbsp;|&nbsp;
                <strong>WoS:</strong> ${escapeHtml(p.wosId)}<br/>
                <strong>AVESİS:</strong> ${escapeHtml(p.avesisUrl)}
              </div>
            </div>
            <div style="width:46px; height:46px; border-radius:8px; background:#044074; color:#ffffff; font-weight:800; font-size:15px; display:flex; align-items:center; justify-content:center; border-bottom:3px solid #BB001B; flex-shrink:0;">
              EÖD
            </div>
          </div>
        </div>

        ${sectionTitle(isEn ? "Profile & Research Areas" : "Akademik Profil ve Araştırma Alanları")}
        <p style="margin:0 0 6px 0; color:#334155;">${escapeHtml(summaryText)}</p>
        <div style="color:#415466; font-size:10.5px;">
          <strong>${isEn ? "Keywords:" : "Uzmanlık Alanları:"}</strong>
          ${DATA.researchGroups.flatMap((g) => g.tags).map(escapeHtml).join(" · ")}
        </div>

        ${sectionTitle(isEn ? "Education & Theses" : "Öğrenim Bilgileri ve Tezler")}
        ${eduRows}

        ${sectionTitle(isEn ? "Academic, Administrative & Industry Experience" : "İdari, Akademik ve Sektör Görevleri")}
        ${dutiesRows}

        ${sectionTitle(isEn ? "Patents & Intellectual Property" : "Fikri Mülkiyet ve Patentler")}
        ${patentRows}

        ${sectionTitle(isEn ? "Selected Publications & Conference Papers" : "Yayınlar ve Bildiriler")}
        ${pubRows}

        ${sectionTitle(isEn ? "Funded Research & Educational Projects (20)" : "Desteklenen Projeler (20)")}
        <table style="width:100%; border-collapse:collapse; font-size:10px; margin-bottom:6px;">
          <thead>
            <tr style="background:#eaf0f6; color:#044074; text-align:left;">
              <th style="padding:5px 6px;">${isEn ? "Period" : "Dönem"}</th>
              <th style="padding:5px 6px;">${isEn ? "Program" : "Destek"}</th>
              <th style="padding:5px 6px;">${isEn ? "Project Title" : "Proje Adı"}</th>
              <th style="padding:5px 6px;">${isEn ? "Role" : "Görev"}</th>
            </tr>
          </thead>
          <tbody>${projectRows}</tbody>
        </table>

        ${sectionTitle(isEn ? "Courses Taught (24)" : "Verilen Dersler (24)")}
        <div style="color:#334155; font-size:10.5px; page-break-inside:avoid;">
          ${allCourses.map(escapeHtml).join(" · ")}
        </div>

        ${sectionTitle(isEn ? "Fellowships, Memberships & Scientific Activities" : "Burslar, Üyelikler ve Bilimsel Faaliyetler")}
        ${recRows}

        <div style="margin-top:14px; padding-top:6px; border-top:1px solid #cbd5e1; font-size:9.5px; color:#64748b; display:flex; justify-content:space-between;">
          <span>${isEn ? "Source: Samsun University AVESİS" : "Kaynak: Samsun Üniversitesi AVESİS"} (${escapeHtml(p.avesisUrl)})</span>
          <span>${new Date().toLocaleDateString(isEn ? "en-US" : "tr-TR")}</span>
        </div>
      </div>
    `;
  }

  async function downloadAcademicCvPdf() {
    const printBtn = document.getElementById("printCvBtn");
    const cvHtml = buildAcademicCvHtml();

    if (typeof window.html2pdf === "function") {
      const originalHtml = printBtn ? printBtn.innerHTML : "";
      if (printBtn) {
        printBtn.disabled = true;
        printBtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>`;
      }

      try {
        await window
          .html2pdf()
          .set({
            margin: [10, 10, 12, 10],
            filename: "Dr_Emine_Ozlem_Dengiz_CV.pdf",
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff" },
            jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
            pagebreak: { mode: ["avoid-all", "css", "legacy"] }
          })
          .from(cvHtml)
          .save();
        showToast(t("toast_cv_ready"));
      } catch {
        openCvPrintFallback(cvHtml);
      } finally {
        if (printBtn) {
          printBtn.disabled = false;
          printBtn.innerHTML = originalHtml;
        }
      }
    } else {
      openCvPrintFallback(cvHtml);
    }
  }

  function openCvPrintFallback(cvHtml) {
    const win = window.open("", "_blank", "width=900,height=1000");
    if (!win) {
      window.print();
      return;
    }
    win.document.write(`<!DOCTYPE html><html lang="${state.lang}"><head><meta charset="UTF-8"><title>Dr. Emine Özlem Dengiz — CV</title><style>@page{size:A4;margin:12mm;}body{margin:0;background:#fff;}</style></head><body>${cvHtml}</body></html>`);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 300);
  }

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    // Language toggle
    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(state.lang === "tr" ? "en" : "tr");
      });
    }

    // Print CV
    const printBtn = document.getElementById("printCvBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    // Copy email
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", () => {
        copyToClipboard(DATA.profile.email, t("toast_email_copied"));
      });
    }

    // News category filter
    const newsFilterBar = document.getElementById("newsFilterBar");
    if (newsFilterBar) {
      newsFilterBar.querySelectorAll("[data-news-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          newsFilterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          state.newsCategory = btn.getAttribute("data-news-cat");
          renderNews();
        });
      });
    }

    // Manual Refresh News
    const refreshNewsBtn = document.getElementById("refreshNewsBtn");
    if (refreshNewsBtn) {
      refreshNewsBtn.addEventListener("click", () => fetchNewsFeed(true));
    }

    // Add News Form (Modal)
    const addNewsForm = document.getElementById("addNewsForm");
    const newsDateInput = document.getElementById("newsDateInput");
    if (newsDateInput) {
      newsDateInput.value = new Date().toISOString().slice(0, 10);
    }
    if (addNewsForm) {
      addNewsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!addNewsForm.checkValidity()) {
          addNewsForm.classList.add("was-validated");
          return;
        }

        const titleVal = document.getElementById("newsTitleInput").value.trim();
        const catVal = document.getElementById("newsCategoryInput").value;
        const dateVal = document.getElementById("newsDateInput").value;
        const summaryVal = document.getElementById("newsSummaryInput").value.trim();
        const linkVal = document.getElementById("newsLinkInput").value.trim();
        const pinnedVal = document.getElementById("newsPinnedInput").checked;

        const newItem = {
          id: "custom-" + Date.now(),
          date: dateVal || new Date().toISOString().slice(0, 10),
          category: catVal,
          pinned: pinnedVal,
          titleTr: titleVal,
          titleEn: titleVal,
          summaryTr: summaryVal,
          summaryEn: summaryVal,
          link: linkVal || "",
          linkLabelTr: "Detayları İncele",
          linkLabelEn: "View Details",
          isCustom: true
        };

        state.customNews.unshift(newItem);
        saveCustomNews();
        state.newsCategory = "all";
        if (newsFilterBar) {
          newsFilterBar.querySelectorAll(".filter-btn").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-news-cat") === "all");
          });
        }
        renderNews();

        addNewsForm.reset();
        addNewsForm.classList.remove("was-validated");
        if (newsDateInput) newsDateInput.value = new Date().toISOString().slice(0, 10);
        document.getElementById("newsPinnedInput").checked = true;

        const modalEl = document.getElementById("addNewsModal");
        if (modalEl) {
          addNewsModalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
          addNewsModalInstance.hide();
        }
        showToast(t("toast_news_added"));
      });
    }

    // Publications filter
    const pubFilterBar = document.getElementById("pubFilterBar");
    if (pubFilterBar) {
      pubFilterBar.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          pubFilterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          state.pubFilter = btn.getAttribute("data-filter");
          renderPublications();
        });
      });
    }

    // Publications live search
    const pubSearchInput = document.getElementById("pubSearchInput");
    if (pubSearchInput) {
      pubSearchInput.addEventListener("input", (e) => {
        state.pubSearch = e.target.value;
        renderPublications();
      });
    }

    // Projects filter
    const projFilterBar = document.getElementById("projectFilterBar");
    if (projFilterBar) {
      projFilterBar.querySelectorAll("[data-proj-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          projFilterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          state.projFilter = btn.getAttribute("data-proj-filter");
          renderProjects();
        });
      });
    }

    // Toggle all 20 projects
    const toggleProjectsBtn = document.getElementById("toggleAllProjectsBtn");
    if (toggleProjectsBtn) {
      toggleProjectsBtn.addEventListener("click", () => {
        state.showAllProjects = !state.showAllProjects;
        renderProjects();
      });
    }

        // Toggle all education, experience & publications
    const toggleEducationBtn = document.getElementById("toggleAllEducationBtn");
    if (toggleEducationBtn) {
      toggleEducationBtn.addEventListener("click", () => {
        state.showAllEducation = !state.showAllEducation;
        renderEducation();
      });
    }

    const toggleExperienceBtn = document.getElementById("toggleAllExperienceBtn");
    if (toggleExperienceBtn) {
      toggleExperienceBtn.addEventListener("click", () => {
        state.showAllExperience = !state.showAllExperience;
        renderDuties();
      });
    }

    const togglePubsBtn = document.getElementById("toggleAllPubsBtn");
    if (togglePubsBtn) {
      togglePubsBtn.addEventListener("click", () => {
        state.showAllPubs = !state.showAllPubs;
        renderPublications();
      });
    }



    // Contact form validation & mailto modal
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!contactForm.checkValidity()) {
          contactForm.classList.add("was-validated");
          return;
        }

        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const subject = document.getElementById("senderSubject").value;
        const message = document.getElementById("senderMessage").value.trim();

        const bodyText = `Gönderen: ${name} (${email})\nKonu: ${subject}\n\n${message}`;
        const mailtoUrl = `mailto:${DATA.profile.email}?subject=${encodeURIComponent(
          `[Akademik Portfolyo] ${subject}`
        )}&body=${encodeURIComponent(bodyText)}`;

        const previewEl = document.getElementById("contactMailPreview");
        const linkEl = document.getElementById("contactMailtoLink");
        if (previewEl) {
          previewEl.textContent = `Kime: ${DATA.profile.email}\nKonu: [Akademik Portfolyo] ${subject}\nGönderen: ${name} <${email}>`;
        }
        if (linkEl) {
          linkEl.href = mailtoUrl;
        }

        const modalEl = document.getElementById("contactSuccessModal");
        if (modalEl) {
          contactModalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
          contactModalInstance.show();
        }

        contactForm.reset();
        contactForm.classList.remove("was-validated");
      });
    }

    // Navbar scroll shadow + back to top + mobile collapse close
    const navbar = document.getElementById("mainNavbar");
    const backToTop = document.getElementById("backToTopBtn");
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (navbar) navbar.classList.toggle("scrolled", y > 24);
        if (backToTop) backToTop.classList.toggle("show", y > 360);
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const navCollapseEl = document.getElementById("navbarContent");
    if (navCollapseEl) {
      navCollapseEl.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          if (navCollapseEl.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navCollapseEl).hide();
          }
        });
      });
    }
  }

  /* ========================================================================
     Boot
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

        applyTheme(state.theme);
    applyLanguage(state.lang);
    bindEvents();
    initCounters();
    initScrollReveal();

    // İlk yüklemede ve her 60 saniyede bir haber/duyuru akışını otomatik yenile
    fetchNewsFeed(false);
    setInterval(() => fetchNewsFeed(false), NEWS_AUTO_REFRESH_MS);
  });
})();