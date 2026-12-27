#!/usr/bin/env python3
"""Independent recomputation of figures printed by the app.

Reads only the raw snapshot (data/raw/medals.csv, data/raw/editions.csv) and
recomputes every figure with its own code, then compares them with the values
the rendered page printed in a real browser (verify/figures.json, produced by
`python3 verify/browser.py` running Chrome with ?figures=1).

No module is shared with the app: this file never loads the app's JavaScript or
data.json, and reimplements every rule it needs from the CSV files.
"""
import csv, json, math, os, statistics, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MED = os.path.join(ROOT, "data", "raw", "medals.csv")
EDS = os.path.join(ROOT, "data", "raw", "editions.csv")
FIG = os.path.join(ROOT, "verify", "figures.json")
FOCUS = ["EGY", "KSA", "MAR", "JOR", "TUR", "RSA", "TUN", "ALG", "KEN", "NGR"]


def load():
    rows = []
    with open(MED, encoding="utf-8") as f:
        for r in csv.DictReader(f):
            g, s, b = int(r["gold"]), int(r["silver"]), int(r["bronze"])
            rows.append({"slug": r["edition_slug"], "year": int(r["year"]), "season": r["season"],
                         "noc": r["noc"], "g": g, "s": s, "b": b, "t": g + s + b,
                         "pub": int(r["total_published"]) if r["total_published"] else None})
    eds = []
    with open(EDS, encoding="utf-8") as f:
        for r in csv.DictReader(f):
            eds.append({"slug": r["slug"], "year": int(r["year"]), "season": r["season"],
                        "city": r["city_en"], "host": r["host_noc"] or None,
                        "ath": int(r["athletes"]) if r["athletes"] else None,
                        "teams": int(r["teams"]) if r["teams"] else None,
                        "ev": int(r["events"]) if r["events"] else None,
                        "med": int(r["medals_published"]) if r["medals_published"] else None})
    return rows, eds


def num(txt):
    if txt is None:
        return None
    s = str(txt).replace(",", "").replace("%", "").replace("\u2212", "-").replace("×", "").strip()
    try:
        return float(s)
    except ValueError:
        return s


def linfit(pts):
    n = len(pts)
    sx = sum(p[0] for p in pts); sy = sum(p[1] for p in pts)
    sxx = sum(p[0] * p[0] for p in pts); sxy = sum(p[0] * p[1] for p in pts)
    den = n * sxx - sx * sx
    b = (n * sxy - sx * sy) / den
    a = (sy - b * sx) / n
    my = sy / n
    ssr = sum((p[1] - (a + b * p[0])) ** 2 for p in pts)
    sst = sum((p[1] - my) ** 2 for p in pts)
    return {"a": a, "b": b, "r2": (1 - ssr / sst) if sst else None, "n": n}


def main():
    rows, eds = load()
    by = {}
    for r in rows:
        by.setdefault(r["slug"], []).append(r)
    ed = {e["slug"]: e for e in eds}
    eds.sort(key=lambda e: (e["year"], 0 if e["season"] == "S" else 1))
    summer = [e for e in eds if e["season"] == "S"]
    winter = [e for e in eds if e["season"] == "W"]
    sm_t = [e for e in summer if e["slug"] in by]
    wn_t = [e for e in winter if e["slug"] in by]

    def tot(slug): return sum(x["t"] for x in by.get(slug, []))
    def one(slug, noc):
        for x in by.get(slug, []):
            if x["noc"] == noc:
                return x
        return None
    def nocs(slug): return len(by.get(slug, []))
    def ranked(slug): return sorted(by.get(slug, []), key=lambda x: (-x["g"], -x["s"], -x["b"], x["noc"]))
    def rank_of(slug, noc):
        prev, rank = None, 0
        for i, x in enumerate(ranked(slug)):
            k = (x["g"], x["s"], x["b"])
            if k != prev:
                rank, prev = i + 1, k
            if x["noc"] == noc:
                return rank
        return None
    def share(slug, noc):
        x = one(slug, noc)
        return 100.0 * x["t"] / tot(slug) if x else 0.0
    def top_share(slug, n):
        rr = sorted(by.get(slug, []), key=lambda x: -x["t"])
        return 100.0 * sum(x["t"] for x in rr[:n]) / tot(slug)
    def hhi(slug):
        tt = tot(slug)
        return 10000.0 * sum((x["t"] / tt) ** 2 for x in by.get(slug, []))
    def gini(slug):
        v = sorted(x["t"] for x in by.get(slug, []))
        n = len(v); s = sum(v)
        return (2 * sum((i + 1) * x for i, x in enumerate(v)) / (n * s) - (n + 1) / n) * 100
    def median(slug):
        return statistics.median([x["t"] for x in by.get(slug, [])])
    def gold_nocs(slug): return sum(1 for x in by.get(slug, []) if x["g"] > 0)
    def gold_total(slug): return sum(x["g"] for x in by.get(slug, []))
    def top_gold(slug):
        return 100.0 * max(x["g"] for x in by.get(slug, [])) / gold_total(slug)
    def teams(slug): return ed[slug]["teams"]
    def win_rate(slug): return 100.0 * nocs(slug) / teams(slug)
    def med_per_ev(slug): return tot(slug) / ed[slug]["ev"]
    def ath_per_ev(slug): return ed[slug]["ath"] / ed[slug]["ev"]
    def corr(xy):
        n = len(xy); mx = sum(p[0] for p in xy) / n; my = sum(p[1] for p in xy) / n
        a = sum((p[0] - mx) * (p[1] - my) for p in xy)
        b = sum((p[0] - mx) ** 2 for p in xy); c = sum((p[1] - my) ** 2 for p in xy)
        return a / math.sqrt(b * c)
    def official(slug): return [x["noc"] for x in ranked(slug)]
    def points(slug):
        return [x["noc"] for x in sorted(by.get(slug, []),
                key=lambda x: (-(5 * x["g"] + 3 * x["s"] + x["b"]), -x["g"], x["noc"]))]
    def total_of(noc, season=None):
        rr = [r for r in rows if r["noc"] == noc and (season is None or r["season"] == season)]
        return sum(r["t"] for r in rr), len(rr), sum(r["g"] for r in rr), sum(r["s"] for r in rr), sum(r["b"] for r in rr)
    def winning(noc, season="S"):
        return sorted([e for e in eds if e["season"] == season and one(e["slug"], noc)], key=lambda e: e["year"])
    def proj(noc, win, horizon):
        l = winning(noc)
        pts = [(e["year"], one(e["slug"], noc)["t"]) for e in l]
        w = pts[-win:]
        fit = linfit(w)
        lastY, base = pts[-1][0], pts[-1][1]
        out = [(y, base + fit["b"] * (y - lastY)) for y in range(lastY + 4, horizon + 1, 4)]
        return {"fit": fit, "base": base, "lastY": lastY, "proj": out, "n": len(w)}

    E = {}
    p24 = "paris-2024"
    eg_t, eg_n, eg_g, eg_s, eg_b = total_of("EGY")
    egy = winning("EGY")
    # ---------------- section 1 ----------------
    E.update({
        "egy_total": eg_t, "egy_gold": eg_g, "egy_silver": eg_s, "egy_bronze": eg_b, "egy_eds": eg_n,
        "egy_total2": eg_t,
        "egy_best_t": max(one(e["slug"], "EGY")["t"] for e in egy),
        "egy_worst_t": min(one(e["slug"], "EGY")["t"] for e in egy),
        "egy_best_gap": max(one(e["slug"], "EGY")["t"] for e in egy) - min(one(e["slug"], "EGY")["t"] for e in egy),
        "egy24_t": one(p24, "EGY")["t"], "egy24_g": one(p24, "EGY")["g"],
        "egy24_goldshare": 100.0 * one(p24, "EGY")["g"] / one(p24, "EGY")["t"],
        "egy24_worldgold": 100.0 * gold_total(p24) / tot(p24),
        "egy_first_year": egy[0]["year"], "egy_first_rank": rank_of(egy[0]["slug"], "EGY"),
        "egy_last_rank": rank_of(egy[-1]["slug"], "EGY"),
        "egy_rank_change": rank_of(egy[0]["slug"], "EGY") - rank_of(egy[-1]["slug"], "EGY"),
        "rsa_first_year": min(r["year"] for r in rows if r["noc"] == "RSA"),
        "rsa_total": total_of("RSA")[0],
        "drought_EGY": max(egy[i]["year"] - egy[i - 1]["year"] for i in range(1, len(egy))),
        "droughtn_EGY": eg_n,
        "mix_g_EGY": 100.0 * eg_g / eg_t, "mix_s_EGY": 100.0 * eg_s / eg_t, "mix_b_EGY": 100.0 * eg_b / eg_t,
        "mix_t_EGY": eg_t,
    })
    last6 = sm_t[-6:]
    E["egy6_t"] = sum(one(e["slug"], "EGY")["t"] if one(e["slug"], "EGY") else 0 for e in last6)
    E["tur6_t"] = sum(one(e["slug"], "TUR")["t"] if one(e["slug"], "TUR") else 0 for e in last6)
    E["tur6_gap"] = E["tur6_t"] - E["egy6_t"]
    for c in ["KSA", "MAR", "JOR", "TUR", "TUN", "ALG", "KEN", "NGR", "RSA"]:
        t, n, g, s, b = total_of(c)
        E["tot_%s_A" % c] = t; E["gold_%s_A" % c] = g; E["eds_%s_A" % c] = n
        if c in ("TUR", "MAR", "KSA"):
            E["mix_g_%s" % c] = 100.0 * g / t; E["mix_s_%s" % c] = 100.0 * s / t
            E["mix_b_%s" % c] = 100.0 * b / t; E["mix_t_%s" % c] = t
        if c in ("TUR", "MAR"):
            l = winning(c)
            E["drought_%s" % c] = max(l[i]["year"] - l[i - 1]["year"] for i in range(1, len(l)))
            E["droughtn_%s" % c] = len(l)
    # region share over the last six Summer Games
    reg_eg = 0; reg_grp = 0; reg_egg = 0; reg_grpg = 0
    for e in last6:
        for c in FOCUS:
            x = one(e["slug"], c)
            if x:
                reg_grp += x["t"]; reg_grpg += x["g"]
        x = one(e["slug"], "EGY")
        if x:
            reg_eg += x["t"]; reg_egg += x["g"]
    E.update({"reg_egy": reg_eg, "reg_grp": reg_grp, "reg_share": 100.0 * reg_eg / reg_grp,
              "regg_egy": reg_egg, "regg_share": 100.0 * reg_egg / reg_eg,
              "regg_grp": 100.0 * reg_grpg / reg_grp, "regg_gap": 100.0 * reg_egg / reg_eg - 100.0 * reg_grpg / reg_grp})
    a0, b0 = egy[0], egy[-1]
    pa = 100.0 * (nocs(a0["slug"]) - rank_of(a0["slug"], "EGY")) / (nocs(a0["slug"]) - 1)
    pb = 100.0 * (nocs(b0["slug"]) - rank_of(b0["slug"], "EGY")) / (nocs(b0["slug"]) - 1)
    E.update({"egy_pct_first": pa, "egy_pct_last": pb, "egy_pct_chg": pb - pa})
    dec = {}
    for e in egy:
        d = (e["year"] // 10) * 10
        dec[d] = dec.get(d, 0) + one(e["slug"], "EGY")["t"]
    E.update({"egy_dec_best": max(dec.values()), "egy_dec_first": dec.get(1920, 0),
              "egy_dec_empty": sum(1 for y in range(1920, 2030, 10) if y not in dec)})
    avg = []
    for c in FOCUS:
        l = winning(c)
        if l:
            t = sum(one(e["slug"], c)["t"] for e in l)
            avg.append((t / len(l), c, t, len(l)))
    avg.sort(reverse=True)
    egy_avg = [a for a in avg if a[1] == "EGY"][0]
    E.update({"egy_avg": egy_avg[0], "egy_avg_top": avg[0][0],
              "egy_avg_rank": [a[1] for a in avg].index("EGY") + 1,
              "egy_avg_grp": sum(a[0] for a in avg) / len(avg)})
    # ---------------- section 2: the table itself ----------------
    def ends(season_list, fn):
        pts = [(e["year"], fn(e["slug"])) for e in season_list]
        vals = [p[1] for p in pts]
        return pts[0], pts[-1], max(pts, key=lambda p: p[1]), min(pts, key=lambda p: p[1])
    for key, fn, lst in [("goldnocs", gold_nocs, sm_t), ("top1gold", top_gold, sm_t), ("median", median, sm_t),
                         ("gini", gini, sm_t), ("winrate", win_rate, sm_t), ("mpev", med_per_ev, sm_t),
                         ("apev", ath_per_ev, sm_t), ("goldnocsW", gold_nocs, wn_t), ("giniW", gini, wn_t),
                         ("winrateW", win_rate, wn_t), ("mpevW", med_per_ev, wn_t), ("apevW", ath_per_ev, wn_t)]:
        f, l, hi, lo = ends(lst, fn)
        E[key + "_first"] = f[1]; E[key + "_last"] = l[1]
        E[key + "_chg"] = l[1] - f[1]; E[key + "_peak"] = hi[1]; E[key + "_trough"] = lo[1]
    for n in (3, 5, 10):
        f, l = sm_t[0], sm_t[-1]
        if "top%d_first" % n in ():
            pass
        E["top%d_first" % n] = top_share(f["slug"], n)
        E["top%d_last" % n] = top_share(l["slug"], n)
        E["top%d_chg" % n] = top_share(l["slug"], n) - top_share(f["slug"], n)
    E["hhi_first"] = hhi(sm_t[0]["slug"]); E["hhi_last"] = hhi(sm_t[-1]["slug"])
    E["hhi_chg"] = E["hhi_last"] - E["hhi_first"]
    E["nocs_S_first"] = nocs(sm_t[0]["slug"]); E["nocs_S_last"] = nocs(sm_t[-1]["slug"])
    E["nocs_W_first"] = nocs(wn_t[0]["slug"]); E["nocs_W_last"] = nocs(wn_t[-1]["slug"])
    E["nocs_S_chg"] = E["nocs_S_last"] - E["nocs_S_first"]
    E["nocs_W_chg"] = E["nocs_W_last"] - E["nocs_W_first"]
    diff = 0
    for e in sm_t:
        if official(e["slug"])[0] != sorted(by[e["slug"]], key=lambda x: (-x["t"], -x["g"]))[0]["noc"]:
            diff += 1
    E["leader_diff"] = diff
    E["single_n"] = sum(1 for x in by[p24] if x["t"] == 1)
    best_row = max(((x["t"], x["noc"], s) for s in by for x in by[s]))
    E["max_haul"] = best_row[0]
    alltime = {}
    for r in rows:
        alltime[r["noc"]] = alltime.get(r["noc"], 0) + r["t"]
    at = sorted(alltime.items(), key=lambda kv: -kv[1])
    E["alltime_top"] = at[0][0]; E["alltime_10"] = at[9][0]; E["alltime_egy"] = alltime.get("EGY", 0)
    E["cov_total"] = len(eds); E["cov_tables"] = len(by)
    E["cov_ath"] = sum(1 for e in eds if e["ath"]); E["cov_med"] = sum(1 for e in eds if e["med"])
    audit = [(e["slug"], tot(e["slug"]), e["med"]) for e in eds if e["med"] and e["slug"] in by]
    E["audit_n"] = len(audit); E["audit_ok"] = sum(1 for a in audit if a[1] == a[2])
    E["audit_max"] = max(abs(a[1] - a[2]) for a in audit)
    E["s_games_n"] = len(summer)
    E["ev_S_first"] = summer[0]["ev"]; E["ev_S_last"] = summer[-1]["ev"]
    E["ev_S_chg"] = summer[-1]["ev"] - summer[0]["ev"]
    E["ev_S_slope"] = linfit([(e["year"], e["ev"]) for e in sm_t if e["ev"]])["b"]
    E["ev_W_first"] = winter[0]["ev"]; E["ev_W_last"] = winter[-1]["ev"]
    E["ev_W_chg"] = winter[-1]["ev"] - winter[0]["ev"]
    E["ev_W_slope"] = linfit([(e["year"], e["ev"]) for e in winter if e["ev"]])["b"]
    for key, fld in (("ath_S", "ath"), ("ath_W", "ath")):
        lst = sm_t if key.endswith("S") else wn_t
        pts = [(e["year"], e[fld]) for e in lst if e[fld]]
        E[key + "_first"] = pts[0][1]; E[key + "_last"] = pts[-1][1]
        E[key + "_chg"] = pts[-1][1] - pts[0][1]; E[key + "_slope"] = linfit(pts)["b"]
    E["med_stat_A_first"] = audit[0][1]; E["med_stat_A_last"] = audit[-1][1]
    E["med_stat_A_chg"] = audit[-1][1] - audit[0][1]
    medfit = linfit([(e["year"], e["med"]) for e in eds if e["med"] and e["slug"] in by])
    E["med_stat_A_slope"] = medfit["b"]
    # alternative ranking
    total_chg, games_chg, worst = 0, 0, (0, 0)
    for e in sm_t:
        o, p = official(e["slug"])[:10], points(e["slug"])[:10]
        d = sum(1 for i in range(10) if o[i] != p[i])
        total_chg += d; games_chg += 1
        if d > worst[0]:
            worst = (d, e["year"])
    E["pts_games"] = games_chg; E["pts_total"] = total_chg; E["pts_worst"] = worst[0]
    o24, p24o = official(p24), points(p24)
    mover = max(((o24.index(c) - p24o.index(c), c, o24.index(c) + 1, p24o.index(c) + 1)
                 for c in o24[:20] if c in p24o), key=lambda z: z[0])
    E["pts_mover"] = mover[1]; E["pts_mover_g"] = mover[0]
    # correlation and turnover
    pairs = [(teams(e["slug"]), nocs(e["slug"])) for e in eds if e["slug"] in by and teams(e["slug"])]
    E["corr_teams"] = corr(pairs); E["corr_n"] = len(pairs)
    E["corr_slope"] = linfit(pairs)["b"]
    E["corr_last"] = "%d / %d" % (pairs[-1][1], pairs[-1][0])
    last_change, worst_churn = None, (0, 0)
    for i in range(1, len(sm_t)):
        a = {x["noc"] for x in by[sm_t[i - 1]["slug"]]}
        b = {x["noc"] for x in by[sm_t[i]["slug"]]}
        rec = (len(b - a), len(a - b), len(a & b), len(a & b) + len(b - a) + len(a - b), sm_t[i]["year"])
        last_change = rec
        if rec[3] > worst_churn[1]:
            worst_churn = (rec[4], rec[3])
    E.update({"persist_new": last_change[0], "persist_drop": last_change[1],
              "persist_kept": last_change[2], "persist_worst": worst_churn[1]})
    # ---------------- section 3: seasons ----------------
    sset = {x["noc"] for e in sm_t for x in by[e["slug"]]}
    wset = {x["noc"] for e in wn_t for x in by[e["slug"]]}
    both = len(sset & wset)
    E.update({"xover_s": len(sset), "xover_w": len(wset), "xover_both": both,
              "xover_onlyw": len(wset) - both, "xover_pct": 100.0 * both / len(wset)})
    wa, wb = wn_t[0], wn_t[-1]
    E.update({"winter_nocs": "%d → %d" % (nocs(wa["slug"]), nocs(wb["slug"])),
              "winter_medals": "%d → %d" % (tot(wa["slug"]), tot(wb["slug"])),
              "winter_mult": tot(wb["slug"]) / tot(wa["slug"]),
              "summer_mult": tot(sm_t[-1]["slug"]) / tot(sm_t[0]["slug"])})
    def delsize(slug): return ed[slug]["ath"] / ed[slug]["teams"]
    E.update({"delsize_s0": delsize(sm_t[0]["slug"]), "delsize_s1": delsize(sm_t[-1]["slug"]),
              "delsize_w0": delsize(wn_t[0]["slug"]), "delsize_w1": delsize(wn_t[-1]["slug"]),
              "delsize_ratio": 100.0 * delsize(wn_t[-1]["slug"]) / delsize(sm_t[-1]["slug"])})
    # ---------------- section 4: records ----------------
    per = {}
    for e in sm_t:
        for x in by[e["slug"]]:
            per.setdefault(x["noc"], {})[e["year"]] = x["t"]
    best_run, holders, start = 1, [], None
    for c, d in per.items():
        ys = sorted(d)
        run, mx, bs, bstart = 1, 1, ys[0], ys[0]
        for i in range(1, len(ys)):
            if ys[i] - ys[i - 1] == 4:
                run += 1
            else:
                run, bs = 1, ys[i]
            if run > mx:
                mx, bstart = run, bs
        if mx > best_run:
            best_run, holders, start = mx, [c], bstart
        elif mx == best_run:
            holders.append(c)
    E.update({"run_max": best_run, "run_holders": len(holders)})
    first = {}
    for e in eds:
        if e["slug"] in by:
            for x in by[e["slug"]]:
                if x["noc"] not in first or e["year"] < first[x["noc"]]:
                    first[x["noc"]] = e["year"]
    dc = {}
    for y in first.values():
        dc[(y // 10) * 10] = dc.get((y // 10) * 10, 0) + 1
    E.update({"dec_n": len(first), "dec_best": max(dc.values()),
              "dec_after90": sum(1 for y in first.values() if y >= 1990),
              "dec_after90pct": 100.0 * sum(1 for y in first.values() if y >= 1990) / len(first)})
    jumps, falls = [], []
    for c, d in per.items():
        ys = sorted(d)
        for i in range(1, len(ys)):
            if ys[i] - ys[i - 1] == 4:
                jumps.append((d[ys[i]] - d[ys[i - 1]], c, ys[i - 1], ys[i], d[ys[i - 1]], d[ys[i]]))
    jumps.sort()
    E.update({"bigfall": jumps[0][0], "bigfall_noc": jumps[0][1], "bigfall_a": jumps[0][4], "bigfall_b": jumps[0][5],
              "bigjump": jumps[-1][0], "bigjump_noc": jumps[-1][1], "bigjump_a": jumps[-1][4], "bigjump_b": jumps[-1][5]})
    nogold = sorted(((alltime[c], c, sum(r["s"] for r in rows if r["noc"] == c))
                     for c in alltime if sum(r["g"] for r in rows if r["noc"] == c) == 0), reverse=True)
    E.update({"nogold_t": nogold[0][0], "nogold_s": nogold[0][2], "nogold_n": len(nogold),
              "nogold_with": len([c for c in alltime if sum(r["g"] for r in rows if r["noc"] == c) > 0])})
    dens = sorted(((100.0 * sum(r["g"] for r in rows if r["noc"] == c) / alltime[c], c,
                    sum(r["g"] for r in rows if r["noc"] == c), alltime[c])
                   for c in alltime if alltime[c] >= 20), reverse=True)
    E.update({"goldens_top": dens[0][0], "goldens_low": dens[-1][0], "goldens_n": len(dens),
              "goldens_egy": 100.0 * eg_g / eg_t})
    mg = max(((x["g"], x["noc"], s) for s in by for x in by[s]))
    E.update({"maxgold": mg[0], "maxgold_noc": mg[1], "maxgold_tot": one(mg[2], mg[1])["t"],
              "maxgold_games": gold_total(mg[2])})
    cities = {}
    for e in eds:
        cities.setdefault(e["city"], []).append(e)
    rep = [c for c in cities if len(cities[c]) > 1]
    top_city = sorted(rep, key=lambda c: (-len(cities[c]), c))[0]
    both_seasons = [c for c in rep if len({e["season"] for e in cities[c]}) == 2]
    E.update({"hosts_n": len(rep), "hosts_top": len(cities[top_city]),
              "hosts_medals": sum(tot(e["slug"]) for e in cities[top_city] if e["slug"] in by),
              "hosts_both": len(both_seasons)})
    big = max(sm_t + wn_t, key=lambda e: nocs(e["slug"]))
    small = min(sm_t + wn_t, key=lambda e: nocs(e["slug"]))
    E.update({"bigtab": nocs(big["slug"]), "smalltab": nocs(small["slug"]),
              "tabs_gap": nocs(big["slug"]) - nocs(small["slug"]), "bigtab_medals": tot(big["slug"])})
    rmax = max(((x["t"], x["noc"], s) for s in by for x in by[s] if x["noc"] in FOCUS))
    eg_best = max(one(e["slug"], "EGY")["t"] for e in egy)
    E.update({"regmax": rmax[0], "regmax_egy": eg_best, "regmax_gap": rmax[0] - eg_best,
              "regmax_pct": 100.0 * eg_best / rmax[0]})
    # ---------------- section 5: projection ----------------
    pj = proj("EGY", 5, 2036)
    E.update({"proj_EGY_base": pj["base"], "proj_EGY_slope": pj["fit"]["b"],
              "proj_EGY_2028": max(0, pj["proj"][0][1]), "egy_r2": pj["fit"]["r2"],
              "egy_slope": pj["fit"]["b"], "egy_pts": pj["n"],
              "scen_base": max(0, pj["proj"][0][1]), "scen_plus": pj["base"] + 1,
              "scen_diff": abs(pj["base"] + 1 - max(0, pj["proj"][0][1]))})
    r30 = ranked(p24)[29]
    E.update({"need30": r30["t"], "need30_egy": one(p24, "EGY")["t"],
              "need30_gap": r30["t"] - one(p24, "EGY")["t"]})
    evfit = linfit([(e["year"], e["ev"]) for e in sm_t if e["ev"]])
    evall = linfit([(e["year"], e["ev"]) for e in summer if e["ev"]])
    medsum = linfit([(e["year"], e["med"]) for e in sm_t if e["med"]])
    E.update({"pev_last": sm_t[-1]["ev"], "pev_slope": evfit["b"],
              "pev_2028": evfit["a"] + evfit["b"] * 2028,
              "pmed_last": audit[-1][1], "pmed_slope": medsum["b"],
              "pmed_2028": medsum["a"] + medsum["b"] * 2028})
    nocs_pts = [(e["year"], nocs(e["slug"])) for e in sm_t]
    nf = linfit(nocs_pts)
    E.update({"pnocs_last": nocs_pts[-1][1], "pnocs_slope": nf["b"], "pnocs_2028": nf["a"] + nf["b"] * 2028})
    a3, a10 = proj("EGY", 3, 2028), proj("EGY", 10, 2028)
    E.update({"sens3": max(0, a3["proj"][0][1]), "sens10": max(0, a10["proj"][0][1]),
              "sensdiff": abs(max(0, a3["proj"][0][1]) - max(0, a10["proj"][0][1]))})
    t3, t10 = proj("TUR", 3, 2028), proj("TUR", 10, 2028)
    E.update({"tsens3": max(0, t3["proj"][0][1]), "tsens10": max(0, t10["proj"][0][1]),
              "tsensdiff": abs(max(0, t3["proj"][0][1]) - max(0, t10["proj"][0][1]))})
    E.update({"rev_base": eg_t, "rev_target": 60, "rev_games": 3,
              "rev_need": (60 - eg_t) / 3, "rev_cur": pj["fit"]["b"]})
    # the two-country race, default pair EGY / TUR
    tb = proj("TUR", 5, 2028)
    cross = None
    for y in range(max(pj["lastY"], tb["lastY"]), 2049, 4):
        va = pj["base"] + pj["fit"]["b"] * (y - pj["lastY"])
        vb = tb["base"] + tb["fit"]["b"] * (y - tb["lastY"])
        if va >= vb:
            cross = y
            break
    E.update({"race_egy": pj["base"], "race_tur": tb["base"],
              "race_egy_slope": pj["fit"]["b"] * 4, "race_tur_slope": tb["fit"]["b"] * 4,
              "race_meet": cross if cross else "none"})
    E["path_last"] = sm_t[-1]["ath"]
    athfit = linfit([(e["year"], e["ath"]) for e in sm_t if e["ath"]])
    E["path_slope"] = athfit["b"]
    E["path_2028"] = athfit["a"] + athfit["b"] * 2028
    # ---------------- simulations on screen ----------------
    E.update({"sim.slope": pj["fit"]["b"], "sim.r2": pj["fit"]["r2"], "sim.base": pj["base"], "sim.p1": max(0, pj["proj"][0][1])})
    games = (2028 - pj["lastY"]) // 4
    E.update({"sim2.target": 10, "sim2.base": pj["base"], "sim2.games": games,
              "sim2.need": (10 - pj["base"]) / games, "sim2.cur": pj["fit"]["b"],
              "sim2.gap": (10 - pj["base"]) / games - pj["fit"]["b"]})
    E.update({"sim3.a_now": pj["base"], "sim3.b_now": tb["base"], "sim3.a_slope": pj["fit"]["b"] * 4,
              "sim3.b_slope": tb["fit"]["b"] * 4, "sim3.cross": cross if cross else "none"})
    sh = [share(e["slug"], "EGY") for e in sm_t[-5:]]
    mean_share = sum(sh) / len(sh)
    mpe = tot(sm_t[-1]["slug"]) / sm_t[-1]["ev"]
    E.update({"sim4.share": mean_share, "sim4.mpe": mpe, "sim4.events": evall["a"] + evall["b"] * 2028,
              "sim4.gamesmedals": (evall["a"] + evall["b"] * 2028) * mpe,
              "sim4.proj": mean_share * (evall["a"] + evall["b"] * 2028) * mpe / 100.0,
              "sim4.need": 100.0 * 10 / ((evall["a"] + evall["b"] * 2028) * mpe)})
    span = 2028 - pj["lastY"]
    E.update({"sim5.s1": max(0, pj["base"]), "sim5.s2": max(0, pj["base"] + pj["fit"]["b"] * span),
              "sim5.s3": max(0, pj["base"] + (pj["fit"]["b"] + 1) * span),
              "sim5.s4": max(0, pj["base"] + (pj["fit"]["b"] + 2) * span)})
    # ---------------- audits ----------------
    allrows = [x for s in by for x in by[s]]
    E.update({"aud_rows": len(allrows), "aud_rowpub": sum(1 for x in allrows if x["pub"] is not None),
              "aud_rowdiff": sum(1 for x in allrows if x["pub"] is not None and x["pub"] != x["t"]),
              "aud_tables": len(by), "aud_all": len(eds)})
    host_n = sum(1 for e in eds if e["slug"] in by and e["host"])
    E.update({"aud_host_n": host_n,
              "aud_host_miss": sum(1 for e in eds if e["slug"] in by and e["host"]
                                   and not any(x["noc"] == e["host"] for x in by[e["slug"]])),
              "aud_host_none": sum(1 for e in eds if e["slug"] in by and not e["host"])})
    E.update({"aud_tbl_n": len(by), "aud_tot_n": sum(1 for e in eds if e["med"]),
              "aud_tot_missing": len(by) - sum(1 for e in eds if e["med"] and e["slug"] in by)})
    short, worst_gap = 0, (0, 0)
    for e in eds:
        if e["slug"] not in by:
            continue
        g = gold_total(e["slug"]); bb = sum(x["b"] for x in by[e["slug"]])
        if g - bb > 0:
            short += 1
            if g - bb > worst_gap[0]:
                worst_gap = (g - bb, e["year"])
    E.update({"aud_bz_n": len(by), "aud_bz_short": short, "aud_bz_gap": worst_gap[0]})
    E.update({"aud_nohost": sum(1 for e in eds if e["slug"] in by and not e["host"])})
    cmp_host = 0
    for i, e in enumerate(eds):
        if not e["host"] or e["slug"] not in by:
            continue
        prev = None
        for j in range(i - 1, -1, -1):
            if eds[j]["season"] == e["season"] and eds[j]["slug"] in by:
                prev = eds[j]
                break
        if prev and one(e["slug"], e["host"]):
            cmp_host += 1
    E["aud_hostcmp"] = cmp_host
    tp = [(teams(e["slug"]), nocs(e["slug"])) for e in eds if e["slug"] in by and teams(e["slug"])]
    E.update({"aud_teams_n": len(tp), "aud_teams_bad": sum(1 for a, b in tp if b > a),
              "aud_teams_min": 100.0 * min(b / a for a, b in tp)})
    E.update({"aud_cov_all": len(eds), "aud_cov_tables": len(by),
              "aud_cov_ath": sum(1 for e in eds if e["ath"]), "aud_cov_ev": sum(1 for e in eds if e["ev"])})
    dup = 0
    for s in by:
        seen = set()
        for x in by[s]:
            if x["noc"] in seen:
                dup += 1
            seen.add(x["noc"])
    E.update({"aud_dup_rows": len(allrows), "aud_dup_n": dup,
              "aud_unknown": len({x["noc"] for x in allrows} - {x["noc"] for x in rows}),
              "aud_codes": len({x["noc"] for x in allrows})})
    E.update({"aud_app_n": len(FOCUS), "aud_app_ok": sum(1 for c in FOCUS if any(x["noc"] == c for x in allrows)),
              "aud_app_miss": sum(1 for c in FOCUS if not any(x["noc"] == c for x in allrows)),
              "aud_app_named": len(FOCUS)})
    # ---------------- compare ----------------
    page = json.load(open(FIG, encoding="utf-8"))
    ok = bad = missing = 0
    lines = []
    for k, v in E.items():
        if k not in page:
            missing += 1
            lines.append("MISSING  %-20s page has no such figure" % k)
            continue
        pv = num(page[k])
        if isinstance(v, str) or isinstance(pv, str):
            if str(pv) == str(v) or (str(v) == "none" and str(pv) in ("no crossing", "لا تقاطع")):
                good = True
            else:
                good = False
        elif "." not in str(page[k]).replace(",", "") and abs(float(v)) < 1e6:
            good = round(float(v)) == round(float(pv))
        else:
            good = abs(float(pv) - float(v)) <= max(0.05, abs(float(v)) * 0.005)
        if good:
            ok += 1
        else:
            bad += 1
            lines.append("FAIL     %-20s page=%-14s recomputed=%s" % (k, page[k], v))
    for l in lines:
        print(l)
    print("\nchecked %d figures: %d match, %d differ, %d absent" % (len(E), ok, bad, missing))
    print("max |audit diff| = %d medals across %d Games with a published total" % (E["audit_max"], E["audit_n"]))
    extra = len([k for k in page if k not in E])
    print("%d figures on the page are outside this check's scope" % extra)
    return 0 if bad == 0 and missing == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
