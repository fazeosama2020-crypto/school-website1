// 📄 قسم «النماذج» — نموذج إبلاغ حماية الطفل (الموارد البشرية والتنمية الاجتماعية) نسخة طبق الأصل
// الخلفية هي صفحات النموذج الأصلي نفسه (PDF)، وتُرسم البيانات فوقه بخط مطابق؛ ملف الـPDF الناتج هو الملف الأصلي مع طبقة البيانات
import React, { useEffect, useMemo, useRef, useState } from "react";
export const CP_F = [{"id":"day","t":"l","p":0,"x":47.5,"w":138.5,"b":37.2},{"id":"date","t":"l","p":0,"x":48,"w":138,"b":49.6},{"id":"att","t":"l","p":0,"x":49,"w":121,"b":61.6},{"id":"day","t":"l","p":1,"x":47.5,"w":138.5,"b":37.2},{"id":"date","t":"l","p":1,"x":48,"w":138,"b":49.6},{"id":"att","t":"l","p":1,"x":49,"w":121,"b":61.6},{"id":"school","t":"t","p":0,"x":215.3,"y":100.8,"w":299.0,"h":13.0},{"id":"counselor","t":"t","p":0,"x":28.1,"y":100.8,"w":116.5,"h":13.0},{"id":"region","t":"t","p":0,"x":422.1,"y":113.8,"w":92.2,"h":12.8},{"id":"city","t":"t","p":0,"x":296.1,"y":113.8,"w":87.8,"h":12.8},{"id":"schMob","t":"d","p":0,"xs":[25.1,58.1,75,91.8,108.7,125.5,142.5,159.3,176.1,193.1,209.9],"y":113.8,"h":12.8},{"id":"fax","t":"t","p":0,"x":422.1,"y":126.6,"w":64.8,"h":12.5},{"id":"email","t":"t","p":0,"x":28.1,"y":126.6,"w":323.5,"h":12.5},{"id":"schPhone","t":"t","p":0,"x":422.1,"y":139.1,"w":68.5,"h":12.8},{"id":"ext","t":"t","p":0,"x":28.1,"y":139.1,"w":352.0,"h":12.8},{"id":"address","t":"t","p":0,"x":28.1,"y":151.9,"w":492.5,"h":12.9},{"id":"teacher","t":"t","p":0,"x":28.1,"y":164.8,"w":476.5,"h":12.8},{"id":"stName","t":"t","p":0,"x":28.1,"y":190.5,"w":497.0,"h":12.8},{"id":"dob","t":"t","p":0,"x":409.5,"y":203.3,"w":93.8,"h":15.4},{"id":"nat","t":"t","p":0,"x":28.1,"y":203.3,"w":141.2,"h":15.4},{"id":"edu","t":"t","p":0,"x":28.1,"y":218.7,"w":447.8,"h":12.8},{"id":"bros","t":"t","p":0,"x":339.9,"y":335.9,"w":168.0,"h":13.1},{"id":"sibs","t":"t","p":0,"x":28.1,"y":335.9,"w":184.8,"h":13.1},{"id":"stReg","t":"t","p":0,"x":409.5,"y":379.6,"w":104.8,"h":12.8},{"id":"stCity","t":"t","p":0,"x":339.9,"y":379.6,"w":29.8,"h":12.8},{"id":"stDist","t":"t","p":0,"x":183.5,"y":379.6,"w":126.2,"h":12.8},{"id":"stStr","t":"t","p":0,"x":28.1,"y":379.6,"w":118.0,"h":12.8},{"id":"stId","t":"d","p":0,"xs":[315.8,342.3,357.1,371.7,386.5,401.2,422.1,436.3,450.5,464.6,480.5],"y":392.4,"h":13.0},{"id":"stMob","t":"d","p":0,"xs":[25.1,55.7,75.7,95.8,115.8,136,156,176.1,196.1,216.3,236.3],"y":392.4,"h":13.0},{"id":"stHome","t":"d","p":0,"xs":[315.8,342.3,357.1,371.7,386.5,401.2,422.1,436.3,450.5,464.6,480.5],"y":405.4,"h":12.9},{"id":"abName","t":"t","p":0,"x":409.5,"y":431.1,"w":116.8,"h":12.5},{"id":"abAge","t":"t","p":0,"x":339.9,"y":431.1,"w":38.0,"h":12.5},{"id":"abGen","t":"t","p":0,"x":212.9,"y":431.1,"w":90.2,"h":12.5},{"id":"abNat","t":"t","p":0,"x":28.1,"y":431.1,"w":143.0,"h":12.5},{"id":"abRel","t":"t","p":0,"x":339.9,"y":443.6,"w":141.0,"h":15.9},{"id":"abStaff","t":"t","p":0,"x":104,"y":459.3,"w":128,"h":13.5,"ctr":1},{"id":"abEdu","t":"t","p":0,"x":28.1,"y":490.9,"w":227.8,"h":15.3},{"id":"abReg","t":"t","p":0,"x":409.5,"y":506.2,"w":104.8,"h":12.9},{"id":"abCity","t":"t","p":0,"x":339.9,"y":506.2,"w":29.8,"h":12.9},{"id":"abDist","t":"t","p":0,"x":183.5,"y":506.2,"w":126.2,"h":12.9},{"id":"abStr","t":"t","p":0,"x":28.1,"y":506.2,"w":118.0,"h":12.9},{"id":"abId","t":"d","p":0,"xs":[318.7,336.3,348.2,362.8,377.6,392.2,406.5,436.3,450.5,464.6,480.5],"y":519.1,"h":12.8},{"id":"abMob","t":"d","p":0,"xs":[25.1,52.6,73.2,94.3,108.7,127,147,167.2,187.2,208.1,237.4],"y":519.1,"h":12.8},{"id":"abuseOther","t":"l","p":0,"x":352,"w":94,"b":595.5},{"id":"cutDur","t":"m","p":0,"x":213,"y":553,"w":120,"h":49,"lh":11.5,"ctr":1,"L":[[553,238,82],[566,213,120],[578.5,213,120],[591,213,120]]},{"id":"violDate","t":"t","p":0,"x":28.1,"y":603.6,"w":256.8,"h":21.1},{"id":"tool","t":"t","p":0,"x":339.9,"y":603.6,"w":169.0,"h":21.1},{"id":"ways","t":"m","p":0,"x":30,"y":676,"w":522,"h":27,"lh":13.5,"first":null,"L":[[671.5,30,394],[686,30,522],[700.5,30,522]]},{"id":"efforts","t":"m","p":0,"x":30,"y":736,"w":522,"h":40,"lh":18,"L":[[729,30,394],[746.5,30,522],[764.5,30,522]]},{"id":"views","t":"m","p":1,"x":30,"y":74,"w":522,"h":72,"lh":17.8,"L":[[82.5,50,502],[100,52,404],[118.5,50,502],[136,52,500]]},{"id":"cSign","t":"t","p":1,"x":28.1,"y":159.7,"w":492.8,"h":18.3},{"id":"principal","t":"t","p":1,"x":28.1,"y":178,"w":448.2,"h":21.5},{"id":"pSign","t":"t","p":1,"x":28.1,"y":199.5,"w":492.8,"h":22.5},{"id":"male","t":"c","p":0,"x":366.2,"y":210.4},{"id":"female","t":"c","p":0,"x":332.0,"y":210.4},{"id":"liveBoth","t":"c","p":0,"x":544.9,"y":250.6},{"id":"liveOne","t":"c","p":0,"x":544.9,"y":265.5},{"id":"liveMom","t":"c","p":0,"x":444.7,"y":265.5},{"id":"liveDad","t":"c","p":0,"x":413.7,"y":265.5},{"id":"liveRel","t":"c","p":0,"x":541.6,"y":280.3},{"id":"parMarried","t":"c","p":0,"x":326.6,"y":250.6},{"id":"parDiv","t":"c","p":0,"x":326.6,"y":265.5},{"id":"dadDead","t":"c","p":0,"x":326.6,"y":280.3},{"id":"momDead","t":"c","p":0,"x":326.6,"y":295.0},{"id":"bothDead","t":"c","p":0,"x":326.6,"y":309.8},{"id":"custMom","t":"c","p":0,"x":456.7,"y":327.7},{"id":"custDad","t":"c","p":0,"x":373.4,"y":327.7},{"id":"sibV_y","t":"c","p":0,"x":245.1,"y":355.0},{"id":"sibV_n","t":"c","p":0,"x":213.7,"y":355.0},{"id":"sibV_u","t":"c","p":0,"x":192.7,"y":355.0},{"id":"stH_g","t":"c","p":0,"x":492.4,"y":371.5},{"id":"stH_b","t":"c","p":0,"x":455.8,"y":371.5},{"id":"stE_h","t":"c","p":0,"x":260.7,"y":371.5},{"id":"stE_m","t":"c","p":0,"x":214.0,"y":371.5},{"id":"stE_l","t":"c","p":0,"x":157.4,"y":371.5},{"id":"abS_s","t":"c","p":0,"x":263.0,"y":450.7},{"id":"abS_m","t":"c","p":0,"x":227.7,"y":450.7},{"id":"abS_d","t":"c","p":0,"x":184.8,"y":450.7},{"id":"abT_in","t":"c","p":0,"x":490.8,"y":466.6},{"id":"abT_out","t":"c","p":0,"x":410.1,"y":466.6},{"id":"abT_sch","t":"c","p":0,"x":326.0,"y":466.6},{"id":"abH_g","t":"c","p":0,"x":492.4,"y":482.0},{"id":"abH_b","t":"c","p":0,"x":455.8,"y":482.0},{"id":"abE_h","t":"c","p":0,"x":260.7,"y":482.0},{"id":"abE_m","t":"c","p":0,"x":214.0,"y":482.0},{"id":"abE_l","t":"c","p":0,"x":157.4,"y":482.0},{"id":"abM_ok","t":"c","p":0,"x":492.0,"y":498.0},{"id":"abM_no","t":"c","p":0,"x":452.4,"y":498.0},{"id":"abM_u","t":"c","p":0,"x":397.3,"y":498.0},{"id":"tPhys","t":"c","p":0,"x":470.0,"y":539.0},{"id":"tSex","t":"c","p":0,"x":402.8,"y":539.0},{"id":"tPsy","t":"c","p":0,"x":470.0,"y":553.8},{"id":"tNeg","t":"c","p":0,"x":470.0,"y":568.6},{"id":"tCut","t":"c","p":0,"x":426.8,"y":568.6},{"id":"tOth","t":"c","p":0,"x":470.0,"y":583.4},{"id":"upY","t":"c","p":0,"x":199.2,"y":551.0},{"id":"upN","t":"c","p":0,"x":164.2,"y":551.0},{"id":"prevY","t":"c","p":0,"x":484.1,"y":631.9},{"id":"prevN","t":"c","p":0,"x":449.2,"y":631.9},{"id":"prevU","t":"c","p":0,"x":421.4,"y":631.9},{"id":"medY","t":"c","p":0,"x":246.2,"y":631.9},{"id":"medN","t":"c","p":0,"x":211.3,"y":631.9},{"id":"ambY","t":"c","p":0,"x":469.6,"y":647.9},{"id":"ambN","t":"c","p":0,"x":434.6,"y":647.9},{"id":"accY","t":"c","p":0,"x":205.7,"y":647.9},{"id":"accN","t":"c","p":0,"x":170.8,"y":647.9},{"id":"accU","t":"c","p":0,"x":143.0,"y":647.9}];
const PW = 595.32, PH = 841.92, BG = ["/forms/cp-1.jpg", "/forms/cp-2.jpg"], PDF_URL = "/forms/child-protection.pdf";
const PDFLIB = "https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js";
const NODE = "school-forms/cp", CFG = "school-forms/cfg", CAND = "school-forms/cand", CANDC = "school-forms/candc";
const FS = 10, INK = "#0a0a0a";
const LBL = { day: "اليوم", date: "التاريخ", att: "المرفقات", school: "المدرسة", counselor: "الموجه الطلابي", region: "المنطقة", city: "المدينة", schMob: "الهاتف المحمول (المدرسة)", fax: "فاكس المدرسة", email: "البريد الإلكتروني", schPhone: "هاتف المدرسة", ext: "التحويلة", address: "العنوان", teacher: "أقرب معلم",
  stName: "اسم الطالب", dob: "تاريخ الميلاد", nat: "الجنسية", edu: "المستوى التعليمي", bros: "عدد الإخوة", sibs: "هل يوجد إخوة بنفس المدرسة", stReg: "المنطقة (الطالب)", stCity: "المدينة (الطالب)", stDist: "الحي", stStr: "الشارع", stId: "رقم هوية الطالب", stMob: "الهاتف المحمول (ولي الأمر)", stHome: "رقم المنزل",
  abName: "اسم المعنِّف", abAge: "العمر", abGen: "الجنس", abNat: "الجنسية", abRel: "صلة القرابة بالحالة", abStaff: "أحد منسوبي المدرسة (يُذكر)", abEdu: "المستوى التعليمي (المعنِّف)", abReg: "المنطقة (المعنِّف)", abCity: "المدينة (المعنِّف)", abDist: "الحي (المعنِّف)", abStr: "الشارع (المعنِّف)", abId: "رقم هوية المعنِّف", abMob: "الهاتف المحمول (المعنِّف)",
  abuseOther: "نوع الإيذاء — يُذكر", cutDur: "مدة الانقطاع عن التعليم", violDate: "تاريخ العنف", tool: "أداة العنف", ways: "أفضل السبل للوصول إلى الحالة", efforts: "الجهود المبذولة والوضع الراهن", views: "مرئيات الموجه الطلابي", cSign: "التوقيع (الموجه الطلابي)", principal: "اسم مدير المدرسة", pSign: "التوقيع (مدير المدرسة)",
  male: "ذكر", female: "أنثى", liveBoth: "يعيش مع الوالدين", liveOne: "يعيش مع أحد الوالدين", liveMom: "الأم", liveDad: "الأب", liveRel: "يعيش مع الأقارب", parMarried: "الوالدان متزوجان ويعيشان معاً", parDiv: "الوالدان مطلقان", dadDead: "الأب متوفى", momDead: "الأم متوفاة", bothDead: "الوالدان متوفيان", custMom: "الحضانة لدى الأم", custDad: "الحضانة لدى الأب",
  sibV_y: "نعم", sibV_n: "لا", sibV_u: "لا أعلم", stH_g: "جيدة", stH_b: "غير جيدة", stE_h: "مرتفعة", stE_m: "متوسطة", stE_l: "منخفضة", abS_s: "أعزب", abS_m: "متزوج", abS_d: "مطلق", abT_in: "داخل نطاق الأسرة", abT_out: "خارج نطاق الأسرة", abT_sch: "أحد منسوبي المدرسة",
  abH_g: "جيدة", abH_b: "غير جيدة", abE_h: "مرتفعة", abE_m: "متوسطة", abE_l: "منخفضة", abM_ok: "سوي", abM_no: "غير سوي", abM_u: "لا أعلم", tPhys: "عنف جسدي", tSex: "عنف جنسي", tPsy: "عنف نفسي", tNeg: "إهمال", tCut: "انقطاع عن التعليم", tOth: "غير ذلك", upY: "نعم", upN: "لا",
  prevY: "نعم", prevN: "لا", prevU: "لا أعلم", medY: "نعم", medN: "لا", ambY: "نعم", ambN: "لا", accY: "نعم", accN: "لا", accU: "لا أعلم" };
// مجموعات الاختيار الواحد (اختيار مربع يلغي أخواته)
const GRP = [["male", "female"], ["liveBoth", "liveOne", "liveRel"], ["liveMom", "liveDad"], ["parMarried", "parDiv", "dadDead", "momDead", "bothDead"], ["custMom", "custDad"], ["sibV_y", "sibV_n", "sibV_u"], ["stH_g", "stH_b"], ["stE_h", "stE_m", "stE_l"], ["abS_s", "abS_m", "abS_d"], ["abT_in", "abT_out", "abT_sch"], ["abH_g", "abH_b"], ["abE_h", "abE_m", "abE_l"], ["abM_ok", "abM_no", "abM_u"], ["upY", "upN"], ["prevY", "prevN", "prevU"], ["medY", "medN"], ["ambY", "ambN"], ["accY", "accN", "accU"]];
const GOF = {}; GRP.forEach(g => g.forEach(k => { GOF[k] = g; }));
const SCHOOL_KEYS = ["school", "counselor", "region", "city", "schMob", "fax", "email", "schPhone", "ext", "address", "principal"];
const obj = v => v && typeof v === "object" ? v : {};
const arr = v => Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : [];
const latin = s => String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

// ── الخط: Tajawal (نفس خط النموذج الأصلي)
let fontP = null;
function cpFonts() { if (fontP) return fontP; const st = document.createElement("style");
  st.textContent = `@font-face{font-family:CPTaj;font-weight:400;src:url(/fonts/tajawal-400.woff2) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200E,U+2010-2011,U+204F,U+2E41}
@font-face{font-family:CPTaj;font-weight:400;src:url(/fonts/tajawal-latin-400.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}`;
  document.head.appendChild(st); fontP = Promise.all([document.fonts.load("40px CPTaj", "اختبار"), document.fonts.load("40px CPTaj", "Ab12@")]).catch(() => {}); return fontP; }

// ── رسم طبقة البيانات (نفس الدالة للمعاينة على الشاشة ولملف PDF)
const setF = (ctx, fs, s) => { ctx.font = `400 ${fs * s}px CPTaj, Tajawal, "Noto Sans Arabic", sans-serif`; };
function fit(ctx, t, w, s, base = FS, min = 6.5) { let fs = base; setF(ctx, fs, s); while (fs > min && ctx.measureText(t).width > w * s) { fs -= .25; setF(ctx, fs, s); } return fs; }
function wrap(ctx, text, L, s) { // يوزع النص على الأسطر المتاحة (يحترم السطر الجديد)
  const paras = String(text).split(/\n/); const out = []; let li = 0;
  for (const p of paras) { const W = p.split(/\s+/).filter(Boolean); let cur = ""; if (!W.length) { out.push(""); li++; continue; }
    for (const w of W) { const t = cur ? cur + " " + w : w; const lw = (L[Math.min(li, L.length - 1)][2]) * s; if (ctx.measureText(t).width <= lw || !cur) cur = t; else { out.push(cur); li++; cur = w; } }
    out.push(cur); li++; }
  return out; }
export function cpDraw(ctx, p, V, s) {
  ctx.save(); ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.direction = "rtl"; ctx.textBaseline = "alphabetic";
  CP_F.forEach(f => { if (f.p !== p) return; const v = V[f.id];
    if (f.t === "c") { if (!v) return; const x = f.x * s, y = f.y * s; ctx.lineWidth = 1.35 * s; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - 3.1 * s, y + .1 * s); ctx.lineTo(x - .9 * s, y + 2.6 * s); ctx.lineTo(x + 3.7 * s, y - 3.4 * s); ctx.stroke(); return; }
    if (v == null || String(v).trim() === "") return; const t = String(v).trim();
    if (f.t === "t") { const fs = fit(ctx, t, f.w, s); ctx.textAlign = f.ctr ? "center" : "right"; ctx.fillText(t, (f.ctr ? f.x + f.w / 2 : f.x + f.w) * s, (f.y + f.h / 2 + fs * .36) * s); return; }
    if (f.t === "l") { const fs = fit(ctx, t, f.w, s); ctx.textAlign = "right"; ctx.fillText(t, (f.x + f.w) * s, (f.b - 1.6) * s); return; }
    if (f.t === "d") { const ch = latin(t).replace(/\s/g, "").split(""); const n = f.xs.length - 1; setF(ctx, Math.min(FS, f.h * .78), s); ctx.textAlign = "center"; ch.slice(0, n).forEach((c, i) => { ctx.fillText(c, (f.xs[i] + f.xs[i + 1]) / 2 * s, (f.y + f.h / 2 + 3.4) * s); }); return; }
    if (f.t === "m") { const L = f.L; let fs = FS, lines; for (;;) { setF(ctx, fs, s); lines = wrap(ctx, t, L, s); if ((lines.length <= L.length && lines.every((ln, i) => ctx.measureText(ln).width <= L[i][2] * s)) || fs <= 6.5) break; fs -= .25; }
      lines.slice(0, L.length).forEach((ln, i) => { const [b, x, w] = L[i]; ctx.textAlign = f.ctr ? "center" : "right"; ctx.fillText(ln, (f.ctr ? x + w / 2 : x + w) * s, b * s); }); }
  });
  ctx.restore(); }
// منطقة النقر لكل حقل على الصفحة (بالنقاط)
function hit(f) { if (f.t === "c") return [f.x - 5.5, f.y - 5.5, 11, 11]; if (f.t === "t") return [f.x - 1, f.y + .8, f.w + 2, f.h - 1.6]; if (f.t === "d") return [f.xs[0], f.y + .5, f.xs[f.xs.length - 1] - f.xs[0], f.h - 1];
  if (f.t === "l") return [f.x, f.b - 11, f.w, 13]; const xs = f.L.map(l => l[1]), bs = f.L.map(l => l[0]); const x = Math.min(...xs), r = Math.max(...f.L.map(l => l[1] + l[2])); return [x, Math.min(...bs) - 11, r - x, Math.max(...bs) - Math.min(...bs) + 14]; }

// ── إنشاء ملف PDF: الملف الأصلي نفسه + طبقة البيانات
let libP = null;
const loadLib = () => libP || (libP = window.PDFLib ? Promise.resolve(window.PDFLib) : new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = PDFLIB; sc.onload = () => res(window.PDFLib); sc.onerror = () => { libP = null; rej(new Error("تعذّر تحميل مكتبة PDF — تحقق من الاتصال")); }; document.head.appendChild(sc); }));
export async function cpPdf(V, title) { await cpFonts(); const PL = await loadLib(); const src = await (await fetch(PDF_URL)).arrayBuffer(); const doc = await PL.PDFDocument.load(src); const pages = doc.getPages();
  for (let p = 0; p < 2; p++) { const s = 4, c = document.createElement("canvas"); c.width = Math.round(PW * s); c.height = Math.round(PH * s); cpDraw(c.getContext("2d"), p, V, s);
    const img = await doc.embedPng(c.toDataURL("image/png")); const pg = pages[p]; const { width, height } = pg.getSize(); pg.drawImage(img, { x: 0, y: 0, width, height }); }
  try { doc.setTitle(title || "نموذج إبلاغ"); doc.setCreator("بوابة المدرسة"); } catch {}
  return new Blob([await doc.save()], { type: "application/pdf" }); }

// ── صفحة واحدة: صورة النموذج الأصلي + طبقة البيانات + تحرير مباشر بالنقر
function Page({ p, V, set, edit, setEdit, hl }) {
  const box = useRef(null), cv = useRef(null); const [W, setW] = useState(0);
  useEffect(() => { const el = box.current; if (!el) return; const ro = new ResizeObserver(() => setW(el.clientWidth)); ro.observe(el); setW(el.clientWidth); return () => ro.disconnect(); }, []);
  const k = W / PW;
  useEffect(() => { const c = cv.current; if (!c || !W) return; let on = true; cpFonts().then(() => { if (!on) return; const d = Math.min(3, (window.devicePixelRatio || 1) * 1.25); c.width = Math.round(W * d); c.height = Math.round(W * PH / PW * d); const ctx = c.getContext("2d"); ctx.clearRect(0, 0, c.width, c.height); cpDraw(ctx, p, V, k * d); }); return () => { on = false; }; }, [V, W, p]);
  const F = CP_F.filter(f => f.p === p); const ed = edit && edit.p === p ? F.find(f => f.id === edit.id) : null;
  return <div ref={box} style={{ position: "relative", width: "100%", aspectRatio: `${PW}/${PH}`, background: "#fff", boxShadow: "0 18px 40px -22px rgba(15,23,42,.55)", borderRadius: 4, overflow: "hidden", userSelect: "none" }}>
    <img src={BG[p]} alt="" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    <canvas ref={cv} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
    {W > 0 && F.map((f, i) => { const [x, y, w, h] = hit(f); const empty = f.t !== "c" && !String(V[f.id] || "").trim(); const on = ed && ed.id === f.id;
      return <button key={f.id + i} type="button" title={LBL[f.id] || f.id} onClick={e => { e.stopPropagation(); if (f.t === "c") set(f.id, !V[f.id]); else setEdit({ id: f.id, p }); }}
        style={{ position: "absolute", left: x * k, top: y * k, width: w * k, height: h * k, padding: 0, margin: 0, border: on ? "1.5px solid #c9a227" : "none", borderRadius: 2, cursor: "pointer",
          background: on ? "rgba(201,162,39,.12)" : hl && empty ? "rgba(250,204,21,.16)" : "transparent", outline: "none" }} className="cp-hit" />; })}
    {ed && <Pop f={ed} k={k} v={V[ed.id] || ""} set={v => set(ed.id, v)} close={() => setEdit(null)} />}
  </div>; }
function Pop({ f, k, v, set, close }) { const [x, y, w, h] = hit(f); const ref = useRef(null); const m = f.t === "m"; const d = f.t === "d";
  useEffect(() => { const el = ref.current; if (el) { el.focus(); try { el.select(); } catch {} } }, [f.id]);
  const left = Math.max(4, Math.min(x * k, PW * k - Math.max(w * k, 190) - 4)); const width = Math.max(w * k, m ? 290 : 190);
  return <div style={{ position: "absolute", left, top: Math.max(2, y * k - 24), width, zIndex: 5, filter: "drop-shadow(0 10px 18px rgba(15,23,42,.35))" }} onClick={e => e.stopPropagation()}>
    <div style={{ background: "#0f2847", color: "#f5d77a", fontSize: 11.5, fontWeight: 800, padding: "3px 8px", borderRadius: "8px 8px 0 0", display: "flex", justifyContent: "space-between", fontFamily: "CPTaj,Tajawal,sans-serif" }}><span>{LBL[f.id] || f.id}</span><span style={{ cursor: "pointer" }} onClick={close}>✓ تم</span></div>
    {m ? <textarea ref={ref} dir="rtl" value={v} rows={f.L.length + 1} onChange={e => set(e.target.value)} onKeyDown={e => { if (e.key === "Escape") close(); }}
        style={{ width: "100%", boxSizing: "border-box", font: "15px CPTaj,Tajawal,sans-serif", padding: "6px 8px", border: "2px solid #c9a227", borderTop: "none", borderRadius: "0 0 8px 8px", resize: "vertical", lineHeight: 1.7 }} />
      : <input ref={ref} dir={d || f.id === "email" ? "ltr" : "rtl"} inputMode={d ? "numeric" : undefined} maxLength={d ? f.xs.length - 1 : undefined} value={v} onChange={e => set(d ? latin(e.target.value).replace(/[^\d]/g, "") : e.target.value)} onKeyDown={e => { if (e.key === "Enter" || e.key === "Escape") close(); }}
        style={{ width: "100%", boxSizing: "border-box", font: `15px CPTaj,Tajawal,sans-serif`, padding: "6px 8px", border: "2px solid #c9a227", borderTop: "none", borderRadius: "0 0 8px 8px", letterSpacing: d ? 3 : 0 }} />}
  </div>; }

// ── تعبئة تلقائية من بيانات المدرسة
async function autoFill(api, stu, base) {
  const V = { ...base }; const sid = String(stu.id || ""), nh = latin(stu.nh || "").replace(/\D/g, "");
  const [X, leg, defy] = await Promise.all([api.att(sid, stu.ck).catch(() => null), api.legacy().catch(() => []), api.defyDays().catch(() => new Set())]);
  const lg = leg.find(x => nh && latin(x.nationalId).replace(/\D/g, "") === nh) || leg.find(x => x.name && x.name.trim() === String(stu.name).trim()) || {};
  Object.assign(V, { stName: stu.name || "", stId: nh || latin(lg.nationalId || "").replace(/\D/g, ""), edu: (api.edu ? api.edu(stu.ck) : api.cls(stu.ck)) || "", male: true, female: false });
  const ph = latin(lg.parentPhone || "").replace(/\D/g, "").replace(/^966/, "0"); if (ph) V.stMob = ph.length === 9 && ph[0] === "5" ? "0" + ph : ph;
  if (!V.nat && /^1/.test(V.stId || "")) V.nat = "سعودي";
  if (!V.stReg) V.stReg = V.region || ""; if (!V.stCity) V.stCity = V.city || "";
  V.tCut = true;
  if (X) { const E = new Set(arr(X.absED)); const U = arr(X.absD).filter(k => !E.has(k)).sort(); const late = arr(X.lateL).length; const df = U.filter(k => defy.has(k)).length;
    const hj = k => api.hijri(api.date(k));
    if (U.length) { V.cutDur = `${ar(U.length)} ${U.length > 10 ? "يوماً" : U.length > 2 ? "أيام" : "يوم"} بدون عذر\nمن ${hj(U[0])}\nإلى ${hj(U[U.length - 1])}`;
      V.efforts = `تمت متابعة غياب الطالب يومياً، وبلغ غيابه بدون عذر (${ar(U.length)}) ${U.length > 10 ? "يوماً" : "أيام"}${late ? ` وتأخره (${ar(late)}) مرة` : ""}، وتم التواصل مع ولي الأمر عبر بوابة المدرسة والإشعارات والرسائل${df ? `، وتنبيهه مسبقاً بأهمية الحضور وغاب الطالب رغم التنبيه (${ar(df)}) ${df > 2 && df < 11 ? "أيام" : "يوماً"}` : ""}، ومحاولة استدعائه لمعالجة الغياب دون تجاوب من الأسرة، ولا يزال الطالب مستمراً في الغياب.`; }
    V._abs = { u: U.length, late, df, from: U[0] || "", to: U[U.length - 1] || "" }; }
  V._sid = sid; V._ck = stu.ck || ""; return V; }
function todayVals(api) { const d = new Date(); return { day: api.day(d), date: api.hijri(d), att: "بيان بغياب الطالب، ما يثبت التواصل مع ولي الأمر" }; }

// ── اختيار الطالب: قائمة الفصول أو كتابة أول حرف من الاسم أو رقم الهوية
function StuPick({ R, cls, onPick }) { const [q, setQ] = useState(""); const [ck, setCk] = useState(""); const [open, setOpen] = useState(false);
  const cks = useMemo(() => [...new Set(R.map(s => s.ck))].sort((a, b) => a.localeCompare(b, "en", { numeric: true })), [R]);
  const qq = latin(q).trim(); const L = useMemo(() => R.filter(s => (!ck || s.ck === ck) && (!qq || String(s.name).includes(qq) || String(s.name).split(/\s+/).some(w => w.startsWith(qq)) || latin(s.nh || "").startsWith(qq))).slice(0, 60), [R, ck, qq]);
  return <div style={{ position: "relative", display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
    <select value={ck} onChange={e => { setCk(e.target.value); setOpen(true); }} style={IS}><option value="">كل الفصول</option>{cks.map(c => <option key={c} value={c}>{cls(c)}</option>)}</select>
    <input value={q} onChange={e => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} placeholder="🔎 اكتب اسم الطالب أو رقم هويته…" style={{ ...IS, flex: 1, minWidth: 200 }} />
    {open && (q || ck) && <div style={{ position: "absolute", top: "100%", insetInline: 0, zIndex: 20, marginTop: 4, background: "#fff", borderRadius: 12, boxShadow: "0 16px 30px -12px rgba(15,23,42,.4)", border: "1px solid #e2e8f0", maxHeight: 300, overflow: "auto" }}>
      {L.length ? L.map(s => <button key={s.ck + s.id} type="button" onClick={() => { onPick(s); setOpen(false); setQ(""); }} style={{ all: "unset", cursor: "pointer", display: "flex", justifyContent: "space-between", gap: 8, width: "calc(100% - 24px)", padding: "8px 12px", borderBottom: "1px solid #f1f5f9", fontSize: 14, fontWeight: 700 }}>
        <span>{s.name}</span><small style={{ color: "#64748b", whiteSpace: "nowrap" }}>{cls(s.ck)}{s.nh ? ` • ${s.nh}` : ""}</small></button>) : <div style={{ padding: 12, color: "#94a3b8", fontWeight: 700 }}>لا نتائج</div>}
      <button type="button" onClick={() => setOpen(false)} style={{ all: "unset", cursor: "pointer", display: "block", textAlign: "center", padding: 6, color: "#64748b", fontSize: 12, width: "100%" }}>إغلاق</button></div>}
  </div>; }
const IS = { padding: "9px 12px", borderRadius: 12, border: "1.5px solid #cbd5e1", fontFamily: "inherit", fontSize: 14, fontWeight: 700, background: "#fff" };
const BT = (bg, c = "#fff") => ({ border: "none", borderRadius: 12, padding: "9px 14px", fontFamily: "inherit", fontWeight: 900, fontSize: 13.5, cursor: "pointer", background: bg, color: c, display: "inline-flex", alignItems: "center", gap: 6 });

// ── محرر نموذج حماية الطفل
export function CpForm({ api, me, init, onBack, stu }) {
  const [V, setV] = useState(() => init ? { ...init.v } : todayVals(api)); const [id, setId] = useState(init ? init.id : ""); const [edit, setEdit] = useState(null); const [R, setR] = useState([]);
  const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [hl, setHl] = useState(true); const [dirty, setDirty] = useState(false);
  const Vref = useRef(V); Vref.current = V;
  const set = (k, v) => { setDirty(true); setV(o => { const n = { ...o, [k]: v }; if (v === true && GOF[k]) GOF[k].forEach(x => { if (x !== k) n[x] = false; }); if (k === "liveMom" || k === "liveDad") { if (v) { n.liveOne = true; n.liveBoth = false; n.liveRel = false; } } return n; }); };
  useEffect(() => { cpFonts(); api.roster().then(setR).catch(() => {});
    if (!init) (async () => { const cfg = obj(await api.get(CFG).catch(() => null)); let cn = cfg.counselor || ""; if (!cn) { try { const S = await api.staffX(); const c = arr(S && S.adm).concat(arr(S && S.tch)).find(x => /موجه|مرشد/.test(x.j || "")); if (c) cn = c.n; } catch {} }
      setV(o => ({ ...o, school: o.school || cfg.school || api.SP.name || "", region: o.region || cfg.region || (String(api.SP.gov || "").split("/")[0]) || "", city: o.city || cfg.city || api.SP.city || "", principal: o.principal || cfg.principal || api.SP.principal || "", counselor: o.counselor || cn,
        ...Object.fromEntries(["schMob", "fax", "email", "schPhone", "ext", "address"].filter(k => cfg[k] && !o[k]).map(k => [k, cfg[k]])) }));
      if (stu) setTimeout(() => pick(stu), 50); })(); }, []);
  const pick = async s => { setBusy("fill"); setMsg(""); try { const n = await autoFill(api, s, Vref.current); setV(o => ({ ...o, ...n })); setDirty(true); setMsg(`✅ عُبّئت بيانات «${s.name}» تلقائياً${n._abs ? ` — غياب بدون عذر ${ar(n._abs.u)}${n._abs.df ? `، منها ${ar(n._abs.df)} رغم التنبيه` : ""}` : ""}. راجع الحقول المظللة وأكمل الباقي بالنقر عليها.`); } catch (e) { setMsg("⚠️ تعذّر جلب بعض البيانات — أكملها يدوياً"); } setBusy(""); };
  const fname = () => `نموذج_إبلاغ_حماية_${String(V.stName || "طالب").trim().replace(/\s+/g, "_")}.pdf`;
  const save = async () => { setBusy("save"); const nid = id || "f" + Date.now(); const clean = Object.fromEntries(Object.entries(V).filter(([k, v]) => v !== "" && v !== false && v != null));
    const ok = await api.put(`${NODE}/${nid}`, { v: clean, at: Date.now(), by: me && me.name || "", name: V.stName || "", ck: V._ck || "", sid: V._sid || "" });
    const cfg = Object.fromEntries(SCHOOL_KEYS.filter(k => V[k]).map(k => [k, V[k]])); api.patch(Object.fromEntries(Object.entries(cfg).map(([k, v]) => [`${CFG}/${k}`, v]))).catch(() => {});
    if (ok !== false && V._sid) api.put(`${CAND}/${V._sid}`, { st: "acc", fid: nid, by: me && me.name || "", at: Date.now(), name: V.stName || "", ck: V._ck || "" }).catch(() => {});
    setBusy(""); if (ok !== false) { setId(nid); setDirty(false); setMsg("💾 حُفظ النموذج في الموقع — تجده في «النماذج المحفوظة» بنفس البيانات"); } else setMsg("⚠️ تعذّر الحفظ — تحقق من الاتصال"); };
  const pdf = async () => { setEdit(null); setBusy("pdf"); try { return await cpPdf(V, "نموذج إبلاغ — " + (V.stName || "")); } catch (e) { setMsg("⚠️ " + (e.message || "تعذّر إنشاء الملف")); return null; } finally { setBusy(""); } };
  const download = async () => { const b = await pdf(); if (!b) return; const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = fname(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); setMsg("⬇️ حُفظ الملف في جهازك بصيغة PDF مطابقة للنموذج الأصلي"); };
  const share = async () => { const b = await pdf(); if (!b) return; const f = new File([b], fname(), { type: "application/pdf" }); const txt = `نموذج إبلاغ (حماية الطفل) — ${V.stName || ""}\n${V.school || ""}`;
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: "نموذج إبلاغ", text: txt }); setMsg("📤 تم فتح المشاركة — اختر واتساب"); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = fname(); document.body.appendChild(a); a.click(); a.remove(); window.open("https://wa.me/?text=" + encodeURIComponent(txt + "\n(الملف مرفق)"), "_blank"); setMsg("📎 حُفظ الملف في جهازك وفُتح واتساب — أرفق الملف في المحادثة"); };
  const print = async () => { const b = await pdf(); if (!b) return; const u = URL.createObjectURL(b); const fr = document.createElement("iframe"); fr.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0"; fr.src = u; document.body.appendChild(fr);
    fr.onload = () => { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch { window.open(u, "_blank"); } setTimeout(() => fr.remove(), 120000); }; };
  const mail = () => { window.location.href = `mailto:1919@hrsd.gov.sa?subject=${encodeURIComponent("نموذج إبلاغ — " + (V.school || "") + " — " + (V.stName || ""))}&body=${encodeURIComponent("السلام عليكم ورحمة الله وبركاته\nمرفق نموذج إبلاغ عن حالة غياب بدون عذر للطالب: " + (V.stName || "") + "\nمع المرفقات المؤيدة.\n" + (V.school || ""))}`; };
  const reset = () => { if (dirty && !window.confirm("بدء نموذج جديد؟ ستفقد التعديلات غير المحفوظة.")) return; setId(""); setV({ ...todayVals(api), ...Object.fromEntries(SCHOOL_KEYS.filter(k => V[k]).map(k => [k, V[k]])) }); setDirty(false); setMsg(""); };
  const filled = CP_F.filter(f => f.t !== "c" && String(V[f.id] || "").trim()).length, total = new Set(CP_F.filter(f => f.t !== "c").map(f => f.id)).size;
  return <div dir="rtl" style={{ display: "grid", gap: 12, fontFamily: "Tajawal,'Noto Sans Arabic',sans-serif" }} onClick={() => edit && setEdit(null)}>
    <style>{`.cp-hit:hover{background:rgba(37,99,235,.10)!important;box-shadow:inset 0 0 0 1px rgba(37,99,235,.35)}`}</style>
    <div style={{ borderRadius: 20, padding: "14px 16px", background: "linear-gradient(135deg,#0f2847,#14365f)", color: "#fff", display: "grid", gap: 10 }} onClick={e => e.stopPropagation()}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>{onBack && <button type="button" onClick={onBack} style={BT("rgba(255,255,255,.12)")}>→ النماذج</button>}
        <div style={{ flex: 1, minWidth: 200 }}><div style={{ fontSize: 12, color: "#f5d77a", fontWeight: 800 }}>الموارد البشرية والتنمية الاجتماعية — مركز بلاغات العنف الأسري ١٩١٩</div><b style={{ fontSize: 18 }}>نموذج إبلاغ (حماية الطفل) — حالات الغياب بدون عذر</b></div>
        <span style={{ fontSize: 12.5, fontWeight: 800, background: "rgba(201,162,39,.2)", border: "1px solid #c9a227", borderRadius: 999, padding: "3px 10px" }}>معبّأ {ar(filled)} من {ar(total)} حقلاً{dirty ? " • غير محفوظ" : id ? " • محفوظ ✓" : ""}</span></div>
      <div style={{ background: "#fff", borderRadius: 14, padding: 8, color: "#0f172a" }}><StuPick R={R} cls={api.cls} onPick={pick} /></div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button type="button" disabled={!!busy} onClick={save} style={BT("linear-gradient(135deg,#c9a227,#a8851a)", "#0f2847")}>{busy === "save" ? "⏳" : "💾"} حفظ في الموقع</button>
        <button type="button" disabled={!!busy} onClick={download} style={BT("#16a34a")}>{busy === "pdf" ? "⏳" : "⬇️"} حفظ PDF في الجهاز</button>
        <button type="button" disabled={!!busy} onClick={share} style={BT("#25D366")}>🟢 مشاركة واتساب</button>
        <button type="button" disabled={!!busy} onClick={print} style={BT("#334155")}>🖨️ طباعة</button>
        <button type="button" onClick={mail} style={BT("#1d4ed8")}>📧 بريد ١٩١٩</button>
        <button type="button" onClick={() => setHl(!hl)} style={BT("rgba(255,255,255,.12)")}>{hl ? "🟨 إخفاء تظليل الفراغات" : "🟨 تظليل الفراغات"}</button>
        <button type="button" onClick={reset} style={BT("rgba(255,255,255,.12)")}>＋ نموذج جديد</button></div>
      {(msg || busy === "fill") && <div style={{ fontSize: 13, fontWeight: 800, color: "#fde68a" }}>{busy === "fill" ? "⏳ جارٍ جلب بيانات الطالب وغيابه…" : msg}</div>}
    </div>
    <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>👆 انقر على أي فراغ في النموذج لكتابته، وانقر على المربعات لوضع علامة ✓. ما تراه هنا هو نفسه ما يُطبع ويُرسل.</div>
    <div style={{ display: "grid", gap: 18, maxWidth: 860, width: "100%", margin: "0 auto" }}>{[0, 1].map(p => <Page key={p} p={p} V={V} set={set} edit={edit} setEdit={setEdit} hl={hl} />)}</div>
  </div>; }

// ── قسم النماذج: النماذج المتاحة + النماذج المحفوظة
export function FormsHub({ api, me }) {
  const [view, setView] = useState(null); const [L, setL] = useState(null); const [q, setQ] = useState("");
  const load = () => api.get(NODE).then(v => setL(Object.entries(obj(v)).map(([id, x]) => ({ id, ...obj(x) })).filter(x => x.v).sort((a, b) => (b.at || 0) - (a.at || 0)))).catch(() => setL([]));
  useEffect(() => { if (!view) load(); }, [view]);
  if (view) return <CpForm key={view.id || (view.stu ? "s" + view.stu.id : "new")} api={api} me={me} init={view.id ? view : null} stu={view.stu} onBack={() => setView(null)} />;
  const del = async x => { if (!window.confirm(`حذف نموذج «${x.name || "بدون اسم"}» نهائياً؟`)) return; await api.put(`${NODE}/${x.id}`, null); load(); };
  const LL = (L || []).filter(x => !q || String(x.name || "").includes(q));
  return <div dir="rtl" style={{ display: "grid", gap: 14, fontFamily: "Tajawal,'Noto Sans Arabic',sans-serif" }}>
    <div style={{ borderRadius: 22, padding: "16px 18px", background: "radial-gradient(500px 160px at 0% -30%,rgba(201,162,39,.35),transparent 60%),linear-gradient(135deg,#0f2847,#14365f)", color: "#fff" }}>
      <div style={{ fontSize: 12.5, color: "#f5d77a", fontWeight: 800 }}>تعبئة إلكترونية بنفس شكل النموذج الرسمي</div><b style={{ fontSize: 22 }}>📄 النماذج</b></div>
    {api.allAbs && <CpCand api={api} me={me} forms={L || []} open={x => setView(x)} />}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 12 }}>
      <button type="button" onClick={() => setView({})} style={{ all: "unset", cursor: "pointer", borderRadius: 20, background: "#fff", border: "2px solid #e2e8f0", boxShadow: "0 14px 28px -22px #0f2847", overflow: "hidden", display: "grid" }}>
        <div style={{ height: 150, background: `url(${BG[0]}) top center/cover`, borderBottom: "3px solid #c9a227" }} />
        <div style={{ padding: "10px 14px", display: "grid", gap: 4 }}><b style={{ fontSize: 15.5, color: "#0f2847" }}>نموذج إبلاغ — حماية الطفل</b><span style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, lineHeight: 1.7 }}>للرفع بحالات الغياب المتكرر بدون عذر وعدم تعاون الأسرة — الموارد البشرية والتنمية الاجتماعية (١٩١٩)</span>
          <span style={{ ...BT("#0f2847"), justifySelf: "start", marginTop: 4 }}>＋ تعبئة نموذج جديد</span></div></button>
    </div>
    <div style={{ borderRadius: 20, background: "#fff", border: "1px solid #e2e8f0", padding: 14, display: "grid", gap: 10 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ fontSize: 16, color: "#0f2847" }}>🗂️ النماذج المحفوظة</b><span style={{ flex: 1 }} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث باسم الطالب" style={{ ...IS, minWidth: 180 }} /></div>
      {L == null ? <div style={{ color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ التحميل…</div> : !LL.length ? <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد نماذج محفوظة بعد</div>
        : LL.map(x => <div key={x.id} style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", padding: "10px 12px", borderRadius: 14, background: "#f8fafc", border: "1px solid #eef2f6" }}>
          <span style={{ fontSize: 22 }}>📄</span><div style={{ flex: 1, minWidth: 160 }}><b style={{ fontSize: 14.5 }}>{x.name || "بدون اسم"}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{x.ck ? api.cls(x.ck) + " • " : ""}{x.at ? api.hijri(new Date(x.at)) : ""}{x.by ? ` • ${x.by}` : ""}</div></div>
          <button type="button" onClick={() => setView(x)} style={BT("#0f2847")}>فتح وتعديل</button><button type="button" onClick={() => del(x)} style={BT("#fee2e2", "#b91c1c")}>حذف</button></div>)}
    </div></div>; }


// ── 🛡️ المرشحون لنموذج حماية الطفل: كل طالب بلغ غيابه بدون عذر الحدّ (١٠ أيام افتراضياً) يُعرض للإدارة والإرشاد
//    القرار: قبول ← يُفتح النموذج معبّأً من واقع الطالب • استبعاد مع السبب • إرجاع للمراجعة
export function CpCand({ api, me, forms, open }) {
  const [L, setL] = useState(null); const [D, setD] = useState({}); const [th, setTh] = useState(10); const [tab, setTab] = useState("pend"); const [err, setErr] = useState("");
  const load = async () => { setErr(""); try { const [A, d, c] = await Promise.all([api.allAbs(), api.get(CAND).catch(() => null), api.get(CFG).catch(() => null)]); const t = +(obj(c).candTh) || 10; setTh(t); setD(obj(d)); setL(arr(A)); } catch { setErr("⚠️ تعذّر حساب الغياب"); setL([]); } };
  useEffect(() => { load(); }, []);
  const hj = k => { try { return api.hijri(api.date(k)); } catch { return k; } };
  const C = (L || []).filter(x => x.u >= th).sort((a, b) => b.u - a.u);
  // الاعتماد مزدوج: الإدارة (المدير/الوكيل) + الإرشاد (الموجه الطلابي) — بعد اكتمالهما يُشعَر ولي الأمر بخطاب التحويل
  const slot = me && me.role === "counselor" ? "csl" : "adm"; const SL = { adm: "🏛️ الإدارة", csl: "🧭 الإرشاد" };
  const stOf = x => { const d = obj(D[x.sid]); return d.st === "rej" ? "rej" : d.st === "acc" ? "acc" : "pend"; }; const G = { pend: C.filter(x => stOf(x) === "pend"), acc: C.filter(x => stOf(x) === "acc"), rej: C.filter(x => stOf(x) === "rej") };
  useEffect(() => { if (L) api.put(CANDC, { n: G.pend.length, at: Date.now(), th }).catch(() => {}); }, [L, D, th]);
  const save = async (x, v) => { await api.put(`${CAND}/${x.sid}`, v); setD(o => { const n = { ...o }; if (v) n[x.sid] = v; else delete n[x.sid]; return n; }); };
  const decide = (x, st, extra = {}) => save(x, st === "pend" ? null : { ...obj(D[x.sid]), st, by: me && me.name || "الإدارة", at: Date.now(), u: x.u, name: x.name, ck: x.ck, ...extra });
  const rej = x => { const r = window.prompt(`سبب استبعاد «${x.name}» من نموذج حماية الطفل:`, "الغياب بعذر لم يُرصد / حالة متابعة لدى الإرشاد"); if (r == null) return; decide(x, "rej", { rn: r.trim(), rejBy: SL[slot] }); };
  const acc = async x => { const d = obj(D[x.sid]); const mine = { by: me && me.name || (slot === "csl" ? "الموجه الطلابي" : "الإدارة"), at: Date.now() };
    const v = { ...d, [slot]: mine, u: x.u, first: x.first, last: x.last, name: x.name, ck: x.ck, by: mine.by, at: mine.at }; const both = v.adm && v.csl; v.st = both ? "acc" : "part"; if (both) v.accAt = Date.now();
    await save(x, v);
    if (both && api.push) api.push({ to: { uids: ["s_" + x.sid] }, title: "🚨 إشعار رسمي عاجل من المدرسة", body: `بلغ غياب ابنكم بدون عذر ${x.u} يوماً، واعتُمد تحويل حالته إلى الجهات المختصة (حماية الطفل) — افتح البوابة للاطلاع على الخطاب`, url: "/", tag: "cp-" + x.sid });
    if (both) open({ stu: { id: x.sid, name: x.name, ck: x.ck, nh: x.nh } }); else alert(`✅ سُجّل اعتماد ${SL[slot]} — بانتظار اعتماد ${SL[slot === "adm" ? "csl" : "adm"]} لإشعار ولي الأمر بخطاب التحويل`); };
  const formOf = x => { const fid = obj(D[x.sid]).fid; return (fid && forms.find(f => f.id === fid)) || forms.find(f => String(f.sid) === String(x.sid)); };
  const setTh2 = async v => { setTh(v); api.patch({ [`${CFG}/candTh`]: v }).catch(() => {}); };
  const T = [["pend", "⏳ بانتظار القرار", "#b45309"], ["acc", "✅ مقبولون للنموذج", "#15803d"], ["rej", "✖ مستبعدون", "#64748b"]];
  return <div style={{ borderRadius: 22, background: "#fff", border: "2px solid #fecaca", boxShadow: "0 16px 30px -24px #7f1d1d", overflow: "hidden" }}>
    <div style={{ padding: "14px 16px", background: "linear-gradient(135deg,#7f1d1d,#b91c1c)", color: "#fff", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontSize: 30 }}>🛡️</span><div style={{ flex: 1, minWidth: 220 }}><b style={{ fontSize: 17 }}>طلاب بلغوا حدّ الغياب بدون عذر — للعرض على الإدارة والإرشاد</b>
        <div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9 }}>كل طالب بلغ غيابه بدون عذر {ar(th)} أيام فأكثر يظهر هنا تلقائياً. بعد اعتماد الإدارة والإرشاد معاً يُفتح نموذج حماية الطفل معبّأً من واقعه، ويُشعَر ولي الأمر بخطاب التحويل الرسمي</div></div>
      <label style={{ fontSize: 12.5, fontWeight: 800, display: "flex", gap: 6, alignItems: "center" }}>الحد<select value={th} onChange={e => setTh2(+e.target.value)} style={{ ...IS, padding: "4px 8px", fontSize: 13 }}>{[5, 10, 15, 20].map(n => <option key={n} value={n}>{ar(n)} أيام</option>)}</select></label></div>
    <div style={{ display: "flex", gap: 6, padding: "10px 12px", borderBottom: "1px solid #fee2e2", flexWrap: "wrap" }}>{T.map(([k, l, c]) => <button key={k} type="button" onClick={() => setTab(k)} style={{ ...BT(tab === k ? c : "#f8fafc", tab === k ? "#fff" : c), border: `1.5px solid ${tab === k ? c : "#e2e8f0"}` }}>{l} ({ar(G[k].length)})</button>)}
      <button type="button" onClick={() => { setL(null); load(); }} style={{ ...BT("#f8fafc", "#0f2847"), border: "1.5px solid #e2e8f0", marginRight: "auto" }}>🔄 تحديث</button></div>
    <div style={{ padding: 12, display: "grid", gap: 8 }}>
      {L == null ? <div style={{ color: "#94a3b8", fontWeight: 800, padding: 10 }}>⏳ جارٍ حساب غياب الطلاب منذ بداية العام…</div> : err ? <div style={{ color: "#b91c1c", fontWeight: 800 }}>{err}</div>
        : !G[tab].length ? <div style={{ color: tab === "pend" ? "#15803d" : "#94a3b8", fontWeight: 800, padding: 10, textAlign: "center" }}>{tab === "pend" ? "🌟 لا يوجد طالب بانتظار القرار" : "لا يوجد"}</div>
        : G[tab].map(x => { const d = obj(D[x.sid]); const f = formOf(x); return <div key={x.sid} style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", padding: "10px 12px", borderRadius: 14, background: tab === "pend" ? "#fff7f7" : "#f8fafc", border: `1px solid ${tab === "pend" ? "#fecaca" : "#eef2f6"}` }}>
          <div style={{ width: 54, height: 54, borderRadius: 16, background: x.u >= 20 ? "#7f1d1d" : x.u >= 15 ? "#b91c1c" : "#dc2626", color: "#fff", display: "grid", placeItems: "center", flex: "none", lineHeight: 1.1, textAlign: "center" }}><b style={{ fontSize: 20 }}>{ar(x.u)}</b><small style={{ fontSize: 10, fontWeight: 800 }}>يوماً</small></div>
          <div style={{ flex: 1, minWidth: 180 }}><b style={{ fontSize: 15 }}>{x.name}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{api.cls(x.ck)}{x.first ? ` • من ${hj(x.first)} إلى ${hj(x.last)}` : ""}</div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 4 }}>{["adm", "csl"].map(k => <span key={k} style={{ fontSize: 11.5, fontWeight: 900, borderRadius: 999, padding: "2px 9px", background: d[k] ? "#dcfce7" : "#fef3c7", color: d[k] ? "#15803d" : "#b45309" }}>{SL[k]}: {d[k] ? `✓ ${d[k].by}` : "⏳ بانتظار الاعتماد"}</span>)}
              {d.st === "acc" && <span style={{ fontSize: 11.5, fontWeight: 900, borderRadius: 999, padding: "2px 9px", background: d.gack ? "#dcfce7" : "#fee2e2", color: d.gack ? "#15803d" : "#b91c1c" }}>👪 {d.gack ? `اطّلع ولي الأمر على الخطاب ${api.hijri(new Date(d.gack.at))}` : "لم يطّلع ولي الأمر على الخطاب بعد"}</span>}
              {d.st === "acc" && <span style={{ fontSize: 11.5, fontWeight: 900, borderRadius: 999, padding: "2px 9px", background: f ? "#e0f2fe" : "#f1f5f9", color: f ? "#0369a1" : "#64748b" }}>{f ? "📄 النموذج محفوظ" : "📄 لم يُحفظ النموذج بعد"}</span>}
              {d.st === "rej" && <span style={{ fontSize: 11.5, fontWeight: 900, color: "#64748b" }}>✖ استبعده {d.by}{d.rejBy ? ` (${d.rejBy})` : ""}{d.rn ? ` — ${d.rn}` : ""}</span>}</div></div>
          {tab === "pend" && <>{obj(d[slot]).at ? <span style={{ ...BT("#f0fdf4", "#15803d"), cursor: "default" }}>✓ اعتمدتَ</span> : <button type="button" onClick={() => acc(x)} style={BT("#15803d")}>✅ اعتماد {SL[slot]}</button>}<button type="button" onClick={() => rej(x)} style={BT("#fee2e2", "#b91c1c")}>✖ استبعاد</button></>}
          {tab === "acc" && <><button type="button" onClick={() => f ? open(f) : open({ stu: { id: x.sid, name: x.name, ck: x.ck, nh: x.nh } })} style={BT("#0f2847")}>{f ? "📄 فتح النموذج" : "📝 تعبئة النموذج"}</button><button type="button" onClick={() => decide(x, "pend")} style={BT("#f1f5f9", "#475569")}>↩ إرجاع للمراجعة</button></>}
          {tab === "rej" && <button type="button" onClick={() => decide(x, "pend")} style={BT("#f1f5f9", "#475569")}>↩ إرجاع للمراجعة</button>}
        </div>; })}
    </div></div>;
}
