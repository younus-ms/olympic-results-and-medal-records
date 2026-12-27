/* ============================================================================
   01-core.js — data, language, formatting, series helpers, SVG charts.
   ========================================================================== */
var D = JSON.parse(document.getElementById("od-data").textContent);
var META = D.meta, NOCS = D.nocs, EDS = D.editions, MED = D.medals;
var ED = {}; EDS.forEach(function (e) { ED[e.slug] = e; });

/* ---------- language ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("od.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("od.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function nname(c) { var n = NOCS[c]; if (!n) return c; return LANG === "ar" ? n.ar : n.en; }
function isSpecial(c) { return !!(NOCS[c] && NOCS[c].special); }
function cityName(slug) { var e = ED[slug]; return LANG === "ar" ? (e.city_ar || e.city_en) : e.city_en; }
function edName(slug) { var e = ED[slug]; return cityName(slug) + " " + e.y; }
function seasonName(s) { return s === "W" ? t("شتاء", "Winter") : t("صيف", "Summer"); }

/* ---------- DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- numbers ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || (typeof v === "number" && !isFinite(v))) return "—";
  var d = dec === undefined ? 0 : dec, x = Number(v);
  return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function sgn(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec);
}
function pct(v, dec) { return (v === null || v === undefined || !isFinite(v)) ? "—" : fmt(v, dec === undefined ? 1 : dec) + "%"; }

/* ---------- editions ---------- */
var BY_SLUG = {};
EDS.forEach(function (e) { BY_SLUG[e.slug] = e; });
function edsOf(season) {
  return EDS.filter(function (e) { return season === "A" || season === e.s; })
    .sort(function (a, b) { return a.y - b.y || (a.s === "S" ? -1 : 1); });
}
var SUMMER = edsOf("S"), WINTER = edsOf("W"), ALLED = edsOf("A");

/* ---------- medal rows ---------- */
function row(slug, code) {
  var rows = MED[slug]; if (!rows) return null;
  for (var i = 0; i < rows.length; i++) if (rows[i][0] === code) return { g: rows[i][1], s: rows[i][2], b: rows[i][3], t: rows[i][1] + rows[i][2] + rows[i][3] };
  return null;
}
function hasTable(slug) { return !!MED[slug]; }
function tableSize(slug) { return MED[slug] ? MED[slug].length : 0; }
function totalMedals(slug) {
  var rows = MED[slug] || [], s = 0;
  for (var i = 0; i < rows.length; i++) s += rows[i][1] + rows[i][2] + rows[i][3];
  return s;
}
function rankMap(slug) {
  var rows = (MED[slug] || []).slice();
  rows.sort(function (a, b) { return b[1] - a[1] || b[2] - a[2] || b[3] - a[3] || a[0].localeCompare(b[0]); });
  var m = {}, r = 0, prev = null;
  for (var i = 0; i < rows.length; i++) {
    var k = rows[i][1] + "|" + rows[i][2] + "|" + rows[i][3];
    if (k !== prev) { r = i + 1; prev = k; }
    m[rows[i][0]] = r;
  }
  return m;
}
var RANKC = {};
function rankOf(slug, code) {
  if (!RANKC[slug]) RANKC[slug] = rankMap(slug);
  return RANKC[slug][code] || null;
}
function editionsOf(code, season) {
  var out = [];
  edsOf(season || "A").forEach(function (e) {
    var r = row(e.slug, code);
    if (r) out.push({ slug: e.slug, y: e.y, s: e.s, g: r.g, s2: r.s, b: r.b, t: r.t, rank: rankOf(e.slug, code) });
  });
  return out;
}
function totalOf(code, season) {
  var o = { g: 0, s: 0, b: 0, t: 0, eds: 0, list: editionsOf(code, season) };
  o.list.forEach(function (r) { o.g += r.g; o.s += r.s2; o.b += r.b; o.t += r.t; o.eds++; });
  return o;
}
function share(slug, code) {
  var tot = totalMedals(slug); if (!tot) return null;
  var r = row(slug, code); if (!r) return 0;
  return 100 * r.t / tot;
}
function topShare(slug, n) {
  var rows = (MED[slug] || []).slice().sort(function (a, b) { return (b[1] + b[2] + b[3]) - (a[1] + a[2] + a[3]); });
  var tot = totalMedals(slug), s = 0;
  for (var i = 0; i < Math.min(n, rows.length); i++) s += rows[i][1] + rows[i][2] + rows[i][3];
  return tot ? 100 * s / tot : null;
}
function hhi(slug) {
  var rows = MED[slug] || [], tot = totalMedals(slug), s = 0;
  if (!tot) return null;
  rows.forEach(function (r) { var sh = (r[1] + r[2] + r[3]) / tot; s += sh * sh; });
  return s * 10000;
}
function nocCount(slug) { return (MED[slug] || []).length; }
function goldLeader(slug) {
  var rows = (MED[slug] || []).slice().sort(function (a, b) { return b[1] - a[1] || b[2] - a[2] || b[3] - a[3]; });
  return rows.length ? rows[0][0] : null;
}
function totalLeader(slug) {
  var rows = (MED[slug] || []).slice().sort(function (a, b) { return (b[1] + b[2] + b[3]) - (a[1] + a[2] + a[3]); });
  return rows.length ? rows[0][0] : null;
}

/* ---------- statistics ---------- */
function niceStep(x) {
  if (!isFinite(x) || x <= 0) return 1;
  var e = Math.floor(Math.log(x) / Math.LN10), f = x / Math.pow(10, e);
  var m = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return m * Math.pow(10, e);
}
function mean(a) { if (!a.length) return null; var s = 0; a.forEach(function (x) { s += x; }); return s / a.length; }
function linfit(pts) {
  var n = pts.length; if (n < 2) return null;
  var sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0;
  pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; syy += p[1] * p[1]; });
  var den = n * sxx - sx * sx; if (!den) return null;
  var b = (n * sxy - sx * sy) / den, a = (sy - b * sx) / n;
  var ssr = 0, sst = 0, my = sy / n;
  pts.forEach(function (p) { var f = a + b * p[0]; ssr += (p[1] - f) * (p[1] - f); sst += (p[1] - my) * (p[1] - my); });
  return { a: a, b: b, r2: sst ? 1 - ssr / sst : null, n: n };
}
function firstLast(list, key) {
  if (!list.length) return null;
  var a = list[0], b = list[list.length - 1];
  return { y0: a.y, v0: a[key], y1: b.y, v1: b[key], d: b[key] - a[key], n: b.y - a.y };
}

/* ---------- SVG: line chart (categorical x, gaps stay gaps) ---------- */
function svgLine(series, opts) {
  opts = opts || {};
  var W = 960, H = opts.h || 320, ml = 56, mr = 18, mt = 14, mb = 46;
  var labels = opts.labels || [], n = labels.length;
  if (!n) return "";
  var all = [];
  series.forEach(function (s) { s.pts.forEach(function (p) { if (p[1] !== null && p[1] !== undefined && isFinite(p[1])) all.push(p[1]); }); });
  if (!all.length) return '<div class="note">' + t("لا توجد قيم لرسمها.", "No values to plot.") + "</div>";
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  if (lo === hi) { lo = lo - 1; hi = hi + 1; }
  var pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
  if (opts.zero) { if (lo > 0) lo = 0; if (lo < 0) lo = 0; }
  /* round the axis to human steps so ticks read 0, 2, 4 rather than 0, 1.7, 3.4 */
  var step = niceStep((hi - lo) / 4);
  lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
  var tdec = step < 1 ? 1 : 0;
  var iw = W - ml - mr, ih = H - mt - mb;
  function X(i) { return ml + (n === 1 ? iw / 2 : iw * i / (n - 1)); }
  function Y(v) { return mt + ih - ih * (v - lo) / (hi - lo); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '" style="direction:ltr">';
  for (var tv = lo; tv <= hi + step / 2; tv += step) {
    var v = tv, y = Y(v);
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#e3e8ec" stroke-width="1"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#8795a1">' + fmt(v, opts.dec === undefined ? tdec : opts.dec) + "</text>";
  }
  var step = Math.max(1, Math.ceil(n / (opts.xmax || 14)));
  for (var i = 0; i < n; i += step) {
    s += '<text x="' + X(i).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="#8795a1">' + esc(labels[i]) + "</text>";
  }
  series.forEach(function (ser) {
    var seg = [], segs = [];
    ser.pts.forEach(function (p) {
      if (p[1] === null || p[1] === undefined || !isFinite(p[1])) { if (seg.length) segs.push(seg); seg = []; }
      else seg.push([X(p[0]), Y(p[1])]);
    });
    if (seg.length) segs.push(seg);
    segs.forEach(function (sg) {
      if (sg.length > 1) {
        s += '<polyline fill="none" stroke="' + ser.color + '" stroke-width="' + (ser.dash ? 2 : 2.4) + '"' + (ser.dash ? ' stroke-dasharray="6 5"' : "") + ' stroke-linejoin="round" points="' + sg.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/>';
      }
      sg.forEach(function (p) { s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (ser.dash ? 2.6 : 3.2) + '" fill="' + ser.color + '"/>'; });
    });
  });
  if (opts.vline !== undefined && opts.vline !== null && opts.vline >= 0 && opts.vline < n) {
    s += '<line x1="' + X(opts.vline).toFixed(1) + '" x2="' + X(opts.vline).toFixed(1) + '" y1="' + mt + '" y2="' + (mt + ih) + '" stroke="#a9551a" stroke-width="1.4" stroke-dasharray="4 4"/>';
    if (opts.vtext) s += '<text x="' + (X(opts.vline) + 5).toFixed(1) + '" y="' + (mt + 12) + '" font-size="10.5" fill="#a9551a">' + esc(opts.vtext) + "</text>";
  }
  s += "</svg>";
  if (series.length > 1) {
    s += '<div class="legend">' + series.map(function (x) { return '<span><i style="background:' + x.color + '"></i>' + esc(x.label) + "</span>"; }).join("") + "</div>";
  }
  return s;
}

/* ---------- SVG: horizontal ranked bars ---------- */
function svgBarH(items, opts) {
  opts = opts || {};
  var n = items.length; if (!n) return '<div class="note">' + t("لا توجد قيم لرسمها.", "No values to plot.") + "</div>";
  var W = 960, rowH = opts.rowH || 26, ml = opts.ml || 210, mr = 70, mt = 6, mb = 26;
  var H = mt + n * rowH + mb;
  var max = 0; items.forEach(function (it) { if (it.value > max) max = it.value; });
  if (!max) max = 1;
  var iw = W - ml - mr;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '" style="direction:ltr">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH, w = iw * it.value / max;
    s += '<text x="' + (ml - 10) + '" y="' + (y + rowH * 0.66).toFixed(1) + '" text-anchor="end" font-size="12" fill="#2c3c48">' + esc(it.label) + "</text>";
    s += '<rect x="' + ml + '" y="' + (y + 5) + '" width="' + Math.max(1.5, w).toFixed(1) + '" height="' + (rowH - 11) + '" rx="2.5" fill="' + (it.color || "#0b4f6c") + '"/>';
    s += '<text x="' + (ml + w + 7).toFixed(1) + '" y="' + (y + rowH * 0.66).toFixed(1) + '" font-size="11.5" fill="#5b6b78">' + esc(it.note === undefined ? fmt(it.value) : it.note) + "</text>";
  });
  s += '<line x1="' + ml + '" x2="' + ml + '" y1="' + mt + '" y2="' + (H - mb + 2) + '" stroke="#d2dae0"/>';
  s += "</svg>";
  return s;
}

/* ---------- small blocks ---------- */
function exrow(x) { return '<div class="exrow">' + x + "</div>"; }
function cap(x) { return '<div class="cap">' + x + "</div>"; }
function note(x, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + x + "</div>"; }
function formula(x) { return '<div class="formula">' + esc(x) + "</div>"; }
function figs(rows) {
  var h = '<table class="figs"><tbody>';
  rows.forEach(function (r) {
    h += "<tr>" + '<td class="s">' + esc(r[0]) + "</td>" +
      '<td class="v"' + (r[4] ? ' data-k="' + esc(r[4]) + '"' : "") + ">" + esc(r[1]) + "</td>" +
      '<td class="u">' + esc(r[2] || "") + "</td>" +
      '<td class="s">' + (r[3] || "") + "</td></tr>";
  });
  return h + "</tbody></table>";
}
function prov(code, slug) {
  var e = ED[slug];
  return '<div class="prov">' + nd(code) + " · " + esc(edName(slug)) + " · " + esc(seasonName(e.s)) + "</div>";
}
function nocPill(code) {
  var sp = isSpecial(code);
  return '<span class="badge' + (sp ? " special" : "") + '">' + esc(code) + "</span> " + esc(nname(code)) + (sp ? " " + t("(ليس دولة)", "(not a country)") : "");
}
function toast(msg) {
  var x = el("toast"); if (!x) return;
  x.textContent = msg; x.className = "toast on";
  setTimeout(function () { x.className = "toast"; }, 1800);
}
