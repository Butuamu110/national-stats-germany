/* Germany in Numbers — small SVG chart builders.
   Pure functions: they take data and return an SVG string.
   No network, no libraries, no external fonts. */

window.GERMANY_CHARTS = (function () {
  "use strict";

  var INK = "#12212b";
  var MUTED = "#5c6b76";
  var PINE = "#14524a";
  var AMBER = "#e9a319";
  var RED = "#c0392b";
  var GRID = "#dfe5e3";
  var GREEN = "#2e7d5b";
  var SLATE = "#7d94a6";

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function fmt(v, decimals) {
    return Number(v).toLocaleString("en-US", {
      minimumFractionDigits: decimals == null ? 0 : decimals,
      maximumFractionDigits: decimals == null ? 0 : decimals
    });
  }

  function niceMax(values) {
    var m = Math.max.apply(null, values);
    if (m <= 0) { return 1; }
    var step = Math.pow(10, Math.floor(Math.log10(m)));
    var n = Math.ceil(m / step);
    return (n + 0.5) * step;
  }

  /* Line chart with labelled points. options: {labels, values, ymin,
     ymax, yLabel, color, decimals, height} */
  function lineChart(options) {
    var w = 640, h = options.height || 300;
    var padL = 52, padR = 16, padT = 18, padB = 34;
    var labels = options.labels, values = options.values;
    var vmin = Math.min.apply(null, values), vmax = Math.max.apply(null, values);
    var span = (vmax - vmin) || 1;
    var ymin = options.ymin != null ? options.ymin : vmin - span * 0.25;
    var ymax = options.ymax != null ? options.ymax : vmax + span * 0.25;
    var gridDecimals = (ymax - ymin) < 5 ? 1 : 0;
    var n = values.length;
    function x(i) { return padL + (i * (w - padL - padR)) / (n - 1 || 1); }
    function y(v) { return padT + (1 - (v - ymin) / (ymax - ymin)) * (h - padT - padB); }
    var color = options.color || PINE;
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(options.title || "Line chart") + '" xmlns="http://www.w3.org/2000/svg">');
    // gridlines + y labels (4 steps)
    for (var g = 0; g <= 4; g++) {
      var gv = ymin + ((ymax - ymin) * g) / 4;
      var gy = y(gv);
      out.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>');
      out.push('<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + fmt(gv, gridDecimals) + '</text>');
    }
    // area under the line
    var area = "M" + x(0).toFixed(1) + "," + y(values[0]).toFixed(1);
    for (var i = 1; i < n; i++) { area += " L" + x(i).toFixed(1) + "," + y(values[i]).toFixed(1); }
    out.push('<path d="' + area + ' L' + x(n - 1).toFixed(1) + ',' + (h - padB) + ' L' + x(0).toFixed(1) + ',' + (h - padB) + ' Z" fill="' + color + '" opacity="0.08"/>');
    out.push('<path d="' + area.slice(1) + '" fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>');
    // points + labels (end points anchored inward so they never
    // collide with the y-axis labels)
    for (var j = 0; j < n; j++) {
      var anchor = j === 0 ? "start" : (j === n - 1 ? "end" : "middle");
      var lx = j === 0 ? x(j) + 2 : (j === n - 1 ? x(j) - 2 : x(j));
      out.push('<circle cx="' + x(j).toFixed(1) + '" cy="' + y(values[j]).toFixed(1) + '" r="4" fill="#fff" stroke="' + color + '" stroke-width="2.5"/>');
      out.push('<text x="' + lx.toFixed(1) + '" y="' + (y(values[j]) - 10).toFixed(1) + '" text-anchor="' + anchor + '" font-size="12" font-weight="700" fill="' + INK + '">' + fmt(values[j], options.decimals || 0) + '</text>');
      out.push('<text x="' + x(j).toFixed(1) + '" y="' + (h - 12) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(labels[j]) + '</text>');
    }
    if (options.yLabel) {
      out.push('<text x="' + (w - padR) + '" y="12" text-anchor="end" font-size="11" fill="' + MUTED + '">' + esc(options.yLabel) + '</text>');
    }
    out.push('</svg>');
    return out.join("");
  }

  /* Vertical bar chart. options: {labels, values, decimals, color,
     highlightLast, yLabel, height} */
  function barChart(options) {
    var w = 640, h = options.height || 300;
    var padL = 56, padR = 12, padT = 26, padB = 34;
    var labels = options.labels, values = options.values;
    var n = values.length;
    var vmax = niceMax(values);
    var vmin = Math.min(0, Math.min.apply(null, values));
    var span = vmax - vmin;
    function y(v) { return padT + (1 - (v - vmin) / span) * (h - padT - padB); }
    var slot = (w - padL - padR) / n;
    var bw = Math.min(64, slot * 0.62);
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(options.title || "Bar chart") + '" xmlns="http://www.w3.org/2000/svg">');
    for (var g = 0; g <= 4; g++) {
      var gv = vmin + (span * g) / 4;
      var gy = y(gv);
      out.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>');
      out.push('<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + fmt(gv, options.decimals || 0) + '</text>');
    }
    // zero line
    out.push('<line x1="' + padL + '" y1="' + y(0).toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y(0).toFixed(1) + '" stroke="' + MUTED + '" stroke-width="1"/>');
    for (var i = 0; i < n; i++) {
      var bx = padL + slot * i + (slot - bw) / 2;
      var by = values[i] >= 0 ? y(values[i]) : y(0);
      var bh = Math.abs(y(values[i]) - y(0));
      var fill = options.color || PINE;
      if (options.negativeColor && values[i] < 0) { fill = options.negativeColor; }
      if (options.highlightLast && i === n - 1) { fill = AMBER; }
      out.push('<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(bh, 2).toFixed(1) + '" rx="3" fill="' + fill + '"/>');
      var ly = values[i] >= 0 ? by - 7 : by + bh + 15;
      out.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + INK + '">' + fmt(values[i], options.decimals || 0) + '</text>');
      out.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (h - 12) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(labels[i]) + '</text>');
    }
    if (options.yLabel) {
      out.push('<text x="' + (w - padR) + '" y="12" text-anchor="end" font-size="11" fill="' + MUTED + '">' + esc(options.yLabel) + '</text>');
    }
    out.push('</svg>');
    return out.join("");
  }

  /* Horizontal bars with labels on the left and values on the right.
     options: {rows: [{label, value, color?, note?}], decimals, unit,
     max, height} */
  function hbarChart(options) {
    var rows = options.rows;
    var rowH = 34, padL = 170, padR = 74, padT = 8;
    var w = 640, h = padT + rows.length * rowH + 14;
    var max = options.max || Math.max.apply(null, rows.map(function (r) { return r.value; }));
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(options.title || "Horizontal bar chart") + '" xmlns="http://www.w3.org/2000/svg">');
    rows.forEach(function (r, i) {
      var yTop = padT + i * rowH;
      var barW = Math.max(2, ((w - padL - padR) * r.value) / max);
      var fill = r.color || (r.renewable ? GREEN : SLATE);
      out.push('<text x="' + (padL - 10) + '" y="' + (yTop + 17) + '" text-anchor="end" font-size="12" fill="' + INK + '">' + esc(r.label) + '</text>');
      out.push('<rect x="' + padL + '" y="' + (yTop + 4) + '" width="' + barW.toFixed(1) + '" height="18" rx="3" fill="' + fill + '"/>');
      out.push('<text x="' + (padL + barW + 8).toFixed(1) + '" y="' + (yTop + 18) + '" font-size="12" font-weight="700" fill="' + INK + '">' + fmt(r.value, options.decimals == null ? 1 : options.decimals) + (options.unit ? " " + esc(options.unit) : "") + '</text>');
      if (r.note) {
        out.push('<text x="' + padL + '" y="' + (yTop + 31) + '" font-size="10.5" fill="' + MUTED + '">' + esc(r.note) + '</text>');
      }
    });
    out.push('</svg>');
    return out.join("");
  }

  /* Simple donut: slices from [{label, value, color}]. Centre text. */
  function donutChart(options) {
    var size = 260, cx = 130, cy = 130, r = 96, inner = 62;
    var total = options.rows.reduce(function (a, b) { return a + b.value; }, 0);
    var out = [];
    out.push('<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + esc(options.title || "Donut chart") + '" xmlns="http://www.w3.org/2000/svg">');
    var angle = -Math.PI / 2;
    options.rows.forEach(function (row) {
      var frac = row.value / total;
      var a0 = angle, a1 = angle + frac * 2 * Math.PI;
      angle = a1;
      var large = (a1 - a0) > Math.PI ? 1 : 0;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
      var xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
      out.push('<path d="M' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + r + ',' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' L' + xi1.toFixed(1) + ',' + yi1.toFixed(1) + ' A' + inner + ',' + inner + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ',' + yi0.toFixed(1) + ' Z" fill="' + row.color + '"><title>' + esc(row.label) + ': ' + fmt(row.value, 1) + '%</title></path>');
    });
    out.push('<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">' + esc(options.centreBig) + '</text>');
    out.push('<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(options.centreSmall) + '</text>');
    out.push('</svg>');
    return out.join("");
  }

  return {
    lineChart: lineChart,
    barChart: barChart,
    hbarChart: hbarChart,
    donutChart: donutChart,
    colors: { ink: INK, muted: MUTED, pine: PINE, amber: AMBER, red: RED, green: GREEN, slate: SLATE }
  };
})();
