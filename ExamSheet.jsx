// ══════════════════════════════════════════════════════════════════
// 📝 كليشة اختبار — يصمم المعلم ورقة الاختبار من حسابه ويطبعها A4 أو يحفظها PDF
//   school-exams/{tk}/{id} = { id, at, upd, h:{...ترويسة}, o:{...خيارات الإخراج}, qs:[...] }
//   أنواع الأسئلة: mcq اختيار من متعدد (٣ أو ٤ خيارات) • tf صح وخطأ • ln أجب/أكمل بأسطر • tx نص حر (لصق)
//   التنسيق داخل النص: **عريض**  __مسطّر__  — والفراغ ..........
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useRef, useState } from "react";

const NODE = "school-exams";
const NAVY = "#0b2545", GOLD = "#c9a227";
const AR = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const LET = ["أ", "ب", "ج", "د", "هـ", "و", "ز", "ح", "ط", "ي", "ك", "ل", "م", "ن"];
const ORDW = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر"];
const YEARS = ["1446", "1447", "1448", "1449", "1450", "1451"];
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nrm = s => String(s || "").replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, "");
const tkOf = n => { let h = 0; const s = nrm(n); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return "t" + h.toString(36); };
const fmt = t => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/__(.+?)__/g, "<u>$1</u>").replace(/\n/g, "<br>");
const numOf = (st, i) => st === "أ)" ? `${LET[i] || i + 1})` : st === "١)" ? `${AR(i + 1)})` : st === "1-" ? `${i + 1}-` : st === "١-" ? `${AR(i + 1)}-` : `${i + 1})`;
const qLabel = (o, i) => o.lbl === "s" ? `س${AR(i + 1)}/` : `السؤال ${ORDW[i] || AR(i + 1)}:`;

const NEWQ = {
  mcq: () => ({ id: uid("q"), type: "mcq", title: "", deg: 10, num: "1)", n: 4, lay: "row", items: [{ t: "", o: ["", "", "", ""] }] }),
  tf: () => ({ id: uid("q"), type: "tf", title: "", deg: 10, num: "1)", items: [{ t: "" }] }),
  ln: () => ({ id: uid("q"), type: "ln", title: "", deg: 10, num: "أ)", lines: 2, items: [{ t: "" }] }),
  tx: () => ({ id: uid("q"), type: "tx", title: "", deg: 10, num: "1)", text: "", space: 0 }),
  mt: () => ({ id: uid("q"), type: "mt", title: "", deg: 10, num: "1)", mode: "num", ha: "العمود (أ)", hb: "العمود (ب)", seed: Math.floor(Math.random() * 1e9), shuf: true, xb: [], items: Array.from({ length: 4 }, () => ({ a: "", b: "" })) }),
};
// ── المزاوجة: خلط ثابت لعمود (ب) حسب بذرة السؤال، مع ضمان ألا يبقى أي عنصر مقابل جوابه
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export function mtRows(q) {
  const A = q.items.map((it, i) => ({ i, a: it.a || "", b: it.b || "" })); const B = [...A.map(x => ({ t: x.b, k: x.i })), ...(q.xb || []).filter(x => String(x).trim()).map(t => ({ t, k: -1 }))];
  if (q.shuf !== false && B.length > 1) { const r = rng(q.seed || 7); for (let t = 0; t < 30; t++) { for (let i = B.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [B[i], B[j]] = [B[j], B[i]]; } if (B.every((x, i) => x.k !== i)) break; } }
  return { A, B, key: B.map(x => x.k) };
}
const SUGG = { mt: ["اختر من العمود (ب) ما يناسبه من العمود (أ) بكتابة الرقم بين القوسين:", "صِل بخط بين كل عبارة في العمود (أ) وما يناسبها في العمود (ب):", "زاوج بين العمود (أ) والعمود (ب):"], mcq: ["اختر الإجابة الصحيحة بوضع دائرة حول رمزها:", "اختر الإجابة الصحيحة فيما يلي:"], tf: ["ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام العبارة الخاطئة:", "صحّح ما تحته خط:"], ln: ["أجب عمّا يلي:", "أكمل الفراغات التالية:", "أجب كما هو مطلوب في كل فقرة:"], tx: ["اقرأ ثم أجب:", "حل المسألة التالية:"] };
const KINDS = ["اختبار الفترة الأولى", "اختبار الفترة الثانية", "اختبار نهاية الفصل الدراسي", "اختبار قصير", "اختبار تجريبي"];
const TERMS = ["الفصل الدراسي الأول", "الفصل الدراسي الثاني", "الفصل الدراسي الثالث"];
const TIMES = ["٣٠ دقيقة", "٤٥ دقيقة", "ساعة", "ساعة ونصف", "ساعتان", "ساعتان ونصف", "ثلاث ساعات"];
const GRADES = ["الأول المتوسط", "الثاني المتوسط", "الثالث المتوسط"];
const TYPES = [["mcq", "🔘", "اختيار من متعدد"], ["tf", "✅", "صح أو خطأ"], ["ln", "✍️", "أجب / أكمل بأسطر"], ["mt", "🔗", "مزاوجة (أ) و(ب)"], ["tx", "📄", "نص حر (قص ولصق)"]];
const NUMS = ["1)", "1-", "أ)", "١)", "١-"];
const blank = (me, sch) => ({ id: uid("ex"), at: Date.now(), h: { edu: "الإدارة العامة للتعليم بمحافظة جدة", office: "", school: sch || "", subj: "", grade: "", time: "", term: "الفصل الدراسي الأول", round: "", year: "1448", kind: "اختبار الفترة الأولى", sec: "", teacher: me?.name || "", total: "" }, o: { lbl: "w", line: true, gap: 2, fs: 14, frame: true, stud: true, foot: "" }, qs: [NEWQ.mcq()] });

// ══════════ بناء ورقة الاختبار (معاينة وطباعة من مصدر واحد) ══════════
export function examHTML(ex, logo, auto = false, pages = 0) {
  const h = ex.h, o = ex.o; const sum = ex.qs.reduce((a, q) => a + (+q.deg || 0), 0); const total = h.total || sum;
  const gap = [2, 5, 9, 14][o.gap ?? 2];
  const head = `<table class="hd"><tr>
    <td class="hs">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(h.edu)}${h.office ? `<br>${esc(h.office)}` : ""}${h.school ? `<br>${esc(h.school)}` : ""}</td>
    <td class="hc">${logo ? `<img src="${logo}" alt="وزارة التعليم">` : `<div class="lg0">وزارة التعليم<br><small>Ministry of Education</small></div>`}</td>
    <td class="hs l"><table class="kv">${[["المادة", h.subj], ["الصف", h.grade], ["الفصل", h.sec], ["الزمن", h.time], ["عدد الصفحات", h.pages || (pages ? AR(pages) : "")]].filter(x => x[1]).map(([k, v]) => `<tr><th>${k}:</th><td>${esc(v)}</td></tr>`).join("")}</table></td></tr>
    <tr><td colspan="3" class="tt">أسئلة ${esc(h.kind || "الاختبار")}${/نهاية الفصل/.test(h.kind || "") ? ` ${esc(String(h.term || "").replace("الفصل الدراسي", "").trim())}` : ` — ${esc(h.term)}`}${h.round ? ` ( ${esc(h.round)} )` : ""} للعام الدراسي ${esc(h.year)}هـ</td></tr></table>
    ${o.stud ? `<table class="st"><tr><td class="nm">اسم الطالب: <span class="dots"></span></td><td class="cl">الصف: ${esc(h.grade)} &nbsp; الفصل: ${h.sec ? esc(h.sec) : "(&nbsp;&nbsp;&nbsp;&nbsp;)"}</td><td class="dg" rowspan="2"><div class="frac"><span></span><b>${AR(total)}</b></div><small>الدرجة رقماً</small></td></tr>
    <tr><td>الدرجة كتابةً: <span class="dots"></span></td><td>${h.teacher ? `معلم المادة: ${esc(h.teacher)}` : "المصحح: ............"}</td></tr></table>` : ""}
    <div class="bsm">بسم الله الرحمن الرحيم</div>`;
  const qs = ex.qs.map((q, qi) => {
    const top = `<div class="qh"><span class="ql">${qLabel(o, qi)}</span><span class="qt">${q.title ? fmt(q.title) : ""}</span>${+q.deg ? `<span class="qd"><span class="frac s"><span></span><b>${AR(q.deg)}</b></span></span>` : ""}</div>`;
    let body = "";
    if (q.type === "mcq") body = q.items.map((it, i) => `<div class="it"><div class="stem"><span class="n">${numOf(q.num, i)}</span><span>${fmt(it.t) || "&nbsp;"}</span></div>${q.lay === "col" ? `<div class="oc">${it.o.slice(0, q.n).map((x, j) => `<div><b>${LET[j]})</b> ${fmt(x)}</div>`).join("")}</div>` : `<table class="op"><tr>${it.o.slice(0, q.n).map((x, j) => `<th>${LET[j]}</th><td>${fmt(x)}</td>`).join("")}</tr></table>`}</div>`).join("");
    else if (q.type === "tf") body = q.items.map((it, i) => `<div class="it tf"><span class="n">${numOf(q.num, i)}</span><span class="tft">${fmt(it.t) || "&nbsp;"}</span><span class="br">(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span></div>`).join("");
    else if (q.type === "ln") body = q.items.map((it, i) => `<div class="it"><div class="stem"><span class="n">${numOf(q.num, i)}</span><span>${fmt(it.t) || "&nbsp;"}</span></div>${Array.from({ length: +(it.lines ?? q.lines) || 0 }).map(() => `<div class="aln"></div>`).join("")}</div>`).join("");
    else if (q.type === "mt") { const { A, B } = mtRows(q); const R = Math.max(A.length, B.length); const ln = q.mode === "line";
      body = `<table class="mt${ln ? " ln" : ""}"><thead><tr><th class="mn">م</th><th>${esc(q.ha || "العمود (أ)")}</th>${ln ? `<th class="mg"></th>` : `<th class="mk">الرقم</th>`}<th>${esc(q.hb || "العمود (ب)")}</th></tr></thead><tbody>${Array.from({ length: R }).map((_, r) => { const a = A[r], b = B[r];
        return `<tr><td class="mn">${a ? numOf(q.num, r).replace(/[)\-]$/, "") : ""}</td><td class="ma">${a ? fmt(a.a) || "&nbsp;" : ""}${ln && a ? `<i class="dt l"></i>` : ""}</td>${ln ? `<td class="mg"></td>` : `<td class="mk">${b ? "(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)" : ""}</td>`}<td class="mb">${ln && b ? `<i class="dt r"></i>` : ""}${b ? fmt(b.t) || "&nbsp;" : ""}</td></tr>`; }).join("")}</tbody></table>`; }
    else body = `<div class="it tx">${fmt(q.text)}</div>${+q.space ? `<div style="height:${+q.space * 9}mm"></div>` : ""}`;
    return `<section class="q" style="margin-bottom:${gap}mm">${top}${body}</section>${o.line && qi < ex.qs.length - 1 ? `<div class="sep"></div>` : ""}`;
  }).join("");
  return `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${esc(h.subj || "اختبار")} — ${esc(h.grade)}</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&family=Amiri:wght@700&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:9mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
html,body{margin:0;background:#fff}body{font-family:Tajawal,Arial,sans-serif;font-size:${o.fs || 14}px;color:#0f172a;line-height:1.75}
.pg{max-width:192mm;margin:0 auto;padding:0 5mm}.pt{width:100%;border-collapse:collapse}.pt>thead>tr>td,.pt>tfoot>tr>td,.pt>tbody>tr>td{padding:0}.sp{height:4.5mm}
${o.frame ? `.frm{position:fixed;inset:0;border:2.2px solid ${NAVY};border-radius:4mm;pointer-events:none}.frm:after{content:"";position:absolute;inset:1.3mm;border:.7px solid ${GOLD};border-radius:3mm}` : ""}
.hd{width:100%;border-collapse:collapse;border:1.6px solid ${NAVY};border-radius:3mm;overflow:hidden}.hd td{padding:5px 8px;vertical-align:middle}
.hs{width:36%;font-weight:800;font-size:.86em;line-height:1.75;color:${NAVY}}.hs.l{border-right:1px solid #cbd5e1}
.hc{text-align:center;border-right:1px solid #cbd5e1;border-left:1px solid #cbd5e1}.hc{width:28%}.hc img{height:78px;max-width:100%;object-fit:contain;display:block;margin:2px auto}.lg0{font-weight:900;color:${NAVY};font-size:1.1em;line-height:1.3}.lg0 small{font-size:.6em;color:#475569}
.bsm{text-align:center;font-family:Amiri,serif;font-size:1.35em;color:${NAVY};margin:3mm 0 0}
.kv{border-collapse:collapse;width:100%}.kv th{text-align:right;color:#475569;font-weight:800;width:42%;padding:1px 0}.kv td{font-weight:900;color:#0f172a;padding:1px 0}
.tt{text-align:center;font-weight:900;font-size:1.02em;color:#fff;background:linear-gradient(90deg,${NAVY},#1e3a8a);border-top:2px solid ${GOLD};padding:6px!important}
.st{width:100%;border-collapse:collapse;margin-top:5px}.st td{border:1px solid #94a3b8;padding:6px 8px;font-weight:800;font-size:.92em}.st .nm{width:55%}.dots{display:inline-block;min-width:55%;border-bottom:1.5px dotted #64748b;height:1em}
.st .dg{width:17%;text-align:center;background:#fdf6e3}.st .dg small{display:block;color:#475569;font-weight:700}
.frac{display:inline-flex;flex-direction:column;align-items:center;min-width:44px}.frac span{display:block;width:100%;height:22px;border-bottom:1.6px solid ${NAVY}}.frac b{font-size:1.05em;color:${NAVY}}
.frac.s{min-width:34px}.frac.s span{height:16px}
.q{break-inside:auto}.qh{display:flex;gap:8px;align-items:flex-start;margin:10px 0 6px;break-after:avoid}
.ql{background:${NAVY};color:#fff;border-radius:7px;padding:1px 10px;font-weight:900;white-space:nowrap;border-bottom:2px solid ${GOLD}}
.qt{flex:1;font-weight:800;padding-top:1px}.qd{margin-right:auto;flex:0 0 auto;border:1.6px solid ${NAVY};border-radius:7px;padding:1px 8px;background:#fdf6e3;text-align:center}
.it{break-inside:avoid;margin:0 0 ${Math.max(3, gap - 2)}mm;padding-right:2px}
.stem{display:flex;gap:6px;font-weight:700}.n{font-weight:900;color:${NAVY};min-width:22px;white-space:nowrap}
.op{width:100%;border-collapse:collapse;margin-top:4px;table-layout:fixed}.op th{width:7%;background:#eef2ff;color:${NAVY};border:1px solid #94a3b8;font-weight:900;padding:4px 0}.op td{border:1px solid #94a3b8;padding:4px 6px;font-weight:600}
.oc{display:grid;grid-template-columns:1fr 1fr;gap:3px 18px;padding:3px 28px 0 0}
.tf{display:flex;gap:6px;align-items:baseline}.tft{flex:1;font-weight:700}.br{font-weight:900;white-space:nowrap;color:${NAVY}}
.aln{border-bottom:1.3px dotted #64748b;height:9mm;margin-right:28px}
.tx{white-space:normal;font-weight:600}
.mt{width:100%;border-collapse:separate;border-spacing:0;margin:2px 0 4px;break-inside:avoid;border:1.4px solid ${NAVY};border-radius:3mm;overflow:hidden}
.mt th{background:linear-gradient(90deg,${NAVY},#1e3a8a);color:#fff;font-weight:900;padding:5px 6px;border-bottom:2px solid ${GOLD}}
.mt td{padding:6px 8px;border-bottom:1px solid #cbd5e1;font-weight:700;vertical-align:middle;position:relative}.mt tr:last-child td{border-bottom:0}.mt tbody tr:nth-child(even) td{background:#f8fafc}
.mt .mn{width:8%;text-align:center;font-weight:900;color:${NAVY};background:#eef2ff!important;border-left:1px solid #cbd5e1}.mt th.mn{background:${NAVY}!important;color:#fff}
.mt .ma{width:42%;border-left:1px solid #cbd5e1}.mt .mb{width:42%}.mt .mk{width:11%;text-align:center;font-weight:900;color:${NAVY};white-space:nowrap;background:#fdf6e3!important;border-left:1px solid #cbd5e1}.mt th.mk{background:${GOLD}!important;color:${NAVY}}
.mt.ln .ma{border-left:0}.mt .mg{width:16%;background:#fff!important}.mt.ln th.mg{background:linear-gradient(90deg,${NAVY},#1e3a8a)!important}
.mt .dt{position:absolute;top:50%;width:9px;height:9px;margin-top:-4.5px;border-radius:50%;background:${NAVY};box-shadow:0 0 0 2px #fff,0 0 0 3.2px ${GOLD}}.mt .dt.l{left:5px}.mt .dt.r{right:5px}.mt.ln .mb{padding-right:22px}.mt.ln .ma{padding-left:22px}
.sep{height:0;border-top:1.6px solid ${NAVY};margin:2mm 0 3mm;position:relative}.sep:after{content:"";position:absolute;right:42%;left:42%;top:-2.6px;height:3.6px;background:${GOLD};border-radius:3px}
.ft{text-align:center;margin-top:8mm;font-weight:900;color:${NAVY};break-inside:avoid}.ft .tch{margin-top:2mm;font-weight:800;color:#334155}
u{text-decoration-thickness:1.5px;text-underline-offset:3px}
@media screen{body{background:#e2e8f0}.pg{background:#fff;box-shadow:0 4px 24px rgba(15,23,42,.18);margin:10px auto;min-height:277mm;position:relative}${o.frame ? ".frm{display:none}.pg{outline:2.2px solid " + NAVY + ";outline-offset:-2mm}" : ""}}
</style></head><body>${o.frame ? `<div class="frm"></div>` : ""}<div class="pg"><table class="pt"><thead><tr><td><div class="sp"></div></td></tr></thead><tfoot><tr><td><div class="sp"></div></td></tr></tfoot><tbody><tr><td>${head}<div style="height:3mm"></div>${qs}${o.foot ? `<div class="ft">${fmt(o.foot)}</div>` : ""}</td></tr></tbody></table></div>
${auto ? `<script>window.addEventListener('load',function(){setTimeout(function(){window.print()},700)})<\/script>` : ""}</body></html>`;
}

// ── لصق ذكي: يحوّل نصاً ملصوقاً إلى فقرات (وخيارات إن وُجدت)
export function smartParse(txt, type) {
  const L = String(txt || "").replace(/\r/g, "").split("\n").map(s => s.trim()).filter(Boolean);
  const isOpt = s => /^\(?\s*[أابجد]\s*[)\-\.:ـ]\s*/.test(s);
  const strip = s => s.replace(/^\(?\s*([0-9٠-٩]+|[أ-ي]{1,2})\s*[)\-\.:ـ/]\s*/, "").replace(/^س\s*[0-9٠-٩]+\s*[/:]\s*/, "");
  const items = [];
  L.forEach(s => {
    if (type === "mt") { const m = s.split(/\t+|\s+[|｜]\s+|\s+[-–—]{1,2}\s+|\s*[:：]\s+/); items.push({ a: strip(m[0] || "").trim(), b: (m.slice(1).join(" ") || "").trim() }); return; }
    if (type === "mcq" && isOpt(s) && items.length) { const parts = s.split(/\s+(?=\(?[أابجد]\s*[)\-\.:])/); parts.forEach(p => { const it = items[items.length - 1]; const k = it.o.findIndex(x => !x); if (k >= 0) it.o[k] = p.replace(/^\(?\s*[أابجد]\s*[)\-\.:ـ]\s*/, "").trim(); }); return; }
    items.push(type === "mcq" ? { t: strip(s), o: ["", "", "", ""] } : { t: strip(s) });
  });
  return items;
}

// ══════════ المحرر ══════════
function TArea({ value, onChange, rows = 2, ph, big }) {
  const r = useRef(null);
  const wrap = m => { const el = r.current; if (!el) return; const a = el.selectionStart, b = el.selectionEnd; if (a === b) { el.focus(); return; } const v = value || ""; onChange(v.slice(0, a) + m + v.slice(a, b) + m + v.slice(b)); setTimeout(() => { el.focus(); el.setSelectionRange(a + m.length, b + m.length); }, 0); };
  return <div className="ex-ta"><div className="ex-tb"><button type="button" title="عريض" onMouseDown={e => { e.preventDefault(); wrap("**"); }}><b>ع</b></button><button type="button" title="تسطير" onMouseDown={e => { e.preventDefault(); wrap("__"); }}><u>س</u></button><button type="button" title="فراغ" onMouseDown={e => { e.preventDefault(); const el = r.current; const a = el ? el.selectionStart : (value || "").length; const v = value || ""; onChange(v.slice(0, a) + " .................. " + v.slice(a)); }}>....</button></div>
    <textarea ref={r} rows={rows} value={value || ""} placeholder={ph} onChange={e => onChange(e.target.value)} style={big ? { minHeight: 160 } : null} /></div>;
}

const CSS = `.ex{direction:rtl;font-family:Tajawal,system-ui,sans-serif;color:#0f172a;display:grid;gap:12px}.ex *{box-sizing:border-box}
.ex-hero{border-radius:22px;padding:15px 18px;color:#fff;background:radial-gradient(circle at 10% 10%,rgba(201,162,39,.45),transparent 40%),linear-gradient(135deg,#0b2545,#1e3a8a 60%,#0f766e);border-bottom:4px solid #c9a227}
.ex-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px 14px;box-shadow:0 2px 10px rgba(15,23,42,.04)}
.ex-btn{font:inherit;font-weight:800;border-radius:11px;border:1px solid #cbd5e1;background:#fff;color:#0b2545;padding:7px 13px;cursor:pointer;white-space:nowrap}.ex-btn.p{background:#0b2545;color:#fff;border-color:#0b2545}.ex-btn.g{background:#c9a227;border-color:#c9a227;color:#0b2545}.ex-btn.r{color:#b91c1c;border-color:#fca5a5}.ex-btn.s{padding:4px 9px;font-size:12.5px}.ex-btn.on{background:#0b2545;color:#fff}
.ex-inp{font:inherit;border:1px solid #cbd5e1;border-radius:10px;padding:7px 10px;width:100%;background:#fff}.ex-inp:focus,.ex-ta textarea:focus{outline:2px solid #c9a227;border-color:#c9a227}
.ex-lb{display:grid;gap:3px;font-size:12.5px;font-weight:800;color:#475569}
.ex-ta{border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;background:#fff}.ex-ta textarea{font:inherit;border:0;width:100%;padding:7px 10px;resize:vertical;line-height:1.8;display:block}
.ex-tb{display:flex;gap:2px;background:#f8fafc;border-bottom:1px solid #e2e8f0;padding:2px 4px}.ex-tb button{font:inherit;font-size:13px;border:0;background:transparent;border-radius:6px;padding:1px 9px;cursor:pointer;color:#0b2545}.ex-tb button:hover{background:#e2e8f0}
.ex-q{border:1.5px solid #e2e8f0;border-radius:18px;overflow:hidden;background:#fff}.ex-qh{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:9px 12px;background:linear-gradient(90deg,#eef2ff,#fff);border-bottom:1px solid #e2e8f0}
.ex-it{border-top:1px dashed #e2e8f0;padding:9px 12px;display:grid;gap:6px}
.ex-seg{display:inline-flex;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden}.ex-seg button{font:inherit;font-size:12.5px;font-weight:800;border:0;background:#fff;padding:4px 10px;cursor:pointer;color:#334155}.ex-seg button.on{background:#0b2545;color:#fff}
.ex-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.ex-note{font-size:12.5px;color:#64748b;font-weight:700;line-height:1.7}
.ex-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}@media(max-width:1000px){.ex-split{grid-template-columns:1fr}.ex-pv-side{display:none}}
.ex-pv{border-radius:16px;overflow:hidden;border:1px solid #cbd5e1;background:#e2e8f0;position:sticky;top:8px}
.ex-tabs{display:none;gap:6px}@media(max-width:1000px){.ex-tabs{display:flex}}`;

function Preview({ html, h = "78vh", onPages }) {
  const box = useRef(null); const [w, setW] = useState(800);
  useEffect(() => { const el = box.current; if (!el) return; const ro = new ResizeObserver(() => setW(el.clientWidth)); ro.observe(el); setW(el.clientWidth); return () => ro.disconnect(); }, []);
  const s = Math.min(1, w / 820);
  return <div ref={box} className="ex-pv" style={{ height: h }}><iframe title="معاينة" srcDoc={html} onLoad={e => { try { const d = e.target.contentDocument; const pg = d.querySelector(".pg"); if (pg && onPages) onPages(Math.max(1, Math.ceil((pg.scrollHeight - 20) / (277 * 96 / 25.4)))); } catch {} }} style={{ border: 0, width: 820, height: `calc(${h} / ${s})`, transform: `scale(${s})`, transformOrigin: "top right", background: "#e2e8f0" }} /></div>;
}

function Editor({ api, me, ex0, onBack }) {
  const [ex, setEx] = useState(ex0); const [tab, setTab] = useState("ed"); const [msg, setMsg] = useState(""); const [paste, setPaste] = useState(null); const dirty = useRef(false);
  const tk = tkOf(me.name);
  const set = f => { setEx(x => { const n = typeof f === "function" ? f(x) : f; return n; }); dirty.current = true; };
  const setH = o => set(x => ({ ...x, h: { ...x.h, ...o } })); const setO = o => set(x => ({ ...x, o: { ...x.o, ...o } }));
  const setQ = (i, o) => set(x => ({ ...x, qs: x.qs.map((q, k) => k === i ? { ...q, ...o } : q) }));
  const setIt = (i, j, o) => set(x => ({ ...x, qs: x.qs.map((q, k) => k === i ? { ...q, items: q.items.map((it, m) => m === j ? { ...it, ...o } : it) } : q) }));
  const mvQ = (i, d) => set(x => { const a = [...x.qs]; const j = i + d; if (j < 0 || j >= a.length) return x; [a[i], a[j]] = [a[j], a[i]]; return { ...x, qs: a }; });
  const mvIt = (i, j, d) => set(x => ({ ...x, qs: x.qs.map((q, k) => { if (k !== i) return q; const a = [...q.items]; const m = j + d; if (m < 0 || m >= a.length) return q; [a[j], a[m]] = [a[m], a[j]]; return { ...q, items: a }; }) }));
  const say = m => { setMsg(m); setTimeout(() => setMsg(""), 2600); };
  const save = async (quiet) => { const o = { ...ex, upd: Date.now(), pg: pages || ex.pg || 0 }; const ok = await api.maPut(`${NODE}/${tk}/${o.id}`, o); try { localStorage.setItem("ex-last", JSON.stringify(o)); } catch {} if (ok === false) { say("⚠️ تعذّر الحفظ في الموقع — حُفظت نسخة على الجهاز"); return; } dirty.current = false; if (!quiet) say("✅ حُفظ الاختبار"); };
  useEffect(() => { const t = setInterval(() => { if (dirty.current) save(true); }, 30000); return () => clearInterval(t); });
  useEffect(() => { try { localStorage.setItem("ex-last", JSON.stringify(ex)); } catch {} }, [ex]);
  const [pages, setPages] = useState(0);
  const html = useMemo(() => examHTML(ex, api.moeLogo, false, pages), [ex, pages, api.moeLogo]);
  const print = () => { const w = window.open("", "_blank"); if (!w) { alert("اسمح بالنوافذ المنبثقة للطباعة"); return; } w.document.write(examHTML(ex, api.moeLogo, true, pages)); w.document.close(); save(true); };
  const sum = ex.qs.reduce((a, q) => a + (+q.deg || 0), 0);
  const h = ex.h, o = ex.o;
  const edit = <div style={{ display: "grid", gap: 12 }}>
    <div className="ex-card" style={{ display: "grid", gap: 8 }}><b style={{ color: NAVY }}>🏫 بيانات الترويسة</b>
      <div className="ex-g">
        <label className="ex-lb">الإدارة العامة للتعليم<input className="ex-inp" value={h.edu} onChange={e => setH({ edu: e.target.value })} /></label>
        <label className="ex-lb">مكتب التعليم (اختياري)<input className="ex-inp" value={h.office} onChange={e => setH({ office: e.target.value })} placeholder="مكتب التعليم بـ..." /></label>
        <label className="ex-lb">اسم المدرسة<input className="ex-inp" value={h.school} onChange={e => setH({ school: e.target.value })} placeholder="مدرسة ..." /></label>
        <label className="ex-lb">المادة<input className="ex-inp" value={h.subj} onChange={e => setH({ subj: e.target.value })} placeholder="مثال: رياضيات" /></label>
        <label className="ex-lb">الاختبار<select className="ex-inp" value={KINDS.includes(h.kind) ? h.kind : "اختبار الفترة الأولى"} onChange={e => setH({ kind: e.target.value })}>{KINDS.map(x => <option key={x}>{x}</option>)}</select></label>
        <label className="ex-lb">الفصل الدراسي<select className="ex-inp" value={h.term} onChange={e => setH({ term: e.target.value })}>{TERMS.map(x => <option key={x}>{x}</option>)}</select></label>
        <label className="ex-lb">الصف<select className="ex-inp" value={GRADES.includes(h.grade) ? h.grade : ""} onChange={e => setH({ grade: e.target.value })}><option value="">— اختر —</option>{GRADES.map(x => <option key={x}>{x}</option>)}</select></label>
        <label className="ex-lb">الفصل<select className="ex-inp" value={h.sec || ""} onChange={e => setH({ sec: e.target.value })}><option value="">— يكتبه الطالب —</option>{["١", "٢", "٣", "٤", "٥", "٦"].map(x => <option key={x}>{x}</option>)}<option>جميع الفصول</option></select></label>
        <label className="ex-lb">مدة الاختبار<select className="ex-inp" value={TIMES.includes(h.time) ? h.time : ""} onChange={e => setH({ time: e.target.value })}><option value="">— اختر —</option>{TIMES.map(x => <option key={x}>{x}</option>)}</select></label>
        <label className="ex-lb">الدور<select className="ex-inp" value={h.round} onChange={e => setH({ round: e.target.value })}>{["الدور الأول", "الدور الثاني", ""].map(x => <option key={x} value={x}>{x || "— بدون —"}</option>)}</select></label>
        <label className="ex-lb">العام الدراسي<select className="ex-inp" value={h.year} onChange={e => setH({ year: e.target.value })}>{YEARS.map(y => <option key={y} value={y}>{AR(y)}هـ</option>)}</select></label>
        <label className="ex-lb">معلم المادة<input className="ex-inp" value={h.teacher} onChange={e => setH({ teacher: e.target.value })} /></label>
        <label className="ex-lb">عدد الصفحات<input className="ex-inp" value={h.pages || ""} onChange={e => setH({ pages: e.target.value })} placeholder={pages ? `تلقائي = ${AR(pages)}` : "تلقائي"} /></label>
        <label className="ex-lb">الدرجة النهائية<input className="ex-inp" type="number" value={h.total} onChange={e => setH({ total: e.target.value })} placeholder={`تلقائي = ${sum}`} /></label>
      </div></div>
    <div className="ex-card" style={{ display: "grid", gap: 8 }}><b style={{ color: NAVY }}>🎨 الإخراج</b>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <span className="ex-note">ترقيم السؤال:</span><span className="ex-seg"><button type="button" className={o.lbl !== "s" ? "on" : ""} onClick={() => setO({ lbl: "w" })}>السؤال الأول:</button><button type="button" className={o.lbl === "s" ? "on" : ""} onClick={() => setO({ lbl: "s" })}>س١/</button></span>
        <span className="ex-note">المسافة بين الأسئلة:</span><span className="ex-seg">{["ضيقة", "عادية", "واسعة", "كبيرة"].map((l, k) => <button type="button" key={k} className={(o.gap ?? 2) === k ? "on" : ""} onClick={() => setO({ gap: k })}>{l}</button>)}</span>
        <span className="ex-note">حجم الخط:</span><span className="ex-seg">{[12, 13, 14, 15, 16].map(z => <button type="button" key={z} className={(o.fs || 14) === z ? "on" : ""} onClick={() => setO({ fs: z })}>{AR(z)}</button>)}</span></div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", fontWeight: 800, fontSize: 13 }}>
        <label><input type="checkbox" checked={!!o.line} onChange={e => setO({ line: e.target.checked })} /> خط فاصل بين الأسئلة</label>
        <label><input type="checkbox" checked={!!o.frame} onChange={e => setO({ frame: e.target.checked })} /> إطار للصفحة</label>
        <label><input type="checkbox" checked={!!o.stud} onChange={e => setO({ stud: e.target.checked })} /> بيانات الطالب والدرجة</label></div>
      <label className="ex-lb">عبارة أسفل الأسئلة (اختياري — يكتبها المعلم)<input className="ex-inp" value={o.foot || ""} onChange={e => setO({ foot: e.target.value })} placeholder="مثال: انتهت الأسئلة — بالتوفيق" /></label></div>
    {ex.qs.map((q, i) => <div key={q.id} className="ex-q">
      <div className="ex-qh"><b style={{ background: NAVY, color: "#fff", borderRadius: 8, padding: "1px 10px", borderBottom: `2px solid ${GOLD}` }}>{qLabel(o, i)}</b><span className="ex-note">{TYPES.find(t => t[0] === q.type)?.[2]}</span><span style={{ flex: 1 }} />
        <label className="ex-note" style={{ display: "flex", alignItems: "center", gap: 4 }}>الدرجة<input className="ex-inp" type="number" style={{ width: 66, padding: "3px 6px" }} value={q.deg} onChange={e => setQ(i, { deg: e.target.value })} /></label>
        <button className="ex-btn s" onClick={() => mvQ(i, -1)} disabled={!i}>▲</button><button className="ex-btn s" onClick={() => mvQ(i, 1)} disabled={i === ex.qs.length - 1}>▼</button>
        <button className="ex-btn s" onClick={() => set(x => { const a = [...x.qs]; a.splice(i + 1, 0, { ...JSON.parse(JSON.stringify(q)), id: uid("q") }); return { ...x, qs: a }; })}>⧉ تكرار</button>
        <button className="ex-btn s r" onClick={() => { if (window.confirm("حذف السؤال كاملاً؟")) set(x => ({ ...x, qs: x.qs.filter((_, k) => k !== i) })); }}>🗑️</button></div>
      <div className="ex-it" style={{ borderTop: 0 }}>
        <label className="ex-lb">نص السؤال / التوجيه<TArea value={q.title} onChange={v => setQ(i, { title: v })} rows={1} ph="اكتب نص السؤال…" /></label>
        {!q.title && <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}><span className="ex-note">اقتراحات:</span>{(SUGG[q.type] || []).map(t => <button key={t} type="button" className="ex-btn s" onClick={() => setQ(i, { title: t })}>{t}</button>)}</div>}
        {q.type !== "tx" && <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}><span className="ex-note">ترقيم الفقرات:</span><span className="ex-seg">{NUMS.map(n => <button type="button" key={n} className={q.num === n ? "on" : ""} onClick={() => setQ(i, { num: n })}>{n}</button>)}</span>
          {q.type === "mcq" && <><span className="ex-note">عدد الخيارات:</span><span className="ex-seg">{[3, 4].map(n => <button type="button" key={n} className={q.n === n ? "on" : ""} onClick={() => setQ(i, { n })}>{AR(n)}</button>)}</span><span className="ex-note">شكل الخيارات:</span><span className="ex-seg"><button type="button" className={q.lay !== "col" ? "on" : ""} onClick={() => setQ(i, { lay: "row" })}>جدول صف</button><button type="button" className={q.lay === "col" ? "on" : ""} onClick={() => setQ(i, { lay: "col" })}>عمودان</button></span></>}
          {q.type === "ln" && <><span className="ex-note">أسطر الإجابة لكل فقرة:</span><span className="ex-seg">{[0, 1, 2, 3, 4, 6].map(n => <button type="button" key={n} className={+q.lines === n ? "on" : ""} onClick={() => setQ(i, { lines: n, items: q.items.map(it => ({ ...it, lines: undefined })) })}>{AR(n)}</button>)}</span></>}
          {q.type === "mt" && <><span className="ex-note">عدد الفقرات:</span><span className="ex-seg">{[3, 4, 5, 6, 7, 8, 10].map(n => <button type="button" key={n} className={q.items.length === n ? "on" : ""} onClick={() => setQ(i, { items: n > q.items.length ? [...q.items, ...Array.from({ length: n - q.items.length }, () => ({ a: "", b: "" }))] : q.items.slice(0, n) })}>{AR(n)}</button>)}</span>
            <span className="ex-note">طريقة الإجابة:</span><span className="ex-seg"><button type="button" className={q.mode !== "line" ? "on" : ""} onClick={() => setQ(i, { mode: "num" })}>( ) كتابة الرقم</button><button type="button" className={q.mode === "line" ? "on" : ""} onClick={() => setQ(i, { mode: "line" })}>●—● التوصيل بخط</button></span>
            <span className="ex-note">فقرات زائدة في (ب):</span><span className="ex-seg">{[0, 1, 2].map(n => <button type="button" key={n} className={(q.xb || []).length === n ? "on" : ""} onClick={() => setQ(i, { xb: Array.from({ length: n }, (_, k) => (q.xb || [])[k] || "") })}>{AR(n)}</button>)}</span></>}
          <button className="ex-btn s g" onClick={() => setPaste({ i, txt: "" })}>📋 لصق ذكي</button></div>}
      </div>
      {q.type === "mt" ? (() => { const { B, key } = mtRows(q); const nb = numOf(q.num, 0); return <div className="ex-it" style={{ display: "grid", gap: 8 }}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 1fr 1fr 64px", gap: 6, alignItems: "center" }}><span /><input className="ex-inp" style={{ fontWeight: 900, textAlign: "center", background: "#eef2ff", color: NAVY }} value={q.ha} onChange={e => setQ(i, { ha: e.target.value })} /><input className="ex-inp" style={{ fontWeight: 900, textAlign: "center", background: "#fdf6e3", color: NAVY }} value={q.hb} onChange={e => setQ(i, { hb: e.target.value })} /><span className="ex-note" style={{ textAlign: "center" }}>ترتيب</span></div>
          {q.items.map((it, j) => <div key={j} style={{ display: "grid", gridTemplateColumns: "34px 1fr 1fr 64px", gap: 6, alignItems: "center" }}><b style={{ color: NAVY, textAlign: "center", background: "#eef2ff", borderRadius: 8, padding: "6px 0" }}>{numOf(q.num, j).replace(/[)\-]$/, "")}</b>
            <TArea value={it.a} onChange={v => setIt(i, j, { a: v })} rows={1} ph={`عبارة (أ) ${AR(j + 1)}`} /><TArea value={it.b} onChange={v => setIt(i, j, { b: v })} rows={1} ph="الإجابة المقابلة في (ب)" />
            <div style={{ display: "flex", gap: 2 }}><button className="ex-btn s" onClick={() => mvIt(i, j, -1)} disabled={!j}>▲</button><button className="ex-btn s r" onClick={() => setQ(i, { items: q.items.filter((_, m) => m !== j) })} disabled={q.items.length < 3}>✕</button></div></div>)}
          {(q.xb || []).map((x, k) => <div key={"x" + k} style={{ display: "grid", gridTemplateColumns: "34px 1fr 1fr 64px", gap: 6, alignItems: "center" }}><span className="ex-note" style={{ textAlign: "center" }}>زائدة</span><span className="ex-note">فقرة مُضلِّلة لا يقابلها شيء في (أ) ←</span><input className="ex-inp" value={x} placeholder={`فقرة زائدة ${AR(k + 1)} في (ب)`} onChange={e => { const a = [...q.xb]; a[k] = e.target.value; setQ(i, { xb: a }); }} /><span /></div>)}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><button className="ex-btn s p" onClick={() => setQ(i, { items: [...q.items, { a: "", b: "" }] })}>➕ زوج جديد</button>
            <label className="ex-note" style={{ display: "flex", gap: 4, alignItems: "center" }}><input type="checkbox" checked={q.shuf !== false} onChange={e => setQ(i, { shuf: e.target.checked })} /> خلط عمود (ب) تلقائياً</label>{q.shuf !== false && <button className="ex-btn s" onClick={() => setQ(i, { seed: Math.floor(Math.random() * 1e9) })}>🔀 خلط جديد</button>}</div>
          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: "8px 10px" }}><b style={{ color: "#15803d", fontSize: 13 }}>🔑 مفتاح الإجابة (للمعلم فقط — لا يُطبع):</b><div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 4 }}>{B.map((b, r) => <span key={r} style={{ fontSize: 12.5, fontWeight: 800, borderRadius: 999, padding: "2px 10px", background: key[r] < 0 ? "#f1f5f9" : "#fff", border: "1px solid #bbf7d0", color: key[r] < 0 ? "#64748b" : "#0f172a" }}>{(b.t || "…").slice(0, 26)} ← {key[r] < 0 ? "زائدة" : numOf(q.num, key[r]).replace(/[)\-]$/, "")}</span>)}</div></div>
        </div>; })() : q.type === "tx" ? <div className="ex-it"><label className="ex-lb">النص (اكتب أو الصق — حدّد كلمة ثم «س» لتسطيرها)<TArea big value={q.text} onChange={v => setQ(i, { text: v })} rows={6} ph="الصق نص السؤال هنا..." /></label><label className="ex-lb" style={{ maxWidth: 260 }}>مساحة فارغة للإجابة بعد النص (أسطر)<input className="ex-inp" type="number" min="0" value={q.space} onChange={e => setQ(i, { space: e.target.value })} /></label></div>
        : <>{q.items.map((it, j) => <div key={j} className="ex-it">
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}><b style={{ color: NAVY, minWidth: 28 }}>{numOf(q.num, j)}</b><div style={{ flex: 1 }}><TArea value={it.t} onChange={v => setIt(i, j, { t: v })} rows={1} ph={q.type === "tf" ? "العبارة" : "نص الفقرة"} /></div>
            <div style={{ display: "grid", gap: 2 }}><button className="ex-btn s" onClick={() => mvIt(i, j, -1)} disabled={!j}>▲</button><button className="ex-btn s" onClick={() => mvIt(i, j, 1)} disabled={j === q.items.length - 1}>▼</button></div>
            <button className="ex-btn s r" onClick={() => setQ(i, { items: q.items.filter((_, m) => m !== j) })} disabled={q.items.length < 2}>✕</button></div>
          {q.type === "mcq" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 5, paddingRight: 34 }}>{it.o.slice(0, q.n).map((x, k) => <label key={k} style={{ display: "flex", gap: 5, alignItems: "center", fontWeight: 900, color: NAVY }}>{LET[k]})<input className="ex-inp" value={x} onChange={e => { const a = [...it.o]; a[k] = e.target.value; setIt(i, j, { o: a }); }} /></label>)}</div>}
        </div>)}
          <div className="ex-it"><button className="ex-btn s p" style={{ justifySelf: "start" }} onClick={() => setQ(i, { items: [...q.items, q.type === "mcq" ? { t: "", o: ["", "", "", ""] } : { t: "" }] })}>➕ فقرة جديدة</button></div></>}
    </div>)}
    <div className="ex-card" style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: NAVY }}>➕ إضافة سؤال:</b>{TYPES.map(([k, ic, l]) => <button key={k} className="ex-btn" onClick={() => set(x => ({ ...x, qs: [...x.qs, NEWQ[k]()] }))}>{ic} {l}</button>)}</div>
    <div className="ex-card ex-note">💡 التنسيق داخل أي نص: حدّد الكلمة ثم اضغط <b>ع</b> للعريض أو <u>س</u> للتسطير، و«....» لإدراج فراغ. يمكنك نسخ الأسئلة من Word ولصقها عبر «📋 لصق ذكي» فتتحول إلى فقرات وخيارات تلقائياً.</div>
  </div>;
  return <div className="ex"><style>{CSS}</style>
    <div className="ex-hero"><div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><div style={{ flex: 1 }}><b style={{ fontSize: 20 }}>📝 كليشة اختبار</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{h.subj || "المادة"} • {h.grade || "الصف"} • {AR(ex.qs.length)} أسئلة • مجموع الدرجات {AR(sum)}{h.total && +h.total !== sum ? ` ⚠️ الدرجة النهائية ${AR(h.total)}` : ""}</div></div>
      <button className="ex-btn" onClick={async () => { if (dirty.current) await save(true); onBack(); }}>→ اختباراتي</button><button className="ex-btn" onClick={() => save()}>💾 حفظ</button><button className="ex-btn g" onClick={print}>🖨️ طباعة / حفظ PDF</button></div></div>
    {msg && <div className="ex-card" style={{ background: "#ecfdf5", fontWeight: 800, color: "#065f46" }}>{msg}</div>}
    <div className="ex-tabs"><button className={`ex-btn ${tab === "ed" ? "on" : ""}`} onClick={() => setTab("ed")}>✏️ التحرير</button><button className={`ex-btn ${tab === "pv" ? "on" : ""}`} onClick={() => setTab("pv")}>👁️ معاينة الطباعة</button></div>
    <div className="ex-split"><div style={{ display: tab === "pv" ? "none" : "block" }} className="ex-ed-col">{edit}</div>
      <div className="ex-pv-side"><Preview html={html} onPages={setPages} /></div>
      {tab === "pv" && <div style={{ gridColumn: "1/-1" }}><Preview html={html} h="80vh" onPages={setPages} /><div className="ex-note" style={{ marginTop: 6 }}>للحفظ PDF: اضغط «🖨️ طباعة / حفظ PDF» ثم اختر «حفظ كـ PDF» من قائمة الطابعة.</div></div>}</div>
    {paste && <div onClick={() => setPaste(null)} style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.55)", zIndex: 9999, display: "grid", placeItems: "center", padding: 12 }}><div onClick={e => e.stopPropagation()} className="ex-card" style={{ width: "min(640px,100%)", display: "grid", gap: 8 }}>
      <b style={{ color: NAVY }}>📋 لصق ذكي — {qLabel(o, paste.i)}</b><div className="ex-note">{ex.qs[paste.i].type === "mt" ? "الصق الأزواج؛ كل زوج في سطر: عبارة (أ) ثم فاصل ( | أو - أو : أو Tab ) ثم ما يقابلها في (ب). الجواب الصحيح يُكتب مقابلاً، والموقع يخلط عمود (ب) تلقائياً." : ex.qs[paste.i].type === "mcq" ? "الصق الأسئلة؛ كل سؤال في سطر، وخياراته في أسطر تبدأ بـ أ) ب) ج) د) أو في سطر واحد." : "الصق الفقرات؛ كل فقرة في سطر. يُحذف الترقيم القديم تلقائياً."}</div>
      <textarea className="ex-inp" rows={10} autoFocus value={paste.txt} onChange={e => setPaste({ ...paste, txt: e.target.value })} placeholder={"١- عاصمة المملكة هي:\nأ) جدة  ب) الرياض  ج) مكة  د) الدمام"} />
      {(() => { const P = smartParse(paste.txt, ex.qs[paste.i].type); return <div className="ex-note">سيُضاف {AR(P.length)} فقرة{ex.qs[paste.i].type === "mcq" && P.length ? ` • خيارات مكتملة: ${AR(P.filter(x => x.o.filter(Boolean).length >= 3).length)}` : ""}</div>; })()}
      <div style={{ display: "flex", gap: 6 }}><button className="ex-btn p" onClick={() => { const q = ex.qs[paste.i]; const P = smartParse(paste.txt, q.type); if (!P.length) return; const keep = q.items.filter(it => (it.t || "").trim() || (it.a || "").trim() || (it.b || "").trim() || (it.o || []).some(Boolean)); setQ(paste.i, { items: [...keep, ...P], ...(q.type === "mcq" && P.every(x => !x.o[3]) && P.some(x => x.o[2]) ? { n: 3 } : {}) }); setPaste(null); }}>إضافة الفقرات</button><button className="ex-btn" onClick={() => setPaste(null)}>إلغاء</button></div></div></div>}
  </div>;
}

// ══════════ اختباراتي ══════════
export default function ExamSheet({ api: api0, me }) {
  const [logo, setLogo] = useState(api0.moeLogo || "");
  useEffect(() => { if (!api0.moeLogo || /^data:/.test(api0.moeLogo)) return; fetch(api0.moeLogo).then(r => r.blob()).then(b => new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); })).then(d => setLogo(d)).catch(() => {}); }, []);
  const api = { ...api0, moeLogo: logo };
  const [L, setL] = useState(null); const [ed, setEd] = useState(null); const tk = tkOf(me.name);
  const load = async () => { const v = await api.maGet(`${NODE}/${tk}`); setL(Object.values(v && typeof v === "object" ? v : {}).filter(x => x && x.id).sort((a, b) => (b.upd || b.at || 0) - (a.upd || a.at || 0))); };
  useEffect(() => { load().catch(() => setL([])); }, []);
  if (ed) return <Editor api={api} me={me} ex0={ed} onBack={() => { setEd(null); load(); }} />;
  const last = L && L[0];
  return <div className="ex"><style>{CSS}</style>
    <div className="ex-hero"><div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><div style={{ flex: 1 }}><b style={{ fontSize: 21 }}>📝 كليشة اختبار</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>صمّم ورقة اختبارك بالقالب الرسمي: ترويسة الوزارة، اختيار من متعدد، صح وخطأ، أسئلة مقالية، تسطير وفراغات — ثم اطبعها A4 أو احفظها PDF.</div></div>
      <button className="ex-btn g" style={{ fontSize: 15, padding: "10px 18px" }} onClick={() => setEd(blank(me, last?.h?.school))}>➕ اختبار جديد</button></div></div>
    {!L ? <div className="ex-card ex-note" style={{ textAlign: "center" }}>⏳</div> : !L.length ? <div className="ex-card ex-note" style={{ textAlign: "center" }}>لا توجد اختبارات بعد — ابدأ بـ «➕ اختبار جديد».</div> :
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,270px),1fr))", gap: 10 }}>{L.map(x => <div key={x.id} className="ex-card" style={{ display: "grid", gap: 6, borderTop: `4px solid ${GOLD}` }}>
        <b style={{ fontSize: 15.5 }}>📝 {x.h?.subj || "بدون مادة"} — {x.h?.grade || ""}</b><span className="ex-note">{x.h?.kind} • {x.h?.term} • {AR(x.h?.year)}هـ • {AR((x.qs || []).length)} أسئلة</span>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}><button className="ex-btn s p" onClick={() => setEd(x)}>✏️ تحرير</button><button className="ex-btn s g" onClick={() => { const w = window.open("", "_blank"); if (w) { w.document.write(examHTML(x, api.moeLogo, true, x.pg || 0)); w.document.close(); } }}>🖨️ طباعة</button>
          <button className="ex-btn s" onClick={async () => { const c = { ...JSON.parse(JSON.stringify(x)), id: uid("ex"), at: Date.now(), upd: Date.now() }; c.h.subj = (c.h.subj || "") + " (نسخة)"; await api.maPut(`${NODE}/${tk}/${c.id}`, c); load(); }}>⧉ نسخة</button>
          <button className="ex-btn s r" onClick={async () => { if (!window.confirm("حذف الاختبار؟")) return; await api.maPut(`${NODE}/${tk}/${x.id}`, null); load(); }}>🗑️</button></div></div>)}</div>}
  </div>;
}
