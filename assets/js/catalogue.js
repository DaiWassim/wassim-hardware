/*
  Catalogue helpers shared by the shop (index.html) and the admin page (admin.html).
  - normalise(): turns anything into clean product records and drops what cannot be shown safely.
  - toSource(): writes the text of assets/js/products.js from the shop settings and the product list.
  - draft: unpublished changes made in the admin page, kept in this browser only.
*/
(function (root) {
  "use strict";

  const ID = /^[a-z0-9][a-z0-9-]{0,62}$/;
  const UNSAFE_FILE = /[\/?#\\<>"]/;
  const text = (v, max) => (typeof v === "string" || typeof v === "number" ? String(v) : "").replace(/[\u0000-\u001f]+/g, " ").trim().slice(0, max);
  const num = v => { const n = Number(v); return isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0; };

  /* A Commons file name, or a full Commons address pasted from the browser, becomes a bare file name. */
  function commonsName(v) {
    let s = text(v, 400);
    const m = s.match(/\/wiki\/(?:File|Fichier):([^?#]+)/i) || s.match(/\/(?:Special:FilePath)\/([^?#]+)/i);
    if (m) s = m[1];
    s = s.replace(/^(?:File|Fichier):/i, "").replace(/ /g, "_");
    return s && !UNSAFE_FILE.test(s) && !/^https?:/i.test(s) ? s : "";
  }
  /* Own images: an https address, or a file inside this site's assets/img folder. */
  function imageSrc(v) {
    const s = text(v, 500);
    if (/^https:\/\/[^\s"'<>]+$/i.test(s)) return s;
    if (/^assets\/img\/[\w.\-\/ ]+$/.test(s) && s.indexOf("..") < 0) return s;
    return "";
  }
  const httpsUrl = v => { const s = text(v, 500); return /^https:\/\/[^\s"'<>]+$/i.test(s) ? s : ""; };

  function cleanPhoto(raw) {
    if (!raw || typeof raw !== "object") return null;
    const file = commonsName(raw.file), src = imageSrc(raw.src);
    if (!file && !src) return null;
    const out = src ? { src: src } : { file: file };
    out.exact = raw.exact === true;
    if (!out.exact) out.shows = text(raw.shows, 160) || "a similar product";
    return out;
  }

  function normaliseOne(raw, cats) {
    if (!raw || typeof raw !== "object") return null;
    const id = text(raw.id, 63).toLowerCase();
    if (!ID.test(id)) return null;
    if (!cats.some(c => c.id === raw.category)) return null;
    const name = text(raw.name, 140), price = num(raw.price);
    if (!name || !price || price >= 1e6) return null;
    const src = raw.source && typeof raw.source === "object" ? raw.source : {};
    const p = {
      id: id,
      category: raw.category,
      brand: text(raw.brand, 60) || "Other",
      condition: raw.condition === "used" ? "used" : "new",
      name: name,
      price: price,
      summary: text(raw.summary, 700),
      specs: (Array.isArray(raw.specs) ? raw.specs : []).slice(0, 24)
        .map(r => Array.isArray(r) ? [text(r[0], 60), text(r[1], 160)] : null).filter(r => r && r[0] && r[1]),
      source: { label: text(src.label, 80), url: httpsUrl(src.url), date: text(src.date, 40), note: text(src.note, 240) },
      photo: cleanPhoto(raw.photo),
      gallery: (Array.isArray(raw.gallery) ? raw.gallery : []).slice(0, 8).map(commonsName).filter(Boolean)
    };
    const short = text(raw.short, 30); if (short) p.short = short;
    const vram = text(raw.vram, 30); if (vram) p.vram = vram;
    const socket = text(raw.socket, 20); if (socket) p.socket = socket;
    const ramType = text(raw.ramType, 10); if (ramType) p.ramType = ramType;
    ["power", "psuNeed", "watts"].forEach(k => { const n = Math.round(Number(raw[k])); if (n > 0 && n < 5000) p[k] = n; });
    if (raw.hidden === true) p.hidden = true;
    if (raw.soldOut === true) p.soldOut = true;
    return p;
  }

  /* Returns clean products only. Entries with a repeated or unusable id are dropped. */
  function normalise(list, cats) {
    const seen = {};
    return (Array.isArray(list) ? list : []).map(r => normaliseOne(r, cats)).filter(p => {
      if (!p || seen[p.id]) return false;
      seen[p.id] = true;
      return true;
    });
  }

  function normaliseShop(raw, fallback) {
    const r = raw && typeof raw === "object" ? raw : {};
    const f = fallback || {};
    const email = text(r.orderEmail, 120);
    return {
      name: text(r.name, 60) || f.name || "Shop",
      orderEmail: /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(email) ? email : "",
      pricesChecked: text(r.pricesChecked, 40) || f.pricesChecked || ""
    };
  }

  /* The text of assets/js/products.js. Kept readable so changes show up cleanly in git. */
  function toSource(shop, cats, products) {
    const head = [
      "/*",
      "  Shop catalogue. This file can be edited by hand or written by the admin page (admin.html).",
      "  Each product: id, category, brand, condition (new or used), name, price in euros with VAT,",
      "  summary, specs, source {label, url, date, note}, photo {file or src, exact, shows}.",
      "  Photos: file = a Wikimedia Commons file name, src = your own image (https address or assets/img/...).",
      "  Set hidden: true to keep a product here without showing it in the shop, soldOut: true to show it as sold out.",
      "*/",
      ""
    ].join("\n");
    const line = o => JSON.stringify(o);
    return head +
      "\nconst SHOP = " + JSON.stringify(shop, null, 2) + ";\n" +
      "\nconst CATEGORIES = [\n" + cats.map(c => "  " + line(c)).join(",\n") + "\n];\n" +
      "\nconst PRODUCTS = " + JSON.stringify(products, null, 2) + ";\n";
  }

  /* Unpublished changes live in this browser only. Visitors never see them. */
  const DRAFT = "wh-draft", PREVIEW = "wh-preview";
  const draft = {
    load() {
      try { const d = JSON.parse(localStorage.getItem(DRAFT)); return d && typeof d === "object" ? d : null; } catch (e) { return null; }
    },
    save(d) { try { localStorage.setItem(DRAFT, JSON.stringify(d)); return true; } catch (e) { return false; } },
    clear() { try { localStorage.removeItem(DRAFT); localStorage.removeItem(PREVIEW); } catch (e) { /* nothing to clear */ } },
    previewOn() { try { return localStorage.getItem(PREVIEW) === "1"; } catch (e) { return false; } },
    setPreview(on) { try { if (on) localStorage.setItem(PREVIEW, "1"); else localStorage.removeItem(PREVIEW); } catch (e) { /* ignore */ } }
  };

  root.Catalogue = { normalise: normalise, normaliseShop: normaliseShop, toSource: toSource, draft: draft, commonsName: commonsName, imageSrc: imageSrc, ID: ID };
})(typeof window !== "undefined" ? window : globalThis);
