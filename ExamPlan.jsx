// ═══ 📋 خطة الاختبارات — الفصل الدراسي الأول 1448هـ (نماذج الوزارة محوّلة لتعليم جدة)
// الأصل: نماذج خطة الاختبارات (إدارة تقويم التحصيل المعرفي والمهاري) — 48 نموذجاً (حُذف جدولا الابتدائي والثانوي)
// التخزين: school-xplan = { cfg:{start,term,round,year}, team:[{r,n}], f:{no:نموذج معدّل}, hide:{no:1}, upd:[نص], imgs:{id:{t,at}} }
//          school-xplan-sig/{no}/{tid} = { img, at, n, r }   (يكتبه المعلم من رابط التوقيع)
//          school-xplan-img/{id} = dataURL مضغوطة (تُحمّل عند فتح المعرض فقط)
import React, { useEffect, useMemo, useState } from "react";
import BASE0 from "./ExamPlanData.json";
// محضر اجتماع المعلمين بشأن الاختبارات النهائية (يوقّعه جميع المعلمين — قائمة الحضور تُعبّأ تلقائياً)
export const MEET_NO = 51;
const MEET = { no: MEET_NO, tag: "محضر اجتماع", t: "محضر اجتماع منسوبي المدرسة بشأن الاختبارات النهائية للفصل الدراسي الأول", b: [
  { k: "tbl", rows: [["رقم الاجتماع", "اليوم", "التاريخ", "الوقت", "المكان"], ["( ٣ )", "الأحد", "١٨ / ٧ / ١٤٤٨هـ", "بعد نهاية اليوم الدراسي", "مركز مصادر التعلم"]] },
  { k: "p", x: "بناءً على خطة الاختبارات للفصل الدراسي الأول للعام الدراسي ١٤٤٨هـ، وحرصاً على تهيئة البيئة المناسبة لأبنائنا الطلاب وتنظيم أعمال الاختبارات النهائية وفق أنظمة وإجراءات الاختبارات ولائحة تقويم الطالب، عُقد اجتماع منسوبي المدرسة برئاسة مدير المدرسة، وتمت مناقشة الموضوعات الآتية:" },
  { k: "h", x: "جدول الأعمال" },
  { k: "ol", items: ["استعراض خطة الاختبارات النهائية للفصل الدراسي الأول وجدولها العام، والتي تبدأ يوم الأحد ٢٥ رجب ١٤٤٨هـ ضمن اليوم الدراسي.", "التعريف بمستجدات الاختبارات المركزية للصفوف الأول والثاني والثالث المتوسط (اللغة العربية، الرياضيات، العلوم) وضوابط تطبيقها.", "اعتماد تشكيل لجان الاختبارات (التحصيل الدراسي، التحكم والضبط، الإشراف والملاحظة، التصحيح والمراجعة، الرصد وإخراج النتائج) وتوزيع المهام.", "ضوابط إعداد الأسئلة الأساسية والبديلة ونماذج الإجابة وفق جداول المواصفات، وتسليمها مغلّفة لوكيل الشؤون التعليمية قبل بدء الاختبارات بوقت كافٍ.", "آلية الملاحظة وسير اللجان: الحضور قبل بدء الاختبار، واستلام المظاريف، والتعامل مع حالات التأخر والغياب والمخالفات وفق النماذج المعتمدة.", "التصحيح والمراجعة والتدقيق والرصد في نظام نور، وتسليم أوراق الإجابة واستلامها وفق النماذج.", "التأكد من إنهاء المقررات الدراسية واستكمال رصد أعمال السنة قبل بدء الاختبارات."] },
  { k: "h", x: "التوصيات" },
  { k: "ol", items: ["الالتزام التام بجدول الملاحظة والإشراف اليومي، والحضور إلى مقر اللجان قبل بدء الاختبار بـ (١٥) دقيقة.", "المحافظة على سرية الأسئلة، وعدم فتح المظاريف إلا في الوقت والمكان المحددين وبحضور اللجنة.", "تهيئة الطلاب نفسياً وتوعيتهم بتعليمات الاختبارات وأنظمتها، وتوفير الهدوء في محيط اللجان.", "عدم السماح للطالب بالخروج قبل مضي نصف زمن الاختبار إلا لضرورة صحية بموافقة مدير المدرسة.", "الدقة في التصحيح والمراجعة والرصد، والتوقيع على كل مرحلة في النماذج الخاصة بها.", "الرفع الفوري لأي ملاحظة أو حالة طارئة لرئيس اللجنة المختصة."] },
  { k: "p", x: "وبعد مناقشة ما سبق، اطّلع الحاضرون على المحضر ووقّعوا بالعلم والالتزام بما ورد فيه، والله الموفق." },
  { k: "h", x: "الحضور" }, { k: "att" }, { k: "sign" }] };
const BASE = [MEET, ...BASE0];

const NODE = "school-xplan", NSIG = "school-xplan-sig", NIMG = "school-xplan-img";
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const normN = s => String(s || "").replace(/^(أ\.|ا\.|الأستاذ|الاستاذ|أ\/)\s*/, "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, "");
const tidOf = s => normN(s).replace(/[.#$/\[\]]/g, "_") || "x";
const clone = x => JSON.parse(JSON.stringify(x));
const tok = s => String(s || "").replace(/^(أ\.|ا\.|الأستاذ|الاستاذ|أ\/)\s*/, "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim().split(/\s+/).filter(Boolean);
export const xpSame = (a, b) => { if (!a || !b) return false; if (normN(a) === normN(b)) return true; const x = tok(a), y = tok(b); return x.length >= 2 && y.length >= 2 && x[0] === y[0] && x[x.length - 1] === y[y.length - 1]; };
const xpFind = (S, n) => { const ex = arr(S).filter(x => normN(x.n) === normN(n)); if (ex.length) return ex[0]; const c = arr(S).filter(x => xpSame(x.n, n)); return c.length === 1 ? c[0] : null; };
const hij = d => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(d); } catch { return ""; } };

export const XP_GROUPS = [
  { k: "pre", t: "قبل الاختبارات", i: "🗂️", c: "#0b3a4a", n: [51, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 14, 17, 18, 19, 20, 21, 22, 23, 24] },
  { k: "dur", t: "أثناء الاختبارات", i: "📝", c: "#b45309", n: [15, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39] },
  { k: "post", t: "بعد الاختبارات", i: "✅", c: "#15803d", n: [16, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50] },
];
const COMM = [1, 2, 3, 4, 5, 6];
const DEF_CFG = { start: "2027-01-03", term: "الأول", round: "الأول", year: "1448" };
const DEF_UPD = [
  "تبدأ اختبارات نهاية الفصل الدراسي الأول يوم الأحد ٢٥ رجب ١٤٤٨هـ، وتُعقد الاختبارات التحريرية ضمن اليوم الدراسي.",
  "تُطبَّق الاختبارات المركزية للعام الدراسي ١٤٤٨–١٤٤٩هـ على الصفوف من الأول الابتدائي حتى الأول الثانوي، وتشمل في المرحلة المتوسطة (الأول والثاني والثالث): اللغة العربية والرياضيات والعلوم.",
  "يُستثنى من الاختبارات المركزية: الطلبة ذوو الإعاقة، وتعليم الكبار في المرحلة الابتدائية، والمدارس السعودية في الخارج — ويُعدّ معلم المادة أسئلة المستثنين وفق جداول المواصفات.",
  "لجنة التحصيل الدراسي بالمدرسة مسؤولة في الاختبارات المركزية عن: تهيئة قاعات الاختبار، وتطبيق الضوابط، وطباعة الاختبارات، وتشكيل فرق التصحيح والمراجعة، وحفظ أوراق الإجابة وكشوف الدرجات.",
  "تُطبع أسئلة الاختبارات المركزية صباح يوم الاختبار من منصة «اختبار» حفاظاً على سريتها (كما طُبّق في ١٤٤٧هـ — يُطابَق مع تعميم هذا العام).",
  "وفق تحديث لائحة تقويم الطالب: الاختبارات الشفهية والعملية أصبحت ضمن أعمال السنة وتُقوَّم داخل الحصة، فلا تُعقد لها لجان مستقلة؛ وما ورد عنها في النموذج (١) يُطبَّق في حدود ذلك.",
  "لا تُعاد الاختبارات القصيرة للطالب الغائب بدون عذر، ولا يحصل على درجة المشاركة كاملة.",
  "اختبارات الدور الثاني تُعقد في آخر أسبوعين من العام الدراسي.",
];
const UPD_SRC = "المصدر: ما نشرته وزارة التعليم عبر الصحف الرسمية (عكاظ، سبق) عن اختبارات ١٤٤٨هـ ولائحة تقويم الطالب المحدّثة — يُطابَق مع تعميم الإدارة العامة للتعليم بمحافظة جدة عند وروده.";

// ── فريق العمل الافتراضي من بيانات الموقع
const ROLES = [["mgr", "مدير المدرسة"], ["vt", "وكيل الشؤون التعليمية"], ["vs", "وكيل شؤون الطلاب"], ["vm", "وكيل الشؤون المدرسية"], ["cs", "الموجه الطلابي"], ["ac", "رائد النشاط"]];
const teamDefault = (staff, principal) => { const S = arr(staff); const f = re => (S.find(x => re.test(x.j || "")) || {}).n || "";
  const dep = S.filter(x => /وكيل/.test(x.j || "")).map(x => x.n); const dt = S.find(x => /وكيل.*تعليم/.test(x.j || "")), ds = S.find(x => /وكيل.*طلاب/.test(x.j || "")), dm = S.find(x => /وكيل.*مدرسي/.test(x.j || ""));
  const vt = (dt && dt.n) || dep[0] || "", vs = (ds && ds.n) || dep.find(n => n !== vt) || dep[0] || "", vm = (dm && dm.n) || dep.find(n => n !== vt) || vt;
  return [{ k: "mgr", r: "مدير المدرسة", n: principal || f(/مدير/) }, { k: "vt", r: "وكيل الشؤون التعليمية", n: vt }, { k: "vs", r: "وكيل شؤون الطلاب", n: vs }, { k: "vm", r: "وكيل الشؤون المدرسية", n: vm }, { k: "cs", r: "الموجه الطلابي", n: f(/موجه|مرشد/) }, { k: "ac", r: "رائد النشاط", n: f(/نشاط/) || "يحيى عوض الزبيدي" }]; };
const roleNorm = s => normN(s).replace(/^ال/, "");
const nameOfRole = (team, role) => { const r = roleNorm(role); if (!r) return ""; const t = arr(team).find(x => x.n && roleNorm(x.r) === r) || arr(team).find(x => x.n && r.length > 4 && (roleNorm(x.r).includes(r) || r.includes(roleNorm(x.r)))); return t ? t.n : ""; };

// ── تحليل جدول: أعمدة الاسم/العمل/الصفة/التوقيع
const colsOf = rows => { const h = arr(rows[0]); const ix = re => h.findIndex(x => re.test(x || "")); return { name: ix(/^(الاسم|أعضاء اللجنة|اسم المعلم|اسم الملاحظ)$/), work: ix(/^(العمل|الوظيفة)$/), role: ix(/^الصفة$/), sig: ix(/^(التوقيع|توقيعه|توقيع المعلم)$/) }; };
// أسماء الموقِّعين في نموذج (لإرسال طلبات التوقيع)
export const signersOf = (form, team, staff) => { const out = []; arr(form && form.b).forEach(b => { if (b.k === "att") { arr(staff).forEach(x => { if (x && x.n && !out.some(y => y.n === x.n)) out.push({ n: x.n, r: x.j || "عضو" }); }); return; } if (b.k !== "tbl" || arr(b.rows).length < 2) return; const C = colsOf(b.rows); if (C.name < 0 || C.sig < 0) return;
  b.rows.slice(1).forEach(r => { const n = (r[C.name] || "").trim() || (C.work >= 0 ? nameOfRole(team, r[C.work]) : ""); if (n && !out.some(x => x.n === n)) out.push({ n, r: C.role >= 0 ? r[C.role] : C.work >= 0 ? r[C.work] : "" }); }); }); return out; };

// ── HTML الورقة (عرض + طباعة)
const CSS = `
.xs{--nv:#0b2d4a;--gd:#c9a227;font-family:'Tajawal','Noto Kufi Arabic','Segoe UI',Tahoma,sans-serif;direction:rtl;color:#0f172a;background:#fff;position:relative}
.xs-hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;background:linear-gradient(135deg,#0b2d4a,#123f63 60%,#0b2d4a);color:#fff;border-radius:14px;padding:10px 16px;border-bottom:4px solid var(--gd)}
.xs-hd .r{font-size:11.5px;font-weight:800;line-height:1.75}.xs-hd .r b{color:#fde68a}
.xs-hd .m{background:#fff;border-radius:12px;padding:6px 10px;display:grid;place-items:center}.xs-hd .m img{height:46px}
.xs-hd .l{justify-self:end;display:grid;gap:3px;font-size:11px;font-weight:800}.xs-hd .l span{display:flex;gap:6px;justify-content:space-between;background:rgba(255,255,255,.1);border:1px solid rgba(253,230,138,.35);border-radius:8px;padding:2px 9px;min-width:150px}.xs-hd .l i{font-style:normal;color:#fde68a}
.xs-tt{display:flex;align-items:center;gap:10px;margin:12px 0 10px;border:1.5px solid #e2c56b;background:linear-gradient(90deg,#fffbeb,#fff);border-radius:12px;padding:7px 12px}
.xs-tt .no{background:var(--nv);color:#fde68a;border-radius:9px;padding:4px 10px;font-weight:900;font-size:12.5px;white-space:nowrap}
.xs-tt h2{margin:0;font-size:16.5px;font-weight:900;color:var(--nv);flex:1}
.xs p{margin:6px 0;font-size:13.5px;line-height:1.9;font-weight:600;text-align:justify}.xs h4{margin:10px 0 4px;font-size:14px;color:#b45309}
.xs ol,.xs ul{margin:4px 0 8px;padding-right:24px}.xs ol{list-style-type:arabic-indic}.xs li{font-size:13px;line-height:1.85;font-weight:600;margin:1px 0}.xs ul li::marker{color:var(--gd)}.xs ol li::marker{color:var(--nv);font-weight:900}
.xs table{width:100%;border-collapse:collapse;margin:8px 0;font-size:12px;page-break-inside:auto}.xs tr{page-break-inside:avoid}
.xs th{background:var(--nv);color:#fff;font-weight:800;padding:6px 5px;border:1px solid #0b2d4a}.xs td{border:1px solid #b9c6d3;padding:5px;text-align:center;font-weight:700;height:26px}
.xs tbody tr:nth-child(even) td{background:#f6f9fc}.xs td.nm{color:#0b2d4a;font-weight:900}.xs td img.sg{height:30px;max-width:110px;object-fit:contain;mix-blend-mode:multiply}
.xs td.fs{text-align:right;padding:8px 10px;background:#fbfaf5!important}.xs td.fs b{display:block;color:#0b2d4a;margin-bottom:3px}.xs td.fs img{height:34px;display:block;margin-top:2px;mix-blend-mode:multiply}
.xs .sgn{display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding:10px 16px;border-top:2px dashed #e2c56b}.xs .sgn .b{font-weight:900;font-size:13.5px;line-height:2}.xs .sgn .b span{color:#0b2d4a}
.xs .sgn img.sg{height:46px;max-width:150px;object-fit:contain;mix-blend-mode:multiply}.xs .stp{height:96px;width:auto;opacity:.93;mix-blend-mode:multiply}
.xs-ft{margin-top:12px;display:flex;justify-content:space-between;font-size:10.5px;color:#64748b;font-weight:700;border-top:1px solid #e2e8f0;padding-top:5px}
`;
const PRINT_CSS = `@page{size:A4;margin:10mm 9mm 13mm;@bottom-center{content:"صفحة " counter(page) " من " counter(pages);font:700 9pt Tajawal,sans-serif;color:#64748b}@bottom-right{content:"خطة الاختبارات — متوسطة الأمير عبدالمجيد الأولى";font:700 8pt Tajawal,sans-serif;color:#94a3b8}}@page :first{@bottom-center{content:none}@bottom-right{content:none}}body{margin:0;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}.pg{page-break-after:always;padding:0}.pg>.xs{-webkit-box-decoration-break:clone;box-decoration-break:clone;border:1.2px solid #e2c56b;border-radius:16px;padding:5mm;box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 4px #0b2d4a22}.xs table.att td{height:30px}.pg:last-child{page-break-after:auto}
.cv{height:268mm;box-sizing:border-box;position:relative;overflow:hidden;border-radius:20px;color:#fff;font-family:'Tajawal','Segoe UI',Tahoma,sans-serif;direction:rtl;background:radial-gradient(700px 420px at 85% 8%,rgba(201,162,39,.32),transparent 60%),radial-gradient(600px 500px at 0% 100%,rgba(56,189,248,.16),transparent 60%),linear-gradient(160deg,#0b2d4a,#123f63 50%,#081f35);display:grid;grid-template-rows:auto 1fr auto;padding:14mm 13mm}
.cv:before{content:"";position:absolute;inset:0;background-image:var(--pat);background-size:42mm;opacity:1}.cv:after{content:"";position:absolute;inset:7mm;border:2px solid rgba(201,162,39,.75);border-radius:16px;box-shadow:inset 0 0 0 5px rgba(201,162,39,.18);pointer-events:none}
.cv>*{position:relative;z-index:1}.cv .tp{display:flex;justify-content:space-between;align-items:flex-start}.cv .k{font-weight:800;line-height:1.85;font-size:13.5px}.cv .k b{color:#fde68a;font-size:15px}.cv .tp img{height:64px;background:#fff;border-radius:14px;padding:7px 11px}
.cv .mid{display:grid;align-content:center;justify-items:center;text-align:center;gap:2mm}.cv .yr{display:inline-block;background:linear-gradient(135deg,#fde68a,#c9a227);color:#0b2d4a;font-weight:900;font-size:16px;padding:6px 22px;border-radius:99px;letter-spacing:.5px}
.cv h1{font-size:92px;line-height:1.05;margin:4mm 0 0;font-weight:900;background:linear-gradient(180deg,#fff7d6,#fde68a 45%,#c9a227);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}
.cv h2{margin:0;font-size:26px;font-weight:800;color:#fff}.cv .art{width:118mm;margin:4mm 0}
.cv .chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.cv .chips span{background:rgba(255,255,255,.08);border:1.5px solid rgba(201,162,39,.8);border-radius:14px;padding:8px 16px;font-weight:900;font-size:14px}.cv .chips b{display:block;color:#fde68a;font-size:20px}
.cv .bt{display:flex;justify-content:space-between;align-items:flex-end;font-weight:800;font-size:13px;color:#e2e8f0}.cv .bt b{color:#fde68a;font-size:15px}`;


// ── رسم الغلاف: ورقة اختبار + قلم + ساعة + علامات صح (SVG خفيف بدون صور خارجية)
const EX_ART = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 360"><defs><linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef3f8"/></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#c9a227"/></linearGradient><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#020617" flood-opacity=".45"/></filter></defs>
<circle cx="230" cy="185" r="150" fill="#ffffff" opacity=".06"/><circle cx="230" cy="185" r="112" fill="none" stroke="#c9a227" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 8"/>
<g transform="rotate(-8 150 200)" filter="url(#sh)"><rect x="70" y="70" width="190" height="245" rx="14" fill="#dbe4ee"/></g>
<g transform="rotate(5 220 190)" filter="url(#sh)"><rect x="135" y="50" width="200" height="262" rx="16" fill="url(#pp)"/><rect x="135" y="50" width="200" height="46" rx="16" fill="#0b2d4a"/><rect x="135" y="80" width="200" height="16" fill="#0b2d4a"/>
<rect x="155" y="64" width="90" height="9" rx="4.5" fill="#fde68a"/><circle cx="312" cy="73" r="12" fill="url(#gd)"/><text x="312" y="78" font-size="13" font-weight="900" text-anchor="middle" fill="#0b2d4a" font-family="Arial">A+</text>
<g font-family="Arial" font-weight="700"><circle cx="165" cy="125" r="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><path d="M160 125l4 4 7-8" stroke="#16a34a" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="183" y="119" width="120" height="7" rx="3.5" fill="#cbd5e1"/><rect x="183" y="131" width="82" height="6" rx="3" fill="#e2e8f0"/>
<circle cx="165" cy="165" r="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><path d="M160 165l4 4 7-8" stroke="#16a34a" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="183" y="159" width="105" height="7" rx="3.5" fill="#cbd5e1"/><rect x="183" y="171" width="95" height="6" rx="3" fill="#e2e8f0"/>
<circle cx="165" cy="205" r="9" fill="#fef3c7" stroke="#c9a227" stroke-width="2"/><rect x="183" y="199" width="125" height="7" rx="3.5" fill="#cbd5e1"/><rect x="183" y="211" width="70" height="6" rx="3" fill="#e2e8f0"/>
<g fill="none" stroke="#94a3b8" stroke-width="1.6"><circle cx="190" cy="248" r="6"/><circle cx="215" cy="248" r="6"/><circle cx="240" cy="248" r="6"/><circle cx="265" cy="248" r="6"/></g><circle cx="215" cy="248" r="6" fill="#0b2d4a"/>
<rect x="160" y="275" width="150" height="16" rx="8" fill="#f1f5f9"/><rect x="160" y="275" width="108" height="16" rx="8" fill="#16a34a" opacity=".85"/></g></g>
<g transform="rotate(38 330 250)"><rect x="300" y="160" width="22" height="160" rx="4" fill="url(#gd)"/><rect x="300" y="160" width="22" height="18" rx="4" fill="#f472b6"/><rect x="300" y="176" width="22" height="7" fill="#94a3b8"/><path d="M300 320l11 24 11-24z" fill="#fcd9a8"/><path d="M307 335l4 9 4-9z" fill="#0b2d4a"/></g>
<g transform="translate(78 92)" filter="url(#sh)"><circle r="44" fill="#0b2d4a" stroke="url(#gd)" stroke-width="6"/><circle r="34" fill="#fff"/><g stroke="#0b2d4a" stroke-linecap="round"><path d="M0 0v-22" stroke-width="4"/><path d="M0 0l15 9" stroke-width="3.5"/></g><circle r="4" fill="#c9a227"/><g fill="#0b2d4a"><circle cy="-29" r="2.2"/><circle cy="29" r="2.2"/><circle cx="29" r="2.2"/><circle cx="-29" r="2.2"/></g></g>
<g fill="#fde68a" opacity=".9"><path d="M372 70l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M40 250l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M390 300l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"/></g></svg>`;
const EX_ART_URI = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(EX_ART);
const EX_PAT = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><g fill="none" stroke="#fde68a" stroke-opacity=".10" stroke-width="2" font-family="Arial" font-weight="700"><text x="12" y="34" font-size="22" fill="#fde68a" fill-opacity=".09" stroke="none">√x</text><text x="96" y="58" font-size="22" fill="#fde68a" fill-opacity=".09" stroke="none">A+</text><text x="36" y="128" font-size="24" fill="#fde68a" fill-opacity=".09" stroke="none">π</text><text x="110" y="140" font-size="20" fill="#fde68a" fill-opacity=".09" stroke="none">∑</text><path d="M70 90l6 6 12-14"/><circle cx="130" cy="96" r="8"/><path d="M20 70h26M33 57v26"/></g></svg>`);

export function xpCtx(o) { return o; }
function sheetBody(f, ctx) { const team = ctx.team, sg = obj(obj(ctx.sigs)[f.no]); const mgr = nameOfRole(team, "مدير المدرسة");
  const sigImg = n => { if (!n) return ""; if (normN(n) === normN(mgr) && ctx.mgrSig) return ctx.mgrSig; const g = obj(sg[tidOf(n)]); return g.img || ""; };
  const B = arr(f.b).map(b => {
    if (b.k === "p") return `<p>${esc(b.x)}</p>`;
    if (b.k === "h") return `<h4>${esc(b.x)}</h4>`;
    if (b.k === "ol" || b.k === "ul") return `<${b.k}${b.k === "ol" && b.s ? ` start="${b.s}"` : ""}>${arr(b.items).map(x => `<li>${esc(x)}</li>`).join("")}</${b.k}>`;
    if (b.k === "att") { const L = arr(ctx.staff); if (!L.length) return `<p style="color:#64748b">قائمة الحضور: جميع منسوبي المدرسة (تُعبّأ تلقائياً)</p>`;
      return `<table class="att"><thead><tr><th style="width:34px">م</th><th>الاسم</th><th>العمل</th><th style="width:30%">التوقيع</th></tr></thead><tbody>${L.map((x, i) => { const im = sigImg(x.n); return `<tr><td>${ar(i + 1)}</td><td class="nm" style="text-align:right">${esc(x.n)}</td><td>${esc(x.j || "")}</td><td>${im ? `<img class="sg" src="${im}">` : ""}</td></tr>`; }).join("")}</tbody></table>`; }
    if (b.k === "sign") return `<div class="sgn"><div class="b">مدير المدرسة: <span>${esc(mgr)}</span><br>التوقيع: ${ctx.mgrSig ? `<img class="sg" src="${ctx.mgrSig}">` : "........................"}</div>${ctx.stamp ? `<img class="stp" src="${ctx.stamp}" alt="الختم">` : ""}</div>`;
    if (b.k === "tbl") { const R = arr(b.rows); if (!R.length) return ""; const C = colsOf(R); const hasH = R.length > 1 && R[0].some(x => x) && !R[0].some(x => /الاسم:|التوقيع:/.test(x || ""));
      const cell = (x, ri, ci, row) => { const s = String(x || "");
        if (/الاس+ـ*م\s*:/.test(s) && /التوقيع\s*:/.test(s)) { const role = s.split(/الاس+ـ*م/)[0].trim(); const n = nameOfRole(team, role); const im = sigImg(n); return `<td class="fs"><b>${esc(role)}</b>الاسم: ${esc(n || "..................")}<br>التوقيع: ${im ? `<img src="${im}">` : "..................."}</td>`; }
        if (s.trim() === "الختم" && !hasH) return `<td class="fs" style="text-align:center">${ctx.stamp ? `<img src="${ctx.stamp}" style="height:80px;margin:auto">` : "الختم"}</td>`;
        if (hasH && ri > 0) { if (ci === C.name) { const n = s.trim() || (C.work >= 0 ? nameOfRole(team, row[C.work]) : ""); return `<td class="nm">${esc(n)}</td>`; }
          if (ci === C.sig) { const n = (row[C.name] || "").trim() || (C.work >= 0 ? nameOfRole(team, row[C.work]) : ""); const im = C.name >= 0 ? sigImg(n) : ""; return `<td>${im ? `<img class="sg" src="${im}">` : esc(s)}</td>`; } }
        return `<td>${esc(s)}</td>`; };
      return `<table>${hasH ? `<thead><tr>${R[0].map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead>` : ""}<tbody>${R.slice(hasH ? 1 : 0).map((r, i) => `<tr>${r.map((x, ci) => cell(x, i + (hasH ? 1 : 0), ci, r)).join("")}</tr>`).join("")}</tbody></table>`; }
    return ""; }).join("");
  return B; }
export function sheetHtml(f, ctx) { const c = ctx.cfg || DEF_CFG;
  return `<div class="xs"><div class="xs-hd"><div class="r">المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة<br><b>${esc(ctx.school || "متوسطة الأمير عبدالمجيد الأولى")}</b></div><div class="m">${ctx.moeLogo ? `<img src="${ctx.moeLogo}" alt="وزارة التعليم">` : ""}</div><div class="l"><span>العام الدراسي <i>${ar(c.year || "1448")}هـ</i></span><span>الفصل الدراسي <i>${esc(c.term || "الأول")}</i></span><span>الدور <i>${esc(c.round || "الأول")}</i></span></div></div>
  <div class="xs-tt"><span class="no">${f.tag ? esc(f.tag) : `نموذج رقم (${ar(f.no)})`}</span><h2>${esc(f.t)}</h2></div>${sheetBody(f, ctx)}
  <div class="xs-ft"><span>📁 يحفظ بملف أعمال الاختبارات</span><span>خطة الاختبارات — الفصل الدراسي ${esc(c.term || "الأول")} ${ar(c.year || "1448")}هـ</span></div></div>`; }
const coverHtml = ctx => { const c = ctx.cfg || DEF_CFG; const d = new Date((c.start || DEF_CFG.start) + "T12:00:00");
  return `<div class="cv" style="--pat:url('${EX_PAT}')"><div class="tp"><div class="k">المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة<br><b>${esc(ctx.school || "متوسطة الأمير عبدالمجيد الأولى")}</b></div>${ctx.moeLogo ? `<img src="${ctx.moeLogo}">` : ""}</div>
  <div class="mid"><span class="yr">العام الدراسي ${ar(c.year)}هـ</span><h1>خطة الاختبارات</h1><h2>الفصل الدراسي ${esc(c.term)} — الدور ${esc(c.round || "الأول")}</h2><img class="art" src="${EX_ART_URI}" alt="">
  <div class="chips"><span><b>${esc(hij(d))}</b>بداية الاختبارات</span><span><b>${ar(ctx.count || 49)}</b>نموذجاً</span><span><b>${ar(6)}</b>لجان الاختبارات</span></div></div>
  <div class="bt"><div>مدير المدرسة<br><b>${esc(nameOfRole(ctx.team, "مدير المدرسة"))}</b></div><div style="text-align:left">📁 يحفظ كل نموذج يُستخدم<br>بملف أعمال الاختبارات</div></div></div>`; };
export const xpPrintDoc = (pages, ctx, title) => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${esc(title || "خطة الاختبارات")}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>${CSS}${PRINT_CSS}</style></head><body>${pages.map(p => `<div class="pg">${p}</div>`).join("")}</body></html>`;

// ── ضغط صورة
const shrink = (file, max = 1280, q = .72) => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", q)); }; im.onerror = rej; im.src = fr.result; }; fr.onerror = rej; fr.readAsDataURL(file); });

const UI = `
.xp{direction:rtl;font-family:inherit;display:grid;gap:14px;max-width:1100px;margin:0 auto}
.xp-hero{position:relative;overflow:hidden;border-radius:28px;padding:26px 24px;background:radial-gradient(900px 340px at 95% -10%,rgba(201,162,39,.38),transparent),radial-gradient(600px 400px at 0% 110%,rgba(56,189,248,.18),transparent),linear-gradient(140deg,#0b2d4a,#123f63 55%,#081f35);color:#fff;box-shadow:0 30px 60px -30px #0b2d4a}
.xp-hero:before{content:"";position:absolute;inset:0;background-image:var(--pat);background-size:150px;pointer-events:none}.xp-hero>*{position:relative;z-index:1}
.xp-hg{display:grid;grid-template-columns:1.25fr .9fr;gap:12px;align-items:center}.xp-art{width:100%;max-width:380px;justify-self:center;filter:drop-shadow(0 20px 30px rgba(0,0,0,.35));animation:xpf 6s ease-in-out infinite}@keyframes xpf{50%{transform:translateY(-8px)}}
.xp-yr{display:inline-block;margin-top:12px;background:linear-gradient(135deg,#fde68a,#c9a227);color:#0b2d4a;font-weight:900;font-size:13.5px;padding:5px 16px;border-radius:99px}
@media(max-width:720px){.xp-hg{grid-template-columns:1fr}.xp-art{max-width:250px;order:-1}}
.xp-hero:after{content:"";position:absolute;inset:10px;border:1.5px solid rgba(201,162,39,.45);border-radius:20px;pointer-events:none}
.xp-hero .tp{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12.5px;font-weight:800;line-height:1.8;opacity:.95}.xp-hero .tp b{color:#fde68a}
.xp-hero h1{margin:8px 0 4px;font-size:clamp(42px,9vw,76px);line-height:1.05;font-weight:900;letter-spacing:.5px;background:linear-gradient(180deg,#fff7d6,#fde68a 45%,#c9a227);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}.xp-hero h3{margin:0;font-size:clamp(15px,2.6vw,20px);font-weight:800}
.xp-kp{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}.xp-kp div{background:rgba(255,255,255,.08);border:1.5px solid rgba(201,162,39,.55);border-radius:16px;padding:8px 14px;min-width:110px}.xp-kp b{display:block;font-size:22px;color:#fde68a;font-weight:900}.xp-kp small{font-weight:800;font-size:12px}
.xp-cd{margin-top:14px;display:inline-flex;gap:8px;align-items:center;background:#c9a227;color:#0b2d4a;border-radius:99px;padding:6px 16px;font-weight:900}
.xp-tabs{display:flex;gap:6px;flex-wrap:wrap;position:sticky;top:0;z-index:5;background:rgba(248,250,252,.92);backdrop-filter:blur(8px);padding:6px;border-radius:16px;border:1px solid #e2e8f0}
.xp-tab{border:1.5px solid #cbd5e1;background:#fff;border-radius:12px;padding:8px 14px;font-weight:900;font-size:13.5px;cursor:pointer;font-family:inherit;color:#0b2d4a}.xp-tab.on{background:#0b2d4a;color:#fde68a;border-color:#0b2d4a}
.xp-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:16px;box-shadow:0 10px 30px -22px #0b2d4a}
.xp-h{display:flex;align-items:center;gap:8px;font-weight:900;font-size:17px;color:#0b2d4a;margin-bottom:10px;flex-wrap:wrap}
.xp-b{font-family:inherit;cursor:pointer;border-radius:12px;padding:8px 14px;font-weight:900;font-size:13px;border:1.5px solid #cbd5e1;background:#fff;color:#0b2d4a}.xp-b:disabled{opacity:.5;cursor:default}
.xp-b.n{background:#0b2d4a;color:#fde68a;border-color:#0b2d4a}.xp-b.g{background:linear-gradient(135deg,#e9c95a,#c9a227);color:#0b2d4a;border-color:#c9a227}.xp-b.r{color:#b91c1c;border-color:#fecaca}.xp-b.s{padding:4px 9px;font-size:12px;border-radius:9px}
.xp-gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:9px}
.xp-it{display:flex;gap:9px;align-items:center;text-align:right;border:1.5px solid #e2e8f0;border-radius:14px;padding:9px 11px;background:#fff;cursor:pointer;font-family:inherit;transition:.15s}.xp-it:hover{border-color:#c9a227;transform:translateY(-1px);box-shadow:0 8px 20px -14px #0b2d4a}
.xp-it .n{min-width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-weight:900;color:#fde68a;background:#0b2d4a;font-size:13px}.xp-it b{font-size:13px;line-height:1.5;color:#0f172a;flex:1}
.xp-sheet{background:#fff;border-radius:18px;padding:14px;box-shadow:0 20px 50px -30px #0b2d4a;border:1px solid #e2e8f0;overflow:auto}
.xp-in{width:100%;font-family:inherit;border:1.5px solid #cbd5e1;border-radius:10px;padding:7px 9px;font-weight:700;font-size:13.5px;background:#fff;box-sizing:border-box}
.xp-ed textarea.xp-in{min-height:58px;resize:vertical;line-height:1.7}.xp-ed table input{width:100%;min-width:70px;border:1px solid #cbd5e1;border-radius:6px;padding:4px;font-family:inherit;font-weight:700;font-size:12px;box-sizing:border-box}
.xp-ed .blk{border:1.5px dashed #cbd5e1;border-radius:14px;padding:10px;margin:8px 0;background:#f8fafc}.xp-ed .blk>small{font-weight:900;color:#64748b}
.xp-pill{display:inline-flex;gap:4px;align-items:center;border-radius:99px;padding:3px 10px;font-weight:900;font-size:12px}
.xp-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}.xp-gal figure{margin:0;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;background:#f1f5f9;position:relative}.xp-gal img{width:100%;height:150px;object-fit:cover;display:block;cursor:zoom-in}.xp-gal figcaption{padding:6px 8px;font-weight:800;font-size:12.5px;background:#fff}
@media(max-width:640px){.xs-hd{grid-template-columns:1fr auto}.xs-hd .l{display:none}.xs-hd .r{font-size:10.5px}.xp-sheet{padding:6px}}
`;

export function ExamPlan({ api, ro = false, onBack }) {
  const [D, setD] = useState(null); const [sigs, setSigs] = useState({}); const [staff, setStaff] = useState([]); const [sgn, setSgn] = useState({});
  const [tab, setTab] = useState("cover"); const [cur, setCur] = useState(null); const [ed, setEd] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState("");
  const [imgs, setImgs] = useState({}); const [zoom, setZoom] = useState(null); const [q, setQ] = useState("");
  const flash = x => { setMsg(x); setTimeout(() => setMsg(""), 2600); };
  useEffect(() => { (async () => { const [d, s] = await Promise.all([api.maGet(NODE), api.maGet(NSIG)]); setD(obj(d)); setSigs(obj(s));
    if (api.staffX) api.staffX().then(x => setStaff(arr(x))).catch(() => {}); if (api.signs) api.signs().then(x => setSgn(obj(x))).catch(() => {}); })().catch(() => setD({})); }, []);
  const cfg = { ...DEF_CFG, ...obj(obj(D).cfg) };
  const team = useMemo(() => { const T = arr(obj(D).team); const def = teamDefault(staff, api.principal); if (!T.length) return def; return T.map(x => (x.k && !x.n ? { ...x, n: (def.find(d => d.k === x.k) || {}).n || "" } : x)); }, [D, staff]);
  const forms = useMemo(() => { const ov = obj(obj(D).f); return BASE.map(f => (ov[f.no] && arr(ov[f.no].b).length ? { ...f, ...ov[f.no], no: f.no, ed: 1 } : f)); }, [D]);
  const hide = obj(obj(D).hide); const vis = forms.filter(f => !hide[f.no]); const upd = arr(obj(D).upd).length ? arr(obj(D).upd) : DEF_UPD;
  const ctx = { cfg, team, sigs, staff, mgrSig: sgn.mgr || "", stamp: sgn.stamp || "", moeLogo: api.moeLogo, school: "متوسطة الأمير عبدالمجيد الأولى", count: vis.length };
  const save = async (k, v) => { const ok = await api.maPut(`${NODE}/${k}`, v); if (ok === false) { flash("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return false; } setD(o => { const n = { ...obj(o) }; const [a, b] = k.split("/"); if (b) n[a] = { ...obj(n[a]), [b]: v }; else n[a] = v; if (b && v == null) delete n[a][b]; return n; }); return true; };
  const print = (pages, title) => { const h = xpPrintDoc(pages, ctx, title); if (api.print) api.print(h); else { const w = window.open("", "_blank"); if (w) { w.document.write(h); w.document.close(); } } };
  const signedOf = f => { const S = obj(sigs[f.no]); const L = signersOf(f, team, staff).filter(x => normN(x.n) !== normN(nameOfRole(team, "مدير المدرسة"))); return { L, done: L.filter(x => obj(S[tidOf(x.n)]).img).length }; };
  const sendSig = async fs => { if (!api.sigReqSend) { alert("الإرسال غير متاح هنا"); return; } setBusy("sig"); let n = 0, miss = 0;
    for (const f of fs) { const { L } = signedOf(f); for (const x of L) { const S = obj(obj(sigs[f.no])[tidOf(x.n)]); if (S.img) continue;
      const ok = await api.sigReqSend(x.n, { src: "xplan", key: `${f.no}_${tidOf(x.n)}`, title: `✍️ خطة الاختبارات: ${f.t}`, role: x.r || "عضو", by: "إدارة المدرسة", sigPath: `${NSIG}/${f.no}/${tidOf(x.n)}`, note0: `بناءً على خطة الاختبارات للفصل الدراسي ${cfg.term} ${cfg.year}هـ، صدر «${f.t}» (نموذج ${f.no}) وأنتم ${x.r ? `بصفة «${x.r}»` : "من أعضائه"}.\nنأمل الاطلاع على المهام والتوقيع بالعلم والالتزام.` });
      if (ok === false) miss++; else n++; } } setBusy(""); alert(`📨 أُرسل ${n} طلب توقيع${miss ? ` • تعذّر ${miss} (اسم غير موجود في بيانات المعلمين)` : ""}\nيصل كل عضو إشعار، ويوقّع من «رابط توقيع المعلمين» برقم هويته، ويظهر توقيعه في النموذج تلقائياً.`); };
  // ✍️ جلب تواقيع الأعضاء المحفوظة في الموقع (التعاميم/المناوبة) ووضعها في النماذج
  const pullSigs = async fs => { if (!api.tSigs) { alert("غير متاح"); return; } setBusy("pull"); try { const S = await api.tSigs(); let put = 0; const miss = new Set(); const up = {};
    for (const f of fs) { const { L } = signedOf(f); for (const x of L) { const k = tidOf(x.n); if (obj(obj(sigs[f.no])[k]).img) continue; const m = xpFind(S, x.n); if (!m) { miss.add(x.n); continue; }
      const g = { img: m.img, at: Date.now(), n: x.n, r: x.r || "", src: "site" }; if (await api.maPut(`${NSIG}/${f.no}/${k}`, g) !== false) { (up[f.no] = up[f.no] || {})[k] = g; put++; } } }
    setSigs(o => { const n = { ...o }; Object.entries(up).forEach(([no, v]) => { n[no] = { ...obj(n[no]), ...v }; }); return n; });
    alert(`✅ وُضع ${put} توقيع من تواقيع الأعضاء المحفوظة في الموقع${miss.size ? `\n\n⚠️ لا يوجد توقيع محفوظ لـ ${miss.size}:\n${[...miss].slice(0, 40).join("، ")}\n\nيوقّعون من «رابط التوقيع» — يظهر لكل منهم ما فيه اسمه فقط.` : ""}`); } finally { setBusy(""); } };
  const loadImgs = async () => { const M = obj(obj(D).imgs); const ids = Object.keys(M).filter(id => !imgs[id]); if (!ids.length) return; const got = await Promise.all(ids.map(id => api.maGet(`${NIMG}/${id}`).catch(() => null))); setImgs(o => { const n = { ...o }; ids.forEach((id, i) => { if (got[i]) n[id] = got[i]; }); return n; }); };
  useEffect(() => { if (tab === "gal" && D) loadImgs(); }, [tab, D]);
  const addImgs = async files => { setBusy("img"); let n = 0; for (const fl of [...files].slice(0, 12)) { try { const d = await shrink(fl); const id = "i" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); if (await api.maPut(`${NIMG}/${id}`, d) === false) continue; await save(`imgs/${id}`, { t: fl.name.replace(/\.[^.]+$/, "").slice(0, 60), at: Date.now() }); setImgs(o => ({ ...o, [id]: d })); n++; } catch {} } setBusy(""); flash(`✅ أُضيفت ${n} صورة`); };

  if (!D) return <div style={{ padding: 30, textAlign: "center", fontWeight: 800 }}>⏳ جارٍ تحميل خطة الاختبارات…</div>;
  const start = new Date(cfg.start + "T07:00:00"); const left = Math.ceil((start - Date.now()) / 864e5);
  const commDone = COMM.map(no => forms.find(f => f.no === no)).filter(Boolean).reduce((a, f) => { const s = signedOf(f); return [a[0] + s.done, a[1] + s.L.length]; }, [0, 0]);
  const curF = cur ? forms.find(f => f.no === cur) : null;
  const TABS = [["cover", "🏛️ الغلاف"], ["upd", "🆕 مستجدات ١٤٤٨هـ"], ["team", "👥 فريق العمل واللجان"], ["forms", "📋 النماذج"], ["gal", "📷 صور اللجان"]];
  const go = no => { setCur(no); setEd(null); setTab("forms"); setTimeout(() => { try { document.getElementById("xp-top").scrollIntoView({ behavior: "smooth" }); } catch {} }, 50); };

  return <div className="xp" id="xp-top"><style>{CSS + UI}</style>
    {onBack && <div><button className="xp-b" onClick={onBack}>→ رجوع</button></div>}
    <div className="xp-hero" style={{ "--pat": `url("${EX_PAT}")` }}>
      <div className="tp"><div>المملكة العربية السعودية • وزارة التعليم<br />الإدارة العامة للتعليم بمحافظة جدة<br /><b>متوسطة الأمير عبدالمجيد الأولى</b></div>{api.moeLogo && <img src={api.moeLogo} alt="" style={{ height: 52, background: "#fff", borderRadius: 12, padding: "5px 9px" }} />}</div>
      <div className="xp-hg"><div><span className="xp-yr">العام الدراسي {ar(cfg.year)}هـ</span><h1>خطة الاختبارات</h1><h3>الفصل الدراسي {cfg.term} — الدور {cfg.round}</h3>
      <div className="xp-kp"><div><b>{ar(vis.length)}</b><small>نموذجاً</small></div><div><b>{ar(6)}</b><small>لجان للاختبارات</small></div><div><b>{ar(commDone[0])}/{ar(commDone[1])}</b><small>توقيعات أعضاء اللجان</small></div><div><b style={{ fontSize: 15 }}>{hij(start)}</b><small>بداية الاختبارات</small></div></div>
      {left > 0 && <div className="xp-cd">⏳ متبقٍ على الاختبارات {ar(left)} {left > 10 ? "يوماً" : "أيام"}</div>}{left <= 0 && left > -12 && <div className="xp-cd">📝 الاختبارات جارية — بالتوفيق لأبنائنا</div>}</div>
      <img className="xp-art" src={EX_ART_URI} alt="" /></div>
    </div>
    <div className="xp-tabs">{TABS.map(([k, t]) => <button key={k} className={`xp-tab ${tab === k ? "on" : ""}`} onClick={() => { setTab(k); if (k !== "forms") setCur(null); }}>{t}</button>)}
      <span style={{ flex: 1 }} />{!ro && <button className="xp-b g" disabled={!!busy} onClick={() => print([coverHtml(ctx), ...vis.map(f => sheetHtml(f, ctx))], "خطة الاختبارات كاملة")}>🖨️ الخطة كاملة PDF</button>}</div>
    {msg && <div style={{ position: "fixed", bottom: 18, left: "50%", transform: "translateX(-50%)", background: "#0b2d4a", color: "#fde68a", padding: "10px 18px", borderRadius: 14, fontWeight: 900, zIndex: 90 }}>{msg}</div>}

    {tab === "cover" && <div className="xp-card"><div className="xp-h">🏛️ عن الخطة</div>
      <p style={{ fontWeight: 700, lineHeight: 2, margin: 0 }}>تضم هذه الخطة نماذج أعمال الاختبارات المعتمدة من وزارة التعليم (إدارة تقويم التحصيل المعرفي والمهاري)، محوّلة للإدارة العامة للتعليم بمحافظة جدة ولمدرستنا للفصل الدراسي {cfg.term} {ar(cfg.year)}هـ: قرارات تشكيل اللجان ومهامها، والجداول، وبطاقات المتابعة، والمحاضر والكشوف — منظّمة حسب مراحل العمل، بدلاً من الورق المتراكم في الأدراج.</p>
      <div className="xp-gr" style={{ marginTop: 12 }}>{XP_GROUPS.map(g => <button key={g.k} className="xp-it" onClick={() => { setTab("forms"); setCur(null); setQ(""); setTimeout(() => { try { document.getElementById("xg-" + g.k).scrollIntoView({ behavior: "smooth" }); } catch {} }, 80); }} style={{ borderColor: g.c }}><span className="n" style={{ background: g.c, fontSize: 18 }}>{g.i}</span><b>{g.t}<br /><small style={{ color: "#64748b" }}>{ar(g.n.filter(n => !hide[n]).length)} نموذجاً</small></b></button>)}</div>
      {!ro && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}><button className="xp-b n" onClick={() => print([coverHtml(ctx)], "غلاف خطة الاختبارات")}>🖨️ طباعة الغلاف</button>
        <label className="xp-b" style={{ display: "flex", gap: 6, alignItems: "center" }}>📅 بداية الاختبارات<input type="date" defaultValue={cfg.start} onBlur={e => e.target.value && e.target.value !== cfg.start && save("cfg", { ...cfg, start: e.target.value }).then(ok => ok && flash("✅ حُفظ"))} style={{ fontFamily: "inherit", border: "1px solid #cbd5e1", borderRadius: 8, padding: 3 }} /></label>
        <XpLink api={api} /></div>}
    </div>}

    {tab === "upd" && <div className="xp-card"><div className="xp-h">🆕 مستجدات الاختبارات للعام ١٤٤٨هـ<span className="xp-pill" style={{ background: "#fef3c7", color: "#92400e" }}>تمت المراجعة: ٢ رجب–١٢ رجب ١٤٤٨هـ</span></div>
      <UpdEditor items={upd} ro={ro} onSave={v => save("upd", v).then(ok => ok && flash("✅ حُفظت المستجدات"))} onReset={() => save("upd", null).then(() => flash("↺ أُعيدت المستجدات الافتراضية"))} />
      <div style={{ marginTop: 10, fontSize: 12.5, fontWeight: 700, color: "#64748b", background: "#f8fafc", borderRadius: 12, padding: "8px 12px" }}>ℹ️ {UPD_SRC}</div></div>}

    {tab === "team" && <TeamCard team={team} staff={staff} ro={ro} forms={forms} signedOf={signedOf} go={go} busy={busy}
      onSave={v => save("team", v).then(ok => ok && flash("✅ حُفظ فريق العمل — وتحدّثت أسماء اللجان في النماذج"))} onSend={() => sendSig(COMM.map(no => forms.find(f => f.no === no)).filter(Boolean))}
      meet={forms.find(f => f.no === MEET_NO)} onMeetSend={() => sendSig([forms.find(f => f.no === MEET_NO)])} onPull={api.tSigs ? () => pullSigs(forms.filter(f => signedOf(f).L.length)) : null} />}

    {tab === "forms" && !curF && <div className="xp-card"><div className="xp-h">📋 نماذج خطة الاختبارات<input className="xp-in" style={{ maxWidth: 260, marginRight: "auto" }} placeholder="🔎 ابحث باسم النموذج أو رقمه" value={q} onChange={e => setQ(e.target.value)} /></div>
      {XP_GROUPS.map(g => { const L = g.n.map(n => forms.find(f => f.no === n)).filter(f => f && (!ro || !hide[f.no]) && (!q || f.t.includes(q) || String(f.no) === q.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)))); if (!L.length) return null;
        return <div key={g.k} id={"xg-" + g.k} style={{ marginBottom: 14 }}><div style={{ display: "flex", alignItems: "center", gap: 8, margin: "6px 0 8px", fontWeight: 900, color: g.c, fontSize: 15.5 }}><span style={{ fontSize: 20 }}>{g.i}</span>{g.t}<span style={{ flex: 1, height: 2, background: `linear-gradient(90deg,transparent,${g.c}55)` }} /></div>
          <div className="xp-gr">{L.map(f => { const s = signedOf(f); return <button key={f.no} className="xp-it" style={hide[f.no] ? { opacity: .45 } : {}} onClick={() => go(f.no)}><span className="n" style={{ background: g.c }}>{ar(f.no)}</span><b>{f.t}{(s.L.length > 0 || f.ed || hide[f.no]) && <span style={{ display: "flex", gap: 4, marginTop: 3, flexWrap: "wrap" }}>{s.L.length > 0 && <span className="xp-pill" style={{ background: s.done === s.L.length ? "#dcfce7" : "#fef3c7", color: s.done === s.L.length ? "#166534" : "#92400e" }}>✍️ {ar(s.done)}/{ar(s.L.length)}</span>}{f.ed && <span className="xp-pill" style={{ background: "#e0f2fe", color: "#075985" }}>✏️ معدّل</span>}{hide[f.no] && <span className="xp-pill" style={{ background: "#f1f5f9", color: "#64748b" }}>مخفي عن الزائر</span>}</span>}</b></button>; })}</div></div>; })}
    </div>}

    {tab === "forms" && curF && !ed && <div style={{ display: "grid", gap: 10 }}>
      <div className="xp-card" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", padding: 12 }}>
        <button className="xp-b" onClick={() => setCur(null)}>→ كل النماذج</button>
        {(() => { const L = BASE.map(f => f.no); const i = L.indexOf(curF.no); return <><button className="xp-b s" disabled={i <= 0} onClick={() => go(L[i - 1])}>‹ السابق</button><button className="xp-b s" disabled={i >= L.length - 1} onClick={() => go(L[i + 1])}>التالي ›</button></>; })()}
        <span style={{ flex: 1 }} />
        {!ro && <><button className="xp-b n" onClick={() => setEd(clone(curF))}>✏️ تعديل النموذج</button><button className="xp-b g" onClick={() => print([sheetHtml(curF, ctx)], `نموذج ${curF.no} — ${curF.t}`)}>🖨️ طباعة / PDF</button>
          {signedOf(curF).L.length > 0 && <button className="xp-b" disabled={!!busy} onClick={() => sendSig([curF])}>{busy === "sig" ? "⏳" : `📨 إرسال للتوقيع (${ar(signedOf(curF).done)}/${ar(signedOf(curF).L.length)})`}</button>}
          {signedOf(curF).L.length > 0 && api.tSigs && <button className="xp-b" disabled={!!busy} onClick={() => pullSigs([curF])}>{busy === "pull" ? "⏳" : "✍️ جلب التواقيع من الموقع"}</button>}
          <button className="xp-b s" onClick={() => save(`hide/${curF.no}`, hide[curF.no] ? null : 1)}>{hide[curF.no] ? "👁️ إظهاره للزائر" : "🙈 إخفاؤه عن الزائر"}</button></>}
      </div>
      <div className="xp-sheet"><div dangerouslySetInnerHTML={{ __html: sheetHtml(curF, ctx) }} /></div>
      {!ro && signedOf(curF).L.length > 0 && <div className="xp-card" style={{ padding: 12 }}><b style={{ color: "#0b2d4a" }}>✍️ حالة التوقيع</b><div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>{signedOf(curF).L.map(x => { const g = obj(obj(sigs[curF.no])[tidOf(x.n)]); return <span key={x.n} className="xp-pill" style={{ background: g.img ? "#dcfce7" : "#fff7ed", color: g.img ? "#166534" : "#9a3412", border: `1px solid ${g.img ? "#bbf7d0" : "#fed7aa"}` }}>{g.img ? "✔" : "⏳"} {x.n}{x.r ? ` — ${x.r}` : ""}</span>; })}</div></div>}
    </div>}
    {tab === "forms" && curF && ed && <FormEditor f={ed} setF={setEd} staff={staff} onCancel={() => setEd(null)} isEd={!!curF.ed}
      onReset={async () => { if (!window.confirm("إعادة النموذج إلى نصّه الأصلي وحذف تعديلاتك عليه؟")) return; if (await save(`f/${curF.no}`, null)) { setEd(null); flash("↺ أُعيد النموذج الأصلي"); } }}
      onSave={async v => { const { ed: _e, ...rest } = v; if (await save(`f/${curF.no}`, { t: rest.t, b: rest.b, at: Date.now() })) { setEd(null); flash("✅ حُفظ النموذج"); } }} />}

    {tab === "gal" && <div className="xp-card"><div className="xp-h">📷 صور لجان الاختبارات<small style={{ color: "#64748b", fontWeight: 700 }}>اختياري — تُضغط تلقائياً ولا تُحمَّل إلا هنا</small></div>
      {!ro && <label className="xp-b g" style={{ display: "inline-flex", gap: 6, alignItems: "center", marginBottom: 10 }}>{busy === "img" ? "⏳ جارٍ الرفع…" : "➕ إضافة صور"}<input type="file" accept="image/*" multiple hidden disabled={!!busy} onChange={e => { addImgs(e.target.files); e.target.value = ""; }} /></label>}
      {!Object.keys(obj(obj(D).imgs)).length ? <div style={{ padding: 24, textAlign: "center", color: "#64748b", fontWeight: 800 }}>لا توجد صور بعد{!ro ? " — أضف صور قاعات اللجان واللوحات الإرشادية إن رغبت" : ""}</div> :
        <div className="xp-gal">{Object.entries(obj(obj(D).imgs)).sort((a, b) => (a[1].at || 0) - (b[1].at || 0)).map(([id, m]) => <figure key={id}>{imgs[id] ? <img src={imgs[id]} alt={m.t} onClick={() => setZoom(imgs[id])} /> : <div style={{ height: 150, display: "grid", placeItems: "center" }}>⏳</div>}
          <figcaption>{!ro ? <input className="xp-in" style={{ padding: "3px 6px", fontSize: 12.5 }} defaultValue={m.t} onBlur={e => e.target.value !== m.t && save(`imgs/${id}`, { ...m, t: e.target.value })} /> : m.t}
            {!ro && <button className="xp-b r s" style={{ marginTop: 4 }} onClick={async () => { if (!window.confirm("حذف الصورة؟")) return; await api.maPut(`${NIMG}/${id}`, null); await save(`imgs/${id}`, null); }}>🗑️ حذف</button>}</figcaption></figure>)}</div>}
    </div>}
    {zoom && <div onClick={() => setZoom(null)} style={{ position: "fixed", inset: 0, background: "rgba(2,6,23,.85)", zIndex: 95, display: "grid", placeItems: "center", padding: 16, cursor: "zoom-out" }}><img src={zoom} alt="" style={{ maxWidth: "100%", maxHeight: "92vh", borderRadius: 14 }} /></div>}
  </div>;
}

function XpLink({ api }) { const [cp, setCp] = useState(""); const o = (() => { try { return location.origin; } catch { return ""; } })();
  const cpy = (k, t) => { try { navigator.clipboard.writeText(t); } catch { prompt("انسخ:", t); } setCp(k); setTimeout(() => setCp(""), 1800); };
  return <><button className="xp-b" onClick={() => cpy("v", `${o}/#xplan`)}>{cp === "v" ? "✅ نُسخ" : "🔗 رابط الزائر"}</button><button className="xp-b" onClick={() => cpy("s", `السلام عليكم ورحمة الله\nنأمل الاطلاع على محضر اجتماع الاختبارات النهائية وقرارات لجان الاختبارات للفصل الدراسي الأول ١٤٤٨هـ والتوقيع عليها — بالدخول برقم الهوية، ويظهر لكل زميل ما فيه اسمه فقط:\n${o}/#teacher:xplan`)}>{cp === "s" ? "✅ نُسخت الرسالة" : "✍️ رابط توقيع المعلمين"}</button></>; }

function UpdEditor({ items, ro, onSave, onReset }) { const [L, setL] = useState(items); const [e, setE] = useState(false); useEffect(() => setL(items), [items.join("|")]);
  if (!e) return <><ol style={{ margin: 0, paddingRight: 22, display: "grid", gap: 6 }}>{items.map((x, i) => <li key={i} style={{ fontWeight: 700, lineHeight: 1.9 }}>{x}</li>)}</ol>{!ro && <div style={{ marginTop: 10 }}><button className="xp-b n" onClick={() => setE(true)}>✏️ تعديل المستجدات</button></div>}</>;
  return <div className="xp-ed">{L.map((x, i) => <div key={i} style={{ display: "flex", gap: 6, marginBottom: 6 }}><textarea className="xp-in" value={x} onChange={ev => setL(L.map((y, j) => j === i ? ev.target.value : y))} /><button className="xp-b r s" onClick={() => setL(L.filter((_, j) => j !== i))}>✕</button></div>)}
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="xp-b s" onClick={() => setL([...L, ""])}>➕ بند</button><span style={{ flex: 1 }} /><button className="xp-b r s" onClick={() => { onReset(); setE(false); }}>↺ الافتراضي</button><button className="xp-b" onClick={() => { setL(items); setE(false); }}>إلغاء</button><button className="xp-b n" onClick={() => { onSave(L.map(x => x.trim()).filter(Boolean)); setE(false); }}>💾 حفظ</button></div></div>; }

function TeamCard({ team, staff, ro, forms, signedOf, go, onSave, onSend, busy, meet, onMeetSend, onPull }) { const [T, setT] = useState(team); const [e, setE] = useState(false); useEffect(() => setT(team), [JSON.stringify(team)]);
  const names = arr(staff).map(x => x.n);
  return <div style={{ display: "grid", gap: 12 }}><div className="xp-card"><div className="xp-h">👥 فريق عمل الاختبارات<small style={{ color: "#64748b", fontWeight: 700 }}>تُعبّأ أسماؤهم تلقائياً في قرارات اللجان حسب العمل</small></div>
    {!e ? <div className="xp-gr">{team.map((x, i) => <div key={i} className="xp-it" style={{ cursor: "default" }}><span className="n" style={{ background: "#c9a227", color: "#0b2d4a" }}>{["👑", "📚", "🧑‍🎓", "🏫", "🧭", "🏅"][i] || "👤"}</span><b>{x.n || <span style={{ color: "#dc2626" }}>— لم يُحدد —</span>}<br /><small style={{ color: "#64748b" }}>{x.r}</small></b></div>)}</div>
      : <div className="xp-ed"><datalist id="xp-names">{names.map(n => <option key={n} value={n} />)}</datalist>{T.map((x, i) => <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr auto", gap: 6, marginBottom: 6 }}><input className="xp-in" value={x.r} onChange={ev => setT(T.map((y, j) => j === i ? { ...y, r: ev.target.value } : y))} placeholder="العمل / الصفة" /><input className="xp-in" list="xp-names" value={x.n} onChange={ev => setT(T.map((y, j) => j === i ? { ...y, n: ev.target.value } : y))} placeholder="الاسم" /><button className="xp-b r s" onClick={() => setT(T.filter((_, j) => j !== i))}>✕</button></div>)}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="xp-b s" onClick={() => setT([...T, { r: "", n: "" }])}>➕ إضافة عضو</button><span style={{ flex: 1 }} /><button className="xp-b" onClick={() => { setT(team); setE(false); }}>إلغاء</button><button className="xp-b n" onClick={() => { onSave(T.filter(x => x.r || x.n)); setE(false); }}>💾 حفظ الفريق</button></div></div>}
    {!ro && !e && <div style={{ marginTop: 10 }}><button className="xp-b n" onClick={() => setE(true)}>✏️ تعديل / إضافة</button></div>}</div>
    {meet && (() => { const s = signedOf(meet); return <div className="xp-card" style={{ border: "2px solid #e2c56b", background: "linear-gradient(135deg,#fffbeb,#fff)" }}><div className="xp-h">🤝 محضر اجتماع الاختبارات النهائية<span className="xp-pill" style={{ background: s.L.length && s.done === s.L.length ? "#dcfce7" : "#fef3c7", color: s.L.length && s.done === s.L.length ? "#166534" : "#92400e" }}>✍️ وقّع {ar(s.done)} من {ar(s.L.length)}</span></div>
      <div style={{ fontWeight: 700, color: "#475569", fontSize: 13.5, marginBottom: 10 }}>يوقّعه جميع منسوبي المدرسة — قائمة الحضور تُعبّأ تلقائياً من بيانات الموقع، ويظهر المحضر لكل معلم في رابط التوقيع.</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="xp-b n" onClick={() => go(meet.no)}>👁️ فتح المحضر</button>{!ro && <button className="xp-b g" disabled={!!busy} onClick={onMeetSend}>{busy === "sig" ? "⏳" : "📨 إرسال لجميع المعلمين للتوقيع"}</button>}</div></div>; })()}
    <div className="xp-card"><div className="xp-h">🏛️ لجان الاختبارات<span style={{ flex: 1 }} />{!ro && onPull && <button className="xp-b" disabled={!!busy} onClick={onPull}>{busy === "pull" ? "⏳ جارٍ الجلب…" : "✍️ جلب التواقيع من الموقع"}</button>}{!ro && <button className="xp-b g" disabled={!!busy} onClick={onSend}>{busy === "sig" ? "⏳ جارٍ الإرسال…" : "📨 إرسال كل اللجان للتوقيع"}</button>}</div>
      <div className="xp-gr">{COMM.map(no => forms.find(f => f.no === no)).filter(Boolean).map(f => { const s = signedOf(f); return <button key={f.no} className="xp-it" onClick={() => go(f.no)}><span className="n">{ar(f.no)}</span><b>{f.t.replace("قرار تشكيل ", "")}<br /><span className="xp-pill" style={{ marginTop: 3, background: s.L.length && s.done === s.L.length ? "#dcfce7" : "#fef3c7", color: s.L.length && s.done === s.L.length ? "#166534" : "#92400e" }}>{s.L.length ? `✍️ ${ar(s.done)}/${ar(s.L.length)} وقّعوا` : "أضف الأعضاء"}</span></b></button>; })}</div>
      <div style={{ marginTop: 8, fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>افتح أي لجنة ← «✏️ تعديل النموذج» لكتابة أسماء المعلمين الأعضاء والمهام. أسماء المدير والوكلاء والموجه ورائد النشاط تُعبّأ تلقائياً من الفريق.</div></div></div>; }

function FormEditor({ f, setF, staff, onCancel, onSave, onReset, isEd }) { const names = arr(staff).map(x => x.n);
  const setB = (i, v) => setF({ ...f, b: f.b.map((b, j) => j === i ? v : b) }); const del = i => setF({ ...f, b: f.b.filter((_, j) => j !== i) });
  const mv = (i, d) => { const b = [...f.b]; const j = i + d; if (j < 0 || j >= b.length) return; [b[i], b[j]] = [b[j], b[i]]; setF({ ...f, b }); };
  const addB = k => setF({ ...f, b: [...f.b, k === "tbl" ? { k, rows: [["م", "الاسم", "العمل", "الصفة", "التوقيع"], ["1", "", "", "", ""]] } : k === "ol" || k === "ul" ? { k, items: [""] } : k === "sign" ? { k } : { k, x: "" }] });
  const LB = { p: "فقرة", h: "عنوان فرعي", ol: "قائمة مرقمة", ul: "قائمة نقطية", tbl: "جدول", sign: "توقيع المدير والختم", att: "قائمة الحضور (جميع المنسوبين)" };
  return <div className="xp-card xp-ed"><datalist id="xp-n2">{names.map(n => <option key={n} value={n} />)}</datalist>
    <div className="xp-h">✏️ تعديل النموذج ({ar(f.no)})</div>
    <label style={{ fontWeight: 900, fontSize: 13 }}>عنوان النموذج<input className="xp-in" value={f.t} onChange={e => setF({ ...f, t: e.target.value })} /></label>
    {f.b.map((b, i) => <div key={i} className="blk"><div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}><small>{LB[b.k] || b.k}</small><span style={{ flex: 1 }} /><button className="xp-b s" onClick={() => mv(i, -1)}>▲</button><button className="xp-b s" onClick={() => mv(i, 1)}>▼</button><button className="xp-b r s" onClick={() => del(i)}>🗑️</button></div>
      {(b.k === "p" || b.k === "h") && <textarea className="xp-in" value={b.x} onChange={e => setB(i, { ...b, x: e.target.value })} />}
      {(b.k === "ol" || b.k === "ul") && <>{b.items.map((x, j) => <div key={j} style={{ display: "flex", gap: 5, marginBottom: 5 }}><span style={{ fontWeight: 900, color: "#0b2d4a", minWidth: 20 }}>{b.k === "ol" ? ar(j + 1) : "•"}</span><textarea className="xp-in" style={{ minHeight: 40 }} value={x} onChange={e => setB(i, { ...b, items: b.items.map((y, k) => k === j ? e.target.value : y) })} /><button className="xp-b r s" onClick={() => setB(i, { ...b, items: b.items.filter((_, k) => k !== j) })}>✕</button></div>)}<button className="xp-b s" onClick={() => setB(i, { ...b, items: [...b.items, ""] })}>➕ بند</button></>}
      {b.k === "tbl" && <div style={{ overflow: "auto" }}><table style={{ borderCollapse: "collapse", width: "100%" }}><tbody>{b.rows.map((r, ri) => <tr key={ri}>{r.map((x, ci) => <td key={ci} style={{ padding: 2, background: ri === 0 ? "#e2e8f0" : "" }}><input list={ri > 0 && /الاسم|أعضاء/.test(b.rows[0][ci] || "") ? "xp-n2" : undefined} value={x} onChange={e => setB(i, { ...b, rows: b.rows.map((rr, rj) => rj === ri ? rr.map((y, cj) => cj === ci ? e.target.value : y) : rr) })} style={ri === 0 ? { fontWeight: 900 } : {}} /></td>)}<td><button className="xp-b r s" disabled={b.rows.length < 2} onClick={() => setB(i, { ...b, rows: b.rows.filter((_, rj) => rj !== ri) })}>✕</button></td></tr>)}</tbody></table>
        <div style={{ display: "flex", gap: 5, marginTop: 5, flexWrap: "wrap" }}><button className="xp-b s" onClick={() => { const n = b.rows[0].length; const m = /^\d+$/.test(b.rows[b.rows.length - 1][0] || "") ? String(+b.rows[b.rows.length - 1][0] + 1) : ""; setB(i, { ...b, rows: [...b.rows, [m, ...Array(n - 1).fill("")]] }); }}>➕ صف</button><button className="xp-b s" onClick={() => setB(i, { ...b, rows: b.rows.map((r, ri) => [...r, ri === 0 ? "عمود" : ""]) })}>➕ عمود</button>{b.rows[0].length > 1 && <button className="xp-b r s" onClick={() => setB(i, { ...b, rows: b.rows.map(r => r.slice(0, -1)) })}>➖ آخر عمود</button>}</div></div>}
      {b.k === "sign" && <div style={{ fontWeight: 800, color: "#64748b" }}>اسم المدير وتوقيعه وختم المدرسة — يُضاف تلقائياً</div>}
      {b.k === "att" && <div style={{ fontWeight: 800, color: "#64748b" }}>جدول الحضور: كل منسوبي المدرسة مع خانة التوقيع — يُعبّأ تلقائياً</div>}
    </div>)}
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}><small style={{ fontWeight: 900, alignSelf: "center" }}>إضافة:</small>{Object.entries(LB).map(([k, t]) => <button key={k} className="xp-b s" onClick={() => addB(k)}>➕ {t}</button>)}</div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", borderTop: "1px solid #e2e8f0", paddingTop: 10 }}>{isEd && <button className="xp-b r" onClick={onReset}>↺ إعادة النص الأصلي</button>}<span style={{ flex: 1 }} /><button className="xp-b" onClick={onCancel}>إلغاء</button><button className="xp-b n" onClick={() => onSave(f)}>💾 حفظ النموذج</button></div>
  </div>; }

// ═══ للمعلم (رابط ‎#teacher:xplan‎): يرى فقط ما فيه اسمه من اللجان ومحضر الاجتماع، ويوقّع مباشرة
export function ExamPlanMine({ api, me = {} }) {
  const [D, setD] = useState(null); const [sigs, setSigs] = useState({}); const [staff, setStaff] = useState([]); const [sgn, setSgn] = useState({}); const [pad, setPad] = useState(null); const [view, setView] = useState(null); const [msg, setMsg] = useState(""); const SigPad = api.SigPad;
  useEffect(() => { (async () => { const [d, s, st] = await Promise.all([api.maGet(NODE), api.maGet(NSIG), api.staffX ? api.staffX().catch(() => []) : []]); setD(obj(d)); setSigs(obj(s)); setStaff(arr(st)); if (api.signs) api.signs().then(x => setSgn(obj(x))).catch(() => {}); })().catch(() => setD({})); }, []);
  if (!D) return <div style={{ padding: 24, textAlign: "center", fontWeight: 800 }}>⏳</div>;
  const cfg = { ...DEF_CFG, ...obj(D.cfg) }; const T = arr(D.team); const def = teamDefault(staff, api.principal); const team = T.length ? T.map(x => (x.k && !x.n ? { ...x, n: (def.find(d => d.k === x.k) || {}).n || "" } : x)) : def;
  const ov = obj(D.f); const forms = BASE.map(f => (ov[f.no] && arr(ov[f.no].b).length ? { ...f, ...ov[f.no], no: f.no } : f));
  const mine = forms.map(f => { const x = signersOf(f, team, staff).find(y => xpSame(y.n, me.name)); return x ? { f, x } : null; }).filter(Boolean).sort((a, b) => (b.f.no === MEET_NO) - (a.f.no === MEET_NO));
  const ctx = { cfg, team, sigs, staff, mgrSig: sgn.mgr || "", stamp: sgn.stamp || "", moeLogo: api.moeLogo, school: "متوسطة الأمير عبدالمجيد الأولى" };
  const sign = async (it, img) => { const k = tidOf(it.x.n); const g = { img, at: Date.now(), n: it.x.n, r: it.x.r || "" }; const ok = await api.maPut(`${NSIG}/${it.f.no}/${k}`, g); if (ok === false) { alert("⚠️ تعذّر حفظ التوقيع — تحقق من الاتصال"); return; }
    setSigs(o => ({ ...o, [it.f.no]: { ...obj(o[it.f.no]), [k]: g } })); if (api.sigTk) { try { await api.maPut(`school-sigreq/${api.sigTk(me.name)}/xplan_${it.f.no}_${k}/st`, "done"); } catch {} } setMsg("✅ سُجّل توقيعك — شكراً لك"); setTimeout(() => setMsg(""), 2500); };
  const need = mine.filter(it => !obj(obj(sigs[it.f.no])[tidOf(it.x.n)]).img).length;
  return <div className="xp" style={{ maxWidth: 820 }}><style>{CSS + UI}</style>
    <div className="xp-hero" style={{ padding: "18px 18px" }}><div className="tp"><div>متوسطة الأمير عبدالمجيد الأولى<br /><b>خطة الاختبارات — الفصل الدراسي {cfg.term} {ar(cfg.year)}هـ</b></div></div>
      <h1 style={{ fontSize: 28 }}>✍️ توقيعاتي في الاختبارات</h1><h3>أهلاً {me.name} — {mine.length ? (need ? `بانتظار توقيعك ${ar(need)} من ${ar(mine.length)}` : "وقّعت على جميع ما يخصك ✔") : "لا توجد لجان أو محاضر باسمك حالياً"}</h3></div>
    {mine.map(it => { const g = obj(obj(sigs[it.f.no])[tidOf(it.x.n)]); return <div key={it.f.no} className="xp-card" style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", border: `2px solid ${g.img ? "#bbf7d0" : "#fde68a"}`, background: g.img ? "#f0fdf4" : "#fffbeb" }}>
      <span style={{ fontSize: 28 }}>{it.f.no === MEET_NO ? "🤝" : "🏛️"}</span><div style={{ flex: 1, minWidth: 200 }}><b style={{ color: "#0b2d4a" }}>{it.f.t}</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{it.f.tag || `نموذج رقم ${ar(it.f.no)}`}{it.x.r ? ` • صفتك: ${it.x.r}` : ""}</div></div>
      {g.img && <img src={g.img} alt="توقيعي" style={{ height: 40, maxWidth: 130, objectFit: "contain", background: "#fff", borderRadius: 10, border: "1px solid #bbf7d0", padding: 3 }} />}
      <button className="xp-b" onClick={() => setView(it.f)}>👁️ اطّلاع</button>{SigPad && <button className={`xp-b ${g.img ? "" : "g"}`} onClick={() => setPad(it)}>{g.img ? "↻ إعادة التوقيع" : "✍️ توقيع بالعلم"}</button>}</div>; })}
    {view && <div onClick={() => setView(null)} style={{ position: "fixed", inset: 0, background: "rgba(2,6,23,.6)", zIndex: 90, overflow: "auto", padding: "16px 8px" }}><div onClick={e => e.stopPropagation()} style={{ maxWidth: 860, margin: "0 auto" }}><div style={{ textAlign: "left", marginBottom: 6 }}><button className="xp-b" onClick={() => setView(null)}>✕ إغلاق</button></div><div className="xp-sheet" dangerouslySetInnerHTML={{ __html: sheetHtml(view, ctx) }} /></div></div>}
    {pad && SigPad && <SigPad title={`توقيعك على «${pad.f.t}»`} onCancel={() => setPad(null)} onDone={img => { const it = pad; setPad(null); sign(it, img); }} />}
    {msg && <div style={{ position: "fixed", bottom: 18, left: "50%", transform: "translateX(-50%)", background: "#166534", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 900, zIndex: 95 }}>{msg}</div>}
  </div>; }

export default ExamPlan;
