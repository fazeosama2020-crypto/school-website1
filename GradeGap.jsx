// ══════════════════════════════════════════════════════════════════
// 📊 الدرجات غير المرصودة حسب المعلم — يقرأ تقرير «الدرجات غير المرصودة» (PDF من مدرستي)
// ويطابق كل (فصل + مادة) مع معلمها من الجدول المدرسي في الموقع.
// • الملف يُقرأ داخل المتصفح فقط، ولا تُحفظ الأسماء ولا تُرسل لأي خادم (المستودع عام)
// ══════════════════════════════════════════════════════════════════
import React, { useMemo, useState } from "react";

const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs";
const PDFW = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";
const ar = s => String(s ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nn = s => String(s || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[ًٌٍَُِّْـ]/g, "").replace(/\s+/g, " ").trim();
const GR = { الاول: 1, الثاني: 2, الثالث: 3 };
const GRN = { 1: "الأول", 2: "الثاني", 3: "الثالث" };

// المواد: مفتاح موحّد يطابق أسماء التقرير وأسماء الجدول معاً
export const SUBJ = [
  ["pe", "التربية البدنية والدفاع عن النفس", /بدني|دفاع عن النفس|رياضه بدنيه/],
  ["life", "المهارات الحياتية والأسرية", /حياتي|اسري/],
  ["dig", "المهارات الرقمية", /رقمي|حاسب/],
  ["isl", "القرآن الكريم والدراسات الإسلامية", /قران|اسلامي|تجويد|توحيد|فقه|حديث|تفسير/],
  ["soc", "الدراسات الاجتماعية", /اجتماع/],
  ["eng", "اللغة الإنجليزية", /انجليز|english/i],
  ["arb", "اللغة العربية", /عربي|لغتي/],
  ["math", "الرياضيات", /رياضيات/],
  ["sci", "العلوم", /علوم/],
  ["art", "التربية الفنية", /فني/],
  ["crit", "التفكير الناقد", /ناقد/],
];
export const subjKey = s => { const t = nn(s).replace(/\s/g, ""); const t2 = nn(s); for (const [k, , re] of SUBJ) if (re.test(t2) || re.test(t)) return k; return ""; };
const subjName = k => (SUBJ.find(x => x[0] === k) || [])[1] || k;
const ckOf = t => { const s = nn(t); const m = s.match(/(الاول|الثاني|الثالث)\s*المتوسط\s*[-–]\s*(\d{1,2})/); return m ? `${GR[m[1]]}-${+m[2]}` : null; };
const clsName = ck => { const [g, n] = String(ck).split("-"); return `${GRN[g] || g} المتوسط / ${ar(n)}`; };

// ── PDF → أسطر نصية بترتيب عربي صحيح وأعمدة مفصولة بـ « | »
export async function pdfLines(lib, data) {
  const d = await lib.getDocument({ data, isEvalSupported: false }).promise; const out = [];
  for (let pn = 1; pn <= d.numPages; pn++) {
    const tc = await (await d.getPage(pn)).getTextContent(); const rows = [];
    tc.items.forEach(i => { if (!i.str) return; const fs = Math.abs(i.transform[0]) || 10;
      if (i.str === " " && (i.width || 0) / fs < .2) return; // مسافة زائفة داخل الكلمة (ر يان ← ريان)
      const y = i.transform[5], x = i.transform[4], r = x + (i.width || 0); let L = rows.find(q => Math.abs(q.y - y) < 2.5); if (!L) rows.push(L = { y, it: [] }); L.it.push({ x, r, s: i.str }); });
    rows.sort((a, b) => b.y - a.y).forEach(L => { L.it.sort((a, b) => b.r - a.r); let s = ""; L.it.forEach((i, k) => { if (k && L.it[k - 1].x - i.r > 6) s += " | "; s += i.s; });
      out.push({ pn, t: s.normalize("NFKC").replace(/\)(\s*\d+\s*)\(/g, "($1)").replace(/\s+/g, " ").trim() }); });
  }
  return out;
}

// ── أسطر التقرير → سجلات { ck, name, sk, sub, cols[], zero }
export function ggParse(lines) {
  const recs = []; let ck = null, cur = null, period = "", date = "";
  const fixCol = c => c.replace(/([رزوؤ]) ي/g, "$1ي").replace(/\s*\(\s*(\d+)\s*\)/, " ($1)").trim();
  for (const { t } of lines) {
    const h = t.match(/الفترة\s+(الأولى|الثانية|الثالثة)/); if (h && !period) period = h[1];
    const dm = t.match(/(\d{1,2}\s+\S+\s+14\d\d)\s*هـ/); if (dm && !date) date = dm[1];
    const c = ckOf(t); if (c && /^\S+\s+المتوسط\s*-\s*\d/.test(t.replace(/^\s*\|?\s*/, ""))) { ck = c; cur = null; continue; }
    const P = t.split(" | ").map(x => x.trim());
    if (/^\d+$/.test(P[0]) && P.length >= 4 && ck) {
      const si = P.findIndex((x, i) => i >= 2 && /غير مرصود|صفر/.test(x)); if (si < 3) { cur = null; continue; }
      const name = P.slice(1, si - 1).join(" "), sub = P[si - 1]; const cols = P.slice(si + 1).filter(x => x && x !== "—");
      cur = { ck, name, sub, sk: subjKey(sub), st: P[si], zero: /صفر/.test(P[si]), cols: cols.map(fixCol) }; recs.push(cur); continue;
    }
    if (cur && !/^(م|الخانات|الصفرية|تقرير)/.test(P[0]) && !/سجل|الدرجات غير المرصودة/.test(t)) {
      P.forEach(x => { if (!x || x === "—") return; if (/\(\d+\)/.test(x) || /تقويم|المهام|تطبيقات/.test(x)) cur.cols.push(fixCol(x)); else if (!/\d/.test(x)) { cur.sub = cur.sub + " " + x; cur.sk = subjKey(cur.sub) || cur.sk; } });
    }
  }
  return { recs, period, date };
}

// ── معلم كل (فصل + مادة) من الجدول المدرسي
export function teacherMap(T, clean = x => x) {
  const M = {}; if (!T || !T.C) return M;
  Object.keys(T.C).forEach(ck => { arr(T.C[ck]).forEach(day => arr(day).forEach(c => { if (!c) return; const [si, ti] = c; if (ti == null || ti < 0) return; const k = subjKey((T.S || [])[si] || ""); if (!k) return; const t = clean((T.T || [])[ti] || ""); if (!t) return; const o = (M[`${ck}|${k}`] = M[`${ck}|${k}`] || {}); o[t] = (o[t] || 0) + 1; })); });
  const R = {}; Object.entries(M).forEach(([k, o]) => { R[k] = Object.entries(o).sort((a, b) => b[1] - a[1]).map(x => x[0]); }); return R;
}
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const ckN = ck => { const m = String(ck || "").match(/^(\d)\D*(\d+)$/); return m ? `${m[1]}-${+m[2]}` : String(ck); };

async function loadLib() { const lib = await import(/* @vite-ignore */ PDFJS); lib.GlobalWorkerOptions.workerSrc = PDFW; return lib; }

const CSS = `.gg{display:grid;gap:12px}.gg-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.gg-k div{background:linear-gradient(135deg,#0b2d4a,#13466f);color:#fff;border-radius:16px;padding:10px;text-align:center;box-shadow:inset 0 -4px 0 #c9a227}.gg-k b{display:block;font-size:24px;color:#fde68a}.gg-k small{font-weight:800;font-size:12px;opacity:.9}
.gg-t{width:100%;border-collapse:separate;border-spacing:0;border:1.5px solid #cbd5e1;border-radius:14px;overflow:hidden;font-size:13.5px}.gg-t th{background:linear-gradient(180deg,#13466f,#0b2d4a);color:#fff;font-weight:900;padding:8px 6px;border-bottom:3px solid #c9a227}.gg-t td{padding:7px 6px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:700}.gg-t tr:nth-child(even) td{background:#f8fafc}.gg-t td.n{text-align:right;color:#0b2d4a;font-weight:900}
.gg-bar{height:8px;border-radius:99px;background:#e2e8f0;overflow:hidden;min-width:70px}.gg-bar i{display:block;height:100%;background:linear-gradient(90deg,#dc2626,#f59e0b)}
.gg-lv{display:inline-block;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:900;color:#fff}.gg-tag{display:inline-block;background:#eef2ff;color:#3730a3;border-radius:99px;padding:1px 8px;margin:1px;font-size:12px;font-weight:800}
.gg-x{border:1.5px solid #e2c56b;border-radius:14px;overflow:hidden;margin-top:6px}.gg-x summary{cursor:pointer;background:#fdf8e6;padding:9px 12px;font-weight:900;color:#0b2d4a;display:flex;gap:8px;align-items:center;flex-wrap:wrap}`;
const LV = n => (n >= 40 ? ["متأخر جداً", "#b91c1c"] : n >= 15 ? ["متأخر", "#ea580c"] : n >= 5 ? ["ناقص", "#ca8a04"] : ["شبه مكتمل", "#16a34a"]);

export function GradeGapTab({ api }) {
  const [R, setR] = useState([]); const [busy, setBusy] = useState(""); const [err, setErr] = useState(""); const [TM, setTM] = useState(null); const [per, setPer] = useState("all"); const [view, setView] = useState("tch");
  const read = async files => { setErr(""); setBusy("⏳ جارٍ قراءة الملفات…"); try { const lib = await loadLib(); const T = TM || teacherMap(await api.tt(), api.clean || (x => x)); setTM(T); const out = [];
      for (const f of files) { const L = await pdfLines(lib, new Uint8Array(await f.arrayBuffer())); const P = ggParse(L); if (!P.recs.length) { setErr(`لم أجد سجلات في «${f.name}» — تأكد أنه تقرير «الدرجات غير المرصودة»`); continue; } out.push({ f: f.name, ...P }); }
      setR(o => { const m = {}; [...o, ...out].forEach(x => { m[x.period || x.f] = x; }); return Object.values(m); });
    } catch (e) { setErr("تعذّر قراءة الملف — " + (e && e.message ? e.message : "")); } setBusy(""); };
  const recs = useMemo(() => R.filter(x => per === "all" || x.period === per).flatMap(x => x.recs.map(r => ({ ...r, per: x.period }))), [R, per]);
  const tOf = r => { const L = (TM || {})[`${ckN(r.ck)}|${r.sk}`] || []; return L.length ? L : ["— غير موجود في الجدول —"]; };
  const byT = useMemo(() => { const m = {}; recs.forEach(r => { const t = tOf(r)[0]; const o = (m[t] = m[t] || { t, n: 0, sub: {}, cls: {}, stu: {}, L: [], z: 0 }); o.n++; o.sub[subjName(r.sk) || r.sub] = 1; o.cls[r.ck] = (o.cls[r.ck] || 0) + 1; o.stu[r.ck + r.name] = 1; o.L.push(r); if (r.zero) o.z++; }); return Object.values(m).sort((a, b) => b.n - a.n); }, [recs, TM]);
  const byS = useMemo(() => { const m = {}; recs.forEach(r => { const k = subjName(r.sk) || r.sub; const o = (m[k] = m[k] || { k, n: 0, cls: {}, t: {} }); o.n++; o.cls[r.ck] = 1; o.t[tOf(r)[0]] = 1; }); return Object.values(m).sort((a, b) => b.n - a.n); }, [recs, TM]);
  const byC = useMemo(() => { const m = {}; recs.forEach(r => { const o = (m[r.ck] = m[r.ck] || { ck: r.ck, n: 0, sub: {}, stu: {} }); o.n++; o.sub[subjName(r.sk) || r.sub] = (o.sub[subjName(r.sk) || r.sub] || 0) + 1; o.stu[r.name] = 1; }); return Object.values(m).sort((a, b) => b.n - a.n); }, [recs]);
  const byStu = useMemo(() => { const m = {}; recs.forEach(r => { const k = r.ck + "|" + r.name; const o = (m[k] = m[k] || { ck: r.ck, name: r.name, L: [] }); o.L.push(r); }); return Object.values(m).sort((a, b) => b.L.length - a.L.length || a.ck.localeCompare(b.ck)); }, [recs]);
  const mx = Math.max(1, ...byT.map(x => x.n)); const pers = [...new Set(R.map(x => x.period).filter(Boolean))];
  const unT = byT.filter(x => /غير موجود/.test(x.t)).reduce((a, x) => a + x.n, 0);

  const msgT = t => `الأستاذ/ ${t.t} — حفظه الله\nالسلام عليكم ورحمة الله وبركاته\nنفيدكم بوجود درجات غير مرصودة في منصة مدرستي${per !== "all" ? ` (الفترة ${per})` : ""}:\n` + Object.entries(t.L.reduce((m, r) => { const k = `${clsName(r.ck)} — ${subjName(r.sk) || r.sub}`; (m[k] = m[k] || []).push(r); return m; }, {})).map(([k, L]) => `\n▪️ ${k}: ${ar(L.length)} طالب\n` + L.map(r => `   - ${r.name}${r.per && per === "all" ? ` (ف${r.per === "الأولى" ? "١" : "٢"})` : ""}: ${r.cols.join("، ")}`).join("\n")).join("\n") + `\n\nنأمل استكمال الرصد في أقرب وقت.\nمدير المدرسة`;

  const printDoc = () => { const rowsT = byT.map((t, i) => { const [lv, c] = LV(t.n); return `<tr><td>${ar(i + 1)}</td><td class="n">${esc(t.t)}</td><td>${esc(Object.keys(t.sub).join("، "))}</td><td>${Object.entries(t.cls).map(([k, n]) => `${esc(clsName(k))} (${ar(n)})`).join("<br>")}</td><td><b>${ar(t.n)}</b></td><td>${ar(Object.keys(t.stu).length)}</td><td><span class="lv" style="background:${c}">${lv}</span></td></tr>`; }).join("");
    const det = byT.map(t => `<h3>👨‍🏫 ${esc(t.t)} — ${ar(t.n)} سجلاً</h3><table><tr><th>م</th><th>الفصل</th><th>الطالب</th><th>المادة</th><th>الخانات غير المرصودة</th>${pers.length > 1 && per === "all" ? "<th>الفترة</th>" : ""}</tr>${t.L.sort((a, b) => a.ck.localeCompare(b.ck)).map((r, i) => `<tr><td>${ar(i + 1)}</td><td>${esc(clsName(r.ck))}</td><td class="n">${esc(r.name)}</td><td>${esc(subjName(r.sk) || r.sub)}</td><td>${esc(r.cols.join("، "))}</td>${pers.length > 1 && per === "all" ? `<td>${esc(r.per)}</td>` : ""}</tr>`).join("")}</table>`).join("");
    const h = `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>الدرجات غير المرصودة حسب المعلم</title><style>@page{size:A4;margin:10mm}body{font-family:'Noto Naskh Arabic','Sakkal Majalla','Traditional Arabic',serif;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid #0b2d4a;box-shadow:0 3px 0 -1px #c9a227;padding-bottom:6px;margin-bottom:10px}.hd img{height:48px}.hd div{font-weight:700;font-size:12px;line-height:1.7}h1{text-align:center;color:#0b2d4a;font-size:20px;margin:6px 0}h3{color:#0b2d4a;margin:14px 0 4px;font-size:15px;break-after:avoid}
table{width:100%;border-collapse:collapse;font-size:11.5px;margin-bottom:6px}th{background:#0b2d4a;color:#fff;padding:5px;border:1px solid #0b2d4a}td{border:1px solid #cbd5e1;padding:4px;text-align:center}td.n{text-align:right;font-weight:700}tr:nth-child(even) td{background:#f8fafc}.lv{color:#fff;border-radius:99px;padding:1px 8px;font-weight:700}
.k{display:flex;gap:8px;margin:8px 0}.k div{flex:1;border:1.5px solid #c9a227;border-radius:10px;text-align:center;padding:5px;font-weight:700}.k b{display:block;font-size:20px;color:#0b2d4a}.pb{break-before:page}</style></head><body>
<div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.school || "متوسطة الأمير عبدالمجيد الأولى")}</div>${api.moeLogo ? `<img src="${api.moeLogo}">` : "<span></span>"}<div style="text-align:left">${per === "all" ? esc(pers.map(p => "الفترة " + p).join(" + ")) : "الفترة " + esc(per)}<br>${esc((R[0] && R[0].date) || "")} هـ</div></div>
<h1>📊 الدرجات غير المرصودة في منصة مدرستي — حسب المعلم</h1><div class="k"><div><b>${ar(recs.length)}</b>سجلاً غير مرصود</div><div><b>${ar(byT.length)}</b>معلماً</div><div><b>${ar(byStu.length)}</b>طالباً</div><div><b>${ar(byC.length)}</b>فصلاً</div></div>
<table><tr><th>م</th><th>المعلم</th><th>المادة</th><th>الفصول (عدد السجلات)</th><th>السجلات</th><th>الطلاب</th><th>المستوى</th></tr>${rowsT}</table>
<div class="pb"></div><h1>التفاصيل بالأسماء</h1>${det}<p style="margin-top:20px;font-weight:700">مدير المدرسة: ${esc(api.principal || "")} &nbsp;&nbsp;&nbsp; التوقيع: ................</p></body></html>`;
    if (api.print) api.print(h); else { const w = window.open("", "_blank"); if (w) { w.document.write(h); w.document.close(); } } };

  return <div className="gg"><style>{CSS}</style>
    <div className="rs-card"><div className="rs-h">📊 الدرجات غير المرصودة — حسب المعلم والمادة والفصل</div>
      <p style={{ margin: "6px 0", fontSize: 13.5, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>ارفع ملف «تقرير الدرجات غير المرصودة» (PDF) لكل فترة — يُطابَق كل فصل ومادة مع معلمها من <b>الجدول المدرسي في الموقع</b>. 🔒 الملف يُقرأ في جهازك فقط ولا تُحفظ الأسماء.</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><label className="rs-b g" style={{ cursor: "pointer" }}>📄 اختيار ملفات التقرير (PDF)<input type="file" accept="application/pdf,.pdf" multiple hidden onChange={e => { const f = [...e.target.files]; e.target.value = ""; if (f.length) read(f); }} /></label>
        {R.length > 0 && <><button className="rs-b" onClick={printDoc}>🖨️ طباعة التقرير الرسمي</button><button className="rs-b" onClick={() => setR([])}>🗑️ مسح</button></>}
        {busy && <b style={{ color: "#0b2d4a" }}>{busy}</b>}</div>
      {err && <div style={{ color: "#b91c1c", fontWeight: 800, marginTop: 6 }}>{err}</div>}
      {R.length > 0 && <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>{["all", ...pers].map(p => <button key={p} className={`rs-b ${per === p ? "g" : ""}`} onClick={() => setPer(p)}>{p === "all" ? "كل الفترات" : `الفترة ${p}`}</button>)}<span style={{ flex: 1 }} />{[["tch", "👨‍🏫 حسب المعلم"], ["sub", "📚 حسب المادة"], ["cls", "🏫 حسب الفصل"], ["stu", "🎒 حسب الطالب"]].map(([k, t]) => <button key={k} className={`rs-b ${view === k ? "g" : ""}`} onClick={() => setView(k)}>{t}</button>)}</div>}</div>
    {R.length > 0 && <div className="gg-k"><div><b>{ar(recs.length)}</b><small>سجل غير مرصود</small></div><div><b>{ar(byT.length)}</b><small>معلماً متأخراً</small></div><div><b>{ar(byS.length)}</b><small>مادة</small></div><div><b>{ar(byC.length)}</b><small>فصلاً</small></div><div><b>{ar(byStu.length)}</b><small>طالباً</small></div></div>}
    {unT > 0 && <div className="rs-card" style={{ background: "#fff7ed", borderColor: "#fed7aa", fontWeight: 800, color: "#9a3412", fontSize: 13 }}>⚠️ {ar(unT)} سجلاً لم يُعرف معلمها لأن المادة غير مسندة لهذا الفصل في الجدول المدرسي — راجع إسناد المواد في الجدول.</div>}
    {R.length > 0 && view === "tch" && <div className="rs-card"><table className="gg-t"><thead><tr><th>م</th><th>المعلم</th><th>المادة</th><th>الفصول</th><th>السجلات</th><th>الطلاب</th><th>المستوى</th><th></th></tr></thead><tbody>
      {byT.map((t, i) => { const [lv, c] = LV(t.n); return <tr key={t.t}><td>{ar(i + 1)}</td><td className="n">{t.t}</td><td>{Object.keys(t.sub).map(s => <span className="gg-tag" key={s}>{s}</span>)}</td><td>{Object.entries(t.cls).map(([k, n]) => <span className="gg-tag" key={k} style={{ background: "#fef3c7", color: "#92400e" }}>{clsName(k)} ({ar(n)})</span>)}</td><td><b style={{ fontSize: 16 }}>{ar(t.n)}</b><div className="gg-bar"><i style={{ width: `${t.n / mx * 100}%` }} /></div></td><td>{ar(Object.keys(t.stu).length)}</td><td><span className="gg-lv" style={{ background: c }}>{lv}</span></td>
        <td><button className="rs-b" onClick={() => { const m = msgT(t); try { navigator.clipboard.writeText(m); alert("✅ نُسخت رسالة المعلم — الصقها في واتساب"); } catch { prompt("انسخ", m); } }}>📋 رسالة</button></td></tr>; })}</tbody></table>
      {byT.map(t => <details className="gg-x" key={t.t}><summary>👨‍🏫 {t.t}<span className="gg-tag">{ar(t.n)} سجلاً</span></summary><table className="gg-t" style={{ borderRadius: 0, border: 0 }}><thead><tr><th>الفصل</th><th>الطالب</th><th>المادة</th><th>الخانات غير المرصودة</th>{per === "all" && pers.length > 1 && <th>الفترة</th>}</tr></thead><tbody>{t.L.slice().sort((a, b) => a.ck.localeCompare(b.ck)).map((r, i) => <tr key={i}><td>{clsName(r.ck)}</td><td className="n">{r.name}{r.zero && <span className="gg-lv" style={{ background: "#7c3aed", marginInlineStart: 6 }}>صفر</span>}</td><td>{subjName(r.sk) || r.sub}</td><td style={{ fontSize: 12.5 }}>{r.cols.join("، ")}</td>{per === "all" && pers.length > 1 && <td>{r.per}</td>}</tr>)}</tbody></table></details>)}</div>}
    {R.length > 0 && view === "sub" && <div className="rs-card"><table className="gg-t"><thead><tr><th>م</th><th>المادة</th><th>السجلات</th><th>الفصول</th><th>المعلمون</th></tr></thead><tbody>{byS.map((s, i) => <tr key={s.k}><td>{ar(i + 1)}</td><td className="n">{s.k}</td><td><b>{ar(s.n)}</b></td><td>{Object.keys(s.cls).map(k => <span className="gg-tag" key={k}>{clsName(k)}</span>)}</td><td>{Object.keys(s.t).join("، ")}</td></tr>)}</tbody></table></div>}
    {R.length > 0 && view === "cls" && <div className="rs-card"><table className="gg-t"><thead><tr><th>م</th><th>الفصل</th><th>السجلات</th><th>الطلاب</th><th>المواد (عدد السجلات)</th></tr></thead><tbody>{byC.map((c, i) => <tr key={c.ck}><td>{ar(i + 1)}</td><td className="n">{clsName(c.ck)}</td><td><b>{ar(c.n)}</b></td><td>{ar(Object.keys(c.stu).length)}</td><td>{Object.entries(c.sub).map(([k, n]) => <span className="gg-tag" key={k}>{k} ({ar(n)})</span>)}</td></tr>)}</tbody></table></div>}
    {R.length > 0 && view === "stu" && <div className="rs-card"><table className="gg-t"><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>المواد غير المرصودة</th></tr></thead><tbody>{byStu.map((s, i) => <tr key={i}><td>{ar(i + 1)}</td><td className="n">{s.name}</td><td>{clsName(s.ck)}</td><td>{s.L.map((r, j) => <span className="gg-tag" key={j} title={tOf(r).join("، ")}>{subjName(r.sk) || r.sub}{per === "all" && pers.length > 1 ? ` (ف${r.per === "الأولى" ? "١" : "٢"})` : ""}</span>)}</td></tr>)}</tbody></table></div>}
  </div>;
}
export default GradeGapTab;
