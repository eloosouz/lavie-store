(function () {
      "use strict";

      var NUMERO = "5567992703754";

      
      function link(texto) {
        return "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(texto);
      }
      document.querySelectorAll("[data-zap]").forEach(function (el) {
        el.setAttribute("href", link(el.getAttribute("data-zap")));
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      });

      /* Foto que não carrega vira aviso pontilhado em vez de ícone quebrado. */
      document.querySelectorAll(".foto img").forEach(function (img) {
        img.addEventListener("error", function () {
          var caixa = img.closest(".foto");
          if (caixa) caixa.classList.add("foto--vazia");
          img.remove();
        });
      });

      /* Linha fina no topo só depois que a página rola. */
      var topo = document.getElementById("topo"), travado = false;
      window.addEventListener("scroll", function () {
        if (travado) return;
        travado = true;
        requestAnimationFrame(function () {
          topo.dataset.fixo = window.scrollY > 24 ? "1" : "0";
          travado = false;
        });
      }, { passive: true });

      document.getElementById("ano").textContent = new Date().getFullYear();
    })();