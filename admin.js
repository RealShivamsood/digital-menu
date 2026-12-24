(function () {
  "use strict";

  const LOCAL_DRAFT_KEY = "cafe_menu_draft_config_v1";

  const THEME_PRESETS = [
    {
      id: "classic-wine-gold",
      name: "Classic Wine & Gold",
      fontStyle: "system",
      colors: {
        wine: "#74101b",
        wine2: "#4e0710",
        headerEnd: "#8f1d28",
        gold: "#f5c85b",
        tagline: "#ffe6a0",
        cream: "#fff7e8",
        ink: "#321914",
        green: "#159b55",
        cardBg: "#ffffff",
        cardBorder: "#ead8b5",
        noticeBg: "#fff0c9",
        noticeBorder: "#e8c76f",
        muted: "#77645c",
        stepperBg: "#f8e7bd",
        footerText: "#fff0d4"
      }
    },
    {
      id: "espresso-house",
      name: "Espresso & Cream",
      fontStyle: "serif",
      colors: {
        wine: "#4b2e21",
        wine2: "#2c1a12",
        headerEnd: "#6f4733",
        gold: "#dfb173",
        tagline: "#f7e1bf",
        cream: "#fbf6f0",
        ink: "#261b16",
        green: "#1b8a5a",
        cardBg: "#ffffff",
        cardBorder: "#e6d8c8",
        noticeBg: "#f5eadc",
        noticeBorder: "#dfc5a4",
        muted: "#746055",
        stepperBg: "#f1e3d1",
        footerText: "#f6ebdc"
      }
    },
    {
      id: "matcha-garden",
      name: "Matcha Garden",
      fontStyle: "rounded",
      colors: {
        wine: "#2c5e3b",
        wine2: "#1b3d26",
        headerEnd: "#3f7d52",
        gold: "#d9e38d",
        tagline: "#eef5bf",
        cream: "#f6faf3",
        ink: "#1c2a1f",
        green: "#159b55",
        cardBg: "#ffffff",
        cardBorder: "#d2e2cc",
        noticeBg: "#ebf4dc",
        noticeBorder: "#c4d9a3",
        muted: "#566b5a",
        stepperBg: "#e3efdc",
        footerText: "#edf5e6"
      }
    },
    {
      id: "saffron-spice",
      name: "Saffron Spice Kitchen",
      fontStyle: "system",
      colors: {
        wine: "#b8430b",
        wine2: "#732504",
        headerEnd: "#d96116",
        gold: "#ffd166",
        tagline: "#ffecb3",
        cream: "#fff8f1",
        ink: "#2e1a10",
        green: "#15803d",
        cardBg: "#ffffff",
        cardBorder: "#f0d4bc",
        noticeBg: "#fff0d6",
        noticeBorder: "#f2c177",
        muted: "#7a5e4e",
        stepperBg: "#fde6c4",
        footerText: "#fff3e0"
      }
    },
    {
      id: "coastal-blue",
      name: "Coastal Seafood",
      fontStyle: "editorial",
      colors: {
        wine: "#134e6f",
        wine2: "#0b2e45",
        headerEnd: "#1b6d96",
        gold: "#f2c14e",
        tagline: "#ffe8a3",
        cream: "#f3f9fc",
        ink: "#142630",
        green: "#0f8f54",
        cardBg: "#ffffff",
        cardBorder: "#cce0ea",
        noticeBg: "#fff4d6",
        noticeBorder: "#e8ca74",
        muted: "#516b7a",
        stepperBg: "#dfeff7",
        footerText: "#e6f2f8"
      }
    },
    {
      id: "charcoal-bistro",
      name: "Charcoal Grill",
      fontStyle: "editorial",
      colors: {
        wine: "#22252a",
        wine2: "#111317",
        headerEnd: "#383d45",
        gold: "#e5a93c",
        tagline: "#f7d794",
        cream: "#f6f6f4",
        ink: "#1f2328",
        green: "#16803c",
        cardBg: "#ffffff",
        cardBorder: "#dadce0",
        noticeBg: "#fcf1d6",
        noticeBorder: "#e2c16b",
        muted: "#5e646d",
        stepperBg: "#e9ebee",
        footerText: "#eceef0"
      }
    }
  ];

  const COLOR_FIELDS = [
    ["wine", "Primary / Headings"],
    ["wine2", "Header Dark & Footer"],
    ["headerEnd", "Header Gradient End"],
    ["gold", "Accent / Borders"],
    ["tagline", "Tagline Text"],
    ["cream", "Page Background"],
    ["ink", "Body Text"],
    ["green", "WhatsApp / Checkout"],
    ["cardBg", "Menu Card BG"],
    ["cardBorder", "Menu Card Border"],
    ["noticeBg", "Notice Banner BG"],
    ["noticeBorder", "Notice Border"],
    ["muted", "Muted / Meta Text"],
    ["stepperBg", "Qty Stepper BG"],
    ["footerText", "Footer Text"]
  ];

  const SAMPLE_CONFIGS = {
    espresso: "./sample-configs/espresso-house.json",
    spice: "./sample-configs/spice-kitchen.json"
  };

  let state = null;
  let activeCatIdx = 0;
  let itemFilter = "";
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function slugify(str) {
    return String(str || "item")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item";
  }

  function showToast(text) {
    const el = $("adminToast");
    el.textContent = text;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function persistAndPreview(markLabel) {
    try {
      localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify(state));
    } catch (e) { /* ignore */ }

    const frame = $("previewFrame");
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage({ type: "CAFE_CONFIG_PREVIEW", config: state }, "*");
    }

    $("unsavedBadge").textContent = markLabel || "Saved locally";
  }

  function bindValue(id, getter, setter, transform) {
    const el = $(id);
    if (!el) return;
    const sync = () => {
      const val = getter();
      if (el.type === "checkbox") el.checked = !!val;
      else el.value = val ?? "";
    };
    sync();
    el.addEventListener("input", () => {
      const next = el.type === "checkbox" ? el.checked : el.value;
      setter(transform ? transform(next) : next);
      persistAndPreview("Updated");
    });
    el.addEventListener("change", () => {
      const next = el.type === "checkbox" ? el.checked : el.value;
      setter(transform ? transform(next) : next);
      persistAndPreview("Updated");
    });
    return sync;
  }

  let syncFns = [];

  function bindAllFormFields() {
    syncFns = [
      bindValue("b-name", () => state.business.name, (v) => (state.business.name = v)),
      bindValue("b-tagline", () => state.business.tagline, (v) => (state.business.tagline = v)),
      bindValue("b-subtitle", () => state.business.subtitle, (v) => (state.business.subtitle = v)),
      bindValue("b-countryCode", () => state.business.countryCode, (v) => (state.business.countryCode = v.replace(/\D+/g, ""))),
      bindValue("b-whatsappNumber", () => state.business.whatsappNumber, (v) => (state.business.whatsappNumber = v.replace(/\D+/g, ""))),
      bindValue("b-displayPhone", () => state.business.displayPhone, (v) => (state.business.displayPhone = v)),
      bindValue("b-whatsappLabelPrefix", () => state.business.whatsappLabelPrefix, (v) => (state.business.whatsappLabelPrefix = v)),
      bindValue("b-callLabel", () => state.business.callLabel, (v) => (state.business.callLabel = v)),
      bindValue("b-itemMeta", () => state.business.itemMeta, (v) => (state.business.itemMeta = v)),
      bindValue("b-introText", () => state.business.introText, (v) => (state.business.introText = v)),
      bindValue("b-noticeText", () => state.business.noticeText, (v) => (state.business.noticeText = v)),
      bindValue("b-address", () => state.business.address, (v) => (state.business.address = v)),
      bindValue("b-footerNote", () => state.business.footerNote, (v) => (state.business.footerNote = v)),
      bindValue("b-searchPlaceholder", () => state.business.searchPlaceholder, (v) => (state.business.searchPlaceholder = v)),
      bindValue("b-emptySearchText", () => state.business.emptySearchText, (v) => (state.business.emptySearchText = v)),

      bindValue("f-showCallButton", () => state.features.showCallButton, (v) => (state.features.showCallButton = v)),
      bindValue("f-showSubtitle", () => state.features.showSubtitle, (v) => (state.features.showSubtitle = v)),
      bindValue("f-showNotice", () => state.features.showNotice, (v) => (state.features.showNotice = v)),
      bindValue("f-showDietaryFilters", () => state.features.showDietaryFilters, (v) => (state.features.showDietaryFilters = v)),
      bindValue("f-showDescriptions", () => state.features.showDescriptions, (v) => (state.features.showDescriptions = v)),
      bindValue("f-showCopyOrderButton", () => state.features.showCopyOrderButton, (v) => (state.features.showCopyOrderButton = v)),
      bindValue("f-showModalQuantityControls", () => state.features.showModalQuantityControls, (v) => (state.features.showModalQuantityControls = v)),
      bindValue("f-persistCart", () => state.features.persistCart, (v) => (state.features.persistCart = v)),
      bindValue("f-showConfigLink", () => state.features.showConfigLink, (v) => (state.features.showConfigLink = v)),

      bindValue("t-fontStyle", () => state.theme.fontStyle, (v) => (state.theme.fontStyle = v)),

      bindValue("o-currency", () => state.ordering.currency, (v) => (state.ordering.currency = v)),
      bindValue("o-currencyPosition", () => state.ordering.currencyPosition, (v) => (state.ordering.currencyPosition = v)),
      bindValue("o-checkoutButtonText", () => state.ordering.checkoutButtonText, (v) => (state.ordering.checkoutButtonText = v)),
      bindValue("o-submitButtonText", () => state.ordering.submitButtonText, (v) => (state.ordering.submitButtonText = v)),
      bindValue("o-emptyCartAlert", () => state.ordering.emptyCartAlert, (v) => (state.ordering.emptyCartAlert = v)),
      bindValue("o-messageHeader", () => state.ordering.messageHeader, (v) => (state.ordering.messageHeader = v)),
      bindValue("o-messageFooter", () => state.ordering.messageFooter, (v) => (state.ordering.messageFooter = v)),

      bindValue("of-tableLabel", () => state.ordering.fields.tableLabel, (v) => (state.ordering.fields.tableLabel = v)),
      bindValue("of-tablePlaceholder", () => state.ordering.fields.tablePlaceholder, (v) => (state.ordering.fields.tablePlaceholder = v)),
      bindValue("of-addressLabel", () => state.ordering.fields.addressLabel, (v) => (state.ordering.fields.addressLabel = v)),
      bindValue("of-addressPlaceholder", () => state.ordering.fields.addressPlaceholder, (v) => (state.ordering.fields.addressPlaceholder = v)),
      bindValue("of-nameLabel", () => state.ordering.fields.nameLabel, (v) => (state.ordering.fields.nameLabel = v)),
      bindValue("of-namePlaceholder", () => state.ordering.fields.namePlaceholder, (v) => (state.ordering.fields.namePlaceholder = v)),
      bindValue("of-nameRequired", () => state.ordering.fields.nameRequired, (v) => (state.ordering.fields.nameRequired = v)),
      bindValue("of-phoneLabel", () => state.ordering.fields.phoneLabel, (v) => (state.ordering.fields.phoneLabel = v)),
      bindValue("of-phonePlaceholder", () => state.ordering.fields.phonePlaceholder, (v) => (state.ordering.fields.phonePlaceholder = v)),
      bindValue("of-phoneRequired", () => state.ordering.fields.phoneRequired, (v) => (state.ordering.fields.phoneRequired = v)),
      bindValue("of-notesLabel", () => state.ordering.fields.notesLabel, (v) => (state.ordering.fields.notesLabel = v)),
      bindValue("of-notesPlaceholder", () => state.ordering.fields.notesPlaceholder, (v) => (state.ordering.fields.notesPlaceholder = v))
    ].filter(Boolean);
  }

  function renderPresets() {
    const grid = $("presetGrid");
    grid.innerHTML = "";
    THEME_PRESETS.forEach((preset) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "preset-card" + (state.theme.preset === preset.id ? " active" : "");

      const swatches = document.createElement("div");
      swatches.className = "preset-swatches";
      [preset.colors.wine2, preset.colors.wine, preset.colors.gold, preset.colors.cream, preset.colors.green].forEach((hex) => {
        const s = document.createElement("span");
        s.style.background = hex;
        swatches.appendChild(s);
      });

      const name = document.createElement("div");
      name.className = "preset-name";
      name.textContent = preset.name;

      card.append(swatches, name);
      card.addEventListener("click", () => {
        state.theme.preset = preset.id;
        state.theme.fontStyle = preset.fontStyle;
        state.theme.colors = clone(preset.colors);
        $("t-fontStyle").value = preset.fontStyle;
        renderPresets();
        renderColors();
        persistAndPreview("Theme changed");
      });
      grid.appendChild(card);
    });
  }

  function renderColors() {
    const grid = $("colorGrid");
    grid.innerHTML = "";
    COLOR_FIELDS.forEach(([key, label]) => {
      const item = document.createElement("div");
      item.className = "color-item";

      const lbl = document.createElement("span");
      lbl.className = "color-item-label";
      lbl.textContent = label;

      const wrap = document.createElement("div");
      wrap.className = "color-input-wrap";

      const picker = document.createElement("input");
      picker.type = "color";
      const val = state.theme.colors[key] || "#ffffff";
      picker.value = /^#[0-9a-f]{6}$/i.test(val) ? val : "#74101b";

      const hex = document.createElement("input");
      hex.type = "text";
      hex.value = val;

      picker.addEventListener("input", () => {
        state.theme.colors[key] = picker.value;
        state.theme.preset = "custom";
        hex.value = picker.value;
        persistAndPreview("Color updated");
      });

      hex.addEventListener("input", () => {
        const v = hex.value.trim();
        if (/^#[0-9a-f]{6}$/i.test(v)) {
          state.theme.colors[key] = v;
          state.theme.preset = "custom";
          picker.value = v;
          persistAndPreview("Color updated");
        }
      });

      wrap.append(picker, hex);
      item.append(lbl, wrap);
      grid.appendChild(item);
    });
  }

  function renderOrderTypes() {
    const list = $("orderTypesList");
    list.innerHTML = "";
    state.ordering.orderTypes.forEach((ot) => {
      const row = document.createElement("div");
      row.className = "ot-row";

      const en = document.createElement("input");
      en.type = "checkbox";
      en.checked = ot.enabled !== false;
      en.title = "Enable this order type";
      en.addEventListener("change", () => {
        ot.enabled = en.checked;
        persistAndPreview("Order type updated");
      });

      const lbl = document.createElement("input");
      lbl.type = "text";
      lbl.value = ot.label;
      lbl.addEventListener("input", () => {
        ot.label = lbl.value;
        persistAndPreview("Order type updated");
      });

      const reqTableWrap = document.createElement("label");
      reqTableWrap.className = "toggle-row";
      const reqTable = document.createElement("input");
      reqTable.type = "checkbox";
      reqTable.checked = !!ot.requiresTable;
      reqTable.addEventListener("change", () => {
        ot.requiresTable = reqTable.checked;
        persistAndPreview("Order type updated");
      });
      reqTableWrap.append(reqTable, document.createTextNode("Table #"));

      const reqAddrWrap = document.createElement("label");
      reqAddrWrap.className = "toggle-row";
      const reqAddr = document.createElement("input");
      reqAddr.type = "checkbox";
      reqAddr.checked = !!ot.requiresAddress;
      reqAddr.addEventListener("change", () => {
        ot.requiresAddress = reqAddr.checked;
        persistAndPreview("Order type updated");
      });
      reqAddrWrap.append(reqAddr, document.createTextNode("Address"));

      row.append(en, lbl, reqTableWrap, reqAddrWrap);
      list.appendChild(row);
    });
  }

  function renderMenuManager() {
    const totalItems = state.categories.reduce((s, c) => s + c.items.length, 0);
    $("menuStats").textContent = `${state.categories.length} categories · ${totalItems} items`;

    if (activeCatIdx >= state.categories.length) {
      activeCatIdx = Math.max(0, state.categories.length - 1);
    }

    const catList = $("catList");
    catList.innerHTML = "";
    state.categories.forEach((cat, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-btn" + (idx === activeCatIdx ? " active" : "");
      const nameSpan = document.createElement("span");
      nameSpan.textContent = cat.name;
      const cnt = document.createElement("span");
      cnt.className = "cnt";
      cnt.textContent = String(cat.items.length);
      btn.append(nameSpan, cnt);
      btn.addEventListener("click", () => {
        activeCatIdx = idx;
        renderMenuManager();
        const activeBtn = catList.querySelector(".cat-btn.active");
        if (activeBtn && activeBtn.scrollIntoView) {
          activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
      catList.appendChild(btn);
    });

    const header = $("activeCatHeader");
    const quick = $("itemQuickActions");
    const itemsList = $("itemsList");
    header.innerHTML = "";
    quick.innerHTML = "";
    itemsList.innerHTML = "";

    const cat = state.categories[activeCatIdx];
    if (!cat) {
      itemsList.textContent = "Add a category to begin.";
      return;
    }

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.value = cat.name;
    nameInput.placeholder = "Category name";
    nameInput.addEventListener("input", () => {
      cat.name = nameInput.value;
      const activeBtn = catList.querySelectorAll(".cat-btn")[activeCatIdx];
      if (activeBtn) activeBtn.firstChild.textContent = cat.name;
      persistAndPreview("Category renamed");
    });

    const upBtn = makeIconBtn("↑", "Move category up", () => {
      if (activeCatIdx <= 0) return;
      const tmp = state.categories[activeCatIdx - 1];
      state.categories[activeCatIdx - 1] = cat;
      state.categories[activeCatIdx] = tmp;
      activeCatIdx--;
      renderMenuManager();
      persistAndPreview("Category reordered");
    });

    const downBtn = makeIconBtn("↓", "Move category down", () => {
      if (activeCatIdx >= state.categories.length - 1) return;
      const tmp = state.categories[activeCatIdx + 1];
      state.categories[activeCatIdx + 1] = cat;
      state.categories[activeCatIdx] = tmp;
      activeCatIdx++;
      renderMenuManager();
      persistAndPreview("Category reordered");
    });

    const delBtn = makeIconBtn("×", "Delete category", () => {
      if (!confirm(`Delete "${cat.name}" and its ${cat.items.length} item(s)?`)) return;
      state.categories.splice(activeCatIdx, 1);
      activeCatIdx = Math.max(0, activeCatIdx - 1);
      renderMenuManager();
      persistAndPreview("Category deleted");
    }, "del");

    header.append(nameInput, upBtn, downBtn, delBtn);

    const addItemBtn = document.createElement("button");
    addItemBtn.type = "button";
    addItemBtn.className = "btn btn-primary btn-sm";
    addItemBtn.textContent = "+ Add Item";
    addItemBtn.addEventListener("click", () => {
      cat.items.unshift({
        id: slugify(cat.name) + "-" + Date.now().toString(36),
        name: "New Dish",
        price: 100,
        available: true
      });
      itemFilter = "";
      $("adminItemSearch").value = "";
      renderMenuManager();
      persistAndPreview("Item added");
    });

    const addPairBtn = document.createElement("button");
    addPairBtn.type = "button";
    addPairBtn.className = "btn btn-outline btn-sm";
    addPairBtn.textContent = "+ Add Half / Full Pair";
    addPairBtn.addEventListener("click", () => {
      const base = prompt("Dish name (e.g., Paneer Momos):");
      if (!base || !base.trim()) return;
      const halfPrice = Number(prompt("Half price:", "80")) || 0;
      const fullPrice = Number(prompt("Full price:", "150")) || 0;
      const ts = Date.now().toString(36);
      cat.items.unshift(
        { id: slugify(base) + "-h-" + ts, name: `${base.trim()} · Half`, price: halfPrice, available: true },
        { id: slugify(base) + "-f-" + ts, name: `${base.trim()} · Full`, price: fullPrice, available: true }
      );
      renderMenuManager();
      persistAndPreview("Half/Full pair added");
    });

    quick.append(addItemBtn, addPairBtn);

    const q = itemFilter.trim().toLowerCase();
    cat.items.forEach((item, ii) => {
      if (q && !item.name.toLowerCase().includes(q) && !(item.description || "").toLowerCase().includes(q)) {
        return;
      }

      const card = document.createElement("div");
      card.className = "item-card-edit";

      const top = document.createElement("div");
      top.className = "item-edit-top";

      const nameIn = document.createElement("input");
      nameIn.type = "text";
      nameIn.value = item.name;
      nameIn.placeholder = "Dish name";
      nameIn.addEventListener("input", () => {
        item.name = nameIn.value;
        persistAndPreview("Item updated");
      });

      const priceIn = document.createElement("input");
      priceIn.type = "number";
      priceIn.step = "0.01";
      priceIn.min = "0";
      priceIn.value = item.price;
      priceIn.addEventListener("input", () => {
        item.price = parseFloat(priceIn.value) || 0;
        persistAndPreview("Price updated");
      });

      const icons = document.createElement("div");
      icons.className = "icon-btns";
      icons.append(
        makeIconBtn("↑", "Move up", () => {
          if (ii <= 0) return;
          [cat.items[ii - 1], cat.items[ii]] = [cat.items[ii], cat.items[ii - 1]];
          renderMenuManager();
          persistAndPreview("Item reordered");
        }),
        makeIconBtn("↓", "Move down", () => {
          if (ii >= cat.items.length - 1) return;
          [cat.items[ii + 1], cat.items[ii]] = [cat.items[ii], cat.items[ii + 1]];
          renderMenuManager();
          persistAndPreview("Item reordered");
        }),
        makeIconBtn("⧉", "Duplicate item", () => {
          const copy = clone(item);
          copy.id = slugify(item.name) + "-" + Date.now().toString(36);
          copy.name = item.name + " (Copy)";
          cat.items.splice(ii + 1, 0, copy);
          renderMenuManager();
          persistAndPreview("Item duplicated");
        }),
        makeIconBtn("×", "Delete item", () => {
          cat.items.splice(ii, 1);
          renderMenuManager();
          persistAndPreview("Item deleted");
        }, "del")
      );

      top.append(nameIn, priceIn, icons);

      const bot = document.createElement("div");
      bot.className = "item-edit-bottom";

      const descIn = document.createElement("input");
      descIn.type = "text";
      descIn.value = item.description || "";
      descIn.placeholder = "Optional short description";
      descIn.addEventListener("input", () => {
        item.description = descIn.value || undefined;
        persistAndPreview("Description updated");
      });

      const dietSel = document.createElement("select");
      [
        ["", "No tag"],
        ["veg", "Veg"],
        ["non-veg", "Non-Veg"],
        ["egg", "Egg"]
      ].forEach(([val, lbl]) => {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = lbl;
        if ((item.diet || "") === val) opt.selected = true;
        dietSel.appendChild(opt);
      });
      dietSel.addEventListener("change", () => {
        if (dietSel.value) item.diet = dietSel.value;
        else delete item.diet;
        persistAndPreview("Tag updated");
      });

      const availWrap = document.createElement("label");
      availWrap.className = "toggle-row";
      const availChk = document.createElement("input");
      availChk.type = "checkbox";
      availChk.checked = item.available !== false;
      availChk.addEventListener("change", () => {
        item.available = availChk.checked;
        persistAndPreview("Stock updated");
      });
      availWrap.append(availChk, document.createTextNode("In stock"));

      bot.append(descIn, dietSel, availWrap);
      card.append(top, bot);
      itemsList.appendChild(card);
    });
  }

  function makeIconBtn(symbol, title, onClick, extraClass) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "icon-btn" + (extraClass ? " " + extraClass : "");
    b.textContent = symbol;
    b.title = title;
    b.setAttribute("aria-label", title);
    b.addEventListener("click", onClick);
    return b;
  }

  function refreshAllUI() {
    syncFns.forEach((fn) => fn());
    renderPresets();
    renderColors();
    renderOrderTypes();
    renderMenuManager();
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportCsv() {
    const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = [["Category", "Name", "Price", "Description", "Diet", "Available"].join(",")];
    state.categories.forEach((cat) => {
      cat.items.forEach((item) => {
        rows.push([
          escape(cat.name),
          escape(item.name),
          item.price,
          escape(item.description || ""),
          escape(item.diet || ""),
          item.available === false ? "no" : "yes"
        ].join(","));
      });
    });
    downloadFile(`${slugify(state.business.name)}-menu.csv`, rows.join("\n"), "text/csv;charset=utf-8");
    showToast("CSV exported!");
  }

  function parseCsvRows(csvText) {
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
        } else cell += ch;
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
      } else if (ch !== "\r") cell += ch;
    }
    if (cell !== "" || row.length) {
      row.push(cell.trim());
      if (row.some((c) => c !== "")) rows.push(row);
    }
    return rows;
  }

  function importCsvFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const rows = parseCsvRows(String(reader.result || ""));
        if (rows.length < 2) throw new Error("CSV has no data rows.");
        const header = rows[0].map((h) => h.toLowerCase());
        const idxCat = header.findIndex((h) => h.includes("category"));
        const idxName = header.findIndex((h) => h === "name" || h.includes("item") || h.includes("dish"));
        const idxPrice = header.findIndex((h) => h.includes("price"));
        const idxDesc = header.findIndex((h) => h.includes("desc"));
        const idxDiet = header.findIndex((h) => h.includes("diet") || h.includes("veg"));
        const idxAvail = header.findIndex((h) => h.includes("avail") || h.includes("stock"));
        if (idxCat === -1 || idxName === -1 || idxPrice === -1) {
          throw new Error("CSV must include Category, Name, and Price columns.");
        }

        const catMap = new Map();
        let n = 0;
        for (let i = 1; i < rows.length; i++) {
          const r = rows[i];
          const catName = r[idxCat] || "Menu";
          const itemName = r[idxName];
          const price = parseFloat((r[idxPrice] || "0").replace(/[^0-9.]/g, ""));
          if (!itemName || Number.isNaN(price)) continue;
          if (!catMap.has(catName)) {
            catMap.set(catName, { id: slugify(catName) + "-" + (catMap.size + 1), name: catName, items: [] });
          }
          n++;
          const item = { id: slugify(itemName) + "-" + n, name: itemName, price, available: true };
          if (idxDesc >= 0 && r[idxDesc]) item.description = r[idxDesc];
          if (idxDiet >= 0 && r[idxDiet]) {
            const d = r[idxDiet].toLowerCase();
            if (d.includes("non")) item.diet = "non-veg";
            else if (d.includes("egg")) item.diet = "egg";
            else if (d.includes("veg")) item.diet = "veg";
          }
          if (idxAvail >= 0 && ["no", "false", "0", "out", "sold out"].includes((r[idxAvail] || "").toLowerCase())) {
            item.available = false;
          }
          catMap.get(catName).items.push(item);
        }
        if (n === 0) throw new Error("No valid menu items found.");
        state.categories = Array.from(catMap.values());
        activeCatIdx = 0;
        renderMenuManager();
        persistAndPreview("CSV imported");
        showToast(`Imported ${n} items in ${state.categories.length} categories!`);
      } catch (e) {
        alert("Import failed: " + e.message);
      }
    };
    reader.readAsText(file);
  }

  function encodeBase64UrlJson(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  async function loadSampleConfig(url, label) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      state = await res.json();
      activeCatIdx = 0;
      refreshAllUI();
      persistAndPreview(`Loaded ${label}`);
      showToast(`Loaded sample: ${label}`);
    } catch (e) {
      alert("Sample config could not be loaded (open via local/hosted server to load JSON files).");
    }
  }

  function bindGlobalActions() {
    // Tabs (with auto-scroll into view on mobile)
    document.querySelectorAll(".s-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".s-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + tab.dataset.tab));
        if (tab.scrollIntoView) {
          tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
        if (document.body.classList.contains("show-mobile-preview")) {
          setMobilePreviewMode(false);
        }
      });
    });

    // Viewport toggle (desktop preview pane)
    document.querySelectorAll(".vp-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".vp-btn").forEach((b) => b.classList.toggle("active", b === btn));
        $("previewFrameWrap").classList.toggle("mobile", btn.dataset.vp === "mobile");
      });
    });

    // Mobile Edit / Live Preview mode switcher
    function setMobilePreviewMode(showPreview) {
      document.body.classList.toggle("show-mobile-preview", showPreview);
      const editBtn = $("modeEditBtn");
      const previewBtn = $("modePreviewBtn");
      const stickyPreviewBtn = $("mobilePreviewToggleBtn");
      if (editBtn) {
        editBtn.classList.toggle("active", !showPreview);
        editBtn.setAttribute("aria-selected", String(!showPreview));
      }
      if (previewBtn) {
        previewBtn.classList.toggle("active", showPreview);
        previewBtn.setAttribute("aria-selected", String(showPreview));
      }
      if (stickyPreviewBtn) {
        stickyPreviewBtn.textContent = showPreview ? "← Edit" : "Preview";
      }
      if ($("togglePreviewBtn")) {
        $("togglePreviewBtn").textContent = showPreview ? "Editor" : "Preview";
      }
      if (showPreview) {
        persistAndPreview($("unsavedBadge").textContent);
      }
    }

    $("togglePreviewBtn").addEventListener("click", () => {
      setMobilePreviewMode(!document.body.classList.contains("show-mobile-preview"));
    });
    if ($("modeEditBtn")) {
      $("modeEditBtn").addEventListener("click", () => setMobilePreviewMode(false));
    }
    if ($("modePreviewBtn")) {
      $("modePreviewBtn").addEventListener("click", () => setMobilePreviewMode(true));
    }
    if ($("mobilePreviewToggleBtn")) {
      $("mobilePreviewToggleBtn").addEventListener("click", () => {
        setMobilePreviewMode(!document.body.classList.contains("show-mobile-preview"));
      });
    }

    $("openPreviewTabBtn").addEventListener("click", () => {
      persistAndPreview("Saved locally");
      window.open("/index.html?preview=local", "_blank", "noopener");
    });

    const doDownloadJson = () => {
      downloadFile("config.json", JSON.stringify(state, null, 2), "application/json");
      showToast("Downloaded config.json!");
    };
    $("dlJsonBtn2").addEventListener("click", doDownloadJson);

    $("dlJsBtn").addEventListener("click", () => {
      const body = "// Auto-generated fallback config for file:// or offline viewing.\nwindow.DEFAULT_SITE_CONFIG = " + JSON.stringify(state, null, 2) + ";\n";
      downloadFile("config.js", body, "application/javascript");
      showToast("Downloaded config.js!");
    });

    $("copyJsonBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(JSON.stringify(state, null, 2));
        showToast("config.json copied to clipboard!");
      } catch (e) {
        showToast("Clipboard unavailable — use Download config.json.");
      }
    });

    $("importJsonBtn").addEventListener("click", () => $("jsonFileInput").click());
    $("jsonFileInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          if (!parsed.business || !Array.isArray(parsed.categories)) {
            throw new Error("Invalid config format (missing business or categories).");
          }
          state = parsed;
          activeCatIdx = 0;
          refreshAllUI();
          persistAndPreview("Imported config");
          showToast(`Loaded "${state.business.name}"!`);
        } catch (err) {
          alert("Could not import JSON: " + err.message);
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    $("loadEspressoBtn").addEventListener("click", () => {
      loadSampleConfig(SAMPLE_CONFIGS.espresso, "Espresso House");
    });
    $("loadSpiceBtn").addEventListener("click", () => {
      loadSampleConfig(SAMPLE_CONFIGS.spice, "Spice Kitchen");
    });

    $("resetDefaultBtn").addEventListener("click", () => {
      if (!confirm("Reset all changes back to the default sample configuration?")) return;
      localStorage.removeItem(LOCAL_DRAFT_KEY);
      state = clone(window.DEFAULT_SITE_CONFIG);
      activeCatIdx = 0;
      refreshAllUI();
      persistAndPreview("Reset to default");
      showToast("Reset to default sample");
    });

    $("addCategoryBtn").addEventListener("click", () => {
      const name = prompt("New category name:");
      if (!name || !name.trim()) return;
      state.categories.push({
        id: slugify(name) + "-" + Date.now().toString(36),
        name: name.trim(),
        items: []
      });
      activeCatIdx = state.categories.length - 1;
      renderMenuManager();
      persistAndPreview("Category added");
    });

    $("exportCsvBtn").addEventListener("click", exportCsv);
    $("importCsvBtn").addEventListener("click", () => $("csvFileInput").click());
    $("csvFileInput").addEventListener("change", (e) => {
      if (e.target.files[0]) importCsvFile(e.target.files[0]);
      e.target.value = "";
    });

    $("adminItemSearch").addEventListener("input", (e) => {
      itemFilter = e.target.value;
      renderMenuManager();
    });

    $("genShareLinkBtn").addEventListener("click", () => {
      const encoded = encodeBase64UrlJson(state);
      const base = new URL("/index.html", window.location.href).href;
      const full = `${base}#cfg=${encoded}`;
      $("shareLinkInput").value = full;
      $("shareLinkBox").hidden = false;
      const kb = (full.length / 1024).toFixed(1);
      $("shareLinkHint").textContent =
        full.length > 20000
          ? `Link length: ${kb} KB — large menu, consider downloading config.json instead.`
          : `Link length: ${kb} KB — ready to share!`;
    });

    $("copyShareLinkBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("shareLinkInput").value);
        showToast("Share link copied!");
      } catch (e) {
        $("shareLinkInput").select();
        document.execCommand("copy");
        showToast("Share link copied!");
      }
    });

    // Re-send live preview state whenever iframe finishes loading
    $("previewFrame").addEventListener("load", () => {
      persistAndPreview($("unsavedBadge").textContent);
    });

  }

  async function init() {
    let loaded = null;
    try {
      const draft = localStorage.getItem(LOCAL_DRAFT_KEY);
      if (draft) loaded = JSON.parse(draft);
    } catch (e) { /* ignore */ }

    if (!loaded && window.location.protocol !== "file:") {
      try {
        const res = await fetch("/config.json?v=" + Date.now(), { cache: "no-store" });
        if (res.ok) loaded = await res.json();
      } catch (e) { /* ignore */ }
    }

    state = loaded || clone(window.DEFAULT_SITE_CONFIG);
    if (!state.features) state.features = {};
    if (!state.ordering) state.ordering = clone(window.DEFAULT_SITE_CONFIG.ordering);
    if (!state.ordering.fields) state.ordering.fields = clone(window.DEFAULT_SITE_CONFIG.ordering.fields);
    if (!state.theme) state.theme = clone(window.DEFAULT_SITE_CONFIG.theme);
    if (!state.theme.colors) state.theme.colors = clone(window.DEFAULT_SITE_CONFIG.theme.colors);


    bindAllFormFields();
    bindGlobalActions();
    renderPresets();
    renderColors();
    renderOrderTypes();
    renderMenuManager();

    // Ensure preview iframe receives current state
    try {
      localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify(state));
    } catch (e) { /* ignore */ }
  }

  init();
})();

