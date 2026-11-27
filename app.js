(function () {
  function initVillalbaInvitacion() {
    var root = document.getElementById("wp-villalba-invitacion");
    if (!root) return;
    /* ========================================================================
       DATOS EDITABLES DEL EVENTO (Completar aquí cuando estén confirmados)
       ======================================================================== */
    var EVENTO = {
      tituloSuperior: "Almuerzo",
      tituloInferior: "Fin de Año",
      eslogan: "Innovación, liderazgo y experiencia al servicio de la salud.",
      mensaje: "Cada logro es fruto de tu esfuerzo. Acompañanos a cerrar este año celebrando nuestros 60 años con un almuerzo lleno de alegría, unión y nuevos propósitos.",
      dia: "11",
      mes: "Diciembre",
      hora: "13:00 HS",
      ubicacionTexto: "VER UBICACIÓN",
      mapsUrl: "https://www.google.com/maps/place/villalba+hnos/data=!4m2!3m1!1s0x95bcb828a77939a5:0xe2345e6a98b4f2e?sa=X&ved=1t:242&ictx=111",
      rsvpTexto: "CONFIRMAR ASISTENCIA",
      googleFormsUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeYv729xa543wViMZobWx5SE7xLErBrVI50qR1gq9vTf4GXbQ/viewform?usp=publish-editor"
    };
    var elTitleTop = root.querySelector("#invTitleTop");
    var elTitleSub = root.querySelector("#invTitleSub");
    var elSlogan = root.querySelector("#invBrandSlogan");
    var elMsg = root.querySelector("#invMessage");
    var elDay = root.querySelector("#invDay");
    var elMonth = root.querySelector("#invMonth");
    var elTime = root.querySelector("#invTime");
    var elLocLink = root.querySelector("#invLocLink");
    var elLocText = root.querySelector("#invLocText");
    var elRsvpBtn = root.querySelector("#invRsvpBtn");
    var elHint = root.querySelector("#invStatusHint");
    function normalizeHttps(url) {
      if (typeof url !== "string") return "";
      var u = url.trim();
      if (!u) return "";
      if (/^(google\.com\/maps|www\.google\.com\/maps|docs\.google\.com\/forms|forms\.gle\/)/i.test(u)) {
        u = "https://" + u;
      }
      return u;
    }
    function isSafeLink(url) {
      var u = normalizeHttps(url);
      if (!u) return false;
      return /^https:\/\/(wa\.me\/|api\.whatsapp\.com\/|maps\.google\.com\/|www\.google\.com\/maps|goo\.gl\/maps|maps\.app\.goo\.gl\/|docs\.google\.com\/forms\/|forms\.gle\/)/i.test(u);
    }
    if (elTitleTop) elTitleTop.textContent = EVENTO.tituloSuperior;
    if (elTitleSub) elTitleSub.textContent = EVENTO.tituloInferior;
    if (elSlogan) elSlogan.textContent = EVENTO.eslogan;
    if (elMsg) elMsg.textContent = EVENTO.mensaje;
    if (elDay) elDay.textContent = EVENTO.dia;
    if (elMonth) elMonth.textContent = EVENTO.mes;
    if (elTime) elTime.textContent = EVENTO.hora;
    if (elLocText) elLocText.textContent = EVENTO.ubicacionTexto;
    if (elRsvpBtn) elRsvpBtn.textContent = EVENTO.rsvpTexto;
    if (elLocLink) {
      var safeMapsUrl = normalizeHttps(EVENTO.mapsUrl);
      if (isSafeLink(safeMapsUrl)) {
        elLocLink.setAttribute("href", safeMapsUrl);
        elLocLink.setAttribute("target", "_blank");
        elLocLink.setAttribute("rel", "noopener noreferrer");
      } else {
        elLocLink.addEventListener("click", function (e) {
          e.preventDefault();
          if (elHint) elHint.textContent = "Ubicación pendiente de confirmación.";
        });
      }
    }
    if (elRsvpBtn) {
      var safeFormsUrl = normalizeHttps(EVENTO.googleFormsUrl);
      if (isSafeLink(safeFormsUrl)) {
        elRsvpBtn.setAttribute("href", safeFormsUrl);
        elRsvpBtn.setAttribute("target", "_blank");
        elRsvpBtn.setAttribute("rel", "noopener noreferrer");
      } else {
        elRsvpBtn.addEventListener("click", function (e) {
          e.preventDefault();
          if (elHint) elHint.textContent = "Formulario de Google Forms pendiente de vinculación.";
        });
      }
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initVillalbaInvitacion);
  } else {
    initVillalbaInvitacion();
  }
})();
