(function () {
  let currentLang = localStorage.getItem("jireh_lang") || "en";
  let searchQuery = "";

  // Set true when restaurant owner approves direct WhatsApp food ordering
  const ENABLE_WHATSAPP_ORDERING = false;

  const DISH_SVGS = {
    pilau: `
      <svg viewBox="0 0 120 84" class="dish-svg" aria-hidden="true">
        <defs>
          <radialGradient id="plateGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="85%" stop-color="#e8e2d2"/>
            <stop offset="100%" stop-color="#c9bfa6"/>
          </radialGradient>
        </defs>
        <ellipse cx="60" cy="54" rx="48" ry="22" fill="url(#plateGrad)" stroke="#d4af37" stroke-width="2"/>
        <path d="M28 52 Q60 16 92 52 Z" fill="#b87a3d"/>
        <path d="M35 48 Q60 22 85 48 Z" fill="#cf924e"/>
        <circle cx="52" cy="36" r="2.2" fill="#5c3317"/>
        <circle cx="67" cy="40" r="2.2" fill="#5c3317"/>
        <circle cx="59" cy="31" r="2" fill="#2e7d32"/>
        <circle cx="83" cy="52" r="7" fill="#e53935"/>
        <circle cx="83" cy="52" r="4.5" fill="#ff8a80"/>
        <path d="M22 50 Q34 40 44 53 Q30 58 22 50 Z" fill="#f3d59b" stroke="#c89d54" stroke-width="1"/>
      </svg>`,
    chicken: `
      <svg viewBox="0 0 120 84" class="dish-svg" aria-hidden="true">
        <ellipse cx="60" cy="54" rx="48" ry="22" fill="#f7f4eb" stroke="#d4af37" stroke-width="2"/>
        <ellipse cx="56" cy="44" rx="22" ry="13" transform="rotate(-12 56 44)" fill="#a8431a"/>
        <ellipse cx="55" cy="42" rx="18" ry="9" transform="rotate(-12 55 42)" fill="#cc5a24"/>
        <rect x="74" y="34" width="16" height="6" rx="3" transform="rotate(-25 74 34)" fill="#f5ebd0"/>
        <circle cx="90" cy="31" r="4" fill="#f5ebd0"/>
        <circle cx="34" cy="53" r="6" fill="#43a047"/>
        <circle cx="42" cy="56" r="5" fill="#66bb6a"/>
      </svg>`,
    fish: `
      <svg viewBox="0 0 120 84" class="dish-svg" aria-hidden="true">
        <ellipse cx="60" cy="54" rx="48" ry="22" fill="#f7f4eb" stroke="#d4af37" stroke-width="2"/>
        <path d="M26 46 Q56 26 84 46 Q56 64 26 46 Z" fill="#c96f28"/>
        <path d="M82 46 L96 36 L93 46 L96 56 Z" fill="#b35c1e"/>
        <path d="M44 39 L48 53 M54 37 L58 55 M64 39 L68 53" stroke="#7c360c" stroke-width="2" stroke-linecap="round"/>
        <circle cx="36" cy="44" r="2.3" fill="#fff8e1"/>
        <circle cx="76" cy="56" r="6" fill="#fdd835"/>
      </svg>`,
    chips: `
      <svg viewBox="0 0 120 84" class="dish-svg" aria-hidden="true">
        <ellipse cx="60" cy="55" rx="46" ry="20" fill="#f7f4eb" stroke="#d4af37" stroke-width="2"/>
        <g stroke="#e04f26" stroke-width="5" stroke-linecap="round">
          <line x1="36" y1="50" x2="54" y2="28"/>
          <line x1="46" y1="52" x2="64" y2="26"/>
          <line x1="56" y1="53" x2="72" y2="28"/>
          <line x1="66" y1="51" x2="82" y2="32"/>
          <line x1="40" y1="44" x2="78" y2="46"/>
        </g>
        <g stroke="#f4b41a" stroke-width="3" stroke-linecap="round">
          <line x1="37" y1="49" x2="53" y2="29"/>
          <line x1="47" y1="51" x2="63" y2="27"/>
          <line x1="57" y1="52" x2="71" y2="29"/>
        </g>
        <circle cx="58" cy="38" r="2.5" fill="#2e7d32"/>
        <circle cx="66" cy="43" r="2.5" fill="#2e7d32"/>
      </svg>`,
    juice: `
      <svg viewBox="0 0 120 84" class="dish-svg" aria-hidden="true">
        <polygon points="44,22 76,22 71,70 49,70" fill="#ff9800" stroke="#ffffff" stroke-width="2"/>
        <polygon points="46,36 74,36 71,70 49,70" fill="#f57c00"/>
        <circle cx="75" cy="22" r="9" fill="#fdd835" stroke="#f9a825" stroke-width="1.5"/>
        <line x1="62" y1="10" x2="56" y2="48" stroke="#2e7d32" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`
  };

  function buildWhatsAppUrl(messageText) {
    return `https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  }

  function renderStaticTexts() {
    const t = SITE_DATA.ui[currentLang];
    document.documentElement.lang = currentLang === "sw" ? "sw" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });

    const searchInput = document.getElementById("menu-search");
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;

    const feedbackBtn = document.getElementById("feedback-wa-btn");
    if (feedbackBtn) feedbackBtn.href = buildWhatsAppUrl(t.feedbackWaMsg);

    document.querySelectorAll(".lang-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });
  }

  function renderNav() {
    const navContainer = document.getElementById("nav-scroll");
    const t = SITE_DATA.ui[currentLang];

    const categoryLinks = SITE_DATA.categories
      .map((cat) => `<a href="#${cat.id}">${cat.title[currentLang]}</a>`)
      .join("");

    navContainer.innerHTML = `
      ${categoryLinks}
      <a href="#busia-locations" class="nav-branches-pill">${t.navBranches}</a>
    `;
  }

  function renderSpecials() {
    const grid = document.getElementById("specials-grid");
    grid.innerHTML = SITE_DATA.specials
      .map((item) => {
        const localized = item[currentLang];
        const svgMarkup = DISH_SVGS[item.art] || DISH_SVGS.pilau;
        const photoMarkup = item.image
          ? `<img src="${item.image}" alt="${localized.name}" class="special-photo" loading="lazy"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />`
          : "";
        const artStyle = item.image ? 'style="display:none;"' : "";

        return `
          <article class="special-card">
            <div class="special-visual">
              ${photoMarkup}
              <div class="special-art" ${artStyle}>${svgMarkup}</div>
              <span class="special-price">${item.price}</span>
            </div>
            <div class="special-body">
              <h3>${localized.name}</h3>
              <p>${localized.tag}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderMenu() {
    const container = document.getElementById("menu-container");
    const t = SITE_DATA.ui[currentLang];
    const query = searchQuery.trim().toLowerCase();
    let totalMatches = 0;

    const sectionsHtml = SITE_DATA.categories
      .map((cat) => {
        const filteredItems = cat.items.filter((item) => {
          if (!query) return true;
          return (
            item.en.toLowerCase().includes(query) ||
            item.sw.toLowerCase().includes(query) ||
            cat.title.en.toLowerCase().includes(query) ||
            cat.title.sw.toLowerCase().includes(query)
          );
        });

        if (filteredItems.length === 0) return "";
        totalMatches += filteredItems.length;

        const itemsHtml = filteredItems
          .map((item) => {
            const dishName = item[currentLang];
            const thumbHtml = item.image
              ? `<img src="${item.image}" alt="${dishName}" class="item-thumb" loading="lazy" onerror="this.style.display='none';" />`
              : "";

            const orderMsg =
              currentLang === "sw"
                ? `Habari Jireh Hotel Busia, ningependa kuagiza: ${dishName} (${item.price})`
                : `Hello Jireh Hotel Busia, I would like to order: ${dishName} (${item.price})`;

            const orderBtnHtml = ENABLE_WHATSAPP_ORDERING
              ? `<a class="btn-order" href="${buildWhatsAppUrl(orderMsg)}" target="_blank" rel="noopener">${t.orderBtn}</a>`
              : "";

            return `
              <li class="menu-item">
                ${thumbHtml}
                <div class="item-info">
                  <span class="item-name">${dishName}</span>
                </div>
                <div class="item-actions">
                  <span class="item-price">${item.price}</span>
                  ${orderBtnHtml}
                </div>
              </li>
            `;
          })
          .join("");

        return `
          <section id="${cat.id}" class="menu-section">
            <h2>${cat.title[currentLang]}</h2>
            <ul class="menu-list">${itemsHtml}</ul>
          </section>
        `;
      })
      .join("");

    if (totalMatches === 0) {
      container.innerHTML = `<div class="empty-state">${t.noResults}</div>`;
    } else {
      container.innerHTML = sectionsHtml;
    }
  }

  function renderBranches() {
    const grid = document.getElementById("branches-grid");
    const t = SITE_DATA.ui[currentLang];

    grid.innerHTML = SITE_DATA.branches
      .map((branch) => {
        const info = branch[currentLang];
        const highlightsHtml = info.highlights
          .map((line) => `<li>${line}</li>`)
          .join("");

        const mapsActionHtml = branch.mapsUrl
          ? `<a class="btn-maps" href="${branch.mapsUrl}" target="_blank" rel="noopener">${t.openMapsBtn}</a>`
          : `<p class="muted-note">${t.mapsComingSoon}</p>`;

        const primaryActionHref =
          branch.id === "restaurant"
            ? `tel:${branch.telHref}`
            : buildWhatsAppUrl(info.waText);

        const primaryActionAttrs =
          branch.id === "restaurant" ? "" : `target="_blank" rel="noopener"`;

        return `
          <article class="branch-card ${branch.theme}">
            <span class="branch-badge">${info.badge}</span>
            <h3>${info.name}</h3>
            <p class="branch-meta"><strong>📍</strong> ${info.location}</p>
            <p class="branch-meta"><strong>🕒</strong> ${info.hours}</p>
            <p class="branch-meta"><strong>📞</strong> <a href="tel:${branch.telHref}">${branch.phone}</a></p>
            <ul class="branch-highlights">${highlightsHtml}</ul>
            ${mapsActionHtml}
            <a class="btn-branch" href="${primaryActionHref}" ${primaryActionAttrs}>
              ${info.ctaLabel}
            </a>
          </article>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderStaticTexts();
    renderNav();
    renderSpecials();
    renderMenu();
    renderBranches();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();

    document.getElementById("lang-toggle").addEventListener("click", (e) => {
      const btn = e.target.closest(".lang-pill");
      if (!btn) return;
      currentLang = btn.dataset.lang;
      localStorage.setItem("jireh_lang", currentLang);
      renderAll();
    });

    const searchInput = document.getElementById("menu-search");
    const clearBtn = document.getElementById("clear-search-btn");

    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      clearBtn.hidden = searchQuery.length === 0;
      renderMenu();
    });

    clearBtn.addEventListener("click", () => {
      searchQuery = "";
      searchInput.value = "";
      clearBtn.hidden = true;
      renderMenu();
      searchInput.focus();
    });
  });
})();