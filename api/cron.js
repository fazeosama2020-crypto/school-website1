// ⏰ التذكيرات المجدولة (ملاحظة: off في مهام الإشراف تعني «من الجدول الرسمي» وليست «معطّلة») — يستدعيه GitHub Actions كل ٥ دقائق خلال الدوام (.github/workflows/school-cron.yml)
// • ملخص الصباح: مهام الإشراف والمناوبة وحصص الانتظار لكل معلم
// • قبل البداية بـ ١٥ دقيقة: تذكير بالإشراف/المناوبة
// • قبل الحصة بـ ٥ دقائق (lesLead): تذكير المعلم بحصته الرسمية، وبالاحتياط الثابت، وبحصة الانتظار المسندة (les / sbx / sub)
// • كل تذكير يُرسل مرة واحدة فقط: school-push-sent/{يوم}/{مفتاح}
// • الإعدادات (اختيارية): school-push-cfg = {off, morning, duty, sub, lead, mornAt}
const { sendTo, fbGet, fbPatch, ksa, flushHeld } = require("./_pushcore.js");
const { rasdTick } = require("./_rasd.js");
const DU_TY = { morn: ["الإشراف الصباحي", "06:40"], brk: ["إشراف الفسحة", "09:15"], pray: ["إشراف الصلاة", "11:50"], end: ["مناوبة نهاية الدوام", "12:35"], oth: ["مهمة إشراف", ""], mon: ["المناوبة اليومية", "06:30"] };
const DEF_TIMES = [["07:30", "08:15"], ["08:15", "09:00"], ["09:00", "09:45"], ["10:05", "10:45"], ["10:45", "11:25"], ["11:25", "12:05"], ["12:05", "12:45"]];
const ORD = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const toMin = t => { const m = String(t || "").match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
const fmt = t => { const m = toMin(t); if (m == null) return ""; const h = Math.floor(m / 60), mm = m % 60; return ar(`${((h + 11) % 12) + 1}:${String(mm).padStart(2, "0")}`) + (h < 12 ? " ص" : " م"); };
const cls = ck => { const [g, c] = String(ck || "").split("-"); return g && c ? `${ar(c)}/${ar(g)}` : String(ck || ""); };
const arr = v => Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : [];
const days = v => arr(v).filter(x => x !== null && x !== "").map(Number);

module.exports = async function handler(req, res) {
  if (process.env.CRON_KEY && (req.query || {}).key !== process.env.CRON_KEY) return res.status(401).json({ ok: false });
  try {
    const now = ksa(), day = now.slice(0, 10), nowM = toMin(now.slice(11, 16)), wd = new Date(day + "T12:00:00Z").getUTCDay();
    if (wd > 4) return res.status(200).json({ ok: true, skip: "weekend" });
    const [cfg0, duty, log, ttc, sentD, hdc, cvp, pxp] = await Promise.all([fbGet("school-push-cfg"), fbGet("school-duty"), fbGet(`school-ttlog/${day}`), fbGet("school-tt-cfg"), fbGet(`school-push-sent/${day}`), fbGet("school-hd-cfg"), fbGet("school-cv-plan"), fbGet("school-px/plan")]);
    // يوم دوام عن بعد (من صفحة «حضوري»): لا تذكير بالإشراف والمناوبة والزيارات
    const remD = ((hdc && hdc.rem) || {})[day]; const remote = !!remD;
    // التحضير بالحصص عن بعد: حصص اليوم (يحفظها الموقع عند تحديد اليوم) + مدة الحصة + ما حُضّر
    const [rplan, rcfg, ratt] = remote ? await Promise.all([fbGet(`school-rmt/plan/${day}`), fbGet("school-rmt/cfg"), fbGet(`school-rmt/att/${day}`)]) : [null, null, null];
    const C = { morning: true, duty: true, sub: true, les: true, sbx: true, lead: 15, lesLead: 5, mornAt: "06:05", ...(cfg0 || {}) };
    if (C.off) return res.status(200).json({ ok: true, skip: "off" });
    const D = duty || {}; if ((D.H || {})[day]) return res.status(200).json({ ok: true, skip: "holiday" });
    // إرسال الإشعارات المحجوزة من خارج الدوام عند بداية الدوام
    let heldSent = 0; if (nowM >= (toMin(C.qf) ?? 360)) heldSent = await flushHeld();
    const times = ttc && Array.isArray(ttc.times) && ttc.times.length ? ttc.times : DEF_TIMES;
    const sent = sentD || {}; const mark = {}; const out = [];
    const once = async (key, fn) => { if (sent[key] || mark[key]) return; mark[`school-push-sent/${day}/${key}`] = 1; mark[key] = 1; out.push([key, await fn()]); };
    // مهام الإشراف اليوم
    const slots = arr(D.S).filter(s => s && days(s.d).includes(wd)).map(s => { const T = DU_TY[s.ty] || DU_TY.oth; return { id: s.id, l: s.lbl || T[0], f: s.f || T[1], pl: s.pl || "", tn: arr(s.tn) }; });
    if (remote) slots.length = 0;
    const mon = remote ? null : (D.M || {})[day]; if (mon) slots.push({ id: "mon", l: "المناوبة اليومية", f: (D.cfg && D.cfg.monF) || "06:30", pl: "", tn: [mon] });
    // الزيارات الصفية وتبادل الزيارات اليوم
    const hm = t => { const m = String(t || "").match(/(\d{1,2}):(\d{2})/); if (!m) return ""; let h = +m[1]; if (h < 6) h += 12; return `${String(h).padStart(2, "0")}:${m[2]}`; };
    const visits = [];
    if (!remote) {
      arr(cvp).forEach(v => { if (!v || v.date !== day || !v.t || v.done || v.ev) return; visits.push({ id: "cv" + v.id, names: [v.t], l: "🎯 زيارة صفية لحصتك", f: hm(v.tm), d: `${v.p ? "الحصة " + v.p : ""}${v.c ? " • فصل " + v.c : ""}` }); });
      arr(pxp).forEach(v => { if (!v || v.date !== day || !v.host) return; const f = times[v.p] ? times[v.p][0] : ""; const per = `الحصة ${ORD[v.p] || ar(+v.p + 1)}${v.ck ? " • فصل " + cls(v.ck) : ""}`;
        visits.push({ id: "pxh" + v.id, names: [v.host.n], l: "🤝 يزور حصتك زملاء", f, d: `${per} • ${arr(v.vis).map(x => x.n).join("، ")}` });
        const vn = arr(v.vis).map(x => x.n).filter(Boolean); if (vn.length) visits.push({ id: "pxv" + v.id, names: vn, l: "🤝 زيارة تبادلية لحصة أ. " + v.host.n, f, d: per }); });
    }
    // عن بعد: لا تنبيهات احتياط
    const subs = remote ? [] : Object.entries(log || {}).filter(([, v]) => v && v.st === "sub" && v.sub != null && v.sub !== "" && !v.pm).map(([k, v]) => { const [, p, ck] = k.split("_"); return { k, p: +p, ck, ti: +v.sub }; });
    // الجدول المعتمد: الحصص الرسمية والاحتياط الثابت لليوم
    const tt = remote ? null : await fbGet("school-tt");
    const dn = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"][wd];
    const tdi = tt && Array.isArray(tt.D) ? tt.D.findIndex(x => String(x).replace("الإثنين", "الاثنين") === dn) : -1;
    const subKey = new Set(subs.map(s => s.ti + "_" + s.p));
    const fixSb = []; const lessons = [];
    if (tt && tdi >= 0) {
      const R = (tt.RS && tt.RS[tt.D[tdi]]) || (tt.R && tt.R[tt.D[tdi]]) || [];
      for (let p = 0; p < times.length; p++) days(R[p]).slice(0, 6).forEach((ti, r) => { if (ti >= 0 && !subKey.has(ti + "_" + p)) fixSb.push({ ti, p, r: r + 1 }); });
      Object.entries(tt.C || {}).forEach(([ck, G]) => arr(G && G[tdi]).forEach((c, p) => { if (!c || c[1] == null || +c[1] < 0) return; const g = (log || {})[`${tdi}_${p}_${ck}`]; if (g && (g.st === "sub" || g.st === "absent")) return; lessons.push({ ti: +c[1], p, ck, s: ((tt.SA || [])[c[0]]) || ((tt.S || [])[c[0]]) || "" }); }));
    }
    const LL = Math.max(1, +C.lesLead || 5);
    const lwin = p => { const st = toMin(times[p] && times[p][0]); if (st == null) return 0; const left = st - nowM; return left > 0 && left <= LL + 4 ? left : 0; }; // +٤ دقائق هامش لتأخر جدولة GitHub
    // ① ملخص الصباح (مرة واحدة)
    if (C.morning && nowM >= toMin(C.mornAt) && nowM < toMin(C.mornAt) + 120) await once("morning", async () => {
      const by = {}; slots.forEach(s => s.tn.forEach(n => { (by[n] = by[n] || []).push(`${s.l} ${fmt(s.f)}${s.pl ? " (" + s.pl + ")" : ""}`); }));
      visits.forEach(v => v.names.forEach(n => { (by[n] = by[n] || []).push(`${v.l}${v.f ? " " + fmt(v.f) : ""}${v.d ? " (" + v.d + ")" : ""}`); }));
      let n = 0; for (const [name, L] of Object.entries(by)) { const r = await sendTo({ names: [name] }, { title: "📋 مهامك اليوم", body: L.join(" • "), url: "/#teacher:duty", urlA: "/#staff:duty", tag: "morning-duty" }); n += (r && r.sent) || 0; }
      const bt = {}; subs.forEach(s => { (bt[s.ti] = bt[s.ti] || []).push(`الحصة ${ORD[s.p] || ar(s.p + 1)} ${cls(s.ck)}`); }); fixSb.forEach(s => { (bt[s.ti] = bt[s.ti] || []).push(`الحصة ${ORD[s.p] || ar(s.p + 1)} (احتياط ${ar(s.r)})`); });
      for (const [ti, L] of Object.entries(bt)) { const r = await sendTo({ ti: [+ti] }, { title: "🛡️ حصص الانتظار المسندة إليك اليوم", body: L.join(" • "), url: "/#teacher:sched", urlA: "/#staff:tt", tag: "morning-sub" }); n += (r && r.sent) || 0; }
      return n;
    });
    // ② قبل بداية الإشراف بدقائق
    if (C.duty) for (const s of slots) { const st = toMin(s.f); if (st == null || !s.tn.length) continue; const left = st - nowM;
      if (left > 0 && left <= C.lead) await once("du-" + s.id + "-" + String(s.f).replace(":", ""), () => sendTo({ names: s.tn }, { title: `⏰ ${s.l} الساعة ${fmt(s.f)}`, body: `${s.pl ? "المكان: " + s.pl + " • " : ""}بعد ${ar(left)} دقيقة`, url: "/#teacher:duty", urlA: "/#staff:duty", tag: "du-" + s.id, urgent: 1 })); }
    // ②ب قبل الزيارات بدقائق
    for (const v of visits) { const st = toMin(v.f); if (st == null) continue; const left = st - nowM;
      if (left > 0 && left <= C.lead) await once("vi-" + v.id + "-" + String(v.f).replace(":", ""), () => sendTo({ names: v.names }, { title: `⏰ ${v.l} الساعة ${fmt(v.f)}`, body: `${v.d ? v.d + " • " : ""}بعد ${ar(left)} دقيقة`, url: "/#teacher", tag: "vi-" + v.id, urgent: 1 })); }
    // ③ قبل حصة الانتظار المسندة / الاحتياط الثابت / الحصة الرسمية بخمس دقائق
    if (C.sub) for (const s of subs) { const left = lwin(s.p); if (!left) continue;
      await once("sb-" + s.k, () => sendTo({ ti: [s.ti] }, { title: `⏰ حصة انتظار بعد ${ar(left)} دقائق`, body: `الحصة ${ORD[s.p] || ar(s.p + 1)} — فصل ${cls(s.ck)} • تبدأ ${fmt(times[s.p][0])} • وقّع الاستلام من الموقع`, url: "/#teacher:sbsign", tag: "sb-" + s.p, urgent: 1 })); }
    if (C.sbx) for (const s of fixSb) { const left = lwin(s.p); if (!left) continue;
      await once(`sx-${s.p}-${s.ti}`, () => sendTo({ ti: [s.ti] }, { title: `🛡️ احتياط ${ar(s.r)} بعد ${ar(left)} دقائق`, body: `الحصة ${ORD[s.p] || ar(s.p + 1)} • تبدأ ${fmt(times[s.p][0])} • كن جاهزًا ووقّع الاستلام`, url: "/#teacher:sbsign", tag: "sx-" + s.p })); }
    if (C.les) { const byP = {}; lessons.forEach(l => { (byP[l.p] = byP[l.p] || []).push(l); });
      for (const [p0, L] of Object.entries(byP)) { const p = +p0, left = lwin(p); if (!left) continue;
        for (const l of L) await once(`ls-${p}-${l.ti}`, () => sendTo({ ti: [l.ti] }, { title: `⏰ حصتك ${ORD[p] || ar(p + 1)} بعد ${ar(left)} دقائق`, body: `${l.s ? l.s + " — " : ""}فصل ${cls(l.ck)} • تبدأ ${fmt(times[p][0])}`, url: "/#teacher:sbsign", tag: "ls-" + p })); } }
    // ④ الدوام عن بعد: تذكير المعلم عند بداية حصته بتحضير طلابه، وتنبيه بعد نهايتها إن لم يحضّر
    if (remote && rplan) { const L0 = Math.max(10, +(rcfg || {}).len || 35), G0 = Math.max(0, +(rcfg || {}).gap || 0), S0 = toMin(remD.s || "07:30") ?? 450;
      const rt = p => [S0 + p * (L0 + G0), S0 + p * (L0 + G0) + L0]; const hm2 = m => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
      const les = Object.values(rplan).filter(Boolean).map(L => { const g = (log || {})[`${L.di}_${L.p}_${L.ck}`]; return g && g.st === "sub" && g.sub != null && g.sub !== "" && !g.pm ? { ...L, ti: +g.sub, tn: "" } : L; });
      const grp = (arr2) => { const o = {}; arr2.forEach(L => { const k = L.ti >= 0 ? "t" + L.ti : "n" + L.tn; (o[k] = o[k] || []).push(L); }); return Object.values(o); };
      const ps = [...new Set(les.map(L => +L.p))];
      for (const p of ps) { const [a, b] = rt(p); const atP = les.filter(L => +L.p === p);
        if (nowM >= a - 3 && nowM < a + 5) for (const G of grp(atP)) { const L = G[0]; await once(`rp-${p}-${L.ti >= 0 ? L.ti : L.tn}`, () => sendTo({ ti: L.ti >= 0 ? [L.ti] : [], names: L.tn ? [L.tn] : [] }, { title: `📋 حضّر طلاب الحصة ${ORD[p] || ar(p + 1)}`, body: `${G.map(x => "فصل " + cls(x.ck) + (x.s ? " • " + x.s : "")).join(" ، ")} • ${fmt(hm2(a))}–${fmt(hm2(b))}`, url: "/#teacher", tag: "rp-" + p, urgent: 1 })); }
        if (nowM >= b + 5 && nowM < b + 15) { const miss = atP.filter(L => !(((ratt || {})[L.ck] || {})["p" + p] || {}).at); for (const G of grp(miss)) { const L = G[0]; await once(`rm-${p}-${L.ti >= 0 ? L.ti : L.tn}`, () => sendTo({ ti: L.ti >= 0 ? [L.ti] : [], names: L.tn ? [L.tn] : [] }, { title: `⚠️ لم تُحضّر الحصة ${ORD[p] || ar(p + 1)}`, body: G.map(x => "فصل " + cls(x.ck)).join(" ، ") + " — افتح بوابة المعلم وحضّرها الآن", url: "/#teacher", tag: "rm-" + p, urgent: 1 })); } } } }
    // ⑤ ملخص الأسبوع للقائد — الخميس بعد ١٢:٢٠ (مرة واحدة)
    if (wd === 4 && nowM >= 740 && nowM < 860) await once("weekly", async () => {
      const dayK = (n) => { const d = new Date(day + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
      const W = [-4, -3, -2, -1, 0].map(dayK), P = [-11, -10, -9, -8, -7].map(dayK);
      const [ix, ixP, hd, far, staff, ...lgs] = await Promise.all([Promise.all(W.map(k => fbGet(`school-mattend-index/${k}`))), Promise.all(P.map(k => fbGet(`school-mattend-index/${k}`))), fbGet("school-hd"), fbGet("school-hd-faris"), fbGet("school-staff2"), ...W.map(k => fbGet(`school-ttlog/${k}`))]);
      const sAbs = L => L.reduce((t, x) => t + (+((x || {}).absent) || 0), 0); const a1 = sAbs(ix), a0 = sAbs(ixP);
      let tAbs = 0, fPend = 0; Object.entries(hd || {}).forEach(([hk, r]) => Object.entries(r || {}).forEach(([dk, x]) => { if (!W.includes(dk) || !x || x.void) return; const ab = x.fx === "abs" || (/غياب/.test(String(x.st || "")) && x.ph !== "m") || (x.rm && !x.a && !/استئذان|مهمة|انتداب|إجازة|اجازة/.test(String(x.st || "")) && !x.fx); if (ab) { tAbs++; if (!(((far || {})[hk] || {})[dk] || {}).at) fPend++; } }));
      let nL = 0, nA = 0; lgs.forEach(o => Object.values(o || {}).forEach(v => { if (v && v.st === "late") nL++; if (v && v.st === "absent") nA++; }));
      const pr = Object.values(staff || {}).filter(x => x && x.role === "principal").map(x => x.name).filter(Boolean);
      const tr = a0 ? (a1 > a0 ? `↑ ${ar(Math.round((a1 - a0) / a0 * 100))}٪` : a1 < a0 ? `↓ ${ar(Math.round((a0 - a1) / a0 * 100))}٪` : "=") : "";
      const body = `غياب الطلاب ${ar(a1)}${tr ? ` (${tr} عن الأسبوع الماضي)` : ""} • غياب المعلمين ${ar(tAbs)} يوم${fPend ? ` (${ar(fPend)} لم يُدخل في فارس)` : ""} • ملاحظات الحصص: تأخر ${ar(nL)} وغياب ${ar(nA)}`;
      const r = await sendTo(pr.length ? { names: pr } : { roles: ["a"] }, { title: "🧭 ملخص الأسبوع — لوحة القائد", body, url: "/#staff:lead", tag: "weekly" }); return r; });
    // ⑥ محاسبة الدوام: تنبيه الغياب الذي بلغ مهلة فارس (٨:٣٠)، وإحصائية الشهر المنتهي (أول يوم دوام من الشهر ٨:٠٠)
    { const yr = { s: "2027-01-01", fd: 5, ...((hdc || {}).yr || {}) }; const shift = (k, n) => { const d = new Date(k + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }; const gap = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 864e5);
      const isAbs = x => x && !x.void && (x.fx === "abs" || (!x.fx && /غياب/.test(String(x.st || "")))) && (x.ph !== "m" || x.rm); const MN = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
      const hdLoad = async () => { const [hd, nm, far, es, hol, staff] = await Promise.all(["school-hd", "school-hd-t", "school-hd-faris", "school-hd-esc", "school-mholx", "school-staff2"].map(p => fbGet(p).catch(() => null))); const off = k => { const w = new Date(k + "T12:00:00Z").getUTCDay(); const h = (hol || {})[k]; return w > 4 || (!!h && !(h && h.work)); }; const A = []; Object.entries(hd || {}).forEach(([hk, r]) => Object.entries(r || {}).forEach(([k, x]) => { if (!off(k) && isAbs(x)) A.push({ hk, k, n: ((nm || {})[hk] || {}).n || "", f: !!(((far || {})[hk] || {})[k] || {}).at, e: !!(((es || {})[hk] || {})[k] || {}).at }); })); const pr = Object.values(staff || {}).filter(x => x && x.role === "principal").map(x => x.name).filter(Boolean); return { A, to: pr.length ? { names: pr } : { roles: ["a"] } }; };
      if (nowM >= 510 && nowM < 600) await once("faris-due", async () => { const { A, to } = await hdLoad(); const back = wd === 0 ? 3 : 1; const L = A.filter(x => !x.f && !x.e && x.k >= ((hdc || {}).farisFrom || yr.s) && gap(x.k, day) >= yr.fd && gap(x.k, day) - back < yr.fd); if (!L.length) return "none"; const N = [...new Set(L.map(x => x.n))];
        return sendTo(to, { title: `⛔ غياب مضى عليه ${ar(yr.fd)} أيام ولم يُدخل في فارس`, body: `${N.slice(0, 5).join("، ")}${N.length > 5 ? ` و${ar(N.length - 5)} غيرهم` : ""} — يُرفع إلى متابعة الدوام`, url: "/#dwm", tag: "faris-due" }); });
      const first = (() => { for (let d = 1; d < +day.slice(8); d++) { const w = new Date(`${day.slice(0, 8)}${String(d).padStart(2, "0")}T12:00:00Z`).getUTCDay(); if (w <= 4) return false; } return true; })();
      if (first && nowM >= 480 && nowM < 600) await once("hd-month", async () => { const pm = shift(day.slice(0, 8) + "01", -1).slice(0, 7); const { A, to } = await hdLoad(); const L = A.filter(x => x.k.startsWith(pm)); const ff = (hdc || {}).farisFrom || yr.s, p = L.filter(x => !x.f && x.k >= ff).length, w = L.filter(x => x.k >= ff).length;
        return sendTo(to, { title: `🗓️ إحصائية الدوام لشهر ${MN[+pm.slice(5) - 1]}`, body: `${ar(L.length)} يوم غياب لـ ${ar(new Set(L.map(x => x.hk)).size)} موظفاً${p ? ` • ${ar(p)} لم يُدخل في فارس` : w ? " • كلها أُدخلت في فارس" : ""}. افتح الصفحة لتفاصيل التأخر وإقفال الشهر.`, url: "/#dwm", tag: "hd-month" }); }); }
    // 📲 متابعة رصد الحضور في مدرستي: تنبيه بعد كل حصة + التقرير اليومي (api/_rasd.js)
    if (!remote) { try { out.push(["rasd", await rasdTick({ day, nowM, once, sendTo, fbGet, times })]); } catch (e) { out.push(["rasd-err", e.message]); } }
    const marks = Object.fromEntries(Object.entries(mark).filter(([k]) => k.startsWith("school-push-sent/")));
    if (Object.keys(marks).length) await fbPatch(marks);
    const dbg = (req.query || {}).debug ? { remote, rmtLessons: rplan ? Object.keys(rplan).length : 0, list: slots.map(s => `${s.f || "?"} ${s.l} ← ${s.tn.join("، ")}`), visits: visits.map(v => `${v.f || "?"} ${v.l} ← ${v.names.join("، ")}`), les: lessons.length, fix: fixSb.length, sb: subs.map(s => `ح${s.p + 1} ${s.ck} ← ${s.ti}`), lead: C.lead, now: nowM } : {};
    return res.status(200).json({ ok: true, at: now.slice(11, 16), heldSent, slots: slots.length, subs: subs.length, done: out, ...dbg });
  } catch (e) {
    return res.status(500).json({ ok: false, msg: e.message });
  }
};
