// ══════════════════════════════════════════════════════════════════════════════
// 📑 تجهيز نموذج رصد الوزارة حسب الفصول
//   يرفع المدير/الوكيل ملف الرصد الوارد من الوزارة (اسم الطالب، السجل المدني، المادة، الحضور، السؤال_١…)
//   ← يحذف أعمدة: إدارة التعليم، الرقم الوزاري، جنس المدرسة، جنس الطالب، تصنيف المدرسة (وكلمة «بنين» من اسم المدرسة)
//   ← يوزّع الطلاب على فصولهم كما في كشوف الموقع (ورقة لكل فصل بترتيب الكشف) ← نفس مربعات الرصد بقوائمها المنسدلة
// كل المعالجة تتم في المتصفح؛ لا يُرفع الملف ولا يُحفظ في قاعدة البيانات.
// ══════════════════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from "react";
import { score } from "./Madrasati.jsx";

const NAVY = "#0b2545", GOLD = "#c9a227";
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => Array.isArray(v) ? v.filter(Boolean) : Object.values(obj(v)).filter(Boolean);
const DROP = /إدارة التعليم|ادارة التعليم|الرقم الوزاري|جنس المدرسة|جنس الطالب|تصنيف المدرسة/;
const G_OF = s => /الأول|الاول/.test(s) ? 1 : /الثاني/.test(s) ? 2 : /الثالث/.test(s) ? 3 : 0;
const cellTxt = v => v == null ? "" : typeof v === "object" ? (v.richText ? v.richText.map(t => t.text).join("") : v.text ?? v.result ?? "") : String(v);
let _ej = null;
const loadExcelJS = () => _ej || (_ej = new Promise((res, rej) => { if (window.ExcelJS) return res(window.ExcelJS); const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js"; s.onload = () => res(window.ExcelJS); s.onerror = rej; document.head.appendChild(s); }));

export default function MoeSheet({ api }) {
  const [ros, setRos] = useState(null); const [P, setP] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [nq, setNq] = useState(20); const [addMissing, setAddMissing] = useState(true);
  const name = ck => api.className ? api.className(ck) : ck;
  useEffect(() => { api.maGet(api.MA_ROSTER).then(R => { const L = []; Object.entries(obj(R)).forEach(([ck, c]) => arr(obj(c).students).forEach((s, i) => s.name && L.push({ sid: s.id, name: s.name, ck, i }))); setRos(L); }).catch(() => setRos([])); }, []);

  const onFile = async f => { if (!f) return; setBusy("📖 جارٍ قراءة النموذج…"); setMsg("");
    try { const EJ = await loadExcelJS(); const wb = new EJ.Workbook(); await wb.xlsx.load(await f.arrayBuffer());
      const ws = wb.worksheets.find(w => w.state !== "hidden" && !/^_/.test(w.name)) || wb.worksheets[0]; const hdr = []; ws.getRow(1).eachCell({ includeEmpty: true }, (c, i) => { hdr[i] = cellTxt(c.value).trim(); });
      const col = re => hdr.findIndex(h => h && re.test(h)); const cN = col(/اسم الطالب/), cG = col(/^الصف$/), cS = col(/^المادة$/), cSch = col(/^المدرسة$/), cAtt = col(/الحضور/);
      if (cN < 0) { setBusy(""); setMsg("⚠️ لم يُعثر على عمود «اسم الطالب» في الصف الأول"); return; }
      const qCols = hdr.map((h, i) => [h, i]).filter(([h]) => /^السؤال/.test(h || "")).map(x => x[1]);
      const keep = hdr.map((h, i) => [h, i]).filter(([h, i]) => h && !DROP.test(h) && !qCols.includes(i)).map(x => x[1]);
      const rows = []; ws.eachRow((r, i) => { if (i === 1) return; const n = cellTxt(r.getCell(cN).value).trim(); if (!n) return; const v = {}; hdr.forEach((h, k) => { if (h) v[k] = r.getCell(k).value; }); rows.push({ n, v }); });
      const lists = wb.worksheets.find(w => /^_lists$/i.test(w.name)); const L = []; if (lists) lists.eachRow((r, i) => { const a = []; r.eachCell({ includeEmpty: true }, (c, k) => { a[k] = cellTxt(c.value); }); L[i] = a; });
      const dv = {}; try { Object.entries(ws.dataValidations.model || {}).forEach(([ref, m]) => { const c = String(ref).match(/^([A-Z]+)/); if (c && m && m.formulae) dv[c[1]] = m; }); } catch {}
      const gradeTxt = cG >= 0 && rows[0] ? cellTxt(rows[0].v[cG]) : ""; const g = G_OF(gradeTxt); const subj = cS >= 0 && rows[0] ? cellTxt(rows[0].v[cS]) : "";
      const pool = ros.filter(s => !g || String(s.ck).startsWith(g + "-")); const used = new Set();
      const items = rows.map((r, k) => { const C = pool.map(s => [s, score(r.n, s.name)]).filter(x => x[1] >= 70).sort((a, b) => b[1] - a[1]); const best = C[0] && (!C[1] || C[1][1] < C[0][1] - 5) ? C[0][0] : C.length === 1 ? C[0][0] : null; if (best) used.add(best.sid); return { k, ...r, s: best, ck: best ? best.ck : "", alt: C.slice(0, 4).map(x => x[0]) }; });
      const miss = pool.filter(s => !used.has(s.sid));
      setNq(Math.min(20, qCols.length || 20)); setP({ file: f.name, hdr, keep, qCols, cN, cSch, cAtt, rows: items, miss, lists: L, dv, g, gradeTxt, subj, cks: [...new Set(pool.map(s => s.ck))].sort() }); setBusy("");
    } catch (e) { setBusy(""); setMsg("⚠️ تعذّر قراءة الملف — تأكد أنه ملف Excel (xlsx)"); } };

  const build = async () => { setBusy("🧩 جارٍ إنشاء الملف…"); try { const EJ = await loadExcelJS(); const wb = new EJ.Workbook(); wb.views = [{ rightToLeft: true }];
      const Q = P.qCols.slice(0, nq); const cols = [...P.keep, ...Q]; const head = cols.map(i => P.hdr[i]);
      const colL = n => { let s = ""; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
      const dvFor = srcIdx => P.dv[colL(srcIdx)];
      const fixSchool = v => String(cellTxt(v)).replace(/\s*بنين\s*$/, "").replace(/\s+بنين\b/, "").trim();
      const sheet = (title, list) => { const ws = wb.addWorksheet(title.slice(0, 31), { views: [{ rightToLeft: true, state: "frozen", ySplit: 1 }], pageSetup: { orientation: "landscape", paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
        ws.addRow(head); const hr = ws.getRow(1); hr.height = 30; hr.eachCell(c => { c.font = { bold: true, color: { argb: "FFFFFFFF" }, name: "Arial", size: 11 }; c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF087F8C" } }; c.alignment = { horizontal: "center", vertical: "middle", wrapText: true }; c.border = { top: { style: "thin" }, bottom: { style: "medium", color: { argb: "FFC9A227" } }, left: { style: "thin" }, right: { style: "thin" } }; });
        list.forEach((r, k) => { const vals = cols.map(i => i === P.cSch ? fixSchool(r.v ? r.v[i] : api.school) : r.v ? (r.v[i] ?? null) : i === P.cN ? r.n : null); const row = ws.addRow(vals); row.height = 22;
          row.eachCell({ includeEmpty: true }, (c, ci) => { c.font = { name: "Arial", size: 11, bold: cols[ci - 1] === P.cN }; c.alignment = { horizontal: cols[ci - 1] === P.cN ? "right" : "center", vertical: "middle" }; c.border = { top: { style: "thin", color: { argb: "FFCBD5E1" } }, bottom: { style: "thin", color: { argb: "FFCBD5E1" } }, left: { style: "thin", color: { argb: "FFCBD5E1" } }, right: { style: "thin", color: { argb: "FFCBD5E1" } } }; if (k % 2) c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF8FAFC" } }; if (r.added) c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFEF3C7" } }; }); });
        const last = list.length + 1; cols.forEach((src, ci) => { const m = dvFor(src); const L = colL(ci + 1); ws.getColumn(ci + 1).width = src === P.cN ? 40 : P.hdr[src] === "المدرسة" ? 32 : /^السؤال/.test(P.hdr[src]) ? 10 : 14; if (m && last > 1) for (let r = 2; r <= last; r++) ws.getCell(`${L}${r}`).dataValidation = { type: m.type || "list", allowBlank: true, formulae: m.formulae, showErrorMessage: true }; });
        return ws; };
      const byCk = {}; P.rows.forEach(r => { if (r.ck) (byCk[r.ck] = byCk[r.ck] || []).push(r); });
      const order = sid => { const s = ros.find(x => x.sid === sid); return s ? s.i : 9999; };
      P.cks.forEach(ck => { const L = (byCk[ck] || []).map(r => ({ ...r, o: r.s ? order(r.s.sid) : 9999 })); if (addMissing) P.miss.filter(s => s.ck === ck).forEach(s => L.push({ n: s.name, v: null, o: s.i })); L.sort((a, b) => a.o - b.o); if (L.length) sheet(name(ck).replace(/[\\/?*[\]:]/g, "-"), L.map(r => r.v ? r : { ...r, added: true, v: Object.fromEntries(cols.map(i => [i, i === P.cN ? r.n : /^المادة$/.test(P.hdr[i]) ? P.subj : /^الصف$/.test(P.hdr[i]) ? P.gradeTxt : i === P.cSch ? api.school : null])) })); });
      const un = P.rows.filter(r => !r.ck); if (un.length) sheet("غير موزعين", un);
      const ls2 = wb.addWorksheet("_lists", { state: "hidden" }); P.lists.forEach((a, i) => { if (a) a.forEach((v, k) => { if (v !== "" && v != null) ls2.getCell(i, k).value = isNaN(+v) ? v : +v; }); });
      const buf = await wb.xlsx.writeBuffer(); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })); a.download = `رصد_${P.gradeTxt || "الصف"}_${P.subj || ""}_حسب_الفصول.xlsx`.replace(/\s+/g, "_"); a.click(); setBusy(""); setMsg("✅ نُزّل الملف — ورقة لكل فصل");
    } catch (e) { setBusy(""); setMsg("⚠️ تعذّر إنشاء الملف: " + (e && e.message || "")); } };

  const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const classLists = () => { const order = sid => { const s = ros.find(x => x.sid === sid); return s ? s.i : 9999; }; const out = P.cks.map(ck => { const L = P.rows.filter(r => r.ck === ck).map(r => ({ n: r.n, id: P.hdr.findIndex(h => /السجل المدني/.test(h || "")) >= 0 ? cellTxt(r.v[P.hdr.findIndex(h => /السجل المدني/.test(h || ""))]) : "", o: r.s ? order(r.s.sid) : 9999 })); if (addMissing) P.miss.filter(s => s.ck === ck).forEach(s => L.push({ n: s.name, id: "", o: s.i, add: true })); return [ck, L.sort((a, b) => a.o - b.o)]; }).filter(x => x[1].length); const un = P.rows.filter(r => !r.ck); if (un.length) out.push(["", un.map(r => ({ n: r.n, id: "" }))]); return out; };
  const pdf = () => { const Q = Math.max(1, nq); const yr = (() => { try { return new Date().toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { year: "numeric" }); } catch { return ""; } })();
    const pages = classLists().map(([ck, L]) => { const fit = Math.max(4.3, Math.min(7.8, 142 / Math.max(1, L.length))).toFixed(2); const fs = fit < 5.2 ? 9 : 10.5;
      return `<section class="pg"><div class="hd"><div class="hr">المملكة العربية السعودية<br>وزارة التعليم<br><b>${esc(String(api.school || "").replace(/\s*بنين\s*$/, ""))}</b></div><div class="hc">${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div><div class="hl">المادة: <b>${esc(P.subj)}</b><br>الصف: <b>${esc(P.gradeTxt)}</b><br>الفصل: <b class="ck">${esc(ck ? name(ck) : "غير موزعين")}</b></div></div>
<div class="tt">كشف رصد درجات الأسئلة — ${esc(P.subj)} — ${esc(ck ? name(ck) : "غير موزعين")}</div>
<table style="font-size:${fs}px"><thead><tr><th class="m">م</th><th class="nm">اسم الطالب</th><th class="at">الحضور</th>${Array.from({ length: Q }, (_, i) => `<th class="q">${i + 1}</th>`).join("")}<th class="sm">المجموع</th></tr></thead><tbody>${L.map((r, i) => `<tr style="height:${fit}mm"${r.add ? ' class="add"' : ""}><td class="m">${i + 1}</td><td class="nm">${esc(r.n)}</td><td></td>${"<td></td>".repeat(Q)}<td class="sm"></td></tr>`).join("")}</tbody></table>
<div class="ft"><span>عدد الطلاب: <b>${L.length}</b> • حاضر: ........ • غائب: ........</span><span>اسم المعلم: ........................ التوقيع: ............</span><span>مدير المدرسة: ........................</span></div></section>`; }).join("");
    api.print(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>رصد ${esc(P.gradeTxt)} ${esc(P.subj)} حسب الفصول</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>
@page{size:A4 landscape;margin:7mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Tajawal,Arial,sans-serif;color:#0f172a}
.pg{page-break-after:always;break-after:page}.pg:last-child{page-break-after:auto}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:2.5px solid ${GOLD};padding-bottom:2mm;font-size:11px;font-weight:800;color:${NAVY};line-height:1.6}.hl{text-align:left}.hc img{height:17mm;display:block}.ck{font-size:15px;background:${NAVY};color:#fff;border-radius:5px;padding:0 8px}
.tt{text-align:center;font-weight:900;font-size:14px;color:#fff;background:linear-gradient(90deg,${NAVY},#087f8c);border-bottom:2px solid ${GOLD};border-radius:2mm;padding:1.5mm;margin:2mm 0}
table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:10.5px}th{background:#087f8c;color:#fff;font-weight:900;border:1px solid #0b2545;padding:1mm 0}td{border:1px solid #64748b;text-align:center;padding:0;line-height:1.1}
.m{width:7mm}.nm{width:58mm;text-align:right;padding-right:2mm!important;font-weight:700;white-space:nowrap;overflow:hidden}.at{width:14mm}.sm{width:14mm;background:#fdf6e3}th.sm{background:${GOLD};color:${NAVY}}tbody tr:nth-child(even) td{background:#f8fafc}tbody tr:nth-child(even) td.sm{background:#f8f0d8}tr.add td{background:#fef3c7!important}
.ft{margin-top:2.5mm;display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:${NAVY};padding-top:2mm}
</style></head><body>${pages}<script>onload=()=>setTimeout(()=>print(),700)<\/script></body></html>`); };
  const S = { card: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 14, boxShadow: "0 2px 10px rgba(15,23,42,.04)" }, btn: { fontFamily: "inherit", fontWeight: 900, borderRadius: 12, border: "1px solid #cbd5e1", background: "#fff", color: NAVY, padding: "8px 14px", cursor: "pointer" }, pri: { background: NAVY, color: "#fff", borderColor: NAVY, boxShadow: `0 3px 0 ${GOLD}` }, note: { fontSize: 12.5, color: "#64748b", fontWeight: 700, lineHeight: 1.8 } };
  const byCk = P ? P.cks.map(ck => [ck, P.rows.filter(r => r.ck === ck).length, P.miss.filter(s => s.ck === ck).length]) : [];
  return <div dir="rtl" style={{ fontFamily: "Tajawal,system-ui,sans-serif", display: "grid", gap: 12 }}>
    <div style={{ borderRadius: 22, padding: "16px 18px", color: "#fff", background: "linear-gradient(135deg,#0b2545,#1e3a8a 60%,#087f8c)", borderBottom: `4px solid ${GOLD}` }}><b style={{ fontSize: 20 }}>📑 تجهيز نموذج رصد الوزارة حسب الفصول</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .92, marginTop: 4, lineHeight: 1.9 }}>ارفع ملف الرصد كما ورد من الوزارة ← تُحذف أعمدة إدارة التعليم والرقم الوزاري والجنس والتصنيف ← يُوزَّع الطلاب على فصولهم كما في كشوف الموقع (ورقة لكل فصل) بنفس مربعات الرصد وقوائمها المنسدلة.</div></div>
    {msg && <div style={{ ...S.card, padding: 10, fontWeight: 800, color: msg.startsWith("✅") ? "#065f46" : "#991b1b", background: msg.startsWith("✅") ? "#ecfdf5" : "#fef2f2" }}>{msg}</div>}
    <label style={{ ...S.card, border: "2px dashed #94a3b8", textAlign: "center", cursor: "pointer", background: "#f8fafc" }}><input type="file" accept=".xlsx" hidden disabled={!ros} onChange={e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; onFile(f); }} /><div style={{ fontSize: 38 }}>📥</div><b style={{ color: NAVY, fontSize: 16 }}>{ros === null ? "⏳ جارٍ تحميل كشوف الفصول…" : "اختر ملف الرصد (xlsx)"}</b><div style={S.note}>مثال: الأمير_عبدالمجيد_…_الثالث_المتوسط_العلوم.xlsx — المعالجة على جهازك ولا يُرفع الملف للموقع.</div></label>
    {busy && <b style={{ color: "#0e7490" }}>{busy}</b>}
    {P && <div style={{ ...S.card, display: "grid", gap: 10 }}>
      <b style={{ color: NAVY, fontSize: 16 }}>📋 {P.gradeTxt} — {P.subj} • {ar(P.rows.length)} طالب في الملف</b>
      <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>{byCk.map(([ck, n, m]) => <div key={ck} style={{ border: "1.5px solid #e2e8f0", borderTop: `4px solid ${NAVY}`, borderRadius: 14, padding: "8px 10px" }}><b style={{ fontSize: 17, color: NAVY }}>{name(ck)}</b><div style={S.note}>{ar(n)} من الملف{m ? ` • ${ar(m)} في الكشف وليس في الملف` : ""}</div></div>)}</div>
      {P.rows.some(r => !r.ck) && <div style={{ display: "grid", gap: 6 }}><b style={{ color: "#b45309" }}>⚠️ لم يُحدَّد فصلهم تلقائياً — اختر الطالب المقابل أو اتركه في ورقة «غير موزعين»</b>{P.rows.filter(r => !r.ck).map(r => <div key={r.k} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", border: "1px solid #fde68a", borderRadius: 12, padding: "6px 10px", background: "#fffbeb" }}><b style={{ flex: "1 1 200px" }}>{r.n}</b><select style={{ fontFamily: "inherit", border: "1px solid #cbd5e1", borderRadius: 10, padding: "5px 8px", flex: "1 1 240px" }} value="" onChange={e => { const s = ros.find(x => x.sid === e.target.value); if (!s) return; setP(p => ({ ...p, rows: p.rows.map(x => x.k === r.k ? { ...x, s, ck: s.ck } : x), miss: p.miss.filter(m => m.sid !== s.sid) })); }}><option value="">اختر من الكشوف…</option>{P.cks.map(ck => <optgroup key={ck} label={name(ck)}>{ros.filter(s => s.ck === ck).map(s => <option key={s.sid} value={s.sid}>{s.name}</option>)}</optgroup>)}</select></div>)}</div>}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}><label style={{ fontWeight: 800, fontSize: 13.5 }}>عدد مربعات الرصد (الأسئلة): <select value={nq} onChange={e => setNq(+e.target.value)} style={{ fontFamily: "inherit", border: "1px solid #cbd5e1", borderRadius: 10, padding: "4px 8px" }}>{Array.from({ length: P.qCols.length }, (_, i) => i + 1).filter(n => n >= 5).map(n => <option key={n} value={n}>{ar(n)}</option>)}</select> <span style={S.note}>(في الملف {ar(P.qCols.length)})</span></label>
        <label style={{ fontWeight: 800, fontSize: 13.5, display: "flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={addMissing} onChange={e => setAddMissing(e.target.checked)} /> إضافة طلاب الكشف غير الموجودين في ملف الوزارة ({ar(P.miss.length)}) بلون مميز</label></div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button style={{ ...S.btn, ...S.pri, fontSize: 15 }} disabled={!!busy} onClick={build}>⬇️ تنزيل Excel: ورقة لكل فصل</button><button style={{ ...S.btn, fontSize: 15, background: "#b91c1c", color: "#fff", borderColor: "#b91c1c" }} disabled={!!busy || !api.print} onClick={pdf}>📄 PDF للطباعة: صفحة لكل فصل</button></div><div style={S.note}>زر PDF يفتح نافذة الطباعة: اختر «حفظ بتنسيق PDF» أو اطبع مباشرة.</div>
      <div style={S.note}>تُحذف: إدارة التعليم • الرقم الوزاري • جنس المدرسة • جنس الطالب • تصنيف المدرسة • كلمة «بنين» من اسم المدرسة. ويبقى: المدرسة، الصف، اسم الطالب، السجل المدني، المادة، الحضور، ومربعات الرصد بقوائمها. 💡 للرفع على منصة الوزارة استخدم الملف الأصلي كما ورد.</div>
    </div>}
  </div>;
}
