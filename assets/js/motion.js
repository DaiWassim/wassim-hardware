/*
  The shop's small motions. Each one answers something the visitor did or shows what changed.
  All of it is skipped when the visitor has asked their device for reduced motion.
*/
(function (root) {
  "use strict";

  const EASE = "cubic-bezier(.2, .7, .2, 1)";
  const quiet = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const canWatch = "IntersectionObserver" in window;

  /* Photos fade in once they have loaded, instead of popping in half drawn. */
  document.documentElement.classList.add("js-motion");
  document.addEventListener("load", e => {
    if (e.target && e.target.tagName === "IMG") e.target.classList.add("ready");
  }, true);

  /* A small copy of the product photo flies to the cart, then the counter bumps. */
  function fly(button) {
    if (quiet() || !button || !button.animate) return;
    const cart = document.getElementById("cart-link");
    if (!cart) return;
    const holder = button.closest(".item, .product");
    const photo = holder && holder.querySelector(".item-photo img, .main-photo img");
    const from = (photo || button).getBoundingClientRect();
    const to = cart.getBoundingClientRect();
    if (!from.width || !to.width) return;

    const size = photo ? 64 : 26;
    const ghost = document.createElement("div");
    ghost.className = "fly" + (photo ? "" : " dot");
    ghost.setAttribute("aria-hidden", "true");
    if (photo) {
      const copy = photo.cloneNode();
      copy.removeAttribute("loading");
      copy.className = "";
      ghost.appendChild(copy);
    }
    const x0 = from.left + from.width / 2, y0 = from.top + from.height / 2;
    const dx = to.left + to.width / 2 - x0, dy = to.top + to.height / 2 - y0;
    ghost.style.cssText = "left:" + (x0 - size / 2) + "px;top:" + (y0 - size / 2) + "px;width:" + size + "px;height:" + size + "px";
    document.body.appendChild(ghost);

    const run = ghost.animate([
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: "translate(" + dx * 0.55 + "px, " + (dy * 0.55 - 70) + "px) scale(.8)", opacity: 1, offset: 0.55 },
      { transform: "translate(" + dx + "px, " + dy + "px) scale(.3)", opacity: 0.35 }
    ], { duration: 640, easing: EASE });
    const done = () => { ghost.remove(); bump(); };
    run.onfinish = done;
    run.oncancel = done;
  }

  /* The number in the cart link nudges when something is added. */
  function bump() {
    const badge = document.getElementById("cart-count");
    if (quiet() || !badge || !badge.animate) return;
    badge.animate([{ transform: "scale(1)" }, { transform: "scale(1.45)" }, { transform: "scale(1)" }], { duration: 360, easing: EASE });
  }

  /* The button itself says what happened for a moment. This is text, not movement, so it always runs. */
  function added(button) {
    if (!button || button.dataset.busy) return;
    const label = button.textContent;
    button.dataset.busy = "1";
    button.style.minWidth = button.offsetWidth + "px";
    button.textContent = "Added";
    button.classList.add("done");
    setTimeout(() => {
      button.textContent = label;
      button.classList.remove("done");
      button.style.minWidth = "";
      delete button.dataset.busy;
    }, 1100);
  }

  /* Product cards settle in as they come into view, a few at a time. */
  function cards(scope) {
    if (quiet() || !canWatch) return;
    const items = Array.prototype.slice.call(scope.querySelectorAll(".grid .item"));
    if (!items.length) return;
    items.forEach(el => el.classList.add("pre"));
    const watcher = new IntersectionObserver(entries => {
      let n = 0;
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.style.transitionDelay = Math.min(n++, 7) * 50 + "ms";
        el.classList.remove("pre");
        el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true });
        watcher.unobserve(el);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    items.forEach(el => watcher.observe(el));
  }

  /* The price bars grow one after another when the list scrolls into view. */
  function bars(scope) {
    const ladder = scope.querySelector(".ladder");
    if (!ladder || quiet() || !canWatch) return;
    Array.prototype.forEach.call(ladder.children, (li, i) => li.style.setProperty("--i", i));
    ladder.classList.add("armed");
    const watcher = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { ladder.classList.add("go"); watcher.disconnect(); }
    }, { threshold: 0.2 });
    watcher.observe(ladder);
  }

  /* Each new page fades in. Filters and quantity changes do not use this. */
  function page() {
    const v = document.getElementById("view");
    if (quiet() || !v) return;
    v.classList.remove("enter");
    void v.offsetWidth;
    v.classList.add("enter");
  }

  /* A removed cart line closes up before the list is redrawn. */
  function collapse(row, done) {
    if (quiet() || !row || !row.animate) return done();
    const h = row.offsetHeight;
    row.style.overflow = "hidden";
    const run = row.animate([
      { height: h + "px", opacity: 1 },
      { height: "0px", opacity: 0, paddingTop: "0px", paddingBottom: "0px", borderBottomWidth: "0px" }
    ], { duration: 240, easing: EASE });
    run.onfinish = done;
    run.oncancel = done;
  }

  /* A changed price or total flashes yellow, like a marker pen. */
  function flash(el) {
    if (quiet() || !el || !el.animate) return;
    el.animate([{ backgroundColor: "#ffd23f" }, { backgroundColor: "rgba(255, 210, 63, 0)" }], { duration: 900, easing: "ease-out" });
  }

  /* A total counts to its new value. The final value is also in the page for screen readers. */
  function count(el, to, format) {
    const from = Number(el.dataset.v);
    el.dataset.v = to;
    if (quiet() || isNaN(from) || from === to) { el.textContent = format(to); return; }
    const t0 = performance.now(), span = 420;
    (function tick(now) {
      const k = Math.min((now - t0) / span, 1), eased = 1 - Math.pow(1 - k, 3);
      el.textContent = format(k < 1 ? from + (to - from) * eased : to);
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }

  root.Motion = { fly: fly, bump: bump, added: added, cards: cards, bars: bars, page: page, collapse: collapse, flash: flash, count: count, quiet: quiet };
})(window);
