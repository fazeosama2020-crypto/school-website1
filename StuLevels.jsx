// ══════════════════════════════════════════════════════════════════
// 🔎 مستويات الطلاب — جلسة مراجعة (الرياضيات • العلوم • لغتي)
//   لمجتمعات التعلم المهنية ولجنة التحصيل الدراسي: يجمع كل نتائج الموقع لكل طالب في المواد الثلاث
//   (رصد الدرجات • نافس: القبلي وتمارين المراجع • الاختبارات المركزية • مراجعة الثاني • القراءة الجهرية)
//   ← مستويات وإحصاءات ورسوم • وصف الواقع • أساليب المعالجة • التوصيات • محضر الجلسة وطباعته
//   school-lvl-sess/{id} = { at, by, date, att, dec, sum }  محاضر الجلسات
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
import { cmdLoadAll, cmdCompute, cmdSkLbl, CMD_DEF, CMD_N } from "./Command.jsx";
import { NdRing, NdDonut, NdCols, GB_ND_CSS } from "./GbDash.jsx";

const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => Array.isArray(v) ? v.filter(x => x != null) : v && typeof v === "object" ? Object.values(v).filter(x => x != null) : [];
const avg = L => { const a = L.filter(v => v != null && isFinite(v)); return a.length ? a.reduce((s, v) => s + v, 0) / a.length : null; };
const rnd = v => v == null ? null : Math.round(v);
const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hToday = () => { try { return new Date().toLocaleDateString("ar-SA-u-ca-islamic-umalqura", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } };
const NV = "#0b2545", GD = "#c9a227";
export const LV_SUB = [
  { k: "m", n: "الرياضيات", ic: "📐", c: "#1d4ed8", rx: /رياض/, book: "math", cx: "الرياضيات" },
  { k: "s", n: "العلوم", ic: "🔬", c: "#047857", rx: /علوم/, book: "sci", cx: "العلوم" },
  { k: "a", n: "لغتي", ic: "📖", c: "#b45309", rx: /لغتي|لغة عربية|اللغة العربية|عربي/, book: "ar" }];
// مستويات التحصيل (نفس مقياس سجل التحصيل)
export const LV = [["متقدم", 90, "#15803d"], ["متمكن", 75, "#0d9488"], ["متوسط", 60, "#2563eb"], ["يحتاج دعمًا", 50, "#d97706"], ["متعثر", 0, "#dc2626"]];
const lvOf = p => LV.findIndex(s => p >= s[1]);
const SRC = { g: "رصد الدرجات", n: "نافس (القبلي وتمارين المراجع)", c: "الاختبارات المركزية", r: "مراجعة الثاني المتوسط", d: "القراءة الجهرية" };
const GRN = ["", "الأول", "الثاني", "الثالث"];
// أساليب المعالجة — حسب المستوى والمادة
export const TREAT = {
  4: ["خطة علاجية فردية بأهداف أسبوعية قصيرة وقياس قبلي وبعدي", "حصص تقوية في المهارات الأساسية داخل اليوم الدراسي", "تعلّم الأقران: يرافق كل متعثر زميلاً متمكناً", "إشراك ولي الأمر بتقرير أسبوعي ومتابعة منزلية مبسطة", "اختبارات قصيرة متدرجة الصعوبة مع تغذية راجعة فورية"],
  3: ["مجموعات تعلّم صغيرة متجانسة داخل الحصة", "أوراق عمل متدرجة (أساسي ← متوسط ← متقدم)", "التعلّم بالنمذجة: يحل المعلم مثالاً ثم يحل الطالب مثله", "مراجعة دورية للمهارات السابقة في بداية كل حصة (٥ دقائق)"],
  2: ["تدريب منظّم على نماذج نافس والاختبارات المركزية بزمن محدد", "استراتيجيات التفكير: فكّر–زاوج–شارك وحل المشكلات", "تحليل الأخطاء الشائعة ومناقشتها جماعياً"],
  1: ["أنشطة إثرائية ومسائل غير روتينية", "قيادة مجموعات الأقران والإسهام في شرح الدروس", "المشاركة في المسابقات (موهبة، الأولمبياد، تحدي القراءة)"] };
export const TREAT_SUB = {
  m: ["المحسوسات والتمثيلات البصرية قبل المجرد", "حل المسائل خطوة بخطوة مع كتابة التبرير", "بنك أسئلة المراجعة في موقع المدرسة (#mr2 و #central) بتصحيح فوري وشرح"],
  s: ["التجارب العملية والمحاكاة الافتراضية", "الخرائط المفاهيمية وربط المفهوم بالحياة اليومية", "التدريب على قراءة الرسوم البيانية والجداول وتفسيرها"],
  a: ["القراءة الجهرية اليومية ١٠ دقائق مع قياس الطلاقة", "استراتيجيات الفهم القرائي: التنبؤ، والتلخيص، والأسئلة الذاتية", "الإملاء المنظور والمسموع، ومسرح القراءة لتعزيز الطلاقة"] };

const CSS = GB_ND_CSS + `
.lv .nd-hero{background:radial-gradient(120% 140% at 100% 0%,#1d4f7a 0%,#0b2545 55%,#06162b 100%);box-shadow:inset 0 -5px 0 #c9a227,0 18px 40px -22px #0b2545}
.lv-tabs{display:flex;gap:6px;flex-wrap:wrap}.lv-tabs button{font-family:inherit;font-weight:900;font-size:14px;border-radius:14px;border:1.5px solid #e2e8f0;background:#fff;padding:9px 14px;cursor:pointer;color:#0b2545}.lv-tabs button.on{background:#0b2545;color:#fde68a;border-color:#0b2545}
.lv-fl{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.lv-fl select,.lv-fl input,.lv-in{min-height:38px;border-radius:12px;border:1.5px solid #e2e8f0;background:#f8fafc;padding:4px 10px;font-family:inherit;font-weight:800;font-size:13px}
.lv-sub{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:12px}
.lv-sc{background:#fff;border-radius:20px;padding:14px;border:1px solid #e8edf5;box-shadow:0 6px 24px -18px #0f172a;display:grid;gap:8px;cursor:pointer;transition:transform .15s}.lv-sc:hover{transform:translateY(-2px)}.lv-sc.on{outline:3px solid #c9a227}
.lv-sc .hd{display:flex;align-items:center;gap:8px}.lv-sc .ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:22px;color:#fff}.lv-sc .hd b{font-size:17px;flex:1}.lv-sc .big{font-size:30px;font-weight:900}
.lv-stack{display:flex;height:16px;border-radius:99px;overflow:hidden;background:#eef2f7}.lv-stack i{display:block;height:100%}
.lv-kv{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.lv-kv div{background:#f8fafc;border-radius:12px;padding:6px 4px;text-align:center;font-size:11.5px;font-weight:800;color:#64748b}.lv-kv b{display:block;font-size:17px;color:#0f172a}
.lv-bar{display:grid;grid-template-columns:minmax(100px,auto) minmax(0,1fr) 64px;gap:8px;align-items:center;font-size:12.5px;font-weight:800;margin-bottom:6px}.lv-bar .t{height:14px;border-radius:99px;background:#eef2f7;overflow:hidden}.lv-bar .t i{display:block;height:100%;border-radius:99px}.lv-bar b{text-align:left}
.lv-t{width:100%;border-collapse:separate;border-spacing:0;font-size:12.5px;min-width:720px}.lv-t th{background:#0b2545;color:#fff;font-weight:900;padding:7px 5px;position:sticky;top:0}.lv-t td{padding:6px 5px;border-bottom:1px solid #eef2f7;text-align:center;font-weight:700;background:#fff}.lv-t td.n{text-align:right;font-weight:900}
.lv-badge{display:inline-block;border-radius:99px;padding:2px 9px;font-size:11.5px;font-weight:900;color:#fff}
.lv-rep{background:#fff;border-radius:20px;padding:16px;border:1px solid #e8edf5;line-height:2.05;font-size:14.5px;font-weight:700;color:#1e293b}.lv-rep h3{margin:6px 0;color:#0b2545;font-size:16px}.lv-rep ul{margin:0;padding-inline-start:20px}
.lv-tr{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:10px}.lv-tr>div{border-radius:16px;padding:10px 12px;border:1.5px solid var(--c);background:color-mix(in srgb,var(--c) 6%,#fff)}.lv-tr b{color:var(--c)}.lv-tr ul{margin:4px 0 0;padding-inline-start:18px;font-size:13px;font-weight:700;line-height:1.9}
.lv-btn{font-family:inherit;font-weight:900;font-size:13.5px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:#0b2545;padding:8px 14px;cursor:pointer}.lv-btn.g{background:#0b2545;color:#fde68a;border-color:#0b2545}
.lv-empty{text-align:center;padding:26px;background:#fff;border-radius:20px;border:2px dashed #cbd5e1;font-weight:800;color:#475569;line-height:2}`;

// ═══ حساب مستويات الطلاب في المواد الثلاث من كل مصادر الموقع ═══
export async function lvLoad(api, onStep, SUBS = LV_SUB) {
  const cc = { ...CMD_DEF, ...obj(await api.maGet(CMD_N.CFG)), per: "year" };
  const d = await cmdLoadAll(api, cc, onStep); const R = cmdCompute(d, cc);
  onStep && onStep("الاختبارات المركزية ومراجعة الثاني");
  const [cx, mr2, sess] = await Promise.all([api.maGet("school-cx-res").catch(() => null), api.maGet("school-mr2-res").catch(() => null), api.maGet("school-lvl-sess").catch(() => null)]);
  let CXM = {}; try { const m = await import("./CentralX.jsx"); CXM = Object.fromEntries(m.CX_MODELS.map(x => [x.id, x.subj])); } catch {}
  const CXS = {}; Object.entries(obj(cx)).forEach(([mid, byS]) => { const sj = CXM[mid]; if (!sj) return; Object.entries(obj(byS)).forEach(([sid, x]) => { if (!x || !x.of) return; const o = (CXS[sid] = CXS[sid] || {}); (o[sj] = o[sj] || []).push(x.sc / x.of * 100); }); });
  const L = R.list.map(s => { const g = +String(s.ck).split("-")[0] || 0; const S = {};
    SUBS.forEach(sb => { const c = {};
      const gs = s.G && s.G.subj.filter(([k]) => sb.rx.test(k)).map(([, v]) => v); if (gs && gs.length) c.g = avg(gs);
      const nf = []; if (s.PRE && s.PRE[sb.book] != null) nf.push(s.PRE[sb.book]); let cc2 = 0, tt = 0; Object.entries(obj(s.sk)).forEach(([k, o]) => { if (k.startsWith(sb.book + ":") || (k.startsWith("nq:") && o && sb.rx.test(String(o.src || "")))) { cc2 += o.c; tt += o.t; } }); if (tt >= 5) nf.push(cc2 / tt * 100); if (nf.length) c.n = avg(nf);
      if (sb.cx && CXS[s.sid] && CXS[s.sid][sb.cx]) c.c = avg(CXS[s.sid][sb.cx]);
      if (sb.k === "m" && g === 2) { const x = obj(mr2)[s.sid]; if (x && x.d >= 10) c.r = (x.ok || 0) / x.d * 100; }
      if (sb.k === "a" && s.R && s.R.score != null) c.d = +s.R.score;
      const v = avg(Object.values(c)); if (v != null) S[sb.k] = { p: v, c, lv: lvOf(v) }; });
    return { sid: s.sid, name: s.name, ck: s.ck, g, S, sk: s.sk }; });
  return { L, sess: obj(sess), at: Date.now() };
}

function Stack({ L }) { const t = L.reduce((a, x) => a + x, 0) || 1; return <div className="lv-stack">{L.map((v, i) => v ? <i key={i} title={`${LV[i][0]}: ${v}`} style={{ width: `${v / t * 100}%`, background: LV[i][2] }} /> : null)}</div>; }

export function StuLevels({ api, embedded, by }) {
  const [X, setX] = useState(null); const [step, setStep] = useState(""); const [err, setErr] = useState(""); const [sub, setSub] = useState("m"); const [gr, setGr] = useState(""); const [ck, setCk] = useState(""); const [tab, setTab] = useState("over"); const [q, setQ] = useState(""); const [lvF, setLvF] = useState("");
  const [att, setAtt] = useState(""); const [dec, setDec] = useState(""); const [msg, setMsg] = useState("");
  const load = async () => { setX(null); setErr(""); try { setX(await lvLoad(api, setStep)); } catch (e) { setErr(String(e && e.message || e)); } };
  useEffect(() => { load(); }, []);
  const SB = LV_SUB.find(x => x.k === sub);
  const V = useMemo(() => { if (!X) return null; const base = X.L.filter(s => (!gr || s.g === +gr) && (!ck || s.ck === ck));
    const per = {}; LV_SUB.forEach(sb => { const D = base.filter(s => s.S[sb.k]); const cnt = [0, 0, 0, 0, 0]; D.forEach(s => cnt[s.S[sb.k].lv]++); const ps = D.map(s => s.S[sb.k].p);
      const src = {}; D.forEach(s => Object.keys(s.S[sb.k].c).forEach(k => { src[k] = (src[k] || 0) + 1; }));
      const cls = {}; D.forEach(s => { (cls[s.ck] = cls[s.ck] || []).push(s.S[sb.k].p); }); const C = Object.entries(cls).map(([c, v]) => ({ ck: c, v: avg(v), n: v.length, low: v.filter(p => p < 50).length })).sort((a, b) => a.ck.localeCompare(b.ck, "en", { numeric: true }));
      const G = [1, 2, 3].map(g => { const v = D.filter(s => s.g === g).map(s => s.S[sb.k].p); return { g, v: avg(v), n: v.length }; }).filter(x => x.n);
      const sk = {}; D.forEach(s => Object.entries(obj(s.sk)).forEach(([k, o]) => { if (!k.startsWith(sb.book + ":")) return; const x = sk[k] = sk[k] || { k, c: 0, t: 0 }; x.c += o.c; x.t += o.t; }));
      const weak = Object.values(sk).filter(x => x.t >= 10).map(x => ({ ...x, p: x.c / x.t * 100 })).sort((a, b) => a.p - b.p).slice(0, 6);
      per[sb.k] = { n: D.length, tot: base.length, avg: avg(ps), cnt, mast: pc(D.filter(s => s.S[sb.k].p >= 75).length, D.length), low: D.filter(s => s.S[sb.k].p < 50), C, G, src, weak, D }; });
    return { base, per }; }, [X, gr, ck]);
  if (err) return <div className="lv-empty"><style>{CSS}</style>⚠️ تعذّر تحميل البيانات: {err}<br /><button className="lv-btn g" onClick={load}>🔄 إعادة المحاولة</button></div>;
  if (!X || !V) return <div className="lv-empty"><style>{CSS}</style>⏳ جارٍ جمع نتائج الطلاب من أقسام الموقع… <b>{step}</b></div>;
  const P = V.per[sub]; const cn = c => api.maClassName ? api.maClassName(c) : c; const cks = [...new Set(X.L.filter(s => !gr || s.g === +gr).map(s => s.ck))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const lvN = i => LV[i][0]; const lvAvg = v => v == null ? "—" : lvN(lvOf(v));
  // ── وصف الواقع والتوصيات (تُكتب تلقائياً من الأرقام) ──
  const real = LV_SUB.map(sb => { const p = V.per[sb.k]; if (!p.n) return { sb, L: [`لا توجد نتائج كافية في ${sb.n} للفئة المختارة.`] }; const L = [];
    L.push(`بلغ متوسط التحصيل في ${sb.n} ${ar(rnd(p.avg))}٪ (مستوى «${lvAvg(p.avg)}») لـ${ar(p.n)} طالباً، ونسبة الإتقان (٧٥٪ فأكثر) ${ar(p.mast)}٪، ويحتاج ${ar(p.low.length)} طالباً (${ar(pc(p.low.length, p.n))}٪) إلى خطة علاجية (أقل من ٥٠٪).`);
    const sc = [...p.C].filter(c => c.n >= 3).sort((a, b) => b.v - a.v); if (sc.length >= 2) L.push(`أعلى الفصول ${cn(sc[0].ck)} (${ar(rnd(sc[0].v))}٪) وأدناها ${cn(sc[sc.length - 1].ck)} (${ar(rnd(sc[sc.length - 1].v))}٪) بفارق ${ar(rnd(sc[0].v - sc[sc.length - 1].v))} نقطة${sc[0].v - sc[sc.length - 1].v >= 15 ? " — فارق كبير يستدعي تبادل الخبرات بين معلمي المادة" : ""}.`);
    if (p.G.length >= 2) { const g = [...p.G].sort((a, b) => a.v - b.v)[0]; L.push(`أدنى الصفوف أداءً: الصف ${GRN[g.g]} المتوسط (${ar(rnd(g.v))}٪).`); }
    if (p.weak.length) L.push(`أضعف المهارات (من نافس): ${p.weak.slice(0, 3).map(w => `${String(cmdSkLbl(w.k)).replace(sb.n + "، ", "")} (${ar(rnd(w.p))}٪)`).join("، ")}.`);
    L.push(`مصادر البيانات: ${Object.entries(p.src).map(([k, n]) => `${SRC[k]} (${ar(n)})`).join("، ")}.`); return { sb, L }; });
  const rec = []; LV_SUB.forEach(sb => { const p = V.per[sb.k]; if (!p.n) return;
    if (pc(p.low.length, p.n) >= 15) rec.push(`${sb.n}: إعداد خطط علاجية فردية لـ${ar(p.low.length)} طالباً متعثراً، وتوزيعهم على مجموعات تقوية أسبوعية، وقياس الأثر بعد أربعة أسابيع.`);
    if (p.mast < 50) rec.push(`${sb.n}: رفع نسبة الإتقان من ${ar(p.mast)}٪ إلى ${ar(Math.min(90, p.mast + 15))}٪ بنهاية الفصل عبر التدريب المنتظم على نماذج نافس والاختبارات المركزية.`);
    if (p.weak.length) rec.push(`${sb.n}: تخصيص جلسة مجتمع تعلم مهني لمهارة «${String(cmdSkLbl(p.weak[0].k)).replace(sb.n + "، ", "")}» وتبادل درس تطبيقي فيها.`);
    const sc = [...p.C].filter(c => c.n >= 3).sort((a, b) => b.v - a.v); if (sc.length >= 2 && sc[0].v - sc[sc.length - 1].v >= 12) rec.push(`${sb.n}: زيارات تبادلية بين معلم ${cn(sc[0].ck)} ومعلم ${cn(sc[sc.length - 1].ck)} لنقل الممارسات الفعالة.`); });
  rec.push("إشراك أولياء أمور الطلاب المتعثرين بتقرير دوري كل أسبوعين، وتكريم الطلاب المتقدمين والمتحسنين في الإذاعة والموقع.", "متابعة تنفيذ التوصيات في الجلسة القادمة لمجتمع التعلم ولجنة التحصيل بمقارنة النتائج قبل وبعد.");
  // ── طباعة تقرير الجلسة ──
  const printIt = () => { const th = "background:#0b2545;color:#fff;padding:4px;font-size:11px;border:1px solid #0b2545"; const td = "border:1px solid #cfd8e3;padding:3px 4px;text-align:center;font-size:11px";
    const subTbl = LV_SUB.map(sb => { const p = V.per[sb.k]; return `<tr><td style="${td};font-weight:900">${sb.n}</td><td style="${td}">${ar(p.n)}</td><td style="${td};font-weight:900">${p.avg == null ? "—" : ar(rnd(p.avg)) + "٪"}</td><td style="${td}">${ar(p.mast)}٪</td>${p.cnt.map((c, i) => `<td style="${td};color:${LV[i][2]};font-weight:900">${ar(c)}</td>`).join("")}<td style="${td}">${lvAvg(p.avg)}</td></tr>`; }).join("");
    const lowTbl = LV_SUB.map(sb => { const p = V.per[sb.k]; if (!p.low.length) return ""; return `<h3>الطلاب المحتاجون لخطة علاجية — ${sb.n} (${ar(p.low.length)})</h3><table><tr><th style="${th}">م</th><th style="${th}">الطالب</th><th style="${th}">الفصل</th><th style="${th}">المتوسط</th><th style="${th}">المصادر</th></tr>${p.low.sort((a, b) => a.S[sb.k].p - b.S[sb.k].p).slice(0, 40).map((s, i) => `<tr><td style="${td}">${ar(i + 1)}</td><td style="${td};text-align:right">${esc(s.name)}</td><td style="${td}">${esc(cn(s.ck))}</td><td style="${td};color:#dc2626;font-weight:900">${ar(rnd(s.S[sb.k].p))}٪</td><td style="${td};font-size:10px">${Object.entries(s.S[sb.k].c).map(([k, v]) => `${SRC[k].split(" ")[0]} ${ar(rnd(v))}٪`).join(" • ")}</td></tr>`).join("")}</table>`; }).join("");
    const h = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>جلسة مراجعة مستويات الطلاب</title><style>@page{size:A4;margin:11mm}body{font-family:'Noto Naskh Arabic',Tajawal,Tahoma,sans-serif;direction:rtl;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact;font-size:12.5px;line-height:1.9}.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid #0b2545;padding-bottom:5px;font-weight:800;font-size:11px}.hd img{height:52px}.hd .l{text-align:left}h2{text-align:center;color:#0b2545;margin:6px 0 2px;font-size:17px}p.s{text-align:center;color:#64748b;font-weight:800;margin:0 0 8px}h3{color:#0b2545;border-right:5px solid #c9a227;padding-right:8px;font-size:13.5px;margin:12px 0 5px}table{width:100%;border-collapse:collapse;margin-bottom:6px}tr{page-break-inside:avoid}ul{margin:0;padding-right:18px}.box{border:1.5px dashed #c9a227;border-radius:10px;padding:8px 10px;min-height:60px;background:#fffbeb}.sg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px;text-align:center;font-weight:900;font-size:12px}</style></head><body>
      <div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة<br>${esc(api.school || "")}</div><div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div><div class="l">${hToday()}</div></div>
      <h2>محضر جلسة مراجعة مستويات الطلاب — الرياضيات والعلوم ولغتي</h2><p class="s">مجتمعات التعلم المهنية • لجنة التحصيل الدراسي${gr ? ` • الصف ${GRN[+gr]} المتوسط` : ""}${ck ? ` • ${esc(cn(ck))}` : ""}</p>
      <h3>أولاً: ملخص المستويات</h3><table><tr><th style="${th}">المادة</th><th style="${th}">الطلاب</th><th style="${th}">المتوسط</th><th style="${th}">الإتقان</th>${LV.map(l => `<th style="${th}">${l[0]}</th>`).join("")}<th style="${th}">المستوى العام</th></tr>${subTbl}</table>
      <h3>ثانياً: وصف الواقع</h3>${real.map(r => `<b>${r.sb.n}:</b><ul>${r.L.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
      <h3>ثالثاً: مقارنة الفصول</h3><table><tr><th style="${th}">الفصل</th>${LV_SUB.map(sb => `<th style="${th}">${sb.n}</th>`).join("")}</tr>${cks.filter(c => !ck || c === ck).map(c => `<tr><td style="${td};font-weight:900">${esc(cn(c))}</td>${LV_SUB.map(sb => { const x = V.per[sb.k].C.find(z => z.ck === c); return `<td style="${td};font-weight:900;color:${x ? LV[lvOf(x.v)][2] : "#94a3b8"}">${x ? ar(rnd(x.v)) + "٪" : "—"}</td>`; }).join("")}</tr>`).join("")}</table>
      <h3>رابعاً: أساليب المعالجة المقترحة</h3>${[4, 3, 2, 1].map(i => `<b style="color:${LV[i][2]}">${i === 1 ? "متقدم ومتمكن" : LV[i][0]}:</b> ${TREAT[i].join("، ")}.<br>`).join("")}${LV_SUB.map(sb => `<b>${sb.n}:</b> ${TREAT_SUB[sb.k].join("، ")}.<br>`).join("")}
      <h3>خامساً: التوصيات</h3><ul>${rec.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      ${lowTbl}
      <h3>سادساً: الحاضرون وقرارات الجلسة</h3><b>الحاضرون:</b><div class="box">${esc(att) || "&nbsp;"}</div><b>القرارات والمسؤوليات:</b><div class="box" style="min-height:90px">${esc(dec).replace(/\n/g, "<br>") || "&nbsp;"}</div>
      <div class="sg"><span>رائد مجتمع التعلم<br>....................</span><span>وكيل الشؤون التعليمية<br>....................</span><span>مدير المدرسة<br>${esc(api.principal || "....................")}</span></div></body></html>`;
    if (api.print) api.print(h); else { const w = window.open("", "_blank"); if (w) { w.document.write(h); w.document.close(); } } };
  const saveSess = async () => { const id = Date.now().toString(36); const sum = Object.fromEntries(LV_SUB.map(sb => [sb.k, { avg: rnd(V.per[sb.k].avg), mast: V.per[sb.k].mast, low: V.per[sb.k].low.length, n: V.per[sb.k].n }]));
    const ok = await api.maPut(`school-lvl-sess/${id}`, { at: Date.now(), by: by || "", date: hToday(), att, dec, gr, ck, sum }); setMsg(ok ? "✅ حُفظ محضر الجلسة" : "⚠️ تعذّر الحفظ"); if (ok) setX(x => ({ ...x, sess: { ...x.sess, [id]: { at: Date.now(), date: hToday(), att, dec, sum } } })); setTimeout(() => setMsg(""), 2500); };
  const SS = Object.entries(X.sess).map(([id, s]) => ({ id, ...s })).sort((a, b) => (b.at || 0) - (a.at || 0)); const prevS = SS[0];
  const L = P.D.filter(s => (lvF === "" || s.S[sub].lv === +lvF) && (!q || String(s.name).includes(q))).sort((a, b) => a.S[sub].p - b.S[sub].p);
  return <div className="nd lv" dir="rtl"><style>{CSS}</style>
    <div className="nd-hero"><div style={{ display: "flex", gap: 10, position: "relative", zIndex: 1, flexWrap: "wrap", justifyContent: "center" }}>{LV_SUB.map(sb => <NdRing key={sb.k} v={V.per[sb.k].avg || 0} size={112} sw={11} label={sb.n} sub={V.per[sb.k].n ? `${ar(V.per[sb.k].n)} طالباً` : "—"} col={sb.c} />)}</div>
      <div style={{ position: "relative", zIndex: 1 }}><h2>🔎 جلسة مراجعة مستويات الطلاب — الرياضيات والعلوم ولغتي</h2><p>لمجتمعات التعلم المهنية ولجنة التحصيل الدراسي — من كل نتائج الموقع: رصد الدرجات، نافس، الاختبارات المركزية، مراجعة الثاني، القراءة الجهرية • {hToday()}</p>
        <div className="lv-fl" style={{ marginTop: 10 }}><select value={gr} onChange={e => { setGr(e.target.value); setCk(""); }}><option value="">كل الصفوف</option>{[1, 2, 3].map(g => <option key={g} value={g}>الصف {GRN[g]} المتوسط</option>)}</select><select value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{cks.map(c => <option key={c} value={c}>{cn(c)}</option>)}</select>
          <button className="lv-btn" onClick={load}>🔄 تحديث</button><button className="lv-btn g" onClick={printIt}>🖨️ طباعة تقرير الجلسة</button></div></div></div>
    <div className="lv-sub">{LV_SUB.map(sb => { const p = V.per[sb.k]; return <div key={sb.k} className={`lv-sc ${sub === sb.k ? "on" : ""}`} onClick={() => setSub(sb.k)}><div className="hd"><span className="ic" style={{ background: sb.c }}>{sb.ic}</span><b style={{ color: sb.c }}>{sb.n}</b><span className="big" style={{ color: p.avg == null ? "#94a3b8" : LV[lvOf(p.avg)][2] }}>{p.avg == null ? "—" : ar(rnd(p.avg)) + "٪"}</span></div>
      <Stack L={p.cnt} /><div className="lv-kv"><div><b>{ar(p.mast)}٪</b>الإتقان</div><div><b style={{ color: "#dc2626" }}>{ar(p.low.length)}</b>أقل من ٥٠٪</div><div><b>{ar(p.n)}</b>لهم نتائج</div></div>
      {prevS && prevS.sum && prevS.sum[sb.k] && prevS.sum[sb.k].avg != null && p.avg != null && <div style={{ fontSize: 12, fontWeight: 800, color: p.avg >= prevS.sum[sb.k].avg ? "#15803d" : "#dc2626" }}>{p.avg >= prevS.sum[sb.k].avg ? "▲" : "▼"} {ar(Math.abs(rnd(p.avg) - prevS.sum[sb.k].avg))} نقطة عن الجلسة السابقة ({prevS.date})</div>}</div>; })}</div>
    <div className="lv-tabs">{[["over", "📊 الإحصاءات والرسوم"], ["stu", "👥 الطلاب حسب المستوى"], ["rep", "📝 وصف الواقع والتوصيات"], ["sess", "🗒️ محضر الجلسة"]].map(([k, t]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>)}</div>
    {tab === "over" && <>{!P.n ? <div className="lv-empty">لا توجد نتائج في {SB.n} لهذه الفئة بعد.</div> : <>
      <div className="nd-g2"><div className="nd-c"><div className="nd-h"><b>{SB.ic} توزيع مستويات {SB.n}</b><small>{ar(P.n)} طالباً</small></div><div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}><NdDonut items={P.cnt.map((v, i) => ({ v, c: LV[i][2] }))} unit="طالباً" />
          <div style={{ display: "grid", gap: 6, flex: "1 1 170px" }}>{LV.map((l, i) => <div key={i} style={{ display: "grid", gridTemplateColumns: "14px 1fr auto 40px", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800, cursor: "pointer" }} onClick={() => { setLvF(String(i)); setTab("stu"); }}><span style={{ width: 14, height: 14, borderRadius: 5, background: l[2] }} /><span>{l[0]} <small style={{ color: "#94a3b8" }}>({i === 4 ? "أقل من ٥٠" : `${ar(l[1])}${i ? `–${ar(LV[i - 1][1] - 1)}` : "+"}`})</small></span><b style={{ color: l[2] }}>{ar(P.cnt[i])}</b><small style={{ color: "#94a3b8", textAlign: "left" }}>{ar(pc(P.cnt[i], P.n))}٪</small></div>)}</div></div></div>
        <div className="nd-c"><div className="nd-h"><b>🏷️ المقارنة بين المواد الثلاث</b></div>{LV_SUB.map(sb => { const p = V.per[sb.k]; return <div key={sb.k} style={{ marginBottom: 12 }}><div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 13.5, color: sb.c, marginBottom: 4 }}><span>{sb.ic} {sb.n}</span><span>{p.avg == null ? "—" : ar(rnd(p.avg)) + "٪"}</span></div><Stack L={p.cnt} /></div>; })}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", fontSize: 11.5, fontWeight: 800, color: "#64748b", marginTop: 6 }}>{LV.map(l => <span key={l[0]}><span style={{ color: l[2] }}>■</span> {l[0]}</span>)}</div></div></div>
      <div className="nd-c"><div className="nd-h"><b>🏫 متوسط {SB.n} حسب الفصول</b><small>اضغط عموداً لعرض طلاب الفصل</small></div><NdCols items={P.C.map(c => ({ l: cn(c.ck).replace(/المتوسط|متوسط/, "").trim(), v: c.v, s: c.low ? `${ar(c.low)} متعثر` : `${ar(c.n)} طالباً`, c: LV[lvOf(c.v)][2], ck: c.ck, hi: ck === c.ck }))} onPick={x => setCk(x.ck)} /></div>
      <div className="nd-g2"><div className="nd-c"><div className="nd-h"><b>🎓 حسب الصفوف</b></div>{P.G.map(g => <div key={g.g} className="lv-bar"><span>الصف {GRN[g.g]}</span><div className="t"><i style={{ width: `${g.v}%`, background: LV[lvOf(g.v)][2] }} /></div><b>{ar(rnd(g.v))}٪</b></div>)}
          <div className="nd-h" style={{ marginTop: 12 }}><b>🗂️ مصادر البيانات</b></div>{Object.entries(P.src).sort((a, b) => b[1] - a[1]).map(([k, n]) => <div key={k} className="lv-bar"><span>{SRC[k]}</span><div className="t"><i style={{ width: `${pc(n, P.n)}%`, background: SB.c }} /></div><b>{ar(n)}</b></div>)}</div>
        <div className="nd-c"><div className="nd-h"><b>🎯 أضعف المهارات (نافس)</b><small>نسبة الإجابات الصحيحة</small></div>{P.weak.length ? P.weak.map(w => <div key={w.k} className="lv-bar" style={{ gridTemplateColumns: "minmax(0,1.6fr) minmax(0,1fr) 50px" }}><span style={{ fontSize: 12 }}>{String(cmdSkLbl(w.k)).replace(SB.n + "، ", "")}</span><div className="t"><i style={{ width: `${w.p}%`, background: w.p < 50 ? "#dc2626" : w.p < 70 ? "#d97706" : "#16a34a" }} /></div><b>{ar(rnd(w.p))}٪</b></div>) : <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد بيانات مهارات كافية من نافس في هذه المادة بعد.</div>}</div></div></>}</>}
    {tab === "stu" && <div className="nd-c"><div className="nd-h"><b>👥 طلاب {SB.n} ({ar(L.length)})</b></div>
      <div className="lv-fl" style={{ marginBottom: 10 }}><input placeholder="🔎 اسم الطالب" value={q} onChange={e => setQ(e.target.value)} /><select value={lvF} onChange={e => setLvF(e.target.value)}><option value="">كل المستويات</option>{LV.map((l, i) => <option key={i} value={i}>{l[0]}</option>)}</select></div>
      <div style={{ overflow: "auto", maxHeight: "70vh" }}><table className="lv-t"><thead><tr><th>م</th><th style={{ textAlign: "right" }}>الطالب</th><th>الفصل</th><th>المتوسط</th><th>المستوى</th>{Object.keys(SRC).filter(k => P.src[k]).map(k => <th key={k}>{SRC[k].split(" (")[0]}</th>)}{LV_SUB.filter(x => x.k !== sub).map(x => <th key={x.k}>{x.n}</th>)}</tr></thead>
        <tbody>{L.map((s, i) => { const o = s.S[sub]; return <tr key={s.sid}><td>{ar(i + 1)}</td><td className="n">{s.name}</td><td>{cn(s.ck)}</td><td style={{ fontWeight: 900, color: LV[o.lv][2] }}>{ar(rnd(o.p))}٪</td><td><span className="lv-badge" style={{ background: LV[o.lv][2] }}>{LV[o.lv][0]}</span></td>
          {Object.keys(SRC).filter(k => P.src[k]).map(k => <td key={k} style={{ color: o.c[k] == null ? "#cbd5e1" : LV[lvOf(o.c[k])][2], fontWeight: 900 }}>{o.c[k] == null ? "—" : ar(rnd(o.c[k])) + "٪"}</td>)}
          {LV_SUB.filter(x => x.k !== sub).map(x => <td key={x.k} style={{ color: s.S[x.k] ? LV[s.S[x.k].lv][2] : "#cbd5e1", fontWeight: 800 }}>{s.S[x.k] ? ar(rnd(s.S[x.k].p)) + "٪" : "—"}</td>)}</tr>; })}</tbody></table></div></div>}
    {tab === "rep" && <><div className="lv-rep"><h3>📝 وصف الواقع</h3>{real.map(r => <div key={r.sb.k}><b style={{ color: r.sb.c }}>{r.sb.ic} {r.sb.n}</b><ul>{r.L.map((x, i) => <li key={i}>{x}</li>)}</ul></div>)}</div>
      <div className="nd-c"><div className="nd-h"><b>🧩 أساليب المعالجة حسب المستوى</b></div><div className="lv-tr">{[4, 3, 2, 1].map(i => <div key={i} style={{ "--c": LV[i][2] }}><b>{i === 1 ? "متقدم ومتمكن" : LV[i][0]} — {ar(i === 1 ? P.cnt[0] + P.cnt[1] : P.cnt[i])} طالباً في {SB.n}</b><ul>{TREAT[i].map((t, j) => <li key={j}>{t}</li>)}</ul></div>)}
        <div style={{ "--c": SB.c }}><b>{SB.ic} خاص بمادة {SB.n}</b><ul>{TREAT_SUB[sub].map((t, j) => <li key={j}>{t}</li>)}</ul></div></div></div>
      <div className="lv-rep"><h3>✅ التوصيات</h3><ul>{rec.map((x, i) => <li key={i}>{x}</li>)}</ul></div></>}
    {tab === "sess" && <div className="nd-c"><div className="nd-h"><b>🗒️ محضر الجلسة</b><small>يُطبع مع التقرير ويُحفظ للمقارنة في الجلسة القادمة</small></div>
      <div style={{ display: "grid", gap: 8 }}><label style={{ fontWeight: 900, fontSize: 13 }}>الحاضرون<textarea className="lv-in" rows={2} style={{ width: "100%", display: "block", marginTop: 4 }} value={att} onChange={e => setAtt(e.target.value)} placeholder="معلمو الرياضيات والعلوم ولغتي، الوكيل، الموجه الطلابي…" /></label>
        <label style={{ fontWeight: 900, fontSize: 13 }}>القرارات والمسؤوليات ومواعيد التنفيذ<textarea className="lv-in" rows={6} style={{ width: "100%", display: "block", marginTop: 4 }} value={dec} onChange={e => setDec(e.target.value)} placeholder={"١- …  (المسؤول: …  — الموعد: …)"} /></label>
        <div className="lv-fl"><button className="lv-btn" onClick={() => setDec(d => (d ? d + "\n" : "") + rec.map((x, i) => `${ar(i + 1)}- ${x}`).join("\n"))}>⬇️ إدراج التوصيات المقترحة</button><button className="lv-btn g" onClick={saveSess}>💾 حفظ المحضر</button><button className="lv-btn" onClick={printIt}>🖨️ طباعة</button>{msg && <b style={{ color: msg[0] === "✅" ? "#15803d" : "#b91c1c" }}>{msg}</b>}</div></div>
      {SS.length > 0 && <div style={{ marginTop: 14 }}><div className="nd-h"><b>📚 الجلسات السابقة</b></div>{SS.slice(0, 8).map(s => <div key={s.id} style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: "8px 12px", marginBottom: 6, fontSize: 13, fontWeight: 700 }}><b style={{ color: NV }}>{s.date}</b>{s.sum && <span style={{ color: "#64748b" }}> — {LV_SUB.map(sb => s.sum[sb.k] && s.sum[sb.k].avg != null ? `${sb.n} ${ar(s.sum[sb.k].avg)}٪` : null).filter(Boolean).join(" • ")}</span>}{s.dec && <div style={{ whiteSpace: "pre-wrap", color: "#334155", marginTop: 4 }}>{s.dec}</div>}</div>)}</div>}</div>}
  </div>;
}
export default StuLevels;
