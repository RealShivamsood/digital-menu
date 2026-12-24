(function () {
  "use strict";

  const FONT_STACKS = {
    system: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    rounded: 'ui-rounded, "Hiragino Maru Gothic ProN", Quicksand, system-ui, sans-serif',
    editorial: '"Trebuchet MS", "Segoe UI", Arial, sans-serif'
  };

  const LOCAL_DRAFT_KEY = "cafe_menu_draft_config_v1";
  const CART_KEY_PREFIX = "cafe_menu_cart_v1_";

  let config = null;
  let activeCategory = "all";
  let activeDiet = "all";
  let searchQuery = "";
  let cart = {};
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function slugify(str) {
    return String(str || "store")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "store";
  }

  function formatPrice(amount) {
    const num = Number(amount) || 0;
    const formatted = Number.isInteger(num) ? String(num) : num.toFixed(2);
    const cur = (config.ordering && config.ordering.currency) || "₹";
    const pos = (config.ordering && config.ordering.currencyPosition) || "before";
    return pos === "after" ? `${formatted} ${cur}` : `${cur}${formatted}`;
  }

  function sanitizeDigits(val) {
    return String(val || "").replace(/\D+/g, "");
  }

  function decodeBase64UrlJson(b64url) {
    const pad = "=".repeat((4 - (b64url.length % 4)) % 4);
    const b64 = (b64url + pad).replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const text = new TextDecoder().decode(bytes);
    return JSON.parse(text);
  }

  function parseCsvMenu(csvText, baseConfig) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;

    for (let i = 0; i < csvText.length; i++) {
      const ch = csvText[i];
      const next = csvText[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell.trim());
        cell = "";
      } else if (ch === "\n" || (ch === "\r" && next === "\n")) {
        if (ch === "\r") i++;
        row.push(cell.trim());
        if (row.some((c) => c !== "")) rows.push(row);
        row = [];
        cell = "";
      } else if (ch !== "\r") {
        cell += ch;
      }
    }
    if (cell !== "" || row.length > 0) {
      row.push(cell.trim());
      if (row.some((c) => c !== "")) rows.push(row);
    }

    if (rows.length < 2) return baseConfig;
    const header = rows[0].map((h) => h.toLowerCase());
    const idxCat = header.findIndex((h) => h.includes("category"));
    const idxName = header.findIndex((h) => h === "name" || h.includes("item") || h.includes("dish"));
    const idxPrice = header.findIndex((h) => h.includes("price"));
    const idxDesc = header.findIndex((h) => h.includes("desc"));
    const idxDiet = header.findIndex((h) => h.includes("diet") || h.includes("veg"));
    const idxAvail = header.findIndex((h) => h.includes("avail") || h.includes("stock"));

    if (idxCat === -1 || idxName === -1 || idxPrice === -1) {
      throw new Error("CSV must have Category, Name, and Price columns.");
    }

    const catMap = new Map();
    let count = 0;
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      const catName = r[idxCat] || "Menu";
      const itemName = r[idxName];
      const price = parseFloat((r[idxPrice] || "0").replace(/[^0-9.]/g, ""));
      if (!itemName || Number.isNaN(price)) continue;

      if (!catMap.has(catName)) {
        catMap.set(catName, { id: slugify(catName) + "-" + (catMap.size + 1), name: catName, items: [] });
      }
      count++;
      const item = {
        id: slugify(itemName) + "-" + count,
        name: itemName,
        price
      };
      if (idxDesc >= 0 && r[idxDesc]) item.description = r[idxDesc];
      if (idxDiet >= 0 && r[idxDiet]) {
        const d = r[idxDiet].toLowerCase();
        if (d.includes("non")) item.diet = "non-veg";
        else if (d.includes("egg")) item.diet = "egg";
        else if (d.includes("veg")) item.diet = "veg";
      }
      if (idxAvail >= 0 && r[idxAvail]) {
        const a = r[idxAvail].toLowerCase();
        if (["false", "no", "0", "out", "sold out"].includes(a)) {
          item.available = false;
        }
      }
      catMap.get(catName).items.push(item);
    }

    return Object.assign({}, baseConfig, { categories: Array.from(catMap.values()) });
  }

  function normalizeConfig(raw) {
    const fallback = window.DEFAULT_SITE_CONFIG || {};
    const merged = {
      version: raw.version || 1,
      business: Object.assign({}, fallback.business, raw.business),
      theme: {
        preset: (raw.theme && raw.theme.preset) || (fallback.theme && fallback.theme.preset) || "classic-wine-gold",
        fontStyle: (raw.theme && raw.theme.fontStyle) || "system",
        colors: Object.assign({}, fallback.theme && fallback.theme.colors, raw.theme && raw.theme.colors)
      },
      ordering: Object.assign({}, fallback.ordering, raw.ordering, {
        fields: Object.assign({}, fallback.ordering && fallback.ordering.fields, raw.ordering && raw.ordering.fields)
      }),
      features: Object.assign({}, fallback.features, raw.features),
      categories: Array.isArray(raw.categories) ? raw.categories : (fallback.categories || [])
    };

    if (!Array.isArray(merged.ordering.orderTypes) || merged.ordering.orderTypes.length === 0) {
      merged.ordering.orderTypes = fallback.ordering.orderTypes;
    }

    // Ensure every category and item has a stable unique id
    const seenIds = new Set();
    merged.categories = merged.categories.map((cat, ci) => {
      const catId = cat.id || slugify(cat.name || `cat-${ci + 1}`);
      const items = (Array.isArray(cat.items) ? cat.items : []).map((item, ii) => {
        let id = item.id || `${catId}-${ii + 1}`;
        while (seenIds.has(id)) id += "-x";
        seenIds.add(id);
        return Object.assign({}, item, {
          id,
          price: Number(item.price) || 0,
          available: item.available !== false
        });
      });
      return { id: catId, name: cat.name || `Category ${ci + 1}`, items };
    });

    return merged;
  }

  function showBanner(text, showExit) {
    const banner = $("previewBanner");
    $("previewBannerText").textContent = text;
    $("exitPreviewLink").hidden = !showExit;
    banner.hidden = false;
  }

  async function loadConfig() {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash || "";

    // 1. Live iframe preview mode from admin.html
    if (params.get("preview") === "live") {
      try {
        const draft = localStorage.getItem(LOCAL_DRAFT_KEY);
        if (draft) return normalizeConfig(JSON.parse(draft));
      } catch (e) { /* ignore */ }
    }

    // 2. Local draft preview mode
    if (params.get("preview") === "local") {
      try {
        const draft = localStorage.getItem(LOCAL_DRAFT_KEY);
        if (draft) {
          showBanner("Previewing unsaved changes from Menu Studio", true);
          return normalizeConfig(JSON.parse(draft));
        }
      } catch (e) { /* ignore */ }
    }

    // 4. Shared URL hash config (#cfg=...)
    if (hash.startsWith("#cfg=")) {
      try {
        const decoded = decodeBase64UrlJson(hash.slice(5));
        showBanner("Viewing shared menu configuration", true);
        return normalizeConfig(decoded);
      } catch (e) {
        showToast("Could not read shared config link. Showing default menu.");
      }
    }

    // 5. External JSON or Google Sheets CSV (?config=...)
    const remoteUrl = params.get("config");
    if (remoteUrl) {
      try {
        const res = await fetch(remoteUrl, { cache: "no-store" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const text = await res.text();
        if (text.trim().startsWith("{")) {
          return normalizeConfig(JSON.parse(text));
        }
        return normalizeConfig(parseCsvMenu(text, window.DEFAULT_SITE_CONFIG || {}));
      } catch (e) {
        showToast("Could not load remote menu config. Showing default menu.");
      }
    }

    // 6. Hosted /config.json (skip fetch on file:// to avoid CORS noise)
    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch("./config.json?v=" + Date.now(), { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          return normalizeConfig(json);
        }
      } catch (e) {
        // Fall through to embedded config.js
      }
    }

    // 7. Embedded fallback config.js
    return normalizeConfig(window.DEFAULT_SITE_CONFIG || {});
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    const c = (theme && theme.colors) || {};
    const map = {
      "--wine": c.wine,
      "--wine2": c.wine2,
      "--header-end": c.headerEnd,
      "--gold": c.gold,
      "--tagline": c.tagline,
      "--cream": c.cream,
      "--ink": c.ink,
      "--green": c.green,
      "--card-bg": c.cardBg,
      "--card-border": c.cardBorder,
      "--notice-bg": c.noticeBg,
      "--notice-border": c.noticeBorder,
      "--muted": c.muted,
      "--stepper-bg": c.stepperBg,
      "--footer-text": c.footerText
    };
    Object.entries(map).forEach(([cssVar, val]) => {
      if (val) root.style.setProperty(cssVar, val);
    });

    const fontStack = FONT_STACKS[(theme && theme.fontStyle) || "system"] || FONT_STACKS.system;
    root.style.setProperty("--font-stack", fontStack);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta && c.wine) themeMeta.setAttribute("content", c.wine);
  }

  function getCartStorageKey() {
    return CART_KEY_PREFIX + slugify(config.business.name);
  }

  function loadCart() {
    if (!config.features.persistCart) {
      cart = {};
      return;
    }
    try {
      const raw = localStorage.getItem(getCartStorageKey());
      const parsed = raw ? JSON.parse(raw) : {};
      // Drop items that no longer exist or are unavailable
      const validIds = new Set();
      config.categories.forEach((cat) =>
        cat.items.forEach((item) => {
          if (item.available !== false) validIds.add(item.id);
        })
      );
      cart = {};
      Object.entries(parsed).forEach(([id, qty]) => {
        if (validIds.has(id) && Number(qty) > 0) cart[id] = Number(qty);
      });
    } catch (e) {
      cart = {};
    }
  }

  function saveCart() {
    if (!config.features.persistCart) return;
    try {
      localStorage.setItem(getCartStorageKey(), JSON.stringify(cart));
    } catch (e) { /* ignore quota */ }
  }

  function findItem(itemId) {
    for (const cat of config.categories) {
      const found = cat.items.find((it) => it.id === itemId);
      if (found) return found;
    }
    return null;
  }

  function getCartStats() {
    let count = 0;
    let total = 0;
    const lines = [];
    for (const [id, qty] of Object.entries(cart)) {
      if (qty <= 0) continue;
      const item = findItem(id);
      if (!item) continue;
      count += qty;
      const subtotal = item.price * qty;
      total += subtotal;
      lines.push({ item, qty, subtotal });
    }
    return { count, total, lines };
  }

  function applyStaticContent() {
    const b = config.business;
    const o = config.ordering;
    const f = config.features;

    document.title = b.subtitle ? `${b.name} — ${b.subtitle}` : b.name;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute("content", `${b.name}: ${b.tagline || ""} ${b.introText || ""}`.trim());
    }

    $("bizName").textContent = b.name;
    $("bizTagline").textContent = b.tagline || "";
    $("bizTagline").hidden = !b.tagline;

    $("bizSubtitle").textContent = b.subtitle || "";
    $("bizSubtitle").hidden = !f.showSubtitle || !b.subtitle;

    const fullWaDigits = sanitizeDigits(b.countryCode) + sanitizeDigits(b.whatsappNumber);
    const displayPhone = b.displayPhone || b.whatsappNumber || "";
    const waText = `${b.whatsappLabelPrefix || "WhatsApp:"} ${displayPhone}`.trim();
    const waLink = $("waLink");
    waLink.textContent = waText;
    waLink.href = fullWaDigits ? `https://wa.me/${fullWaDigits}` : "#";
    waLink.hidden = !fullWaDigits;

    const callLink = $("callLink");
    callLink.textContent = b.callLabel || "Call Us";
    callLink.href = fullWaDigits ? `tel:+${fullWaDigits}` : "#";
    callLink.hidden = !f.showCallButton || !fullWaDigits;

    const withBizName = (str) => String(str || "").replace(/\{businessName\}/g, b.name || "");

    const introEl = $("bizIntro");
    introEl.innerHTML = "";
    if (b.introText) {
      const strong = document.createElement("strong");
      strong.textContent = withBizName(b.introText);
      introEl.appendChild(strong);
      introEl.hidden = false;
    } else {
      introEl.hidden = true;
    }

    const noticeEl = $("bizNotice");
    noticeEl.textContent = withBizName(b.noticeText);
    noticeEl.hidden = !f.showNotice || !b.noticeText;

    $("searchInput").placeholder = b.searchPlaceholder || "Search dishes...";
    $("checkoutBtn").textContent = o.checkoutButtonText || "View Cart & Order →";
    $("submitOrderBtn").textContent = o.submitButtonText || "Send Order on WhatsApp";
    $("copyOrderBtn").hidden = !f.showCopyOrderButton;

    // Show dietary filter pills only if feature enabled AND at least one item has a diet tag
    const hasDietTags = config.categories.some((cat) =>
      cat.items.some((item) => item.diet === "veg" || item.diet === "non-veg" || item.diet === "egg")
    );
    $("dietaryFilters").hidden = !(f.showDietaryFilters && hasDietTags);
    if ($("dietaryFilters").hidden) activeDiet = "all";

    // Footer
    $("footerName").textContent = b.name;
    $("footerAddress").textContent = b.address || "";
    $("footerAddress").hidden = !b.address;
    $("footerPhone").textContent = waText;
    $("footerPhone").hidden = !displayPhone;
    $("footerNote").textContent = b.footerNote || "";
    $("footerNote").hidden = !b.footerNote;
    $("footerConfigLink").hidden = !f.showConfigLink;

    // Order form labels & order types
    const fld = o.fields || {};
    $("tableLabel").textContent = fld.tableLabel || "Table number";
    $("tableNumber").placeholder = fld.tablePlaceholder || "Enter your table number";
    $("addressLabel").textContent = fld.addressLabel || "Delivery address";
    $("deliveryAddress").placeholder = fld.addressPlaceholder || "House/Street, area, landmark";
    $("nameLabel").textContent = fld.nameLabel || "Your name";
    $("customerName").placeholder = fld.namePlaceholder || "Name (optional)";
    $("customerName").required = !!fld.nameRequired;
    $("phoneLabel").textContent = fld.phoneLabel || "Phone number";
    $("customerPhone").placeholder = fld.phonePlaceholder || "Your contact number";
    $("customerPhone").required = !!fld.phoneRequired;
    $("notesLabel").textContent = fld.notesLabel || "Special instructions";
    $("orderNotes").placeholder = fld.notesPlaceholder || "Less spicy, no onion, etc. (optional)";

    const orderSelect = $("orderType");
    const prevValue = orderSelect.value;
    orderSelect.innerHTML = "";
    const enabledTypes = o.orderTypes.filter((t) => t.enabled !== false);
    enabledTypes.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.label;
      orderSelect.appendChild(opt);
    });
    if (enabledTypes.some((t) => t.id === prevValue)) {
      orderSelect.value = prevValue;
    }
    updateConditionalFields();
  }

  function updateConditionalFields() {
    const selectedId = $("orderType").value;
    const typeCfg = (config.ordering.orderTypes || []).find((t) => t.id === selectedId);
    const needTable = !!(typeCfg && typeCfg.requiresTable);
    const needAddr = !!(typeCfg && typeCfg.requiresAddress);

    $("tableField").hidden = !needTable;
    $("tableNumber").required = needTable;

    $("addressField").hidden = !needAddr;
    $("deliveryAddress").required = needAddr;
  }

  function renderTabs() {
    const tabsEl = $("categoryTabs");
    tabsEl.innerHTML = "";

    const validCats = config.categories.filter((c) => c.items.length > 0);
    if (activeCategory !== "all" && !validCats.some((c) => c.id === activeCategory)) {
      activeCategory = "all";
    }

    const makeTab = (id, label) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab" + (activeCategory === id ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", activeCategory === id ? "true" : "false");
      btn.textContent = label;
      btn.addEventListener("click", () => {
        activeCategory = id;
        renderTabs();
        renderMenu();
        const activeBtn = tabsEl.querySelector(".tab.active");
        if (activeBtn && activeBtn.scrollIntoView) {
          activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
        const menuTop = $("menuContainer").getBoundingClientRect().top + window.scrollY;
        if (window.scrollY > menuTop - 120) {
          window.scrollTo({ top: Math.max(0, menuTop - 130), behavior: "smooth" });
        }
      });
      return btn;
    };

    tabsEl.appendChild(makeTab("all", "All"));
    validCats.forEach((cat) => tabsEl.appendChild(makeTab(cat.id, cat.name)));
  }

  function createItemControl(item) {
    if (item.available === false) {
      const sold = document.createElement("span");
      sold.className = "sold-out-tag";
      sold.textContent = "Unavailable";
      return sold;
    }

    const qty = cart[item.id] || 0;
    if (qty <= 0) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "add-btn";
      btn.textContent = "Add +";
      btn.setAttribute("aria-label", `Add ${item.name} to cart`);
      btn.addEventListener("click", () => changeQty(item.id, 1));
      return btn;
    }

    const wrap = document.createElement("div");
    wrap.className = "qty";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Remove one ${item.name}`);
    minus.addEventListener("click", () => changeQty(item.id, -1));

    const count = document.createElement("span");
    count.textContent = String(qty);

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Add one more ${item.name}`);
    plus.addEventListener("click", () => changeQty(item.id, 1));

    wrap.append(minus, count, plus);
    return wrap;
  }

  function renderMenu() {
    const container = $("menuContainer");
    container.innerHTML = "";

    const q = searchQuery.trim().toLowerCase();
    let totalRendered = 0;

    config.categories.forEach((cat) => {
      if (activeCategory !== "all" && cat.id !== activeCategory) return;

      const items = cat.items.filter((item) => {
        if (activeDiet !== "all") {
          if (activeDiet === "veg" && item.diet !== "veg") return false;
          if (activeDiet === "non-veg" && item.diet !== "non-veg" && item.diet !== "egg") return false;
        }
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          cat.name.toLowerCase().includes(q) ||
          (item.description && item.description.toLowerCase().includes(q))
        );
      });

      if (items.length === 0) return;
      totalRendered += items.length;

      const sec = document.createElement("section");
      sec.className = "section";

      const h2 = document.createElement("h2");
      const titleSpan = document.createElement("span");
      titleSpan.textContent = cat.name;
      h2.appendChild(titleSpan);
      sec.appendChild(h2);

      const grid = document.createElement("div");
      grid.className = "grid";

      items.forEach((item) => {
        const card = document.createElement("article");
        card.className = "item" + (item.available === false ? " out-of-stock" : "");
        card.dataset.itemId = item.id;

        const info = document.createElement("div");
        info.className = "item-info";

        const nameRow = document.createElement("div");
        nameRow.className = "item-name-row";

        if (item.diet === "veg" || item.diet === "non-veg" || item.diet === "egg") {
          const dot = document.createElement("span");
          dot.className = `diet-dot ${item.diet}`;
          dot.title = item.diet === "veg" ? "Vegetarian" : item.diet === "egg" ? "Contains Egg" : "Non-Vegetarian";
          nameRow.appendChild(dot);
        }

        const nameEl = document.createElement("div");
        nameEl.className = "item-name";
        nameEl.textContent = item.name;
        nameRow.appendChild(nameEl);
        info.appendChild(nameRow);

        if (config.features.showDescriptions && item.description) {
          const desc = document.createElement("div");
          desc.className = "item-desc";
          desc.textContent = item.description;
          info.appendChild(desc);
        }

        const metaText = String(item.meta || config.business.itemMeta || "").replace(/\{businessName\}/g, config.business.name || "");
        if (metaText) {
          const meta = document.createElement("div");
          meta.className = "item-meta";
          meta.textContent = metaText;
          info.appendChild(meta);
        }

        const right = document.createElement("div");
        right.className = "item-right";

        const price = document.createElement("div");
        price.className = "price";
        price.textContent = formatPrice(item.price);

        const ctrlWrap = document.createElement("div");
        ctrlWrap.className = "control";
        ctrlWrap.appendChild(createItemControl(item));

        right.append(price, ctrlWrap);
        card.append(info, right);
        grid.appendChild(card);
      });

      sec.appendChild(grid);
      container.appendChild(sec);
    });

    if (totalRendered === 0) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = config.business.emptySearchText || "No dishes found. Try another search.";
      container.appendChild(empty);
    }
  }

  function updateCardControl(itemId) {
    const item = findItem(itemId);
    if (!item) return;
    document.querySelectorAll(`.item[data-item-id="${CSS.escape(itemId)}"] .control`).forEach((ctrl) => {
      ctrl.innerHTML = "";
      ctrl.appendChild(createItemControl(item));
    });
  }

  function updateCartBar() {
    const { count, total } = getCartStats();
    const label = count === 1 ? "item" : "items";
    $("cartCount").textContent = `${count} ${label} · ${formatPrice(total)}`;
  }

  function changeQty(itemId, delta) {
    const next = (cart[itemId] || 0) + delta;
    if (next <= 0) {
      delete cart[itemId];
    } else {
      cart[itemId] = next;
    }
    saveCart();
    updateCardControl(itemId);
    updateCartBar();
    if ($("cartDialog").open) {
      renderCartModalLines();
      if (getCartStats().count === 0) {
        $("cartDialog").close();
      }
    }
  }

  function renderCartModalLines() {
    const { total, lines } = getCartStats();
    const linesEl = $("cartLines");
    linesEl.innerHTML = "";

    lines.forEach(({ item, qty, subtotal }) => {
      const row = document.createElement("div");
      row.className = "cart-line";

      const name = document.createElement("div");
      name.className = "cart-line-name";
      name.textContent = config.features.showModalQuantityControls
        ? item.name
        : `${item.name} × ${qty}`;

      const right = document.createElement("div");
      right.className = "cart-line-right";

      if (config.features.showModalQuantityControls) {
        const stepper = document.createElement("div");
        stepper.className = "qty";
        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "−";
        minus.setAttribute("aria-label", `Decrease ${item.name}`);
        minus.addEventListener("click", () => changeQty(item.id, -1));
        const num = document.createElement("span");
        num.textContent = String(qty);
        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.setAttribute("aria-label", `Increase ${item.name}`);
        plus.addEventListener("click", () => changeQty(item.id, 1));
        stepper.append(minus, num, plus);
        right.appendChild(stepper);
      }

      const price = document.createElement("div");
      price.className = "cart-line-price";
      price.textContent = formatPrice(subtotal);
      right.appendChild(price);

      row.append(name, right);
      linesEl.appendChild(row);
    });

    $("cartTotal").textContent = `Total: ${formatPrice(total)}`;
  }

  function openCart() {
    const { count } = getCartStats();
    if (count === 0) {
      alert(config.ordering.emptyCartAlert || "Please add at least one dish to your cart.");
      return;
    }
    renderCartModalLines();
    updateConditionalFields();
    $("cartDialog").showModal();
  }

  function buildOrderMessage() {
    const { total, lines } = getCartStats();
    const b = config.business;
    const o = config.ordering;
    const selectedId = $("orderType").value;
    const typeCfg = (o.orderTypes || []).find((t) => t.id === selectedId);
    const typeLabel = typeCfg ? typeCfg.label : selectedId;

    const header = (o.messageHeader || "Hello {businessName}! I would like to place an order:")
      .replace(/\{businessName\}/g, b.name);

    const out = [header, ""];
    lines.forEach(({ item, qty, subtotal }) => {
      out.push(`• ${item.name} × ${qty} = ${formatPrice(subtotal)}`);
    });
    out.push("");
    out.push(`*Total: ${formatPrice(total)}*`);
    out.push(`Order Type: ${typeLabel}`);

    if (typeCfg && typeCfg.requiresTable && $("tableNumber").value.trim()) {
      out.push(`${o.fields.tableLabel || "Table number"}: ${$("tableNumber").value.trim()}`);
    }
    if (typeCfg && typeCfg.requiresAddress && $("deliveryAddress").value.trim()) {
      out.push(`${o.fields.addressLabel || "Delivery address"}: ${$("deliveryAddress").value.trim()}`);
    }
    if ($("customerName").value.trim()) {
      out.push(`Name: ${$("customerName").value.trim()}`);
    }
    if ($("customerPhone").value.trim()) {
      out.push(`Phone: ${$("customerPhone").value.trim()}`);
    }
    if ($("orderNotes").value.trim()) {
      out.push(`Notes: ${$("orderNotes").value.trim()}`);
    }
    if (o.messageFooter) {
      out.push("");
      out.push(o.messageFooter);
    }
    return out.join("\n");
  }

  function sendOrder(e) {
    e.preventDefault();
    const { count } = getCartStats();
    if (count === 0) return;

    const msg = buildOrderMessage();
    const waDigits = sanitizeDigits(config.business.countryCode) + sanitizeDigits(config.business.whatsappNumber);
    if (!waDigits) {
      showToast("No WhatsApp number configured. Copy order text instead.");
      return;
    }
    const url = `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
    $("cartDialog").close();
    showToast("Opening WhatsApp with your order...");
  }

  async function copyOrderText() {
    const msg = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(msg);
      showToast("Order summary copied to clipboard!");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = msg;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Order summary copied!");
    }
  }

  function showToast(text) {
    const el = $("toast");
    el.textContent = text;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function renderAll() {
    applyTheme(config.theme);
    applyStaticContent();
    renderTabs();
    renderMenu();
    updateCartBar();
  }

  function bindEvents() {
    $("searchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });

    document.querySelectorAll("#dietaryFilters .diet-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeDiet = pill.dataset.diet;
        document.querySelectorAll("#dietaryFilters .diet-pill").forEach((p) => {
          p.classList.toggle("active", p === pill);
        });
        renderMenu();
      });
    });

    $("checkoutBtn").addEventListener("click", openCart);
    $("closeDialogBtn").addEventListener("click", () => $("cartDialog").close());
    $("orderType").addEventListener("change", updateConditionalFields);
    $("orderForm").addEventListener("submit", sendOrder);
    $("copyOrderBtn").addEventListener("click", copyOrderText);

    $("clearCartBtn").addEventListener("click", () => {
      cart = {};
      saveCart();
      renderMenu();
      updateCartBar();
      $("cartDialog").close();
      showToast("Cart cleared");
    });

    // Close modal when clicking backdrop
    $("cartDialog").addEventListener("click", (e) => {
      if (e.target === $("cartDialog")) $("cartDialog").close();
    });

    // Subtle elevation on sticky toolbar when scrolled
    const toolbar = document.querySelector(".toolbar");
    if (toolbar) {
      window.addEventListener("scroll", () => {
        const stuck = toolbar.getBoundingClientRect().top <= 1 && window.scrollY > 120;
        toolbar.classList.toggle("is-stuck", stuck);
      }, { passive: true });
    }

    // Live preview updates from admin.html
    window.addEventListener("message", (event) => {
      if (event.data && event.data.type === "CAFE_CONFIG_PREVIEW" && event.data.config) {
        config = normalizeConfig(event.data.config);
        renderAll();
      }
    });
  }

  async function init() {
    bindEvents();
    config = await loadConfig();
    if (!config) return;
    loadCart();
    renderAll();
  }

  init();
})();
