/* Wassim Hardware: a small static shop. No framework, no build step. */
(function () {
  "use strict";

  const view = document.getElementById("view");
  const money = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });
  const eur = n => money.format(n);

  /* The catalogue is cleaned before use. In preview mode the admin page's unpublished draft replaces it. */
  const CATS = CATEGORIES;
  let INFO = Catalogue.normaliseShop(SHOP, SHOP);
  let ITEMS = Catalogue.normalise(PRODUCTS, CATS);
  let previewing = false;
  if (Catalogue.draft.previewOn()) {
    const d = Catalogue.draft.load();
    if (d && Array.isArray(d.products)) {
      ITEMS = Catalogue.normalise(d.products, CATS);
      INFO = Catalogue.normaliseShop(d.shop, SHOP);
      previewing = true;
    }
  }
  ITEMS = ITEMS.filter(p => !p.hidden);

  const byId = id => ITEMS.find(p => p.id === id);
  const catById = id => CATS.find(c => c.id === id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Storage can be blocked in private windows, so every access is guarded. */
  const store = {
    get(key, fallback) {
      try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* keep going in memory */ }
    }
  };

  /* Cart: { productId: quantity } */
  let cart = clean(store.get("wh-cart", {}));
  function clean(raw) {
    const out = {};
    if (raw && typeof raw === "object") {
      Object.keys(raw).forEach(id => {
        const q = Math.floor(Number(raw[id]));
        if (byId(id) && !byId(id).soldOut && q > 0) out[id] = Math.min(q, 10);
      });
    }
    return out;
  }
  const cartLines = () => Object.keys(cart).map(id => ({ p: byId(id), q: cart[id] }));
  const cartCount = () => cartLines().reduce((s, l) => s + l.q, 0);
  const cartTotal = () => Math.round(cartLines().reduce((s, l) => s + l.p.price * l.q, 0) * 100) / 100;
  function saveCart() { store.set("wh-cart", cart); paintCount(); }
  function addToCart(id, qty) {
    const p = byId(id);
    if (!p || p.soldOut) return false;
    cart[id] = Math.min((cart[id] || 0) + (qty || 1), 10);
    saveCart();
    return true;
  }
  function setQty(id, q) {
    if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, 10);
    saveCart();
  }
  function paintCount() {
    const n = cartCount();
    document.getElementById("cart-count").textContent = n;
    document.getElementById("cart-link").setAttribute("aria-label", "Cart, " + n + (n === 1 ? " item" : " items"));
  }

  let toastTimer;
  function toast(html) {
    const t = document.getElementById("toast");
    t.innerHTML = html;
    t.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("on"), 3500);
  }

  /* Photos come from Wikimedia Commons unless a product has its own file. */
  const commons = (file, w) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + file + "?width=" + w;
  const hasPhoto = p => !!p.photo;
  const photoUrl = (p, w) => p.photo.src || commons(p.photo.file, w);
  function img(url, alt, eager) {
    return '<img src="' + esc(url) + '" alt="' + esc(alt) + '" ' + (eager ? "" : 'loading="lazy" ') + 'decoding="async" referrerpolicy="no-referrer">';
  }
  const photoAlt = p => !p.photo ? p.name : p.photo.exact ? p.name : "Stand-in photo for " + p.name + ", showing " + p.photo.shows;
  /* A product photo, or a plain tile when we do not have one yet. */
  const photoBlock = (p, w, eager) => hasPhoto(p) ? img(photoUrl(p, w), photoAlt(p), eager)
    : '<span class="nophoto soon" role="img" aria-label="' + esc(p.name) + ', no photo yet"><b>' + esc(p.brand) + "</b><span>Photo coming</span></span>";
  document.addEventListener("error", e => {
    const el = e.target;
    if (el.tagName !== "IMG") return;
    const box = document.createElement("span");
    box.className = "nophoto";
    box.textContent = "Photo unavailable";
    el.replaceWith(box);
  }, true);

  const conditionTag = p => p.condition === "used" ? '<span class="tag used">Second-hand</span>' : '<span class="tag">New</span>';

  function card(p) {
    return '<article class="item">' +
      '<a class="item-photo" href="#/product/' + p.id + '" tabindex="-1" aria-hidden="true">' + photoBlock(p, 640) +
      (!p.photo || p.photo.exact ? "" : '<span class="standin">Stand-in photo</span>') + (p.soldOut ? '<span class="soldout">Sold out</span>' : "") + "</a>" +
      '<div class="item-body">' +
      '<p class="item-meta">' + conditionTag(p) + "<span>" + esc(catById(p.category).one) + "</span></p>" +
      '<h3><a href="#/product/' + p.id + '">' + esc(p.name) + "</a></h3>" +
      '<div class="item-buy"><strong class="price">' + eur(p.price) + "</strong>" +
      (p.soldOut ? '<button class="btn small" disabled>Sold out</button>' : '<button class="btn small" data-add="' + p.id + '">Add to cart</button>') + "</div></div></article>";
  }

  /* ---------- Home ---------- */
  function home() {
    const gpus = ITEMS.filter(p => p.category === "gpu").sort((a, b) => b.price - a.price);
    const named = p => p.short || p.name;
    const pickList = ids => ids.map(byId).filter(Boolean);
    const picks = pickList(["logitech-g502-hero", "keychron-k4", "asus-xg27acs", "hyperx-cloud-iii"]);
    const core = pickList(["ryzen-7-9800x3d", "msi-b850-tomahawk", "corsair-vengeance-32-cl30", "samsung-990-pro-2tb"]);
    const star = gpus.find(hasPhoto) || gpus[0];
    const max = gpus.length ? gpus[0].price : 0;
    const low = gpus[gpus.length - 1];

    const intro = gpus.length > 1
      ? "From a " + eur(low.price) + " " + (low.condition === "used" ? "second-hand " : "") + named(low) + " to a " + eur(max) + " " + named(gpus[0]) + ". Every price shows where and when it was checked."
      : "Every price shows where and when it was checked.";

    view.innerHTML =
      '<section class="hero wrap">' +
      "<div class=\"hero-text\"><h1>Graphics cards and PC parts, with prices you can check</h1>" +
      "<p>" + intro + "</p>" +
      '<p class="actions"><a class="btn" href="#/shop/gpu">Shop graphics cards</a><a class="btn ghost" href="#/build">Plan a full PC</a></p></div>' +
      (star ? '<a class="hero-photo" href="#/product/' + star.id + '">' + photoBlock(star, 960, true) +
        '<span class="hero-label"><b>' + esc(star.name) + "</b><span>" + eur(star.price) + "</span></span></a>" : "") +
      "</section>" +

      (gpus.length ? '<section class="wrap ladder-section" aria-labelledby="ladder-title">' +
      '<div class="section-head"><h2 id="ladder-title">Every graphics card we carry, by price</h2>' +
      "<p>The bar shows the price next to the most expensive card.</p></div>" +
      '<ol class="ladder">' + gpus.map(p =>
        '<li><a class="ladder-name" href="#/product/' + p.id + '"><b>' + esc(named(p)) + "</b><span>" + esc([p.brand, p.vram].filter(Boolean).join(", ")) + "</span></a>" +
        conditionTag(p) +
        '<span class="bar" aria-hidden="true"><i class="' + p.condition + '" style="width:' + Math.max(p.price / max * 100, 1.5).toFixed(1) + '%"></i></span>' +
        '<strong class="price">' + eur(p.price) + "</strong>" +
        (p.soldOut ? '<span class="out-label">Sold out</span>' : '<button class="btn small ghost" data-add="' + p.id + '" aria-label="Add ' + esc(p.name) + ' to cart">Add</button>') + "</li>"
      ).join("") + "</ol></section>" : "") +

      (core.length ? '<section class="wrap"><div class="section-head"><h2>Around the graphics card</h2><a href="#/shop">See all ' + ITEMS.length + " products</a></div>" +
      '<div class="grid">' + core.map(card).join("") + "</div></section>" : "") +

      (picks.length ? '<section class="wrap"><div class="section-head"><h2>On your desk</h2><a href="#/shop/mouse">Browse mice</a></div>' +
      '<div class="grid">' + picks.map(card).join("") + "</div></section>" : "") +

      '<section class="wrap note"><h2>' + (gpus.some(p => p.condition === "used") ? "Why some cards are second-hand" : "How prices are set") + "</h2>" +
      "<div>" + (gpus.some(p => p.condition === "used")
        ? "<p>The RTX 30 series and the RTX 4070 cards are older models. We list them at the median price that sellers in France are asking for used ones, so you can tell a fair offer from an expensive one.</p>" : "") +
      '<p>New parts are listed at a French retailer price on the date shown. Prices move quickly, memory and graphics cards most of all. <a href="#/about">How we price</a></p></div></section>';
    Motion.bars(view);
    Motion.cards(view);
  }

  /* ---------- Shop ---------- */
  function shop(cat, q) {
    const state = {
      cat: catById(cat) ? cat : "",
      q: q.get("q") || "",
      cond: q.get("condition") || "",
      brand: q.get("brand") || "",
      max: q.get("max") || "",
      sort: q.get("sort") || "featured"
    };
    let list = ITEMS.filter(p => !state.cat || p.category === state.cat);
    const brands = Array.from(new Set(list.map(p => p.brand))).sort((a, b) => a.localeCompare(b));
    if (state.q) {
      const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      list = list.filter(p => {
        const hay = (p.name + " " + p.brand + " " + catById(p.category).name + " " + catById(p.category).one + " " + (p.short || "")).toLowerCase();
        return words.every(w => hay.includes(w));
      });
    }
    if (state.cond) list = list.filter(p => p.condition === state.cond);
    if (state.brand) list = list.filter(p => p.brand === state.brand);
    if (Number(state.max) > 0) list = list.filter(p => p.price <= Number(state.max));
    if (state.sort === "low") list.sort((a, b) => a.price - b.price);
    if (state.sort === "high") list.sort((a, b) => b.price - a.price);
    if (state.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    const title = state.q ? 'Results for "' + state.q + '"' : state.cat ? catById(state.cat).name : "All products";
    const opt = (v, label, cur) => '<option value="' + esc(v) + '"' + (v === cur ? " selected" : "") + ">" + esc(label) + "</option>";

    view.innerHTML =
      '<div class="wrap shop"><aside><h2 class="visually-hidden">Categories</h2><nav class="cats" aria-label="Categories">' +
      [{ id: "", name: "All products" }].concat(CATS).map(c =>
        '<a href="#/shop' + (c.id ? "/" + c.id : "") + '"' + (c.id === state.cat && !state.q ? ' aria-current="page"' : "") + ">" + c.name +
        "<span>" + ITEMS.filter(p => !c.id || p.category === c.id).length + "</span></a>").join("") +
      "</nav></aside><section>" +
      "<h1>" + esc(title) + "</h1>" +
      '<form class="filters" id="filters">' +
      '<label>Condition<select name="condition">' + opt("", "Any", state.cond) + opt("new", "New", state.cond) + opt("used", "Second-hand", state.cond) + "</select></label>" +
      '<label>Brand<select name="brand">' + opt("", "Any", state.brand) + brands.map(b => opt(b, b, state.brand)).join("") + "</select></label>" +
      '<label>Highest price (€)<input name="max" type="number" min="0" step="10" inputmode="numeric" value="' + esc(state.max) + '" placeholder="No limit"></label>' +
      '<label>Sort<select name="sort">' + opt("featured", "Our order", state.sort) + opt("low", "Price, low to high", state.sort) + opt("high", "Price, high to low", state.sort) + opt("name", "Name", state.sort) + "</select></label>" +
      "</form>" +
      '<p class="count" role="status">' + list.length + (list.length === 1 ? " product" : " products") + "</p>" +
      (list.length ? '<div class="grid">' + list.map(card).join("") + "</div>"
        : '<div class="empty"><p>Nothing matches these filters.</p><a class="btn" href="#/shop">Clear and show everything</a></div>') +
      "</section></div>";

    Motion.cards(view);
    document.getElementById("filters").addEventListener("submit", e => e.preventDefault());
    document.getElementById("filters").addEventListener("change", e => {
      const data = new FormData(e.currentTarget);
      const params = new URLSearchParams();
      if (state.q) params.set("q", state.q);
      data.forEach((v, k) => { if (v && v !== "featured") params.set(k, v); });
      const focus = e.target.name;
      keepScroll = true;
      location.hash = "#/shop" + (state.cat ? "/" + state.cat : "") + (params.toString() ? "?" + params : "");
      setTimeout(() => { const f = view.querySelector('[name="' + focus + '"]'); if (f) f.focus({ preventScroll: true }); }, 30);
    });
  }

  /* ---------- Product ---------- */
  function product(id) {
    const p = byId(id);
    if (!p) return notFound();
    const photos = hasPhoto(p) ? [p.photo.src || p.photo.file].concat(p.gallery || []) : [];
    const url = (f, w) => p.photo && p.photo.src && f === p.photo.src ? f : commons(f, w);
    const related = ITEMS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);

    view.innerHTML =
      '<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/shop">Shop</a> / <a href="#/shop/' + p.category + '">' + catById(p.category).name + "</a></nav>" +
      '<div class="product"><div class="gallery"><div class="main-photo" id="main-photo">' + (photos.length ? img(url(photos[0], 1200), photoAlt(p), true) : photoBlock(p)) + "</div>" +
      (photos.length > 1 ? '<div class="thumbs">' + photos.map((f, i) =>
        '<button type="button" data-photo="' + esc(url(f, 1200)) + '" aria-label="Show photo ' + (i + 1) + '"' + (i === 0 ? ' aria-pressed="true"' : ' aria-pressed="false"') + ">" + img(url(f, 200), "") + "</button>").join("") + "</div>" : "") +
      (!p.photo ? '<p class="photo-note">We do not have a photo of this exact product yet.</p>' : p.photo.exact ? "" : '<p class="photo-note">Stand-in photo: it shows ' + esc(p.photo.shows) + ", not necessarily the exact item sold.</p>") +
      (!p.photo || p.photo.src ? "" : '<p class="photo-credit">Photo from <a href="https://commons.wikimedia.org/wiki/File:' + esc(p.photo.file) + '" target="_blank" rel="noopener">Wikimedia Commons</a>. Author and licence on that page.</p>') +
      "</div>" +
      '<div class="buy"><p class="item-meta">' + conditionTag(p) + "<span>" + esc(p.brand) + "</span></p>" +
      "<h1>" + esc(p.name) + "</h1><p>" + esc(p.summary) + "</p>" +
      '<p class="big-price">' + eur(p.price) + "</p>" +
      '<p class="source">' + (p.condition === "used" ? "Reference price from " : "Price seen at ") +
      (p.source.url ? '<a href="' + esc(p.source.url) + '" target="_blank" rel="noopener">' + esc(p.source.label || "the seller") + "</a>" : esc(p.source.label || "the seller")) +
      (p.source.date ? ", " + esc(p.source.date) : "") + ". " + esc(p.source.note) + "</p>" +
      (p.soldOut ? '<p class="soldout-note"><b>Sold out for now.</b> The price stays listed so you can compare it.</p>'
        : '<form class="add-form" id="add-form"><label>Quantity<select name="qty">' + [1, 2, 3, 4, 5].map(n => "<option>" + n + "</option>").join("") + "</select></label>" +
          '<button class="btn" type="submit">Add to cart</button></form>') +
      (p.specs.length ? '<h2>Specifications</h2><table class="specs"><tbody>' + p.specs.map(s => '<tr><th scope="row">' + esc(s[0]) + "</th><td>" + esc(s[1]) + "</td></tr>").join("") + "</tbody></table>" : "") +
      "</div></div>" +
      (related.length ? '<div class="section-head"><h2>Compare with</h2></div><div class="grid">' + related.map(card).join("") + "</div>" : "") +
      "</div>";

    const form = document.getElementById("add-form");
    if (form) form.addEventListener("submit", e => {
      e.preventDefault();
      if (!addToCart(p.id, Number(new FormData(e.currentTarget).get("qty")))) return;
      Motion.fly(form.querySelector("button"));
      Motion.added(form.querySelector("button"));
      toast("Added to cart. <a href=\"#/cart\">View cart</a>");
    });
    Motion.cards(view);
    view.querySelectorAll("[data-photo]").forEach(b => b.addEventListener("click", () => {
      view.querySelectorAll("[data-photo]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      document.getElementById("main-photo").innerHTML = img(b.dataset.photo, photoAlt(p), true);
    }));
  }

  /* ---------- PC builder ---------- */
  const SLOTS = [
    ["cpu", "Processor", true], ["cooler", "CPU cooler", true], ["motherboard", "Motherboard", true], ["memory", "Memory", true],
    ["gpu", "Graphics card", true], ["storage", "Storage", true], ["psu", "Power supply", true], ["case", "Case", true],
    ["monitor", "Monitor", false], ["mouse", "Mouse", false], ["keyboard", "Keyboard", false], ["headset", "Headset", false]
  ];
  function readBuild(raw) {
    const out = {};
    SLOTS.forEach(([slot]) => { const p = raw && byId(raw[slot]); if (p && p.category === slot) out[slot] = p.id; });
    return out;
  }
  function checks(b) {
    const get = s => b[s] ? byId(b[s]) : null;
    const cpu = get("cpu"), mb = get("motherboard"), ram = get("memory"), gpu = get("gpu"), psu = get("psu"), cooler = get("cooler");
    const out = [];
    if (cpu && mb && cpu.socket && mb.socket) out.push(cpu.socket === mb.socket ? ["ok", "Processor and motherboard both use socket " + cpu.socket + "."] : ["bad", "This processor needs socket " + cpu.socket + ", the board is " + mb.socket + "."]);
    if (ram && mb && ram.ramType && mb.ramType) out.push(ram.ramType === mb.ramType ? ["ok", "The memory is " + ram.ramType + ", which the board accepts."] : ["bad", "The board takes " + mb.ramType + ", this memory is " + ram.ramType + "."]);
    if (gpu && psu && gpu.psuNeed && psu.watts) { const n = gpu.short || gpu.name; out.push(psu.watts >= gpu.psuNeed ? ["ok", psu.watts + " W covers the " + gpu.psuNeed + " W advised for the " + n + "."] : ["bad", "The " + n + " wants at least " + gpu.psuNeed + " W. This supply gives " + psu.watts + " W."]); }
    if (cpu && !cooler) out.push(["warn", "This processor comes without a cooler. Add one."]);
    return out;
  }
  function build(q) {
    let b = Array.from(q.keys()).length ? readBuild(Object.fromEntries(q)) : readBuild(store.get("wh-build", {}));
    store.set("wh-build", b);

    view.innerHTML =
      '<div class="wrap"><h1>Plan your PC</h1><p class="lead">Pick your parts. We check that the socket, memory type and power supply match. Case size and cooler height are worth checking by hand.</p>' +
      '<p class="actions"><button class="btn ghost small" data-preset="mid">Start from a 1440p build</button><button class="btn ghost small" data-preset="top">Start from an RTX 5090 build</button><button class="btn ghost small" data-preset="intel">Start from an Intel build</button></p>' +
      '<div class="builder"><form id="build-form">' + SLOTS.map(([slot, label, core]) =>
        '<label class="slot"><span>' + label + (core ? "" : " (optional)") + '</span><select name="' + slot + '"><option value="">Not chosen</option>' +
        ITEMS.filter(p => p.category === slot).map(p => '<option value="' + p.id + '"' + (b[slot] === p.id ? " selected" : "") + ">" + esc(p.name) + (p.condition === "used" ? " (second-hand)" : "") + (p.soldOut ? " (sold out)" : "") + ", " + eur(p.price) + "</option>").join("") +
        "</select></label>").join("") +
      '</form><aside class="summary" id="build-summary" aria-live="polite"></aside></div></div>';

    let lastTotal = Object.values(b).map(byId).reduce((s, p) => s + p.price, 0);
    function paint() {
      const items = Object.values(b).map(byId);
      const total = items.reduce((s, p) => s + p.price, 0);
      const missing = SLOTS.filter(([s, , core]) => core && !b[s]).map(([, l]) => l.toLowerCase());
      const list = checks(b);
      const broken = list.some(c => c[0] === "bad");
      const out = items.filter(p => p.soldOut);
      const shown = lastTotal;
      lastTotal = total;
      document.getElementById("build-summary").innerHTML =
        "<h2>Your build</h2>" +
        '<p class="big-price"><span class="visually-hidden">' + eur(total) + '</span><span aria-hidden="true" data-v="' + shown + '">' + eur(shown) + "</span></p>" +
        "<p>" + items.length + (items.length === 1 ? " part chosen" : " parts chosen") + "</p>" +
        (list.length ? '<ul class="checks">' + list.map(c => '<li class="' + c[0] + '"><b>' + (c[0] === "ok" ? "Fits" : c[0] === "bad" ? "Problem" : "Note") + "</b> " + esc(c[1]) + "</li>").join("") + "</ul>" : "<p>Compatibility checks appear here as you choose.</p>") +
        (missing.length && items.length ? '<p class="missing">Still missing: ' + missing.join(", ") + ".</p>" : "") +
        '<button class="btn" id="build-add"' + (!items.length || broken || out.length ? " disabled" : "") + ">Add build to cart</button>" +
        (broken ? "<p>Fix the problem above to add this build.</p>" : "") +
        (out.length ? "<p>Sold out right now: " + out.map(p => esc(p.short || p.name)).join(", ") + ". Choose another part to add this build.</p>" : "") +
        '<button class="btn ghost" id="build-share"' + (items.length ? "" : " disabled") + ">Copy link to this build</button>";
      Motion.count(document.querySelector("#build-summary [data-v]"), total, eur);
      document.getElementById("build-add").addEventListener("click", () => {
        Object.values(b).forEach(id => addToCart(id, 1));
        Motion.bump();
        toast("Build added to cart. <a href=\"#/cart\">View cart</a>");
      });
      document.getElementById("build-share").addEventListener("click", () => copy(location.href.split("#")[0] + "#/build?" + new URLSearchParams(b), "Link copied"));
    }
    function apply(next) {
      b = readBuild(next);
      store.set("wh-build", b);
      SLOTS.forEach(([s]) => { view.querySelector('select[name="' + s + '"]').value = b[s] || ""; });
      history.replaceState(null, "", "#/build");
      paint();
    }
    document.getElementById("build-form").addEventListener("change", e => apply(Object.fromEntries(new FormData(e.currentTarget))));
    const base = { cpu: "ryzen-7-9800x3d", cooler: "noctua-nh-d15-g2", motherboard: "msi-b850-tomahawk", memory: "corsair-vengeance-32-cl30", storage: "samsung-990-pro-2tb", case: "fractal-pop-silent" };
    const presets = {
      mid: Object.assign({ gpu: "zotac-rtx-5070-solid", psu: "bequiet-pp13m-850" }, base),
      top: Object.assign({ gpu: "palit-rtx-5090-gamerock", psu: "bequiet-pp13m-1000" }, base),
      intel: { cpu: "intel-core-i7-14700k", cooler: "arctic-liquid-freezer-iii-pro-360", motherboard: "msi-pro-z790-p-wifi", memory: "kingston-fury-beast-32-cl36", gpu: "sapphire-rx-9070-xt-pulse", storage: "samsung-990-evo-plus-1tb", psu: "corsair-rm750e-2025", case: "nzxt-h5-flow-2024" }
    };
    view.querySelectorAll("[data-preset]").forEach(btn => btn.addEventListener("click", () => apply(presets[btn.dataset.preset])));
    /* A preset whose parts have been removed from the shop is hidden rather than left half empty. */
    view.querySelectorAll("[data-preset]").forEach(btn => { if (!Object.keys(readBuild(presets[btn.dataset.preset])).length) btn.hidden = true; });
    paint();
  }

  function copy(text, done) {
    const fallback = () => window.prompt("Copy this:", text);
    if (!navigator.clipboard) return fallback();
    navigator.clipboard.writeText(text).then(() => toast(done), fallback);
  }

  /* ---------- Cart ---------- */
  function totals() {
    return '<dl class="totals"><div><dt>Items</dt><dd>' + cartCount() + "</dd></div>" +
      '<div class="grand"><dt>Total, VAT included</dt><dd>' + eur(cartTotal()) + "</dd></div></dl>" +
      "<p>Delivery is not included. It is agreed when the order is confirmed.</p>";
  }
  function cartView() {
    const lines = cartLines();
    if (!lines.length) {
      view.innerHTML = '<div class="wrap empty"><h1>Your cart is empty</h1><p>Start with a graphics card, or plan a whole PC.</p><p class="actions"><a class="btn" href="#/shop/gpu">Shop graphics cards</a><a class="btn ghost" href="#/build">Plan a PC</a></p></div>';
      return;
    }
    view.innerHTML = '<div class="wrap"><h1>Your cart</h1><div class="cart"><ul class="lines">' + lines.map(({ p, q }) =>
      '<li><a class="line-photo" href="#/product/' + p.id + '" tabindex="-1" aria-hidden="true">' + (hasPhoto(p) ? img(photoUrl(p, 200), "") : photoBlock(p)) + "</a>" +
      '<div class="line-name"><a href="#/product/' + p.id + '">' + esc(p.name) + "</a><span>" + (p.condition === "used" ? "Second-hand, " : "") + eur(p.price) + " each</span></div>" +
      '<div class="stepper"><button type="button" data-qty="' + p.id + '" data-step="-1" aria-label="One less ' + esc(p.name) + '">−</button><span>' + q + "</span>" +
      '<button type="button" data-qty="' + p.id + '" data-step="1" aria-label="One more ' + esc(p.name) + '"' + (q >= 10 ? " disabled" : "") + ">+</button></div>" +
      '<strong class="price">' + eur(p.price * q) + "</strong>" +
      '<button type="button" class="link" data-remove="' + p.id + '">Remove</button></li>').join("") +
      '</ul><aside class="summary"><h2>Summary</h2>' + totals() + '<a class="btn" href="#/checkout">Go to checkout</a></aside></div></div>';
  }

  /* ---------- Checkout ---------- */
  function checkout() {
    if (!cartCount()) return cartView();
    const field = (name, label, type, auto, extra) => "<label>" + label + '<input name="' + name + '" type="' + type + '" autocomplete="' + auto + '" ' + (extra || "required") + "></label>";
    view.innerHTML = '<div class="wrap"><h1>Checkout</h1>' +
      (INFO.orderEmail ? "" : '<p class="demo">This shop is in demo mode. No order is sent, no payment is taken and what you type stays in this browser tab.</p>') +
      '<div class="cart"><form class="checkout" id="checkout-form">' +
      field("name", "Full name", "text", "name") + field("email", "Email", "email", "email") + field("phone", "Phone", "tel", "tel") +
      field("address", "Street address", "text", "street-address") + field("postcode", "Postcode", "text", "postal-code") + field("city", "City", "text", "address-level2") +
      field("country", "Country", "text", "country-name") +
      '<label class="wide">Note for the order (optional)<textarea name="note" rows="3"></textarea></label>' +
      '<button class="btn wide" type="submit">Review order</button></form>' +
      '<aside class="summary"><h2>Your order</h2><ul class="mini">' + cartLines().map(l => "<li><span>" + l.q + " x " + esc(l.p.name) + "</span><span>" + eur(l.p.price * l.q) + "</span></li>").join("") + "</ul>" + totals() + "</aside></div></div>";

    document.getElementById("checkout-form").addEventListener("submit", e => {
      e.preventDefault();
      const f = e.currentTarget;
      let blank = null;
      f.querySelectorAll("input[required]").forEach(i => { i.value = i.value.trim(); if (!i.value && !blank) blank = i; });
      if (!f.reportValidity()) return;
      const d = Object.fromEntries(new FormData(f));
      const ref = "WH-" + Date.now().toString(36).toUpperCase().slice(-6);
      const text = ["Order " + ref, ""]
        .concat(cartLines().map(l => l.q + " x " + l.p.name + (l.p.condition === "used" ? " (second-hand)" : "") + ": " + eur(l.p.price * l.q)))
        .concat(["", "Total, VAT included: " + eur(cartTotal()), "", d.name, d.address, d.postcode + " " + d.city, d.country, d.email, d.phone, d.note ? "Note: " + d.note : ""])
        .join("\n").trim();
      const mail = INFO.orderEmail ? "mailto:" + INFO.orderEmail + "?subject=" + encodeURIComponent("Order " + ref) + "&body=" + encodeURIComponent(text) : "";
      view.innerHTML = '<div class="wrap narrow"><h1>Your order summary</h1>' +
        (mail ? "<p>One step left: send this order by email. We reply to confirm stock, delivery and payment.</p>"
          : '<p class="demo">Demo mode: this order has not been sent and nothing was charged.</p>') +
        '<pre class="receipt">' + esc(text) + "</pre><p class=\"actions\">" +
        (mail ? '<a class="btn" href="' + esc(mail) + '">Send order by email</a>' : "") +
        '<button class="btn ghost" id="copy-order">Copy summary</button><button class="btn ghost" id="finish">Empty cart and finish</button></p></div>';
      window.scrollTo(0, 0);
      view.focus({ preventScroll: true });
      document.getElementById("copy-order").addEventListener("click", () => copy(text, "Summary copied"));
      document.getElementById("finish").addEventListener("click", () => { cart = {}; saveCart(); location.hash = "#/"; });
    });
  }

  /* ---------- Information pages ---------- */
  function about() {
    view.innerHTML = '<div class="wrap narrow prose"><h1>How we price</h1>' +
      "<p>Prices are in euros and include VAT. They were collected from French shops and price trackers, mostly on " + INFO.pricesChecked + ". Each product page links to its source and shows the date.</p>" +
      "<h2>New parts</h2><p>The price is one retailer's offer on the date shown, without delivery costs. It can change the same day.</p>" +
      "<h2>Second-hand cards</h2><p>The price is the median asking price from recent private listings. It is a guide to a fair price, not a promise that a particular card is in stock.</p>" +
      "<h2>Photos</h2><p>Photos are real photographs from Wikimedia Commons. Where we could not find the exact model, the photo is marked as a stand-in. <a href=\"#/photos\">Photo credits</a></p>" +
      "<h2>About this site</h2><p>This is a demonstration shop. Product names and brands belong to their owners. This shop is not affiliated with NVIDIA, AMD or any retailer named here.</p></div>";
  }
  function photos() {
    const entries = [];
    ITEMS.forEach(p => [p.photo && p.photo.file].concat(p.gallery || []).forEach(f => { if (f && entries.indexOf(f) < 0) entries.push(f); }));
    const nice = f => { try { return decodeURIComponent(f).replace(/_/g, " "); } catch (e) { return f; } };
    view.innerHTML = '<div class="wrap narrow prose"><h1>Photo credits</h1><p>All photos are loaded from Wikimedia Commons under their free licences. Follow a link for the original file and full licence terms.</p><ul class="credits">' +
      entries.map((f, i) => '<li><a href="https://commons.wikimedia.org/wiki/File:' + esc(f) + '" target="_blank" rel="noopener">' + esc(nice(f)) + '</a><span id="credit-' + i + '">Author and licence: see the file page</span></li>').join("") + "</ul></div>";

    const strip = html => { const d = new DOMParser().parseFromString(html || "", "text/html"); return d.body.textContent.trim(); };
    const key = s => nice(s).trim();
    /* The Commons API takes at most 50 titles per request. */
    for (let from = 0; from < entries.length; from += 40) {
      const api = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles=" +
        entries.slice(from, from + 40).map(f => encodeURIComponent("File:" + key(f))).join("|");
      fetch(api).then(r => r.json()).then(data => {
        Object.values((data.query && data.query.pages) || {}).forEach(page => {
          const meta = page.imageinfo && page.imageinfo[0].extmetadata;
          if (!meta) return;
          const i = entries.findIndex(f => "File:" + key(f) === page.title);
          const el = document.getElementById("credit-" + i);
          if (el) el.textContent = [strip(meta.Artist && meta.Artist.value), strip(meta.LicenseShortName && meta.LicenseShortName.value)].filter(Boolean).join(", ");
        });
      }).catch(() => { /* the links above still carry the credit */ });
    }
  }
  function notFound() {
    view.innerHTML = '<div class="wrap empty"><h1>Page not found</h1><p>That address does not match anything in the shop.</p><a class="btn" href="#/">Back to the home page</a></div>';
  }

  /* ---------- Router ---------- */
  let keepScroll = false;
  let first = true;
  function route() {
    const [path, query] = (location.hash.slice(1) || "/").split("?");
    const parts = path.split("/").filter(Boolean);
    const q = new URLSearchParams(query || "");
    const [page, arg] = parts;
    if (!page) home();
    else if (page === "shop") shop(arg || "", q);
    else if (page === "product") product(arg);
    else if (page === "build") build(q);
    else if (page === "cart") cartView();
    else if (page === "checkout") checkout();
    else if (page === "about") about();
    else if (page === "photos") photos();
    else notFound();

    const h = view.querySelector("h1");
    document.title = page && h ? h.textContent + " | " + INFO.name : INFO.name + " | Graphics cards and PC parts";
    document.querySelectorAll(".mainnav a").forEach(a => {
      if (a.getAttribute("href") === "#" + path) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (page !== "shop" || !q.get("q")) document.getElementById("search-input").value = "";
    else document.getElementById("search-input").value = q.get("q");
    if (!keepScroll && !first) { window.scrollTo(0, 0); view.focus({ preventScroll: true }); }
    if (!keepScroll) Motion.page();
    keepScroll = false;
    first = false;
  }

  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) {
      if (!addToCart(add.dataset.add, 1)) return;
      Motion.fly(add);
      Motion.added(add);
      toast(esc(byId(add.dataset.add).name) + " added. <a href=\"#/cart\">View cart</a>");
      return;
    }
    const step = e.target.closest("[data-qty]");
    if (step) {
      const id = step.dataset.qty, dir = step.dataset.step;
      setQty(id, (cart[id] || 0) + Number(dir)); cartView();
      const again = view.querySelector('[data-qty="' + id + '"][data-step="' + dir + '"]');
      if (again) again.focus(); else view.focus({ preventScroll: true });
      const now = view.querySelector('[data-qty="' + id + '"]');
      if (now) Motion.flash(now.closest("li").querySelector(".price"));
      Motion.flash(view.querySelector(".grand dd"));
      return;
    }
    const rm = e.target.closest("[data-remove]");
    if (rm) {
      setQty(rm.dataset.remove, 0);
      Motion.collapse(rm.closest("li"), () => {
        if (location.hash.indexOf("#/cart") !== 0) return; /* the visitor already moved on */
        cartView(); view.focus({ preventScroll: true }); Motion.flash(view.querySelector(".grand dd"));
      });
    }
    if (e.target.closest(".skip")) { e.preventDefault(); view.focus(); }
  });
  document.getElementById("search").addEventListener("submit", e => {
    e.preventDefault();
    const q = document.getElementById("search-input").value.trim();
    location.hash = q ? "#/shop?q=" + encodeURIComponent(q) : "#/shop";
  });
  window.addEventListener("hashchange", route);
  window.addEventListener("storage", e => { if (e.key === "wh-cart") { cart = clean(store.get("wh-cart", {})); paintCount(); } });
  paintCount();
  if (previewing) {
    const bar = document.createElement("div");
    bar.className = "preview-bar";
    bar.setAttribute("role", "status");
    bar.innerHTML = "<span>Previewing unpublished changes from the admin page. Visitors do not see this.</span>" +
      '<a href="admin.html">Back to admin</a><button type="button" id="stop-preview">Stop previewing</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    document.getElementById("stop-preview").addEventListener("click", () => { Catalogue.draft.setPreview(false); location.reload(); });
  }
  route();
})();
