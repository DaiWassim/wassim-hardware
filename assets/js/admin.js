/*
  Product manager. Sign in with a GitHub token, change products, then publish.
  Changes are kept as a draft in this browser until they are published, so nothing goes live by accident.
*/
(function () {
  "use strict";

  const root = document.getElementById("admin");
  const CATS = CATEGORIES;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clone = o => JSON.parse(JSON.stringify(o));
  const money = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });
  const catName = id => (CATS.find(c => c.id === id) || {}).one || id;
  const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const commons = (file, w) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + file + "?width=" + w;
  const photoSrc = (p, w) => !p.photo ? "" : p.photo.src || commons(p.photo.file, w);

  const published = { shop: Catalogue.normaliseShop(SHOP, SHOP), products: Catalogue.normalise(PRODUCTS, CATS) };
  let state = loadState();
  const ui = { q: "", cat: "", status: "", sort: "shop", picked: new Set() };
  let publishing = false;

  function loadState() {
    const d = Catalogue.draft.load();
    if (d && Array.isArray(d.products)) {
      return { shop: Catalogue.normaliseShop(d.shop, SHOP), products: Catalogue.normalise(d.products, CATS) };
    }
    return { shop: clone(published.shop), products: clone(published.products) };
  }

  /* ---------- Sign-in. The token lives in memory, or in this tab only if the box is ticked. ---------- */
  const SESSION = "wh-admin-session";
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem(SESSION)); } catch (e) { session = null; }
  if (!session || typeof session.token !== "string" || !session.token) session = null;

  const api = (path, token, init) => {
    init = init || {};
    return fetch("https://api.github.com" + path, Object.assign({}, init, {
      headers: Object.assign({ Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }, init.headers)
    }));
  };

  function explain(status) {
    if (status === 401) return "GitHub did not accept the token. Check that you copied all of it and that it has not expired.";
    if (status === 403) return "This token is not allowed to write to the repository. It needs Contents set to Read and write.";
    if (status === 404) return "GitHub cannot find that repository or file, or the token has no access to it.";
    return "GitHub answered with an error (" + status + ").";
  }

  async function verify(owner, repo, token) {
    const r = await api("/repos/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo), token);
    if (!r.ok) throw new Error(explain(r.status));
    const info = await r.json();
    if (info.permissions && info.permissions.push === false) throw new Error("This token can read the repository but not change it. Give it Contents: Read and write.");
    let login = owner;
    try { const u = await api("/user", token); if (u.ok) login = (await u.json()).login || owner; } catch (e) { /* the name is only a greeting */ }
    return login;
  }

  function signInScreen(notice) {
    let last = { owner: "DaiWassim", repo: "wassim-hardware" };
    try { last = Object.assign(last, JSON.parse(localStorage.getItem("wh-admin-repo")) || {}); } catch (e) { /* defaults */ }
    root.innerHTML =
      '<div class="signin"><h1>Manage products</h1>' +
      '<p class="lead">Sign in to add products, change prices, mark items sold out and publish the changes to the shop.</p>' +
      '<form id="signin-form" class="stack" autocomplete="off">' +
      '<div class="two"><label>GitHub account<input name="owner" value="' + esc(last.owner) + '" required pattern="[A-Za-z0-9\\-]+"></label>' +
      '<label>Repository<input name="repo" value="' + esc(last.repo) + '" required pattern="[A-Za-z0-9._\\-]+"></label></div>' +
      '<label>GitHub token<input name="token" type="password" autocomplete="off" spellcheck="false" required></label>' +
      '<label class="check"><input type="checkbox" name="stay" checked> Keep me signed in until I close this tab</label>' +
      '<p class="form-error" id="signin-error" role="alert">' + esc(notice || "") + "</p>" +
      '<button class="btn" type="submit" id="signin-btn">Sign in</button></form>' +
      '<details class="help"><summary>How do I get a token?</summary><ol class="steps">' +
      '<li><a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">Open GitHub\'s token page</a> and sign in.</li>' +
      "<li>Under Repository access, choose Only select repositories, then pick this shop's repository.</li>" +
      "<li>Under Permissions, set Contents to Read and write.</li>" +
      "<li>Create the token and paste it above. GitHub shows it only once, so keep a copy somewhere safe.</li></ol></details>" +
      '<p class="muted">This page only works for the owner of the repository. The token goes to GitHub and nowhere else. It is never written to disk: it stays in memory, or in this tab only if you tick the box above.</p></div>';
    const f = document.getElementById("signin-form");
    f.addEventListener("submit", async e => {
      e.preventDefault();
      const err = document.getElementById("signin-error"), btn = document.getElementById("signin-btn");
      const owner = f.owner.value.trim(), repo = f.repo.value.trim(), token = f.token.value.trim();
      err.textContent = ""; btn.disabled = true; btn.textContent = "Checking...";
      try {
        const login = await verify(owner, repo, token);
        session = { token: token, owner: owner, repo: repo, login: login };
        try { localStorage.setItem("wh-admin-repo", JSON.stringify({ owner: owner, repo: repo })); } catch (x) { /* not important */ }
        try { if (f.stay.checked) sessionStorage.setItem(SESSION, JSON.stringify(session)); } catch (x) { /* memory only then */ }
        render();
      } catch (x) {
        err.textContent = x instanceof TypeError ? "Could not reach GitHub. Check your connection and try again." : x.message;
        btn.disabled = false; btn.textContent = "Sign in";
      }
    });
    f.token.focus();
  }
  function signOut(notice) {
    session = null;
    try { sessionStorage.removeItem(SESSION); } catch (e) { /* nothing stored */ }
    signInScreen(notice);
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
    paintStats(); paintBar(); paintTable();
  }
  /* Every change goes through here so a product always has the same shape as the published ones. */
  function setProduct(old, mutate) {
    const next = clone(old);
    mutate(next);
    const clean = Catalogue.normalise([next], CATS)[0];
    if (!clean) return old;
    state.products[state.products.indexOf(old)] = clean;
    ui.picked.delete(old.id);
    return clean;
  }

  let toastTimer;
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("on"), 3200);
  }

  /* ---------- Product facts ---------- */
  function ageInDays(dateText) {
    const t = Date.parse(String(dateText || ""));
    return isNaN(t) ? null : Math.floor((Date.now() - t) / 864e5);
  }
  function attention(p) {
    const out = [];
    if (!p.photo) out.push("No photo");
    if (!p.source.url) out.push("No source link");
    const age = ageInDays(p.source.date);
    if (age === null) out.push("No price date");
    else if (age > 30) out.push("Price checked " + age + " days ago");
    return out;
  }
  const isShown = p => !p.hidden;

  /* ---------- Screen ---------- */
  function render() {
    if (!session) return signInScreen();
    root.innerHTML =
      '<div class="app-head"><div><h1>Manage products</h1><p class="who">Signed in as <b>' + esc(session.login) + "</b> for " + esc(session.owner) + "/" + esc(session.repo) + "</p></div>" +
      '<p class="actions"><a class="btn ghost small" href="index.html" target="_blank" rel="noopener">View the shop</a><button type="button" class="btn ghost small" id="signout">Sign out</button></p></div>' +
      '<div class="stats" id="stats"></div>' +

      '<section aria-labelledby="products-title"><div class="toolbar"><h2 id="products-title" class="visually-hidden">Products</h2>' +
      '<form class="filters" id="admin-filters" role="search">' +
      '<label>Search<input type="search" name="q" placeholder="Name or brand" autocomplete="off"></label>' +
      '<label>Category<select name="cat"><option value="">All categories</option>' + CATS.map(c => '<option value="' + c.id + '">' + esc(c.name) + "</option>").join("") + "</select></label>" +
      '<label>Show<select name="status"><option value="">Everything</option><option value="shown">Shown in the shop</option><option value="hidden">Hidden</option><option value="out">Sold out</option><option value="attention">Needs attention</option></select></label>' +
      '<label>Sort<select name="sort"><option value="shop">Shop order</option><option value="name">Name</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="old">Oldest price check first</option></select></label></form>' +
      '<button type="button" class="btn" id="add">Add a product</button></div>' +
      '<div class="bulk" id="bulk" hidden></div>' +
      '<p class="count" id="list-count" role="status"></p>' +
      '<div class="table-wrap"><table class="products"><thead><tr><th class="c-sel"><input type="checkbox" id="pick-all" aria-label="Select all products shown"></th><th>Product</th><th>Price</th><th>Price checked</th><th>Stock</th><th>In shop</th><th><span class="visually-hidden">Actions</span></th></tr></thead><tbody id="rows"></tbody></table></div></section>' +

      '<details class="more"><summary>Shop settings</summary><form id="settings-form" class="stack" novalidate>' +
      '<label>Shop name<input name="name" maxlength="60" required></label>' +
      '<label>Order email<input name="orderEmail" type="email" maxlength="120" placeholder="Leave empty to stay in demo mode"></label>' +
      '<label>Prices last checked<input name="pricesChecked" maxlength="40" placeholder="e.g. 6 December 2026"></label>' +
      '<p class="form-error" id="settings-error" role="alert"></p>' +
      "<p>With an order email, checkout lets customers send each order to you by email. Without one, checkout stays in demo mode and sends nothing. Orders are not stored on the site, because it has no server.</p></form></details>" +

      '<details class="more"><summary>Other ways to publish</summary><p>Download the catalogue file and replace <code>assets/js/products.js</code> in the repository, then commit and push it.</p>' +
      '<p class="actions"><button type="button" class="btn ghost small" id="download">Download products.js</button><button type="button" class="btn ghost small" id="copy-file">Copy the file text</button></p>' +
      '<textarea id="file-text" readonly rows="8" aria-label="Text of products.js"></textarea></details>' +

      '<div class="pubbar" id="pubbar" hidden role="region" aria-label="Publish changes"></div>' +
      '<dialog id="editor" aria-labelledby="editor-title"></dialog>';

    const sf = document.getElementById("settings-form");
    sf.name.value = state.shop.name; sf.orderEmail.value = state.shop.orderEmail; sf.pricesChecked.value = state.shop.pricesChecked;
    sf.addEventListener("submit", e => e.preventDefault());
    sf.addEventListener("change", saveSettings);

    const filters = document.getElementById("admin-filters");
    filters.addEventListener("submit", e => e.preventDefault());
    filters.addEventListener("input", () => { ui.q = filters.q.value.trim().toLowerCase(); ui.cat = filters.cat.value; ui.status = filters.status.value; ui.sort = filters.sort.value; paintTable(); });

    document.getElementById("signout").addEventListener("click", () => signOut());
    document.getElementById("add").addEventListener("click", () => openEditor(null));
    document.getElementById("stats").addEventListener("click", e => {
      const b = e.target.closest("[data-status]"); if (!b) return;
      ui.status = ui.status === b.dataset.status ? "" : b.dataset.status;
      filters.status.value = ui.status; paintStats(); paintTable();
    });
    const rows = document.getElementById("rows");
    rows.addEventListener("click", rowClick);
    rows.addEventListener("change", rowChange);
    document.getElementById("pick-all").addEventListener("change", e => {
      visible().forEach(p => { if (e.target.checked) ui.picked.add(p.id); else ui.picked.delete(p.id); });
      paintTable();
    });
    document.getElementById("bulk").addEventListener("click", bulkClick);
    document.getElementById("pubbar").addEventListener("click", barClick);
    document.getElementById("download").addEventListener("click", download);
    document.getElementById("copy-file").addEventListener("click", copyFile);
    paintStats(); paintBar(); paintTable();
  }

  /* ---------- Numbers at the top ---------- */
  function paintStats() {
    const el = document.getElementById("stats"); if (!el) return;
    const all = state.products;
    const cards = [
      ["", "Products", all.length, "all"],
      ["shown", "In the shop", all.filter(isShown).length, "good"],
      ["hidden", "Hidden", all.filter(p => p.hidden).length, ""],
      ["out", "Sold out", all.filter(p => p.soldOut).length, "bad"],
      ["attention", "Need attention", all.filter(p => attention(p).length).length, "warn"]
    ];
    el.innerHTML = cards.map(c => '<button type="button" class="stat ' + c[3] + (ui.status === c[0] && c[0] ? " on" : "") + '" data-status="' + c[0] + '"' + (c[0] ? ' aria-pressed="' + (ui.status === c[0]) + '"' : "") + "><b>" + c[2] + "</b><span>" + c[1] + "</span></button>").join("");
    const ft = document.getElementById("file-text"); if (ft) ft.value = Catalogue.toSource(state.shop, CATS, state.products);
  }

  /* ---------- Publish bar ---------- */
  function paintBar() {
    const bar = document.getElementById("pubbar"); if (!bar) return;
    const c = changes();
    if (!c.total && !bar.dataset.msg) { bar.hidden = true; return; }
    const parts = [];
    if (c.added) parts.push(c.added + " added");
    if (c.changed) parts.push(c.changed + " changed");
    if (c.removed) parts.push(c.removed + " removed");
    if (c.shop) parts.push("settings changed");
    bar.hidden = false;
    bar.innerHTML = (c.total
      ? '<p class="pub-text"><strong>Not published yet:</strong> ' + parts.join(", ") + ".</p>" +
        '<div class="pub-actions"><button type="button" class="btn ghost small" data-bar="preview">Preview</button>' +
        '<button type="button" class="btn ghost small" data-bar="discard"' + (publishing ? " disabled" : "") + ">Discard</button>" +
        '<button type="button" class="btn" data-bar="publish"' + (publishing ? " disabled" : "") + ">" + (publishing ? "Publishing..." : "Publish now") + "</button></div>"
      : '<p class="pub-text"></p>') +
      '<p class="pub-msg' + (bar.dataset.fail ? " failed" : "") + '" id="pub-msg" role="status">' + esc(bar.dataset.msg || "") + "</p>";
  }
  function barMsg(text, fail) {
    const bar = document.getElementById("pubbar");
    bar.dataset.msg = text; if (fail) bar.dataset.fail = "1"; else delete bar.dataset.fail;
    if (!text) delete bar.dataset.msg;
    paintBar();
  }
  function barClick(e) {
    const b = e.target.closest("[data-bar]"); if (!b) return;
    if (b.dataset.bar === "preview") {
      Catalogue.draft.save({ shop: state.shop, products: state.products });
      Catalogue.draft.setPreview(true);
      window.open("index.html#/shop", "_blank");
    }
    if (b.dataset.bar === "discard" && confirm("Discard every change that is not published and go back to the live shop?")) {
      Catalogue.draft.clear();
      state = { shop: clone(published.shop), products: clone(published.products) };
      ui.picked.clear();
      const sf = document.getElementById("settings-form");
      sf.name.value = state.shop.name; sf.orderEmail.value = state.shop.orderEmail; sf.pricesChecked.value = state.shop.pricesChecked;
      barMsg("");
      paintStats(); paintTable();
      toast("Changes discarded");
    }
    if (b.dataset.bar === "publish") publish();
  }

  /* ---------- The table ---------- */
  function visible() {
    let list = state.products.filter(p =>
      (!ui.cat || p.category === ui.cat) &&
      (!ui.q || (p.name + " " + p.brand).toLowerCase().indexOf(ui.q) >= 0) &&
      (ui.status === "" || (ui.status === "shown" && isShown(p)) || (ui.status === "hidden" && p.hidden) || (ui.status === "out" && p.soldOut) || (ui.status === "attention" && attention(p).length)));
    if (ui.sort === "name") list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
    if (ui.sort === "low") list = list.slice().sort((a, b) => a.price - b.price);
    if (ui.sort === "high") list = list.slice().sort((a, b) => b.price - a.price);
    if (ui.sort === "old") list = list.slice().sort((a, b) => (ageInDays(b.source.date) === null ? 1e9 : ageInDays(b.source.date)) - (ageInDays(a.source.date) === null ? 1e9 : ageInDays(a.source.date)));
    return list;
  }
  const thumb = p => p.photo ? '<img src="' + esc(photoSrc(p, 160)) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<span class="nophoto soon"><span>No photo</span></span>';
  const sw = (act, on, label) => '<button type="button" role="switch" class="switch" aria-checked="' + on + '" data-do="' + act + '"><i></i><span>' + label + "</span></button>";

  function stateTag(p) {
    const pub = published.products.find(x => x.id === p.id);
    return !pub ? '<span class="tag used">New</span>' : JSON.stringify(pub) !== JSON.stringify(p) ? '<span class="tag used">Changed</span>' : "";
  }
  function agePart(p) {
    const age = ageInDays(p.source.date);
    return esc(p.source.date || "No date") + (age !== null && age > 30 ? '<small class="old">' + age + " days ago</small>" : "");
  }
  function paintTable() {
    const body = document.getElementById("rows"); if (!body) return;
    const list = visible();
    document.getElementById("list-count").textContent = list.length + (list.length === 1 ? " product" : " products") + (list.length !== state.products.length ? " of " + state.products.length : "");
    body.innerHTML = list.length ? list.map(p => {
      const flags = attention(p);
      return '<tr data-id="' + esc(p.id) + '"' + (p.hidden ? ' class="is-hidden"' : "") + ">" +
        '<td class="c-sel"><input type="checkbox" data-pick aria-label="Select ' + esc(p.name) + '"' + (ui.picked.has(p.id) ? " checked" : "") + "></td>" +
        '<td class="c-name"><div class="pcell"><span class="thumb">' + thumb(p) + '</span><span class="ptext"><strong>' + esc(p.name) + ' <span class="tagslot">' + stateTag(p) + "</span></strong><span>" + esc(p.brand) + ", " + esc(catName(p.category)) + (p.condition === "used" ? ", second-hand" : "") + "</span>" +
        '<span class="flags">' + esc(flags.join(". ")) + "</span></span></div></td>" +
        '<td class="c-price" data-label="Price"><label class="pricein"><span class="visually-hidden">Price of ' + esc(p.name) + ' in euros</span><span aria-hidden="true">€</span><input data-price type="number" inputmode="decimal" min="0.01" step="0.01" value="' + p.price + '"></label></td>' +
        '<td class="c-date" data-label="Checked">' + agePart(p) + "</td>" +
        '<td class="c-stock" data-label="Stock">' + sw("stock", !p.soldOut, p.soldOut ? "Sold out" : "In stock") + "</td>" +
        '<td class="c-shop" data-label="In shop">' + sw("show", !p.hidden, p.hidden ? "Hidden" : "Shown") + "</td>" +
        '<td class="c-actions"><button type="button" class="btn small ghost" data-do="edit" aria-label="Edit ' + esc(p.name) + '">Edit</button>' +
        '<button type="button" class="btn small ghost" data-do="copy" aria-label="Make a copy of ' + esc(p.name) + '">Copy</button>' +
        '<button type="button" class="btn small ghost danger" data-do="delete" aria-label="Delete ' + esc(p.name) + '">Delete</button></td></tr>';
    }).join("") : '<tr><td colspan="7" class="empty-row">Nothing matches. Clear the search or add a product.</td></tr>';

    const all = document.getElementById("pick-all");
    all.checked = list.length > 0 && list.every(p => ui.picked.has(p.id));
    paintBulk();
  }
  function paintBulk() {
    const el = document.getElementById("bulk"), n = ui.picked.size;
    el.hidden = !n;
    el.innerHTML = n ? "<strong>" + n + (n === 1 ? " product" : " products") + " selected</strong>" +
      '<button type="button" class="btn small ghost" data-bulk="show">Show in shop</button><button type="button" class="btn small ghost" data-bulk="hide">Hide</button>' +
      '<button type="button" class="btn small ghost" data-bulk="in">Mark in stock</button><button type="button" class="btn small ghost" data-bulk="out">Mark sold out</button>' +
      '<button type="button" class="btn small ghost danger" data-bulk="delete">Delete</button><button type="button" class="link" data-bulk="clear">Clear selection</button>' : "";
  }
  function bulkClick(e) {
    const b = e.target.closest("[data-bulk]"); if (!b) return;
    const act = b.dataset.bulk, picked = state.products.filter(p => ui.picked.has(p.id));
    if (act === "clear") { ui.picked.clear(); return paintTable(); }
    if (act === "delete") {
      if (!confirm("Delete " + picked.length + (picked.length === 1 ? " product" : " products") + '? Until you publish, "Discard" brings them back.')) return;
      state.products = state.products.filter(p => !ui.picked.has(p.id)); ui.picked.clear();
      persist(); return toast("Deleted " + picked.length);
    }
    picked.forEach(p => setProduct(p, n => {
      if (act === "hide") n.hidden = true;
      if (act === "show") delete n.hidden;
      if (act === "out") n.soldOut = true;
      if (act === "in") delete n.soldOut;
    }));
    ui.picked.clear();
    persist();
    toast("Updated " + picked.length + (picked.length === 1 ? " product" : " products"));
  }

  function rowOf(el) { const tr = el.closest("tr[data-id]"); return tr && state.products.find(x => x.id === tr.dataset.id); }
  function rowClick(e) {
    const b = e.target.closest("[data-do]"); const p = rowOf(e.target);
    if (!b || !p) return;
    const act = b.dataset.do;
    if (act === "edit") openEditor(p);
    if (act === "copy") openEditor(p, true);
    if (act === "stock" || act === "show") {
      const next = setProduct(p, n => {
        if (act === "stock") { if (n.soldOut) delete n.soldOut; else n.soldOut = true; }
        else { if (n.hidden) delete n.hidden; else n.hidden = true; }
      });
      persist();
      const again = document.querySelector('tr[data-id="' + CSS.escape(next.id) + '"] [data-do="' + act + '"]'); if (again) again.focus();
      toast(next.name + (act === "stock" ? (next.soldOut ? " is sold out" : " is back in stock") : (next.hidden ? " is hidden from the shop" : " is shown in the shop")));
    }
    if (act === "delete" && confirm('Delete "' + p.name + '"? Until you publish, "Discard" brings it back.')) {
      state.products = state.products.filter(x => x !== p); ui.picked.delete(p.id);
      persist(); toast("Deleted " + p.name);
      document.getElementById("add").focus();
    }
  }
  function rowChange(e) {
    const tr = e.target.closest("tr[data-id]"), p = rowOf(e.target);
    if (!p) return;
    if (e.target.matches("[data-pick]")) {
      if (e.target.checked) ui.picked.add(p.id); else ui.picked.delete(p.id);
      document.getElementById("pick-all").checked = visible().every(x => ui.picked.has(x.id));
      return paintBulk();
    }
    if (e.target.matches("[data-price]")) {
      const v = Number(e.target.value);
      if (!(v > 0) || v >= 1e6) { e.target.value = p.price; return toast("Enter a price above zero"); }
      if (Math.round(v * 100) === Math.round(p.price * 100)) return;
      const next = setProduct(p, n => { n.price = v; n.source = Object.assign({}, n.source, { date: today() }); });
      /* Only the cells that changed are redrawn, so focus stays where the Tab key sent it. */
      tr.querySelector(".c-date").innerHTML = agePart(next);
      tr.querySelector(".flags").textContent = attention(next).join(". ");
      tr.querySelector(".tagslot").innerHTML = stateTag(next);
      e.target.value = next.price;
      paintStats(); paintBar();
      Catalogue.draft.save({ shop: state.shop, products: state.products });
      toast(next.name + " is now " + money.format(next.price) + ". Price date set to today.");
      if (!changes().total) Catalogue.draft.clear();
    }
  }

  /* ---------- Settings ---------- */
  function saveSettings() {
    const f = document.getElementById("settings-form"), err = document.getElementById("settings-error");
    const email = f.orderEmail.value.trim();
    const next = Catalogue.normaliseShop({ name: f.name.value, orderEmail: email, pricesChecked: f.pricesChecked.value }, SHOP);
    if (email && !next.orderEmail) { err.textContent = "That email address does not look right, so it was not saved."; return; }
    err.textContent = "";
    state.shop = next; f.name.value = next.name;
    persist(); toast("Settings saved to your draft");
  }

  /* ---------- Editor ---------- */
  const slug = s => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");
  function uniqueId(base) {
    let id = base || "product", n = 2;
    while (state.products.some(p => p.id === id)) id = (base || "product") + "-" + n++;
    return id;
  }
  const specsText = p => (p.specs || []).map(s => s[0] + ": " + s[1]).join("\n");
  const field = (name, label, value, attrs) => "<label>" + label + '<input name="' + name + '" value="' + esc(value) + '" ' + (attrs || "") + "></label>";

  function openEditor(p, asCopy) {
    const isNew = !p || asCopy;
    const base = p ? clone(p) : { category: "gpu", condition: "new", brand: "", name: "", price: "", summary: "", specs: [], source: { label: "", url: "", date: today(), note: "" }, photo: null };
    if (asCopy) { base.name = base.name + " (copy)"; delete base.hidden; delete base.soldOut; base.source.date = today(); }
    const ph = base.photo || {};
    const dlg = document.getElementById("editor");
    dlg.innerHTML =
      '<form id="editor-form" novalidate><div class="dlg-head"><h2 id="editor-title">' + (isNew ? "Add a product" : "Edit " + esc(p.name)) + '</h2><button type="button" class="link" id="editor-close">Close</button></div>' +
      '<p class="form-error" id="editor-error" role="alert"></p>' +
      '<div class="dlg-cols"><div class="dlg-fields"><div class="dlg-grid">' +
      field("name", "Product name", base.name, 'required maxlength="140"') +
      field("brand", "Brand", base.brand, 'maxlength="60"') +
      '<label>Category<select name="category">' + CATS.map(c => '<option value="' + c.id + '"' + (c.id === base.category ? " selected" : "") + ">" + esc(c.one) + "</option>").join("") + "</select></label>" +
      '<label>Condition<select name="condition"><option value="new"' + (base.condition === "new" ? " selected" : "") + '>New</option><option value="used"' + (base.condition === "used" ? " selected" : "") + ">Second-hand</option></select></label>" +
      field("price", "Price in euros, VAT included", base.price, 'type="number" inputmode="decimal" min="0.01" step="0.01" required') +
      '<div class="switches"><label class="check"><input type="checkbox" name="shown"' + (base.hidden ? "" : " checked") + '> Show in the shop</label><label class="check"><input type="checkbox" name="soldout"' + (base.soldOut ? " checked" : "") + "> Sold out</label></div>" +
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
      "</div></fieldset></div></div>" +
      '<aside class="dlg-preview" aria-label="Preview of the product card"><p class="preview-title">How it looks in the shop</p><div id="card-preview"></div></aside></div>' +
      '<p class="actions dlg-actions"><button class="btn" type="submit">' + (isNew ? "Add to the draft" : "Save changes") + '</button><button class="btn ghost" type="button" id="editor-cancel">Cancel</button></p></form>';

    const form = document.getElementById("editor-form");
    const sync = () => dlg.querySelectorAll("[data-for]").forEach(fs => { fs.hidden = fs.dataset.for !== form.category.value; });
    form.category.addEventListener("change", sync);
    sync();
    const preview = () => paintPreview(form);
    form.addEventListener("input", preview); form.addEventListener("change", preview);
    preview();
    const close = () => { if (dlg.open) dlg.close(); };
    document.getElementById("editor-close").addEventListener("click", close);
    document.getElementById("editor-cancel").addEventListener("click", close);
    form.addEventListener("submit", e => { e.preventDefault(); submitEditor(form, isNew ? null : p, close); });
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    form.name.focus();
  }

  /* The card as a customer will see it, redrawn while you type. */
  function paintPreview(form) {
    const v = n => form.elements[n].value.trim();
    const price = Number(v("price")), file = Catalogue.commonsName(v("photofile")), own = Catalogue.imageSrc(v("photosrc"));
    const url = own || (file ? commons(file, 480) : "");
    const exact = form.elements.exact.checked, out = form.elements.soldout.checked, hidden = !form.elements.shown.checked;
    document.getElementById("card-preview").innerHTML =
      '<article class="item"><div class="item-photo">' + (url ? '<img src="' + esc(url) + '" alt="" referrerpolicy="no-referrer">' : '<span class="nophoto soon"><b>' + esc(v("brand") || "Brand") + "</b><span>Photo coming</span></span>") +
      (url && !exact ? '<span class="standin">Stand-in photo</span>' : "") + (out ? '<span class="soldout">Sold out</span>' : "") + "</div>" +
      '<div class="item-body"><p class="item-meta"><span class="tag' + (v("condition") === "used" ? " used" : "") + '">' + (v("condition") === "used" ? "Second-hand" : "New") + "</span><span>" + esc(catName(v("category"))) + "</span></p>" +
      "<h3>" + esc(v("name") || "Product name") + '</h3><div class="item-buy"><strong class="price">' + (price > 0 ? money.format(price) : "€0.00") + "</strong>" +
      '<button type="button" class="btn small" tabindex="-1"' + (out ? " disabled" : "") + ">" + (out ? "Sold out" : "Add to cart") + "</button></div></div></article>" +
      (hidden ? '<p class="preview-note">Hidden: customers will not see this product.</p>' : "");
  }
  /* A wrong photo name shows up here at once instead of after publishing. */
  document.addEventListener("error", e => {
    const el = e.target;
    if (!el || el.tagName !== "IMG" || !el.closest("#card-preview")) return;
    el.replaceWith(Object.assign(document.createElement("span"), { className: "nophoto", textContent: "That photo could not be loaded" }));
  }, true);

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
    if (!form.elements.shown.checked) p.hidden = true;
    if (form.elements.soldout.checked) p.soldOut = true;
    const num = n => { const x = Number(v(n)); return x > 0 ? x : undefined; };
    if (category === "gpu") Object.assign(p, { short: v("short"), vram: v("vram"), power: num("power"), psuNeed: num("psuNeed") });
    if (category === "cpu") Object.assign(p, { socket: v("cpusocket"), power: num("cpupower") });
    if (category === "motherboard") Object.assign(p, { socket: v("mbsocket"), ramType: v("mbram") });
    if (category === "memory") p.ramType = v("ramram");
    if (category === "psu") p.watts = num("watts");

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
  const fileText = () => Catalogue.toSource(state.shop, CATS, state.products);
  function download() {
    const blob = new Blob([fileText()], { type: "text/javascript" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "products.js";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function copyFile() {
    const show = () => { const t = document.getElementById("file-text"); t.closest("details").open = true; t.select(); toast("Select the text and copy it"); };
    if (!navigator.clipboard) return show();
    navigator.clipboard.writeText(fileText()).then(() => toast("File text copied"), show);
  }
  function toBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }

  async function putFile(branch, content, message) {
    const base = "/repos/" + encodeURIComponent(session.owner) + "/" + encodeURIComponent(session.repo) + "/contents/assets/js/products.js";
    for (let attempt = 0; attempt < 2; attempt++) {
      const get = await api(base + "?ref=" + encodeURIComponent(branch), session.token);
      if (!get.ok) { const e = new Error("On " + branch + ": " + explain(get.status)); e.status = get.status; throw e; }
      const current = await get.json();
      if (String(current.content || "").replace(/\s+/g, "") === content) return "already up to date";
      const put = await api(base, session.token, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: message, content: content, sha: current.sha, branch: branch })
      });
      if (put.ok) return "updated";
      if ((put.status === 409 || put.status === 422) && attempt === 0) continue; /* the file moved on: fetch it again */
      const e = new Error("On " + branch + ": " + explain(put.status)); e.status = put.status; throw e;
    }
    throw new Error("On " + branch + ": the file kept changing while saving. Try again.");
  }

  async function publish() {
    if (publishing || !changes().total || !session) return;
    publishing = true; paintBar();
    const count = state.products.filter(isShown).length;
    const message = "Update the catalogue from the admin page (" + count + " products shown)";
    const content = toBase64(fileText());
    const done = [];
    try {
      for (const branch of ["main", "gh-pages"]) {
        barMsg("Publishing to " + branch + "...");
        done.push(branch + " " + await putFile(branch, content, message));
      }
      published.shop = clone(state.shop);
      published.products = clone(state.products);
      Catalogue.draft.clear();
      publishing = false;
      barMsg("Published: " + done.join(", ") + ". The live shop updates in about a minute.");
      paintStats(); paintTable();
      setTimeout(() => { if (!publishing && !changes().total) barMsg(""); }, 12000);
    } catch (x) {
      publishing = false;
      if (x.status === 401) return signOut("GitHub did not accept the token any more, so you were signed out. Your changes are still saved as a draft.");
      barMsg((x instanceof TypeError ? "Could not reach GitHub. Check your connection and try again." : x.message) + (done.length ? " Already done: " + done.join(", ") + "." : ""), true);
    }
  }

  render();
})();
