// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { ASM_CSS, AT_CM, AT_CSS, AT_EV, AT_EVL, AT_FQ, AT_LOG, AT_NODE, AT_ROLES, AT_ST, AU_NODE, AtCmBox, AtCmView, AtStars, BN_CFG, BN_DEF, BN_NODE, CD_ACK, CD_CSS, CR_CFG, CR_CSS, CR_NODE, CR_PG, CR_PN, CR_PROG, CR_READ, CR_SEEN, CR_SIG, CR_SZ, CdCard, CircViewer, CrEditor, DB, DB_QUEUE_KEY, FIREBASE_URL, GREGORIAN_YEARS_ASS, HD_CFG, HD_FIXP, HD_FXL, HD_NODE, HD_REM_S, HD_T, HFX_SCHOOL, HIJRI_YEARS_ASS, IN_CSS, InBar, InPer, MA_CSS, MA_LV, MA_META, MA_ROSTER, MOE_LOGO, PH_NODE, PT_CSS, PT_PREP, SP, TT_ABS, TT_NODE, asmHij, asmWeek, atFindMe, atGetSeen, atId, atItems, atLate, atNotify, atPeople, atSetSeen, atTasks, atUpdates, atWd, attDkOf, attEff, attHdMap, attHdUp, auLabel, bnCat, cdCardS, cdMineLoad, cdPrintDoc, crGetPage, crIsLazy, crSan, crStaff, cx, fbPatch, fbRange, generateWeekDays, hdDay, hdEff, hdMin, hdRem, hdRemDay, hdTtSync, inHdr, inOpen, inPeriod, inSig, loadPdfJs, loadXLSX, maAr, maArr, maClassName, maClasses, maDate, maDay, maGet, maGreg, maHijri, maKey, maOff, maPut, mlFmtT, phOf, printWindow, ptEsc, ptObj, ptStaffLogin, pushSend, sttFindMe, sttHM, ttClean, ttFresh, waUrl, wpPdfToImages } from "../App.jsx";

const ASSESSMENT_TEACHERS = [
  {id:1,  name:"معيض صالح محمد القرني",             mobile:"0503558248"},
  {id:2,  name:"عبدالواحد بن مبارك القحطاني",        mobile:"0505539404"},
  {id:3,  name:"حامد محمد عبدالله الزهراني",          mobile:"0506532085"},
  {id:4,  name:"رامي علي حسن ال مطر الغامدي",        mobile:"0557427429"},
  {id:5,  name:"عبدالحميد عبدالمعطي اللقماني",        mobile:"0546833114"},
  {id:6,  name:"حسن حامد إبراهيم الساعدي",           mobile:"0503662918"},
  {id:7,  name:"فواز محمد عطيه الثقفي",              mobile:"0560008385"},
  {id:8,  name:"رجيان رويحي السلمي",                  mobile:"0503521337"},
  {id:9,  name:"صالح احمد سعيد الغامدي",             mobile:"0534156173"},
  {id:10, name:"بندر فيحان طلق السلمي",              mobile:"0504628452"},
  {id:11, name:"عبدالله عبدالرحيم الطلحي",            mobile:"0560929220"},
  {id:12, name:"عبدالرحمن ابراهيم الفقيه",            mobile:"0550200257"},
  {id:13, name:"سلطان حمد محمد العتيبي",             mobile:"0569207311"},
  {id:14, name:"عبدالهادي بن سالم الحربي",            mobile:"0555466070"},
  {id:15, name:"فهد عبيد عبدالله النباتي",            mobile:"0555067808"},
  {id:16, name:"طلال سعد ساعد السلمي",               mobile:"0540405600"},
  {id:17, name:"هاني رده لافي الجحدلي",              mobile:"0503568998"},
  {id:18, name:"عبد الله حامد اللقماني",              mobile:"0503540545"},
  {id:19, name:"ضيف الله حلسان الزهراني",             mobile:"0566343399"},
  {id:20, name:"حامد بن عبد الله المحمادي",           mobile:"0590494300"},
  {id:21, name:"صالح أحمد سميح المجنوني",            mobile:"0563255858"},
  {id:22, name:"محمد عوض عبدالله الجابري",           mobile:"0599589964"},
  {id:23, name:"محمد مساعد فويران اللحياني",          mobile:"0555565403"},
  {id:24, name:"مسلم سعد مسعود الجهني",              mobile:"0597433442"},
  {id:25, name:"مشعل مساعد عيد الحربي",              mobile:"0595055281"},
  {id:26, name:"بدر سرور مسعد العتيبي",              mobile:"0555575147"},
  {id:27, name:"وليد مسلم سليم السهلي",              mobile:"0505356973"},
  {id:28, name:"مصلح محمد مصلح المعبدي",             mobile:"0555527513"},
  {id:29, name:"جازي عبدالرحمن الثبيتي",             mobile:"0553700008"},
  {id:30, name:"بدر حمد محمد اللهيبي",               mobile:"0568988996"},
  {id:31, name:"عطيه سعيد علي الغامدي",              mobile:"0504585484"},
  {id:32, name:"علي عبدالله حزام بن عبود",           mobile:"0555687055"},
  {id:33, name:"محمد علي عبدالله المحوري",            mobile:"0500055916"},
];

const EVAL_SECTIONS = [
  { id:"masooliya",   title:"المسؤولية",                   color:"#0a3d5c", fields:["r_mas1"],
    items:["تطبيق قواعد السلوك الوظيفي وأخلاقيات مهنة التعليم"] },
  { id:"tawasel",     title:"التواصل والتعاون",             color:"#0d5280", fields:["r_taw1","r_taw2"],
    items:["التعاون الإيجابي في بيئة العمل","الالتزام بآداب الحوار شفهياً وكتابياً"] },
  { id:"tatawer",     title:"التطوير المهني",               color:"#0e7c7b", fields:["r_tat1","r_tat2","r_tat3"],
    items:["الالتزام بخطة التطوير المهني","تبادل الخبرات المهنية والتخصصية مع زملائه وتفعيل مجتمعات التعلم المهنية","تقديم إنتاج معرفي"] },
  { id:"takhtet",     title:"التخطيط والإعداد للدرس",      color:"#9a7230", fields:["r_takh1","r_takh2"],
    items:["تصميم خطة فصلية للمقرر","التخطيط للدرس وفق منهجية علمية واضحة"] },
  { id:"estratijiyat",title:"تطبيق إستراتيجيات التعلم",   color:"#4a2080", fields:["r_str1","r_str2","r_str3","r_str4","r_str5","r_str6","r_str7"],
    items:[
      "التهيكلة المناسبة لدعم أهداف التعلم",
      "تنفيذ درس يحقق أهداف التعلم",
      "توظيف تقنيات ووسائل تعليمية تحقق أهداف التعلم",
      "استخدام منصات وتطبيقات التعليم عن بعد مع ربطها بأنماط الطلاب واحتياجاتهم",
      "تقديم مادة علمية صحيحة ترتيباً بأهداف التعلم وتناسب خبرات الطلاب",
      "تطبيق إستراتيجيات تعليمية متنوعة تحقق أهداف التعلم بما يناسب أنماط الطلاب المختلفة",
      "ربط الدرس بواقع الحياة وتكاملها مع المواد الأخرى",
    ] },
  { id:"tatbiqat",    title:"تطبيقات التعلم",              color:"#1a6b3c", fields:["r_app1","r_app2"],
    items:["طرح أسئلة صفية مناسبة مع مراعاتها للفروق الفردية","إشراك الطلاب في أنشطة الدرس بما يحقق العدالة بينهم"] },
  { id:"taqwem",      title:"تقويم التعلم",                color:"#7c1d1d", fields:["r_tqm1","r_tqm2","r_tqm3"],
    items:["تشخيص مستويات الطالب بأساليب وأدوات متنوعة","بناء خطة متكاملة لتعزيز الطالب وفق احتياجهم مع مراعاة التميز ومعالجة الضعف","توظيف التطبيقات الصفية والمنزلية في تقويم الطالب مع مراعاة مستوياتهم"] },
  { id:"beea",        title:"بيئة التعلم",                 color:"#2a4a80", fields:["r_bee1","r_bee2","r_bee3"],
    items:["تهيكل بيئة تعليمية مناسبة ومحفزة وجذابة للتعلم","إدارة مشاركات واستفسارات الطلاب الشفوية والمكتوبة بفاعلية","إدارة واستثمار وقت التعلم بكفاءة عالية"] },
  { id:"tahsel",      title:"التحصيل الدراسي",             color:"#1a5a1a", fields:["r_tah1","r_tah2"],
    items:["مستوى تفاعل الطلاب خلال الدرس","مستوى تحصيل الطلاب العلمي"] },
  { id:"tawseyat",    title:"التوصيات والدعم",             color:"#5a1a5a", fields:["r_tw1","r_tw2","r_tw3","r_tw4"],
    items:["مستوى تنفيذ التوصيات السابقة","مواطن القوة والتميز","الدعم والخبرات المقدمة من المشرف","التوصيات"] },
];

const HIJRI_MONTHS_ASS = ["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];

const GREGORIAN_MONTHS_ASS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];

const emptyForm = () => ({
  visitDate:"", subject:"", grade:"", lesson:"", period:"",
  studentCount:"", presentCount:"", absentCount:"",
  visitNum:"1", visitPurpose:"", visitType:"حضوري", isNew:"لا",
  hijriDay:"", hijriMonth:"", hijriYear:"1448",
  gregDay:"", gregMonth:"", gregYear:"2025",
  methods:[], methodsOther:"", visitGoals:[],
  principalName:`${SP.principal}`,
  supervisorName:"",
  scores: Object.fromEntries(
    EVAL_SECTIONS.flatMap(s => s.fields.map(f => [f, 0]))
  ),
  prevRecs:"", strengths:"", support:"", recommendations:"", benefitFrom:"",
  performanceNote:"", needs: Array(6).fill(null).map(() => ({need:"", program:""})),
});

function AssessmentPage({ teachers: appTeachers = [] }) {
  const [view,          setView]          = useState("home"); // home | form | detail
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [form,          setForm]          = useState(emptyForm());
  const [assessments,   setAssessments]   = useState({});  // { teacherId: [rec, ...] }
  const [filter,        setFilter]        = useState("all");
  const [search,        setSearch]        = useState("");
  const [saving,        setSaving]        = useState(false);
  const [saved,         setSaved]         = useState(false);
  const [detailRec,     setDetailRec]     = useState(null);

  // معلمو المدرسة الحاليون من قائمة المعلمين في الموقع (لا القائمة القديمة الثابتة)
  const [LIST, setLIST] = useState([]);
  useEffect(() => {
    const toL = a => (Array.isArray(a) ? a : Object.values(a || {})).map(x => typeof x === "string" ? x : (x && x.name)).filter(Boolean).map(n => ({ id: "t:" + n.trim(), name: n.trim(), mobile: "" }));
    DB.get("school-teachers", []).then(d => { const l = toL(d); setLIST(l.length ? l : toL(appTeachers)); }).catch(() => setLIST(toL(appTeachers)));
  }, []);
  useEffect(() => {
    DB.get("school-assessments", {}).then(data => {
      if (data && typeof data === "object") setAssessments(data);
    });
  }, []);

  const saveAssessments = (data) => {
    setAssessments(data);
    DB.set("school-assessments", data);
  };

  const getVisitCount = (tid) => (assessments[tid] || []).length;
  const hasVisit = (tid) => getVisitCount(tid) > 0;

  const totalVisited = LIST.filter(t => hasVisit(t.id)).length;

  const setScore = (field, val) => setForm(f => ({...f, scores:{...f.scores,[field]:val}}));
  const calcSectionScore = (fields) => {
    const vals = fields.map(f => form.scores[f] || 0).filter(v => v > 0);
    return vals.length ? Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*10)/10 : 0;
  };
  const totalScore = () => {
    const allFields = EVAL_SECTIONS.flatMap(s=>s.fields);
    const vals = allFields.map(f => form.scores[f]||0).filter(v=>v>0);
    return vals.length ? Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*10)/10 : 0;
  };
  const scoreColor = (s) => s>=4?"#1a6b3c":s>=3?"#9a7230":s>=2?"#e67e22":"#8b1a1a";
  const scoreLabel = (s) => s>=4.5?"ممتاز":s>=3.5?"جيد جداً":s>=2.5?"جيد":s>=1.5?"مقبول":"يحتاج دعم";

  const handleSave = async () => {
    if (!selectedTeacher) return;
    setSaving(true);
    const rec = {
      id: Date.now(),
      teacherId: selectedTeacher.id,
      teacherName: selectedTeacher.name,
      teacherMobile: selectedTeacher.mobile,
      savedAt: new Date().toLocaleDateString("ar-SA"),
      ...form,
      totalScore: totalScore(),
    };
    const updated = {
      ...assessments,
      [selectedTeacher.id]: [...(assessments[selectedTeacher.id]||[]), rec]
    };
    saveAssessments(updated);
    setSaving(false); setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handlePrint = () => {
    if (!selectedTeacher) return;
    const fmtHijri = [form.hijriDay, form.hijriMonth, form.hijriYear].filter(Boolean).join(" / ") + (form.hijriYear?" هـ":"");
    const fmtGreg  = [form.gregDay, form.gregMonth, form.gregYear].filter(Boolean).join(" / ") + (form.gregYear?" م":"");

    const scoreRows = EVAL_SECTIONS.map(sec => {
      const avg = (() => {
        const vals = sec.fields.map(f=>form.scores[f]||0).filter(v=>v>0);
        return vals.length ? Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*10)/10 : 0;
      })();
      const avgColor = avg>=4?"#1a6b3c":avg>=3?"#9a7230":avg>=2?"#e67e22":"#8b1a1a";
      const itemRows = sec.items.map((item,j)=>{
        const sc = form.scores[sec.fields[j]]||0;
        const c = sc>=4?"#1a6b3c":sc>=3?"#9a7230":sc>=2?"#e67e22":sc>=1?"#8b1a1a":"#aaa";
        return `<tr>
          <td style="text-align:right;padding:7px 12px;font-size:11.5px;color:#1a2d3e;border:1px solid #dce6f0">${item}</td>
          ${[1,2,3,4,5].map(n=>`<td style="text-align:center;padding:7px;font-size:13px;background:${sc===n?sec.color:"#fff"};color:${sc===n?"#fff":"#ccc"};border:1px solid #dce6f0;font-weight:900">${sc===n?"●":"○"}</td>`).join("")}
          <td style="text-align:center;padding:7px;font-weight:900;font-size:14px;color:${c};border:1px solid #dce6f0">${sc||"—"}</td>
        </tr>`;
      }).join("");
      return `
        <tr>
          <td colspan="7" style="padding:9px 14px;background:${sec.color};color:#fff;font-weight:900;font-size:12.5px;border:none">${sec.title}</td>
        </tr>
        ${itemRows}
        <tr style="background:#f5f9ff">
          <td style="text-align:right;padding:5px 12px;font-size:10px;color:#5a7080;font-style:italic;border:1px solid #dce6f0">متوسط المحور</td>
          <td colspan="5" style="border:1px solid #dce6f0"></td>
          <td style="text-align:center;padding:5px;font-weight:900;font-size:14px;color:${avgColor};border:1px solid #dce6f0">${avg||"—"}</td>
        </tr>`;
    }).join("");

    const goals = (form.visitGoals||[]).map(g=>`<span style="display:inline-block;background:#e8f8f8;border:1px solid #0e7c7b;color:#0a4d3c;padding:3px 10px;border-radius:5px;font-size:10.5px;margin:2px 3px">${g}</span>`).join("");

    printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8">
    <title>بطاقة تشخيص قياس التحصيل — ${selectedTeacher.name}</title>
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap');
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:'Tajawal',Arial,sans-serif;direction:rtl;background:#fff;color:#1a2d3e;-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .page{width:210mm;min-height:297mm;margin:0 auto;padding:12mm 14mm 14mm;background:#fff}
    .hdr{background:linear-gradient(135deg,#071e34 0%,#0a3d5c 55%,#0e6d6b 100%);color:#fff;
         padding:16px 22px;border-radius:10px;margin-bottom:14px;
         display:grid;grid-template-columns:50px 1fr 150px;align-items:center;gap:14px}
    .hdr-logo{font-size:40px;opacity:.85;text-align:center}
    .hdr-center{text-align:center}
    .hdr h1{font-size:18px;font-weight:900;margin-bottom:4px}
    .hdr p{font-size:11px;opacity:.8}
    .hdr-dates{text-align:left;line-height:2.2}
    .hdr-dates div{font-size:11px;display:flex;gap:4px;align-items:center}
    .hdr-dates .lbl{opacity:.7;font-size:10px}
    .hdr-dates .val{font-weight:900;font-size:12px}
    .info-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:12px}
    .info-item{background:#f3f7fb;border-radius:7px;padding:7px 10px;border:1px solid #dce6f0}
    .info-item label{display:block;font-size:9px;color:#6a86a0;margin-bottom:2px;font-weight:700;text-transform:uppercase;letter-spacing:.3px}
    .info-item span{font-size:12.5px;font-weight:800;color:#1a2d3e}
    .goals-box{background:#f0fcfa;border:1px solid #9fd8d3;border-radius:8px;padding:10px 14px;margin-bottom:12px}
    .goals-title{font-size:11px;font-weight:900;color:#0a4d3c;margin-bottom:7px}
    table{width:100%;border-collapse:collapse;margin-bottom:12px;font-size:11.5px}
    .tbl-head th{background:#0a3d5c;color:#fff;padding:9px 10px;text-align:center;font-weight:800;font-size:11.5px}
    .tbl-head th:first-child{text-align:right;width:44%}
    .score-total{display:flex;align-items:center;justify-content:center;gap:30px;
                 background:linear-gradient(135deg,#071e34,#0a3d5c 50%,#0e7c7b);color:#fff;
                 border-radius:10px;margin:12px 0;padding:16px 24px}
    .score-big{font-size:46px;font-weight:900;line-height:1}
    .score-label{font-size:14px;background:rgba(255,255,255,.2);padding:4px 16px;border-radius:20px;margin-top:5px;display:inline-block}
    .obs{background:#f9fbfd;border:1px solid #dce6f0;border-radius:8px;padding:10px 14px;margin-bottom:9px}
    .obs-lbl{font-size:11px;font-weight:900;color:#0a3d5c;margin-bottom:5px}
    .obs-val{font-size:11.5px;color:#1a2d3e;min-height:28px;line-height:1.8;white-space:pre-wrap}
    .needs-tbl{width:100%;border-collapse:collapse;margin-bottom:14px;font-size:11.5px}
    .needs-tbl th{background:#4a2080;color:#fff;padding:8px 12px;font-weight:800;border:1px solid #c9b8e8}
    .needs-tbl td{border:1px solid #dce6f0;padding:9px 12px;background:#fff}
    .needs-tbl tr:nth-child(even) td{background:#faf8ff}
    .sigs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:24px;margin-top:22px}
    .sig{text-align:center}
    .sig-space{height:50px;border-bottom:2px dashed #9ab0c8;margin-bottom:10px}
    .sig-name{font-weight:900;color:#0a3d5c;font-size:13px;margin-top:5px}
    .sig-title{font-size:11px;color:#6a86a0;margin-top:4px;font-weight:700}
    @media print{
      @page{size:A4;margin:0}
      body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .page{padding:8mm 12mm 12mm}
    }
    </style></head><body>
    <div class="page">

      <div class="hdr">
        <div class="hdr-logo">📊</div>
        <div class="hdr-center">
          <h1>بطاقة تشخيص قياس التحصيل الدراسي</h1>
          <p>${SP.name} — إدارة تعليم ${SP.city}</p>
        </div>
        <div class="hdr-dates">
          <div><span class="lbl">هجري:</span> <span class="val">${fmtHijri||"—"}</span></div>
          <div><span class="lbl">ميلادي:</span> <span class="val">${fmtGreg||"—"}</span></div>
        </div>
      </div>

      <div class="info-grid">
        <div class="info-item"><label>اسم المعلم</label><span>${selectedTeacher.name}</span></div>
        <div class="info-item"><label>المادة</label><span>${form.subject||"—"}</span></div>
        <div class="info-item"><label>الصف والفصل</label><span>${form.grade||"—"}</span></div>
        <div class="info-item"><label>عنوان الدرس</label><span>${form.lesson||"—"}</span></div>
        <div class="info-item"><label>الحصة</label><span>${form.period?"الحصة "+form.period:"—"}</span></div>
        <div class="info-item"><label>عدد الطلاب</label><span>${form.studentCount||"—"}</span></div>
        <div class="info-item"><label>الحاضرون</label><span>${form.presentCount||"—"}</span></div>
        <div class="info-item"><label>الغائبون</label><span>${form.absentCount||"—"}</span></div>
        <div class="info-item"><label>نوع الزيارة</label><span>${form.visitType||"—"}</span></div>
        <div class="info-item"><label>رقم الزيارة</label><span>${form.visitNum||"—"}</span></div>
        <div class="info-item"><label>هل المعلم جديد؟</label><span>${form.isNew||"—"}</span></div>
        <div class="info-item"><label>الغرض من الزيارة</label><span>${form.visitPurpose||"—"}</span></div>
      </div>

      ${goals?`<div class="goals-box"><div class="goals-title">🎯 الأساليب التي اتبعها المشرف للتعرف على المستوى</div>${goals}${form.methodsOther?`<div style="font-size:10.5px;margin-top:6px;color:#5a7080">أخرى: ${form.methodsOther}</div>`:""}</div>`:""}

      <table>
        <thead class="tbl-head">
          <tr>
            <th>عنصر التقييم</th>
            <th>1</th><th>2</th><th>3</th><th>4</th><th>5</th>
            <th>الدرجة</th>
          </tr>
        </thead>
        <tbody>${scoreRows}</tbody>
      </table>

      <div class="score-total">
        <div style="text-align:center">
          <div style="font-size:13px;opacity:.8;margin-bottom:4px">الدرجة الكلية للزيارة</div>
          <div class="score-big">${totalScore()||"—"}</div>
          <div class="score-label">${scoreLabel(totalScore())}</div>
        </div>
        <div style="font-size:11px;opacity:.75;text-align:right;line-height:2.1">
          <div>ممتاز ≥ 4.5</div>
          <div>جيد جداً ≥ 3.5</div>
          <div>جيد ≥ 2.5</div>
          <div>مقبول ≥ 1.5</div>
          <div>يحتاج دعم &lt; 1.5</div>
        </div>
      </div>

      ${form.performanceNote?`<div class="obs"><div class="obs-lbl">📝 ملاحظة</div><div class="obs-val">${form.performanceNote}</div></div>`:""}
      ${form.benefitFrom?`<div class="obs"><div class="obs-lbl">🎓 يستفاد من المعلم في</div><div class="obs-val">${form.benefitFrom}</div></div>`:""}
      ${form.recommendations?`<div class="obs"><div class="obs-lbl">📋 التوصيات</div><div class="obs-val">${form.recommendations}</div></div>`:""}

      ${form.needs&&form.needs.some(n=>n.need||n.program)?`
      <table class="needs-tbl">
        <thead><tr><th style="text-align:center;width:36px">#</th><th style="text-align:right">الاحتياج التدريبي</th><th style="text-align:right">البرنامج المقترح للمتابعة / للتطوير</th></tr></thead>
        <tbody>${form.needs.filter(n=>n.need||n.program).map((n,i)=>`<tr><td style="text-align:center;font-weight:800;font-size:12px">${i+1}</td><td>${n.need||""}</td><td>${n.program||""}</td></tr>`).join("")}</tbody>
      </table>`:""}

      <div class="sigs">
        <div class="sig">
          <div class="sig-space"></div>
          <div class="sig-name">${selectedTeacher.name}</div>
          <div class="sig-title">المعلم</div>
        </div>
        <div class="sig">
          <div class="sig-space"></div>
          <div class="sig-name">${form.principalName||`${SP.principal}`}</div>
          <div class="sig-title">${form.principalName==="أمين الحنيطي"?"وكيل المدرسة":"مدير المدرسة"}</div>
        </div>
        <div class="sig">
          <div class="sig-space"></div>
          <div class="sig-name">${form.supervisorName||""}</div>
          <div class="sig-title">المشرف التربوي</div>
        </div>
      </div>

    </div>
    <script>window.onload=()=>window.print()</script></body></html>`);
  };

  const filteredTeachers = LIST.filter(t => {
    if (search && !t.name.includes(search)) return false;
    if (filter === "visited") return hasVisit(t.id);
    if (filter === "pending") return !hasVisit(t.id);
    return true;
  });

  /* ══ شاشة تفاصيل زيارة سابقة ══ */
  if (view === "detail" && detailRec) {
    const ts = totalScore();
    return (
      <div dir="rtl" style={{ fontFamily:"'Tajawal','Cairo',sans-serif" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px",
          background:"#fff", borderBottom:"1px solid #d0dbe8", flexWrap:"wrap" }}>
          <button onClick={() => { setView("home"); setDetailRec(null); }}
            style={{ padding:"7px 14px", borderRadius:8, border:"1.5px solid #d0dbe8",
                     fontSize:13, fontWeight:700, cursor:"pointer", background:"#f0f4f8", color:"#5a7080" }}>
            → العودة
          </button>
          <div style={{ flex:1, fontWeight:700, color:"#0a3d5c", fontSize:14 }}>
            {detailRec.teacherName} — {detailRec.visitDate||detailRec.savedAt}
          </div>
        </div>
        <div style={{ maxWidth:860, margin:"0 auto", padding:"16px 14px 60px" }}>
          <div style={{ background:"linear-gradient(135deg,#071e34,#0a3d5c,#0e6d6b)", borderRadius:14,
            padding:"20px 24px", color:"#fff", marginBottom:16, textAlign:"center" }}>
            <div style={{ fontSize:11, opacity:.7, marginBottom:4 }}>{detailRec.teacherName}</div>
            <div style={{ fontSize:48, fontWeight:900 }}>{detailRec.totalScore||"—"}</div>
            <div style={{ fontSize:14, marginTop:4 }}>{scoreLabel(detailRec.totalScore||0)}</div>
          </div>
          {EVAL_SECTIONS.map(sec => {
            const vals = sec.fields.map(f=>detailRec.scores?.[f]||0).filter(v=>v>0);
            const avg = vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*10)/10:0;
            return (
              <div key={sec.id} style={{ background:"#fff", borderRadius:12, marginBottom:10,
                border:"1px solid #d0dbe8", overflow:"hidden" }}>
                <div style={{ background:sec.color, padding:"10px 14px", display:"flex",
                  justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ color:"#fff", fontWeight:800, fontSize:13 }}>{sec.title}</span>
                  <span style={{ background:"rgba(255,255,255,0.2)", color:"#fff", borderRadius:20,
                    padding:"2px 12px", fontWeight:900, fontSize:13 }}>{avg||"—"}/5</span>
                </div>
                <div style={{ padding:"10px 14px", display:"flex", flexWrap:"wrap", gap:8 }}>
                  {sec.items.map((item,j) => {
                    const val = detailRec.scores?.[sec.fields[j]]||0;
                    return (
                      <div key={j} style={{ display:"flex", alignItems:"center", gap:8, flex:"1 1 200px" }}>
                        <span style={{ fontSize:11, color:"#5a7080", flex:1 }}>{item}</span>
                        <span style={{ fontWeight:900, fontSize:14, color:scoreColor(val) }}>{val||"—"}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {[{l:"نقاط القوة",v:detailRec.strengths},{l:"جوانب تحتاج دعماً",v:detailRec.support},{l:"التوصيات",v:detailRec.recommendations}]
            .filter(x=>x.v).map(x=>(
            <div key={x.l} style={{ background:"#fff", borderRadius:12, padding:14, marginBottom:10,
              border:"1px solid #d0dbe8" }}>
              <div style={{ fontWeight:800, color:"#0a3d5c", fontSize:13, marginBottom:6 }}>{x.l}</div>
              <div style={{ fontSize:13, color:"#1a2d3e", lineHeight:1.8 }}>{x.v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ══ نموذج التقييم ══ */
  if (view === "form" && selectedTeacher) {
    const ScoreRow = ({ item, field, cls }) => (
      <tr style={{ background: cls%2===0?"#f9fbfd":"#fff" }}>
        <td style={{ padding:"10px 12px", fontSize:12, fontWeight:500, color:"#1a2d3e", textAlign:"right" }}>{item}</td>
        {[1,2,3,4,5].map(n => (
          <td key={n} style={{ textAlign:"center", padding:"8px 4px" }}>
            <label style={{ cursor:"pointer" }}>
              <input type="radio" name={field} value={n} checked={form.scores[field]===n}
                onChange={()=>setScore(field,n)} style={{ display:"none" }} />
              <div style={{
                width:28, height:28, borderRadius:"50%", margin:"0 auto",
                display:"flex", alignItems:"center", justifyContent:"center",
                border:"2px solid", cursor:"pointer", fontSize:11, fontWeight:700, transition:"all .15s",
                borderColor: form.scores[field]===n
                  ? (n===1?"#c0392b":n===2?"#e67e22":n===3?"#d4ac0d":n===4?"#27ae60":"#0a3d5c")
                  : "#d0dbe8",
                background: form.scores[field]===n
                  ? (n===1?"#c0392b":n===2?"#e67e22":n===3?"#d4ac0d":n===4?"#27ae60":"#0a3d5c")
                  : "#fafcff",
                color: form.scores[field]===n ? "#fff" : "#5a7080",
              }} onClick={()=>setScore(field,n)}>{n}</div>
            </label>
          </td>
        ))}
        <td style={{ textAlign:"center", padding:"8px 6px" }}>
          <span style={{ fontWeight:900, fontSize:13, color:scoreColor(form.scores[field]||0) }}>
            {form.scores[field]||"—"}
          </span>
        </td>
      </tr>
    );

    const SectionCard = ({ sec }) => {
      const avg = calcSectionScore(sec.fields);
      return (
        <div style={{ background:"#fff", borderRadius:12, marginBottom:14,
          border:"1px solid #d0dbe8", overflow:"hidden", boxShadow:"0 2px 12px rgba(10,61,92,0.07)" }}>
          <div style={{ background:sec.color, padding:"11px 16px", display:"flex",
            alignItems:"center", justifyContent:"space-between" }}>
            <span style={{ color:"#fff", fontWeight:800, fontSize:14 }}>{sec.title}</span>
            {avg>0&&<span style={{ background:"rgba(255,255,255,0.2)", color:"#fff", borderRadius:20,
              padding:"2px 12px", fontWeight:900, fontSize:13 }}>المتوسط: {avg}</span>}
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
              <thead>
                <tr style={{ background:"#f0f5fa" }}>
                  <th style={{ padding:"8px 12px", textAlign:"right", color:"#0a3d5c", fontWeight:700, borderBottom:"2px solid #d0dbe8" }}>المعيار</th>
                  {[1,2,3,4,5].map(n=><th key={n} style={{ padding:"8px 6px", textAlign:"center", color:scoreColor(n), fontWeight:900, borderBottom:"2px solid #d0dbe8" }}>{n}</th>)}
                  <th style={{ padding:"8px 6px", textAlign:"center", color:"#0a3d5c", fontWeight:700, borderBottom:"2px solid #d0dbe8" }}>الدرجة</th>
                </tr>
              </thead>
              <tbody>
                {sec.items.map((item,j)=>(
                  <ScoreRow key={j} item={item} field={sec.fields[j]} cls={j} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    };

    const F = ({label, id, type="text", placeholder="", value, onChange, children}) => (
      <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
        <label style={{ fontSize:11, fontWeight:700, color:"#5a7080" }}>{label}</label>
        {children || (
          <input type={type} value={value} onChange={onChange} placeholder={placeholder}
            style={{ padding:"8px 10px", border:"1.5px solid #d0dbe8", borderRadius:8,
                     fontFamily:"'Tajawal',sans-serif", fontSize:13, color:"#1a2d3e",
                     background:"#f9fbfd", direction:"rtl", outline:"none" }} />
        )}
      </div>
    );

    const RadioGroup = ({name, options, value, onChange}) => (
      <div style={{ display:"flex", gap:8 }}>
        {options.map(opt=>(
          <label key={opt} style={{ display:"flex", alignItems:"center", gap:7, padding:"7px 14px",
            border:`2px solid ${value===opt?"#0e7c7b":"#d0dbe8"}`,
            borderRadius:8, cursor:"pointer", fontSize:12, fontWeight:value===opt?700:400,
            background:value===opt?"#e8f8f8":"#fafcff", color:value===opt?"#0e7c7b":"#5a7080" }}>
            <input type="radio" name={name} value={opt} checked={value===opt}
              onChange={()=>onChange(opt)} style={{ display:"none" }} />
            {opt}
          </label>
        ))}
      </div>
    );

    return (
      <div dir="rtl" style={{ fontFamily:"'Tajawal','Cairo',sans-serif", background:"#f0f4f8", minHeight:"100vh" }}>
        {/* رأس النموذج */}
        <div style={{ background:"#fff", borderBottom:"1px solid #d0dbe8", padding:"12px 16px",
          display:"flex", alignItems:"center", gap:12, flexWrap:"wrap",
          position:"sticky", top:0, zIndex:50, boxShadow:"0 2px 8px rgba(10,61,92,0.08)" }}>
          <button onClick={() => setView("home")}
            style={{ padding:"7px 14px", borderRadius:8, border:"1.5px solid #d0dbe8",
                     fontSize:13, fontWeight:700, cursor:"pointer", background:"#f0f4f8", color:"#5a7080" }}>
            → العودة
          </button>
          <div style={{ flex:1, fontWeight:700, color:"#0a3d5c", fontSize:14 }}>
            {selectedTeacher.name}
          </div>
          <button onClick={handlePrint}
            style={{ padding:"8px 14px", borderRadius:8, border:"1.5px solid #d0dbe8",
                     fontSize:12, fontWeight:700, cursor:"pointer", background:"#f0f4f8", color:"#5a7080" }}>
            🖨️ طباعة
          </button>
          <button onClick={handleSave} disabled={saving}
            style={{ padding:"8px 18px", borderRadius:8, border:"none",
                     background:saving?"#aaa":"linear-gradient(135deg,#0e7c7b,#0a3d5c)",
                     color:"#fff", fontSize:13, fontWeight:700, cursor:saving?"not-allowed":"pointer",
                     fontFamily:"'Tajawal',sans-serif" }}>
            {saving?"⏳ جارٍ الحفظ...":saved?"✅ تم الحفظ":"💾 حفظ البطاقة"}
          </button>
        </div>

        <div style={{ maxWidth:900, margin:"0 auto", padding:"16px 14px 60px" }}>

          {/* التاريخ الهجري والميلادي */}
          <div style={{ background:"linear-gradient(135deg,#071e34,#0a3d5c,#0e6d6b)", borderRadius:12,
            marginBottom:14, padding:"16px 20px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
              <div style={{ fontSize:22 }}>📅</div>
              <span style={{ color:"#fff", fontWeight:800, fontSize:15 }}>تاريخ الزيارة</span>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {/* هجري */}
              <div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.75)", fontWeight:700, marginBottom:6 }}>التاريخ الهجري</div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 2fr 1fr", gap:6 }}>
                  {[
                    { label:"اليوم", val:form.hijriDay, key:"hijriDay",
                      opts:["",...Array.from({length:30},(_,i)=>String(i+1))] },
                    { label:"الشهر", val:form.hijriMonth, key:"hijriMonth",
                      opts:["",...HIJRI_MONTHS_ASS] },
                    { label:"السنة", val:form.hijriYear, key:"hijriYear",
                      opts:HIJRI_YEARS_ASS.map(String) },
                  ].map(s=>(
                    <div key={s.key}>
                      <div style={{ fontSize:9.5, color:"rgba(255,255,255,0.6)", marginBottom:3 }}>{s.label}</div>
                      <select value={s.val} onChange={e=>setForm(f=>({...f,[s.key]:e.target.value}))}
                        style={{ width:"100%", padding:"7px 6px", borderRadius:7,
                                 border:"1.5px solid rgba(255,255,255,0.3)",
                                 background:"rgba(255,255,255,0.15)", color:"#fff",
                                 fontFamily:"'Tajawal',sans-serif", fontSize:12, fontWeight:700, outline:"none" }}>
                        {s.opts.map(o=><option key={o} value={o} style={{color:"#000",background:"#fff"}}>{o||"--"}{s.key==="hijriYear"&&o?" هـ":""}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
              {/* ميلادي */}
              <div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.75)", fontWeight:700, marginBottom:6 }}>التاريخ الميلادي</div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 2fr 1fr", gap:6 }}>
                  {[
                    { label:"اليوم", val:form.gregDay, key:"gregDay",
                      opts:["",...Array.from({length:31},(_,i)=>String(i+1))] },
                    { label:"الشهر", val:form.gregMonth, key:"gregMonth",
                      opts:["",...GREGORIAN_MONTHS_ASS] },
                    { label:"السنة", val:form.gregYear, key:"gregYear",
                      opts:GREGORIAN_YEARS_ASS.map(String) },
                  ].map(s=>(
                    <div key={s.key}>
                      <div style={{ fontSize:9.5, color:"rgba(255,255,255,0.6)", marginBottom:3 }}>{s.label}</div>
                      <select value={s.val} onChange={e=>setForm(f=>({...f,[s.key]:e.target.value}))}
                        style={{ width:"100%", padding:"7px 6px", borderRadius:7,
                                 border:"1.5px solid rgba(255,255,255,0.3)",
                                 background:"rgba(255,255,255,0.15)", color:"#fff",
                                 fontFamily:"'Tajawal',sans-serif", fontSize:12, fontWeight:700, outline:"none" }}>
                        {s.opts.map(o=><option key={o} value={o} style={{color:"#000",background:"#fff"}}>{o||"--"}{s.key==="gregYear"&&o?" م":""}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={{ background:"#fff", borderRadius:12, marginBottom:14, overflow:"hidden",
            border:"1px solid #d0dbe8", boxShadow:"0 2px 12px rgba(10,61,92,0.07)" }}>
            <div style={{ background:"linear-gradient(135deg,#0a3d5c,#0d5280)", padding:"11px 16px",
              display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:32, height:32, background:"rgba(255,255,255,0.2)", borderRadius:8,
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>📋</div>
              <span style={{ color:"#fff", fontWeight:800, fontSize:14 }}>البيانات الأساسية</span>
            </div>
            <div style={{ padding:"16px" }}>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:10, marginBottom:12 }}>
                {[
                  {l:"اسم المعلم",    v:selectedTeacher.name,  ro:true},
                  {l:"الجوال",        v:selectedTeacher.mobile, ro:true},
                  {l:"الفصل",        v:form.grade,      k:"grade",   ph:"الصف والفصل"},
                  {l:"عنوان الدرس",  v:form.lesson,     k:"lesson",  ph:"موضوع الحصة"},
                  {l:"عدد الطلاب",   v:form.studentCount,k:"studentCount",tp:"number"},
                  {l:"الحاضرون",     v:form.presentCount,k:"presentCount",tp:"number"},
                  {l:"الغائبون",     v:form.absentCount, k:"absentCount",tp:"number"},
                  {l:"رقم الزيارة",  v:form.visitNum,   k:"visitNum"},
                  {l:"الغرض من الزيارة", v:form.visitPurpose,k:"visitPurpose",ph:"الغرض من الزيارة"},
                ].map((f,i)=>(
                  <F key={i} label={f.l}>
                    <input type={f.tp||"text"} value={f.v||""} readOnly={f.ro}
                      placeholder={f.ph||""}
                      onChange={e => !f.ro && setForm(p=>({...p,[f.k]:e.target.value}))}
                      style={{ padding:"8px 10px", border:"1.5px solid #d0dbe8", borderRadius:8,
                               fontFamily:"'Tajawal',sans-serif", fontSize:12.5, color:"#1a2d3e",
                               background:f.ro?"#f0f4f8":"#f9fbfd", direction:"rtl", outline:"none" }} />
                  </F>
                ))}
                {/* المادة - قائمة منسدلة مواد المرحلة المتوسطة */}
                <F label="المادة">
                  <select value={form.subject} onChange={e=>setForm(f=>({...f,subject:e.target.value}))}
                    style={{ padding:"8px 10px", border:"1.5px solid #d0dbe8", borderRadius:8,
                             fontFamily:"'Tajawal',sans-serif", fontSize:12.5, color:"#1a2d3e",
                             background:"#f9fbfd", direction:"rtl", outline:"none", width:"100%" }}>
                    <option value="">-- اختر المادة --</option>
                    {["القرآن الكريم","التفسير","التوحيد","الفقه","الحديث","التربية الإسلامية","اللغة العربية","النحو والصرف","الإملاء والخط","الأدب والبلاغة","الرياضيات","العلوم","الفيزياء","الكيمياء","الأحياء","اللغة الإنجليزية","الحاسب الآلي","التقنية الرقمية","الاجتماعيات","التاريخ","الجغرافيا","التربية الوطنية","الاقتصاد المنزلي","التربية الفنية","التربية البدنية"].map(m=>(
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </F>
                {/* الحصة - من 1 إلى 7 */}
                <F label="الحصة">
                  <select value={form.period} onChange={e=>setForm(f=>({...f,period:e.target.value}))}
                    style={{ padding:"8px 10px", border:"1.5px solid #d0dbe8", borderRadius:8,
                             fontFamily:"'Tajawal',sans-serif", fontSize:12.5, color:"#1a2d3e",
                             background:"#f9fbfd", direction:"rtl", outline:"none", width:"100%" }}>
                    <option value="">-- اختر الحصة --</option>
                    {[1,2,3,4,5,6,7].map(n=>(
                      <option key={n} value={n}>الحصة {n}</option>
                    ))}
                  </select>
                </F>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:"#0a3d5c", marginBottom:6 }}>نوع الزيارة</div>
                  <RadioGroup name="vtype" options={["حضوري","عن بعد"]}
                    value={form.visitType} onChange={v=>setForm(f=>({...f,visitType:v}))} />
                </div>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:"#0a3d5c", marginBottom:6 }}>هل المعلم جديد على المادة؟</div>
                  <RadioGroup name="isnew" options={["نعم","لا"]}
                    value={form.isNew} onChange={v=>setForm(f=>({...f,isNew:v}))} />
                </div>
              </div>
            </div>
          </div>

          {/* أهداف الزيارة */}
          <div style={{ background:"#fff", borderRadius:12, marginBottom:14, overflow:"hidden",
            border:"1px solid #d0dbe8", boxShadow:"0 2px 12px rgba(10,61,92,0.07)" }}>
            <div style={{ background:"linear-gradient(135deg,#0e7c7b,#12a09e)", padding:"11px 16px",
              display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:32, height:32, background:"rgba(255,255,255,0.2)", borderRadius:8,
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🎯</div>
              <span style={{ color:"#fff", fontWeight:800, fontSize:14 }}>الأساليب التي اتبعها المشرف للتعرف على المستوى</span>
            </div>
            <div style={{ padding:"14px 16px" }}>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:8 }}>
                {[
                  "الزيارة الصفية والاجتماع بالمعلم",
                  "معرفة مدى مشاركته في الأنشطة الخارجية للمادة",
                  "الاطلاع على الإعداد الكتابي للدرس",
                  "مناقشة مدير المدرسة",
                  "الاطلاع على الواجبات والتطبيقات",
                  "زيارة الموجه الطلابي",
                  "الاطلاع على التقويم والاختبارات",
                  "إجراء اختبار قصير للطلاب",
                ].map(m => {
                  const checked = (form.visitGoals||[]).includes(m);
                  return (
                    <label key={m} onClick={()=>setForm(f=>({...f,visitGoals:checked?(f.visitGoals||[]).filter(x=>x!==m):[...(f.visitGoals||[]),m]}))}
                      style={{ display:"flex", alignItems:"flex-start", gap:8, padding:"9px 12px",
                               border:`1.5px solid ${checked?"#0e7c7b":"#d0dbe8"}`,
                               borderRadius:8, cursor:"pointer", background:checked?"#e8f8f8":"#fafcff",
                               transition:"all .15s" }}>
                      <div style={{ width:20, height:20, border:`2px solid ${checked?"#0e7c7b":"#d0dbe8"}`,
                        borderRadius:5, display:"flex", alignItems:"center", justifyContent:"center",
                        background:checked?"#0e7c7b":"#fff", color:"#fff", fontSize:12, flexShrink:0, marginTop:1 }}>
                        {checked?"✓":""}
                      </div>
                      <span style={{ fontSize:12.5, color:checked?"#0e7c7b":"#1a2d3e", lineHeight:1.4 }}>{m}</span>
                    </label>
                  );
                })}
              </div>
              <div style={{ marginTop:10 }}>
                <label style={{ fontSize:11, fontWeight:700, color:"#5a7080", display:"block", marginBottom:4 }}>أساليب أخرى اتبعها المشرف (اذكر)</label>
                <input value={form.methodsOther||""} onChange={e=>setForm(f=>({...f,methodsOther:e.target.value}))}
                  placeholder="اذكر أي أساليب أخرى..."
                  style={{ width:"100%", padding:"8px 10px", border:"1.5px solid #d0dbe8", borderRadius:8,
                           fontFamily:"'Tajawal',sans-serif", fontSize:12.5, outline:"none", boxSizing:"border-box" }} />
              </div>
            </div>
          </div>

          {/* محاور التقييم */}
          {EVAL_SECTIONS.map(sec => <SectionCard key={sec.id} sec={sec} />)}

          {/* الدرجة الكلية */}
          {totalScore() > 0 && (
            <div style={{ background:"linear-gradient(135deg,#071e34,#0a3d5c,#0e6d6b)", borderRadius:14,
              padding:"20px", textAlign:"center", color:"#fff", marginBottom:14 }}>
              <div style={{ fontSize:12, opacity:.7 }}>الدرجة الكلية للزيارة</div>
              <div style={{ fontSize:52, fontWeight:900, margin:"8px 0 4px" }}>{totalScore()}</div>
              <div style={{ fontSize:14, background:"rgba(255,255,255,0.15)", borderRadius:20,
                padding:"4px 18px", display:"inline-block" }}>{scoreLabel(totalScore())}</div>
            </div>
          )}

          {/* الملاحظات والتوصيات */}
          {[
            {l:"مستوى الأداء * ممتاز (5) جيد جداً (4) جيد (3) جيد جداً (2) مقبول (1) ضعيف *", k:"performanceNote", rows:2},
            {l:"يستفاد من المعلم في", k:"benefitFrom", rows:2},
            {l:"توصيات", k:"recommendations", rows:3},
          ].map(({l,k,rows})=>(
            <div key={k} style={{ background:"#fff", borderRadius:12, marginBottom:10,
              border:"1px solid #d0dbe8", padding:14 }}>
              <label style={{ fontSize:12.5, fontWeight:700, color:"#0a3d5c", display:"block", marginBottom:6 }}>{l}</label>
              <textarea value={form[k]||""} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))}
                rows={rows} placeholder="اكتب هنا..."
                style={{ width:"100%", padding:"9px 12px", border:"1.5px solid #d0dbe8", borderRadius:8,
                         fontFamily:"'Tajawal',sans-serif", fontSize:12.5, resize:"vertical",
                         direction:"rtl", outline:"none", boxSizing:"border-box" }} />
            </div>
          ))}

          {/* الاحتياجات التدريبية */}
          <div style={{ background:"#fff", borderRadius:12, marginBottom:14, overflow:"hidden",
            border:"1px solid #d0dbe8" }}>
            <div style={{ background:"linear-gradient(135deg,#4a2080,#6b35b0)", padding:"11px 16px" }}>
              <span style={{ color:"#fff", fontWeight:800, fontSize:14 }}>📚 الاحتياجات التدريبية</span>
            </div>
            <div style={{ padding:14 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, fontSize:11,
                fontWeight:700, color:"#0a3d5c", marginBottom:6, padding:"0 2px" }}>
                <span>الاحتياج التدريبي</span><span>البرنامج المقترح</span>
              </div>
              {form.needs.map((n,i)=>(
                <div key={i} style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:8 }}>
                  <input value={n.need} placeholder={`احتياج ${i+1}`}
                    onChange={e=>setForm(f=>({...f,needs:f.needs.map((x,j)=>j===i?{...x,need:e.target.value}:x)}))}
                    style={{ padding:"7px 10px", border:"1.5px solid #d0dbe8", borderRadius:8,
                             fontFamily:"'Tajawal',sans-serif", fontSize:12.5, outline:"none" }} />
                  <input value={n.program} placeholder="البرنامج المناسب"
                    onChange={e=>setForm(f=>({...f,needs:f.needs.map((x,j)=>j===i?{...x,program:e.target.value}:x)}))}
                    style={{ padding:"7px 10px", border:"1.5px solid #d0dbe8", borderRadius:8,
                             fontFamily:"'Tajawal',sans-serif", fontSize:12.5, outline:"none" }} />
                </div>
              ))}
            </div>
          </div>

          {/* التوقيعات */}
          <div style={{ background:"#fff", borderRadius:12, marginBottom:14, overflow:"hidden",
            border:"1px solid #d0dbe8", boxShadow:"0 2px 12px rgba(10,61,92,0.07)" }}>
            <div style={{ background:"linear-gradient(135deg,#071e34,#0a3d5c)", padding:"11px 16px",
              display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ color:"#fff", fontWeight:800, fontSize:14 }}>✍️ التوقيعات</span>
            </div>
            <div style={{ padding:"20px 16px" }}>
              {/* حقول الأسماء */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:24 }}>
                <div>
                  <label style={{ fontSize:11, fontWeight:700, color:"#5a7080", display:"block", marginBottom:5 }}>المدير / الوكيل المُوقِّع</label>
                  <select value={form.principalName||`${SP.principal}`}
                    onChange={e=>setForm(f=>({...f,principalName:e.target.value}))}
                    style={{ width:"100%", padding:"9px 12px", border:"1.5px solid #d0dbe8", borderRadius:8,
                             fontFamily:"'Tajawal',sans-serif", fontSize:13, color:"#1a2d3e",
                             background:"#f9fbfd", direction:"rtl", outline:"none", boxSizing:"border-box" }}>
                    <option value={`${SP.principal}`}>{SP.principal} — مدير المدرسة</option>
                    <option value="أمين الحنيطي">أمين الحنيطي — وكيل المدرسة</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize:11, fontWeight:700, color:"#5a7080", display:"block", marginBottom:5 }}>اسم المشرف التربوي</label>
                  <input value={form.supervisorName||""} onChange={e=>setForm(f=>({...f,supervisorName:e.target.value}))}
                    placeholder="اسم المشرف التربوي"
                    style={{ width:"100%", padding:"9px 12px", border:"1.5px solid #d0dbe8", borderRadius:8,
                             fontFamily:"'Tajawal',sans-serif", fontSize:13, color:"#1a2d3e",
                             background:"#f9fbfd", direction:"rtl", outline:"none", boxSizing:"border-box" }} />
                </div>
              </div>
              {/* خطوط التوقيع */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:24 }}>
                {[
                  { title:"توقيع المعلم",       name:selectedTeacher?.name||"" },
                  { title: form.principalName==="أمين الحنيطي" ? "وكيل المدرسة" : "مدير المدرسة",
                    name:form.principalName||`${SP.principal}` },
                  { title:"المشرف التربوي",      name:form.supervisorName||"" },
                ].map((s,i)=>(
                  <div key={i} style={{ textAlign:"center" }}>
                    <div style={{ height:52, borderBottom:"1.5px dashed #b0c4d8", marginBottom:8,
                      display:"flex", alignItems:"flex-end", justifyContent:"center", paddingBottom:6 }}>
                      <span style={{ fontSize:10, color:"#aaa" }}>التوقيع</span>
                    </div>
                    <div style={{ fontWeight:700, color:"#0a3d5c", fontSize:12.5 }}>{s.name||"\u00a0"}</div>
                    <div style={{ fontSize:11, color:"#5a7080", marginTop:3 }}>{s.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  /* ══ الصفحة الرئيسية — قائمة المعلمين ══ */
  return (
    <div dir="rtl" style={{ fontFamily:"'Tajawal','Cairo',sans-serif", minHeight:"100vh", background:"#f0f4f8" }}>

      {/* Hero */}
      <div style={{ background:"linear-gradient(160deg,#071e34 0%,#0a3d5c 50%,#0e6d6b 100%)",
        padding:"28px 20px 50px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"relative", zIndex:2 }}>
          <div style={{ fontSize:32, marginBottom:6 }}>📊</div>
          <div style={{ fontSize:22, fontWeight:900, color:"#fff", marginBottom:4 }}>بطاقات تشخيص قياس التحصيل</div>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.6)" }}>{SP.name}</div>
          <div style={{ display:"flex", gap:12, justifyContent:"center", marginTop:18, flexWrap:"wrap" }}>
            {[
              {n:LIST.length, l:"إجمالي المعلمين",    c:"#fff"},
              {n:totalVisited,               l:"تمت زيارتهم",         c:"#6dffa0"},
              {n:LIST.length-totalVisited, l:"لم تتم زيارتهم", c:"#ffcf6d"},
            ].map((s,i)=>(
              <div key={i} style={{ background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.15)",
                borderRadius:12, padding:"12px 22px", textAlign:"center", minWidth:110 }}>
                <div style={{ fontSize:26, fontWeight:900, color:s.c }}>{s.n}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.6)", marginTop:3 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:900, margin:"-24px auto 0", padding:"0 14px 60px", position:"relative", zIndex:10 }}>

        {/* شريط البحث */}
        <div style={{ background:"#fff", borderRadius:14, boxShadow:"0 4px 20px rgba(10,61,92,0.1)",
          padding:"12px 16px", marginBottom:16, display:"flex", gap:10, alignItems:"center",
          border:"1px solid #d0dbe8" }}>
          <span style={{ fontSize:18, color:"#5a7080" }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="ابحث باسم المعلم..."
            style={{ flex:1, border:"none", outline:"none", fontFamily:"'Tajawal',sans-serif",
                     fontSize:14, color:"#1a2d3e", background:"transparent" }} />
          <div style={{ display:"flex", gap:6 }}>
            {["all","visited","pending"].map(f=>(
              <button key={f} onClick={()=>setFilter(f)}
                style={{ padding:"5px 12px", borderRadius:20, fontSize:11.5, fontWeight:700,
                         cursor:"pointer", border:`2px solid ${filter===f?"#0e7c7b":"#d0dbe8"}`,
                         background:filter===f?"#e8f8f8":"#fafcff",
                         color:filter===f?"#0e7c7b":"#5a7080", fontFamily:"'Tajawal',sans-serif" }}>
                {f==="all"?"الكل":f==="visited"?"تمت الزيارة":"لم تُزَر"}
              </button>
            ))}
          </div>
        </div>

        {/* شبكة المعلمين */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:12 }}>
          {filteredTeachers.map(t => {
            const count = getVisitCount(t.id);
            const visited = count > 0;
            const lastRec = visited ? assessments[t.id][assessments[t.id].length-1] : null;
            return (
              <div key={t.id} style={{
                background:"#fff", borderRadius:12, border:"1.5px solid #d0dbe8",
                boxShadow:"0 2px 12px rgba(10,61,92,0.07)", padding:14, cursor:"pointer",
                display:"flex", flexDirection:"column", gap:10, position:"relative", overflow:"hidden",
                transition:"all .2s", borderRight:`4px solid ${visited?"#0e7c7b":"#c8973a"}`,
              }}
                onMouseOver={e=>{e.currentTarget.style.boxShadow="0 6px 24px rgba(10,61,92,0.14)";e.currentTarget.style.transform="translateY(-2px)";}}
                onMouseOut={e=>{e.currentTarget.style.boxShadow="0 2px 12px rgba(10,61,92,0.07)";e.currentTarget.style.transform="translateY(0)";}}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:44, height:44, borderRadius:12, flexShrink:0,
                    background:"linear-gradient(135deg,#0a3d5c,#0e7c7b)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color:"#fff", fontWeight:900, fontSize:18, fontFamily:"serif" }}>
                    {t.name.charAt(0)}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:700, fontSize:13, color:"#1a2d3e",
                      overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{t.name}</div>
                    <div style={{ fontSize:11, color:"#5a7080", direction:"ltr", textAlign:"right" }}>{t.mobile}</div>
                  </div>
                  <div style={{ padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700, flexShrink:0,
                    background:visited?"#e8f8f0":"#fff8e8", color:visited?"#1a6b3c":"#9a7230",
                    border:`1px solid ${visited?"#a0d8b8":"#e8c96a"}` }}>
                    {visited?"✅ زيارة":"⏳ لم تُزَر"}
                  </div>
                </div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                  paddingTop:8, borderTop:"1px solid #e8eef4" }}>
                  <div style={{ fontSize:11, color:"#5a7080" }}>
                    عدد الزيارات: <span style={{ fontWeight:700, color:"#0e7c7b" }}>{count}</span>
                    {lastRec&&<span style={{ marginRight:6, color:"#aaa" }}>| آخر: {lastRec.savedAt}</span>}
                  </div>
                  <div style={{ display:"flex", gap:6 }}>
                    {visited && (
                      <button onClick={e=>{e.stopPropagation();setDetailRec(assessments[t.id][assessments[t.id].length-1]);setView("detail");}}
                        style={{ padding:"5px 10px", background:"#f0f4f8", border:"1.5px solid #d0dbe8",
                                 borderRadius:7, fontSize:11, fontWeight:700, cursor:"pointer", color:"#5a7080" }}>
                        📋 عرض
                      </button>
                    )}
                    <button onClick={()=>{setSelectedTeacher(t);setForm(emptyForm());setView("form");}}
                      style={{ padding:"5px 12px", background:"#0a3d5c", border:"none",
                               borderRadius:7, fontSize:11, fontWeight:700, cursor:"pointer", color:"#fff",
                               fontFamily:"'Tajawal',sans-serif" }}>
                      + زيارة
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTeachers.length === 0 && (
          <div style={{ textAlign:"center", padding:"40px", color:"#5a7080" }}>
            <div style={{ fontSize:36, marginBottom:8 }}>🔍</div>
            <div style={{ fontWeight:700 }}>لا توجد نتائج</div>
          </div>
        )}
      </div>
    </div>
  );
}


function AtHomeBanner({ me, boss, onOpen }) {
  const [s, setS] = useState(null); const prev = useRef(-1);
  useEffect(() => { let a = true; const dk = maKey(new Date());
    const f = async () => { const [D, lg] = await Promise.all([maGet(AT_NODE), maGet(`${AT_LOG}/${dk}`)]); if (!a) return; const d = ptObj(D), log = ptObj(lg); const L = atPeople(d);
      if (boss) { let tot = 0, dn = 0, nn = 0, lt = 0; L.forEach(p => atItems(d, log, p.k, dk).forEach(it => { tot++; if (it.r && it.r.st === "d") dn++; else if (it.r) nn++; else if (atLate(it, dk)) lt++; })); const up = atUpdates(d, log, atGetSeen(me)); if (prev.current >= 0 && up.length > prev.current) atNotify("📌 مهام الإداريين", `${up[0].p.n}: ${AT_ST[up[0].r.st].l} — ${up[0].t.t}`); prev.current = up.length; setS({ tot, dn, nn, lt, up: up.length, any: L.length }); }
      else { const p = atFindMe(d, me); if (!p) { setS({ none: 1 }); return; } const it = atItems(d, log, p.k, dk); const pend = it.filter(x => !x.r).length; const ping = ptObj(ptObj(d.ping)[p.k]); const newT = atTasks(d).filter(t => ptObj(t.to)[p.k] && !t.off && (t.at || 0) > atGetSeen(me)).length; if (prev.current >= 0 && pend > prev.current) atNotify("📌 مهمة جديدة", "أُسندت إليك مهمة جديدة من مدير المدرسة"); prev.current = pend; setS({ p, tot: it.length, pend, dn: it.filter(x => x.r && x.r.st === "d").length, ping: ping.at && ping.at > atGetSeen(me) ? ping : null, newT }); }
    };
    f(); const t = setInterval(f, 60000); return () => { a = false; clearInterval(t); }; }, []);
  if (!s || s.none || (boss && !s.any)) return null;
  const pc = s.tot ? Math.round(s.dn / s.tot * 100) : 0;
  return <button type="button" onClick={onOpen} style={{ all: "unset", cursor: "pointer", display: "block", borderRadius: 22, padding: "12px 16px", color: "#fff", background: "linear-gradient(135deg,#0f172a,#1e3a8a 55%,#0f766e)", boxShadow: "0 18px 34px -26px rgba(15,23,42,.9)" }}>
    <div className="flex items-center gap-3 flex-wrap">
      <span style={{ fontSize: 30 }}>📌</span>
      <div style={{ flex: 1, minWidth: 180 }}>
        <b style={{ fontSize: 15.5 }}>{boss ? "المهام اليومية للإداريين — اليوم" : "مهامي اليومية"}</b>
        <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>{boss ? `✅ نُفّذت ${maAr(s.dn)} • ❌ لم تُنفذ ${maAr(s.nn)} • ⏰ متأخرة ${maAr(s.lt)} • من ${maAr(s.tot)}` : s.tot ? `بقي ${maAr(s.pend)} من ${maAr(s.tot)} مهمة اليوم` : "لا مهام لك اليوم"}</div>
        {s.tot > 0 && <div className="at-bar" style={{ marginTop: 6, background: "rgba(255,255,255,.2)" }}><i style={{ width: pc + "%" }} /></div>}
      </div>
      {boss && s.up > 0 && <span className="at-bell">🔔 تحديثات جديدة <b>{maAr(s.up)}</b></span>}
      {!boss && s.ping && <span className="at-bell" style={{ background: "#ef4444" }}>🔔 تذكير من المدير</span>}
      {!boss && s.newT > 0 && <span className="at-bell">🆕 مهام جديدة <b>{maAr(s.newT)}</b></span>}
    </div>
  </button>;
}


const atWeekPrev = () => asmWeek(maKey(new Date(Date.now() - 7 * 864e5)));

const AT_WHY = ["ضيق الوقت", "انشغال بمهمة طارئة", "غياب أو استئذان", "تحتاج صلاحية أو دعماً", "عدم توفر الإمكانات", "تأجيل بتوجيه من الإدارة", "لم تتوفر الحالة اليوم"];

const AT_PWHY = ["تعارض مع مهمة أخرى", "انتظار رد أو اعتماد", "غياب المستهدف", "ضيق الوقت", "تأجيل بتوجيه من الإدارة", "عدم توفر الإمكانات"];

function AtMyTasks({ me }) {
  const [cm, setCm] = useState({}); const [rpEd, setRpEd] = useState(null); const [own, setOwn] = useState(null); const [ev, setEv] = useState(null);
  const [D, setD] = useState(null); const [log, setLog] = useState({}); const [dk, setDk] = useState(maKey(new Date())); const [why, setWhy] = useState(null); const [msg, setMsg] = useState(""); const [wk, setWk] = useState(null);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  const load = async () => { const [d, lg, c] = await Promise.all([maGet(AT_NODE), maGet(`${AT_LOG}/${dk}`), maGet(`${AT_CM}/${dk}`)]); setD(ptObj(d)); setLog(ptObj(lg)); setCm(ptObj(c)); };
  useEffect(() => { load(); const t = setInterval(load, 45000); return () => clearInterval(t); }, [dk]);
  useEffect(() => { const W = asmWeek(maKey(new Date())); fbRange(AT_LOG, W[0], W[4]).then(x => setWk({ W, x: ptObj(x) })).catch(() => {}); }, [log]);
  const p = D ? atFindMe(D, me) : null;
  useEffect(() => { if (!p) return; const W = asmWeek(maKey(new Date())), V = atWeekPrev(); Promise.all([maGet(`${AT_EV}/${W[0]}/${p.k}`), maGet(`${AT_EV}/${V[0]}/${p.k}`)]).then(([a, b]) => setEv({ cur: a, prev: b, W, V })); }, [p && p.k]);
  useEffect(() => { if (p) atSetSeen(me, Date.now()); }, [p && p.k]);
  if (!D) return <div className="p-10 text-center font-bold text-gray-400">⏳</div>;
  if (!p) return <div className="at-card text-center grid gap-2" dir="rtl"><div style={{ fontSize: 42 }}>📌</div><b style={{ fontSize: 16 }}>لست ضمن قائمة الإداريين المكلّفين بالمهام</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700 }}>يضيف مدير المدرسة اسمك من «المهام اليومية للإداريين ← الإداريون».</div></div>;
  const R = AT_ROLES[p.r] || AT_ROLES.ot; const today = maKey(new Date()); const canMark = dk <= today && dk >= maKey(new Date(Date.now() - 7 * 864e5));
  const items = atItems(D, log, p.k, dk); const dn = items.filter(x => x.r && x.r.st === "d").length; const nn = items.filter(x => x.r && x.r.st === "n").length; const pc = items.length ? Math.round(dn / items.length * 100) : 0;
  const ping = ptObj(ptObj(D.ping)[p.k]);
  const mark = async (it, st, ex = {}) => {
    const r = { st, at: Date.now(), n: p.n, ...(ex.why ? { why: ex.why } : {}), ...(ex.note ? { note: ex.note } : {}), ...(ex.to ? { to: ex.to } : {}), dk };
    if (it.t.fq === "o") { setD(d => ({ ...d, O: { ...ptObj(d.O), [it.t.id]: { ...ptObj(ptObj(d.O)[it.t.id]), [p.k]: r } } })); await maPut(`${AT_NODE}/O/${it.t.id}/${p.k}`, r); }
    else { setLog(l => ({ ...l, [`${it.t.id}_${p.k}`]: r })); await maPut(`${AT_LOG}/${dk}/${it.t.id}_${p.k}`, r); }
    toast(st === "d" ? "✅ أحسنت — سُجّلت المهمة «تم التنفيذ» ووصل التنبيه للمدير" : st === "p" ? "⏸️ سُجّل «تأجّلت» مع السبب والموعد الجديد ووصل للمدير" : "📝 سُجّل «لم تُنفذ» مع السبب ووصل للمدير");
  };
  const saveOwn = async () => { const t = (own.t || "").trim(); if (!t) { alert("اكتب عنوان المهمة"); return; } const id = atId(); const v = { id, t, d: (own.d || "").trim(), to: { [p.k]: 1 }, fq: own.fq, ...(own.fq === "o" ? { due: own.due || dk } : {}), ...(own.fq === "w" ? { wd: { [atWd(own.due || dk)]: 1 } } : {}), from: own.fq === "o" ? (own.due || dk) : dk, by: p.n, own: p.k, at: Date.now() }; await maPut(`${AT_NODE}/T/${id}`, v); setOwn(null); toast("✍️ أُضيفت المهمة إلى قائمتك ويراها المدير"); load(); };
  const delOwn = async t => { if (!window.confirm("حذف هذه المهمة من قائمتك؟")) return; await maPut(`${AT_NODE}/T/${t.id}/off`, 1); load(); };
  const saveRp = async (it, v) => { const k = `${it.t.id}_${p.k}`; const c = { ...ptObj(cm[k]), rp: v, rpat: Date.now() }; setCm(x => ({ ...x, [k]: c })); await maPut(`${AT_CM}/${dk}/${k}`, c); toast("↩ أُرسل ردّك للمدير"); };
  const undo = async it => { if (!window.confirm("إلغاء التأشير على هذه المهمة؟")) return; if (it.t.fq === "o") { await maPut(`${AT_NODE}/O/${it.t.id}/${p.k}`, null); } else await maPut(`${AT_LOG}/${dk}/${it.t.id}_${p.k}`, null); load(); };
  const D0 = maDate(dk);
  return <div className="grid gap-3" dir="rtl"><style>{AT_CSS + ASM_CSS}</style>
    {msg && <div style={{ position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", borderRadius: 999, padding: "10px 18px", fontWeight: 900, fontSize: 13.5 }}>{msg}</div>}
    <div className="at-hero"><div style={{ position: "relative", zIndex: 1 }} className="grid gap-2">
      <div className="flex items-center gap-2 flex-wrap"><span className="at-chip" style={{ background: "rgba(255,255,255,.18)", color: "#fff" }}>{R.ic} {R.l}</span><b style={{ fontSize: 19 }}>{p.n}</b></div>
      <div className="flex items-center gap-2 flex-wrap">
        <button className="at-bell" onClick={() => setDk(maKey(new Date(D0.getTime() - 864e5)))}>→</button>
        <b style={{ fontSize: 14 }}>{maDay(D0)} {asmHij(D0)}</b>
        <button className="at-bell" onClick={() => setDk(maKey(new Date(D0.getTime() + 864e5)))}>←</button>
        {dk !== today && <button className="at-bell" onClick={() => setDk(today)}>اليوم</button>}
        {typeof Notification !== "undefined" && Notification.permission === "default" && <button className="at-bell" onClick={() => Notification.requestPermission()}>🔔 تفعيل إشعارات الجهاز</button>}
      </div>
      {items.length > 0 && <div><div className="at-bar" style={{ background: "rgba(255,255,255,.22)" }}><i style={{ width: pc + "%" }} /></div><small style={{ fontWeight: 800 }}>أنجزت {maAr(dn)} من {maAr(items.length)} ({maAr(pc)}٪){nn ? ` • لم تُنفذ ${maAr(nn)}` : ""}</small></div>}
    </div></div>
    <div className="flex gap-2 flex-wrap"><button className="ma-btn pri" onClick={() => setOwn({ t: "", d: "", fq: "o", due: dk })}>➕ أضف مهمة لنفسي</button></div>
    {ping.at && dk === today && <div className="at-card" style={{ borderColor: "#fecaca", background: "#fff7f7" }}><b style={{ color: "#b91c1c" }}>🔔 تذكير من {ping.by || "مدير المدرسة"}</b><div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 4 }}>{ping.m || "يرجى إنجاز المهام المتبقية والتأشير عليها"}</div><small style={{ color: "#94a3b8", fontWeight: 800 }}>{new Date(ping.at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}</small></div>}
    {!items.length && <div className="at-card text-center" style={{ fontWeight: 900, color: "#64748b", padding: 26 }}>{maOff(dk) ? "🌙 لا دوام في هذا اليوم" : "🌟 لا توجد مهام مسندة إليك في هذا اليوم"}</div>}
    <div className="grid gap-2">{items.map(it => { const late = atLate(it, dk); const S = it.r ? AT_ST[it.r.st] : late ? AT_ST.late : AT_ST.w; return <div key={it.t.id} className="at-task" style={{ borderColor: S.c + "55", background: it.r ? S.bg + "77" : "#fff", borderRightWidth: 5, borderRightColor: S.c }}>
      <div className="tt"><b>{it.t.pr ? "🔴 " : ""}{it.t.t}</b>
        {it.t.d && <div style={{ fontSize: 12.5, fontWeight: 700, color: "#334155", whiteSpace: "pre-wrap" }}>{it.t.d}</div>}
        <div className="flex gap-1 flex-wrap mt-1"><span className="at-chip" style={{ background: S.bg, color: S.c }}>{S.ic} {S.l}</span><span className="at-chip" style={{ background: "#f1f5f9", color: "#475569" }}>{AT_FQ[it.t.fq] || "يومية"}</span>{it.t.tm && <span className="at-chip" style={{ background: "#eef2ff", color: "#3730a3" }}>⏱ قبل {mlFmtT(it.t.tm)}</span>}{it.t.tg && <span className="at-chip" style={{ background: "#fdf4ff", color: "#a21caf" }}>🎯 المستهدف: {it.t.tg}</span>}{it.carry && <span className="at-chip" style={{ background: "#ffedd5", color: "#c2410c" }}>مُرحّلة من {asmHij(maDate(it.due), false)}</span>}{it.t.own && <span className="at-chip" style={{ background: "#f0fdfa", color: "#0f766e" }}>✍️ أضفتها بنفسي</span>}</div>
        {it.r && it.r.why && <small style={{ display: "block", marginTop: 4, color: it.r.st === "p" ? "#7c3aed" : "#b91c1c" }}>السبب: {it.r.why}{it.r.to ? ` • مؤجلة إلى ${asmHij(maDate(it.r.to))}` : ""}</small>}{it.r && it.r.note && <small style={{ display: "block", color: "#334155" }}>💬 {it.r.note}</small>}
        <AtCmView c={cm[`${it.t.id}_${p.k}`]} />
        <div className="flex gap-1 flex-wrap mt-1">{cm[`${it.t.id}_${p.k}`] && cm[`${it.t.id}_${p.k}`].m && <button className="ma-btn" style={{ height: 30, fontSize: 12 }} onClick={() => setRpEd(it)}>↩ {cm[`${it.t.id}_${p.k}`].rp ? "تعديل الرد" : "رد على المدير"}</button>}{it.t.own && <button className="ma-btn" style={{ height: 30, fontSize: 12, color: "#b91c1c" }} onClick={() => delOwn(it.t)}>🗑 حذف</button>}</div>
      </div>
      {canMark && <div className="at-bt">{!it.r ? <><button style={{ borderColor: "#86efac", color: "#15803d" }} onClick={() => mark(it, "d")}>✅ تم التنفيذ</button><button style={{ borderColor: "#c4b5fd", color: "#7c3aed" }} onClick={() => setWhy({ it, v: "", note: "", m: "p", to: maKey(new Date(Date.now() + 864e5)) })}>⏸️ تأجّلت</button><button style={{ borderColor: "#fecaca", color: "#b91c1c" }} onClick={() => setWhy({ it, v: "", note: "" })}>❌ لم تُنفذ</button></> : <button onClick={() => undo(it)}>↩ تعديل</button>}</div>}
    </div>; })}</div>
    {ev && (ev.cur || ev.prev) && <div className="at-card" style={{ borderColor: "#fde68a", background: "linear-gradient(135deg,#fffbeb,#fff)" }}>{[["cur", "تقييم المدير لأسبوعك الحالي", ev.W], ["prev", "تقييم المدير للأسبوع الماضي", ev.V]].map(([k, l, W]) => { const e = ev[k]; if (!e || !e.s) return null; return <div key={k} style={{ marginBottom: 6 }}><div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 14 }}>🏅 {l}</b><AtStars v={e.s} /><span className="at-chip" style={{ background: "#fef3c7", color: "#92400e" }}>{AT_EVL[e.s]}</span><small style={{ color: "#94a3b8", fontWeight: 800 }}>{asmHij(maDate(W[0]), false)} — {asmHij(maDate(W[4]), false)}</small></div>{e.note && <div style={{ fontSize: 13, fontWeight: 700, marginTop: 4, color: "#334155" }}>💬 {e.note}</div>}</div>; })}</div>}
    {wk && <div className="at-card"><b style={{ fontSize: 14 }}>📅 أسبوعي</b><div className="asm-days" style={{ marginTop: 8 }}>{wk.W.map(k => { const its = atItems(D, k === dk ? log : ptObj(wk.x[k]), p.k, k); const d = its.filter(x => x.r && x.r.st === "d").length; return <div key={k} style={{ background: !its.length ? "#f8fafc" : d === its.length ? "#dcfce7" : k <= today ? "#fef3c7" : "#f8fafc", border: k === today ? "2px solid #1e3a8a" : "2px solid transparent" }}>{maDay(maDate(k))}<span>{its.length ? `${maAr(d)}/${maAr(its.length)}` : "·"}</span></div>; })}</div></div>}
    {rpEd && <AtCmBox title={"↩ الرد على تعليق المدير — " + rpEd.t.t} sub={(cm[`${rpEd.t.id}_${p.k}`] || {}).m} init={(cm[`${rpEd.t.id}_${p.k}`] || {}).rp || ""} ph="اكتب ردّك أو ما تمّ…" onSave={v => saveRp(rpEd, v)} onClose={() => setRpEd(null)} />}
    {own && <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={() => setOwn(null)}><div style={{ width: "min(520px,100%)", background: "#fff", borderRadius: "24px 24px 0 0", padding: 16 }} onClick={e => e.stopPropagation()} dir="rtl">
      <b style={{ fontSize: 16 }}>➕ مهمة أضيفها لنفسي</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>تظهر في قائمتك ويطّلع عليها المدير ضمن متابعة اليوم والتقرير الأسبوعي</div>
      <input className="ma-inp" style={{ marginTop: 10 }} value={own.t} onChange={e => setOwn({ ...own, t: e.target.value })} placeholder="عنوان المهمة" autoFocus />
      <textarea className="ma-inp" rows={2} style={{ marginTop: 8, height: "auto" }} value={own.d} onChange={e => setOwn({ ...own, d: e.target.value })} placeholder="تفاصيل (اختياري)" />
      <div className="at-pick mt-2">{[["o", "مرة واحدة"], ["d", "يومية"], ["w", "أسبوعية"]].map(([k, l]) => <button key={k} className={own.fq === k ? "on" : ""} onClick={() => setOwn({ ...own, fq: k })}>{l}</button>)}</div>
      {own.fq !== "d" && <label style={{ display: "block", marginTop: 8, fontSize: 13, fontWeight: 800 }}>{own.fq === "w" ? "📅 تتكرر في يوم" : "📅 موعد التنفيذ"}<input type="date" className="ma-inp" style={{ marginTop: 4 }} value={own.due || ""} onChange={e => setOwn({ ...own, due: e.target.value })} /></label>}
      <div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setOwn(null)}>إلغاء</button><button className="ma-btn pri" onClick={saveOwn}>حفظ</button></div>
    </div></div>}
    {why && <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={() => setWhy(null)}><div style={{ width: "min(520px,100%)", background: "#fff", borderRadius: "24px 24px 0 0", padding: 16 }} onClick={e => e.stopPropagation()} dir="rtl">
      <b style={{ fontSize: 16 }}>{why.m === "p" ? "⏸️ تأجّلت" : "❌ لم تُنفذ"} — {why.it.t.t}</b>
      {why.m === "p" && <label style={{ display: "block", marginTop: 8, fontSize: 13, fontWeight: 800 }}>📅 الموعد الجديد للتنفيذ<input type="date" className="ma-inp" style={{ marginTop: 4 }} value={why.to || ""} onChange={e => setWhy({ ...why, to: e.target.value })} /></label>}
      <div className="at-pick mt-2">{(why.m === "p" ? AT_PWHY : AT_WHY).map(r => <button key={r} className={why.v === r ? "on" : ""} onClick={() => setWhy({ ...why, v: r })}>{r}</button>)}</div>
      <textarea className="ma-inp" rows={2} style={{ marginTop: 8, height: "auto" }} value={why.note} onChange={e => setWhy({ ...why, note: e.target.value })} placeholder="اكتب السبب أو التوضيح…" />
      <div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setWhy(null)}>إلغاء</button><button className="ma-btn pri" style={{ background: why.m === "p" ? "#7c3aed" : "#b91c1c", borderColor: why.m === "p" ? "#7c3aed" : "#b91c1c" }} onClick={async () => { const w = (why.v || "").trim(); if (!w && !why.note.trim()) { alert("اختر السبب أو اكتبه"); return; } await mark(why.it, why.m === "p" ? "p" : "n", { why: w || why.note.trim(), note: w ? why.note.trim() : "", ...(why.m === "p" && why.to ? { to: why.to } : {}) }); setWhy(null); }}>حفظ</button></div>
    </div></div>}
  </div>;
}


function AttendanceAnalysisPage() {
  // ── وضع العرض: تحليل فردي / استخراج جماعي ──
  const [pageMode, setPageMode] = useState("single"); // single | extract

  // ── state الوضع الفردي ──
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [timeFormat, setTimeFormat] = useState("24");
  const [workStart, setWorkStart] = useState("07:00");
  const [workEnd, setWorkEnd] = useState("14:00");
  const [activeTab, setActiveTab] = useState("summary"); // summary | details | auto

  // ── state وضع الاستخراج الجماعي ──
  const [teacherList,  setTeacherList]  = useState([]);
  const [selTeacher,   setSelTeacher]   = useState(-1);
  const [extTab,       setExtTab]       = useState("abs");
  const [extBusy,      setExtBusy]      = useState(false);

  const toMins = (t) => {
    if (!t || t === "-" || t === "00:00") return null;
    const parts = t.split(":");
    if (parts.length < 2) return null;
    const [h, m] = parts.map(Number);
    if (isNaN(h) || isNaN(m)) return null;
    return h * 60 + m;
  };

  const fmtMins = (mins, showSign = false) => {
    if (mins === null || mins === undefined || mins === 0) return "—";
    const sign = showSign && mins > 0 ? "+" : "";
    const h = Math.floor(Math.abs(mins) / 60);
    const m = Math.abs(mins) % 60;
    if (h > 0 && m > 0) return sign + h + "س " + m + "د";
    if (h > 0) return sign + h + " ساعة";
    return sign + m + " دقيقة";
  };

  const fmtTime = (t) => {
    if (!t || t === "-") return "—";
    if (timeFormat === "12") {
      const [h, m] = t.split(":").map(Number);
      const ampm = h >= 12 ? "م" : "ص";
      const h12 = h % 12 || 12;
      return h12 + ":" + String(m).padStart(2, "0") + " " + ampm;
    }
    return t;
  };

  const getRating = (stats) => {
    const { totalDays, absences, latedays, totalLateMins, earlyDays } = stats;
    if (totalDays === 0) return { label: "لا بيانات", color: "bg-gray-100 text-gray-600", score: 0, icon: "❓" };
    const absenceRate = absences / totalDays;
    const lateRate = latedays / totalDays;
    const avgLate = totalDays > 0 ? totalLateMins / totalDays : 0;
    let score = 100;
    score -= absenceRate * 40;
    score -= lateRate * 20;
    score -= (avgLate / 60) * 15;
    score -= (earlyDays / totalDays) * 15;
    score = Math.max(0, Math.min(100, score));
    if (score >= 90) return { label: "ممتاز", color: "bg-green-100 text-green-800", score: Math.round(score), icon: "🌟" };
    if (score >= 75) return { label: "جيد جداً", color: "bg-teal-100 text-teal-800", score: Math.round(score), icon: "✅" };
    if (score >= 60) return { label: "جيد", color: "bg-blue-100 text-blue-800", score: Math.round(score), icon: "👍" };
    if (score >= 45) return { label: "مقبول", color: "bg-amber-100 text-amber-800", score: Math.round(score), icon: "⚠️" };
    return { label: "يحتاج متابعة", color: "bg-red-100 text-red-800", score: Math.round(score), icon: "🚨" };
  };

  const parseExcel = async (file) => {
    return new Promise(async (resolve) => {
      try {
        const buf = await file.arrayBuffer();
        const data = new Uint8Array(buf);
          const XLSX = window.XLSX;
          const workbook = XLSX.read(data, { type: "array" });
          const ws = workbook.Sheets[workbook.SheetNames[0]];
          const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });

          let empName = "موظف غير محدد", empId = "", empRole = "", dateRange = "";
          for (let i = 0; i < Math.min(5, rows.length); i++) {
            const cell = rows[i].find(c => typeof c === "string" && c.includes("من:"));
            if (cell) {
              const lines = cell.split("\n");
              const rangeLine = lines.find(l => l.includes("من:")) || "";
              dateRange = rangeLine.trim();
              const infoLine = lines.find(l => l.includes("-") && !l.includes("من:")) || lines[lines.length - 1];
              const parts = infoLine.split("-").map(s => s.trim());
              empName = parts[0] || "موظف";
              empId = parts[1] || "";
              empRole = parts[2] || "";
              break;
            }
          }

          let headerRow = -1;
          for (let i = 0; i < rows.length; i++) {
            if (rows[i].some(c => String(c).includes("التاريخ"))) { headerRow = i; break; }
          }
          if (headerRow === -1) { resolve(null); return; }

          const headers = rows[headerRow];
          const colIdx = {
            date: headers.findIndex(h => String(h).includes("التاريخ")),
            status: headers.findIndex(h => String(h).includes("حالة")),
            arrival: headers.findIndex(h => String(h).includes("توقيت الحضور")),
            departure: headers.findIndex(h => String(h).includes("توقيت الإنصراف") || String(h).includes("توقيت الانصراف")),
            actualHours: headers.findIndex(h => String(h).includes("الفعلي")),
          };

          const wsMinutes = toMins(workStart) || 7 * 60;
          const weMinutes = toMins(workEnd) || 14 * 60;
          const records = [];

          for (let i = headerRow + 1; i < rows.length; i++) {
            const row = rows[i];
            const dateVal = String(row[colIdx.date] || "").trim();
            if (!dateVal || dateVal.includes("المجموع") || dateVal === "") continue;

            const status = String(row[colIdx.status] || "").trim();
            const arrival = String(row[colIdx.arrival] || "").trim();
            const departure = String(row[colIdx.departure] || "").trim();
            const actualHours = String(row[colIdx.actualHours] || "").trim();

            const isWeekend = dateVal.includes("الجمعة") || dateVal.includes("السبت");
            const isAbsent = status.includes("غياب");
            const isPermission = status.includes("إذن") || status.includes("استئذان") || status.includes("إجازة");
            const isAutoDepart = status.includes("تلقائي");
            const isComplete = status.includes("مكتملة");

            const arrivalMins = toMins(arrival);
            const departureMins = toMins(departure);

            // تأخر الصباح = وقت الحضور - وقت بدء الدوام
            const lateMins = (arrivalMins !== null && !isAbsent && !isWeekend)
              ? Math.max(0, arrivalMins - wsMinutes) : 0;

            // للانصراف التلقائي: النظام يضيف 14 ساعة على وقت الحضور
            // وقت الخروج الحقيقي = وقت الانصراف التلقائي (لأن النظام وضعه)
            // نحسب: وقت الانصراف التلقائي - وقت نهاية الدوام الرسمي
            const autoExtraMins = (isAutoDepart && departureMins !== null && !isAbsent && !isWeekend)
              ? Math.max(0, departureMins - weMinutes) : 0;

            // الانصراف المبكر = أقل من وقت نهاية الدوام (للأيام المكتملة فقط)
            const earlyDepartMins = (!isAutoDepart && !isAbsent && !isWeekend && departureMins !== null && departureMins < weMinutes)
              ? weMinutes - departureMins : 0;

            // تصنيف اليوم
            let dayType = "present";
            if (isWeekend) dayType = "weekend";
            else if (isAbsent) dayType = "absent";
            else if (isPermission) dayType = "permission";
            else if (isAutoDepart) dayType = "auto";
            else if (isComplete) dayType = "complete";

            records.push({
              date: dateVal, status, arrival, departure, actualHours,
              isWeekend, isAbsent, isPermission, isAutoDepart, isComplete,
              lateMins, earlyDepartMins, autoExtraMins,
              arrivalMins, departureMins, dayType,
            });
          }

          const workdays = records.filter(r => !r.isWeekend);
          const presentDays = workdays.filter(r => !r.isAbsent);
          const absenceDays = workdays.filter(r => r.isAbsent);
          const lateDays = workdays.filter(r => r.lateMins > 0);
          const earlyDays = workdays.filter(r => r.earlyDepartMins > 0);
          const autoDays = workdays.filter(r => r.isAutoDepart);
          const permDays = workdays.filter(r => r.isPermission);
          const totalLateMins = lateDays.reduce((s, r) => s + r.lateMins, 0);
          const totalEarlyMins = earlyDays.reduce((s, r) => s + r.earlyDepartMins, 0);
          const totalAutoExtraMins = autoDays.reduce((s, r) => s + r.autoExtraMins, 0);

          const stats = {
            totalDays: workdays.length,
            presentDays: presentDays.length,
            absences: absenceDays.length,
            permissions: permDays.length,
            latedays: lateDays.length,
            totalLateMins,
            avgLateMins: lateDays.length > 0 ? Math.round(totalLateMins / lateDays.length) : 0,
            earlyDays: earlyDays.length,
            totalEarlyMins,
            autoDeparts: autoDays.length,
            totalAutoExtraMins,
            avgAutoExtraMins: autoDays.length > 0 ? Math.round(totalAutoExtraMins / autoDays.length) : 0,
            attendanceRate: workdays.length > 0 ? Math.round((presentDays.length / workdays.length) * 100) : 0,
          };

          resolve({ empName, empId, empRole, dateRange, records, stats });
        } catch (err) { console.error(err); resolve(null); }
      });
  };


  // ════════════════════════════════════════════
  // منطق وضع الاستخراج الجماعي
  // ════════════════════════════════════════════
  const extDateSort = s => {
    const m = (s||"").match(/(\d{2})-(\d{2})-(\d{2})/);
    return m ? parseInt("20"+m[3]+m[2]+m[1]) : 0;
  };

  const extBuildStats = (recs) => {
    const wsM = toMins(workStart)||420, weM = toMins(workEnd)||840;
    const work  = recs.filter(r=>!r.wknd);
    const abs   = work.filter(r=>r.absent);
    const late  = work.filter(r=>r.lateM>0);
    const early = work.filter(r=>r.earlyM>0);
    const pres  = work.filter(r=>!r.absent);
    const totL  = late.reduce((s,r)=>s+r.lateM,0);
    return { total:work.length, pres:pres.length, abs:abs.length, absList:abs,
      late:late.length, lateList:late, totLat:totL, avgLat:late.length?Math.round(totL/late.length):0,
      early:early.length, auto:work.filter(r=>r.auto).length,
      rate:work.length?Math.round(pres.length/work.length*100):0 };
  };

  const extReadFile = async (file) => {
    try {
      const buf = await file.arrayBuffer();
      const XLSX = window.XLSX;
      const wb   = XLSX.read(new Uint8Array(buf),{type:"array"});
      const ws   = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws,{header:1,defval:""});
      let name="",id="",role="",period="";
      for(let i=0;i<Math.min(6,rows.length);i++){
        const cell=rows[i].find(c=>typeof c==="string"&&c.includes("من:"));
        if(cell){
          const lines=cell.split("\n");
          period=(lines.find(l=>l.includes("من:"))||"").trim();
          const info=lines.find(l=>l.includes("-")&&!l.includes("من:"))||"";
          const p=info.split("-").map(s=>s.trim());
          name=p[0]||"";id=p[1]||"";role=p[2]||""; break;
        }
      }
      let hr=-1;
      for(let i=0;i<rows.length;i++){if(rows[i].some(c=>String(c).includes("التاريخ"))){hr=i;break;}}
      if(hr===-1) return null;
      const H=rows[hr];
      const ci={d:H.findIndex(h=>String(h).includes("التاريخ")),s:H.findIndex(h=>String(h).includes("حالة")),
        a:H.findIndex(h=>String(h).includes("توقيت الحضور")),
        dp:H.findIndex(h=>String(h).includes("الإنصراف")||String(h).includes("الانصراف")),
        hr:H.findIndex(h=>String(h).includes("الفعلي"))};
      const wsM=toMins(workStart)||420, weM=toMins(workEnd)||840;
      const recs=[];
      for(let i=hr+1;i<rows.length;i++){
        const row=rows[i], date=String(row[ci.d]||"").trim();
        if(!date||date.includes("المجموع")) continue;
        const stat=String(row[ci.s]||"").trim(), arr=String(row[ci.a]||"").trim();
        const dep=String(row[ci.dp]||"").trim(), hrs=String(row[ci.hr]||"").trim();
        const arrM=toMins(arr), depM=toMins(dep);
        const wknd=date.includes("الجمعة")||date.includes("السبت");
        const absent=stat.includes("غياب"), auto=stat.includes("تلقائي");
        const perm=stat.includes("إذن")||stat.includes("استئذان")||stat.includes("إجازة");
        const lateM=(!absent&&!wknd&&arrM!==null)?Math.max(0,arrM-wsM):0;
        const earlyM=(!auto&&!absent&&!wknd&&depM!==null&&depM<weM)?weM-depM:0;
        recs.push({date,sort:extDateSort(date),stat,arr,dep,hrs,wknd,absent,auto,perm,lateM,earlyM,period,file:file.name});
      }
      return {name,id,role,period,file:file.name,recs};
    } catch(e){ console.error(e); return null; }
  };

  const extRebuild = (t, newFiles) => {
    const recs = newFiles.flatMap(f=>f.recs).sort((a,b)=>a.sort-b.sort);
    const first = newFiles[0]||{};
    return {...t, name:t.name||first.name||"", id:t.id||first.id||"", role:t.role||first.role||"",
      files:newFiles, recs, stats:extBuildStats(recs)};
  };

  const extAddTeacher = () => {
    const idx = teacherList.length;
    setTeacherList(prev=>[...prev,{name:"",id:"",role:"",files:[],recs:[],stats:extBuildStats([])}]);
    setSelTeacher(idx);
    setExtTab("abs");
  };

  const extRemoveTeacher = idx => {
    setTeacherList(prev=>prev.filter((_,i)=>i!==idx));
    setSelTeacher(prev=>prev===idx?-1:prev>idx?prev-1:prev);
  };

  const extUpload = async (files) => {
    if(!files||files.length===0||selTeacher<0) return;
    setExtBusy(true);
    await loadXLSX();
    const parsed=[];
    for(const f of Array.from(files)){
      const res=await extReadFile(f);
      if(res) parsed.push(res);
    }
    setTeacherList(prev=>prev.map((t,i)=>{
      if(i!==selTeacher) return t;
      const existing=new Set(t.files.map(f=>f.file));
      const fresh=parsed.filter(p=>!existing.has(p.file));
      return extRebuild(t,[...t.files,...fresh]);
    }));
    setExtBusy(false);
  };

  const extRemoveFile = fname => {
    if(selTeacher<0) return;
    setTeacherList(prev=>prev.map((t,i)=>{
      if(i!==selTeacher) return t;
      const files=t.files.filter(f=>f.file!==fname);
      return extRebuild(t,files);
    }));
  };

  const extHeatColor = r =>
    r.wknd?"#f3f4f6":r.absent?"#fca5a5":r.lateM>=60?"#f97316":r.lateM>0?"#fcd34d":r.auto?"#93c5fd":"#bbf7d0";

  const extPrint = (teacher,st) => {
    if(!teacher||!st) return;
    const periods=teacher.files.map(f=>f.period).filter(Boolean).join(" · ");
    const absR=(st.absList||[]).map((r,i)=>`<tr class="${i%2?"":"alt"}"><td>${i+1}</td><td class="rt">${r.date}</td>
      <td><span class="ab">غياب</span></td><td>—</td><td>—</td><td class="sm">${r.period||""}</td></tr>`).join("");
    const latR=(st.lateList||[]).map((r,i)=>{
      const lh=Math.floor(r.lateM/60),lm=r.lateM%60,ls=lh>0?lh+"س "+lm+"د":lm+"د";
      return `<tr class="${i%2?"":"alt"}"><td>${i+1}</td><td class="rt">${r.date}</td>
      <td>${r.arr||"—"}</td><td class="grn">${workStart}</td><td><span class="lt">${ls}</span></td>
      <td>${r.dep||"—"}${r.auto?" (تلقائي)":""}</td><td class="sm">${r.period||""}</td></tr>`;}).join("");
    const w=window.open("","_blank"); if(!w) return;
    w.document.write(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>تقرير ${teacher.name||"المعلم"}</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:Arial;direction:rtl;padding:20px;font-size:12px}
    .h{background:linear-gradient(135deg,#1B3A6B,#2E6DA4);color:#fff;border-radius:12px;padding:16px 20px;margin-bottom:14px}
    .h h1{font-size:16px;font-weight:900}.h p{opacity:.85;font-size:11px;margin-top:3px}
    .ks{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:14px}
    .k{border-radius:9px;padding:9px;text-align:center;border:2px solid}.k .v{font-size:20px;font-weight:900}.k .l{font-size:9px;margin-top:2px}
    .kr{border-color:#fca5a5;background:#fff1f2}.kr .v{color:#dc2626}
    .ka{border-color:#fcd34d;background:#fffbeb}.ka .v{color:#d97706}
    .kg{border-color:#6ee7b7;background:#f0fdf4}.kg .v,.grn{color:#059669}
    .kk{border-color:#d1d5db;background:#f9fafb}.kk .v{color:#374151}
    .st{font-weight:900;font-size:12px;padding:8px 12px;border-radius:8px;margin-bottom:8px;color:#fff}
    .sa{background:linear-gradient(135deg,#dc2626,#991b1b)}.sl{background:linear-gradient(135deg,#d97706,#92400e)}
    table{width:100%;border-collapse:collapse}th{padding:6px;font-size:10px;font-weight:800;text-align:center;color:#fff}
    .ta th{background:#dc2626}.tl th{background:#d97706}
    td{padding:5px;font-size:11px;text-align:center;border-bottom:1px solid #f0f0f0}
    .rt{text-align:right}.alt td{background:#fafafa}.sm{font-size:9px;color:#9ca3af}
    .ab{background:#fee2e2;color:#991b1b;padding:1px 7px;border-radius:999px;font-weight:800;font-size:10px}
    .lt{background:#fef3c7;color:#92400e;padding:1px 7px;border-radius:999px;font-weight:800;font-size:10px}
    .fa{background:#dc2626;color:#fff;font-weight:900}.fl{background:#d97706;color:#fff;font-weight:900}
    .sigs{display:flex;gap:32px;margin-top:20px;padding-top:14px;border-top:2px dashed #e5e7eb}
    .sig{text-align:center;flex:1}.sig .lb{color:#6b7280;font-size:10px;margin-bottom:20px}
    .sig .ln{border-top:1px solid #374151;padding-top:4px;font-weight:900;font-size:11px}
    @page{size:A4;margin:1.2cm}</style></head><body>
    <div class="h"><h1>📊 تقرير استخراج الغياب والتأخر — ${SP.name}</h1>
    <p><strong>${teacher.name||"—"}</strong> · ${teacher.id||""} · ${teacher.role||""}</p>
    <p>الفترات: ${periods} · ${teacher.files.length} ملف · ${st.total} يوم دوام</p></div>
    <div class="ks">
      <div class="k kr"><div class="v">${st.abs}</div><div class="l">أيام الغياب</div></div>
      <div class="k ka"><div class="v">${st.late}</div><div class="l">أيام التأخر</div></div>
      <div class="k ka"><div class="v">${st.totLat}</div><div class="l">دقائق التأخر</div></div>
      <div class="k kg"><div class="v">${st.rate}%</div><div class="l">نسبة الحضور</div></div>
      <div class="k kk"><div class="v">${st.total}</div><div class="l">أيام الدوام</div></div>
    </div>
    ${st.abs>0?`<div class="st sa">❌ أيام الغياب (${st.abs}) — من الأقدم إلى الأحدث</div>
    <table class="ta"><thead><tr><th>م</th><th>اليوم والتاريخ</th><th>الحالة</th><th>حضور</th><th>انصراف</th><th>الفترة</th></tr></thead>
    <tbody>${absR}</tbody><tfoot><tr class="fa"><td colspan="5" class="rt">الإجمالي</td><td>${st.abs} يوم</td></tr></tfoot></table>`:""}
    ${st.late>0?`<div class="st sl" style="margin-top:12px">⚠️ أيام التأخر (${st.late}) — من الأقدم إلى الأحدث</div>
    <table class="tl"><thead><tr><th>م</th><th>اليوم والتاريخ</th><th>وقت الحضور</th><th>المفترض</th><th>مدة التأخر</th><th>الانصراف</th><th>الفترة</th></tr></thead>
    <tbody>${latR}</tbody><tfoot><tr class="fl"><td colspan="4" class="rt">المجموع</td><td>${st.totLat} دقيقة</td><td colspan="2">متوسط ${st.avgLat}د/يوم</td></tr></tfoot></table>`:""}
    <div class="sigs">
      <div class="sig"><div class="lb">توقيع الموظف</div><div class="ln">__________________</div></div>
      <div class="sig"><div class="lb">مدير المدرسة</div><div class="ln">${SP.principalShort}</div></div>
      <div class="sig"><div class="lb">التاريخ</div><div class="ln">__________________</div></div>
    </div>
    <script>window.onload=()=>window.print();</script></body></html>`);
    w.document.close();
  };

  const handleFiles = async (files) => {
    setLoading(true);
    await loadXLSX();
    const results = [];
    for (const file of files) {
      const emp = await parseExcel(file);
      if (emp) results.push(emp);
    }
    setEmployees(results);
    setSelectedEmp(results[0] || null);
    setLoading(false);
  };

  const printReport = (emp) => {
    const rating = getRating(emp.stats);
    const ratingBar = (val, max, color) =>
      `<div style="background:#f0f0f0;border-radius:4px;height:10px;width:100%;margin-top:4px">
        <div style="background:${color};height:10px;border-radius:4px;width:${Math.min(100,Math.round(val/max*100))}%"></div>
      </div>`;

    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"/>
    <title>تقرير حضور ${emp.empName}</title>
    <style>
      *{box-sizing:border-box;margin:0;padding:0;}
      body{font-family:'Segoe UI',Tahoma,Arial,sans-serif;direction:rtl;padding:20px;font-size:11px;color:#111;}
      .header{background:linear-gradient(135deg,#0d9488,#065f46);color:white;padding:16px 20px;border-radius:10px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;}
      .header h1{font-size:16px;font-weight:800;} .header p{opacity:.8;font-size:11px;margin-top:2px;}
      .rating-badge{background:rgba(255,255,255,.2);padding:8px 14px;border-radius:8px;text-align:center;}
      .rating-badge .score{font-size:24px;font-weight:900;} .rating-badge .lbl{font-size:10px;opacity:.9;}
      .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px;}
      .stat{border:1.5px solid #e5e7eb;border-radius:8px;padding:8px;text-align:center;}
      .stat .val{font-size:18px;font-weight:900;} .stat .lbl{font-size:9px;color:#666;margin-top:1px;}
      .stat.red{border-color:#fca5a5;background:#fff1f2;} .stat.red .val{color:#dc2626;}
      .stat.amber{border-color:#fcd34d;background:#fffbeb;} .stat.amber .val{color:#d97706;}
      .stat.green{border-color:#6ee7b7;background:#f0fdf4;} .stat.green .val{color:#059669;}
      .stat.blue{border-color:#93c5fd;background:#eff6ff;} .stat.blue .val{color:#2563eb;}
      .stat.orange{border-color:#fdba74;background:#fff7ed;} .stat.orange .val{color:#ea580c;}
      .section{margin-bottom:14px;}
      .section-title{font-weight:800;font-size:12px;color:#0d9488;border-right:3px solid #0d9488;padding-right:8px;margin-bottom:8px;}
      table{width:100%;border-collapse:collapse;}
      th{background:#0d9488;color:white;padding:6px 4px;font-size:9px;font-weight:700;text-align:center;}
      td{padding:5px 4px;text-align:center;font-size:10px;border-bottom:1px solid #f0f0f0;}
      .row-absent td{background:#fff1f2;color:#991b1b;}
      .row-late td{background:#fffbeb;}
      .row-auto td{background:#eff6ff;}
      .row-weekend td{background:#f9fafb;color:#9ca3af;}
      .badge{display:inline-block;padding:1px 5px;border-radius:8px;font-size:9px;font-weight:700;}
      .b-absent{background:#fee2e2;color:#991b1b;} .b-late{background:#fef3c7;color:#92400e;}
      .b-ok{background:#d1fae5;color:#065f46;} .b-auto{background:#dbeafe;color:#1e40af;}
      .b-weekend{background:#f3f4f6;color:#6b7280;} .b-early{background:#ffedd5;color:#c2410c;}
      .footer{margin-top:16px;text-align:center;font-size:9px;color:#9ca3af;border-top:1px dashed #ccc;padding-top:8px;}
      @media print{body{padding:8px;}}
    </style></head><body>

    <div class="header">
      <div>
        <h1>🏫 تقرير الحضور والانصراف</h1>
        <p>${SP.name}</p>
        <p style="margin-top:6px;font-size:13px;font-weight:700;">${emp.empName}</p>
        <p>${emp.empId}${emp.empRole ? " — " + emp.empRole : ""}</p>
        <p style="margin-top:2px;opacity:.7;">${emp.dateRange}</p>
      </div>
      <div class="rating-badge">
        <div>${rating.icon}</div>
        <div class="score">${rating.score}%</div>
        <div class="lbl">${rating.label}</div>
      </div>
    </div>

    <div class="stats">
      <div class="stat green"><div class="val">${emp.stats.attendanceRate}%</div><div class="lbl">نسبة الحضور</div></div>
      <div class="stat"><div class="val">${emp.stats.totalDays}</div><div class="lbl">أيام الدوام</div></div>
      <div class="stat green"><div class="val">${emp.stats.presentDays}</div><div class="lbl">أيام الحضور</div></div>
      <div class="stat red"><div class="val">${emp.stats.absences}</div><div class="lbl">أيام الغياب</div></div>
      <div class="stat amber"><div class="val">${emp.stats.latedays}</div><div class="lbl">أيام التأخر</div></div>
      <div class="stat amber"><div class="val">${emp.stats.totalLateMins}د</div><div class="lbl">إجمالي دقائق التأخر</div></div>
      <div class="stat amber"><div class="val">${emp.stats.avgLateMins}د</div><div class="lbl">متوسط التأخر</div></div>
      <div class="stat blue"><div class="val">${emp.stats.autoDeparts}</div><div class="lbl">انصراف تلقائي</div></div>
      <div class="stat orange"><div class="val">${emp.stats.earlyDays}</div><div class="lbl">انصراف مبكر</div></div>
      <div class="stat orange"><div class="val">${emp.stats.totalEarlyMins}د</div><div class="lbl">إجمالي الانصراف المبكر</div></div>
      <div class="stat blue"><div class="val">${emp.stats.totalAutoExtraMins > 0 ? Math.floor(emp.stats.totalAutoExtraMins/60)+"س" : "0"}</div><div class="lbl">وقت تلقائي إضافي</div></div>
      <div class="stat"><div class="val">${emp.stats.permissions}</div><div class="lbl">الاستئذانات</div></div>
    </div>

    <div class="section">
      <div class="section-title">السجل التفصيلي اليومي</div>
      <table>
        <tr>
          <th>#</th><th>التاريخ</th><th>الحالة</th>
          <th>توقيت الحضور</th><th>تأخر الصباح</th>
          <th>توقيت الانصراف</th><th>الانصراف التلقائي (إضافي)</th>
          <th>انصراف مبكر</th><th>ساعات الدوام الفعلي</th>
        </tr>
        ${emp.records.map((r, i) => {
          let cls = "";
          if (r.isWeekend) cls = "row-weekend";
          else if (r.isAbsent) cls = "row-absent";
          else if (r.isAutoDepart) cls = "row-auto";
          else if (r.lateMins > 0) cls = "row-late";

          let badgeCls = "b-ok";
          if (r.isWeekend) badgeCls = "b-weekend";
          else if (r.isAbsent) badgeCls = "b-absent";
          else if (r.isAutoDepart) badgeCls = "b-auto";
          else if (r.lateMins > 0) badgeCls = "b-late";
          else if (r.earlyDepartMins > 0) badgeCls = "b-early";

          const lateCell = r.lateMins > 0 ? `<span style="color:#d97706;font-weight:700">${r.lateMins}د</span>` : (r.isAbsent||r.isWeekend?"—":"✅");
          const autoCell = r.isAutoDepart && r.autoExtraMins > 0 ? `<span style="color:#2563eb;font-weight:700">${Math.floor(r.autoExtraMins/60)}س${r.autoExtraMins%60>0?" "+r.autoExtraMins%60+"د":""} إضافي</span>` : "—";
          const earlyCell = r.earlyDepartMins > 0 ? `<span style="color:#ea580c;font-weight:700">${r.earlyDepartMins}د مبكر</span>` : "—";

          return `<tr class="${cls}">
            <td>${i+1}</td>
            <td style="text-align:right;padding-right:6px">${r.date}</td>
            <td><span class="badge ${badgeCls}">${r.status}</span></td>
            <td>${r.arrival}</td><td>${lateCell}</td>
            <td>${r.departure}</td><td>${autoCell}</td>
            <td>${earlyCell}</td><td>${r.actualHours}</td>
          </tr>`;
        }).join("")}
      </table>
    </div>
    <div class="footer">تاريخ الطباعة: ${new Date().toLocaleDateString("ar-SA")} — وقت بدء الدوام: ${workStart} — وقت الانتهاء: ${workEnd}</div>
    </body></html>`);
  };

  const emp = selectedEmp;
  const rating = emp ? getRating(emp.stats) : null;

  const StatCard = ({ icon, label, value, color, sub }) => (
    <div className={"rounded-2xl p-4 border-2 text-center " + color}>
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-xl font-black">{value}</div>
      <div className="text-xs font-bold opacity-70 mt-0.5">{label}</div>
      {sub && <div className="text-xs opacity-50 mt-0.5">{sub}</div>}
    </div>
  );

  return (
    <div>
      {/* ── تبديل الوضع ── */}
      <div className="flex gap-3 mb-5">
        <button onClick={()=>setPageMode("single")}
          className={"flex-1 py-3 rounded-2xl font-black text-sm border-2 transition-all shadow-sm " +
            (pageMode==="single"?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-600 border-gray-200 hover:border-blue-300")}>
          📊 تحليل الحضور الفردي
        </button>
        <button onClick={()=>setPageMode("extract")}
          className={"flex-1 py-3 rounded-2xl font-black text-sm border-2 transition-all shadow-sm " +
            (pageMode==="extract"?"bg-purple-600 text-white border-purple-600":"bg-white text-gray-600 border-gray-200 hover:border-purple-300")}>
          📋 استخراج الغياب والتأخر
        </button>
      </div>

      {pageMode === "single" && <>
      <div className="page-header-bar mb-5" style={{background:"linear-gradient(135deg,#0369a1,#1e3a5f)"}}>
        <h2 className="text-2xl font-black">📊 تحليل الحضور والانصراف</h2>
        <p className="opacity-80 text-sm mt-1">تقرير شامل ودقيق لحضور الموظف</p>
      </div>

      {/* إعدادات الدوام */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
        <p className="text-xs font-black text-gray-500 mb-3">⚙️ إعدادات أوقات الدوام</p>
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className={cx.label}>⏰ بداية الدوام</label>
            <input type="time" value={workStart} onChange={e => setWorkStart(e.target.value)}
              className="px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm font-bold" />
          </div>
          <div>
            <label className={cx.label}>🏁 نهاية الدوام الرسمي</label>
            <input type="time" value={workEnd} onChange={e => setWorkEnd(e.target.value)}
              className="px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm font-bold" />
          </div>
          <div>
            <label className={cx.label}>🕐 صيغة الوقت</label>
            <select value={timeFormat} onChange={e => setTimeFormat(e.target.value)}
              className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm font-bold bg-white">
              <option value="24">24 ساعة</option>
              <option value="12">12 ساعة (ص/م)</option>
            </select>
          </div>
          <div className="text-xs text-blue-600 bg-blue-50 rounded-xl px-3 py-2 font-bold">
            💡 الانصراف التلقائي = النظام يضيف 14س على وقت الحضور<br/>
            الوقت الإضافي = وقت الانصراف التلقائي − نهاية الدوام الرسمي
          </div>
        </div>
      </div>

      {/* رفع الملفات */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-5">
        <label className="block cursor-pointer">
          <div className="border-2 border-dashed border-blue-300 rounded-2xl p-6 text-center hover:border-blue-500 hover:bg-blue-50 transition-all">
            <div className="text-4xl mb-2">📥</div>
            <p className="font-black text-gray-700 mb-1">ارفع ملف Excel للحضور والانصراف</p>
            <p className="text-xs text-gray-400 mb-3">يمكن رفع أكثر من ملف لتحليل عدة موظفين</p>
            <span className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm">اختر الملفات (.xlsx)</span>
            <input type="file" accept=".xlsx,.xls" multiple className="hidden"
              onChange={e => handleFiles(Array.from(e.target.files))} />
          </div>
        </label>
        {loading && <div className="text-center mt-3 text-blue-600 font-bold animate-pulse">⏳ جاري تحليل البيانات...</div>}
      </div>

      {/* قائمة الموظفين */}
      {employees.length > 1 && (
        <div className="flex gap-2 mb-4 flex-wrap">
          {employees.map((e, i) => (
            <button key={i} onClick={() => setSelectedEmp(e)}
              className={"px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-all " +
                (selectedEmp?.empName === e.empName ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 border-gray-200 hover:border-blue-300")}>
              👤 {e.empName}
            </button>
          ))}
        </div>
      )}

      {/* التقرير */}
      {emp && rating && (
        <div>
          {/* رأس الموظف */}
          <div className="bg-gradient-to-l from-blue-800 to-blue-950 rounded-2xl p-5 mb-5 text-white">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-xl font-black mb-0.5">{emp.empName}</h3>
                <p className="opacity-70 text-sm">{emp.empId}{emp.empRole ? " — " + emp.empRole : ""}</p>
                {emp.dateRange && <p className="opacity-60 text-xs mt-1">{emp.dateRange}</p>}
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                {/* تقييم المستوى */}
                <div className={`px-5 py-3 rounded-2xl text-center ${rating.color}`}>
                  <div className="text-3xl">{rating.icon}</div>
                  <div className="text-2xl font-black">{rating.score}%</div>
                  <div className="text-xs font-black mt-0.5">{rating.label}</div>
                </div>
                {/* نسبة الحضور */}
                <div className="text-center">
                  <div className="text-4xl font-black text-green-300">{emp.stats.attendanceRate}%</div>
                  <div className="text-xs opacity-70">نسبة الحضور</div>
                  <div className="w-24 h-2 bg-white bg-opacity-20 rounded-full mt-1 overflow-hidden">
                    <div className="h-full rounded-full bg-green-400 transition-all" style={{width: emp.stats.attendanceRate+"%"}}/>
                  </div>
                </div>
                <button onClick={() => printReport(emp)}
                  className="px-4 py-2.5 rounded-xl bg-white text-blue-700 font-black text-sm hover:bg-blue-50">
                  🖨️ طباعة
                </button>
              </div>
            </div>
          </div>

          {/* بطاقات الإحصاء */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-5">
            <StatCard icon="📅" label="أيام الدوام" value={emp.stats.totalDays} color="bg-blue-50 text-blue-700 border-blue-200" />
            <StatCard icon="✅" label="أيام الحضور" value={emp.stats.presentDays} color="bg-green-50 text-green-700 border-green-200" />
            <StatCard icon="❌" label="أيام الغياب" value={emp.stats.absences} color="bg-red-50 text-red-700 border-red-200"
              sub={emp.stats.totalDays > 0 ? Math.round(emp.stats.absences/emp.stats.totalDays*100)+"% من الأيام" : ""} />
            <StatCard icon="🙋" label="الاستئذانات" value={emp.stats.permissions} color="bg-purple-50 text-purple-700 border-purple-200" />
            <StatCard icon="⚠️" label="أيام التأخر" value={emp.stats.latedays} color="bg-amber-50 text-amber-700 border-amber-200" />
            <StatCard icon="⏱️" label="إجمالي دقائق التأخر" value={emp.stats.totalLateMins + "د"} color="bg-amber-50 text-amber-700 border-amber-200"
              sub={"متوسط " + emp.stats.avgLateMins + "د/يوم"} />
            <StatCard icon="🔄" label="انصراف تلقائي" value={emp.stats.autoDeparts} color="bg-blue-50 text-blue-700 border-blue-200"
              sub={"وقت إضافي: " + fmtMins(emp.stats.totalAutoExtraMins)} />
            <StatCard icon="🏃" label="انصراف مبكر" value={emp.stats.earlyDays} color="bg-orange-50 text-orange-700 border-orange-200"
              sub={emp.stats.totalEarlyMins + "د إجمالي"} />
          </div>

          {/* تبويبات */}
          <div className="flex gap-2 mb-4 flex-wrap">
            {[{id:"summary",label:"📈 ملخص بصري"},{id:"details",label:"📋 السجل التفصيلي"},{id:"auto",label:"🔄 الانصراف التلقائي"}].map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={"px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-all " +
                  (activeTab===t.id?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-600 border-gray-200 hover:border-blue-300")}>
                {t.label}
              </button>
            ))}
          </div>

          {/* ملخص بصري */}
          {activeTab === "summary" && (
            <div className="space-y-4">
              {/* شريط الحضور */}
              <div className={cx.card}>
                <h4 className="font-black text-gray-800 mb-4">📊 توزيع أيام الدوام</h4>
                <div className="space-y-3">
                  {[
                    { label: "أيام الحضور", val: emp.stats.presentDays, total: emp.stats.totalDays, color: "bg-green-500", textColor: "text-green-700" },
                    { label: "أيام الغياب", val: emp.stats.absences, total: emp.stats.totalDays, color: "bg-red-500", textColor: "text-red-700" },
                    { label: "أيام التأخر", val: emp.stats.latedays, total: emp.stats.presentDays, color: "bg-amber-500", textColor: "text-amber-700" },
                    { label: "انصراف تلقائي", val: emp.stats.autoDeparts, total: emp.stats.presentDays, color: "bg-blue-500", textColor: "text-blue-700" },
                    { label: "انصراف مبكر", val: emp.stats.earlyDays, total: emp.stats.presentDays, color: "bg-orange-500", textColor: "text-orange-700" },
                  ].map(item => (
                    <div key={item.label}>
                      <div className="flex justify-between mb-1">
                        <span className={"text-xs font-bold " + item.textColor}>{item.label}</span>
                        <span className={"text-xs font-black " + item.textColor}>{item.val} ({item.total > 0 ? Math.round(item.val/item.total*100) : 0}%)</span>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div className={"h-full rounded-full transition-all " + item.color}
                          style={{width: (item.total ? Math.min(100, item.val/item.total*100) : 0)+"%"}}/>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ملخص التأخر والانصراف */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-amber-100">
                  <h4 className="font-black text-amber-800 mb-3">⏱️ تفاصيل التأخر الصباحي</h4>
                  {emp.stats.latedays === 0
                    ? <p className="text-green-600 font-bold text-sm">✅ لا يوجد تأخر مسجّل</p>
                    : <div>
                        {/* جدول الأيام المتأخرة */}
                        <div className="overflow-x-auto mb-4 rounded-xl border border-amber-200">
                          <table className="w-full text-xs">
                            <thead>
                              <tr className="bg-amber-500 text-white">
                                <th className="px-3 py-2 text-right font-black">#</th>
                                <th className="px-3 py-2 text-right font-black whitespace-nowrap">التاريخ</th>
                                <th className="px-3 py-2 text-center font-black whitespace-nowrap">من (الحضور)</th>
                                <th className="px-3 py-2 text-center font-black whitespace-nowrap">إلى (بداية الدوام)</th>
                                <th className="px-3 py-2 text-center font-black whitespace-nowrap">دقائق التأخر</th>
                              </tr>
                            </thead>
                            <tbody>
                              {emp.records.filter(r => r.lateMins > 0).map((r, i) => (
                                <tr key={i} className={i%2===0?"bg-amber-50":"bg-white"}>
                                  <td className="px-3 py-2 text-right font-black text-amber-700">{i+1}</td>
                                  <td className="px-3 py-2 text-right font-bold text-gray-700 whitespace-nowrap">{r.date}</td>
                                  <td className="px-3 py-2 text-center font-black text-amber-600">{fmtTime(r.arrival)}</td>
                                  <td className="px-3 py-2 text-center font-bold text-gray-500">{fmtTime(workStart)}</td>
                                  <td className="px-3 py-2 text-center">
                                    <span className="bg-amber-100 text-amber-800 font-black px-2 py-0.5 rounded-full">{r.lateMins} د</span>
                                  </td>
                                </tr>
                              ))}
                              {/* صف المجموع */}
                              <tr className="bg-amber-600 text-white font-black">
                                <td colSpan={4} className="px-3 py-2 text-right">المجموع</td>
                                <td className="px-3 py-2 text-center">{emp.stats.totalLateMins} دقيقة</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        {/* الإحصاء */}
                        <div className="space-y-2 text-sm border-t border-amber-100 pt-3">
                          <div className="flex justify-between"><span className="text-gray-500">أيام التأخر:</span><span className="font-black text-amber-700">{emp.stats.latedays} يوم</span></div>
                          <div className="flex justify-between"><span className="text-gray-500">إجمالي الدقائق:</span><span className="font-black text-amber-700">{emp.stats.totalLateMins} دقيقة</span></div>
                          <div className="flex justify-between"><span className="text-gray-500">متوسط التأخر:</span><span className="font-black text-amber-700">{emp.stats.avgLateMins} دقيقة/يوم</span></div>
                          <div className="flex justify-between"><span className="text-gray-500">معدل التأخر:</span><span className="font-black text-amber-700">{Math.round(emp.stats.latedays/emp.stats.totalDays*100)}% من أيام الدوام</span></div>
                        </div>
                      </div>
                  }
                </div>
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100">
                  <h4 className="font-black text-blue-800 mb-3">🔄 تفاصيل الانصراف التلقائي</h4>
                  {emp.stats.autoDeparts === 0
                    ? <p className="text-green-600 font-bold text-sm">✅ لا يوجد انصراف تلقائي</p>
                    : <div className="space-y-2 text-sm">
                        <div className="flex justify-between"><span className="text-gray-500">عدد الأيام:</span><span className="font-black text-blue-700">{emp.stats.autoDeparts} يوم</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">الوقت الإضافي المجمّع:</span><span className="font-black text-blue-700">{fmtMins(emp.stats.totalAutoExtraMins)}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">متوسط الوقت الإضافي:</span><span className="font-black text-blue-700">{fmtMins(emp.stats.avgAutoExtraMins)}/يوم</span></div>
                        <div className="text-xs text-blue-500 mt-2 bg-blue-50 rounded-lg p-2">💡 الانصراف التلقائي = النظام لم يسجّل خروجاً فعلياً فأضاف 14 ساعة على الحضور. الوقت الإضافي = ما بعد {workEnd}</div>
                      </div>
                  }
                </div>
              </div>
            </div>
          )}

          {/* السجل التفصيلي */}
          {activeTab === "details" && (
            <div className={cx.cardSm}>
              <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-black text-gray-800">السجل التفصيلي اليومي</h3>
                <div className="flex gap-2 text-xs flex-wrap">
                  <span className="px-2 py-1 rounded-full bg-red-100 text-red-700 font-bold">❌ غياب</span>
                  <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-700 font-bold">⚠️ تأخر</span>
                  <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 font-bold">🔄 تلقائي</span>
                  <span className="px-2 py-1 rounded-full bg-orange-100 text-orange-700 font-bold">🏃 مبكر</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr style={{background:"linear-gradient(135deg,#1e40af,#1e3a5f)"}} className="text-white">
                      <th className="px-3 py-3 text-right font-black whitespace-nowrap">التاريخ</th>
                      <th className="px-3 py-3 text-center font-black whitespace-nowrap">الحالة</th>
                      <th className="px-3 py-3 text-center font-black whitespace-nowrap">وقت الحضور</th>
                      <th className="px-3 py-3 text-center font-black whitespace-nowrap">تأخر الصباح</th>
                      <th className="px-3 py-3 text-center font-black whitespace-nowrap">وقت الانصراف</th>
                      <th className="px-3 py-3 text-center font-black whitespace-nowrap">وقت تلقائي إضافي</th>
                      <th className="px-3 py-3 text-center font-black whitespace-nowrap">انصراف مبكر</th>
                      <th className="px-3 py-3 text-center font-black whitespace-nowrap">ساعات الدوام</th>
                    </tr>
                  </thead>
                  <tbody>
                    {emp.records.map((r, i) => {
                      const rowBg = r.isWeekend ? "bg-gray-50 text-gray-400"
                        : r.isAbsent ? "bg-red-50"
                        : r.isAutoDepart ? "bg-blue-50/40"
                        : r.lateMins > 0 ? "bg-amber-50"
                        : i % 2 === 0 ? "" : "bg-slate-50/50";
                      return (
                        <tr key={i} className={rowBg}>
                          <td className="px-3 py-2.5 text-right font-bold whitespace-nowrap">{r.date}</td>
                          <td className="px-3 py-2.5 text-center">
                            {r.isWeekend ? <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-bold text-xs">إجازة</span>
                              : r.isAbsent ? <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-bold text-xs">غياب</span>
                              : r.isAutoDepart ? <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-bold text-xs">تلقائي</span>
                              : r.isPermission ? <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-bold text-xs">استئذان</span>
                              : <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-bold text-xs">مكتملة</span>}
                          </td>
                          <td className="px-3 py-2.5 text-center font-bold">
                            {r.arrival === "-" ? <span className="text-gray-300">—</span>
                              : <span className={r.lateMins > 0 ? "text-amber-600" : "text-green-600"}>{fmtTime(r.arrival)}</span>}
                          </td>
                          <td className="px-3 py-2.5 text-center font-black">
                            {r.isWeekend || r.isAbsent ? <span className="text-gray-300">—</span>
                              : r.lateMins > 0 ? <span className="text-amber-600">⚠️ {r.lateMins}د</span>
                              : <span className="text-green-500">✅</span>}
                          </td>
                          <td className="px-3 py-2.5 text-center font-bold">
                            {r.departure === "-" ? <span className="text-gray-300">—</span>
                              : <span className={r.isAutoDepart ? "text-blue-600" : "text-gray-700"}>{fmtTime(r.departure)}</span>}
                          </td>
                          <td className="px-3 py-2.5 text-center font-black">
                            {r.isAutoDepart && r.autoExtraMins > 0
                              ? <span className="text-blue-600">+{fmtMins(r.autoExtraMins)}</span>
                              : <span className="text-gray-300">—</span>}
                          </td>
                          <td className="px-3 py-2.5 text-center font-black">
                            {r.earlyDepartMins > 0 ? <span className="text-orange-600">🏃 {r.earlyDepartMins}د</span>
                              : r.isAutoDepart ? <span className="text-blue-400 text-xs">تلقائي</span>
                              : r.isAbsent || r.isWeekend ? <span className="text-gray-300">—</span>
                              : <span className="text-green-500">✅</span>}
                          </td>
                          <td className="px-3 py-2.5 text-center font-bold text-gray-700">{r.actualHours}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* تفاصيل الانصراف التلقائي */}
          {activeTab === "auto" && (
            <div>
              <div className="bg-blue-50 rounded-2xl p-4 mb-4 border border-blue-200">
                <p className="font-black text-blue-800 text-sm mb-1">📌 كيف يعمل الانصراف التلقائي؟</p>
                <p className="text-blue-700 text-xs leading-relaxed">
                  عندما لا يُسجَّل انصراف فعلي، يضيف النظام تلقائياً 14 ساعة على وقت الحضور.<br/>
                  مثال: حضور 06:39 → انصراف تلقائي 20:39<br/>
                  الوقت الإضافي = وقت الانصراف التلقائي (20:39) - نهاية الدوام الرسمي ({workEnd}) = {toMins("20:39") !== null ? fmtMins((toMins("20:39") || 0) - (toMins(workEnd) || 0)) : "—"}
                </p>
              </div>
              {emp.stats.autoDeparts === 0
                ? <div className={cx.empty}><div className="text-4xl mb-2">✅</div><p className="font-bold">لا يوجد انصراف تلقائي</p></div>
                : (
                  <div className={cx.cardSm}>
                    <div className="px-5 py-3 bg-blue-600 text-white flex justify-between items-center">
                      <span className="font-black">أيام الانصراف التلقائي ({emp.stats.autoDeparts} يوم)</span>
                      <span className="text-sm opacity-80">الوقت الإضافي الإجمالي: {fmtMins(emp.stats.totalAutoExtraMins)}</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-blue-50">
                          <tr>
                            <th className="px-4 py-2.5 text-right text-xs font-black text-blue-800">التاريخ</th>
                            <th className="px-4 py-2.5 text-center text-xs font-black text-blue-800">وقت الحضور</th>
                            <th className="px-4 py-2.5 text-center text-xs font-black text-blue-800">وقت الانصراف التلقائي</th>
                            <th className="px-4 py-2.5 text-center text-xs font-black text-blue-800">نهاية الدوام الرسمي</th>
                            <th className="px-4 py-2.5 text-center text-xs font-black text-blue-800">الوقت الإضافي</th>
                            <th className="px-4 py-2.5 text-center text-xs font-black text-blue-800">التأخر الصباحي</th>
                          </tr>
                        </thead>
                        <tbody>
                          {emp.records.filter(r => r.isAutoDepart).map((r, i) => (
                            <tr key={i} className={i%2===0?"":"bg-blue-50/30"}>
                              <td className="px-4 py-2.5 text-right font-bold text-gray-700 whitespace-nowrap">{r.date}</td>
                              <td className="px-4 py-2.5 text-center font-bold text-green-600">{fmtTime(r.arrival)}</td>
                              <td className="px-4 py-2.5 text-center font-bold text-blue-600">{fmtTime(r.departure)}</td>
                              <td className="px-4 py-2.5 text-center font-bold text-gray-500">{fmtTime(workEnd)}</td>
                              <td className="px-4 py-2.5 text-center font-black text-blue-700">
                                {r.autoExtraMins > 0 ? <span className="bg-blue-100 px-2 py-0.5 rounded-full">+{fmtMins(r.autoExtraMins)}</span> : "—"}
                              </td>
                              <td className="px-4 py-2.5 text-center font-black">
                                {r.lateMins > 0 ? <span className="text-amber-600">⚠️ {r.lateMins}د</span> : <span className="text-green-500">✅</span>}
                              </td>
                            </tr>
                          ))}
                          <tr className="bg-blue-100 font-black">
                            <td colSpan={4} className="px-4 py-2.5 text-right text-blue-800">الإجمالي</td>
                            <td className="px-4 py-2.5 text-center text-blue-800">+{fmtMins(emp.stats.totalAutoExtraMins)}</td>
                            <td className="px-4 py-2.5 text-center text-amber-700">{emp.records.filter(r=>r.isAutoDepart&&r.lateMins>0).reduce((s,r)=>s+r.lateMins,0)}د</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
      )}

      {employees.length === 0 && !loading && (
        <div className="bg-white rounded-2xl p-12 text-center text-gray-400 border border-dashed border-gray-200">
          <div className="text-5xl mb-3">📊</div>
          <p className="font-black text-gray-500 text-lg mb-1">ارفع ملف Excel للبدء</p>
          <p className="text-sm">قم برفع تقرير الحضور والانصراف من نظام نور أو أي نظام آخر</p>
        </div>
      )}
      </>}

      {/* ══════════════ وضع الاستخراج الجماعي ══════════════ */}
      {pageMode === "extract" && (() => {
        const teacher = selTeacher>=0&&teacherList[selTeacher]?teacherList[selTeacher]:null;
        const st = teacher?teacher.stats:null;
        const hc = r=>r.wknd?"#f3f4f6":r.absent?"#fca5a5":r.lateM>=60?"#f97316":r.lateM>0?"#fcd34d":r.auto?"#93c5fd":"#bbf7d0";
        return (
          <div>
            {/* رأس */}
            <div className="rounded-2xl mb-4 overflow-hidden shadow-lg"
              style={{background:"linear-gradient(135deg,#7c3aed,#1B3A6B)"}}>
              <div className="p-5 text-white">
                <h2 className="text-xl font-black mb-1">📋 استخراج الغياب والتأخر</h2>
                <p className="opacity-75 text-sm">ارفع ملفات Excel متعددة لكل معلم — تُدمج وتُرتب من الأقدم إلى الأحدث</p>
                <div className="grid grid-cols-4 gap-3 mt-4">
                  {[{icon:"👨‍🏫",label:"المعلمون",val:teacherList.length},
                    {icon:"📊",label:"الملفات",val:teacherList.reduce((s,t)=>s+(t.files?.length||0),0)},
                    {icon:"❌",label:"إجمالي الغياب",val:teacherList.reduce((s,t)=>s+(t.stats?.abs||0),0)},
                    {icon:"⚠️",label:"إجمالي التأخر",val:teacherList.reduce((s,t)=>s+(t.stats?.late||0),0)},
                  ].map(s=>(
                    <div key={s.label} style={{background:"rgba(255,255,255,.12)",borderRadius:12,padding:10,textAlign:"center"}}>
                      <div style={{fontSize:20}}>{s.icon}</div>
                      <div style={{color:"#fff",fontSize:20,fontWeight:900}}>{s.val}</div>
                      <div style={{color:"rgba(255,255,255,.7)",fontSize:11,marginTop:2}}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{display:"flex",gap:16}}>
              {/* قائمة المعلمين */}
              <div style={{width:176,flexShrink:0}}>
                <p className="text-xs font-black text-gray-500 mb-2">👨‍🏫 المعلمون</p>
                {teacherList.map((t,i)=>(
                  <div key={i} onClick={()=>{setSelTeacher(i);setExtTab("abs");}}
                    className={"relative rounded-2xl p-3 cursor-pointer border-2 transition-all mb-2 "+
                      (selTeacher===i?"border-purple-500 bg-purple-50 shadow":"border-gray-200 bg-white hover:border-purple-300")}>
                    <button onClick={e=>{e.stopPropagation();extRemoveTeacher(i);}}
                      className="absolute top-1.5 left-1.5 w-5 h-5 bg-red-100 hover:bg-red-500 text-red-500 hover:text-white rounded-full text-xs font-black flex items-center justify-center transition-all">✕</button>
                    <p className="font-black text-xs text-gray-800 truncate pr-1">{t.name||`معلم ${i+1}`}</p>
                    <p className="text-xs text-gray-400 truncate mt-0.5">{t.role||"—"}</p>
                    <div className="flex gap-1 mt-2">
                      <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full font-black">{t.stats?.abs||0} غ</span>
                      <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-black">{t.stats?.late||0} ت</span>
                    </div>
                  </div>
                ))}
                <button onClick={extAddTeacher}
                  className="w-full py-2.5 rounded-2xl border-2 border-dashed border-purple-300 text-purple-600 text-xs font-black hover:bg-purple-50 transition-all">
                  + إضافة معلم
                </button>
              </div>

              {/* المحتوى الرئيسي */}
              <div style={{flex:1,minWidth:0}}>
                {selTeacher<0?(
                  <div className="bg-white rounded-2xl p-16 text-center border-2 border-dashed border-purple-200">
                    <div className="text-5xl mb-3">👨‍🏫</div>
                    <p className="font-black text-gray-400 mb-1">اضغط "إضافة معلم" لبدء الرفع</p>
                    <p className="text-xs text-gray-300">يمكنك إضافة عدة معلمين ورفع ملفات متعددة لكل منهم</p>
                  </div>
                ):teacher?(
                  <div className="space-y-4">
                    {/* رفع الملفات */}
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-black text-gray-800">{teacher.name||`معلم ${selTeacher+1}`}</p>
                          {teacher.role&&<p className="text-xs text-gray-400">{teacher.role}{teacher.id?" · "+teacher.id:""}</p>}
                          {teacher.files.length>0&&<p className="text-xs text-purple-600 font-bold mt-0.5">{teacher.files.length} ملف · {teacher.recs.length} سجل</p>}
                        </div>
                        <label className="cursor-pointer">
                          <span className="px-4 py-2 rounded-xl bg-purple-600 text-white font-black text-sm hover:bg-purple-700 transition-all">📂 رفع ملفات</span>
                          <input type="file" accept=".xlsx,.xls" multiple className="hidden" onChange={e=>extUpload(e.target.files)}/>
                        </label>
                      </div>
                      {extBusy&&<p className="text-purple-600 font-bold text-sm animate-pulse mb-2">⏳ جاري تحليل الملفات…</p>}
                      {teacher.files.length===0?(
                        <label className="block cursor-pointer">
                          <div className="border-2 border-dashed border-purple-200 rounded-2xl p-8 text-center hover:border-purple-400 hover:bg-purple-50 transition-all">
                            <div className="text-4xl mb-2">📥</div>
                            <p className="font-black text-gray-500 mb-1">اسحب أو اضغط لاختيار ملفات Excel</p>
                            <p className="text-xs text-gray-400">يمكن رفع عدة ملفات لفترات مختلفة</p>
                          </div>
                          <input type="file" accept=".xlsx,.xls" multiple className="hidden" onChange={e=>extUpload(e.target.files)}/>
                        </label>
                      ):(
                        <div className="space-y-1.5 max-h-36 overflow-y-auto">
                          {teacher.files.map((f,fi)=>{
                            const fa=f.recs.filter(r=>r.absent).length, fl=f.recs.filter(r=>r.lateM>0).length;
                            return(
                              <div key={fi} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
                                <span className="text-base shrink-0">📊</span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-black text-gray-700 truncate">{f.file}</p>
                                  <p className="text-xs text-gray-400 truncate">{f.period}</p>
                                </div>
                                <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-black shrink-0">{fa} غ</span>
                                <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-black shrink-0">{fl} ت</span>
                                <button onClick={()=>extRemoveFile(f.file)} className="text-red-400 hover:text-red-600 font-black shrink-0 w-5 text-center">✕</button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {teacher.recs.length>0&&st&&(<>
                      {/* إحصاءات */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[{icon:"❌",l:"الغياب",v:st.abs,s:st.total>0?Math.round(st.abs/st.total*100)+"%":"",bg:"bg-red-50",bd:"border-red-200",t:"text-red-700"},
                          {icon:"⚠️",l:"أيام التأخر",v:st.late,s:st.totLat+"د إجمالي",bg:"bg-amber-50",bd:"border-amber-200",t:"text-amber-700"},
                          {icon:"⏱️",l:"متوسط التأخر",v:st.avgLat+"د",s:"لكل يوم تأخر",bg:"bg-orange-50",bd:"border-orange-200",t:"text-orange-700"},
                          {icon:"✅",l:"نسبة الحضور",v:st.rate+"%",s:st.pres+" يوم حضور",bg:"bg-green-50",bd:"border-green-200",t:"text-green-700"},
                          {icon:"📅",l:"أيام الدوام",v:st.total,s:teacher.files.length+" ملف",bg:"bg-blue-50",bd:"border-blue-200",t:"text-blue-700"},
                          {icon:"🔄",l:"تلقائي",v:st.auto,s:"",bg:"bg-indigo-50",bd:"border-indigo-200",t:"text-indigo-700"},
                          {icon:"🏃",l:"انصراف مبكر",v:st.early,s:"",bg:"bg-purple-50",bd:"border-purple-200",t:"text-purple-700"},
                          {icon:"📊",l:"أيام الحضور",v:st.pres,s:"",bg:"bg-teal-50",bd:"border-teal-200",t:"text-teal-700"},
                        ].map(s=>(
                          <div key={s.l} className={`${s.bg} ${s.bd} border-2 rounded-2xl p-3`}>
                            <div className="text-xl mb-1">{s.icon}</div>
                            <div className={`text-2xl font-black ${s.t}`}>{s.v}</div>
                            <div className={`text-xs font-black ${s.t} opacity-80`}>{s.l}</div>
                            {s.s&&<div className="text-xs text-gray-400 mt-0.5">{s.s}</div>}
                          </div>
                        ))}
                      </div>

                      {/* خريطة الحرارة */}
                      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                          <h4 className="font-black text-gray-700 text-sm">🗓️ خريطة الحضور — {teacher.recs.length} يوم</h4>
                          <div className="flex gap-2 flex-wrap text-xs">
                            {[["#bbf7d0","حضور"],["#fcd34d","تأخر"],["#f97316","+ساعة"],["#fca5a5","غياب"],["#93c5fd","تلقائي"],["#f3f4f6","عطلة"]].map(([c,l])=>(
                              <span key={l} className="flex items-center gap-1">
                                <span style={{width:11,height:11,borderRadius:3,background:c,display:"inline-block",border:"1px solid rgba(0,0,0,.1)"}}/>
                                <span className="text-gray-500 font-bold">{l}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                        <div style={{display:"flex",flexWrap:"wrap",gap:3}}>
                          {teacher.recs.map((r,i)=>(
                            <div key={i} title={`${r.date}
${r.stat}${r.lateM>0?" — تأخر "+r.lateM+"د":""}`}
                              style={{background:hc(r),width:32,height:32,borderRadius:6,display:"flex",
                                alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,
                                color:"#374151",border:"1px solid rgba(0,0,0,.07)",cursor:"default",flexShrink:0}}>
                              {(r.date||"").split(" ")[0].slice(0,3)}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* رسم التأخر */}
                      {st.late>0&&(
                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100">
                          <h4 className="font-black text-amber-700 mb-3 text-sm">📊 دقائق التأخر — من الأقدم إلى الأحدث</h4>
                          <div className="space-y-2">
                            {st.lateList.map((r,i)=>{
                              const maxL=Math.max(...st.lateList.map(x=>x.lateM));
                              const pct=maxL>0?Math.round(r.lateM/maxL*100):0;
                              return(
                                <div key={i} className="flex items-center gap-2">
                                  <span className="text-xs text-gray-400 font-bold shrink-0 text-right" style={{width:136}}>{r.date}</span>
                                  <div style={{flex:1,height:24,background:"#fffbeb",borderRadius:999,overflow:"hidden",border:"1px solid #fde68a"}}>
                                    <div style={{width:pct+"%",minWidth:44,height:"100%",borderRadius:999,
                                      background:r.lateM>=60?"linear-gradient(to left,#dc2626,#ef4444)":"linear-gradient(to left,#f59e0b,#fbbf24)",
                                      display:"flex",alignItems:"center",justifyContent:"flex-end",paddingRight:8}}>
                                      <span style={{color:"#fff",fontSize:11,fontWeight:900}}>{r.lateM}د</span>
                                    </div>
                                  </div>
                                  <span className="text-xs text-gray-400 shrink-0 w-10">{r.arr}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* تبويبات */}
                      <div className="flex gap-2 flex-wrap">
                        {[{id:"abs",label:"❌ الغياب",badge:st.abs,bc:"bg-red-500"},
                          {id:"late",label:"⚠️ التأخر",badge:st.late,bc:"bg-amber-500"},
                          {id:"all",label:"📋 السجل الكامل",badge:0}].map(t=>(
                          <button key={t.id} onClick={()=>setExtTab(t.id)}
                            className={"relative px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-all "+
                              (extTab===t.id?"bg-purple-600 text-white border-purple-600 shadow":"bg-white text-gray-600 border-gray-200 hover:border-purple-300")}>
                            {t.label}
                            {t.badge>0&&<span className={"absolute -top-2 -right-2 min-w-5 h-5 rounded-full text-white text-xs font-black flex items-center justify-center px-1 "+t.bc}>{t.badge}</span>}
                          </button>
                        ))}
                        <button onClick={()=>extPrint(teacher,st)}
                          className="px-4 py-2.5 rounded-xl font-bold text-sm bg-gray-800 text-white hover:bg-gray-900 border-2 border-gray-800 transition-all">🖨️ طباعة</button>
                      </div>

                      {/* جدول الغياب */}
                      {extTab==="abs"&&(st.abs===0?
                        <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-10 text-center"><div className="text-4xl mb-2">🎉</div><p className="font-black text-green-700">لا يوجد غياب</p></div>:
                        <div className="rounded-2xl border-2 border-red-100 overflow-hidden shadow-sm">
                          <div className="px-4 py-3 flex items-center gap-2" style={{background:"linear-gradient(135deg,#dc2626,#991b1b)"}}>
                            <span className="font-black text-white text-sm">❌ أيام الغياب — من الأقدم إلى الأحدث</span>
                            <span className="bg-white text-red-700 text-xs font-black px-2 py-0.5 rounded-full">{st.abs} يوم</span>
                          </div>
                          <div className="overflow-x-auto bg-white">
                            <table className="w-full">
                              <thead><tr className="bg-red-50">
                                {["م","اليوم والتاريخ","الحالة","حضور","انصراف","الفترة"].map(h=>(
                                  <th key={h} className="px-4 py-3 text-right font-black text-red-800 text-sm whitespace-nowrap">{h}</th>
                                ))}
                              </tr></thead>
                              <tbody>{st.absList.map((r,i)=>(
                                <tr key={i} className={i%2===0?"bg-red-50/40":"bg-white"}>
                                  <td className="px-4 py-3 text-right font-black text-red-400 text-sm">{i+1}</td>
                                  <td className="px-4 py-3 text-right font-bold text-gray-800 whitespace-nowrap">{r.date}</td>
                                  <td className="px-4 py-3 text-right"><span className="bg-red-100 text-red-700 font-black text-xs px-3 py-1 rounded-full">غياب ❌</span></td>
                                  <td className="px-4 py-3 text-center text-gray-300">—</td>
                                  <td className="px-4 py-3 text-center text-gray-300">—</td>
                                  <td className="px-4 py-3 text-right text-xs text-gray-400">{r.period}</td>
                                </tr>
                              ))}</tbody>
                              <tfoot><tr style={{background:"linear-gradient(135deg,#dc2626,#991b1b)"}}>
                                <td colSpan={2} className="px-4 py-3 text-right font-black text-white">الإجمالي</td>
                                <td colSpan={4} className="px-4 py-3 text-right font-black text-white text-base">{st.abs} يوم غياب</td>
                              </tr></tfoot>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* جدول التأخر */}
                      {extTab==="late"&&(st.late===0?
                        <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-10 text-center"><div className="text-4xl mb-2">✅</div><p className="font-black text-green-700">لا يوجد تأخر</p></div>:
                        <div className="rounded-2xl border-2 border-amber-100 overflow-hidden shadow-sm">
                          <div className="px-4 py-3 flex items-center gap-2" style={{background:"linear-gradient(135deg,#d97706,#92400e)"}}>
                            <span className="font-black text-white text-sm">⚠️ أيام التأخر — من الأقدم إلى الأحدث</span>
                            <span className="bg-white text-amber-700 text-xs font-black px-2 py-0.5 rounded-full">{st.late} يوم</span>
                          </div>
                          <div className="overflow-x-auto bg-white">
                            <table className="w-full">
                              <thead><tr className="bg-amber-50">
                                {["م","اليوم والتاريخ","وقت الحضور",`المفترض (${workStart})`,"مدة التأخر","وقت الانصراف","ساعات","الفترة"].map(h=>(
                                  <th key={h} className="px-4 py-3 text-right font-black text-amber-800 text-sm whitespace-nowrap">{h}</th>
                                ))}
                              </tr></thead>
                              <tbody>{st.lateList.map((r,i)=>{
                                const lh=Math.floor(r.lateM/60),lm=r.lateM%60;
                                return(<tr key={i} className={i%2===0?"bg-amber-50/50":"bg-white"}>
                                  <td className="px-4 py-3 text-right font-black text-amber-400 text-sm">{i+1}</td>
                                  <td className="px-4 py-3 text-right font-bold text-gray-800 whitespace-nowrap">{r.date}</td>
                                  <td className="px-4 py-3 text-right"><span className="bg-amber-100 text-amber-800 font-black text-sm px-2 py-0.5 rounded-lg">{r.arr||"—"}</span></td>
                                  <td className="px-4 py-3 text-right font-bold text-green-600">{workStart}</td>
                                  <td className="px-4 py-3 text-right"><span className={`font-black px-3 py-1 rounded-full text-sm ${r.lateM>=60?"bg-red-100 text-red-700":"bg-amber-100 text-amber-800"}`}>{lh>0?lh+"س "+lm+"د":lm+"د"}</span></td>
                                  <td className="px-4 py-3 text-right font-bold text-gray-600 whitespace-nowrap">{r.dep&&r.dep!=="-"?r.dep:"—"}{r.auto&&<span className="block text-xs text-blue-500">تلقائي</span>}</td>
                                  <td className="px-4 py-3 text-right font-bold text-gray-500">{r.hrs&&r.hrs!=="00:00"?r.hrs:"—"}</td>
                                  <td className="px-4 py-3 text-right text-xs text-gray-400">{r.period}</td>
                                </tr>);
                              })}</tbody>
                              <tfoot><tr style={{background:"linear-gradient(135deg,#d97706,#92400e)"}}>
                                <td colSpan={4} className="px-4 py-3 text-right font-black text-white">المجموع</td>
                                <td className="px-4 py-3 text-right font-black text-white text-base">{st.totLat} دقيقة</td>
                                <td colSpan={3} className="px-4 py-3 text-right font-black text-white opacity-80">متوسط {st.avgLat}د/يوم</td>
                              </tr></tfoot>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* السجل الكامل */}
                      {extTab==="all"&&(
                        <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                          <div className="px-4 py-3 flex items-center gap-2" style={{background:"linear-gradient(135deg,#1e40af,#1B3A6B)"}}>
                            <span className="font-black text-white text-sm">السجل الكامل — {teacher.recs.length} سجل</span>
                          </div>
                          <div className="overflow-x-auto bg-white">
                            <table className="w-full text-xs">
                              <thead><tr className="bg-slate-50">
                                {["م","التاريخ","الحالة","الحضور","تأخر","الانصراف","ساعات","الفترة"].map(h=>(
                                  <th key={h} className="px-3 py-2.5 text-right font-black text-gray-700 whitespace-nowrap">{h}</th>
                                ))}
                              </tr></thead>
                              <tbody>{teacher.recs.map((r,i)=>{
                                const bg=r.wknd?"bg-gray-50":r.absent?"bg-red-50":r.lateM>0?"bg-amber-50":r.auto?"bg-blue-50/30":i%2?"bg-slate-50/40":"";
                                return(<tr key={i} className={bg}>
                                  <td className="px-3 py-2 text-right text-gray-400 font-bold">{i+1}</td>
                                  <td className="px-3 py-2 text-right font-bold whitespace-nowrap">{r.date}</td>
                                  <td className="px-3 py-2 text-right">
                                    {r.wknd?<span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-bold">عطلة</span>
                                    :r.absent?<span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-bold">غياب</span>
                                    :r.auto?<span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-bold">تلقائي</span>
                                    :r.perm?<span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-bold">استئذان</span>
                                    :<span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-bold">مكتمل ✅</span>}
                                  </td>
                                  <td className="px-3 py-2 text-right font-bold">{!r.arr||r.arr==="-"?<span className="text-gray-300">—</span>:<span className={r.lateM>0?"text-amber-600":"text-green-600"}>{r.arr}</span>}</td>
                                  <td className="px-3 py-2 text-right font-black">{r.wknd||r.absent?<span className="text-gray-300">—</span>:r.lateM>0?<span className="text-amber-600">⚠️ {r.lateM}د</span>:<span className="text-green-500">✅</span>}</td>
                                  <td className="px-3 py-2 text-right font-bold">{!r.dep||r.dep==="-"?<span className="text-gray-300">—</span>:<span className={r.auto?"text-blue-600":"text-gray-700"}>{r.dep}</span>}</td>
                                  <td className="px-3 py-2 text-right text-gray-500 font-bold">{r.hrs&&r.hrs!=="00:00"?r.hrs:"—"}</td>
                                  <td className="px-3 py-2 text-right text-gray-400" style={{fontSize:10}}>{r.period}</td>
                                </tr>);
                              })}</tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </>)}
                  </div>
                ):null}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}


const ATTENDANCE_STATUS = ["حاضر", "متأخر", "غائب", "مستأذن"];

const PERIODS = ["الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة"];

let _attUnl = 0, _attUnlBy = "";

const attUnlLeft = () => Math.max(0, _attUnl - Date.now());

const attLockNow = () => { _attUnl = 0; };

function attUnlockAsk(why) { if (attUnlLeft() > 0) return Promise.resolve(true);
  return new Promise(resolve => { const w = document.createElement("div"); w.dir = "rtl";
    w.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.62);display:grid;place-items:center;padding:16px;font-family:inherit";
    w.innerHTML = `<div style="background:#fff;border-radius:22px;max-width:430px;width:100%;padding:20px;box-shadow:0 30px 60px rgba(0,0,0,.35);text-align:center">
      <div style="font-size:44px">🔐</div><h3 style="margin:4px 0 6px;font-size:19px;font-weight:900;color:#0f172a">فتح صلاحية التعديل</h3>
      <div style="font-size:13.5px;font-weight:700;color:#475569;line-height:1.9">${String(why || "تعديل الحضور").replace(/[<>&]/g, "")}<br>النظام يعمل «كل يوم بيومه» و«حضوري» هو الحاسم. التعديل اليدوي أو فتح يوم آخر يحتاج <b style="color:#0f766e">رقم هوية مدير المدرسة</b> — وتبقى الصلاحية ١٥ دقيقة.</div>
      <input id="attUnlId" type="password" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="رقم هوية مدير المدرسة" style="box-sizing:border-box;margin-top:12px;width:100%;font-size:20px;letter-spacing:3px;text-align:center;padding:10px;border:2px solid #cbd5e1;border-radius:14px;font-family:inherit;direction:ltr">
      <div id="attUnlErr" style="color:#b91c1c;font-weight:800;font-size:13px;min-height:20px;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:6px"><button id="attUnlNo" style="flex:1;padding:11px;border-radius:14px;border:1.5px solid #e2e8f0;background:#f8fafc;font-weight:900;font-size:15px;cursor:pointer;font-family:inherit">إلغاء</button>
      <button id="attUnlYes" style="flex:1;padding:11px;border-radius:14px;border:none;background:#0f766e;color:#fff;font-weight:900;font-size:15px;cursor:pointer;font-family:inherit">🔓 فتح الصلاحية</button></div></div>`;
    document.body.appendChild(w); const inp = w.querySelector("#attUnlId"), err = w.querySelector("#attUnlErr"), yes = w.querySelector("#attUnlYes"); setTimeout(() => inp.focus(), 50);
    const done = v => { try { w.remove(); } catch {} resolve(v); };
    w.querySelector("#attUnlNo").onclick = () => done(false);
    const go = async () => { err.textContent = ""; yes.disabled = true; yes.textContent = "جارٍ التحقق…";
      try { const r = await ptStaffLogin(inp.value); if (r && !r.err && r.role === "principal") { _attUnl = Date.now() + 15 * 60000; _attUnlBy = r.name || "مدير المدرسة"; return done(true); } err.textContent = r && r.err ? r.err : "هذا الرقم ليس لمدير المدرسة"; } catch { err.textContent = "تعذّر التحقق — تحقق من الاتصال"; }
      yes.disabled = false; yes.textContent = "🔓 فتح الصلاحية"; };
    yes.onclick = go; inp.onkeydown = e => { if (e.key === "Enter") go(); if (e.key === "Escape") done(false); }; }); }

async function hdAttMirror(hk, dk, status, mins, by, cfg) {
  try { const r0 = ptObj(await maGet(`${HD_NODE}/${hk}/${dk}`)); const has = !r0.void && !!(r0.st || r0.a || r0.fx); const E = hdEff(cfg); const RM = hdRem(cfg, dk); let rec;
    const orig = r0.st0 != null ? r0.st0 : (r0.st || ""); const a0 = r0.a0 !== undefined ? r0.a0 : (r0.a || ""), d0 = r0.d0 !== undefined ? r0.d0 : (r0.d || "");
    const clean = () => { const o = { ...r0, st: orig, a: a0, d: d0 }; ["st0", "fixBy", "fixAt", "fx", "a0", "d0", "fxn"].forEach(k => delete o[k]); return o; };
    if (status == null) { if (!has || r0.gen === "man") rec = { void: 1, gen: "man-x", at: Date.now() }; else rec = { ...clean(), fixAt: Date.now() }; }
    else { const base = has ? { ...r0 } : { ph: "m", gen: "man", up: Date.now(), ...(RM ? { rm: 1, rs: RM.s || HD_REM_S } : {}) };
      if (status === "غائب" || status === "مستأذن") { const fx = status === "غائب" ? "abs" : "perm"; rec = { ...base, st: HD_FXL[fx], st0: orig, fx, a: a0, d: d0 }; ["a0", "d0", "fxn"].forEach(k => delete rec[k]); }
      else { const S = (hdMin(RM ? (RM.s || HD_REM_S) : (base.sm && typeof base.sm === "string" ? base.sm : E.start)) || 0) + (+E.grace || 0); const late = status === "متأخر"; const mn = parseInt(mins) || 0; const am = hdMin(a0);
        if (!late && has && r0.gen !== "man") { const d = hdDay(clean(), cfg); if (d && (d.kind === "work" || d.kind === "perm") && !d.late) { rec = { ...clean(), fixAt: Date.now() }; } }
        if (!rec) { const a = late ? (mn > 0 ? S + mn : (am != null && am > S ? am : S + 1)) : Math.min(S, am != null ? am : S);
          rec = { ...base, st: `حضور (تصحيح: ${HD_FIXP.adm.l})`, st0: orig, fx: "adm", a0, d0, a: sttHM(a), d: d0 || (base.ph === "m" || base.rm ? "" : E.end), fxn: "من صفحة الحضور اليومي" }; } }
      if (rec.fx) { rec.fixBy = by || "مدير المدرسة"; rec.fixAt = Date.now(); } }
    Object.keys(rec).forEach(k => (rec[k] === undefined || rec[k] === null) && delete rec[k]);
    const ok = await maPut(`${HD_NODE}/${hk}/${dk}`, rec); return ok ? rec : null; } catch { return null; } }

function AttendancePage({ teachers, setTeachers, saveTeachers, week, setWeek, saveWeek, attendance, setAttendance, saveAttendance, navigate, weekArchive, setWeekArchive, saveWeekArchive }) {
  // ── حماية من الحفظ المبكر (قبل اكتمال تحميل Firebase) ──
  const attInitialized = useRef(false);
  const [selectedDay, setSelectedDay] = useState(() => {
    const d = new Date().getDay(); // 0=أحد … 4=خميس 5=جمعة 6=سبت
    return d < 5 ? d : 4; // الجمعة/السبت → افتح الخميس (آخر يوم دراسي)
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [showSummary, setShowSummary] = useState(false);
  const [showExcelImport, setShowExcelImport] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showArchive,    setShowArchive]    = useState(false); // 🗂️ أرشيف الأسابيع الفائتة
  const [dpDay,   setDpDay]   = useState(() => new Date().getDate());

  // ── هل اليوم في المستقبل؟ (لمنع تسجيل حضور مبكر) ──
  const isFutureDay = (di) => {
    const dm = week.days[di]?.dateM; // تنسيق DD/MM/YYYY
    if (!dm) return false;
    const [dd, mm, yy] = dm.split("/").map(Number);
    const dayDate = new Date(yy, mm - 1, dd);
    const todayMidnight = new Date(); todayMidnight.setHours(0, 0, 0, 0);
    return dayDate > todayMidnight;
  };
  const [dpMonth, setDpMonth] = useState(() => new Date().getMonth() + 1);
  const [dpYear,  setDpYear]  = useState(() => new Date().getFullYear());
  const [dpPreview, setDpPreview] = useState(null);
  const GREG_M_ATT = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const [refreshing, setRefreshing] = useState(false);
  const [lastSync,   setLastSync]   = useState(null);

  // ── بيانات «حضوري» للأسبوع المعروض ──
  const [hdA, setHdA] = useState(null);
  useEffect(() => { let on = 1; Promise.all([maGet(HD_NODE), maGet(HD_T), maGet(HD_CFG)]).then(([a, n, c]) => { if (on) setHdA({ all: ptObj(a), names: ptObj(n), cfg: ptObj(c) }); }).catch(() => on && setHdA({ all: {}, names: {}, cfg: {} })); return () => { on = 0; }; }, []);
  const hdMap = React.useMemo(() => hdA ? attHdMap(teachers, hdA.names) : {}, [hdA, teachers]);
  const hdUpDays = React.useMemo(() => hdA ? attHdUp(hdA.all) : new Set(), [hdA]);
  const todayK = maKey(new Date());
  const HH = React.useMemo(() => hdA ? { ...hdA, up: hdUpDays } : null, [hdA, hdUpDays]);
  // السجل الفعلي: «حضوري» هو الحاسم ← وتعديل المدير الأحدث ← وإلا الجميع حاضر
  const A = (ti, di) => attEff(attendance, week, ti, di, HH, hdMap[ti]);
  // ── 🔐 كل يوم بيومه: اليوم الحالي فقط — وأي تعديل أو فتح يوم آخر بصلاحية المدير ──
  const [unlK, setUnlK] = useState(0);
  const unlocked = attUnlLeft() > 0;
  const todayIdx = (week?.days || []).findIndex((_, i) => attDkOf(week, i) === todayK);
  const needUnl = async (why) => { if (attUnlLeft() > 0) return true; const ok = await attUnlockAsk(why); setUnlK(x => x + 1); return ok; };
  useEffect(() => { const t = setInterval(() => setUnlK(x => x + 1), 15000); return () => clearInterval(t); }, []);
  useEffect(() => { if (!unlocked && todayIdx >= 0 && selectedDay !== todayIdx) setSelectedDay(todayIdx); }, [unlocked, todayIdx, unlK]);
  const mirT = useRef({});
  const hdStartM = hdA ? hdMin(hdEff(hdA.cfg).start) : null;

  // ── تحديث تلقائي من Firebase عند فتح الصفحة ──
  useEffect(() => {
    const refresh = async () => {
      setRefreshing(true);
      try {
        let [freshAtt, freshWeek, freshTeachers, freshAssembly, freshTAssembly, freshMosala] = await Promise.all([
          DB.get("school-attendance", {}),
          DB.get("school-week", week),
          DB.get("school-teachers", teachers),
          DB.get("school-assembly", {}),
          DB.get("school-teacher-assembly", {}),
          DB.get("school-mosala", []),
        ]);
        // ⏱️ توحيد التوقيت: إن كان الأسبوع المحفوظ أقدم من الأسبوع الحالي يُؤرشف تلقائياً ويُفتح أسبوع اليوم
        try { const curW = generateWeekDays(maKey(new Date())); const W0 = freshWeek?.days ? freshWeek : week; const k0 = attDkOf(W0, 0), k1 = attDkOf(curW, 0);
          if (k0 && k1 && k0 < k1) { const att0 = freshAtt && typeof freshAtt === "object" ? freshAtt : {};
            const has = Object.values(att0).some(d => Object.values(d || {}).some(r => r && r.status && r.status !== "حاضر"));
            if (has) { const ar = await DB.get("school-week-archive", weekArchive || []); const L = Array.isArray(ar) ? ar : [];
              if (!L.some(e => e && e.week && e.week.days && e.week.days[0] && e.week.days[0].dateM === W0.days[0].dateM)) { const up = [{ id: Date.now(), week: W0, attendance: att0, archivedAt: new Date().toLocaleDateString("ar-SA"), auto: 1 }, ...L]; if (setWeekArchive) setWeekArchive(up); if (saveWeekArchive) saveWeekArchive(up); } }
            freshWeek = curW; freshAtt = {}; if (saveWeek) saveWeek(curW); setAttendance({}); DB.set("school-attendance", {}); try { localStorage.setItem("attendance_cache_v1", "{}"); } catch {}
            const dw = new Date().getDay(); setSelectedDay(dw < 5 ? dw : 4); pamToast("📅 فُتح أسبوع اليوم تلقائياً — وأُرشف الأسبوع السابق"); } } catch (e) { console.warn("week roll", e); }
        if (freshAtt && Object.keys(freshAtt).length > 0) {
          setAttendance(freshAtt);
          attInitialized.current = true;
          try { localStorage.setItem("attendance_cache_v1", JSON.stringify(freshAtt)); } catch {}
        } else {
          // Firebase فارغة — جرّب الكاش المحلي
          try {
            const cached = JSON.parse(localStorage.getItem("attendance_cache_v1") || "null");
            if (cached && Object.keys(cached).length > 0) {
              setAttendance(cached);
              attInitialized.current = true;
            }
          } catch {}
        }
        if (freshWeek?.days) {
          const yr = parseInt((freshWeek.days[0]?.dateH||"").split('/')[2]||0);
          if (yr > 1400 && yr < 1600) setWeek(freshWeek);
        }
        if (Array.isArray(freshTeachers) && freshTeachers.length) setTeachers(freshTeachers);
        // الطابور — فقط اضبط إذا كانت هناك بيانات فعلية (لا تمسح بـ {} فارغة)
        if (freshAssembly && typeof freshAssembly === "object" && Object.keys(freshAssembly).length > 0) {
          setAssembly(freshAssembly);
          try { localStorage.setItem("morning_assembly_v1", JSON.stringify(freshAssembly)); } catch {}
        } else if (!freshAssembly || Object.keys(freshAssembly).length === 0) {
          // Firebase فارغة — ابقَ على بيانات localStorage الموجودة
          try {
            const cached = JSON.parse(localStorage.getItem("morning_assembly_v1") || "null");
            if (cached && Object.keys(cached).length > 0) setAssembly(cached);
          } catch {}
        }
        if (freshTAssembly && typeof freshTAssembly === "object" && Object.keys(freshTAssembly).length > 0) {
          setTeacherAssembly(freshTAssembly);
          try { localStorage.setItem("teacher_assembly_v1", JSON.stringify(freshTAssembly)); } catch {}
        } else if (!freshTAssembly || Object.keys(freshTAssembly).length === 0) {
          try {
            const cached = JSON.parse(localStorage.getItem("teacher_assembly_v1") || "null");
            if (cached && Object.keys(cached).length > 0) setTeacherAssembly(cached);
          } catch {}
        }
        if (Array.isArray(freshMosala)) setMosalaList(freshMosala);
        setLastSync(new Date().toLocaleTimeString("ar-SA"));
      } catch(e) { console.error("Refresh error:", e); }
      setRefreshing(false);
    };
    refresh();
  }, []); // يعمل مرة عند فتح الصفحة

  // ── مساءلة ── (Firebase + localStorage cache)
  const [showMosala, setShowMosala] = useState(false);
  const [mosalaData, setMosalaData] = useState(null);
  const [mosalaList, setMosalaList] = useState([]);

  useEffect(() => {
    // تحميل من Firebase أولاً، مع localStorage كاش احتياطي
    DB.get("school-mosala", null).then(data => {
      if (Array.isArray(data)) {
        setMosalaList(data);
        try { localStorage.setItem("mosala_records_v1", JSON.stringify(data)); } catch {}
      } else {
        // fallback للـ localStorage
        try {
          const cached = JSON.parse(localStorage.getItem("mosala_records_v1") || "[]");
          setMosalaList(cached);
          if (cached.length > 0) DB.set("school-mosala", cached); // ترحيل البيانات القديمة
        } catch { setMosalaList([]); }
      }
    });
  }, []);

  const saveMosalaList = (list) => {
    setMosalaList(list);
    DB.set("school-mosala", list);
    try { localStorage.setItem("mosala_records_v1", JSON.stringify(list)); } catch {}
  };

  const MOSALA_LATE_REASONS = [
    "تأخر بدون عذر مقبول",
    "تأخر ناتج عن ازدحام مروري",
    "تأخر بسبب ظرف طارئ",
    "تأخر متكرر",
    "التأخر عن حصة دراسية",
    "التأخر عن الإشراف على الفسحة",
    "التأخر عن الدوام الصباحي",
  ];
  const MOSALA_ABS_REASONS = [
    "الغياب بدون عذر مقبول",
    "الغياب بدون إشعار مسبق",
    "الغياب المتكرر",
    "الغياب أثناء الاختبارات",
    "الغياب عن الدوام دون إخطار المدرسة",
    "الغياب المتعمد",
  ];
  const MOSALA_ACTIONS = [
    "التنبيه الشفهي",
    "التنبيه الكتابي",
    "الإنذار",
    "الخصم من الراتب",
    "الإحالة للمشرف التربوي",
    "تحرير تقرير للإدارة",
  ];

  // طباعة نموذج المساءلة الرسمي
  const printMosala = (rec) => {
    const isLate = rec.status === "متأخر";
    const day = week.days[rec.dayIdx] || week.days[0];
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8">
    <title>نموذج مساءلة</title>
    <style>
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Traditional Arabic','Noto Naskh Arabic',Arial,sans-serif;direction:rtl;padding:30px;font-size:13px;color:#111}
      .header{text-align:center;margin-bottom:20px;border-bottom:2px solid #1e3a5f;padding-bottom:14px}
      .header h1{font-size:17px;font-weight:900;color:#1e3a5f;margin-bottom:4px}
      .header p{font-size:11px;color:#555}
      .badge{display:inline-block;background:${isLate?"#fef3c7":"#fee2e2"};color:${isLate?"#92400e":"#991b1b"};
        border:1.5px solid ${isLate?"#f59e0b":"#ef4444"};border-radius:20px;padding:3px 14px;font-size:12px;font-weight:900;margin-bottom:12px}
      .section{margin-bottom:14px}
      .section-title{font-size:13px;font-weight:900;color:#1e3a5f;border-bottom:1px dashed #cbd5e1;padding-bottom:4px;margin-bottom:8px}
      .row{display:flex;margin-bottom:7px;gap:8px}
      .row label{color:#64748b;font-size:11px;min-width:130px;flex-shrink:0;padding-top:2px}
      .row .val{flex:1;border-bottom:1px solid #cbd5e1;padding-bottom:2px;font-size:12px;font-weight:700;min-height:18px}
      .notes-box{border:1px solid #cbd5e1;border-radius:6px;padding:10px;min-height:50px;font-size:12px;line-height:2}
      .sigs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-top:24px}
      .sig-box{border-top:1.5px solid #374151;padding-top:6px;text-align:center;font-size:11px;color:#555}
      .sig-name{font-size:10px;color:#94a3b8;margin-top:20px}
      .official-border{border:2px solid #1e3a5f;border-radius:8px;padding:20px;position:relative}
      .ref-line{display:flex;justify-content:space-between;margin-bottom:16px;font-size:11px;color:#64748b}
      @media print{@page{size:A4;margin:1.5cm}body{padding:0}}
    </style></head><body>
    <div class="official-border">
      <div class="ref-line">
        <span>رقم المساءلة: ${rec.id || "—"}</span>
        <span>التاريخ: ${day.dateH} هـ / ${day.dateM} م</span>
      </div>
      <div class="header">
        <h1>المملكة العربية السعودية — وزارة التعليم</h1>
        <p>${SP.name} — إدارة تعليم ${SP.city}</p>
        <p style="margin-top:6px;font-size:14px;font-weight:900;color:#1e3a5f">نموذج مساءلة ${isLate?"تأخر":"غياب"} — ${day.name}</p>
      </div>
      <div style="text-align:center;margin-bottom:14px">
        <span class="badge">${isLate?"🕐 تأخر":"❌ غياب"} — ${day.name} ${day.dateH} هـ</span>
      </div>
      <div class="section">
        <div class="section-title">أولاً: بيانات المعلم</div>
        <div class="row"><label>اسم المعلم:</label><div class="val">${rec.teacherName}</div></div>
        <div class="row">
          <label>اليوم والتاريخ:</label><div class="val">${day.name} — ${day.dateH} هـ — ${day.dateM} م</div>
        </div>
        ${isLate ? `
        <div class="row"><label>نوع التأخر:</label><div class="val">${rec.lateType === "حصص" ? "تأخر عن حصة دراسية" : "تأخر صباحي عن الدوام"}</div></div>
        <div class="row"><label>مدة التأخر:</label><div class="val">${rec.lateMinutes ? rec.lateMinutes + " دقيقة" : "—"}</div></div>
        <div class="row"><label>وقت الحضور الفعلي:</label><div class="val">${rec.arrivalTime || "—"}</div></div>
        ` : `
        <div class="row"><label>نوع الغياب:</label><div class="val">${rec.absType || "غياب بدون عذر"}</div></div>
        `}
      </div>
      <div class="section">
        <div class="section-title">ثانياً: سبب المساءلة</div>
        <div class="row"><label>السبب:</label><div class="val">${rec.reason || "—"}</div></div>
        <div class="row"><label>الإجراء المتخذ:</label><div class="val">${rec.action || "—"}</div></div>
        ${rec.notes ? `<div style="margin-top:8px"><div class="section-title">ملاحظات</div><div class="notes-box">${rec.notes}</div></div>` : ""}
      </div>
      <div class="section">
        <div class="section-title">ثالثاً: موقف المعلم من المساءلة</div>
        <div class="notes-box" style="min-height:60px">${rec.teacherResponse || ""}</div>
      </div>
      <div class="sigs">
        <div class="sig-box">توقيع المعلم<div class="sig-name">${rec.teacherName}</div></div>
        <div class="sig-box">توقيع مدير المدرسة<div class="sig-name">_______________</div></div>
        <div class="sig-box">تأكيد الاستلام<div class="sig-name">_______________</div></div>
      </div>
    </div>
    <script>window.onload=()=>window.print()</script></body></html>`);
  };

  // تصدير المساءلات Excel
  const exportMosalaXLSX = async () => {
    await loadXLSX();
    const wb = window.XLSX.utils.book_new();
    const data = [
      ["م","اسم المعلم","اليوم","التاريخ هـ","التاريخ م","الحالة","نوع التأخر / الغياب","المدة (دقيقة)","السبب","الإجراء","ملاحظات"],
      ...mosalaList.map((r,i) => [
        i+1, r.teacherName, r.dayName, r.dateH, r.dateM,
        r.status, r.lateType || r.absType || "—",
        r.lateMinutes || "—", r.reason || "—", r.action || "—", r.notes || "—"
      ])
    ];
    const ws = window.XLSX.utils.aoa_to_sheet(data);
    ws["!cols"] = [4,20,8,12,12,8,14,8,22,18,20].map(w=>({wch:w}));
    window.XLSX.utils.book_append_sheet(wb, ws, "المساءلات");
    window.XLSX.writeFile(wb, `مساءلات_${new Date().toLocaleDateString("ar-SA-u-nu-latn")}.xlsx`);
  };

  // ── الطابور الصباحي ──
  // (يُحمَّل من Firebase عبر refresh() الرئيسي في أعلى المكوّن)
  const [assembly, setAssembly] = useState(() => {
    try { return JSON.parse(localStorage.getItem("morning_assembly_v1") || "{}"); } catch { return {}; }
  });
  const saveAssembly = (data) => {
    setAssembly(data);
    // حفظ فوري محلياً
    try { localStorage.setItem("morning_assembly_v1", JSON.stringify(data)); } catch {}
    // حفظ عبر DB (يتعامل مع queue + Firebase + إشعار UI)
    DB.set("school-assembly", data);
  };
  const getAssembly = (di) => assembly[`${week.days[di]?.dateH}_${di}`] ?? null;
  const setAssemblyDay = async (di, val) => {
    if (!(await needUnl("تعديل حالة الطابور الصباحي"))) return;
    const key = `${week.days[di]?.dateH}_${di}`;
    saveAssembly({ ...assembly, [key]: val });
  };

  // ── الطابور الصباحي لكل معلم ──
  // (يُحمَّل من Firebase عبر refresh() الرئيسي في أعلى المكوّن)
  const [teacherAssembly, setTeacherAssembly] = useState(() => {
    try { return JSON.parse(localStorage.getItem("teacher_assembly_v1") || "{}"); } catch { return {}; }
  });
  const saveTeacherAssembly = (data) => {
    setTeacherAssembly(data);
    // حفظ فوري محلياً
    try { localStorage.setItem("teacher_assembly_v1", JSON.stringify(data)); } catch {}
    // حفظ عبر DB (يتعامل مع queue + Firebase + إشعار UI)
    DB.set("school-teacher-assembly", data);
  };
  const getTeacherAssembly = (ti, di) => {
    const key = `${week.days[di]?.dateH}_${di}_${ti}`;
    const v = teacherAssembly[key]; if (v === true || v === false) return v;
    // من «حضوري»: الحضور قبل/عند بداية الدوام = حاضر الطابور • بعده = متأخر (لم يحضر الطابور) • لا وقت حضور = لا يُحتسب
    const r = A(ti, di); if (!r.at || hdStartM == null || r.rm) return null; if (r.status === "غائب" || r.excuseReason === "إجازة") return null;
    return hdMin(r.at) <= hdStartM;
  };
  const asmSrc = (ti, di) => { const v = teacherAssembly[`${week.days[di]?.dateH}_${di}_${ti}`]; return v === true || v === false ? "man" : "hd"; };
  const setTeacherAssemblyVal = async (ti, di, val) => {
    if (!(await needUnl("تعديل حضور الطابور يدوياً"))) return;
    const key = `${week.days[di]?.dateH}_${di}_${ti}`;
    saveTeacherAssembly({ ...teacherAssembly, [key]: val });
  };

  // ── إضافة معلم يدوياً ──
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [newTeacherName, setNewTeacherName] = useState("");
  const [newTeacherId,   setNewTeacherId]   = useState("");

  const addTeacherManually = () => {
    if (!newTeacherName.trim()) return;
    const updated = [...teachers, newTeacherName.trim()];
    setTeachers(updated); saveTeachers(updated);
    // حفظ الهوية في حسابات المعلمين إذا أُدخلت
    if (newTeacherId.trim()) {
      DB.get("school-teacher-accounts", []).then(accs => {
        const list = Array.isArray(accs) ? accs : [];
        if (!list.find(a => a.id === newTeacherId.trim())) {
          DB.set("school-teacher-accounts", [...list, { name: newTeacherName.trim(), id: newTeacherId.trim() }]);
        }
      });
    }
    setNewTeacherName(""); setNewTeacherId(""); setShowAddTeacher(false);
  };

  const handleDpGenerate = () => {
    try {
      const gen = generateWeekDays(`${dpYear}-${String(dpMonth).padStart(2,"0")}-${String(dpDay).padStart(2,"0")}`);
      setDpPreview(gen);
    } catch(e) { alert("تاريخ غير صحيح"); }
  };

  const handleDpConfirm = () => {
    if (!dpPreview) return;
    if (setWeek) setWeek(dpPreview);
    if (saveWeek) saveWeek(dpPreview);
    setDpPreview(null);
    setShowDatePicker(false);
    setSelectedDay(0);
  };

  // تحديث حقل في سجل الحضور
  const tName = ti => { const tn = teachers[ti]; return typeof tn === "string" ? tn : (tn && (tn.name || tn.n)) || ""; };
  const updateField = (ti, di, field, value) => {
    if (attUnlLeft() <= 0) { needUnl(field === "notes" ? "كتابة ملاحظة في سجل الحضور" : "تعديل الحضور يدوياً (تعديل مدير المدرسة)").then(ok => { if (ok) updateField(ti, di, field, value); }); return; }
    attInitialized.current = true;
    const dk = attDkOf(week, di); const cur = A(ti, di); const { src, hdSt, at, rm, ph, fx, fixBy, ht, ...seed } = cur; const by = _attUnlBy || "مدير المدرسة";
    setAttendance(prev => {
      const base = (prev[ti]?.[di] && prev[ti][di].dk === dk && prev[ti][di].status) ? prev[ti][di] : { ...seed, ...(prev[ti]?.[di]?.dk === dk ? prev[ti][di] : {}) };
      const stamp = field === "notes" ? {} : { mt: Date.now(), by };
      const next = { ...prev, [ti]: { ...prev[ti], [di]: { ...base, [field]: value, dk, ...stamp } } };
      if (field === "notes" && !next[ti][di].status) { next[ti][di] = { notes: value, dk }; }
      if (field === "status" && value === "حاضر")    { next[ti][di] = { status: "حاضر", notes: base.notes || "", dk, ...stamp }; }
      if (field === "status" && value === "غائب")    { next[ti][di] = { status: "غائب",    absType: base.absType || "اضطراري", notes: base.notes || "", dk, ...stamp }; }
      if (field === "status" && value === "مستأذن")  { next[ti][di] = { status: "مستأذن",  excuseFrom: "", excuseTo: "", excuseReason: "", notes: base.notes || "", dk, ...stamp }; }
      if (field === "status" && value === "متأخر")   { next[ti][di] = { status: "متأخر", lateType: base.lateType || "صباحي", lateMinutes: base.status === "متأخر" ? (base.lateMinutes || "") : "", latePeriods: base.latePeriods || [], notes: base.notes || "", dk, ...stamp }; }
      DB.set("school-attendance", next);
      return next;
    });
    if (field !== "status" && field !== "lateMinutes") return;
    const name = tName(ti); const hk = hdMap[ti]; const prevSt = cur.status || "حاضر";
    // المعلم موجود في «حضوري»: يُكتب التعديل في سجل حضوري نفسه ← يظهر في حسابه والإحصاءات، ويُحدَّث الاحتياط
    if (hk && hdA && dk && dk <= todayK) { const key = ti + "_" + di; clearTimeout(mirT.current[key]);
      mirT.current[key] = setTimeout(async () => { const st = field === "status" ? value : "متأخر"; if (field === "lateMinutes" && cur.lateType === "حصص") return;
        const rec = await hdAttMirror(hk, dk, st, field === "lateMinutes" ? value : "", by, hdA.cfg); if (!rec) { pamToast("⚠️ تعذّر حفظ التعديل في سجل «حضوري» — تحقق من الاتصال"); return; }
        setHdA(h => ({ ...h, all: { ...h.all, [hk]: { ...ptObj(h.all[hk]), [dk]: rec } } }));
        if (field === "status") { const r = await hdTtSync([dk], { [hk]: { [dk]: rec } }, hdA.names, hdA.cfg, by); if (r.add.length) pamToast(`🗓️ ${name}: سُجّل غائباً في كل السجلات — يُطلب له الاحتياط`); else if (r.rem.length) pamToast(`↩️ ${name}: أُلغي غيابه من جدول الحصص والاحتياط`); else pamToast(`✅ ${name}: ${st} — حُفظ في سجل «حضوري» وحساب المعلم`); } }, field === "status" ? 0 : 900); return; }
    // غير موجود في «حضوري»: يبقى يدوياً مع ربط الغياب بجدول الحصص
    if (field === "status" && dk && name && (value === "غائب" || prevSt === "غائب") && !hdRemDay(dk)) ttAbsSync(dk, name, value === "غائب", "att", by).then(r => { if (r === "added") pamToast(`🗓️ ${name}: سُجّل غائباً في جدول الحصص — يُطلب له الاحتياط`); else if (r === "removed") pamToast(`↩️ ${name}: أُلغي غيابه من جدول الحصص`); else if (r === "nf" && value === "غائب") pamToast(`⚠️ ${name}: لم يُعثر على اسمه في جدول الحصص`); });
  };

  // ↺ إلغاء تعديل المدير والرجوع لحالة «حضوري» الأصلية
  const resetToHd = async (ti, di) => { if (!(await needUnl("إلغاء التعديل والرجوع لحالة «حضوري»"))) return; attInitialized.current = true; const dk = attDkOf(week, di); const hk = hdMap[ti];
    setAttendance(prev => { const row = { ...(prev[ti] || {}) }; const o = row[di]; if (o && o.notes && o.dk === dk) row[di] = { notes: o.notes, dk }; else delete row[di]; const next = { ...prev, [ti]: row }; DB.set("school-attendance", next); return next; });
    if (hk && hdA) { const rec = await hdAttMirror(hk, dk, null, "", _attUnlBy, hdA.cfg); if (rec) { setHdA(h => ({ ...h, all: { ...h.all, [hk]: { ...ptObj(h.all[hk]), [dk]: rec } } })); await hdTtSync([dk], { [hk]: { [dk]: rec } }, hdA.names, hdA.cfg, _attUnlBy); pamToast(`↺ ${tName(ti)}: أُعيدت حالة «حضوري» الأصلية`); } } };
  // debounce احتياطي — الحفظ الفعلي يتم في updateField مباشرة
  // debounce 1.5 ثانية احتياطي للتأكد من الحفظ
  useEffect(() => {
    if (!attInitialized.current) return;
    const t = setTimeout(() => saveAttendance(attendance), 1500);
    return () => clearTimeout(t);
  }, [attendance]);

  // إحصائيات
  const countStatus = (di, st) => teachers.filter((_, ti) => (A(ti, di).status || "حاضر") === st).length;
  const countLate = (di) => countStatus(di, "متأخر");
  const countAbsent = (di) => countStatus(di, "غائب");
  const countExcused = (di) => countStatus(di, "مستأذن");
  const countPresent = (di) => teachers.length - countLate(di) - countAbsent(di) - countExcused(di);
  // تأخر صباحي = متأخر بدون حصص محددة أو lateType = "صباحي"
  const countMorningLate = (di) => teachers.filter((_, ti) => {
    const r = A(ti, di);
    return r.status === "متأخر" && (r.lateType === "صباحي" || !r.lateType);
  }).length;
  // تأخر عن حصص = متأخر وlateType = "حصص"
  const countPeriodLate = (di) => teachers.filter((_, ti) => {
    const r = A(ti, di);
    return r.status === "متأخر" && r.lateType === "حصص";
  }).length;
  // إجمالي دقائق التأخر الصباحي
  const totalMorningMins = (di) => teachers.reduce((sum, _, ti) => {
    const r = A(ti, di);
    if (r.status === "متأخر" && (r.lateType === "صباحي" || !r.lateType)) return sum + (parseInt(r.lateMinutes) || 0);
    return sum;
  }, 0);
  // إجمالي دقائق التأخر عن الحصص
  const totalPeriodMins = (di) => teachers.reduce((sum, _, ti) => {
    const r = A(ti, di);
    if (r.status === "متأخر" && r.lateType === "حصص") return sum + (parseInt(r.lateMinutes) || 0);
    return sum;
  }, 0);
  const filtered = teachers.map((t, i) => ({ name: t, idx: i })).filter(t => t.name.includes(searchQuery));

  // استيراد المعلمين من إكسل
  const handleTeacherImport = async (file) => {
    await loadXLSX();
    const buf = await file.arrayBuffer();
    const wb = window.XLSX.read(buf);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const data = window.XLSX.utils.sheet_to_json(ws, { header: 1 });
    const names = data.flat().map(c => String(c||"").trim()).filter(c => c.length > 3 && isNaN(c));
    if (names.length > 0) {
      const merged = [...new Set([...teachers, ...names])];
      setTeachers(merged);
      saveTeachers(merged);
      alert(`✅ تم إضافة ${names.length} اسم. الإجمالي الآن: ${merged.length}`);
    }
    setShowExcelImport(false);
  };

  // طباعة اليومي
  const handlePrint = () => {
    const day = week.days[selectedDay];
    const assemblyVal = getAssembly(selectedDay);
    const assemblyLine = assemblyVal !== null
      ? `<div style="margin-bottom:12px;padding:8px 16px;border-radius:8px;font-size:12px;font-weight:bold;
          background:${assemblyVal?"#d1fae5":"#fee2e2"};color:${assemblyVal?"#065f46":"#991b1b"};display:inline-block">
          🎺 الطابور الصباحي: ${assemblyVal?"✅ نُفِّذ":"❌ لم يُنفَّذ"}
         </div>`
      : `<div style="color:#94a3b8;font-size:11px;margin-bottom:10px">🎺 الطابور الصباحي: لم يُسجَّل</div>`;
    const rows = teachers.map((t, ti) => {
      const r = A(ti, selectedDay);
      const st = r.status || "حاضر";
      let details = "—";
      if (st === "متأخر") {
        const periods = (r.latePeriods || []).join("، ");
        details = `تأخر ${r.lateMinutes || "—"} دقيقة — من الحصة: ${periods || "—"}`;
      } else if (st === "غائب") {
        details = `${r.absType || "اضطراري"} — ${r.notes || ""}`;
      } else if (st === "مستأذن") {
        details = `من ${r.excuseFrom||"—"} إلى ${r.excuseTo||"—"}${r.excuseReason?" — "+r.excuseReason:""}`;
      }
      const color = st === "حاضر" ? "#f0fdf4" : st === "متأخر" ? "#fffbeb" : st === "مستأذن" ? "#eff6ff" : "#fef2f2";
      return `<tr style="background:${color}"><td>${ti+1}</td><td style="text-align:right;padding:6px 10px">${t}</td><td>${st === "حاضر" ? "✅ حاضر" : st === "متأخر" ? "🕐 متأخر" : st === "مستأذن" ? "📋 مستأذن" : "❌ غائب"}</td><td>${details}</td></tr>`;
    }).join("");

    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8">
    <title>سجل الحضور — ${day.name}</title>
    <style>
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Noto Sans Arabic',Arial,sans-serif;padding:24px;direction:rtl;background:#fff;color:#111}
      .header{text-align:center;margin-bottom:20px;padding-bottom:12px;border-bottom:3px solid #0d9488}
      .header h1{font-size:20px;color:#0d9488;font-weight:900}
      .header p{font-size:13px;color:#555;margin-top:4px}
      .stats{display:flex;gap:12px;margin-bottom:16px;justify-content:center;flex-wrap:wrap}
      .stat{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:8px 20px;text-align:center}
      .stat.late{background:#fffbeb;border-color:#fde68a}
      .stat.abs{background:#fef2f2;border-color:#fecaca}
      .stat.exc{background:#eff6ff;border-color:#bfdbfe}
      .stat span{display:block;font-size:22px;font-weight:900}
      .stat small{font-size:11px;color:#555}
      .labor-box{border:2px solid #0d9488;border-radius:10px;padding:12px;margin-bottom:16px;background:#f0fdf4}
      .labor-box h2{font-size:14px;font-weight:900;color:#065f46;margin-bottom:10px;border-bottom:1px solid #6ee7b7;padding-bottom:6px}
      .labor-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}
      .labor-section{padding:8px;border-radius:8px}
      .labor-section.present{background:#d1fae5;border:1px solid #6ee7b7}
      .labor-section.excused{background:#dbeafe;border:1px solid #93c5fd}
      .labor-section.absent{background:#fee2e2;border:1px solid #fca5a5}
      .labor-section h3{font-size:12px;font-weight:900;margin-bottom:6px}
      .labor-section .names{font-size:11px;line-height:1.8}
      .excuse-detail{margin-top:6px;padding-top:5px;border-top:1px dashed #93c5fd;font-size:10.5px;color:#1d4ed8}
      table{width:100%;border-collapse:collapse;font-size:12px}
      th{background:#0d9488;color:#fff;padding:8px;text-align:center}
      td{border:1px solid #e5e7eb;padding:6px;text-align:center}
      .footer{text-align:center;margin-top:20px;font-size:11px;color:#999}
      @media print{@page{size:A4;margin:1.5cm}}
    </style></head><body>
    <div class="header">
      <h1>${SP.name}</h1>
      <p>سجل الحضور والغياب — ${day.name} | ${day.dateH} هـ | ${day.dateM} م</p>
    </div>
    ${assemblyLine}
    <div class="stats">
      <div class="stat"><span>${countPresent(selectedDay)}</span><small>✅ حاضر</small></div>
      <div class="stat late"><span>${countLate(selectedDay)}</span><small>🕐 متأخر</small></div>
      <div class="stat exc"><span>${countExcused(selectedDay)}</span><small>📋 مستأذن</small></div>
      <div class="stat abs"><span>${countAbsent(selectedDay)}</span><small>❌ غائب</small></div>
    </div>
    ${(() => {
      // نعتمد على زر الطابور الخاص بكل معلم تماماً كالواجهة
      const presentNames      = teachers.filter((_, ti) => getTeacherAssembly(ti, selectedDay) === true);
      const absentFromAsm     = teachers.filter((_, ti) => getTeacherAssembly(ti, selectedDay) === false);
      const notMarkedNames    = teachers.filter((_, ti) => getTeacherAssembly(ti, selectedDay) === null);
      const excuseGroups = {};
      teachers.forEach((t, ti) => {
        const r = A(ti, selectedDay);
        if (getTeacherAssembly(ti, selectedDay) === false && r.excuseReason) {
          if (!excuseGroups[r.excuseReason]) excuseGroups[r.excuseReason]=[];
          excuseGroups[r.excuseReason].push(t);
        }
      });
      const excuseDetailHTML = Object.entries(excuseGroups).map(([k,v])=>`<div>${k==="مولود"?"🎉":k==="وفاة"?"🕊️":k==="مرض"?"🏥":"📌"} <strong>${k}</strong>: ${v.join("، ")}</div>`).join("");
      const notMarkedHTML = notMarkedNames.length ? `<div class="labor-section" style="background:#f8fafc;border:1px solid #e2e8f0;grid-column:1/-1"><h3>⬜ لم يُسجَّل طابورهم (${notMarkedNames.length})</h3><div class="names" style="color:#64748b">${notMarkedNames.join(" · ")}</div></div>` : "";
      return `<div class="labor-box">
        <h2>🎺 الحضور للطابور الصباحي — حضر: ${presentNames.length} | لم يحضر: ${absentFromAsm.length} | الإجمالي: ${teachers.length}</h2>
        <div class="labor-grid">
          <div class="labor-section present">
            <h3>✅ حضروا الطابور (${presentNames.length})</h3>
            <div class="names">${presentNames.join(" · ") || "—"}</div>
          </div>
          <div class="labor-section absent">
            <h3>❌ لم يحضروا الطابور (${absentFromAsm.length})</h3>
            <div class="names">${absentFromAsm.map(n=>{ const ti=teachers.indexOf(n); const r=A(ti, selectedDay); const ic=r.excuseReason==="مولود"?"🎉":r.excuseReason==="وفاة"?"🕊️":r.excuseReason==="مرض"?"🏥":r.excuseReason?"📌":""; return ic?`${ic}${n}`:n; }).join(" · ") || "لا يوجد"}</div>
            ${excuseDetailHTML ? `<div class="excuse-detail">${excuseDetailHTML}</div>` : ""}
          </div>
          ${notMarkedHTML}
        </div>
      </div>`;
    })()}
    <table>
      <thead><tr><th>م</th><th>اسم المعلم / الإداري</th><th>الحالة</th><th>التفاصيل</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="footer">تم الإصدار بتاريخ ${new Date().toLocaleDateString('ar-SA')} — بوابة ${SP.short} الإلكترونية</div>
    <script>window.onload=()=>window.print()</script>
    </body></html>`);
  };

  // طباعة ملخص الأسبوع
  const handlePrintSummary = () => {
    const rows = teachers.map((t, ti) => {
      const morningLate = week.days.filter((_,di)=>{ const r=A(ti, di); return r.status==="متأخر"&&(r.lateType==="صباحي"||!r.lateType); }).length;
      const periodLate  = week.days.filter((_,di)=>{ const r=A(ti, di); return r.status==="متأخر"&&r.lateType==="حصص"; }).length;
      const absCount    = week.days.filter((_,di)=>(A(ti, di).status||"حاضر")==="غائب").length;
      const morningMins = week.days.reduce((s,_,di)=>{ const r=A(ti, di); return r.status==="متأخر"&&(r.lateType==="صباحي"||!r.lateType)?s+(parseInt(r.lateMinutes)||0):s; },0);
      const periodMins  = week.days.reduce((s,_,di)=>{ const r=A(ti, di); return r.status==="متأخر"&&r.lateType==="حصص"?s+(parseInt(r.lateMinutes)||0):s; },0);
      const color = absCount>0?"#fef2f2":morningLate+periodLate>0?"#fffbeb":"#fff";
      return `<tr style="background:${color}"><td>${ti+1}</td><td style="text-align:right;padding:6px 10px">${t}</td>
        ${week.days.map((_,di)=>{ const r=A(ti, di); const st=r.status||"حاضر"; const lt=r.lateType||"صباحي"; const min=r.lateMinutes||""; const rsn=r.excuseReason||""; const rsnIco=rsn==="مولود"?"🎉":rsn==="وفاة"?"🕊️":rsn==="مرض"?"🏥":rsn?"📌":""; return `<td>${st==="حاضر"?"✅":st==="متأخر"?(lt==="حصص"?`📚${min?min+"د":""}`:`🌅${min?min+"د":""}`)  :st==="مستأذن"?`📋${rsnIco}`:"❌"}</td>`; }).join("")}
        <td style="color:#ea580c;font-weight:bold">${morningLate||"—"}</td>
        <td style="color:#ea580c">${morningMins>0?morningMins+"د":"—"}</td>
        <td style="color:#d97706;font-weight:bold">${periodLate||"—"}</td>
        <td style="color:#d97706">${periodMins>0?periodMins+"د":"—"}</td>
        <td style="color:#dc2626;font-weight:bold">${absCount||"—"}</td></tr>`;
    }).join("");

    const w = window.open("", "_blank"); if (!w) return;
    w.document.write(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>ملخص الأسبوع</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Noto Sans Arabic',Arial,sans-serif;padding:24px;direction:rtl}
    .header{text-align:center;margin-bottom:16px;padding-bottom:10px;border-bottom:3px solid #7c3aed}
    .header h1{font-size:18px;color:#7c3aed;font-weight:900}.header p{font-size:12px;color:#555;margin-top:3px}
    table{width:100%;border-collapse:collapse;font-size:11px}
    th{background:#7c3aed;color:#fff;padding:7px;text-align:center}
    td{border:1px solid #e5e7eb;padding:5px;text-align:center}
    @media print{@page{size:A4 landscape;margin:1cm}}</style></head><body>
    <div class="header"><h1>${SP.name}</h1>
    <p>ملخص الحضور والغياب الأسبوعي — ${week.days[0]?.dateH} إلى ${week.days[week.days.length-1]?.dateH} هـ</p></div>
    <table><thead><tr><th>م</th><th>اسم المعلم</th>
    ${week.days.map((d,di)=>`<th>${d.name}<br/><span style="font-weight:normal;font-size:10px">${(() => { const a = getAssembly(di); return a !== null ? (a ? "🎺✅":"🎺❌") : "🎺—"; })()}</span></th>`).join("")}
    <th>🌅 تأخر صباحي</th><th>دقائق صباحي</th><th>📚 تأخر حصص</th><th>دقائق حصص</th><th>❌ غياب</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <div style="text-align:center;margin-top:16px;font-size:10px;color:#999">تم الإصدار بتاريخ ${new Date().toLocaleDateString('ar-SA')}</div>
    </body></html>`);
  };

  return (
    <div dir="rtl">
      {/* العنوان */}
      <div className="rounded-b-2xl p-6 mb-5 text-white shadow-xl"
        style={{ background: "linear-gradient(135deg, #0d9488 0%, #065f46 100%)" }}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right">
            <div className="text-4xl mb-1">📋</div>
            <h2 className="text-2xl font-black">سجل الحضور والغياب</h2>
            <p className="opacity-80 text-sm mt-1">{SP.name} — ١٤٤٨هـ</p>
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            <button onClick={handlePrint}
              className="bg-white text-teal-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-teal-50 flex items-center gap-1 shadow">
              🖨️ طباعة اليوم
            </button>
            <button onClick={() => { setShowSummary(true); }}
              className="bg-white text-purple-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-purple-50 flex items-center gap-1 shadow">
              📊 ملخص الأسبوع
            </button>
            <button onClick={() => setShowArchive(true)}
              className="bg-white text-amber-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-amber-50 flex items-center gap-1 shadow">
              🗂️ أرشيف الأسابيع {weekArchive && weekArchive.length > 0 && <span className="bg-amber-500 text-white text-xs rounded-full px-1.5 ml-1">{weekArchive.length}</span>}
            </button>
            <button onClick={() => setShowExcelImport(true)}
              className="bg-white text-green-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-50 flex items-center gap-1 shadow">
              📥 إضافة من إكسل
            </button>
            {mosalaList.length > 0 && (
              <button onClick={exportMosalaXLSX}
                className="bg-white text-purple-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-purple-50 flex items-center gap-1 shadow">
                📋 تصدير المساءلات ({mosalaList.length})
              </button>
            )}
            <button onClick={() => setShowAddTeacher(p=>!p)}
              className="bg-white text-blue-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-50 flex items-center gap-1 shadow">
              ➕ إضافة معلم
            </button>
            <button onClick={async () => {
              if (!(await needUnl("مسح بيانات الحضور اليدوية للأسبوع"))) return;
              if (!window.confirm("⚠️ سيتم مسح التعديلات اليدوية للأسبوع الحالي (بيانات «حضوري» لا تُمسح). هل أنت متأكد؟")) return;
              setAttendance({}); saveAttendance({});
              alert("✅ تم مسح بيانات الحضور");
            }}
              className="bg-red-700 bg-opacity-70 hover:bg-opacity-90 text-white rounded-xl px-3 py-2 text-sm font-bold border border-red-400 border-opacity-50 shadow">
              🗑️ مسح الحضور
            </button>
            <button onClick={async () => {
                setRefreshing(true);
                try {
                  const [freshAtt, freshWeek, freshTeachers, freshAssembly, freshTAssembly, freshMosala] = await Promise.all([
                    DB.get("school-attendance", {}),
                    DB.get("school-week", week),
                    DB.get("school-teachers", teachers),
                    DB.get("school-assembly", {}),
                    DB.get("school-teacher-assembly", {}),
                    DB.get("school-mosala", []),
                  ]);
                  if (freshAtt) { setAttendance(freshAtt); attInitialized.current = true; }
                  if (freshWeek?.days) {
                    const yr = parseInt((freshWeek.days[0]?.dateH||"").split('/')[2]||0);
                    if (yr > 1400 && yr < 1600) setWeek(freshWeek);
                  }
                  if (Array.isArray(freshTeachers) && freshTeachers.length) setTeachers(freshTeachers);
                  if (freshAssembly && typeof freshAssembly === "object" && Object.keys(freshAssembly).length > 0) {
                    setAssembly(freshAssembly);
                    try { localStorage.setItem("morning_assembly_v1", JSON.stringify(freshAssembly)); } catch {}
                  }
                  if (freshTAssembly && typeof freshTAssembly === "object" && Object.keys(freshTAssembly).length > 0) {
                    setTeacherAssembly(freshTAssembly);
                    try { localStorage.setItem("teacher_assembly_v1", JSON.stringify(freshTAssembly)); } catch {}
                  }
                  if (Array.isArray(freshMosala)) setMosalaList(freshMosala);
                  setLastSync(new Date().toLocaleTimeString("ar-SA"));
                } catch(e) {}
                setRefreshing(false);
              }}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-xl px-3 py-2 text-xs font-bold flex items-center gap-1 transition-all border border-white border-opacity-30"
              title="تحديث البيانات من السحابة">
              {refreshing ? "⏳ جارٍ التحديث..." : "🔄 تحديث"}
            </button>
            {lastSync && (
              <div className="bg-white bg-opacity-10 px-3 py-2 rounded-xl text-xs font-bold text-white opacity-70">
                آخر تحديث {lastSync}
              </div>
            )}
            <SyncStatusIndicator />
          </div>
        </div>
      </div>

      {/* ── إضافة معلم يدوياً ── */}
      {showAddTeacher && (
        <div className="bg-white rounded-2xl shadow-sm border-2 border-blue-200 p-4 mb-3 flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-48">
            <label className="text-xs font-bold text-gray-500 block mb-1">اسم المعلم *</label>
            <input value={newTeacherName} onChange={e=>setNewTeacherName(e.target.value)}
              placeholder="الاسم الرباعي"
              className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 text-sm focus:outline-none"
              style={{fontFamily:"inherit"}} />
          </div>
          <div className="flex-1 min-w-40">
            <label className="text-xs font-bold text-gray-500 block mb-1">رقم الهوية (اختياري)</label>
            <input value={newTeacherId} onChange={e=>setNewTeacherId(e.target.value)}
              placeholder="1xxxxxxxxx"
              className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 text-sm focus:outline-none"
              style={{fontFamily:"inherit"}} />
          </div>
          <div className="flex gap-2">
            <button onClick={addTeacherManually}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700">✅ إضافة</button>
            <button onClick={()=>{ setShowAddTeacher(false); setNewTeacherName(""); setNewTeacherId(""); }}
              className="bg-gray-100 text-gray-600 px-4 py-2.5 rounded-xl text-sm font-bold">إلغاء</button>
          </div>
        </div>
      )}

      {/* إحصائيات اليوم */}
      {!showSummary && (
        <>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 mb-3">
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3 text-center">
            <div className="text-3xl font-black text-emerald-700">{countPresent(selectedDay)}</div>
            <div className="text-xs font-bold text-emerald-600 mt-1">✅ حاضر</div>
          </div>
          <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-3 text-center">
            <div className="text-3xl font-black text-orange-700">{countMorningLate(selectedDay)}</div>
            <div className="text-xs font-bold text-orange-600 mt-1">🌅 تأخر صباحي</div>
            {totalMorningMins(selectedDay) > 0 && <div className="text-xs text-orange-400 mt-0.5">{totalMorningMins(selectedDay)} دقيقة</div>}
          </div>
          <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3 text-center">
            <div className="text-3xl font-black text-amber-700">{countPeriodLate(selectedDay)}</div>
            <div className="text-xs font-bold text-amber-600 mt-1">📚 تأخر عن حصة</div>
            {totalPeriodMins(selectedDay) > 0 && <div className="text-xs text-amber-400 mt-0.5">{totalPeriodMins(selectedDay)} دقيقة</div>}
          </div>
          <div className="bg-amber-50 border-2 border-amber-100 rounded-2xl p-3 text-center">
            <div className="text-3xl font-black text-amber-600">{countLate(selectedDay)}</div>
            <div className="text-xs font-bold text-amber-500 mt-1">🕐 إجمالي التأخر</div>
          </div>
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-3 text-center">
            <div className="text-3xl font-black text-blue-700">{countExcused(selectedDay)}</div>
            <div className="text-xs font-bold text-blue-600 mt-1">📋 مستأذن</div>
            {/* تفصيل أسباب الاستئذان */}
            {(() => {
              const reasons = {};
              teachers.forEach((_, ti) => {
                const r = A(ti, selectedDay);
                if ((r.status||"حاضر") === "مستأذن" && r.excuseReason) {
                  reasons[r.excuseReason] = (reasons[r.excuseReason]||0)+1;
                }
              });
              const entries = Object.entries(reasons);
              if (!entries.length) return null;
              return (
                <div className="mt-1 space-y-0.5">
                  {entries.map(([k,v]) => (
                    <div key={k} className="text-xs text-blue-500 font-bold leading-tight">
                      {k==="مولود"?"🎉":k==="وفاة"?"🕊️":k==="مرض"?"🏥":k==="موعد مستشفى"?"💊":"📌"} {k}: {v}
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-3 text-center">
            <div className="text-3xl font-black text-red-700">{countAbsent(selectedDay)}</div>
            <div className="text-xs font-bold text-red-600 mt-1">❌ غائب</div>
          </div>
        </div>

        {/* ── بطاقة الحاضرين للطابور ── */}
        {(() => {
          // نعتمد على زر الطابور الخاص بكل معلم (✅/❌) وليس حالة الحضور العامة
          const presentForAssembly  = teachers.filter((_, ti) => getTeacherAssembly(ti, selectedDay) === true);
          const absentFromAssembly  = teachers.filter((_, ti) => getTeacherAssembly(ti, selectedDay) === false);
          const notMarkedAssembly   = teachers.filter((_, ti) => getTeacherAssembly(ti, selectedDay) === null);

          // تجميع أسباب الاستئذان للغائبين عن الطابور
          const excuseReasonGroups = {};
          teachers.forEach((t, ti) => {
            const r = A(ti, selectedDay);
            if (getTeacherAssembly(ti, selectedDay) === false && r.excuseReason) {
              if (!excuseReasonGroups[r.excuseReason]) excuseReasonGroups[r.excuseReason] = [];
              excuseReasonGroups[r.excuseReason].push(t);
            }
          });

          return (
            <div className="bg-white rounded-2xl border-2 border-teal-200 shadow-sm mb-4 overflow-hidden">
              <div className="bg-gradient-to-l from-teal-600 to-emerald-700 px-4 py-2.5 flex items-center gap-2 flex-wrap">
                <span className="text-xl">🎺</span>
                <span className="font-black text-white text-sm">الحضور للطابور الصباحي</span>
                <div className="mr-auto flex gap-2 flex-wrap">
                  <span className="bg-emerald-500 bg-opacity-80 text-white font-black text-xs px-2.5 py-0.5 rounded-full">
                    ✅ حضر: {presentForAssembly.length}
                  </span>
                  <span className="bg-red-500 bg-opacity-80 text-white font-black text-xs px-2.5 py-0.5 rounded-full">
                    ❌ لم يحضر: {absentFromAssembly.length}
                  </span>
                  {notMarkedAssembly.length > 0 && (
                    <span className="bg-white bg-opacity-20 text-white font-black text-xs px-2.5 py-0.5 rounded-full">
                      ⬜ لم يُسجَّل: {notMarkedAssembly.length}
                    </span>
                  )}
                </div>
              </div>
              <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-3">

                {/* الحاضرون للطابور */}
                <div className="bg-emerald-50 rounded-xl p-2.5 border border-emerald-200">
                  <div className="text-xs font-black text-emerald-700 mb-2 flex items-center gap-1.5">
                    ✅ حضروا الطابور
                    <span className="bg-emerald-600 text-white text-xs font-black px-2 py-0.5 rounded-full">{presentForAssembly.length}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {presentForAssembly.map((name, i) => (
                      <span key={i} className="text-xs bg-white border border-emerald-300 text-emerald-800 font-bold px-2 py-0.5 rounded-lg">{name}</span>
                    ))}
                    {presentForAssembly.length === 0 && (
                      <span className="text-xs text-gray-400 italic">لا يوجد — سجّل الحضور في الجدول أدناه</span>
                    )}
                  </div>
                </div>

                {/* الغائبون عن الطابور */}
                <div className="bg-red-50 rounded-xl p-2.5 border border-red-200">
                  <div className="text-xs font-black text-red-700 mb-2 flex items-center gap-1.5">
                    ❌ لم يحضروا الطابور
                    <span className="bg-red-600 text-white text-xs font-black px-2 py-0.5 rounded-full">{absentFromAssembly.length}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-1">
                    {absentFromAssembly.map((name, i) => {
                      const r = A(teachers.indexOf(name), selectedDay);
                      const st = r.status || "حاضر";
                      const rIcon = r.excuseReason==="مولود"?"🎉":r.excuseReason==="وفاة"?"🕊️":r.excuseReason==="مرض"?"🏥":r.excuseReason==="موعد مستشفى"?"💊":st==="مستأذن"?"📋":st==="غائب"?"❌":"";
                      return (
                        <span key={i} className="text-xs bg-white border border-red-200 text-red-800 font-bold px-2 py-0.5 rounded-lg">
                          {rIcon} {name}
                        </span>
                      );
                    })}
                    {absentFromAssembly.length === 0 && (
                      <span className="text-xs text-gray-400 italic">لا يوجد</span>
                    )}
                  </div>
                  {Object.entries(excuseReasonGroups).length > 0 && (
                    <div className="mt-1.5 pt-1.5 border-t border-red-100 space-y-0.5">
                      {Object.entries(excuseReasonGroups).map(([reason, names]) => (
                        <div key={reason} className="text-xs text-red-600 font-bold">
                          {reason==="مولود"?"🎉":reason==="وفاة"?"🕊️":reason==="مرض"?"🏥":"📌"} {reason}: {names.join("، ")}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* لم يُسجَّل بعد */}
                {notMarkedAssembly.length > 0 && (
                  <div className="sm:col-span-2 bg-gray-50 rounded-xl p-2.5 border border-gray-200">
                    <div className="text-xs font-black text-gray-500 mb-2 flex items-center gap-1.5">
                      ⬜ لم يُسجَّل طابورهم بعد
                      <span className="bg-gray-400 text-white text-xs font-black px-2 py-0.5 rounded-full">{notMarkedAssembly.length}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {notMarkedAssembly.map((name, i) => (
                        <span key={i} className="text-xs bg-white border border-gray-200 text-gray-600 font-bold px-2 py-0.5 rounded-lg">{name}</span>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>
          );
        })()}

        <div className="mb-3 grid gap-2" style={{ background: unlocked ? "#fffbeb" : "#f0f9ff", border: `1.5px solid ${unlocked ? "#fcd34d" : "#bae6fd"}`, borderRadius: 16, padding: "10px 14px", fontSize: 12.5, fontWeight: 800, color: "#075985" }}>
          <div className="flex items-center gap-2 flex-wrap">
            <b style={{ fontSize: 14 }}>{unlocked ? "🔓 التعديل مفتوح" : "🔒 كل يوم بيومه — «حضوري» هو الحاسم"}</b>
            {(() => { const dk = attDkOf(week, selectedDay); return dk && !isFutureDay(selectedDay) ? <span style={{ background: hdUpDays.has(dk) ? "#dcfce7" : "#fef3c7", color: hdUpDays.has(dk) ? "#15803d" : "#92400e", borderRadius: 999, padding: "2px 10px" }}>{!hdA ? "⏳" : hdUpDays.has(dk) ? "✓ رُفع ملف «حضوري» لهذا اليوم" : "⏳ لم يُرفع «حضوري» بعد — الجميع حاضر"}</span> : null; })()}
            {unlocked
              ? <span className="flex items-center gap-2" style={{ marginInlineStart: "auto" }}><span style={{ color: "#92400e" }}>{_attUnlBy} • تبقّى {Math.max(1, Math.ceil(attUnlLeft() / 60000))} د</span><button onClick={() => { attLockNow(); setUnlK(x => x + 1); }} style={{ background: "#0f172a", color: "#fff", border: "none", borderRadius: 10, padding: "5px 12px", fontWeight: 900, fontSize: 12.5, cursor: "pointer", fontFamily: "inherit" }}>🔒 قفل الآن</button></span>
              : <button onClick={() => needUnl("فتح صلاحية تعديل الحضور")} style={{ marginInlineStart: "auto", background: "#0f766e", color: "#fff", border: "none", borderRadius: 10, padding: "6px 14px", fontWeight: 900, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>🔓 فتح صلاحية التعديل (هوية المدير)</button>}
          </div>
          <div style={{ color: "#475569", lineHeight: 1.9 }}>الجميع «حاضر» حتى يُرفع كشف «حضوري» (الصباح أو نهاية الدوام) • بعد الرفع: من لم يسجّل = <b style={{ color: "#b91c1c" }}>غائب</b> في كل السجلات ويُطلب له الاحتياط ويصله إشعار{hdStartM != null ? <> • الطابور والتأخر الصباحي: الحضور حتى <b>{`${Math.floor(hdStartM / 60)}:${String(hdStartM % 60).padStart(2, "0")}`}</b> = حاضر، وبعدها = متأخر</> : null} • تعديل المدير يُحفظ في سجل «حضوري» نفسه ويظهر في حساب المعلم.</div>
        </div>
        {/* ── بطاقة الطابور الصباحي ── */}
        <div className="mb-4">
          {(() => {
            const val = getAssembly(selectedDay);
            const day = week.days[selectedDay];
            return (
              <div className="flex items-center gap-3 bg-white rounded-2xl px-5 py-3 shadow-sm border-2 flex-wrap"
                style={{ borderColor: val === true ? "#059669" : val === false ? "#dc2626" : "#e2e8f0" }}>
                <div className="text-2xl">🎺</div>
                <div className="flex-1 min-w-0">
                  <div className="font-black text-sm text-gray-800">الطابور الصباحي</div>
                  <div className="text-xs text-gray-400 mt-0.5">{day?.name} — {day?.dateH} هـ</div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => setAssemblyDay(selectedDay, true)}
                    style={{
                      padding:"7px 18px", borderRadius:12, border:"2px solid",
                      borderColor: val === true ? "#059669" : "#e2e8f0",
                      background:  val === true ? "#059669" : "#f0fdf4",
                      color:       val === true ? "#fff"    : "#6b7280",
                      fontWeight:900, fontSize:13, cursor:"pointer", fontFamily:"'Cairo',sans-serif",
                      boxShadow: val === true ? "0 3px 10px rgba(5,150,105,0.3)" : "none",
                      transition:"all .15s",
                    }}>✅ نعم</button>
                  <button onClick={() => setAssemblyDay(selectedDay, false)}
                    style={{
                      padding:"7px 18px", borderRadius:12, border:"2px solid",
                      borderColor: val === false ? "#dc2626" : "#e2e8f0",
                      background:  val === false ? "#dc2626" : "#fef2f2",
                      color:       val === false ? "#fff"    : "#6b7280",
                      fontWeight:900, fontSize:13, cursor:"pointer", fontFamily:"'Cairo',sans-serif",
                      boxShadow: val === false ? "0 3px 10px rgba(220,38,38,0.3)" : "none",
                      transition:"all .15s",
                    }}>❌ لا</button>
                  {val !== null && (
                    <button onClick={() => setAssemblyDay(selectedDay, null)}
                      style={{ padding:"7px 10px", borderRadius:12, border:"2px solid #e2e8f0",
                               background:"#f8fafc", color:"#9ca3af", fontSize:12, cursor:"pointer" }}>
                      ↩
                    </button>
                  )}
                </div>
                {val !== null && (
                  <div className="w-full text-xs font-bold mt-1"
                    style={{ color: val ? "#059669" : "#dc2626" }}>
                    {val ? "🎺 تم تنفيذ الطابور الصباحي بنجاح" : "⚠️ لم يُنفَّذ الطابور الصباحي هذا اليوم"}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
        </>
      )}

      {/* ══ مودال أرشيف الأسابيع الفائتة ══ */}
      {showArchive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{background:"rgba(0,0,0,0.55)"}}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden" dir="rtl">
            <div className="bg-amber-500 text-white px-5 py-4 flex items-center justify-between">
              <div>
                <div className="font-black text-lg">🗂️ أرشيف الأسابيع الفائتة</div>
                <div className="text-xs opacity-80 mt-0.5">اضغط على أسبوع لاسترجاع بياناته</div>
              </div>
              <button onClick={() => setShowArchive(false)}
                className="bg-white bg-opacity-20 hover:bg-opacity-40 rounded-xl px-3 py-1.5 font-black text-white text-sm">✕</button>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto">
              {(!weekArchive || weekArchive.length === 0) ? (
                <div className="text-center py-10 text-gray-400">
                  <div className="text-4xl mb-3">📭</div>
                  <div className="font-bold text-sm">لا توجد أسابيع مؤرشفة بعد</div>
                  <div className="text-xs mt-1">بعد انتهاء كل أسبوع، اذهب للإعدادات وأرشف الأسبوع</div>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {weekArchive.map((entry, idx) => {
                    const firstDay = entry.week?.days?.[0];
                    const lastDay  = entry.week?.days?.[4] || entry.week?.days?.[entry.week.days.length-1];
                    const totalRecs = Object.values(entry.attendance || {}).reduce((s, days) =>
                      s + Object.values(days || {}).filter(r => r?.status && r.status !== "حاضر").length, 0);
                    return (
                      <div key={entry.id || idx}
                        className="border-2 border-amber-100 rounded-xl p-3 hover:border-amber-400 hover:bg-amber-50 transition-all">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-black text-gray-800 text-sm">
                              📅 {firstDay?.dateH} — {lastDay?.dateH} هـ
                            </div>
                            <div className="text-xs text-gray-500 mt-0.5">
                              ☀️ {firstDay?.dateM} — {lastDay?.dateM} م
                            </div>
                            <div className="text-xs text-gray-400 mt-0.5">
                              🗓️ أُرشف بتاريخ: {entry.archivedAt}
                              {totalRecs > 0 && <span className="mr-2 text-red-500 font-bold">• {totalRecs} تغيب/تأخر</span>}
                            </div>
                          </div>
                          <button
                            onClick={async () => {
                              if (!(await needUnl("استرجاع أسبوع من الأرشيف"))) return;
                              if (!window.confirm(`⚠️ سيتم تحميل بيانات الأسبوع:\n${firstDay?.dateH} — ${lastDay?.dateH} هـ\n\nسيتم استبدال الأسبوع والحضور الحاليين. هل أنت متأكد؟`)) return;
                              if (setWeek)       setWeek(entry.week);
                              if (saveWeek)      saveWeek(entry.week);
                              if (setAttendance) setAttendance(entry.attendance || {});
                              if (saveAttendance) saveAttendance(entry.attendance || {});
                              setShowArchive(false);
                              setSelectedDay(0);
                              alert("✅ تم استرجاع بيانات الأسبوع بنجاح!");
                            }}
                            className="bg-amber-500 hover:bg-amber-600 text-white rounded-xl px-4 py-2 text-xs font-black shadow flex-shrink-0">
                            📂 استرجاع
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="border-t border-gray-100 px-4 py-3 bg-gray-50 text-center">
              <span className="text-xs text-gray-400">لأرشفة الأسبوع الحالي: الإعدادات ← أرشفة الأسبوع</span>
            </div>
          </div>
        </div>
      )}

      {/* أيام الأسبوع + تغيير التاريخ */}
      <div className="flex gap-2 mb-2 overflow-x-auto pb-1 items-start">
        {week.days.map((day, i) => {
          const future = isFutureDay(i);
          return (
          <button key={i} onClick={async () => { if (i !== todayIdx && !(await needUnl(future ? `فتح يوم لم يحن بعد (${day.name} ${day.dateH})` : `الرجوع ليوم سابق (${day.name} ${day.dateH})`))) return; setSelectedDay(i); setShowSummary(false); setShowDatePicker(false); }}
            className={`flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
              future
                ? "bg-gray-100 text-gray-300 border-2 border-dashed border-gray-200 cursor-not-allowed opacity-50"
                : !showSummary && selectedDay === i
                  ? "bg-teal-600 text-white shadow-md"
                  : "bg-white text-gray-600 border-2 border-gray-100 hover:border-teal-200"
            }`}>
            <div className="font-black">{day.name}</div>
            <div className="text-xs font-bold opacity-80">🌙 {day.dateH}</div>
            <div className="text-xs opacity-60">☀️ {day.dateM}</div>
            {future && <div className="text-xs mt-0.5 text-gray-400">🔒 لم يحن</div>}
            {!future && i !== todayIdx && !unlocked && <div className="text-xs mt-0.5 text-gray-400">🔒 مقفل</div>}
            {i === todayIdx && <div className="text-xs mt-0.5 font-black">📍 اليوم</div>}
            {!future && !showSummary && selectedDay !== i && (countAbsent(i) > 0 || countLate(i) > 0) && (
              <div className="text-xs mt-0.5">
                {countAbsent(i) > 0 && <span className="text-red-500 font-bold">{countAbsent(i)}غ </span>}
                {countLate(i) > 0 && <span className="text-amber-500 font-bold">{countLate(i)}ت</span>}
              </div>
            )}
            {!future && (() => { const a = getAssembly(i); return a !== null ? <div className="text-xs mt-0.5 font-bold">{a ? "🎺✅" : "🎺❌"}</div> : null; })()}
          </button>
          );
        })}
        {/* زر تغيير الأسبوع */}
        <button onClick={async () => { if (!showDatePicker && !(await needUnl("تغيير الأسبوع المعروض"))) return; setShowDatePicker(p=>!p); setDpPreview(null); }}
          className={`flex-shrink-0 px-3 py-2.5 rounded-xl text-sm font-black transition-all border-2 ${showDatePicker ? "bg-amber-500 text-white border-amber-500" : "bg-white text-amber-600 border-amber-300 hover:bg-amber-50"}`}>
          📅<br/><span className="text-xs">تغيير</span>
        </button>
      </div>

      {/* لوحة تغيير التاريخ */}
      {showDatePicker && (
        <div className="bg-white border-2 border-teal-300 rounded-2xl p-4 mb-4 shadow-xl">
          {/* رأس */}
          <div className="flex items-center justify-between mb-4">
            <span className="font-black text-teal-800 text-sm">📅 تحديد أسبوع جديد</span>
            <div className="flex items-center gap-2">
              <button onClick={() => {
                const today = new Date();
                const dow = today.getDay();
                // الجمعة/السبت → يعودان لأحد الأسبوع المنتهي
                const diff = -dow;
                const sun = new Date(today); sun.setDate(today.getDate() + diff);
                const iso = `${sun.getFullYear()}-${String(sun.getMonth()+1).padStart(2,"0")}-${String(sun.getDate()).padStart(2,"0")}`;
                const nw = generateWeekDays(iso);
                if (setWeek) setWeek(nw);
                if (saveWeek) saveWeek(nw);
                setShowDatePicker(false);
                // الجمعة/السبت → افتح الخميس (آخر يوم دراسي)، غيرها → اليوم الحالي
                setSelectedDay(dow < 5 ? dow : 4);
              }} style={{background:"#ccfbf1",color:"#0f766e",border:"none",borderRadius:10,padding:"6px 14px",fontSize:12,fontWeight:900,cursor:"pointer",fontFamily:"inherit"}}>
                📍 الأسبوع الحالي
              </button>
              <button onClick={() => { setShowDatePicker(false); setDpPreview(null); }}
                style={{background:"#f1f5f9",border:"none",borderRadius:10,padding:"6px 12px",fontSize:14,cursor:"pointer",color:"#64748b",fontWeight:900}}>✕</button>
            </div>
          </div>

          {/* ── منتقي التاريخ الميلادي ── */}
          <div style={{background:"#f0fdf4",borderRadius:14,padding:"14px 12px",marginBottom:12,border:"2px solid #bbf7d0"}}>
            <div style={{fontSize:11,fontWeight:900,color:"#065f46",marginBottom:10,textAlign:"center"}}>☀️ التاريخ الميلادي — اختر أي يوم من الأسبوع المطلوب</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 2fr 1.5fr",gap:8}}>
              {/* اليوم */}
              <div>
                <div style={{fontSize:10,fontWeight:700,color:"#6b7280",marginBottom:4}}>اليوم</div>
                <select value={dpDay} onChange={e=>{setDpDay(Number(e.target.value));setDpPreview(null);}}
                  style={{width:"100%",padding:"10px 6px",borderRadius:10,border:"2px solid #d1fae5",fontSize:15,fontWeight:900,fontFamily:"inherit",background:"#fff",textAlign:"center",WebkitAppearance:"none",appearance:"none",cursor:"pointer"}}>
                  {Array.from({length:31},(_,i)=>i+1).map(d=>(
                    <option key={d} value={d}>{String(d).padStart(2,"0")}</option>
                  ))}
                </select>
              </div>
              {/* الشهر */}
              <div>
                <div style={{fontSize:10,fontWeight:700,color:"#6b7280",marginBottom:4}}>الشهر</div>
                <select value={dpMonth} onChange={e=>{setDpMonth(Number(e.target.value));setDpPreview(null);}}
                  style={{width:"100%",padding:"10px 6px",borderRadius:10,border:"2px solid #d1fae5",fontSize:13,fontWeight:900,fontFamily:"inherit",background:"#fff",WebkitAppearance:"none",appearance:"none",cursor:"pointer"}}>
                  {["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"].map((m,i)=>(
                    <option key={i+1} value={i+1}>{m}</option>
                  ))}
                </select>
              </div>
              {/* السنة */}
              <div>
                <div style={{fontSize:10,fontWeight:700,color:"#6b7280",marginBottom:4}}>السنة</div>
                <select value={dpYear} onChange={e=>{setDpYear(Number(e.target.value));setDpPreview(null);}}
                  style={{width:"100%",padding:"10px 6px",borderRadius:10,border:"2px solid #d1fae5",fontSize:14,fontWeight:900,fontFamily:"inherit",background:"#fff",textAlign:"center",WebkitAppearance:"none",appearance:"none",cursor:"pointer"}}>
                  {[2026,2027,2028,2029,2030].map(y=>(
                    <option key={y} value={y}>{y} م</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* أزرار */}
          <div style={{display:"flex",gap:8}}>
            <button onClick={handleDpGenerate}
              style={{flex:1,padding:"12px",borderRadius:12,background:"linear-gradient(135deg,#f59e0b,#d97706)",color:"#fff",fontSize:14,fontWeight:900,border:"none",cursor:"pointer",fontFamily:"inherit"}}>
              👁️ معاينة الأسبوع
            </button>
            {dpPreview && (
              <button onClick={handleDpConfirm}
                style={{flex:1,padding:"12px",borderRadius:12,background:"linear-gradient(135deg,#0d9488,#065f46)",color:"#fff",fontSize:14,fontWeight:900,border:"none",cursor:"pointer",fontFamily:"inherit"}}>
                ✅ تطبيق وحفظ
              </button>
            )}
          </div>

          {/* معاينة الأسبوع */}
          {dpPreview && (
            <div style={{marginTop:12,display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:6}}>
              {dpPreview.days.map((d,i)=>(
                <div key={i} style={{background:"#f0fdf4",borderRadius:12,padding:"8px 4px",textAlign:"center",border:"2px solid #bbf7d0"}}>
                  <div style={{fontSize:11,fontWeight:900,color:"#0f766e"}}>{d.name}</div>
                  <div style={{fontSize:10,color:"#6b7280",marginTop:4}}>☀️ {d.dateM}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* بحث */}
      <input type="text" placeholder="🔍 بحث عن معلم أو إداري..." value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm bg-white mb-4" />

      {/* ملخص الأسبوع */}
      {showSummary ? (
        <div className="bg-white rounded-2xl shadow-sm border border-purple-100 overflow-hidden">
          <div className="flex items-center justify-between bg-purple-600 text-white px-4 py-3">
            <div className="font-black text-lg">📊 ملخص غياب وتأخر الأسبوع</div>
            <div className="flex gap-2">
              <button onClick={handlePrintSummary} className="bg-white text-purple-700 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-purple-50">🖨️ طباعة</button>
              <button onClick={() => setShowSummary(false)} className="bg-white bg-opacity-20 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-opacity-30">✕ إغلاق</button>
            </div>
          </div>

          {/* ── ملخص الطابور الأسبوعي ── */}
          <div className="flex gap-3 px-4 py-3 overflow-x-auto border-b border-purple-100 bg-purple-50">
            <span className="text-xs font-black text-purple-700 flex-shrink-0 self-center">🎺 الطابور:</span>
            {week.days.map((d, di) => {
              const val = getAssembly(di);
              return (
                <div key={di} className="flex-shrink-0 text-center px-3 py-1.5 rounded-xl text-xs font-bold"
                  style={{
                    background: val === true ? "#d1fae5" : val === false ? "#fee2e2" : "#f3f4f6",
                    color: val === true ? "#065f46" : val === false ? "#991b1b" : "#9ca3af",
                    border: `1.5px solid ${val === true ? "#6ee7b7" : val === false ? "#fca5a5" : "#e5e7eb"}`,
                  }}>
                  <div>{d.name}</div>
                  <div className="mt-0.5">{val === true ? "✅ نُفِّذ" : val === false ? "❌ لم يُنفَّذ" : "— لم يُسجَّل"}</div>
                </div>
              );
            })}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-purple-50">
                  <th className="p-2 text-right font-bold text-gray-600 w-8">م</th>
                  <th className="p-2 text-right font-bold text-gray-600">اسم المعلم / الإداري</th>
                  {week.days.map((d, i) => <th key={i} className="p-2 text-center font-bold text-gray-600">{d.name}</th>)}
                  <th className="p-2 text-center font-bold text-orange-600">🌅 صباحي</th>
                  <th className="p-2 text-center font-bold text-orange-500">دقائق صباحي</th>
                  <th className="p-2 text-center font-bold text-amber-600">📚 حصص</th>
                  <th className="p-2 text-center font-bold text-amber-500">دقائق حصص</th>
                  <th className="p-2 text-center font-bold text-red-700">❌ غياب</th>
                </tr>
              </thead>
              <tbody>
                {teachers.filter(t => t.includes(searchQuery)).map((teacher, ti) => {
                  const morningLate = week.days.filter((_, di) => { const r = A(ti, di); return r.status==="متأخر" && (r.lateType==="صباحي"||!r.lateType); }).length;
                  const periodLate = week.days.filter((_, di) => { const r = A(ti, di); return r.status==="متأخر" && r.lateType==="حصص"; }).length;
                  const absCount = week.days.filter((_, di) => (A(ti, di).status||"حاضر")==="غائب").length;
                  const morningMins = week.days.reduce((s,_,di)=>{ const r=A(ti, di); return r.status==="متأخر"&&(r.lateType==="صباحي"||!r.lateType)?s+(parseInt(r.lateMinutes)||0):s; },0);
                  const periodMins = week.days.reduce((s,_,di)=>{ const r=A(ti, di); return r.status==="متأخر"&&r.lateType==="حصص"?s+(parseInt(r.lateMinutes)||0):s; },0);
                  const anyLate = morningLate + periodLate;
                  return (
                    <tr key={ti} className={`border-t border-gray-100 ${absCount>0?"bg-red-50":anyLate>0?"bg-amber-50":"hover:bg-gray-50"}`}>
                      <td className="p-2 text-center text-gray-400 font-bold">{ti+1}</td>
                      <td className="p-2 font-medium text-gray-800">{teacher}</td>
                      {week.days.map((_, di) => {
                        const r = A(ti, di);
                        const st = r.status || "حاضر";
                        const lt = r.lateType || "صباحي";
                        const min = r.lateMinutes || "";
                        return (
                          <td key={di} className="p-2 text-center">
                            {st==="حاضر" ? <span className="text-green-500">✅</span>
                              : st==="متأخر" ? <span className={lt==="حصص"?"text-amber-600":"text-orange-600"} title={lt}>
                                  {lt==="حصص"?"📚":"🌅"}{min&&<span className="text-xs"> {min}د</span>}
                                </span>
                              : <span className="text-red-500">❌</span>}
                          </td>
                        );
                      })}
                      <td className="p-2 text-center font-black text-orange-600">{morningLate||"—"}</td>
                      <td className="p-2 text-center font-black text-orange-500">{morningMins>0?`${morningMins}د`:"—"}</td>
                      <td className="p-2 text-center font-black text-amber-600">{periodLate||"—"}</td>
                      <td className="p-2 text-center font-black text-amber-500">{periodMins>0?`${periodMins}د`:"—"}</td>
                      <td className="p-2 text-center font-black text-red-700">{absCount||"—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* جدول الحضور اليومي */
        <div className={cx.cardSm}>
          <div className="bg-teal-600 text-white px-4 py-3 text-center">
            <span className="font-black">{week.days[selectedDay].name}</span>
            <span className="mx-2 opacity-60">|</span>
            <span className="text-sm opacity-90">{week.days[selectedDay].dateH} هـ</span>
            <span className="mx-2 opacity-60">|</span>
            <span className="text-sm opacity-90">{week.days[selectedDay].dateM} م</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "#f0fdfa" }}>
                  <th className="p-3 text-right text-xs font-bold text-gray-500 w-8">م</th>
                  <th className="p-3 text-right text-xs font-bold text-gray-500">اسم المعلم / الإداري</th>                  <th className="p-3 text-center text-xs font-bold text-gray-500 w-28">الحالة</th>
                  <th className="p-3 text-center text-xs font-bold text-amber-700">الحصة</th>
                  <th className="p-3 text-center text-xs font-bold text-amber-700">مدة التأخر</th>
                  <th className="p-3 text-center text-xs font-bold text-red-600">نوع الغياب</th>
                  <th className="p-3 text-center text-xs font-bold text-gray-500">ملاحظات</th>
                  <th className="p-3 text-center text-xs font-bold text-teal-700">🎺 طابور</th>
                  <th className="p-3 text-center text-xs font-bold text-red-700">مساءلة</th>
                  <th className="p-3 text-center text-xs font-bold text-gray-400">حذف</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(({ name, idx: ti }) => {
                  const r = A(ti, selectedDay);
                  const status = r.status || "حاضر";
                  const isLate = status === "متأخر";
                  const isAbsent = status === "غائب";
                  const rowBg = isAbsent ? "#fef2f2" : isLate ? "#fffbeb" : "#fff";

                  return (
                    <tr key={ti} style={{ background: rowBg }} className="border-t border-gray-100">
                      <td className="p-2 text-center text-xs text-gray-400 font-bold">{ti + 1}</td>
                      <td className="p-2.5">
                        <div className="flex items-center gap-2">
                          <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${isAbsent ? "bg-red-400" : isLate ? "bg-amber-400" : status==="مستأذن" ? "bg-blue-400" : "bg-green-400"}`}></div>
                          <span className="font-medium text-gray-800 text-sm">{name}</span>
                        </div>
                        <div className="flex items-center gap-1 flex-wrap" style={{ marginTop: 3, paddingInlineStart: 18 }}>
                          {r.src === "hd" && !r.fx && <span style={{ fontSize: 10.5, fontWeight: 800, borderRadius: 999, padding: "1px 8px", background: "#e0f2fe", color: "#0369a1" }}>📲 من حضوري{r.ph === "m" ? " (رفع الصباح)" : ""}{r.at ? ` • حضر ${r.at}` : ""}{r.rm ? " • 🏠 عن بعد" : ""}</span>}
                          {r.src === "hd" && r.fx && <span style={{ fontSize: 10.5, fontWeight: 800, borderRadius: 999, padding: "1px 8px", background: "#f5f3ff", color: "#6d28d9" }}>🛡️ تعديل {r.fixBy || "الإدارة"}{r.at ? ` • ${r.at}` : ""}</span>}
                          {r.src === "man" && <span style={{ fontSize: 10.5, fontWeight: 800, borderRadius: 999, padding: "1px 8px", background: "#f5f3ff", color: "#6d28d9" }}>✍️ إدخال يدوي{r.by ? ` — ${r.by}` : ""}{r.at ? ` • حضوري: ${r.at}` : ""}</span>}
                          {((r.src === "hd" && r.fx) || (r.src === "man" && r.hdSt && r.hdSt !== r.status)) && <button onClick={() => resetToHd(ti, selectedDay)} title="إلغاء التعديل واعتماد حالة حضوري الأصلية" style={{ fontSize: 10.5, fontWeight: 800, background: "#fff", color: "#0369a1", border: "1px solid #bae6fd", borderRadius: 999, padding: "0 8px", cursor: "pointer" }}>↺ حالة حضوري الأصلية</button>}
                          {!r.src && !isFutureDay(selectedDay) && <span style={{ fontSize: 10.5, fontWeight: 800, borderRadius: 999, padding: "1px 8px", background: "#f0fdf4", color: "#15803d" }}>{hdUpDays.has(attDkOf(week, selectedDay)) ? (hdMap[ti] ? "✅ حاضر — لا سجل له في كشف هذا اليوم" : "✅ حاضر — اسمه غير موجود في حضوري") : "✅ حاضر — بانتظار رفع «حضوري»"}</span>}
                        </div>
                      </td>

                      {/* الحالة */}
                      <td className="p-1.5 text-center">
                        <div className="flex gap-1 justify-center flex-wrap">
                          {ATTENDANCE_STATUS.map(st => {
                            const stBg  = st==="حاضر"?"#dcfce7":st==="متأخر"?"#fef3c7":st==="مستأذن"?"#dbeafe":"#fee2e2";
                            const stBrd = st==="حاضر"?"#16a34a":st==="متأخر"?"#d97706":st==="مستأذن"?"#2563eb":"#dc2626";
                            const stClr = st==="حاضر"?"#15803d":st==="متأخر"?"#92400e":st==="مستأذن"?"#1d4ed8":"#991b1b";
                            const stIco = st==="حاضر"?"✅":st==="متأخر"?"🕐":st==="مستأذن"?"📋":"❌";
                            return (
                              <button key={st} onClick={() => updateField(ti, selectedDay, "status", st)}
                                className="px-2 py-1.5 rounded-lg text-xs font-bold transition-all border-2"
                                style={{
                                  background:   status === st ? stBg  : "#f9fafb",
                                  borderColor:  status === st ? stBrd : "#e5e7eb",
                                  color:        status === st ? stClr : "#9ca3af",
                                }}>
                                {stIco} {st}
                              </button>
                            );
                          })}
                        </div>
                      </td>

                      {/* الحصة المتأخر عنها */}
                      <td className="p-1.5 text-center">
                        {isLate ? (
                          <div className="space-y-1.5">
                            {/* نوع التأخر */}
                            <div className="flex gap-1 justify-center">
                              {["صباحي","حصص"].map(lt => (
                                <button key={lt} onClick={() => updateField(ti, selectedDay, "lateType", lt)}
                                  className="px-2.5 py-1 rounded-lg text-xs font-black border-2 transition-all"
                                  style={{
                                    background: (r.lateType||"صباحي") === lt ? (lt==="صباحي"?"#fff7ed":"#fefce8") : "#f9fafb",
                                    borderColor: (r.lateType||"صباحي") === lt ? (lt==="صباحي"?"#ea580c":"#ca8a04") : "#e5e7eb",
                                    color: (r.lateType||"صباحي") === lt ? (lt==="صباحي"?"#9a3412":"#713f12") : "#9ca3af",
                                  }}>
                                  {lt === "صباحي" ? "🌅" : "📚"} {lt}
                                </button>
                              ))}
                            </div>
                            {/* أرقام الحصص — تظهر فقط عند تأخر عن حصص */}
                            {(r.lateType === "حصص") && (
                              <div className="flex flex-wrap gap-1 justify-center">
                                {PERIODS.map((p, pi) => {
                                  const sel = (r.latePeriods || []).includes(p);
                                  return (
                                    <button key={pi} onClick={() => {
                                      const cur = r.latePeriods || [];
                                      updateField(ti, selectedDay, "latePeriods", sel ? cur.filter(x => x !== p) : [...cur, p]);
                                    }}
                                      className="px-1.5 py-1 rounded-lg text-xs font-bold border-2 transition-all"
                                      style={{ background: sel?"#fef3c7":"#f9fafb", borderColor: sel?"#f59e0b":"#e5e7eb", color: sel?"#92400e":"#9ca3af" }}>
                                      {pi+1}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        ) : <span className="text-gray-200 text-lg">—</span>}
                      </td>

                      {/* مدة التأخر */}
                      <td className="p-1.5 text-center">
                        {isLate ? (
                          <div className="flex items-center gap-1 justify-center">
                            <input type="number" min="1" max="120" placeholder="دقيقة"
                              value={r.lateMinutes || ""}
                              onChange={e => updateField(ti, selectedDay, "lateMinutes", e.target.value)}
                              className="w-16 px-2 py-1.5 rounded-lg border-2 border-amber-200 text-center text-xs font-bold focus:outline-none focus:border-amber-400 bg-amber-50"
                              style={{ fontFamily: "inherit" }} />
                            <span className="text-xs text-amber-600 font-bold">د</span>
                          </div>
                        ) : <span className="text-gray-200 text-lg">—</span>}
                      </td>

                      {/* نوع الغياب */}
                      <td className="p-1.5 text-center">
                        {status === "مستأذن" ? (
                          <div className="space-y-1">
                            <div className="flex gap-1 items-center justify-center">
                              <span className="text-xs text-blue-600 font-bold">من</span>
                              <input type="time" value={r.excuseFrom || ""}
                                onChange={e => updateField(ti, selectedDay, "excuseFrom", e.target.value)}
                                className="w-24 px-1.5 py-1 rounded-lg border-2 border-blue-200 text-xs font-bold focus:outline-none bg-blue-50 text-blue-700"
                                style={{ fontFamily:"inherit" }} />
                            </div>
                            <div className="flex gap-1 items-center justify-center">
                              <span className="text-xs text-blue-600 font-bold">إلى</span>
                              <input type="time" value={r.excuseTo || ""}
                                onChange={e => updateField(ti, selectedDay, "excuseTo", e.target.value)}
                                className="w-24 px-1.5 py-1 rounded-lg border-2 border-blue-200 text-xs font-bold focus:outline-none bg-blue-50 text-blue-700"
                                style={{ fontFamily:"inherit" }} />
                            </div>
                            <select value={r.excuseReason || ""}
                              onChange={e => updateField(ti, selectedDay, "excuseReason", e.target.value)}
                              className="w-full px-1.5 py-1 rounded-lg border-2 border-blue-200 text-xs font-bold focus:outline-none bg-blue-50 text-blue-700">
                              <option value="">— السبب —</option>
                              <option>موعد مستشفى</option>
                              <option>مرض</option>
                              <option>مولود</option>
                              <option>وفاة</option>
                              <option>حالة طارئة</option>
                              <option>إجراءات رسمية</option>
                              <option>أخرى</option>
                            </select>
                          </div>
                        ) : status === "غائب" ? (
                          <select value={r.absType || "اضطراري"}
                            onChange={e => updateField(ti, selectedDay, "absType", e.target.value)}
                            className="px-2 py-1.5 rounded-lg border-2 border-red-200 text-xs font-bold focus:outline-none bg-red-50 text-red-700">
                            <option>اضطراري</option>
                            <option>مرضي</option>
                            <option>اعتيادي</option>
                            <option>إذن خروج</option>
                          </select>
                        ) : <span className="text-gray-200 text-lg">—</span>}
                      </td>

                      {/* ملاحظات */}
                      <td className="p-1.5">
                        <input type="text" placeholder="ملاحظة..."
                          value={r.notes || ""}
                          onChange={e => updateField(ti, selectedDay, "notes", e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg border-2 border-gray-200 text-xs focus:outline-none focus:border-teal-400 text-center"
                          style={{ fontFamily: "inherit", minWidth: "90px" }} />
                      </td>

                      {/* الطابور الصباحي */}
                      <td className="p-1.5 text-center">
                        {(() => {
                          const asmVal = getTeacherAssembly(ti, selectedDay);
                          const MADAR  = "https://app.mobile.net.sa";
                          return (
                            <div style={{ display:"flex", flexDirection:"column", gap:4, alignItems:"center" }}>
                              <div style={{ display:"flex", gap:4 }}>
                                <button onClick={() => setTeacherAssemblyVal(ti, selectedDay, true)}
                                  title="حضر الطابور"
                                  style={{
                                    padding:"4px 8px", borderRadius:8, border:"1.5px solid",
                                    borderColor: asmVal === true ? "#059669" : "#e5e7eb",
                                    background:  asmVal === true ? "#059669" : "#f0fdf4",
                                    color:       asmVal === true ? "#fff"    : "#9ca3af",
                                    fontWeight:800, fontSize:11, cursor:"pointer",
                                  }}>✅</button>
                                <button onClick={() => setTeacherAssemblyVal(ti, selectedDay, false)}
                                  title="لم يحضر الطابور"
                                  style={{
                                    padding:"4px 8px", borderRadius:8, border:"1.5px solid",
                                    borderColor: asmVal === false ? "#dc2626" : "#e5e7eb",
                                    background:  asmVal === false ? "#dc2626" : "#fef2f2",
                                    color:       asmVal === false ? "#fff"    : "#9ca3af",
                                    fontWeight:800, fontSize:11, cursor:"pointer",
                                  }}>❌</button>
                              </div>
                              {asmVal !== null && asmSrc(ti, selectedDay) === "hd" && <span style={{ fontSize: 9.5, fontWeight: 800, color: asmVal ? "#047857" : "#b45309", whiteSpace: "nowrap" }}>{asmVal ? "✓ قبل بداية الدوام" : "⏰ بعد بداية الدوام"} (حضوري)</span>}
                              {asmVal === false && (
                                <a href={MADAR} target="_blank" rel="noopener noreferrer"
                                  style={{ fontSize:9, color:"#2563eb", fontWeight:700, textDecoration:"none",
                                           background:"#eff6ff", borderRadius:6, padding:"2px 5px", whiteSpace:"nowrap" }}>
                                  📲 المدار
                                </a>
                              )}
                            </div>
                          );
                        })()}
                      </td>

                      {/* زر المساءلة */}
                      <td className="p-1.5 text-center">
                        {(isLate || isAbsent) ? (
                          <button
                            onClick={() => {
                              const day = week.days[selectedDay];
                              // حفظ بيانات المساءلة مؤقتاً لاستخدامها في صفحة النماذج
                              try {
                                localStorage.setItem("mosala_prefill", JSON.stringify({
                                  teacherName: name,
                                  status,
                                  lateType: r.lateType,
                                  lateMinutes: r.lateMinutes,
                                  absType: r.absType,
                                  dayName: day.name,
                                  dateH: day.dateH,
                                  dateM: day.dateM,
                                  notes: r.notes || "",
                                  latePeriods: r.latePeriods || [],
                                  timestamp: Date.now(),
                                }));
                              } catch {}
                              if (navigate) navigate("hfx");
                            }}
                            title="فتح نموذج المساءلة الرسمي"
                            style={{
                              background: isAbsent
                                ? "linear-gradient(135deg,#dc2626,#b91c1c)"
                                : "linear-gradient(135deg,#d97706,#b45309)",
                              border:"none", borderRadius:10, padding:"6px 10px",
                              color:"#fff", fontWeight:900, fontSize:11, cursor:"pointer",
                              boxShadow:"0 2px 8px rgba(0,0,0,0.2)", fontFamily:"'Cairo',sans-serif",
                              whiteSpace:"nowrap",
                            }}>
                            📋 مساءلة
                          </button>
                        ) : (
                          <span style={{ color:"#e5e7eb", fontSize:18 }}>—</span>
                        )}
                      </td>

                      {/* حذف المعلم */}
                      <td className="p-1.5 text-center">
                        <button
                          onClick={() => {
                            if (!window.confirm(`⚠️ حذف المعلم "${name}" من القائمة؟`)) return;
                            const updated = teachers.filter((_, i) => i !== ti);
                            setTeachers(updated); saveTeachers(updated);
                          }}
                          className="text-red-300 hover:text-red-600 hover:bg-red-50 rounded-lg p-1.5 transition-all"
                          title="حذف المعلم من القائمة">
                          🗑️
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ════════ نافذة المساءلة الرسمية ════════ */}
      {showMosala && mosalaData && (() => {
        const isLate = mosalaData.status === "متأخر";
        const reasons = isLate ? MOSALA_LATE_REASONS : MOSALA_ABS_REASONS;
        const ex = mosalaData.existing;
        const [form, setForm] = useState(ex || {
          reason: reasons[0],
          action: MOSALA_ACTIONS[0],
          arrivalTime: "",
          notes: "",
          teacherResponse: "",
        });
        const setF = (k,v) => setForm(p=>({...p,[k]:v}));

        const saveMosala = () => {
          const rec = {
            id: ex?.id || `M-${Date.now()}`,
            teacherIdx: mosalaData.ti,
            teacherName: mosalaData.name,
            dayIdx: mosalaData.dayIdx,
            dayName: mosalaData.dayName,
            dateH: mosalaData.dateH,
            dateM: mosalaData.dateM,
            status: mosalaData.status,
            lateType: mosalaData.r.lateType,
            lateMinutes: mosalaData.r.lateMinutes,
            absType: mosalaData.r.absType,
            ...form,
            savedAt: new Date().toLocaleDateString("ar-SA"),
          };
          const filtered = mosalaList.filter(m => !(m.teacherIdx === mosalaData.ti && m.dayIdx === mosalaData.dayIdx));
          saveMosalaList([rec, ...filtered]);
          setShowMosala(false);
          return rec;
        };

        const saveAndPrint = () => { const rec = saveMosala(); setTimeout(() => printMosala(rec), 100); };

        const accentColor = isLate ? "#d97706" : "#dc2626";
        const accentBg    = isLate ? "#fffbeb" : "#fef2f2";

        return (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-3"
            style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif" }}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-screen overflow-y-auto" dir="rtl">

              {/* رأس النافذة */}
              <div style={{ background:`linear-gradient(135deg,${accentColor},${isLate?"#b45309":"#b91c1c"})`,
                borderRadius:"16px 16px 0 0", padding:"16px 20px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={{ color:"#fff", fontWeight:900, fontSize:16 }}>
                      📋 نموذج مساءلة {isLate?"تأخر":"غياب"}
                    </div>
                    <div style={{ color:"rgba(255,255,255,0.8)", fontSize:11, marginTop:3 }}>
                      {mosalaData.name} — {mosalaData.dayName} {mosalaData.dateH} هـ
                    </div>
                  </div>
                  <button onClick={() => setShowMosala(false)}
                    style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8,
                             color:"#fff", fontSize:18, fontWeight:900, cursor:"pointer", padding:"4px 10px" }}>✕</button>
                </div>
              </div>

              <div style={{ padding:"18px 20px" }}>
                {/* بيانات المعلم */}
                <div style={{ background:accentBg, borderRadius:12, padding:12, marginBottom:14,
                  border:`1.5px solid ${accentColor}44` }}>
                  <div style={{ fontWeight:900, fontSize:12, color:accentColor, marginBottom:8 }}>📌 بيانات المخالفة</div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
                    {[
                      ["اسم المعلم", mosalaData.name],
                      ["الحالة", mosalaData.status],
                      ...(isLate ? [
                        ["نوع التأخر", mosalaData.r.lateType === "حصص" ? "تأخر عن حصة" : "تأخر صباحي"],
                        ["المدة", mosalaData.r.lateMinutes ? mosalaData.r.lateMinutes + " دقيقة" : "—"],
                      ] : [
                        ["نوع الغياب", mosalaData.r.absType || "—"],
                        ["اليوم", mosalaData.dayName],
                      ]),
                    ].map(([l,v]) => (
                      <div key={l} style={{ background:"rgba(255,255,255,0.7)", borderRadius:8, padding:"6px 10px" }}>
                        <div style={{ fontSize:9.5, color:"#94a3b8", fontWeight:600 }}>{l}</div>
                        <div style={{ fontSize:12, fontWeight:800, color:"#374151", marginTop:1 }}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* وقت الحضور الفعلي — للتأخر فقط */}
                {isLate && (
                  <div style={{ marginBottom:12 }}>
                    <label style={{ fontSize:12, fontWeight:700, color:"#374151", display:"block", marginBottom:5 }}>
                      🕐 وقت الحضور الفعلي
                    </label>
                    <input type="time" value={form.arrivalTime || ""}
                      onChange={e => setF("arrivalTime", e.target.value)}
                      style={{ width:"100%", padding:"9px 12px", borderRadius:10, border:"2px solid #e2e8f0",
                               fontSize:13, outline:"none", fontFamily:"'Cairo',sans-serif", boxSizing:"border-box" }} />
                  </div>
                )}

                {/* سبب المساءلة */}
                <div style={{ marginBottom:12 }}>
                  <label style={{ fontSize:12, fontWeight:700, color:"#374151", display:"block", marginBottom:5 }}>
                    📋 سبب المساءلة
                  </label>
                  <select value={form.reason}
                    onChange={e => setF("reason", e.target.value)}
                    style={{ width:"100%", padding:"9px 12px", borderRadius:10, border:`2px solid ${accentColor}66`,
                             fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none", background:accentBg,
                             color:"#374151", boxSizing:"border-box" }}>
                    {reasons.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>

                {/* الإجراء المتخذ */}
                <div style={{ marginBottom:12 }}>
                  <label style={{ fontSize:12, fontWeight:700, color:"#374151", display:"block", marginBottom:5 }}>
                    ⚖️ الإجراء المتخذ
                  </label>
                  <select value={form.action}
                    onChange={e => setF("action", e.target.value)}
                    style={{ width:"100%", padding:"9px 12px", borderRadius:10, border:"2px solid #ddd6fe",
                             fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none", background:"#faf5ff",
                             color:"#374151", boxSizing:"border-box" }}>
                    {MOSALA_ACTIONS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>

                {/* ملاحظات المدير */}
                <div style={{ marginBottom:12 }}>
                  <label style={{ fontSize:12, fontWeight:700, color:"#374151", display:"block", marginBottom:5 }}>
                    📝 ملاحظات مدير المدرسة
                  </label>
                  <textarea value={form.notes} onChange={e => setF("notes", e.target.value)}
                    rows={2} placeholder="أي ملاحظات إضافية..."
                    style={{ width:"100%", padding:"9px 12px", borderRadius:10, border:"2px solid #e2e8f0",
                             fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none", resize:"vertical",
                             boxSizing:"border-box", lineHeight:1.8 }} />
                </div>

                {/* رد المعلم */}
                <div style={{ marginBottom:16 }}>
                  <label style={{ fontSize:12, fontWeight:700, color:"#374151", display:"block", marginBottom:5 }}>
                    💬 موقف المعلم / رده (اختياري)
                  </label>
                  <textarea value={form.teacherResponse} onChange={e => setF("teacherResponse", e.target.value)}
                    rows={2} placeholder="يُكتب بعد سماع المعلم..."
                    style={{ width:"100%", padding:"9px 12px", borderRadius:10, border:"2px solid #e2e8f0",
                             fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none", resize:"vertical",
                             boxSizing:"border-box", lineHeight:1.8 }} />
                </div>

                {/* أزرار */}
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  <button onClick={saveAndPrint}
                    style={{ flex:"2 1 140px", padding:"11px", borderRadius:12, border:"none",
                             background:`linear-gradient(135deg,${accentColor},${isLate?"#b45309":"#b91c1c"})`,
                             color:"#fff", fontWeight:900, fontSize:13, cursor:"pointer",
                             fontFamily:"'Cairo',sans-serif", boxShadow:`0 4px 14px ${accentColor}44` }}>
                    🖨️ حفظ وطباعة النموذج
                  </button>
                  <button onClick={saveMosala}
                    style={{ flex:"1 1 80px", padding:"11px", borderRadius:12,
                             border:"1.5px solid #e2e8f0", background:"#f8fafc",
                             color:"#374151", fontWeight:700, fontSize:12, cursor:"pointer",
                             fontFamily:"'Cairo',sans-serif" }}>
                    💾 حفظ فقط
                  </button>
                  {ex && (
                    <button onClick={() => {
                      saveMosalaList(mosalaList.filter(m => m.id !== ex.id));
                      setShowMosala(false);
                    }}
                      style={{ flex:"1 1 60px", padding:"11px", borderRadius:12,
                               border:"1.5px solid #fee2e2", background:"#fff5f5",
                               color:"#dc2626", fontWeight:700, fontSize:12, cursor:"pointer",
                               fontFamily:"'Cairo',sans-serif" }}>
                      🗑️ حذف
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* نافذة استيراد إكسل للمعلمين */}
      {showExcelImport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black text-gray-800 text-lg">📥 إضافة معلمين من إكسل</h3>
              <button onClick={() => setShowExcelImport(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700 mb-4 font-medium">
              الملف يجب أن يحتوي على عمود بأسماء المعلمين والإداريين. سيتم إضافة الأسماء الجديدة تلقائياً.
            </div>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-blue-300 rounded-xl p-8 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
              <div className="text-4xl mb-2">📂</div>
              <div className="font-bold text-gray-700">اضغط لاختيار ملف إكسل</div>
              <div className="text-xs text-gray-400 mt-1">يدعم .xlsx و .xls</div>
              <input type="file" accept=".xlsx,.xls" className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) handleTeacherImport(f); }} />
            </label>
            <button onClick={() => setShowExcelImport(false)} className="w-full mt-4 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200">إلغاء</button>
          </div>
        </div>
      )}
    </div>
  );
}

function SyncStatusIndicator() {
  const getQueueLen = () => {
    try { return JSON.parse(localStorage.getItem(DB_QUEUE_KEY) || "[]").length; } catch { return 0; }
  };

  const [pending, setPending] = useState(getQueueLen);
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    // حدّث العدد من الطابور الفعلي
    const refresh = () => setPending(getQueueLen());

    const onQueueChange = () => refresh();

    const onSaveOk = () => {
      refresh();
      setLastSaved(new Date().toLocaleTimeString("ar-SA-u-nu-latn", { hour:"2-digit", minute:"2-digit" }));
    };

    // تحقق كل ثانيتين من حالة الطابور
    const ticker = setInterval(refresh, 2000);

    window.addEventListener("db-queue-change", onQueueChange);
    window.addEventListener("db-save-ok", onSaveOk);
    return () => {
      clearInterval(ticker);
      window.removeEventListener("db-queue-change", onQueueChange);
      window.removeEventListener("db-save-ok", onSaveOk);
    };
  }, []);

  if (pending > 0) return (
    <div className="flex items-center gap-2 text-xs font-black px-2 py-1 rounded-lg" style={{color:"#dc2626", background:"#fee2e2"}}>
      <span className="animate-pulse text-base">🔴</span>
      <div>
        <div>{pending} معلق</div>
        <div className="font-normal opacity-70">جاري الإرسال...</div>
      </div>
    </div>
  );
  if (lastSaved) return (
    <div className="flex items-center gap-1 text-xs font-black" style={{color:"#059669"}}>
      <span>✅</span>
      <span>محفوظ {lastSaved}</span>
    </div>
  );
  return (
    <div className="flex items-center gap-1 text-xs opacity-50">
      <span>☁️</span>
    </div>
  );
}

const pamToast = t => { try { const el = document.createElement("div"); el.textContent = t; el.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:99999;background:#0f172a;color:#fff;padding:12px 20px;border-radius:14px;font:800 14px Cairo,Tahoma,sans-serif;box-shadow:0 14px 30px -14px rgba(0,0,0,.6);max-width:92vw;text-align:center"; document.body.appendChild(el); setTimeout(() => el.remove(), 3600); } catch {} };

async function ttAbsSync(dk, name, on, src = "att", by = "") {
  try { const T = ttFresh(await maGet(TT_NODE)); const ti = sttFindMe(T, name); if (ti < 0) return "nf"; const key = "t" + ti; const cur = ptObj(await maGet(`${TT_ABS}/${dk}`));
    if (on) { if (cur[key]) return "exists"; const o = Object.values(cur).filter(x => x && x.ti != null).length + 1; const ok = await maPut(`${TT_ABS}/${dk}/${key}`, { ti, o, at: Date.now(), by, src }); return ok ? "added" : "err"; }
    if (cur[key] && cur[key].src === src) { await maPut(`${TT_ABS}/${dk}/${key}`, null); return "removed"; } return ""; } catch { return "err"; }
}


const AU_OP = { set: ["حفظ", "#0369a1", "#e0f2fe"], upd: ["تعديل", "#b45309", "#fef3c7"], del: ["حذف", "#b91c1c", "#fee2e2"] };

function AuditPage({ navigate }) {
  const [dk, setDk] = useState(maKey(new Date())); const [L, setL] = useState(null); const [who, setWho] = useState(""); const [sec, setSec] = useState(""); const [op, setOp] = useState(""); const [q, setQ] = useState("");
  const load = async () => { setL(null); const d = ptObj(await maGet(`${AU_NODE}/${dk}`)); setL(Object.values(d).filter(x => x && x.at).sort((a, b) => b.at - a.at)); };
  useEffect(() => { load(); }, [dk]);
  const rows = (L || []).map(x => ({ ...x, node: String(x.p || "").split("/")[0], rest: String(x.p || "").split("/").slice(1).join(" / ") }));
  const whos = [...new Set(rows.map(x => x.who || "دون دخول"))].sort((a, b) => a.localeCompare(b, "ar"));
  const secs = [...new Set(rows.map(x => x.node))];
  const V = rows.filter(x => (!who || (x.who || "دون دخول") === who) && (!sec || x.node === sec) && (!op || x.op === op) && (!q || (auLabel(x.node) + " " + x.p + " " + (x.who || "")).includes(q)));
  const cnt = k => rows.filter(x => x.op === k).length;
  const shift = n => { const d = maDate(dk); d.setDate(d.getDate() + n); setDk(maKey(d)); };
  const tm = t => new Date(t).toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const printIt = () => inOpen(`<section class="pg">${inHdr("سجل التدقيق — العمليات على بيانات الموقع", `${maDay(maDate(dk))}<br>${maHijri(maDate(dk))}`)}<table><thead><tr><th>الوقت</th><th class="r">المستخدم</th><th>العملية</th><th class="r">القسم</th><th class="r">التفاصيل</th></tr></thead><tbody>${V.map(x => `<tr><td>${tm(x.at)}</td><td class="r">${ptEsc(x.who || "دون دخول")} ${x.d || ""}</td><td>${(AU_OP[x.op] || [x.op])[0]}${x.n > 1 ? ` (${maAr(x.n)})` : ""}${x.ok ? `<br><small>بموافقة: ${ptEsc(x.ok)}</small>` : ""}</td><td class="r">${ptEsc(auLabel(x.node))}</td><td class="r" style="font-size:9px;direction:ltr">${ptEsc(x.rest)}</td></tr>`).join("")}</tbody></table></section>`, "سجل التدقيق");
  return <div className="px-2 md:px-6 py-3 grid gap-3" dir="rtl" style={{ maxWidth: 1200, margin: "0 auto" }}>
    <div style={{ background: "linear-gradient(135deg,#0f172a,#334155)", color: "#fff", borderRadius: 20, padding: "16px 20px" }}><h2 style={{ fontSize: 22, fontWeight: 900, margin: 0 }}>🕵️ سجل التدقيق</h2><p style={{ margin: "4px 0 0", opacity: .85, fontWeight: 700, fontSize: 13.5 }}>كل حفظ أو تعديل أو حذف في الموقع: من قام به، ومتى، وفي أي قسم. المحذوفات تُسترجع من «سلة المحذوفات».</p></div>
    <div className="ma-card p-3 flex gap-2 flex-wrap items-center">
      <button className="ma-btn" onClick={() => shift(-1)}>→</button><input type="date" className="ma-inp" style={{ width: 160 }} value={dk} onChange={e => e.target.value && setDk(e.target.value)} /><button className="ma-btn" onClick={() => shift(1)} disabled={dk >= maKey(new Date())}>←</button>
      <b style={{ fontSize: 13.5 }}>{maDay(maDate(dk))} {maHijri(maDate(dk))}</b>
      <select className="ma-inp" style={{ width: 170 }} value={who} onChange={e => setWho(e.target.value)}><option value="">كل المستخدمين</option>{whos.map(w => <option key={w}>{w}</option>)}</select>
      <select className="ma-inp" style={{ width: 190 }} value={sec} onChange={e => setSec(e.target.value)}><option value="">كل الأقسام</option>{secs.map(x => <option key={x} value={x}>{auLabel(x)}</option>)}</select>
      <input className="ma-inp" style={{ flex: "1 1 160px" }} placeholder="🔎 بحث" value={q} onChange={e => setQ(e.target.value)} />
      <button className="ma-btn" onClick={load}>🔄</button><button className="ma-btn" onClick={printIt}>🖨️ طباعة</button>{navigate && <button className="ma-btn pri" onClick={() => navigate("trash")}>🗃️ سلة المحذوفات</button>}
    </div>
    <div className="flex gap-2 flex-wrap">{[["", "الكل", rows.length], ["set", "حفظ", cnt("set")], ["upd", "تعديل", cnt("upd")], ["del", "حذف", cnt("del")]].map(([k, l, n]) => <button key={k} className="ma-btn" style={op === k ? { background: "#0f172a", color: "#fff" } : {}} onClick={() => setOp(k)}>{l} {maAr(n)}</button>)}</div>
    <div className="ma-card" style={{ padding: 0, overflow: "auto" }}>
      {L == null ? <div className="p-8 text-center text-gray-400 font-bold">⏳</div> : !V.length ? <div className="p-8 text-center font-bold" style={{ color: "#64748b" }}>لا توجد عمليات مسجّلة في هذا اليوم{dk < "2026-10-14" ? " (بدأ التسجيل من ١٤ أكتوبر ٢٠٢٦)" : ""}</div> :
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 720 }}><thead><tr style={{ background: "#0f172a", color: "#fff" }}><th style={{ padding: 8 }}>الوقت</th><th style={{ textAlign: "right" }}>المستخدم</th><th>العملية</th><th style={{ textAlign: "right" }}>القسم</th><th style={{ textAlign: "right" }}>التفاصيل</th></tr></thead>
          <tbody>{V.slice(0, 600).map((x, i) => { const O = AU_OP[x.op] || [x.op, "#334155", "#f1f5f9"]; return <tr key={i} style={{ borderBottom: "1px solid #f1f5f9", background: x.op === "del" ? "#fffafa" : "#fff" }}><td style={{ padding: "6px 8px", whiteSpace: "nowrap", fontWeight: 800 }}>{tm(x.at)}</td><td style={{ fontWeight: 800 }}>{x.who || <span style={{ color: "#94a3b8" }}>دون دخول</span>} <span title="الجهاز">{x.d}</span></td><td style={{ textAlign: "center" }}><span style={{ background: O[2], color: O[1], borderRadius: 99, padding: "2px 10px", fontWeight: 900, fontSize: 12 }}>{O[0]}{x.n > 1 ? ` ×${maAr(x.n)}` : ""}</span>{x.ok && <div style={{ fontSize: 11, color: "#166534", fontWeight: 800, marginTop: 2 }}>✔ بموافقة: {x.ok}</div>}</td><td style={{ fontWeight: 800 }}>{auLabel(x.node)}</td><td style={{ fontSize: 11.5, color: "#64748b", direction: "ltr", textAlign: "right", wordBreak: "break-all" }}>{x.rest}</td></tr>; })}</tbody></table>}
    </div>
    {V.length > 600 && <div className="text-center" style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700 }}>يُعرض أحدث ٦٠٠ عملية — استخدم الفلاتر للتضييق</div>}
  </div>;
}


const BN_PEND = "bn-pending";

const bnPendGet = () => { try { return JSON.parse(localStorage.getItem(BN_PEND) || "[]"); } catch { return []; } };

const bnPendSet = a => { try { localStorage.setItem(BN_PEND, JSON.stringify(a)); } catch {} };

async function bnFlush() {
  const L = bnPendGet(); if (!L.length) return 0; const rest = [];
  for (const x of L) { let ok = false; if (x.del) { try { const r = await fetch(`${FIREBASE_URL}/school/${x.path}.json`, { method: "DELETE" }); ok = r.ok; } catch {} } else ok = await maPut(x.path, x.v); if (!ok) rest.push(x); }
  bnPendSet(rest); return rest.length;
}

const BN_CSS = `
.bn-cls{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}
.bn-ct{border:2px solid #eef2f6;background:#fff;border-radius:18px;padding:10px 8px;font-family:inherit;cursor:pointer;text-align:center;position:relative;transition:transform .12s}
.bn-ct:active{transform:scale(.97)}.bn-ct b{display:block;font-size:15px;font-weight:900}.bn-ct small{font-size:11px;font-weight:800;color:#64748b}
.bn-ct .n{position:absolute;top:6px;left:6px;background:#fee2e2;color:#b91c1c;border-radius:999px;padding:0 7px;font-size:11px;font-weight:900}
.bn-stu{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:6px}
.bn-s{display:flex;align-items:center;gap:8px;border:2px solid #eef2f6;background:#fff;border-radius:14px;padding:8px 10px;font-family:inherit;cursor:pointer;text-align:right;font-weight:800;font-size:13px;transition:all .12s}
.bn-s.on{border-color:#0f766e;background:#f0fdfa;box-shadow:0 0 0 3px rgba(13,148,136,.15)}
.bn-s i{font-style:normal;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;background:#f1f5f9;font-size:12px;flex-shrink:0}
.bn-s.on i{background:#0f766e;color:#fff}
.bn-s .cn{margin-right:auto;display:flex;gap:2px}
.bn-cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.bn-cat{border:none;border-radius:18px;padding:12px 8px;color:#fff;font-family:inherit;font-weight:900;font-size:13.5px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;box-shadow:0 12px 20px -14px var(--c);background:linear-gradient(160deg,var(--c),#0f172a);transition:transform .12s}
.bn-cat span{font-size:28px;line-height:1}.bn-cat:active{transform:scale(.95)}.bn-cat:disabled{opacity:.35;cursor:not-allowed}
.bn-panel.bn-stick{position:fixed;left:8px;right:8px;bottom:8px;z-index:700;max-height:62vh;overflow:auto;max-width:980px;margin:0 auto;animation:bnUp .2s ease-out}@keyframes bnUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
@media (max-width:640px){.bn-cats{grid-template-columns:repeat(3,1fr);gap:6px}.bn-cat{padding:8px 4px;font-size:11.5px;border-radius:14px}.bn-cat span{font-size:22px}.bn-cls{grid-template-columns:repeat(3,1fr)}.bn-ct b{font-size:13px}.bn-stu{grid-template-columns:1fr}}
.bn-panel{background:#fff;border:2px solid #0f766e;border-radius:22px;padding:12px;box-shadow:0 -10px 30px -18px rgba(15,23,42,.5)}
.bn-log{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:14px;background:#fff;border:1px solid #eef2f6;font-size:13px;font-weight:700}
`;

function BehaviorNotesPage({ by = "الإدارة", admin = false }) {
  const [tab, setTab] = useState("rec");
  const [cats, setCats] = useState(BN_DEF);
  const [classes, setClasses] = useState([]); const [ros, setRos] = useState({});
  const [dateK, setDateK] = useState(maKey(new Date()));
  const [day, setDay] = useState({}); const [month, setMonth] = useState({});
  const [ck, setCk] = useState(null); const [sel, setSel] = useState([]); const [multi, setMulti] = useState(false);
  const [note, setNote] = useState(""); const [pv, setPv] = useState(false); const [q, setQ] = useState("");
  const [last, setLast] = useState(null); const [msg, setMsg] = useState(""); const [pend, setPend] = useState(bnPendGet().length); const [pickCls, setPickCls] = useState(true);
  const toast = t => { setMsg(t); clearTimeout(toast.t); toast.t = setTimeout(() => setMsg(""), 3500); };
  // ✍️ توقيع ولي الأمر على الملاحظات (يُقرأ من بوابة ولي الأمر)
  const [bnA, setBnA] = useState({}); const [sigV, setSigV] = useState(null);
  useEffect(() => { const f = () => maGet("school-bnack").then(v => setBnA(ptObj(v))).catch(() => {}); f(); const t = setInterval(f, 60000); return () => clearInterval(t); }, []);
  const ackOf = r => ptObj(bnA[r.sid])[r.id]; const needS = r => r && r.id && String(r.dk || dateK) >= "2026-12-01" && String(r.dk || dateK) >= maKey(new Date(Date.now() - 60 * 864e5));
  const remind = (L) => { const S = [...new Set(L.map(r => r.sid))]; S.forEach(sid => pushSend({ to: { uids: ["s_" + sid] }, title: "✍️ ملاحظة من المعلم تنتظر توقيعكم", body: "نأمل الاطلاع على ملاحظة المعلم والتوقيع عليها من بوابة ولي الأمر", url: "/", tag: "bnrem-" + sid })); toast(`🔔 أُرسل التذكير إلى ${maAr(S.length)} ${S.length > 2 && S.length < 11 ? "أولياء أمور" : "ولي أمر"}`); };
  const showSig = async r => { const a = ackOf(r); if (!a) return; setSigV({ r, a, img: null }); const img = await maGet(`school-bnsig/${r.sid}/${a.s}`).catch(() => null); setSigV(o => o && o.r.id === r.id ? { ...o, img: img || "" } : o); };
  useEffect(() => { (async () => {
    const [m, r, c] = await Promise.all([maGet(MA_META), maGet(MA_ROSTER), maGet(BN_CFG)]);
    setClasses(maClasses(m && Array.isArray(m.counts) ? m.counts.map(n => +n || 0) : [6, 4, 4])); setRos(ptObj(r));
    if (c && Array.isArray(c.cats) && c.cats.length) setCats(c.cats);
  })(); const f = async () => setPend(await bnFlush()); f(); const t = setInterval(f, 20000); window.addEventListener("online", f); return () => { clearInterval(t); window.removeEventListener("online", f); }; }, []);
  const loadDay = async () => { const [d, mo] = await Promise.all([maGet(`${BN_NODE}/${dateK}`), fbRange(BN_NODE, dateK.slice(0, 8) + "01", dateK)]); const dd = ptObj(d); bnPendGet().forEach(x => { if (!x.del && x.v && x.v.dk === dateK) dd[x.v.id] = x.v; }); setDay(dd); setMonth(mo); };
  useEffect(() => { loadDay(); }, [dateK]);
  const studentsOf = k => maArr(ros[k] && ros[k].students).filter(x => x && x.id && x.name);
  const dayL = Object.values(day).filter(Boolean).sort((a, b) => (b.at || 0) - (a.at || 0));
  const mRecs = (() => { const o = {}; Object.entries(ptObj(month)).forEach(([dk, d]) => { if (dk === dateK) return; Object.values(ptObj(d)).forEach(r => { if (r && r.sid) (o[r.sid] = o[r.sid] || []).push(r); }); }); dayL.forEach(r => (o[r.sid] = o[r.sid] || []).push(r)); return o; })();
  const save = async (cat) => {
    const L = studentsOf(ck).filter(s => sel.includes(s.id)); if (!L.length) { toast("👆 اختر الطالب أولاً"); return; }
    const now = new Date(); const tm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    if (cat.k === "other" && !note.trim()) { toast("✍️ اكتب الملاحظة لـ«أخرى» ثم اضغطها"); return; }
    const recs = L.map((s, i) => ({ id: "b" + now.getTime().toString(36) + i + Math.random().toString(36).slice(2, 5), sid: s.id, name: s.name, nh: s.nh || "", ck, cat: cat.k, note: note.trim(), by, at: now.getTime() + i, time: tm, dk: dateK, pv: cat.pos || pv ? 1 : 0 }));
    setDay(p => { const n = { ...p }; recs.forEach(r => n[r.id] = r); return n; });
    setLast({ recs, cat }); setNote(""); if (!multi) setSel([]); else setSel([]);
    let bad = 0;
    await Promise.all(recs.map(async r => { const ok = await maPut(`${BN_NODE}/${dateK}/${r.id}`, r); if (!ok) { bad++; bnPendSet([...bnPendGet(), { path: `${BN_NODE}/${dateK}/${r.id}`, v: r }]); } }));
    setPend(bnPendGet().length);
    toast(bad ? `📱 حُفظ على الجهاز (${maAr(bad)}) وسيُرفع تلقائياً عند عودة الاتصال` : `✅ ${cat.ic} ${cat.t} — ${recs.length > 1 ? maAr(recs.length) + " طلاب" : recs[0].name.split(" ").slice(0, 2).join(" ")}`);
  };
  const del = async (r, silent) => {
    if (!silent && !window.confirm(`حذف ملاحظة «${bnCat(cats, r.cat).t}» للطالب ${r.name}؟`)) return;
    setDay(p => { const n = { ...p }; delete n[r.id]; return n; });
    bnPendSet(bnPendGet().filter(x => !(x.v && x.v.id === r.id)));
    try { const x = await fetch(`${FIREBASE_URL}/school/${BN_NODE}/${r.dk || dateK}/${r.id}.json`, { method: "DELETE" }); if (!x.ok) throw 0; } catch { bnPendSet([...bnPendGet(), { path: `${BN_NODE}/${r.dk || dateK}/${r.id}`, del: 1 }]); }
    setPend(bnPendGet().length);
  };
  const undo = async () => { if (!last) return; for (const r of last.recs) await del(r, true); setLast(null); toast("↩️ تم التراجع"); };
  const editNote = async (r) => { const t = window.prompt("تعديل الملاحظة:", r.note || ""); if (t == null) return; const v = { ...r, note: t.trim(), editedBy: by }; setDay(p => ({ ...p, [r.id]: v })); const ok = await maPut(`${BN_NODE}/${r.dk || dateK}/${r.id}`, v); if (!ok) bnPendSet([...bnPendGet(), { path: `${BN_NODE}/${r.dk || dateK}/${r.id}`, v }]); toast(ok ? "✅ عُدّلت" : "📱 حُفظ على الجهاز"); };
  const togglePv = async (r) => { const v = { ...r, pv: r.pv ? 0 : 1 }; setDay(p => ({ ...p, [r.id]: v })); await maPut(`${BN_NODE}/${r.dk || dateK}/${r.id}`, v); toast(v.pv ? "👪 أصبحت ظاهرة لولي الأمر" : "🔒 أُخفيت عن ولي الأمر"); };
  const pick = s => setSel(p => multi ? (p.includes(s.id) ? p.filter(x => x !== s.id) : [...p, s.id]) : (p[0] === s.id ? [] : [s.id]));
  const dayByCk = {}; dayL.forEach(r => dayByCk[r.ck] = (dayByCk[r.ck] || 0) + 1);
  const isToday = dateK === maKey(new Date());
  return (
    <div className="ma pt px-2 md:px-4 py-4" dir="rtl">
      <style>{MA_CSS + PT_CSS + IN_CSS + BN_CSS}</style>
      <div className="grid gap-4" style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div className="in-hero" style={{ background: "linear-gradient(135deg,#4c1d95,#7c3aed 55%,#db2777)" }}>
          <div style={{ position: "relative", zIndex: 1 }} className="flex items-center gap-3 flex-wrap">
            <div style={{ width: 58, height: 58, borderRadius: 18, background: "rgba(255,255,255,.16)", display: "grid", placeItems: "center", fontSize: 30 }}>📝</div>
            <div style={{ flex: "1 1 200px", minWidth: 0 }}><div style={{ fontSize: 20, fontWeight: 900 }}>الملاحظات السلوكية اليومية</div><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9 }}>الفصل ← الطالب ← السلوك = يُحفظ فوراً • {maDay(maDate(dateK))} {maHijri(maDate(dateK))}</div></div>
            <div className="flex gap-2 items-center flex-wrap"><input type="date" className="ma-inp" style={{ width: 150, height: 38 }} value={dateK} max={maKey(new Date())} onChange={e => e.target.value && setDateK(e.target.value)} />{pend > 0 && <span className="pt-st" style={{ background: "#fef3c7", color: "#92400e" }}>📱 {maAr(pend)} بانتظار الرفع</span>}</div>
          </div>
        </div>
        <div className="ma-tabs">{[["rec", "✍️ الرصد"], ["log", `📋 سجل اليوم (${maAr(dayL.length)})`], ["stats", "📊 الإحصائية"], ...(admin ? [["cfg", "⚙️ أنواع السلوك"]] : [])].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

        {tab === "rec" && <>
          {ck && !pickCls ? <div className="ma-card p-3 flex items-center gap-2 flex-wrap"><b style={{ fontSize: 14 }}>🏫 الفصل:</b><span className="pt-st" style={{ background: MA_LV[+ck[0] - 1].soft, color: MA_LV[+ck[0] - 1].c, fontSize: 14 }}>{maClassName(ck)}</span><button className="ma-btn" style={{ marginRight: "auto" }} onClick={() => setPickCls(true)}>🔄 تغيير الفصل</button></div> :
          <div className="ma-card p-3"><b style={{ fontSize: 14 }}>🏫 اختر الفصل</b><div className="bn-cls mt-2">{classes.map(c => <button key={c.ck} className="bn-ct" style={ck === c.ck ? { borderColor: MA_LV[c.lv].c, background: MA_LV[c.lv].soft } : null} onClick={() => { setCk(c.ck); setSel([]); setQ(""); setPickCls(false); }}>{dayByCk[c.ck] ? <span className="n">{maAr(dayByCk[c.ck])}</span> : null}<b style={{ color: MA_LV[c.lv].c }}>{maClassName(c.ck)}</b><small>{maAr(studentsOf(c.ck).length)} طالب</small></button>)}</div></div>}
          {ck && <div className="ma-card p-3 grid gap-2">
            <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 14 }}>👦 اختر الطالب — {maClassName(ck)}</b><input className="ma-inp" style={{ width: 170, height: 34, marginRight: "auto" }} placeholder="🔍 بحث" value={q} onChange={e => setQ(e.target.value)} /><label style={{ fontSize: 12.5, fontWeight: 800, display: "flex", gap: 4, alignItems: "center" }}><input type="checkbox" checked={multi} onChange={e => { setMulti(e.target.checked); setSel([]); }} />تحديد عدة طلاب</label></div>
            <div className="bn-stu">{studentsOf(ck).filter(s => !q || s.name.includes(q)).map((s, i) => { const td = dayL.filter(r => r.sid === s.id); const mo = (mRecs[s.id] || []).filter(r => !bnCat(cats, r.cat).pos).length; return (
              <button key={s.id} className={`bn-s ${sel.includes(s.id) ? "on" : ""}`} onClick={() => pick(s)}><i>{sel.includes(s.id) ? "✓" : maAr(i + 1)}</i><span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</span><span className="cn">{td.map(r => <span key={r.id} title={bnCat(cats, r.cat).t}>{bnCat(cats, r.cat).ic}</span>)}{mo >= 3 && <span className="pt-st" style={{ background: "#fee2e2", color: "#b91c1c", padding: "1px 6px" }}>⚠️{maAr(mo)}</span>}</span></button>); })}</div>
            {!studentsOf(ck).length && <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 16 }}>لا توجد أسماء — ارفع كشف نور من «سجل التأخر الصباحي ← الفصول»</div>}
          </div>}
          {ck && sel.length > 0 && <div style={{ height: "60vh" }} />}
          {ck && <div className={`bn-panel grid gap-2 ${sel.length ? "bn-stick" : ""}`}>
            <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 13, fontWeight: 900 }}>{sel.length > 0 && <button className="ma-btn" style={{ padding: "2px 10px", order: 9, marginRight: "auto" }} onClick={() => setSel([])}>✕</button>}{sel.length ? <>🎯 {sel.length > 1 ? `${maAr(sel.length)} طلاب محددون` : studentsOf(ck).find(s => s.id === sel[0])?.name}{sel.length === 1 && (mRecs[sel[0]] || []).length > 0 && <span style={{ fontSize: 11.5, color: "#b45309" }}>• هذا الشهر: {Object.entries((mRecs[sel[0]] || []).reduce((a, r) => (a[r.cat] = (a[r.cat] || 0) + 1, a), {})).map(([k, n]) => `${bnCat(cats, k).ic}×${maAr(n)}`).join(" ")}</span>}</> : <span style={{ color: "#94a3b8" }}>👆 اختر طالباً ثم اضغط نوع السلوك — يُحفظ فوراً</span>}</div>
            <div className="flex gap-2 flex-wrap items-center"><input className="ma-inp" style={{ flex: "1 1 220px" }} placeholder="📝 ملاحظة (اختياري) ثم اختر السلوك" value={note} onChange={e => setNote(e.target.value)} /><label style={{ fontSize: 12, fontWeight: 800, display: "flex", gap: 4, alignItems: "center" }}><input type="checkbox" checked={pv} onChange={e => setPv(e.target.checked)} />👪 إظهار لولي الأمر</label></div>
            <div className="bn-cats">{cats.map(c => <button key={c.k} type="button" className="bn-cat" style={{ "--c": c.c }} disabled={!sel.length} onClick={() => save(c)}><span>{c.ic}</span>{c.t}</button>)}</div>
            {last && <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12.5, fontWeight: 800, color: "#0f766e" }}>✅ آخر تسجيل: {last.cat.ic} {last.cat.t} — {last.recs.map(r => r.name.split(" ")[0]).join("، ")}<button className="ma-btn" style={{ padding: "2px 10px", fontSize: 12 }} onClick={undo}>↩️ تراجع</button></div>}
          </div>}
        </>}

        {tab === "log" && (() => { const M = []; Object.entries(ptObj(month)).forEach(([dk, d]) => Object.values(ptObj(d)).forEach(r => { if (r && r.sid && r.id) M.push({ ...r, dk: r.dk || dk }); })); dayL.forEach(r => { if (!M.some(x => x.id === r.id)) M.push({ ...r, dk: r.dk || dateK }); });
          const mine = M.filter(r => needS(r) && (admin || r.by === by)); const sg = mine.filter(ackOf).length; const pd = mine.filter(r => !ackOf(r));
          return mine.length ? <div className="ma-card p-3 flex items-center gap-3 flex-wrap" style={{ borderRight: "5px solid #d97706", background: "#fffbeb" }}><span style={{ fontSize: 24 }}>✍️</span>
            <div style={{ flex: 1, minWidth: 200 }}><b style={{ fontSize: 14.5 }}>توقيع أولياء الأمور على {admin ? "الملاحظات" : "ملاحظاتك"} هذا الشهر</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>✅ وقّع {maAr(sg)} • ⏳ بانتظار {maAr(pd.length)} من {maAr(mine.length)}</div>
              <div style={{ height: 8, borderRadius: 6, background: "#fde68a", marginTop: 5, overflow: "hidden" }}><div style={{ height: "100%", width: `${Math.round(sg / mine.length * 100)}%`, background: "linear-gradient(90deg,#16a34a,#4ade80)" }} /></div></div>
            {pd.length > 0 && <button className="ma-btn" style={{ background: "#d97706", color: "#fff", border: "none", fontWeight: 900 }} onClick={() => remind(pd)}>🔔 تذكير من لم يوقّع ({maAr(pd.length)})</button>}</div> : null; })()}
        {sigV && <div style={{ position: "fixed", inset: 0, zIndex: 900, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 14 }} onClick={() => setSigV(null)}><div className="ma-card p-4 grid gap-2" style={{ width: "min(420px,100%)", textAlign: "center" }} onClick={e => e.stopPropagation()}>
          <b style={{ fontSize: 16 }}>✍️ توقيع ولي أمر الطالب {sigV.r.name}</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{maDay(new Date(sigV.a.at))} {maHijri(new Date(sigV.a.at))}</div>
          {sigV.img == null ? <div style={{ padding: 20, color: "#94a3b8", fontWeight: 800 }}>⏳</div> : sigV.img ? <img src={sigV.img} alt="التوقيع" style={{ maxWidth: "100%", maxHeight: 160, margin: "0 auto", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12 }} /> : <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد صورة للتوقيع</div>}
          <button className="ma-btn" onClick={() => setSigV(null)}>إغلاق</button></div></div>}
        {tab === "log" && <div className="grid gap-2">{dayL.map(r => { const c = bnCat(cats, r.cat); return (
          <div key={r.id} className="bn-log" style={{ borderRight: `4px solid ${c.c}` }}><span style={{ fontSize: 20 }}>{c.ic}</span><b>{r.name}</b><span style={{ color: "#64748b" }}>{maClassName(r.ck)}</span><span className="pt-st" style={{ background: c.c + "1a", color: c.c }}>{c.t}</span>{r.note && <span style={{ color: "#334155" }}>📝 {r.note}</span>}<span style={{ marginRight: "auto", fontSize: 11.5, color: "#94a3b8" }}>{mlFmtT(r.time)} • {r.by}</span>
            {needS({ ...r, dk: r.dk || dateK }) && (ackOf(r) ? <button className="ma-btn" style={{ padding: "2px 9px", background: "#dcfce7", color: "#15803d", border: "none", fontWeight: 900, fontSize: 11.5 }} title="عرض توقيع ولي الأمر" onClick={() => showSig(r)}>✅ وقّع ولي الأمر {maHijri(new Date(ackOf(r).at))}</button>
              : <><span style={{ padding: "2px 9px", background: "#fef3c7", color: "#b45309", borderRadius: 999, fontWeight: 900, fontSize: 11.5 }}>⏳ لم يوقّع ولي الأمر</span><button className="ma-btn" style={{ padding: "2px 8px" }} title="تذكير ولي الأمر بالتوقيع" onClick={() => remind([r])}>🔔</button></>)}
            <button className="ma-btn" style={{ padding: "2px 8px" }} title="إظهار لولي الأمر" onClick={() => togglePv(r)}>{r.pv ? "👪✓" : "👪"}</button><button className="ma-btn" style={{ padding: "2px 8px" }} onClick={() => editNote(r)}>✏️</button><button className="ma-btn" style={{ padding: "2px 8px" }} onClick={() => del(r)}>🗑</button></div>); })}
          {!dayL.length && <div className="ma-card p-8 text-center" style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا ملاحظات سلوكية {isToday ? "اليوم" : "في هذا اليوم"}</div>}</div>}
        {tab === "stats" && <BehaviorStats cats={cats} classes={classes} ros={ros} by={by} />}
        {tab === "cfg" && admin && <BehaviorCfg cats={cats} setCats={setCats} />}
      </div>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, maxWidth: "92vw" }}>{msg}</div>}
    </div>
  );
}

function BehaviorCfg({ cats, setCats }) {
  const [L, setL] = useState(cats.map(c => ({ ...c }))); const [msg, setMsg] = useState("");
  const COLS = ["#7c3aed", "#2563eb", "#dc2626", "#d97706", "#0891b2", "#be185d", "#991b1b", "#475569", "#15803d", "#0d9488", "#ea580c"];
  const save = async () => { const v = L.filter(c => c.t.trim()).map(c => ({ ...c, t: c.t.trim() })); const ok = await maPut(BN_CFG, { cats: v }); if (ok) setCats(v); setMsg(ok ? "✅ حُفظت الأنواع" : "⚠️ تعذّر الحفظ"); setTimeout(() => setMsg(""), 2500); };
  return (
    <div className="ma-card p-4 grid gap-2">
      <b style={{ fontSize: 15 }}>⚙️ أنواع السلوك (تظهر كأزرار في الرصد)</b>
      {L.map((c, i) => <div key={c.k} className="flex gap-2 items-center flex-wrap"><input className="ma-inp" style={{ width: 60, textAlign: "center" }} value={c.ic} onChange={e => setL(L.map((x, j) => j === i ? { ...x, ic: e.target.value } : x))} /><input className="ma-inp" style={{ flex: "1 1 200px" }} value={c.t} onChange={e => setL(L.map((x, j) => j === i ? { ...x, t: e.target.value } : x))} /><select className="ma-inp" style={{ width: 110 }} value={c.c} onChange={e => setL(L.map((x, j) => j === i ? { ...x, c: e.target.value } : x))}>{COLS.map(x => <option key={x} value={x} style={{ background: x, color: "#fff" }}>{x}</option>)}</select><span style={{ width: 22, height: 22, borderRadius: 7, background: c.c }} /><label style={{ fontSize: 12, fontWeight: 800 }}><input type="checkbox" checked={!!c.pos} onChange={e => setL(L.map((x, j) => j === i ? { ...x, pos: e.target.checked } : x))} /> إيجابي</label><button className="ma-btn" onClick={() => setL(L.filter((_, j) => j !== i))}>🗑</button></div>)}
      <div className="flex gap-2"><button className="ma-btn" onClick={() => setL([...L, { k: "c" + Date.now().toString(36), ic: "📌", t: "", c: "#475569" }])}>＋ نوع جديد</button><button className="ma-btn" onClick={() => setL(BN_DEF.map(c => ({ ...c })))}>↺ الافتراضي</button><button className="ma-btn pri" onClick={save}>💾 حفظ</button>{msg && <b style={{ alignSelf: "center" }}>{msg}</b>}</div>
    </div>
  );
}


function BehaviorStats({ cats, classes, ros, by }) {
  const [per, setPer] = useState({ kind: "week", from: maKey(new Date()), to: maKey(new Date()) });
  const [f, t] = inPeriod(per.kind, per.from, per.to);
  const [data, setData] = useState(null); const [ck, setCk] = useState(""); const [cat, setCat] = useState(""); const [stu, setStu] = useState(null); const [msg, setMsg] = useState("");
  useEffect(() => { setData(null); (async () => setData(await fbRange(BN_NODE, f, t)))(); }, [f, t]);
  if (!data) return <div className="ma-card p-10 text-center font-bold text-gray-400">⏳ جاري إعداد الإحصائية…</div>;
  const all = []; Object.values(ptObj(data)).forEach(d => Object.values(ptObj(d)).forEach(r => { if (r && r.sid) all.push(r); }));
  const R = all.filter(r => (!ck || r.ck === ck) && (!cat || r.cat === cat)).sort((a, b) => (b.at || 0) - (a.at || 0));
  const neg = R.filter(r => !bnCat(cats, r.cat).pos), pos = R.filter(r => bnCat(cats, r.cat).pos);
  const byCat = {}; R.forEach(r => byCat[r.cat] = (byCat[r.cat] || 0) + 1);
  const byCk = {}; neg.forEach(r => byCk[r.ck] = (byCk[r.ck] || 0) + 1);
  const byStu = {}; neg.forEach(r => { const o = byStu[r.sid] = byStu[r.sid] || { sid: r.sid, name: r.name, ck: r.ck, nh: r.nh, n: 0, c: {} }; o.n++; o.c[r.cat] = (o.c[r.cat] || 0) + 1; });
  const top = Object.values(byStu).sort((a, b) => b.n - a.n).slice(0, 15);
  const byDay = {}; R.forEach(r => byDay[r.dk] = (byDay[r.dk] || 0) + 1); const days = Object.keys(byDay).sort();
  const mxC = Math.max(1, ...Object.values(byCat)), mxK = Math.max(1, ...Object.values(byCk)), mxD = Math.max(1, ...Object.values(byDay));
  const sub = `من ${maHijri(maDate(f))}<br>إلى ${maHijri(maDate(t))}`;
  const print = () => {
    inOpen(`<section class="pg">${inHdr("إحصائية الملاحظات السلوكية", sub)}<div class="kp"><div><b>${maAr(R.length)}</b>إجمالي الملاحظات</div><div><b>${maAr(neg.length)}</b>مخالفات</div><div><b>${maAr(pos.length)}</b>سلوك إيجابي</div><div><b>${maAr(Object.keys(byStu).length)}</b>طالب عليه ملاحظات</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><h3>📊 حسب نوع السلوك</h3><table>${cats.filter(c => byCat[c.k]).map(c => `<tr><td class="r">${c.ic} ${ptEsc(c.t)}</td><td style="width:45%"><div class="bar"><i style="width:${Math.round(byCat[c.k] / mxC * 100)}%;background:${c.c}"></i></div></td><td><b>${maAr(byCat[c.k])}</b></td></tr>`).join("") || "<tr><td>لا يوجد</td></tr>"}</table></div><div><h3>🏫 المخالفات حسب الفصل</h3><table>${classes.filter(c => byCk[c.ck]).sort((a, b) => byCk[b.ck] - byCk[a.ck]).map(c => `<tr><td>${maClassName(c.ck)}</td><td style="width:50%"><div class="bar"><i style="width:${Math.round(byCk[c.ck] / mxK * 100)}%;background:#7c3aed"></i></div></td><td><b>${maAr(byCk[c.ck])}</b></td></tr>`).join("") || "<tr><td>لا يوجد</td></tr>"}</table></div></div>
      <h3>👦 الطلاب الأكثر ملاحظات</h3><table><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>العدد</th><th>التفصيل</th></tr></thead><tbody>${top.map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(s.name)}</b></td><td>${maClassName(s.ck)}</td><td><b>${maAr(s.n)}</b></td><td>${Object.entries(s.c).map(([k, n]) => `${bnCat(cats, k).ic} ${ptEsc(bnCat(cats, k).t)} ×${maAr(n)}`).join(" • ")}</td></tr>`).join("") || `<tr><td colspan="5">لا يوجد 🌟</td></tr>`}</tbody></table>
      <h3>📋 التفاصيل</h3><table><thead><tr><th>التاريخ</th><th>الطالب</th><th>الفصل</th><th>السلوك</th><th>الملاحظة</th><th>المسجّل</th></tr></thead><tbody>${R.slice(0, 300).map(r => `<tr><td>${maHijri(maDate(r.dk))} ${mlFmtT(r.time)}</td><td class="r">${ptEsc(r.name)}</td><td>${maClassName(r.ck)}</td><td>${bnCat(cats, r.cat).ic} ${ptEsc(bnCat(cats, r.cat).t)}</td><td class="r">${ptEsc(r.note || "")}</td><td>${ptEsc(r.by || "")}</td></tr>`).join("")}</tbody></table>${inSig(by, "وكيل شؤون الطلاب")}</section>`, "إحصائية السلوك");
  };
  const excel = async () => { const X = await loadXLSX(); const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, X.utils.json_to_sheet(R.map(r => ({ "التاريخ": r.dk, "الهجري": maHijri(maDate(r.dk)), "الوقت": r.time, "الطالب": r.name, "الفصل": maClassName(r.ck), "السلوك": bnCat(cats, r.cat).t, "الملاحظة": r.note || "", "المسجّل": r.by || "" }))), "الملاحظات"); X.writeFile(wb, `الملاحظات-السلوكية-${f}-${t}.xlsx`); };
  const stuRecs = stu ? all.filter(r => r.sid === stu.sid).sort((a, b) => (a.at || 0) - (b.at || 0)) : [];
  const printStu = (pledge) => {
    const s = stu; const L = stuRecs;
    inOpen(`<section class="pg">${inHdr(pledge ? "تعهد سلوكي" : "سجل الملاحظات السلوكية للطالب", sub)}<table><tr><td class="r" style="font-size:14px"><b>${ptEsc(s.name)}</b></td><td>${maClassName(s.ck)}</td><td>عدد الملاحظات: <b>${maAr(L.length)}</b></td></tr></table>
      <table style="margin-top:8px"><thead><tr><th>م</th><th>اليوم والتاريخ</th><th>الوقت</th><th>السلوك</th><th>الملاحظة</th><th>المسجّل</th></tr></thead><tbody>${L.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td>${maDay(maDate(r.dk))} ${maHijri(maDate(r.dk))}</td><td>${mlFmtT(r.time)}</td><td>${bnCat(cats, r.cat).ic} ${ptEsc(bnCat(cats, r.cat).t)}</td><td class="r">${ptEsc(r.note || "")}</td><td>${ptEsc(r.by || "")}</td></tr>`).join("")}</tbody></table>
      ${pledge ? `<div style="margin-top:14px;border:2px dashed #0f766e;border-radius:12px;padding:12px;font-size:13px;font-weight:700;line-height:2.2">أتعهد أنا الطالب / <b>${ptEsc(s.name)}</b> بالصف <b>${maClassName(s.ck)}</b> بالالتزام بقواعد السلوك والانضباط المدرسي، وعدم تكرار ما سبق من ملاحظات، وأعلم أن تكرارها يستوجب تطبيق الإجراءات النظامية وإشعار ولي أمري.<br>توقيع الطالب: ....................... &nbsp;&nbsp; توقيع ولي الأمر: ....................... &nbsp;&nbsp; التاريخ: ${maHijri(new Date())}</div>` : ""}
      ${inSig(by, "الموجه الطلابي")}</section>`, pledge ? "تعهد سلوكي" : "سجل الطالب");
  };
  const sendStu = async () => { if (!stu.nh) { alert("الطالب غير مربوط برقم الهوية"); return; } const id = "bh" + Date.now().toString(36); const text = [`ولي أمر الطالب ${stu.name} — ${maClassName(stu.ck)}`, `نحيطكم علماً بالملاحظات السلوكية المسجلة من ${maHijri(maDate(f))} إلى ${maHijri(maDate(t))}:`, ...stuRecs.map(r => `• ${maHijri(maDate(r.dk))}: ${bnCat(cats, r.cat).ic} ${bnCat(cats, r.cat).t}${r.note ? " — " + r.note : ""}`), `نأمل تعاونكم مع المدرسة في متابعة الطالب وتوجيهه.`].join("\n"); const ok = await maPut(`${PT_PREP}/${id}`, { id, nh: stu.nh, sname: stu.name, ck: stu.ck, type: "warn", title: "📝 الملاحظات السلوكية", text, at: Date.now(), by }); setMsg(ok ? "📤 وصلت لبوابة ولي الأمر" : "⚠️ تعذّر الإرسال"); setTimeout(() => setMsg(""), 3000); };
  return (
    <div className="grid gap-3">
      <div className="ma-card p-3 grid gap-2"><InPer per={per} setPer={setPer} /><div className="flex gap-2 flex-wrap items-center"><select className="ma-inp" style={{ width: 150, height: 36 }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select><select className="ma-inp" style={{ width: 170, height: 36 }} value={cat} onChange={e => setCat(e.target.value)}><option value="">كل أنواع السلوك</option>{cats.map(c => <option key={c.k} value={c.k}>{c.ic} {c.t}</option>)}</select><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>من {maHijri(maDate(f))} إلى {maHijri(maDate(t))}</span><div className="flex gap-2" style={{ marginRight: "auto" }}><button className="ma-btn pri" onClick={print}>🖨️ طباعة</button><button className="ma-btn grn" onClick={excel}>📊 Excel</button></div></div></div>
      <div className="pt-kpis"><div className="pt-kpi" style={{ "--c": "#7c3aed" }}><b>{maAr(R.length)}</b><small>إجمالي الملاحظات</small></div><div className="pt-kpi" style={{ "--c": "#dc2626" }}><b>{maAr(neg.length)}</b><small>مخالفات</small></div><div className="pt-kpi" style={{ "--c": "#15803d" }}><b>{maAr(pos.length)}</b><small>🌟 سلوك إيجابي</small></div><div className="pt-kpi" style={{ "--c": "#0f766e" }}><b>{maAr(Object.keys(byStu).length)}</b><small>طالب عليه مخالفات</small></div></div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="ma-card p-4"><b>📊 حسب نوع السلوك</b><div className="grid gap-2 mt-3">{cats.filter(c => byCat[c.k]).sort((a, b) => byCat[b.k] - byCat[a.k]).map(c => <button key={c.k} style={{ all: "unset", cursor: "pointer" }} onClick={() => setCat(cat === c.k ? "" : c.k)}><div className="flex justify-between" style={{ fontSize: 12.5, fontWeight: 800 }}><span>{c.ic} {c.t}</span><b>{maAr(byCat[c.k])}</b></div><InBar v={byCat[c.k]} max={mxC} c={c.c} /></button>)}{!R.length && <span style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا ملاحظات</span>}</div></div>
        <div className="ma-card p-4"><b>🏫 المخالفات حسب الفصل</b><div className="grid gap-2 mt-3">{classes.filter(c => byCk[c.ck]).sort((a, b) => byCk[b.ck] - byCk[a.ck]).map(c => <button key={c.ck} style={{ all: "unset", cursor: "pointer" }} onClick={() => setCk(ck === c.ck ? "" : c.ck)}><div className="flex justify-between" style={{ fontSize: 12.5, fontWeight: 800 }}><span style={{ color: MA_LV[c.lv].c }}>{maClassName(c.ck)}</span><b>{maAr(byCk[c.ck])}</b></div><InBar v={byCk[c.ck]} max={mxK} c={MA_LV[c.lv].c} /></button>)}</div></div>
        <div className="ma-card p-4"><b>📅 حسب اليوم</b><div className="flex items-end gap-1 mt-3" style={{ height: 120, direction: "rtl" }}>{days.map(d => <div key={d} title={maHijri(maDate(d))} style={{ flex: 1, minWidth: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}><small style={{ fontSize: 10, fontWeight: 900, color: "#7c3aed" }}>{maAr(byDay[d])}</small><div style={{ width: "100%", height: `${byDay[d] / mxD * 90}px`, background: "linear-gradient(180deg,#a855f7,#7c3aed)", borderRadius: 6 }} /></div>)}</div><div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700 }}>{days.length ? `${maHijri(maDate(days[0]))} ← ${maHijri(maDate(days[days.length - 1]))}` : ""}</div></div>
      </div>
      <div className="ma-card p-4"><b>👦 الطلاب الأكثر ملاحظات</b><div className="grid gap-2 mt-3">{top.map((s, i) => <div key={s.sid} className="in-row" style={{ cursor: "pointer" }} onClick={() => setStu(s)}><span className="in-med" style={{ fontSize: 16 }}>{maAr(i + 1)}</span><b style={{ flex: "1 1 160px" }}>{s.name}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 800 }}>{maClassName(s.ck)}</span><span className="flex gap-1 flex-wrap">{Object.entries(s.c).map(([k, n]) => <span key={k} className="in-fl" style={{ background: bnCat(cats, k).c + "1a", color: bnCat(cats, k).c }}>{bnCat(cats, k).ic} {maAr(n)}</span>)}</span><b style={{ fontSize: 18, color: s.n >= 5 ? "#b91c1c" : "#b45309" }}>{maAr(s.n)}</b></div>)}{!top.length && <span style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا مخالفات في الفترة</span>}</div></div>
      {stu && <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }} onClick={() => setStu(null)}><div className="ma-card" style={{ width: "min(620px,100%)", maxHeight: "88vh", overflow: "auto", padding: 0 }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "14px 18px", background: "linear-gradient(135deg,#7c3aed,#4c1d95)", color: "#fff" }}><div style={{ fontSize: 18, fontWeight: 900 }}>📝 {stu.name}</div><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>{maClassName(stu.ck)} • {maAr(stuRecs.length)} ملاحظة خلال الفترة</div></div>
        <div className="p-4 grid gap-2">{stuRecs.map(r => { const c = bnCat(cats, r.cat); return <div key={r.id} className="bn-log" style={{ borderRight: `4px solid ${c.c}` }}><span>{c.ic}</span><b>{c.t}</b>{r.note && <span>📝 {r.note}</span>}<span style={{ marginRight: "auto", fontSize: 11.5, color: "#94a3b8" }}>{maDay(maDate(r.dk))} {maHijri(maDate(r.dk))} • {r.by}</span></div>; })}
          <div className="flex gap-2 flex-wrap justify-end mt-2"><button className="ma-btn" onClick={() => printStu(false)}>🖨️ سجل الطالب</button><button className="ma-btn gold" onClick={() => printStu(true)}>✍️ طباعة تعهد</button><button className="ma-btn pri" onClick={sendStu}>📤 إرسال لولي الأمر</button><button className="ma-btn" onClick={() => setStu(null)}>إغلاق</button></div></div>
      </div></div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}


function BroadcastPage() {
  const defaultItems = [
    { id: 1, title: "الافتتاح", icon: "🎙️", content: "بسم الله الرحمن الرحيم", type: "text" },
    { id: 2, title: "آية قرآنية", icon: "📖", content: "", type: "text" },
    { id: 3, title: "حديث شريف", icon: "🌿", content: "", type: "text" },
    { id: 4, title: "كلمة الإذاعة", icon: "🎤", content: "", type: "text" },
    { id: 5, title: "الأخبار والإعلانات", icon: "📢", content: "", type: "text" },
    { id: 6, title: "نشاط ثقافي", icon: "💡", content: "", type: "text" },
    { id: 7, title: "الخاتمة", icon: "🤲", content: "والسلام عليكم ورحمة الله وبركاته", type: "text" },
  ];
  const [items, setItems] = useState(defaultItems);
  const [date, setDate] = useState(new Date().toLocaleDateString("ar-SA-u-nu-arab", {weekday:"long", year:"numeric", month:"long", day:"numeric"}));
  const [schoolName] = useState(`${SP.name}`);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    DB.get("school-broadcast", null).then(d => { if (d) setItems(d); });
  }, []);

  const save = () => {
    DB.set("school-broadcast", items);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const reset = () => { setItems(defaultItems); };

  const update = (id, val) => setItems(items.map(i => i.id === id ? {...i, content: val} : i));

  const print = () => {
    printWindow(`<!DOCTYPE html><html dir="rtl"><head>
      <meta charset="utf-8"/>
      <title>إذاعة المدرسة</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, sans-serif; padding: 30px; color: #1a1a1a; direction: rtl; }
        h1 { text-align: center; color: #0d9488; font-size: 22px; margin-bottom: 4px; }
        .date { text-align: center; color: #666; font-size: 13px; margin-bottom: 24px; }
        .item { margin-bottom: 20px; page-break-inside: avoid; }
        .item-title { font-size: 15px; font-weight: bold; color: #0d9488; border-right: 4px solid #0d9488; padding-right: 10px; margin-bottom: 8px; }
        .item-content { font-size: 14px; line-height: 2; background: #f8fffe; padding: 12px 16px; border-radius: 8px; white-space: pre-wrap; }
        hr { border: none; border-top: 1px dashed #ccc; margin: 20px 0; }
        @media print { body { padding: 10px; } }
      </style>
    </head><body>
      <h1>🏫 ${schoolName}</h1>
      <div class="date">إذاعة يوم ${date}</div>
      <hr/>
      ${items.map(i => `<div class="item"><div class="item-title">${i.icon} ${i.title}</div><div class="item-content">${i.content || "—"}</div></div>`).join("")}
    </body></html>`);
  };

  return (
    <div>
      <div className="page-header-bar mb-6" style={{background:"linear-gradient(135deg,#0d9488,#065f46)"}}>
        <h2 className="text-2xl font-black">🎙️ الإذاعة المدرسية</h2>
        <p className="opacity-80 text-sm mt-1">أعد محتوى الإذاعة واطبعها بسهولة</p>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-teal-100 mb-4 flex flex-wrap gap-3 items-center justify-between">
        <div>
          <label className={cx.label}>📅 تاريخ الإذاعة</label>
          <input value={date} onChange={e => setDate(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-teal-400 w-64" />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={save} className="px-4 py-2 rounded-xl bg-teal-600 text-white font-bold text-sm hover:bg-teal-700">
            {saved ? "✅ تم الحفظ" : "💾 حفظ"}
          </button>
          <button onClick={print} className={cx.btn}>
            🖨️ طباعة
          </button>
          <button onClick={reset} className="px-4 py-2 rounded-xl bg-gray-100 text-gray-600 font-bold text-sm hover:bg-gray-200">
            🔄 إعادة تعيين
          </button>
        </div>
      </div>
      <div className="space-y-4">
        {items.map(item => (
          <div key={item.id} className={cx.cardSm}>
            <div className="flex items-center gap-2 px-5 py-3 bg-teal-50 border-b border-teal-100">
              <span className="text-xl">{item.icon}</span>
              <span className="font-black text-teal-800 text-sm">{item.title}</span>
            </div>
            <div className="p-4">
              <textarea value={item.content} onChange={e => update(item.id, e.target.value)}
                rows={4} placeholder={"اكتب " + item.title + " هنا..."}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm resize-none leading-loose" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


async function cdAckPut(c, mk, me, x) { const p = `${CD_ACK}/${c.wk}/${c.id}/${mk}`; const cur = ptObj(await maGet(p)); const v = { at: cur.at || Date.now(), n: me.name || "", ...(x || cur.x ? { x: cur.x || Date.now() } : {}) }; const ok = await maPut(p, v); try { window.dispatchEvent(new Event("cd-ack")); } catch {} return ok === false ? null : v; }

function CdMine({ me }) {
  const [D, setD] = useState(null); const [f, setF] = useState("new"); const [msg, setMsg] = useState(""); const [jus, setJus] = useState({});
  const load = async () => setD(await cdMineLoad(me)); useEffect(() => { load(); const t = setInterval(load, 120000); return () => clearInterval(t); }, []);
  if (!D) return <div className="cd-empty">⏳ جارٍ تحميل تعاميمك…</div>;
  const isNew = c => !ptObj(D.A[c.id])[c.mk]; const nw = D.L.filter(isNew); const L = f === "new" ? D.L.filter(c => isNew(c) || jus[c.id]) : D.L;
  const set = (c, v) => { setJus(j => ({ ...j, [c.id]: 1 })); setD(d => ({ ...d, A: { ...d.A, [c.id]: { ...ptObj(d.A[c.id]), [c.mk]: v } } })); };
  const ack = async (c, mk) => { const v = await cdAckPut(c, mk, me); if (v) { set(c, v); setMsg("✅ سُجّل اطّلاعك"); setTimeout(() => setMsg(""), 2500); } };
  const exec = async (c, mk) => { const v = await cdAckPut(c, mk, me, 1); if (v) { set(c, v); setMsg("☑️ سُجّل تنفيذ المطلوب"); setTimeout(() => setMsg(""), 2500); } };
  const allAck = async () => { for (const c of nw) { const v = await cdAckPut(c, c.mk, me); if (v) set(c, v); } setMsg("✅ سُجّل اطّلاعك على الجميع"); setTimeout(() => setMsg(""), 2500); };
  const G = []; L.forEach(c => { const g = G.find(x => x.d === c.d); if (g) g.L.push(c); else G.push({ d: c.d, L: [c] }); });
  return <div className="cdp" dir="rtl"><style>{CD_CSS}</style>
    <div className="cd-top"><div style={{ fontSize: 34 }}>📨</div><div><h2>تعاميمي</h2><small>التعاميم الموجهة إليك خلال الأسابيع الأخيرة — سجّل اطّلاعك وتنفيذ المطلوب</small></div>{nw.length > 1 && <button className="ma-btn gold" style={{ marginInlineStart: "auto" }} onClick={allAck}>✓ اطّلعت على الجميع ({maAr(nw.length)})</button>}</div>
    <div className="cd-tabs"><button className={`cd-tab ${f === "new" ? "on" : ""}`} onClick={() => setF("new")}>🔔 بانتظار اطّلاعي ({maAr(nw.length)})</button><button className={`cd-tab ${f === "all" ? "on" : ""}`} onClick={() => setF("all")}>📚 كل تعاميمي ({maAr(D.L.length)})</button></div>
    {!L.length && <div className="cd-empty">{f === "new" ? "🎉 لا توجد تعاميم جديدة — اطّلعت على كل ما وصلك" : "📭 لا توجد تعاميم موجهة إليك"}</div>}
    {G.map(g => <div key={g.d} className="grid gap-3"><b style={{ color: "#0f5e57" }}>📅 {maDay(maDate(g.d))} {maHijri(maDate(g.d))}</b>{g.L.map(c => <CdCard key={c.id} c={c} A={D.A[c.id]} me={me} onAck={ack} onExec={exec} onPrint={c => cdPrintDoc("تعميم: " + c.title, cdCardS(c, {}))} />)}</div>)}
    {msg && <div className="cd-toast">{msg}</div>}
  </div>;
}


function CertificatesPage({ teachers, attendance, week, classList }) {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name:"", type:"تقدير", reason:"", date:new Date().toLocaleDateString("ar-SA") });
  const [saving, setSaving] = useState(false);

  const CERT_TYPES = ["تقدير","إنجاز","تميّز","مشاركة","قيادة","إبداع"];
  const TYPE_COLORS = {
    "تقدير":"#0d9488","إنجاز":"#7c3aed","تميّز":"#d97706","مشاركة":"#0284c7","قيادة":"#dc2626","إبداع":"#db2777"
  };

  useEffect(() => {
    DB.get("school-certificates", []).then(d => { setCerts(Array.isArray(d) ? d : []); setLoading(false); });
  }, []);

  const handleSave = async () => {
    if (!form.name.trim() || !form.reason.trim()) { alert("أدخل الاسم والسبب"); return; }
    setSaving(true);
    const newCert = { id: Date.now(), ...form };
    const updated = [newCert, ...certs];
    setCerts(updated); await DB.set("school-certificates", updated);
    setForm({ name:"", type:"تقدير", reason:"", date: new Date().toLocaleDateString("ar-SA") });
    setShowAdd(false); setSaving(false);
  };

  const printCert = (cert) => {
    const color = TYPE_COLORS[cert.type] || "#0d9488";
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8">
    <title>شهادة ${cert.type}</title>
    <style>
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Amiri',serif;background:#fffbf0;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:20px}
      .cert{width:700px;background:white;border:8px double ${color};border-radius:16px;padding:40px;text-align:center;position:relative;box-shadow:0 4px 40px rgba(0,0,0,.1)}
      .corner{position:absolute;width:60px;height:60px;border:3px solid ${color};opacity:.3}
      .tl{top:10px;left:10px;border-right:none;border-bottom:none;border-radius:8px 0 0 0}
      .tr{top:10px;right:10px;border-left:none;border-bottom:none;border-radius:0 8px 0 0}
      .bl{bottom:10px;left:10px;border-right:none;border-top:none;border-radius:0 0 0 8px}
      .br{bottom:10px;right:10px;border-left:none;border-top:none;border-radius:0 0 8px 0}
      .star{font-size:36px;margin-bottom:10px}
      .school{font-size:14px;color:#555;margin-bottom:8px;font-weight:bold}
      .type-title{font-size:30px;font-weight:900;color:${color};margin:10px 0;letter-spacing:2px}
      .divider{width:200px;height:3px;background:linear-gradient(to right,transparent,${color},transparent);margin:16px auto}
      .present{font-size:16px;color:#777;margin-bottom:10px}
      .name{font-size:28px;font-weight:900;color:#1a1a1a;margin:10px 0;border-bottom:2px solid ${color};display:inline-block;padding-bottom:6px}
      .reason{font-size:15px;color:#444;margin:16px auto;max-width:500px;line-height:1.8}
      .date{font-size:13px;color:#999;margin-top:24px}
      .seal{font-size:50px;margin-top:20px}
      @media print{body{background:white}@page{size:A4 landscape;margin:1cm}}
    </style></head><body>
    <div class="cert">
      <div class="corner tl"></div><div class="corner tr"></div>
      <div class="corner bl"></div><div class="corner br"></div>
      <div class="star">⭐</div>
      <div class="school">${SP.name} — ${SP.region}</div>
      <div class="type-title">شهادة ${cert.type}</div>
      <div class="divider"></div>
      <div class="present">يُشرِّف إدارة المدرسة أن تُقدِّم هذه الشهادة إلى</div>
      <div class="name">${cert.name}</div>
      <div class="reason">${cert.reason}</div>
      <div class="date">بتاريخ: ${cert.date}</div>
      <div class="seal">🏅</div>
    </div>
    <script>window.onload=()=>window.print()</script>
    </body></html>`);
  };

  const handleDelete = async (id) => {
    const updated = certs.filter(c => c.id !== id);
    setCerts(updated); await DB.set("school-certificates", updated);
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="text-4xl animate-bounce">🏅</div></div>;

  return (
    <div className="space-y-5">
      <div className="page-header-bar" style={{background:"linear-gradient(135deg,#d97706,#b45309)"}}>
        <div className={cx.row}>
          <div>
            <h2 className="text-2xl font-black">🏅 الشهادات الرقمية</h2>
            <p className="opacity-80 text-sm mt-1">إصدار وطباعة شهادات احترافية للمعلمين والطلاب</p>
          </div>
          <button onClick={() => setShowAdd(!showAdd)} className="px-5 py-2.5 bg-white text-amber-700 font-black rounded-2xl hover:shadow-lg">
            {showAdd ? "إلغاء" : "🏅 إصدار شهادة"}
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-amber-200 space-y-3">
          <h3 className="font-black text-amber-800">إصدار شهادة جديدة</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={cx.label}>اسم المستحق *</label>
              <input value={form.name} onChange={e => setForm(f => ({...f,name:e.target.value}))}
                placeholder="اسم المعلم أو الطالب"
                className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-amber-400 focus:outline-none text-sm" />
            </div>
            <div>
              <label className={cx.label}>نوع الشهادة</label>
              <select value={form.type} onChange={e => setForm(f => ({...f,type:e.target.value}))}
                className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-amber-400 focus:outline-none text-sm bg-white">
                {CERT_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={cx.label}>سبب الشهادة *</label>
              <input value={form.reason} onChange={e => setForm(f => ({...f,reason:e.target.value}))}
                placeholder="مثال: تميّزه في التعليم عن بُعد وتطوير مهارات طلابه الرقمية"
                className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-amber-400 focus:outline-none text-sm" />
            </div>
            <div>
              <label className={cx.label}>التاريخ</label>
              <input value={form.date} onChange={e => setForm(f => ({...f,date:e.target.value}))}
                className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-amber-400 focus:outline-none text-sm" />
            </div>
          </div>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2.5 bg-amber-600 text-white font-black rounded-xl hover:bg-amber-700 disabled:opacity-50">
            {saving ? "حفظ…" : "💾 إصدار وحفظ"}
          </button>
        </div>
      )}

      {certs.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
          <div className="text-5xl mb-3">🏅</div>
          <p className="font-black text-gray-600">لا توجد شهادات</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {certs.map(cert => (
            <div key={cert.id} className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{background:(TYPE_COLORS[cert.type] || "#0d9488")+"22"}}>🏅</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-black text-gray-800">{cert.name}</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold text-white" style={{background: TYPE_COLORS[cert.type] || "#0d9488"}}>{cert.type}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{cert.reason}</p>
                <p className="text-xs text-gray-300 mt-0.5">{cert.date}</p>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button onClick={() => printCert(cert)} className="px-3 py-1.5 bg-amber-100 text-amber-800 text-xs font-bold rounded-lg hover:bg-amber-200">🖨 طباعة</button>
                <button onClick={() => handleDelete(cert.id)} className="px-3 py-1.5 bg-red-50 text-red-500 text-xs font-bold rounded-lg hover:bg-red-100">حذف</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


const crLink = id => { try { return `${location.origin}${location.pathname}#circ=${id}`; } catch { return `#circ=${id}`; } };

const CR_LAY = [["v", "تحت بعضها"], ["h", "صفحتان في الصف"], ["g3", "ثلاث في الصف"], ["book", "كتاب (صفحة صفحة)"]];

const crId = () => "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

const crRecips = (c, staff) => c.to === "all" || !Array.isArray(c.to) ? staff : staff.filter(t => c.to.includes(t.hk));

const crImg = (src, max = 1500) => new Promise(res => { const im = new Image(); im.onload = () => { const sc = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); try { res(c.toDataURL("image/jpeg", 0.85)); } catch { res(src); } }; im.onerror = () => res(null); im.src = src; });

const crPlain = html => { try { const d = document.createElement("div"); d.innerHTML = String(html || "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|h\d)>/gi, "\n"); return (d.textContent || "").replace(/\n{3,}/g, "\n\n").trim(); } catch { return ""; } };

async function crGetAll(c, onProg) { if (!crIsLazy(c)) return maArr(await maGet(`${CR_PG}/${c.id}`)); const n = +c.n; const out = Array(n).fill(null); let k = 0, done = 0;
  const work = async () => { while (k < n) { const i = k++; out[i] = await crGetPage(c.id, i); onProg && onProg(++done, n); } }; await Promise.all([work(), work(), work(), work()]); return out.filter(Boolean); }

async function crPutPages(id, pages, oldN, onProg) { const n = pages.length; let k = 0, done = 0, bad = 0;
  if (!n) { await maPut(`${CR_PG}/${id}`, null); return true; }
  const work = async () => { while (k < n) { const i = k++; let ok = false; for (let t = 0; t < 3 && !ok; t++) ok = await maPut(`${CR_PG}/${id}/${i}`, pages[i]); if (!ok) bad++; onProg && onProg(++done, n); } };
  await Promise.all([work(), work(), work()]);
  for (let i = n; i < (oldN || 0); i++) await maPut(`${CR_PG}/${id}/${i}`, null);
  return bad === 0; }

async function crPdfOutline(file) { try { const lib = await loadPdfJs(); const pdf = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise; const ol = await pdf.getOutline(); if (!ol || !ol.length) return []; const out = [];
  const walk = async (items, d) => { for (const it of items) { try { let dest = it.dest; if (typeof dest === "string") dest = await pdf.getDestination(dest); if (Array.isArray(dest) && dest[0]) { const p = await pdf.getPageIndex(dest[0]); out.push({ t: String(it.title || "").trim(), p }); } } catch {} if (d < 1 && it.items && it.items.length) await walk(it.items, d + 1); } };
  await walk(ol, 0); return out.filter(x => x.t).sort((a, b) => a.p - b.p); } catch { return []; } }

function circPrint(c, pages, sigs, rec, logo, ex = {}) {
  const D = maDate(c.date || maKey(new Date())); const P = Array.isArray(pages) ? pages : []; const W = c.sw ? Math.max(30, Math.min(100, +c.sw)) : (CR_SZ.find(x => x[0] === c.size) || CR_SZ[0])[2]; const lay = c.lay || (c.src === "pdf" ? "book" : "v");
  const head = `<div class="hd"><div class="r">المملكة العربية السعودية<br>وزارة التعليم<br>${SP.region}<br><b>${ptEsc(HFX_SCHOOL)}</b></div><div class="c"><img src="${logo || MOE_LOGO}"></div><div class="l">${c.no ? `رقم التعميم: <b>${ptEsc(maAr(c.no))}</b><br>` : ""}التاريخ: ${ptEsc(asmHij(D))}<br>${ptEsc(maDay(D))}<br>الموافق: ${ptEsc(maGreg(D))}</div></div>`;
  const title = `<div class="ti"><span>تعميم</span><b>${ptEsc(c.title)}</b></div>`;
  const imgs = (lay === "h" || lay === "g3") ? `<div class="g2" style="width:${W}%;margin:0 auto;${lay === "g3" ? "grid-template-columns:1fr 1fr 1fr" : ""}">${P.map(s => `<img src="${s}">`).join("")}</div>` : P.map((s, i) => `<div class="pgimg${i === 0 && !c.text ? " first" : ""}" style="width:${W}%"><img src="${s}">${P.length > 1 ? `<span>${maAr(i + 1)} / ${maAr(P.length)}</span>` : ""}</div>`).join("");
  const fmtT = ts => ptEsc(new Date(ts).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "numeric" }) + " " + new Date(ts).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" }));
  const S = rec.map((t, i) => { const s = ptObj(sigs)[t.hk]; const rd = ptObj(ex.read)[t.hk], sn = ptObj(ex.seen)[t.hk]; const stt = s && s.at ? "" : rd ? `<span class="st b">📖 قرأه ولم يوقّع</span>` : sn ? `<span class="st y">👁️ فتحه</span>` : `<span class="st r">لم يفتحه</span>`;
    return `<tr><td>${maAr(i + 1)}</td><td class="n">${ptEsc(t.n)}</td><td>${s && s.at ? fmtT(s.at) : stt}</td><td class="nt">${s && s.note ? ptEsc(s.note) : ""}</td><td class="sg">${s && s.sig ? `<img src="${s.sig}">` : s && s.at ? "✓ اطّلع" : ""}</td></tr>`; }).join("");
  const done = rec.filter(t => ptObj(sigs)[t.hk] && ptObj(sigs)[t.hk].at).length;
  printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${ptEsc(c.title)}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;800;900&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:9mm 9mm 12mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Cairo,Tahoma,sans-serif;color:#0f172a}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;padding:8px 14px;border-radius:16px;background:linear-gradient(135deg,#f0fdf4,#fff 60%);border:1.5px solid #a7f3d0;position:relative}
.hd::after{content:"";position:absolute;left:14px;right:14px;bottom:-7px;height:4px;border-radius:9px;background:linear-gradient(90deg,#0f766e,#d4a017,#0f766e)}
.hd .r{font-size:11.5px;font-weight:800;line-height:1.75;color:#064e3b}.hd .r b{font-size:12.5px}.hd .l{font-size:11px;font-weight:800;line-height:1.75;text-align:left;color:#334155}.hd .c img{height:78px;display:block}
.ti{margin:20px auto 12px;display:flex;align-items:center;justify-content:center;gap:0;width:fit-content;max-width:94%}
.ti span{background:#064e3b;color:#fff;font-weight:900;font-size:15px;padding:7px 18px;border-radius:0 999px 999px 0}
.ti b{border:2.5px solid #064e3b;border-right:none;font-size:20px;font-weight:900;color:#064e3b;padding:4px 22px;border-radius:999px 0 0 999px;background:#fff}
.txt{white-space:pre-wrap;font-size:16px;font-weight:700;line-height:2.1;padding:6px 10px;margin-bottom:8px}
.rich b,.rich strong{font-weight:900}.rich ul,.rich ol{padding-inline-start:26px;margin:4px 0}.rich h3{font-size:1.3em;font-weight:900;color:#064e3b;margin:6px 0}.rich hr{border:none;border-top:2px dashed #a7f3d0;margin:10px 0}.rich blockquote{border-right:4px solid #0f766e;background:#f0fdfa;margin:6px 0;padding:6px 12px;border-radius:8px}
.pgimg{margin:0 auto 10px;position:relative;break-inside:avoid;text-align:center}.pgimg img{width:auto;max-width:100%;max-height:268mm;display:block;margin:0 auto;border:1px solid #e2e8f0;border-radius:6px;object-fit:contain}.pgimg.first img{max-height:218mm}
.pgimg span{position:absolute;bottom:6px;left:8px;background:rgba(6,78,59,.85);color:#fff;font-size:10px;font-weight:900;border-radius:999px;padding:1px 9px}
.pgimg+.pgimg{break-before:page}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.g2 img{width:100%;border:1px solid #e2e8f0;border-radius:6px;break-inside:avoid}
.sec{break-before:${P.length ? "page" : "auto"};margin-top:12px}
.st{display:flex;align-items:center;gap:8px;margin:14px 0 8px;font-size:15px;font-weight:900;color:#064e3b}.st::after{content:"";flex:1;height:2px;background:linear-gradient(90deg,#a7f3d0,transparent)}
.st small{font-size:11.5px;color:#475569;font-weight:800}
table{width:100%;border-collapse:collapse;font-size:12px}th{background:#064e3b;color:#fff;padding:7px;font-weight:900}td{border:1px solid #d1fae5;padding:5px 7px;text-align:center;font-weight:700;height:40px}td.n{text-align:right;font-weight:900}td.sg img{height:34px;max-width:150px;object-fit:contain}
tr{break-inside:avoid}tr:nth-child(even) td{background:#f8fffb}td.nt{text-align:right;font-size:11px;font-weight:700;color:#334155}
.st{display:inline-block;border-radius:999px;padding:1px 8px;font-size:10px;font-weight:900}.st.b{background:#e0f2fe;color:#0369a1}.st.y{background:#fef3c7;color:#92400e}.st.r{background:#fee2e2;color:#b91c1c}
.sm{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 10px}.sm div{border:1.5px solid #d1fae5;border-radius:12px;text-align:center;padding:6px;font-size:11px;font-weight:800;color:#475569}.sm b{display:block;font-size:20px;font-weight:900;color:#064e3b}
.ft{display:flex;justify-content:space-between;margin-top:22px;font-size:13px;font-weight:800}.ft b{display:block;font-size:15px;color:#064e3b;margin-top:4px}
</style></head><body>${ex.only ? "" : head + title}${ex.only ? "" : c.html ? `<div class="txt rich" style="white-space:normal;font-weight:500;font-size:${c.fs || 16}px;line-height:${c.lh || 2.1}">${crSan(c.html)}</div>` : c.text ? `<div class="txt">${ptEsc(c.text)}</div>` : ""}${imgs}
<div class="sec"${ex.only ? ' style="break-before:auto"' : ""}>${P.length || ex.only ? head + `<div class="ti" style="margin:16px auto 6px"><span>تعميم</span><b>${ptEsc(c.title)}</b></div>` : ""}<div class="st">✍️ سجل اطلاع وتوقيع المعلمين على التعميم <small>(${maAr(done)} من ${maAr(rec.length)})</small></div>
<div class="sm"><div><b>${maAr(rec.length)}</b>المرسل إليهم</div><div><b style="color:#15803d">${maAr(done)}</b>${c.need ? "وقّعوا" : "اطّلعوا"}</div><div><b style="color:#0369a1">${maAr(rec.filter(t => !(ptObj(sigs)[t.hk] && ptObj(sigs)[t.hk].at) && ptObj(ex.seen)[t.hk]).length)}</b>فتحوه ولم يوقّعوا</div><div><b style="color:#b91c1c">${maAr(rec.filter(t => !(ptObj(sigs)[t.hk] && ptObj(sigs)[t.hk].at) && !ptObj(ex.seen)[t.hk]).length)}</b>لم يفتحوه</div></div>
<table><thead><tr><th style="width:5%">م</th><th style="width:30%">الاسم</th><th style="width:16%">الاطلاع / التوقيع</th><th style="width:25%">ملاحظة المعلم</th><th>التوقيع</th></tr></thead><tbody>${S}</tbody></table>
${(() => { const L = Object.values(ptObj(ex.pn)).filter(x => x && x.t).sort((a, b) => a.p - b.p || a.at - b.at); if (!L.length) return ""; const sOf = p => { let r = null; maArr(c.sec).forEach(x => { if (x.p <= p) r = x; }); return r ? r.t : ""; }; return `<div class="st" style="margin-top:16px">💬 ملاحظات المعلمين على صفحات التعميم <small>(${maAr(L.length)})</small></div><table><thead><tr><th style="width:5%">م</th><th style="width:9%">الصفحة</th><th style="width:20%">القسم</th><th style="width:22%">المعلم</th><th>الملاحظة</th></tr></thead><tbody>${L.map((x, i) => `<tr><td>${maAr(i + 1)}</td><td>${maAr(x.p + 1)}</td><td>${ptEsc(sOf(x.p))}</td><td class="n">${ptEsc(x.n || "")}</td><td class="nt">${ptEsc(x.t)}</td></tr>`).join("")}</tbody></table>`; })()}
<div class="ft"><div>وكيل المدرسة<b>..............................</b></div><div>مدير المدرسة<b>${SP.principalShort}</b></div></div></div>
<script>(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(function(){print()},500)})</script></body></html>`);
}

const CR_GRP = "school-circ-grp";

async function crCatsLoad(staff) {
  const [tt, g] = await Promise.all([maGet(TT_NODE), maGet(CR_GRP)]); const T = ttFresh(tt); const subj = {}, grade = {};
  if (T && T.T) staff.forEach(t => { const ti = sttFindMe(T, t.n); if (ti < 0) return; const ss = new Set(), gs = new Set();
    Object.entries(T.C || {}).forEach(([ck, D]) => (D || []).forEach(day => (day || []).forEach(x => { if (x && +x[1] === ti) { const s = ttClean(T.S[x[0]] || ""); if (s) ss.add(s); gs.add(String(maClassName(ck)).split("/")[0].trim()); } })));
    ss.forEach(s => (subj[s] = subj[s] || []).push(t.hk)); gs.forEach(s => (grade[s] = grade[s] || []).push(t.hk)); });
  return { subj, grade, grp: ptObj(g) };
}

function CrCatPicker({ staff, ed, setEd }) {
  const [C, setC] = useState(null); const [nm, setNm] = useState("");
  useEffect(() => { if (staff.length) crCatsLoad(staff).then(setC).catch(() => setC({ subj: {}, grade: {}, grp: {} })); }, [staff.length]);
  if (!C) return <div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 800 }}>⏳ تجهيز الفئات…</div>;
  const to = Array.isArray(ed.to) ? ed.to : [];
  const on = L => L.length > 0 && L.every(h => to.includes(h));
  const tog = (lbl, L) => { const was = on(L); const n = was ? to.filter(h => !L.includes(h)) : [...new Set([...to, ...L])]; const lb = String(ed.toLbl || "").split("، ").filter(Boolean); setEd({ ...ed, to: n, toLbl: (was ? lb.filter(x => x !== lbl) : [...lb.filter(x => x !== lbl), lbl]).join("، ") }); };
  const chip = (lbl, L, k) => <button key={k} type="button" className={`cr-chip ${on(L) ? "on" : ""}`} onClick={() => tog(lbl, L)}>{lbl} <small style={{ opacity: .7 }}>({maAr(L.length)})</small></button>;
  const grp = Object.entries(C.grp).filter(([, g]) => g && g.n && Array.isArray(g.hks));
  const save = async () => { const n = nm.trim(); if (!n || !to.length) return; const id = "g" + Date.now().toString(36); await maPut(`${CR_GRP}/${id}`, { n, hks: to, at: Date.now() }); setC({ ...C, grp: { ...C.grp, [id]: { n, hks: to } } }); setNm(""); };
  const del = async id => { if (!window.confirm("حذف هذه المجموعة؟ (لا يؤثر على التعاميم المرسلة)")) return; await maPut(`${CR_GRP}/${id}`, null); const g = { ...C.grp }; delete g[id]; setC({ ...C, grp: g }); };
  const sec = (t, x) => <div style={{ display: "grid", gap: 4 }}><div style={{ fontSize: 12, fontWeight: 900, color: "#475569" }}>{t}</div><div className="cr-chips">{x}</div></div>;
  return <div style={{ border: "1.5px solid #c7d2fe", background: "#f8faff", borderRadius: 14, padding: 10, display: "grid", gap: 8 }}>
    <b style={{ fontSize: 13.5, color: "#3730a3" }}>🏷️ اختر فئة (أو أكثر) — يُضاف أعضاؤها تلقائياً، ويمكنك التعديل بالأسفل</b>
    {Object.keys(C.subj).length > 0 && sec("📚 حسب التخصص (من الجدول)", Object.entries(C.subj).sort((a, b) => b[1].length - a[1].length).map(([s, L]) => chip("معلمو " + s, L, "s" + s)))}
    {Object.keys(C.grade).length > 0 && sec("🎓 حسب الصف الذي يدرّسه", Object.entries(C.grade).sort((a, b) => a[0].localeCompare(b[0], "ar")).map(([s, L]) => chip("معلمو " + s, L, "g" + s)))}
    {sec("👥 مجموعاتي (لجان، فرق، رواد نشاط…)", <>{grp.map(([id, g]) => <span key={id} style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>{chip(g.n, g.hks.filter(h => staff.some(t => t.hk === h)), id)}<button type="button" title="حذف المجموعة" onClick={() => del(id)} style={{ border: 0, background: "none", color: "#b91c1c", cursor: "pointer", fontWeight: 900 }}>×</button></span>)}{!grp.length && <span style={{ fontSize: 12, color: "#94a3b8", fontWeight: 700 }}>لا توجد مجموعات — حدّد المعلمين ثم احفظهم كمجموعة</span>}</>)}
    <div className="flex gap-2 items-center flex-wrap"><input className="ma-inp" style={{ height: 34, flex: "1 1 180px" }} value={nm} onChange={e => setNm(e.target.value)} placeholder="اسم مجموعة جديدة من المحددين حالياً (مثال: لجنة التحصيل)" /><button type="button" className="cr-chip" disabled={!nm.trim() || !to.length} onClick={save}>💾 حفظ كمجموعة ({maAr(to.length)})</button></div>
  </div>;
}

const CR_TPL_DISC = { title: "تعميم عاجل: الالتزام والانضباط خلال الأيام المتبقية من الفصل الدراسي الأول", html: "<p style=\"text-align:center\"><b>بسم الله الرحمن الرحيم</b></p><p>الحمد لله رب العالمين، والصلاة والسلام على أشرف الأنبياء والمرسلين، نبينا محمد وعلى آله وصحبه أجمعين، وبعد:</p><p><b>الزملاء المعلمين الأفاضل — وفقهم الله</b><br>السلام عليكم ورحمة الله وبركاته،</p><p>حرصاً على استمرار العمل وتجويد الأداء، ورغبةً في الارتقاء بواقع المدرسة والاستعداد للاختبارات النهائية، نرفق إليكم هذا التعميم العاجل الذي يسترعي انتباهكم، ويُلزم الجميع بالتوقيع عليه والالتزام بما فيه خلال الأيام المتبقية من الفصل الدراسي الأول:</p><h3>أولاً: الحضور والانصراف</h3><ol><li><b>الحضور الصباحي:</b> الالتزام التام بالحضور في الموعد الرسمي، وعدم التأخر الصباحي، وحضور الطابور الصباحي ومتابعة الطلاب فيه.</li><li><b>التسجيل في «حضوري»:</b> تسجيل الدخول في برنامج «حضوري» يومياً عند الوصول.</li><li><b>الخروج المؤقت:</b> عند الاستئذان لوقت قصير أو مدة محددة يُسجَّل <b>خروج</b> في «حضوري»، وعند العودة يُسجَّل <b>دخول</b>.</li><li><b>الانصراف النهائي قبل نهاية الدوام:</b> يُقدَّم <b>استئذان</b> معتمد ثم يُسجَّل <b>خروج نهائي</b> في «حضوري».</li><li><b>الانصراف في نهاية الدوام:</b> يكفي تسجيل <b>خروج نهائي</b> من برنامج «حضوري».</li></ol><h3>ثانياً: الحصص والطلاب</h3><ol><li>الالتزام بدخول الحصص في وقتها، وعدم التأخر عنها نهائياً.</li><li>تحفيز الطلاب وحثهم على الالتزام والانضباط، وزرع الدافعية في نفوسهم.</li><li>الالتزام بالتحضير، واستكمال الدروس، وإنهاء المنهج وفق الخطة الدراسية.</li></ol><h3>ثالثاً: رصد الدرجات</h3><ol><li><b>المهلة:</b> الانتهاء من إدخال درجات اختبارات الفترة الثانية والسواقط من الفترة الأولى <b>خلال هذا الأسبوع</b>.</li><li><b>المراجعة:</b> يراجع وكيل الشؤون التعليمية الدرجات بعد إدخالها.</li><li><b>العدل والدقة:</b> مراعاة الدقة عند الرصد، والحذر من تضخيم الدرجات، وإعطاء كل طالب حقه دون مفارقات.</li><li><b>المستندات:</b> لا تُرصد أي درجة دون مستند أو دليل؛ سجل أو أوراق اختبار. <b>وستُراجع الدرجات، ويُحاسَب من يخالف ذلك.</b></li></ol><h3>رابعاً: الأسئلة والاختبارات</h3><ol><li>سرعة إعداد الأسئلة عند التكليف بها، وتسليمها <b>في بداية الأسبوع القادم دون تأخير</b>.</li><li>يتابع التوجيه الطلابي الطلاب، ويقف على حالاتهم الصحية وجوانبهم الدراسية، ومدى جاهزيتهم للاختبارات.</li></ol><h3>خامساً: نظام «فارس»</h3><ol><li>إدخال الإجازات المتأخرة في نظام «فارس» في أسرع وقت ممكن قبل إقفال السنة الميلادية.</li><li>من لديه أعذار مرضية يرفعها في نظام «فارس» كذلك.</li></ol><p>نؤكد على أهمية الالتزام والانضباط فيما بقي من الفصل الدراسي، سائلين الله للجميع التوفيق والسداد.</p><p style=\"text-align:left\"><b>مدير المدرسة</b><br>فازع القرني</p>" };
function CircAdminPage({ by = "الإدارة" }) {
  const [tab, setTab] = useState("list"); const [list, setList] = useState(null); const [staff, setStaff] = useState([]); const [sigAll, setSigAll] = useState({}); const [seenAll, setSeenAll] = useState({}); const [cfg, setCfg] = useState({});
  const [ed, setEd] = useState(null); const [open, setOpen] = useState(null); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(""); const [q, setQ] = useState(""); const [phones, setPhones] = useState({});
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3200); };
  const [arc, setArc] = useState([]); const [readAll, setReadAll] = useState({}); const [progAll, setProgAll] = useState({}); const [pnAll, setPnAll] = useState({}); const [jump, setJump] = useState(null);
  const fullPages = async c => crIsLazy(c) ? await crGetAll(c, (i, n) => setBusy(`⏳ تجهيز الصفحات ${maAr(i)} من ${maAr(n)}`)).finally(() => setBusy("")) : open.pages;
  const load = async () => { const [l, s, se, st, cf, ph, rd] = await Promise.all([maGet(CR_NODE), maGet(CR_SIG), maGet(CR_SEEN), crStaff(), maGet(CR_CFG), maGet(PH_NODE), maGet(CR_READ)]); setReadAll(ptObj(rd)); setList(Object.values(ptObj(l)).filter(c => c && c.id && !c.hid).sort((a, b) => (!!b.keep - !!a.keep) || (b.at || 0) - (a.at || 0))); setArc(Object.values(ptObj(l)).filter(c => c && c.id && c.hid).sort((a, b) => (b.hid || 0) - (a.hid || 0))); setSigAll(ptObj(s)); setSeenAll(ptObj(se)); setStaff(st); setCfg(ptObj(cf)); setPhones(ptObj(ph)); };
  useEffect(() => { load(); }, []);
  const blank = () => ({ id: crId(), title: "", no: "", date: maKey(new Date()), src: "img", text: "", pages: [], lay: "v", size: "full", to: "all", need: true });
  const addFiles = async (files) => { const out = []; const sec = []; setBusy("⏳ تجهيز الملفات…");
    for (const f of files) { try { if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) { const base = out.length; const ol = await crPdfOutline(f); ol.forEach(x => sec.push({ t: x.t, p: x.p + base })); const imgs = await wpPdfToImages(f, (i, n) => setBusy(`⏳ تحويل PDF: صفحة ${maAr(i)} من ${maAr(n)}`), { max: 200, w: 1100, wl: 1500, q: 0.72 }); out.push(...imgs); setEd(e => ({ ...e, src: "pdf", lay: e.pages.length ? e.lay : "book" })); }
      else if (f.type.startsWith("image/")) { const u = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(null); fr.readAsDataURL(f); }); const s = u && await crImg(u); if (s) out.push(s); } } catch (e) { alert("تعذّر قراءة الملف: " + f.name); } }
    setBusy(""); if (out.length) setEd(e => ({ ...e, pages: [...e.pages, ...out], sec: [...maArr(e.sec), ...sec.map(x => ({ ...x, p: x.p + e.pages.length }))] })); if (sec.length) toast(`📑 قُرئ فهرس الملف: ${maAr(sec.length)} قسمًا`); };
  useEffect(() => { if (!ed) return; const f = async e => { const it = Array.from((e.clipboardData && e.clipboardData.items) || []).filter(i => i.type.startsWith("image/")); if (!it.length) return; e.preventDefault(); addFiles(it.map(i => i.getAsFile()).filter(Boolean)); }; document.addEventListener("paste", f); return () => document.removeEventListener("paste", f); }, [!!ed]);
  if (!list) return <div className="p-10 text-center font-bold text-gray-400">⏳ جاري التحميل…</div>;
  const recOf = c => crRecips(c, staff);
  const save = async () => { const e = ed; if (!e.title.trim()) { toast("⚠️ اكتب عنوان التعميم"); return; } if (!String(e.text || "").trim() && !e.pages.length) { toast("⚠️ أضف نص التعميم أو صورته أو ملف PDF"); return; } if (Array.isArray(e.to) && !e.to.length) { toast("⚠️ اختر المعلمين المرسل إليهم"); return; }
    setBusy("⏳ جاري النشر…"); const meta = { id: e.id, title: e.title.trim(), no: e.no === "admin" ? "" : (e.no || ""), date: e.date || maKey(new Date()), src: e.src, text: e.text || "", ...(e.html ? { html: crSan(e.html) } : {}), ...(e.fs ? { fs: e.fs } : {}), ...(e.lh ? { lh: e.lh } : {}), lay: e.lay, size: e.size, sw: e.sw ? +e.sw : null, to: e.to, toLbl: Array.isArray(e.to) ? String(e.toLbl || "") : "", need: !!e.need, n: e.pages.length, sec: maArr(e.sec).filter(x => x && String(x.t || "").trim() && x.p >= 0 && x.p < e.pages.length).map(x => ({ t: String(x.t).trim(), p: +x.p })).sort((a, b) => a.p - b.p), at: e.at || Date.now(), by: e.by || by, up: Date.now() };
    const ok1 = await crPutPages(e.id, e.pages, e.n || 0, (i, n) => setBusy(`⏳ رفع الصفحات: ${maAr(i)} من ${maAr(n)} — لا تغلق الصفحة`)); const ok2 = ok1 && await maPut(`${CR_NODE}/${e.id}`, meta); setBusy("");
    if (ok2 && !e.at) pushSend({ to: Array.isArray(e.to) ? { names: staff.filter(t => e.to.includes(t.hk)).map(t => t.n) } : { roles: ["t", "a"] }, title: "📜 تعميم جديد" + (e.need ? " يحتاج توقيعك" : ""), body: meta.title, url: "/#teacher:circ", urlA: "/#staff:circ", tag: "cr-" + e.id, by });
    if (ok2) { toast("✅ نُشر التعميم — أرسله الآن بالواتساب للمجموعة أو لكل معلم"); setEd(null); setTab("list"); await load(); openC(meta); } else toast(ok1 ? "⚠️ تعذّر حفظ بيانات التعميم — أعد المحاولة" : "⚠️ لم تُرفع بعض الصفحات — تحقق من الاتصال ثم اضغط «نشر» مرة أخرى"); };
  const openC = async c => { setOpen({ c, pages: null }); const [p, sg, se, rd, pr, pn] = await Promise.all([crIsLazy(c) ? Array(+c.n).fill(null) : maGet(`${CR_PG}/${c.id}`), maGet(`${CR_SIG}/${c.id}`), maGet(`${CR_SEEN}/${c.id}`), maGet(`${CR_READ}/${c.id}`), maGet(`${CR_PROG}/${c.id}`), maGet(`${CR_PN}/${c.id}`)]); setProgAll(x => ({ ...x, [c.id]: ptObj(pr) })); setPnAll(x => ({ ...x, [c.id]: ptObj(pn) })); setSigAll(x => ({ ...x, [c.id]: ptObj(sg) })); setSeenAll(x => ({ ...x, [c.id]: ptObj(se) })); setReadAll(x => ({ ...x, [c.id]: ptObj(rd) })); setOpen({ c, pages: crIsLazy(c) ? p : maArr(p) }); };
  const portal = (() => { try { return `${location.origin}${location.pathname}#teacher`; } catch { return "#teacher"; } })();
  const waAll = c => window.open(`https://wa.me/?text=${encodeURIComponent(`${c.toLbl ? `المكرمون / ${c.toLbl}\n` : ""}📜 تعميم: ${c.title}\n${HFX_SCHOOL}\n${c.need ? "نأمل الاطلاع والتوقيع" : "نأمل الاطلاع"} من الرابط التالي (يُفتح برقم الهوية، وفيه مكان التوقيع والملاحظات):\n${crLink(c.id)}`)}`, "_blank");
  const waOne = (c, t, again) => { const ph = phOf(phones, t.n); window.open(waUrl(ph, `المكرم الأستاذ/ ${t.n}\n${again ? "نذكّركم بالاطلاع على" : "نأمل الاطلاع على"} التعميم «${c.title}»${c.need ? " والتوقيع عليه" : ""} من الرابط:\n${crLink(c.id)}`), "_blank"); };
  const hide = async c => { if (!window.confirm(c.keep ? `«${c.title}» مثبّت كمرجع دائم يتصفحه المعلمون.\nأرشفته تخفيه عنهم (تبقى صفحاته ولا تُحذف). هل تريد الأرشفة؟` : `أرشفة وإخفاء «${c.title}» من القائمة؟ (يبقى محفوظاً بتوقيعاته في الخادم)`)) return; await maPut(`${CR_NODE}/${c.id}/hid`, Date.now()); load(); };
  const keepT = async c => { await maPut(`${CR_NODE}/${c.id}/keep`, c.keep ? null : 1); toast(c.keep ? "أُلغي التثبيت" : "📌 ثُبّت مرجعًا دائمًا: يبقى للاطلاع والتصفح ولا تُحذف صفحاته"); load(); };
  const restore = async c => { await maPut(`${CR_NODE}/${c.id}/hid`, null); toast("↩ أُعيد التعميم إلى القائمة"); load(); };
  const crMB = c => Math.max(0.1, (+c.n || 0) * 0.18);
  // حذف صور صفحات تعميم مؤرشف مع الإبقاء على بياناته وسجل التوقيع والملاحظات
  const clearPg = async (c, silent) => { if (c.keep || !(+c.n > 0)) return false; if (!silent && !window.confirm(`حذف صور صفحات «${c.title}» (${maAr(c.n)} صفحة ≈ ${maAr(crMB(c).toFixed(1))} م.ب) لتوفير المساحة؟\n\nيبقى: العنوان والنص وسجل الاطلاع والتوقيعات وملاحظات المعلمين وإمكانية طباعة السجل.\nلا يمكن التراجع؛ احتفظ بملف PDF الأصلي عندك.`)) return false;
    setBusy(`⏳ حذف صفحات «${c.title}»…`); const ok = await maPut(`${CR_PG}/${c.id}`, null); if (ok) await fbPatch({ [`${CR_NODE}/${c.id}/n`]: 0, [`${CR_NODE}/${c.id}/cn`]: +c.n, [`${CR_NODE}/${c.id}/cleared`]: Date.now() }); setBusy(""); if (!silent) { toast(ok ? `🧹 حُرّرت المساحة (≈ ${maAr(crMB(c).toFixed(1))} م.ب) — السجل محفوظ` : "⚠️ تعذّر الحذف — حاول مرة أخرى"); load(); } return ok; };
  const clearAll = async () => { const A = arc.filter(c => !c.keep && +c.n > 0); if (!A.length) return; const mb = A.reduce((a, c) => a + crMB(c), 0); if (!window.confirm(`حذف صور صفحات ${maAr(A.length)} تعميمًا مؤرشفًا (≈ ${maAr(mb.toFixed(1))} م.ب)؟\nالتعاميم المثبّتة «مرجعًا دائمًا» لا تُمسّ، وتبقى السجلات والتوقيعات كلها.`)) return; let k = 0; for (const c of A) { if (await clearPg(c, true)) k++; } toast(`🧹 حُذفت صفحات ${maAr(k)} تعميمًا — السجلات محفوظة`); load(); };
  const printRec = async c => { const pn = await maGet(`${CR_PN}/${c.id}`); circPrint(c, [], ptObj(sigAll[c.id]), recOf(c), cfg.logo, { seen: ptObj(seenAll[c.id]), read: ptObj(readAll[c.id]), pn: ptObj(pn), only: 1 }); };
  const L = list.filter(c => !q || c.title.includes(q) || String(c.no || "").includes(q));

  if (open) { const c = open.c; const rec = recOf(c); const S = ptObj(sigAll[c.id]), V = ptObj(seenAll[c.id]); const done = rec.filter(t => S[t.hk] && S[t.hk].at);
    return <div className="cr px-2 md:px-6 py-3" dir="rtl"><style>{CR_CSS}</style><div className="grid gap-3" style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div className="flex gap-2 flex-wrap items-center"><button className="cr-b" onClick={() => { setOpen(null); load(); }}>→ التعاميم</button><b style={{ fontSize: 17 }}>📜 {c.title}</b><button className="cr-b" onClick={() => openC(c)} title="تحديث">↻</button>
        <span style={{ marginInlineStart: "auto" }} className="flex gap-2 flex-wrap"><button className="cr-b gold" disabled={!open.pages || !!busy} onClick={async () => circPrint(c, await fullPages(c), S, rec, cfg.logo, { seen: V, read: ptObj(readAll[c.id]), pn: ptObj(pnAll[c.id]) })}>🖨 طباعة احترافية</button><button className="cr-b" onClick={() => circPrint(c, [], S, rec, cfg.logo, { seen: V, read: ptObj(readAll[c.id]), pn: ptObj(pnAll[c.id]), only: 1 })}>🖨 سجل التوقيع والملاحظات فقط</button><button className="cr-b" onClick={() => { try { navigator.clipboard.writeText(crLink(c.id)); toast("📋 نُسخ رابط التعميم"); } catch {} }}>🔗 نسخ الرابط</button><button className="cr-b wa" onClick={() => waAll(c)}>📲 {c.toLbl ? "إرسال الرابط للفئة" : "إشعار المجموعة"}</button>{rec.some(t => !(S[t.hk] && S[t.hk].at)) && <button className="cr-b" onClick={async () => { const L = rec.filter(t => !(S[t.hk] && S[t.hk].at)); const r = await pushSend({ to: { names: L.map(t => t.n) }, title: `⏰ تذكير: تعميم ${c.need ? "بانتظار توقيعك" : "بانتظار اطلاعك"}`, body: c.title, url: "/#teacher:circ", tag: "cr-" + c.id, by }); toast(`🔔 تذكير لـ ${maAr(L.length)} معلماً${r && r.sent ? ` • وصل ${maAr(r.sent)} جهاز` : " — من لم يفعّل الإشعارات أرسل له بالواتساب"}`); }}>🔔 تذكير غير الموقّعين</button>}<button className="cr-b" disabled={!!busy} onClick={async () => { const p = await crGetAll(c, (i, n) => setBusy(`⏳ تجهيز الصفحات للتعديل ${maAr(i)} من ${maAr(n)}`)); setBusy(""); setOpen(null); setEd({ ...c, pages: p, sec: maArr(c.sec) }); setTab("new"); }}>✎ تعديل</button></span></div>
      <div className="cr-card"><div className="flex items-center gap-2 flex-wrap"><b>✍️ {c.need ? "التوقيع" : "الاطلاع"}: {maAr(done.length)} من {maAr(rec.length)}</b><div className="cr-bar" style={{ flex: "1 1 200px" }}><i style={{ width: `${rec.length ? done.length / rec.length * 100 : 0}%` }} /></div></div>
        <div style={{ maxHeight: 340, overflow: "auto", display: "grid", gap: 6 }}>{rec.map(t => { const s = S[t.hk], v = V[t.hk]; return <div key={t.hk} className="flex items-center gap-2 flex-wrap" style={{ padding: "6px 10px", borderRadius: 12, background: s && s.at ? "#f0fdf4" : v ? "#fffbeb" : "#fff", border: "1px solid #eef2f6" }}>
          <b style={{ fontSize: 13.5, flex: "1 1 160px" }}>{t.n}</b>
          {s && s.at ? <><span className="cr-pill" style={{ background: "#dcfce7", color: "#15803d" }}>✓ {c.need ? "وقّع" : "اطّلع"} {new Date(s.at).toLocaleString("ar-SA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>{s.sig && <img src={s.sig} alt="توقيع" style={{ height: 30, background: "#fff", borderRadius: 6 }} />}</>
            : ptObj(readAll[c.id])[t.hk] ? <span className="cr-pill" style={{ background: "#e0f2fe", color: "#0369a1" }}>📖 قرأه كاملاً ولم يوقّع</span> : v ? <span className="cr-pill" style={{ background: "#fef3c7", color: "#92400e" }}>👁️ فتحه ولم يكمل{ptObj(progAll[c.id])[t.hk] && c.n > 1 ? ` — وصل ص ${maAr(ptObj(progAll[c.id])[t.hk])} من ${maAr(c.n)}` : ""}</span> : <span className="cr-pill" style={{ background: "#fee2e2", color: "#b91c1c" }}>⏳ لم يفتحه</span>}
          {s && s.note && <div style={{ flexBasis: "100%", fontSize: 13, fontWeight: 700, background: "#fff", border: "1px dashed #a7f3d0", borderRadius: 10, padding: "5px 10px" }}>💬 {s.note}</div>}
          {(() => { const pn = Object.values(ptObj(pnAll[c.id])).filter(x => x && x.hk === t.hk && x.t); return pn.length ? <span className="cr-pill" style={{ background: "#fffbeb", color: "#92400e", cursor: "pointer" }} onClick={() => setJump({ p: Math.min(...pn.map(x => x.p)), k: Date.now() })}>💬 {maAr(pn.length)} ملاحظة على الصفحات</span> : null; })()}
          {!(s && s.at) && <button className="cr-b" style={{ padding: "3px 9px", fontSize: 12 }} onClick={() => waOne(c, t, !!v)}>📲 {v ? "تذكير" : "إرسال"}</button>}</div>; })}</div></div>
      {busy && <div style={{ fontWeight: 900, color: "#0f766e" }}>{busy}</div>}
      {open.pages ? <CircViewer c={c} pages={open.pages} logo={cfg.logo} lazyId={crIsLazy(c) ? c.id : null} admin goto={jump} /> : <div className="cr-card">⏳</div>}
    </div>{msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 9500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}</div>; }

  return <div className="cr px-2 md:px-6 py-3" dir="rtl"><style>{CR_CSS}</style>
    <div className="grid gap-3" style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div className="cr-hero"><img src={cfg.logo || MOE_LOGO} alt="" /><div><h2>📜 التعاميم</h2><p>صورة أو PDF أو نص • لكل المعلمين أو لمعلمين محددين • يبقى معلّقاً عند المعلم حتى يوقّع • أرشفة وطباعة بسجل التوقيعات</p></div></div>
      <div className="cr-tabs">{[["list", `📂 التعاميم (${maAr(list.length)})`], ["arc", `🗃 المؤرشفة (${maAr(arc.length)})`], ["new", ed && ed.at && tab === "new" ? "✎ تحرير تعميم" : "➕ تعميم جديد"], ["cfg", "⚙️ الشعار"]].map(([k, l]) => <button key={k} className={`cr-tab ${tab === k ? "on" : ""}`} onClick={() => { if (k === "new" && (!ed || (ed.at && tab !== "new"))) setEd(blank()); if (k !== "new" && ed && ed.at) setEd(null); setTab(k); }}>{l}</button>)}</div>
      {!list.some(c => c.title === CR_TPL_DISC.title) && <div className="cr-card" style={{ borderColor: "#fde68a", background: "linear-gradient(135deg,#fffbeb,#fff)", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 26 }}>📜</span><div style={{ flex: "1 1 260px" }}><b>تعميم جاهز: «الالتزام والانضباط خلال الأيام المتبقية من الفصل الأول»</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>موجّه لجميع المعلمين ويتطلب التوقيع — راجعه ثم اضغط «نشر» لتحصل على الرابط المباشر</div></div><button className="cr-b gold" onClick={() => { setEd({ ...blank(), title: CR_TPL_DISC.title, html: CR_TPL_DISC.html, need: true, to: "all" }); setTab("new"); }}>✍️ فتح التعميم الجاهز</button></div>}

      {tab === "list" && <div className="grid gap-2"><input className="cr-in" style={{ maxWidth: 340 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث بالعنوان أو الرقم…" />
        {!L.length ? <div className="cr-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>لا توجد تعاميم بعد — ابدأ من «➕ تعميم جديد».</div> : L.map(c => { const rec = recOf(c); const S = ptObj(sigAll[c.id]); const d = rec.filter(t => S[t.hk] && S[t.hk].at).length; return <div key={c.id} className="cr-row">
          <div style={{ width: 46, height: 46, borderRadius: 14, display: "grid", placeItems: "center", fontSize: 22, background: "#ecfdf5" }}>{c.src === "pdf" ? "📕" : c.src === "text" ? "📝" : "🖼️"}</div>
          <div style={{ minWidth: 0 }}><b style={{ fontSize: 15 }}>{c.title}</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{c.no ? `رقم ${maAr(c.no)} • ` : ""}{asmHij(maDate(c.date))} • {c.to === "all" ? "كل المعلمين" : `${c.toLbl ? `🏷️ ${c.toLbl} — ` : ""}${maAr(rec.length)} معلماً`}{c.n ? ` • ${maAr(c.n)} صفحة` : ""}{c.keep ? <span className="cr-pill" style={{ background: "#ede9fe", color: "#5b21b6", marginInlineStart: 6 }}>📌 مرجع دائم</span> : null}</div>
            <div className="flex items-center gap-2 mt-1"><div className="cr-bar" style={{ width: 160 }}><i style={{ width: `${rec.length ? d / rec.length * 100 : 0}%` }} /></div><span className="cr-pill" style={{ background: d === rec.length && rec.length ? "#dcfce7" : "#fef3c7", color: d === rec.length && rec.length ? "#15803d" : "#92400e" }}>{c.need ? "وقّع" : "اطّلع"} {maAr(d)} من {maAr(rec.length)}</span></div></div>
          <div className="flex gap-1 flex-wrap justify-end"><button className="cr-b pri" onClick={() => openC(c)}>فتح</button><button className="cr-b" style={c.keep ? { background: "#ede9fe", borderColor: "#c4b5fd" } : null} onClick={() => keepT(c)} title={c.keep ? "إلغاء التثبيت" : "تثبيت مرجعًا دائمًا (مثل الخطة): يبقى للتصفح ولا تُحذف صفحاته"}>📌</button><button className="cr-b red" onClick={() => hide(c)} title="أرشفة">🗄</button></div></div>; })}
        <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>📌 = مرجع دائم (كالخطة التشغيلية): يبقى ظاهرًا للمعلمين للاطلاع والتصفح حتى بعد التوقيع، ولا تشمله «إزالة الصفحات» أبدًا.</div></div>}

      {tab === "arc" && <div className="grid gap-2">
        <div className="cr-card" style={{ background: "#f8fafc" }}><div className="flex items-center gap-2 flex-wrap"><b>🗃 التعاميم المؤرشفة</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>صفحاتها تشغل ≈ {maAr(arc.filter(c => !c.keep && +c.n > 0).reduce((a, c) => a + crMB(c), 0).toFixed(1))} م.ب</span>{arc.some(c => !c.keep && +c.n > 0) && <button className="cr-b red" style={{ marginInlineStart: "auto" }} disabled={!!busy} onClick={clearAll}>🧹 إزالة صفحات كل المؤرشفة (مع حفظ السجلات)</button>}</div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>«إزالة الصفحات» تحذف صور الصفحات فقط، ويبقى العنوان والنص وسجل الاطلاع والتوقيعات وملاحظات المعلمين وطباعة السجل. التعاميم المثبّتة 📌 لا تُحذف صفحاتها.</div>{busy && <b style={{ color: "#0f766e" }}>{busy}</b>}</div>
        {!arc.length ? <div className="cr-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>لا توجد تعاميم مؤرشفة.</div> : arc.map(c => { const rec = recOf(c); const S = ptObj(sigAll[c.id]); const d = rec.filter(t => S[t.hk] && S[t.hk].at).length; return <div key={c.id} className="cr-row" style={{ opacity: .95 }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, display: "grid", placeItems: "center", fontSize: 22, background: "#f1f5f9" }}>{c.cleared ? "🗂️" : "🗄"}</div>
          <div style={{ minWidth: 0 }}><b style={{ fontSize: 14.5 }}>{c.title}</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{asmHij(maDate(c.date))} • {c.need ? "وقّع" : "اطّلع"} {maAr(d)} من {maAr(rec.length)} • {c.cleared ? `🧹 أُزيلت ${maAr(c.cn || 0)} صفحة — السجل محفوظ` : +c.n > 0 ? `${maAr(c.n)} صفحة (≈ ${maAr(crMB(c).toFixed(1))} م.ب)` : "نص فقط"}{c.keep ? " • 📌 مرجع دائم" : ""}</div></div>
          <div className="flex gap-1 flex-wrap justify-end"><button className="cr-b" onClick={() => openC(c)}>فتح</button><button className="cr-b gold" onClick={() => printRec(c)}>🖨 السجل</button><button className="cr-b" onClick={() => restore(c)}>↩ استعادة</button>{!c.keep && +c.n > 0 && <button className="cr-b red" disabled={!!busy} onClick={() => clearPg(c)}>🧹 إزالة الصفحات</button>}</div></div>; })}
      </div>}

      {tab === "new" && ed && <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", alignItems: "start" }}>
        <div className="cr-card">
          <div className="flex items-center gap-2 flex-wrap" style={{ padding: "8px 12px", borderRadius: 12, background: ed.at ? "#fff7ed" : "#ecfdf5", border: `1.5px solid ${ed.at ? "#fdba74" : "#a7f3d0"}` }}><b style={{ fontSize: 14, color: ed.at ? "#9a3412" : "#065f46" }}>{ed.at ? `✏️ تعديل تعميم منشور: «${ed.title || "بلا عنوان"}»` : "➕ تعميم جديد"}</b>{(ed.at || String(ed.title || ed.text || "").trim() || ed.pages.length > 0) && <button className="cr-chip" style={{ marginInlineStart: "auto" }} onClick={() => { if (!ed.at && !window.confirm("بدء تعميم جديد فارغ؟ سيُتجاهل ما كتبته هنا ولم يُنشر.")) return; setEd(blank()); }}>🆕 بدء تعميم جديد فارغ</button>}</div>
          <div className="grid gap-2" style={{ gridTemplateColumns: "2fr 1fr" }}><label style={{ fontWeight: 900, fontSize: 13 }}>عنوان التعميم<input className="cr-in" name="cr-title" autoComplete="off" value={ed.title} onChange={e => setEd({ ...ed, title: e.target.value })} placeholder="مثال: ضوابط الاختبارات الدورية" /></label><label style={{ fontWeight: 900, fontSize: 13 }}>رقم التعميم<input className="cr-in" name="cr-no" autoComplete="off" inputMode="numeric" value={ed.no === "admin" ? "" : ed.no} onChange={e => setEd({ ...ed, no: e.target.value })} placeholder="اختياري" /></label></div>
          <label style={{ fontWeight: 900, fontSize: 13 }}>التاريخ {ed.date ? <span style={{ color: "#0f766e" }}>({asmHij(maDate(ed.date))})</span> : null}<input className="cr-in" type="date" value={ed.date} onChange={e => setEd({ ...ed, date: e.target.value })} /></label>
          <div style={{ fontWeight: 900, fontSize: 13 }}>محتوى التعميم</div>
          <label className="cr-b gold" style={{ justifySelf: "start", cursor: "pointer" }}>📎 إضافة صور أو ملف PDF<input type="file" multiple accept="image/*,application/pdf,.pdf" style={{ display: "none" }} onChange={e => { const f = Array.from(e.target.files || []); e.target.value = ""; addFiles(f); }} /></label>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>يمكنك أيضاً لصق صورة بـ Ctrl+V • PDF متعدد الصفحات يتحول تلقائياً إلى صفحات (حتى ٢٠٠ صفحة — مناسب للخطط والأدلة). ملف Word: احفظه PDF أولاً (حفظ باسم ← PDF).</div>
          {ed.pages.length > 0 && <div className="cr-thumbs">{ed.pages.map((s, i) => <div key={i}><img src={s} alt="" /><div className="bt"><button title="تقديم" disabled={i === 0} onClick={() => { const p = [...ed.pages]; [p[i - 1], p[i]] = [p[i], p[i - 1]]; setEd({ ...ed, pages: p }); }}>→</button><button title="حذف" onClick={() => setEd({ ...ed, pages: ed.pages.filter((_, j) => j !== i) })}>🗑</button><button title="تأخير" disabled={i === ed.pages.length - 1} onClick={() => { const p = [...ed.pages]; [p[i + 1], p[i]] = [p[i], p[i + 1]]; setEd({ ...ed, pages: p }); }}>←</button></div></div>)}</div>}
          {ed.pages.length > 1 && <div style={{ border: "1.5px solid #a7f3d0", background: "#f0fdf4", borderRadius: 14, padding: 10, display: "grid", gap: 6 }}>
            <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 13.5 }}>📑 فهرس الأقسام ({maAr(maArr(ed.sec).length)})</b><span style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>يظهر للمعلم قائمةً ينتقل منها مباشرة إلى أي قسم</span><button className="cr-chip" style={{ marginInlineStart: "auto" }} onClick={() => setEd({ ...ed, sec: [...maArr(ed.sec), { t: "", p: 0 }] })}>＋ قسم</button></div>
            <details><summary style={{ cursor: "pointer", fontSize: 12.5, fontWeight: 800, color: "#0f766e" }}>لصق الفهرس دفعة واحدة (كل سطر: اسم القسم ثم رقم الصفحة)</summary><textarea className="cr-in" rows={4} placeholder={"رؤية المدرسة 11\nالخطة التفصيلية (بطاقات البرامج) 41"} onBlur={e => { const L = e.target.value.split(/\n+/).map(l => { const m = l.trim().match(/^(.*?)[\s.:،\-–—]*([0-9٠-٩]+)\s*$/); if (!m) return null; const p = +String(m[2]).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)) - 1; return m[1].trim() ? { t: m[1].trim(), p } : null; }).filter(Boolean); if (L.length) { setEd(x => ({ ...x, sec: [...maArr(x.sec), ...L] })); e.target.value = ""; toast(`✅ أُضيف ${maAr(L.length)} قسمًا`); } }} /></details>
            {maArr(ed.sec).map((x, i) => <div key={i} className="flex gap-2 items-center"><input className="cr-in" style={{ flex: 1, padding: "5px 9px" }} value={x.t} placeholder="اسم القسم" onChange={e => { const S = [...maArr(ed.sec)]; S[i] = { ...x, t: e.target.value }; setEd({ ...ed, sec: S }); }} /><label style={{ fontSize: 12.5, fontWeight: 800, whiteSpace: "nowrap" }}>ص <input className="cr-in" type="number" min={1} max={ed.pages.length} style={{ width: 70, padding: "5px 6px" }} value={x.p + 1} onChange={e => { const S = [...maArr(ed.sec)]; S[i] = { ...x, p: Math.max(0, Math.min(ed.pages.length - 1, (+e.target.value || 1) - 1)) }; setEd({ ...ed, sec: S }); }} /></label><button className="cr-chip" onClick={() => setEd({ ...ed, sec: maArr(ed.sec).filter((_, j) => j !== i) })}>✕</button></div>)}
          </div>}
          {ed.pages.length > 0 && <><div style={{ fontWeight: 900, fontSize: 13 }}>طريقة العرض</div><div className="cr-chips">{CR_LAY.map(([k, l]) => <button key={k} className={`cr-chip ${ed.lay === k ? "on" : ""}`} onClick={() => setEd({ ...ed, lay: k })}>{l}</button>)}</div>
            <div style={{ fontWeight: 900, fontSize: 13 }}>الحجم</div><div className="cr-chips">{CR_SZ.map(([k, l]) => <button key={k} className={`cr-chip ${ed.size === k && !ed.sw ? "on" : ""}`} onClick={() => setEd({ ...ed, size: k, sw: null })}>{l}</button>)}</div>
            <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12.5, fontWeight: 800 }}><span>📏 عرض مخصص:</span><input type="range" min={30} max={100} step={5} value={ed.sw || (CR_SZ.find(x => x[0] === ed.size) || CR_SZ[0])[2]} onChange={e => setEd({ ...ed, sw: +e.target.value })} style={{ flex: 1, minWidth: 140, accentColor: "#c9a227" }} /><b style={{ minWidth: 44, color: "#0f2847" }}>{maAr(ed.sw || (CR_SZ.find(x => x[0] === ed.size) || CR_SZ[0])[2])}٪</b>{ed.sw && <button className="cr-chip" onClick={() => setEd({ ...ed, sw: null })}>↺</button>}</div></>}
          <div style={{ fontWeight: 900, fontSize: 13 }}>نص التعميم (اختياري مع الصور) — حرّر وتنسّق كما تشاء</div>
          <CrEditor key={ed.id} html={ed.html || (ed.text ? ptEsc(ed.text).replace(/\n/g, "<br>") : "")} base={ed.fs || 16} lh={ed.lh || 2} onChange={h => setEd(x => ({ ...x, html: h, text: crPlain(h), src: x.pages.length ? x.src : "text" }))} />
          <div className="flex gap-2 flex-wrap items-center" style={{ fontSize: 12.5, fontWeight: 800 }}><span>حجم النص كله:</span>{[[14, "صغير"], [16, "عادي"], [18, "كبير"], [21, "أكبر"]].map(([v, l]) => <button key={v} className={`cr-chip ${(ed.fs || 16) === v ? "on" : ""}`} onClick={() => setEd({ ...ed, fs: v })}>{l}</button>)}<span style={{ marginInlineStart: 8 }}>تباعد الأسطر:</span>{[[1.6, "ضيق"], [2, "عادي"], [2.5, "واسع"]].map(([v, l]) => <button key={v} className={`cr-chip ${(ed.lh || 2) === v ? "on" : ""}`} onClick={() => setEd({ ...ed, lh: v })}>{l}</button>)}</div>
          <div style={{ fontWeight: 900, fontSize: 13 }}>المرسل إليهم</div>
          <div className="cr-chips"><button className={`cr-chip ${ed.to === "all" ? "on" : ""}`} onClick={() => setEd({ ...ed, to: "all", toLbl: "" })}>👥 كل المعلمين ({maAr(staff.length)})</button><button className={`cr-chip ${Array.isArray(ed.to) ? "on" : ""}`} onClick={() => setEd({ ...ed, to: Array.isArray(ed.to) ? ed.to : [] })}>☑️ فئة / معلمون محددون{Array.isArray(ed.to) ? ` (${maAr(ed.to.length)})` : ""}</button></div>
          {Array.isArray(ed.to) && <CrCatPicker staff={staff} ed={ed} setEd={setEd} />}
          {Array.isArray(ed.to) && <div style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: 8, maxHeight: 260, overflow: "auto", display: "grid", gap: 4 }}>
            <div className="flex gap-2"><button className="cr-chip" onClick={() => setEd({ ...ed, to: staff.map(t => t.hk) })}>تحديد الكل</button><button className="cr-chip" onClick={() => setEd({ ...ed, to: [], toLbl: "" })}>إلغاء الكل</button></div>
            {staff.map(t => <label key={t.hk} className="flex items-center gap-2" style={{ fontSize: 13.5, fontWeight: 800, cursor: "pointer" }}><input type="checkbox" checked={ed.to.includes(t.hk)} onChange={e => setEd({ ...ed, to: e.target.checked ? [...ed.to, t.hk] : ed.to.filter(x => x !== t.hk) })} />{t.n}</label>)}</div>}
          <label className="flex items-center gap-2" style={{ fontWeight: 900, fontSize: 13.5 }}><input type="checkbox" checked={!!ed.need} onChange={e => setEd({ ...ed, need: e.target.checked })} /> طلب توقيع المعلم (يبقى التعميم معلّقاً عنده حتى يوقّع)</label>
          <div className="flex gap-2 flex-wrap"><button className="cr-b pri" disabled={!!busy} onClick={save}>📤 نشر التعميم</button><button className="cr-b" onClick={() => { setEd(null); setTab("list"); }}>إلغاء</button></div>
          {busy && <div style={{ fontWeight: 900, color: "#0f766e" }}>{busy}</div>}
        </div>
        <div><div style={{ fontWeight: 900, fontSize: 13, marginBottom: 6 }}>👁️ معاينة كما تظهر للمعلم</div><CircViewer c={{ ...ed, title: ed.title || "عنوان التعميم" }} pages={ed.pages} logo={cfg.logo} /></div>
      </div>}

      {tab === "cfg" && <div className="cr-card" style={{ maxWidth: 560 }}><b>شعار وزارة التعليم في الكليشة</b>
        <img src={cfg.logo || MOE_LOGO} alt="" style={{ width: 160, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 8 }} />
        <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>الشعار الحالي مأخوذ من الصورة التي أرسلتها (بدون الإطار الأحمر). للحصول على طباعة أوضح ارفع نسخة عالية الدقة من الشعار.</div>
        <div className="flex gap-2"><label className="cr-b" style={{ cursor: "pointer" }}>📷 رفع شعار أوضح<input type="file" accept="image/*" style={{ display: "none" }} onChange={async e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return; const u = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); }); const n = { ...cfg, logo: u }; setCfg(n); await maPut(CR_CFG, n); toast("✅ حُفظ الشعار"); }} /></label>{cfg.logo && <button className="cr-b red" onClick={async () => { const n = { ...cfg, logo: "" }; setCfg(n); await maPut(CR_CFG, n); }}>الرجوع للشعار الافتراضي</button>}</div></div>}
    </div>
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 9500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, maxWidth: "92vw", textAlign: "center" }}>{msg}</div>}
  </div>;
}


export { AssessmentPage, AtHomeBanner, AtMyTasks, AttendanceAnalysisPage, AttendancePage, AuditPage, BehaviorNotesPage, BehaviorStats, BroadcastPage, CdMine, CertificatesPage, CircAdminPage };
