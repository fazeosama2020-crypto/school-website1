// ════════════════════════════════════════════════════════════════
// 🎯 الاختبارات المركزية — نماذج تفاعلية خفيفة (لا ملفات PDF ولا صور: الأسئلة بيانات، والرسوم تُرسم بـ SVG)
//   • الطالب: يدخل هويته ← يختار النموذج ← يحل (الإجابات مخفية) ← تصحيح فوري مع موضع الخطأ والحل خطوة بخطوة
//   • خطة علاجية: كل سؤال أخطأ فيه أو تركه يظهر حله ثم سؤال مشابه بأرقام جديدة (نفس الفكرة والأسلوب)
//   • المعلم والإدارة: النماذج مع الإجابات + نتائج الطلاب وتحليل كل سؤال
//   النتائج: school-cx-res/{modelId}/{sid} = { n, ck, sc, of, a:{qid:0|1|-1}, at, tr:{qid:[محاولات العلاج]} }
// ════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
import { CX_SUBJ } from "./cx/subj.js";
const QBank = React.lazy(() => import("./QBank.jsx"));
const RES = "school-cx-res";
const NV = "#0b2545", GD = "#c9a227";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const N = n => (n < 0 ? "−" + ar(-n) : ar(n)); // رقم بإشارة
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let v = 0; while (!v) v = rnd(a, b); return v; };
const pick = L => L[Math.floor(Math.random() * L.length)];
const shuf = L => L.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const toNum = s => { const t = String(s ?? "").replace(/[٠-٩]/g, d => AD.indexOf(d)).replace(/[−–]/g, "-").replace(/\s/g, ""); return t === "" || t === "-" ? NaN : +t; };
// كثيرة حدود بالعربية: أس² + ب س + ج
const term = (c, v, first) => { if (!c) return ""; const s = c < 0 ? (first ? "−" : " − ") : (first ? "" : " + "); const a = Math.abs(c); return s + (a === 1 && v ? "" : ar(a)) + v; };
const poly = (a, b, c, x = "س") => { let o = term(a, x + "²", true); o += term(b, x, !o); o += term(c, "", !o); return o || "٠"; };
const fx = (a, b, c) => `د(س) = ${poly(a, b, c)}`;
const set = (op, k) => `{ ص | ص ${op} ${N(k)} }`;
const pt = (x, y) => `(${N(x)} ، ${N(y)})`;
const LETTERS = ["أ", "ب", "ج", "د"];

// ── رسم القطع المكافئ (SVG خفيف) ──
function Parab({ a, h, k, w = 230 }) {
  const R = 6, S = w / (2 * R), X = x => (x + R) * S, Y = y => (R - y) * S; const pts = []; for (let x = -R; x <= R; x += 0.1) { const y = a * (x - h) ** 2 + k; if (y > R + 1 || y < -R - 1) continue; pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`); }
  const g = []; for (let i = -R; i <= R; i++) g.push(<line key={"v" + i} x1={X(i)} y1={0} x2={X(i)} y2={w} stroke="#e2e8f0" />, <line key={"h" + i} x1={0} y1={Y(i)} x2={w} y2={Y(i)} stroke="#e2e8f0" />);
  return <svg viewBox={`0 0 ${w} ${w}`} width={w} height={w} style={{ background: "#fff", border: "1.5px solid #cbd5e1", borderRadius: 12, maxWidth: "100%" }}>{g}
    <line x1={0} y1={Y(0)} x2={w} y2={Y(0)} stroke="#334155" strokeWidth="1.6" /><line x1={X(0)} y1={0} x2={X(0)} y2={w} stroke="#334155" strokeWidth="1.6" />
    <text x={w - 12} y={Y(0) + 16} fontSize="13" textAnchor="middle" fill="#334155" fontWeight="700">س</text><text x={X(0) + 6} y={12} fontSize="12" fill="#334155" fontWeight="700">ص</text><text x={X(0) - 4} y={Y(0) + 13} fontSize="11" textAnchor="end" fill="#334155">م</text>
    <polyline points={pts.join(" ")} fill="none" stroke="#1d4ed8" strokeWidth="2.6" strokeLinecap="round" /></svg>;
}

// ══════════ القوالب: كل قالب يبني السؤال من معاملاته، ويولّد معاملات جديدة للسؤال المشابه ══════════
// يعيد: { q, fig?, kind:"mcq"|"tf"|"num"|"num2"|"sel", opts:[{t, ok, why}], ans, steps:[], hint }
const mc = (right, wrongs, steps, hint) => ({ kind: "mcq", opts: shuf([{ t: right, ok: 1 }, ...wrongs.filter((w, i, L) => w.t !== right && L.findIndex(z => z.t === w.t) === i).slice(0, 3)]), steps, hint });
const rootsOf = (a, h, k) => { const d = -k / a; if (d < 0) return null; const r = Math.sqrt(d); return [h - r, h + r]; };
const intRootsVertex = () => { const a = pick([1, -1]); const r = rnd(1, 3); const h = rnd(-2, 2); return { a, h, k: -a * r * r }; };
const T = {
  g_roots: { gen: () => { if (Math.random() < .2) { const a = pick([1, -1]); return { a, h: rnd(-2, 2), k: a * rnd(1, 3) }; } return intRootsVertex(); }, mk: ({ a, h, k }) => { const R = rootsOf(a, h, k); const yi = a * h * h + k;
    const right = !R ? "لا يوجد حل حقيقي" : R[0] === R[1] ? N(R[0]) : `${N(R[0])} ، ${N(R[1])}`;
    return { q: "جميع الحلول الممكنة للمعادلة التربيعية للتمثيل البياني المقابل:", fig: { a, h, k }, ...mc(right, [{ t: R ? `${N(-R[0])} ، ${N(-R[1])}` : "٠", why: "عكست إشارات نقاط التقاطع" }, { t: N(yi), why: "هذا المقطع الصادي (تقاطع المنحنى مع محور الصادات) وليس الحل" }, { t: R ? N(R[1]) : N(h), why: R ? "للمعادلة حلان: تقاطع المنحنى مع محور السينات في نقطتين" : "هذا الإحداثي السيني للرأس" }, { t: `${N(h)} ، ${N(k)}`, why: "هذه إحداثيات الرأس" }],
      [R ? `الحلول هي الإحداثيات السينية لنقاط تقاطع المنحنى مع محور السينات.` : `المنحنى لا يقطع محور السينات أبداً.`, R ? `المنحنى يقطع محور السينات عند س = ${R.map(N).join(" و س = ")}` : `لذلك لا يوجد حل حقيقي للمعادلة.`], "ابحث عن النقاط التي يقطع فيها المنحنى محور السينات") }; } },
  g_range: { gen: () => ({ a: pick([1, -1]), h: rnd(-2, 2), k: nz(-4, 5) }), mk: ({ a, h, k }) => { const op = a > 0 ? "≥" : "≤";
    return { q: "مدى الدالة التربيعية في التمثيل البياني المقابل:", fig: { a, h, k }, ...mc(set(op, k), [{ t: set(a > 0 ? ">" : "<", k), why: "القيمة " + N(k) + " نفسها ضمن المدى لأن الرأس نقطة على المنحنى" }, { t: set(a > 0 ? "≤" : "≥", k), why: a > 0 ? "المنحنى مفتوح لأعلى فقيمه أكبر من أو تساوي الرأس" : "المنحنى مفتوح لأسفل فقيمه أصغر من أو تساوي الرأس" }, { t: set(op, h), why: "استعملت الإحداثي السيني للرأس، والمدى يُؤخذ من الإحداثي الصادي" }],
      [`الرأس هو ${pt(h, k)}، والمنحنى مفتوح ${a > 0 ? "لأعلى فأصغر قيمة لـ ص هي " : "لأسفل فأكبر قيمة لـ ص هي "}${N(k)}.`, `إذن المدى = ${set(op, k)}`], "المدى يتعلق بقيم ص: انظر إلى الإحداثي الصادي للرأس واتجاه الفتحة") }; } },
  g_yint: { gen: () => { const p = intRootsVertex(); return p; }, mk: ({ a, h, k }) => { const yi = a * h * h + k; const R = rootsOf(a, h, k);
    return { q: "المقطع الصادي للتمثيل البياني المقابل:", fig: { a, h, k }, ...mc(N(yi), [{ t: N(-yi), why: "انتبه للإشارة: المقطع فوق محور السينات أم تحته؟" }, { t: N(k), why: "هذا الإحداثي الصادي للرأس" }, { t: R ? N(R[0]) : N(h), why: "هذا مقطع سيني (تقاطع مع محور السينات)" }, { t: N(yi + 1), why: "عدّ مربعات الشبكة بدقة" }, { t: N(yi - 1), why: "عدّ مربعات الشبكة بدقة" }, { t: N(yi + 2), why: "عدّ مربعات الشبكة بدقة" }],
      [`المقطع الصادي هو النقطة التي يقطع فيها المنحنى محور الصادات (عندما س = ٠).`, `المنحنى يقطع محور الصادات عند ص = ${N(yi)}`], "أين يقطع المنحنى محور الصادات (الخط الرأسي)؟") }; } },
  g_vertex: { gen: () => ({ a: pick([1, -1]), h: nz(-3, 3), k: nz(-4, 5) }), mk: ({ a, h, k }) => ({ q: "إحداثيا رأس القطع للتمثيل البياني:", fig: { a, h, k }, ...mc(pt(h, k), [{ t: pt(k, h), why: "بدّلت بين س و ص: الإحداثي السيني يُكتب أولاً" }, { t: pt(-h, k), why: "انتبه لإشارة الإحداثي السيني" }, { t: pt(h, -k), why: "انتبه لإشارة الإحداثي الصادي" }],
      [`الرأس هو ${a > 0 ? "أدنى" : "أعلى"} نقطة على المنحنى.`, `نقرأ موقعه: س = ${N(h)} ، ص = ${N(k)} ← الرأس ${pt(h, k)}`], "الرأس نقطة التحول في المنحنى؛ اقرأ س أولاً ثم ص") }) },
  g_axis: { gen: () => ({ a: pick([1, -1]), h: nz(-3, 3), k: nz(-4, 5) }), mk: ({ a, h, k }) => ({ q: "معادلة محور التماثل للتمثيل البياني:", fig: { a, h, k }, ...mc(`س = ${N(h)}`, [{ t: `س = ${N(-h)}`, why: "انتبه للإشارة" }, { t: `س = ${N(k)}`, why: "محور التماثل يمر بالإحداثي السيني للرأس لا الصادي" }, { t: `ص = ${N(k)}`, why: "محور التماثل خط رأسي معادلته س = ..." }],
      [`محور التماثل خط رأسي يمر برأس القطع.`, `الرأس ${pt(h, k)} ← محور التماثل: س = ${N(h)}`], "محور التماثل يقسم القطع نصفين متطابقين ويمر بالرأس") }) },
  disc: { gen: () => ({ s: pick([0, 1, -1]) }), mk: ({ s }) => { const W = { 0: "حل حقيقي وحيد", 1: "حلان حقيقيان", "-1": "لا يوجد حل حقيقي" }; const L = { 0: "تساوي صفراً", 1: "موجبة", "-1": "سالبة" };
    return { q: `إذا كانت قيمة المميز ${L[s]} فإن عدد الحلول الحقيقية للمعادلة التربيعية:`, ...mc(W[s], [{ t: W[s === 0 ? 1 : 0], why: "راجع قاعدة المميز" }, { t: W[s === -1 ? 1 : -1], why: "راجع قاعدة المميز" }, { t: "عدد لا نهائي", why: "المعادلة التربيعية لها حلان على الأكثر" }],
      ["المميز = ب² − ٤ أ ج", "موجب ← حلان حقيقيان • صفر ← حل وحيد • سالب ← لا يوجد حل حقيقي", `هنا المميز ${L[s]} ← ${W[s]}`], "تذكّر: موجب ٢ • صفر ١ • سالب ٠") }; } },
  open: { gen: () => ({ a: nz(-5, 5), b: nz(-6, 6), c: nz(-8, 8) }), mk: ({ a, b, c }) => { const R = a > 0 ? "مفتوح لأعلى وله قيمة صغرى" : "مفتوح لأسفل وله قيمة عظمى";
    return { q: `التمثيل البياني للدالة ${fx(a, b, c)} هو:`, ...mc(R, [{ t: a > 0 ? "مفتوح لأعلى وله قيمة عظمى" : "مفتوح لأسفل وله قيمة صغرى", why: "المفتوح لأعلى له قيمة صغرى، والمفتوح لأسفل له قيمة عظمى" }, { t: a > 0 ? "مفتوح لأسفل وله قيمة عظمى" : "مفتوح لأعلى وله قيمة صغرى", why: `الاتجاه تحدده إشارة معامل س² (أ = ${N(a)}) وليس الحد الأول المكتوب` }, { t: a > 0 ? "مفتوح لأسفل وله قيمة صغرى" : "مفتوح لأعلى وله قيمة عظمى", why: "الاتجاه والقيمة غير متوافقين" }],
      [`معامل س² هو أ = ${N(a)}`, a > 0 ? "أ موجب ← القطع مفتوح لأعلى ← له قيمة صغرى" : "أ سالب ← القطع مفتوح لأسفل ← له قيمة عظمى"], "انظر إلى إشارة معامل س² فقط") }; } },
  rect: { gen: () => ({ m: rnd(2, 4), w: rnd(3, 9) }), mk: ({ m, w }) => { const A = m * w * w;
    return { q: `إذا كان طول مستطيل يساوي ${["", "", "مثلي", "ثلاثة أمثال", "أربعة أمثال"][m]} عرضه ومساحته ${ar(A)} سم²، فما عرض المستطيل؟`, ...mc(`${ar(w)} سم`, [{ t: `${ar(m * w)} سم`, why: "هذا الطول وليس العرض" }, { t: `${ar(A / m)} سم`, why: "قسمت المساحة على العدد ولم تأخذ الجذر" }, { t: `${ar(w + 2)} سم`, why: "تحقق: الطول × العرض يجب أن يساوي المساحة" }],
      [`نفرض العرض = س ← الطول = ${ar(m)}س`, `المساحة: ${ar(m)}س × س = ${ar(A)} ← ${ar(m)}س² = ${ar(A)}`, `س² = ${ar(w * w)} ← س = ${ar(w)} (نرفض السالب لأنه طول)`], "اكتب الطول بدلالة العرض ثم كوّن معادلة المساحة") }; } },
  dval: { gen: () => { const a = nz(1, 4), b = nz(-12, 12); let c = nz(-10, 15); return { a, b, c, re: Math.random() < .3 ? 1 : 0 }; }, mk: ({ a, b, c, re }) => { const D = b * b - 4 * a * c; const eq = re ? `${poly(a, 0, c)} = ${poly(0, -b, 0)}` : `${poly(a, b, c)} = ٠`;
    return { q: `قيمة المميز للمعادلة: ${eq}`, ...mc(N(D), [{ t: N(b * b + 4 * a * c), why: "المميز ب² − ٤أج (بالطرح لا بالجمع)" }, { t: N(-D), why: "انتبه للإشارات عند التعويض" }, { t: N(b - 4 * a * c), why: "نسيت تربيع ب" }],
      [...(re ? [`نكتب المعادلة بالصورة القياسية أولاً: ${poly(a, b, c)} = ٠`] : []), `أ = ${N(a)} ، ب = ${N(b)} ، ج = ${N(c)}`, `المميز = ب² − ٤أج = (${N(b)})² − ٤ × ${N(a)} × ${N(c)}`, `= ${ar(b * b)} − (${N(4 * a * c)}) = ${N(D)}`], re ? "اكتب المعادلة بالصورة القياسية أ س² + ب س + ج = ٠ أولاً" : "المميز = ب² − ٤ أ ج") }; } },
  dcount: { gen: () => ({ a: nz(1, 3), b: nz(-12, 12), c: nz(-10, 20) }), mk: ({ a, b, c }) => { const D = b * b - 4 * a * c; const W = D > 0 ? "حلان" : D === 0 ? "حل وحيد" : "لا توجد حلول";
    return { q: `عدد الحلول الحقيقية للمعادلة: ${poly(a, b, c)} = ٠`, ...mc(W, ["حل وحيد", "حلان", "لا توجد حلول", "عدد لا نهائي"].filter(x => x !== W).map(t => ({ t, why: `احسب المميز: ${N(D)} ← ${D > 0 ? "موجب" : D === 0 ? "صفر" : "سالب"}` })),
      [`المميز = (${N(b)})² − ٤ × ${N(a)} × ${N(c)} = ${N(D)}`, D > 0 ? "المميز موجب ← حلان حقيقيان" : D === 0 ? "المميز صفر ← حل حقيقي وحيد" : "المميز سالب ← لا توجد حلول حقيقية"], "احسب المميز ثم حدّد إشارته") }; } },
  domain: { gen: () => ({ a: nz(-4, 4), b: nz(-6, 6), c: nz(-9, 9) }), mk: ({ a, b, c }) => ({ q: a === 1 && b === 0 && c === 0 ? "مجال الدالة التربيعية هو مجموعة الأعداد:" : `مجال الدالة ${fx(a, b, c)} هو مجموعة الأعداد:`, ...mc("الحقيقية", [{ t: "الكلية", why: "يمكن التعويض بأي عدد، لا الكليات فقط" }, { t: "الصحيحة", why: "يمكن التعويض بالكسور والجذور أيضاً" }, { t: "النسبية", why: "يمكن التعويض بالأعداد غير النسبية أيضاً" }],
      ["المجال هو قيم س التي يمكن التعويض بها في الدالة.", "الدالة التربيعية معرّفة لأي عدد حقيقي ← المجال = الأعداد الحقيقية"], "هل يوجد عدد لا يمكن تعويضه في كثيرة الحدود؟") }) },
  psq: { gen: () => ({ b: pick([-1, 1]) * pick([4, 6, 8, 10, 12, 14, 16, 20]) }), mk: ({ b }) => { const c = (b / 2) ** 2;
    return { q: `قيمة ج التي تجعل ثلاثية الحدود: س² ${b < 0 ? "−" : "+"} ${ar(Math.abs(b))}س + ج مربعاً كاملاً تساوي:`, ...mc(ar(c), [{ t: ar(Math.abs(b) / 2), why: "نصف معامل س فقط — يجب تربيعه" }, { t: ar(Math.abs(b)), why: "ج = (ب ÷ ٢)² وليس ب" }, { t: ar(b * b), why: "ربّعت ب دون قسمته على ٢" }],
      [`ج = (ب ÷ ٢)²`, `= (${N(b)} ÷ ٢)² = (${N(b / 2)})² = ${ar(c)}`], "خذ نصف معامل س ثم ربّعه"), num: c }; } },
  axisf: { gen: () => { const a = nz(-5, 5), h = nz(-3, 3); return { a, b: -2 * a * h, c: nz(-9, 9) }; }, mk: ({ a, b, c }) => { const h = -b / (2 * a);
    return { q: `إذا كانت ${fx(a, b, c)} فإن معادلة محور التماثل هي:`, ...mc(`س = ${N(h)}`, [{ t: `س = ${N(-h)}`, why: "محور التماثل س = −ب ÷ ٢أ (لا تنس السالب)" }, { t: `س = ${N(b / a)}`, why: "نسيت القسمة على ٢" }, { t: `س = ${N(-b)}`, why: "القانون س = −ب ÷ ٢أ" }],
      [`محور التماثل: س = −ب ÷ ٢أ`, `= −(${N(b)}) ÷ (٢ × ${N(a)}) = ${N(-b)} ÷ ${N(2 * a)} = ${N(h)}`], "استعمل القانون س = −ب ÷ ٢أ"), num: h }; } },
  consec: { gen: () => ({ n: pick([6, 8, 10, 12, 14, 16, 18]) }), mk: ({ n }) => { const P = n * (n + 2);
    return { q: `إذا كان حاصل ضرب عددين صحيحين موجبين زوجيين متتاليين ${ar(P)}، فإن حاصل جمعهما يساوي:`, ...mc(ar(2 * n + 2), [{ t: ar(2 * n), why: "العددان الزوجيان المتتاليان بينهما ٢" }, { t: ar(2 * n + 4), why: "تحقق بضرب العددين" }, { t: ar(n + 2), why: "هذا العدد الأكبر فقط وليس المجموع" }],
      [`نفرض العددين: س ، س + ٢`, `س(س + ٢) = ${ar(P)} ← س² + ٢س − ${ar(P)} = ٠`, `(س − ${ar(n)})(س + ${ar(n + 2)}) = ٠ ← س = ${ar(n)} (الموجب)`, `العددان ${ar(n)} و ${ar(n + 2)} ← المجموع ${ar(2 * n + 2)}`], "الزوجيان المتتاليان: س و س + ٢") }; } },
  // ── صواب وخطأ ──
  tf_open: { gen: () => ({ a: nz(-5, 5), b: nz(-6, 6), c: nz(-6, 6), up: pick([0, 1]) }), mk: ({ a, b, c, up }) => { const ok = (a > 0) === !!up; return { kind: "tf", q: `التمثيل البياني للدالة ${fx(a, b, c)} يكون مفتوحاً إلى ${up ? "أعلى" : "أسفل"}.`, ans: ok, steps: [`معامل س² = ${N(a)} ${a > 0 ? "موجب ← مفتوح لأعلى" : "سالب ← مفتوح لأسفل"}`, `العبارة ${ok ? "صحيحة" : "خاطئة"}`], hint: "إشارة معامل س²" }; } },
  tf_max: { gen: () => ({ a: nz(-4, 4), b: nz(-6, 6), c: nz(-8, 8), mx: pick([0, 1]) }), mk: ({ a, b, c, mx }) => { const ok = (a < 0) === !!mx; return { kind: "tf", q: `للدالة ص = ${poly(a, b, c)} قيمة ${mx ? "عظمى" : "صغرى"}.`, ans: ok, steps: [`معامل س² = ${N(a)} ← ${a > 0 ? "مفتوح لأعلى ← قيمة صغرى" : "مفتوح لأسفل ← قيمة عظمى"}`, `العبارة ${ok ? "صحيحة" : "خاطئة"}`], hint: "المفتوح لأعلى له صغرى، والمفتوح لأسفل له عظمى" }; } },
  tf_dval: { gen: () => { const r1 = nz(-6, 6), r2 = nz(-6, 6); const b = -(r1 + r2), c = r1 * r2; const D = b * b - 4 * c; return { b, c, v: pick([D, D, D + pick([-2, 1, 2])]) }; }, mk: ({ b, c, v }) => { const D = b * b - 4 * c; const ok = D === v; return { kind: "tf", q: `قيمة المميز للمعادلة ${poly(1, b, c)} = ٠ تساوي ${N(v)}.`, ans: ok, steps: [`المميز = (${N(b)})² − ٤ × ١ × ${N(c)} = ${N(D)}`, `العبارة ${ok ? "صحيحة" : "خاطئة"}`], hint: "احسب ب² − ٤أج" }; } },
  tf_fact: { gen: () => ({ i: rnd(0, 5) }), mk: ({ i }) => { const F = [["الدوال التربيعية هي دوال خطية.", 0, "الدالة التربيعية أكبر أس فيها ٢ وتمثيلها قطع مكافئ، فليست خطية."], ["المجال في الدالة التربيعية هو جميع الأعداد الحقيقية.", 1, "يمكن التعويض بأي عدد حقيقي في الدالة التربيعية."], ["إذا كان القطع المكافئ مفتوحاً إلى الأعلى فإن للدالة قيمة صغرى.", 1, "أدنى نقطة (الرأس) تمثل القيمة الصغرى."], ["إذا كان القطع المكافئ مفتوحاً إلى الأسفل فإن للدالة قيمة صغرى.", 0, "المفتوح لأسفل له قيمة عظمى."], ["محور التماثل خط أفقي يمر برأس القطع.", 0, "محور التماثل خط رأسي معادلته س = ثابت."], ["إذا كان المميز سالباً فلا توجد حلول حقيقية للمعادلة التربيعية.", 1, "المميز السالب ← المنحنى لا يقطع محور السينات."]][i];
    return { kind: "tf", q: F[0], ans: !!F[1], steps: [F[2], `العبارة ${F[1] ? "صحيحة" : "خاطئة"}`], hint: "راجع تعريفات الدالة التربيعية" }; } },
  // ── أكمل (إجابة رقمية) ──
  n_psq: { gen: () => T.psq.gen(), mk: p => { const m = T.psq.mk(p); return { kind: "num", q: m.q.replace("تساوي:", "هي: ج ="), ans: (p.b / 2) ** 2, steps: m.steps, hint: m.hint }; } },
  n_yint: { gen: () => ({ a: nz(-5, 5), b: nz(-8, 8), c: nz(-12, 12) }), mk: ({ a, b, c }) => ({ kind: "num", q: `المقطع الصادي للدالة ${fx(a, b, c)} هو:`, ans: c, steps: [`المقطع الصادي = قيمة الدالة عندما س = ٠`, `د(٠) = ${N(c)} (الحد الثابت ج)`], hint: "عوّض س = ٠" }) },
  n_min: { gen: () => { const a = nz(1, 3) * pick([1, -1]), h = nz(-3, 3), k = nz(-9, 9); return { a, b: -2 * a * h, c: a * h * h + k }; }, mk: ({ a, b, c }) => { const h = -b / (2 * a), k = a * h * h + b * h + c; return { kind: "num", q: `القيمة ${a > 0 ? "الصغرى" : "العظمى"} للدالة ${fx(a, b, c)} تساوي:`, ans: k, steps: [`الإحداثي السيني للرأس: س = −ب ÷ ٢أ = ${N(-b)} ÷ ${N(2 * a)} = ${N(h)}`, `نعوّض: د(${N(h)}) = ${N(a)}(${N(h)})² ${b < 0 ? "−" : "+"} ${ar(Math.abs(b))}(${N(h)}) ${c < 0 ? "−" : "+"} ${ar(Math.abs(c))} = ${N(k)}`, `القيمة ${a > 0 ? "الصغرى" : "العظمى"} = ${N(k)}`], hint: "أوجد الرأس ثم عوّض" }; } },
  n_rng: { gen: () => ({ k: nz(-9, 9), up: pick([0, 1]) }), mk: ({ k, up }) => ({ kind: "num", q: `إذا كان المدى = ${set(up ? "≥" : "≤", k)} فإن القيمة ${up ? "الصغرى" : "العظمى"} =`, ans: k, steps: [`المدى ${set(up ? "≥" : "≤", k)} يعني أن ${up ? "أصغر" : "أكبر"} قيمة لـ ص هي ${N(k)}`], hint: "الحد في المدى هو الإحداثي الصادي للرأس" }) },
  n_axis: { gen: () => T.axisf.gen(), mk: p => { const m = T.axisf.mk(p); return { kind: "num", q: `معادلة محور التماثل للدالة ${fx(p.a, p.b, p.c)} : س =`, ans: -p.b / (2 * p.a), steps: m.steps, hint: m.hint }; } },
  // ── أسئلة مقالية بإجابتين ──
  w_cs: { gen: () => { const r1 = nz(-6, 9), r2 = nz(-6, 9); const b = -(r1 + r2); if (b % 2) return T.w_cs.gen(); return { b, c: r1 * r2 }; }, mk: ({ b, c }) => { const h = -b / 2, rr = h * h - c, r = Math.sqrt(rr); return { kind: "num2", q: `بطريقة إكمال المربع حل المعادلة: ${poly(1, b, 0)} = ${N(-c)}`, ans: [h - r, h + r], steps: [`نضيف (ب ÷ ٢)² = (${N(b / 2)})² = ${ar(h * h)} للطرفين`, `${poly(1, b, h * h)} = ${N(-c)} + ${ar(h * h)} = ${N(rr)}`, `(س ${h > 0 ? "−" : "+"} ${ar(Math.abs(h))})² = ${ar(rr)}`, `س ${h > 0 ? "−" : "+"} ${ar(Math.abs(h))} = ± ${ar(r)}`, `س = ${N(h + r)} أو س = ${N(h - r)}`], hint: "أضف مربع نصف معامل س للطرفين" }; } },
  w_sq: { gen: () => ({ h: nz(-5, 5), r: rnd(2, 9) }), mk: ({ h, r }) => ({ kind: "num2", q: `حل المعادلة: (س ${h > 0 ? "−" : "+"} ${ar(Math.abs(h))})² = ${ar(r * r)}`, ans: [h - r, h + r], steps: [`نأخذ الجذر التربيعي للطرفين: س ${h > 0 ? "−" : "+"} ${ar(Math.abs(h))} = ± ${ar(r)}`, `س = ${N(h)} + ${ar(r)} = ${N(h + r)}`, `أو س = ${N(h)} − ${ar(r)} = ${N(h - r)}`], hint: "خذ الجذر التربيعي للطرفين ولا تنس ±" }) },
  w_qf: { gen: () => { const r1 = nz(-7, 7), r2 = nz(-7, 7); return { b: -(r1 + r2), c: r1 * r2 }; }, mk: ({ b, c }) => { const D = b * b - 4 * c, r = Math.sqrt(D); return { kind: "num2", q: `باستخدام القانون العام حل المعادلة: ${poly(1, b, c)} = ٠`, ans: [(-b - r) / 2, (-b + r) / 2], steps: [`أ = ١ ، ب = ${N(b)} ، ج = ${N(c)}`, `المميز = (${N(b)})² − ٤(١)(${N(c)}) = ${N(D)} ← √${ar(D)} = ${ar(r)}`, `س = (−ب ± √المميز) ÷ ٢أ = (${N(-b)} ± ${ar(r)}) ÷ ٢`, `س = ${N((-b + r) / 2)} أو س = ${N((-b - r) / 2)}`], hint: "س = (−ب ± √(ب² − ٤أج)) ÷ ٢أ" }; } },
  // ── مزاوجة (اختيار من العمود الثاني) ──
  s_min: { gen: () => ({ k: nz(2, 9) }), mk: ({ k }) => ({ kind: "num", q: `إذا كان المدى = ${set("≥", k)} فإن القيمة الصغرى =`, ans: k, steps: [`أصغر قيمة لـ ص في المدى هي ${N(k)}`], hint: "اقرأ الحد في المدى" }) },
};
T.st = { n: "سؤال من النموذج", gen: () => ({}), mk: p => p };
export const CX_T = T;

// ══════════ النماذج (نموذج جدة ١ — الدوال التربيعية) ══════════
const Q = (id, t, p, sec) => ({ id, t, p, sec });
export const CX_MODELS = [
  { id: "m3-ch8-j1", subj: "الرياضيات", grade: "الثالث المتوسط", unit: "الفصل الثامن: الدوال التربيعية", t: "النموذج الأول — محافظة جدة", src: "تجميعات الاختبارات المركزية", color: "#1d4ed8",
    secs: { 1: "السؤال الأول: اختر الإجابة الصحيحة", 2: "السؤال الثاني: المزاوجة", 3: "السؤال الثالث: صواب أو خطأ", 4: "السؤال الرابع: أكمل الفراغ", 5: "السؤال الخامس: حل المعادلات" },
    qs: [Q(1, "g_roots", { a: 1, h: 2, k: -1 }, 1), Q(2, "g_range", { a: 1, h: 2, k: -1 }, 1), Q(3, "g_yint", { a: 1, h: 2, k: -1 }, 1), Q(4, "g_vertex", { a: -1, h: -1, k: 5 }, 1), Q(5, "g_axis", { a: -1, h: -1, k: 5 }, 1), Q(6, "g_range", { a: -1, h: -1, k: 5 }, 1),
      Q(7, "disc", { s: 0 }, 1), Q(8, "open", { a: 2, b: -3, c: 1 }, 1), Q(9, "rect", { m: 3, w: 5 }, 1), Q(10, "dval", { a: 2, b: 11, c: 15 }, 1), Q(11, "dcount", { a: 1, b: 11, c: 18 }, 1), Q(12, "domain", { a: 1, b: 0, c: 0 }, 1),
      Q(13, "g_roots", { a: 1, h: 0, k: 2 }, 1), Q(14, "g_vertex", { a: -1, h: 1, k: 4 }, 1), Q(15, "disc", { s: 1 }, 1), Q(16, "psq", { b: 10 }, 1), Q(17, "open", { a: 3, b: 5, c: 7 }, 1), Q(18, "axisf", { a: -5, b: 10, c: -6 }, 1),
      Q(19, "g_vertex", { a: 1, h: 2, k: -1 }, 1), Q(20, "g_axis", { a: 1, h: 2, k: -1 }, 1), Q(21, "g_yint", { a: 1, h: 2, k: -1 }, 1), Q(22, "psq", { b: 8 }, 1), Q(23, "consec", { n: 14 }, 1), Q(24, "dval", { a: 2, b: -11, c: 15, re: 1 }, 1),
      Q(25, "s_min", { k: 9 }, 2), Q(26, "s_min", { k: 6 }, 2), Q(27, "n_yint", { a: 1, b: 6, c: 5 }, 2), Q(28, "n_axis", { a: 1, b: 4, c: 3 }, 2),
      Q(29, "tf_open", { a: -2, b: 4, c: -1, up: 0 }, 3), Q(30, "tf_max", { a: 1, b: -4, c: 6, mx: 1 }, 3), Q(31, "tf_dval", { b: 5, c: 6, v: 1 }, 3), Q(32, "tf_fact", { i: 0 }, 3), Q(33, "tf_fact", { i: 1 }, 3), Q(34, "tf_fact", { i: 2 }, 3), Q(35, "tf_open", { a: 2, b: 4, c: -1, up: 0 }, 3),
      Q(36, "n_psq", { b: -6 }, 4), Q(37, "n_yint", { a: 1, b: 7, c: 10 }, 4), Q(38, "n_yint", { a: 4, b: 5, c: -3 }, 4), Q(39, "n_psq", { b: -8 }, 4), Q(40, "n_min", { a: 2, b: -4, c: -1 }, 4), Q(41, "n_rng", { k: 9, up: 0 }, 4),
      Q(42, "w_cs", { b: -8, c: -9 }, 5), Q(43, "w_sq", { h: 1, r: 7 }, 5), Q(44, "w_qf", { b: 5, c: 6 }, 5)] },
  ...CX_SUBJ,
];
const QB_IMG = (import.meta.env.BASE_URL || "/") + "qb/";
const Pas = ({ M, sec }) => M.pas && M.pas[sec] ? <details open className="cx-card" style={{ background: "#fffbeb", borderColor: "#fde68a", direction: M.ltr ? "ltr" : "rtl", textAlign: M.ltr ? "left" : "right" }}><summary style={{ cursor: "pointer", fontWeight: 900, color: "#92400e", direction: "rtl", textAlign: "right" }}>📄 {M.ltr ? "نص القطعة (Reading passage)" : "نص القطعة"}</summary><div style={{ whiteSpace: "pre-line", lineHeight: 1.9, fontWeight: 600, marginTop: 6 }}>{M.pas[sec]}</div></details> : null;
const skOf = (M, q) => q.t === "st" ? String(M.secs[q.sec] || "").replace(/^[^—:]*[—:]\s*/, "").slice(0, 34) : null;
const build = (q, p) => { const m = T[q.t].mk(p || q.p); return { ...m, kind: m.kind || "mcq" }; };
// التحقق من الإجابة: 1 صحيح • 0 خطأ • -1 لم يُجب
const check = (B, v) => { if (v == null || v === "" || (Array.isArray(v) && v.every(x => x === "" || x == null))) return -1;
  if (B.kind === "mcq") return B.opts[v] && B.opts[v].ok ? 1 : 0; if (B.kind === "tf") return (v === 1) === B.ans ? 1 : 0;
  if (B.kind === "num") return Math.abs(toNum(v) - B.ans) < 1e-6 ? 1 : 0;
  if (B.kind === "num2") { const a = (v || []).map(toNum).sort((x, y) => x - y), b = [...B.ans].sort((x, y) => x - y); return a.length === 2 && a.every((x, i) => Math.abs(x - b[i]) < 1e-6) ? 1 : 0; } return 0; };
const ansText = B => B.kind === "mcq" ? B.opts.find(o => o.ok).t : B.kind === "tf" ? (B.ans ? "✔ صواب" : "✘ خطأ") : B.kind === "num" ? N(B.ans) : B.ans.map(N).join(" ، ");

const CSS = `.cx{direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#0f172a}.cx *{box-sizing:border-box}
.cx-pg{min-height:100vh;background:linear-gradient(175deg,#0b2545 0,#13315c 260px,#eef2f7 260.5px);padding:14px 10px 60px}.cx-w{max-width:860px;margin:0 auto;display:grid;gap:14px}
.cx-hero{color:#fff;border-radius:24px;padding:16px 18px;background:linear-gradient(150deg,rgba(255,255,255,.1),rgba(255,255,255,.02));border:1.5px solid rgba(201,162,39,.55)}
.cx-hero h1{font-size:28px;margin:6px 0;color:#fff}.cx-hero h1 em{font-style:normal;color:#f5d77a}
.cx-card{background:#fff;border-radius:20px;padding:14px;border:1px solid #e2e8f0;box-shadow:0 12px 28px -22px rgba(11,37,69,.7)}
.cx-btn{border:none;border-radius:13px;padding:10px 16px;font-family:inherit;font-weight:900;font-size:15px;cursor:pointer;background:linear-gradient(135deg,#fde68a,${GD});color:${NV}}.cx-btn.sec{background:#fff;border:1.5px solid #cbd5e1}.cx-btn.nv{background:${NV};color:#fff}.cx-btn:disabled{opacity:.5}
.cx-in{border:2px solid #cbd5e1;border-radius:12px;padding:10px 12px;font-family:inherit;font-size:17px;font-weight:900;outline:none;color:#0f172a;background:#fff;width:100%}.cx-in:focus{border-color:${GD}}
.cx-q{border-radius:18px;border:1.5px solid #e2e8f0;padding:12px;background:#fff;display:grid;gap:10px;scroll-margin-top:70px}
.cx-q.ok{border-color:#22c55e;background:#f0fdf4}.cx-q.no{border-color:#ef4444;background:#fff7f7}.cx-q.sk{border-color:#f59e0b;background:#fffbeb}
.cx-qn{width:32px;height:32px;border-radius:10px;background:${NV};color:#f5d77a;display:grid;place-items:center;font-weight:900;flex:none}
.cx-qt{font-weight:900;font-size:16px;line-height:1.9;color:#0f172a;unicode-bidi:plaintext}
.cx-op{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px}
.cx-op button{display:flex;gap:8px;align-items:center;text-align:right;border:2px solid #e2e8f0;border-radius:13px;padding:9px 10px;background:#fff;font-family:inherit;font-weight:800;font-size:15px;cursor:pointer;color:#1e293b;unicode-bidi:plaintext}
.cx-op button i{font-style:normal;width:26px;height:26px;border-radius:8px;background:#eef2f7;display:grid;place-items:center;font-weight:900;flex:none}
.cx-op button.sel{border-color:#1d4ed8;background:#eff6ff}.cx-op button.sel i{background:#1d4ed8;color:#fff}
.cx-op button.right{border-color:#16a34a;background:#dcfce7}.cx-op button.right i{background:#16a34a;color:#fff}.cx-op button.wrong{border-color:#dc2626;background:#fee2e2}.cx-op button.wrong i{background:#dc2626;color:#fff}
.cx-ex{border-radius:14px;padding:10px 12px;background:#f8fafc;border:1px dashed #94a3b8;display:grid;gap:4px;font-weight:800;font-size:14.5px;line-height:1.9}
.cx-ex .why{color:#b91c1c}.cx-ex ol{margin:0;padding-right:20px}
.cx-sec{font-weight:900;color:#fff;background:linear-gradient(135deg,${NV},#1e4b8f);border-radius:14px;padding:9px 14px;font-size:16px}
.cx-bar{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.96);backdrop-filter:blur(6px);border-radius:16px;padding:8px 12px;display:flex;gap:10px;align-items:center;box-shadow:0 8px 20px -14px rgba(0,0,0,.4)}
.cx-prog{flex:1;height:9px;border-radius:9px;background:#e2e8f0;overflow:hidden}.cx-prog i{display:block;height:100%;background:linear-gradient(90deg,${GD},#16a34a)}
.cx-ring{width:120px;height:120px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--c) calc(var(--p)*1%),#e2e8f0 0)}.cx-ring div{width:96px;height:96px;border-radius:50%;background:#fff;display:grid;place-items:center;font-weight:900;font-size:26px;color:var(--c)}
.cx-var{border:2px solid #7c3aed;border-radius:16px;padding:10px;background:#faf5ff;display:grid;gap:8px}
@keyframes cxIn{from{opacity:0;transform:translateY(8px)}}.cx-q,.cx-card{animation:cxIn .3s both}`;

// ── بطاقة سؤال واحدة ──
function QCard({ n, B, v, setV, show, mode, onVar, onCheck }) {
  const st = show ? check(B, v) : null; const cls = st === 1 ? "ok" : st === 0 ? "no" : st === -1 ? "sk" : "";
  const sel = B.kind === "mcq" ? v : null; const wrongWhy = show && B.kind === "mcq" && v != null && !B.opts[v]?.ok ? B.opts[v].why : null;
  return <div className={`cx-q ${cls}`} id={"cxq-" + n}>
    <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}><span className="cx-qn">{ar(n)}</span><div className="cx-qt" style={{ flex: 1, whiteSpace: "pre-line", ...(B.ltr ? { direction: "ltr", textAlign: "left" } : null) }}>{B.q}</div>{show && <b style={{ fontSize: 22 }}>{st === 1 ? "✅" : st === 0 ? "❌" : "⚠️"}</b>}</div>
    {B.fig && <div style={{ display: "flex", justifyContent: "center" }}><Parab {...B.fig} /></div>}
    {B.img && <div style={{ display: "flex", justifyContent: "center" }}><img loading="lazy" src={QB_IMG + B.img} alt="شكل السؤال" style={{ maxWidth: "min(100%,480px)", maxHeight: 260, borderRadius: 12, border: "1px solid #e2e8f0", background: "#fff" }} /></div>}
    {B.kind === "mcq" && <div className="cx-op">{B.opts.map((o, i) => { const c = show ? (o.ok ? "right" : i === sel ? "wrong" : "") : (i === sel ? "sel" : ""); return <button key={i} className={c} disabled={show} onClick={() => setV(i)}><i>{B.ltr ? "abcdefgh"[i] : LETTERS[i]}</i><span style={B.ltr ? { direction: "ltr", textAlign: "left", flex: 1 } : null}>{o.img ? <img loading="lazy" src={QB_IMG + o.img} alt="" style={{ maxWidth: "100%", maxHeight: 90, display: "block" }} /> : o.t}</span></button>; })}</div>}
    {B.kind === "tf" && <div className="cx-op" style={{ gridTemplateColumns: "1fr 1fr" }}>{[[1, "✔ صواب"], [0, "✘ خطأ"]].map(([x, l]) => { const ok = (x === 1) === B.ans; const c = show ? (ok ? "right" : v === x ? "wrong" : "") : (v === x ? "sel" : ""); return <button key={x} className={c} disabled={show} onClick={() => setV(x)}><span style={{ flex: 1, textAlign: "center" }}>{l}</span></button>; })}</div>}
    {B.kind === "num" && <input className="cx-in" style={{ maxWidth: 220 }} inputMode="decimal" disabled={show} value={v ?? ""} placeholder="اكتب الإجابة" onChange={e => setV(e.target.value)} />}
    {B.kind === "num2" && <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b>س =</b><input className="cx-in" style={{ width: 110 }} inputMode="decimal" disabled={show} value={(v || [])[0] ?? ""} onChange={e => setV([e.target.value, (v || [])[1] ?? ""])} /><b>أو س =</b><input className="cx-in" style={{ width: 110 }} inputMode="decimal" disabled={show} value={(v || [])[1] ?? ""} onChange={e => setV([(v || [])[0] ?? "", e.target.value])} /></div>}
    {!show && mode !== "staff" && B.hint && v == null && <details><summary style={{ cursor: "pointer", fontWeight: 800, color: "#7c3aed", fontSize: 13.5 }}>💡 تلميح</summary><div style={{ fontWeight: 800, color: "#6d28d9", fontSize: 14, marginTop: 4 }}>{B.hint}</div></details>}
    {!show && onCheck && (B.kind === "num" || B.kind === "num2") && v != null && (Array.isArray(v) ? v.some(x => x !== "") : v !== "") && <button className="cx-btn nv" style={{ justifySelf: "start", fontSize: 14 }} onClick={onCheck}>✔ تحقّق من إجابتي</button>}
    {show && <div className="cx-ex">
      {st === 1 && <div style={{ color: "#15803d", fontSize: 16 }}>✅ إجابة صحيحة — أحسنت! وإليك التعليل:</div>}
      {st !== 1 && <div>{st === -1 ? "⚠️ لم تُجب عن هذا السؤال." : "❌ إجابتك غير صحيحة."} الإجابة الصحيحة: <b style={{ color: "#15803d" }}>{ansText(B)}</b></div>}
      {wrongWhy && <div className="why">📍 موضع الخطأ: {wrongWhy}</div>}
      {st === 0 && B.kind !== "mcq" && <div className="why">📍 إجابتك: {Array.isArray(v) ? v.join(" ، ") : B.kind === "tf" ? (v === 1 ? "صواب" : "خطأ") : v} — راجع الخطوات</div>}
      <div style={{ color: "#0b2545" }}>🧮 {st === 1 ? "لماذا هي صحيحة:" : "الحل خطوة بخطوة:"}</div><ol style={B.ltr ? { direction: "ltr", textAlign: "left" } : null}>{B.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
      {B.ar && <div style={{ background: "#ecfeff", border: "1.5px solid #a5f3fc", borderRadius: 14, padding: "8px 12px", color: "#0e4f5c", fontWeight: 800, lineHeight: 1.9 }}>💬 بالعربي:<div style={{ fontWeight: 700 }}>{B.ar.map((s, i) => <div key={i}>• {s}</div>)}</div></div>}
      {B.xf && <div style={{ display: "flex", justifyContent: "center" }}><img loading="lazy" src={QB_IMG + B.xf} alt="رسم توضيحي" style={{ maxWidth: "min(100%,520px)", borderRadius: 14, border: "1px solid #e2e8f0", background: "#fff" }} /></div>}
      {onVar && <button className="cx-btn" style={{ justifySelf: "start", background: "linear-gradient(135deg,#c4b5fd,#7c3aed)", color: "#fff", fontSize: 14 }} onClick={onVar}>🔁 جرّب سؤالاً مشابهاً بأرقام جديدة</button>}
    </div>}
  </div>;
}

// ── سؤال مشابه (علاج) ──
function VarQ({ q, onDone }) {
  const [p, setP] = useState(() => T[q.t].gen()); const B = useMemo(() => build(q, p), [p]); const [v, setV] = useState(null); const [sh, setSh] = useState(false); const [tries, setTries] = useState(0);
  const st = sh ? check(B, v) : null;
  return <div className="cx-var"><b style={{ color: "#6d28d9" }}>🔁 سؤال مشابه — نفس الفكرة بأرقام جديدة {tries ? `(المحاولة ${ar(tries + 1)})` : ""}</b>
    <QCard n={"↻"} B={B} v={v} setV={setV} show={sh} mode="stu" />
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{!sh ? <button className="cx-btn nv" disabled={v == null} onClick={() => { setSh(true); onDone && onDone(check(B, v)); }}>تحقّق</button>
      : st === 1 ? <b style={{ color: "#15803d", fontSize: 16, alignSelf: "center" }}>🌟 ممتاز! أتقنت هذه المهارة</b> : null}
      {sh && <button className="cx-btn sec" onClick={() => { setP(T[q.t].gen()); setV(null); setSh(false); setTries(t => t + 1); }}>{st === 1 ? "سؤال آخر للتثبيت" : "سؤال مشابه آخر"}</button>}</div></div>;
}

// ══════════ صفحة الطالب ══════════

// ══════════ 📊 إحصاءات التدرّب على الاختبارات المركزية (للطالب وللإدارة) ══════════
const CXS_CSS = `
.cxs-hero{position:relative;overflow:hidden;border-radius:24px;padding:20px;color:#fff;background:radial-gradient(70% 120% at 100% 0%,#3b82f6aa,transparent 60%),radial-gradient(60% 100% at 0% 100%,#14b8a666,transparent 60%),linear-gradient(135deg,#0b2545,#13315c 55%,#1e4b8f);box-shadow:0 22px 44px -28px #0b2545}
.cxs-hero h2{margin:0;font-size:21px;font-weight:900;line-height:1.5}.cxs-hero p{margin:6px 0 0;color:#dbe4f3;font-weight:700;font-size:14px;line-height:1.9}
.cxs-goals{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:14px}
.cxs-goals div{background:#ffffff14;border:1px solid #ffffff26;border-radius:16px;padding:10px;text-align:center;font-size:12.5px;font-weight:800;line-height:1.6}.cxs-goals b{display:block;font-size:22px}
.cxs-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;margin-top:14px;counter-reset:s}
.cxs-steps div{position:relative;text-align:center;padding:0 4px;font-size:12px;font-weight:800;color:#e2e8f0;line-height:1.6}
.cxs-steps div:before{counter-increment:s;content:counter(s);display:grid;place-items:center;width:34px;height:34px;margin:0 auto 6px;border-radius:50%;background:linear-gradient(135deg,#fde68a,#c9a227);color:#0b2545;font-weight:900;font-size:15px;position:relative;z-index:1}
.cxs-steps div:after{content:"";position:absolute;top:16px;right:50%;width:100%;height:2px;background:#ffffff33}.cxs-steps div:first-child:after{display:none}
.cxs-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.cxs-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}@media(max-width:820px){.cxs-g3{grid-template-columns:minmax(0,1fr)}}
.cxs-c{background:#fff;border:1px solid #e6edf5;border-radius:20px;padding:16px;box-shadow:0 12px 26px -22px #0b2545;min-width:0}
.cxs-c h3{margin:0 0 12px;font-size:15.5px;font-weight:900;color:#0b2545;display:flex;gap:8px;align-items:center}.cxs-c h3 small{margin-inline-start:auto;color:#94a3b8;font-size:11.5px;font-weight:700}
.cxs-me{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center}
.cxs-k{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.cxs-k div{background:#f8fafc;border-radius:14px;padding:8px;text-align:center}.cxs-k b{display:block;font-size:20px;font-weight:900;color:#0b2545}.cxs-k small{font-size:11.5px;font-weight:800;color:#64748b}
.cxs-bar{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,2fr) 56px;gap:10px;align-items:center;font-size:13px;font-weight:800;margin-bottom:9px}
.cxs-trk{height:12px;border-radius:99px;background:#eef2f7;overflow:hidden;display:flex;flex-direction:row-reverse}.cxs-trk i{display:block;height:100%}
.cxs-tag{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:900}
@media(max-width:720px){.cxs-goals{grid-template-columns:repeat(2,minmax(0,1fr))}.cxs-steps{grid-template-columns:minmax(0,1fr);gap:8px}.cxs-steps div{display:flex;gap:8px;align-items:center;text-align:right}.cxs-steps div:before{margin:0;flex:none}.cxs-steps div:after{display:none}.cxs-g2{grid-template-columns:minmax(0,1fr)}.cxs-me{grid-template-columns:minmax(0,1fr);justify-items:center}}
`;
const cxCol = p => p >= 90 ? "#15803d" : p >= 75 ? "#2563eb" : p >= 50 ? "#d97706" : "#dc2626";
const cxLvl = p => p >= 90 ? "متميز 🌟" : p >= 75 ? "متقدم 👏" : p >= 50 ? "متوسط 💪" : "يحتاج دعماً 📚";
function CxRing({ v, size = 118, sub }) { const sw = 12, R = (size - sw) / 2, C = 2 * Math.PI * R, p = Math.max(0, Math.min(100, v || 0)), c = cxCol(p);
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flex: "none" }}><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="#eef2f7" strokeWidth={sw} /><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${C * p / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} /><text x="50%" y="50%" textAnchor="middle" fontSize={size * .22} fontWeight="900" fill="#0b2545">{ar(Math.round(p))}٪</text><text x="50%" y="67%" textAnchor="middle" fontSize="11" fontWeight="800" fill="#64748b">{sub}</text></svg>; }
// تحميل كل النتائج وطلاب الثالث متوسط (مرة كل ١٠ دقائق)
let _cxS = null;
async function cxStats(api, force) {
  if (!force && _cxS && Date.now() - _cxS.t < 6e5) return _cxS.v;
  const [R, ros] = await Promise.all([api.maGet(RES).catch(() => null), api.maGet("school-mroster").catch(() => null)]);
  const roster = []; Object.entries(obj(ros)).filter(([k]) => /^3-/.test(k)).forEach(([ck, r]) => (Array.isArray(r && r.students) ? r.students : Object.values(obj(r && r.students))).forEach(s => s && s.name && roster.push({ sid: String(s.id), name: s.name, ck })));
  const S = {}; const valid = new Set(CX_MODELS.map(m => m.id)); const subjOf = Object.fromEntries(CX_MODELS.map(m => [m.id, m.subj]));
  Object.entries(obj(R)).forEach(([mid, byS]) => { if (!valid.has(mid)) return; Object.entries(obj(byS)).forEach(([sid, x]) => { if (!x || !x.of) return; const o = S[sid] = S[sid] || { sid, n: x.n, ck: x.ck, m: {}, last: 0 }; o.m[mid] = { p: x.sc / x.of * 100, at: x.at || 0, sj: subjOf[mid] }; if ((x.at || 0) > o.last) o.last = x.at || 0; }); });
  Object.values(S).forEach(o => { const L = Object.values(o.m); o.cnt = L.length; o.avg = L.reduce((a, x) => a + x.p, 0) / L.length; o.sj = {}; L.forEach(x => { const q = o.sj[x.sj] = o.sj[x.sj] || { t: 0, n: 0 }; q.t += x.p; q.n++; }); });
  const v = { S, roster, t: Date.now() }; _cxS = { t: Date.now(), v }; return v;
}
const CXS_SJ = [...new Set(CX_MODELS.map(m => m.subj))];
function CxGuide({ open, setOpen }) {
  return <div className="cxs-hero"><div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}><div style={{ flex: 1, minWidth: 0 }}><h2>🎯 صفحتك للاستعداد للاختبارات المركزية — ثالث متوسط</h2><p>هنا نماذج الاختبارات المركزية في <b style={{ color: "#fde68a" }}>الرياضيات والعلوم واللغة الإنجليزية</b> بأسئلتها الحقيقية. تحلّ وتُصحَّح فوراً، وتفهم سبب خطئك، ثم تتدرب على سؤال مشابه حتى تتقن المهارة.</p></div><button className="cx-btn" style={{ background: "#ffffff1f", color: "#fff", border: "1px solid #ffffff40", padding: "6px 12px", fontSize: 13, flex: "none" }} onClick={() => setOpen(!open)}>{open ? "▲ إخفاء الشرح" : "▼ كيف أستخدمها؟"}</button></div>
    {open && <><div className="cxs-goals">{[["🎯", "التعرّف على شكل الاختبار المركزي وأسئلته"], ["⚡", "تصحيح فوري مع الشرح خطوة بخطوة"], ["🔁", "علاج الخطأ بسؤال مشابه بأرقام جديدة"], ["📈", "تقرير بمستواك ومهاراتك وما تحتاجه"]].map(([i, t]) => <div key={t}><b>{i}</b>{t}</div>)}</div>
      <div style={{ fontWeight: 900, marginTop: 16, color: "#fde68a" }}>📘 خطوات الاستخدام</div>
      <div className="cxs-steps">{["ادخل برقم هويتك", "اختر المادة ثم النموذج", "أجب عن الأسئلة — يظهر الصح والخطأ فوراً", "اضغط «تسليم وتصحيح» لترى درجتك", "راجع أخطاءك وحلّ السؤال المشابه، ثم أعد النموذج"].map(t => <div key={t}>{t}</div>)}</div>
      <div style={{ marginTop: 12, fontSize: 12.5, fontWeight: 800, color: "#cbd5e1" }}>💡 نصيحة: حلّ نموذجاً واحداً على الأقل في كل مادة أسبوعياً، وهدفك ٨٠٪ فأكثر في كل نموذج.</div></>}
  </div>;
}
// اسم المهارة لكل سؤال: الرياضيات حسب نوع السؤال، العلوم حسب الوحدة، الإنجليزي حسب القسم
const CX_MSK = { g_roots: "الحلول من التمثيل البياني", g_range: "المدى", g_yint: "المقطع الصادي", g_vertex: "رأس القطع", g_axis: "محور التماثل", disc: "المميز", dval: "المميز", dcount: "عدد الحلول", open: "اتجاه الفتحة", psq: "المربع الكامل", n_psq: "المربع الكامل", axisf: "محور التماثل", w_cs: "إكمال المربع", w_qf: "القانون العام", n_min: "القيمة الصغرى/العظمى", s_min: "القيمة الصغرى/العظمى", n_yint: "المقطع الصادي", n_axis: "محور التماثل", n_rng: "المدى", rect: "تطبيقات الدوال التربيعية", consec: "تطبيقات الدوال التربيعية", domain: "المجال", w_sq: "حل المعادلات بالجذر التربيعي" };
const cxSkill = (M, q) => { if (M.subj === "الرياضيات") return CX_MSK[q.t] || (q.t.startsWith("tf_") ? "صواب وخطأ في الدوال التربيعية" : "الدوال التربيعية"); if (M.subj === "العلوم") return M.unit; const t = String((M.secs || {})[q.sec] || ""); return /Compreh|Reading/i.test(t) ? "الفهم القرائي (Reading)" : /Grammar/i.test(t) ? "القواعد (Grammar)" : /Vocab/i.test(t) ? "المفردات (Vocabulary)" : /Orthog|spell/i.test(t) ? "الإملاء (Spelling)" : "مهارات متنوعة"; };
const CX_SUBJ_IC = { "الرياضيات": "📐", "العلوم": "🔬", "الإنجليزي": "🔤" };
const cxMN = m => m.subj === "الإنجليزي" ? String(m.unit || m.t).replace(/\s*•.*$/, "") : m.t; const cxNM = n => n === 1 ? "نموذج واحد" : n === 2 ? "نموذجان" : n <= 10 ? `${ar(n)} نماذج` : `${ar(n)} نموذجاً`;
const cxDays = d => { if (!d) return null; const t = new Date(d + "T00:00:00").getTime(); if (!t) return null; return Math.ceil((t - Date.now()) / 864e5); };
function CxMyLevel({ api, me }) {
  const [R, setR] = useState(null); const [cfg, setCfg] = useState({});
  useEffect(() => { let on = true; setR(null); Promise.all(CX_MODELS.map(m => api.maGet(`${RES}/${m.id}/${me.sid}`).catch(() => null))).then(L => { if (!on) return; const o = {}; L.forEach((x, k) => { if (x && x.of) o[CX_MODELS[k].id] = x; }); setR(o); }); api.maGet("school-cx-cfg").then(c => on && setCfg(obj(c))).catch(() => {}); return () => { on = false; }; }, [me && me.sid]);
  if (!R) return <div className="cx-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ إعداد تقريرك…</div>;
  const done = CX_MODELS.filter(m => R[m.id]); const pct = m => R[m.id].sc / R[m.id].of * 100;
  const avg = done.length ? done.reduce((a, m) => a + pct(m), 0) / done.length : null;
  let ok = 0, ans = 0; const SK = {};
  done.forEach(m => { const A = obj(R[m.id].a); m.qs.forEach(q => { const v = A[q.id]; if (v == null) return; const k = m.subj + "|" + cxSkill(m, q); const o = SK[k] = SK[k] || { sj: m.subj, n: cxSkill(m, q), t: 0, c: 0 }; o.t++; if (v === 1) { o.c++; ok++; } if (v !== -1) ans++; }); });
  const skills = Object.values(SK).filter(o => o.t >= 2).map(o => ({ ...o, p: o.c / o.t * 100 }));
  const weak = skills.filter(o => o.p < 70).sort((a, b) => a.p - b.p).slice(0, 6), strong = skills.filter(o => o.p >= 85).sort((a, b) => b.p - a.p).slice(0, 4);
  const SJ = CXS_SJ.map(sj => { const all = CX_MODELS.filter(m => m.subj === sj), d = all.filter(m => R[m.id]); const av = d.length ? d.reduce((a, m) => a + pct(m), 0) / d.length : null; return { sj, all, d, av, left: all.filter(m => !R[m.id]), redo: d.filter(m => pct(m) < 80).sort((a, b) => pct(a) - pct(b)), days: cxDays(obj(cfg.date)[sj]) }; });
  const plan = []; SJ.forEach(x => { if (!x.d.length) plan.push(["🚀", `ابدأ في ${x.sj}: لم تحلّ أي نموذج بعد — ابدأ بـ«${cxMN(x.all[0])}».`, "#dc2626"]); else if (x.av < 60) plan.push(["⚠️", `${x.sj} تحتاج تركيزاً (${ar(Math.round(x.av))}٪): راجع الأخطاء في «${cxMN(x.redo[0])}» وحلّ الأسئلة المشابهة ثم أعده.`, "#ea580c"]); else if (x.redo.length) plan.push(["🔁", `أعد «${cxMN(x.redo[0])}» في ${x.sj} (${ar(Math.round(pct(x.redo[0])))}٪) حتى تتجاوز ٨٠٪.`, "#ca8a04"]); if (x.left.length && x.d.length) plan.push(["📘", `بقي لك ${cxNM(x.left.length)} في ${x.sj} — حلّ نموذجاً واحداً على الأقل هذا الأسبوع.`, "#2563eb"]); });
  weak.slice(0, 2).forEach(w => plan.push(["🎯", `تدرّب على مهارة «${w.n}» (${w.sj}) — نسبتك فيها ${ar(Math.round(w.p))}٪، راجع شرح الأسئلة التي أخطأت فيها.`, "#7c3aed"]));
  if (avg != null && avg >= 85 && !SJ.some(x => x.left.length)) plan.push(["🏆", "أداء ممتاز! حافظ عليه بإعادة النماذج قبل الاختبار بأسبوع.", "#15803d"]);
  const totalLeft = SJ.reduce((a, x) => a + x.left.length, 0);
  const Bar = ({ v, c }) => <div className="cxs-trk"><i style={{ width: `${v || 0}%`, background: c || (v == null ? "transparent" : cxCol(v)), borderRadius: 99 }} /></div>;
  return <div style={{ display: "grid", gap: 12 }}><style>{CXS_CSS}</style>
    <div className="cxs-c"><h3>📊 تقريري الشخصي<small>خاص بك وحدك</small></h3>
      {!done.length ? <div style={{ textAlign: "center", padding: "10px 0 4px", fontWeight: 800, color: "#64748b", lineHeight: 2 }}>لم تبدأ التدريب بعد 👀<br /><span style={{ color: "#2563eb" }}>اختر مادة ونموذجاً بالأسفل وابدأ الآن — تقريرك يظهر هنا بعد أول نموذج.</span></div>
        : <div className="cxs-me"><CxRing v={avg} sub={cxLvl(avg)} /><div style={{ display: "grid", gap: 10, width: "100%" }}><div className="cxs-k" style={{ gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}><div><b>{ar(done.length)}<small style={{ fontSize: 12 }}>/{ar(CX_MODELS.length)}</small></b><small>نماذج حللتها</small></div><div><b style={{ color: cxCol(avg) }}>{ar(Math.round(avg))}٪</b><small>متوسطك</small></div><div><b style={{ color: "#15803d" }}>{ar(ok)}<small style={{ fontSize: 12 }}>/{ar(ans)}</small></b><small>إجابات صحيحة</small></div><div><b style={{ color: totalLeft ? "#dc2626" : "#15803d" }}>{ar(totalLeft)}</b><small>نماذج متبقية</small></div></div>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: "#334155", lineHeight: 1.9, background: "#f8fafc", borderRadius: 14, padding: "8px 12px" }}>{avg >= 90 ? "🌟 مستواك متميز — أنت جاهز، حافظ على تدريبك المنتظم." : avg >= 75 ? "👏 مستواك متقدم — بقي القليل: عالج المهارات الضعيفة لتصل إلى التميز." : avg >= 50 ? "💪 مستواك متوسط — التدريب المنتظم على المهارات المحددة بالأسفل سيرفع درجتك بوضوح." : "📚 تحتاج دعماً — ابدأ بمراجعة الشرح لكل سؤال أخطأت فيه، وأعد النماذج حتى تتجاوز ٨٠٪."}</div></div></div>}
    </div>
    <div className="cxs-g3">{SJ.map(x => <div key={x.sj} className="cxs-c" style={{ display: "grid", gap: 8, alignContent: "start" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 22 }}>{CX_SUBJ_IC[x.sj] || "📘"}</span><b style={{ fontSize: 16, color: NV, flex: 1 }}>{x.sj}</b><b style={{ fontSize: 20, color: x.av == null ? "#94a3b8" : cxCol(x.av) }}>{x.av == null ? "—" : ar(Math.round(x.av)) + "٪"}</b></div>
      <Bar v={x.all.length ? x.d.length / x.all.length * 100 : 0} c="linear-gradient(270deg,#0e7490,#22d3ee)" />
      <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>حللت {ar(x.d.length)} من {ar(x.all.length)} {x.all.length > 2 ? "نماذج" : "نموذج"}{x.av != null ? ` • ${cxLvl(x.av)}` : ""}</div>
      {x.days != null && <div className="cxs-tag" style={{ background: x.days <= 7 ? "#fee2e2" : "#fef3c7", color: x.days <= 7 ? "#b91c1c" : "#92400e", justifySelf: "start" }}>⏳ {x.days > 0 ? `بقي ${ar(x.days)} ${x.days > 10 ? "يوماً" : "أيام"} على الاختبار` : x.days === 0 ? "الاختبار اليوم — بالتوفيق!" : "انتهى الاختبار"}</div>}
      {x.left.length > 0 && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#b91c1c", lineHeight: 1.8 }}>📌 المتبقي: {x.left.slice(0, 3).map(cxMN).join("، ")}{x.left.length > 3 ? ` و${ar(x.left.length - 3)} غيرها` : ""}</div>}
      {!x.left.length && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#15803d" }}>✅ أنهيت كل نماذج المادة</div>}
    </div>)}</div>
    {done.length > 0 && <div className="cxs-g2">
      <div className="cxs-c"><h3>🎯 مهارات تحتاج تدريباً</h3>{weak.length ? weak.map(w => <div key={w.sj + w.n} className="cxs-bar" style={{ gridTemplateColumns: "minmax(0,1.6fr) minmax(0,1fr) 52px" }}><span style={{ fontSize: 12.5 }}>{w.n} <small style={{ color: "#94a3b8" }}>• {w.sj}</small></span><Bar v={w.p} /><b style={{ textAlign: "center", color: cxCol(w.p) }}>{ar(Math.round(w.p))}٪</b></div>) : <div style={{ fontWeight: 800, color: "#15803d", fontSize: 13.5 }}>👏 لا توجد مهارة ضعيفة فيما تدرّبت عليه — واصل!</div>}</div>
      <div className="cxs-c"><h3>💪 نقاط قوتك</h3>{strong.length ? strong.map(w => <div key={w.sj + w.n} className="cxs-bar" style={{ gridTemplateColumns: "minmax(0,1.6fr) minmax(0,1fr) 52px" }}><span style={{ fontSize: 12.5 }}>{w.n} <small style={{ color: "#94a3b8" }}>• {w.sj}</small></span><Bar v={w.p} /><b style={{ textAlign: "center", color: cxCol(w.p) }}>{ar(Math.round(w.p))}٪</b></div>) : <div style={{ fontWeight: 800, color: "#64748b", fontSize: 13.5 }}>تظهر هنا المهارات التي تتقنها (٨٥٪ فأكثر) بعد مزيد من التدريب.</div>}</div>
    </div>}
    <div className="cxs-c" style={{ background: "linear-gradient(135deg,#fffbeb,#fff)", border: "2px solid #fde68a" }}><h3>📋 ماذا تفعل الآن؟<small>خطتك المقترحة</small></h3>
      <div style={{ display: "grid", gap: 8 }}>{plan.slice(0, 7).map(([ic, t, c], k) => <div key={k} style={{ display: "flex", gap: 10, alignItems: "flex-start", background: "#fff", borderRadius: 14, padding: "9px 12px", borderInlineStart: `4px solid ${c}`, fontSize: 13.5, fontWeight: 800, color: "#1e293b", lineHeight: 1.8 }}><span style={{ fontSize: 18 }}>{ic}</span><span>{t}</span></div>)}
        <div style={{ fontSize: 12.5, fontWeight: 800, color: "#92400e" }}>💡 هدفك: ٨٠٪ فأكثر في كل نموذج — راجع شرح كل خطأ، وحلّ السؤال المشابه، ثم أعد النموذج.</div></div></div>
  </div>;
}
function CxPart({ api }) {
  const [D, setD] = useState(null); const [ck, setCk] = useState(""); const [f, setF] = useState("all");
  const ld = force => { setD(null); cxStats(api, force).then(setD).catch(() => setD({ S: {}, roster: [] })); }; useEffect(() => ld(true), []);
  if (!D) return <div className="cx-card" style={{ textAlign: "center" }}>⏳</div>;
  const rows = D.roster.map(r => { const o = D.S[r.sid]; return { ...r, o }; }); const cks = [...new Set(rows.map(r => r.ck))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const L = rows.filter(r => (!ck || r.ck === ck) && (f === "all" || (f === "no" ? !r.o : f === "low" ? r.o && r.o.avg < 50 : !!r.o))).sort((a, b) => (b.o ? b.o.avg : -1) - (a.o ? a.o.avg : -1) || a.name.localeCompare(b.name, "ar"));
  const d = rows.filter(r => r.o), avg = d.length ? d.reduce((a, r) => a + r.o.avg, 0) / d.length : 0;
  const wa = () => { const no = rows.filter(r => !r.o && (!ck || r.ck === ck)); return `https://wa.me/?text=${encodeURIComponent(`🎯 تذكير — التدرّب على الاختبارات المركزية (ثالث متوسط)\nلم يبدأ التدريب بعد ${no.length} طالباً${ck ? " في " + api.className(ck) : ""}.\nادخل برقم هويتك وابدأ:\n${api.origin}#central`)}`; };
  return <div style={{ display: "grid", gap: 12 }}><style>{CXS_CSS}</style>
    <div className="cxs-g2" style={{ gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}>{[["👥 تدرّبوا", `${ar(d.length)} / ${ar(rows.length)}`, "#0b2545"], ["🚫 لم يدخلوا", ar(rows.length - d.length), "#dc2626"], ["📈 متوسط الأداء", ar(Math.round(avg)) + "٪", cxCol(avg)], ["📚 نماذج محلولة", ar(d.reduce((a, r) => a + r.o.cnt, 0)), "#7c3aed"]].map(([l, v, c]) => <div key={l} className="cxs-c" style={{ textAlign: "center", padding: 12 }}><div style={{ fontWeight: 800, color: "#64748b", fontSize: 12.5 }}>{l}</div><b style={{ fontSize: 24, color: c }}>{v}</b></div>)}</div>
    <div className="cxs-c"><h3>🏫 المشاركة حسب الفصل</h3>{cks.map(c => { const n = rows.filter(r => r.ck === c).length, dn = rows.filter(r => r.ck === c && r.o).length, a = rows.filter(r => r.ck === c && r.o); const av = a.length ? a.reduce((s, r) => s + r.o.avg, 0) / a.length : null; return <div key={c} className="cxs-bar" style={{ gridTemplateColumns: "minmax(0,1fr) minmax(0,2fr) 64px 56px" }}><span>{api.className(c)}</span><div className="cxs-trk"><i style={{ width: `${n ? dn / n * 100 : 0}%`, background: "linear-gradient(270deg,#0e7490,#22d3ee)", borderRadius: 99 }} /></div><b style={{ textAlign: "center" }}>{ar(dn)}/{ar(n)}</b><b style={{ textAlign: "center", color: av == null ? "#94a3b8" : cxCol(av) }}>{av == null ? "—" : ar(Math.round(av)) + "٪"}</b></div>; })}</div>
    <div className="cxs-c"><div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}><select className="cx-in" style={{ width: "auto", fontSize: 13.5 }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل فصول الثالث</option>{cks.map(c => <option key={c} value={c}>{api.className(c)}</option>)}</select>{[["all", "الكل"], ["yes", "✅ تدرّبوا"], ["no", "🚫 لم يدخلوا"], ["low", "⚠️ أقل من ٥٠٪"]].map(([k, l]) => <button key={k} className={`cx-btn ${f === k ? "nv" : "sec"}`} style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => setF(k)}>{l}</button>)}<a className="cx-btn" style={{ background: "#25d366", color: "#fff", padding: "6px 12px", fontSize: 13, textDecoration: "none", marginInlineStart: "auto" }} href={wa()} target="_blank" rel="noreferrer">💬 تذكير من لم يدخل</a><button className="cx-btn sec" style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => ld(true)}>🔄</button></div>
      <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}><thead><tr>{["#", "الطالب", "الفصل", "الحالة", ...CXS_SJ, "المتوسط", "آخر تدريب"].map(h => <th key={h} style={{ background: NV, color: "#fff", padding: 7, whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead><tbody>
        {L.map((r, i) => <tr key={r.sid} style={{ background: i % 2 ? "#f8fafc" : "#fff" }}><td style={{ textAlign: "center", color: "#94a3b8" }}>{ar(i + 1)}</td><td style={{ padding: 7, fontWeight: 800 }}>{r.name}</td><td style={{ textAlign: "center", whiteSpace: "nowrap" }}>{api.className(r.ck)}</td><td style={{ textAlign: "center" }}>{r.o ? <span className="cxs-tag" style={{ background: "#dcfce7", color: "#166534" }}>✅ {ar(r.o.cnt)} نموذج</span> : <span className="cxs-tag" style={{ background: "#fee2e2", color: "#b91c1c" }}>🚫 لم يدخل</span>}</td>
          {CXS_SJ.map(sj => { const x = r.o && r.o.sj[sj]; const v = x ? x.t / x.n : null; return <td key={sj} style={{ textAlign: "center", fontWeight: 900, color: v == null ? "#cbd5e1" : cxCol(v) }}>{v == null ? "—" : ar(Math.round(v)) + "٪"}</td>; })}
          <td style={{ textAlign: "center", fontWeight: 900, color: r.o ? cxCol(r.o.avg) : "#cbd5e1" }}>{r.o ? ar(Math.round(r.o.avg)) + "٪" : "—"}</td><td style={{ textAlign: "center", fontSize: 12, color: "#64748b", whiteSpace: "nowrap" }}>{r.o && r.o.last ? new Date(r.o.last).toLocaleDateString("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "short" }) : "—"}</td></tr>)}
        {!L.length && <tr><td colSpan={8} style={{ textAlign: "center", padding: 16, color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب في هذا التصنيف</td></tr>}</tbody></table></div></div>
  </div>;
}

// ══════════ 👁️ من دخل ومن حل — الثاني (مراجعة الرياضيات) والثالث (النماذج المركزية) ══════════
const tAgo = t => { if (!t) return "—"; try { return new Date(t).toLocaleString("ar-SA-u-ca-islamic-umalqura", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); } catch { return "—"; } };
export function CxTrack({ api }) {
  const [g, setG] = useState("3"); const [D, setD] = useState(null); const [ck, setCk] = useState(""); const [f, setF] = useState("all");
  const ld = async () => { setD(null); const [ros, vis, res] = await Promise.all([api.maGet("school-mroster").catch(() => null), api.maGet(`school-cx-visit/g${g}`).catch(() => null), g === "2" ? api.maGet("school-mr2-res").catch(() => null) : cxStats(api, true).catch(() => null)]);
    const roster = []; Object.entries(obj(ros)).filter(([k]) => k.startsWith(g + "-")).forEach(([c, r]) => (Array.isArray(r && r.students) ? r.students : Object.values(obj(r && r.students))).forEach(x => x && x.name && roster.push({ sid: String(x.id), name: x.name, ck: c })));
    const V = obj(vis); const rows = roster.map(r => { const v = V[r.sid]; let sol = null; if (g === "2") { const x = obj(res)[r.sid]; if (x && x.d) sol = { d: x.d, ok: x.ok || 0, of: 120, p: Math.round((x.ok || 0) / x.d * 100), at: x.at }; } else { const o = obj(obj(res).S)[r.sid]; if (o) sol = { d: o.cnt, p: Math.round(o.avg), at: o.last }; } return { ...r, v, sol }; });
    setD(rows); };
  useEffect(() => { ld(); setCk(""); }, [g]);
  const cks = D ? [...new Set(D.map(r => r.ck))].sort((a, b) => a.localeCompare(b, "en", { numeric: true })) : [];
  const L = (D || []).filter(r => (!ck || r.ck === ck) && (f === "all" || (f === "no" ? !r.v && !r.sol : f === "in" ? r.v && !r.sol : f === "sol" ? !!r.sol : r.sol && r.sol.p < 50))).sort((a, b) => ((b.sol ? 2 : b.v ? 1 : 0) - (a.sol ? 2 : a.v ? 1 : 0)) || ((b.sol && b.sol.d) || 0) - ((a.sol && a.sol.d) || 0) || a.name.localeCompare(b.name, "ar"));
  const n = (D || []).filter(r => !ck || r.ck === ck); const nIn = n.filter(r => r.v || r.sol).length, nSol = n.filter(r => r.sol).length; const avg = nSol ? Math.round(n.filter(r => r.sol).reduce((a, r) => a + r.sol.p, 0) / nSol) : 0;
  const link = String(api.origin || "").replace(/#.*$/, "") + (g === "2" ? "#mr2" : "#central");
  const waNo = () => { const no = n.filter(r => !r.v && !r.sol); return `https://wa.me/?text=${encodeURIComponent(`🎯 تذكير — مراجعة الاختبارات المركزية (${g === "2" ? "ثاني" : "ثالث"} متوسط)${ck ? " — " + api.className(ck) : ""}\nلم يدخل بعد ${no.length} طالباً. ادخل برقم هويتك وابدأ:\n${link}`)}`; };
  return <div style={{ display: "grid", gap: 12 }}><style>{CXS_CSS}</style>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{[["2", "📘 الثاني المتوسط — مراجعة الرياضيات (١٢٠ سؤالاً)"], ["3", "🎯 الثالث المتوسط — النماذج المركزية"]].map(([k, t]) => <button key={k} className={`cx-btn ${g === k ? "nv" : "sec"}`} style={{ flex: 1, minWidth: 220 }} onClick={() => setG(k)}>{t}</button>)}</div>
    {!D ? <div className="cx-card" style={{ textAlign: "center" }}>⏳</div> : <>
      <div className="cxs-g2" style={{ gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}>{[["👥 الطلاب", ar(n.length), NV], ["🚪 دخلوا", `${ar(nIn)} (${ar(n.length ? Math.round(nIn / n.length * 100) : 0)}٪)`, "#0e7490"], ["✍️ حلّوا", ar(nSol), "#15803d"], ["📈 متوسط الصحيح", nSol ? ar(avg) + "٪" : "—", cxCol(avg)]].map(([l, v, c]) => <div key={l} className="cxs-c" style={{ textAlign: "center", padding: 12 }}><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{l}</div><div style={{ fontSize: 24, fontWeight: 900, color: c }}>{v}</div></div>)}</div>
      <div className="cxs-c"><h3>🏫 حسب الفصل<small>الأزرق: دخل • الأخضر: حل</small></h3>{cks.map(c => { const R2 = D.filter(r => r.ck === c); const a = R2.filter(r => r.v || r.sol).length, b = R2.filter(r => r.sol).length; return <div key={c} className="cxs-bar" style={{ gridTemplateColumns: "minmax(0,1fr) minmax(0,2fr) 90px", cursor: "pointer" }} onClick={() => setCk(ck === c ? "" : c)}><span style={{ fontWeight: ck === c ? 900 : 800 }}>{api.className(c)}</span><div className="cxs-trk" style={{ position: "relative" }}><i style={{ width: `${R2.length ? a / R2.length * 100 : 0}%`, background: "#7dd3fc" }} /><i style={{ position: "absolute", inset: "0 0 0 auto", width: `${R2.length ? b / R2.length * 100 : 0}%`, background: "#16a34a" }} /></div><b style={{ fontSize: 12.5 }}>{ar(b)} / {ar(a)} / {ar(R2.length)}</b></div>; })}</div>
      <div className="cxs-c"><div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}><select className="cx-in" style={{ width: "auto", fontSize: 13.5 }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{cks.map(c => <option key={c} value={c}>{api.className(c)}</option>)}</select>
        {[["all", "الكل"], ["sol", "✍️ حلّوا"], ["in", "🚪 دخلوا ولم يحلّوا"], ["no", "🚫 لم يدخلوا"], ["low", "⚠️ أقل من ٥٠٪"]].map(([k, t]) => <button key={k} className={`cx-btn ${f === k ? "nv" : "sec"}`} style={{ padding: "6px 10px", fontSize: 12.5 }} onClick={() => setF(k)}>{t}</button>)}<span style={{ flex: 1 }} />
        <a className="cx-btn" style={{ background: "#25d366", color: "#fff", padding: "6px 12px", fontSize: 13, textDecoration: "none" }} href={waNo()} target="_blank" rel="noreferrer">💬 تذكير من لم يدخل</a><button className="cx-btn sec" style={{ padding: "6px 12px", fontSize: 13 }} onClick={ld}>🔄 تحديث</button></div>
        <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}><thead><tr>{["#", "الطالب", "الفصل", "الحالة", g === "2" ? "الأسئلة المحلولة" : "النماذج المحلولة", "نسبة الصحيح", "مرات الدخول", "آخر دخول"].map(h => <th key={h} style={{ background: NV, color: "#fff", padding: 7, whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead><tbody>
          {L.map((r, i) => <tr key={r.sid} style={{ background: i % 2 ? "#f8fafc" : "#fff" }}><td style={{ textAlign: "center", color: "#94a3b8" }}>{ar(i + 1)}</td><td style={{ padding: 7, fontWeight: 800 }}>{r.name}</td><td style={{ textAlign: "center", whiteSpace: "nowrap" }}>{api.className(r.ck)}</td>
            <td style={{ textAlign: "center" }}>{r.sol ? <span className="cxs-tag" style={{ background: "#dcfce7", color: "#166534" }}>✍️ حل</span> : r.v ? <span className="cxs-tag" style={{ background: "#e0f2fe", color: "#075985" }}>🚪 دخل فقط</span> : <span className="cxs-tag" style={{ background: "#fee2e2", color: "#991b1b" }}>🚫 لم يدخل</span>}</td>
            <td style={{ textAlign: "center", fontWeight: 900 }}>{r.sol ? (g === "2" ? <>{ar(r.sol.d)} / ١٢٠<div style={{ height: 6, background: "#eef2f7", borderRadius: 99, marginTop: 3 }}><i style={{ display: "block", height: "100%", width: `${r.sol.d / 120 * 100}%`, background: "#16a34a", borderRadius: 99 }} /></div></> : ar(r.sol.d)) : "—"}</td>
            <td style={{ textAlign: "center", fontWeight: 900, color: r.sol ? cxCol(r.sol.p) : "#cbd5e1" }}>{r.sol ? ar(r.sol.p) + "٪" : "—"}</td><td style={{ textAlign: "center" }}>{r.v ? ar(r.v.cnt || 1) : "—"}</td><td style={{ textAlign: "center", fontSize: 12, color: "#64748b", whiteSpace: "nowrap" }}>{tAgo((r.v && r.v.last) || (r.sol && r.sol.at))}</td></tr>)}
          {!L.length && <tr><td colSpan={8} style={{ textAlign: "center", padding: 16, color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب في هذا التصنيف</td></tr>}</tbody></table></div></div></>}
  </div>;
}
export function CxStudent({ api, me: me0 }) {
  const [me, setMe] = useState(me0 || null); const [nid, setNid] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const [M, setM] = useState(null); const [sj, setSj] = useState(() => { try { return localStorage.getItem("cx-sj") || "الرياضيات"; } catch { return "الرياضيات"; } }); useEffect(() => { try { localStorage.setItem("cx-sj", sj); } catch {} }, [sj]); const [A, setA] = useState({}); const [CK, setCK] = useState({}); const [done, setDone] = useState(null); const [prev, setPrev] = useState({}); const [vars, setVars] = useState({}); const [onlyWrong, setOnlyWrong] = useState(false);
  useEffect(() => { if (!me) return; Promise.all(CX_MODELS.map(m => api.maGet(`${RES}/${m.id}/${me.sid}`).catch(() => null))).then(R => setPrev(Object.fromEntries(CX_MODELS.map((m, i) => [m.id, R[i]])))); }, [me && me.sid]);
  const Bs = useMemo(() => M ? M.qs.map(q => build(q)) : [], [M]);
  const find = async () => { setErr(""); const n = String(nid).replace(/[٠-٩]/g, d => AD.indexOf(d)).replace(/\D/g, ""); if (n.length !== 10) { setErr("أدخل رقم هويتك كاملاً (١٠ أرقام)"); return; } setBusy(true); const x = await api.findNid(n).catch(() => null); setBusy(false); if (!x) { setErr("لم يُعثر عليك — تأكد من رقم الهوية"); return; } setMe({ sid: String(x.sid), name: x.name, ck: x.ck });
    try { const k = `school-cx-visit/g${String(x.ck).split("-")[0] || "3"}/${x.sid}`; const v = await api.maGet(k); const now = Date.now(); await api.maPut(k, { n: x.name, ck: x.ck, first: (v && v.first) || now, last: now, cnt: ((v && v.cnt) || 0) + 1 }); } catch {} };
  const submit = async () => { const a = {}; M.qs.forEach((q, i) => { a[q.id] = check(Bs[i], A[q.id]); }); const sc = Object.values(a).filter(x => x === 1).length; const r = { n: me.name, ck: me.ck, sc, of: M.qs.length, a, at: Date.now() }; setDone(r); setOnlyWrong(false); window.scrollTo({ top: 0, behavior: "smooth" }); await api.maPut(`${RES}/${M.id}/${me.sid}`, r).catch(() => {}); setPrev(p => ({ ...p, [M.id]: r })); };
  const answered = M ? M.qs.filter(q => A[q.id] != null && A[q.id] !== "").length : 0;
  const [qb, setQb] = useState(() => /qbank/.test(String(window.location.hash))); const [gOpen, setGOpen] = useState(() => { try { return localStorage.getItem("cx-guide") !== "0"; } catch { return true; } }); useEffect(() => { try { localStorage.setItem("cx-guide", gOpen ? "1" : "0"); } catch {} }, [gOpen]);
  if (qb) return <div style={{ minHeight: "100vh", background: "#eef6f7" }}><React.Suspense fallback={<div style={{ padding: 40, textAlign: "center", fontWeight: 800 }}>⏳</div>}><QBank onClose={() => setQb(false)} /></React.Suspense></div>;
  return <div className="cx cx-pg"><style>{CSS + CXS_CSS}</style><div className="cx-w">
    {!M && <CxGuide open={gOpen} setOpen={setGOpen} />}
    <div className="cx-hero"><div style={{ fontWeight: 800, color: "#cbd5e1", fontSize: 13 }}>{api.school}</div><h1>🎯 <em>الاختبارات المركزية</em></h1><div style={{ fontWeight: 700, color: "#dbe4f3" }}>تدرّب على نماذج الاختبارات المركزية: حل ← تصحيح فوري ← افهم خطأك ← تدرّب على مثله بأرقام جديدة</div><button className="cx-btn" style={{ marginTop: 10, background: "linear-gradient(135deg,#14b8a6,#0e7490)", color: "#fff", fontSize: 16 }} onClick={() => setQb(true)}>📚 بنك الاختبارات المركزية — الأسئلة بإجاباتها وشروحها (رياضيات • علوم • إنجليزي)</button></div>
    {!me && <div className="cx-card" style={{ display: "grid", gap: 10 }}><b style={{ fontSize: 17, color: NV }}>🪪 أدخل رقم هويتك</b><div style={{ display: "flex", gap: 8 }}><input className="cx-in" inputMode="numeric" maxLength={10} value={nid} onChange={e => setNid(e.target.value)} onKeyDown={e => e.key === "Enter" && find()} placeholder="١٠ أرقام" /><button className="cx-btn" disabled={busy} onClick={find}>{busy ? "⏳" : "دخول"}</button></div>{err && <b style={{ color: "#b91c1c" }}>⚠️ {err}</b>}</div>}
    {me && !M && <>
      <div className="cx-card" style={{ display: "flex", gap: 10, alignItems: "center" }}><span className="cx-qn" style={{ width: 44, height: 44, fontSize: 19, background: "#15803d", color: "#fff" }}>{String(me.name).trim()[0]}</span><div style={{ flex: 1 }}><b style={{ color: NV, fontSize: 16 }}>{me.name}</b><div style={{ fontWeight: 700, color: "#64748b", fontSize: 13 }}>{api.className(me.ck)}</div></div>{!me0 && <button className="cx-btn sec" onClick={() => setMe(null)}>خروج</button>}</div>
      <CxMyLevel api={api} me={me} />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{[...new Set(CX_MODELS.map(m => m.subj))].map(x => { const m0 = CX_MODELS.find(m => m.subj === x); const n = CX_MODELS.filter(m => m.subj === x).length; return <button key={x} className={`cx-btn ${sj === x ? "nv" : "sec"}`} style={{ flex: 1, minWidth: 110, fontSize: 15.5 }} onClick={() => setSj(x)}>{m0.ic || "📐"} {x} <small style={{ opacity: .75 }}>({ar(n)})</small></button>; })}</div>
      {CX_MODELS.filter(m => m.subj === sj).map(m => { const p = prev[m.id]; return <div key={m.id} className="cx-card" style={{ borderRight: `6px solid ${m.color}`, display: "grid", gap: 8 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><span style={{ background: "#eff6ff", color: m.color, borderRadius: 99, padding: "2px 10px", fontWeight: 900, fontSize: 12.5 }}>{m.ic || "📐"} {m.subj}</span><span style={{ background: "#f1f5f9", borderRadius: 99, padding: "2px 10px", fontWeight: 800, fontSize: 12.5 }}>{m.unit}</span></div>
        <b style={{ fontSize: 18, color: NV }}>{m.t}</b><div style={{ fontWeight: 700, color: "#64748b", fontSize: 13.5 }}>{ar(m.qs.length)} سؤالاً • {m.subj === "الرياضيات" ? "اختيار من متعدد ومزاوجة وصواب وخطأ وأكمل ومقالي" : "اختيار من متعدد وصواب وخطأ ومزاوجة — تصحيح فوري وشرح"}</div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><button className="cx-btn nv" onClick={() => { setM(m); setA({}); setCK({}); setDone(null); setVars({}); }}>{p ? "🔁 إعادة الحل" : "▶️ ابدأ الحل"}</button>{p && <b style={{ color: p.sc / p.of >= .8 ? "#15803d" : p.sc / p.of >= .5 ? "#a16207" : "#b91c1c" }}>آخر نتيجة: {ar(p.sc)} / {ar(p.of)}</b>}</div></div>; })}
    </>}
    {me && M && <>
      <div className="cx-bar"><button className="cx-btn sec" style={{ padding: "6px 10px", fontSize: 13 }} onClick={() => { if (done || !answered || window.confirm("الخروج دون تسليم؟")) setM(null); }}>→ النماذج</button><b style={{ color: NV, fontSize: 14 }}>{M.t}</b><div className="cx-prog"><i style={{ width: `${answered / M.qs.length * 100}%` }} /></div><b style={{ fontSize: 13 }}>{ar(answered)}/{ar(M.qs.length)}</b></div>
      {done && <div className="cx-card" style={{ display: "grid", gap: 12, justifyItems: "center", textAlign: "center" }}>{(() => { const p = Math.round(done.sc / done.of * 100); const c = p >= 80 ? "#15803d" : p >= 50 ? "#d97706" : "#dc2626"; return <><div className="cx-ring" style={{ "--p": p, "--c": c }}><div>{ar(p)}٪</div></div><b style={{ fontSize: 20, color: NV }}>{p >= 90 ? "🌟 أداء متميز!" : p >= 70 ? "👏 أحسنت — قريب من الإتقان" : p >= 50 ? "💪 بداية جيدة — راجع أخطاءك" : "📚 تحتاج إلى تدريب أكثر — لا تستسلم"}</b>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>{[["✅ صحيح", done.sc, "#15803d"], ["❌ خطأ", Object.values(done.a).filter(x => x === 0).length, "#dc2626"], ["⚠️ لم يُجب", Object.values(done.a).filter(x => x === -1).length, "#d97706"]].map(([l, n, c]) => <span key={l} style={{ background: "#f8fafc", border: `2px solid ${c}`, color: c, borderRadius: 14, padding: "6px 14px", fontWeight: 900 }}>{l}: {ar(n)}</span>)}</div>
        {done.sc < done.of && <div style={{ background: "#faf5ff", border: "2px solid #c4b5fd", borderRadius: 16, padding: 12, fontWeight: 800, color: "#5b21b6", lineHeight: 1.9 }}>🎯 <b>خطتك العلاجية:</b> لكل سؤال أخطأت فيه أو تركته ستجد حله خطوة بخطوة وموضع الخطأ، ثم سؤالاً مشابهاً بأرقام جديدة لتتأكد من إتقانك.<div style={{ marginTop: 8 }}><button className="cx-btn" style={{ background: "#7c3aed", color: "#fff" }} onClick={() => setOnlyWrong(!onlyWrong)}>{onlyWrong ? "عرض كل الأسئلة" : "🎯 اعرض أخطائي فقط"}</button></div></div>}</>; })()}</div>}
      {M.qs.map((q, i) => { const st = done ? done.a[q.id] : null; if (onlyWrong && st === 1) return null; const head = (i === 0 || M.qs[i - 1].sec !== q.sec) ? <><div className="cx-sec">{M.secs[q.sec]}</div><Pas M={M} sec={q.sec} /></> : null;
        return <React.Fragment key={q.id}>{head}<QCard n={i + 1} B={Bs[i]} v={A[q.id]} setV={x => { setA(o => ({ ...o, [q.id]: x })); if (Bs[i].kind === "mcq" || Bs[i].kind === "tf") setCK(o => ({ ...o, [q.id]: 1 })); }} onCheck={() => setCK(o => ({ ...o, [q.id]: 1 }))} show={!!done || !!CK[q.id]} mode="stu" onVar={q.t !== "st" && (done || CK[q.id]) && check(Bs[i], A[q.id]) !== 1 && !vars[q.id] ? () => setVars(o => ({ ...o, [q.id]: 1 })) : null} />{vars[q.id] && <VarQ q={q} />}</React.Fragment>; })}
      {!done && <div className="cx-card" style={{ textAlign: "center", display: "grid", gap: 8 }}>{answered < M.qs.length && <b style={{ color: "#b45309" }}>⚠️ بقي {ar(M.qs.length - answered)} سؤالاً دون إجابة</b>}<button className="cx-btn" style={{ fontSize: 18, padding: 14 }} onClick={() => { if (answered < M.qs.length && !window.confirm("هناك أسئلة لم تُجب عنها — التسليم الآن؟")) return; submit(); }}>📨 تسليم وتصحيح</button></div>}
    </>}
  </div></div>;
}

// ══════════ صفحة المعلم والإدارة ══════════

function CxDates({ api }) {
  const [D, setD] = useState(null); const [msg, setMsg] = useState("");
  useEffect(() => { api.maGet("school-cx-cfg").then(c => setD(obj(obj(c).date))).catch(() => setD({})); }, []);
  if (!D) return null;
  const save = async (sj, v) => { const n = { ...D, [sj]: v }; setD(n); const ok = await api.maPut("school-cx-cfg/date", n); setMsg(ok ? "✅ حُفظ — يظهر للطلاب عدّاد الأيام المتبقية" : "⚠️ تعذّر الحفظ"); setTimeout(() => setMsg(""), 2500); };
  return <div className="cxs-c"><h3>📅 مواعيد الاختبارات المركزية<small>يظهر للطالب عدّاد الأيام المتبقية لكل مادة</small></h3>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10 }}>{CXS_SJ.map(sj => <label key={sj} style={{ fontWeight: 800, fontSize: 13.5, color: NV }}>{CX_SUBJ_IC[sj] || "📘"} {sj}<input type="date" className="cx-in" value={D[sj] || ""} onChange={e => save(sj, e.target.value)} style={{ display: "block", width: "100%", marginTop: 4 }} /></label>)}</div>
    {msg && <div style={{ marginTop: 8, fontWeight: 800, fontSize: 13, color: msg[0] === "✅" ? "#15803d" : "#b91c1c" }}>{msg}</div>}</div>;
}
function CxLinks({ api }) {
  const base = String(api.origin || "").replace(/#.*$/, ""); const [cp, setCp] = useState(""); const [qr, setQr] = useState(false);
  const L = [["stu2", "📘 رابط الثاني المتوسط — مراجعة الرياضيات", base + "#mr2", "يدخل الطالب برقم هويته ويحل ١٢٠ سؤالاً بالشرح — يصل للإدارة من دخل ومن حل", `📘 مراجعة الاختبار المركزي — رياضيات الثاني المتوسط\n١٢٠ سؤالاً بالحل والشرح الفوري + التعريفات والقوانين.\nادخل برقم هويتك وابدأ:\n`], ["stu", "🎓 رابط الثالث المتوسط — النماذج المركزية", base + "#central", "يُرسل لطلاب ثالث متوسط — يدخل الطالب برقم هويته ويبدأ التدريب فوراً", `🎯 الاختبارات المركزية — ثالث متوسط\nتدرّب على نماذج الرياضيات والعلوم والإنجليزي، وصحّح فوراً، واعرف مستواك.\nادخل برقم هويتك:\n`], ["adm", "🏫 رابط الإدارة والمعلمين", base + "#cxadm", "يفتح هذه الصفحة (النتائج والمشاركة) مباشرة بعد تسجيل دخول الإدارة", "🎯 متابعة الاختبارات المركزية — النتائج ومن تدرّب ومن لم يدخل:\n"]];
  const copy = (k, u) => { try { navigator.clipboard.writeText(u); } catch {} setCp(k); setTimeout(() => setCp(""), 1800); };
  return <div className="cxs-c" style={{ background: "linear-gradient(135deg,#fffbeb,#fff)", border: "2px solid #fde68a" }}><h3>🔗 الروابط المباشرة<small>انسخ أو أرسل عبر واتساب</small></h3>
    <div style={{ display: "grid", gap: 10 }}>{L.map(([k, t, u, d, msg]) => <div key={k} style={{ display: "grid", gap: 6, background: "#fff", border: "1px solid #f1e3b0", borderRadius: 16, padding: 10 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: NV }}>{t}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{d}</span></div>
      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><code dir="ltr" style={{ flex: "1 1 220px", minWidth: 0, background: "#f8fafc", border: "1px dashed #cbd5e1", borderRadius: 10, padding: "7px 10px", fontSize: 13, fontWeight: 800, color: "#1e3a8a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u}</code>
        <button className="cx-btn nv" style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => copy(k, u)}>{cp === k ? "✅ نُسخ" : "📋 نسخ"}</button>
        <a className="cx-btn" style={{ background: "#25d366", color: "#fff", padding: "6px 12px", fontSize: 13, textDecoration: "none" }} href={`https://wa.me/?text=${encodeURIComponent(msg + u)}`} target="_blank" rel="noreferrer">💬 واتساب</a>
        <a className="cx-btn sec" style={{ padding: "6px 12px", fontSize: 13, textDecoration: "none" }} href={u} target="_blank" rel="noreferrer">↗️ فتح</a>
        {k.startsWith("stu") && <button className="cx-btn sec" style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => setQr(qr === k ? false : k)}>▦ باركود</button>}</div>
      {qr === k && <div style={{ textAlign: "center" }}><img alt="QR" width="170" height="170" src={`https://api.qrserver.com/v1/create-qr-code/?size=340x340&data=${encodeURIComponent(u)}&color=0b2545`} style={{ borderRadius: 12, border: "1px solid #e2e8f0", padding: 6, background: "#fff" }} /><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>اطبعه أو اعرضه في الفصل ليمسحه الطلاب بالجوال</div></div>}
    </div>)}</div></div>;
}
export function CxStaff({ api }) {
  const [KV, setKV] = useState({}); const [KC, setKC] = useState({}); const [all, setAll] = useState(false); const [mid, setMid] = useState(CX_MODELS[0].id); const [tab, setTab] = useState("res"); const [R, setR] = useState(null); const [ck, setCk] = useState(""); const [open, setOpen] = useState(null); const [vq, setVq] = useState({});
  const M = CX_MODELS.find(m => m.id === mid); const Bs = useMemo(() => M.qs.map(q => build(q)), [mid]);
  useEffect(() => { setR(null); const ld = () => api.maGet(`${RES}/${mid}`).then(v => setR(obj(v))).catch(() => setR({})); ld(); const iv = setInterval(() => { if (!document.hidden) ld(); }, 20000); return () => clearInterval(iv); }, [mid]);
  const L = Object.entries(R || {}).map(([sid, x]) => ({ sid, ...x })).filter(x => x && x.at && (!ck || x.ck === ck)); const cks = [...new Set(Object.values(R || {}).map(x => x && x.ck).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), "en", { numeric: true }));
  const avg = L.length ? Math.round(L.reduce((s, x) => s + x.sc / x.of, 0) / L.length * 100) : 0;
  const qa = M.qs.map(q => { const n = L.filter(x => x.a && x.a[q.id] != null).length, ok = L.filter(x => x.a && x.a[q.id] === 1).length; return n ? Math.round(ok / n * 100) : null; });
  return <div className="cx" style={{ display: "grid", gap: 12, maxWidth: 1000, margin: "0 auto" }}><style>{CSS + CXS_CSS}</style>
    <div className="cx-hero" style={{ background: `linear-gradient(135deg,${NV},#1e4b8f)` }}><h1>🎯 <em>الاختبارات المركزية</em> — المعلمون والإدارة</h1><div style={{ fontWeight: 700, color: "#dbe4f3" }}>نماذج تفاعلية بإجاباتها، ونتائج الطلاب وتحليل كل سؤال. رابط الطلاب: <b style={{ color: "#fde68a", direction: "ltr", unicodeBidi: "embed" }}>{api.origin}#central</b></div></div>
    <CxLinks api={api} />
    <CxDates api={api} />
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><select className="cx-in" style={{ width: "auto", fontSize: 14 }} value={mid} onChange={e => setMid(e.target.value)}>{[...new Set(CX_MODELS.map(m => m.subj))].map(sj => <optgroup key={sj} label={sj}>{CX_MODELS.filter(m => m.subj === sj).map(m => <option key={m.id} value={m.id}>{m.subj} — {m.t}</option>)}</optgroup>)}</select>
      <button className={`cx-btn ${tab === "trk" ? "nv" : "sec"}`} onClick={() => setTab("trk")}>👁️ من دخل ومن حل</button><button className={`cx-btn ${tab === "part" ? "nv" : "sec"}`} onClick={() => setTab("part")}>👥 المشاركة والمستوى</button><button className={`cx-btn ${tab === "res" ? "nv" : "sec"}`} onClick={() => setTab("res")}>📊 النتائج والتحليل</button><button className={`cx-btn ${tab === "key" ? "nv" : "sec"}`} onClick={() => setTab("key")}>🧪 جرّب النموذج</button><button className={`cx-btn ${tab === "bank" ? "nv" : "sec"}`} onClick={() => setTab("bank")}>📚 بنك الأسئلة بالإجابات</button>
      <button className="cx-btn sec" onClick={() => { try { navigator.clipboard.writeText(api.origin + "#central"); } catch {} }}>📋 نسخ رابط الطلاب</button></div>
    {tab === "trk" && <CxTrack api={api} />}
    {tab === "part" && <CxPart api={api} />}
    {tab === "bank" && <React.Suspense fallback={<div className="cx-card" style={{ textAlign: "center" }}>⏳</div>}><QBank /></React.Suspense>}
    {tab === "key" && <><div className="cx-card" style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><b style={{ flex: 1, color: NV }}>اختر الإجابة فيظهر فوراً هل هي صحيحة أم خاطئة مع التعليل — كما يراها الطالب</b><button className={`cx-btn ${all ? "nv" : "sec"}`} onClick={() => setAll(!all)}>{all ? "🙈 إخفاء الإجابات" : "🔑 إظهار كل الإجابات"}</button><button className="cx-btn sec" onClick={() => { setKV({}); setKC({}); }}>↺ إعادة</button></div>
      {M.qs.map((q, i) => { const B = Bs[i]; const key = B.kind === "mcq" ? B.opts.findIndex(o => o.ok) : B.kind === "tf" ? (B.ans ? 1 : 0) : B.kind === "num" ? String(B.ans) : B.ans.map(String); const sh = all || !!KC[q.id];
        return <React.Fragment key={q.id}>{(i === 0 || M.qs[i - 1].sec !== q.sec) && <><div className="cx-sec">{M.secs[q.sec]}</div><Pas M={M} sec={q.sec} /></>}<QCard n={i + 1} B={B} v={all && KV[q.id] == null ? key : KV[q.id]} setV={x => { setKV(o => ({ ...o, [q.id]: x })); if (B.kind === "mcq" || B.kind === "tf") setKC(o => ({ ...o, [q.id]: 1 })); }} onCheck={() => setKC(o => ({ ...o, [q.id]: 1 }))} show={sh} mode="stu" onVar={sh && !vq[q.id] ? () => setVq(o => ({ ...o, [q.id]: 1 })) : null} />{vq[q.id] && <VarQ q={q} />}</React.Fragment>; })}</>}
    {tab === "res" && (R === null ? <div className="cx-card" style={{ textAlign: "center" }}>⏳</div> : <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10 }}>{[["👥 حلّوا النموذج", ar(L.length), NV], ["📈 متوسط الدرجة", ar(avg) + "٪", avg >= 70 ? "#15803d" : avg >= 50 ? "#d97706" : "#dc2626"], ["🌟 ٨٠٪ فأكثر", ar(L.filter(x => x.sc / x.of >= .8).length), "#15803d"], ["⚠️ أقل من ٥٠٪", ar(L.filter(x => x.sc / x.of < .5).length), "#dc2626"]].map(([l, v, c]) => <div key={l} className="cx-card" style={{ textAlign: "center", borderTop: `5px solid ${c}` }}><div style={{ fontWeight: 800, color: "#475569", fontSize: 13 }}>{l}</div><b style={{ fontSize: 28, color: c }}>{v}</b></div>)}</div>
      {cks.length > 0 && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className={`cx-btn ${!ck ? "nv" : "sec"}`} style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => setCk("")}>كل الفصول</button>{cks.map(c => <button key={c} className={`cx-btn ${ck === c ? "nv" : "sec"}`} style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => setCk(c)}>{api.className(c)}</button>)}</div>}
      <div className="cx-card"><b style={{ color: NV, fontSize: 16 }}>🧭 تحليل الأسئلة — نسبة الإجابة الصحيحة (الأحمر يحتاج إعادة شرح)</b>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(64px,1fr))", gap: 6, marginTop: 10 }}>{qa.map((p, i) => <button key={i} onClick={() => setOpen(open === i ? null : i)} style={{ border: open === i ? `2px solid ${NV}` : "1px solid #e2e8f0", borderRadius: 12, padding: "6px 2px", fontFamily: "inherit", cursor: "pointer", background: p == null ? "#f8fafc" : p >= 75 ? "#dcfce7" : p >= 50 ? "#fef3c7" : "#fee2e2" }}><div style={{ fontSize: 11.5, fontWeight: 800, color: "#475569" }}>س{ar(i + 1)}</div><b style={{ color: p == null ? "#94a3b8" : p >= 75 ? "#15803d" : p >= 50 ? "#a16207" : "#b91c1c" }}>{p == null ? "—" : ar(p) + "٪"}</b></button>)}</div>
        {open != null && <div style={{ marginTop: 10 }}><QCard n={open + 1} B={Bs[open]} v={null} setV={() => {}} show mode="staff" /></div>}</div>
      <div className="cx-card" style={{ overflowX: "auto" }}><b style={{ color: NV, fontSize: 16 }}>👥 نتائج الطلاب</b><table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8, fontSize: 13.5 }}><thead><tr>{["الطالب", "الفصل", "الدرجة", "النسبة", "أضعف المهارات", "الوقت"].map(h => <th key={h} style={{ background: NV, color: "#fff", padding: 8 }}>{h}</th>)}</tr></thead>
        <tbody>{L.sort((a, b) => b.sc / b.of - a.sc / a.of).map((x, i) => { const p = Math.round(x.sc / x.of * 100); const wk = [...new Set(M.qs.filter(q => x.a && x.a[q.id] !== 1).map(q => ({ g_roots: "الحلول من التمثيل", g_range: "المدى", g_yint: "المقطع الصادي", g_vertex: "الرأس", g_axis: "محور التماثل", disc: "المميز", dval: "المميز", dcount: "عدد الحلول", open: "اتجاه الفتحة", psq: "المربع الكامل", n_psq: "المربع الكامل", axisf: "محور التماثل", w_cs: "إكمال المربع", w_qf: "القانون العام", n_min: "القيمة الصغرى/العظمى" })[q.t] || skOf(M, q)).filter(Boolean))].slice(0, 3).join("، ");
          return <tr key={x.sid} style={{ background: i % 2 ? "#f8fafc" : "#fff" }}><td style={{ padding: 7, fontWeight: 800 }}>{x.n}</td><td style={{ textAlign: "center" }}>{api.className(x.ck)}</td><td style={{ textAlign: "center", fontWeight: 900 }}>{ar(x.sc)} / {ar(x.of)}</td><td style={{ textAlign: "center", fontWeight: 900, color: p >= 80 ? "#15803d" : p >= 50 ? "#a16207" : "#b91c1c" }}>{ar(p)}٪</td><td style={{ fontSize: 12.5, color: "#475569" }}>{wk || "—"}</td><td style={{ fontSize: 12, textAlign: "center", color: "#64748b" }}>{api.hijri(new Date(x.at))}</td></tr>; })}</tbody></table>
        {!L.length && <div style={{ textAlign: "center", padding: 14, color: "#94a3b8", fontWeight: 800 }}>لم يحل أحد هذا النموذج بعد — أرسل رابط الطلاب</div>}</div>
    </>)}
  </div>;
}
