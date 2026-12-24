/* shell-utils — interações do site
   Fundo ASCII animado, terminal que digita sozinho, explorador do CLI,
   busca no catálogo, contadores, botões de copiar e troca de idioma.
   Todas as strings visíveis vêm de js/i18n.js (EN padrão · PT · ES). */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var I18N = window.SHELL_UTILS_I18N || {};

  /* ---------- idioma: inglês é o padrão; ?lang=pt|es|en escolhe ---------- */
  function initialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q && I18N[q]) return q;
    } catch (e) { /* sem URLSearchParams: fica o padrão */ }
    return "en";
  }
  var lang = initialLang();
  function dict() { return I18N[lang] || I18N.en; }
  function t(key) { return dict().ui[key] || key; }
  function fmtNum(n) { return n.toLocaleString(dict().locale); }

  /* ---------- fundo ASCII (homenagem aos temas ASCII do framework) ---------- */
  (function asciiBg() {
    var canvas = document.getElementById("ascii-bg");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var chars = " .·:;+*x%#@";
    var cell = 15, cols = 0, rows = 0, t0 = 0, running = true;
    var mouse = { x: -9999, y: -9999 };
    var dark = window.matchMedia("(prefers-color-scheme: dark)");

    function resize() {
      var r = canvas.parentElement.getBoundingClientRect();
      canvas.width = r.width;
      canvas.height = r.height;
      cols = Math.ceil(canvas.width / cell);
      rows = Math.ceil(canvas.height / cell);
    }
    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "13px 'JetBrains Mono', monospace";
      ctx.textBaseline = "top";
      var base = dark.matches ? "74,222,128" : "20,122,61";
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          var px = x * cell, py = y * cell;
          var dx = px - mouse.x, dy = py - mouse.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var v =
            Math.sin(x * 0.16 + t0) +
            Math.cos(y * 0.22 - t0 * 0.7) +
            Math.sin((x + y) * 0.07 + t0 * 0.4) +
            Math.max(0, 2.2 - dist / 130);
          var n = (v + 3) / 6; // 0..1 aprox.
          if (n < 0.34) continue;
          var idx = Math.min(chars.length - 1, Math.floor(n * chars.length));
          var alpha = 0.05 + (n - 0.34) * 0.5;
          ctx.fillStyle = "rgba(" + base + "," + alpha.toFixed(3) + ")";
          ctx.fillText(chars[idx], px, py);
        }
      }
    }
    function loop() {
      if (!running) return;
      t0 += 0.016;
      frame();
      requestAnimationFrame(loop);
    }
    resize();
    frame();
    if (!reduced) requestAnimationFrame(loop);
    window.addEventListener("resize", function () { resize(); frame(); });
    canvas.parentElement.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    canvas.parentElement.addEventListener("pointerleave", function () {
      mouse.x = -9999; mouse.y = -9999;
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        var vis = es[0].isIntersecting;
        if (vis && !running && !reduced) { running = true; requestAnimationFrame(loop); }
        if (!vis) running = false;
      }).observe(canvas);
    }
    if (dark.addEventListener) dark.addEventListener("change", frame);
  })();

  /* ---------- terminal do hero: digita, mostra, repete ---------- */
  var heroRestart = function () {};
  (function heroTerm() {
    var el = document.getElementById("hero-term-body");
    if (!el) return;
    var timers = [];
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() {
      timers.forEach(clearTimeout);
      timers = [];
    }
    function renderStatic() {
      var scene = dict().scenes[0];
      el.innerHTML =
        '<span class="p">$</span> ' + scene.cmd + "\n" + scene.out +
        '\n<span class="p">$</span> <span class="type-cursor"></span>';
    }
    var si = 0;
    function typeScene() {
      var scenes = dict().scenes;
      var scene = scenes[si % scenes.length];
      si++;
      var i = 0;
      el.innerHTML = '<span class="p">$</span> <span class="type-cursor"></span>';
      var typer = setInterval(function () {
        i++;
        el.innerHTML =
          '<span class="p">$</span> ' + scene.cmd.slice(0, i) +
          '<span class="type-cursor"></span>';
        if (i >= scene.cmd.length) {
          clearInterval(typer);
          later(function () {
            el.innerHTML =
              '<span class="p">$</span> ' + scene.cmd + "\n" + scene.out +
              '\n<span class="p">$</span> <span class="type-cursor"></span>';
            later(typeScene, 3400);
          }, 420);
        }
      }, 52);
      timers.push(typer);
    }
    heroRestart = function () {
      clearTimers();
      si = 0;
      if (reduced) { renderStatic(); return; }
      typeScene();
    };
    heroRestart();
  })();

  /* ---------- marquee de comandos ---------- */
  (function marquee() {
    var track = document.getElementById("marquee-track");
    if (!track) return;
    var items = [
      "shell-utils search sprite", "help_shell", "ascii-theme-select",
      "spritesheet-generator", "docker_help", "shell-utils doctor",
      "curl_help", "password-generate", "shell-utils lint",
      "clear_art", "shell-utils bench", "deepseek-cli",
      "shell-utils completion", "android-vector2svg", "reboot_wait"
    ];
    var html = items.map(function (i) { return "<span>" + i + "</span>"; }).join("");
    track.innerHTML = html + html; // duplicado para o loop contínuo
  })();

  /* ---------- contadores ---------- */
  var statNums = document.querySelectorAll(".stat-num[data-count]");
  (function counters() {
    if (!statNums.length) return;
    function animate(el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      el.setAttribute("data-done", "1");
      if (reduced) { el.textContent = fmtNum(target); return; }
      var start = null, dur = 1600;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmtNum(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
        });
      }, { threshold: 0.4 });
      statNums.forEach(function (n) { io.observe(n); });
    } else {
      statNums.forEach(animate);
    }
  })();

  /* ---------- explorador do CLI ---------- */
  var explorerRender = function () {};
  (function explorer() {
    var chipsEl = document.getElementById("cmd-chips");
    var bodyEl = document.getElementById("cmd-term-body");
    var titleEl = document.getElementById("cmd-term-title");
    var nameEl = document.getElementById("cmd-name");
    var usageEl = document.getElementById("cmd-usage");
    var descEl = document.getElementById("cmd-desc");
    var tagsEl = document.getElementById("cmd-tags");
    if (!chipsEl || !bodyEl) return;
    var selected = 0;

    function select(i) {
      selected = i;
      var cmd = dict().commands[i];
      chipsEl.querySelectorAll(".chip").forEach(function (c, j) {
        c.setAttribute("aria-pressed", j === i ? "true" : "false");
      });
      titleEl.textContent = "terminal — shell-utils " + cmd.name;
      bodyEl.innerHTML = cmd.out;
      nameEl.innerHTML = '<span class="p">$</span> shell-utils ' + cmd.name;
      usageEl.textContent = cmd.usage;
      descEl.textContent = cmd.desc;
      tagsEl.innerHTML = cmd.tags.map(function (tag) {
        return '<span class="tag' + (tag.safe ? " safe" : "") + '">' + tag.t + "</span>";
      }).join("");
    }
    explorerRender = function () { select(selected); };

    dict().commands.forEach(function (cmd, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = cmd.name;
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () { select(i); });
      chipsEl.appendChild(b);
    });
    select(0);
  })();

  /* ---------- catálogo: busca + filtro ---------- */
  var CATALOG = [
    { nome: "tts-voice-cloner", tipo: "script", risco: "medio" },
    { nome: "tts-voice-cloner-f5tts", tipo: "script", risco: "medio" },
    { nome: "tts-voice-cloner-GPT-SoVITS", tipo: "script", risco: "medio" },
    { nome: "audio2text-whisper.py", tipo: "script", risco: "baixo" },
    { nome: "text2audio-piper-tts", tipo: "script", risco: "baixo" },
    { nome: "autoremove-background-with-rembg.py", tipo: "script", risco: "medio" },
    { nome: "video-upscale-with-anime4k", tipo: "script", risco: "medio" },
    { nome: "ocr-shell", tipo: "script", risco: "baixo" },
    { nome: "spritesheet-generator", tipo: "script", risco: "baixo" },
    { nome: "spritesheet-slicer", tipo: "script", risco: "baixo" },
    { nome: "video2sprite", tipo: "script", risco: "baixo" },
    { nome: "ascii-theme-select ansi", tipo: "theme", risco: "baixo" },
    { nome: "shell-utils-update", tipo: "script", risco: "medio" },
    { nome: "remote-script", tipo: "script", risco: "medio" },
    { nome: "deepseek-cli", tipo: "script", risco: "medio" },
    { nome: "godot-backup-manager", tipo: "script", risco: "baixo" }
  ];
  var catalogRender = function () {};
  (function catalog() {
    var listEl = document.getElementById("cat-list");
    var searchEl = document.getElementById("cat-search");
    var filtersEl = document.getElementById("cat-filters");
    if (!listEl || !searchEl) return;
    var tipoAtual = "all";
    var tipos = ["all", "script", "help", "theme"];
    var filterBtns = [];

    function render() {
      var d = dict();
      filterBtns.forEach(function (b) {
        b.textContent = d.catalogTypes[b.getAttribute("data-tipo")];
      });
      var q = searchEl.value.trim().toLowerCase();
      var rows = CATALOG.map(function (item, i) {
        return { nome: item.nome, tipo: item.tipo, risco: item.risco, desc: d.catalogDesc[i] };
      }).filter(function (item) {
        var okTipo = tipoAtual === "all" || item.tipo === tipoAtual;
        var okBusca = !q ||
          item.nome.toLowerCase().indexOf(q) !== -1 ||
          item.desc.toLowerCase().indexOf(q) !== -1 ||
          d.catalogTypes[item.tipo].toLowerCase().indexOf(q) !== -1;
        return okTipo && okBusca;
      });
      if (!rows.length) {
        listEl.innerHTML =
          '<div class="cat-empty">$ shell-utils search ' + (q || d.catalogTypes[tipoAtual]) +
          "<br />" + t("cat.empty") + "</div>";
        return;
      }
      listEl.innerHTML = rows.map(function (item) {
        return '<div class="cat-row">' +
          '<span class="cat-name">' + item.nome + "</span>" +
          '<span class="cat-desc">' + item.desc + "</span>" +
          '<span class="cat-type">' + d.catalogTypes[item.tipo] + "</span>" +
          '<span class="risk ' + item.risco + '">' + d.catalogRisks[item.risco] + "</span>" +
          "</div>";
      }).join("");
    }
    catalogRender = render;

    tipos.forEach(function (tipo) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("data-tipo", tipo);
      b.setAttribute("aria-pressed", tipo === "all" ? "true" : "false");
      b.addEventListener("click", function () {
        tipoAtual = tipo;
        filterBtns.forEach(function (c) {
          c.setAttribute("aria-pressed", c === b ? "true" : "false");
        });
        render();
      });
      filtersEl.appendChild(b);
      filterBtns.push(b);
    });

    searchEl.addEventListener("input", render);
    render();
  })();

  /* ---------- botões de copiar ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      function done() {
        btn.textContent = t("copied");
        setTimeout(function () { btn.textContent = t("copy"); }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); });
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { /* sem clipboard */ }
        document.body.removeChild(ta);
      }
    });
  });

  /* ---------- aplicar idioma ---------- */
  function applyLang(next, pushUrl) {
    if (!I18N[next]) next = "en";
    lang = next;
    var d = dict();
    document.documentElement.lang = d.htmlLang;
    document.title = t("meta.title");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.textContent = t("copy");
    });
    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    statNums.forEach(function (el) {
      if (el.getAttribute("data-done")) {
        el.textContent = fmtNum(parseInt(el.getAttribute("data-count"), 10));
      }
    });

    heroRestart();
    explorerRender();
    catalogRender();

    if (pushUrl) {
      try {
        var url = new URL(window.location.href);
        if (lang === "en") url.searchParams.delete("lang");
        else url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url);
      } catch (e) { /* iframe sem histórico: idioma vale na sessão */ }
    }
  }

  document.querySelectorAll(".lang-switch [data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"), true);
    });
  });
  applyLang(lang, false);

  /* ---------- reveal + barras de carga ---------- */
  (function reveal() {
    var els = document.querySelectorAll(".reveal");
    var fills = document.querySelectorAll(".load-fill");
    function showBars() {
      fills.forEach(function (f) {
        f.style.width = f.getAttribute("data-load") + "%";
      });
    }
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in"); });
      showBars();
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });

    var grid = document.getElementById("shell-grid");
    if (grid) {
      var io2 = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { showBars(); io2.disconnect(); }
      }, { threshold: 0.3 });
      io2.observe(grid);
    }
  })();
})();
