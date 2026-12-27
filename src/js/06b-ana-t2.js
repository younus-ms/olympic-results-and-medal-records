/* ============================================================================
   06b-ana-t2.js — second template set: spread, breadth, participation,
   alternative rankings, persistence. Every template computes at run time.
   ========================================================================== */
function medsOf(slug) { return (MED[slug] || []).map(function (r) { return r[1] + r[2] + r[3]; }); }
function giniOf(slug) {
  var v = medsOf(slug).sort(function (a, b) { return a - b; }), n = v.length;
  if (!n) return null;
  var tot = 0, s = 0;
  for (var i = 0; i < n; i++) { tot += v[i]; s += (i + 1) * v[i]; }
  if (!tot) return null;
  return (2 * s / (n * tot) - (n + 1) / n) * 100;
}
function medianOf(slug) {
  var v = medsOf(slug).sort(function (a, b) { return a - b; }), n = v.length;
  if (!n) return null;
  return n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2;
}
function goldNocs(slug) { var c = 0; (MED[slug] || []).forEach(function (r) { if (r[1] > 0) c++; }); return c; }
function goldTotal(slug) { var s = 0; (MED[slug] || []).forEach(function (r) { s += r[1]; }); return s; }
function topGoldShare(slug) {
  var mx = 0; (MED[slug] || []).forEach(function (r) { if (r[1] > mx) mx = r[1]; });
  var g = goldTotal(slug);
  return g ? 100 * mx / g : null;
}
function teamsOf(slug) { var e = ED[slug]; return e && e.teams !== null && e.teams !== undefined ? e.teams : null; }
function winRate(slug) {
  var tm = teamsOf(slug), rows = nocCount(slug);
  if (!tm || !rows) return null;
  return 100 * rows / tm;
}
function medPerEv(slug) { var e = ED[slug]; if (!e || !e.ev) return null; return totalMedals(slug) / e.ev; }
function athPerEv(slug) { var e = ED[slug]; if (!e || !e.ev || !e.ath) return null; return e.ath / e.ev; }
function corr(xy) {
  var n = xy.length; if (n < 3) return null;
  var mx = 0, my = 0, i;
  for (i = 0; i < n; i++) { mx += xy[i][0]; my += xy[i][1]; }
  mx /= n; my /= n;
  var a = 0, b = 0, c = 0;
  for (i = 0; i < n; i++) { var dx = xy[i][0] - mx, dy = xy[i][1] - my; a += dx * dy; b += dx * dx; c += dy * dy; }
  return b && c ? a / Math.sqrt(b * c) : null;
}
function pointsOrder(slug) {
  return (MED[slug] || []).slice().sort(function (a, b) {
    var pa = 5 * a[1] + 3 * a[2] + a[3], pb = 5 * b[1] + 3 * b[2] + b[3];
    return pb - pa || b[1] - a[1] || a[0].localeCompare(b[0]);
  }).map(function (r) { return r[0]; });
}
function officialOrder(slug) {
  return (MED[slug] || []).slice().sort(function (a, b) { return b[1] - a[1] || b[2] - a[2] || b[3] - a[3] || a[0].localeCompare(b[0]); })
    .map(function (r) { return r[0]; });
}
function withTable(season) { return edsOf(season).filter(function (e) { return hasTable(e.slug); }); }
function seriesOf(season, fn) {
  return withTable(season).map(function (e) { return [e.y, fn(e.slug)]; })
    .filter(function (p) { return p[1] !== null && p[1] !== undefined && isFinite(p[1]); });
}
/* generic two-end template over a per-Games measure */
function T_ends(season, secId, key, fn, dec, arT, enT, arS, enS, arA, enA, arW, enW, arC, enC, arU, enU) {
  AN(secId, arT, enT, arS, enS,
    [t("بيحسب الرقم لكل دورة من جداولها المخزّنة، ويقارن أول دورة بآخرها ويحدد القيمة القصوى وسنتها.",
      "It computes the figure for each Games from the stored tables, compares the first Games with the latest, and finds the extreme and its year.")],
    [t("زي ما تتابع مقياس واحد كل سنة وتشوف من أين بدأ وإلى أين وصل وأين كانت القمة.",
      "Like following one measure year by year and seeing where it started, where it ended, and where its peak was.")],
    [t(arW, enW)],
    function () {
      var pts = seriesOf(season, fn);
      var a = pts[0], b = pts[pts.length - 1];
      var hi = pts.slice().sort(function (x, y) { return y[1] - x[1]; })[0];
      var lo = pts.slice().sort(function (x, y) { return x[1] - y[1]; })[0];
      return {
        figs: [[t("أول دورة", "First Games"), fmt(a[1], dec), arU, String(a[0]), key + "_first"],
          [t("آخر دورة", "Latest Games"), fmt(b[1], dec), arU, String(b[0]), key + "_last"],
          [t("التغيّر", "Change"), sgn(b[1] - a[1], dec), arU, a[0] + "→" + b[0], key + "_chg"],
          [t("القمة", "Peak"), fmt(hi[1], dec), arU, String(hi[0]), key + "_peak"],
          [t("القاع", "Trough"), fmt(lo[1], dec), arU, String(lo[0]), key + "_trough"]],
        f: key + "(" + b[0] + ") − " + key + "(" + a[0] + ") = " + fmt(b[1], dec) + " − " + fmt(a[1], dec) + " = " + sgn(b[1] - a[1], dec) + " " + enU + "\npeak = " + fmt(hi[1], dec) + " at " + hi[0] + ", trough = " + fmt(lo[1], dec) + " at " + lo[0],
        as: t(arA, enA),
        cn: t(arC(a, b, hi, lo), enC(a, b, hi, lo))
      };
    });
}
