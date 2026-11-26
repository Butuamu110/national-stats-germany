/* Germany in Numbers — page interactions.
   Tabs, sortable tables, text filters, chart switchers and the
   Länder table builder. All data comes from window.GERMANY_DATA.
   Every control on every page is wired here; nothing is decorative. */

(function () {
  "use strict";

  var D = window.GERMANY_DATA;
  var C = window.GERMANY_CHARTS;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function on(el, ev, fn) { if (el) { el.addEventListener(ev, fn); } }

  function fmtInt(v) { return Number(v).toLocaleString("en-US"); }
  function fmtPop(thousands) {
    if (thousands >= 1000) { return (thousands / 1000).toFixed(1) + "m"; }
    return fmtInt(thousands) + "k";
  }

  /* ---- Navigation: mark the current page ---- */
  var page = document.body.getAttribute("data-page") || "";
  $all(".site-nav a").forEach(function (a) {
    if (a.getAttribute("data-nav") === page) { a.classList.add("active"); a.setAttribute("aria-current", "page"); }
  });

  /* ---- Tabs: buttons with data-tab, panels with data-panel ---- */
  $all("[data-tab]").forEach(function (btn) {
    on(btn, "click", function () {
      var group = btn.getAttribute("data-tab-group") || "default";
      var target = btn.getAttribute("data-tab");
      $all('[data-tab-group="' + group + '"]').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      $all('[data-panel-group="' + group + '"]').forEach(function (p) {
        p.hidden = p.getAttribute("data-panel") !== target;
      });
      // Re-draw any chart that was hidden (it needs a visible box).
      var panel = $('[data-panel="' + target + '"][data-panel-group="' + group + '"]');
      if (panel) { renderChartsIn(panel); }
    });
  });

  /* ---- Chart switcher on the home page hero ---- */
  function heroChart(kind) {
    var box = $("#hero-chart");
    if (!box) { return; }
    var cap = $("#hero-caption");
    if (kind === "gdp") {
      box.innerHTML = C.barChart({
        title: D.gdpTrend.title,
        labels: D.gdpTrend.years.map(String),
        values: D.gdpTrend.nominal,
        yLabel: "Billion euro (nominal)",
        highlightLast: true, height: 260
      });
      if (cap) { cap.textContent = "Nominal GDP rose from €3,713bn (2021) to €4,530bn (2025). Real growth was 0.0% in 2024. Source: " + D.gdpTrend.source + "."; }
    } else if (kind === "renewables") {
      box.innerHTML = C.barChart({
        title: D.renewablesTrend.title,
        labels: D.renewablesTrend.years.map(String),
        values: D.renewablesTrend.values,
        decimals: 1,
        yLabel: "Percent of gross electricity consumption",
        color: C.colors.green,
        highlightLast: true, height: 260
      });
      if (cap) { cap.textContent = "Renewables covered 54.4% of gross electricity consumption in 2024, up from 41.7% in 2021. Target: at least 80% by 2030. Source: " + D.renewablesTrend.source + "."; }
    } else {
      box.innerHTML = C.lineChart({
        title: D.populationTrend.title,
        labels: D.populationTrend.years.map(String),
        values: D.populationTrend.values,
        decimals: 2,
        yLabel: "Million people", height: 260
      });
      if (cap) { cap.textContent = "Population grew from 82.17m (2016) to 83.58m (2025). Source: " + D.populationTrend.source + "."; }
    }
  }

  /* ---- Render every chart placeholder on the page ---- */
  function renderChartsIn(root) {
    $all("[data-chart]", root).forEach(function (box) {
      var kind = box.getAttribute("data-chart");
      if (kind === "population-trend") {
        box.innerHTML = C.lineChart({
          title: D.populationTrend.title,
          labels: D.populationTrend.years.map(String),
          values: D.populationTrend.values,
          decimals: 2, yLabel: "Million people"
        });
      } else if (kind === "age-structure") {
        box.innerHTML = C.hbarChart({
          title: D.ageStructure.title,
          rows: D.ageStructure.groups.map(function (g) {
            return { label: g.label, value: g.value, color: g.label.indexOf("65+") === 0 ? C.colors.amber : C.colors.pine };
          }),
          decimals: 1, unit: "%"
        });
      } else if (kind === "gdp-trend") {
        box.innerHTML = C.barChart({
          title: D.gdpTrend.title,
          labels: D.gdpTrend.years.map(String),
          values: D.gdpTrend.nominal,
          yLabel: "Billion euro (nominal)",
          highlightLast: true
        });
      } else if (kind === "gdp-growth") {
        box.innerHTML = C.barChart({
          title: "Real GDP growth, % on previous year",
          labels: D.gdpTrend.years.map(String),
          values: D.gdpTrend.realGrowth,
          decimals: 1,
          yLabel: "Percent",
          color: C.colors.pine,
          negativeColor: C.colors.red
        });
      } else if (kind === "sectors") {
        box.innerHTML = C.donutChart({
          title: D.sectors.title,
          rows: D.sectors.rows.map(function (r, i) {
            return { label: r.label, value: r.value, color: [C.colors.pine, C.colors.amber, C.colors.slate][i] };
          }),
          centreBig: "64.0%",
          centreSmall: "services share"
        });
      } else if (kind === "energy-mix") {
        var mode = box.getAttribute("data-mode") || "twh";
        if (mode === "share") {
          box.innerHTML = C.hbarChart({
            title: "Electricity mix by share of net public generation",
            rows: D.energyMix.rows.filter(function (r) { return r.share != null; }).map(function (r) {
              return { label: r.label, value: r.share, renewable: r.renewable };
            }),
            decimals: 1, unit: "%", max: 100
          });
        } else {
          box.innerHTML = C.hbarChart({
            title: D.energyMix.title,
            rows: D.energyMix.rows.map(function (r) {
              return { label: r.label, value: r.value, renewable: r.renewable, note: r.note || "" };
            }),
            decimals: 1, unit: "TWh"
          });
        }
      } else if (kind === "renewables-trend") {
        box.innerHTML = C.barChart({
          title: D.renewablesTrend.title,
          labels: D.renewablesTrend.years.map(String),
          values: D.renewablesTrend.values,
          decimals: 1,
          yLabel: "Percent of gross electricity consumption",
          color: C.colors.green,
          highlightLast: true
        });
      }
    });
  }

  /* ---- Energy mix unit toggle (TWh / %) ---- */
  $all("[data-energy-toggle]").forEach(function (btn) {
    on(btn, "click", function () {
      var box = $("#energy-mix-chart");
      if (!box) { return; }
      box.setAttribute("data-mode", btn.getAttribute("data-energy-toggle"));
      $all("[data-energy-toggle]").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderChartsIn(document);
    });
  });

  /* ---- Hero switcher buttons (home page) ---- */
  $all("[data-hero]").forEach(function (btn) {
    on(btn, "click", function () {
      $all("[data-hero]").forEach(function (b) { b.classList.toggle("active", b === btn); });
      heroChart(btn.getAttribute("data-hero"));
    });
  });

  /* ---- Sortable tables: click a th[data-sort] to sort ---- */
  function sortState(th) {
    var dir = th.getAttribute("data-dir") === "asc" ? "desc" : "asc";
    th.setAttribute("data-dir", dir);
    return dir;
  }

  $all("table.sortable").forEach(function (table) {
    var tbody = table.querySelector("tbody");
    if (!tbody) { return; }
    $all("th[data-sort]", table).forEach(function (th) {
      th.setAttribute("tabindex", "0");
      th.setAttribute("role", "button");
      function doSort() {
        var key = th.getAttribute("data-sort");
        var dir = sortState(th);
        $all("th[data-sort]", table).forEach(function (o) {
          if (o !== th) { o.removeAttribute("data-dir"); }
          o.classList.toggle("sorted", o === th);
        });
        var rows = $all("tr", tbody);
        rows.sort(function (a, b) {
          var av = a.getAttribute("data-" + key);
          var bv = b.getAttribute("data-" + key);
          var an = parseFloat(av), bn = parseFloat(bv);
          var cmp;
          if (!isNaN(an) && !isNaN(bn)) { cmp = an - bn; }
          else { cmp = String(av).localeCompare(String(bv)); }
          return dir === "asc" ? cmp : -cmp;
        });
        rows.forEach(function (r) { tbody.appendChild(r); });
      }
      on(th, "click", doSort);
      on(th, "keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); doSort(); } });
    });
  });

  /* ---- Länder table: build from data, with group filter + search ---- */
  var landBody = $("#laender-body");
  var landCount = $("#laender-count");
  function renderLaender() {
    if (!landBody) { return; }
    var group = ($("#land-group") || {}).value || "all";
    var q = ((($("#land-search") || {}).value) || "").toLowerCase();
    var rows = D.laender.filter(function (l) {
      var okGroup = group === "all" || l.group === group;
      var okQ = !q || l.name.toLowerCase().indexOf(q) !== -1 || l.de.toLowerCase().indexOf(q) !== -1 || l.capital.toLowerCase().indexOf(q) !== -1;
      return okGroup && okQ;
    });
    landBody.innerHTML = rows.map(function (l) {
      var pop = l.approx ? "≈ " + fmtPop(l.pop) : fmtPop(l.pop);
      var gdp = l.gdp ? "€" + fmtInt(l.gdp) + "bn" : "—";
      return '<tr data-name="' + l.name.toLowerCase() + '" data-pop="' + l.pop + '" data-share="' + l.share + '" data-gdp="' + (l.gdp || -1) + '">' +
        "<td><strong>" + l.name + "</strong><br><span class='muted'>" + l.de + "</span></td>" +
        "<td>" + l.capital + "</td>" +
        "<td class='num'>" + pop + "</td>" +
        "<td class='num'>" + l.share.toFixed(1) + "%</td>" +
        "<td class='num'>" + gdp + "</td>" +
        "<td>" + l.group + "</td></tr>";
    }).join("");
    if (landCount) { landCount.textContent = "Showing " + rows.length + " of 16 Länder."; }
  }
  on($("#land-group"), "change", renderLaender);
  on($("#land-search"), "input", renderLaender);

  /* ---- Population page: Länder mini-table (top 5 + search) ---- */
  var popBody = $("#pop-laender-body");
  if (popBody) {
    var top = D.laender.slice().sort(function (a, b) { return b.pop - a.pop; }).slice(0, 5);
    popBody.innerHTML = top.map(function (l) {
      return '<tr data-name="' + l.name.toLowerCase() + '" data-pop="' + l.pop + '" data-share="' + l.share + '"><td><strong>' + l.name + "</strong></td><td class='num'>" + fmtPop(l.pop) + "</td><td class='num'>" + l.share.toFixed(1) + "%</td></tr>";
    }).join("");
  }

  /* ---- Sources table on the Data page ---- */
  var srcBody = $("#sources-body");
  if (srcBody) {
    srcBody.innerHTML = D.sources.map(function (s) {
      return '<tr data-name="' + s.institution.toLowerCase() + '" data-year="' + String(s.year).replace(/[^0-9]/g, "").slice(0, 4) + '"><td><strong>' + s.institution + "</strong></td><td>" + s.what + "</td><td class='num'>" + s.year + "</td></tr>";
    }).join("");
  }

  /* ---- Copy-citation buttons ---- */
  $all("[data-copy]").forEach(function (btn) {
    on(btn, "click", function () {
      var text = btn.getAttribute("data-copy");
      function done() { btn.textContent = "Copied ✓"; setTimeout(function () { btn.textContent = "Copy citation"; }, 2000); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else { done(); }
    });
  });

  /* ---- First paint ---- */
  renderLaender();
  renderChartsIn(document);
  if ($("#hero-chart")) { heroChart("population"); }
})();
