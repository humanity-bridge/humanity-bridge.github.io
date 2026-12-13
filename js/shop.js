/* ---------- Shop: Farb-/Duftauswahl wechselt Bild und Beschriftung; Kaufen ist (wie Spenden) noch gesperrt ---------- */
import { toast } from "./util.js";

export function initShop(root = document) {
  root.querySelectorAll("[data-product]").forEach((card) => {
    const img = card.querySelector("[data-product-img]");
    const label = card.querySelector("[data-product-label]");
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
    }));
  });
  root.addEventListener("click", (e) => {
    const buy = e.target.closest("[data-shop-buy]");
    if (buy && buy.getAttribute("aria-disabled") === "true") {
      e.preventDefault();
      toast("Der Shop öffnet bald. Danke für deine Geduld!");
    }
  });
}
