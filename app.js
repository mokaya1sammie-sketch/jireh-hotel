(function () {
  let currentLang = localStorage.getItem("jireh_lang") || "en";
  let activeCategory = "all";
  let searchQuery = "";

  // Flip to true when the owner activates direct WhatsApp food ordering
  const ENABLE_WHATSAPP_ORDERING = false;

  const TILE_SVGS = {
    pilau: `
      <svg viewBox="0 0 120 84" class="tile-svg" aria-hidden="true">
        <ellipse cx="60" cy="54" rx="48" ry="22" fill="#f3eee2" stroke="#d4af37" stroke-width="2"/>
        <path d="M28 52 Q60 16 92 52 Z" fill="#b87a3d"/>
        <path d="M35 48 Q60 22 85 48 Z" fill="#cf924e"/>
        <circle cx="52" cy="36" r="2.2" fill="#5c3317"/>
        <circle cx="67" cy="40" r="2.2" fill="#5c3317"/>
        <circle cx="83" cy="52" r="7" fill="#e53935"/>
      </svg>`,
    chicken: `
      <svg viewBox="0 0 120 84" class="tile-svg" aria-hidden="true">
        <ellipse cx="60" cy="54" rx="48" ry="22" fill="#f3eee2" stroke="#d4af37" stroke-width="2"/>
        <ellipse cx="56" cy="44" rx="22" ry="13" transform="rotate(-12 56 44)" fill="#a8431a"/>
        <ellipse cx="55" cy="42" rx="18" ry="9" transform="rotate(-12 55 42)" fill="#cc5a24"/>
        <rect x="74" y="34" width="16" height="6" rx="3" transform="rotate(-25 74 34)" fill="#f5ebd0"/>
        <circle cx="36" cy="54" r="6" fill="#43a047"/>
      </svg>`,
    fish: `
      <svg viewBox="0 0 120 84" class="tile-svg" aria-hidden="true">
        <ellipse cx="60" cy="54" rx="48" ry="22" fill="#f3eee2" stroke="#d4af37" stroke-width="2"/>
        <path d="M26 46 Q56 26 84 46 Q56 64 26 46 Z" fill="#c96f28"/>
        <path d="M82 46 L96 36 L93 46 L96 56 Z" fill="#b35c1e"/>
        <circle cx="76" cy="56" r="6" fill="#fdd835"/>
      </svg>`,
    juice: `
      <svg viewBox="0 0 120 84" class="tile-svg" aria-hidden="true">
        <polygon points="44,22 76,22 71,70 49,70" fill="#ff9800" stroke="#ffffff" stroke-width="2"/>
        <polygon points="46,36 74,36 71,70 49,70" fill="#f57c00"/>
        <circle cx="75" cy="22" r="9" fill="#fdd835"/>
        <line x1="62" y1="10" x2="56" y2="48" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`
  };

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodeURIComponent(text)}`;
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

    const shopBranch = SITE_DATA.branches.find((b) => b.id === "wholesale-shop");
    const mpesaBranch = SITE_DATA.branches.find((b) => b.id === "mpesa-shop");
    const shopBtn = document.getElementById("banner-shop-btn");
    const mpesaBtn = document.getElementById("banner-mpesa-btn");

    if (shopBtn && shopBranch) {
      shopBtn.href = buildWhatsAppUrl(shopBranch[currentLang].waText);
      shopBtn.target = "_blank";
      shopBtn.rel = "noopener";
    }
    if (mpesaBtn && mpesaBranch) {
      mpesaBtn.href = buildWhatsAppUrl(mpesaBranch[currentLang].waText);
      mpesaBtn.target = "_blank";
      mpesaBtn.rel = "noopener";
    }

    document.querySelectorAll(".lang-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });
  }

  function renderPromoTiles() {
    const grid = document.getElementById("promo-tiles-grid");
    grid.innerHTML = SITE_DATA.promoTiles
      .map((tile) => {
        const info = tile[currentLang];
        const svgMarkup = TILE_SVGS[tile.art] || TILE_SVGS.pilau;
        const visualMarkup = tile.image
          ? `<img src="${tile.image}" alt="${info.title}" class="tile-photo" loading="lazy"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
             <div style="display:none;">${svgMarkup}</div>`
          : svgMarkup;

        return `
          <a href="#special-menu" class="promo-tile ${tile.tone}" data-target-cat="${tile.targetCategory}">
            <div class="tile-top">
              <span class="tile-price">${tile.price}</span>
              <h3>${info.title}</h3>
              <p>${info.sub}</p>
            </div>
            <div class="tile-visual">${visualMarkup}</div>
          </a>
        `;
      })
      .join("");
  }

  function renderCategoryTabs() {
    const tabsWrap = document.getElementById("category-tabs");
    const t = SITE_DATA.ui[currentLang];

    const allButton = `<button type="button" class="tab-btn ${activeCategory === "all" ? "active" : ""}" data-cat="all">${t.allTab}</button>`;
    const categoryButtons = SITE_DATA.categories
      .map(
        (cat) =>
          `<button type="button" class="tab-btn ${activeCategory === cat.id ? "active" : ""}" data-cat="${cat.id}">${cat.title[currentLang]}</button>`
      )
      .join("");

    tabsWrap.innerHTML = allButton + categoryButtons;
  }

  function renderMenu() {
    const container = document.getElementById("menu-container");
    const t = SITE_DATA.ui[currentLang];
    const query = searchQuery.trim().toLowerCase();
    let totalMatches = 0;

    const visibleCategories =
      activeCategory === "all" || query.length > 0
        ? SITE_DATA.categories
        : SITE_DATA.categories.filter((c) => c.id === activeCategory);

    const sectionsHtml = visibleCategories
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
            const tagHtml = item.tag ? `<span class="item-tag">${item.tag}</span>` : "";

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
                <span class="item-name">${dishName}${tagHtml}</span>
                <span class="dotted-leader" aria-hidden="true"></span>
                <span class="item-price">${item.price}</span>
                ${orderBtnHtml}
              </li>
            `;
          })
          .join("");

        return `
          <section id="${cat.id}" class="menu-section">
            <h3>${cat.title[currentLang]}</h3>
            <ul class="menu-list">${itemsHtml}</ul>
          </section>
        `;
      })
      .join("");

    container.innerHTML =
      totalMatches === 0
        ? `<div class="empty-state">${t.noResults}</div>`
        : sectionsHtml;
  }

  function renderBranches() {
    const grid = document.getElementById("branches-grid");
    const t = SITE_DATA.ui[currentLang];

    grid.innerHTML = SITE_DATA.branches
      .map((branch) => {
        const info = branch[currentLang];
        const highlightsHtml = info.highlights.map((line) => `<li>${line}</li>`).join("");

        const mapsActionHtml = branch.mapsUrl
          ? `<a class="btn-maps" href="${branch.mapsUrl}" target="_blank" rel="noopener">${t.openMapsBtn}</a>`
          : `<p class="muted-note">${t.mapsComingSoon}</p>`;

        const primaryHref =
          branch.id === "restaurant" ? `tel:${branch.telHref}` : buildWhatsAppUrl(info.waText);
        const primaryAttrs = branch.id === "restaurant" ? "" : `target="_blank" rel="noopener"`;

        return `
          <article class="branch-card ${branch.theme}">
            <span class="branch-badge">${info.badge}</span>
            <h3>${info.name}</h3>
            <p class="branch-meta"><strong>Location:</strong> ${info.location}</p>
            <p class="branch-meta"><strong>Hours:</strong> ${info.hours}</p>
            <p class="branch-meta"><strong>Phone:</strong> <a href="tel:${branch.telHref}">${branch.phone}</a></p>
            <ul class="branch-highlights">${highlightsHtml}</ul>
            ${mapsActionHtml}
            <a class="btn-branch" href="${primaryHref}" ${primaryAttrs}>${info.ctaLabel}</a>
          </article>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderStaticTexts();
    renderPromoTiles();
    renderCategoryTabs();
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

    document.getElementById("category-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      renderCategoryTabs();
      renderMenu();
    });

    document.getElementById("promo-tiles-grid").addEventListener("click", (e) => {
      const tile = e.target.closest(".promo-tile");
      if (!tile) return;
      activeCategory = tile.dataset.targetCat || "all";
      renderCategoryTabs();
      renderMenu();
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