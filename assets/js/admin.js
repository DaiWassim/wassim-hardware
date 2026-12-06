/* Shop admin. Edits a draft of the catalogue in this browser, then publishes it to GitHub or hands you the file. */
(function () {
  "use strict";

  const root = document.getElementById("admin");
  const CATS = CATEGORIES;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clone = o => JSON.parse(JSON.stringify(o));
  const money = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });
  const catName = id => (CATS.find(c => c.id === id) || {}).one || id;
  const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  const published = { shop: Catalogue.normaliseShop(SHOP, SHOP), products: Catalogue.normalise(PRODUCTS, CATS) };
  let state = loadState();
  const ui = { q: "", cat: "", attention: false };

  function loadState() {
    const d = Catalogue.draft.load();
    if (d && Array.isArray(d.products)) {
      return { shop: Catalogue.normaliseShop(d.shop, SHOP), products: Catalogue.normalise(d.products, CATS) };
    }
    return { shop: clone(published.shop), products: clone(published.products) };
  }

  /* ---------- Draft bookkeeping ---------- */
  function changes() {
    const pub = new Map(published.products.map(p => [p.id, JSON.stringify(p)]));
    const now = new Set(state.products.map(p => p.id));
    let added = 0, changed = 0, removed = 0;
    state.products.forEach(p => { if (!pub.has(p.id)) added++; else if (pub.get(p.id) !== JSON.stringify(p)) changed++; });
    published.products.forEach(p => { if (!now.has(p.id)) removed++; });
    const shop = JSON.stringify(state.shop) !== JSON.stringify(published.shop);
    return { added: added, changed: changed, removed: removed, shop: shop, total: added + changed + removed + (shop ? 1 : 0) };
  }
  function persist() {
    if (changes().total) Catalogue.draft.save({ shop: state.shop, products: state.products });
    else Catalogue.draft.clear();
    paintStatus();
    paintList();
  }

  let toastTimer;
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("on"), 3500);
  }

  /* ---------- Page shell ---------- */
  function shell() {
    let repo = { owner: "DaiWassim", repo: "wassim-hardware" };
    try { repo = Object.assign(repo, JSON.parse(localStorage.getItem("wh-admin-repo")) || {}); } catch (e) { /* defaults */ }

    root.innerHTML =
      '<h1 class="admin-title">Shop admin</h1>' +
      '<p class="lead">Add, change, hide and delete products. Your changes stay in this browser as a draft until you publish them.</p>' +

      '<section class="admin-card" aria-labelledby="who-title"><h2 id="who-title">Who can change the live shop</h2>' +
      "<p>Anyone can open this page, but it cannot change the live shop on its own. Publishing needs a GitHub token for the repository, and only its owner has one. Without a token, the most a visitor can do is edit a private draft in their own browser.</p>" +
      "<p>Orders are not stored anywhere. The shop has no server, so there is no order list here. Put your email address under Shop settings and each order arrives as an email.</p></section>" +

      '<section id="status" class="admin-status" aria-live="polite"></section>' +

      '<section aria-labelledby="products-title"><div class="section-head"><h2 id="products-title">Products</h2><button type="button" class="btn small" id="add">Add a product</button></div>' +
      '<form class="filters" id="admin-filters" role="search">' +
      '<label>Search<input type="search" name="q" placeholder="Name or brand" autocomplete="off"></label>' +
      '<label>Category<select name="cat"><option value="">All categories</option>' + CATS.map(c => '<option value="' + c.id + '">' + esc(c.name) + "</option>").join("") + "</select></label>" +
      '<label class="check"><input type="checkbox" name="attention"> Only products that need attention</label></form>' +
      '<p class="count" id="list-count" role="status"></p><ul class="rows" id="rows"></ul></section>' +

      '<section class="admin-card" aria-labelledby="settings-title"><h2 id="settings-title">Shop settings</h2>' +
      '<form id="settings-form" class="settings-form" novalidate>' +
      '<label>Shop name<input name="name" maxlength="60" required></label>' +
      '<label>Order email<input name="orderEmail" type="email" maxlength="120" placeholder="Leave empty to stay in demo mode"></label>' +
      '<label>Prices last checked<input name="pricesChecked" maxlength="40" placeholder="e.g. 6 December 2026"></label>' +
      '<p class="form-error" id="settings-error" role="alert"></p>' +
      "<p>With an order email, checkout offers to send each order to you by email. Without one, checkout stays in demo mode and sends nothing.</p></form></section>" +

      '<section class="admin-card" id="publish" aria-labelledby="publish-title"><h2 id="publish-title">Publish your changes</h2>' +
      '<div class="admin-two">' +
      "<div><h3>Publish from here</h3>" +
      '<ol class="steps"><li><a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">Create a fine-grained token on GitHub</a>.</li>' +
      "<li>Give it access to only this repository, with Contents set to Read and write.</li>" +
      "<li>Paste it below. It is used once for this publish and is never saved.</li></ol>" +
      '<form id="publish-form" class="settings-form" autocomplete="off">' +
      '<label>GitHub account<input name="owner" value="' + esc(repo.owner) + '" required pattern="[A-Za-z0-9\\-]+"></label>' +
      '<label>Repository<input name="repo" value="' + esc(repo.repo) + '" required pattern="[A-Za-z0-9._\\-]+"></label>' +
      '<label>Token<input name="token" type="password" autocomplete="off" spellcheck="false" required></label>' +
      '<button class="btn" type="submit" id="publish-btn">Publish to GitHub</button>' +
      '<p class="form-note" id="publish-msg" role="status"></p></form></div>' +
      "<div><h3>Or download the file</h3>" +
      "<p>Replace <code>assets/js/products.js</code> in the repository with this file, then commit and push it.</p>" +
      '<div class="actions"><button type="button" class="btn ghost" id="download">Download products.js</button><button type="button" class="btn ghost" id="copy-file">Copy the file text</button></div>' +
      '<details class="file-text"><summary>Show the file text</summary><textarea id="file-text" readonly rows="8" aria-label="Text of products.js"></textarea></details></div>' +
      "</div></section>" +

      '<dialog id="editor" aria-labelledby="editor-title"></dialog>';

    const f = document.getElementById("settings-form");
    f.name.value = state.shop.name; f.orderEmail.value = state.shop.orderEmail; f.pricesChecked.value = state.shop.pricesChecked;
    f.addEventListener("submit", e => e.preventDefault());
    f.addEventListener("change", saveSettings);

    const filters = document.getElementById("admin-filters");
    filters.addEventListener("submit", e => e.preventDefault());
    filters.addEventListener("input", () => { ui.q = filters.q.value.trim().toLowerCase(); ui.cat = filters.cat.value; ui.attention = filters.attention.checked; paintList(); });

    document.getElementById("add").addEventListener("click", () => openEditor(null));
    document.getElementById("rows").addEventListener("click", rowClick);
    document.getElementById("publish-form").addEventListener("submit", onPublish);
    document.getElementById("download").addEventListener("click", download);
    document.getElementById("copy-file").addEventListener("click", copyFile);
    document.getElementById("status").addEventListener("click", statusClick);
  }

  /* ---------- Status ---------- */
  function paintStatus() {
    const c = changes();
    const el = document.getElementById("status");
    if (!c.total) {
      el.className = "admin-status";
      el.innerHTML = "<p><strong>No unpublished changes.</strong> The shop shows what is in products.js: " + published.products.length + " products.</p>";
    } else {
      const parts = [];
      if (c.added) parts.push(c.added + " added");
      if (c.changed) parts.push(c.changed + " changed");
      if (c.removed) parts.push(c.removed + " removed");
      if (c.shop) parts.push("shop settings changed");
      el.className = "admin-status dirty";
      el.innerHTML = "<p><strong>Unpublished changes:</strong> " + parts.join(", ") + ". Visitors cannot see them yet.</p>" +
        '<p class="actions"><button type="button" class="btn small" data-act="preview">Preview in the shop</button>' +
        '<a class="btn small ghost" href="#publish">Publish</a>' +
        '<button type="button" class="btn small ghost" data-act="discard">Discard all changes</button></p>';
    }
    const pb = document.getElementById("publish-btn");
    if (pb) pb.disabled = !c.total || publishing;
    const ft = document.getElementById("file-text");
    if (ft) ft.value = Catalogue.toSource(state.shop, CATS, state.products);
  }
  function statusClick(e) {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    if (b.dataset.act === "preview") {
      Catalogue.draft.save({ shop: state.shop, products: state.products });
      Catalogue.draft.setPreview(true);
      window.open("index.html#/shop", "_blank");
    }
    if (b.dataset.act === "discard" && confirm("Discard every unpublished change and go back to the published shop?")) {
      Catalogue.draft.clear();
      state = { shop: clone(published.shop), products: clone(published.products) };
      const f = document.getElementById("settings-form");
      f.name.value = state.shop.name; f.orderEmail.value = state.shop.orderEmail; f.pricesChecked.value = state.shop.pricesChecked;
      paintStatus(); paintList();
      toast("Changes discarded");
    }
  }

  /* ---------- Product list ---------- */
  function ageInDays(dateText) {
    const t = Date.parse(String(dateText || "").replace(/^seen\s+/i, ""));
    return isNaN(t) ? null : Math.floor((Date.now() - t) / 864e5);
  }
  function attention(p) {
    const out = [];
    if (!p.photo) out.push("No photo");
    if (!p.source.url) out.push("No source link");
    const age = ageInDays(p.source.date);
    if (age !== null && age > 30) out.push("Price checked " + age + " days ago");
    if (age === null) out.push("No price date");
    return out;
  }
  const photoState = p => !p.photo ? "No photo" : p.photo.src ? "Own photo" : p.photo.exact ? "Exact photo" : "Stand-in photo";

  function paintList() {
    const list = state.products.filter(p =>
      (!ui.cat || p.category === ui.cat) &&
      (!ui.q || (p.name + " " + p.brand).toLowerCase().indexOf(ui.q) >= 0) &&
      (!ui.attention || attention(p).length));
    document.getElementById("list-count").textContent = list.length + (list.length === 1 ? " product" : " products") +
      (list.length !== state.products.length ? " of " + state.products.length : "");
    document.getElementById("rows").innerHTML = list.length ? list.map(p => {
      const flags = attention(p);
      const pubProduct = published.products.find(x => x.id === p.id);
      const tag = !pubProduct ? '<span class="tag used">New</span>' : JSON.stringify(pubProduct) !== JSON.stringify(p) ? '<span class="tag used">Changed</span>' : "";
      return '<li class="row' + (p.hidden ? " is-hidden" : "") + '" data-id="' + esc(p.id) + '">' +
        '<div class="row-name"><strong>' + esc(p.name) + "</strong><span>" + esc(p.brand) + ", " + esc(catName(p.category)) + (p.condition === "used" ? ", second-hand" : "") + "</span>" +
        (flags.length ? '<span class="flags">' + esc(flags.join(". ")) + "</span>" : "") + "</div>" +
        '<div class="row-price"><b class="price">' + money.format(p.price) + "</b><span>" + esc(p.source.date || "no date") + "</span></div>" +
        '<div class="row-photo">' + photoState(p) + "</div>" +
        '<div class="row-state">' + (p.hidden ? '<span class="tag">Hidden</span>' : '<span class="tag">Shown</span>') + tag + "</div>" +
        '<div class="row-actions">' +
        '<button type="button" class="btn small ghost" data-do="edit" aria-label="Edit ' + esc(p.name) + '">Edit</button>' +
        '<button type="button" class="btn small ghost" data-do="toggle" aria-label="' + (p.hidden ? "Show " : "Hide ") + esc(p.name) + '">' + (p.hidden ? "Show" : "Hide") + "</button>" +
        '<button type="button" class="btn small ghost" data-do="copy" aria-label="Make a copy of ' + esc(p.name) + '">Copy</button>' +
        '<button type="button" class="btn small ghost danger" data-do="delete" aria-label="Delete ' + esc(p.name) + '">Delete</button></div></li>';
    }).join("") : '<li class="empty-row">Nothing matches. Clear the search or add a product.</li>';
  }

  function rowClick(e) {
    const b = e.target.closest("[data-do]");
    const li = e.target.closest("[data-id]");
    if (!b || !li) return;
    const p = state.products.find(x => x.id === li.dataset.id);
    if (!p) return;
    if (b.dataset.do === "edit") openEditor(p);
    if (b.dataset.do === "copy") openEditor(p, true);
    if (b.dataset.do === "toggle") {
      p.hidden = !p.hidden || undefined;
      if (!p.hidden) delete p.hidden;
      persist();
      toast(p.name + (p.hidden ? " is hidden from the shop" : " is shown in the shop"));
    }
    if (b.dataset.do === "delete" && confirm('Delete "' + p.name + '"? Until you publish, "Discard all changes" brings it back.')) {
      state.products = state.products.filter(x => x !== p);
      persist();
      toast("Deleted " + p.name);
      document.getElementById("add").focus();
    }
  }

  /* ---------- Settings ---------- */
  function saveSettings() {
    const f = document.getElementById("settings-form");
    const err = document.getElementById("settings-error");
    const email = f.orderEmail.value.trim();
    const next = Catalogue.normaliseShop({ name: f.name.value, orderEmail: email, pricesChecked: f.pricesChecked.value }, SHOP);
    if (email && !next.orderEmail) { err.textContent = "That email address does not look right, so it was not saved."; return; }
    err.textContent = "";
    state.shop = next;
    f.name.value = next.name;
    persist();
    toast("Settings saved to your draft");
  }

  /* ---------- Editor ---------- */
  const slug = s => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");
  function uniqueId(base) {
    let id = base || "product", n = 2;
    while (state.products.some(p => p.id === id)) id = (base || "product") + "-" + n++;
    return id;
  }
  const specsText = p => (p.specs || []).map(s => s[0] + ": " + s[1]).join("\n");
  const field = (name, label, value, attrs) => '<label>' + label + '<input name="' + name + '" value="' + esc(value) + '" ' + (attrs || "") + "></label>";

  function openEditor(p, asCopy) {
    const isNew = !p || asCopy;
    const base = p ? clone(p) : { category: "gpu", condition: "new", brand: "", name: "", price: "", summary: "", specs: [], source: { label: "", url: "", date: today(), note: "" }, photo: null };
    if (asCopy) { base.name = base.name + " (copy)"; delete base.hidden; base.source.date = today(); }
    const ph = base.photo || {};
    const dlg = document.getElementById("editor");
    dlg.innerHTML =
      '<form id="editor-form" novalidate><div class="dlg-head"><h2 id="editor-title">' + (isNew ? "Add a product" : "Edit " + esc(p.name)) + '</h2><button type="button" class="link" id="editor-close">Close</button></div>' +
      '<p class="form-error" id="editor-error" role="alert"></p>' +
      '<div class="dlg-grid">' +
      field("name", "Product name", base.name, 'required maxlength="140"') +
      field("brand", "Brand", base.brand, 'maxlength="60"') +
      '<label>Category<select name="category">' + CATS.map(c => '<option value="' + c.id + '"' + (c.id === base.category ? " selected" : "") + ">" + esc(c.one) + "</option>").join("") + "</select></label>" +
      '<label>Condition<select name="condition"><option value="new"' + (base.condition === "new" ? " selected" : "") + '>New</option><option value="used"' + (base.condition === "used" ? " selected" : "") + ">Second-hand</option></select></label>" +
      field("price", "Price in euros, VAT included", base.price, 'type="number" inputmode="decimal" min="0.01" step="0.01" required') +
      '<label class="wide">Summary<textarea name="summary" rows="3" maxlength="700">' + esc(base.summary) + "</textarea></label>" +
      '<label class="wide">Specifications, one per line as Label: value<textarea name="specs" rows="5" placeholder="Memory: 16 GB GDDR7">' + esc(specsText(base)) + "</textarea></label>" +

      '<fieldset class="wide" data-for="gpu"><legend>Graphics card details</legend><div class="dlg-grid">' +
      field("short", "Short name, e.g. RTX 5070", base.short || "", 'maxlength="30"') + field("vram", "Memory, e.g. 12 GB GDDR7", base.vram || "", 'maxlength="30"') +
      field("power", "Board power in watts", base.power || "", 'type="number" min="1" step="1"') + field("psuNeed", "Power supply advised in watts", base.psuNeed || "", 'type="number" min="1" step="1"') +
      "</div></fieldset>" +
      '<fieldset class="wide" data-for="cpu"><legend>Processor details</legend><div class="dlg-grid">' +
      field("cpusocket", "Socket, e.g. AM5 or LGA1700", base.category === "cpu" ? base.socket || "" : "", 'maxlength="20"') + field("cpupower", "Power in watts", base.category === "cpu" ? base.power || "" : "", 'type="number" min="1" step="1"') +
      "</div></fieldset>" +
      '<fieldset class="wide" data-for="motherboard"><legend>Motherboard details</legend><div class="dlg-grid">' +
      field("mbsocket", "Socket, e.g. AM5 or LGA1700", base.category === "motherboard" ? base.socket || "" : "", 'maxlength="20"') +
      '<label>Memory type<select name="mbram"><option value="DDR5"' + (base.ramType === "DDR5" ? " selected" : "") + '>DDR5</option><option value="DDR4"' + (base.ramType === "DDR4" ? " selected" : "") + ">DDR4</option></select></label>" +
      "</div></fieldset>" +
      '<fieldset class="wide" data-for="memory"><legend>Memory details</legend><div class="dlg-grid">' +
      '<label>Memory type<select name="ramram"><option value="DDR5"' + (base.ramType === "DDR5" ? " selected" : "") + '>DDR5</option><option value="DDR4"' + (base.ramType === "DDR4" ? " selected" : "") + ">DDR4</option></select></label>" +
      "</div></fieldset>" +
      '<fieldset class="wide" data-for="psu"><legend>Power supply details</legend><div class="dlg-grid">' +
      field("watts", "Power in watts", base.watts || "", 'type="number" min="1" step="1"') + "</div></fieldset>" +

      '<fieldset class="wide"><legend>Where the price comes from</legend><div class="dlg-grid">' +
      field("srclabel", "Shop or site", base.source.label, 'maxlength="80"') + field("srcurl", "Address of the page (https)", base.source.url, 'type="url" maxlength="500" placeholder="https://"') +
      field("srcdate", "Date checked", base.source.date, 'maxlength="40"') + field("srcnote", "Note, e.g. delivery cost", base.source.note, 'maxlength="240"') +
      "</div></fieldset>" +

      '<fieldset class="wide"><legend>Photo</legend><div class="dlg-grid">' +
      field("photofile", "Wikimedia Commons file name or page address", ph.file || "", 'maxlength="400" placeholder="Example_photo.jpg"') +
      field("photosrc", "Or the address of your own image (https)", ph.src || "", 'type="url" maxlength="500" placeholder="https://"') +
      '<label class="check wide"><input type="checkbox" name="exact"' + (ph.exact ? " checked" : "") + "> The photo shows this exact product</label>" +
      field("shows", "If not, what does it show?", ph.shows || "", 'maxlength="160" placeholder="a similar card from another maker"') +
      '<p class="form-note wide">Leave both photo fields empty to show a &ldquo;Photo coming&rdquo; tile. Only use pictures you are allowed to show.</p>' +
      "</div></fieldset></div>" +
      '<p class="actions dlg-actions"><button class="btn" type="submit">' + (isNew ? "Add to the shop draft" : "Save changes") + '</button><button class="btn ghost" type="button" id="editor-cancel">Cancel</button></p></form>';

    const form = document.getElementById("editor-form");
    const sync = () => dlg.querySelectorAll("[data-for]").forEach(fs => { fs.hidden = fs.dataset.for !== form.category.value; });
    form.category.addEventListener("change", sync);
    sync();
    const close = () => { if (dlg.open) dlg.close(); };
    document.getElementById("editor-close").addEventListener("click", close);
    document.getElementById("editor-cancel").addEventListener("click", close);
    form.addEventListener("submit", e => { e.preventDefault(); submitEditor(form, isNew ? null : p, close); });
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    form.name.focus();
  }

  function submitEditor(form, existing, close) {
    const err = document.getElementById("editor-error");
    const fail = m => { err.textContent = m; err.scrollIntoView({ block: "nearest" }); };
    const v = n => form.elements[n].value.trim();
    const category = v("category");

    if (!v("name")) return fail("Give the product a name.");
    const price = Number(v("price"));
    if (!(price > 0) || price >= 1e6) return fail("Enter a price above zero, in euros.");

    const specs = [];
    const lines = v("specs").split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    for (const line of lines) {
      const i = line.indexOf(":");
      if (i < 1 || !line.slice(i + 1).trim()) return fail('Each specification needs a label and a value, like "Memory: 16 GB". Check: ' + line);
      specs.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]);
    }

    const url = v("srcurl");
    if (url && !/^https:\/\//i.test(url)) return fail("The source address must start with https://");

    const file = v("photofile"), own = v("photosrc");
    let photo = null;
    if (own && !Catalogue.imageSrc(own)) return fail("Your own image must be an https address.");
    if (file && !Catalogue.commonsName(file)) return fail("That does not look like a Wikimedia Commons file name.");
    if (own) photo = { src: Catalogue.imageSrc(own) };
    else if (file) photo = { file: Catalogue.commonsName(file) };
    if (photo) {
      photo.exact = form.elements.exact.checked;
      if (!photo.exact) photo.shows = v("shows") || "a similar product";
    }

    const p = {
      id: existing ? existing.id : uniqueId(slug(v("brand") + " " + v("name"))),
      category: category, brand: v("brand"), condition: v("condition"), name: v("name"), price: price,
      summary: v("summary"), specs: specs,
      source: { label: v("srclabel"), url: url, date: v("srcdate"), note: v("srcnote") },
      photo: photo,
      gallery: existing && existing.photo && photo && existing.photo.file === photo.file ? existing.gallery || [] : []
    };
    if (existing && existing.hidden) p.hidden = true;
    const num = n => { const x = Number(v(n)); return x > 0 ? x : undefined; };
    if (category === "gpu") { Object.assign(p, { short: v("short"), vram: v("vram"), power: num("power"), psuNeed: num("psuNeed") }); }
    if (category === "cpu") { Object.assign(p, { socket: v("cpusocket"), power: num("cpupower") }); }
    if (category === "motherboard") { Object.assign(p, { socket: v("mbsocket"), ramType: v("mbram") }); }
    if (category === "memory") { p.ramType = v("ramram"); }
    if (category === "psu") { p.watts = num("watts"); }

    const clean = Catalogue.normalise([p], CATS)[0];
    if (!clean) return fail("Something in the form could not be saved. Check the name, category and price.");

    if (existing) {
      state.products[state.products.indexOf(existing)] = clean;
    } else {
      let at = -1;
      state.products.forEach((x, i) => { if (x.category === clean.category) at = i; });
      if (at < 0) state.products.push(clean); else state.products.splice(at + 1, 0, clean);
    }
    persist();
    close();
    toast(existing ? "Saved " + clean.name : "Added " + clean.name);
  }

  /* ---------- Publishing ---------- */
  let publishing = false;
  const fileText = () => Catalogue.toSource(state.shop, CATS, state.products);

  function download() {
    const blob = new Blob([fileText()], { type: "text/javascript" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "products.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function copyFile() {
    const text = fileText();
    const show = () => { const d = document.querySelector(".file-text"); d.open = true; document.getElementById("file-text").select(); toast("Select the text and copy it"); };
    if (!navigator.clipboard) return show();
    navigator.clipboard.writeText(text).then(() => toast("File text copied"), show);
  }

  function toBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function explain(status) {
    if (status === 401) return "GitHub did not accept the token. Check that you copied all of it and that it has not expired.";
    if (status === 403) return "This token is not allowed to write to the repository. It needs Contents set to Read and write.";
    if (status === 404) return "GitHub cannot find that repository or file, or the token has no access to it.";
    return "GitHub answered with an error (" + status + ").";
  }

  async function putFile(owner, repo, token, branch, content, message) {
    const base = "https://api.github.com/repos/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo) + "/contents/assets/js/products.js";
    const headers = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    for (let attempt = 0; attempt < 2; attempt++) {
      const get = await fetch(base + "?ref=" + encodeURIComponent(branch), { headers: headers });
      if (!get.ok) throw new Error("On " + branch + ": " + explain(get.status));
      const current = await get.json();
      if (String(current.content || "").replace(/\s+/g, "") === content) return "unchanged";
      const put = await fetch(base, {
        method: "PUT", headers: Object.assign({ "Content-Type": "application/json" }, headers),
        body: JSON.stringify({ message: message, content: content, sha: current.sha, branch: branch })
      });
      if (put.ok) return "updated";
      if ((put.status === 409 || put.status === 422) && attempt === 0) continue; /* the file moved on: fetch it again */
      throw new Error("On " + branch + ": " + explain(put.status));
    }
    throw new Error("On " + branch + ": the file kept changing while saving. Try again.");
  }

  async function onPublish(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const msg = document.getElementById("publish-msg");
    if (publishing || !changes().total) return;
    if (!form.reportValidity()) return;
    const owner = form.owner.value.trim(), repo = form.repo.value.trim(), token = form.token.value.trim();
    try { localStorage.setItem("wh-admin-repo", JSON.stringify({ owner: owner, repo: repo })); } catch (x) { /* not important */ }
    publishing = true;
    form.classList.remove("failed");
    paintStatus();
    const count = state.products.filter(p => !p.hidden).length;
    const message = "Update the catalogue from the admin page (" + count + " products shown)";
    const content = toBase64(fileText());
    const done = [];
    try {
      for (const branch of ["main", "gh-pages"]) {
        msg.textContent = "Publishing to " + branch + "...";
        done.push(branch + ": " + await putFile(owner, repo, token, branch, content, message));
      }
      published.shop = clone(state.shop);
      published.products = clone(state.products);
      Catalogue.draft.clear();
      form.token.value = "";
      msg.textContent = "Published (" + done.join(", ") + "). The live shop updates in about a minute. Reload it to see the change.";
    } catch (x) {
      form.classList.add("failed");
      msg.textContent = (x instanceof TypeError ? "Could not reach GitHub. Check your connection and try again." : x.message) +
        (done.length ? " Already done: " + done.join(", ") + "." : "");
    } finally {
      publishing = false;
      paintStatus();
      paintList();
    }
  }

  shell();
  paintStatus();
  paintList();
})();
