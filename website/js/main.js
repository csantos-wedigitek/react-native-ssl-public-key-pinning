/* WeFood TV — interações simples do site */
(function () {
  "use strict";

  // Ano atual no rodapé
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Menu mobile
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    // Fecha ao clicar num link
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Formulário de assinatura (demo — sem back-end)
  var form = document.getElementById("signupForm");
  var note = document.getElementById("formNote");
  if (form && note) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("email");
      var value = (input.value || "").trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

      note.classList.remove("is-error", "is-success");
      if (!valid) {
        note.textContent = "Por favor, informe um e-mail válido.";
        note.classList.add("is-error");
        input.focus();
        return;
      }
      note.textContent = "Tudo certo! Enviamos os próximos passos para " + value + ".";
      note.classList.add("is-success");
      form.reset();
    });
  }
})();
