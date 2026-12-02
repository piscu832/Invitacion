(function () {
  function initVillalbaInvitacion() {
    var root = document.getElementById("wp-villalba-invitacion");
    if (!root) return;
    var CONFIG = {
      mapsUrl: "https://maps.app.goo.gl/5M8E9cb3825Uy662A",
      googleFormsUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeYv729xa543wViMZobWx5SE7xLErBrVI50qR1gq9vTf4GXbQ/viewform?usp=publish-editor",
      rsvpTexto: "Confirmá tu asistencia hasta el 07/12/2026"
    };
    var elLocLink = root.querySelector("#invLocLink");
    var elRsvpBtn = root.querySelector("#invRsvpBtn");
    var elRsvpLabel = root.querySelector("#invRsvpLabel");
    function isSafeLink(url) {
      if (typeof url !== "string") return false;
      return /^https:\/\/(maps\.app\.goo\.gl\/|maps\.google\.com\/|www\.google\.com\/maps|goo\.gl\/maps|docs\.google\.com\/forms\/|forms\.gle\/)/i.test(url.trim());
    }
    if (elRsvpLabel) {
      elRsvpLabel.textContent = CONFIG.rsvpTexto;
    }
    if (elLocLink && isSafeLink(CONFIG.mapsUrl)) {
      elLocLink.setAttribute("href", CONFIG.mapsUrl);
      elLocLink.setAttribute("target", "_blank");
      elLocLink.setAttribute("rel", "noopener noreferrer");
    }
    if (elRsvpBtn && isSafeLink(CONFIG.googleFormsUrl)) {
      elRsvpBtn.setAttribute("href", CONFIG.googleFormsUrl);
      elRsvpBtn.setAttribute("target", "_blank");
      elRsvpBtn.setAttribute("rel", "noopener noreferrer");
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initVillalbaInvitacion);
  } else {
    initVillalbaInvitacion();
  }
})();
