const Statement = (() => {
  const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (y, m, d) => {
    y = +y;
    m = +m;
    d = +d;
    if (y < 100) y += 2e3;
    const t = new Date(y, m - 1, d);
    return y > 1990 && y < 2100 && t.getMonth() === m - 1 && t.getDate() === d ? `${y}-${pad(m)}-${pad(d)}` : null;
  };
  function dateAt(s, mdy, year) {
    let m, r;
    const M = "(jan|feb|mar|apr|may|jun|jul|aug|sept|sep|oct|nov|dec)[a-z]*";
    const hit = (d, m2) => d && { date: d, len: m2[0].length };
    if (m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})(?!\d)/.exec(s)) return hit(iso(m[1], m[2], m[3]), m);
    if (m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4}|\d{2})(?!\d)/.exec(s)) {
      r = mdy ? iso(m[3], m[1], m[2]) : iso(m[3], m[2], m[1]);
      return hit(r, m);
    }
    if (m = new RegExp("^(\\d{1,2})(?:st|nd|rd|th)?[-\\/. ,]*" + M + "[-\\/. ,]*(\\d{4}|\\d{2})(?![\\d,.])", "i").exec(s)) return hit(iso(m[3], MON[m[2].toLowerCase()], m[1]), m);
    if (m = new RegExp("^(\\d{4})[-\\/. ]+" + M + "[-\\/. ]+(\\d{1,2})(?!\\d)", "i").exec(s)) return hit(iso(m[1], MON[m[2].toLowerCase()], m[3]), m);
    if (m = new RegExp("^" + M + "[-. ]+(\\d{1,2})(?:st|nd|rd|th)?[, ]+(\\d{4})(?!\\d)", "i").exec(s)) return hit(iso(m[3], MON[m[1].toLowerCase()], m[2]), m);
    if (year && (m = new RegExp("^(\\d{1,2})[- ]" + M + "[- ]?(?=\\s|$)", "i").exec(s))) return hit(iso(year, MON[m[2].toLowerCase()], m[1]), m);
    return null;
  }
  function money(s) {
    const m = /^([^\d\s]{0,4}\s?[-+(]?)(\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|\d+\.\d{2})(\)?\s?-?)\s*(CR|DR)?\.?$/i.exec(s.trim());
    if (!m) return null;
    const v = Math.round(parseFloat(m[2].replace(/,/g, "")) * 100) / 100;
    const neg = /[-(−–]/.test(m[1]) || /-/.test(m[3]) || /dr/i.test(m[4] || "");
    const pos = /\+/.test(m[1]) || /cr/i.test(m[4] || "");
    return { v, sign: neg ? -1 : pos ? 1 : 0 };
  }
  function toLines(items) {
    const bits = [];
    for (const it of items) {
      if (!it.s.trim()) continue;
      const per = it.w / Math.max(1, it.s.length), re = /\S+(?: \S+)*/g;
      let m;
      while (m = re.exec(it.s)) bits.push({ s: m[0], x: it.x + m.index * per, w: m[0].length * per, y: it.y, h: it.h || 8 });
    }
    bits.sort((a, b) => a.y - b.y || a.x - b.x);
    const lines = [];
    for (const b of bits) {
      const l = lines[lines.length - 1];
      if (l && Math.abs(b.y - l.y) <= Math.max(2, b.h * 0.35)) l.raw.push(b);
      else lines.push({ y: b.y, h: b.h, raw: [b] });
    }
    for (const l of lines) {
      l.raw.sort((a, b) => a.x - b.x);
      l.cells = [];
      for (const b of l.raw) {
        const p = l.cells[l.cells.length - 1];
        const gap = p ? b.x - (p.x + p.w) : 99;
        if (p && gap < b.h * 0.5 && !(money(p.s) || money(b.s) && gap > b.h * 0.15)) {
          p.s += (gap > b.h * 0.12 ? " " : "") + b.s;
          p.w = b.x + b.w - p.x;
        } else l.cells.push({ s: b.s, x: b.x, w: b.w });
      }
      l.text = l.cells.map((c) => c.s).join(" ");
    }
    return lines;
  }
  function headerOf(cells) {
    const words = [];
    for (const c of cells) {
      const per = c.w / Math.max(1, c.s.length), re = /\S+/g;
      let m;
      while (m = re.exec(c.s)) words.push({ t: m[0].toLowerCase().replace(/\((₦|n|ngn|naira)\)/g, "").replace(/[^a-z\/]/g, ""), x: c.x + m.index * per, w: m[0].length * per });
    }
    words.sort((a, b) => a.x - b.x);
    const col = {};
    const put = (k, w) => {
      if (!col[k]) col[k] = { x0: w.x, x1: w.x + w.w };
    };
    words.forEach((w, i) => {
      const prev = words[i - 1] && words[i - 1].t, t = w.t, mny = /^(money|paid|pay|amount|cash)$/.test(prev || "");
      if (/debit.*credit|credit.*debit|^dr\/cr$|^cr\/dr$/.test(t)) put("amt", w);
      else if (/^(debits?|withdrawals?|withdrawn|dr|outflow|spent)$/.test(t) || t === "out" && mny) put("out", w);
      else if (/^(credits?|deposits?|lodge?ments?|cr|inflow)$/.test(t) || t === "in" && mny) put("in", w);
      else if (t === "balance") put("bal", w);
      else if (/^amount/.test(t)) put("amt", w);
      else if (/^(date|datetime|date\/time)$/.test(t)) put("date", w);
      else if (t === "channel") put("chn", w);
      else if (/^(reference|ref|id)$/.test(t) && /^(transaction|trans|trx|txn|payment|session)$/.test(prev || "")) put("ref", { x: words[i - 1].x, w: w.x + w.w - words[i - 1].x });
      else if (/^(description|narration|details?|remarks?|particulars?|narrative|transactiondetails)$/.test(t)) put("desc", w);
    });
    if (col.out || col.in) delete col.amt;
    return col.date && (col.out || col.in || col.amt) && Object.keys(col).filter((k) => k !== "chn" && k !== "ref").length >= 3 ? col : null;
  }
  const NOISE = /^(page\b|\d+ of \d+|generated|printed|account (name|number|no)|opening balance|closing balance|total\b|statement (of|period)|branch\b|disclaimer|for (enquir|complain)|this is (a|an) (computer|system))/i;
  const aside = (c, s, col) => !!col && !!col.desc && (!!col.chn && c.x > col.chn.x0 - 22 && c.x > col.desc.x1 && /^(e-?channel|mobile|app|web|pos|ussd|atm|branch|internet|online|others?|bank)$/i.test(s) || !!col.ref && c.x > col.ref.x0 - 26 && c.x > col.desc.x1 && /^[a-z0-9*\/_-]{3,}$/i.test(s) && /\d/.test(s));
  function holderOf(lines) {
    const ok = (t) => {
      t = (t || "").replace(/^[\s:.-]+/, "").trim();
      return /^[a-z][a-z .,'&-]{3,60}$/i.test(t) && t.split(/\s+/).length >= 2 && t.split(/\s+/).length <= 7 && !/\b(account|number|statement|balance|currency|period|type|phone|date|total|address|branch|wallet|opening|closing|summary|print|money|bank|debit|credit)\b/i.test(t) ? t : "";
    };
    for (let i = 0; i < Math.min(lines.length, 45); i++) {
      const L = lines[i], k = L.cells.findIndex((c2) => /^((account|customer|wallet|business|a\/c|acct) ?(holder'?s? )?(name|holder|title)|name)\b/i.test(c2.s));
      if (k < 0) continue;
      const c = L.cells[k], own = ok(c.s.replace(/^((account|customer|wallet|business|a\/c|acct) ?(holder'?s? )?(name|holder|title)|name)\b/i, ""));
      if (own) return own;
      const next = L.cells[k + 1] && ok(L.cells[k + 1].s);
      if (next) return next;
      for (const M of lines.slice(i + 1, i + 3)) {
        const u = M.cells.find((z) => Math.abs(z.x - c.x) < 18), v = u && ok(u.s);
        if (v) return v;
      }
    }
    return "";
  }
  const tidy = (x) => x.replace(/\b\d{15,}\b/g, " ").replace(/(^|\s)(e-channel|mobile)(?=\s|$)(?! (data|recharge|top))/gi, " ").replace(/(^|\s)\d{4,7}(?=\s|$)/g, " ").replace(/\s(?=[a-z0-9]*[a-z])(?=(?:[a-z]*\d){5})[a-z0-9]{11,}$/i, " ").replace(/\s+/g, " ").trim();
  const KIND = (t) => /debit.*credit|credit.*debit|dr ?\/ ?cr|cr ?\/ ?dr/.test(t) ? "amt" : /balance/.test(t) ? "bal" : /debit|withdraw|money out|pay ?-?out|paid out|outflow|^dr\b/.test(t) ? "out" : /credit|deposit|lodge?ment|money in|pay ?-?in\b|paid in|inflow|^cr\b/.test(t) ? "in" : /^(transaction )?amount/.test(t) ? "amt" : /val(ue)?\.? ?date/.test(t) ? "val" : /date|^time$/.test(t) ? "date" : /to ?\/ ?from|from ?\/ ?to|beneficiary|counter ?party|recipient|sender|payee/.test(t) ? "cp" : /descr|narra|detail|remark|particular/.test(t) ? "desc" : /ref|cheque|chq|session|transaction id|trans\.? id|instrument|^(s\/?n|no|id)\.?$/.test(t) ? "ref" : /channel|branch|status|category|^type|transaction type|mode/.test(t) ? "etc" : "";
  function wordsOf(items) {
    const w = [];
    let id = 0;
    for (const it of items) {
      id++;
      if (!it.s.trim()) continue;
      const per = it.w / Math.max(1, it.s.length), re = /\S+/g;
      let m;
      while (m = re.exec(it.s)) w.push({ s: m[0], x: it.x + m.index * per, w: m[0].length * per, y: it.y, h: it.h || 8, id });
    }
    w.sort((a, b) => a.y - b.y || a.x - b.x);
    const L = [];
    for (const q of w) {
      const l = L[L.length - 1];
      if (l && Math.abs(q.y - l.y) <= Math.max(1.6, q.h * 0.3)) l.w.push(q);
      else L.push({ y: q.y, h: q.h, w: [q] });
    }
    L.forEach((l) => l.w.sort((a, b) => a.x - b.x));
    return L;
  }
  function gridHead(L, i) {
    let best = null;
    for (let n = 1; n <= 4 && i + n <= L.length; n++) {
      const g = L.slice(i, i + n);
      if (n > 1 && g[n - 1].y - g[n - 2].y > g[n - 1].h * 1.9) break;
      if (g[n - 1].w.some((w) => money(w.s) || dateAt(w.s, false))) break;
      const C = [];
      for (const l of g) {
        let cur = null;
        for (const w of l.w) {
          if (cur && w.x - cur.b < w.h * (w.id === cur.id ? 1.3 : 0.45)) {
            cur.t += " " + w.s;
            cur.b = w.x + w.w;
          } else {
            cur = { t: w.s, a: w.x, b: w.x + w.w, y: l.y, id: w.id };
            C.push(cur);
          }
        }
      }
      const col = [];
      for (const c of C) {
        const hit = col.filter((k) => c.a < k.b + 1 && c.b > k.a - 1);
        if (hit.length) {
          const k = hit[0];
          k.t += " " + c.t;
          k.a = Math.min(k.a, c.a);
          k.b = Math.max(k.b, c.b);
          for (const z of hit.slice(1)) {
            k.t += " " + z.t;
            k.a = Math.min(k.a, z.a);
            k.b = Math.max(k.b, z.b);
            col.splice(col.indexOf(z), 1);
          }
        } else col.push({ ...c });
      }
      col.sort((a, b) => a.a - b.a);
      col.forEach((c) => {
        c.k = KIND(c.t.toLowerCase().replace(/\((₦|n|ngn|naira)\)|₦/g, "").replace(/\s+/g, " ").trim());
      });
      const has = (k) => col.some((c) => c.k === k), sc = col.filter((c) => c.k).length - col.filter((c) => !c.k).length * 0.5;
      if ((has("date") || has("val")) && (has("out") || has("in") || has("amt")) && (has("desc") || has("cp") || has("ref")) && col.length >= 4 && col.length < 13 && (!best || sc > best.sc)) best = { sc, col, n };
    }
    return best;
  }
  function grid(pages, mdy0) {
    const P = pages.map(wordsOf);
    let col = null, miss = 0, top = null, last = null;
    const out = [];
    let a = 0, b = 0;
    P.flat().forEach((l) => l.w.forEach((w) => {
      const m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.]\d{2,4}/.exec(w.s);
      if (m) {
        if (+m[1] > 12) a++;
        if (+m[2] > 12) b++;
      }
    }));
    const mdy = b > 0 && a === 0 || !!mdy0;
    for (const L of P) {
      let s = 0;
      for (let i = 0; i < L.length; i++) {
        const h = gridHead(L, i);
        if (h) {
          let q = h;
          for (let j = i + 1; j < Math.min(i + 3, L.length); j++) {
            const z = gridHead(L, j);
            if (z && z.sc > q.sc) {
              q = z;
              i = j;
            }
          }
          if (top == null) top = L[i].y;
          col = q.col;
          s = i + q.n;
          break;
        }
      }
      if (!col) continue;
      const body = L.slice(s), W = body.flatMap((l) => l.w);
      if (!W.length) continue;
      for (const l of body) {
        l.g = [];
        for (const w of l.w) {
          const p = l.g[l.g.length - 1];
          if (p && w.x - p.b < w.h * (w.id === p.id ? 1.3 : 0.36) && !(w.id !== p.id && (money(p.t) || money(w.s)))) {
            p.t += (w.x - p.b > w.h * 0.1 ? " " : "") + w.s;
            p.b = w.x + w.w;
          } else l.g.push({ t: w.s, a: w.x, b: w.x + w.w, id: w.id, h: w.h });
          l.g[l.g.length - 1].id = w.id;
        }
        l.g = l.g.filter((q) => !/^[-–—]+$/.test(q.t));
      }
      const num = (c) => ["out", "in", "amt", "bal"].includes(c.k), N = col.map((c, k) => k).filter((k) => num(col[k])), TX = col.map((c, k) => k).filter((k) => !num(col[k])), segs = body.flatMap((l) => l.g), first = Math.min(...N.map((k) => col[k].a));
      let band = [];
      for (const q of segs.filter((q2) => money(q2.t)).sort((x, y) => x.a - y.a)) {
        const c = band.find((c2) => q.a < c2.b && q.b > c2.a);
        if (c) {
          c.a = Math.min(c.a, q.a);
          c.b = Math.max(c.b, q.b);
          c.n++;
        } else band.push({ a: q.a, b: q.b, n: 1 });
      }
      const far = (c, k) => Math.min(Math.abs(c.a - col[k].a), Math.abs(c.b - col[k].b), Math.abs((c.a + c.b - col[k].a - col[k].b) / 2));
      while (band.length > N.length) {
        const w = band.map((c) => [c, Math.min(...N.map((k) => far(c, k)))]).sort((x, y) => y[1] - x[1])[0][0];
        band = band.filter((c) => c !== w);
      }
      band.sort((x, y) => x.a - y.a);
      const picks = (n, m, o = 0) => m === 0 ? [[]] : o > n - m ? [] : [...picks(n, m - 1, o + 1).map((r) => [o, ...r]), ...picks(n, m, o + 1)], score = (r) => r.reduce((t, k, z) => t + far(band[z], N[k]), 0);
      if (band.length < N.length && last && last.length === N.length) {
        band.forEach((c) => {
          const z = last.map((q, n) => [n, Math.min(Math.abs(q.a - c.a), Math.abs(q.b - c.b))]).sort((x, y) => x[1] - y[1])[0];
          c.k = N[z[0]];
        });
      } else {
        const best = picks(N.length, band.length).sort((x, y) => score(x) - score(y))[0] || [];
        band.forEach((c, z) => {
          c.k = N[best[z]];
        });
        if (band.length === N.length) last = band.map((c) => ({ ...c }));
      }
      const my = body.filter((l) => l.g.some((q) => money(q.t))).map((l) => l.y), words = body.filter((l) => my.some((y) => Math.abs(y - l.y) < l.h * 3.6) && !/^(page \d|\d+ of \d+)|computer generated/i.test(l.g.map((q) => q.t).join(" "))).flatMap((l) => l.g).filter((q) => !money(q.t)), X = Math.ceil(Math.max(...segs.map((q) => q.b), ...col.map((c) => c.b))) + 2, cov = new Array(X + 2).fill(0);
      for (const q of words) for (let x = Math.max(0, Math.floor(q.a)); x <= Math.ceil(q.b); x++) cov[x]++;
      const cut = [];
      for (let k = 0; k + 1 < TX.length; k++) {
        const A = col[TX[k]], B = col[TX[k + 1]], lo = Math.floor(A.a + 4), hi = Math.max(lo + 1, Math.ceil(B.a + 1));
        let mn = 1e9;
        for (let x = lo; x <= hi; x++) mn = Math.min(mn, cov[x]);
        const run = [];
        let c = null;
        for (let x = lo; x <= hi + 1; x++) {
          if (x <= hi && cov[x] <= mn) {
            if (!c) run.push(c = [x, x]);
            c[1] = x;
          } else c = null;
        }
        const wide = run.filter((z2) => z2[1] - z2[0] >= 2), z = wide[0] || run[0];
        cut.push(z ? Math.max(z[0] + 0.5, Math.min(z[1], z[0] + 3)) : (A.b + B.a) / 2);
      }
      const at = (q) => {
        if (money(q.t)) {
          const c = band.find((c2) => q.a < c2.b && q.b > c2.a);
          if (c) return c.k;
        }
        const x = q.a + Math.min((q.b - q.a) / 2, 2);
        let k = 0;
        while (k < cut.length && x > cut[k]) k++;
        return TX[k];
      };
      const an = [];
      for (const l of body) {
        const v = {};
        let any = 0;
        for (const q of l.g) {
          const c = col[at(q)];
          if (!num(c)) continue;
          const m = money(q.t);
          if (m) {
            v[c.k] = m;
            any = 1;
          }
        }
        if (!any) continue;
        const p = an[an.length - 1];
        if (p && l.y - p.y < l.h * 0.6) Object.assign(p.v, v);
        else an.push({ y: l.y, h: l.h, v });
      }
      if (!an.length) continue;
      const ys = body.map((l) => l.y);
      const edge = (u, v) => {
        const q = ys.filter((y) => y >= u - 0.01 && y <= v + 0.01);
        let g = 0, m = (u + v) / 2;
        for (let i = 1; i < q.length; i++) if (q[i] - q[i - 1] > g + 0.3) {
          g = q[i] - q[i - 1];
          m = (q[i] + q[i - 1]) / 2;
        }
        return m;
      };
      const E = [-1e9];
      for (let i = 0; i + 1 < an.length; i++) E.push(edge(an[i].y, an[i + 1].y));
      {
        let z = an[an.length - 1].y;
        for (const y of ys) if (y > z && y - z < an[an.length - 1].h * 1.75) z = y;
        E.push(z + 1);
      }
      {
        let z = an[0].y;
        for (const y of [...ys].reverse()) if (y < z && z - y < an[0].h * 1.75) z = y;
        E[0] = z - 1;
      }
      an.forEach((r, i) => {
        var _a, _b;
        const T = col.map(() => []), raw = [];
        for (const l of body) if (l.y > E[i] && l.y < E[i + 1]) {
          const seg = {};
          for (const q of l.g) ((_b = seg[_a = at(q)]) != null ? _b : seg[_a] = []).push(q.t);
          for (const k in seg) T[k].push(seg[k].join(" "));
        }
        const get = (k) => col.map((c, n) => c.k === k ? T[n].join(" ").replace(/\s+/g, " ").trim() : "").filter(Boolean).join(" "), day = (k) => {
          const n = col.findIndex((c) => c.k === k);
          if (n < 0) return null;
          const t = T[n], j = t.join(" "), f = (q) => dateAt(q.replace(/^\d{1,4}\s+(?=\d{1,2}[-\/])/, ""), mdy);
          const tight = t.reduce((m, z) => m + (/^\d{1,2}:\d/.test(z) ? " " : "") + z, "");
          return t.length > 1 && f(tight) || f(j) || f(t.join("")) || f(j.replace(/([-\/])\s+/g, "$1")) || f(t.slice(0, 2).join(" "));
        };
        const d = day("date") || day("val");
        if (!d) {
          if (get("desc") && (r.v.out || r.v.in || r.v.amt) && !/balance|total/i.test(get("desc"))) miss++;
          return;
        }
        const row = { d: d.date, o: 0, i: 0, b: null, g: 0 }, sg = (m) => m.sign < 0 ? -m.v : m.v;
        if (r.v.bal) row.b = sg(r.v.bal);
        if (r.v.out) row.o = r.v.out.v;
        if (r.v.in) row.i = r.v.in.v;
        if (r.v.amt) {
          const m = r.v.amt, dir = m.sign || (/\b(cr|credit)\b/i.test(get("etc")) ? 1 : /\b(dr|debit)\b/i.test(get("etc")) ? -1 : 0);
          row[dir > 0 ? "i" : "o"] = m.v;
          row.g = dir ? 0 : 1;
        }
        const de = get("desc"), cp = get("cp"), etc = get("etc"), ref = get("ref");
        let x = de;
        if (cp) {
          const q = cp.split("/").map((z) => z.trim()).filter(Boolean), acc = q.findIndex((z) => /^[\d*]{6,}$/.test(z));
          if (q.length > 1 && acc > 0 && /[a-z]/i.test(q[acc + 1] || "")) {
            row.who = q[0].replace(/\s*-\s*$/, "");
            row.wb = q[acc + 1];
            x = `Transfer ${row.i ? "from" : "to"} ${row.who} | ${row.wb}${de ? " | " + de : ""}`;
          } else {
            if (q.length === 1 && /^[a-z .'&-]{5,50}$/i.test(q[0]) && /transfer|inward|outward/i.test(etc + " " + de)) row.who = q[0];
            x = [cp, de].filter(Boolean).join(" | ");
          }
          if (/spend and save/i.test(etc + de)) {
            delete row.who;
            delete row.wb;
            x = "Spend and save to savings";
          }
        }
        row.x = (x || etc || ref || "No description").slice(0, 160);
        row.xr = [ref, etc, cp, de].filter(Boolean).join(" ").slice(0, 160);
        out.push(row);
      });
    }
    return { ...reconcile(out), missed: miss, col, top };
  }
  function ownerOf(pages, rows, top) {
    const L = toLines(pages[0] || []).filter((l) => top == null || l.y < top - 1), got = holderOf(L), bad = /\b(bank|plc|limited|ltd|statement|account|customer|currency|opening|closing|balance|total|street|str|road|rd|avenue|ave|close|crescent|estate|state|lagos|abuja|nigeria|plot|block|flat|house|area|branch|address|date|period|savings|current|page|summary|debit|credit|description|narration|individual|microfinance|generated)\b/i;
    const flip = (t) => /^[^,]+,\s*[^,]+$/.test(t) ? t.replace(/^([^,]+),\s*(.+)$/, "$2 $1") : t, words = (t) => t.toLowerCase().replace(/[^a-z ]/g, " ").split(/\s+/).filter((w) => w.length > 2);
    if (got) return flip(got);
    const c = [];
    for (const l of L.slice(0, 22)) for (const q of l.cells) {
      const t = q.s.replace(/^(customer|account)? ?statement( of account)?( for)?\s*/i, "").trim();
      if (/^[A-Z][A-Z .,'-]{5,48}$/.test(t) && !bad.test(t)) {
        const n = words(t).length;
        if (n >= 2 && n <= 5) c.push(t);
      }
    }
    if (!c.length) return "";
    const all = rows.map((r) => " " + words(r.xr || r.x).join(" ") + " "), hit = (t) => all.filter((z) => words(t).filter((w) => z.includes(" " + w + " ")).length >= 2).length;
    c.sort((x, y) => hit(y) - hit(x));
    return flip(c[0]);
  }
  function parse(pages) {
    const l = lineParse(pages), g = grid(pages, l.mdy), own = ownerOf(pages, g.rows.length ? g.rows : l.rows, g.top), bal = g.checked > 0;
    const use = g.rows.length && (g.ok > l.ok || g.rows.length > l.rows.length && g.ok >= l.ok || bal && g.ok >= l.ok && g.rows.length >= l.rows.length || g.col && g.col.some((c) => c.k === "cp") && g.rows.length >= l.rows.length), r = use ? g : l;
    if (use) {
      const M = {}, key = (q) => [q.d, q.o, q.i, q.b].join("|");
      l.rows.forEach((q) => {
        var _a, _b;
        return ((_b = M[_a = key(q)]) != null ? _b : M[_a] = []).push(q.xr);
      });
      g.rows.forEach((q) => {
        const z = M[key(q)];
        if (z && z.length) q.xr = z.shift();
      });
    }
    if (own) r.rows.forEach((q) => {
      q.hn = own;
    });
    return r;
  }
  function lineParse(pages) {
    const all = pages.map(toLines);
    const flat = all.flat();
    let a = 0, b = 0;
    for (const l of flat) for (const c of l.cells) {
      const m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.]\d{2,4}/.exec(c.s);
      if (m) {
        if (+m[1] > 12) a++;
        if (+m[2] > 12) b++;
      }
    }
    const mdy = b > 0 && a === 0 || a === 0 && flat.some((l) => /money in/i.test(l.text) && /money out/i.test(l.text) && /transaction id/i.test(l.text));
    const ym = /\b(20[1-4]\d)\b/.exec(flat.map((l) => l.text).join(" "));
    const year = ym ? +ym[1] : (/* @__PURE__ */ new Date()).getFullYear();
    const rows = [];
    let col = null, missed = 0;
    for (const lines of all) {
      const pageRows = [], loose = [];
      let started = !!col;
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i], nx = lines[i + 1];
        const noMoney = !l.cells.some((c) => money(c.s));
        if (noMoney) {
          let h = headerOf(l.cells), used = 0;
          if (nx && nx.y - l.y < l.h * 2.4 && !nx.cells.some((c) => money(c.s) || dateAt(c.s, mdy, year))) {
            const h2 = headerOf(l.cells.concat(nx.cells));
            if (h2 && (!h || Object.keys(h2).length > Object.keys(h).length)) {
              h = h2;
              used = 1;
            }
          }
          if (h) {
            col = h;
            started = true;
            i += used;
            loose.push({ cut: 1, y: l.y });
            continue;
          }
        }
        let di = -1, dt = null;
        for (let k = 0; k < Math.min(3, l.cells.length) && !dt; k++) {
          let s = l.cells[k].s;
          if (/^\d{1,2}[- ][a-z]{3}[- ]?$/i.test(s) && nx) {
            const y = nx.cells.find((c) => Math.abs(c.x - l.cells[k].x) < 6 && /^\d{2,4}$/.test(c.s));
            if (y) {
              dt = dateAt(s.replace(/[- ]$/, "") + "-" + y.s, mdy);
              if (dt) {
                y.used = 1;
                dt.len = s.length;
              }
            }
          }
          dt = dt || dateAt(s, mdy, year);
          if (!dt) {
            const m = /^(\d{1,4})\s+(?=\d|[a-z]{3})/i.exec(s);
            const d2 = m && dateAt(s.slice(m[0].length), mdy);
            if (d2) dt = { date: d2.date, len: d2.len + m[0].length };
          }
          if (dt) di = k;
        }
        const nums = l.cells.filter((c, k) => k !== di && money(c.s));
        if (dt && nums.length) {
          const row = { date: dt.date, y: l.y, h: l.h, desc: [], out: 0, in: 0, bal: null, dir: 0 };
          const words = [], tidyw = [];
          l.cells.forEach((c, k) => {
            if (nums.includes(c)) return;
            let s = k === di ? c.s.slice(dt.len).trim() : c.s;
            const d2 = dateAt(s, mdy);
            if (d2) s = s.slice(d2.len).trim();
            s = s.replace(/^\d{1,2}:\d{2}(:\d{2})?(\s?[ap]m)?/i, "").trim();
            if (/^(cr|dr|credit|debit)$/i.test(s)) {
              row.dir = /^c/i.test(s) ? 1 : -1;
              return;
            }
            if (k < di || /^(-+|–|0|nil)$/.test(s)) return;
            if (s) {
              words.push(s);
              if (!aside(c, s, col)) tidyw.push(s);
            }
          });
          row.desc.push({ y: l.y, s: words.join(" "), c: tidyw.join(" ") });
          const vals = nums.map((c) => ({ ...money(c.s), x0: c.x, x1: c.x + c.w }));
          if (col) {
            const keys = ["out", "in", "amt", "bal"].filter((k) => col[k]);
            const dist = (v, k) => Math.min(Math.abs(v.x1 - col[k].x1), Math.abs(v.x0 - col[k].x0), Math.abs((v.x0 + v.x1 - col[k].x0 - col[k].x1) / 2));
            for (const v of vals) {
              const k = keys.reduce((p, q) => dist(v, q) < dist(v, p) ? q : p);
              if (k === "bal") row.bal = v.sign < 0 ? -v.v : v.v;
              else if (k === "amt") {
                row.amt = v.v;
                if (v.sign) row.dir = v.sign;
              } else if (v.v) row[k] = v.v;
            }
          } else {
            const last = vals.length > 1 ? vals.pop() : null;
            if (last) row.bal = last.sign < 0 ? -last.v : last.v;
            const v = vals.find((v2) => v2.v) || vals[0];
            row.amt = v.v;
            if (v.sign) row.dir = v.sign;
          }
          if (row.amt) {
            row.guess = !row.dir;
            row[row.dir > 0 ? "in" : "out"] = row.amt;
          }
          rows.push(row);
          pageRows.push(row);
          started = true;
        } else {
          if (dt && !nums.length && l.cells.length > 1 && rows.length) missed++;
          if (started && l.cells.length < 6 && !NOISE.test(l.text)) loose.push({ y: l.y, h: l.h, cells: l.cells.filter((c) => !c.used) });
          else loose.push({ cut: 1, y: l.y });
        }
      }
      if (pageRows.length) {
        const okx = (c) => !money(c.s) && !/^\d{1,2}:\d{2}/.test(c.s) && !dateAt(c.s, mdy) && (!col || !col.desc || c.x > col.date.x1 - 4 || c.x >= col.desc.x0 - 40);
        const pre = loose.filter((l) => !l.cut && l.y < pageRows[0].y && pageRows[0].y - l.y < l.h * 2.6 && l.cells.some(okx));
        const centred = col && pre.length > 0;
        for (const l of loose) {
          if (l.cut) continue;
          const use = l.cells.filter(okx), s = use.map((c) => c.s).join(" ").trim(), cl = use.filter((c) => !aside(c, c.s.trim(), col)).map((c) => c.s).join(" ").trim();
          if (!s) continue;
          let r = null;
          if (centred) r = pageRows.reduce((p, q) => Math.abs(q.y - l.y) < Math.abs(p.y - l.y) ? q : p);
          else for (const q of pageRows) if (q.y < l.y) r = q;
          if (!r) continue;
          const near = Math.min(...r.desc.map((d) => Math.abs(d.y - l.y)), Math.abs(r.y - l.y));
          const walled = loose.some((c) => c.cut && c.y > Math.min(r.y, l.y) && c.y < Math.max(r.y, l.y));
          if (near < l.h * 2.6 && !walled) r.desc.push({ y: l.y, s, c: cl });
        }
      }
    }
    const hn = holderOf(all[0] || []), say = (r, k) => r.desc.sort((p, q) => p.y - q.y).map((d) => d[k]).filter(Boolean).join(" ").replace(/\s+/g, " ").trim().slice(0, 160);
    const out = rows.map((r) => ({ d: r.date, x: say(r, "c") || say(r, "s"), xr: say(r, "s"), ...hn ? { hn } : {}, o: r.out, i: r.in, b: r.bal, g: r.guess ? 1 : 0 }));
    return { ...reconcile(out), missed, mdy };
  }
  function reconcile(list) {
    const hdr = (r) => /^(opening|closing) balance|balance (b\/?f|brought|c\/?f|carried)|^(grand |sub)?total/i.test(r.x);
    const rows = list.filter((r) => r.b != null || !hdr(r));
    const near = (p, q) => Math.abs(p - q) < 0.011;
    const run = (step) => {
      let ok = 0, n = 0;
      const fix = [];
      rows.forEach((r, k) => {
        const p = rows[k - step];
        if (!p || p.b == null || r.b == null || !(r.o || r.i)) return;
        n++;
        const delta = r.b - p.b, amt = r.o || r.i;
        if (near(delta, r.i - r.o)) ok++;
        else if (near(Math.abs(delta), amt)) {
          ok++;
          fix.push([r, delta]);
        }
      });
      return { ok, n, fix };
    };
    const f = run(1), g = run(-1), best = g.ok > f.ok ? g : f;
    if (best.ok >= best.n * 0.5) for (const [r, d] of best.fix) {
      const v = r.o || r.i;
      r.o = d < 0 ? v : 0;
      r.i = d > 0 ? v : 0;
      r.g = 0;
    }
    const kept = rows.filter((r) => (r.o || r.i) && !hdr(r));
    return { rows: kept, ok: best.ok, checked: best.n, unsure: kept.filter((r) => r.g).length };
  }
  const legacy = /* @__PURE__ */ (() => {
    const RULES2 = [
      ["Savings", /piggy ?vest|piggytech|cowry ?wise|\bsavings\b|safelock|rise ?vest|bamboo|\binvest/],
      ["Bank charges", /stamp duty|\bemtl\b|e-?levy|electronic money transfer|sms (alert|charge)|\bvat\b|maintenance fee|\bcharges?\b|commission|\bcot\b|card (issuance|fee)|\bfee\b/],
      ["Cash withdrawal", /\batm\b|cash (withdrawal|wdl)|\bwdl\b/],
      ["Airtime and data", /airtime|\bmtn\b|\bairtel\b|\bglo\b|9mobile|etisalat|\bdata (bundle|purchase|sub)|mobile data|recharge|\bspectranet\b|\bsmile\b|starlink|\bvtu\b/],
      ["Electricity and bills", /electric|ikedc|ekedc|aedc|ibedc|phed|kedco|\bnepa\b|prepaid meter|\bdstv\b|gotv|startimes|multichoice|water board|\blawma\b|utility|\bbills?\b/],
      ["Transport and fuel", /\buber\b|\bbolt\b|indrive|\btaxi\b|\bfuel\b|petrol|diesel|filling station|total ?energies|\bnnpc\b|mobil\b|\bconoil\b|\boando\b|\brubis\b|\blcc\b|toll|\bbrt\b|cowry|transport|parking|air ?peace|arik|\bflight|gig ?m/],
      ["Food and groceries", /shoprite|\bspar\b|supermarket|\bmart\b|grocer|market|restaurant|chicken republic|\bkfc\b|domino|mr ?bigg|kilimanjaro|sweet sensation|\bfoods?\b|eatery|bakery|bukka|\bcafe\b|chowdeck|glovo|jumia food|provisions/],
      ["Rent and housing", /\brent\b|landlord|service charge|caution fee|\bestate\b|plumb|house ?hold/],
      ["Health", /pharmac|hospital|clinic|medic|\bdental|\bhmo\b|laborator|medplus|healthplus/],
      ["School and education", /school|tuition|university|college|udemy|coursera|exam|lesson/],
      ["Subscriptions", /netflix|spotify|youtube|apple\.com|icloud|google|showmax|amazon prime|openai|anthropic|claude|microsoft|canva/],
      ["Shopping", /jumia|konga|amazon|aliexpress|temu|boutique|\bstores?\b|fashion|slot syst/],
      ["Giving and family", /tithe|offering|church|donation|mosque|zakat|charity/],
      ["Loans and insurance", /\bloan\b|repayment|carbon|fairmoney|palmcredit|insurance|pension/],
      ["Transfers to people", /\btrf\b|transfer|\bnip\b|\btfr\b|\bft\b|\bsend\b|\bto\b/]
    ];
    const norm2 = (s) => s.toLowerCase().replace(/[^a-z ]+/g, " ").split(/\s+/).filter((w) => w.length > 2 && !/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|ref|from|nip|trf|the|and|for|ngn|via|web|pos|mob)$/.test(w)).slice(0, 4).join(" ");
    function category2(r, rules) {
      const k = norm2(r.x);
      if (k && rules && Object.prototype.hasOwnProperty.call(rules, k)) return rules[k];
      if (r.i && !r.o) return /piggy ?vest|piggytech|cowry ?wise|safelock|rise ?vest/i.test(r.x) && !/interest/i.test(r.x) ? "Own transfers" : "Money in";
      const t = r.x.toLowerCase();
      if (/salary|own account|\bself\b/.test(t) && /own account|\bself\b/.test(t)) return "Own transfers";
      const h = RULES2.find((q) => q[1].test(t));
      return h ? h[0] : "Other";
    }
    return category2;
  })();
  const FEE = "(charges?|chgs?|chrgs?|fees?|commissions?|comm|levy|vat|tax)", BANKY = "(nip|nibss|neft|rtgs|ussd(?: session)?|sms|e-?mail|alert|pos|web|atm|card|debit card|token|hardware token|transfer|transf|trf|tfr|tnf|ft|funds? transfer|instant payment|inter-?bank|intra-?bank|cash (?:handling|deposit|withdrawal|advance)|deposit|withdrawal|cheque|chq|cheque ?book|statement|stmt|acct|account|a\\/c|maintenance|maint|mtce|bank|banking|service|processing|transaction|txn|trans|excess|overdraft|od|international|intl|fx|cross ?border|merchant|e-?channels?|mobile|internet|online|outward|inward|cbn|fgn|reactivation|dormant)";
  const BANK = [
    /\bstamp ?dut(y|ies)\b/,
    /\bemtl\b|\be-?levy\b|electronic money transfer( levy| charge| fee|$)|money transfer levy/,
    /\bcot\b|commission on turnover|\bcamf?\b (charge|fee)|\bamf\b/,
    /value added tax|\bvat\b (on|for|charge|chg)|(\+|&|and|plus|incl\w*) ?vat\b|^\W*(\d+\W+)*vat\b/,
    /with-?holding tax|\bwht\b/,
    /\b(debit|overdraft|od|excess) interest|interest (charged?|on overdraft|on od|debit)|unarranged/,
    /card (issuance|replacement|renewal|maintenance|request|production|re-?issue)|token (issuance|replacement)/,
    /\b(acct|account|a\/c|card|current|ledger)\b.{0,12}\b(maintenance|maint|mtce|maint\w*)\b|maintenance (fee|charge)/,
    /sms (alert|charge|notif|fee|bank)|alert (charge|fee)|sms\b.{0,20}\b(charges?|fees?)/,
    new RegExp("\\b" + BANKY + "( ?[-\\/:]? ?" + BANKY + ")?[-\\/: ]+" + FEE + "\\b"),
    new RegExp("\\b" + FEE + "\\b[-\\/: ]*(on|for|of|-|:)?[-\\/: ]*" + BANKY + "\\b"),
    new RegExp("^\\W*(bank )?" + FEE + "( ?(\\+|&|and) ?(vat|tax|levy))?( deduct\\w*| taken| applied)?\\W*$")
  ];
  const NOTBANK = /school|tuition|student|\bexam|waec|neco|jamb|lesson|hostel|hospital|clinic|pharmac|\brent\b|landlord|estate|caution|agency|agreement|legal|lawyer|visa\b(?! (card|debit|pos))|passport|embassy|\bcac\b|deliver|dispatch|logistic|shipping|waybill|\bgym\b|registration|\bform\b|church|wedding|training|course|salon|service charge for|\bloan\b|insurance|consult|designer?|repair|install/;
  const SMALL = /* @__PURE__ */ new Set([4, 4.3, 5, 6, 6.45, 6.98, 7.5, 10, 10.75, 20, 21.5, 25, 26.87, 26.88, 35, 37.63, 50, 53.75, 100, 107.5, 0.75, 1.87, 1.88, 3.75, 0.3, 0.45]);
  const TOWHO = /\b(to|for|b\/?o|ifo|favou?r of|beneficiary)\b[\s:\/-]+(?!(nip|nibss|trf|tfr|transfer|sms|bank|pos|ussd|card|acct|account|the|other|month|period|atm|web|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b)[a-z]{3,}/;
  function fromBank(t, v) {
    if (/piggy ?vest|cowry ?wise|airtime|\bdata (bundle|purchase|sub)/.test(t)) return false;
    let at = -1;
    for (const q of BANK) {
      const m = q.exec(t);
      if (m && (at < 0 || m.index < at)) at = m.index;
    }
    if (SMALL.has(v) && /\b(commission|comm|vat|levy|nip charge|sms charge)\b/.test(t)) return true;
    if (at < 0) return false;
    if (NOTBANK.test(t)) return false;
    const w = TOWHO.exec(t);
    if (w && w.index < at) return false;
    if (/(nip|trf|tfr|tnf|fip|uto|mob)[\/:][a-z ]+[\/:]/.test(t) && !/^\W*(charge|comm|vat|fee|nip charge|levy)/.test(t)) return false;
    return !v || v <= 5e3 || /interest|turnover|\bcot\b|maint|tax|international|\bfx\b|stamp ?dut|excess|overdraft|statement/.test(t);
  }
  const SENT = /\btrf\b|transfer|\btransf\b|\bnip\b|\btfr\b|\btnf\b|\bfip\b|\buto\b|\bft\b|\bsen[dt]\b|\bto\b [a-z]|nibss|instant payment/;
  const RULES = [
    ["Savings", /piggy ?vest|piggytech|cowry ?wise|safelock|rise ?vest|\bbamboo\b|\bi-?invest\b|\btrove\b|\bchaka\b|\bsavings (plan|goal|target|deposit|wallet|pot|contribution)|\b(my|target|auto|monthly|weekly|daily|for|into?|to) savings?\b(?! (a\/c|acct|account))|^\W*savings?\W*$|auto[- ]?sav(e|ing)|fixed ?sav(e|ings?)\b|\bsavings? invest\w*|\bsafe ?box\b|save ?(\+|and|&) ?spend|spend ?(\+|and|&) ?save|treasury bill|\bt-?bills?\b|money market|mutual fund|fixed deposit|fgn (savings )?bond|\bsukuk\b|investment (plan|deposit|wallet)|\b(ajo|esusu)\b|thrift|cooperative (contribution|savings)/],
    ["Loans and insurance", /\bloans?\b|repayment|fairmoney|fair money|palmcredit|\bcarbon\b|\brenmoney\b|\bbranch (loan|international)|\bokash\b|\beasybuy\b|\bcredpal\b|\binsurance\b|\bassurance\b|leadway|\baxa\b|\baiico\b|\bpension\b|mortgage/],
    ["Bank charges", null],
    ["Cash withdrawal", /\batm\b|cash (withdrawal|wdl|w\/d)|\bcash ?out\b|\bwdl\b|pos (cash )?(withdrawal|wdl|withdraw)|withdrawal at|counter withdrawal|(self|cash) cheque/],
    ["School and education", /\bschools?\b|\btuition\b|\buniversity\b|\bcolleges?\b|polytechnic|academy|\budemy\b|coursera|\bexams?\b|examination|\bwaec\b|\bneco\b|\bjamb\b|\blessons?\b|\bhostel\b|\bcreche\b|\btextbooks?\b|\bstudent\b|\bcourse\b|\btraining\b|\bielts\b|\btoefl\b/],
    ["Airtime and data", /airtime|\bphone bills?\b|\bmtn\b|\bairtel\b|\bglo\b|\b9 ?mobile\b|etisalat|\bdata (bundle|purchase|sub\w*|plan|top)|mobile data|\brecharge\b|\bspectranet\b|\bsmile (4g|data|comm\w*|network|recharge|bundle)|starlink|\bvtu\b|\bswift (network|4g)|\bipnx\b|\bfibre ?one\b|\bvop\b|\be-?pin\b|\btizeti\b/],
    ["Electricity and bills", /electric|\bikedc\b|\bekedc\b|\bekedp\b|\baedc\b|\bibedc\b|\bphedc?\b|\bkedco\b|\bjedc?\b|\bbedc\b|\beedc\b|\bkaedco\b|\byedc\b|\bnepa\b|prepaid meter|\bmeter\b|\bdstv\b|\bgotv\b|startimes|multichoice|water (board|corporation|bill|rate)|\blawma\b|\bwaste\b|refuse|utility|utilities|^(?!.*\b(hospital|clinic|medical|dental|health|pharmacy|school|hotel|restaurant|phone)\b).*\bbills?\b|cooking gas|\bgas refill\b|\bremita\b(?=.*(water|power))|\bgenerator\b|\bgen (repair|service)|\binverter\b|\bsolar\b|\bcleaner\b|\blaundry\b|dry ?clean\w*|\bsecurity (fee|levy|dues)|\bnanny\b/],
    ["Rent and housing", /\brent\b|\b(house|flat|shop|office|property|apartment) rental\b|landlord|landlady|service charge|caution (fee|deposit)|\bestate\b|plumb|carpent|house ?hold|\bhousing\b|\bapartment\b|agency fee|agreement fee|furniture/],
    ["Health", /pharmac|hospitals?\b|\bclinics?\b|\bmedic(al|als|ine|ines|are)\b|\bdental|dentist|\bhmo\b|laborator|\blab test|medplus|healthplus|\bhealth\b|\boptic(al|ian)|\beye ?care|diagnostic|\bdrugs?\b|\bglasses\b|\bvaccin\w*|\bdoctor\b|\bmalaria\b|\bpanadol\b|\bparacetamol\b|\bantenatal\b|\bscan centre|reliance hmo/],
    ["Tax and government", /\bfirs\b|\bnrs\b|\blirs\b|\binland revenue|\btax\b|\bremita\b|\bpassport\b|immigration|\bcac\b|\bnimc\b|\bfrsc\b|vehicle licen[cs]e|driver'?s? licen[cs]e|\bcustoms\b|\bgovernment\b|\bcourt\b|ministry of|local govt/],
    ["Betting and games", /bet9ja|sporty ?bet|\b1x ?bet\b|bet ?king|betway|naira ?bet|\bbetting\b|\blott(o|ery)\b|baba ?ijebu|merrybet|\bmsport\b|22bet|\bcasino\b|\bparipesa\b|accessbet|playstation|\bxbox\b/],
    ["Subscriptions", /netflix|spotify|youtube|apple\.com|\bapple (music|services|bill)|\bitunes\b|icloud|\bgoogle\b(?! ?pay)|showmax|prime video|amazon prime|openai|chatgpt|anthropic|\bclaude\b|microsoft|\bcanva\b|\bzoom\b|\badobe\b|boomplay|audiomack|\bsubscription\b|capcut|linkedin|\btruecaller\b/],
    ["Food and groceries", /shoprite|\bspar\b|super ?market|\b(hyper|mini)? ?mart\b|grocer|\bmarket\b|restaurant|chicken republic|\bkfc\b|domino'?s|domino pizza|\bpizza\b|mr ?bigg|kilimanjaro|sweet sensation|tantalizers|the place\b|\bfoods?\b|foodstuff|\beatery\b|\bbakery\b|\bbread\b|\bbukka?\b|\bcafe\b|\bcoffee\b|\bchowdeck\b|\bglovo\b|heyfood|\bfoodcourt\b|cold ?stone|provisions|\bebeano\b|justrite|hubmart|\bprince ebeano|\baddide\b|market ?square|blenco|\bbolt food|\blunch\b|\bbreakfast\b|\bdinner\b|\bsuya\b|\bamala\b|\bkitchen\b|\bbutcher|\b(rice|beans|garri|gari|yams?|plantains?|pepper|tomato(es)?|onions?|fish|meat|chicken|eggs?|indomie|noodles|semo|palm oil|groundnut oil|vegetables?|fruits?)\b|\bmeals?\b|\bsnacks?\b|shawarma|\blacasera\b|\bpuff ?puff\b|\bakara\b|\bboli\b|\bebas?\b|\bfufu\b|\bmoi ?moi\b|\bice ?cream\b|\bparfait\b|\bburgers?\b|\bdrinks?\b|\b(pure|bottled?|sachet) water\b|\bzobo\b|\bsalad\b|\bspaghetti\b|\bpasta\b|\bmilk\b|\bmilo\b|\bsugar\b|\bcereals?\b|\btoiletries\b|\bsoaps?\b|\bdetergent\b|\btissue\b|\btooth ?paste\b|\bpampers\b|\bdiapers?\b|\bbaby (food|formula)\b|\bcrayfish\b|\bmaggi\b|\bjollof\b|\bsoup\b/],
    ["Transport and fuel", /\buber\b|\bbolt\b|\bindrive\b|\brida\b|\btaxi\b|\bfuel\b|\bpetrol\b|\bdiesel\b|filling station|total ?energies|\btotal (nig|filling|station)|\bnnpc\b|\bmobil\b|\bconoil\b|\boando\b|\bardova\b|\brubis\b|\blcc\b|\btoll\b|\bbrt\b|\blamata\b|cowry ?card|\btransport\w*\b|\btfare\b|\bbus fare|\bparking\b|air ?peace|\barik air|\bibom air|united nigeria|dana air|green africa|\bvalue ?jet|\bflight\b|\bairlines?\b|\bairways\b|\btravels?\b|\bgig ?m\b|god is good motors|\babc transport|peace mass|chisco|\bmechanic\b|\btyres?\b|car wash|\bdanfo\b|\bkorope\b|\bokada\b|\bkeke\b|\bcar (repairs?|servic\w+|battery)\b|\bengine oil\b|\bpark fare\b|\bcar (hire|rental)|vulcani[sz]er|\bmotors?\b|\bpetroleum\b|\bnipco\b|\brain ?oil\b|\beterna\b|\bbovas\b|matrix energy|\bnorthwest petrol/],
    ["Hair and beauty", /\bsalon\b|\bbarb(er|ers|ing)\b|\bspa\b|\bhair\b|\bhair ?(cuts?|do|style|dress\w*|cream)\b|\bpedicure\b|\bmanicure\b|\bmassage\b|\bbraids?\b|\bbody cream\b|\bdeodorant\b|\bwigs?\b|\bbeauty\b|\bmake-?up\b|cosmetic|\bnails?\b|\blash(es)?\b|\bskin ?care|\bperfumes?\b/],
    ["Outings and hotels", /\bhotels?\b|\bsuites\b|\blounge\b|\bnight ?club\b|\bcinemas?\b|filmhouse|\bresorts?\b|\bbar (and|&) |\bsports bar\b|\bgrills?\b|\bairbnb\b|booking\.com|\bevents?\b|\btickets?\b|\btix\.africa|\bbeach\b|\bgym\b|\bfitness\b/],
    ["Giving and family", /\btithes?\b|\bofferings?\b|\bchurch\b|\bchapel\b|\bparish\b|\brccg\b|\bmfm\b|winners chapel|living faith|deeper life|\bdunamis\b|\bcoza\b|daystar|house on the rock|\bministries\b|donation|\bmosque\b|zakat|sadaqah|charity|\bfirst ?fruit|\bseed (offering|sowing|faith)|\bupkeep\b|\bpocket money|\bfor (my )?(mum|dad|mom|mummy|daddy|parents|family|wife|husband|son|daughter)\b|\bgifts\b|\b(birthday|wedding|xmas|christmas) gift|\bgift for\b|\bbirthday\b|\bwedding\b|\baso ?ebi\b/],
    ["Shopping", /\bjumia\b|\bkonga\b|\bamazon\b|aliexpress|\btemu\b|\bshein\b|\basos\b|boutique|\bstores?\b|\bstore\b|\bshops?\b|\bshopping\b|fashion|\bslot (syst|nig)|\bpointek\b|clothing|\bclothes\b|\bdress(es)?\b|\btrousers?\b|\bjeans\b|\bshirts?\b|\bsandals\b|\bslippers\b|\bsneakers\b|\b(hand|school )?bags?\b|\bwrist ?watch\b|\bjewell?ery\b|\bankara\b|\blace\b|\bshoes?\b|\bfabrics?\b|\btailor|\bjiji\b|\bgadgets?\b|\bphones?\b(?! no)|\blaptops?\b|electronics|\bplaza\b|\bmall\b|\bikea\b|\bdeliver(y|ies)\b|\bdispatch\b|logistics|\bwaybill\b/],
    ["Transfers to people", SENT]
  ];
  const CATS = [...RULES.map((r) => r[0]), "Other", "Own transfers"];
  const norm = (s) => s.toLowerCase().replace(/[^a-z ]+/g, " ").split(/\s+/).filter((w) => w.length > 2 && !/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|ref|from|nip|trf|the|and|for|ngn|via|web|pos|mob)$/.test(w)).slice(0, 4).join(" ");
  const SELF = /\bcash ?box\b|own account|\b(current|savings)( a\/c| acct| account)? to (my )?(current|savings)\b|\bself\b|between (my )?accounts|\bmy (other |own )?(account|acct|bank)\b|\bo-?wealth (deposit|withdrawal)|\b(to|from|into) (my )?o-?wealth\b|save to o-?wealth|\bcashbox (deposit|withdrawal)|\bwallet (top ?up|funding)\b(?!.*bet)|\bfund(ing)? (my )?wallet\b(?!.*bet)/;
  function category(r, rules) {
    const k = norm(r.x);
    if (k && rules && Object.prototype.hasOwnProperty.call(rules, k)) return rules[k];
    const k2 = r.xr && r.xr !== r.x && norm(r.xr);
    if (k2 && rules && Object.prototype.hasOwnProperty.call(rules, k2)) return rules[k2];
    const t = r.x.toLowerCase().replace(/[_|]+/g, " ");
    if (r.i && !r.o) return !/interest/.test(t) && (/piggy ?vest|piggytech|cowry ?wise|safelock|fixed ?sav(e|ings?)\b|\bsafe ?box\b|rise ?vest/.test(t) || SELF.test(t)) ? "Own transfers" : "Money in";
    if (SELF.test(t) && !/bet|sport|lott/.test(t)) return "Own transfers";
    if (/^\W*(bus|keke|okada|taxi|transport|t\/?fare)\b/.test(t)) return "Transport and fuel";
    for (const [n, q] of RULES) if (n === "Bank charges" ? fromBank(t, r.o) : q.test(t)) return n;
    return "Other";
  }
  function pairs(list, rules) {
    const own = (r) => {
      const k = norm(r.x);
      return k && rules && Object.prototype.hasOwnProperty.call(rules, k);
    }, day = (d) => Date.parse(d + "T00:00:00Z") / 864e5, used = /* @__PURE__ */ new Set();
    for (const r of list) {
      if (!r.i || r.o || !/revers|\brvsl\b|\brev\b/i.test(r.x) || own(r)) continue;
      const back = list.filter((q) => q.o === r.i && !used.has(q) && q.c !== "Bank charges" && !own(q) && day(r.d) - day(q.d) >= 0 && day(r.d) - day(q.d) <= 7).sort((p, q) => p.d < q.d ? 1 : -1)[0];
      r.c = "Own transfers";
      if (back) {
        used.add(back);
        back.c = "Own transfers";
      }
    }
    return list;
  }
  function withIds(rows) {
    const seen = {};
    return rows.map((r) => {
      const base = [r.d, r.o, r.i, r.b == null ? "n" + norm(r.xr || r.x) : r.b].join("|");
      seen[base] = (seen[base] || 0) + 1;
      const s = base + "|" + seen[base];
      let a = 5381, b = 52711;
      for (let k = 0; k < s.length; k++) {
        a = (a * 33 ^ s.charCodeAt(k)) >>> 0;
        b = b * 31 + s.charCodeAt(k) >>> 0;
      }
      return { ...r, id: a.toString(36) + b.toString(36) };
    });
  }
  return { parse, lineParse, grid, holderOf, tidy, reconcile, category, legacy, pairs, withIds, norm, CATS, dateAt, money, toLines };
})();
const Book = /* @__PURE__ */ (() => {
  const MO = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 }, M = "(jan|feb|mar|apr|may|jun|jul|aug|sept|sep|oct|nov|dec)(?:uary|ruary|ch|il|e|y|ust|tember|ember|ober)?(?![a-z])";
  const two = (n) => String(n).padStart(2, "0"), ok = (y, m, d) => {
    const t = new Date(y, m - 1, d);
    return m >= 1 && m <= 12 && d >= 1 && t.getMonth() === m - 1 && t.getDate() === +d ? `${y}-${two(m)}-${two(d)}` : null;
  };
  const near = (m, d, today) => {
    let y = +today.slice(0, 4), s = ok(y, m, d);
    if (s && s > today) s = ok(y - 1, m, d);
    return s;
  };
  const yr = (y) => +y < 100 ? 2e3 + +y : +y;
  function findDate(s, today) {
    let m;
    const hit = (d, m2) => d && d <= today && d > "2000" ? { d, at: m2.index, len: m2[0].length } : null, t = s.toLowerCase();
    const day = (n) => {
      const x = /* @__PURE__ */ new Date(today + "T12:00");
      x.setDate(x.getDate() - n);
      return `${x.getFullYear()}-${two(x.getMonth() + 1)}-${two(x.getDate())}`;
    };
    if (m = /\b(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})\b/.exec(t)) return hit(ok(+m[1], +m[2], +m[3]), m);
    if (m = /\b(\d{1,2})\s?[-\/.]\s?(\d{1,2})\s?[-\/.]\s?(\d{4}|\d{2})\b/.exec(t)) return hit(ok(yr(m[3]), +m[2], +m[1]) || ok(yr(m[3]), +m[1], +m[2]), m);
    if (m = new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?(?:\\s+of)?[-\\/. ,]*" + M + "\\b[-\\/. ,']*(\\d{4}\\b|\\d{2}\\b(?![,.:]?\\d))?", "i").exec(t)) return hit(m[3] ? ok(yr(m[3]), MO[m[2]], +m[1]) : near(MO[m[2]], +m[1], today), m);
    if (m = new RegExp("\\b" + M + "[-. ]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?![,.]\\d{3})(?:[, ]+(\\d{4})\\b)?", "i").exec(t)) return hit(m[3] ? ok(+m[3], MO[m[1]], +m[2]) : near(MO[m[1]], +m[2], today), m);
    if ((m = /(?:^|\s)(\d{1,2})[\/-](\d{1,2})(?=\s|$|:|,\s)/.exec(t)) && +m[2] <= 12) return hit(near(+m[2], +m[1], today), m);
    if (m = /\byesterday\b/.exec(t)) return hit(day(1), m);
    if (m = /\btoday\b/.exec(t)) return hit(today, m);
    return null;
  }
  const UNIT = /^\s?(bags?|kgs?|kilos?|pcs|pieces?|cartons?|crates?|packs?|packets?|litres?|liters?|ltrs?|yards?|dozens?|cups?|mudus?|paints?|rubbers?|baskets?|bunches?|tubers?|sachets?|bottles?|rolls?|sets?|pairs?|people|persons?|customers?|months?|weeks?|days?|hrs?|hours?|gb|mb|inch|x\b|\*|@|%|am\b|pm\b)/i;
  function amounts(s) {
    const out = [], q = /([+\-−–]?)\s?((?:₦|#|ngn|n|=n=)\s?)?([+\-−–]?)\s?(\d{1,3}(?:[, ]\d{3})+(?!\d)(?:\.\d{1,2}(?!\d))?|\d+(?:\.\d{1,2}(?!\d))?)\s?(k|m|h)?(?![a-z\d])/gi;
    let m;
    while (m = q.exec(s)) {
      const raw = m[4], v0 = parseFloat(raw.replace(/[, ]/g, "")), mult = m[5] ? { k: 1e3, m: 1e6, h: 100 }[m[5].toLowerCase()] : 1, after = s.slice(m.index + m[0].length), glued = m[2] && /[a-z]/i.test(m[2]) && /[a-z]$/i.test(s.slice(0, m.index + m[0].indexOf(m[2]))), cur = !!m[2] && !glued, at = glued ? m.index + m[0].indexOf(m[2]) + m[2].length : m.index, before = s.slice(0, at);
      if (!(v0 > 0) || /[\/:]\s*$/.test(before) || /[a-z]$/i.test(before) && !cur && /^\S/.test(s.slice(at))) continue;
      if (/^\d{10,}$/.test(raw) || /^0\d/.test(raw)) continue;
      if (!cur && !m[5] && (UNIT.test(after) || /^\s?[:\/]\d/.test(after) || /[x×*@]\s*$/i.test(before) && /=/.test(after))) continue;
      const g = (m[1] || "") + (m[3] || "");
      out.push({ v: Math.round(v0 * mult * 100) / 100, sign: /\+/.test(g) ? 1 : /[-−–]/.test(g) && (cur || /(^|\s)$/.test(before)) ? -1 : 0, cur, at, end: m.index + m[0].length, eq: /=\s*$/.test(before) });
    }
    return out;
  }
  const IN = /\b(sold|sales?|sell|selling|received?|recieved|got from|credit(ed)?|deposit(ed)?|paid me|pays? me|gave me|sent me|customer|income|salary|refund|collected?|money in|inflow|contribution from|transfer from|from)\b/i, OUT = /\b(bought|buy|buying|purchased?|paid (for|to)|pay|payment|expenses?|spent|transport|fuel|rent|debit(ed)?|withdrawn?|gave|sent to|cost|data|airtime|to|for shop|levy|feeding)\b/i;
  const HIN = /^\W*(sales?|sold|money in|received?|income|credits?|inflow|cash in)\W*$/i, HOUT = /^\W*(expenses?|money out|bought|purchases?|spent|debits?|cash out|outflow|spending)\W*$/i, SKIP = /^\W*((grand|sub)?[ -]?total|sum|balance|bal\b|b\/?f\b|c\/?f\b|brought forward|carried forward|profit|gain|opening|closing)/i, OWE = /\b(owe[sd]?|owing|debt|debtor|on credit|not paid|unpaid|never pay|yet to pay)\b/i;
  const clean = (s) => {
    s = s.replace(/₦|=n=/gi, " ").replace(/\b(ngn|naira)\b/gi, " ").replace(/[|_~•*"“”]+/g, " ").replace(/\s{2,}/g, " ").replace(/^[\s\-–—.,:;=+)\]]+|[\s\-–—.,:;=+(\[@x]+$/gi, "").trim();
    return s ? s[0].toUpperCase() + s.slice(1) : s;
  };
  const way = (s, sec) => IN.test(s) && !/\bto\b/i.test(s.replace(IN, "")) || /^\s*[a-z][a-z .']+\s+paid\W*$/i.test(s) ? 1 : OUT.test(s) ? -1 : IN.test(s) ? 1 : sec || -1;
  function fromText(text, today) {
    const out = [];
    let cur = null, sec = 0, last = null;
    for (let l of String(text).split(/\r?\n/)) {
      l = l.replace(/\u00a0/g, " ").replace(/^\s*(\(?\d{1,3}[.)]\s+(?=\D)|[-•*]\s+(?=[a-z]))/i, "").trim();
      if (!l) continue;
      const dt = findDate(l, today);
      let s = dt ? l.slice(0, dt.at) + "  " + l.slice(dt.at + dt.len) : l;
      const timed = /\b\d{1,2}:\d{2}(:\d{2})?\s?(am|pm)?\b/i.test(s);
      s = s.replace(/\b\d{1,2}:\d{2}(:\d{2})?\s?(am|pm)?\b/gi, " ").replace(/\b(mon|tues?|wed(nes)?|thu(rs)?|fri|sat(ur)?|sun)(day)?\b[,.]?/gi, " ");
      if (HIN.test(s)) {
        sec = 1;
        if (dt) cur = dt.d;
        last = null;
        continue;
      }
      if (HOUT.test(s)) {
        sec = -1;
        if (dt) cur = dt.d;
        last = null;
        continue;
      }
      const A = SKIP.test(s) ? [] : amounts(s);
      if (!A.length) {
        if (SKIP.test(s)) {
          last = null;
          continue;
        }
        if (dt) {
          if (last && last.nod && (timed || /success|complet|pending|fail/i.test(s))) {
            last.d = dt.d;
            last.nod = false;
          } else cur = dt.d;
          last = null;
        } else if (last && /^\s*(successful|completed)\W*$/i.test(s)) continue;
        else if (!dt && /[a-z]{3}/i.test(s) && s.length < 60) out.hold = s;
        continue;
      }
      const eq = A.filter((a) => a.eq), c = A.filter((a) => a.cur), sg = A.filter((a) => a.sign), p = eq[eq.length - 1] || sg[0] || c[0] || A[A.length - 1];
      let x = clean(s.slice(0, p.at) + " " + s.slice(p.end));
      if ((!x || x.length < 3) && out.hold) x = clean(out.hold);
      out.hold = "";
      if (/^(fail|declin|revers)/i.test(x)) continue;
      const g = p.sign || way(x, sec), r = { d: dt ? dt.d : cur || today, x: (x || (g > 0 ? "Money received" : "Money spent")).slice(0, 120), o: g > 0 ? 0 : p.v, i: g > 0 ? p.v : 0, b: null, nod: !dt && !cur, owe: OWE.test(s) };
      out.push(r);
      last = r;
    }
    return out.map((r) => r);
  }
  const HD = { date: /^(date|day|when|trans.*date|value date)/i, bal: /balance|^bal\b/i, out: /debit|withdraw|money out|paid out|expen|spent|cash out|outflow|^out$|purchases? amount/i, in: /credit|deposit|money in|receiv|^sales?( amount)?$|income|paid in|cash in|inflow|^in$/i, type: /^(type|dr\/?cr|in\/?out|direction)/i, amt: /amount|^total|^price|^value|naira|₦|^sum/i, x: /desc|narrat|detail|item|particular|name|customer|product|goods|remark|what|activity|purpose|category/i };
  const num = (v) => {
    if (typeof v === "number") return v;
    const m = /^\s*([-(]?)\s*(?:₦|n|ngn|#)?\s*([-(]?)\s*(\d[\d, ]*(?:\.\d+)?)\s*\)?\s*(k|dr|cr)?\s*$/i.exec(String(v != null ? v : ""));
    if (!m) return null;
    const n = parseFloat(m[3].replace(/[, ]/g, "")) * (/k/i.test(m[4] || "") ? 1e3 : 1);
    return m[1] || m[2] || /dr/i.test(m[4] || "") ? -n : n;
  };
  const serial = (n) => {
    const t = new Date(Date.UTC(1899, 11, 30) + Math.floor(n) * 864e5);
    return t.toISOString().slice(0, 10);
  };
  function fromGrid(g, today) {
    var _a, _b, _c;
    g = g.map((r) => r.map((c) => c == null ? "" : c)).filter((r) => r.some((c) => String(c).trim()));
    let H = null, at = -1;
    for (let i = 0; i < Math.min(g.length, 25) && at < 0; i++) {
      const h = {};
      g[i].forEach((c, k) => {
        if (typeof c !== "string" || !c.trim() || c.length > 40) return;
        for (const n in HD) if (HD[n].test(c.trim())) {
          if (h[n] === void 0) h[n] = k;
          break;
        }
      });
      if (Object.keys(h).length >= 2 && (h.amt !== void 0 || h.out !== void 0 || h.in !== void 0)) {
        H = h;
        at = i;
      }
    }
    if (!H) return fromText(g.map((r) => r.map((c) => typeof c === "number" && c >= 36526 && c <= 6e4 && Number.isInteger(c) && r.indexOf(c) === 0 ? serial(c) : typeof c === "number" ? String(Math.round(c * 100) / 100) : String(c)).join("  ")).join("\n"), today);
    const out = [];
    let cur = null;
    for (const r of g.slice(at + 1)) {
      const dc = H.date === void 0 ? "" : r[H.date];
      let d = null;
      if (typeof dc === "number" && dc > 2e4 && dc < 8e4) d = serial(dc);
      else if (String(dc).trim()) {
        const f = findDate(String(dc), today);
        d = f && f.d;
      }
      if (d && d > today) d = null;
      if (d) cur = d;
      const X = H.x !== void 0 ? String((_a = r[H.x]) != null ? _a : "").trim() : r.filter((c, k) => typeof c === "string" && k !== H.date && k !== H.type && num(c) === null).join(" ").trim();
      if (SKIP.test(X) || SKIP.test(String((_b = r[0]) != null ? _b : ""))) continue;
      const got = (k) => H[k] === void 0 ? null : num(r[H[k]]), o = got("out"), i = got("in"), a = got("amt"), ty = H.type === void 0 ? "" : String((_c = r[H.type]) != null ? _c : ""), add = (v, inn) => out.push({ d: d || cur || today, x: (X ? X[0].toUpperCase() + X.slice(1) : inn ? "Money received" : "Money spent").slice(0, 120), o: inn ? 0 : Math.round(Math.abs(v) * 100) / 100, i: inn ? Math.round(Math.abs(v) * 100) / 100 : 0, b: null, nod: !d && !cur, owe: OWE.test(r.join(" ")) });
      if (o || i) {
        if (i) add(i, true);
        if (o) add(o, false);
      } else if (a) add(a, ty ? /cr|in|sale|receiv|income|deposit/i.test(ty) && !/debit|out/i.test(ty) : a < 0 ? false : way(X, 0) > 0);
    }
    return out;
  }
  function csv(t) {
    const L = t.slice(0, 3e3), d = ["	", ";", ","].sort((a, b) => L.split(b).length - L.split(a).length)[0], R = [[]];
    let c = "", q = false;
    for (let k = 0; k < t.length; k++) {
      const h = t[k];
      if (q) {
        if (h === '"') {
          if (t[k + 1] === '"') {
            c += '"';
            k++;
          } else q = false;
        } else c += h;
      } else if (h === '"') q = true;
      else if (h === d) {
        R[R.length - 1].push(c);
        c = "";
      } else if (h === "\n") {
        R[R.length - 1].push(c);
        c = "";
        R.push([]);
      } else if (h !== "\r") c += h;
    }
    R[R.length - 1].push(c);
    return R;
  }
  async function unzip(buf) {
    const u = new Uint8Array(buf), v = new DataView(buf);
    let e = u.length - 22;
    while (e >= 0 && v.getUint32(e, true) !== 101010256) e--;
    if (e < 0) throw { bad: 1 };
    const n = v.getUint16(e + 10, true), F = {};
    let p = v.getUint32(e + 16, true);
    const td = new TextDecoder();
    for (let k = 0; k < n; k++) {
      if (v.getUint32(p, true) !== 33639248) break;
      const nl = v.getUint16(p + 28, true), name = td.decode(u.subarray(p + 46, p + 46 + nl));
      F[name] = { m: v.getUint16(p + 10, true), s: v.getUint32(p + 20, true), o: v.getUint32(p + 42, true) };
      p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    return { names: Object.keys(F), text: async (name) => {
      const f = F[name];
      if (!f) return "";
      const a = f.o + 30 + v.getUint16(f.o + 26, true) + v.getUint16(f.o + 28, true), z = u.subarray(a, a + f.s);
      if (!f.m) return td.decode(z);
      if (!window.DecompressionStream) throw { old: 1 };
      return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    } };
  }
  const xml = (t) => new DOMParser().parseFromString(t, "application/xml"), all = (n, t) => [...n.getElementsByTagNameNS("*", t)];
  async function xlsx(buf) {
    const z = await unzip(buf), ss = all(xml(await z.text("xl/sharedStrings.xml") || "<a/>"), "si").map((s) => all(s, "t").filter((t) => t.parentNode.localName !== "rPh").map((t) => t.textContent).join("")), st = xml(await z.text("xl/styles.xml") || "<a/>"), cf = {};
    all(st, "numFmt").forEach((f) => {
      cf[f.getAttribute("numFmtId")] = f.getAttribute("formatCode");
    });
    const xf = all(st, "cellXfs")[0], isD = xf ? [...xf.children].map((x) => {
      const i = +x.getAttribute("numFmtId");
      return i >= 14 && i <= 22 || /[dy]/i.test((cf[i] || "").replace(/"[^"]*"|\[[^\]]*\]/g, ""));
    }) : [], G = [];
    for (const n of z.names.filter((n2) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n2)).sort((a, b) => a.length - b.length || (a < b ? -1 : 1))) {
      const g = [];
      for (const r of all(xml(await z.text(n)), "row").slice(0, 5e3)) {
        const row = [];
        all(r, "c").forEach((c, k) => {
          const ref = /^[A-Z]+/.exec(c.getAttribute("r") || ""), col = ref ? [...ref[0]].reduce((t2, h) => t2 * 26 + h.charCodeAt(0) - 64, 0) - 1 : k, t = c.getAttribute("t"), v = all(c, "v")[0], w = v ? v.textContent : "";
          while (row.length < col) row.push("");
          row[col] = t === "s" ? ss[+w] || "" : t === "inlineStr" ? all(c, "t").map((x) => x.textContent).join("") : t === "str" || t === "e" ? w : w === "" ? "" : isD[+c.getAttribute("s") || 0] && +w > 2e4 && +w < 8e4 ? serial(+w) : +w;
        });
        g.push(row);
      }
      if (g.length) G.push(g);
    }
    return G;
  }
  async function docx(buf, today) {
    const z = await unzip(buf), d = xml(await z.text("word/document.xml")), b = all(d, "body")[0];
    if (!b) throw { bad: 1 };
    const P = (p) => {
      let s = "";
      for (const n of p.getElementsByTagNameNS("*", "*")) {
        if (n.localName === "t") s += n.textContent;
        else if (n.localName === "tab") s += "  ";
        else if (n.localName === "br") s += "\n";
      }
      return s;
    }, out = [];
    let t = [];
    for (const n of b.children) {
      if (n.localName === "p") t.push(P(n));
      else if (n.localName === "tbl") {
        if (t.length) {
          out.push(...fromText(t.join("\n"), today));
          t = [];
        }
        out.push(...fromGrid(all(n, "tr").map((r) => [...r.children].filter((c) => c.localName === "tc").map((c) => all(c, "p").map(P).join(" ").trim())), today));
      }
    }
    if (t.length) out.push(...fromText(t.join("\n"), today));
    return out;
  }
  return { fromText, fromGrid, csv, xlsx, docx, findDate, amounts };
})();
if (typeof module !== "undefined") module.exports = Statement;
if (typeof module !== "undefined") module.exports.Book = Book;
const Who = (() => {
  const B = [
    ["Access Bank", "access ?bank|access bank plc|diamond bank", "access|acc|diamond"],
    ["GTBank", "gt ?bank|gtb|guaranty trust(?: bank)?|gtworld|gtbplc", "gt"],
    ["Zenith Bank", "zenith ?bank|zenithbank", "zenith|zib|zen"],
    ["First Bank", "first ?bank(?: of nigeria)?|fbn(?: ?mobile)?|firstbanknigeria|firstmobile", "first"],
    ["UBA", "uba|united bank for africa", ""],
    ["Fidelity Bank", "fidelity ?bank", "fidelity|fid"],
    ["FCMB", "fcmb|first city monument(?: bank)?", ""],
    ["Union Bank", "union ?bank", "union|ubn"],
    ["Sterling Bank", "sterling ?bank", "sterling|sbp"],
    ["Stanbic IBTC", "stanbic(?: ?ibtc)?(?: bank)?|ibtc", ""],
    ["Wema Bank", "wema(?: ?bank)?|alat", ""],
    ["Polaris Bank", "polaris ?bank|skye bank", "polaris"],
    ["Keystone Bank", "keystone ?bank", "keystone"],
    ["Unity Bank", "unity ?bank", "unity"],
    ["Ecobank", "eco ?bank", "eco|ebn"],
    ["Providus Bank", "providus(?: ?bank)?", ""],
    ["Jaiz Bank", "jaiz(?: ?bank)?", ""],
    ["Globus Bank", "globus ?bank", "globus"],
    ["Titan Trust Bank", "titan ?trust(?: ?bank)?|paystack-?titan", "titan"],
    ["PremiumTrust Bank", "premium ?trust(?: ?bank)?", ""],
    ["Parallex Bank", "parallex(?: ?bank)?", ""],
    ["SunTrust Bank", "sun ?trust(?: ?bank)?", ""],
    ["Lotus Bank", "lotus ?bank", "lotus"],
    ["TAJBank", "taj ?bank", "taj"],
    ["Optimus Bank", "optimus ?bank", "optimus"],
    ["Signature Bank", "signature ?bank", ""],
    ["Standard Chartered", "standard chartered(?: bank)?", "scb"],
    ["Citibank", "citi ?bank", "citi"],
    ["Coronation Bank", "coronation(?: merchant)? bank", ""],
    ["OPay", "o-?pay|paycom", ""],
    ["PalmPay", "palm ?pay", ""],
    ["Moniepoint", "monie ?point|team ?apt", ""],
    ["Kuda", "kuda(?: ?(?:bank|microfinance bank|mfb))?", ""],
    ["FairMoney", "fair ?money(?: mfb| microfinance bank)?", ""],
    ["VFD", "vfd(?: mfb| microfinance bank)?|v ?bank", ""],
    ["Carbon", "carbon (?:mfb|microfinance bank)", "carbon"],
    ["Rubies", "rubies(?: mfb| bank)?", ""],
    ["Sparkle", "sparkle (?:mfb|microfinance bank)", "sparkle"],
    ["Paga", "paga", ""],
    ["MoMo", "momo ?psb|mtn momo", "momo"],
    ["SmartCash", "smart ?cash(?: psb)?", ""],
    ["9PSB", "9 ?psb|9 payment service bank", ""],
    ["Renmoney", "renmoney", ""],
    ["LAPO", "lapo(?: mfb| microfinance bank)?", ""],
    ["PiggyVest", "piggy ?vest|piggytech", ""],
    ["Cowrywise", "cowry ?wise", ""],
    ["LemFi", "lemfi", ""],
    ["Chipper Cash", "chipper ?cash", "chipper"],
    ["Grey", "grey\\.co", "grey"],
    ["Wise", "wise\\.com|transferwise", "wise"],
    ["PayPal", "paypal", ""],
    ["Revolut", "revolut", ""],
    ["Monzo", "monzo", ""],
    ["Barclays", "barclays", ""],
    ["HSBC", "hsbc", ""],
    ["Lloyds Bank", "lloyds(?: bank)?", ""],
    ["NatWest", "natwest", ""],
    ["Santander", "santander", ""],
    ["Chase", "jpmorgan|chase bank|chase\\.com", ""],
    ["Bank of America", "bank of america", ""],
    ["Wells Fargo", "wells fargo", ""]
  ];
  const SURE = B.map((b) => [b[0], new RegExp("(^|[^a-z0-9])(" + b[1] + ")(?![a-z0-9])( plc| nigeria| limited| ltd| nig)*", "i")]), ALONE = B.map((b) => [b[0], new RegExp("^\\s*(?:(?:from|frm|to)\\s+)?(?:" + b[1] + (b[2] ? "|" + b[2] : "") + ")(?: ?bank)?(?: of nigeria| plc| nigeria| nig| limited| ltd| mfb| microfinance bank)*\\s*$", "i")]);
  const names = B.map((b) => b[0]);
  const PIPE = /^\s*(?:\S+\s+)?(?:transfer|sen[dt]|money sent|received|payment|bank transfer)\s+(to|from)\s+([^|]{3,60}?)\s*\|\s*([^|]{2,45}?)\s*(?:\|.*)?$/i;
  function bankIn(t) {
    for (const s of t.split(/[\/|:;,\\()]+|\s+-+\s*|\s*-+\s+|(?<=[a-z])-(?=[a-z])/i)) {
      const h = ALONE.find((b) => b[1].test(s));
      if (h) return h[0];
    }
    let best = null;
    for (const [n, q] of SURE) {
      const m = q.exec(t);
      if (m && (!best || m.index < best[1])) best = [n, m.index];
    }
    return best ? best[0] : "";
  }
  const many = (t, q, n) => (t.match(q) || []).length >= n;
  const heads = (L) => {
    for (let i = 0; i < Math.min(L.length, 70); i++) {
      const t = " " + L.slice(i, i + 4).join(" ").toLowerCase().replace(/[^a-z]+/g, " ") + " ", has = (...w) => w.every((x) => t.includes(" " + x + " ")), n = (w) => t.split(" " + w + " ").length - 1;
      if (!/ (debit|debits|money) /.test(t)) continue;
      if (has("trans", "time", "after", "debit", "credit", "balance")) return "OPay";
      if (has("originating", "branch", "remarks", "debits", "credits")) return "GTBank";
      if (t.includes(" money ") && has("money", "in", "out", "category", "description", "balance", "from")) return "Kuda";
      if (has("money", "in", "out", "detail", "transaction", "id") && !has("balance")) return "PalmPay";
    }
    return "";
  };
  const layout = (t) => many(t, /(DEBIT|CREDIT)_0\b/gi, 2) ? "Moniepoint" : /money in/i.test(t) && /money out/i.test(t) && /to ?\/ ?from/i.test(t) && /category/i.test(t) ? "Kuda" : /originating branch/i.test(t) && /remarks/i.test(t) || many(t, /\bGTWORLD\b/gi, 3) ? "GTBank" : many(t, /\bo-?wealth\b/gi, 2) || /trans\. ?time/i.test(t) && /balance after/i.test(t) || /opay (wallet|digital)|\bo-?wealth balance which/i.test(t) ? "OPay" : /palmpay (has accepted|limited|account statement)/i.test(t) || /money in/i.test(t) && /money out/i.test(t) && /transaction detail/i.test(t) && /transaction id/i.test(t) ? "PalmPay" : "";
  function ofStatement(lines, file) {
    const J = lines.join(" ").replace(/\s+/g, " "), w = layout(J) || heads(lines);
    if (w) return w;
    const hd = [...new Set(lines.slice(0, 4).filter((l) => !/\d{4,}.*\d[.,]\d\d/.test(l)).map((l) => (SURE.find((b) => b[1].test(l)) || [])[0]).filter(Boolean))];
    if (hd.length === 1) return hd[0];
    const sc = {}, add = (t, w2) => {
      for (const [n, q] of SURE) if (q.test(t)) sc[n] = (sc[n] || 0) + w2;
    };
    let k = lines.findIndex((l) => /^\s*(\d+\s+)?(\d{1,2}[-\/. ](\d{1,2}|[a-z]{3,9})[-\/., ]+\d{2,4}|\d{4}-\d\d-\d\d)\b.*\d[.,]\d\d\b/i.test(l));
    if (k < 0) k = Math.min(30, lines.length);
    lines.slice(0, Math.min(k, 45)).forEach((l, n) => add(l, n < 8 ? 3 : 2));
    add(String(file || "").replace(/[_\-.+]+/g, " "), 4);
    for (const l of lines) {
      const m = /(?:www\.|@)([a-z0-9-]+)\.(?:com|ng|co|africa)/i.exec(l);
      if (m) add(m[1], 2);
    }
    const s = Object.entries(sc).sort((a, b) => b[1] - a[1]);
    return s.length && (s.length < 2 || s[0][1] > s[1][1]) ? s[0][0] : "";
  }
  const STOP = /^(nip|nibss|neft|rtgs|trf|tfr|trsf|tnf|transf|transfer|transfers|fip|uto|cip|ft|mob|mobile|app|ussd|web|pos|atm|int|inw|inward|outward|outw|cr|dr|credit|debit|payment|payments|pymt|pmt|instant|inter|intra|interbank|intrabank|bank|banking|online|internet|channel|via|ref|reference|session|id|no|number|acct|account|a\/c|ac|money|received|receive|sent|send|funds?|cash|deposit|withdrawal|own|self|others?|customers?|between|successful|ng|ngn|naira|lagos|abuja|plc|the|and|of|in|on|at|from|frm|to|for|by|trn|txn|trans|transaction|wallet|mfb|microfinance|savings|current|charge|charges|fee|vat|levy|commission|comm|reversal|rvsl|rev|mb|ib|etz|nxg|gtworld|eb|val|value|date)$/i;
  const NOTE = /^(rent|food|foodstuff|fuel|transport|tfare|school|fees|tuition|salary|gift|upkeep|airtime|data|loan|refund|balance|bal|part|full|contribution|thanks|thank|happy|birthday|wedding|support|help|groceries|shopping|delivery|goods|items?|medicine|drugs|hospital|offering|tithe|seed|monthly|weekly|daily|january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec|token|meter|subscription|sub|house|light|water|bill|bills|dinner|lunch|breakfast|project|work|job|pay|allowance|advance|dues|market|clothes?|shoes?|repairs?|service|purchase|order|invoice)$/i;
  const nice = (s) => s.toLowerCase().replace(/(^|[\s'-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  function clean(s) {
    let t = s.replace(/\b[a-z]*\d[\w*]*\b|[*#_]+/gi, " ").replace(/[^a-z .&'-]/gi, " ").replace(/(^|\s)[-.&']+(?=\s|$)/g, " ").replace(/\s+/g, " ").trim();
    for (const [, q] of SURE) t = t.replace(q, " ").replace(/\s+/g, " ").trim();
    let w = t.split(" ").filter(Boolean);
    while (w.length && STOP.test(w[0].replace(/\.$/, ""))) w.shift();
    while (w.length && (STOP.test(w[w.length - 1]) || w.length > 2 && NOTE.test(w[w.length - 1]))) w.pop();
    const k = w.findIndex((x) => /^(ref|via|session|for|to|from|frm|being|b\/o|trf|nip|transfer|payment)$/i.test(x));
    if (k > 0) w = w.slice(0, k);
    return w.slice(0, 6);
  }
  const okName = (w) => w.length >= 2 && w.filter((x) => x.replace(/[^a-z]/gi, "").length > 1).length >= 2 && !NOTE.test(w[0]) && w.filter((x) => NOTE.test(x)).length < w.length / 2;
  const MOVE = /\b(nip|nibss|neft|rtgs|trf|tfr|trsf|tnf|transf|transfers?|fip|uto|cip|ft|instant payment|sen[dt] to|send money|money received|received from|sent to|inward|outward|b\/o)\b/i, FEE = /\b(charge|charges|fee|vat|levy|commission|stamp dut|sms alert)\b/i;
  const CHAN = /\b(fbn ?mobile|firstmobile|gt ?world|alat|one ?bank|zenithmobile|u-?mobile|uba mobile|access ?more|accessmobile)\b/gi, tok = (s) => String(s || "").toLowerCase().replace(/[^a-z ]/g, " ").split(/\s+/).filter((w) => w.length > 2);
  const same = (a, b) => {
    const x = tok(a), y = tok(b), n = x.filter((w) => y.some((z) => z === w || w.length > 3 && z.startsWith(w) || z.length > 3 && w.startsWith(z))).length;
    return n >= 2 || n === 1 && Math.min(x.length, y.length) === 1;
  };
  function banksIn(t) {
    const o = [];
    for (const s of t.split(/[\/|:;,\\()@]+|\s+-+\s*|\s*-+\s+|(?<=[a-z])-(?=[a-z])/i)) {
      if (!s || !s.trim()) continue;
      const u = s.trim();
      if (/^palm$/i.test(u)) {
        o.push("PalmPay");
        continue;
      }
      if (/^skye$/i.test(u)) {
        o.push("Polaris Bank");
        continue;
      }
      const h = ALONE.find((b) => b[1].test(u));
      if (h) {
        o.push(h[0]);
        continue;
      }
      let best = null;
      for (const [n, q] of SURE) {
        const m = q.exec(u);
        if (m && (!best || m.index < best[1])) best = [n, m.index];
      }
      if (best) o.push(best[0]);
    }
    return o;
  }
  function of(r) {
    const x = String(r.x || ""), inn = !!r.i, t = x.replace(/\s+/g, " ").replace(/_/g, " "), me = r.hn || "";
    let n = r.who || "", b = r.wb ? bankIn(r.wb) || nice(r.wb) : "";
    if (n) return { n: nice(n).replace(/^([^,]+),\s*(.+)$/, "$2 $1"), b };
    if (r.f === "Cash" || r.bk === "Cash" || /^\s*(pos|web|atm)\b(?!.*\b(to|from|frm)\b)|\bpurchase\b|^\s*airtime/i.test(t) || FEE.test(t) && !/\b(to|from)\b/i.test(t) || !MOVE.test(t) && !/^\s*(from|to)\s/i.test(t) && !(/[|\/:]|\s-\s/.test(t) && (bankIn(t) || CHAN.test(t) || /^\s*(tnf|mob|nip|fip)\b/i.test(t)))) {
      CHAN.lastIndex = 0;
      return { n: "", b: "" };
    }
    CHAN.lastIndex = 0;
    const pm = PIPE.exec(t);
    if (pm && /[a-z]/i.test(pm[3])) {
      const v = pm[2].replace(/[^a-z .&'-]/gi, " ").replace(/\s+/g, " ").trim(), k = pm[3].replace(/\s+/g, " ").trim(), kb = bankIn(k);
      if (v && (kb || /bank|mfb|pay|microfinance|money/i.test(k))) return { n: nice(v), b: kb || nice(k).replace(/\bMfb\b/, "MFB") };
    }
    const good = (s) => {
      if (!s) return "";
      let y = s.split(/[\/|:;,]|\s-\s|-(?=\d)|-(?=\s*(?:trf|transfer|nip|ft|pymt)\b)|\s{2,}/i).map((z) => z.trim()).filter(Boolean);
      for (const z of y.slice(0, 2)) {
        if (ALONE.some((q) => q[1].test(z))) continue;
        const w = clean(z.replace(/[-\s]+$/, ""));
        if (w.length && (okName(w) || w.length === 1 && w[0].length > 2 && !NOTE.test(w[0]) && !STOP.test(w[0]))) return nice(w.join(" ").replace(/-+$/, ""));
      }
      return "";
    };
    const F = "(?:from|frm|fr|b\\/o|by order of|sender)", T = "(?:to|ifo|i\\.f\\.o|in favou?r of|beneficiary|recipient)", B0 = "(?:^|[\\s\\/|:;,(-])", A0 = "[\\s:\\/-]+(?:acct|account|a\\/c)?\\s*", C = [];
    let m = new RegExp(B0 + F + A0 + "(.+?)[\\s\\/|:;,-]+" + T + A0 + "(.+)$", "i").exec(t);
    if (m) C.push([good(m[1]), "f"], [good(m[2]), "t"]);
    else if (m = new RegExp(B0 + T + A0 + "(.+?)[\\s\\/|:;,-]+" + F + A0 + "(.+)$", "i").exec(t)) C.push([good(m[2]), "f"], [good(m[1]), "t"]);
    const want = inn ? "f" : "t";
    let hit = C.find((c) => c[1] === want && c[0] && !(me && same(c[0], me)));
    if (!hit && C.length) hit = C.find((c) => c[0] && me && !same(c[0], me));
    if (!hit) {
      const D = new RegExp(B0 + (inn ? F : T) + A0 + "(.+)$", "i").exec(t), v = D && good(D[1]);
      if (v && !(me && same(v, me))) hit = [v];
    }
    if (!hit) {
      const seg = t.split(/[\/|:;,\\]+|\s+-+\s*|\s*-+\s+|-/).filter((s) => s && !ALONE.some((q) => q[1].test(s))).map((s) => s.replace(new RegExp("^.*?\\b" + F + "\\s+", "i"), "")).map(clean).filter(okName).map((w) => nice(w.join(" "))).filter((v) => !(me && same(v, me)));
      if (seg.length) hit = [seg[0]];
    }
    n = hit ? hit[0] : "";
    let rest = n ? t.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), " ") : t;
    const all = banksIn(rest), oth = all.filter((k) => k !== r.bk);
    b = oth[0] || (all.length && banksIn(rest.replace(CHAN, " "))[0] || "");
    if (b && b === r.bk && me && new RegExp("[a-z]\\s*:\\s*" + r.bk.split(" ")[0], "i").test(rest)) b = "";
    return { n, b };
  }
  return { names, bankIn, ofStatement, of };
})();
if (typeof module !== "undefined") module.exports.Who = Who;
