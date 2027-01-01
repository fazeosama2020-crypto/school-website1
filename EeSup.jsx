// ═══════════════════════════════════════════════════════════════
// 🎓 الإشراف التربوي — جاهزية المدرسة للتقويم الخارجي ١٤٤٨هـ
// مبنية على «بطاقة دعم جاهزية المدارس المستهدفة بالتقويم الخارجي» — إدارة أداء التعليم بجدة
// تعرض واقع المدرسة لمشرف الدعم: البيانات الأولية • الانضباط والتشكيلات • نافس • ٥١ مؤشراً بشواهدها في الموقع • الاجتماع الختامي
// البيانات: school-ee/{year}
// ═══════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useRef, useState } from "react";

const NODE = "school-ee", YEAR = "1448";
const NAVY = "#0b2545", GOLD = "#c9a227";
const obj = x => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
const arr = x => (Array.isArray(x) ? x : x && typeof x === "object" ? Object.values(x) : []);
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// [رقم، المؤشر، [[معرّف صفحة الشاهد في الموقع، اسمها]]]
const SECS = [
  { k: "a", t: "الاصطفاف الصباحي", ic: "🌅", c: "#0e7490", items: [
    [1, "تنظيم دخول الطلاب وانضباطهم", [["morninglate", "سجل التأخر الصباحي"], ["duty", "الإشراف والمناوبة"]]],
    [2, "تنفيذ الطابور الصباحي ومدى تحقيقه للأهداف التربوية", [["asmfollow", "حضور المعلمين للطابور"], ["broadcast", "الإذاعة المدرسية"]]],
    [3, "توفر مظاهر تعزيز القيم الإسلامية والهوية الوطنية", [["broadcast", "الإذاعة المدرسية"], ["initiatives", "مبادرات المدرسة"]]],
    [4, "توفر إجراءات الأمن والسلامة أثناء الاصطفاف", [["duty", "الإشراف والمناوبة"]]],
    [5, "حضور منسوبي المدرسة وإشرافهم المباشر", [["asmfollow", "حضور المعلمين للطابور"], ["staffdisc", "انضباط المعلمين والإداريين"]]]] },
  { k: "b", t: "اللقاء الافتتاحي مع إدارة المدرسة وفريق التميز", ic: "🤝", c: "#7c3aed", items: [
    [6, "اكتمال أعضاء فريق التميز المدرسي وفق معايير التقويم والاعتماد المدرسي (هل حدث تغيير لأحد أعضاء الفريق؟)", [["comreg", "سجل اللجان والفرق"]]],
    [7, "جاهزية المدير لعرض تعريف عن المدرسة والمنجزات (أهم جوانب التميز، المشاركات، الجوائز، البرامج، الحوافز، المبادرات)", [["initiatives", "مبادرات المدرسة"], ["honorboard", "لوحة الشرف"], ["gallery", "معرض الأنشطة"]]],
    [8, "بيانات عامة عن المدرسة والبيئة التعليمية: أعداد الفصول، متوسط أعداد المتعلمين، المعامل والمرافق، التجهيزات التقنية، مخطط المدرسة", [["schoolsetup", "إعدادات المدرسة"], ["timetable", "الجدول المدرسي"]]],
    [9, "بيانات المعلمين: أعدادهم، تخصصاتهم، مؤهلاتهم، سنوات الخبرة، الرخص المهنية، الأعمال المكلفين بها، جداولهم", [["pfadm", "ملفات الأداء الوظيفي للمعلمين"], ["prolicense", "الرخصة المهنية"], ["timetable", "الجدول المدرسي"]]],
    [10, "بيانات المتعلمين: الأعداد، توزيعهم في الفصول، الحالة الاقتصادية والأسرية والصحية، تصنيفهم (موهوبون، ذوو إعاقة، صعوبات تعلم)، المنقولون، المعيدون", [["studentclassify", "تصنيف الطلاب"], ["talent", "اكتشاف الموهوبين"], ["stusearch", "البحث عن طالب"]]],
    [11, "نشر ثقافة التعامل مع الاستبانات (ولي الأمر، المعلم)", [["voice", "صوتك مسموع"], ["surveys", "الاستبيانات"]]]] },
  { k: "c", t: "تحليل الوثائق الخاصة بالإدارة المدرسية", ic: "🗂️", c: "#1d4ed8", items: [
    [12, "خطة المدرسة التشغيلية لهذا العام ١٤٤٨هـ ومشاركة ٩٠٪ من المنسوبين في إعدادها، ومعرفتهم بالبرامج وأهدافها ومعرفة أولياء الأمور بها", [["opplan", "متابعة الخطة التشغيلية"]]],
    [13, "خطة لمتابعة الخطة التشغيلية ومؤشرات الأداء وتقاريرها", [["opplan", "متابعة الخطة التشغيلية"], ["execweek", "التقرير التنفيذي الأسبوعي"], ["pulse", "مؤشر الأداء الأسبوعي"]]],
    [14, "خطة التطوير المهني لمنسوبي المدرسة (مرتبطة بنتائج تقويم الأداء، تقارير مجتمعات التعلم، حصر البرامج التدريبية وقياس أثرها، أساليب تدريبية متنوعة، البحوث والمشاركات)", [["pgrec", "سجل النمو المهني"], ["plcr", "مجتمعات التعلّم المهنية"]]],
    [15, "خطة التحسين وبرامجها وتقاريرها", [["ipadmin", "خطة التحسين المدرسي"]]],
    [16, "خطة التوجيه الطلابي وتقاريره", [["absref", "الإحالة للموجه"], ["behavior", "الملاحظات السلوكية"], ["stunotes", "حصر الطلاب ذوي الملاحظات"]]],
    [17, "خطة النشاط المدرسي وتقاريره", [["activities", "النشاط الطلابي"]]],
    [18, "البرامج والأنشطة الإثرائية والعلاجية", [["lessonrecommend", "الخطط العلاجية"], ["nafes", "الاختبارات التدريبية"], ["treasureadm", "رحلة الكنز إلى نافس"]]],
    [19, "الإجراءات المتبعة لحماية المتعلم والمحافظة على حقوقه", [["behavior", "الملاحظات السلوكية"], ["conduct", "متابعة السلوك اليومي"]]],
    [20, "شواهد الالتزام: خطة الانضباط، قواعد السلوك والمواظبة، حصر الغياب وأسبابه، المخالفات السلوكية، إجراءات الانضباط، السلوك الإيجابي، التواصل مع الأسرة", [["dplan", "خطة وسجل الانضباط"], ["attendstats", "إحصائيات الغياب والتأخر"], ["absaction", "إجراءات معالجة الغياب"]]]] },
  { k: "d", t: "تحليل وثائق الأمن والسلامة", ic: "🛡️", c: "#b91c1c", items: [
    [21, "خطة المدرسة للأمن والسلامة وخطط الإخلاء وتقويمها", [["comreg", "فريق الأمن والسلامة"], ["exteval", "ملف الشواهد"]]],
    [22, "نماذج التجهيزات وأدوات الأمن والسلامة ومتطلبات التدريب عليها", [["comreg", "فريق الأمن والسلامة"], ["exteval", "ملف الشواهد"]]],
    [23, "نماذج اشتراطات السلامة الغذائية في المقصف، الشهادات الصحية، جولات متابعة سلامة الأغذية", [["healthplan", "البرامج الصحية المدرسية"]]],
    [24, "نماذج من نظام بلاغات الأعطال ومتابعة الصيانة والنظافة وتقاريرها", [["exteval", "ملف الشواهد"]]]] },
  { k: "e", t: "تحليل الوثائق الخاصة بالفاعلية التعليمية", ic: "📚", c: "#0f766e", items: [
    [25, "ملفات إنجاز الطلبة", [["gradebook", "رصد الدرجات"], ["studentperf", "متابعة أداء الطلاب"]]],
    [26, "سجلات متابعة المعلم لأداء الطلبة (ورقي، يومي، منصة مدرستي، إلكتروني)", [["students", "تقييم الطلاب"], ["formative", "التقويم التكويني"], ["madrasati", "منصة مدرستي"]]],
    [27, "نماذج تقويم أداء الطلبة: أنشطة التعليم والتعلم، الاختبارات التكوينية والتشخيصية، أوراق العمل، الأنشطة الصفية واللاصفية", [["diag", "الاختبارات التشخيصية"], ["formative", "التقويم التكويني"], ["quiz", "اختبارات الطلاب"]]],
    [28, "ملفات إنجاز المعلمين (التحضير من منصة مدرستي، توزيع المقرر، المسرد، الخطة الزمنية)", [["pfadm", "ملفات الأداء الوظيفي"], ["prepadm", "تحليل التحضير"], ["weeklyplan", "الخطة الأسبوعية"]]],
    [29, "تقارير الممارسات التأملية للمعلم", [["trepadm", "التقارير الدورية للمعلمين"]]],
    [30, "نماذج من التقويم الذاتي للمعلم (ميثاق الأداء الوظيفي) نظام فارس", [["pfadm", "ملفات الأداء الوظيفي"], ["perfresults", "تقويم الأداء"]]],
    [31, "نماذج من التقويم الإلكتروني وتفعيل أدواته وتحليلاته (نظام نور، منصة مدرستي)", [["madrasati", "منصة مدرستي"], ["period", "تحليل نتائج الفترة"]]]] },
  { k: "f", t: "ملاحظة البيئة الصفية", ic: "🏫", c: "#9333ea", items: [
    [32, "تحديد المعلمين والمواد والصفوف المستهدفة بالزيارة من الفريق الخارجي", [["classvisits", "الزيارات الصفية"]]],
    [33, "توفير فرص تعلم متكافئة للمتعلمين بمختلف فئاتهم (صعوبات التعلم، ذوو الإعاقة، الموهوبون)", [["talent", "اكتشاف الموهوبين"], ["readweak", "حصر الضعف القرائي"]]],
    [34, "توفر الجو النفسي العام الذي يوفره المعلم داخل بيئة التعلم", [["classvisits", "الزيارات الصفية"]]],
    [35, "وجود أنشطة تنمي المهارات القرائية والعددية ومهارات التفكير والاستقصاء والمهارات الاجتماعية والعاطفية والرقمية", [["readlab", "اختبار القراءة الجهرية"], ["nafes", "الاختبارات التدريبية"]]],
    [36, "الدمج بين التعلم الصفي والتعلم الإلكتروني وفقاً للموقف التعليمي", [["madrasati", "منصة مدرستي"]]],
    [37, "استخدام المعلم أساليب التحفيز والتعزيز وتفاعل المتعلمين معها", [["honorboard", "لوحة الشرف"], ["certificates", "الشهادات الرقمية"]]],
    [38, "تنوع استراتيجيات التعليم والتعلم التي يستخدمها المعلم", [["strategies", "الاستراتيجيات"], ["classvisits", "الزيارات الصفية"]]],
    [39, "تنوع أساليب التقويم التي يستخدمها المعلم", [["formative", "التقويم التكويني"], ["diag", "الاختبارات التشخيصية"]]],
    [40, "جودة التغذية الراجعة المقدمة للمتعلمين", [["classvisits", "الزيارات الصفية"], ["peerx", "تبادل الزيارات"]]]] },
  { k: "g", t: "ملاحظة البيئة المدرسية", ic: "🏛️", c: "#a16207", items: [
    [41, "توافر وسائل الأمن والسلامة والصيانة", [["exteval", "ملف الشواهد"]]],
    [42, "مناسبة المعامل المتاحة والتجهيزات التي تحتويها", [["exteval", "ملف الشواهد"]]],
    [43, "تنظيم الفصول وتوافر مصادر التعلم والتقنية الرقمية", [["exteval", "ملف الشواهد"]]],
    [44, "توافر التجهيزات الخاصة بذوي الإعاقة", [["exteval", "ملف الشواهد"]]],
    [45, "مناسبة المقصف المدرسي وصالات الطعام وأماكن الجلوس", [["healthplan", "البرامج الصحية"]]],
    [46, "مناسبة فناء المدرسة والتجهيزات الرياضية", [["activities", "النشاط الطلابي"]]],
    [47, "مناسبة المرافق والخدمات مثل دورات المياه ومستلزماتها", [["exteval", "ملف الشواهد"]]]] },
  { k: "h", t: "تحليل الوثائق المتعلقة بمجال نواتج التعلم", ic: "🎯", c: "#be185d", items: [
    [48, "تقارير الانضباط المدرسي والسلوك الإيجابي والسلبي (من نظام نور)", [["dplan", "خطة وسجل الانضباط"], ["attendstats", "إحصائيات الغياب"], ["behavior", "الملاحظات السلوكية"]]],
    [49, "البرامج والأنشطة المعززة للصحة", [["healthplan", "البرامج الصحية المدرسية"]]],
    [50, "البرامج والأنشطة الإثرائية والعلاجية والصفية واللاصفية", [["activities", "النشاط الطلابي"], ["lessonrecommend", "الخطط العلاجية"]]],
    [51, "تقارير التحصيل الدراسي وتحليل نتائج الاختبارات بأنواعها", [["achrec", "سجل التحصيل الدراسي"], ["gradeanalysis", "تحليل الدرجات"]]]] },
];
const ORDW = ["أولاً", "ثانياً", "ثالثاً", "رابعاً", "خامساً", "سادساً", "سابعاً", "ثامناً"];
const ALL = SECS.flatMap(s => s.items.map(([n, t, ev]) => ({ n, t, ev, s })));
const ST = { y: ["نعم", "#15803d", "#dcfce7", "✓"], p: ["إلى حد ما", "#b45309", "#fef3c7", "≈"], n: ["لا", "#b91c1c", "#fee2e2", "✗"] };
const LVLS = ["التهيئة", "الانطلاق", "التقدم", "التميز"];
const DOMS = [["adm", "الإدارة المدرسية", "🏛️"], ["tl", "التعليم والتعلم", "📚"], ["out", "نواتج التعلم", "🎯"], ["env", "البيئة المدرسية", "🌳"]];
const FORMS = [["mgr", "مدير"], ["dep", "وكيل"], ["act", "رائد نشاط"], ["cou", "موجه طلابي"]];
const DEFS = [["math", "رياضيات"], ["sci", "علوم"], ["ar", "لغة عربية"], ["en", "اللغة الإنجليزية"]];
const NAFS = [["r", "القراءة"], ["m", "الرياضيات"], ["s", "العلوم"]];
const doc0 = () => ({ info: { stage: "متوسط", exp: "", acting: "", lvl: "", ptype: "self", pct: "", dom: {} }, team: [], disc: { def: {}, form: {} }, nafs: {}, ind: {}, close: {} });
const score = d => { const I = obj(d.ind); const L = ALL.map(x => obj(I[x.n]).s).filter(Boolean); const v = L.reduce((a, s) => a + (s === "y" ? 1 : s === "p" ? .5 : 0), 0); return { n: L.length, pct: L.length ? Math.round(100 * v / ALL.length) : 0, y: L.filter(s => s === "y").length, p: L.filter(s => s === "p").length, no: L.filter(s => s === "n").length }; };
const secScore = (d, s) => { const I = obj(d.ind); const L = s.items.map(([n]) => obj(I[n]).s).filter(Boolean); const v = L.reduce((a, x) => a + (x === "y" ? 1 : x === "p" ? .5 : 0), 0); return { n: L.length, of: s.items.length, pct: Math.round(100 * v / s.items.length) }; };

const CSS = `.ee{direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#0f172a;display:grid;gap:14px;max-width:1240px;margin:0 auto}.ee *{box-sizing:border-box}
@keyframes eeGrad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes eeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes eeFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes eeShine{0%{left:-60%}100%{left:130%}}
@keyframes eePulse{0%{box-shadow:0 0 0 0 rgba(201,162,39,.65)}70%{box-shadow:0 0 0 18px rgba(201,162,39,0)}100%{box-shadow:0 0 0 0 rgba(201,162,39,0)}}
@keyframes eeSpin{to{transform:rotate(360deg)}}
@keyframes eeTw{from{width:0}to{width:100%}}
.ee-hero{position:relative;overflow:hidden;border-radius:28px;color:#fff;padding:26px 24px 22px;background:linear-gradient(120deg,#0b2545,#1e3a8a,#0f766e,#3b3a7a,#0b2545);background-size:320% 320%;animation:eeGrad 16s ease infinite;border-bottom:5px solid ${GOLD};box-shadow:0 22px 50px -26px rgba(11,37,69,.9)}
.ee-hero .dots{position:absolute;inset:0;pointer-events:none}.ee-hero .dots i{position:absolute;border-radius:50%;background:rgba(253,230,138,.55);animation:eeFloat 6s ease-in-out infinite}
.ee-hero .ring{position:absolute;left:-90px;top:-90px;width:300px;height:300px;border-radius:50%;border:2px dashed rgba(201,162,39,.35);animation:eeSpin 60s linear infinite}
.ee-hero .shine{position:absolute;top:0;bottom:0;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.14),transparent);animation:eeShine 5.5s ease-in-out infinite}
.ee-top{position:relative;z-index:1;display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.ee-lg{width:86px;height:86px;border-radius:50%;background:#fff;padding:6px;animation:eePulse 2.6s infinite;flex:none}.ee-lg img{width:100%;height:100%;object-fit:contain;border-radius:50%}
.ee-k{font-size:12.5px;font-weight:800;color:#fde68a;letter-spacing:.3px}.ee-t{font-size:clamp(20px,3.4vw,30px);font-weight:900;line-height:1.35;white-space:nowrap;overflow:hidden;animation:eeTw 1.6s steps(40) both}
.ee-s{font-size:14px;font-weight:700;opacity:.92;margin-top:2px}
.ee-gauge{margin-inline-start:auto;text-align:center}.ee-gauge svg{width:128px;height:128px}.ee-gauge circle{transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)}
.ee-kpi{position:relative;z-index:1;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-top:16px}.ee-kpi div{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-top:3px solid ${GOLD};border-radius:16px;padding:9px 10px;animation:eeUp .7s both}.ee-kpi b{display:block;font-size:24px;color:#fde68a;line-height:1.25}.ee-kpi small{font-weight:800;font-size:12px}
.ee-team{position:relative;z-index:1;display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;align-items:center}.ee-team .m{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:4px 12px 4px 5px;animation:eeUp .6s both}.ee-team .m i{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,${GOLD},#fde68a);color:${NAVY};display:grid;place-items:center;font-style:normal;font-weight:900}.ee-team .m b{font-size:13px}.ee-team .m small{display:block;font-size:10.5px;opacity:.85;font-weight:700}
.ee-tabs{position:sticky;top:6px;z-index:5;display:flex;gap:6px;flex-wrap:wrap;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);border:1px solid #e2e8f0;border-radius:18px;padding:6px;box-shadow:0 8px 22px -16px rgba(15,23,42,.5)}
.ee-tab{font:inherit;font-weight:900;font-size:13px;border:none;background:transparent;color:#334155;border-radius:13px;padding:8px 13px;cursor:pointer;transition:.25s}.ee-tab.on{background:linear-gradient(135deg,${NAVY},#1e3a8a);color:#fff;box-shadow:0 6px 14px -8px ${NAVY}}
.ee-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:14px 16px;box-shadow:0 4px 18px rgba(15,37,87,.05);animation:eeUp .5s both}
.ee-h{display:flex;align-items:center;gap:8px;font-weight:900;color:${NAVY};font-size:15.5px;margin-bottom:10px}.ee-h:before{content:"";width:5px;height:20px;border-radius:4px;background:${GOLD}}
.ee-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.ee-f{display:grid;gap:4px;font-size:12.5px;font-weight:800;color:#475569}.ee-in{font:inherit;font-size:14px;font-weight:700;border:1.5px solid #e2e8f0;border-radius:12px;padding:8px 10px;width:100%;background:#fff;color:#0f172a}.ee-in:focus{outline:none;border-color:${GOLD};box-shadow:0 0 0 3px rgba(201,162,39,.18)}
.ee-ta{min-height:70px;resize:vertical;line-height:1.8}
.ee-chip{font:inherit;font-weight:800;font-size:12.5px;border-radius:999px;border:1.5px solid #e2e8f0;background:#fff;color:#334155;padding:5px 12px;cursor:pointer;transition:.2s}.ee-chip.on{background:${NAVY};border-color:${NAVY};color:#fff}
.ee-btn{font:inherit;font-weight:900;font-size:13px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:${NAVY};padding:8px 14px;cursor:pointer}.ee-btn.p{background:${NAVY};color:#fff;border-color:${NAVY}}.ee-btn.g{background:${GOLD};border-color:${GOLD};color:${NAVY}}
.ee-dom{border-radius:18px;padding:12px;color:#fff;background:linear-gradient(135deg,var(--a),var(--b));display:grid;gap:6px;animation:eeUp .6s both}.ee-dom b{font-size:14px}.ee-dom .bar{height:9px;background:rgba(255,255,255,.25);border-radius:9px;overflow:hidden}.ee-dom .bar i{display:block;height:100%;background:#fde68a;border-radius:9px;transition:width 1.4s}
.ee-sec{border:1px solid #e2e8f0;border-radius:20px;overflow:hidden;background:#fff;animation:eeUp .5s both}.ee-sh{display:flex;align-items:center;gap:10px;padding:11px 14px;cursor:pointer;color:#fff;background:linear-gradient(135deg,var(--c),${NAVY})}.ee-sh b{flex:1;font-size:15px}.ee-sh .pc{background:rgba(255,255,255,.18);border-radius:999px;padding:2px 11px;font-weight:900;font-size:12.5px}
.ee-it{display:grid;gap:8px;padding:11px 14px;border-top:1px dashed #e2e8f0}.ee-it .t{display:flex;gap:9px;align-items:flex-start;font-weight:800;font-size:14px;line-height:1.75}.ee-it .t i{flex:none;width:28px;height:28px;border-radius:9px;background:#eef2ff;color:${NAVY};display:grid;place-items:center;font-style:normal;font-weight:900;font-size:12.5px}
.ee-st{display:flex;gap:6px;flex-wrap:wrap}.ee-st button{font:inherit;font-weight:900;font-size:12.5px;border-radius:999px;padding:4px 13px;cursor:pointer;border:1.5px solid #e2e8f0;background:#fff}
.ee-ev{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.ee-ev button{font:inherit;font-size:12px;font-weight:800;border:1px solid #c7d2fe;background:#eef2ff;color:#3730a3;border-radius:9px;padding:3px 9px;cursor:pointer}.ee-ev button:hover{background:#3730a3;color:#fff}
.ee-tbl{width:100%;border-collapse:collapse;font-size:13px}.ee-tbl th{background:${NAVY};color:#fff;padding:8px;font-weight:900}.ee-tbl td{border-bottom:1px solid #eef2f7;padding:6px;text-align:center}
.ee-show{position:fixed;inset:0;z-index:2000;background:radial-gradient(900px 600px at 85% 0%,rgba(201,162,39,.25),transparent 60%),linear-gradient(150deg,#06162b,#0b2545 55%,#0f3b4a);color:#fff;display:flex;flex-direction:column;direction:rtl;font-family:Tajawal,Cairo,sans-serif}
.ee-show .sl{flex:1;overflow:auto;padding:4vh 6vw;animation:eeUp .55s both}.ee-show .nv{display:flex;gap:10px;align-items:center;justify-content:center;padding:12px;border-top:1px solid rgba(255,255,255,.12)}.ee-show .nv button{font:inherit;font-weight:900;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;padding:8px 16px;cursor:pointer}
.ee-show .dotn{display:flex;gap:5px}.ee-show .dotn i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.3)}.ee-show .dotn i.on{background:${GOLD};width:22px;border-radius:9px}
.ee-show h1{font-size:clamp(26px,4vw,46px);margin:0 0 8px}.ee-show .big{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-top:20px}.ee-show .big div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);border-top:4px solid ${GOLD};border-radius:20px;padding:16px;animation:eeUp .6s both}.ee-show .big b{display:block;font-size:40px;color:#fde68a}
.ee-show .li{display:grid;gap:8px;margin-top:16px}.ee-show .li div{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.06);border-radius:14px;padding:9px 12px;font-size:clamp(14px,1.6vw,19px);font-weight:700;animation:eeUp .5s both}.ee-show .li span.s{margin-inline-start:auto;border-radius:999px;padding:2px 12px;font-weight:900;font-size:14px;white-space:nowrap}`;

function Gauge({ pct, size = 128, label = "الجاهزية" }) {
  const [v, setV] = useState(0); useEffect(() => { const t = setTimeout(() => setV(pct), 120); return () => clearTimeout(t); }, [pct]);
  const r = 52, C = 2 * Math.PI * r; const col = pct >= 85 ? "#4ade80" : pct >= 60 ? "#fde68a" : "#fca5a5";
  return <svg viewBox="0 0 128 128" width={size} height={size}><circle cx="64" cy="64" r={r} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="11" /><circle cx="64" cy="64" r={r} fill="none" stroke={col} strokeWidth="11" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - v / 100)} transform="rotate(-90 64 64)" /><text x="64" y="66" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="900" fontFamily="Tajawal">{ar(pct)}٪</text><text x="64" y="86" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="800" fontFamily="Tajawal">{label}</text></svg>;
}
function Count({ to }) { const [v, setV] = useState(0); useEffect(() => { const n = +to || 0; if (!n) { setV(0); return; } let i = 0; const st = Math.max(1, Math.round(n / 30)); const t = setInterval(() => { i = Math.min(n, i + st); setV(i); if (i >= n) clearInterval(t); }, 28); return () => clearInterval(t); }, [to]); return <>{ar(v)}</>; }

export function EeSup({ api, go, by = "الإدارة" }) {
  const [d, setD] = useState(null); const [tab, setTab] = useState("home"); const [open, setOpen] = useState("a"); const [msg, setMsg] = useState(""); const [show, setShow] = useState(-1); const tm = useRef(null); const dref = useRef(null);
  const P = `${NODE}/${YEAR}`;
  useEffect(() => { (async () => { const x = obj(await api.maGet(P)); const n = { ...doc0(), ...x, info: { ...doc0().info, ...obj(x.info) }, disc: { def: {}, form: {}, ...obj(x.disc) } }; if (!arr(n.team).length) { try { const t = await api.teamGuess(); if (t && t.length) n.team = t; } catch {} } setD(n); dref.current = n; })(); }, []);
  const say = t => { setMsg(t); clearTimeout(say.t); say.t = setTimeout(() => setMsg(""), 2600); };
  const up = f => { setD(o => { const n = f(o); dref.current = n; return n; }); clearTimeout(tm.current); tm.current = setTimeout(async () => { const ok = await api.maPut(P, { ...dref.current, at: Date.now(), by }); say(ok === false ? "⚠️ تعذّر الحفظ" : "☁️ حُفظ"); }, 900); };
  const set = (sec, k, v) => up(o => ({ ...o, [sec]: { ...obj(o[sec]), [k]: v } }));
  const setInd = (n, k, v) => up(o => ({ ...o, ind: { ...obj(o.ind), [n]: { ...obj(obj(o.ind)[n]), [k]: v } } }));
  const sync = async () => { say("⏳ جارٍ جلب البيانات من الموقع…"); try { const c = await api.counts(); up(o => ({ ...o, disc: { ...obj(o.disc), stu: c.students || obj(o.disc).stu, stuAbs: c.absToday ?? obj(o.disc).stuAbs, staff: c.staff || obj(o.disc).staff, cls: c.classes || obj(o.disc).cls, tch: c.teachers || obj(o.disc).tch, at: Date.now() } })); say("✅ حُدّثت الأعداد من بيانات الموقع"); } catch { say("⚠️ تعذّر جلب البيانات"); } };
  const dots = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ l: (i * 61) % 100, t: (i * 37) % 100, s: 4 + (i % 4) * 3, d: (i % 7) * .6 })), []);
  const NSL = 4 + SECS.length;
  useEffect(() => { if (show < 0) return; const k = e => { if (e.key === "ArrowLeft") setShow(x => Math.min(NSL - 1, x + 1)); if (e.key === "ArrowRight") setShow(x => Math.max(0, x - 1)); if (e.key === "Escape") setShow(-1); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [show]);
  if (!d) return <div className="ee"><style>{CSS}</style><div className="ee-card" style={{ textAlign: "center", padding: 40, fontWeight: 900, color: "#64748b" }}>⏳ جارٍ تجهيز صفحة الإشراف التربوي…</div></div>;
  const S = score(d); const I = obj(d.info), Dc = obj(d.disc), N = obj(d.nafs), Cl = obj(d.close), team = arr(d.team);
  const pctOf = (a, b) => (+a && +b ? Math.round(1000 * +a / +b) / 10 : "");
  const inp = (sec, k, ph, type = "text", st) => <input className="ee-in" type={type} value={obj(d[sec])[k] ?? ""} placeholder={ph} style={st} onChange={e => set(sec, k, e.target.value)} />;
  const goto = id => { if (go) go(id); };

  const hero = <div className="ee-hero">
    <div className="ring" /><div className="shine" /><div className="dots">{dots.map((x, i) => <i key={i} style={{ left: x.l + "%", top: x.t + "%", width: x.s, height: x.s, animationDelay: x.d + "s" }} />)}</div>
    <div className="ee-top">
      <div className="ee-lg"><img src={api.logo} alt="" /></div>
      <div style={{ flex: "1 1 280px", minWidth: 0 }}><div className="ee-k">الشؤون التعليمية — إدارة أداء التعليم • قسم الإشراف التربوي</div><div className="ee-t">🎓 جاهزية المدرسة للتقويم الخارجي ١٤٤٨هـ</div><div className="ee-s">{api.school} • المرحلة {I.stage || "المتوسطة"} • مدير المدرسة: {I.mgr || api.principal || "—"}</div></div>
      <div className="ee-gauge"><Gauge pct={S.pct} /></div>
    </div>
    <div className="ee-kpi">{[["👥", Dc.stu, "طالباً مقيداً"], ["🚪", Dc.cls, "فصلاً"], ["👨‍🏫", Dc.staff, "من المنسوبين"], ["✅", S.y, "مؤشراً متحققاً"], ["≈", S.p, "متحقق إلى حد ما"], ["📋", S.n, `مرصوداً من ${ar(ALL.length)}`]].map(([ic, v, l], i) => <div key={l} style={{ animationDelay: i * 90 + "ms" }}><small>{ic} {l}</small><b>{v !== "" && v != null ? <Count to={v} /> : "—"}</b></div>)}</div>
    <div className="ee-team"><b style={{ fontSize: 13, color: "#fde68a" }}>⭐ فريق التميز المدرسي:</b>{team.filter(m => m.n).length ? team.filter(m => m.n).map((m, i) => <span key={i} className="m" style={{ animationDelay: 300 + i * 80 + "ms" }}><i>{String(m.n).trim()[0]}</i><span><b>{m.n}</b><small>{m.r || "عضو"}</small></span></span>) : <span style={{ fontSize: 12.5, opacity: .85 }}>أضف أعضاء الفريق من تبويب «المدرسة والفريق»</span>}</div>
  </div>;

  const TABS = [["home", "🏛️ المدرسة والفريق"], ["disc", "📊 الانضباط والتشكيلات"], ["nafs", "🎯 نتائج نافس"], ["ind", `✅ مؤشرات الجاهزية (${ar(S.n)}/${ar(ALL.length)})`], ["close", "🤝 الاجتماع الختامي"]];

  const homeTab = <>
    <div className="ee-card"><div className="ee-h">أولاً: البيانات الأولية</div>
      <div className="ee-g">
        <label className="ee-f">اسم المدرسة<input className="ee-in" value={api.school} readOnly /></label>
        <label className="ee-f">المرحلة<select className="ee-in" value={I.stage || "متوسط"} onChange={e => set("info", "stage", e.target.value)}>{["طفولة مبكرة", "ابتدائي", "متوسط", "ثانوي"].map(x => <option key={x}>{x}</option>)}</select></label>
        <label className="ee-f">اسم مدير المدرسة{inp("info", "mgr", api.principal || "")}</label>
        <label className="ee-f">خبرة المدير بالمدرسة الحالية<select className="ee-in" value={I.exp || ""} onChange={e => set("info", "exp", e.target.value)}><option value="">—</option><option value="start">من بداية العام الدراسي ١٤٤٨</option><option value="one">منذ عام دراسي</option><option value="more">أكثر من عامين</option></select></label>
        <label className="ee-f">التكليف<select className="ee-in" value={I.acting || ""} onChange={e => set("info", "acting", e.target.value)}><option value="">مدير أصيل</option><option value="mgr">مدير مكلف</option><option value="dep">وكيل مكلف بعمل مدير</option></select></label>
        <label className="ee-f">مستوى أداء المدرسة العام (آخر تقرير)<select className="ee-in" value={I.lvl || ""} onChange={e => set("info", "lvl", e.target.value)}><option value="">—</option>{LVLS.map(x => <option key={x}>{x}</option>)}</select></label>
        <label className="ee-f">نوع التقرير<select className="ee-in" value={I.ptype || "self"} onChange={e => set("info", "ptype", e.target.value)}><option value="self">ذاتي</option><option value="ext">خارجي</option></select></label>
        <label className="ee-f">نسبة الأداء العام ٪{inp("info", "pct", "مثال: 72", "number")}</label>
      </div>
      <div className="ee-h" style={{ marginTop: 14 }}>أداء المدرسة في مجالات التقويم المدرسي</div>
      <div className="ee-g">{DOMS.map(([k, l, ic], i) => { const x = obj(obj(I.dom)[k]); const C = [["#1e3a8a", "#3b82f6"], ["#0f766e", "#14b8a6"], ["#be185d", "#f472b6"], ["#a16207", "#f59e0b"]][i]; return <div key={k} className="ee-dom" style={{ "--a": C[0], "--b": C[1], animationDelay: i * 100 + "ms" }}><b>{ic} {l}</b>
        <div style={{ display: "flex", gap: 6 }}><select className="ee-in" style={{ padding: "5px 8px", fontSize: 13 }} value={x.l || ""} onChange={e => set("info", "dom", { ...obj(I.dom), [k]: { ...x, l: e.target.value } })}><option value="">المستوى</option>{LVLS.map(v => <option key={v}>{v}</option>)}</select><input className="ee-in" style={{ padding: "5px 8px", fontSize: 13, width: 90 }} type="number" placeholder="٪" value={x.p ?? ""} onChange={e => set("info", "dom", { ...obj(I.dom), [k]: { ...x, p: e.target.value } })} /></div>
        <div className="bar"><i style={{ width: Math.min(100, +x.p || 0) + "%" }} /></div></div>; })}</div>
    </div>
    <div className="ee-card"><div className="ee-h">⭐ فريق التميز المدرسي</div>
      <div style={{ display: "grid", gap: 6 }}>{team.map((m, i) => <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 6 }}><input className="ee-in" value={m.n || ""} placeholder="الاسم" onChange={e => up(o => ({ ...o, team: arr(o.team).map((x, j) => j === i ? { ...x, n: e.target.value } : x) }))} /><input className="ee-in" value={m.r || ""} placeholder="الصفة (رئيس الفريق، منسق، عضو…)" onChange={e => up(o => ({ ...o, team: arr(o.team).map((x, j) => j === i ? { ...x, r: e.target.value } : x) }))} /><button className="ee-btn" onClick={() => up(o => ({ ...o, team: arr(o.team).filter((_, j) => j !== i) }))}>✕</button></div>)}</div>
      <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}><button className="ee-btn" onClick={() => up(o => ({ ...o, team: [...arr(o.team), { n: "", r: "" }] }))}>➕ عضو</button><button className="ee-btn" onClick={async () => { const t = await api.teamGuess(); if (t && t.length) { up(o => ({ ...o, team: t })); say("✅ استُورد الفريق من سجل اللجان والفرق"); } else say("لم يُعثر على «فريق التميز» في سجل اللجان"); }}>📁 استيراد من سجل اللجان والفرق</button></div>
    </div>
  </>;

  const discTab = <>
    <div className="ee-card"><div className="ee-h" style={{ justifyContent: "space-between" }}><span>ثانياً: الانضباط والتشكيلات المدرسية</span><button className="ee-btn g" onClick={sync}>🔄 تحديث الأعداد من الموقع</button></div>
      <table className="ee-tbl"><thead><tr><th></th><th>الإجمالي (المقيدون)</th><th>عدد الغائبين</th><th>نسبة الغياب</th></tr></thead><tbody>
        <tr><td style={{ fontWeight: 900 }}>🎓 الطلبة</td><td>{inp("disc", "stu", "", "number")}</td><td>{inp("disc", "stuAbs", "", "number")}</td><td style={{ fontWeight: 900, color: "#b91c1c" }}>{pctOf(Dc.stuAbs, Dc.stu) !== "" ? ar(pctOf(Dc.stuAbs, Dc.stu)) + "٪" : "—"}</td></tr>
        <tr><td style={{ fontWeight: 900 }}>👨‍🏫 المنسوبون (إداري، تعليمي)</td><td>{inp("disc", "staff", "", "number")}</td><td>{inp("disc", "staffAbs", "", "number")}</td><td style={{ fontWeight: 900, color: "#b91c1c" }}>{pctOf(Dc.staffAbs, Dc.staff) !== "" ? ar(pctOf(Dc.staffAbs, Dc.staff)) + "٪" : "—"}</td></tr></tbody></table>
      {Dc.at ? <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700, marginTop: 4 }}>آخر تحديث من الموقع: {new Date(Dc.at).toLocaleString("ar-SA")} • غياب الطلاب = غياب اليوم المرصود</div> : null}
      <div className="ee-h" style={{ marginTop: 14 }}>عدد العجز في المعلمين بحسب التخصص</div>
      <div className="ee-g">{DEFS.map(([k, l]) => <label key={k} className="ee-f">{l}<input className="ee-in" type="number" value={obj(Dc.def)[k] ?? ""} onChange={e => set("disc", "def", { ...obj(Dc.def), [k]: e.target.value })} /></label>)}</div>
      <div className="ee-h" style={{ marginTop: 14 }}>التشكيلات المدرسية (وفق الدليل التنظيمي)</div>
      <table className="ee-tbl"><thead><tr><th></th>{FORMS.map(([k, l]) => <th key={k}>{l}</th>)}</tr></thead><tbody>{[["c", "العدد الحالي"], ["n", "الاحتياج"]].map(([r, l]) => <tr key={r}><td style={{ fontWeight: 900 }}>{l}</td>{FORMS.map(([k]) => <td key={k}><input className="ee-in" type="number" style={{ textAlign: "center" }} value={obj(obj(Dc.form)[k])[r] ?? ""} onChange={e => set("disc", "form", { ...obj(Dc.form), [k]: { ...obj(obj(Dc.form)[k]), [r]: e.target.value } })} /></td>)}</tr>)}</tbody></table>
    </div>
  </>;

  const nafsTab = <div className="ee-card"><div className="ee-h">ثالثاً: نتائج المدرسة في الاختبارات الوطنية (نافس) — ثالث متوسط</div>
    <table className="ee-tbl"><thead><tr><th>المجال</th><th>2025</th><th>2026</th><th>التغيّر</th><th style={{ width: "34%" }}>المقارنة</th></tr></thead><tbody>{NAFS.map(([k, l]) => { const x = obj(N[k]); const ch = x.a !== undefined && x.a !== "" && x.b !== undefined && x.b !== "" ? Math.round(10 * (+x.b - +x.a)) / 10 : null; return <tr key={k}><td style={{ fontWeight: 900 }}>{l}</td>
      {["a", "b"].map(y => <td key={y}><input className="ee-in" type="number" style={{ textAlign: "center" }} value={x[y] ?? ""} onChange={e => set("nafs", k, { ...x, [y]: e.target.value })} /></td>)}
      <td style={{ fontWeight: 900, color: ch == null ? "#64748b" : ch >= 0 ? "#15803d" : "#b91c1c" }}>{ch == null ? "—" : (ch > 0 ? "▲ +" : ch < 0 ? "▼ " : "") + ar(ch)}</td>
      <td><div style={{ display: "grid", gap: 3 }}>{[["a", "#94a3b8", "2025"], ["b", "#1e3a8a", "2026"]].map(([y, c, t]) => <div key={y} style={{ display: "flex", alignItems: "center", gap: 6 }}><small style={{ width: 32, fontWeight: 800 }}>{t}</small><div style={{ flex: 1, height: 10, background: "#f1f5f9", borderRadius: 9, overflow: "hidden" }}><div style={{ width: Math.min(100, +x[y] || 0) + "%", height: "100%", background: c, borderRadius: 9, transition: "width 1.2s" }} /></div></div>)}</div></td></tr>; })}</tbody></table>
    <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginTop: 6 }}>أدخل النسب كما وردت في تقرير نافس للمدرسة. يُحسب التغيّر تلقائياً.</div>
  </div>;

  const indTab = <>
    <div className="ee-card" style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: NAVY }}>مؤشرات الزيارة وإجراءات التنفيذ</b>{Object.entries(ST).map(([k, v]) => <span key={k} style={{ background: v[2], color: v[1], borderRadius: 999, padding: "2px 12px", fontWeight: 900, fontSize: 12.5 }}>{v[3]} {v[0]}: {ar(k === "y" ? S.y : k === "p" ? S.p : S.no)}</span>)}<span style={{ marginInlineStart: "auto", fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>اضغط على الشاهد لفتح القسم في الموقع مباشرة</span></div>
    {SECS.map((s, si) => { const sc = secScore(d, s); const on = open === s.k; return <div key={s.k} className="ee-sec" style={{ "--c": s.c, animationDelay: si * 60 + "ms" }}>
      <div className="ee-sh" onClick={() => setOpen(on ? "" : s.k)}><span style={{ fontSize: 20 }}>{s.ic}</span><b>{ORDW[si]}: {s.t}</b><span className="pc">{ar(sc.n)}/{ar(sc.of)} • {ar(sc.pct)}٪</span><span>{on ? "▲" : "▼"}</span></div>
      {on && s.items.map(([n, t, ev]) => { const x = obj(obj(d.ind)[n]); return <div key={n} className="ee-it">
        <div className="t"><i>{ar(n)}</i><span style={{ flex: 1 }}>{t}</span></div>
        <div className="ee-st">{Object.entries(ST).map(([k, v]) => <button key={k} style={x.s === k ? { background: v[1], borderColor: v[1], color: "#fff" } : { color: v[1] }} onClick={() => setInd(n, "s", x.s === k ? "" : k)}>{v[3]} {v[0]}</button>)}</div>
        <div className="ee-ev"><small style={{ fontWeight: 800, color: "#64748b" }}>📎 الشواهد في الموقع:</small>{ev.map(([id, l]) => <button key={id} onClick={() => goto(id)}>{l} ↗</button>)}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 6 }}><input className="ee-in" style={{ fontSize: 13 }} value={x.nt || ""} placeholder="ملاحظات المدرسة / الشاهد المتوفر" onChange={e => setInd(n, "nt", e.target.value)} /><input className="ee-in" style={{ fontSize: 13, background: "#fffbeb" }} value={x.sup || ""} placeholder="الدعم المقدّم (يكتبه المشرف)" onChange={e => setInd(n, "sup", e.target.value)} /></div>
      </div>; })}
    </div>; })}
  </>;

  const closeTab = <div className="ee-card"><div className="ee-h">الاجتماع الختامي</div>
    <div className="ee-g">
      <label className="ee-f">زيارات صفية نُفّذت (عدد){inp("close", "cv", "", "number")}</label>
      <label className="ee-f">ورشة لمناقشة بنود الزيارة الصفية (عدد){inp("close", "ws", "", "number")}</label>
      <label className="ee-f" style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 20 }}><input type="checkbox" checked={!!Cl.sv} onChange={e => set("close", "sv", e.target.checked)} /> مناقشة بنود الاستبانات ومتطلباتها مع فريق التميز</label>
      <label className="ee-f">اسم مشرف الدعم{inp("close", "sup", "")}</label>
    </div>
    {[["str", "🌟 أبرز نقاط القوة"], ["opp", "🔧 فرص التحسين"], ["need", "📌 أبرز الملاحظات التي تحتاج للدعم من إدارة التعليم"], ["rec", "🧭 التوصيات"]].map(([k, l]) => <label key={k} className="ee-f" style={{ marginTop: 10 }}>{l}<textarea className="ee-in ee-ta" value={Cl[k] || ""} onChange={e => set("close", k, e.target.value)} /></label>)}
  </div>;

  // ── وضع العرض للمشرف ──
  const slides = [
    () => <div style={{ textAlign: "center", paddingTop: "6vh" }}><img src={api.logo} alt="" style={{ width: 120, height: 120, borderRadius: "50%", background: "#fff", padding: 8, animation: "eePulse 2.6s infinite" }} /><div style={{ color: "#fde68a", fontWeight: 800, marginTop: 14 }}>إدارة أداء التعليم — قسم الإشراف التربوي</div><h1>جاهزية المدرسة للتقويم الخارجي</h1><div style={{ fontSize: 24, fontWeight: 900 }}>{api.school}</div><div style={{ display: "inline-block", background: GOLD, color: NAVY, borderRadius: 999, padding: "6px 22px", fontWeight: 900, fontSize: 18, marginTop: 14 }}>العام الدراسي ١٤٤٨هـ</div>
      <div className="li" style={{ maxWidth: 760, margin: "24px auto 0" }}>{team.filter(m => m.n).map((m, i) => <div key={i} style={{ animationDelay: i * 90 + "ms" }}>⭐ <b>{m.n}</b><span className="s" style={{ background: "rgba(201,162,39,.2)", color: "#fde68a" }}>{m.r || "عضو"}</span></div>)}</div></div>,
    () => <div><h1>📊 المدرسة بالأرقام</h1><div className="big">{[[Dc.stu, "طالباً مقيداً"], [pctOf(Dc.stuAbs, Dc.stu) !== "" ? pctOf(Dc.stuAbs, Dc.stu) + "٪" : "—", "نسبة غياب الطلاب"], [Dc.staff, "من المنسوبين"], [Dc.cls, "فصلاً دراسياً"], [I.lvl || "—", "مستوى الأداء العام"], [I.pct ? I.pct + "٪" : "—", "نسبة الأداء العام"]].map(([v, l], i) => <div key={l} style={{ animationDelay: i * 80 + "ms" }}><b>{v !== "" && v != null ? ar(v) : "—"}</b>{l}</div>)}</div>
      <div className="big">{DOMS.map(([k, l, ic], i) => { const x = obj(obj(I.dom)[k]); return <div key={k} style={{ animationDelay: 400 + i * 80 + "ms" }}><b style={{ fontSize: 30 }}>{x.p ? ar(x.p) + "٪" : "—"}</b>{ic} {l}{x.l ? ` • ${x.l}` : ""}</div>; })}</div></div>,
    () => <div><h1>🎯 نتائج نافس — ثالث متوسط</h1><div className="big">{NAFS.map(([k, l], i) => { const x = obj(N[k]); const ch = x.a !== undefined && x.a !== "" && x.b !== undefined && x.b !== "" ? Math.round(10 * (+x.b - +x.a)) / 10 : null; return <div key={k} style={{ animationDelay: i * 100 + "ms" }}>{l}<b>{x.b ? ar(x.b) + "٪" : "—"}</b><span style={{ fontWeight: 900, color: ch == null ? "#cbd5e1" : ch >= 0 ? "#4ade80" : "#fca5a5" }}>{ch == null ? "" : `${ch >= 0 ? "▲" : "▼"} ${ar(Math.abs(ch))} عن 2025`}</span></div>; })}</div></div>,
    ...SECS.map((s, si) => () => { const sc = secScore(d, s); return <div><div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}><h1 style={{ flex: 1 }}>{s.ic} {ORDW[si]}: {s.t}</h1><Gauge pct={sc.pct} size={120} label={`${ar(sc.n)}/${ar(sc.of)}`} /></div>
      <div className="li">{s.items.map(([n, t], i) => { const x = obj(obj(d.ind)[n]); const v = ST[x.s]; return <div key={n} style={{ animationDelay: i * 60 + "ms" }}><b style={{ color: "#fde68a", minWidth: 30 }}>{ar(n)}</b><span>{t}{x.nt ? <small style={{ display: "block", color: "#cbd5e1", fontSize: 13 }}>📎 {x.nt}</small> : null}</span><span className="s" style={v ? { background: v[2], color: v[1] } : { background: "rgba(255,255,255,.1)", color: "#cbd5e1" }}>{v ? `${v[3]} ${v[0]}` : "—"}</span></div>; })}</div></div>; }),
    () => <div style={{ textAlign: "center", paddingTop: "4vh" }}><h1>🏁 الجاهزية العامة</h1><Gauge pct={S.pct} size={220} /><div className="big" style={{ maxWidth: 820, margin: "10px auto 0" }}>{[[S.y, "متحقق"], [S.p, "إلى حد ما"], [S.no, "غير متحقق"]].map(([v, l], i) => <div key={l} style={{ animationDelay: i * 90 + "ms" }}><b>{ar(v)}</b>{l}</div>)}</div><div style={{ marginTop: 26, color: "#fde68a", fontWeight: 900, fontSize: 20 }}>شكراً لزيارتكم — {api.school}</div></div>,
  ];

  return <div className="ee px-2 md:px-4 py-4"><style>{CSS}</style>
    {hero}
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="ee-btn p" onClick={() => setShow(0)}>🎬 وضع العرض للمشرف</button><button className="ee-btn g" onClick={() => api.print(eeHTML(d, api))}>🖨️ طباعة البطاقة كاملة مع الغلاف</button><button className="ee-btn" onClick={() => goto("exteval")}>📁 ملف شواهد التقويم الخارجي ↗</button><span style={{ marginInlineStart: "auto", fontWeight: 800, color: "#0f766e", alignSelf: "center" }}>{msg}</span></div>
    <div className="ee-tabs">{TABS.map(([k, l]) => <button key={k} className={`ee-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === "home" && homeTab}{tab === "disc" && discTab}{tab === "nafs" && nafsTab}{tab === "ind" && indTab}{tab === "close" && closeTab}
    {show >= 0 && <div className="ee-show"><div className="sl" key={show}>{slides[show]()}</div>
      <div className="nv"><button onClick={() => setShow(x => Math.max(0, x - 1))}>→ السابق</button><div className="dotn">{slides.map((_, i) => <i key={i} className={i === show ? "on" : ""} />)}</div><button onClick={() => setShow(x => Math.min(slides.length - 1, x + 1))}>التالي ←</button><button onClick={() => setShow(-1)}>✕ إنهاء العرض</button></div></div>}
  </div>;
}

// ══════════ الطباعة: غلاف + البطاقة الرسمية مكتملة ══════════
function eeHTML(d, api) {
  const I = obj(d.info), Dc = obj(d.disc), N = obj(d.nafs), Cl = obj(d.close), team = arr(d.team).filter(m => m.n); const S = score(d);
  const cb = on => (on ? "☑" : "☐"); const pc = (a, b) => (+a && +b ? ar(Math.round(1000 * +a / +b) / 10) + "٪" : "");
  const hdr = `<div class="hd"><div>الإدارة العامة للتعليم بمحافظة جدة<br>الشؤون التعليمية – إدارة أداء التعليم<br>قسم الإشراف التربوي</div><img src="${api.moeLogo}"><div class="l">${esc(api.school)}<br>العام الدراسي ١٤٤٨هـ</div></div>`;
  const sig = `<div class="sg"><div><b>أسماء أعضاء الفريق / التوقيع:</b>${team.map(m => `<div>${esc(m.n)} <small>(${esc(m.r || "عضو")})</small> ...............</div>`).join("") || "<div>.................................</div>"}</div><div><b>اسم مدير المدرسة / التوقيع:</b><div>${esc(I.mgr || api.principal || "")} ...............</div></div></div>`;
  const cover = `<section class="cv"><div class="bg"></div><div class="in"><div class="tp"><div>المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة</div><img src="${api.moeLogo}"><div class="l">الشؤون التعليمية<br>إدارة أداء التعليم — قسم الإشراف التربوي</div></div>
    <div class="md"><img class="lg" src="${api.logo}"><div class="kk">بطاقة دعم جاهزية المدارس المستهدفة بالتقويم الخارجي</div><div class="t1">ملف جاهزية المدرسة<br>للتقويم الخارجي</div><div class="dv"><i></i><b></b><i></i></div><div class="yr">العام الدراسي ١٤٤٨هـ</div><div class="sc">${esc(api.school)}</div>
    <div class="st"><div><b>${ar(S.pct)}٪</b>الجاهزية</div><div><b>${ar(S.y)}</b>مؤشراً متحققاً</div><div><b>${ar(ALL.length)}</b>مؤشراً</div></div>
    ${team.length ? `<div class="tm"><b>فريق التميز المدرسي</b>${team.map(m => `<span>${esc(m.n)} — ${esc(m.r || "عضو")}</span>`).join("")}</div>` : ""}</div>
    <div class="ft"><div>مدير المدرسة<span>${esc(I.mgr || api.principal || "..................")}</span></div><div>مشرف الدعم<span>${esc(Cl.sup || "..................")}</span></div></div></div></section>`;
  const domRow = k => obj(obj(I.dom)[k]);
  const p1 = `<section class="pg">${hdr}<h1>بطاقة دعم جاهزية المدارس المستهدفة بالتقويم الخارجي للعام الدراسي ١٤٤٨هـ (الفصل الدراسي الأول)</h1>
  <h2>أولاً: البيانات الأولية</h2><table><tr><th>اسم المدرسة</th><th>المرحلة</th><th>اسم المدير</th><th>عدد سنوات خبرة المدير بالمدرسة الحالية</th></tr><tr><td>${esc(api.school)}</td><td>${["طفولة مبكرة", "ابتدائي", "متوسط", "ثانوي"].map(x => `${cb((I.stage || "متوسط") === x)} ${x}`).join(" ")}</td><td>${esc(I.mgr || api.principal || "")}</td><td>${cb(I.exp === "start")} من بداية العام ١٤٤٨ ${cb(I.exp === "one")} منذ عام ${cb(I.exp === "more")} أكثر من عامين<br>${cb(I.acting === "mgr")} مدير مكلف ${cb(I.acting === "dep")} وكيل مكلف بعمل مدير</td></tr>
  <tr><th>تاريخ الزيارة</th><td>اليوم: ............</td><td colspan="2">التاريخ: ....../....../١٤٤٨هـ</td></tr>
  <tr><th>مستوى أداء المدرسة العام وفق آخر تقرير</th><td colspan="2">${LVLS.slice().reverse().map(x => `${cb(I.lvl === x)} ${x}`).join(" &nbsp; ")}</td><td>نوع التقرير: ${cb(I.ptype !== "ext")} ذاتي ${cb(I.ptype === "ext")} خارجي<br>نسبة الأداء العام: <b>${I.pct ? ar(I.pct) + "٪" : "....."}</b></td></tr></table>
  <table><tr><th>أداء المدرسة في مجالات التقويم</th>${DOMS.map(([, l]) => `<th>${l}</th>`).join("")}</tr><tr><th>المستوى</th>${DOMS.map(([k]) => `<td>${esc(domRow(k).l || "")}</td>`).join("")}</tr><tr><th>النسبة</th>${DOMS.map(([k]) => `<td>${domRow(k).p ? ar(domRow(k).p) + "٪" : ""}</td>`).join("")}</tr></table>
  <h2>ثانياً: الانضباط والتشكيلات المدرسية</h2><table><tr><th colspan="3">الطلبة</th><th colspan="3">المنسوبون</th></tr><tr><th>إجمالي الطلبة المقيدين</th><th>عدد الغائبين</th><th>نسبة الغياب</th><th>عدد الموظفين المقيدين (إداري، تعليمي)</th><th>عدد الغائبين</th><th>نسبة الغياب</th></tr><tr><td>${ar(Dc.stu || "")}</td><td>${ar(Dc.stuAbs || "")}</td><td>${pc(Dc.stuAbs, Dc.stu)}</td><td>${ar(Dc.staff || "")}</td><td>${ar(Dc.staffAbs || "")}</td><td>${pc(Dc.staffAbs, Dc.staff)}</td></tr></table>
  <table><tr><th>عدد العجز بحسب التخصص</th>${DEFS.map(([k, l]) => `<td>${l} (${ar(obj(Dc.def)[k] || "")})</td>`).join("")}</tr></table>
  <table><tr><th>التشكيلات المدرسية *</th>${FORMS.map(([, l]) => `<th>${l}</th>`).join("")}</tr><tr><th>العدد الحالي</th>${FORMS.map(([k]) => `<td>${ar(obj(obj(Dc.form)[k]).c || "")}</td>`).join("")}</tr><tr><th>الاحتياج</th>${FORMS.map(([k]) => `<td>${ar(obj(obj(Dc.form)[k]).n || "")}</td>`).join("")}</tr></table><div class="nt">* تحسب التشكيلات المدرسية وفق ما ورد في الدليل التنظيمي لمدارس التعليم العام</div>
  <h2>ثالثاً: نتائج المدرسة في الاختبارات الوطنية (نافس)</h2><table><tr><th rowspan="2">الصف</th>${NAFS.map(([, l]) => `<th colspan="3">${l}</th>`).join("")}</tr><tr>${NAFS.map(() => "<th>2025</th><th>2026</th><th>التغيّر</th>").join("")}</tr><tr><th>ثالث متوسط</th>${NAFS.map(([k]) => { const x = obj(N[k]); const ch = x.a !== undefined && x.a !== "" && x.b !== undefined && x.b !== "" ? Math.round(10 * (+x.b - +x.a)) / 10 : ""; return `<td>${ar(x.a || "")}</td><td>${ar(x.b || "")}</td><td>${ch === "" ? "" : ar(ch)}</td>`; }).join("")}</tr></table>${sig}</section>`;
  const secT = (s, si) => `<tr class="sh"><td colspan="2">${ORDW[si]}: ${s.t}</td><td>نعم</td><td>إلى حد ما</td><td>لا</td><td>الدعم المقدم</td><td>ملاحظات</td></tr>${s.items.map(([n, t]) => { const x = obj(obj(d.ind)[n]); return `<tr><td class="c">${ar(n)}</td><td>${esc(t)}</td>${["y", "p", "n"].map(k => `<td class="c ck" style="color:${ST[k][1]}">${cb(x.s === k)}</td>`).join("")}<td>${esc(x.sup || "")}</td><td>${esc(x.nt || "")}</td></tr>`; }).join("")}`;
  const ind = (A, more) => `<section class="pg">${hdr}<table class="in"><thead><tr><th style="width:5%">م</th><th>المؤشر / إجراء التنفيذ</th><th style="width:6%">نعم</th><th style="width:8%">إلى حد ما</th><th style="width:5%">لا</th><th style="width:17%">الدعم المقدم</th><th style="width:17%">ملاحظات</th></tr></thead><tbody>${A.map(([s, si]) => secT(s, si)).join("")}</tbody></table>${more || ""}${sig}</section>`;
  const closing = `<h2>الاجتماع الختامي</h2><table><tr><td>تم خلال الزيارة تنفيذ: ${cb(+Cl.cv)} زيارات صفية لعدد (${ar(Cl.cv || " ")}) &nbsp; ${cb(+Cl.ws)} عقد ورشة عمل لمناقشة بنود الزيارة الصفية لعدد (${ar(Cl.ws || " ")}) &nbsp; ${cb(Cl.sv)} مناقشة بنود الاستبانات ومتطلباتها مع فريق التميز</td></tr></table>
  <table>${[["str", "أبرز نقاط القوة"], ["opp", "فرص التحسين"], ["need", "أبرز الملاحظات التي تحتاج للدعم من إدارة التعليم"], ["rec", "التوصيات"]].map(([k, l]) => `<tr><th style="width:22%">${l}</th><td style="height:16mm;white-space:pre-wrap">${esc(Cl[k] || "")}</td></tr>`).join("")}</table>`;
  const W = SECS.map((s, si) => [s, si]);
  const css = `@page{size:A4;margin:8mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Cairo,Arial;font-size:10px;color:#0f172a;margin:0}
.pg{page-break-after:always}.pg:last-child{page-break-after:auto}.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:2.5px solid ${GOLD};padding-bottom:4px;margin-bottom:5px;font-weight:800;color:${NAVY};line-height:1.6;font-size:10px}.hd img{height:46px}.hd .l{text-align:left}
h1{font-size:13.5px;text-align:center;color:#fff;background:linear-gradient(90deg,${NAVY},#1e3a8a);border-bottom:2.5px solid ${GOLD};border-radius:6px;padding:5px;margin:4px 0}h2{font-size:12px;color:#fff;background:#3b3a7a;border-radius:4px;padding:3px 8px;margin:7px 0 3px}
table{width:100%;border-collapse:collapse;margin-bottom:4px}th{background:#e0e7ff;color:${NAVY};font-weight:800;padding:3px;border:.6pt solid #94a3b8}td{border:.6pt solid #94a3b8;padding:3px 4px;vertical-align:middle}td.c{text-align:center}.ck{font-size:13px;font-weight:900}
table.in thead th{background:${NAVY};color:#fff}tr.sh td{background:#3b3a7a;color:#fff;font-weight:900;text-align:center}tr.sh td:nth-child(2){text-align:right}.nt{font-size:9px;color:#475569}
.sg{display:grid;grid-template-columns:1.4fr 1fr;gap:14px;margin-top:8px;font-size:10.5px;line-height:2;break-inside:avoid}.sg small{color:#475569}
.cv{height:280mm;position:relative;overflow:hidden;page-break-after:always;color:#fff;border-radius:4mm;background:linear-gradient(155deg,#0b2545,#1e3a8a 55%,#0f766e)}.cv .bg{position:absolute;inset:0;background:radial-gradient(500px 360px at 85% 6%,rgba(201,162,39,.45),transparent 62%),radial-gradient(420px 320px at 8% 96%,rgba(20,184,166,.4),transparent 60%)}.cv:before{content:"";position:absolute;inset:6mm;border:1.3mm solid ${GOLD};border-radius:3mm}.cv:after{content:"";position:absolute;inset:8.6mm;border:.35mm solid rgba(201,162,39,.7);border-radius:2mm}
.cv .in{position:relative;z-index:1;height:100%;display:flex;flex-direction:column;padding:15mm}.cv .tp{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-weight:800;font-size:11.5px;line-height:1.85}.cv .tp img{height:20mm;background:#fff;border-radius:3mm;padding:2mm}.cv .tp .l{text-align:left}
.cv .md{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4.5mm}.cv .lg{width:32mm;height:32mm;border-radius:50%;background:#fff;padding:2.5mm;box-shadow:0 0 0 1.6mm ${GOLD}}.cv .kk{color:#fde68a;font-weight:800;font-size:13px}.cv .t1{font-size:36px;font-weight:900;line-height:1.4}.cv .dv{display:flex;align-items:center;gap:4mm;width:110mm}.cv .dv i{flex:1;height:.5mm;background:linear-gradient(90deg,transparent,${GOLD},transparent)}.cv .dv b{width:4mm;height:4mm;background:${GOLD};transform:rotate(45deg)}
.cv .yr{background:${GOLD};color:${NAVY};font-weight:900;font-size:16px;padding:2.5mm 10mm;border-radius:999px}.cv .sc{font-size:20px;font-weight:900}.cv .st{display:flex;gap:5mm}.cv .st div{min-width:30mm;background:rgba(255,255,255,.12);border-top:1mm solid ${GOLD};border-radius:3mm;padding:2mm;font-weight:800;font-size:11px}.cv .st b{display:block;font-size:24px;color:#fde68a}
.cv .tm{display:flex;flex-wrap:wrap;gap:2mm;justify-content:center;max-width:160mm;font-size:11px;font-weight:700}.cv .tm b{width:100%;color:#fde68a}.cv .tm span{background:rgba(255,255,255,.1);border-radius:999px;padding:1mm 4mm}.cv .ft{display:flex;justify-content:space-around;font-weight:900;font-size:12.5px;text-align:center;line-height:2}.cv .ft span{display:block;color:#fde68a}`;
  return `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>بطاقة دعم جاهزية التقويم الخارجي — ${esc(api.school)}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet"><style>${css}</style></head><body>${cover}${p1}${ind(W.slice(0, 3))}${ind(W.slice(3, 5))}${ind(W.slice(5, 8), closing)}<script>setTimeout(()=>print(),900)<\/script></body></html>`;
}
