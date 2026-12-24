(function () {
  "use strict";

  // Busca e filtro por categoria/tag na listagem (sem recarregar a página)
  var input = document.getElementById("blog-search");
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter-cat]"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-card]"));
  var empty = document.getElementById("blog-empty");
  var count = document.getElementById("blog-count");
  var activeCat = "todos";

  function normalize(text) {
    return (text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function applyFilter() {
    if (!cards.length) return;
    var q = normalize(input ? input.value.trim() : "");
    var visible = 0;
    cards.forEach(function (card) {
      var catOk = activeCat === "todos" || card.getAttribute("data-cat") === activeCat;
      var haystack = normalize(
        card.getAttribute("data-title") + " " +
        card.getAttribute("data-tags") + " " +
        card.getAttribute("data-excerpt")
      );
      var qOk = !q || haystack.indexOf(q) !== -1;
      var show = catOk && qOk;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
    if (count) {
      count.textContent = visible + (visible === 1 ? " post" : " posts");
    }
  }

  if (input) {
    var params = new URLSearchParams(window.location.search);
    var initial = params.get("q") || params.get("tag");
    if (initial) input.value = initial;
    input.addEventListener("input", applyFilter);
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeCat = chip.getAttribute("data-filter-cat");
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("on", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      applyFilter();
    });
  });

  applyFilter();

  // Botões de copiar (prompt e link do post)
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-copy"));
      var text = target ? target.innerText : btn.getAttribute("data-copy-text");
      if (!text || !navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function () {
        var original = btn.textContent;
        btn.textContent = "Copiado";
        setTimeout(function () { btn.textContent = original; }, 1800);
      });
    });
  });

  // Barra de progresso de leitura nos posts
  var bar = document.getElementById("reading-bar");
  if (bar) {
    var ticking = false;
    var update = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var done = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.width = done * 100 + "%";
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }
})();
