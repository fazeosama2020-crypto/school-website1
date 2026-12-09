import React, { useEffect, useMemo, useRef, useState } from "react";
// بنك الأسئلة العلاجية (الرياضيات) — نص كل سؤال كما في الأصل. ^ للأس، {أ/ب} للكسر.
const REM_BANK = {
  g1: { t: "الأول المتوسط", L: [
    ["p1", 1, "القوى والأسس", ["اكتب حاصل الضرب ٥ × ٥ × ٥ × ٥ باستعمال الأس.", "أوجد قيمة ٢^٥", "اكتب العدد ٨١ على صورة قوة أساسها ٣"]],
    ["p2", 1, "ترتيب العمليات", ["أوجد قيمة العبارة: ٨ + ٤ × ٣", "أوجد قيمة العبارة: (١٢ − ٤) ÷ ٢ + ٣^٢", "أوجد قيمة العبارة: ٥ × ٢^٣ − ١٠ ÷ ٢"]],
    ["p3", 1, "الجبر: المتغيرات والعبارات الجبرية", ["احسب قيمة العبارة ٣س + ٤ عندما س = ٥", "احسب قيمة العبارة أ^٢ − ب عندما أ = ٤ ، ب = ٦", "اشترى علي ن دفترًا، سعر الدفتر ٧ ريالات. اكتب عبارة جبرية تمثل المبلغ الذي دفعه، ثم احسبه عندما ن = ٤"]],
    ["p4", 1, "الجبر: الخصائص", ["اذكر الخاصية الموضحة: ٧ + ٣ = ٣ + ٧", "اذكر الخاصية الموضحة: (٢ × ٥) × ٦ = ٢ × (٥ × ٦)", "استعمل خاصية التوزيع لإيجاد ٤ × (١٠ + ٣) ذهنيًّا."]],
    ["p5", 1, "الجبر: المعادلات", ["حل المعادلة ذهنيًّا: س + ٩ = ١٥", "حل المعادلة ذهنيًّا: ٤ن = ٣٢", "مع سالم بعض الريالات، أنفق منها ٧ ريالات فبقي معه ١٢ ريالًا. اكتب معادلة وحلّها لتجد ما كان معه."]],
    ["p6", 1, "المتتابعات", ["اكتب الحدود الثلاثة التالية في المتتابعة: ٤ ، ٩ ، ١٤ ، ١٩ ، ...", "اكتب الحدود الثلاثة التالية في المتتابعة: ٣ ، ٦ ، ١٢ ، ٢٤ ، ...", "اكتب عبارة جبرية تمثل الحد النوني في المتتابعة ٥ ، ١٠ ، ١٥ ، ٢٠ ، ... ثم أوجد الحد العاشر."]],
    ["p7", 1, "الجبر: المعادلات والدوال", ["أوجد قيمة ص في الدالة ص = ٢س + ١ عندما س = ٠ ، ١ ، ٣", "يكسب سعد ١٥ ريالًا عن كل ساعة عمل. اكتب معادلة تمثل ما يكسبه (ص) في (س) ساعة، ثم أوجد ما يكسبه في ٦ ساعات.", "القيم س = ١ ، ٢ ، ٣ تقابلها القيم ص = ٤ ، ٨ ، ١٢. اكتب معادلة الدالة."]],
    ["p8", 2, "الأعداد الصحيحة والقيمة المطلقة", ["اكتب عددًا صحيحًا يمثل: انخفاض درجة الحرارة ٨ درجات.", "أوجد قيمة: |−١٥|", "أوجد قيمة: |−٦| + |٤|"]],
    ["p9", 2, "مقارنة الأعداد الصحيحة وترتيبها", ["ضع الرمز المناسب ( > أو < ) في الفراغ: −٧ ..... −٣", "رتّب الأعداد من الأصغر إلى الأكبر: ٤ ، −٢ ، ٠ ، −٩ ، ٧", "رتّب الأعداد من الأكبر إلى الأصغر: −١ ، ٥ ، −١٢ ، ٣"]],
    ["p10", 2, "المستوى الإحداثي", [{ t: "اكتب الزوج المرتب لكل من النقاط أ ، ب ، جـ الممثلة في المستوى الإحداثي.", pts: [[3, 2, "أ"], [-4, 1, "ب"], [-2, -3, "جـ"]] }, "في أي ربع تقع النقطة (−٣ ، ٤)؟", { t: "عيّن النقطة د(٢ ، −٣) في المستوى الإحداثي.", plot: 1 }]],
    ["p11", 2, "جمع الأعداد الصحيحة", ["أوجد ناتج: −٨ + ٣", "أوجد ناتج: −٦ + (−٩)", "كانت درجة الحرارة −٤° س، ثم ارتفعت ٩ درجات. كم أصبحت درجة الحرارة؟"]],
    ["p12", 2, "طرح الأعداد الصحيحة", ["أوجد ناتج: ٥ − ١٢", "أوجد ناتج: −٣ − (−١٠)", "أوجد ناتج: −٨ − ٦"]],
    ["p13", 2, "ضرب الأعداد الصحيحة", ["أوجد ناتج: −٧ × ٦", "أوجد ناتج: (−٤) × (−٩)", "أوجد قيمة: (−٢)^٣"]],
    ["p14", 2, "استراتيجية حل المسألة (البحث عن نمط)", ["اكتب العددين التاليين في النمط: ١ ، ٣ ، ٩ ، ٢٧ ، ...", "اكتب العددين التاليين في النمط: ٢ ، −٤ ، ٨ ، −١٦ ، ...", "وفّر خالد ٥ ريالات في الأسبوع الأول، ثم صار يزيد ما يوفره ٣ ريالات كل أسبوع. كم ريالًا يوفر في الأسبوع السادس؟"]],
    ["p15", 2, "قسمة الأعداد الصحيحة", ["أوجد ناتج: −٤٨ ÷ ٦", "أوجد ناتج: −٣٦ ÷ (−٤)", "انخفضت درجة الحرارة ١٨ درجة خلال ٣ ساعات بالتساوي. ما مقدار التغير في كل ساعة؟"]],
    ["p16", 3, "كتابة العبارات الجبرية والمعادلات", ["اكتب عبارة جبرية: خمسة أمثال عدد مطروحًا منها ٣", "اكتب معادلة: عدد مضافًا إليه ٨ يساوي ٢٠", "عمر أحمد يزيد ٤ سنوات على عمر أخيه. إذا كان عمر أخيه س سنة، فاكتب عبارة جبرية تمثل عمر أحمد."]],
    ["p17", 3, "معادلات الجمع والطرح", ["حل المعادلة: س + ٧ = ٣", "حل المعادلة: ن − ٥ = −٩", "حل المعادلة: ص − ٤ = ١١"]],
    ["p18", 3, "معادلات الضرب", ["حل المعادلة: ٦س = ٤٢", "حل المعادلة: −٥ن = ٣٥", "اشترى ماجد ٤ أقلام بـ ٢٠ ريالًا. اكتب معادلة وحلّها لتجد سعر القلم الواحد."]],
    ["p19", 3, "استراتيجية حل المسألة (الحل عكسيًّا)", ["فكّرت في عدد، ضربته في ٢ ثم أضفت إليه ٥ فكان الناتج ١٧. ما العدد؟", "أنفق فهد نصف ما معه، ثم أنفق ٨ ريالات فبقي معه ١٢ ريالًا. كم كان معه في البداية؟", "انتهت حصة الرياضيات الساعة ١٠:٣٠ ومدتها ٤٥ دقيقة، وقد بدأت بعد انتهاء الفسحة مباشرة. إذا كانت مدة الفسحة ٢٠ دقيقة، فمتى بدأت الفسحة؟"]],
    ["p20", 3, "المعادلات ذات الخطوتين", ["حل المعادلة: ٢س + ٣ = ١١", "حل المعادلة: ٣ن − ٤ = ١٤", "حل المعادلة: −٢م + ٥ = ١٣"]],
    ["p21", 3, "القياس: المحيط والمساحة", ["أوجد محيط مستطيل طوله ٩ سم وعرضه ٥ سم.", "أوجد مساحة مستطيل طوله ١٢ م وعرضه ٧ م.", "مربع محيطه ٣٦ سم. أوجد طول ضلعه، ثم أوجد مساحته."]],
    ["p22", 3, "التمثيل البياني للدوال", ["أكمل: أوجد قيم ص في الدالة ص = س + ٢ عندما س = ٠ ، ١ ، ٢ ، ثم اكتب الأزواج المرتبة.", { t: "مثّل الدالة ص = ٢س بيانيًّا.", plot: 1 }, "هل تقع النقطة (٣ ، ٧) على التمثيل البياني للدالة ص = ٢س + ١؟ وضّح."]],
  ] },
  g3: { t: "الثالث المتوسط", L: [
    ["m1", 1, "كتابة المعادلات", ["اكتب معادلة تمثل الجملة: ثلاثة أمثال عدد مضافًا إليها ٥ يساوي ٢٦", "مثلث متطابق الأضلاع طول ضلعه س سم ومحيطه ٤٥ سم. اكتب معادلة تمثل ذلك.", "اكتب جملة لفظية تمثل المعادلة: ٢س − ٧ = ١٣"]],
    ["m2", 1, "حل المعادلات ذات الخطوة الواحدة", ["حل المعادلة: س − ١٤ = −٦", "حل المعادلة: {ن/٧} = −٣", "حل المعادلة: −٩م = ٥٤"]],
    ["m3", 1, "حل المعادلات المتعددة الخطوات", ["حل المعادلة: ٥س − ٨ = ١٧", "حل المعادلة: {ن/٣} + ٤ = ١٠", "حل المعادلة: ٢(س + ٦) = ٢٢"]],
    ["m4", 1, "حل المعادلات التي تحتوي متغيرًا في طرفيها", ["حل المعادلة: ٧س − ٤ = ٣س + ١٢", "حل المعادلة: ٢(ن − ٣) = ٥ن + ٩", "حدّد عدد حلول المعادلة: ٤س + ١ = ٤(س − ١)"]],
    ["m5", 1, "حل المعادلات التي تتضمن القيمة المطلقة", ["حل المعادلة: |س| = ٩", "حل المعادلة: |س − ٤| = ١٠", "حل المعادلة: |٢س + ١| = −٥"]],
    ["m6", 2, "العلاقات", ["اكتب مجال العلاقة ومداها: {(١ ، ٣) ، (٢ ، ٥) ، (٤ ، −١)}", "أوجد العلاقة العكسية للعلاقة: {(٢ ، ٧) ، (−٣ ، ٤)}", "في العلاقة بين عدد ساعات المذاكرة والدرجة التي يحصل عليها الطالب، حدّد المتغير المستقل والمتغير التابع."]],
    ["m7", 2, "الدوال", ["هل العلاقة {(١ ، ٤) ، (٢ ، ٥) ، (١ ، ٦)} دالة؟ وضّح.", "إذا كانت د(س) = ٣س − ٢ ، فأوجد د(٤)", "إذا كانت د(س) = س^٢ + ١ ، فأوجد د(−٣)"]],
    ["m8", 2, "تمثيل المعادلات الخطية بيانيًّا", ["هل المعادلة ص = ٣س − ٥ خطية؟ إذا كانت كذلك فاكتبها بالصورة القياسية.", "أوجد المقطع السيني والمقطع الصادي للمستقيم: ٢س + ٣ص = ١٢", { t: "مثّل المعادلة ص = س + ١ بيانيًّا.", plot: 1 }]],
    ["m9", 3, "التمثيل البياني بصيغة الميل والمقطع", ["حدّد الميل والمقطع الصادي للمستقيم: ص = −٤س + ٧", "اكتب بصيغة الميل والمقطع معادلة المستقيم الذي ميله ٣ ومقطعه الصادي −٢", { t: "مثّل المعادلة ص = ٢س − ١ بيانيًّا.", plot: 1 }]],
    ["m10", 3, "كتابة المعادلات بصيغة الميل والمقطع", ["اكتب معادلة المستقيم المار بالنقطة (٢ ، ٥) وميله ٣ بصيغة الميل والمقطع.", "اكتب معادلة المستقيم المار بالنقطتين (٠ ، ٤) ، (٢ ، ٨) بصيغة الميل والمقطع.", "تتقاضى شركة اتصالات ٣٠ ريالًا رسومًا ثابتة و٢ ريال عن كل جيجابايت. اكتب معادلة تمثل التكلفة ص لعدد س من الجيجابايت."]],
    ["m11", 3, "كتابة المعادلات بصيغة الميل ونقطة", ["اكتب بصيغة الميل ونقطة معادلة المستقيم المار بالنقطة (٤ ، −١) وميله ٢", "اكتب بصيغة الميل ونقطة معادلة المستقيم المار بالنقطة (−٢ ، ٣) وميله −٥", "اكتب المعادلة ص − ٦ = ٣(س − ١) بصيغة الميل والمقطع."]],
    ["m12", 3, "المستقيمات المتوازية والمتعامدة", ["ما ميل المستقيم الموازي للمستقيم ص = ٤س + ١؟", "ما ميل المستقيم العمودي على المستقيم ص = −٣س + ٢؟", "اكتب معادلة المستقيم المار بالنقطة (٠ ، ٥) والموازي للمستقيم ص = ٢س − ٣"]],
    ["m13", 4, "حل المتباينات بالجمع أو بالطرح", ["حل المتباينة: س + ٨ > ١٣", "حل المتباينة: ن − ٦ ≤ −٢", "يحتاج فهد إلى ٥٠ نقطة على الأقل للفوز بجائزة، ومعه الآن ٣٢ نقطة. اكتب متباينة وحلّها لتجد عدد النقاط التي يحتاج إليها."]],
    ["m14", 4, "حل المتباينات بالضرب أو بالقسمة", ["حل المتباينة: ٤س < ٢٨", "حل المتباينة: −٣ن ≥ ١٢", "حل المتباينة: {س/−٢} > ٥"]],
    ["m15", 4, "حل المتباينات المتعددة الخطوات", ["حل المتباينة: ٢س + ٥ < ١٧", "حل المتباينة: −٤ن + ٣ ≥ ١٩", "حل المتباينة: ٣(س − ٢) > ٥س + ٤"]],
    ["m16", 4, "حل المتباينات المركبة", ["حل المتباينة: −٣ < س + ٢ < ٥", "حل المتباينة: س − ١ < ٢ أو س + ٤ > ١٠", "اكتب متباينة مركبة تمثل: عدد أكبر من −٢ وأصغر من أو يساوي ٤"]],
    ["m17", 4, "متباينات القيمة المطلقة", ["حل المتباينة: |س| < ٦", "حل المتباينة: |س − ٣| ≥ ٢", "حل المتباينة: |س + ٢| < −١"]],
  ] },
};

// ════════════════════════════════════════════════════════════════
// 📐 الخطط العلاجية — أسئلة علاجية لكل طالب بحسب الدروس التي يحتاج تقويتها
//   الطالب: يحل في صفحته بنفس تصميم الورقة الأصلية، ويُحفظ مباشرة، ثم يسلّم للمعلم
//   المعلم: متابعة الإنجاز لكل طالب، التصحيح (✓ ½ ✗) والتغذية الراجعة، تعديل الأسئلة والدروس، الاستيراد والطباعة
//   البيانات:  school-rem/plans/{pid}   school-rem/ans/{pid}/{sid}
// ════════════════════════════════════════════════════════════════
const NODE = "school-rem";
const G1 = "#1f5f45", G2 = "#2e7d5b", G3 = "#e8f3ed", GOLD = "#c9a227", GOLDL = "#fdf8e6";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {}); const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const CHN = ["", "الفصل الأول", "الفصل الثاني", "الفصل الثالث", "الفصل الرابع", "الفصل الخامس", "الفصل السادس"];
const GRADE = { g1: "الأول المتوسط", g2: "الثاني المتوسط", g3: "الثالث المتوسط" };
const pid0 = () => "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const nrm = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const lev = (a, b) => { if (a === b) return 0; if (Math.abs(a.length - b.length) > 1) return 2; const m = a.length, n = b.length; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const teq = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && lev(a, b) <= 1);
const nameScore = (a, b) => { const A = nrm(a).split(" ").filter(w => !["بن", "ابن"].includes(w)), B = nrm(b).split(" ").filter(w => !["بن", "ابن"].includes(w)); if (!A.length || !B.length) return 0; let m = 0; A.forEach(w => { if (B.some(x => teq(w, x))) m++; }); return m / Math.max(A.length, Math.min(B.length, 4)); };
const sameName = (a, b) => nrm(a) === nrm(b) || nameScore(a, b) >= .75;
const lessonOf = (g, id) => { const B = REM_BANK[g]; const L = B && B.L.find(x => x[0] === id); return L ? { id: L[0], ch: L[1], t: L[2], q: L[3].map(q => (typeof q === "string" ? { t: q } : q)) } : null; };
// أسئلة الطالب: دروسه بالترتيب + تعديلات المعلم (نص بديل) + أسئلة مضافة
function sheetOf(plan, sid) {
  const S = obj(obj(plan.stu)[sid]); const qx = obj(plan.qx), add = obj(plan.add); let n = 0;
  return arr(S.ls).map(id => { const L = lessonOf(plan.g, id) || (obj(plan.cl)[id] ? { id, ch: obj(plan.cl)[id].ch || 1, t: obj(plan.cl)[id].t, q: [] } : null); if (!L) return null;
    const qs = [...L.q.map((q, i) => ({ ...q, k: `${id}_${i}` })), ...arr(add[id]).map((t, i) => ({ t, k: `${id}_a${i}`, extra: 1 }))].map(q => ({ ...q, t: qx[q.k] ?? q.t, n: ++n }));
    return { ...L, qs }; }).filter(Boolean);
}
const nQ = sh => sh.reduce((a, L) => a + L.qs.length, 0);
const answered = (sh, A) => { const a = obj(A.a), p = obj(A.p); return sh.reduce((s, L) => s + L.qs.filter(q => String(a[q.k] || "").trim() || arr(p[q.k]).length).length, 0); };
const scoreOf = (sh, A) => { const f = obj(A.fb); let t = 0, m = 0; sh.forEach(L => L.qs.forEach(q => { const x = obj(f[q.k]).m; if (x) { t++; m += x === "ok" ? 1 : x === "half" ? .5 : 0; } })); return t ? Math.round(100 * m / nQ(sh)) : null; };
const ST = { none: ["لم يبدأ", "#64748b", "#f1f5f9"], wip: ["قيد الحل", "#a16207", "#fef3c7"], sub: ["سلّم للمعلم", "#1d4ed8", "#dbeafe"], rev: ["صُحّح", "#15803d", "#dcfce7"], ret: ["أُعيد للتصحيح", "#b91c1c", "#fee2e2"] };
const FB = { ok: ["✓", "صحيح", "#15803d", "#dcfce7"], half: ["½", "جزئي", "#b45309", "#fef3c7"], no: ["✗", "يحتاج مراجعة", "#b91c1c", "#fee2e2"] };

// نص رياضي: ^ أس، {أ/ب} كسر
function MT({ t }) {
  const parts = []; const re = /\{([^{}/]+)\/([^{}]+)\}|([^\s^]+)\^([^\s،,]+)/g; let i = 0, m; const s = String(t || "");
  while ((m = re.exec(s))) { if (m.index > i) parts.push(s.slice(i, m.index)); if (m[1]) parts.push(<span key={m.index} className="rm-fr"><span>{m[1]}</span><span>{m[2]}</span></span>); else parts.push(<span key={m.index}>{m[3]}<sup>{m[4]}</sup></span>); i = re.lastIndex; }
  if (i < s.length) parts.push(s.slice(i)); return <>{parts}</>;
}
const mtHTML = t => esc(t).replace(/\{([^{}/]+)\/([^{}]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>').replace(/([^\s^]+)\^([^\s،,]+)/g, "$1<sup>$2</sup>");

// مستوى إحداثي (−٥..٥): نقاط معروضة + نقاط يرسمها الطالب
function Plane({ pts = [], val = [], onChange, ro, size = 210 }) {
  const N = 5, c = size / 2, u = size / (2 * N + 1.4); const X = x => c + x * u, Y = y => c - y * u;
  const tap = e => { if (ro || !onChange) return; const r = e.currentTarget.getBoundingClientRect(); const sx = (e.clientX - r.left) * size / r.width, sy = (e.clientY - r.top) * size / r.height; const x = Math.round((sx - c) / u), y = Math.round((c - sy) / u); if (Math.abs(x) > N || Math.abs(y) > N) return; const has = val.some(p => p[0] === x && p[1] === y); onChange(has ? val.filter(p => !(p[0] === x && p[1] === y)) : [...val, [x, y]].slice(-12)); };
  const L = []; for (let i = -N; i <= N; i++) { L.push(<line key={"v" + i} x1={X(i)} y1={Y(-N)} x2={X(i)} y2={Y(N)} stroke="#cfe0d6" strokeWidth=".8" />, <line key={"h" + i} x1={X(-N)} y1={Y(i)} x2={X(N)} y2={Y(i)} stroke="#cfe0d6" strokeWidth=".8" />); }
  const sv = [...val].sort((a, b) => a[0] - b[0]);
  return <svg viewBox={`0 0 ${size} ${size}`} style={{ width: "100%", maxWidth: size, touchAction: "manipulation", cursor: ro ? "default" : "crosshair", direction: "ltr" }} onClick={tap}>
    <rect x="0" y="0" width={size} height={size} fill="#fff" />{L}
    <line x1={X(-N) - 8} y1={c} x2={X(N) + 8} y2={c} stroke="#334155" strokeWidth="1.4" /><line x1={c} y1={Y(N) - 8} x2={c} y2={Y(-N) + 8} stroke="#334155" strokeWidth="1.4" />
    <text x={X(N) + 6} y={c - 5} fontSize="10" fill="#334155">س</text><text x={c + 5} y={Y(N) - 2} fontSize="10" fill="#334155">ص</text><text x={c - 9} y={c + 11} fontSize="9" fill="#334155">و</text>
    {sv.length > 1 && <polyline points={sv.map(p => `${X(p[0])},${Y(p[1])}`).join(" ")} fill="none" stroke="#1d4ed8" strokeWidth="1.6" strokeDasharray="4 3" />}
    {pts.map(([x, y, l], i) => <g key={i}><circle cx={X(x)} cy={Y(y)} r="3.6" fill="#b3402e" /><text x={X(x) - 4} y={Y(y) - 6} fontSize="11" fontWeight="700" fill="#b3402e">{l}</text></g>)}
    {val.map(([x, y], i) => <g key={"m" + i}><circle cx={X(x)} cy={Y(y)} r="4.2" fill="#1d4ed8" stroke="#fff" strokeWidth="1.2" /><text x={X(x) + 5} y={Y(y) + 12} fontSize="8.5" fill="#1d4ed8" fontWeight="700">({ar(x)}،{ar(y)})</text></g>)}
  </svg>;
}
const planeSVG = (pts = [], val = [], size = 150) => { const N = 5, c = size / 2, u = size / (2 * N + 1.4); const X = x => c + x * u, Y = y => c - y * u; let g = ""; for (let i = -N; i <= N; i++) g += `<line x1="${X(i)}" y1="${Y(-N)}" x2="${X(i)}" y2="${Y(N)}" stroke="#cfe0d6" stroke-width=".7"/><line x1="${X(-N)}" y1="${Y(i)}" x2="${X(N)}" y2="${Y(i)}" stroke="#cfe0d6" stroke-width=".7"/>`;
  const sv = [...val].sort((a, b) => a[0] - b[0]);
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="direction:ltr">${g}<line x1="${X(-N) - 6}" y1="${c}" x2="${X(N) + 6}" y2="${c}" stroke="#334155" stroke-width="1.2"/><line x1="${c}" y1="${Y(N) - 6}" x2="${c}" y2="${Y(-N) + 6}" stroke="#334155" stroke-width="1.2"/><text x="${X(N) + 2}" y="${c - 4}" font-size="8">س</text><text x="${c + 4}" y="${Y(N) - 1}" font-size="8">ص</text>${sv.length > 1 ? `<polyline points="${sv.map(p => `${X(p[0])},${Y(p[1])}`).join(" ")}" fill="none" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="3 2"/>` : ""}${pts.map(([x, y, l]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3" fill="#b3402e"/><text x="${X(x) - 3}" y="${Y(y) - 5}" font-size="9" fill="#b3402e" font-weight="700">${l}</text>`).join("")}${val.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.4" fill="#1d4ed8"/>`).join("")}</svg>`; };

const CSS = `.rm{direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#1f2937;display:grid;gap:12px}.rm *{box-sizing:border-box}
@keyframes rmUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@keyframes rmShine{0%{left:-50%}100%{left:130%}}@keyframes rmPulse{0%,100%{box-shadow:0 0 0 0 rgba(201,162,39,.5)}50%{box-shadow:0 0 0 7px rgba(201,162,39,0)}}
.rm-page{background:#fff;border:1.5px solid ${G1};border-radius:18px;padding:16px 16px 20px;box-shadow:0 10px 30px -18px rgba(31,95,69,.6)}
.rm-top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;font-weight:800;font-size:12.5px;color:${G1};line-height:1.9;border-bottom:1.5px solid ${G1};padding-bottom:8px}.rm-top .c{text-align:center;color:#6b7280;font-weight:700}.rm-top .l{text-align:left}
.rm-ban{position:relative;overflow:hidden;margin:12px 0 10px;border-radius:14px;padding:12px 18px;color:#fff;background:linear-gradient(110deg,${G2},${G1} 70%,#174a36)}.rm-ban:after{content:"";position:absolute;top:0;bottom:0;width:35%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.12),transparent);animation:rmShine 6s infinite}.rm-ban b{display:block;font-size:22px;font-weight:900}.rm-ban small{font-size:12.5px;opacity:.92;font-weight:700}
.rm-info{display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px}.rm-info div{background:${GOLDL};border:1.5px solid ${GOLD};border-radius:12px;padding:8px 12px;font-size:13px;font-weight:700}.rm-info b{font-size:15px;font-weight:900;color:${G1}}
.rm-ls{margin-top:12px;border:1px solid #cfe0d6;border-radius:14px;overflow:hidden;animation:rmUp .45s both}.rm-lh{display:flex;align-items:center;gap:10px;background:${G3};padding:8px 12px;border-bottom:1px solid #cfe0d6}.rm-lh .ch{background:${G1};color:#fff;border-radius:8px;padding:2px 10px;font-size:11.5px;font-weight:800}.rm-lh b{font-size:15.5px;color:${G1};font-weight:900}
.rm-qs{display:grid;grid-template-columns:repeat(3,1fr)}.rm-q{padding:10px 12px;border-inline-start:1.5px dashed #d6e4dc;display:grid;gap:6px;align-content:start}.rm-q:first-child{border-inline-start:none}
@media(max-width:820px){.rm-qs{grid-template-columns:1fr}.rm-q{border-inline-start:none;border-top:1.5px dashed #d6e4dc}.rm-q:first-child{border-top:none}.rm-info{grid-template-columns:1fr 1fr}.rm-info div:first-child{grid-column:1/-1}.rm-top{font-size:11px}}
.rm-qt{display:flex;gap:8px;align-items:flex-start;font-size:14px;font-weight:700;line-height:1.85}.rm-n{flex:none;width:26px;height:26px;border-radius:50%;background:${GOLD};color:#fff;display:grid;place-items:center;font-size:12.5px;font-weight:900}
.rm-ta{width:100%;min-height:120px;resize:vertical;border:none;outline:none;font:inherit;font-size:15px;font-weight:700;color:#1d4ed8;line-height:30px;padding:2px 4px;background:repeating-linear-gradient(to bottom,transparent 0,transparent 29px,#d9e6de 29px,#d9e6de 30px);background-attachment:local}.rm-ta:focus{background-color:#fbfffc}.rm-ta[readonly]{cursor:default}
.rm-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;font-size:.8em;line-height:1.1;margin:0 2px}.rm-fr span:first-child{border-bottom:1.3px solid currentColor;padding:0 2px}
.rm-fb{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.rm-fb button{font:inherit;font-weight:900;font-size:13px;border-radius:999px;padding:2px 11px;cursor:pointer;border:1.5px solid #e5e7eb;background:#fff}
.rm-chip{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:900}
.rm-btn{font:inherit;font-weight:900;font-size:13.5px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:${G1};padding:8px 14px;cursor:pointer}.rm-btn.p{background:${G1};border-color:${G1};color:#fff}.rm-btn.g{background:${GOLD};border-color:${GOLD};color:#fff}.rm-btn:disabled{opacity:.5;cursor:not-allowed}
.rm-bar{height:10px;background:#e5efe9;border-radius:9px;overflow:hidden}.rm-bar i{display:block;height:100%;background:linear-gradient(90deg,${G2},${GOLD});border-radius:9px;transition:width .8s}
.rm-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:14px;box-shadow:0 4px 16px rgba(15,23,42,.05);animation:rmUp .45s both}
.rm-hero{position:relative;overflow:hidden;border-radius:22px;padding:18px 20px;color:#fff;background:linear-gradient(120deg,#174a36,${G1},${G2});border-bottom:5px solid ${GOLD}}.rm-hero:after{content:"";position:absolute;top:0;bottom:0;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.12),transparent);animation:rmShine 6s infinite}
.rm-inp{font:inherit;font-size:14px;font-weight:700;border:1.5px solid #e2e8f0;border-radius:11px;padding:7px 10px;width:100%}.rm-sticky{position:sticky;bottom:8px;z-index:4;display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:rgba(255,255,255,.95);backdrop-filter:blur(6px);border:1.5px solid ${G1};border-radius:16px;padding:8px 12px;box-shadow:0 10px 24px -14px rgba(31,95,69,.8)}`;
const Wrap = ({ children }) => <div className="rm"><style>{CSS}</style>{children}</div>;

// ══════════ الورقة (مشتركة: الطالب يحل / المعلم يصحح أو يعرض) ══════════
function Sheet({ api, plan, sid, A, mode, setA, onFb }) {
  const S = obj(obj(plan.stu)[sid]); const sh = useMemo(() => sheetOf(plan, sid), [plan, sid]); const a = obj(A.a), p = obj(A.p), fb = obj(A.fb);
  const ro = mode !== "solve" || ["sub", "rev"].includes(A.st);
  return <div className="rm-page">
    <div className="rm-top"><div>المملكة العربية السعودية<br />وزارة التعليم<br />إدارة التعليم بمحافظة جدة<br />{api.school}</div><div className="c">{plan.subj || "الرياضيات"}<br />{plan.term || "الفصل الدراسي الأول"}<br />١٤٤٨هـ</div><div className="l">الصف: {GRADE[plan.g] || ""} / {ar(String(plan.ck || "").split("-")[1] || "")}<br />التاريخ: {A.subAt ? new Date(A.subAt).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab") : "...... / ...... / ١٤٤٨هـ"}</div></div>
    <div className="rm-ban"><b>{plan.title || "أسئلة علاجية في الرياضيات"}</b><small>أسئلة في الدروس التي يحتاج الطالب إلى تقويتها ، أجب عنها في المساحة المخصصة لكل سؤال</small></div>
    <div className="rm-info"><div>اسم الطالب: <b>{S.n}</b></div><div>عدد الدروس: <b>{ar(sh.length)}</b></div><div>عدد الأسئلة: <b>{ar(nQ(sh))}</b></div></div>
    {sh.map((L, li) => <div key={L.id} className="rm-ls" style={{ animationDelay: Math.min(li, 8) * 50 + "ms" }}>
      <div className="rm-lh"><span className="ch">{CHN[L.ch] || ""}</span><b>{L.t}</b></div>
      <div className="rm-qs">{L.qs.map(q => { const f = obj(fb[q.k]); const F = FB[f.m]; return <div key={q.k} className="rm-q" style={F ? { background: F[3] + "55" } : null}>
        <div className="rm-qt"><span className="rm-n">{ar(q.n)}</span><span style={{ flex: 1 }}><MT t={q.t} /></span>{F && <span className="rm-chip" style={{ background: F[2], color: "#fff" }} title={F[1]}>{F[0]}</span>}</div>
        {(q.pts || q.plot) && <Plane pts={q.pts || []} val={arr(p[q.k])} ro={ro} onChange={v => setA && setA(o => ({ ...o, p: { ...obj(o.p), [q.k]: v } }))} />}
        {(q.plot && !ro) ? <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700 }}>اضغط على المستوى لتعيين النقاط (اضغط النقطة مرة أخرى لحذفها)</div> : null}
        <textarea className="rm-ta" readOnly={ro} value={a[q.k] || ""} placeholder={ro ? "" : "اكتب حلّك هنا…"} onChange={e => setA && setA(o => ({ ...o, a: { ...obj(o.a), [q.k]: e.target.value } }))} style={q.pts || q.plot ? { minHeight: 64 } : null} />
        {mode === "review" && <div className="rm-fb">{Object.entries(FB).map(([k, v]) => <button key={k} style={f.m === k ? { background: v[2], borderColor: v[2], color: "#fff" } : { color: v[2] }} onClick={() => onFb(q.k, { ...f, m: f.m === k ? "" : k })}>{v[0]} {v[1]}</button>)}<input className="rm-inp" style={{ flex: "1 1 160px", padding: "4px 8px", fontSize: 13 }} placeholder="تعليق للطالب…" value={f.t || ""} onChange={e => onFb(q.k, { ...f, t: e.target.value })} /></div>}
        {mode !== "review" && f.t ? <div style={{ fontSize: 12.5, fontWeight: 800, color: F ? F[2] : "#334155", background: "#fff", borderRadius: 8, padding: "4px 8px", border: "1px dashed #cbd5e1" }}>💬 {f.t}</div> : null}
      </div>; })}</div>
    </div>)}
  </div>;
}

// ══════════ صفحة الطالب (بوابة الطالب وولي الأمر) ══════════
export function RemStudent({ api, me }) {
  const [P, setP] = useState(null); const [cur, setCur] = useState(null); const [A, setA0] = useState(null); const [msg, setMsg] = useState(""); const tm = useRef(0); const Ar = useRef(null);
  useEffect(() => { (async () => { const all = obj(await api.maGet(`${NODE}/plans`)); const L = Object.entries(all).map(([id, x]) => ({ ...x, id })).map(x => { const st = obj(x.stu); const sid = st[me.sid] ? me.sid : Object.keys(st).find(k => (!x.ck || !me.ck || x.ck === me.ck) && sameName(st[k].n, me.name)); return sid ? { ...x, _sid: sid } : null; }).filter(Boolean).filter(x => !x.hide); setP(L); if (L.length === 1) open(L[0]); })().catch(() => setP([])); }, []);
  const open = async x => { setCur(x); const a = obj(await api.maGet(`${NODE}/ans/${x.id}/${x._sid}`)); setA0(a); Ar.current = a; };
  const setA = f => { setA0(o => { const n = f(o); Ar.current = n; return n; }); setMsg("✍️ …"); clearTimeout(tm.current); tm.current = setTimeout(async () => { const n = { ...Ar.current, st: Ar.current.st === "rev" ? "rev" : "wip", at: Date.now() }; const ok = await api.maPut(`${NODE}/ans/${cur.id}/${cur._sid}`, n); setMsg(ok === false ? "⚠️ لم يُحفظ — تحقق من الاتصال" : "☁️ حُفظ تلقائياً"); }, 900); };
  const submit = async () => { const sh = sheetOf(cur, cur._sid); const d = answered(sh, A), t = nQ(sh); if (d < t && !window.confirm(`أجبت عن ${ar(d)} من ${ar(t)} سؤالاً. هل تريد التسليم الآن؟`)) return; clearTimeout(tm.current); const n = { ...Ar.current, st: "sub", subAt: Date.now(), at: Date.now() }; const ok = await api.maPut(`${NODE}/ans/${cur.id}/${cur._sid}`, n); if (ok === false) { setMsg("⚠️ تعذّر التسليم"); return; } setA0(n); setMsg("✅ سُلّمت الأسئلة للمعلم");
    try { api.push && api.push({ to: { names: [cur.teacher] }, title: "📐 تسليم أسئلة علاجية", body: `${obj(cur.stu[cur._sid]).n} — ${api.className ? api.className(cur.ck) : cur.ck}`, url: "/#teacher:remedial" }); } catch {} };
  if (P === null) return <Wrap><div className="rm-card" style={{ textAlign: "center" }}>⏳</div></Wrap>;
  if (!P.length) return <Wrap><div className="rm-card" style={{ textAlign: "center", color: "#64748b", fontWeight: 800 }}>لا توجد أسئلة علاجية مخصصة لك حالياً 🌟</div></Wrap>;
  if (!cur || !A) return <Wrap><div className="rm-hero"><b style={{ fontSize: 19 }}>📐 أسئلتي العلاجية</b></div>{P.map(x => <button key={x.id} className="rm-card rm-btn" style={{ textAlign: "right" }} onClick={() => open(x)}>{x.title} — {x.subj}</button>)}</Wrap>;
  const sh = sheetOf(cur, cur._sid); const d = answered(sh, A), t = nQ(sh); const st = A.st || (d ? "wip" : "none"); const S = ST[st]; const sc = scoreOf(sh, A);
  return <Wrap>
    <div className="rm-hero"><div style={{ position: "relative", zIndex: 1, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 34 }}>📐</span><div style={{ flex: 1 }}><b style={{ fontSize: 19, display: "block" }}>أسئلتي العلاجية — {cur.subj}</b><small style={{ fontWeight: 700, opacity: .92 }}>المعلم: {cur.teacher} • أجب في المساحة المخصصة، وتُحفظ إجاباتك تلقائياً، ثم اضغط «تسليم للمعلم»</small></div>
      <span className="rm-chip" style={{ background: S[2], color: S[1], fontSize: 13 }}>{S[0]}</span>{sc != null && st === "rev" && <span className="rm-chip" style={{ background: GOLD, color: "#fff", fontSize: 15 }}>الدرجة {ar(sc)}٪</span>}</div>
      <div className="rm-bar" style={{ marginTop: 12, position: "relative", zIndex: 1 }}><i style={{ width: `${t ? 100 * d / t : 0}%` }} /></div><div style={{ fontSize: 12, fontWeight: 800, marginTop: 4, position: "relative", zIndex: 1 }}>أنجزت {ar(d)} من {ar(t)} سؤالاً</div></div>
    {A.gfb && <div className="rm-card" style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}><b style={{ color: G1 }}>💬 تغذية راجعة من المعلم</b><div style={{ fontWeight: 700, lineHeight: 1.9, whiteSpace: "pre-wrap", marginTop: 4 }}>{A.gfb}</div></div>}
    {st === "ret" && <div className="rm-card" style={{ background: "#fef2f2", borderColor: "#fecaca", fontWeight: 800, color: "#991b1b" }}>↩️ أعاد المعلم الورقة لك: راجع الأسئلة المعلّمة بـ ✗ و½ وعدّل حلّك ثم سلّمها مرة أخرى.</div>}
    <Sheet api={api} plan={cur} sid={cur._sid} A={A} mode="solve" setA={setA} />
    <div className="rm-sticky"><b style={{ color: G1 }}>{ar(d)}/{ar(t)}</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b", flex: 1 }}>{msg}</span><button className="rm-btn" onClick={() => api.print(remPrintHTML(api, cur, [cur._sid], { [cur._sid]: A }))}>🖨️ طباعة</button>{!["sub", "rev"].includes(st) && <button className="rm-btn p" onClick={submit}>📨 تسليم للمعلم</button>}</div>
  </Wrap>;
}

// ══════════ صفحة المعلم: المتابعة والتصحيح والتعديل ══════════
export function RemTeacher({ api, me, admin }) {
  const [P, setP] = useState(null); const [ANS, setANS] = useState({}); const [pid, setPid] = useState(""); const [sid, setSid] = useState(""); const [mode, setMode] = useState("list"); const [msg, setMsg] = useState(""); const [imp, setImp] = useState(null); const [ros, setRos] = useState(null);
  const say = t => { setMsg(t); clearTimeout(say.t); say.t = setTimeout(() => setMsg(""), 3000); };
  const load = async () => { const all = obj(await api.maGet(`${NODE}/plans`)); const L = Object.entries(all).map(([id, x]) => ({ ...x, id })).filter(x => admin || sameName(x.teacher, me.name)).sort((a, b) => String(a.ck).localeCompare(String(b.ck))); setP(L); const an = {}; await Promise.all(L.map(async x => { an[x.id] = obj(await api.maGet(`${NODE}/ans/${x.id}`)); })); setANS(an); if (L.length && !pid) setPid(L[0].id); };
  useEffect(() => { load().catch(() => setP([])); }, []);
  const plan = P && P.find(x => x.id === pid); const A = obj(obj(ANS[pid])[sid]);
  const savePlan = async (n, m) => { await api.maPut(`${NODE}/plans/${n.id}`, (({ id, ...r }) => r)(n)); setP(L => { const i = L.findIndex(x => x.id === n.id); return i < 0 ? [...L, n] : L.map(x => x.id === n.id ? n : x); }); if (m) say(m); };
  const setAns = (o, m) => { setANS(X => ({ ...X, [pid]: { ...obj(X[pid]), [sid]: o } })); clearTimeout(setAns.t); setAns.t = setTimeout(async () => { const ok = await api.maPut(`${NODE}/ans/${pid}/${sid}`, o); say(ok === false ? "⚠️ تعذّر الحفظ" : m || "☁️ حُفظ"); }, 700); };
  const onFb = (k, v) => setAns({ ...A, fb: { ...obj(A.fb), [k]: v } });
  const finish = async st => { const o = { ...A, st, revAt: Date.now(), rev: me.name }; setANS(X => ({ ...X, [pid]: { ...obj(X[pid]), [sid]: o } })); await api.maPut(`${NODE}/ans/${pid}/${sid}`, o); try { api.push && api.push({ to: { uids: ["s_" + sid] }, title: st === "rev" ? "✅ صحّح المعلم أسئلتك العلاجية" : "↩️ أعاد المعلم أسئلتك العلاجية للمراجعة", body: plan.title, url: "/" }); } catch {} say(st === "rev" ? "✅ اعتُمد التصحيح ويظهر للطالب مع التغذية الراجعة" : "↩️ أُعيدت الورقة للطالب ليعدّل"); };
  const doImport = async file => { const txt = await file.text(); let J; try { J = JSON.parse(txt); } catch { alert("ملف غير صالح"); return; } if (J.type !== "rem-import") { alert("هذا ليس ملف استيراد الخطط العلاجية"); return; } const R = await api.roster(); setRos(R);
    setImp(arr(J.plans).map(p => ({ ...p, students: arr(p.students).map(s => { const C = arr(R[p.ck]); let best = null, bs = 0; C.forEach(c => { const v = nameScore(s.n, c.name); if (v > bs) { bs = v; best = c; } }); return { ...s, sid: bs >= .6 ? best.sid : "", sc: bs, rn: bs >= .6 ? best.name : "" }; }) }))); };
  const commitImport = async () => { let n = 0; for (const p of imp) { const stu = {}; p.students.forEach(s => { const k = s.sid || ("x_" + nrm(s.n).replace(/\s+/g, "_")); stu[k] = { n: s.rn || s.n, ls: s.ls }; n++; }); const ex = P.find(x => x.ck === p.ck && x.g === p.g && x.title === p.title); const id = ex ? ex.id : pid0(); await savePlan({ ...(ex || {}), id, ck: p.ck, g: p.g, subj: p.subj, title: p.title, teacher: p.teacher || me.name, term: "الفصل الدراسي الأول", stu: { ...obj(ex && ex.stu), ...stu }, at: Date.now(), by: me.name }); } setImp(null); say(`✅ استُوردت الخطط: ${ar(n)} طالباً`); load(); };

  if (P === null) return <Wrap><div className="rm-card" style={{ textAlign: "center" }}>⏳ جارٍ تحميل الخطط العلاجية…</div></Wrap>;
  const head = <div className="rm-hero"><div style={{ position: "relative", zIndex: 1, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 36 }}>📐</span><div style={{ flex: 1, minWidth: 200 }}><b style={{ fontSize: 20, display: "block" }}>الخطط العلاجية — متابعة إنجاز الطلاب</b><small style={{ fontWeight: 700, opacity: .92 }}>أسئلة علاجية لكل طالب في الدروس التي يحتاج تقويتها • حلّ الطالب محفوظ لحظياً • التصحيح والتغذية الراجعة</small></div>
    {(() => { const all = P.flatMap(x => Object.keys(obj(x.stu)).map(s => obj(obj(ANS[x.id])[s]))); const k = [["طالباً", all.length], ["بدأ الحل", all.filter(a => a.st).length], ["سلّم", all.filter(a => ["sub", "rev"].includes(a.st)).length], ["صُحّح", all.filter(a => a.st === "rev").length]]; return <div style={{ display: "flex", gap: 8 }}>{k.map(([l, v]) => <div key={l} style={{ background: "rgba(255,255,255,.12)", borderRadius: 14, padding: "5px 12px", textAlign: "center" }}><div style={{ fontSize: 20, fontWeight: 900, color: "#fde68a" }}>{ar(v)}</div><div style={{ fontSize: 11, fontWeight: 800 }}>{l}</div></div>)}</div>; })()}</div></div>;
  const tools = <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
    <label className="rm-btn g" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>📥 استيراد خطط (ملف JSON)<input type="file" accept=".json,application/json" style={{ display: "none" }} onChange={e => e.target.files[0] && doImport(e.target.files[0])} /></label>
    <button className="rm-btn" onClick={() => setMode("new")}>➕ خطة جديدة</button>{msg && <b style={{ color: G1 }}>{msg}</b>}</div>;

  if (imp) return <Wrap>{head}<div className="rm-card"><b style={{ color: G1, fontSize: 16 }}>📥 مراجعة الاستيراد — مطابقة الأسماء مع كشوف الفصول</b>
    {imp.map((p, pi) => <div key={pi} style={{ marginTop: 10 }}><b>{GRADE[p.g]} / {ar(p.ck.split("-")[1])} — {ar(p.students.length)} طالباً • المعلم: {p.teacher}</b>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginTop: 6 }}><tbody>{p.students.map((s, si) => <tr key={si} style={{ borderBottom: "1px solid #eef2f7", background: s.sid ? "" : "#fef2f2" }}><td style={{ padding: 4, fontWeight: 800 }}>{s.n}</td><td style={{ padding: 4 }}>{ar(s.ls.length)} دروس</td><td style={{ padding: 4 }}>
        <select className="rm-inp" style={{ padding: "3px 6px", fontSize: 12.5 }} value={s.sid} onChange={e => { const c = arr(ros[p.ck]).find(x => x.sid === e.target.value); setImp(I => I.map((q, i) => i !== pi ? q : { ...q, students: q.students.map((y, j) => j !== si ? y : { ...y, sid: e.target.value, rn: c ? c.name : "" }) })); }}><option value="">⚠️ اختر الطالب من كشف الفصل</option>{arr(ros[p.ck]).map(c => <option key={c.sid} value={c.sid}>{c.name}</option>)}</select></td></tr>)}</tbody></table></div>)}
    <div style={{ display: "flex", gap: 8, marginTop: 10 }}><button className="rm-btn p" onClick={commitImport}>✅ اعتماد الاستيراد</button><button className="rm-btn" onClick={() => setImp(null)}>إلغاء</button><span style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, alignSelf: "center" }}>الطالب غير المطابق يُحفظ باسمه ويظهر له عند دخوله إذا تطابق الاسم</span></div></div></Wrap>;

  if (mode === "new") return <Wrap>{head}<NewPlan api={api} me={me} onCancel={() => setMode("list")} onSave={async n => { await savePlan(n, "✅ أُنشئت الخطة"); setPid(n.id); setMode("list"); }} /></Wrap>;

  if (!P.length) return <Wrap>{head}{tools}<div className="rm-card" style={{ textAlign: "center", color: "#64748b", fontWeight: 800 }}>لا توجد خطط بعد — استورد ملف الخطط أو أنشئ خطة جديدة.</div></Wrap>;

  if (sid && plan && obj(plan.stu)[sid]) { const sh = sheetOf(plan, sid); const d = answered(sh, A), t = nQ(sh); const sc = scoreOf(sh, A); const st = A.st || (d ? "wip" : "none"); const S = obj(plan.stu)[sid];
    return <Wrap>
      <div className="rm-card" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", borderRight: `6px solid ${G1}` }}><button className="rm-btn" onClick={() => setSid("")}>→ الطلاب</button><div style={{ flex: 1 }}><b style={{ fontSize: 17, color: G1 }}>{S.n}</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>{GRADE[plan.g]} / {ar(plan.ck.split("-")[1])} • أنجز {ar(d)} من {ar(t)} {A.at ? `• آخر نشاط ${new Date(A.at).toLocaleString("ar-SA")}` : ""}</div></div>
        <span className="rm-chip" style={{ background: ST[st][2], color: ST[st][1] }}>{ST[st][0]}</span>{sc != null && <span className="rm-chip" style={{ background: GOLD, color: "#fff", fontSize: 14 }}>{ar(sc)}٪</span>}
        <button className="rm-btn" onClick={() => setMode(mode === "edit" ? "list" : "edit")}>{mode === "edit" ? "✓ إنهاء التعديل" : "✏️ تعديل دروس الطالب"}</button><button className="rm-btn" onClick={() => api.print(remPrintHTML(api, plan, [sid], { [sid]: A }))}>🖨️ طباعة</button></div>
      {mode === "edit" && <EditStu plan={plan} sid={sid} onSave={n => savePlan(n, "✅ حُفظ التعديل")} />}
      <Sheet api={api} plan={plan} sid={sid} A={A} mode="review" onFb={onFb} />
      <div className="rm-card"><b style={{ color: G1 }}>💬 التغذية الراجعة العامة للطالب</b><textarea className="rm-inp" rows={3} style={{ marginTop: 6 }} value={A.gfb || ""} onChange={e => setAns({ ...A, gfb: e.target.value })} placeholder="مثال: أحسنت في الأعداد الصحيحة، راجع خطوات حل المعادلات ذات الخطوتين…" />
        <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>{["أحسنت، مستوى متميز 🌟", "أداء جيد، واصل التدريب", "راجع الدروس المعلّمة بـ ✗ مع معلمك", "حلّ الأسئلة الخاطئة مرة أخرى"].map(x => <button key={x} className="rm-btn" style={{ fontSize: 12, padding: "4px 10px" }} onClick={() => setAns({ ...A, gfb: (A.gfb ? A.gfb + "\n" : "") + x })}>{x}</button>)}</div></div>
      <div className="rm-sticky"><b style={{ color: G1, flex: 1 }}>{msg || "التصحيح يُحفظ مباشرة"}</b><button className="rm-btn" onClick={() => finish("ret")}>↩️ إعادة للطالب للتعديل</button><button className="rm-btn p" onClick={() => finish("rev")}>✅ اعتماد التصحيح وإرسال التغذية الراجعة</button></div>
    </Wrap>; }

  const stu = plan ? Object.entries(obj(plan.stu)).map(([k, s]) => { const a = obj(obj(ANS[pid])[k]); const sh = sheetOf(plan, k); const d = answered(sh, a), t = nQ(sh); return { k, s, a, d, t, st: a.st || (d ? "wip" : "none"), sc: scoreOf(sh, a) }; }).sort((x, y) => x.s.n.localeCompare(y.s.n, "ar")) : [];
  return <Wrap>{head}{tools}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 10 }}>{P.map(x => { const ks = Object.keys(obj(x.stu)); const as = ks.map(k => obj(obj(ANS[x.id])[k])); const sub = as.filter(a => ["sub", "rev"].includes(a.st)).length; const pc = ks.length ? Math.round(100 * ks.reduce((s, k) => { const sh = sheetOf(x, k); return s + answered(sh, obj(obj(ANS[x.id])[k])) / Math.max(1, nQ(sh)); }, 0) / ks.length) : 0;
      return <button key={x.id} onClick={() => setPid(x.id)} className="rm-card" style={{ textAlign: "right", cursor: "pointer", font: "inherit", border: pid === x.id ? `2px solid ${G1}` : undefined }}><div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 26 }}>🏫</span><div style={{ flex: 1 }}><b style={{ color: G1, fontSize: 15 }}>{GRADE[x.g]} / {ar(String(x.ck).split("-")[1])}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{x.subj} • {ar(ks.length)} طالباً • {x.teacher}</div></div><b style={{ color: GOLD, fontSize: 18 }}>{ar(pc)}٪</b></div><div className="rm-bar" style={{ marginTop: 8 }}><i style={{ width: pc + "%" }} /></div><div style={{ fontSize: 11.5, fontWeight: 800, color: "#475569", marginTop: 4 }}>سلّم {ar(sub)} • صُحّح {ar(as.filter(a => a.st === "rev").length)}</div></button>; })}</div>
    {plan && <div className="rm-card" style={{ padding: 0, overflow: "auto" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "10px 12px", flexWrap: "wrap" }}><b style={{ color: G1, flex: 1 }}>👥 طلاب {GRADE[plan.g]} / {ar(plan.ck.split("-")[1])}</b>
        <button className="rm-btn" onClick={() => api.print(remPrintHTML(api, plan, stu.map(x => x.k), obj(ANS[pid])))}>🖨️ طباعة أوراق الفصل كاملة</button><button className="rm-btn" onClick={() => api.print(remReportHTML(api, plan, stu))}>📊 تقرير متابعة الفصل</button>
        <button className="rm-btn" onClick={() => { const t = window.prompt("اسم المعلم المسؤول عن هذه الخطة:", plan.teacher || ""); if (t) savePlan({ ...plan, teacher: t.trim() }, "✅ حُفظ"); }}>👨‍🏫 المعلم: {plan.teacher}</button>
        <button className="rm-btn" onClick={() => savePlan({ ...plan, hide: !plan.hide }, plan.hide ? "👁 أُظهرت للطلاب" : "🙈 أُخفيت عن الطلاب")}>{plan.hide ? "👁 إظهار للطلاب" : "🙈 إخفاء عن الطلاب"}</button></div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 700 }}><thead><tr>{["م", "الطالب", "الدروس", "الإنجاز", "الحالة", "الدرجة", "آخر نشاط", ""].map(h => <th key={h} style={{ background: G1, color: "#fff", padding: "8px 6px", borderBottom: `3px solid ${GOLD}` }}>{h}</th>)}</tr></thead>
        <tbody>{stu.map((x, i) => <tr key={x.k} style={{ background: i % 2 ? "#f8fbf9" : "#fff", cursor: "pointer" }} onClick={() => { setSid(x.k); setMode("list"); window.scrollTo(0, 0); }}>
          <td style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>{ar(i + 1)}</td><td style={{ padding: "8px 6px", fontWeight: 900, color: G1 }}>{x.s.n}{String(x.k).startsWith("x_") ? <span title="غير مربوط بكشف الفصل" style={{ marginInlineStart: 4 }}>⚠️</span> : null}</td><td style={{ textAlign: "center" }}>{ar(arr(x.s.ls).length)}</td>
          <td style={{ minWidth: 150, padding: "0 6px" }}><div className="rm-bar"><i style={{ width: `${x.t ? 100 * x.d / x.t : 0}%` }} /></div><small style={{ fontWeight: 800, color: "#475569" }}>{ar(x.d)}/{ar(x.t)}</small></td>
          <td style={{ textAlign: "center" }}><span className="rm-chip" style={{ background: ST[x.st][2], color: ST[x.st][1] }}>{ST[x.st][0]}</span></td><td style={{ textAlign: "center", fontWeight: 900, color: GOLD }}>{x.sc != null ? ar(x.sc) + "٪" : "—"}</td>
          <td style={{ textAlign: "center", fontSize: 11.5, color: "#64748b" }}>{x.a.at ? new Date(x.a.at).toLocaleDateString("ar-SA") : "—"}</td><td style={{ textAlign: "center" }}><span className="rm-btn" style={{ padding: "3px 10px", fontSize: 12 }}>{x.st === "sub" ? "✍️ صحّح" : "فتح"}</span></td></tr>)}</tbody></table>
      <EditPlan plan={plan} onSave={n => savePlan(n, "✅ حُفظت تعديلات الأسئلة")} />
    </div>}
  </Wrap>;
}

// تعديل دروس طالب
function EditStu({ plan, sid, onSave }) {
  const S = obj(obj(plan.stu)[sid]); const B = REM_BANK[plan.g]; const ls = arr(S.ls);
  const tog = id => { const n = ls.includes(id) ? ls.filter(x => x !== id) : B.L.map(x => x[0]).filter(x => x === id || ls.includes(x)); onSave({ ...plan, stu: { ...plan.stu, [sid]: { ...S, ls: n } } }); };
  return <div className="rm-card"><b style={{ color: G1 }}>📚 دروس الطالب ({ar(ls.length)}) — اضغط لإضافة درس أو حذفه</b><div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>{B.L.map(([id, ch, t]) => <button key={id} className="rm-btn" style={{ fontSize: 12.5, padding: "4px 10px", ...(ls.includes(id) ? { background: G1, color: "#fff", borderColor: G1 } : {}) }} onClick={() => tog(id)}>{ls.includes(id) ? "✓ " : "+ "}{t}</button>)}</div></div>;
}
// تعديل نصوص الأسئلة وإضافة أسئلة على مستوى الخطة
function EditPlan({ plan, onSave }) {
  const [open, setOpen] = useState(false); const [L, setL] = useState(""); const B = REM_BANK[plan.g]; const used = new Set(Object.values(obj(plan.stu)).flatMap(s => arr(s.ls)));
  const Ls = B.L.filter(x => used.has(x[0])); const cur = Ls.find(x => x[0] === L) || Ls[0];
  if (!open) return <div style={{ padding: 10 }}><button className="rm-btn" onClick={() => setOpen(true)}>✏️ تعديل نصوص الأسئلة أو إضافة أسئلة للدروس</button></div>;
  const qx = obj(plan.qx), add = obj(plan.add); const id = cur && cur[0];
  return <div style={{ padding: 12, borderTop: "1px solid #e2e8f0", display: "grid", gap: 8 }}><div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: G1 }}>✏️ تعديل الأسئلة (يسري على كل طلاب الفصل)</b><select className="rm-inp" style={{ width: "auto" }} value={id} onChange={e => setL(e.target.value)}>{Ls.map(x => <option key={x[0]} value={x[0]}>{x[2]}</option>)}</select><button className="rm-btn" onClick={() => setOpen(false)}>إغلاق</button></div>
    {cur && cur[3].map((q, i) => { const k = `${id}_${i}`; const t0 = typeof q === "string" ? q : q.t; return <div key={k} style={{ display: "flex", gap: 6 }}><span className="rm-n">{ar(i + 1)}</span><input className="rm-inp" defaultValue={qx[k] ?? t0} onBlur={e => { const v = e.target.value.trim(); if (v !== (qx[k] ?? t0)) onSave({ ...plan, qx: { ...qx, [k]: v === t0 ? undefined : v } }); }} />{qx[k] != null && <button className="rm-btn" title="استعادة النص الأصلي" onClick={() => { const n = { ...qx }; delete n[k]; onSave({ ...plan, qx: n }); }}>↺</button>}</div>; })}
    {arr(add[id]).map((t, i) => <div key={i} style={{ display: "flex", gap: 6 }}><span className="rm-n" style={{ background: G2 }}>+</span><input className="rm-inp" defaultValue={t} onBlur={e => { const A2 = arr(add[id]).slice(); A2[i] = e.target.value; onSave({ ...plan, add: { ...add, [id]: A2 } }); }} /><button className="rm-btn" onClick={() => onSave({ ...plan, add: { ...add, [id]: arr(add[id]).filter((_, j) => j !== i) } })}>✕</button></div>)}
    <button className="rm-btn" style={{ justifySelf: "start" }} onClick={() => { const t = window.prompt("نص السؤال الجديد (استعمل ^ للأس، {أ/ب} للكسر):"); if (t && t.trim()) onSave({ ...plan, add: { ...add, [id]: [...arr(add[id]), t.trim()] } }); }}>➕ إضافة سؤال لهذا الدرس</button>
    <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>⚠️ تعديل نص سؤال أجاب عنه طلاب لا يحذف إجاباتهم.</div></div>;
}
// خطة جديدة يدوياً
function NewPlan({ api, me, onSave, onCancel }) {
  const [g, setG] = useState("g1"); const [ck, setCk] = useState(""); const [R, setR] = useState(null); const [sel, setSel] = useState({}); const [ls, setLs] = useState([]); const [teacher, setTeacher] = useState(me.name); const [title, setTitle] = useState("أسئلة علاجية في الرياضيات");
  useEffect(() => { api.roster().then(setR).catch(() => setR({})); }, []);
  const cks = R ? Object.keys(R).filter(k => k.startsWith(g.slice(1) + "-")).sort() : [];
  const save = () => { const ids = Object.keys(sel).filter(k => sel[k]); if (!ck || !ids.length || !ls.length) { alert("اختر الفصل والطلاب والدروس"); return; } const order = REM_BANK[g].L.map(x => x[0]).filter(x => ls.includes(x)); const stu = {}; ids.forEach(sid => { const c = arr(R[ck]).find(x => x.sid === sid); stu[sid] = { n: c ? c.name : sid, ls: order }; }); onSave({ id: pid0(), g, ck, subj: "الرياضيات", title, teacher, term: "الفصل الدراسي الأول", stu, at: Date.now(), by: me.name }); };
  return <div className="rm-card" style={{ display: "grid", gap: 10 }}><b style={{ color: G1, fontSize: 16 }}>➕ خطة علاجية جديدة</b>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 8 }}><select className="rm-inp" value={g} onChange={e => { setG(e.target.value); setCk(""); setLs([]); }}>{Object.keys(REM_BANK).map(k => <option key={k} value={k}>{GRADE[k]}</option>)}</select><select className="rm-inp" value={ck} onChange={e => { setCk(e.target.value); setSel({}); }}><option value="">اختر الفصل</option>{cks.map(k => <option key={k} value={k}>{api.className ? api.className(k) : k}</option>)}</select><input className="rm-inp" value={teacher} onChange={e => setTeacher(e.target.value)} placeholder="المعلم" /><input className="rm-inp" value={title} onChange={e => setTitle(e.target.value)} /></div>
    {ck && <div><b style={{ fontSize: 13 }}>الطلاب:</b> <button className="rm-btn" style={{ fontSize: 12, padding: "2px 8px" }} onClick={() => setSel(Object.fromEntries(arr(R[ck]).map(c => [c.sid, 1])))}>تحديد الكل</button><div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 6 }}>{arr(R[ck]).map(c => <button key={c.sid} className="rm-btn" style={{ fontSize: 12, padding: "3px 9px", ...(sel[c.sid] ? { background: G1, color: "#fff", borderColor: G1 } : {}) }} onClick={() => setSel(s => ({ ...s, [c.sid]: !s[c.sid] }))}>{c.name}</button>)}</div></div>}
    <div><b style={{ fontSize: 13 }}>الدروس:</b><div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 6 }}>{REM_BANK[g].L.map(([id, ch, t]) => <button key={id} className="rm-btn" style={{ fontSize: 12, padding: "3px 9px", ...(ls.includes(id) ? { background: G1, color: "#fff", borderColor: G1 } : {}) }} onClick={() => setLs(l => l.includes(id) ? l.filter(x => x !== id) : [...l, id])}>{t}</button>)}</div></div>
    <div style={{ display: "flex", gap: 8 }}><button className="rm-btn p" onClick={save}>✅ إنشاء الخطة</button><button className="rm-btn" onClick={onCancel}>إلغاء</button></div></div>;
}

// ══════════ الطباعة: بنفس تصميم الورقة الأصلية مع الإجابات ══════════
export function remPrintHTML(api, plan, sids, ANS) {
  const css = `@page{size:A4;margin:8mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}html,body{width:194mm}body{font-family:Tajawal,Cairo,Arial;color:#1f2937;margin:0;font-size:12px}.pg{border:1.3px solid ${G1};border-radius:12px;padding:10px 12px;page-break-after:always;height:277mm;overflow:hidden;position:relative;width:100%}.pg:last-child{page-break-after:auto}
.tp{display:grid;grid-template-columns:1fr auto 1fr;font-weight:800;color:${G1};line-height:1.8;font-size:10.5px;border-bottom:1.3px solid ${G1};padding-bottom:5px}.tp .c{text-align:center;color:#6b7280;font-weight:700}.tp .l{text-align:left}.sh{display:flex;justify-content:space-between;font-weight:800;color:${G1};border-bottom:1.3px solid ${G1};padding-bottom:4px;font-size:11px}
.bn{margin:8px 0;border-radius:10px;padding:8px 14px;color:#fff;background:linear-gradient(110deg,${G2},${G1})}.bn b{display:block;font-size:18px}.bn small{font-size:10.5px}.inf{display:grid;grid-template-columns:2fr 1fr 1fr;gap:6px}.inf div{background:${GOLDL};border:1.3px solid ${GOLD};border-radius:9px;padding:5px 9px;font-weight:700}.inf b{color:${G1};font-size:13px}
.ls{margin-top:7px;border:1px solid #cfe0d6;border-radius:10px;overflow:hidden;break-inside:avoid}.lh{background:${G3};padding:5px 10px;display:flex;gap:8px;align-items:center;border-bottom:1px solid #cfe0d6}.lh span{background:${G1};color:#fff;border-radius:6px;padding:1px 8px;font-size:9.5px;font-weight:800}.lh b{color:${G1};font-size:13px}
.qs{display:grid;grid-template-columns:repeat(3,1fr)}.q{padding:6px 8px;border-inline-start:1.2px dashed #d6e4dc;min-height:40mm}.q:first-child{border-inline-start:none}.qt{display:flex;gap:6px;font-weight:700;line-height:1.7}.n{flex:none;width:19px;height:19px;border-radius:50%;background:${GOLD};color:#fff;display:inline-grid;place-items:center;font-size:10px;font-weight:900}
.an{margin-top:4px;color:#1d4ed8;font-weight:700;line-height:22px;min-height:100px;white-space:pre-wrap;background:repeating-linear-gradient(to bottom,transparent 0,transparent 21px,#d9e6de 21px,#d9e6de 22px)}.fb{font-weight:900;border-radius:6px;padding:0 6px;color:#fff;font-size:10px;align-self:flex-start;height:16px;line-height:16px}.fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;font-size:.8em;line-height:1.1}.fr span:first-child{border-bottom:1px solid}
.ft{position:absolute;bottom:6px;left:0;right:0;text-align:center;color:#6b7280;font-size:10px}.gfb{margin-top:8px;border:1.3px solid #bbf7d0;background:#f0fdf4;border-radius:9px;padding:6px 10px;font-weight:700}`;
  const pages = sids.map(sid => { const S = obj(obj(plan.stu)[sid]); const A = obj(ANS[sid]); const a = obj(A.a), p = obj(A.p), fb = obj(A.fb); const sh = sheetOf(plan, sid); const sc = scoreOf(sh, A);
    const blocks = sh.map(L => `<div class="ls"><div class="lh"><span>${CHN[L.ch] || ""}</span><b>${esc(L.t)}</b></div><div class="qs">${L.qs.map(q => { const F = FB[obj(fb[q.k]).m]; return `<div class="q"><div class="qt"><span class="n">${ar(q.n)}</span><span style="flex:1">${mtHTML(q.t)}</span>${F ? `<span class="fb" style="background:${F[2]}">${F[0]}</span>` : ""}</div>${q.pts || q.plot ? `<div style="text-align:center">${planeSVG(q.pts || [], arr(p[q.k]))}</div>` : ""}<div class="an" style="${q.pts || q.plot ? "min-height:44px" : ""}">${esc(a[q.k] || "")}</div>${obj(fb[q.k]).t ? `<div style="font-size:10px;font-weight:800;color:${F ? F[2] : "#334155"}">💬 ${esc(fb[q.k].t)}</div>` : ""}</div>`; }).join("")}</div></div>`);
    const hOf = L => (L.qs.some(q => q.pts || q.plot) ? 66 : 50) + 8; const chunks = []; let cur = [], used = 54; sh.forEach((L, i) => { const h = hOf(L); if (cur.length && used + h > 262) { chunks.push(cur); cur = []; used = 14; } cur.push(blocks[i]); used += h; }); if (cur.length || !chunks.length) chunks.push(cur);
    const np = chunks.length;
    return chunks.map((c, ci) => `<section class="pg">${ci === 0 ? `<div class="tp"><div>المملكة العربية السعودية<br>وزارة التعليم<br>إدارة التعليم بمحافظة جدة<br>${esc(api.school)}</div><div class="c">${esc(plan.subj || "الرياضيات")}<br>${esc(plan.term || "الفصل الدراسي الأول")}<br>١٤٤٨هـ</div><div class="l">الصف: ${GRADE[plan.g] || ""} / ${ar(String(plan.ck).split("-")[1] || "")}<br>التاريخ: ...... / ...... / ١٤٤٨هـ</div></div><div class="bn"><b>${esc(plan.title || "أسئلة علاجية في الرياضيات")}</b><small>أسئلة في الدروس التي يحتاج الطالب إلى تقويتها ، أجب عنها في المساحة المخصصة لكل سؤال</small></div><div class="inf"><div>اسم الطالب: <b>${esc(S.n)}</b></div><div>عدد الدروس: <b>${ar(sh.length)}</b></div><div>عدد الأسئلة: <b>${ar(nQ(sh))}</b>${sc != null ? ` • الدرجة: <b>${ar(sc)}٪</b>` : ""}</div></div>` : `<div class="sh"><span>اسم الطالب: <b>${esc(S.n)}</b></span><span>الصف: ${GRADE[plan.g] || ""} / ${ar(String(plan.ck).split("-")[1] || "")}</span></div>`}${c.join("")}${ci === np - 1 && A.gfb ? `<div class="gfb">💬 تغذية راجعة من المعلم: ${esc(A.gfb)}</div>` : ""}<div class="ft">صفحة ${ar(ci + 1)} من ${ar(np)}</div></section>`).join(""); }).join("");
  return `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${esc(plan.title)}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet"><style>${css}</style></head><body>${pages}<script>setTimeout(()=>print(),900)<\/script></body></html>`;
}
function remReportHTML(api, plan, stu) {
  const rows = stu.map((x, i) => `<tr><td>${ar(i + 1)}</td><td style="text-align:right;font-weight:800">${esc(x.s.n)}</td><td>${ar(arr(x.s.ls).length)}</td><td>${ar(x.d)}/${ar(x.t)}</td><td><div style="height:8px;background:#e5efe9;border-radius:6px;overflow:hidden"><div style="height:100%;width:${x.t ? 100 * x.d / x.t : 0}%;background:${G2}"></div></div></td><td style="color:${ST[x.st][1]};font-weight:900">${ST[x.st][0]}</td><td style="font-weight:900">${x.sc != null ? ar(x.sc) + "٪" : "—"}</td></tr>`).join("");
  const sub = stu.filter(x => ["sub", "rev"].includes(x.st)).length;
  return `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير متابعة الخطة العلاجية</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Arial;font-size:12px}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:2.5px solid ${G1};padding-bottom:6px;font-weight:800;color:${G1};line-height:1.7}.hd img{height:52px}h1{background:linear-gradient(110deg,${G2},${G1});color:#fff;border-radius:10px;padding:8px;text-align:center;font-size:17px;margin:8px 0}.k{display:flex;gap:8px;justify-content:center;margin-bottom:8px}.k div{border:1.3px solid ${GOLD};background:${GOLDL};border-radius:9px;padding:4px 12px;font-weight:800}table{width:100%;border-collapse:collapse}th{background:${G1};color:#fff;padding:6px}td{border:1px solid #d6e4dc;padding:5px;text-align:center}tr:nth-child(even) td{background:#f8fbf9}</style></head><body>
<div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.school)}</div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}<div style="text-align:left">${esc(plan.subj)}<br>${GRADE[plan.g]} / ${ar(String(plan.ck).split("-")[1])}<br>المعلم: ${esc(plan.teacher)}</div></div>
<h1>📊 تقرير متابعة إنجاز الأسئلة العلاجية</h1><div class="k"><div>عدد الطلاب: ${ar(stu.length)}</div><div>سلّم: ${ar(sub)}</div><div>صُحّح: ${ar(stu.filter(x => x.st === "rev").length)}</div><div>لم يبدأ: ${ar(stu.filter(x => x.st === "none").length)}</div></div>
<table><tr><th>م</th><th>الطالب</th><th>الدروس</th><th>الإنجاز</th><th style="width:22%">النسبة</th><th>الحالة</th><th>الدرجة</th></tr>${rows}</table>
<div style="display:flex;justify-content:space-around;margin-top:24px;font-weight:800"><span>معلم المادة: ${esc(plan.teacher)} ..........</span><span>مدير المدرسة ..........</span></div><script>setTimeout(()=>print(),700)<\/script></body></html>`;
}
// هل للطالب خطة؟ (لإظهار التبويب)
export async function remHas(api, me) { const all = obj(await api.maGet(`${NODE}/plans`)); return Object.values(all).some(x => x && !x.hide && (obj(x.stu)[me.sid] || Object.values(obj(x.stu)).some(s => (!x.ck || !me.ck || x.ck === me.ck) && sameName(s.n, me.name)))); }
export async function remIsTeacher(api, me) { const all = obj(await api.maGet(`${NODE}/plans`)); return Object.values(all).some(x => x && sameName(x.teacher, me.name)); }
export async function remTeacherStat(api, me, admin) { const all = obj(await api.maGet(`${NODE}/plans`)); const L = Object.entries(all).filter(([, x]) => x && (admin || sameName(x.teacher, me.name))); if (!L.length) return { has: false, sub: 0 }; let sub = 0; await Promise.all(L.map(async ([id]) => { const a = obj(await api.maGet(`${NODE}/ans/${id}`)); sub += Object.values(a).filter(x => x && x.st === "sub").length; })); return { has: true, sub }; }
