(function () {
   const SHOP_URL = "https://www.yourclub.cz/kategorie/rlc-dragons-krupka/";
   const SEEN_KEY = "eshopPopupShown";

   try {
      if (sessionStorage.getItem(SEEN_KEY) === "1") return;
   } catch (e) {}

   function close() {
      popup.remove();
      document.removeEventListener("keydown", onKey);
      try {
         sessionStorage.setItem(SEEN_KEY, "1");
      } catch (e) {}
   }

   function onKey(e) {
      if (e.key === "Escape") close();
   }

   const popup = document.createElement("div");
   popup.className = "eshop-popup";
   popup.innerHTML = `
      <div class="eshop-popup-box" role="dialog" aria-modal="true" aria-labelledby="eshop-popup-title">
         <button class="eshop-popup-close" type="button" aria-label="Zavřít">&times;</button>
         <h2 id="eshop-popup-title">Máme e-shop!</h2>
         <p>
            Klubové oblečení RLC Dragons od našeho hlavního sponzora MCRN Yoursport.
            Podpořte klub a oblékněte se v našich barvách!
         </p>
         <div class="hero-actions">
            <a class="btn btn-accent" href="${SHOP_URL}" target="_blank" rel="noreferrer">Přejít na e-shop</a>
            <button class="btn btn-ghost eshop-popup-later" type="button">Teď ne</button>
         </div>
      </div>`;

   popup.addEventListener("click", (e) => {
      if (
         e.target === popup ||
         e.target.closest(".eshop-popup-close, .eshop-popup-later, .btn-accent")
      ) {
         close();
      }
   });

   setTimeout(() => {
      document.body.appendChild(popup);
      document.addEventListener("keydown", onKey);
      popup.querySelector(".btn-accent").focus();
   }, 1500);
})();
