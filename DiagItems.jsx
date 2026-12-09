// ════════════════════════════════════════════════════════════════
// 🧩 تحليل الفقرات — درجات الطلاب فقرةً فقرة في الاختبارات البعدية (اختبارات الفترة)
//   school-diag/items/{sk}_{ck} = { title, term, w:[درجة كل فقرة], rows:[{n, ab, a:[], t, wt, note, key}], at, by }
//   school-diag/iq/{sk}/{i} = نص السؤال أو المهارة المرتبطة بالفقرة (يُضاف لاحقاً)
// ════════════════════════════════════════════════════════════════
import React, { useMemo, useState } from "react";
const NV = "#0b2545", NV2 = "#12305a", GD = "#c9a227", GDL = "#fdf8e6";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {}); const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fx = v => { if (v == null || isNaN(v)) return "—"; const r = Math.round(v * 10) / 10; const w = Math.floor(r), f = Math.round((r - w) * 10); return f === 5 ? (w ? ar(w) + "½" : "½") : ar(String(r).replace(".", "٫")); };
const pf = v => v == null || isNaN(v) ? "—" : ar(String(Math.round(v * 10) / 10).replace(".", "٫"));
const p2 = v => v == null || isNaN(v) ? "—" : ar((Math.round(v * 100) / 100).toFixed(2)).replace(".", "٫");
const nt = t => ar(String(t || "").replace(/\b0\.5\b/g, "½").replace(/(\d+)\.5\b/g, "$1½"));
const SUB = { ar: { l: "لغتي (اللغة العربية)", s: "لغتي", ic: "📖", c: "#15803d", c2: "#dcfce7" }, sc: { l: "العلوم", s: "العلوم", ic: "🔬", c: "#0e7490", c2: "#cffafe" }, ma: { l: "الرياضيات", s: "الرياضيات", ic: "📐", c: "#4338ca", c2: "#e0e7ff" }, en: { l: "اللغة الإنجليزية", s: "الإنجليزية", ic: "🔤", c: "#9f1239", c2: "#ffe4e6" } };
const heat = p => p == null ? ["#f1f5f9", "#94a3b8"] : p >= 80 ? ["#dcfce7", "#15803d"] : p >= 60 ? ["#ccfbf1", "#0f766e"] : p >= 40 ? ["#fef3c7", "#b45309"] : ["#fee2e2", "#b91c1c"];
const cell = (x, w) => { if (x == null) return ["#f8fafc", "#cbd5e1"]; const p = w ? x / w : 0; return p >= 1 ? ["#dcfce7", "#15803d"] : p > 0 ? ["#fef3c7", "#b45309"] : ["#fee2e2", "#b91c1c"]; };
const clsN = ck => { const [g, c] = String(ck).split("-"); return `${ar(g)}/${ar(c)}`; };

// ══════════ بنك أسئلة اختبارات الفترة (الصف الثالث المتوسط ١٤٤٨هـ) — كل فقرة مرتبطة بسؤالها ومهارتها ومجالها ══════════
// t: نص السؤال • a: الإجابة الصحيحة (من نموذج الإجابة) • k: المهارة • d: المجال • s: رقم السؤال الرئيس
const Q = (s, d, k, t, a) => ({ s, d, k, t, a });
export const DG_QB = {
  ar: { title: "لغتي الخالدة — الاختبار الفتري", secs: { 1: "السؤال الأول: الفهم القرائي (٥ درجات)", 2: "السؤال الثاني: التراكيب اللغوية (١٠ درجات)", 3: "السؤال الثالث: المهارات الكتابية (٥ درجات)" }, q: [
    Q(1, "الفهم القرائي", "المفردات: الضد", "«وتميزوا بحسن التواصل مع الآخرين» ضد كلمة (تميزوا)", "أخفقوا"),
    Q(1, "الفهم القرائي", "الاستنتاج من النص", "يوصف المرء أنه «مثقف» إذا كان…", "يجيد التواصل والاطلاع، ويحترم وجهات النظر"),
    Q(1, "الفهم القرائي", "الفكرة العامة", "اقترح عنواناً مناسباً للنص", "المثقف الموسوعي (أو أي عنوان مناسب)"),
    Q(1, "الفهم القرائي", "دلالة التعبير (النص الشعري)", "علامَ يدل قول الشاعر «يأكلوا لحمي»؟", "اغتياب قومه له"),
    Q(1, "الفهم القرائي", "العلاقات الدلالية", "العلاقة بين كلمتي (الغي والرشد)", "تضاد"),
    Q(2, "الأسلوب اللغوي: القسم", "التمثيل لأسلوب القسم", "مثّل في جملة مفيدة لأسلوب قسم أداته حرف", "والله لأدافعنّ عن وطني"),
    Q(2, "الأسلوب اللغوي: القسم", "المقسم به", "(يمين الله لأساعدن صديقي) المقسم به هو: الله — صح أم خطأ", "صح"),
    Q(2, "الأسلوب اللغوي: القسم", "أداة القسم", "أداة القسم في (تالله لأكرمن ضيفي) هي الفعل — صح أم خطأ", "خطأ"),
    Q(2, "الوظيفة النحوية: الحال", "أنواع الحال: المفرد", "صِل: (قرأت الكتاب مستمتعاً) ⟵ نوع الحال", "حال مفرد"),
    Q(2, "الوظيفة النحوية: الحال", "أنواع الحال: الجملة الاسمية", "صِل: (يدعو المؤمن ربه وقلبه خاشع) ⟵ نوع الحال", "حال جملة اسمية"),
    Q(2, "الوظيفة النحوية: الحال", "صاحب الحال", "(حضر اللاعب إلى الملعب متأخراً) صاحب الحال هو", "اللاعب"),
    Q(2, "الوظيفة النحوية: الحال", "علامة نصب الحال", "(يدافع الجنود عن الوطن مرفوعي الرؤوس) علامة نصب الحال", "الياء"),
    Q(2, "الصنف اللغوي: اسم الفاعل", "صياغة اسم الفاعل من الثلاثي", "يصاغ اسم الفاعل من الفعل الثلاثي على وزن", "فاعِل"),
    Q(2, "الصنف اللغوي: اسم الفاعل", "صياغة اسم الفاعل من غير الثلاثي", "اسم الفاعل من الفعل (انتظر)", "منتظِر"),
    Q(2, "الصنف اللغوي: اسم الفاعل", "تمييز فعل اسم الفاعل", "(مُتحدِّث) اسم فاعل مشتق من فعل", "خماسي"),
    Q(3, "الرسم الإملائي", "الألف اللينة: أصلها واو", "الفعل الماضي الثلاثي الذي مضارعه (يسمو)", "سما"),
    Q(3, "الرسم الإملائي", "الألف اللينة: صورة الياء", "تكتب الألف اللينة في الثلاثي على صورة الياء (ى) إذا كان أصلها", "ياءً"),
    Q(3, "الرسم الإملائي", "الألف اللينة والمصدر", "(عُلُوّ) مصدر للفعل الماضي الثلاثي", "علا"),
    Q(3, "الرسم الكتابي", "قواعد خط الرقعة", "(ل، لا) من الحروف التي … السطر في خط الرقعة", "تستقر على"),
    Q(3, "الرسم الكتابي", "الكتابة بخط الرقعة", "اكتب (لا تقل لوالديك أف) بخط الرقعة", "كتابة صحيحة (ربع درجة لكل كلمة)")] },
  sc: { title: "العلوم — الاختبار الفتري", secs: { 1: "السؤال الأول: اختيار من متعدد (٥ درجات)", 2: "السؤال الثاني: أكمل + صِل (٥ درجات)", 3: "السؤال الثالث: صح وخطأ + اختر المناسب (٥ درجات)", 4: "السؤال الرابع: أسئلة مقالية (٥ درجات)" }, q: [
    Q(1, "العلم وطرائقه", "مفهوم العلم", "طريقة أو عملية تستخدم في استقصاء ما يجري حولك وتوفر إجابات لأسئلتك هي", "العلم"),
    Q(1, "العلم وطرائقه", "أنواع البحث العلمي", "جمع باحثون معلومات عن مرض السكري؛ هذه المعلومات تعد بحثاً", ""),
    Q(1, "الأرض: الزلازل والبراكين", "أدوات رصد الزلازل", "سجّل علماء أوروبا موجات زلزال إندونيسيا عن طريق", "السيزموجراف"),
    Q(1, "الأرض: الزلازل والبراكين", "أنواع البراكين", "اللابة الغنية بالحديد والماغنسيوم قليلة السيليكا تكوّن بركاناً", "درعياً"),
    Q(1, "الأرض: الزلازل والبراكين", "الغلاف الصخري", "غلاف من القشرة وأعلى الستار مقسم إلى صفائح هو الغلاف", "الصخري"),
    Q(2, "العلم وطرائقه", "التقنية", "تطبيق العلم لصناعة منتجات وأدوات يستخدمها الناس يسمى", "التقنية"),
    Q(2, "العلم وطرائقه", "النماذج العلمية", "تمثيل الأشياء التي تحدث ببطء شديد أو بسرعة كبيرة يسمى", "النماذج"),
    Q(2, "الأرض: الزلازل والبراكين", "القوى المسببة للصدوع", "ينتج الصدع العكسي نتيجة تعرض الصخور لإجهاد", "الضغط"),
    Q(2, "الأرض: الزلازل والبراكين", "التسونامي", "أمواج مائية ضخمة تنشأ عن زلزال في قاع المحيط تسمى", "تسونامي"),
    Q(2, "الخلية والنقل", "التنفس اللاهوائي", "العملية التي تلجأ لها الخلية عند نقص الأكسجين للحصول على الطاقة", "التخمر (التنفس اللاهوائي)"),
    Q(2, "الخلية والنقل", "الانتشار المدعوم", "تحتاج جزيئات السكر الكبيرة مساعدة البروتينات عند دخول الخلية في الانتشار", "المدعوم"),
    Q(2, "الأرض: الزلازل والبراكين", "البركان الدرعي", "صِل: بركان واسع الامتداد له جوانب قليلة الانحدار", "درعي"),
    Q(2, "الأرض: الزلازل والبراكين", "البركان المخروطي", "صِل: بركان صغير الحجم تشكل من المقذوفات الصلبة", "مخروطي"),
    Q(2, "الأرض: الزلازل والبراكين", "البركان المركب", "صِل: بركان متوسط الحجم ذو جوانب حادة", "مركب"),
    Q(2, "الأرض: الزلازل والبراكين", "ثوران الشقوق", "صِل: بركان يتكون من تصدعات ممتدة على سطح الأرض", "ثوران الشقوق"),
    Q(3, "الخلية والنقل", "النقل النشط", "تنتقل المواد في النقل النشط من الأعلى تركيزاً إلى الأقل تركيزاً", "خطأ"),
    Q(3, "العلم وطرائقه", "تنظيم البيانات", "يستخدم العلماء الجداول والرسوم البيانية لتنظيم البيانات", "صح"),
    Q(3, "العلم وطرائقه", "المجموعة الضابطة", "المجموعة الضابطة هي المجموعة التي يغير فيها المتغير المستقل", "خطأ"),
    Q(3, "العلم وطرائقه", "التقنية في الطب", "تساعد الأجهزة الطبية الحديثة الأطباء على تشخيص الأمراض", "صح"),
    Q(3, "الأرض: الزلازل والبراكين", "الحرات في المملكة", "توجد في المملكة حقول بركانية تسمى الحرات", "صح"),
    Q(3, "الأرض: الزلازل والبراكين", "حدود الصفائح", "تتكون حفر الانهدام عند حدود الصفائح المتقاربة", "خطأ"),
    Q(3, "الأرض: الزلازل والبراكين", "الحزام الناري", "النطاق حول المحيط الهادئ الذي تكثر فيه الزلازل والبراكين", "الحزام الناري"),
    Q(3, "الأرض: الزلازل والبراكين", "الصفائح الأرضية", "القطع الصخرية الكبيرة المتحركة التي ينقسم إليها سطح الأرض", "الصفائح"),
    Q(3, "الأرض: الزلازل والبراكين", "حدود الصفائح", "الأماكن التي تلتقي عندها كل صفيحتين متجاورتين", "الحدود"),
    Q(3, "الأرض: الزلازل والبراكين", "تكون البراكين", "عندما تغوص صفيحة تحت أخرى تنصهر صخورها وتتكون", "البراكين"),
    Q(4, "الخلية والنقل", "الخاصية الأسموزية (تفسير)", "فسّر ما حدث لشرائح الخيار في الماء شديد الملوحة مستخدماً الخاصية الأسموزية", "انتقال الماء من الخلايا إلى المحلول الأعلى تركيزاً فتنكمش"),
    Q(4, "العلم وطرائقه", "المهارات العلمية", "اذكر المهارات العلمية الثلاث الأكثر استخداماً في العلوم", "الملاحظة، الاستنتاج، المقارنة (أو ما يقرّه المعلم)"),
    Q(4, "العلم وطرائقه", "أدوات القياس", "لماذا يستخدم العالم أدوات القياس بدلاً من حواسه فقط؟", "للدقة؛ فالحواس قد تخدع"),
    Q(4, "العلم وطرائقه", "أهمية النماذج", "لماذا يستخدم العلماء النماذج؟", "لتمثيل ما يصعب ملاحظته أو دراسته مباشرة")] },
  ma: { title: "الرياضيات — اختبار الفترة الأولى", secs: { 1: "السؤال الأول: اختيار من متعدد (٩ درجات)", 2: "السؤال الثاني: أكمل (٥ درجات)", 3: "السؤال الثالث: أسئلة مقالية (٦ درجات)" }, q: [
    Q(1, "المعادلات وحلها", "معادلات القيمة المطلقة", "حل العبارة |س − ٤| = ١٢", "١٦ و −٨"),
    Q(1, "المعادلات وحلها", "كتابة معادلة وحلها", "معمل يحتوي على ٢٨ مقعداً، المعلم والمساعد حاضران، كم مقعداً متاحاً لبقية الطلاب؟", "٢٦"),
    Q(1, "العلاقات والدوال", "قيمة الدالة", "إذا كان د(س) = ٢س − ٨ فإن د(٢)", "−٤"),
    Q(1, "المتتابعات", "أساس المتتابعة الحسابية", "أساس المتتابعة ١، ٦، ١١، ١٦، ٢١ …", "٥"),
    Q(1, "العلاقات والدوال", "مجال العلاقة", "عناصر المجال في {(−٢،٢)، (٣،٣)، (−٥،−٥)}", "{−٥، ٣، −٢}"),
    Q(1, "العلاقات والدوال", "الميل", "ميل المستقيم المار بالنقطتين (٤،٣) و(٥،٢)", "سالب"),
    Q(1, "المعادلات وحلها", "مجموعة الحل", "مجموعة الحل للمعادلة ٣س + ٤ = ١٦ من {١، ٢، ٣، ٤}", "{٤}"),
    Q(1, "المعادلات وحلها", "معادلة القيمة المطلقة (مسألة)", "طائر الكناري يعيش في ٣٢° بزيادة ونقصان ٥ درجات؛ أعلى درجة يمكنه العيش فيها", "٣٧"),
    Q(1, "المعادلات وحلها", "حل معادلة متعددة الخطوات", "حل المعادلة ٢ق + ٨ = ٤٨", "٢٠"),
    Q(2, "المفردات الرياضية", "الصورة القياسية", "المعادلة ٢س = ص + ٦ عند تحويلها … تصبح ٢س − ص = ٦", "الصورة القياسية"),
    Q(2, "المفردات الرياضية", "مفهوم المعادلة", "… هي عبارة عن رموز وأعداد وتحتوي على إشارة المساواة", "المعادلة"),
    Q(2, "العلاقات والدوال", "الزوج المرتب", "(س، ص) في النظام الإحداثي تسمى", "الزوج المرتب"),
    Q(2, "المفردات الرياضية", "المجموعة الخالية", "حل العبارة |ص + ٢| = −٨ هو", "المجموعة الخالية"),
    Q(2, "العلاقات والدوال", "تمييز الدالة", "الجدول المجاور يعد", "الدالة"),
    Q(3, "المعادلات وحلها", "حل مسألة بالمعادلات (كسور)", "أجاب ¼ المستطلعين وعددهم ٢٤٠ أنهم يفضلون الفترة الصباحية؛ ما عدد الكلي؟", "٩٦٠ شخصاً"),
    Q(3, "المعادلات وحلها", "حل مسألة (نسبة مئوية)", "سعر الملابس بعد خصم ٥٠٪ ثم ٦٠ ريالاً هو ٨٥٠؛ ما السعر قبل الخصومات؟", "١٨٢٠ ريالاً"),
    Q(3, "المعادلات وحلها", "معادلة من مساحات", "ما قيمة س التي تجعل مساحتي الشكلين متساويتين؟", "س = ١"),
    Q(3, "العلاقات والدوال", "معدل التغير", "أوجد معدل التغير للمبيعات من الساعة ٦ إلى ٨", "−١٫٥"),
    Q(3, "المعادلات وحلها", "كتابة معادلة لمسألة", "ثلاثة أعداد صحيحة زوجية متتالية مجموعها ٧٢", "٢٢، ٢٤، ٢٦"),
    Q(3, "العلاقات والدوال", "المتغير المستقل والتابع", "حدّد المتغير المستقل والتابع: كلما ازدادت السيارات ازدادت الحوادث", "المستقل: السيارات • التابع: الحوادث")] },
};
const qOf = (sk, i, iq) => { const b = obj(DG_QB[sk]).q || []; const q = b[i] || {}; const o = obj(iq)[i]; return { ...q, t: (typeof o === "string" && o) || q.t || "" }; };

// ══════════ التحليل الإحصائي ══════════
const mean = L => (L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0);
const vr = L => { const m = mean(L); return L.length > 1 ? L.reduce((a, b) => a + (b - m) ** 2, 0) / (L.length - 1) : 0; };
const corr = (X, Y) => { const mx = mean(X), my = mean(Y); let a = 0, b = 0, c = 0; X.forEach((x, k) => { a += (x - mx) * (Y[k] - my); b += (x - mx) ** 2; c += (Y[k] - my) ** 2; }); return b && c ? a / Math.sqrt(b * c) : null; };
// تشخيص السؤال: خلل في السؤال أم خلل في التعلم
export const diagOf = it => { const p = it.p / 100, D = it.disc;
  if (it.p == null) return { k: "na", ic: "—", t: "لا بيانات", c: "#94a3b8", bg: "#f1f5f9", kind: "" };
  if (D != null && D < 0) return { k: "neg", ic: "⛔", t: "تمييز سالب", d: "أجاب عنه الضعفاء أفضل من المتفوقين: راجع مفتاح التصحيح وصياغة السؤال", c: "#7f1d1d", bg: "#fecaca", kind: "q" };
  if (p < .2) return { k: "vh", ic: "🔴", t: "صعب جداً", d: "مهارة لم تُكتسب لدى أغلب الطلاب: إعادة تدريس بأسلوب مختلف", c: "#b91c1c", bg: "#fee2e2", kind: "l" };
  if (p > .9) return { k: "ve", ic: "⚪", t: "سهل جداً", d: "لا يميز بين الطلاب: يمكن رفع مستواه في الاختبارات القادمة", c: "#475569", bg: "#e2e8f0", kind: "q" };
  if (D != null && D < .2) return { k: "wd", ic: "🟠", t: "ضعيف التمييز", d: "قد يكون غامضاً أو قابلاً للتخمين أو خارج ما دُرّس: راجع صياغته", c: "#c2410c", bg: "#ffedd5", kind: "q" };
  if (p < .45) return { k: "hd", ic: "🟡", t: "صعب ومميز", d: "سؤال سليم يكشف ضعفاً حقيقياً: يحتاج خطة علاجية", c: "#a16207", bg: "#fef9c3", kind: "l" };
  return { k: "ok", ic: "🟢", t: "سؤال جيد", d: "صعوبة مناسبة وتمييز جيد", c: "#15803d", bg: "#dcfce7", kind: "" }; };
const discLbl = D => D == null ? "—" : D >= .4 ? "ممتاز" : D >= .3 ? "جيد" : D >= .2 ? "مقبول" : D >= 0 ? "ضعيف" : "سالب";

export function itemStats(tests, sk, iq) {
  const w = tests[0] ? tests[0].w : []; const P = tests.flatMap(t => arr(t.rows).filter(r => !r.ab && r.a).map(r => ({ ...r, ck: t.ck })));
  const n = P.length; const max = w.reduce((a, b) => a + b, 0); const T = P.map(r => +r.t);
  const srt = [...P].sort((a, b) => b.t - a.t); const g = Math.max(1, Math.round(n * .27)); const U = srt.slice(0, g), L = srt.slice(-g);
  const items = w.map((wi, i) => { const X = P.map(r => +r.a[i] || 0); const got = X.reduce((a, b) => a + b, 0); const q = qOf(sk, i, iq);
    const disc = n >= 6 ? (mean(U.map(r => +r.a[i] || 0)) - mean(L.map(r => +r.a[i] || 0))) / wi : null; const rit = n >= 6 ? corr(X, P.map(r => r.t - (+r.a[i] || 0))) : null;
    const it = { i, w: wi, q, p: n ? 100 * got / (n * wi) : null, full: X.filter(x => x >= wi).length, part: X.filter(x => x > 0 && x < wi).length, zero: X.filter(x => !x).length, disc, rit,
      cls: Object.fromEntries(tests.map(t => { const R = arr(t.rows).filter(r => !r.ab && r.a); return [t.ck, R.length ? 100 * R.reduce((s, r) => s + (+r.a[i] || 0), 0) / (R.length * wi) : null]; })) };
    return { ...it, dg: diagOf(it) }; });
  const k = w.length; const vt = vr(T); const alpha = k > 1 && vt ? (k / (k - 1)) * (1 - w.reduce((s, _, i) => s + vr(P.map(r => +r.a[i] || 0)), 0) / vt) : null;
  const avg = n ? mean(T) : null; const sd = Math.sqrt(vt);
  const doms = {}; items.forEach(x => { const d = x.q.d || "عام"; (doms[d] = doms[d] || { d, w: 0, got: 0, items: [] }); doms[d].w += x.w * n; doms[d].got += (x.p / 100) * x.w * n; doms[d].items.push(x); });
  const secs = {}; items.forEach(x => { const s = x.q.s || 0; (secs[s] = secs[s] || { s, w: 0, got: 0, n: 0 }); secs[s].w += x.w; secs[s].got += (x.p || 0) / 100 * x.w; });
  const hist = Array.from({ length: 5 }, (_, j) => ({ l: `${ar(j * max / 5)}–${ar((j + 1) * max / 5)}`, v: T.filter(t => (j === 4 ? t >= j * max / 5 : t >= j * max / 5 && t < (j + 1) * max / 5)).length }));
  const cls = tests.map(t => { const R = arr(t.rows).filter(r => !r.ab && r.a); const m = R.length ? mean(R.map(r => +r.t)) : null; return { ck: t.ck, n: R.length, ab: arr(t.rows).filter(r => r.ab).length, avg: m, pct: m == null ? null : 100 * m / max, pass: R.length ? 100 * R.filter(r => r.t >= max / 2).length / R.length : null }; });
  // ضعف الطالب في المجالات
  return { w, max, n, ab: tests.reduce((s, t) => s + arr(t.rows).filter(r => r.ab).length, 0), avg, sd, pct: avg == null ? null : 100 * avg / max, pass: n ? 100 * T.filter(x => x >= max / 2).length / n : null, hi: n ? Math.max(...T) : null, lo: n ? Math.min(...T) : null,
    alpha, sem: alpha != null ? sd * Math.sqrt(Math.max(0, 1 - alpha)) : null, items, weak: [...items].filter(x => x.p != null).sort((a, b) => a.p - b.p), doms: Object.values(doms).map(d => ({ ...d, p: d.w ? 100 * d.got / d.w : null })).sort((a, b) => a.p - b.p),
    secs: Object.values(secs).map(s => ({ ...s, p: s.w ? 100 * s.got / s.w : null })), hist, cls, P, qFix: items.filter(x => x.dg.kind === "q"), qLearn: items.filter(x => x.dg.kind === "l").sort((a, b) => a.p - b.p),
    notes: tests.flatMap(t => arr(t.rows).filter(r => r.note).map(r => ({ ...r, ck: t.ck }))) };
}
const alphaLbl = a => a == null ? "—" : a >= .8 ? "ثبات مرتفع" : a >= .7 ? "ثبات جيد" : a >= .6 ? "ثبات مقبول" : "ثبات منخفض";

// مخطط الصعوبة × التمييز (SVG)
function Scatter({ items, size = 330 }) {
  const W = size, H = size * .78, pl = 34, pb = 26; const X = p => pl + (W - pl - 8) * p / 100, Y = d => (H - pb) - (H - pb - 8) * (Math.max(-.2, Math.min(1, d)) + .2) / 1.2;
  return <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, direction: "ltr" }}>
    <rect x={X(20)} y={Y(1)} width={X(90) - X(20)} height={Y(.2) - Y(1)} fill="#dcfce7" opacity=".55" /><rect x={X(0)} y={Y(.2)} width={X(100) - X(0)} height={Y(-.2) - Y(.2)} fill="#fee2e2" opacity=".45" />
    {[0, 20, 40, 60, 80, 100].map(v => <g key={v}><line x1={X(v)} y1={Y(-.2)} x2={X(v)} y2={Y(1)} stroke="#e2e8f0" /><text x={X(v)} y={H - 10} fontSize="9" textAnchor="middle" fill="#64748b">{ar(v)}٪</text></g>)}
    {[-.2, 0, .2, .4, .6, .8, 1].map(v => <g key={v}><line x1={X(0)} y1={Y(v)} x2={X(100)} y2={Y(v)} stroke={v === 0 ? "#94a3b8" : "#eef2f7"} /><text x={pl - 4} y={Y(v) + 3} fontSize="9" textAnchor="end" fill="#64748b">{ar(v.toFixed(1)).replace(".", "٫")}</text></g>)}
    <text x={W / 2} y={H - 1} fontSize="9.5" textAnchor="middle" fill="#334155" fontWeight="700">نسبة الإجابة الصحيحة (السهولة)</text><text x="9" y={H / 2} fontSize="9.5" textAnchor="middle" fill="#334155" fontWeight="700" transform={`rotate(-90 9 ${H / 2})`}>التمييز</text>
    {items.filter(x => x.p != null && x.disc != null).map(x => <g key={x.i}><circle cx={X(x.p)} cy={Y(x.disc)} r="9" fill={x.dg.c} opacity=".9" /><text x={X(x.p)} y={Y(x.disc) + 3.3} fontSize="9" textAnchor="middle" fill="#fff" fontWeight="900">{ar(x.i + 1)}</text></g>)}
  </svg>;
}
const Bar = ({ v, c }) => <div style={{ height: 9, background: "#eef2f7", borderRadius: 9, overflow: "hidden" }}><i style={{ display: "block", height: "100%", width: `${Math.max(0, Math.min(100, v || 0))}%`, background: c || heat(v)[1], borderRadius: 9 }} /></div>;

// ══════════ الاستيراد ══════════
export function DgItemsImport({ D, api, onDone }) {
  const [J, setJ] = useState(null); const [busy, setBusy] = useState(false);
  const read = async f => { let x; try { x = JSON.parse(await f.text()); } catch { alert("ملف غير صالح"); return; } if (x.type !== "dg-items") { alert("هذا ليس ملف درجات الفقرات"); return; }
    const used = new Set(); x.tests.forEach(t => t.rows.forEach(r => { const pool = D.S.filter(s => s.ck === t.ck && !used.has(s.key + t.sk)).map(s => ({ name: s.n, s })); const pool2 = D.S.filter(s => !used.has(s.key + t.sk)).map(s => ({ name: s.n, s }));
      const m = api.match(r.n, pool) || api.match(r.n, pool2); r.key = m ? m.s.key : ""; r.mn = m ? m.s.n : ""; if (m) used.add(m.s.key + t.sk); })); setJ(x); };
  const commit = async () => { setBusy(true); const o = {}; let nP = 0;
    J.tests.forEach(t => { o[`${api.NODE}/items/${t.sk}_${t.ck}`] = { title: J.title, term: J.term || "", w: t.w, rows: t.rows.map(({ mn, ...r }) => r), at: Date.now(), by: api.by };
      t.rows.forEach(r => { if (r.key && !r.ab) { o[`${api.NODE}/post/${r.key}/${t.sk}`] = r.t; nP++; } }); });
    try { await api.patch(o); await api.enablePost(); } catch (e) { alert("تعذّر الحفظ: " + (e?.message || e)); setBusy(false); return; } setBusy(false); setJ(null); onDone(`✅ رُفعت درجات ${ar(J.tests.length)} كشفاً بالتفصيل، واعتُمدت ${ar(nP)} درجة بعدية`); };
  if (!J) return <label className="ma-btn gold" style={{ cursor: "pointer" }}>🧩 رفع درجات الفقرات (ملف اختبارات الفترة)<input type="file" accept=".json" hidden onChange={e => e.target.files[0] && read(e.target.files[0])} /></label>;
  return <div className="dg-card grid gap-2" style={{ borderTop: `5px solid ${GD}` }}><b style={{ fontSize: 15, color: NV2 }}>🧩 مراجعة الرفع — {J.title}</b>
    <table className="dg-mx"><thead><tr><th>الكشف</th><th>الفقرات</th><th>الحاضرون</th><th>الغائبون</th><th>مربوطون بالطلاب</th><th>ملاحظات</th></tr></thead><tbody>{J.tests.map(t => { const pr = t.rows.filter(r => !r.ab); return <tr key={t.sk + t.ck}><th style={{ background: NV2, color: "#fff", borderRadius: 10 }}>{SUB[t.sk].ic} {SUB[t.sk].s} {clsN(t.ck)}</th><td>{ar(t.w.length)}</td><td>{ar(pr.length)}</td><td>{ar(t.rows.length - pr.length)}</td><td style={{ color: pr.every(r => r.key) ? "#15803d" : "#b45309" }}>{ar(pr.filter(r => r.key).length)} / {ar(pr.length)}</td><td>{ar(t.rows.filter(r => r.note).length)}</td></tr>; })}</tbody></table>
    {J.tests.some(t => t.rows.some(r => !r.ab && !r.key)) && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#b45309" }}>⚠️ غير مربوطين بسجل القبلي (تُحفظ تفاصيلهم في تحليل الفقرات فقط): {J.tests.flatMap(t => t.rows.filter(r => !r.ab && !r.key).map(r => r.n)).join("، ")}</div>}
    <div className="flex gap-2"><button className="ma-btn pri" disabled={busy} onClick={commit}>{busy ? "⏳ جارٍ الرفع…" : "✅ اعتماد ورفع الدرجات"}</button><button className="ma-btn" onClick={() => setJ(null)}>إلغاء</button></div></div>;
}

// ══════════ لوحة تحليل الفقرات والأسئلة ══════════
export function DgItemsView({ D, api, fix, admin, onIq, onRow, by }) {
  const IT = obj(D.G.items); const keys = Object.keys(IT); const sks = [...new Set(keys.map(k => k.split("_")[0]))];
  const [sk, setSk] = useState(fix ? fix.sk : sks[0] || "ar"); const [ck, setCk] = useState(fix ? fix.ck : ""); const [tab, setTab] = useState("ov");
  const cks = keys.filter(k => k.startsWith(sk + "_")).map(k => k.split("_")[1]).sort();
  const tests = (ck ? [IT[`${sk}_${ck}`]] : cks.map(c => IT[`${sk}_${c}`])).filter(Boolean).map((t, i) => ({ ...t, ck: ck || cks[i] }));
  const iq = obj(obj(D.G.iq)[sk]);
  const A = useMemo(() => tests.length ? itemStats(tests, sk, iq) : null, [IT, sk, ck, D.G.iq]);
  const S = SUB[sk] || SUB.ar; const QB = obj(DG_QB[sk]);
  const [ed, setEd] = useState(null); const [edit, setEdit] = useState(false); const [busy, setBusy] = useState(""); const [qo, setQo] = useState(null);
  const opts = w => { const L = []; for (let v = 0; v <= w + 1e-9; v += .5) L.push(Math.round(v * 10) / 10); return L; };
  const save = async (r, i, v) => { if (!onRow) return; const a = [...r.a]; if (+a[i] === v) return; const old = a[i]; a[i] = v; const t = Math.round(a.reduce((x, y) => x + (+y || 0), 0) * 10) / 10;
    const log = `عُدّلت الفقرة ${i + 1} من ${old} إلى ${v} بواسطة ${by || api.by}`; const { ck: _c, ix: _i, ...base } = r; const re = new RegExp(`عُدّلت الفقرة ${i + 1} من [^؛]*`); const n = { ...base, a, t, note: r.note ? (re.test(r.note) ? r.note.replace(re, log) : r.note + "؛ " + log) : log };
    setBusy(r.ck + r.ix); await onRow(sk, r.ck, r.ix, n); setBusy(""); };
  const setAb = async (r, ab) => { if (!onRow) return; const { ck: _c, ix: _i, ...base } = r; const w = (IT[`${sk}_${r.ck}`] || {}).w || [];
    const n = ab ? { ...base, ab: 1 } : { ...base, ab: 0, a: base.a || w.map(() => 0), t: base.t ?? 0 }; await onRow(sk, r.ck, r.ix, n); };
  if (!keys.length) return <div className="dg-card text-center font-bold" style={{ color: "#64748b" }}>لم تُرفع درجات الفقرات بعد{admin ? " — ارفع ملف اختبارات الفترة من تبويب «البعدي والمقارنة»" : ""}.</div>;
  if (fix && !IT[`${fix.sk}_${fix.ck}`]) return null;
  const rows = tests.flatMap(t => arr(t.rows).map((r, ix) => ({ ...r, ck: t.ck, ix }))).sort((a, b) => (a.ab ? 1 : 0) - (b.ab ? 1 : 0) || (+b.t || 0) - (+a.t || 0));
  const card = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 14 };
  const T = [["ov", "📊 النتائج والإحصاء"], ["qs", "❓ تحليل الأسئلة"], ["st", "👥 الطلاب والفقرات"], ...(!ck && cks.length > 1 ? [["cl", "🏫 مقارنة الفصول"]] : [])];
  return <div className="grid gap-3">
    {!fix && <div className="dg-card grid gap-2"><div className="flex gap-1 flex-wrap">{sks.map(k => <button key={k} className="dg-tab" style={sk === k ? { background: SUB[k].c, borderColor: SUB[k].c, color: "#fff" } : { color: SUB[k].c }} onClick={() => { setSk(k); setCk(""); }}>{SUB[k].ic} {SUB[k].s}</button>)}</div>
      <div className="flex gap-1 flex-wrap"><button className={`dg-tab ${!ck ? "on" : ""}`} onClick={() => setCk("")}>كل الفصول</button>{cks.map(c => <button key={c} className={`dg-tab ${ck === c ? "on" : ""}`} onClick={() => setCk(c)}>{api.className(c)}</button>)}</div></div>}
    {A && <>
      <div style={{ position: "relative", overflow: "hidden", borderRadius: 22, padding: "16px 18px", color: "#fff", background: `linear-gradient(125deg,#061a33,${NV} 55%,${S.c})`, borderBottom: `5px solid ${GD}` }}>
        <div className="dg-row" style={{ gap: 12 }}><span style={{ fontSize: 38 }}>{S.ic}</span><div style={{ flex: "1 1 260px" }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>🧩 {tests[0].title || "اختبار الفترة"} • {QB.title || S.l}</div><b style={{ fontSize: 20 }}>{S.l} — {ck ? api.className(ck) : "كل فصول الصف الثالث"}</b>
          <div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9, marginTop: 2 }}>{ar(A.w.length)} فقرة مرتبطة بأسئلتها • ثبات الاختبار: {A.alpha == null ? "—" : `${p2(A.alpha)} (${alphaLbl(A.alpha)})`}</div></div>
          <div style={{ textAlign: "center", background: "rgba(255,255,255,.1)", border: "1px solid rgba(201,162,39,.5)", borderRadius: 16, padding: "6px 14px" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#fde68a" }}>{pf(A.pct)}٪</div><div style={{ fontSize: 11.5, fontWeight: 800 }}>متوسط الأداء</div></div>
          <button className="ma-btn gold" onClick={() => api.print(itemsHTML(api, A, tests, S, ck, sk))}>🖨 طباعة التقرير التحليلي</button></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(105px,1fr))", gap: 7, marginTop: 12 }}>{[["المختبرون", ar(A.n)], ["الغائبون", ar(A.ab)], [`المتوسط /${ar(A.max)}`, fx(A.avg)], ["الانحراف المعياري", pf(A.sd)], ["الاجتياز", pf(A.pass) + "٪"], ["أعلى / أدنى", `${fx(A.hi)} / ${fx(A.lo)}`], ["أسئلة بها خلل", ar(A.qFix.length)], ["مهارات للمعالجة", ar(A.qLearn.length)]].map(([l, v]) => <div key={l} style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", borderRadius: 12, padding: "6px 4px", textAlign: "center" }}><div style={{ fontSize: 17, fontWeight: 900, color: "#fde68a" }}>{v}</div><div style={{ fontSize: 10.5, fontWeight: 800, opacity: .9 }}>{l}</div></div>)}</div></div>
      <div className="dg-tabs">{T.map(([k, l]) => <button key={k} className={`dg-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

      {tab === "ov" && <>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
          <div style={card}><b style={{ color: NV2 }}>🧭 الأداء حسب المجالات والمهارات</b>{A.doms.map(d => <div key={d.d} style={{ marginTop: 8 }}><div className="dg-row" style={{ fontSize: 13, fontWeight: 800 }}><span style={{ flex: 1 }}>{d.d} <small style={{ color: "#94a3b8" }}>({ar(d.items.length)} فقرة)</small></span><b style={{ color: heat(d.p)[1] }}>{pf(d.p)}٪</b></div><Bar v={d.p} /></div>)}</div>
          <div style={card}><b style={{ color: NV2 }}>📝 الأداء حسب أسئلة الاختبار</b>{A.secs.map(s => <div key={s.s} style={{ marginTop: 8 }}><div className="dg-row" style={{ fontSize: 13, fontWeight: 800 }}><span style={{ flex: 1 }}>{obj(QB.secs)[s.s] || `السؤال ${ar(s.s)}`}</span><b style={{ color: heat(s.p)[1] }}>{pf(s.p)}٪</b></div><Bar v={s.p} /></div>)}
            <b style={{ color: NV2, display: "block", marginTop: 14 }}>📶 توزيع درجات الطلاب</b><div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120, marginTop: 6 }}>{A.hist.map((h, j) => { const m = Math.max(1, ...A.hist.map(x => x.v)); return <div key={j} style={{ flex: 1, textAlign: "center" }}><b style={{ fontSize: 12, color: NV2 }}>{ar(h.v)}</b><div style={{ height: 90 * h.v / m, minHeight: 3, borderRadius: "8px 8px 0 0", background: ["#b91c1c", "#ea580c", "#ca8a04", "#0d9488", "#15803d"][j] }} /><small style={{ fontSize: 10, fontWeight: 800, color: "#64748b" }}>{h.l}</small></div>; })}</div></div>
          <div style={card}><b style={{ color: NV2 }}>🎯 خريطة الأسئلة: السهولة × التمييز</b><Scatter items={A.items} /><div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>المنطقة الخضراء: أسئلة جيدة • الحمراء: ضعيفة أو سالبة التمييز — اضغط تبويب «تحليل الأسئلة» للتفاصيل.</div></div></div>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
          <div style={{ ...card, background: "#fff7ed", borderColor: "#fed7aa" }}><b style={{ color: "#c2410c" }}>🛠️ خلل في الأسئلة نفسها — تحتاج مراجعة فنية ({ar(A.qFix.length)})</b>{A.qFix.length ? A.qFix.map(x => <div key={x.i} style={{ marginTop: 6, fontSize: 12.5, fontWeight: 700 }}><b style={{ color: x.dg.c }}>{x.dg.ic} ف{ar(x.i + 1)} — {x.dg.t}</b>: {x.q.t}<div style={{ color: "#64748b", fontSize: 11.5 }}>{x.dg.d}</div></div>) : <div style={{ marginTop: 6, fontWeight: 800, color: "#15803d" }}>لا توجد أسئلة معيبة فنياً 🌟</div>}</div>
          <div style={{ ...card, background: "#fef2f2", borderColor: "#fecaca" }}><b style={{ color: "#b91c1c" }}>📚 خلل في التعلم — مهارات تحتاج معالجة ({ar(A.qLearn.length)})</b>{A.qLearn.length ? A.qLearn.map(x => <div key={x.i} style={{ marginTop: 6, fontSize: 12.5, fontWeight: 700 }}><b style={{ color: x.dg.c }}>{x.dg.ic} ف{ar(x.i + 1)} • {pf(x.p)}٪</b> — {x.q.k || x.q.t}<div style={{ color: "#64748b", fontSize: 11.5 }}>{x.q.d} • أخفق فيها {ar(x.zero)} طالباً</div></div>) : <div style={{ marginTop: 6, fontWeight: 800, color: "#15803d" }}>لا توجد مهارات متدنية 🌟</div>}</div></div>
        <div style={{ ...card, fontSize: 13, fontWeight: 700, lineHeight: 2, borderRight: `5px solid ${GD}` }}><b style={{ color: NV2 }}>🧠 القراءة التحليلية: </b>{readOf(A, QB)}</div>
      </>}

      {tab === "qs" && <div className="grid gap-2">
        <div style={{ ...card, fontSize: 12, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}><b style={{ color: NV2 }}>كيف تُقرأ المؤشرات؟ </b>نسبة الإجابة = متوسط درجات الطلاب في الفقرة ÷ درجتها • <b>التمييز</b> = (متوسط أعلى ٢٧٪ − متوسط أدنى ٢٧٪) ÷ درجة الفقرة: ممتاز ٠٫٤ فأعلى، جيد ٠٫٣، مقبول ٠٫٢، وأقل من ذلك ضعيف • <b>الارتباط</b> بين الفقرة وبقية الاختبار يقيس اتساقها • الثبات (ألفا كرونباخ) للاختبار كله.</div>
        {A.items.map(x => { const op = qo === x.i; return <div key={x.i} style={{ ...card, borderRight: `6px solid ${x.dg.c}`, padding: 12 }}>
          <div className="dg-row" style={{ gap: 10, cursor: "pointer" }} onClick={() => setQo(op ? null : x.i)}><span style={{ width: 38, height: 38, borderRadius: 12, background: x.dg.c, color: "#fff", display: "grid", placeItems: "center", fontWeight: 900 }}>{ar(x.i + 1)}</span>
            <div style={{ flex: "1 1 260px" }}><b style={{ fontSize: 14 }}>{x.q.t || "—"}</b><div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>{obj(QB.secs)[x.q.s] ? obj(QB.secs)[x.q.s].split(":")[0] : ""} • {x.q.d} • المهارة: {x.q.k} • الدرجة {fx(x.w)}</div></div>
            <div style={{ width: 150 }}><div className="dg-row" style={{ fontSize: 12, fontWeight: 900 }}><span style={{ flex: 1 }}>الإجابة الصحيحة</span><b style={{ color: heat(x.p)[1] }}>{pf(x.p)}٪</b></div><Bar v={x.p} /></div>
            <div style={{ textAlign: "center", minWidth: 70 }}><b style={{ fontSize: 15, color: x.disc < .2 ? "#b91c1c" : "#15803d" }}>{x.disc == null ? "—" : p2(x.disc)}</b><div style={{ fontSize: 10.5, fontWeight: 800, color: "#64748b" }}>تمييز {discLbl(x.disc)}</div></div>
            <span className="dg-chip" style={{ background: x.dg.bg, color: x.dg.c }}>{x.dg.ic} {x.dg.t}</span></div>
          {op && <div className="grid gap-2" style={{ marginTop: 10, gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))" }}>
            <div style={{ background: "#f0fdf4", borderRadius: 12, padding: 10, fontSize: 12.5, fontWeight: 700 }}>✅ الإجابة النموذجية: <b>{x.q.a || "—"}</b></div>
            <div style={{ background: "#f8fafc", borderRadius: 12, padding: 10, fontSize: 12.5, fontWeight: 700 }}>👥 درجة كاملة: <b style={{ color: "#15803d" }}>{ar(x.full)}</b>{x.w > 1 || x.part ? <> • جزئية: <b style={{ color: "#b45309" }}>{ar(x.part)}</b></> : null} • صفر: <b style={{ color: "#b91c1c" }}>{ar(x.zero)}</b><div>الارتباط ببقية الاختبار: <b>{x.rit == null ? "—" : p2(x.rit)}</b></div></div>
            <div style={{ background: x.dg.bg, borderRadius: 12, padding: 10, fontSize: 12.5, fontWeight: 700, color: x.dg.c }}>🔎 {x.dg.d || "—"}</div>
            {Object.keys(x.cls).length > 1 && <div style={{ background: "#f8fafc", borderRadius: 12, padding: 10, gridColumn: "1/-1" }}><b style={{ fontSize: 12.5, color: NV2 }}>حسب الفصول:</b><div className="flex gap-2 flex-wrap mt-1">{Object.entries(x.cls).map(([c, v]) => { const [bg, co] = heat(v); return <span key={c} className="dg-chip" style={{ background: bg, color: co }}>{api.className(c)}: {pf(v)}٪</span>; })}</div></div>}
            {admin && <div className="flex gap-2 items-center" style={{ gridColumn: "1/-1" }}>{ed === x.i ? <><input className="ma-inp" style={{ flex: 1 }} defaultValue={x.q.t} id="dgiq" /><button className="ma-btn pri" onClick={() => { onIq(sk, x.i, document.getElementById("dgiq").value.trim()); setEd(null); }}>💾 حفظ</button><button className="ma-btn" onClick={() => setEd(null)}>إلغاء</button></> : <button className="ma-btn" onClick={() => setEd(x.i)}>✏️ تعديل نص السؤال</button>}</div>}</div>}
        </div>; })}</div>}

      {tab === "cl" && <div style={{ ...card, overflowX: "auto" }}><b style={{ color: NV2 }}>🏫 مقارنة الفصول</b>
        <table className="dg-mx" style={{ minWidth: 520, marginTop: 6 }}><thead><tr><th>الفصل</th><th>المختبرون</th><th>الغائبون</th><th>المتوسط</th><th>النسبة</th><th>الاجتياز</th></tr></thead><tbody>{A.cls.map(c => { const [bg, co] = heat(c.pct); return <tr key={c.ck}><th style={{ background: NV2, color: "#fff", borderRadius: 10 }}>{api.className(c.ck)}</th><td style={{ background: "#f8fafc", color: "#334155" }}>{ar(c.n)}</td><td style={{ background: "#f8fafc", color: "#334155" }}>{ar(c.ab)}</td><td style={{ background: bg, color: co }}>{fx(c.avg)}</td><td style={{ background: bg, color: co }}>{pf(c.pct)}٪</td><td style={{ background: bg, color: co }}>{pf(c.pass)}٪</td></tr>; })}</tbody></table>
        <b style={{ color: NV2, display: "block", marginTop: 12 }}>🔥 خريطة الفصول × الفقرات (نسبة الإجابة الصحيحة)</b>
        <table className="dg-mx" style={{ minWidth: 300 + A.w.length * 30, marginTop: 6, fontSize: 11 }}><thead><tr><th>الفصل</th>{A.items.map(x => <th key={x.i} title={x.q.t}>{ar(x.i + 1)}</th>)}</tr></thead><tbody>{A.cls.map(c => <tr key={c.ck}><th style={{ background: NV2, color: "#fff", borderRadius: 8 }}>{clsN(c.ck)}</th>{A.items.map(x => { const v = x.cls[c.ck]; const [bg, co] = heat(v); return <td key={x.i} style={{ background: bg, color: co, padding: "4px 1px", fontSize: 10.5 }}>{v == null ? "—" : ar(Math.round(v))}</td>; })}</tr>)}</tbody></table></div>}

      {tab === "st" && <>
      <div className="dg-card" style={{ overflowX: "auto" }}>
        <div className="dg-row"><b style={{ fontSize: 15, color: NV2 }}>👥 درجات الطلاب في كل فقرة ({ar(rows.length)})</b>{onRow && <button className={"ma-btn " + (edit ? "pri" : "gold")} style={{ marginInlineStart: "auto" }} onClick={() => setEdit(!edit)}>{edit ? "✓ إنهاء التعديل" : "✏️ تعديل الدرجات"}</button>}</div>
        {edit && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#92400e", background: "#fffbeb", borderRadius: 10, padding: "6px 10px", marginTop: 6 }}>اختر درجة الفقرة من القائمة في خانتها — تُحفظ فوراً، ويُعاد حساب المجموع ودرجة البعدي، وتُسجَّل ملاحظة بالتعديل واسمك.</div>}
        <table className="dg-tb" style={{ minWidth: 420 + A.w.length * 34, marginTop: 6, fontSize: 12 }}><thead><tr><th>م</th><th className="r" style={{ minWidth: 190 }}>الطالب</th>{!ck && <th>الفصل</th>}{A.items.map(x => <th key={x.i} title={x.q.t} style={{ padding: "4px 2px", minWidth: 30 }}>{ar(x.i + 1)}<div style={{ fontSize: 9, opacity: .7 }}>{fx(x.w)}</div></th>)}<th>المجموع /{ar(A.max)}</th></tr></thead>
          <tbody>{rows.map((r, j) => <tr key={j}><td style={{ color: "#94a3b8" }}>{ar(j + 1)}</td><td className="r" style={{ fontWeight: 900 }}>{r.n}{r.note && <div style={{ fontSize: 10.5, fontWeight: 800, color: "#b45309", background: "#fffbeb", borderRadius: 6, padding: "1px 5px", marginTop: 2 }}>📝 {nt(r.note)}</div>}</td>{!ck && <td>{clsN(r.ck)}</td>}
            {r.ab ? <td colSpan={A.w.length} style={{ color: "#94a3b8", fontWeight: 800 }}>غائب{edit && <button className="ma-btn" style={{ marginInlineStart: 8, padding: "0 8px", fontSize: 11 }} onClick={() => setAb(r, false)}>رصد درجاته</button>}</td> : A.w.map((wi, i) => { const [bg, c] = cell(r.a[i], wi); return <td key={i} title={qOf(sk, i, iq).t} style={{ background: bg, color: c, fontWeight: 900, padding: "4px 1px", opacity: busy === r.ck + r.ix ? .5 : 1 }}>{edit ? <select value={+r.a[i] || 0} onChange={e => save(r, i, +e.target.value)} style={{ font: "inherit", fontWeight: 900, color: c, background: "transparent", border: "1px solid #cbd5e1", borderRadius: 6, padding: 0, width: 36 }}>{[...new Set([...opts(wi), +r.a[i] || 0])].sort((x, y) => x - y).map(v => <option key={v} value={v}>{fx(v)}</option>)}</select> : fx(r.a[i])}</td>; })}
            <td style={{ fontWeight: 900, fontSize: 14, color: r.ab ? "#94a3b8" : heat(100 * r.t / A.max)[1] }}>{r.ab ? "غ" : fx(r.t)}{r.wt != null && <div style={{ fontSize: 9.5, color: "#b45309" }}>كان {fx(r.wt)}</div>}{edit && !r.ab && <button className="ma-btn" style={{ padding: "0 6px", fontSize: 10.5, marginTop: 2 }} onClick={() => window.confirm(`تسجيل ${r.n} غائباً؟`) && setAb(r, true)}>غائب</button>}</td></tr>)}</tbody></table></div>
      {A.notes.length > 0 && <div className="dg-card"><b style={{ fontSize: 15, color: "#b45309" }}>📝 ملاحظات التدقيق ({ar(A.notes.length)})</b>{A.notes.map((r, i) => <div key={i} style={{ fontSize: 12.5, fontWeight: 700, marginTop: 4 }}>• <b>{r.n}</b> ({clsN(r.ck)}): {nt(r.note)}</div>)}</div>}
      </>}
    </>}
  </div>;
}
function readOf(A, QB) { const L = []; const b = A.pct >= 80 ? "متميز" : A.pct >= 65 ? "جيد" : A.pct >= 50 ? "متوسط" : "يحتاج تدخلاً";
  L.push(`بلغ متوسط الأداء ${pf(A.pct)}٪ (${b}) لعدد ${ar(A.n)} طالباً، ونسبة الاجتياز ${pf(A.pass)}٪.`);
  if (A.doms.length > 1) L.push(`أضعف المجالات «${A.doms[0].d}» (${pf(A.doms[0].p)}٪) وأقواها «${A.doms[A.doms.length - 1].d}» (${pf(A.doms[A.doms.length - 1].p)}٪).`);
  if (A.qLearn.length) L.push(`المهارات الأولى بالمعالجة: ${A.qLearn.slice(0, 4).map(x => `${x.q.k} (${pf(x.p)}٪)`).join("، ")}.`);
  if (A.qFix.length) L.push(`${ar(A.qFix.length)} فقرة تحتاج مراجعة فنية (سهولة مفرطة أو تمييز ضعيف/سالب)، وتُراجع قبل اعتماد نتائجها في الحكم على مستوى الطلاب.`);
  if (A.alpha != null) L.push(`معامل ثبات الاختبار ${p2(A.alpha)} — ${alphaLbl(A.alpha)}${A.alpha < .7 ? "؛ يُوصى بزيادة الفقرات المميزة وتحسين صياغة الضعيفة" : ""}.`);
  return L.join(" "); }

// ══════════ الطالب ══════════
export function DgItemsStudent({ D, s }) {
  const IT = obj(D.G.items); const L = Object.entries(IT).map(([k, t]) => { const [sk, ck] = k.split("_"); const r = arr(t.rows).find(x => x.key === s.key); return r ? { sk, ck, t, r } : null; }).filter(Boolean);
  if (!L.length) return null;
  return <div className="dg-card grid gap-3"><b style={{ fontSize: 15, color: NV2 }}>🧩 نتيجتي سؤالاً سؤالاً — {L[0].t.title}</b>{L.map(({ sk, ck, t, r }) => { const S = SUB[sk]; const max = t.w.reduce((a, b) => a + b, 0); const iq = obj(obj(D.G.iq)[sk]);
    const rest = arr(IT[`${sk}_${ck}`].rows).filter(x => !x.ab && x.a); const clsAvg = rest.length ? rest.reduce((a, x) => a + (+x.t), 0) / rest.length : null;
    const miss = r.ab ? [] : t.w.map((wi, i) => ({ i, wi, v: +r.a[i] || 0, q: qOf(sk, i, iq) })).filter(x => x.v < x.wi);
    const doms = {}; if (!r.ab) t.w.forEach((wi, i) => { const q = qOf(sk, i, iq); const d = q.d || "عام"; doms[d] = doms[d] || { w: 0, g: 0 }; doms[d].w += wi; doms[d].g += +r.a[i] || 0; });
    return <div key={sk} style={{ borderRight: `4px solid ${S.c}`, paddingRight: 10 }}>
    <div className="dg-row"><b style={{ color: S.c }}>{S.ic} {S.l}</b><span className="dg-chip" style={{ background: S.c2, color: S.c, marginInlineStart: "auto" }}>{r.ab ? "غائب" : `${fx(r.t)} من ${ar(max)}`}</span>{!r.ab && clsAvg != null && <span className="dg-chip" style={{ background: "#f1f5f9", color: "#475569" }}>متوسط فصلك {fx(clsAvg)}</span>}</div>
    {!r.ab && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(46px,1fr))", gap: 4, marginTop: 6 }}>{t.w.map((wi, i) => { const [bg, c] = cell(r.a[i], wi); return <div key={i} title={qOf(sk, i, iq).t} style={{ background: bg, color: c, borderRadius: 9, textAlign: "center", padding: "3px 0" }}><small style={{ fontSize: 9.5, fontWeight: 800, display: "block" }}>س{ar(i + 1)}</small><b style={{ fontSize: 13 }}>{fx(r.a[i])}</b><small style={{ fontSize: 8.5, display: "block", opacity: .7 }}>من {fx(wi)}</small></div>; })}</div>}
    {!r.ab && <div className="grid gap-1" style={{ marginTop: 8 }}>{Object.entries(doms).map(([d, v]) => { const p = 100 * v.g / v.w; return <div key={d}><div className="dg-row" style={{ fontSize: 12, fontWeight: 800 }}><span style={{ flex: 1 }}>{d}</span><b style={{ color: heat(p)[1] }}>{pf(p)}٪</b></div><Bar v={p} /></div>; })}</div>}
    {miss.length > 0 && <details style={{ marginTop: 8 }}><summary style={{ cursor: "pointer", fontWeight: 900, color: "#b91c1c", fontSize: 13 }}>📌 أسئلة تحتاج مراجعتها ({ar(miss.length)}) — اضغط للعرض</summary>{miss.map(x => <div key={x.i} style={{ fontSize: 12.5, fontWeight: 700, marginTop: 5, background: "#fef2f2", borderRadius: 10, padding: "6px 10px" }}><b>س{ar(x.i + 1)}</b> ({fx(x.v)} من {fx(x.wi)}): {x.q.t}<div style={{ color: "#15803d", fontSize: 12 }}>✅ الإجابة: {x.q.a || "راجع معلمك"} • 🎯 المهارة: {x.q.k}</div></div>)}</details>}
    {!r.ab && !miss.length && <div style={{ fontWeight: 900, color: "#15803d", marginTop: 6 }}>🌟 درجة كاملة في كل الأسئلة — أحسنت!</div>}</div>; })}</div>;
}

// ══════════ الطباعة ══════════
function itemsHTML(api, A, tests, S, ck, sk) {
  const QB = obj(DG_QB[sk]);
  const rows = tests.flatMap(t => arr(t.rows).map(r => ({ ...r, ck: t.ck }))).sort((a, b) => (a.ab ? 1 : 0) - (b.ab ? 1 : 0) || (+b.t || 0) - (+a.t || 0));
  const th = A.w.map((wi, i) => `<th>${ar(i + 1)}<small>${fx(wi)}</small></th>`).join("");
  const tr = rows.map((r, j) => `<tr><td>${ar(j + 1)}</td><td class="r"><b>${esc(r.n)}</b>${r.note ? `<div class="nt">📝 ${esc(nt(r.note))}</div>` : ""}</td>${ck ? "" : `<td>${clsN(r.ck)}</td>`}${r.ab ? `<td colspan="${A.w.length}" style="color:#94a3b8">غائب</td>` : A.w.map((wi, i) => { const [bg, c] = cell(r.a[i], wi); return `<td style="background:${bg};color:${c}">${fx(r.a[i])}</td>`; }).join("")}<td class="t">${r.ab ? "غ" : fx(r.t)}</td></tr>`).join("");
  const qrows = A.items.map(x => { const [bg, c] = heat(x.p); return `<tr><td><b>${ar(x.i + 1)}</b></td><td class="r">${esc(x.q.t)}<div class="sm">${esc(x.q.d || "")} • ${esc(x.q.k || "")}</div></td><td class="sm">${esc(x.q.a || "")}</td><td>${fx(x.w)}</td><td style="background:${bg};color:${c}">${pf(x.p)}٪</td><td>${x.disc == null ? "—" : p2(x.disc)}<div class="sm">${discLbl(x.disc)}</div></td><td>${ar(x.zero)}</td><td style="background:${x.dg.bg};color:${x.dg.c}">${x.dg.ic} ${x.dg.t}</td></tr>`; }).join("");
  const doms = A.doms.map(d => `<div class="dm"><span>${esc(d.d)}</span><i><b style="width:${Math.max(2, d.p || 0)}%;background:${heat(d.p)[1]}"></b></i><em style="color:${heat(d.p)[1]}">${pf(d.p)}٪</em></div>`).join("");
  const fixL = A.qFix.map(x => `<li><b>ف${ar(x.i + 1)} (${x.dg.t}):</b> ${esc(x.q.t)} — ${esc(x.dg.d)}</li>`).join("") || "<li>لا يوجد</li>";
  const lrnL = A.qLearn.map(x => `<li><b>ف${ar(x.i + 1)} (${pf(x.p)}٪):</b> ${esc(x.q.k || x.q.t)} — ${esc(x.q.d || "")}</li>`).join("") || "<li>لا يوجد</li>";
  const head = `<div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.school)}</div><div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div><div class="l">${esc(tests[0].title || "")}<br>${esc(S.l)} — ${ck ? esc(api.className(ck)) : "كل فصول الصف الثالث"}<br>${esc(tests[0].term || "")}</div></div>`;
  return `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>التقرير التحليلي — ${esc(S.l)}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4 landscape;margin:8mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font-family:Tajawal,Arial;font-size:10px;color:#1e293b;margin:0}
.pg{page-break-after:always}.pg:last-child{page-break-after:auto}.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid ${NV};padding-bottom:5px;font-weight:800;color:${NV};line-height:1.7;font-size:11px}.hd img{height:50px}.hd .l{text-align:left}
h1{background:linear-gradient(110deg,${NV2},${NV} 60%,${S.c});color:#fff;border-radius:10px;padding:7px;text-align:center;font-size:16px;margin:7px 0;border-bottom:4px solid ${GD}}h3{color:${NV};border-right:4px solid ${GD};padding-right:7px;margin:8px 0 4px;font-size:12.5px}
.k{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;margin-bottom:6px}.k div{border:1.3px solid ${GD};background:${GDL};border-radius:8px;padding:4px;text-align:center;font-weight:800}.k b{display:block;font-size:14px;color:${NV}}
table{width:100%;border-collapse:collapse}th{background:${NV};color:#fff;padding:3px 2px;font-size:9.5px}th small{display:block;font-size:7.5px;opacity:.75}td{border:1px solid #dbe3ee;padding:2px 3px;text-align:center;font-weight:800}.r{text-align:right;padding-right:4px}.sm{font-size:8.5px;color:#64748b;font-weight:700}.t{font-size:11.5px;background:#f8fafc}.nt{font-size:8px;color:#b45309;font-weight:700}tr{break-inside:avoid}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bx{border:1.2px solid #e2e8f0;border-radius:9px;padding:5px 9px}.bx ul{margin:2px 0;padding-right:16px;line-height:1.7}.fx{background:#fff7ed;border-color:#fed7aa}.lr{background:#fef2f2;border-color:#fecaca}
.dm{display:grid;grid-template-columns:150px 1fr 44px;gap:6px;align-items:center;font-weight:800;margin:3px 0}.dm i{height:9px;background:#eef2f7;border-radius:8px;overflow:hidden;display:block}.dm i b{display:block;height:100%}.rd{border-right:4px solid ${GD};background:#f8fafc;border-radius:8px;padding:6px 10px;line-height:1.9;font-weight:700;font-size:10.5px}
.sg{display:flex;justify-content:space-around;margin-top:14px;font-weight:800;font-size:11px}</style></head><body>
<section class="pg">${head}<h1>📊 التقرير التحليلي لاختبار ${esc(S.l)} — النتائج وتحليل الأسئلة</h1>
<div class="k"><div><b>${ar(A.n)}</b>مختبراً</div><div><b>${ar(A.ab)}</b>غائباً</div><div><b>${fx(A.avg)}</b>المتوسط /${ar(A.max)}</div><div><b>${pf(A.pct)}٪</b>النسبة</div><div><b>${pf(A.pass)}٪</b>الاجتياز</div><div><b>${pf(A.sd)}</b>الانحراف المعياري</div><div><b>${A.alpha == null ? "—" : p2(A.alpha)}</b>${alphaLbl(A.alpha)}</div><div><b>${fx(A.hi)} / ${fx(A.lo)}</b>أعلى / أدنى</div></div>
<div class="g2"><div class="bx"><h3>الأداء حسب المجالات</h3>${doms}</div><div class="bx"><h3>القراءة التحليلية</h3><div class="rd">${esc(readOf(A, QB))}</div></div></div>
<div class="g2" style="margin-top:6px"><div class="bx fx"><h3>🛠️ خلل في الأسئلة (مراجعة فنية)</h3><ul>${fixL}</ul></div><div class="bx lr"><h3>📚 خلل في التعلم (مهارات للمعالجة)</h3><ul>${lrnL}</ul></div></div></section>
<section class="pg">${head}<h1>❓ تحليل الأسئلة فقرةً فقرة — الصعوبة والتمييز والتشخيص</h1>
<table><tr><th>ف</th><th class="r" style="width:36%">السؤال • المجال • المهارة</th><th>الإجابة</th><th>الدرجة</th><th>نسبة الإجابة</th><th>التمييز</th><th>أخفق</th><th>التشخيص</th></tr>${qrows}</table>
<div class="sm" style="margin-top:4px">التمييز = (متوسط أعلى ٢٧٪ − متوسط أدنى ٢٧٪) ÷ درجة الفقرة • ممتاز ≥ ٠٫٤ • جيد ≥ ٠٫٣ • مقبول ≥ ٠٫٢ • الثبات: ألفا كرونباخ.</div></section>
<section class="pg">${head}<h1>👥 درجات الطلاب في كل فقرة</h1><table><tr><th>م</th><th class="r" style="width:170px">الطالب</th>${ck ? "" : "<th>الفصل</th>"}${th}<th>المجموع</th></tr>${tr}</table>
<div class="sg"><span>معلم المادة ..............</span><span>وكيل الشؤون التعليمية ..............</span><span>مدير المدرسة ..............</span></div></section><script>setTimeout(()=>print(),800)<\/script></body></html>`;
}
