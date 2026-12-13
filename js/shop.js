/* ---------- Shop: Farb-/Duftauswahl wechselt Bild, Beschriftung und E-Mail-Betreff ---------- */
export function initShop(root = document) {
  root.querySelectorAll("[data-product]").forEach((card) => {
    const img = card.querySelector("[data-product-img]");
    const label = card.querySelector("[data-product-label]");
    const mail = card.querySelector("[data-product-mail]");
    const swatches = [...card.querySelectorAll(".hb-swatch")];
    swatches.forEach((sw) => sw.addEventListener("click", () => {
      swatches.forEach((b) => {
        const on = b === sw;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      img.src = sw.dataset.img;
      img.alt = sw.dataset.alt;
      label.textContent = sw.dataset.label;
      mail.href = sw.dataset.mail;
    }));
  });
}
