// 📊 «المحلل الذكي» — تقرير يومي وأسبوعي آلي عن أداء المدرسة، مع قائمة ما لم يُنجز وما يحتاج متابعة
// • يستدعيه GitHub Actions: يومياً بعد الدوام (mode=daily) ويوم الخميس (mode=weekly) — انظر .github/workflows/brief.yml
// • ويستدعيه المدير من صفحة «المحلل الذكي» (POST {hash, mode}) لتحديث التقرير فوراً
// • يحسب الأرقام من قاعدة البيانات، ويرسل إلى الذكاء الاصطناعي الأرقام فقط (لا أسماء طلاب ولا معلمين)، ثم يحفظ التقرير ويرسل إشعاراً للمدير
// • المفتاح ANTHROPIC_API_KEY في Vercel (نفس مفتاح «درسي الذكي»)؛ وإن لم يوجد يُكتب التقرير بقواعد ثابتة دون ذكاء اصطناعي
// • الحفظ: school/school-brief/{daily|weekly}/{مفتاح} • الإعدادات (اختيارية): school/school-brief-cfg = {off, noDaily, noWeekly, noAI, to:[أسماء المستلمين]}
const { sendTo, fbGet, fbPatch, ksa } = require("./_pushcore.js");
const FB = "https://school-faza-default-rtdb.firebaseio.com/school";
const MODELS = (process.env.AI_MODEL ? [process.env.AI_MODEL] : []).concat(["claude-sonnet-5-5", "claude-sonnet-4-5"]);
const ALLOWED = ["https://school-website1-sigma.vercel.app"];
const arr = v => Array.isArray(v) ? v.filter(Boolean) : v && typeof v === "object" ? Object.values(v).filter(Boolean) : [];
const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const pct = (a, b) => b ? Math.round(a / b * 1000) / 10 : null;
const cls = ck => { const [g, c] = String(ck || "").split("-"); const G = { 1: "أول", 2: "ثاني", 3: "ثالث" }; return g && c ? `${G[g] || g} متوسط / ${ar(c)}` : String(ck || ""); };
const addD = (d, n) => { const x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const wdOf = d => new Date(d + "T12:00:00Z").getUTCDay();
async function fbRange(node, f, t) {
  try { const r = await fetch(`${FB}/${node}.json?orderBy=${encodeURIComponent('"$key"')}&startAt=${encodeURIComponent(`"${f}"`)}&endAt=${encodeURIComponent(`"${t}~"`)}`); const j = await r.json(); if (j && typeof j === "object" && !j.error) return j; if (j === null) return {}; } catch {}
  const all = obj(await fbGet(node)); const o = {}; Object.entries(all).forEach(([k, v]) => { if (k >= f && k <= t + "~") o[k] = v; }); return o;
}
// أيام الدوام بين تاريخين (الأحد–الخميس، دون الإجازات)
const schoolDays = (f, t, H) => { const o = []; for (let d = f; d <= t; d = addD(d, 1)) if (wdOf(d) <= 4 && !H[d]) o.push(d); return o; };

// ── حساب مؤشرات فترة
function periodStats(days, att, late, bn, sd, nStu) {
  let seats = 0, absN = 0, rec = 0; const recDays = new Set();
  days.forEach(d => Object.values(obj(att[d])).forEach(r => { if (!r) return; seats += +r.total || 0; absN += arr(r.absent).length; rec++; recDays.add(d); }));
  const lateN = days.reduce((t, d) => t + Object.keys(obj(late[d])).length, 0);
  const bnN = days.reduce((t, d) => t + Object.keys(obj(bn[d])).length, 0);
  let sdN = 0; Object.values(sd).forEach(byD => days.forEach(d => { sdN += Object.keys(obj(obj(byD)[d])).length; }));
  return { days: days.length, recDays: recDays.size, attRate: seats ? Math.round((1 - absN / seats) * 1000) / 10 : null, absN, lateN, bnN, sdN, latePer100: nStu && recDays.size ? Math.round(lateN / recDays.size / nStu * 1000) / 10 : null };
}

async function build(mode, day, H) {
  const isW = mode === "weekly";
  // الفترات: اليومي = اليوم مقابل متوسط آخر ٥ أيام دوام • الأسبوعي = هذا الأسبوع مقابل الأسبوع الماضي
  const wkStart = addD(day, -wdOf(day)); const prevWkStart = addD(wkStart, -7);
  const curDays = isW ? schoolDays(wkStart, addD(wkStart, 4), H) : [day];
  const prevDays = isW ? schoolDays(prevWkStart, addD(prevWkStart, 4), H) : schoolDays(addD(day, -10), addD(day, -1), H).slice(-5);
  const f30 = addD(day, -30); const from = [prevDays[0] || day, f30].sort()[0];
  const [ros, att, late, bn, cfgIn, staff, lic, tasks, opp, voice, circ, sig, absx] = await Promise.all([
    fbGet("school-mroster"), fbRange("school-mattend", from, day), fbRange("school-mlate", from, day), fbRange("school-bnotes", from, day), fbGet("school-insight-cfg"),
    fbGet("school-staff2"), fbGet("school-license2"), fbGet("school-tasks"), fbGet("school-opp"), fbGet("school-voice"), fbGet("school-circ"), fbGet("school-circ-sig"), fbGet("school-absx")]);
  const CK = Object.keys(obj(ros)).filter(ck => arr(obj(ros[ck]).students).length).sort();
  const STU = {}; CK.forEach(ck => arr(obj(ros[ck]).students).forEach(s => { if (s && s.id) STU[s.id] = { id: s.id, name: s.name, ck, abs: 0, late: 0, bn: 0 }; }));
  const nStu = Object.keys(STU).length;
  const sd = {}; await Promise.all(CK.map(async ck => { sd[ck] = await fbRange(`school-sdaily/${ck}`, from, day); }));
  const cur = periodStats(curDays, att, late, bn, sd, nStu), prev = periodStats(prevDays, att, late, bn, sd, nStu);
  // الإنذار المبكر (آخر ٣٠ يوماً): غياب بدون عذر + تأخر + ملاحظات سلوكية
  const C = { abs: 3, late: 3, beh: 3, ...obj(cfgIn) }; const exc = (d, id) => { const x = obj(obj(absx)[d])[id]; return x && (x.s === "e" || x === "e"); };
  Object.entries(att).forEach(([d, byC]) => { if (d < f30) return; Object.values(obj(byC)).forEach(r => arr(r && r.absent).forEach(a => { if (a && STU[a.id] && !exc(d, a.id)) STU[a.id].abs++; })); });
  Object.entries(late).forEach(([d, L]) => { if (d < f30) return; Object.values(obj(L)).forEach(r => { if (r && STU[r.id]) STU[r.id].late++; }); });
  Object.entries(bn).forEach(([d, L]) => { if (d < f30) return; Object.values(obj(L)).forEach(r => { if (r && STU[r.sid]) STU[r.sid].bn++; }); });
  Object.values(STU).forEach(s => { let p = 0; if (s.abs >= C.abs * 2) p += 3; else if (s.abs >= C.abs) p += 2; if (s.late >= C.late * 2) p += 3; else if (s.late >= C.late) p += 2; if (s.bn >= C.beh * 2) p += 2; else if (s.bn >= C.beh) p += 1; s.pts = p; s.lvl = p >= 4 ? "r" : p >= 2 ? "y" : "g"; });
  const risk = { r: Object.values(STU).filter(s => s.lvl === "r").length, y: Object.values(STU).filter(s => s.lvl === "y").length };
  const topRisk = Object.values(STU).filter(s => s.lvl === "r").sort((a, b) => b.pts - a.pts || b.abs - a.abs).slice(0, 12).map(s => ({ n: s.name, ck: cls(s.ck), abs: s.abs, late: s.late, bn: s.bn, pts: s.pts }));
  const riskByC = CK.map(ck => { const X = Object.values(STU).filter(s => s.ck === ck); return { ck, n: X.length, r: X.filter(s => s.lvl === "r").length, y: X.filter(s => s.lvl === "y").length }; }).sort((a, b) => (b.r * 2 + b.y) / (b.n || 1) - (a.r * 2 + a.y) / (a.n || 1)).slice(0, 5);
  // المهام المسندة (الخطة التشغيلية والتقويم الخارجي)
  const T = arr(tasks); const tk = { tot: T.length, done: T.filter(x => x.st === "done").length, sub: T.filter(x => x.st === "sub").length, rev: T.filter(x => x.st === "rev").length, late: T.filter(x => x.st !== "done" && x.due && x.due < day).length };
  // برامج الخطة التشغيلية
  const P = arr(opp).filter(p => p && p.t); const opS = P.map(p => { const pr = arr(p.proc); const dn = pr.filter(x => x.done).length; const prog = pr.length ? Math.round(dn / pr.length * 100) : 0; const st = p.st === "hold" ? "hold" : prog >= 100 ? "done" : p.to && p.to < day ? "late" : prog > 0 || (p.from && p.from <= day) ? "run" : "wait"; return { t: p.t, to: p.to || "", by: p.exec || p.by || "", prog, st }; });
  const op = { tot: opS.length, done: opS.filter(x => x.st === "done").length, late: opS.filter(x => x.st === "late").length, run: opS.filter(x => x.st === "run").length, wait: opS.filter(x => x.st === "wait").length, avg: opS.length ? Math.round(opS.reduce((t, x) => t + x.prog, 0) / opS.length) : null };
  // صوتك مسموع
  const V = arr(voice).filter(x => x && x.id && !x.hide); const vNew = V.filter(x => !(x.rep || arr(x.reps).length || x.st === "done")); const vOld = vNew.filter(x => x.at && Date.now() - x.at > 3 * 864e5);
  // التعاميم الحديثة وتوقيع المعلمين
  const nT = Math.max(arr(lic).length, 1); const CR = arr(circ).filter(c => c && c.id && (c.at || 0) > Date.now() - 21 * 864e5).map(c => ({ t: c.title || "تعميم", s: Object.keys(obj(obj(sig)[c.id])).length })).map(c => ({ ...c, p: Math.round(c.s / nT * 100) })).filter(c => c.p < 80).sort((a, b) => a.p - b.p).slice(0, 5);
  // الفصول التي لم يُرصد غيابها اليوم + التي لم تُرصد لها متابعة يومية هذا الأسبوع
  const isSchoolDay = wdOf(day) <= 4 && !H[day];
  const attMiss = isSchoolDay ? CK.filter(ck => !obj(att[day])[ck]) : [];
  const wkDays = schoolDays(wkStart, day, H); const sdMiss = CK.filter(ck => !wkDays.some(d => Object.keys(obj(obj(sd[ck])[d])).length));
  // قائمة «ما لم يُنجز / يحتاج متابعة» (للمدير — تبقى داخل الموقع)
  const pend = [];
  if (attMiss.length) pend.push({ ic: "📋", sev: 3, t: `لم يُرصد غياب ${ar(attMiss.length)} فصلاً اليوم`, d: attMiss.map(cls).join("، "), pg: "attendance" });
  T.filter(x => x.st !== "done" && x.due && x.due < day).slice(0, 10).forEach(x => pend.push({ ic: "⏰", sev: 3, t: `مهمة متأخرة: ${x.title || x.refT || "مهمة"}`, d: `المسند إليه: ${x.to || "—"} • الموعد ${x.due} • الإنجاز ${ar(+x.prog || 0)}٪`, pg: "opplan" }));
  if (tk.sub) pend.push({ ic: "📤", sev: 2, t: `${ar(tk.sub)} مهمة بانتظار اعتمادك`, d: "سلّمها المنفذون وتنتظر الاعتماد أو التوجيه", pg: "opplan" });
  opS.filter(x => x.st === "late").slice(0, 8).forEach(x => pend.push({ ic: "🎯", sev: 2, t: `برنامج متأخر في الخطة التشغيلية: ${x.t}`, d: `انتهى موعده ${x.to} • الإنجاز ${ar(x.prog)}٪${x.by ? " • المنفذ: " + x.by : ""}`, pg: "opplan" }));
  if (vOld.length) pend.push({ ic: "🗣️", sev: 2, t: `${ar(vOld.length)} رسالة من أولياء الأمور بلا رد منذ أكثر من ٣ أيام`, d: "صوتك مسموع", pg: "voice" });
  CR.forEach(c => pend.push({ ic: "📜", sev: 1, t: `تعميم لم يكتمل توقيعه: ${c.t}`, d: `وقّع ${ar(c.s)} من ${ar(nT)} (${ar(c.p)}٪)`, pg: "circulars" }));
  if (sdMiss.length && wkDays.length >= 2) pend.push({ ic: "📒", sev: 1, t: `${ar(sdMiss.length)} فصلاً بلا متابعة يومية من المعلمين هذا الأسبوع`, d: sdMiss.map(cls).join("، "), pg: "studentperf" });
  if (risk.r) pend.push({ ic: "🚨", sev: 2, t: `${ar(risk.r)} طالباً في مستوى الخطر (آخر ٣٠ يوماً)`, d: topRisk.slice(0, 5).map(s => `${s.n} (${cls(s.ck)})`).join("، "), pg: "insights" });
  pend.sort((a, b) => b.sev - a.sev);
  const m = { nStu, nCls: CK.length, cur, prev, risk, tk, op, voice: { new: vNew.length, old: vOld.length, tot: V.length }, circLow: CR.length, attMiss: attMiss.length, sdMiss: sdMiss.length };
  return { m, pend, topRisk, riskByC: riskByC.map(c => ({ ...c, cn: cls(c.ck) })), curDays, prevDays, isSchoolDay };
}

// ── الذكاء الاصطناعي: يرى الأرقام فقط
const SYS = "أنت مستشار قيادة مدرسية خبير في مدارس وزارة التعليم بالمملكة العربية السعودية (المرحلة المتوسطة)، تكتب لمدير المدرسة تقريراً تحليلياً موجزاً من مؤشرات رقمية فقط. اكتب بالعربية الفصحى الواضحة، بنبرة مهنية مشجعة وصريحة، وركّز على المقارنة بين الفترتين، وعلى الأسباب المحتملة والقرارات العملية القابلة للتنفيذ هذا الأسبوع، مع ذكر المسؤول بالدور (الوكيل، الموجه الطلابي، رائد النشاط، المعلمون، المدير). لا تخترع أرقاماً غير موجودة. أعد JSON فقط بالشكل: {\"headline\":\"جملة واحدة\",\"summary\":\"فقرة من ٣–٤ جمل\",\"good\":[\"...\"],\"watch\":[\"...\"],\"actions\":[{\"t\":\"القرار\",\"who\":\"الدور\",\"when\":\"المدة\"}],\"score\":رقم من ١٠٠ يمثل الحالة العامة}. good و watch من ٢ إلى ٤ عناصر، و actions من ٣ إلى ٥.";
async function aiWrite(mode, R) {
  const key = process.env.ANTHROPIC_API_KEY; if (!key) return null;
  const data = { نوع_التقرير: mode === "weekly" ? "أسبوعي: هذا الأسبوع مقابل الأسبوع الماضي" : "يومي: اليوم مقابل متوسط آخر ٥ أيام", عدد_الطلاب: R.m.nStu, عدد_الفصول: R.m.nCls,
    الفترة_الحالية: R.m.cur, الفترة_السابقة: R.m.prev, الإنذار_المبكر_آخر_٣٠_يوماً: { خطر: R.m.risk.r, متابعة: R.m.risk.y, أعلى_الفصول_خطراً: R.riskByC.map(c => ({ الفصل: c.cn, الطلاب: c.n, خطر: c.r, متابعة: c.y })) },
    المهام_المسندة: R.m.tk, الخطة_التشغيلية: R.m.op, رسائل_أولياء_الأمور: R.m.voice, تعاميم_لم_يكتمل_توقيعها: R.m.circLow, فصول_لم_يرصد_غيابها_اليوم: R.m.attMiss, فصول_بلا_متابعة_يومية_هذا_الأسبوع: R.m.sdMiss,
    دليل: "attRate نسبة الحضور ٪، absN حالات غياب، lateN حالات تأخر صباحي، bnN ملاحظات سلوكية، sdN سجلات المتابعة اليومية من المعلمين، tk: tot/done/sub(بانتظار الاعتماد)/rev(مطلوب تعديل)/late(متأخرة)، op: برامج الخطة tot/done/late/run/wait و avg متوسط الإنجاز٪" };
  for (const model of MODELS) {
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" }, body: JSON.stringify({ model, max_tokens: 1800, system: SYS, messages: [{ role: "user", content: JSON.stringify(data) }] }) });
      if (!r.ok) { const e = await r.text(); if (/not_found|model/i.test(e)) continue; return null; }
      const j = await r.json(); const txt = (j.content || []).map(c => c.text || "").join(""); const s = txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1);
      const o = JSON.parse(s); return { ...o, model, tin: j.usage && j.usage.input_tokens, tout: j.usage && j.usage.output_tokens };
    } catch { return null; }
  }
  return null;
}
// بديل دون ذكاء اصطناعي: قواعد ثابتة
function ruleWrite(mode, R) {
  const { cur, prev, risk, tk, op } = R.m; const d = (a, b) => a == null || b == null ? null : Math.round((a - b) * 10) / 10; const good = [], watch = [], actions = [];
  const dA = d(cur.attRate, prev.attRate); if (dA != null) (dA >= 0 ? good : watch).push(`نسبة الحضور ${ar(cur.attRate)}٪ (${dA >= 0 ? "ارتفاع" : "انخفاض"} ${ar(Math.abs(dA))} نقطة)`);
  const per = (x, n) => n ? x / n : 0; const lN = per(cur.lateN, cur.recDays), lP = per(prev.lateN, prev.recDays);
  if (cur.recDays && prev.recDays) (lN <= lP ? good : watch).push(`التأخر الصباحي ${ar(Math.round(lN))} حالة يومياً مقابل ${ar(Math.round(lP))}`);
  if (risk.r) { watch.push(`${ar(risk.r)} طالباً في مستوى الخطر`); actions.push({ t: "عقد لقاء فردي مع الطلاب في مستوى الخطر والتواصل مع أولياء أمورهم", who: "الموجه الطلابي", when: "هذا الأسبوع" }); }
  if (tk.late) { watch.push(`${ar(tk.late)} مهمة متأخرة عن موعدها`); actions.push({ t: "متابعة المهام المتأخرة مع المسند إليهم وتحديد مواعيد جديدة", who: "المدير", when: "يومان" }); }
  if (op.late) actions.push({ t: "مراجعة برامج الخطة التشغيلية المتأخرة وتحديث إجراءاتها", who: "الوكيل", when: "هذا الأسبوع" });
  if (R.m.attMiss) actions.push({ t: "استكمال رصد الغياب للفصول المتبقية", who: "الوكيل", when: "اليوم" });
  if (tk.done) good.push(`${ar(tk.done)} مهمة معتمدة من ${ar(tk.tot)}`);
  if (actions.length < 3) actions.push({ t: "تعزيز الطلاب المنتظمين وإعلان الفصل الأعلى انضباطاً", who: "رائد النشاط", when: "هذا الأسبوع" });
  const score = Math.max(0, Math.min(100, Math.round((cur.attRate || 90) - risk.r / Math.max(1, R.m.nStu) * 100 - tk.late * 1.5)));
  return { headline: `حضور ${ar(cur.attRate ?? "—")}٪ • ${ar(risk.r)} طالب في الخطر • ${ar(R.pend.length)} أمر يحتاج متابعة`, summary: "تقرير مختصر محسوب آلياً من بيانات الموقع (دون تحليل الذكاء الاصطناعي).", good, watch, actions, score, rule: 1 };
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin || ""; if (ALLOWED.includes(origin)) res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS"); res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  try {
    const q = req.query || {}, b = req.body || {}; const mode = (b.mode || q.mode) === "weekly" ? "weekly" : "daily";
    let manual = false;
    if (req.method === "POST") { // تحديث يدوي من صفحة المدير
      if (!ALLOWED.includes(origin)) return res.status(403).json({ ok: false, msg: "غير مسموح" });
      const hash = String(b.hash || ""); if (!/^[0-9a-f]{20,}$/i.test(hash)) return res.status(401).json({ ok: false, msg: "سجّل الدخول أولاً" });
      const OK = ["principal", "deputy", "admin"]; const guess = j => /وكيل/.test(j || "") ? "deputy" : /مدير/.test(j || "") ? "principal" : "";
      const [S2, L2, RL] = await Promise.all([fbGet("school-staff2"), fbGet("school-license2"), fbGet("school-roles")]);
      const st = arr(S2).find(x => x.idHash === hash); const le = Object.entries(obj(L2)).find(([, x]) => x && x.idHash === hash);
      const role = st ? (st.role || guess(st.job)) : le ? (obj(RL)[le[0]] || guess(le[1].job)) : "";
      if (!st && !le) return res.status(403).json({ ok: false, msg: "رقم السجل المدني غير مسجّل في الموقع" });
      if (!OK.includes(role)) return res.status(403).json({ ok: false, msg: "التحديث اليدوي للمدير والوكيل فقط" });
      manual = true;
    } else if (process.env.CRON_KEY && q.key !== process.env.CRON_KEY) return res.status(401).json({ ok: false });
    const cfg = obj(await fbGet("school-brief-cfg")); if (cfg.off && !manual) return res.status(200).json({ ok: true, skip: "off" });
    if (!manual && ((mode === "daily" && cfg.noDaily) || (mode === "weekly" && cfg.noWeekly))) return res.status(200).json({ ok: true, skip: "disabled" });
    const now = ksa(), day = now.slice(0, 10); const H = obj(await fbGet("school-duty/H"));
    if (!manual && mode === "daily" && (wdOf(day) > 4 || H[day])) return res.status(200).json({ ok: true, skip: "no-school" });
    const k = mode === "weekly" ? addD(day, -wdOf(day)) : day;
    if (!manual) { const ex = await fbGet(`school-brief/${mode}/${k}/at`); if (ex && !q.force) return res.status(200).json({ ok: true, skip: "done" }); }
    const R = await build(mode, day, H);
    const ai = cfg.noAI ? null : await aiWrite(mode, R); const w = ai || ruleWrite(mode, R);
    const rep = { mode, k, day, at: Date.now(), atS: now.slice(0, 16), by: manual ? "manual" : "auto", m: R.m, pend: R.pend.slice(0, 30), top: R.topRisk, rc: R.riskByC, w, ai: ai ? 1 : 0 };
    await fbPatch({ [`school-brief/${mode}/${k}`]: rep });
    // إشعار المدير (ومن في قائمة المستلمين)
    let push = null;
    if (!manual || b.push) {
      const names = arr(cfg.to).length ? arr(cfg.to) : arr(await fbGet("school-staff2")).filter(x => x.role === "principal").map(x => x.name);
      const hi = R.pend.filter(x => x.sev >= 3).length;
      if (names.length) push = await sendTo({ names }, { title: `${mode === "weekly" ? "📊 التقرير الأسبوعي" : "📊 التقرير اليومي"} — المحلل الذكي`, body: `${w.headline || ""}${R.pend.length ? ` • ${ar(R.pend.length)} أمر يحتاج متابعة${hi ? ` (${ar(hi)} عاجل)` : ""}` : ""}`, url: "/#brief", urlA: "/#brief", tag: "brief-" + mode, by: "المحلل الذكي" }).catch(() => null);
    }
    return res.status(200).json({ ok: true, mode, k, ai: !!ai, pend: R.pend.length, push });
  } catch (e) { return res.status(200).json({ ok: false, msg: String(e && e.message || e).slice(0, 200) }); }
};
