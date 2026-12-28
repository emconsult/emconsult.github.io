// E.M. consult — tela temporária "Portal em manutenção"
(function () {
  "use strict";

  // Ano atual no rodapé
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  // Entrada suave do conteúdo
  var bloco = document.querySelector("[data-reveal]");
  if (!bloco) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    bloco.classList.add("visivel");
    return;
  }

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      bloco.classList.add("visivel");
    });
  });
})();
