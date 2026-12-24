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
      else if (/^(description|narration|details?|remarks?|particulars?|narrative|transactiondetails)$/.test(t)) put("desc", w);
    });
    if (col.out || col.in) delete col.amt;
    return col.date && (col.out || col.in || col.amt) && Object.keys(col).length >= 3 ? col : null;
  }
  const NOISE = /^(page\b|\d+ of \d+|generated|printed|account (name|number|no)|opening balance|closing balance|total\b|statement (of|period)|branch\b|disclaimer|for (enquir|complain)|this is (a|an) (computer|system))/i;
  function parse(pages) {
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
    const mdy = b > 0 && a === 0;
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
          const words = [];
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
            if (s) words.push(s);
          });
          row.desc.push({ y: l.y, s: words.join(" ") });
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
          if (dt && !nums.length && l.cells.length > 1) missed++;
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
          const s = l.cells.filter(okx).map((c) => c.s).join(" ").trim();
          if (!s) continue;
          let r = null;
          if (centred) r = pageRows.reduce((p, q) => Math.abs(q.y - l.y) < Math.abs(p.y - l.y) ? q : p);
          else for (const q of pageRows) if (q.y < l.y) r = q;
          if (!r) continue;
          const near = Math.min(...r.desc.map((d) => Math.abs(d.y - l.y)), Math.abs(r.y - l.y));
          const walled = loose.some((c) => c.cut && c.y > Math.min(r.y, l.y) && c.y < Math.max(r.y, l.y));
          if (near < l.h * 2.6 && !walled) r.desc.push({ y: l.y, s });
        }
      }
    }
    const out = rows.map((r) => ({ d: r.date, x: r.desc.sort((p, q) => p.y - q.y).map((d) => d.s).filter(Boolean).join(" ").replace(/\s+/g, " ").trim().slice(0, 160), o: r.out, i: r.in, b: r.bal, g: r.guess ? 1 : 0 }));
    return { ...reconcile(out), missed };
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
  const RULES = [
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
  const CATS = [...RULES.map((r) => r[0]), "Other", "Own transfers"];
  const norm = (s) => s.toLowerCase().replace(/[^a-z ]+/g, " ").split(/\s+/).filter((w) => w.length > 2 && !/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|ref|from|nip|trf|the|and|for|ngn|via|web|pos|mob)$/.test(w)).slice(0, 4).join(" ");
  function category(r, rules) {
    const k = norm(r.x);
    if (k && rules && Object.prototype.hasOwnProperty.call(rules, k)) return rules[k];
    if (r.i && !r.o) return /piggy ?vest|piggytech|cowry ?wise|safelock|rise ?vest/i.test(r.x) && !/interest/i.test(r.x) ? "Own transfers" : "Money in";
    const t = r.x.toLowerCase();
    if (/salary|own account|\bself\b/.test(t) && /own account|\bself\b/.test(t)) return "Own transfers";
    const h = RULES.find((q) => q[1].test(t));
    return h ? h[0] : "Other";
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
      const base = [r.d, r.o, r.i, r.b == null ? "n" + norm(r.x) : r.b].join("|");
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
  return { parse, reconcile, category, pairs, withIds, norm, CATS, dateAt, money, toLines };
})();
if (typeof module !== "undefined") module.exports = Statement;
