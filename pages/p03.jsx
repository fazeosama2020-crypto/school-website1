// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { AnnAckBox, AnnAckPick, AnnAckGuardian, annAckApi, ANN_HTML_CSS, AnnAudience, AnnDateLine, AnnT, AnnViews, CD_ACK, CD_ARCH, CD_CFG, CD_CSS, CD_G, CD_GM, CD_NODE, CD_PRIO, CR_CFG, CR_CSS, CR_NODE, CR_PG, CR_PN, CR_PROG, CR_READ, CR_SEEN, CR_SIG, CR_SZ, CVW_CSS, CV_ALERT_CSS, CV_CFG, CV_COMP, CV_CSS, CV_EVAL, CV_IMG, CV_MSG, CV_PLAN, CV_SEED, CV_SIG, CV_VN, CdCard, CircSignBox, DB, DC_CLS, DC_IMG, DC_NODE, DC_STU, DG_CSS, DG_LV, DG_MAX, DG_NODE, DG_PCSS, DG_SUB, DU_OFF_H, DcRow, DgDist, DgGrowthClass, DgHeat, DgHero, DgItemsImport, DgItemsView, DgRing, EVAL_CATEGORIES, EVAL_LEVELS, GuardianTT, HFX_CFG, HFX_SCHOOL, HfxSigPad, IN_CSS, InBar, InPer, LEVELS, LIC_NODE, LOGO_URL, MA_CSS, MA_LV, MA_META, MA_ROSTER, MOE_LOGO, OB_ITEMS, OB_LV, OB_SHORT, ObsEval, ObsInd, PT_CSS, PT_PREP, PT_ROLES, PT_STAFF, PublicComments, RD_WAIT, SCHOOL_LOGO, SECTIONS, SP, StudentEvalCard, TT_CFG, TT_DEF_TIMES, TT_NODE, TT_ORD, TT_PDF, TT_SAMPLE, VsSigCfg, annFit, annGToHijri, asmHij, asmK, cdAdd, cdCardS, cdE, cdPrintDoc, cdTag, cdWk, crGetPage, crIsLazy, crMine, crSan, crStaff, cvAmbig, cvAt, cvChime, cvCls, cvFixRow, cvFuzzy, cvHij, cvLink, cvLoad, cvMatch, cvMt, cvNorm, cvPatch, cvQuickHtml, cvStatus, cvTeacherHtml, cvTeachers, cvTm, cvTok, cvTotal, cvwFmt, cx, dcCat, dcLbl, dcQGet, dgF, dgHas, dgHeatC, dgHm, dgIApi, dgLoad, dgLv, dgMatch, dgPostOn, dgPrintCards, dgSaveRow, dgStat, dgTeachers, dgTot, dgWeak, fbPatch, fbRange, gregorianToHijri, hdK, hfxHij, hfxHijTxt, hijriToGregorian, idbKV, inHdr, inOpen, inPeriod, inSig, licHash, licNormId, loadXLSX, maAr, maArr, maClassName, maClasses, maDate, maDay, maGet, maHijri, maHolX, maKey, maOff, maOffName, maPad, maPut, mlFmtT, mlToMin, nqAI, nqJSON, nqKey, obAvg, obIsS3, obIt, obItemsOf, obLvOfAvg, obNo, obOpen, obOverall, obPrintTeacher, obProg, obVisitHTML, printWindow, ptEsc, ptGuessRole, ptObj, ptVals, ptWhen, pushSend, pxHead, pxOpen, sttFindMe, ttClean, ttDayIdx, ttFixTimes, ttFresh, ttParseWorkbook, ttTimesOn, vsCell, vsLoad, vsRow, wkStart, xcCover, xcIdxHead } from "../App.jsx";

const CD_CAT = ["تعليمي", "شؤون الطلاب", "توجيه وإرشاد", "نشاط", "إداري", "عام"];

const CD_CATC = { "تعليمي": "#1d4ed8", "شؤون الطلاب": "#0f766e", "توجيه وإرشاد": "#7c3aed", "نشاط": "#c2410c", "إداري": "#475569", "عام": "#b08d57" };

const cdDays = wk => [0, 1, 2, 3, 4].map(i => cdAdd(wk, i));

const cdId = () => "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

const cdEn = s => String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));

const cdWkLbl = wk => `${maDay(maDate(wk))} ${maHijri(maDate(wk))} — ${maDay(maDate(cdAdd(wk, 4)))} ${maHijri(maDate(cdAdd(wk, 4)))}`;

async function cdPeople() {
  const [lic, tt, roles, st, cfg] = await Promise.all([maGet(LIC_NODE), maGet(TT_NODE), maGet(PT_ROLES), maGet(PT_STAFF), maGet(CD_CFG)]);
  const R = ptObj(roles); const T = ttFresh(tt); const C = ptObj(cfg); const SP = ptObj(C.sp); const P = [];
  Object.entries(ptObj(lic)).forEach(([id, x]) => { if (!x || !x.name) return; P.push({ k: id, n: String(x.name).replace(/\s+/g, " ").trim(), role: R[id] || "teacher", job: x.job || "", spec: x.spec || "" }); });
  ptVals(st).forEach(x => { if (!x || !x.id || !x.name) return; const nm = String(x.name).replace(/\s+/g, " ").trim(); const ex = P.find(p => asmK(p.n) === asmK(nm)); const role = x.role || ptGuessRole(x.job);
    if (ex) { ex.k2 = x.id; ex.role = role || ex.role; ex.job = x.job || ex.job; return; } P.push({ k: x.id, n: nm, role: role || "admin", job: x.job || "" }); });
  P.forEach(p => { if (p.role !== "teacher") return; if (SP[p.k]) { p.spec = SP[p.k]; return; } if (p.spec || !T || !T.T) return; const ti = sttFindMe(T, p.n); if (ti < 0) return; const c = {};
    Object.values(T.C || {}).forEach(cl => maArr(cl).forEach(d => maArr(d).forEach(x => { if (x && x[1] === ti && x[0] >= 0) { const s = ttClean((T.SA && T.SA[x[0]]) || T.S[x[0]] || ""); if (s) c[s] = (c[s] || 0) + 1; } })));
    const b = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; if (b) p.spec = b[0]; });
  if (!P.some(p => p.role === "principal")) P.push({ k: "principal", n: "مدير المدرسة", role: "principal", job: "مدير المدرسة" });
  P.sort((a, b) => a.n.localeCompare(b.n, "ar"));
  const specs = [...new Set(P.filter(p => p.role === "teacher" && p.spec).map(p => p.spec))].sort((a, b) => a.localeCompare(b, "ar"));
  return { P, C, specs };
}

const cdIn = (p, t, C) => { const r = p.role, j = p.job || ""; const M = ptObj(ptObj(C).m); if (maArr(M[t]).includes(p.k)) return true;
  if (t === "pr") return r === "principal"; if (t === "de") return r === "deputy" && /تعليم/.test(j); if (t === "ds") return r === "deputy" && /طلاب|طلبة/.test(j);
  if (t === "co") return r === "counselor"; if (t === "ac") return /نشاط/.test(j); if (t === "ad") return r === "admin"; if (t === "ta") return r === "teacher";
  if (t.startsWith("s:")) return r === "teacher" && p.spec === t.slice(2); if (t.startsWith("p:")) return p.k === t.slice(2); return false; };

const cdRecips = (tg, P, C) => P.filter(p => maArr(tg).some(t => cdIn(p, t, C)));

const CD_KW = [["de", /اختبار|التقويم|المناهج|المنهج|التحضير|نافس|الحصص|خطة الدرس|التحصيل|الإشراف التربوي|الزيارات الصفية|التطوير المهني|المجتمعات المهنية|الدروس|الفاقد التعليمي|الخطط العلاجية|الكتب الدراسية/g], ["ds", /غياب|المواظبة|السلوك|الانضباط|قبول الطلاب|تسجيل الطلاب|نقل الطلاب|الزي المدرسي|التأخر الصباحي|قواعد السلوك|الحضور الصباحي|أولياء الأمور/g], ["co", /التوجيه الطلابي|الإرشاد|الموجه|الصحة النفسية|التنمر|الموهوبين|دراسة الحالة|الفحص الطبي|التحصين|المخدرات|الوقاية|الحماية الأسرية/g], ["ac", /النشاط|مسابقة|أولمبياد|فعالية|احتفال|اليوم الوطني|يوم التأسيس|الكشافة|رحلة|الأندية|موهبة|معرض|اليوم العالمي/g], ["ad", /نظام نور|نور|نظام فارس|حصر|إحصائية|الرفع على|منصة|العهد|الصيانة|المستودع|شؤون الموظفين|الإجازات|التكليف|الاستئذان|الدوام الرسمي|الأمن والسلامة|الإخلاء|المعاملات|الأرشيف/g], ["ta", /المعلمين|المعلمات|منسوبي المدرسة|جميع المنسوبين|كافة المعلمين|منسوبي ومنسوبات/g], ["pr", /قائد المدرسة|قادة المدارس|مدير المدرسة|مديري المدارس/g]];

const CD_SUBJ = [/رياضيات/, /علوم/, /لغتي|اللغة العربية|لغة عربية/, /إنجليزي|الانجليزي|الإنجليزي/, /اجتماعيات|الدراسات الاجتماعية/, /الدراسات الإسلامية|إسلامية|القرآن/, /البدنية/, /الفنية/, /الرقمية|الحاسب/, /التفكير الناقد/];

const CD_ACT_RE = /نأمل|آمل|يرجى|الرجاء|المطلوب|العمل على|التأكيد على|التأكد من|الرفع|تعبئة|تزويد|حصر|إكمال|استكمال|التقيد|الالتزام|تنفيذ|المبادرة|إرسال|تسليم|تفعيل|إبلاغ|تعميم ذلك|متابعة/;

const CD_GREET = /^(بسم الله|السلام عليكم|المكرم|المكرمون|المكرمين|سعادة|الحمد لله|وبعد|تحية طيبة|المحترم|حفظه|حفظهم|وفقه|وفقهم|ولكم|وتقبلوا|والله الموفق|والسلام|مع التحية|شاكرين|مقدرين)/;

const CD_HDR = /^(المملكة العربية السعودية|وزارة التعليم|الإدارة العامة للتعليم|إدارة التعليم|مكتب التعليم|الرقم|التاريخ|المشفوعات|المرفقات|الموضوع|بشأن|رقم التعميم|تعميم رقم)/;

const CD_BUL = /^([-–•*▪◆●■◀►➤✓☑]|\(?[0-9٠-٩]{1,2}\s*[\)\-.ـ]|[أبجده]\s*[\)\-ـ])\s*/;

function cdParse(raw, specs = []) {
  const s0 = String(raw || "").replace(/\r/g, "").replace(/[ \t ‏‎]+/g, " "); const en = cdEn(s0);
  const pick = re => { const m = en.match(re); if (!m) return ""; const i = m.index + m[0].indexOf(m[1]); return s0.substr(i, m[1].length).trim(); };
  const no = pick(/(?:رقم التعميم|تعميم رقم|الرقم|رقم)\s*[:：]?\s*([0-9][0-9\/\-]{1,20})/);
  const hd = pick(/([0-9]{1,2}\s*\/\s*[0-9]{1,2}\s*\/\s*1?4[0-9]{2})\s*هـ?/);
  let title = pick(/(?:الموضوع|موضوع التعميم|بشأن)\s*[:：\-–]\s*([^\n]{3,140})/) || pick(/(?:^|\n)\s*بشأن\s+([^\n]{3,140})/);
  const sm = [/(مكتب التعليم[^\n،.:]{0,40})/, /(الإدارة العامة للتعليم[^\n،.:]{0,45})/, /(إدارة التعليم[^\n،.:]{0,40})/, /(وزارة التعليم[^\n،.:]{0,40})/].map(re => s0.match(re)).find(Boolean); const src = sm ? sm[1].trim() : "";
  const lines = s0.split("\n").map(l => l.trim()).filter(Boolean);
  const keep = lines.filter((l, i) => !(CD_HDR.test(l) && l.length < 90) && !(CD_GREET.test(l) && l.length < 70) && !(title && l.includes(title) && l.length < title.length + 15) && !(i > lines.length - 4 && /^(مدير|قائد|وكيل|مساعد)\s|^(أ\.|أ\/|الأستاذ)\s*[^\s]+\s*[^\s]*$/.test(l) && l.length < 50));
  const paras = []; keep.forEach(l => { const b = CD_BUL.test(l); if (b) { paras.push("• " + l.replace(CD_BUL, "").trim()); return; } const last = paras[paras.length - 1]; if (last && !last.startsWith("• ") && !/[.!؟:]$/.test(last) && last.length < 400) paras[paras.length - 1] = last + " " + l; else paras.push(l); });
  const body = paras.join("\n").replace(/ ([،.:؛؟])/g, "$1").replace(/\s{2,}/g, " ").trim();
  if (!title) { const f = paras.find(p => !p.startsWith("• ") && p.length > 6) || ""; title = f.length <= 110 ? f : f.slice(0, 80).replace(/\s+\S*$/, "") + "…"; }
  const sents = body.split(/(?<=[.!؟])\s+|\n/).map(x => x.replace(/^•\s*/, "").trim()).filter(x => x.length > 8);
  const sum = body.length > 420 ? (sents.find(x => x !== title && !CD_GREET.test(x)) || "").slice(0, 230) : "";
  const act = [...new Set(sents.filter(x => CD_ACT_RE.test(x)).map(x => x.replace(/^و\s*/, "").slice(0, 200)))].slice(0, 4);
  const due = pick(/(?:في موعد أقصاه|موعد أقصاه|بحد أقصى|قبل|خلال)\s+((?:يوم\s+)?[^\n.،]{2,40})/);
  const all = title + "\n" + body;
  const prio = /عاجل|فوري|في الحال|هام جد|بشكل عاجل/.test(all) ? "u" : /هام|مهم|ضرورة|التأكيد|التقيد|يجب|الالتزام/.test(all) ? "h" : "n";
  const cnt = {}; CD_KW.forEach(([g, re]) => { const m = all.match(re); if (m) cnt[g] = m.length; });
  const tg = Object.keys(cnt); CD_SUBJ.forEach(re => { if (re.test(all)) specs.filter(sp => re.test(sp)).forEach(sp => tg.push("s:" + sp)); });
  if (!tg.length) tg.push("pr");
  const top = ["de", "ds", "co", "ac", "ad"].filter(g => cnt[g]).sort((a, b) => cnt[b] - cnt[a])[0];
  const cat = { de: "تعليمي", ds: "شؤون الطلاب", co: "توجيه وإرشاد", ac: "نشاط", ad: "إداري" }[top] || (tg.some(t => t.startsWith("s:")) ? "تعليمي" : "عام");
  return { no, hd, src, title, sum, body, act, due, prio, cat, tg: [...new Set(tg)] };
}

async function cdAI(raw, specs) {
  const codes = CD_G.map(g => `${g[0]} = ${g[1]}`).join("، ") + (specs.length ? "، s:<التخصص> = معلمو التخصص، والتخصصات المتاحة: " + specs.join("، ") : "");
  const txt = await nqAI(`أنت مساعد إداري محترف في مدرسة متوسطة سعودية. أمامك نص تعميم وصل للمدرسة. أعد صياغته صياغة إدارية رسمية واضحة وموجزة دون تغيير مضمونه أو أي رقم أو تاريخ فيه، واستخرج بياناته.
أعد JSON فقط بهذا الشكل:
{"title":"عنوان مختصر يبدأ بـ «بشأن» أو بموضوع التعميم","no":"رقم التعميم إن وجد","date":"تاريخه الهجري إن وجد","src":"جهة الإصدار إن وجدت","prio":"n أو h أو u (عادي/مهم/عاجل)","cat":"واحد من: ${CD_CAT.join("، ")}","summary":"ملخص في جملة أو جملتين","body":"النص بعد إعادة الصياغة في فقرات مفصولة بسطر جديد، والبنود تبدأ بـ • ","act":["الإجراءات المطلوبة من المعنيين، كل إجراء في عنصر"],"due":"الموعد النهائي إن وجد","tg":["رموز المعنيين"]}
رموز المعنيين: ${codes}
النص:
${String(raw).slice(0, 12000)}`, { max: 2500 });
  const j = nqJSON(txt); if (!j || typeof j !== "object") throw new Error("لم تُفهم إجابة الذكاء الاصطناعي");
  const ok = t => CD_GM[t] || (t.startsWith("s:") && specs.includes(t.slice(2)));
  return { title: String(j.title || ""), no: String(j.no || ""), hd: String(j.date || ""), src: String(j.src || ""), prio: ["n", "h", "u"].includes(j.prio) ? j.prio : "n", cat: CD_CAT.includes(j.cat) ? j.cat : "عام", sum: String(j.summary || ""), body: String(j.body || ""), act: maArr(j.act).map(String).filter(Boolean), due: String(j.due || ""), tg: maArr(j.tg).map(String).filter(ok) };
}

function cdStats(L, A) {
  const S = { n: L.length, day: {}, cat: {}, pr: { n: 0, h: 0, u: 0 }, tg: {}, del: 0, ack: 0, ex: 0, exN: 0, per: {}, low: [], rt: [] };
  L.forEach(c => { S.day[c.d] = (S.day[c.d] || 0) + 1; const ct = c.cat || "عام"; S.cat[ct] = (S.cat[ct] || 0) + 1; S.pr[c.prio || "n"] = (S.pr[c.prio || "n"] || 0) + 1;
    maArr(c.tg).forEach(t => { const l = cdTag(t, c.rn).l; S.tg[l] = (S.tg[l] || 0) + 1; });
    const a = ptObj(A[c.id]); const rc = maArr(c.rc); let k0 = 0; const hasAct = maArr(c.act).length > 0;
    rc.forEach(k => { const P = S.per[k] || (S.per[k] = { k, n: ptObj(c.rn)[k] || k, r: 0, a: 0, x: 0, xn: 0, t: [] }); P.r++; S.del++; const v = a[k];
      if (v) { P.a++; S.ack++; k0++; if (v.at && c.at && v.at >= c.at) { const h = (v.at - c.at) / 3600000; P.t.push(h); S.rt.push(h); } }
      if (hasAct) { P.xn++; S.exN++; if (v && v.x) { P.x++; S.ex++; } } });
    S.low.push({ c, r: rc.length ? k0 / rc.length : 1, k0, n: rc.length }); });
  S.low.sort((a, b) => a.r - b.r); S.rate = S.del ? Math.round(S.ack * 100 / S.del) : 0; S.exr = S.exN ? Math.round(S.ex * 100 / S.exN) : 0; S.avg = S.rt.length ? S.rt.reduce((a, b) => a + b, 0) / S.rt.length : null;
  return S;
}

const cdHrs = h => h == null ? "—" : h < 1 ? maAr(Math.max(1, Math.round(h * 60))) + " د" : h < 48 ? maAr(h.toFixed(1)) + " س" : maAr(Math.round(h / 24)) + " يوم";

function cdInsights(S) { const I = []; if (!S.n) return ["لا توجد تعاميم مسجّلة في هذا الأسبوع."];
  const dd = Object.entries(S.day).sort((a, b) => b[1] - a[1])[0]; I.push(`ورد ${maAr(S.n)} تعميماً خلال الأسبوع، أكثرها يوم ${maDay(maDate(dd[0]))} (${maAr(dd[1])}).`);
  const cc = Object.entries(S.cat).sort((a, b) => b[1] - a[1])[0]; I.push(`أغلب التعاميم في المجال «${cc[0]}» بنسبة ${maAr(Math.round(cc[1] * 100 / S.n))}٪.`);
  const tt = Object.entries(S.tg).sort((a, b) => b[1] - a[1])[0]; if (tt) I.push(`أكثر الجهات استهدافاً بالتعاميم: ${tt[0]} (${maAr(tt[1])} تعميم).`);
  if (S.pr.u) I.push(`${maAr(S.pr.u)} تعميم عاجل تطلّب المتابعة الفورية.`);
  I.push(`نسبة الاطلاع العامة ${maAr(S.rate)}٪ ${S.rate >= 90 ? "— ممتازة 👏" : S.rate >= 70 ? "— جيدة، ويُستحسن متابعة المتأخرين" : "— منخفضة وتحتاج إلى متابعة مباشرة"}.`);
  if (S.exN) I.push(`نسبة تنفيذ الإجراءات المطلوبة ${maAr(S.exr)}٪.`);
  if (S.avg != null) I.push(`متوسط زمن الاطلاع بعد النشر ${cdHrs(S.avg)}.`);
  const late = Object.values(S.per).filter(p => p.r - p.a >= 2).sort((a, b) => (b.r - b.a) - (a.r - a.a)).slice(0, 5); if (late.length) I.push(`الأكثر تأخراً في الاطلاع: ${late.map(p => `${p.n} (${maAr(p.r - p.a)})`).join("، ")} — يُقترح تذكيرهم.`);
  const full = Object.values(S.per).filter(p => p.r >= 2 && p.a === p.r).length; if (full) I.push(`${maAr(full)} من المنسوبين اطّلعوا على جميع تعاميمهم 🌟`);
  const low = S.low.filter(x => x.n && x.r < .6).slice(0, 3); if (low.length) I.push(`تعاميم بنسبة اطلاع منخفضة: ${low.map(x => `«${x.c.title}» ${maAr(Math.round(x.r * 100))}٪`).join("، ")}.`);
  return I; }

function cdPrintWeek(wk, L, A, closed) { const S = cdStats(L, A); const I = cdInsights(S); const per = Object.values(S.per).sort((a, b) => (b.r - b.a) - (a.r - a.a) || a.n.localeCompare(b.n, "ar"));
  const byDay = cdDays(wk).map(d => { const X = L.filter(c => c.d === d); return X.length ? `<h2>${cdE(maDay(maDate(d)))} ${cdE(maHijri(maDate(d)))} — ${maAr(X.length)} تعميم</h2>${X.map(c => cdCardS(c, A[c.id])).join("")}` : ""; }).join("");
  cdPrintDoc(`التحليل الأسبوعي للتعاميم ${closed ? "(مؤرشف)" : ""}`, `<div style="font-weight:800;margin-bottom:8px">الأسبوع: ${cdE(cdWkLbl(wk))}</div>
  <div class="k"><div><b>${maAr(S.n)}</b>تعميم</div><div><b>${maAr(S.pr.u)}</b>عاجل</div><div><b>${maAr(S.rate)}٪</b>نسبة الاطلاع</div><div><b>${S.exN ? maAr(S.exr) + "٪" : "—"}</b>نسبة التنفيذ</div></div>
  <div class="ins"><b>🔎 قراءة تحليلية</b><ul>${I.map(x => `<li>${cdE(x)}</li>`).join("")}</ul></div>
  <table><tr><th>المجال</th>${CD_CAT.map(c => `<th>${c}</th>`).join("")}</tr><tr><td>العدد</td>${CD_CAT.map(c => `<td>${maAr(S.cat[c] || 0)}</td>`).join("")}</tr></table>
  <h2>👥 اطلاع المنسوبين</h2><table><tr><th>الاسم</th><th>الوارد</th><th>اطّلع</th><th>لم يطّلع</th><th>نُفّذ</th><th>متوسط زمن الاطلاع</th><th>النسبة</th></tr>${per.map(p => `<tr><td>${cdE(p.n)}</td><td>${maAr(p.r)}</td><td>${maAr(p.a)}</td><td>${maAr(p.r - p.a)}</td><td>${p.xn ? maAr(p.x) + " / " + maAr(p.xn) : "—"}</td><td>${cdHrs(p.t.length ? p.t.reduce((a, b) => a + b, 0) / p.t.length : null)}</td><td>${maAr(Math.round(p.a * 100 / (p.r || 1)))}٪</td></tr>`).join("")}</table>
  <div style="break-before:page"></div><h2>📨 سجل تعاميم الأسبوع</h2>${byDay || "<p>لا توجد تعاميم</p>"}
  <div class="sig"><span>وكيل الشؤون التعليمية: ................</span><span>مدير المدرسة: ................</span></div>`); }

function CdAnalysis({ wk, L, A }) {
  const S = cdStats(L, A); const I = cdInsights(S); const per = Object.values(S.per).sort((a, b) => (b.r - b.a) - (a.r - a.a) || a.n.localeCompare(b.n, "ar")); const mx = Math.max(1, ...Object.values(S.day)); const mc = Math.max(1, ...Object.values(S.cat)); const mt = Math.max(1, ...Object.values(S.tg));
  return <div className="grid gap-3">
    <div className="cd-kpi"><div className="cd-k"><b>{maAr(S.n)}</b><small>📨 تعميم هذا الأسبوع</small></div><div className="cd-k" style={{ "--c": "#dc2626" }}><b>{maAr(S.pr.u)}</b><small>🚨 عاجل</small></div><div className="cd-k" style={{ "--c": "#0f766e" }}><b>{maAr(S.rate)}٪</b><small>👁️ نسبة الاطلاع ({maAr(S.ack)} / {maAr(S.del)})</small></div><div className="cd-k" style={{ "--c": "#b45309" }}><b>{S.exN ? maAr(S.exr) + "٪" : "—"}</b><small>☑️ تنفيذ المطلوب</small></div><div className="cd-k" style={{ "--c": "#7c3aed" }}><b>{cdHrs(S.avg)}</b><small>⏱️ متوسط زمن الاطلاع</small></div></div>
    <div className="cd-ins"><b>🔎 قراءة تحليلية للأسبوع</b><ul>{I.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
    <div className="cd-g2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 12 }}>
      <div className="ma-card" style={{ padding: 14 }}><b>📅 التعاميم حسب اليوم</b><div className="cd-hb" style={{ marginTop: 8 }}>{cdDays(wk).map(d => <div key={d}><span>{maDay(maDate(d))}</span><i style={{ width: ((S.day[d] || 0) * 100 / mx) + "%", "--c": "#0f5e57" }} /><b>{maAr(S.day[d] || 0)}</b></div>)}</div></div>
      <div className="ma-card" style={{ padding: 14 }}><b>🏷️ حسب المجال</b><div className="cd-hb" style={{ marginTop: 8 }}>{CD_CAT.filter(c => S.cat[c]).map(c => <div key={c}><span>{c}</span><i style={{ width: (S.cat[c] * 100 / mc) + "%", "--c": CD_CATC[c] }} /><b>{maAr(S.cat[c])}</b></div>)}{!S.n && <small style={{ color: "#94a3b8" }}>—</small>}</div></div>
      <div className="ma-card" style={{ padding: 14 }}><b>👥 الجهات المستهدفة</b><div className="cd-hb" style={{ marginTop: 8 }}>{Object.entries(S.tg).sort((a, b) => b[1] - a[1]).slice(0, 9).map(([l, n]) => <div key={l}><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l}</span><i style={{ width: (n * 100 / mt) + "%", "--c": "#b45309" }} /><b>{maAr(n)}</b></div>)}</div></div>
    </div>
    <div className="ma-card" style={{ padding: 14, overflowX: "auto" }}><b>👤 اطلاع المنسوبين</b>
      <table className="cd-tbl" style={{ marginTop: 8 }}><thead><tr><th>الاسم</th><th>الوارد</th><th>اطّلع</th><th>لم يطّلع</th><th>نُفّذ</th><th>زمن الاطلاع</th><th>النسبة</th></tr></thead>
        <tbody>{per.map(p => { const r = Math.round(p.a * 100 / (p.r || 1)); return <tr key={p.k}><td>{p.n}</td><td>{maAr(p.r)}</td><td>{maAr(p.a)}</td><td style={{ color: p.r - p.a ? "#b91c1c" : "#94a3b8" }}>{maAr(p.r - p.a)}</td><td>{p.xn ? `${maAr(p.x)} / ${maAr(p.xn)}` : "—"}</td><td>{cdHrs(p.t.length ? p.t.reduce((a, b) => a + b, 0) / p.t.length : null)}</td><td><b style={{ color: r >= 90 ? "#166534" : r >= 60 ? "#b45309" : "#b91c1c" }}>{maAr(r)}٪</b></td></tr>; })}
          {!per.length && <tr><td colSpan={7} style={{ textAlign: "center", color: "#94a3b8" }}>لا توجد بيانات</td></tr>}</tbody></table></div>
  </div>;
}

function CircDailyAdmin({ by = "الإدارة" }) {
  const today = maKey(new Date());
  const [PP, setPP] = useState(null); const [W, setW] = useState({}); const [arch, setArch] = useState({}); const [tab, setTab] = useState("day"); const [day, setDay] = useState(today);
  const [ed, setEd] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [aw, setAw] = useState(null); const [pq, setPq] = useState("");
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3200); };
  const loadWk = async wk => { const [it, a] = await Promise.all([maGet(`${CD_NODE}/${wk}`), maGet(`${CD_ACK}/${wk}`)]); const v = { items: Object.values(ptObj(it)).filter(c => c && c.id).sort((x, y) => (x.at || 0) - (y.at || 0)), A: ptObj(a) }; setW(x => ({ ...x, [wk]: v })); return v; };
  const load = async () => { const [pp, ar] = await Promise.all([cdPeople(), maGet(CD_ARCH)]); setPP(pp); setArch(ptObj(ar)); const wk = pp.C.wk || cdWk(today); loadWk(wk); if (cdWk(today) !== wk) loadWk(cdWk(today)); };
  const wRef = useRef({}); wRef.current = W;
  useEffect(() => { load(); const t = setInterval(() => { if (document.visibilityState === "visible") Object.keys(wRef.current).slice(-3).forEach(k => loadWk(k)); }, 90000); return () => clearInterval(t); }, []);
  if (!PP) return <div className="cd-empty">⏳ جارٍ تحميل التعاميم…</div>;
  const { P, C, specs } = PP; const wk = C.wk || cdWk(today); const days = cdDays(wk); const dwk = cdWk(day); const cur = W[wk] || { items: [], A: {} }; const DW = W[dwk];
  const dayL = DW ? DW.items.filter(c => c.d === day) : null; const over = cdWk(today) > wk;
  const setCfg = async (k, v) => { await maPut(`${CD_CFG}/${k}`, v); setPP(p => ({ ...p, C: { ...p.C, [k]: v } })); };
  const pickDay = d => { setDay(d); if (!W[cdWk(d)]) loadWk(cdWk(d)); };
  const blank = () => ({ d: day, raw: "", no: "", hd: "", src: "", title: "", sum: "", body: "", actT: "", due: "", prio: "n", cat: "عام", tg: [], pp: "" });
  const fill = (e, r) => ({ ...e, no: r.no || e.no, hd: r.hd || e.hd, src: r.src || e.src, title: r.title || e.title, sum: r.sum || "", body: r.body || e.body, actT: maArr(r.act).join("\n"), due: r.due || "", prio: r.prio || "n", cat: r.cat || "عام", tg: r.tg && r.tg.length ? r.tg : e.tg, fmt: 1 });
  const auto = (raw = ed.raw) => { if (!raw.trim()) return toast("الصق نص التعميم أولاً"); setEd(e => fill({ ...e, raw }, cdParse(raw, specs))); toast("🪄 تم التنسيق واقتراح المعنيين — راجعها قبل النشر"); };
  const ai = async () => { if (!ed.raw.trim()) return toast("الصق نص التعميم أولاً"); setBusy("✨ جارٍ الصياغة الاحترافية…"); try { const r = await cdAI(ed.raw, specs); setEd(e => ({ ...fill(e, r), ai: 1 })); toast("✨ تمت الصياغة — راجعها قبل النشر"); } catch (er) { toast("⚠️ " + (er.message || er)); } setBusy(""); };
  const R = ed ? cdRecips(ed.tg, P, C) : [];
  const publish = async () => { const e = ed; if (!e.title.trim() && !e.body.trim()) return toast("⚠️ أدخل نص التعميم أو عنوانه"); if (!R.length && !window.confirm("لم يُحدَّد أي موظف معني بالتعميم — نشره دون تنبيه أحد؟")) return;
    setBusy("⏳ جارٍ النشر…"); const id = e.id || cdId(); const wk2 = cdWk(e.d); const old = e.old;
    const v = { id, d: e.d, wk: wk2, no: e.no.trim(), hd: e.hd.trim(), src: e.src.trim(), title: e.title.trim() || e.body.trim().slice(0, 70), sum: e.sum.trim(), body: e.body.trim(), act: e.actT.split("\n").map(s => s.replace(/^[•\-*\s]+/, "").trim()).filter(Boolean), due: e.due.trim(), prio: e.prio, cat: e.cat, tg: e.tg,
      rc: R.map(p => p.k), rn: Object.fromEntries(R.map(p => [p.k, p.n])), rx: Object.fromEntries(R.filter(p => p.k2).map(p => [p.k2, p.k])), at: old ? old.at : Date.now(), by, raw: String(e.raw || "").slice(0, 20000), ...(old ? { up: Date.now(), rm: old.rm || null } : {}), ...(e.ai ? { ai: 1 } : {}) };
    const ok = await maPut(`${CD_NODE}/${wk2}/${id}`, v);
    if (ok !== false && old && old.wk !== wk2) { const oa = ptObj((W[old.wk] || {}).A)[id]; if (oa) await maPut(`${CD_ACK}/${wk2}/${id}`, oa); await maPut(`${CD_NODE}/${old.wk}/${id}`, null); await maPut(`${CD_ACK}/${old.wk}/${id}`, null); loadWk(old.wk); }
    setBusy(""); if (ok === false) return toast("⚠️ تعذّر الحفظ — تحقق من الاتصال");
    if (!old && R.length) pushSend({ to: { names: R.map(p => p.n) }, title: v.prio === "h" ? "🔴 تعميم عاجل" : "📨 تعميم جديد", body: v.title, url: "/#teacher:circd", urlA: "/#staff:circd", tag: "cd-" + id, by, urgent: v.prio === "h" ? 1 : 0 });
    await loadWk(wk2); setEd(null); setDay(e.d); toast(old ? "✅ حُدّث التعميم" : `✅ نُشر التعميم ووصل تنبيهه إلى ${maAr(R.length)} من المعنيين`); };
  const edit = c => { setEd({ id: c.id, old: c, d: c.d, raw: c.raw || "", no: c.no || "", hd: c.hd || "", src: c.src || "", title: c.title || "", sum: c.sum || "", body: c.body || "", actT: maArr(c.act).join("\n"), due: c.due || "", prio: c.prio || "n", cat: c.cat || "عام", tg: maArr(c.tg), fmt: 1, pp: "" }); setTab("day"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const del = async c => { if (!window.confirm(`حذف التعميم «${c.title}»؟`)) return; await maPut(`${CD_NODE}/${c.wk}/${c.id}`, null); await maPut(`${CD_ACK}/${c.wk}/${c.id}`, null); loadWk(c.wk); toast("🗑 حُذف التعميم"); };
  const remind = async c => { const t = Date.now(); await maPut(`${CD_NODE}/${c.wk}/${c.id}/rm`, t); setW(w => ({ ...w, [c.wk]: { ...w[c.wk], items: w[c.wk].items.map(x => x.id === c.id ? { ...x, rm: t } : x) } })); toast("🔔 سيظهر التنبيه مجدداً لغير المطّلعين"); };
  const printOne = c => cdPrintDoc("تعميم: " + c.title, cdCardS(c, ptObj((W[c.wk] || {}).A)[c.id]));
  const printDay = () => cdPrintDoc(`التعاميم اليومية — ${maDay(maDate(day))} ${maHijri(maDate(day))}`, (dayL || []).map(c => cdCardS(c, ptObj(DW.A)[c.id])).join("") || "<p>لا توجد تعاميم</p>");
  const archive = async () => { const S = cdStats(cur.items, cur.A); if (!window.confirm(`أرشفة أسبوع (${cdWkLbl(wk)}) — ${maAr(S.n)} تعميم بنسبة اطلاع ${maAr(S.rate)}٪ — وفتح أسبوع جديد؟\n\nتبقى التعاميم المؤرشفة محفوظة ويمكن فتحها وطباعتها من «الأرشيف».`)) return;
    setBusy("⏳ جارٍ الأرشفة…"); const v = { wk, to: cdAdd(wk, 4), at: Date.now(), by, n: S.n, u: S.pr.u, rate: S.rate, exr: S.exN ? S.exr : null, del: S.del, ack: S.ack, cat: S.cat, ins: cdInsights(S).slice(0, 8) };
    await maPut(`${CD_ARCH}/${wk}`, v); const nx = [cdAdd(wk, 7), cdWk(today)].sort().pop(); await setCfg("wk", nx); setArch(a => ({ ...a, [wk]: v })); await loadWk(nx); setDay(cdDays(nx).includes(today) ? today : nx); setBusy(""); setTab("day"); toast("🗄️ أُرشف الأسبوع وفُتح أسبوع جديد"); };
  const TG = ({ t }) => { const T = cdTag(t, {}); const on = ed.tg.includes(t); const n = cdRecips([t], P, C).length; return <button className={`cd-tgb ${on ? "on" : ""}`} style={on ? { background: T.c } : null} onClick={() => setEd(e => ({ ...e, tg: on ? e.tg.filter(x => x !== t) : [...e.tg, t] }))}>{T.ic} {T.l} <small style={{ opacity: .75 }}>({maAr(n)})</small></button>; };
  const AL = Object.values(arch).filter(x => x && x.wk).sort((a, b) => b.wk.localeCompare(a.wk));
  return <div className="cdp" dir="rtl"><style>{CD_CSS}</style>
    <div className="cd-top"><div style={{ fontSize: 34 }}>📨</div><div><h2>التعاميم اليومية</h2><small>الأسبوع المفتوح: {cdWkLbl(wk)}</small></div>
      <div style={{ marginInlineStart: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}><button className="ma-btn gold" onClick={() => { setTab("day"); setEd(blank()); }}>＋ لصق تعميم جديد</button><button className="ma-btn" onClick={() => setTab("ana")}>📊 تحليل الأسبوع</button><button className="ma-btn" disabled={!!busy} onClick={archive}>🗄️ أرشفة الأسبوع وفتح أسبوع جديد</button></div></div>
    {over && <div className="ma-card" style={{ padding: 12, background: "#fffbeb", border: "1.5px solid #fcd34d", fontWeight: 800, color: "#92400e" }}>⏰ انتهى الأسبوع المفتوح ({cdWkLbl(wk)}) — راجع «تحليل الأسبوع» ثم اضغط «أرشفة الأسبوع وفتح أسبوع جديد».</div>}
    <div className="cd-tabs">{[["day", "📅 الصفحة اليومية"], ["ana", "📊 تحليل الأسبوع"], ["arch", `🗄️ الأرشيف (${maAr(AL.length)})`], ["set", "⚙️ المعنيون والتخصصات"]].map(([k, l]) => <button key={k} className={`cd-tab ${tab === k ? "on" : ""}`} onClick={() => { setTab(k); setAw(null); }}>{l}</button>)}</div>
    {busy && <div className="ma-card" style={{ padding: 10, fontWeight: 800, textAlign: "center" }}>{busy}</div>}

    {tab === "day" && <>
      <div className="cd-week">{days.map(d => { const n = (W[wk] ? W[wk].items : []).filter(c => c.d === d).length; return <button key={d} className={`cd-day ${d === day ? "on" : ""} ${d === today ? "td" : ""} ${maOff(d) ? "off" : ""}`} onClick={() => pickDay(d)}><b>{maDay(maDate(d))}</b><small>{maHijri(maDate(d))}</small><span className="n">{maAr(n)}</span></button>; })}</div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ fontSize: 16, color: "#0f1e3d" }}>📅 {maDay(maDate(day))} {maHijri(maDate(day))}</b>{maOff(day) && <span style={{ color: "#b45309", fontWeight: 800, fontSize: 12.5 }}>({maOffName(day)})</span>}
        <input type="date" className="ma-inp" style={{ width: 160 }} value={day} onChange={e => e.target.value && pickDay(e.target.value)} />
        <span style={{ marginInlineStart: "auto", display: "flex", gap: 6 }}><button className="ma-btn" disabled={!dayL || !dayL.length} onClick={printDay}>🖨 طباعة تعاميم اليوم</button>{!ed && <button className="ma-btn pri" onClick={() => setEd(blank())}>＋ تعميم جديد</button>}</span></div>
      {ed && <div className="cd-form">
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><b style={{ fontSize: 16 }}>{ed.old ? "✏️ تعديل التعميم" : "📋 لصق تعميم جديد"}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>الصق النص كما وصلك (واتساب / بريد / نظام) — يُنسَّق تلقائياً ويُقترح المعنيون</span><button className="ma-btn" style={{ marginInlineStart: "auto" }} onClick={() => setEd(null)}>✕ إغلاق</button></div>
        <textarea className="ma-inp cd-paste" placeholder="الصق نص التعميم هنا…" value={ed.raw} onChange={e => setEd({ ...ed, raw: e.target.value })} onPaste={e => { const t = e.clipboardData.getData("text"); if (t && !ed.raw.trim() && !ed.fmt) setTimeout(() => auto(t), 30); }} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="ma-btn pri" onClick={() => auto()}>🪄 تنسيق تلقائي واقتراح المعنيين</button><button className="ma-btn" style={{ background: "linear-gradient(135deg,#7c3aed,#db2777)", color: "#fff", border: 0 }} disabled={!!busy} onClick={ai} title={nqKey() ? "" : "يتطلب مفتاح الذكاء الاصطناعي من منصة نافس"}>✨ صياغة احترافية بالذكاء الاصطناعي{nqKey() ? "" : " 🔑"}</button></div>
        {(ed.fmt || ed.title || ed.body) && <>
          <div className="cd-g2"><label>📅 تاريخ الصفحة<input type="date" className="ma-inp" value={ed.d} onChange={e => setEd({ ...ed, d: e.target.value || ed.d })} /></label><label>رقم التعميم<input className="ma-inp" value={ed.no} onChange={e => setEd({ ...ed, no: e.target.value })} /></label><label>تاريخ التعميم<input className="ma-inp" value={ed.hd} onChange={e => setEd({ ...ed, hd: e.target.value })} placeholder="مثال: ٢٥/٤/١٤٤٨هـ" /></label><label>جهة الإصدار<input className="ma-inp" value={ed.src} onChange={e => setEd({ ...ed, src: e.target.value })} /></label></div>
          <label>العنوان / الموضوع<input className="ma-inp" style={{ fontWeight: 900, fontSize: 15 }} value={ed.title} onChange={e => setEd({ ...ed, title: e.target.value })} /></label>
          <label>💡 الملخص<input className="ma-inp" value={ed.sum} onChange={e => setEd({ ...ed, sum: e.target.value })} /></label>
          <label>نص التعميم (البنود تبدأ بـ •)<textarea className="ma-inp" style={{ minHeight: 120, lineHeight: 1.9 }} value={ed.body} onChange={e => setEd({ ...ed, body: e.target.value })} /></label>
          <div className="cd-g2"><label>📌 المطلوب من المعنيين (سطر لكل إجراء)<textarea className="ma-inp" style={{ minHeight: 70 }} value={ed.actT} onChange={e => setEd({ ...ed, actT: e.target.value })} /></label><div style={{ display: "grid", gap: 8 }}><label>⏰ الموعد النهائي<input className="ma-inp" value={ed.due} onChange={e => setEd({ ...ed, due: e.target.value })} /></label>
            <div className="cd-g2" style={{ gridTemplateColumns: "1fr 1fr" }}><label>الأولوية<select className="ma-inp" value={ed.prio} onChange={e => setEd({ ...ed, prio: e.target.value })}>{Object.entries(CD_PRIO).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select></label><label>المجال<select className="ma-inp" value={ed.cat} onChange={e => setEd({ ...ed, cat: e.target.value })}>{CD_CAT.map(c => <option key={c}>{c}</option>)}</select></label></div></div></div>
          <div style={{ display: "grid", gap: 6 }}><b style={{ fontSize: 13.5 }}>👥 المعنيون بالتعميم</b>
            <div className="cd-tgs">{CD_G.map(g => <TG key={g[0]} t={g[0]} />)}</div>
            {specs.length > 0 && <><small style={{ fontWeight: 800, color: "#64748b" }}>المعلمون حسب التخصص:</small><div className="cd-tgs">{specs.map(s => <TG key={s} t={"s:" + s} />)}</div></>}
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><select className="ma-inp" style={{ maxWidth: 280 }} value={ed.pp} onChange={e => { const k = e.target.value; if (k) setEd(x => ({ ...x, pp: "", tg: x.tg.includes("p:" + k) ? x.tg : [...x.tg, "p:" + k] })); }}><option value="">＋ إضافة موظف بالاسم…</option>{P.map(p => <option key={p.k} value={p.k}>{p.n}{p.spec ? ` — ${p.spec}` : p.job ? ` — ${p.job}` : ""}</option>)}</select>
              {ed.tg.filter(t => t.startsWith("p:")).map(t => { const p = P.find(x => x.k === t.slice(2)); return <span key={t} className="cd-tgb on" style={{ background: "#334155" }} onClick={() => setEd(x => ({ ...x, tg: x.tg.filter(y => y !== t) }))}>👤 {p ? p.n : t} ✕</span>; })}</div>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: R.length ? "#0f766e" : "#b91c1c" }}>{R.length ? `🔔 سيصل التنبيه إلى ${maAr(R.length)}: ${R.slice(0, 12).map(p => p.n.split(" ").slice(0, 2).join(" ")).join("، ")}${R.length > 12 ? "…" : ""}` : "⚠️ لم يُحدَّد أي موظف"}</div></div>
          <div style={{ fontSize: 13, fontWeight: 900, color: "#0f1e3d" }}>👁️ معاينة الإخراج:</div>
          <CdCard c={{ id: "pv", d: ed.d, no: ed.no, hd: ed.hd, src: ed.src, title: ed.title || "(بدون عنوان)", sum: ed.sum, body: ed.body, act: ed.actT.split("\n").map(s => s.replace(/^[•\-*\s]+/, "").trim()).filter(Boolean), due: ed.due, prio: ed.prio, cat: ed.cat, tg: ed.tg, rc: R.map(p => p.k), rn: Object.fromEntries(R.map(p => [p.k, p.n])) }} A={{}} admin={false} />
          <div style={{ display: "flex", gap: 8 }}><button className="ma-btn pri" style={{ flex: 1, padding: "11px", fontSize: 15 }} disabled={!!busy} onClick={publish}>{ed.old ? "💾 حفظ التعديل" : `📨 نشر التعميم وتنبيه المعنيين (${maAr(R.length)})`}</button><button className="ma-btn" onClick={() => setEd(null)}>إلغاء</button></div>
        </>}
      </div>}
      {!dayL ? <div className="cd-empty">⏳ …</div> : !dayL.length ? <div className="cd-empty">📭 لا توجد تعاميم في هذا اليوم — اضغط «＋ تعميم جديد» والصق النص</div>
        : [...dayL].reverse().map(c => <CdCard key={c.id} c={c} A={ptObj(DW.A)[c.id]} admin onEdit={edit} onDel={del} onPrint={printOne} onRemind={remind} />)}
    </>}

    {tab === "ana" && <><div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b>📊 تحليل الأسبوع: {cdWkLbl(wk)}</b><span style={{ marginInlineStart: "auto", display: "flex", gap: 6 }}><button className="ma-btn" onClick={() => cdPrintWeek(wk, cur.items, cur.A)}>🖨 طباعة التقرير الأسبوعي</button><button className="ma-btn pri" disabled={!!busy} onClick={archive}>🗄️ أرشفة وفتح أسبوع جديد</button></span></div><CdAnalysis wk={wk} L={cur.items} A={cur.A} /></>}

    {tab === "arch" && (aw ? (() => { const X = W[aw] || null; const meta = arch[aw] || {}; return <div className="grid gap-3">
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><button className="ma-btn" onClick={() => setAw(null)}>→ الأرشيف</button><b>🗄️ {cdWkLbl(aw)}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>أُرشف {meta.at ? new Date(meta.at).toLocaleDateString("ar-SA") : ""} {meta.by ? "— " + meta.by : ""}</span>{X && <button className="ma-btn" style={{ marginInlineStart: "auto" }} onClick={() => cdPrintWeek(aw, X.items, X.A, 1)}>🖨 طباعة</button>}</div>
      {!X ? <div className="cd-empty">⏳ …</div> : <><CdAnalysis wk={aw} L={X.items} A={X.A} />{cdDays(aw).map(d => { const Y = X.items.filter(c => c.d === d); return Y.length ? <div key={d} className="grid gap-3"><b style={{ color: "#0f5e57" }}>📅 {maDay(maDate(d))} {maHijri(maDate(d))} — {maAr(Y.length)} تعميم</b>{Y.map(c => <CdCard key={c.id} c={c} A={ptObj(X.A)[c.id]} admin onPrint={printOne} onDel={del} />)}</div> : null; })}</>}
    </div>; })() : <div className="grid gap-2">{!AL.length && <div className="cd-empty">🗄️ لا توجد أسابيع مؤرشفة بعد — في نهاية كل أسبوع اضغط «أرشفة الأسبوع وفتح أسبوع جديد»</div>}
      {AL.map(x => <button key={x.wk} className="ma-card" style={{ padding: 14, textAlign: "right", cursor: "pointer", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", border: "1px solid #e5eaf0", fontFamily: "inherit" }} onClick={() => { setAw(x.wk); if (!W[x.wk]) loadWk(x.wk); }}>
        <span style={{ fontSize: 28 }}>🗄️</span><div style={{ flex: 1, minWidth: 200 }}><b>{cdWkLbl(x.wk)}</b><div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700 }}>{maAr(x.n || 0)} تعميم • {maAr(x.u || 0)} عاجل • الاطلاع {maAr(x.rate || 0)}٪{x.exr != null ? ` • التنفيذ ${maAr(x.exr)}٪` : ""}</div></div><span className="ma-btn">فتح ←</span></button>)}</div>)}

    {tab === "set" && <div className="grid gap-3">
      <div className="ma-card" style={{ padding: 14 }}><b>👥 أعضاء كل جهة</b><div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, margin: "4px 0 10px" }}>يُحدَّد الأعضاء تلقائياً من الوظيفة المسجلة (وكيل الشؤون التعليمية، وكيل شؤون الطلاب، موجه طلابي، إداري…). أضف من لا تُعرف وظيفته — مثل رائد النشاط — يدوياً.</div>
        <div className="grid gap-2">{CD_G.filter(g => g[0] !== "ta").map(([g, l, ic, c]) => { const M = maArr(ptObj(C.m)[g]); const mem = cdRecips([g], P, C); return <div key={g} style={{ border: "1px solid #e5eaf0", borderRight: `4px solid ${c}`, borderRadius: 12, padding: 10, display: "grid", gap: 6 }}>
          <b>{ic} {l} <small style={{ color: "#64748b" }}>({maAr(mem.length)})</small></b>
          <div className="cd-tgs">{mem.map(p => <span key={p.k} className="cd-tgb" style={{ cursor: M.includes(p.k) ? "pointer" : "default" }} onClick={() => M.includes(p.k) && setCfg("m", { ...ptObj(C.m), [g]: M.filter(k => k !== p.k) })}>{p.n}{M.includes(p.k) ? " ✕" : ""}</span>)}{!mem.length && <small style={{ color: "#b91c1c", fontWeight: 800 }}>لا أحد — أضف من القائمة</small>}</div>
          <select className="ma-inp" style={{ maxWidth: 320 }} value="" onChange={e => e.target.value && setCfg("m", { ...ptObj(C.m), [g]: [...M, e.target.value] })}><option value="">＋ إضافة إلى «{l}»…</option>{P.filter(p => !mem.some(x => x.k === p.k)).map(p => <option key={p.k} value={p.k}>{p.n}</option>)}</select></div>; })}</div></div>
      <div className="ma-card" style={{ padding: 14 }}><b>📘 تخصصات المعلمين</b><div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, margin: "4px 0 8px" }}>مأخوذة من الجدول المدرسي — عدّل ما يلزم ليصل التعميم لمعلمي التخصص الصحيح.</div>
        <input className="ma-inp" placeholder="🔍 بحث" value={pq} onChange={e => setPq(e.target.value)} style={{ maxWidth: 260, marginBottom: 8 }} />
        <div className="grid gap-1">{P.filter(p => p.role === "teacher" && (!pq || p.n.includes(pq))).map(p => <div key={p.k} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", borderBottom: "1px solid #f1f5f9", padding: "4px 0" }}><span style={{ flex: 1, minWidth: 160, fontWeight: 800 }}>{p.n}</span><input className="ma-inp" list="cd-specs" style={{ width: 170 }} defaultValue={p.spec || ""} onBlur={e => { const v = e.target.value.trim(); if (v !== (p.spec || "")) { setCfg("sp", { ...ptObj(C.sp), [p.k]: v }); setPP(x => ({ ...x, P: x.P.map(y => y.k === p.k ? { ...y, spec: v } : y), specs: [...new Set([...x.specs, v].filter(Boolean))] })); toast("✅ حُفظ التخصص"); } }} /></div>)}</div>
        <datalist id="cd-specs">{specs.map(s => <option key={s} value={s} />)}</datalist></div>
    </div>}
    {msg && <div className="cd-toast">{msg}</div>}
  </div>;
}


function CircDirect({ onBack }) {
  const id = (() => { try { return decodeURIComponent(window.location.hash.replace(/^#circ=/, "")).split(/[?&]/)[0]; } catch { return ""; } })();
  const [c, setC] = useState(undefined); const [pages, setPages] = useState(null); const [logo, setLogo] = useState(""); const [nid, setNid] = useState(""); const [err, setErr] = useState(""); const [me, setMe] = useState(null); const [my, setMy] = useState(null);
  useEffect(() => { (async () => { const [x, cf] = await Promise.all([id ? maGet(`${CR_NODE}/${id}`) : null, maGet(CR_CFG)]); setLogo(ptObj(cf).logo || ""); setC(x && x.id && !x.hid ? x : null);
    try { const m = JSON.parse(localStorage.getItem("circ-me") || "null"); if (m && m.hk && x && (x.to === "all" || (Array.isArray(x.to) && x.to.includes(m.hk)))) enter(m, x); } catch {} })(); }, []);
  const enter = async (m, cc) => { setMe(m); const [p, sg] = await Promise.all([crIsLazy(cc) ? Array(+cc.n).fill(null) : maGet(`${CR_PG}/${cc.id}`), maGet(`${CR_SIG}/${cc.id}/${m.hk}`)]); setPages(crIsLazy(cc) ? p : maArr(p)); setMy(sg && sg.at ? sg : null); maPut(`${CR_SEEN}/${cc.id}/${m.hk}`, Date.now()); };
  const verify = async () => { setErr(""); const n = licNormId(nid); if (n.length !== 10) { setErr("أدخل رقم الهوية كاملاً (١٠ أرقام)"); return; } const hk = hdK(await licHash(n)); const st = await crStaff(); const t = st.find(x => x.hk === hk);
    if (!t) { setErr("رقم الهوية غير مسجل في بيانات المعلمين — تواصل مع الإدارة"); return; } if (!(c.to === "all" || (Array.isArray(c.to) && c.to.includes(hk)))) { setErr("هذا التعميم غير موجه لك"); return; }
    const m = { hk, n: t.n }; try { localStorage.setItem("circ-me", JSON.stringify(m)); } catch {} enter(m, c); };
  const wrap = ch => <div className="cr" dir="rtl" style={{ minHeight: "100vh", background: "linear-gradient(160deg,#ecfdf5,#f8fafc 55%,#fefce8)", padding: "14px 10px 40px" }}><style>{CR_CSS}</style><div style={{ maxWidth: 820, margin: "0 auto" }} className="grid gap-3">{ch}</div></div>;
  if (c === undefined) return wrap(<div className="cr-card" style={{ textAlign: "center" }}>⏳ جاري فتح التعميم…</div>);
  if (!c) return wrap(<div className="cr-card" style={{ textAlign: "center" }}><div style={{ fontSize: 40 }}>🔗</div><b>الرابط غير صالح أو أُرشف التعميم</b>{onBack && <button className="cr-b" style={{ justifySelf: "center" }} onClick={onBack}>الصفحة الرئيسية</button>}</div>);
  if (!me) return wrap(<><div className="cr-hero"><img src={logo || MOE_LOGO} alt="" /><div><h2>📜 {c.title}</h2><p>{HFX_SCHOOL} • {asmHij(maDate(c.date))}</p></div></div>
    <div className="cr-card" style={{ maxWidth: 460, justifySelf: "center", width: "100%" }}><b style={{ fontSize: 16 }}>🔐 للاطلاع على التعميم أدخل رقم هويتك</b><input className="cr-in" inputMode="numeric" maxLength={10} value={nid} onChange={e => setNid(e.target.value.replace(/\D/g, ""))} onKeyDown={e => e.key === "Enter" && verify()} placeholder="رقم الهوية الوطنية" style={{ fontSize: 18, textAlign: "center", letterSpacing: 3 }} />
      {err && <div style={{ color: "#b91c1c", fontWeight: 900, fontSize: 13.5 }}>⚠️ {err}</div>}<button className="cr-b pri" style={{ justifyContent: "center", padding: 12, fontSize: 15 }} onClick={verify}>فتح التعميم</button>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>لا يُحفظ رقم هويتك؛ يُستخدم للتحقق فقط.</div></div></>);
  return wrap(<><div className="flex items-center gap-2 flex-wrap"><span className="cr-pill" style={{ background: "#ecfdf5", color: "#064e3b", fontSize: 13 }}>👤 أ. {me.n}</span>{my ? <span className="cr-pill" style={{ background: "#dcfce7", color: "#15803d", fontSize: 13 }}>✓ {c.need ? "وقّعت" : "اطّلعت"} {new Date(my.at).toLocaleString("ar-SA")}</span> : <span className="cr-pill" style={{ background: "#fef3c7", color: "#92400e", fontSize: 13 }}>⏳ بانتظار {c.need ? "توقيعك" : "اطلاعك"}</span>}<button className="cr-b" style={{ marginInlineStart: "auto", padding: "3px 10px", fontSize: 12 }} onClick={() => { try { localStorage.removeItem("circ-me"); } catch {} setMe(null); setPages(null); }}>لستُ {String(me.n).split(" ")[0]}؟</button></div>
    {pages ? <CircViewer c={c} pages={pages} logo={logo} lazyId={crIsLazy(c) ? c.id : null} me={{ hk: me.hk, n: me.n }} onProgress={p => maPut(`${CR_PROG}/${c.id}/${me.hk}`, p)} onRead={() => maPut(`${CR_READ}/${c.id}/${me.hk}`, Date.now())} /> : <div className="cr-card">⏳</div>}
    {pages && !my && <CircSignBox c={c} name={me.n} hk={me.hk} onDone={setMy} />}
    {my && <div className="cr-card" style={{ borderColor: "#86efac" }}><b>✅ تم استلام {c.need ? "توقيعك" : "إقرارك"} — شكراً لك</b>{my.sig && <img src={my.sig} alt="توقيعك" style={{ height: 60, justifySelf: "start" }} />}{my.note && <div style={{ fontSize: 13.5, fontWeight: 700, background: "#f8fafc", borderRadius: 12, padding: "8px 12px" }}>💬 ملاحظتك: {my.note}</div>}</div>}</>);
}


function CircTeacherView({ me }) {
  const hk = hdK(me.hash); const [L, setL] = useState(null); const [cur, setCur] = useState(null); const [pad, setPad] = useState(false); const [busy, setBusy] = useState(false); const [logo, setLogo] = useState("");
  const load = async () => { setL(await crMine(me)); const cf = ptObj(await maGet(CR_CFG)); setLogo(cf.logo || ""); };
  useEffect(() => { load(); }, []);
  const openC = async c => { setCur({ c, pages: null }); const p = crIsLazy(c) ? Array(+c.n).fill(null) : maArr(await maGet(`${CR_PG}/${c.id}`)); setCur({ c, pages: p }); if (!c.my) maPut(`${CR_SEEN}/${c.id}/${hk}`, Date.now()); };
  const sign = async sig => { setBusy(true); const v = { n: me.name, at: Date.now(), ...(sig ? { sig } : {}) }; const ok = await maPut(`${CR_SIG}/${cur.c.id}/${hk}`, v); setBusy(false); if (ok) { setCur(x => ({ ...x, c: { ...x.c, my: v } })); load(); } else alert("تعذّر الحفظ — تحقق من الاتصال"); };
  if (!L) return <div className="cr-card">⏳</div>;
  if (cur) { const c = cur.c; const done = c.my && c.my.at;
    return <div className="cr grid gap-3" dir="rtl"><style>{CR_CSS}</style>
      <div className="flex gap-2 items-center flex-wrap"><button className="cr-b" onClick={() => setCur(null)}>→ التعاميم</button>{done ? <span className="cr-pill" style={{ background: "#dcfce7", color: "#15803d", fontSize: 13 }}>✓ {c.need ? "وقّعت" : "اطّلعت"} {new Date(c.my.at).toLocaleString("ar-SA")}</span> : <span className="cr-pill" style={{ background: "#fef3c7", color: "#92400e", fontSize: 13 }}>⏳ بانتظار {c.need ? "توقيعك" : "اطلاعك"}</span>}</div>
      {cur.pages ? <CircViewer c={c} pages={cur.pages} logo={logo} lazyId={crIsLazy(c) ? c.id : null} me={{ hk, n: me.name }} onProgress={p => maPut(`${CR_PROG}/${c.id}/${hk}`, p)} onRead={() => maPut(`${CR_READ}/${c.id}/${hk}`, Date.now())} /> : <div className="cr-card">⏳</div>}
      {!done && cur.pages && <CircSignBox c={c} name={me.name} hk={hk} onDone={v => { setCur(x => ({ ...x, c: { ...x.c, my: v } })); load(); }} />}
      {done && (c.my.sig || c.my.note) && <div className="cr-card"><b>توقيعك</b>{c.my.sig && <img src={c.my.sig} alt="توقيعك" style={{ height: 60, justifySelf: "start" }} />}{c.my.note && <div style={{ fontSize: 13.5, fontWeight: 700 }}>💬 ملاحظتك: {c.my.note}</div>}</div>}
      {pad && <HfxSigPad title="توقيعك على التعميم" onCancel={() => setPad(false)} onDone={s => { setPad(false); sign(s); }} />}
    </div>; }
  const P = L.filter(c => !(c.my && c.my.at)), D = L.filter(c => c.my && c.my.at);
  return <div className="cr grid gap-3" dir="rtl"><style>{CR_CSS}</style>
    <div className="cr-hero"><img src={logo || MOE_LOGO} alt="" /><div><h2>📜 التعاميم</h2><p>أ. {me.name} • {P.length ? `${maAr(P.length)} بانتظار ${P.some(c => c.need) ? "توقيعك" : "اطلاعك"}` : "اطّلعت على كل التعاميم ✓"}</p></div></div>
    {!L.length && <div className="cr-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>لا توجد تعاميم موجهة لك.</div>}
    {[...P, ...D].map(c => { const done = c.my && c.my.at; return <button key={c.id} type="button" className="cr-row" style={{ textAlign: "right", fontFamily: "inherit", cursor: "pointer", borderColor: done ? "#eef2f6" : "#fcd34d", background: done ? "#fff" : "#fffbeb" }} onClick={() => openC(c)}>
      <div style={{ width: 44, height: 44, borderRadius: 14, display: "grid", placeItems: "center", fontSize: 22, background: done ? "#ecfdf5" : "#fef3c7" }}>{done ? "✅" : "📜"}</div>
      <div style={{ minWidth: 0 }}><b style={{ fontSize: 14.5 }}>{c.title}</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{c.no ? `رقم ${maAr(c.no)} • ` : ""}{asmHij(maDate(c.date))}</div></div>
      <span className="cr-pill" style={{ background: done ? "#dcfce7" : "#b91c1c", color: done ? "#15803d" : "#fff" }}>{done ? (c.need ? "وقّعت" : "اطّلعت") : (c.need ? "وقّع الآن" : "اطّلع الآن")}</span></button>; })}
  </div>;
}


function CircViewer({ c, pages, logo, onRead, lazyId, me, admin, goto, onProgress }) {
  const n0 = Array.isArray(pages) ? pages.length : 0;
  const [PP, setPP] = useState(() => Array.isArray(pages) ? pages : []); const P = PP;
  useEffect(() => { setPP(Array.isArray(pages) ? pages : []); }, [pages]);
  const [pi, setPi] = useState(0); const [zoom, setZoom] = useState(null);
  const endRef = useRef(null); const [endVis, setEndVis] = useState(false); const readDone = useRef(false); const maxP = useRef(0); const loading = useRef(new Set());
  const lay = c.lay || (c.src === "pdf" ? "book" : "v"); const W = c.sw ? Math.max(30, Math.min(100, +c.sw)) : (CR_SZ.find(x => x[0] === c.size) || CR_SZ[0])[2];
  const secs = maArr(c.sec).filter(s => s && s.t && s.p >= 0 && s.p < Math.max(1, P.length)).sort((a, b) => a.p - b.p);
  // تحميل الصفحات عند الحاجة
  const need = i => { if (!lazyId || i < 0 || i >= P.length || P[i] || loading.current.has(i)) return; loading.current.add(i); crGetPage(lazyId, i).then(s => { loading.current.delete(i); if (s) setPP(a => { const b = [...a]; b[i] = s; return b; }); }); };
  useEffect(() => { if (!lazyId) return; if (lay === "book") { [pi, pi + 1, pi + 2, pi - 1].forEach(need); } else { let stop = false; (async () => { for (let i = 0; i < P.length && !stop; i++) { if (!P[i]) { need(i); await new Promise(r => setTimeout(r, 120)); } } })(); return () => { stop = true; }; } }, [lazyId, pi, P.length, lay]);
  useEffect(() => { if (goto == null) return; if (lay === "book") setPi(Math.max(0, Math.min(P.length - 1, goto.p))); else { const el = document.getElementById(`crp-${c.id}-${goto.p}`); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); } }, [goto]);
  useEffect(() => { const el = endRef.current; if (!el || !("IntersectionObserver" in window)) { setEndVis(true); return; } const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setEndVis(true)), { threshold: .2 }); io.observe(el); return () => io.disconnect(); }, []);
  useEffect(() => { const book = lay === "book" && P.length > 1; if (!readDone.current && onRead && endVis && (!book || pi >= P.length - 1)) { readDone.current = true; onRead(); } }, [endVis, pi, P.length]);
  useEffect(() => { if (lay === "book" && pi + 1 > maxP.current) { maxP.current = pi + 1; onProgress && onProgress(pi + 1, P.length); } }, [pi]);
  // ملاحظات الصفحات
  const [notes, setNotes] = useState({}); const [nt, setNt] = useState(null); const [showN, setShowN] = useState(false);
  useEffect(() => { if (!c.id || (!me && !admin)) return; maGet(`${CR_PN}/${c.id}`).then(x => setNotes(ptObj(x))).catch(() => {}); }, [c.id]);
  const NL = Object.entries(notes).map(([k, v]) => ({ k, ...v })).filter(x => x && x.t && (admin || (me && x.hk === me.hk))).sort((a, b) => a.p - b.p || a.at - b.at);
  const notesOf = p => NL.filter(x => x.p === p);
  const saveNote = async () => { const t = (nt.t || "").trim(); if (!t) return; const k = `${me.hk}_${Date.now().toString(36)}`; const v = { hk: me.hk, n: me.n, p: nt.p, t, at: Date.now() }; const ok = await maPut(`${CR_PN}/${c.id}/${k}`, v); if (ok) { setNotes(x => ({ ...x, [k]: v })); setNt(null); } else alert("تعذّر حفظ الملاحظة — تحقق من الاتصال"); };
  const delNote = async k => { if (!window.confirm("حذف الملاحظة؟")) return; await maPut(`${CR_PN}/${c.id}/${k}`, null); setNotes(x => { const y = { ...x }; delete y[k]; return y; }); };
  const secOf = p => { let s = null; secs.forEach(x => { if (x.p <= p) s = x; }); return s; };
  const NoteList = ({ p }) => { const L = notesOf(p); if (!L.length) return null; return <div style={{ width: "100%", maxWidth: 820, display: "grid", gap: 4 }}>{L.map(x => <div key={x.k} style={{ fontSize: 13, fontWeight: 700, background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 10, padding: "5px 10px", display: "flex", gap: 6, alignItems: "flex-start" }}><span>💬</span><span style={{ flex: 1 }}>{admin ? <b>{x.n}: </b> : null}{x.t}</span>{me && x.hk === me.hk && <button type="button" style={{ all: "unset", cursor: "pointer", color: "#b91c1c" }} onClick={() => delNote(x.k)}>✕</button>}</div>)}</div>; };
  const NoteBtn = ({ p }) => me ? <button type="button" className="cr-b" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => setNt({ p, t: "" })}>💬 ملاحظة على صفحة {maAr(p + 1)}</button> : null;
  const Img = ({ i, style }) => P[i] ? <img src={P[i]} alt={`صفحة ${i + 1}`} style={style} onClick={() => setZoom(P[i])} loading="lazy" /> : <div style={{ ...style, width: style && style.width || "100%", aspectRatio: "1.41", display: "grid", placeItems: "center", background: "#f8fafc", border: "1px dashed #cbd5e1", borderRadius: 8, fontWeight: 900, color: "#94a3b8" }}>⏳ صفحة {maAr(i + 1)}</div>;
  const D = maDate(c.date || maKey(new Date()));
  const tx = useRef(0); const many = P.length > 20;
  const SecSel = () => secs.length ? <select className="cr-in" style={{ width: "auto", maxWidth: "100%", padding: "5px 10px", fontSize: 13 }} value={(secOf(pi) || {}).p ?? ""} onChange={e => { const p = +e.target.value; if (lay === "book") setPi(p); else { const el = document.getElementById(`crp-${c.id}-${p}`); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); } }}><option value="" disabled>📑 الأقسام ({maAr(secs.length)})</option>{secs.map((s, i) => <option key={i} value={s.p}>{s.t} — ص {maAr(s.p + 1)}</option>)}</select> : null;
  return <div className="cr-doc">
    <div className="cr-doc-h"><div className="r">المملكة العربية السعودية<br />وزارة التعليم<br />{SP.region}<br /><b>{HFX_SCHOOL}</b></div><img src={logo || MOE_LOGO} alt="وزارة التعليم" /><div className="l">{c.no ? <>رقم التعميم: <b>{maAr(c.no)}</b><br /></> : null}التاريخ: {asmHij(D)}<br />{maDay(D)}</div></div>
    <div className="cr-title">📜 {c.title}</div>
    <div className="cr-body">
      {c.html ? <div className="txt rich" style={{ whiteSpace: "normal", fontWeight: 500, fontSize: c.fs || 16.5, lineHeight: c.lh || 2 }} dangerouslySetInnerHTML={{ __html: crSan(c.html) }} /> : c.text && <div className="txt">{c.text}</div>}
      {c.cleared && <div style={{ width: "100%", textAlign: "center", fontSize: 13, fontWeight: 800, color: "#475569", background: "#f1f5f9", borderRadius: 12, padding: "8px 12px" }}>🗂️ أُزيلت صور صفحات هذا التعميم ({maAr(c.cn || 0)} صفحة) لتوفير المساحة — سجل الاطلاع والتوقيعات والملاحظات محفوظ.</div>}
      {(secs.length > 0 || NL.length > 0) && <div className="flex gap-2 flex-wrap items-center" style={{ width: "100%", justifyContent: "center" }}><SecSel />{NL.length > 0 && <button type="button" className="cr-b" style={{ padding: "4px 11px", fontSize: 12.5 }} onClick={() => setShowN(!showN)}>💬 {admin ? "ملاحظات المعلمين" : "ملاحظاتي"} ({maAr(NL.length)})</button>}</div>}
      {showN && NL.length > 0 && <div style={{ width: "100%", maxWidth: 820, display: "grid", gap: 4, background: "#fffdf5", border: "1px solid #fde68a", borderRadius: 14, padding: 8 }}>{NL.map(x => <button key={x.k} type="button" onClick={() => { if (lay === "book") setPi(x.p); else { const el = document.getElementById(`crp-${c.id}-${x.p}`); el && el.scrollIntoView({ behavior: "smooth" }); } }} style={{ all: "unset", cursor: "pointer", fontSize: 13, fontWeight: 700, padding: "4px 8px", borderRadius: 8, background: "#fff" }}><b style={{ color: "#92400e" }}>ص {maAr(x.p + 1)}</b>{secOf(x.p) ? <small style={{ color: "#64748b" }}> ({secOf(x.p).t})</small> : null} — {admin ? <b>{x.n}: </b> : null}{x.t}</button>)}</div>}
      {P.length > 0 && (lay === "book" ? <div className="cr-book" onTouchStart={e => { tx.current = e.touches[0].clientX; }} onTouchEnd={e => { const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 50) setPi(i => Math.max(0, Math.min(P.length - 1, i + (d > 0 ? 1 : -1)))); }}>
          {secOf(pi) && <div style={{ fontSize: 12.5, fontWeight: 900, color: "#0f766e" }}>📑 {secOf(pi).t}</div>}
          <div className="pg" style={{ maxWidth: `${Math.min(1000, 1000 * W / 100)}px` }}><Img i={pi} /></div>
          <div className="flex items-center gap-2 flex-wrap" style={{ justifyContent: "center" }}>{many && <button className="cr-b" disabled={pi >= P.length - 1} onClick={() => setPi(P.length - 1)}>⇥ الأخيرة</button>}<button className="cr-b" disabled={pi >= P.length - 1} onClick={() => setPi(i => i + 1)}>→ التالية</button><b style={{ fontSize: 14 }}>صفحة {many ? <input type="number" min={1} max={P.length} value={pi + 1} onChange={e => { const v = +e.target.value; if (v >= 1 && v <= P.length) setPi(v - 1); }} style={{ width: 62, textAlign: "center", fontFamily: "inherit", fontWeight: 900, border: "1.5px solid #cbd5e1", borderRadius: 8 }} /> : maAr(pi + 1)} من {maAr(P.length)}</b><button className="cr-b" disabled={pi <= 0} onClick={() => setPi(i => i - 1)}>السابقة ←</button>{many && <button className="cr-b" disabled={pi <= 0} onClick={() => setPi(0)}>الأولى ⇤</button>}</div>
          {many ? <input type="range" min={0} max={P.length - 1} value={pi} onChange={e => setPi(+e.target.value)} style={{ width: "100%", maxWidth: 820, direction: "rtl" }} /> : P.length > 1 && <div className="cr-chips" style={{ justifyContent: "center" }}>{P.map((_, i) => <button key={i} className={`cr-chip ${i === pi ? "on" : ""}`} style={{ padding: "2px 9px" }} onClick={() => setPi(i)}>{maAr(i + 1)}</button>)}</div>}
          <NoteList p={pi} /><NoteBtn p={pi} />
        </div>
        : (lay === "h" || lay === "g3") ? <div className="cr-grid2" style={{ width: `${W}%`, margin: "0 auto", ...(lay === "g3" ? { gridTemplateColumns: "repeat(3,minmax(0,1fr))" } : {}) }}>{P.map((s, i) => <div key={i} id={`crp-${c.id}-${i}`} style={{ display: "grid", gap: 4 }}><Img i={i} style={{ width: "100%" }} /><NoteList p={i} /><NoteBtn p={i} /></div>)}</div>
        : P.map((s, i) => <div key={i} id={`crp-${c.id}-${i}`} style={{ width: "100%", display: "grid", gap: 4, justifyItems: "center" }}><Img i={i} style={{ width: `${W}%` }} /><NoteList p={i} /><NoteBtn p={i} /></div>))}
      <div ref={endRef} style={{ height: 2, width: "100%" }} />
    </div>
    {zoom && <div className="cr-ov" style={{ alignItems: "flex-start", overflow: "auto", padding: 0 }} onClick={() => setZoom(null)}><img src={zoom} alt="" style={{ width: "max(1100px,100%)", background: "#fff" }} /></div>}
    {nt && <div className="cr-ov" onClick={() => setNt(null)}><div className="cr-md" onClick={e => e.stopPropagation()} dir="rtl"><b style={{ fontSize: 16 }}>💬 ملاحظة على صفحة {maAr(nt.p + 1)}{secOf(nt.p) ? ` — ${secOf(nt.p).t}` : ""}</b>
      <textarea className="cr-in" rows={4} autoFocus value={nt.t} onChange={e => setNt({ ...nt, t: e.target.value })} placeholder="اكتب ملاحظتك أو مقترحك أو استفسارك على هذه الصفحة…" />
      <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>تصل الملاحظة للإدارة مع رقم الصفحة واسمك، ويمكنك إضافة أكثر من ملاحظة.</div>
      <div className="flex gap-2 justify-end"><button className="cr-b" onClick={() => setNt(null)}>إلغاء</button><button className="cr-b pri" onClick={saveNote}>إرسال الملاحظة</button></div></div></div>}
  </div>;
}


function ClassTTPublic({ onBack, ck0 }) {
  const [cks, setCks] = useState(null); const [ck, setCk] = useState(() => { if (ck0) return ck0; try { return localStorage.getItem("pam-jadwal-ck") || ""; } catch { return ""; } });
  useEffect(() => { maGet(TT_NODE).then(a => { const T = ttFresh(a); setCks(Object.keys((T && T.C) || {}).sort((x, y) => x.localeCompare(y, "en", { numeric: true }))); }).catch(() => setCks([])); }, []);
  const [open, setOpen] = useState(false);
  const pick = k => { setCk(k); setOpen(false); try { localStorage.setItem("pam-jadwal-ck", k); } catch {} try { history.replaceState(null, "", "#jadwal-" + k); } catch {} };
  const G = [...new Set((cks || []).map(k => k.split("-")[0]))];
  const share = async () => { const url = location.origin + location.pathname + "#jadwal-" + ck; try { if (navigator.share) await navigator.share({ title: `جدول ${maClassName(ck)}`, url }); else { await navigator.clipboard.writeText(url); alert("✅ نُسخ رابط جدول الفصل"); } } catch {} };
  return <div dir="rtl" style={{ minHeight: "100vh", background: "linear-gradient(180deg,#eff6ff,#f8fafc)", padding: "14px 12px 30px", fontFamily: "Tajawal,inherit" }}>
    <div style={{ maxWidth: 980, margin: "0 auto", display: "grid", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}><img src={SCHOOL_LOGO} alt="" style={{ height: 44, borderRadius: 10, background: "#fff", padding: 3 }} /><div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{SP.name}</div><b style={{ fontSize: 18, color: "#0b2545" }}>🗓️ جدول الحصص للطلاب</b></div>
        {ck && <button onClick={share} style={{ fontFamily: "inherit", fontWeight: 800, border: "1px solid #cbd5e1", background: "#fff", borderRadius: 12, padding: "7px 12px", cursor: "pointer" }}>🔗 مشاركة الرابط</button>}
        <button onClick={onBack} style={{ fontFamily: "inherit", fontWeight: 800, border: "1px solid #cbd5e1", background: "#fff", borderRadius: 12, padding: "7px 12px", cursor: "pointer" }}>🏠 الرئيسية</button></div>
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}><b style={{ fontSize: 14, color: "#0b2545" }}>{ck ? `فصلك: ${maClassName(ck)}` : "اختر فصلك لعرض جدولك 👇"}</b>{ck && <button onClick={() => setOpen(!open)} style={{ fontFamily: "inherit", fontWeight: 800, fontSize: 12.5, border: "1px solid #cbd5e1", background: open ? "#0b2545" : "#fff", color: open ? "#fff" : "#0b2545", borderRadius: 10, padding: "5px 10px", cursor: "pointer" }}>{open ? "إغلاق" : "🔄 تغيير الفصل"}</button>}</div>
        {ck && !open ? null : !cks ? <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 6 }}>⏳</div> : <div style={{ display: "grid", gap: 6, marginTop: 8 }}>{G.map(g => <div key={g} style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><span style={{ fontSize: 12.5, fontWeight: 900, color: "#a16207", minWidth: 92 }}>{(MA_LV[+g - 1] && MA_LV[+g - 1].s) || g} {SP.stageW}</span>{cks.filter(k => k.split("-")[0] === g).map(k => <button key={k} onClick={() => pick(k)} style={{ fontFamily: "inherit", fontWeight: 900, fontSize: 14, minWidth: 54, borderRadius: 12, padding: "7px 12px", cursor: "pointer", border: k === ck ? "2px solid #c9a227" : "1.5px solid #cbd5e1", background: k === ck ? "#0b2545" : "#fff", color: k === ck ? "#fff" : "#334155" }}>فصل {maAr(k.split("-")[1])}</button>)}</div>)}</div>}
      </div>
      {ck && <GuardianTT key={ck} me={{ name: "", ck }} />}
      {!ck && <div style={{ textAlign: "center", color: "#64748b", fontWeight: 800, fontSize: 13 }}>يُحفظ اختيارك على جهازك، فتجد جدولك مباشرة كلما فتحت هذا الرابط.</div>}
    </div></div>;
}


function newStudent(num) {
  return { id: Date.now() + Math.random() * 1000 | 0 + num, num, name: "", nationalId: "", parentPhone: "", grades: {} };
}

function ExcelImportModal({ onImport, onClose }) {
  const [rows, setRows] = useState([]);
  const [nameCol, setNameCol] = useState("");
  const [idCol, setIdCol] = useState("");
  const [headers, setHeaders] = useState([]);
  const [fileName, setFileName] = useState("");
  const fileRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    await loadXLSX();
    const XLSX = window.XLSX;
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(ws, { header: 1 });
    if (data.length < 2) return;
    const hdrs = data[0].map(h => String(h || "").trim());
    setHeaders(hdrs);
    setRows(data.slice(1).filter(r => r.some(c => c)));
    // تخمين الأعمدة
    const nameGuess = hdrs.find(h => h.includes("اسم") || h.includes("الاسم") || h.toLowerCase().includes("name")) || hdrs[0];
    const idGuess = hdrs.find(h => h.includes("هوية") || h.includes("هويه") || h.includes("هوي") || h.includes("رقم") || h.toLowerCase().includes("id")) || "";
    setNameCol(nameGuess || "");
    setIdCol(idGuess || "");
  };

  const handleImport = () => {
    if (!nameCol) return;
    const ni = headers.indexOf(nameCol);
    const ii = idCol ? headers.indexOf(idCol) : -1;
    const students = rows.map((r, i) => ({
      ...newStudent(i + 1),
      num: i + 1,
      name: String(r[ni] || "").trim(),
      nationalId: ii >= 0 ? String(r[ii] || "").trim() : "",
    })).filter(s => s.name);
    onImport(students);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-black text-gray-800 text-lg">📊 استيراد من ملف إكسل</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
        </div>
        <div className="p-5 space-y-4">
          {/* رفع الملف */}
          <div onClick={() => fileRef.current?.click()}
            className="border-2 border-dashed border-blue-300 rounded-xl p-6 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
            <div className="text-4xl mb-2">📂</div>
            <div className="font-bold text-gray-700">{fileName || "اضغط لاختيار ملف إكسل"}</div>
            <div className="text-xs text-gray-400 mt-1">يدعم .xlsx و .xls</div>
            <input ref={fileRef} type="file" accept=".xlsx,.xls" className="hidden" onChange={handleFile} />
          </div>

          {headers.length > 0 && (
            <>
              <div className="bg-blue-50 rounded-xl p-3 text-xs text-blue-700 font-bold">
                ✅ تم قراءة {rows.length} سطر من الملف
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={cx.labelB}>عمود اسم الطالب *</label>
                  <select value={nameCol} onChange={e => setNameCol(e.target.value)}
                    className={cx.input}>
                    <option value="">— اختر العمود —</option>
                    {headers.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <div>
                  <label className={cx.labelB}>عمود رقم الهوية (اختياري)</label>
                  <select value={idCol} onChange={e => setIdCol(e.target.value)}
                    className={cx.input}>
                    <option value="">— لا يوجد —</option>
                    {headers.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              </div>
              {/* معاينة */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-gray-50 px-3 py-2 text-xs font-bold text-gray-600">معاينة أول 5 طلاب:</div>
                <div className="divide-y divide-gray-100">
                  {rows.slice(0, 5).map((r, i) => {
                    const ni = headers.indexOf(nameCol);
                    const ii = idCol ? headers.indexOf(idCol) : -1;
                    return (
                      <div key={i} className="flex items-center justify-between px-3 py-2 text-xs">
                        <span className="font-medium text-gray-800">{ni >= 0 ? String(r[ni] || "—") : "—"}</span>
                        {ii >= 0 && <span className="text-gray-400">{String(r[ii] || "—")}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
        <div className="flex gap-3 px-5 pb-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm font-bold hover:bg-gray-200">إلغاء</button>
          <button onClick={handleImport} disabled={!nameCol || rows.length === 0}
            className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed">
            استيراد {rows.filter(r => r[headers.indexOf(nameCol)]).length} طالب
          </button>
        </div>
      </div>
    </div>
  );
}

function ClassTable({ cls, onUpdateClass, onSave, onSendNote, messages }) {
  const [search, setSearch] = useState("");
  const [editInfo, setEditInfo] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [info, setInfo] = useState({ level: cls.level, section: cls.section, teacher: cls.teacher, semester: cls.semester });

  useEffect(() => {
    const t = setTimeout(() => onSave(cls), 800);
    return () => clearTimeout(t);
  }, [cls.students]);

  const updateName = (sid, name) => onUpdateClass({ ...cls, students: cls.students.map(s => s.id === sid ? { ...s, name } : s) });
  const updateNationalId = (sid, nationalId) => onUpdateClass({ ...cls, students: cls.students.map(s => s.id === sid ? { ...s, nationalId } : s) });
  const updateStudent = (updated) => onUpdateClass({ ...cls, students: cls.students.map(s => s.id === updated.id ? updated : s) });
  const removeStudent = (sid) => {
    if (!confirm("حذف الطالب وجميع تقييماته؟")) return;
    onUpdateClass({ ...cls, students: cls.students.filter(s => s.id !== sid).map((s, i) => ({ ...s, num: i + 1 })) });
  };
  const handleExcelImport = (importedStudents) => {
    const start = cls.students.length;
    onUpdateClass({ ...cls, students: [...cls.students, ...importedStudents.map((s, i) => ({ ...s, num: start + i + 1 }))] });
  };
  const addStudent = () => onUpdateClass({ ...cls, students: [...cls.students, newStudent(cls.students.length + 1)] });
  const addMany = (count) => {
    const start = cls.students.length;
    onUpdateClass({ ...cls, students: [...cls.students, ...Array.from({ length: count }, (_, i) => newStudent(start + i + 1))] });
  };
  const saveInfo = () => {
    const updated = { ...cls, ...info, name: `${info.level} / ${info.section}` };
    onUpdateClass(updated); onSave(updated); setEditInfo(false);
  };

  const filtered = search ? cls.students.filter(s => s.name.includes(search)) : cls.students;

  const handlePrint = () => {
    const rows = cls.students.map(s => {
      const evals = s.evals || [];
      const last = evals[evals.length - 1];
      const lv = EVAL_LEVELS.find(l => l.value === last?.level) || EVAL_LEVELS[0];
      const cats = EVAL_CATEGORIES.map(cat => {
        const d = last?.categories?.[cat.key];
        return d?.text ? `${cat.icon} ${cat.label}: ${d.text}` : null;
      }).filter(Boolean).join(" | ");
      return `<tr>
        <td>${s.num}</td>
        <td style="text-align:right;padding-right:8px">${s.name||"—"}</td>
        <td style="background:${lv.bg||'#fff'};color:${lv.color||'#333'};font-weight:700">${lv.label==="— المستوى —"?"—":lv.label}</td>
        <td style="font-size:10px;text-align:right;padding:4px 8px">${last?.dateH||""} ${last?.day||""}</td>
        <td style="font-size:9px;text-align:right;padding:4px 8px">${cats}</td>
      </tr>`;
    }).join("");
    const w = window.open("", "_blank"); if (!w) return;
    w.document.write(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8">
    <title>سجل التقييم الأسبوعي — ${cls.name}</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Tajawal',Arial,sans-serif;padding:20px;direction:rtl;font-size:12px}
    h1{text-align:center;color:#1B3A6B;font-size:16px;margin-bottom:4px}.sub{text-align:center;color:#666;font-size:10px;margin-bottom:12px}
    table{width:100%;border-collapse:collapse}th,td{border:1px solid #ddd;padding:6px;text-align:center}
    th{background:#1B3A6B;color:#fff}tr:nth-child(odd){background:#f4f7fb}
    .footer{text-align:center;margin-top:20px;font-size:9px;color:#999}
    @page{size:A4;margin:1.5cm}</style></head><body>
    <h1>🏫 سجل التقييم الأسبوعي — ${cls.name||cls.level+" / "+cls.section}</h1>
    <div class="sub">${SP.name} — الفصل ${cls.semester||"—"} — ${cls.teacher||""}</div>
    <table><thead><tr><th>م</th><th>اسم الطالب</th><th>آخر مستوى</th><th>التاريخ</th><th>الملاحظات</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <div style="display:flex;gap:40px;margin-top:20px;font-size:10px">
      <div>توقيع المعلم: __________________</div>
      <div>توقيع مدير المدرسة: __________________</div>
      <div>التاريخ: __________________</div>
    </div>
    <div class="footer">بوابة ${SP.short} الإلكترونية © ١٤٤٧هـ</div>
    </body></html>`);
  };

  return (
    <div>
      {/* بيانات الفصل */}
      <div className="bg-white rounded-2xl shadow-sm border border-blue-100 mb-4 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3" style={{ background: "#1B3A6B" }}>
          <span className="font-bold text-white text-sm">📋 بيانات الفصل والمعلم</span>
          <button onClick={() => setEditInfo(!editInfo)} className="text-xs bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-3 py-1 rounded-lg font-bold">
            {editInfo ? "✕ إلغاء" : "✏️ تعديل"}
          </button>
        </div>
        {editInfo ? (
          <div className="p-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div><label className={cx.label}>المستوى</label>
              <select value={info.level} onChange={e => setInfo(p => ({ ...p, level: e.target.value }))} className={cx.input}>
                {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
              </select></div>
            <div><label className={cx.label}>الشعبة</label>
              <select value={info.section} onChange={e => setInfo(p => ({ ...p, section: e.target.value }))} className={cx.input}>
                {SECTIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select></div>
            <div><label className={cx.label}>اسم المعلم</label>
              <input type="text" value={info.teacher} placeholder="اكتب الاسم" onChange={e => setInfo(p => ({ ...p, teacher: e.target.value }))} className={cx.input} /></div>
            <div><label className={cx.label}>الفصل الدراسي</label>
              <select value={info.semester} onChange={e => setInfo(p => ({ ...p, semester: e.target.value }))} className={cx.input}>
                <option>الأول</option><option>الثاني</option><option>الثالث</option>
              </select></div>
            <div className="col-span-2 sm:col-span-4">
              <button onClick={saveInfo} className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-blue-700">💾 حفظ</button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-4 px-4 py-3 text-sm">
            <span className="text-gray-600">🎓 <b>{cls.level} / {cls.section}</b></span>
            <span className="text-gray-600">👨‍🏫 <b>{cls.teacher || "—"}</b></span>
            <span className="text-gray-600">📅 الفصل <b>{cls.semester || "—"}</b></span>
            <span className="text-gray-600">👨‍🎓 <b>{cls.students.filter(s => s.name).length}</b> طالب</span>
          </div>
        )}
      </div>

      {/* أدوات */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <input type="text" placeholder="🔍 بحث عن طالب..." value={search} onChange={e => setSearch(e.target.value)}
          className="flex-1 min-w-40 px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm bg-white" />
        <button onClick={addStudent} className="bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700">+ طالب</button>
        <button onClick={() => addMany(5)} className="bg-blue-100 text-blue-700 px-4 py-2.5 rounded-xl text-sm font-bold">+ 5</button>
        <button onClick={() => addMany(43)} className="bg-indigo-100 text-indigo-700 px-4 py-2.5 rounded-xl text-sm font-bold">+ كامل</button>
        <button onClick={() => setShowImport(true)} className="bg-green-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-green-700">📊 إكسل</button>
        <button onClick={handlePrint} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-bold">🖨️ طباعة</button>
      </div>
      {showImport && <ExcelImportModal onImport={handleExcelImport} onClose={() => setShowImport(false)} />}

      {/* قائمة الطلاب */}
      {cls.students.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border-2 border-dashed border-blue-200">
          <div className="text-5xl mb-3">👨‍🎓</div>
          <div className="font-bold text-gray-500 mb-3">لا يوجد طلاب في هذا الفصل بعد</div>
          <div className="flex gap-2 justify-center flex-wrap">
            <button onClick={addStudent} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold">+ إضافة طالب</button>
            <button onClick={() => addMany(43)} className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold">+ إضافة فصل كامل</button>
          </div>
        </div>
      ) : (
        <div>
          {/* بطاقات التقييم الأسبوعي */}
          <div className="mb-2 flex items-center justify-between">
            <div className="font-black text-gray-700 text-sm">📊 التقييمات الأسبوعية ({filtered.length} طالب)</div>
            <div className="flex gap-1.5 flex-wrap">
              {EVAL_LEVELS.slice(1).map(l => (
                <span key={l.value} className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: l.bg, color: l.color }}>{l.label}</span>
              ))}
            </div>
          </div>
          {filtered.map(s => (
            <StudentEvalCard key={s.id} student={s} onUpdate={updateStudent} onDelete={removeStudent} onSendNote={onSendNote} messages={messages} />
          ))}
        </div>
      )}
    </div>
  );
}


function cvIssues(D, TS, links) {
  const I = []; const L = ptObj(links);
  TS.forEach(T => { const nm = [...new Set(Object.values(ptObj(D.plan)).filter(r => r && r.tk === T.tk).map(r => String(r.t || "").trim()).filter(Boolean))]; const uniq = nm.filter((x, i) => nm.findIndex(y => cvNorm(y) === cvNorm(x)) === i);
    if (uniq.length > 1) I.push({ k: "mix", T, names: uniq, t: `سجل واحد يضم أكثر من اسم: ${uniq.join(" • ")}` });
    if (!L[T.tk] && cvAmbig(T.name)) I.push({ k: "amb", T, t: `الاسم «${T.name}» ينطبق على أكثر من معلم — اختر صاحبه من القائمة` });
    if (L[T.tk] && D.lic[L[T.tk]] && !(cvNorm(D.lic[L[T.tk]].name) === cvNorm(T.name) || cvFuzzy(cvTok(T.name), cvTok(D.lic[L[T.tk]].name)))) I.push({ k: "bad", T, t: `«${T.name}» مربوط بحساب «${D.lic[L[T.tk]].name}» والاسمان مختلفان` }); });
  const by = {}; TS.forEach(T => { if (L[T.tk]) (by[L[T.tk]] = by[L[T.tk]] || []).push(T); });
  Object.entries(by).forEach(([rid, A]) => { if (A.length > 1) I.push({ k: "dup", T: A[0], t: `الحساب «${ptObj(D.lic[rid]).name || rid}» مربوط بأكثر من سجل: ${A.map(x => x.name).join(" • ")}` }); });
  return I;
}

async function cvSplit(D, T, name) {
  const rows = Object.values(ptObj(D.plan)).filter(r => r && r.tk === T.tk && cvNorm(r.t) === cvNorm(name)); if (!rows.length) return null;
  const nt = "tx" + asmK(name) + "_" + Date.now().toString(36).slice(-3); const o = {}; const plan = { ...D.plan }; const ev = { ...D.ev }; const evOld = { ...ptObj(ev[T.tk]) }; const evNew = {}; const msgs = { ...D.msgs };
  for (const r of rows) { o[`${CV_PLAN}/${r.id}/tk`] = nt; plan[r.id] = { ...r, tk: nt };
    if (evOld[r.v]) { o[`${CV_EVAL}/${nt}/${r.v}`] = evOld[r.v]; o[`${CV_EVAL}/${T.tk}/${r.v}`] = null; evNew[r.v] = evOld[r.v]; delete evOld[r.v]; }
    try { const im = await maGet(`${CV_IMG}/${T.tk}/${r.v}`); if (im) { o[`${CV_IMG}/${nt}/${r.v}`] = im; o[`${CV_IMG}/${T.tk}/${r.v}`] = null; } } catch {} }
  Object.values(msgs).forEach(m => { if (m && m.tk === T.tk && cvNorm(m.name) === cvNorm(name)) { o[`${CV_MSG}/${m.id}/tk`] = nt; msgs[m.id] = { ...m, tk: nt }; } });
  const ok = await cvPatch(o); if (!ok) return null; ev[T.tk] = evOld; ev[nt] = evNew; return { plan, ev, msgs, nt };
}

function cvSeedPlan() {
  const tks = {}; let k = 0; const o = {};
  CV_SEED.forEach(([n, v, wk, date, hij, t, s, p, tm, c]) => { if (!tks[t]) tks[t] = "t" + String(++k).padStart(2, "0"); const id = "v" + String(n).padStart(3, "0"); o[id] = { id, n, v, wk, date, hij, t, s, p, tm, c, tk: tks[t] }; });
  return o;
}

const CV_SGC = [["#0e7490", "#cffafe"], ["#4338ca", "#e0e7ff"], ["#15803d", "#dcfce7"], ["#9f1239", "#ffe4e6"], ["#a16207", "#fef9c3"], ["#7c3aed", "#ede9fe"], ["#0f766e", "#ccfbf1"], ["#be185d", "#fce7f3"]];

const cvSubC = (s, all) => CV_SGC[Math.max(0, all.indexOf(s)) % CV_SGC.length];

function cvSchedHtml(D, TS, o) {
  const k = maKey(new Date()); const subs = [...new Set(TS.map(t => t.s || ""))];
  const ok = (r, e) => o.flt === "done" ? !!e.fin : o.flt === "todo" ? !e.fin : true;
  const L = TS.filter(t => t.vis.some(r => ok(r, ptObj(ptObj(D.ev[t.tk])[r.v])))).sort((a, b) => String(a.s).localeCompare(String(b.s), "ar") || a.name.localeCompare(b.name, "ar"));
  const all = TS.flatMap(t => t.vis.map(r => ptObj(ptObj(D.ev[t.tk])[r.v]))); const nDone = all.filter(e => e.fin).length;
  const cell = (t, r) => { const e = ptObj(ptObj(D.ev[t.tk])[r.v]); if (!r || !ok(r, e)) return `<td class="c" style="color:#cbd5e1">—</td>`; const dt = maDate(r.date); const ov = e.fin ? obOverall(e) : null;
    const st = e.fin ? `<div class="sc" style="background:#dcfce7;color:#15803d;margin-top:2px">✔ نُفذت${o.res && ov ? ` • ${ov[0]}` : ""}</div>` : r.date < k ? `<div class="sc" style="background:#fee2e2;color:#b91c1c;margin-top:2px">لم تُنفذ</div>` : `<div class="sc" style="background:#eef2ff;color:#3730a3;margin-top:2px">مجدولة</div>`;
    return `<td class="c" style="${e.fin ? "background:#f0fdf4" : ""}">${o.dates ? `<b>${maDay(dt)}</b><br>${cvHij(r.hij)}<br><span style="color:#475569">${r.p ? `الحصة ${r.p}` : ""}${r.tm ? ` • <span dir="ltr">${cvTm(r.tm)}</span>` : ""}<br>${cvCls(r.c)}</span>` : ""}${o.st ? st : ""}</td>`; };
  return `<section class="pg">${pxHead(`${maDay(new Date())}<br>${maHijri(new Date())}`)}<div class="tt"><span>جدول الزيارات الصفية — ${o.flt === "done" ? "الزيارات المنفذة" : o.flt === "todo" ? "الزيارات المتبقية" : "الفصل الدراسي الأول ١٤٤٨هـ"}</span></div>
  <div class="res" style="grid-template-columns:repeat(4,1fr)"><div><b>${maAr(TS.length)}</b>معلماً</div><div><b>${maAr(all.length)}</b>زيارة مجدولة</div><div><b style="color:#15803d">${maAr(nDone)}</b>زيارة منفذة</div><div><b style="color:#b45309">${maAr(all.length - nDone)}</b>متبقية</div></div>
  <table style="font-size:9px"><thead><tr><th style="width:4%">م</th><th style="width:17%">المعلم</th><th style="width:12%">المادة</th><th>الزيارة الأولى</th><th>الزيارة الثانية</th><th>الزيارة الثالثة</th>${o.res ? `<th style="width:9%">المتوسط</th>` : ""}</tr></thead><tbody>${L.map((t, i) => { const C = cvSubC(t.s || "", subs); const E = ptObj(D.ev[t.tk]); const av = t.vis.map(r => ptObj(E[r.v])).filter(e => e.fin).map(e => obAvg(e)).filter(x => x != null); const m = av.length ? av.reduce((a, x) => a + x, 0) / av.length : null;
    return `<tr><td class="c">${maAr(i + 1)}</td><td><b>${ptEsc(t.name)}</b></td><td class="c"><span class="sc" style="background:${C[1]};color:${C[0]}">${ptEsc(t.s || "")}</span></td>${[1, 2, 3].map(v => cell(t, t.vis.find(r => r.v === v))).join("")}${o.res ? `<td class="c"><b>${m == null ? "—" : maAr(Math.round(m / 4 * 1000) / 10) + "٪"}</b></td>` : ""}</tr>`; }).join("")}</tbody></table>
  ${vsRow()}</section>`;
}

function CvSchedPrint({ D, TS }) {
  const [o, setO] = useState({ flt: "all", dates: true, st: true, res: false });
  const html = cvSchedHtml(D, TS, o);
  return <div className="grid gap-3" dir="rtl">
    <div className="ma-card p-3 flex gap-3 flex-wrap items-center"><b>🖨 طباعة جدول الزيارات</b>
      {[["all", "كل الزيارات"], ["done", "المنفذة فقط"], ["todo", "المتبقية فقط"]].map(([k, l]) => <button key={k} className={`ma-tab ${o.flt === k ? "on" : ""}`} onClick={() => setO({ ...o, flt: k })}>{l}</button>)}
      {[["dates", "التواريخ والحصص والفصول"], ["st", "حالة التنفيذ"], ["res", "النتيجة والتقدير"]].map(([k, l]) => <label key={k} style={{ display: "inline-flex", gap: 5, alignItems: "center", fontWeight: 800, fontSize: 13 }}><input type="checkbox" checked={o[k]} onChange={e => setO({ ...o, [k]: e.target.checked })} />{l}</label>)}
      <button className="ma-btn gold" style={{ marginInlineStart: "auto" }} onClick={() => pxOpen(html, "جدول الزيارات الصفية", true)}>🖨 طباعة</button></div>
    <div className="ma-card" style={{ padding: 10, overflowX: "auto" }}><div style={{ minWidth: 900 }}><style>{`.cvsp table{width:100%;border-collapse:collapse}.cvsp th{background:#0d4f3c;color:#fff;padding:6px;font-size:12px}.cvsp td{border:1px solid #e2e8f0;padding:5px 6px;font-size:12px}.cvsp .c{text-align:center}.cvsp .sc{display:inline-block;border-radius:99px;padding:1px 8px;font-weight:800;font-size:11px}.cvsp .hd,.cvsp .sg{display:none}.cvsp .tt{text-align:center;margin:4px 0 8px}.cvsp .tt span{display:inline-block;background:linear-gradient(135deg,#0d4f3c,#12305a);color:#fff;font-weight:800;padding:6px 20px;border-radius:10px}.cvsp .res{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:8px}.cvsp .res div{border:1px solid #e2e8f0;border-radius:10px;text-align:center;padding:6px;font-weight:700;font-size:12px}.cvsp .res b{display:block;font-size:18px}`}</style><div className="cvsp" dangerouslySetInnerHTML={{ __html: html }} /></div></div>
  </div>;
}

function CvTeacherFiles({ D, TS, by }) {
  const [S, setS] = useState(null); const [cf, setCf] = useState({}); const [q, setQ] = useState("");
  useEffect(() => { Promise.all([maGet(CV_SIG), maGet(HFX_CFG)]).then(([a, c]) => { const A = ptObj(a); setS(A); setCf(ptObj(c)); const up = {}; Object.entries(A).forEach(([tk, x]) => { if (x && x.sig && !x.seenA) up[`${CV_SIG}/${tk}/seenA`] = Date.now(); }); if (Object.keys(up).length) fbPatch(up); }); }, []);
  if (!S) return <div className="ma-card p-6 text-center font-bold text-gray-400">⏳</div>;
  const L = TS.filter(t => !q || cvNorm(t.name).includes(cvNorm(q)) || cvNorm(t.s).includes(cvNorm(q))).sort((a, b) => a.name.localeCompare(b.name, "ar"));
  const send = async (t, re) => { const v = { ...ptObj(S[t.tk]), req: Date.now(), rBy: by, ...(re ? { sig: null, at: null, seenA: null } : {}) }; Object.keys(v).forEach(k => v[k] == null && delete v[k]); const ok = await maPut(`${CV_SIG}/${t.tk}`, v); if (ok) setS(x => ({ ...x, [t.tk]: v })); else alert("تعذّر الإرسال"); };
  const sendAll = async () => { const L2 = L.filter(t => t.vis.some(r => ptObj(ptObj(D.ev[t.tk])[r.v]).fin) && !ptObj(S[t.tk]).req); if (!L2.length) { alert("لا يوجد معلمون جدد لديهم زيارات منفذة"); return; } if (!confirm(`إرسال الخلاصة للتوقيع إلى ${maAr(L2.length)} معلماً؟`)) return; const up = {}; const now = Date.now(); L2.forEach(t => { up[`${CV_SIG}/${t.tk}/req`] = now; up[`${CV_SIG}/${t.tk}/rBy`] = by; }); const ok = await fbPatch(up); if (ok) setS(x => { const n = { ...x }; L2.forEach(t => { n[t.tk] = { ...ptObj(n[t.tk]), req: now, rBy: by }; }); return n; }); };
  const nSig = L.filter(t => ptObj(S[t.tk]).sig).length, nReq = L.filter(t => ptObj(S[t.tk]).req && !ptObj(S[t.tk]).sig).length;
  return <div className="grid gap-3" dir="rtl">
    <div className="ma-card p-3 flex gap-2 flex-wrap items-center"><b>👤 خلاصة كل معلم والتوقيع</b><span className="sc-badge" style={{ background: "#dcfce7", color: "#15803d" }}>✍️ وقّع {maAr(nSig)}</span><span className="sc-badge" style={{ background: "#fef3c7", color: "#92400e" }}>⏳ بانتظار {maAr(nReq)}</span>
      <input className="ma-inp" style={{ flex: "1 1 180px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="بحث…" /><button className="ma-btn pri" onClick={sendAll}>📨 إرسال للجميع (من لديه زيارة منفذة)</button><button className="ma-btn gold" onClick={() => pxOpen(L.map(t => cvTeacherHtml(t, ptObj(D.ev[t.tk]), ptObj(S[t.tk]), cf)).join(""), "خلاصة الزيارات الصفية")}>🖨 طباعة الكل</button></div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 10 }}>{L.map(t => { const E = ptObj(D.ev[t.tk]); const done = t.vis.filter(r => ptObj(E[r.v]).fin); const av = done.map(r => obAvg(ptObj(E[r.v]))).filter(x => x != null); const m = av.length ? av.reduce((a, x) => a + x, 0) / av.length : null; const lv = obLvOfAvg(m); const sg = ptObj(S[t.tk]);
      return <div key={t.tk} className="ma-card p-3 grid gap-2" style={{ borderTop: `4px solid ${lv ? OB_LV[lv][1] : "#cbd5e1"}` }}>
        <div className="flex items-center gap-2"><b style={{ flex: 1 }}>{t.name}</b><small style={{ color: "#64748b", fontWeight: 800 }}>{t.s}</small></div>
        <div className="flex gap-1 flex-wrap">{t.vis.map(r => { const e = ptObj(E[r.v]); const ov = e.fin ? obOverall(e) : null; return <span key={r.v} className="sc-badge" style={{ background: ov ? ov[2] : e.fin ? "#dcfce7" : "#f1f5f9", color: ov ? ov[1] : e.fin ? "#15803d" : "#64748b" }}>{CV_VN[r.v - 1]}: {ov ? ov[0] : e.fin ? "منفذة" : "—"}</span>; })}</div>
        <div style={{ fontSize: 13, fontWeight: 800 }}>المتوسط: {m == null ? "—" : `${maAr(Math.round(m / 4 * 1000) / 10)}٪`} {lv ? `• ${OB_LV[lv][0]}` : ""}</div>
        <div style={{ borderRadius: 10, padding: "6px 10px", fontSize: 12.5, fontWeight: 800, background: sg.sig ? "#ecfdf5" : sg.req ? "#fffbeb" : "#f8fafc", color: sg.sig ? "#15803d" : sg.req ? "#92400e" : "#64748b", display: "flex", alignItems: "center", gap: 8 }}>{sg.sig ? <><span>✍️ وقّع {maHijri(new Date(sg.at))}</span><img src={sg.sig} alt="" style={{ height: 30, marginInlineStart: "auto", background: "#fff", borderRadius: 6 }} /></> : sg.req ? `⏳ أُرسلت للتوقيع ${maHijri(new Date(sg.req))}` : "لم تُرسل للتوقيع بعد"}</div>
        {done.length > 0 && <div className="flex gap-1 flex-wrap">{done.map(r => <button key={r.v} className="ma-btn" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => obPrintTeacher(t, D, TS.indexOf(t), { only: r.v })}>🖨 استمارة {CV_VN[r.v - 1]}</button>)}</div>}
        <div className="flex gap-2 flex-wrap"><button className="ma-btn" onClick={() => pxOpen(cvTeacherHtml(t, E, sg, cf), `خلاصة الزيارات — ${t.name}`)}>🖨 طباعة الخلاصة</button>{!sg.sig ? <button className="ma-btn pri" disabled={!done.length} onClick={() => send(t)}>{sg.req ? "🔁 إعادة الإرسال" : "📨 إرسال للتوقيع"}</button> : <button className="ma-btn" onClick={() => confirm("طلب توقيع جديد بعد تحديث الخلاصة؟") && send(t, true)}>🔁 طلب توقيع جديد</button>}</div></div>; })}</div>
  </div>;
}

async function cvRecordPrint(D, TS, say) {
  const L = TS.flatMap(T => T.vis.map(r => ({ T, r, e: ptObj(ptObj(D.ev[T.tk])[r.v]) }))).filter(o => o.e.fin).sort((a, b) => String(a.r.date).localeCompare(String(b.r.date)) || a.T.name.localeCompare(b.T.name, "ar"));
  if (!L.length) { alert("لا توجد زيارات منفّذة ومعتمدة بعد"); return; }
  say && say(`⏳ جارٍ تجهيز سجل ${maAr(L.length)} زيارة منفّذة…`);
  const IM = await Promise.all(L.map(async o => { try { const [a, t] = await Promise.all([maGet(`${CV_IMG}/${o.T.tk}/${o.r.v}/a`), maGet(`${CV_IMG}/${o.T.tk}/${o.r.v}/t`)]); return { a: maArr(a), t: maArr(t) }; } catch { return { a: [], t: [] }; } }));
  const nT = new Set(L.map(o => o.T.tk)).size; const n3 = L.filter(o => obIsS3(o.e)).length; const LV = {}; L.forEach(o => { const ov = obOverall(o.e); if (ov) LV[ov[0]] = (LV[ov[0]] || 0) + 1; });
  const cover = xcCover({ title: "سجل الزيارات الصفية", sub: "متابعة الممارسات التعليمية داخل الصف وتقديم التوصيات والدعم للمعلمين", icon: "🎯", pal: ["#0b2545", "#3b3a7a", "#0f766e"], quote: "الزيارة الصفية شراكة مهنية بين الزائر والمعلم، غايتها تجويد التعلّم ونموّ الممارسة، وتُوثَّق وفق استمارة الزيارة الصفية المعتمدة EA-PS-S-003.", stats: [[maAr(L.length), "زيارة منفّذة"], [maAr(nT), "معلماً"], [maAr(n3), "بالاستمارة المعتمدة"]] });
  const idx = `<section class="xi" style="--a2:#3b3a7a">${xcIdxHead("فهرس الزيارات المنفّذة")}<h2>📑 فهرس سجل الزيارات الصفية المنفّذة</h2><div class="kp"><span><b>${maAr(L.length)}</b> زيارة</span><span><b>${maAr(nT)}</b> معلماً</span>${Object.entries(LV).map(([k, n]) => `<span><b>${maAr(n)}</b> ${ptEsc(k)}</span>`).join("")}</div>
  <table><thead><tr><th>م</th><th>المعلم</th><th>المادة</th><th>الزيارة</th><th>اليوم والتاريخ</th><th>الفصل</th><th>النموذج</th><th>التقدير العام</th></tr></thead><tbody>${L.map((o, i) => { const ov = obOverall(o.e); return `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(o.T.name)}</td><td>${ptEsc(o.T.s || "")}</td><td>${CV_VN[o.r.v - 1] || ""}</td><td>${maDay(maDate(o.r.date))} ${cvHij(o.r.hij)}</td><td>${ptEsc(cvCls(o.r.c))}</td><td>${obIsS3(o.e) ? "EA-PS-S-003" : "بطاقة الملاحظة"}</td><td>${ov ? `<b style="color:${ov[1]}">${ov[3]} ${ptEsc(ov[0])}</b>` : "—"}</td></tr>`; }).join("")}</tbody></table>
  <div style="display:flex;justify-content:space-around;margin-top:8mm;font-weight:900;color:#0b2545"><div>وكيل الشؤون التعليمية<br>..................</div><div>مدير المدرسة<br>..................</div></div></section>`;
  const pages = L.map((o, i) => `<section class="pg">${obVisitHTML(o.T, o.r, o.e, IM[i] || { a: [], t: [] })}${obIsS3(o.e) ? "" : `${cvQuickHtml(o.e)}<div class="sg"><div>المعلم<br><b class="pn">${ptEsc(o.T.name)}</b><span>............</span></div><div>الزائر<br><b class="pn">${ptEsc(o.e.by || "")}</b><span>............</span></div></div>`}${vsRow(["sup", "mgr"])}</section>`).join("");
  obOpen(cover + idx + pages, "سجل الزيارات الصفية");
  say && say("");
}

function ClassVisitsPage({ by = "الإدارة" }) {
  const [D, setD] = useState(null); const [tab, setTab] = useState(() => { try { const t = localStorage.getItem("cv-tab"); if (t) { localStorage.removeItem("cv-tab"); return t; } } catch {} return "plan"; }); const [msg, setMsg] = useState("");
  const [tk, setTk] = useState(null); const [vn, setVn] = useState(1); const [f, setF] = useState({ q: "", v: "", st: "" }); const [mv, setMv] = useState(null);
  const toast = t => { setMsg(t); clearTimeout(toast.t); toast.t = setTimeout(() => setMsg(""), 3000); };
  const load = async () => { const d = await cvLoad(); if (!Object.keys(d.plan).length) { const p0 = cvSeedPlan(); const p = { ...p0, ...cvReflow(p0, {}, "2026-09-30", typeof TT_SAMPLE !== "undefined" ? TT_SAMPLE : null, TT_DEF_TIMES) }; d.cfg.resched = "2026-09-30"; cvPatch({ [`${CV_CFG}/resched`]: "2026-09-30" }); const ok = await maPut(CV_PLAN, p); if (ok) d.plan = p; const links = {}; cvTeachers(p).forEach(T => { const rid = cvMatch(T.name, d.lic); if (rid) links[T.tk] = rid; }); d.cfg.links = links; await cvPatch({ [`${CV_CFG}/links`]: links }); } setD(d); };
  useEffect(() => { load(); }, []);
  useEffect(() => { if (!D) return; try { const o = JSON.parse(localStorage.getItem("cv-open") || "null"); if (o && o.tk && Date.now() - (o.at || 0) < 180000) { localStorage.removeItem("cv-open"); setTk(o.tk); setVn(o.v || 1); setTab("eval"); } } catch {} }, [!!D]);
  if (!D) return <div className="ma-card p-10 text-center font-bold text-gray-400">⏳ جاري تحميل الزيارات الصفية…</div>;
  const TS = cvTeachers(D.plan); const k = maKey(new Date());
  const all = Object.values(D.plan).filter(Boolean).sort((a, b) => a.date.localeCompare(b.date) || a.n - b.n);
  const evOf = r => ptObj(ptObj(D.ev[r.tk])[r.v]);
  const done = all.filter(r => cvTotal(evOf(r)) != null).length, late = all.filter(r => cvStatus(r, evOf(r))[0] === "late").length;
  const todayL = all.filter(r => r.date === k); const next = all.find(r => r.date > k); const reqs = all.filter(r => r.req && r.req.st === "new"); const nMsg = ptVals(D.msgs).filter(m => m.st !== "done").length;
  const shareTxt = `🎯 الزيارات الصفية — ${SP.name}\nزملائي المعلمين: يمكنكم معرفة مواعيد زياراتكم الصفية وتقييمكم وعناصر التقييم، مع تنبيه قبل الزيارة، عبر الرابط التالي برقم الهوية:\n${cvLink()}`;
  const T = tk && TS.find(x => x.tk === tk);
  return (
    <div className="ma pt px-2 md:px-4 py-4" dir="rtl">
      <style>{MA_CSS + PT_CSS + IN_CSS + CV_CSS}</style>
      <div className="grid gap-4" style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div className="in-hero" style={{ background: "linear-gradient(135deg,#064e3b,#0f766e 55%,#0891b2)" }}>
          <div style={{ position: "relative", zIndex: 1 }} className="flex items-center gap-3 flex-wrap">
            <div style={{ width: 58, height: 58, borderRadius: 18, background: "rgba(255,255,255,.16)", display: "grid", placeItems: "center", fontSize: 30 }}>🎯</div>
            <div style={{ flex: "1 1 220px", minWidth: 0 }}><div style={{ fontSize: 21, fontWeight: 900 }}>رصد الملاحظات الصفية — ١٤٤٨هـ</div><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9 }}>الفصل الدراسي الأول • {maAr(TS.length)} معلماً × ٣ زيارات • رصد بطاقة الملاحظة الصفية (١٢ مؤشراً • ١٧ عنصراً)</div></div>
            <div className="flex gap-2 flex-wrap"><a className="ma-btn" style={{ textDecoration: "none", background: "#25d366", color: "#fff", border: "none" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(shareTxt)}`}>💬 إرسال رابط المعلمين</a><button className="ma-btn" style={{ background: "rgba(255,255,255,.18)", color: "#fff", borderColor: "rgba(255,255,255,.35)" }} onClick={() => { try { navigator.clipboard.writeText(cvLink()); toast("📋 نُسخ الرابط: " + cvLink()); } catch { window.prompt("انسخ الرابط:", cvLink()); } }}>🔗 نسخ الرابط</button><button className="ma-btn" style={{ background: "#c9a227", color: "#0b2545", border: "none", fontWeight: 900 }} onClick={() => cvRecordPrint(D, TS, toast)}>📚 طباعة سجل الزيارات المنفّذة</button></div>
          </div>
          <div className="pt-kpis" style={{ marginTop: 14, position: "relative", zIndex: 1 }}>
            {[["✅", `${maAr(done)} / ${maAr(all.length)}`, "زيارة منفذة"], ["📌", maAr(todayL.length), "زيارات اليوم"], ["🔄", maAr(late), "تحتاج تعويضاً"], ["📨", maAr(reqs.length + nMsg), "طلبات وملاحظات"], ["⏭️", next ? `${maDay(maDate(next.date))} ${cvHij(next.hij)}` : "—", next ? `القادمة: ${next.t}` : "لا زيارات قادمة"]].map((x, i) => <div key={i} style={{ background: "rgba(255,255,255,.14)", borderRadius: 16, padding: "10px 12px" }}><div style={{ fontSize: 12, fontWeight: 800, opacity: .85 }}>{x[0]} {x[2]}</div><div style={{ fontSize: i === 3 ? 14 : 22, fontWeight: 900 }}>{x[1]}</div></div>)}
          </div>
        </div>
        <div className="ma-tabs">{[["plan", "📅 جدول الزيارات"], ["add", "➕ اختيار المعلم وإضافة زيارة"], ["eval", "🔭 رصد الملاحظة"], ["msg", `📨 ملاحظات وطلبات المعلمين${nMsg + reqs.length ? ` (${maAr(nMsg + reqs.length)})` : ""}`], ["ind", "🏁 التقييم النهائي وأبرز الملاحظات"], ["sched", "🖨 طباعة جدول الزيارات"], ["appr", "📋 جدول الزيارات المعتمدة"], ["tfile", "👤 خلاصة كل معلم والتوقيع"], ["vsig", "✍️ المعتمدون والتوقيعات"], ["cfg", "🔗 ربط المعلمين والإعدادات"]].map(([x, l]) => <button key={x} className={`ma-tab ${tab === x ? "on" : ""}`} onClick={() => setTab(x)}>{l}</button>)}</div>
        {tab === "plan" && !D.cfg.resched && <div className="ma-card p-3 flex items-center gap-2 flex-wrap" style={{ background: "#faf5ff", border: "2px dashed #a78bfa" }}><b>↪️ لبدء الزيارات من الأربعاء ١٩/٤/١٤٤٨هـ مع اختيار الحصص من جدول كل معلم:</b><button className="ma-btn pri" onClick={() => setTab("cfg")}>فتح أداة إعادة الجدولة</button></div>}
        {tab === "plan" && reqs.length > 0 && <CvReqs D={D} setD={setD} reqs={reqs} toast={toast} setMv={setMv} />}
        {tab === "plan" && <CvPlan D={D} all={all} evOf={evOf} f={f} setF={setF} openEval={(r) => { setTk(r.tk); setVn(r.v); setTab("eval"); }} setMv={setMv} by={by} />}
        {tab === "add" && <CvAdd D={D} setD={setD} toast={toast} by={by} />}
        {tab === "eval" && <ObsEval D={D} setD={setD} TS={TS} T={T} setTk={setTk} vn={vn} setVn={setVn} by={by} toast={toast} />}
        {tab === "msg" && <><CvReqs D={D} setD={setD} reqs={reqs} toast={toast} setMv={setMv} /><CvMsgs D={D} setD={setD} toast={toast} /></>}
        {tab === "ind" && <ObsInd D={D} setD={setD} TS={TS} by={by} toast={toast} openT={t => { setTk(t); setTab("eval"); }} />}
        {tab === "appr" && <CvApproved D={D} TS={TS} />}
        {tab === "sched" && <CvSchedPrint D={D} TS={TS} />}
        {tab === "tfile" && <CvTeacherFiles D={D} TS={TS} by={by} />}
        {tab === "vsig" && <VsSigCfg />}
        {tab === "cfg" && <><CvResched D={D} setD={setD} toast={toast} /><CvCfg D={D} setD={setD} TS={TS} toast={toast} /></>}
      </div>
      {mv && <CvMove D={D} setD={setD} r={mv} close={() => setMv(null)} toast={toast} />}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}

function CvPlan({ D, all, evOf, f, setF, openEval, setMv, by }) {
  const L = all.filter(r => (!f.v || r.v === +f.v) && (!f.q || r.t.includes(f.q) || r.s.includes(f.q)) && (!f.st || cvStatus(r, evOf(r))[0] === f.st));
  const byWk = {}; L.forEach(r => (byWk[r.wk] = byWk[r.wk] || []).push(r));
  const k = maKey(new Date());
  const print = () => inOpen(`<section class="pg">${inHdr("جدول الزيارات الصفية وفق التقويم الدراسي وجداول الحصص", "العام الدراسي ١٤٤٨هـ<br>الفصل الدراسي الأول")}<table><thead><tr><th>م</th><th>الأسبوع</th><th>اليوم</th><th>التاريخ الهجري</th><th>المعلم</th><th>التخصص</th><th>الحصة</th><th>الوقت</th><th>الصف</th><th>التنفيذ</th></tr></thead><tbody>${[1, 2, 3].map(v => `<tr><td colspan="10" class="r" style="background:#f0fdfa;font-weight:900">الزيارة ${CV_VN[v - 1]}</td></tr>` + L.filter(r => r.v === v).map(r => { const t = cvTotal(evOf(r)); const o = obOverall(evOf(r)); return `<tr><td>${maAr(r.n)}</td><td>الأسبوع ${maAr(r.wk)}</td><td>${maDay(maDate(r.date))}</td><td>${cvHij(r.hij)}</td><td class="r"><b>${ptEsc(r.t)}</b></td><td>${ptEsc(r.s)}</td><td>${ptEsc(r.p)}</td><td>${ptEsc(cvTm(r.tm) || "—")}</td><td>${ptEsc(cvCls(r.c))}</td><td>${t != null ? `✓ ${o ? o[0] : "منفذة"}` : ""}</td></tr>`; }).join("")).join("")}</tbody></table><div style="font-size:10px;margin-top:6px"><b>أيام التعويض:</b> ${D.cfg.comp.map(c => `${maDay(maDate(c[0]))} ${cvHij(c[1])}`).join(" • ")}</div>${vsRow()}</section>`, "جدول الزيارات", `@page{size:A4 landscape;margin:7mm}`);
  return (
    <div className="grid gap-3">
      <div className="ma-card p-3 flex gap-2 flex-wrap items-center">
        {[["", "الكل"], ["1", "الزيارة الأولى"], ["2", "الثانية"], ["3", "الثالثة"]].map(([v, l]) => <button key={v} className={`in-chip ${f.v === v ? "on" : ""}`} onClick={() => setF({ ...f, v })}>{l}</button>)}
        <select className="ma-inp" style={{ width: 160, height: 36 }} value={f.st} onChange={e => setF({ ...f, st: e.target.value })}><option value="">كل الحالات</option><option value="today">📌 اليوم</option><option value="soon">⏳ قادمة</option><option value="done">✅ منفذة</option><option value="late">🔄 تحتاج تعويضاً</option></select>
        <input className="ma-inp" style={{ width: 170, height: 36 }} placeholder="🔍 معلم أو تخصص" value={f.q} onChange={e => setF({ ...f, q: e.target.value })} />
        <button className="ma-btn" style={{ marginRight: "auto" }} onClick={print}>🖨️ طباعة الجدول</button>
      </div>
      {Object.keys(byWk).sort((a, b) => a - b).map(w => (
        <div key={w} className="ma-card p-3">
          <div className="flex items-center gap-2 mb-2"><b style={{ fontSize: 14.5 }}>🗓️ الأسبوع {maAr(w)}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{cvHij(byWk[w][0].hij)} – {cvHij(byWk[w][byWk[w].length - 1].hij)}</span></div>
          <div className="grid gap-2">{byWk[w].map(r => { const e = evOf(r); const st = cvStatus(r, e); const g = obOverall(e); const pg = obProg(e); return (
            <div key={r.id} className="in-row" style={{ borderRight: `5px solid ${st[2]}`, background: r.date === k ? "#faf5ff" : "#fff" }}>
              <div style={{ width: 86, textAlign: "center" }}><div style={{ fontSize: 12, fontWeight: 900, color: st[2] }}>{maDay(maDate(r.date))}</div><div style={{ fontSize: 12.5, fontWeight: 900 }}>{cvHij(r.hij)}</div>{maOff(r.date) && !evOf(r).fin && <div title={maOffName(r.date)} style={{ fontSize: 10.5, fontWeight: 900, color: "#78350f", background: "#fde68a", borderRadius: 8, marginTop: 2 }}>🌴 إجازة</div>}</div>
              <div style={{ flex: "1 1 200px", minWidth: 0 }}><b style={{ fontSize: 14 }}>{r.t}</b><div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>{r.s} • الحصة {r.p}{r.tm ? ` (${cvTm(r.tm)})` : ""} • {cvCls(r.c)} • الزيارة {CV_VN[r.v - 1]}</div></div>
              <span className="in-fl" style={{ background: st[3], color: st[2] }}>{st[1]}</span>{g && <span className="in-fl" style={{ background: g[2], color: g[1] }}>{g[3]} {g[0]}</span>}{!e.fin && pg > 0 && <span className="in-fl" style={{ background: "#ede9fe", color: "#6d28d9" }}>🔭 رُصد {maAr(pg)}/{maAr(obItemsOf(e).length)}</span>}{e.pub ? <span className="in-fl" style={{ background: "#dbeafe", color: "#1d4ed8" }}>👁 منشور</span> : null}{e.ack ? <span className="in-fl" style={{ background: "#dcfce7", color: "#15803d" }}>✍️ اطّلع</span> : null}{r.moved ? <span className="in-fl" style={{ background: "#ede9fe", color: "#6d28d9" }}>🔁 مؤجلة</span> : null}{r.req && r.req.st === "new" ? <span className="in-fl" style={{ background: "#fef3c7", color: "#92400e" }}>⏸️ طلب تأجيل</span> : null}{r.tn ? <span className="in-fl" title={r.tn} style={{ background: "#f0fdfa", color: "#0f766e" }}>🗒️ ملاحظة المعلم</span> : null}
              <div className="flex gap-1"><button className="ma-btn pri" onClick={() => openEval(r)}>🔭 رصد</button><button className="ma-btn" onClick={() => setMv(r)}>📆 تعديل الموعد</button></div>
            </div>); })}</div>
        </div>))}
      {!L.length && <div className="ma-card p-8 text-center font-bold text-gray-400">لا توجد زيارات مطابقة</div>}
    </div>
  );
}

function CvReqs({ D, setD, reqs, toast, setMv }) {
  const decide = async (r, ok) => {
    let note = ""; if (!ok) { note = window.prompt("سبب عدم القبول (اختياري):", "") || ""; }
    const req = { ...r.req, st: ok ? "ok" : "no", dec: Date.now(), note };
    const v = ok && r.req.pref ? { ...r, date: r.req.pref[0], hij: r.req.pref[1], moved: r.moved || r.date, req } : { ...r, req };
    const res = await maPut(`${CV_PLAN}/${r.id}`, v); if (res) setD(d => ({ ...d, plan: { ...d.plan, [r.id]: v } }));
    toast(res ? (ok ? (r.req.pref ? "✅ قُبل التأجيل ونُقلت الزيارة" : "✅ قُبل — حدّد الموعد الجديد") : "تم الرفض") : "⚠️ تعذّر الحفظ");
    if (res && ok && !r.req.pref) setMv(v);
  };
  if (!reqs.length) return null;
  return <div className="ma-card p-3 grid gap-2" style={{ border: "2px solid #f59e0b", background: "#fffbeb" }}><b style={{ fontSize: 15 }}>⏸️ طلبات تأجيل من المعلمين ({maAr(reqs.length)})</b>
    {reqs.map(r => <div key={r.id} className="in-row" style={{ background: "#fff" }}><div style={{ flex: "1 1 240px", minWidth: 0 }}><b>{r.t}</b> <span style={{ fontSize: 12, color: "#64748b", fontWeight: 800 }}>— الزيارة {CV_VN[r.v - 1]} • {maDay(maDate(r.date))} {cvHij(r.hij)} • الحصة {r.p}</span><div style={{ fontSize: 13, fontWeight: 700 }}>📝 {r.req.reason}</div>{r.req.pref && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#0f766e" }}>📅 يقترح: {maDay(maDate(r.req.pref[0]))} {cvHij(r.req.pref[1])}</div>}<div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700 }}>{ptWhen(r.req.at)}</div></div><div className="flex gap-1"><button className="ma-btn pri" onClick={() => decide(r, true)}>✅ قبول{r.req.pref ? " ونقل" : ""}</button><button className="ma-btn" onClick={() => decide(r, false)}>❌ رفض</button></div></div>)}</div>;
}

function CvMsgs({ D, setD, toast }) {
  const [rp, setRp] = useState({}); const [flt, setFlt] = useState("new");
  const L = ptVals(D.msgs).filter(m => flt === "all" || (flt === "new" ? m.st !== "done" : m.st === "done")).sort((a, b) => b.at - a.at);
  const reply = async (m, done) => { const v = { ...m, reply: (rp[m.id] != null ? rp[m.id] : m.reply || "").trim(), st: done ? "done" : "new", rat: Date.now() }; const ok = await maPut(`${CV_MSG}/${m.id}`, v); if (ok) setD(d => ({ ...d, msgs: { ...d.msgs, [m.id]: v } })); toast(ok ? "✅ تم الحفظ — يظهر الرد للمعلم" : "⚠️ تعذّر الحفظ"); };
  const tn = Object.values(D.plan).filter(r => r && r.tn && r.date >= maKey(new Date())).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="grid gap-3">
      {tn.length > 0 && <div className="ma-card p-3 grid gap-2"><b style={{ fontSize: 15 }}>🗒️ ملاحظات المعلمين للزائر (زيارات قادمة)</b>{tn.map(r => <div key={r.id} className="in-row"><div style={{ width: 90, textAlign: "center", fontSize: 12, fontWeight: 900 }}>{maDay(maDate(r.date))}<br />{cvHij(r.hij)}</div><div style={{ flex: 1, minWidth: 0 }}><b>{r.t}</b> <small style={{ color: "#64748b", fontWeight: 800 }}>الزيارة {CV_VN[r.v - 1]} • الحصة {r.p}</small><div style={{ fontSize: 13, fontWeight: 700 }}>🗒️ {r.tn}</div></div></div>)}</div>}
      <div className="ma-card p-3 grid gap-2">
        <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 15 }}>📨 الملاحظات والطلبات</b>{[["new", "⏳ الجديدة"], ["done", "✅ المردود عليها"], ["all", "الكل"]].map(([k, l]) => <button key={k} className={`in-chip ${flt === k ? "on" : ""}`} onClick={() => setFlt(k)}>{l}</button>)}</div>
        {L.map(m => { const r = m.vid && D.plan[m.vid]; return (
          <div key={m.id} style={{ border: "1px solid #eef2f6", borderRight: `5px solid ${m.st === "done" ? "#15803d" : "#f59e0b"}`, borderRadius: 16, padding: "10px 12px", background: "#fff" }} className="grid gap-2">
            <div className="flex gap-2 flex-wrap items-center"><b>{m.name}</b><span className="in-fl" style={{ background: "#eef2ff", color: "#4338ca" }}>{cvMt(m.type)[1]} {cvMt(m.type)[2]}</span>{r && <span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>بخصوص الزيارة {CV_VN[r.v - 1]} ({maDay(maDate(r.date))} {cvHij(r.hij)})</span>}<span style={{ marginRight: "auto", fontSize: 11.5, color: "#94a3b8", fontWeight: 700 }}>{ptWhen(m.at)}</span></div>
            <div style={{ fontSize: 13.5, fontWeight: 700, whiteSpace: "pre-wrap" }}>{m.text}</div>
            <div className="flex gap-2 flex-wrap"><input className="ma-inp" style={{ flex: "1 1 240px" }} placeholder="اكتب الرد للمعلم…" value={rp[m.id] != null ? rp[m.id] : m.reply || ""} onChange={e => setRp({ ...rp, [m.id]: e.target.value })} /><button className="ma-btn pri" onClick={() => reply(m, true)}>↩️ رد وإغلاق</button>{m.st === "done" && <button className="ma-btn" onClick={() => reply(m, false)}>↺ إعادة فتح</button>}</div>
          </div>); })}
        {!L.length && <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 14 }}>لا توجد رسائل</div>}
      </div>
    </div>
  );
}

function cvReflow(plan, ev, start, TT, times) {
  const V = Object.values(plan).filter(Boolean).sort((a, b) => a.n - b.n);
  const done = r => ptObj(ptObj(ev[r.tk])[r.v]).fin;
  const mov = V.filter(r => !done(r) && r.date >= start); // الزيارات السابقة لتاريخ البداية تبقى بتاريخها (قد تكون نُفّذت ولم تُقيَّم بعد)
  const hijOf = {}, wkOf = {}; CV_SEED.forEach(x => { hijOf[x[3]] = x[4]; wkOf[wkStart(x[3])] = x[2]; }); CV_COMP.forEach(c => { hijOf[c[0]] = c[1]; });
  const seedDays = [...new Set(CV_SEED.map(x => x[3]))].sort();
  const days = [...new Set([...seedDays, ...CV_COMP.filter(c => c[0] > seedDays[seedDays.length - 1]).map(c => c[0])])].filter(d => d >= start).sort();
  const busy = {}; V.filter(r => !mov.includes(r)).forEach(r => { busy[r.date] = (busy[r.date] || 0) + 1; });
  const tIdx = {}; if (TT && TT.T) TT.T.forEach((n, i) => { tIdx[i] = { name: ttClean(n) }; });
  const toMin = s => { const m = String(s || "").match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
  const ORD = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
  const out = {}; const used = {}; let di = 0;
  const pTime = {}; CV_SEED.forEach(x => { if (x[8] && !pTime[x[7]]) pTime[x[7]] = x[8]; }); // أوقات الحصص كما في جدول الزيارات المعتمد
  for (const r of mov) {
    while (di < days.length && (busy[days[di]] || 0) >= 2) di++;
    if (di >= days.length) { out[r.id] = { ...r }; continue; }
    const d = days[di]; busy[d] = (busy[d] || 0) + 1;
    const nr = { ...r, date: d, hij: hijOf[d] || r.hij, wk: wkOf[wkStart(d)] || r.wk, resched: start };
    let ti = TT && TT.T && r.p !== "بالتنسيق" ? cvMatch(r.t, tIdx) : null;
    const dIdx = TT && TT.C ? ttDayIdx(TT, maDate(d)) : -1;
    if (ti != null && dIdx >= 0) {
      ti = +ti; const opts = [];
      Object.keys(TT.C).forEach(ck => { maArr(TT.C[ck][dIdx]).forEach((c, p) => { if (c && c[1] === ti) opts.push({ ck, p }); }); });
      const want = Math.max(0, ORD.indexOf(r.p));
      const free = opts.filter(o => !(used[d] || []).includes(o.p)).sort((a, b) => Math.abs(a.p - want) - Math.abs(b.p - want) || a.p - b.p);
      const o = free[0] || opts[0];
      if (o) { const tm = pTime[ORD[o.p]] ? pTime[ORD[o.p]].split("-") : (times[o.p] || []); const f = z => String(z || "").replace(/^0/, ""); const [lv, sec] = o.ck.split("-"); nr.p = ORD[o.p] || nr.p; nr.tm = tm[0] ? `${f(tm[0])}-${f(tm[1])}` : nr.tm; nr.c = `${sec}/${lv}`; nr.ttok = 1; (used[d] = used[d] || []).push(o.p); }
      else nr.ttok = 0;
    }
    out[r.id] = nr;
  }
  return out;
}

function CvCfg({ D, setD, TS, toast }) {
  const [links, setLinks] = useState({ ...D.cfg.links }); const [crit, setCrit] = useState([...D.cfg.crit]);
  const lic = Object.entries(D.lic).filter(([, x]) => x && x.name).sort((a, b) => a[1].name.localeCompare(b[1].name, "ar"));
  const auto = () => { const n = { ...links }; let c = 0; TS.forEach(T => { if (!n[T.tk]) { const r = cvMatch(T.name, D.lic); if (r) { n[T.tk] = r; c++; } } }); setLinks(n); const amb = TS.filter(T => !n[T.tk] && cvAmbig(T.name)).length; toast(`🔗 رُبط ${maAr(c)} معلم تلقائياً${amb ? ` — ${maAr(amb)} اسم متشابه يحتاج ربطاً يدوياً` : ""}`); };
  const save = async () => { const ok = await cvPatch({ [`${CV_CFG}/links`]: links }); setD(d => ({ ...d, cfg: { ...d.cfg, links } })); toast(ok ? "✅ حُفظ الربط" : "📱 حُفظ على الجهاز"); };
  const reseed = async () => { if (!window.confirm("إعادة تحميل جدول الزيارات الأصلي (١٤٤٨)؟ ستُلغى تعديلات المواعيد، وتبقى التقييمات والزيارات المضافة يدوياً.")) return; const p = { ...cvSeedPlan(), ...Object.fromEntries(Object.entries(D.plan).filter(([, r]) => r && r.add)) }; const ok = await maPut(CV_PLAN, p); if (ok) setD(d => ({ ...d, plan: p })); toast(ok ? "✅ أُعيد تحميل الجدول" : "⚠️ تعذّر"); };
  const nL = TS.filter(T => links[T.tk]).length; const issues = cvIssues(D, TS, links);
  const split = async (T, name) => { if (!window.confirm(`فصل زيارات «${name}» عن سجل «${T.name}» في سجل مستقل؟\nتُنقل معه مواعيده ورصد زياراته وصورها ورسائله. يُستحسن أخذ نسخة احتياطية أولاً.`)) return; const r = await cvSplit(D, T, name); if (!r) { toast("⚠️ تعذّر الفصل — تحقق من الاتصال"); return; } setD(d => ({ ...d, plan: r.plan, ev: r.ev, msgs: r.msgs })); toast("✅ فُصل السجل — اربطه الآن بحساب صاحبه ثم احفظ"); };
  return (
    <div className="grid gap-3">
      <div className="ma-card p-4 grid gap-2" style={{ border: `2px solid ${issues.length ? "#f59e0b" : "#86efac"}` }}>
        <b style={{ fontSize: 15, color: issues.length ? "#b45309" : "#15803d" }}>{issues.length ? `🛡️ فحص تشابه الأسماء: ${maAr(issues.length)} حالة تحتاج ضبطاً` : "🛡️ فحص تشابه الأسماء: لا توجد حالات تداخل"}</b>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>لا تصل زيارات المعلم ورصدها وملاحظاتها إلا لصاحبها: بالربط برقم الهوية أولاً، وبالاسم فقط إذا لم ينطبق إلا على معلم واحد في المدرسة. الأسماء المتشابهة تُربط يدوياً من القائمة أدناه.</div>
        {issues.map((x, i) => <div key={i} style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: "7px 10px", fontSize: 13, fontWeight: 800, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><span style={{ flex: "1 1 240px" }}>{x.k === "mix" ? "🔀" : x.k === "dup" ? "👥" : x.k === "bad" ? "❗" : "⚠️"} {x.t}</span>{x.k === "mix" && x.names.filter(n => cvNorm(n) !== cvNorm(x.T.name)).map(n => <button key={n} className="ma-btn" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => split(x.T, n)}>فصل «{n}»</button>)}</div>)}
      </div>
      <div className="ma-card p-4 grid gap-2">
        <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 15 }}>🔗 ربط معلمي الجدول بحساباتهم (رقم الهوية)</b><span className="pt-st" style={{ background: nL === TS.length ? "#dcfce7" : "#fef3c7", color: nL === TS.length ? "#15803d" : "#92400e" }}>{maAr(nL)} من {maAr(TS.length)} مربوط</span><button className="ma-btn" style={{ marginRight: "auto" }} onClick={auto}>⚡ ربط تلقائي بالاسم</button></div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>يدخل المعلم من «بوابة المعلمين» برقم هويته المسجل في قائمة المعلمين (الرخصة المهنية)، فتظهر له زياراته وتقييمه. المعلم غير المسجّل يُضاف أولاً من قائمة المعلمين.</div>
        <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>{TS.map(T => <div key={T.tk} className="flex items-center gap-2" style={{ background: links[T.tk] ? "#f0fdf4" : "#fff7ed", borderRadius: 12, padding: "6px 10px" }}><span>{links[T.tk] ? "✅" : "⚠️"}</span><b style={{ flex: 1, fontSize: 13 }}>{T.name}{!links[T.tk] && cvAmbig(T.name) ? <small style={{ display: "block", color: "#b91c1c", fontWeight: 800 }}>اسم متشابه — يلزم الربط اليدوي</small> : null}</b><select className="ma-inp" style={{ width: 170, height: 34 }} value={links[T.tk] || ""} onChange={e => setLinks({ ...links, [T.tk]: e.target.value })}><option value="">— غير مربوط —</option>{lic.map(([id, x]) => <option key={id} value={id}>{x.name}</option>)}</select></div>)}</div>
      </div>
            <div className="flex gap-2"><button className="ma-btn pri" onClick={save}>💾 حفظ الربط</button><button className="ma-btn" onClick={reseed}>↺ إعادة تحميل الجدول الأصلي</button></div>
    </div>
  );
}


// 🏛️ اللجان المدرسية المعتمدة (الدليل التنظيمي لمدارس التعليم العام) — الأعضاء الافتراضيون بالأدوار، والأسماء تُكتب عند الاجتماع
const COM_GREEN = "#0f766e", COM_LIGHT = "#ecfdf5";
const COM_PERIODS = ["الحصة الأولى", "الحصة الثانية", "الحصة الثالثة", "الحصة الرابعة", "الحصة الخامسة", "الحصة السادسة", "الحصة السابعة", "بعد نهاية الدوام"];
const DAYS_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
const HIJRI_M = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
const COM_M = (job, role, name = "") => ({ name, role, job });
const SCHOOL_COMMITTEES = [
  { id: "monthly", label: "الاجتماع الشهري للهيئة التعليمية", type: "اجتماع دوري", members: [COM_M("رئيساً", "مدير المدرسة"), COM_M("نائباً للرئيس", "وكيل الشؤون التعليمية"), COM_M("عضواً", "وكيل شؤون الطلاب"), COM_M("عضواً", "الموجه الطلابي"), COM_M("عضواً", "رائد النشاط"), COM_M("مقرراً", "معلم")] },
  { id: "council", label: "مجلس المدرسة", type: "مجلس", members: [COM_M("رئيساً", "مدير المدرسة"), COM_M("نائباً للرئيس", "وكيل الشؤون التعليمية"), COM_M("عضواً", "وكيل شؤون الطلاب"), COM_M("عضواً", "الموجه الطلابي"), COM_M("عضواً", "رائد النشاط"), COM_M("عضواً", "ممثل المعلمين"), COM_M("عضواً", "ممثل أولياء الأمور"), COM_M("مقرراً", "معلم")] },
  { id: "excellence", label: "لجنة التميز والجودة", type: "لجنة", members: [COM_M("رئيساً", "مدير المدرسة"), COM_M("نائباً للرئيس", "وكيل الشؤون التعليمية"), COM_M("عضواً", "الموجه الطلابي"), COM_M("عضواً", "معلم"), COM_M("عضواً", "معلم"), COM_M("مقرراً", "معلم")] },
  { id: "discipline", label: "لجنة التوجيه الطلابي والانضباط", type: "لجنة", members: [COM_M("رئيساً", "مدير المدرسة"), COM_M("نائباً للرئيس", "وكيل شؤون الطلاب"), COM_M("عضواً", "الموجه الطلابي"), COM_M("عضواً", "رائد النشاط"), COM_M("عضواً", "معلم"), COM_M("مقرراً", "معلم")] },
  { id: "achievement", label: "لجنة التحصيل الدراسي", type: "لجنة", members: [COM_M("رئيساً", "مدير المدرسة"), COM_M("نائباً للرئيس", "وكيل الشؤون التعليمية"), COM_M("عضواً", "الموجه الطلابي"), COM_M("عضواً", "معلم الرياضيات"), COM_M("عضواً", "معلم العلوم"), COM_M("عضواً", "معلم اللغة العربية"), COM_M("مقرراً", "معلم")] },
  { id: "exams", label: "لجنة الاختبارات", type: "لجنة", members: [COM_M("رئيساً", "مدير المدرسة"), COM_M("نائباً للرئيس", "وكيل الشؤون التعليمية"), COM_M("عضواً", "وكيل شؤون الطلاب"), COM_M("عضواً", "معلم"), COM_M("عضواً", "معلم"), COM_M("مقرراً", "معلم")] },
  { id: "safety", label: "لجنة الأمن والسلامة والصحة المدرسية", type: "لجنة", members: [COM_M("رئيساً", "مدير المدرسة"), COM_M("نائباً للرئيس", "وكيل الشؤون المدرسية"), COM_M("عضواً", "الموجه الصحي"), COM_M("عضواً", "رائد النشاط"), COM_M("عضواً", "معلم"), COM_M("مقرراً", "معلم")] },
  { id: "activity", label: "لجنة النشاط الطلابي", type: "لجنة", members: [COM_M("رئيساً", "مدير المدرسة"), COM_M("نائباً للرئيس", "رائد النشاط"), COM_M("عضواً", "وكيل شؤون الطلاب"), COM_M("عضواً", "معلم"), COM_M("عضواً", "معلم"), COM_M("مقرراً", "معلم")] },
  { id: "pd", label: "لجنة التطوير المهني (مجتمعات التعلم)", type: "لجنة", members: [COM_M("رئيساً", "مدير المدرسة"), COM_M("نائباً للرئيس", "وكيل الشؤون التعليمية"), COM_M("عضواً", "معلم"), COM_M("عضواً", "معلم"), COM_M("مقرراً", "معلم")] },
];
function CommitteeMeetingPage({ teachers }) {
  const [selectedCom, setSelectedCom] = useState("monthly");
  const [meetingNum,  setMeetingNum]  = useState("1");
  const [dateDay,     setDateDay]     = useState("");
  const [dateMonth,   setDateMonth]   = useState("");
  const [dateYear,    setDateYear]    = useState("1447");
  const [dayName,     setDayName]     = useState("الأحد");
  const [period,      setPeriod]      = useState("الحصة الثالثة");
  const [location,    setLocation]    = useState("إدارة المدرسة");
  const [agenda,      setAgenda]      = useState(["","","","",""]);
  const [members,     setMembers]     = useState([]);
  const [recommendations, setRecs]   = useState([{text:"",jt:"",ms:"",jf:""},{text:"",jt:"",ms:"",jf:""},{text:"",jt:"",ms:"",jf:""},{text:"",jt:"",ms:"",jf:""},{text:"",jt:"",ms:"",jf:""}]);
  const [decision,    setDecision]    = useState("");
  const [endTime,     setEndTime]     = useState("");
  const [attendees,   setAttendees]   = useState("");
  const [targetGroup, setTargetGroup] = useState("أعضاء اللجنة");
  const [workTeam,    setWorkTeam]    = useState("الهيئة التعليمية");
  const [tab,         setTab]         = useState("form"); // form | preview | history
  const [saved,       setSaved]       = useState(false);
  const [history,     setHistory]     = useState([]);
  const [accounts,    setAccounts]    = useState([]);

  useEffect(()=>{
    DB.get("school-teacher-accounts",[]).then(d=>setAccounts(Array.isArray(d)?d:[]));
    DB.get("school-committee-history",[]).then(d=>setHistory(Array.isArray(d)?d:[]));
  },[]);

  // عند اختيار اللجنة — تحميل أعضائها الافتراضيين
  useEffect(()=>{
    const com = SCHOOL_COMMITTEES.find(c=>c.id===selectedCom);
    if (com) {
      setMembers(com.members.map(m=>({...m})));
    }
  },[selectedCom]);

  const com = SCHOOL_COMMITTEES.find(c=>c.id===selectedCom);
  const dateStr = dateDay&&dateMonth ? `${String(dateDay).padStart(2,"0")} / ${dateMonth} / ${dateYear} هـ` : `_____ / _____ / ${dateYear} هـ`;

  const updateMember = (i,field,val) => setMembers(ms=>ms.map((m,j)=>j===i?{...m,[field]:val}:m));
  const addMember    = ()=>setMembers(ms=>[...ms,{name:"",role:"معلم",job:"عضو"}]);
  const removeMember = i=>setMembers(ms=>ms.filter((_,j)=>j!==i));
  const updateRec    = (i,field,val)=>setRecs(rs=>rs.map((r,j)=>j===i?{...r,[field]:val}:r));
  const addRec       = ()=>setRecs(rs=>[...rs,{text:"",jt:"",ms:"",jf:""}]);

  const saveMeeting = ()=>{
    const entry = {
      id:Date.now(), committee:selectedCom, comLabel:com?.label,
      meetingNum, dateStr, dayName, period, location,
      agenda:agenda.filter(a=>a.trim()),
      members:[...members], recommendations:[...recommendations],
      decision, attendees, targetGroup, workTeam,
      savedAt:new Date().toLocaleDateString("ar-SA"),
    };
    const updated=[entry,...history];
    setHistory(updated);
    DB.set("school-committee-history",updated);
    setSaved(true);
    setTimeout(()=>setSaved(false),3000);
  };

  const printMeeting = ()=>{
    const activeMembers = members.filter(m=>m.name||m.role);
    const activeRecs    = recommendations.filter(r=>r.text);
    const activeAgenda  = agenda.filter(a=>a.trim());

    printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar">
<head>
<meta charset="utf-8">
<title>محضر اجتماع — ${com?.label}</title>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Cairo',sans-serif; direction:rtl; background:#fff; color:#1a1a1a; font-size:12px; }
  .page { width:210mm; margin:0 auto; padding:10mm 12mm; }

  /* الرأس */
  .header { display:flex; align-items:center; justify-content:space-between; border-bottom:3px solid ${COM_GREEN}; padding-bottom:8px; margin-bottom:12px; }
  .header-center { text-align:center; }
  .header-center h1 { font-size:15px; font-weight:900; color:${COM_GREEN}; }
  .header-center h2 { font-size:13px; font-weight:700; color:#333; margin-top:2px; }
  .header-center h3 { font-size:12px; color:#555; margin-top:2px; }
  .logo-box { width:70px; text-align:center; }
  .logo-box img { width:60px; }
  .logo-text { font-size:11px; color:${COM_GREEN}; font-weight:700; text-align:center; line-height:1.4; }

  /* عنوان الاجتماع */
  .meeting-title { display:flex; justify-content:space-between; align-items:center; margin:10px 0 8px; }
  .meeting-title .type-label { font-size:16px; font-weight:900; color:${COM_GREEN}; }
  .meeting-title .num-box { font-size:14px; font-weight:700; border:1.5px solid #333; padding:3px 20px; border-radius:4px; }

  /* الجدول الرئيسي */
  table { width:100%; border-collapse:collapse; margin-bottom:10px; }
  th { background:${COM_GREEN}; color:#fff; padding:5px 8px; font-size:11px; font-weight:700; text-align:center; border:1px solid ${COM_GREEN}; }
  td { padding:5px 8px; border:1px solid #aaa; font-size:11px; text-align:center; vertical-align:middle; }
  td.right { text-align:right; }
  tr:nth-child(even) td { background:#f9f9f9; }

  /* قسم الأعمال */
  .section-title { font-size:13px; font-weight:900; color:${COM_GREEN}; margin:10px 0 6px; border-right:4px solid ${COM_GREEN}; padding-right:8px; }
  .agenda-table td.num { background:${COM_GREEN}; color:#fff; width:30px; text-align:center; font-weight:700; }
  .agenda-table td.text { text-align:right; min-height:20px; }

  /* التوصيات */
  .rec-th { background:${COM_GREEN}; color:#fff; font-size:10px; font-weight:700; }

  /* قرار اللجنة */
  .decision-box { border:1.5px solid ${COM_GREEN}; border-radius:6px; padding:10px 14px; margin:10px 0; }
  .decision-box .dt { font-weight:900; color:${COM_GREEN}; margin-bottom:5px; font-size:12px; }
  .decision-box .dc { font-size:11px; line-height:1.9; min-height:40px; }

  /* التوقيعات */
  .sig-th { background:${COM_GREEN}; color:#fff; font-weight:700; font-size:11px; }
  .sig-td { min-height:24px; }

  /* التذييل */
  .footer { display:flex; justify-content:space-between; align-items:center; margin-top:12px; padding-top:8px; border-top:2px solid ${COM_GREEN}; font-size:11px; }
  .footer-left { font-weight:700; color:#333; }
  .footer-right { font-weight:900; font-size:13px; color:${COM_GREEN}; }

  @media print {
    @page { size: A4; margin: 10mm 12mm; }
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
</style>
</head>
<body>
<div class="page">

  <!-- الرأس -->
  <div class="header">
    <div class="logo-text">الإدارة العامة للتعليم<br>بمحافظة جدة<br>${SP.name}</div>
    <div class="header-center">
      <h1>وزارة التعليم</h1>
      <h2>Ministry of Education</h2>
    </div>
    <div class="logo-text" style="text-align:left;font-size:10px;color:#555">
      ⠿⠿⠿⠿<br>⠿⠿⠿⠿<br>⠿⠿⠿⠿
    </div>
  </div>

  <!-- عنوان الاجتماع -->
  <div class="meeting-title">
    <div><span style="font-size:13px;font-weight:700;">●  الاجتماع: </span><span class="type-label">${com?.label}</span></div>
    <div class="num-box">رقم ( ${meetingNum} )</div>
  </div>

  <!-- بيانات الاجتماع -->
  <table>
    <tr>
      <th>مقر الاجتماع</th>
      <th>إدارة المدرسة</th>
      <th>موعد الاجتماع</th>
      <th>${period}</th>
      <th>الفئة المستهدفة</th>
      <th>فريق العمل</th>
      <th>الحاضـــرون</th>
    </tr>
    <tr>
      <td>${location}</td>
      <td>${dayName} ${dateStr}</td>
      <td colspan="2"></td>
      <td>${targetGroup}</td>
      <td>${workTeam}</td>
      <td>${attendees||activeMembers.length}</td>
    </tr>
  </table>

  <!-- جدول الأعمال -->
  <div class="section-title">جـــدول أعمـــال الاجتمـــاع :</div>
  <table class="agenda-table">
    ${activeAgenda.length>0
      ? activeAgenda.map((a,i)=>`<tr><td class="num">${i+1}</td><td class="right">${a}</td></tr>`).join("")
      : Array(5).fill(0).map((_,i)=>`<tr><td class="num">${i+1}</td><td class="right">&nbsp;</td></tr>`).join("")
    }
  </table>

  <!-- وقت الاجتماع -->
  <p style="font-size:11px;margin:6px 0;text-align:right;">إنه في تمام الساعة ( ${endTime||"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"} ) يوم / ${dayName} الموافق ${dateStr} &nbsp; تمت مناقشة الأعمال وعليه تمت التوصيات بالآتي:</p>

  <!-- التوصيات -->
  <table>
    <tr>
      <th style="width:30px">م</th>
      <th>التوصيـــــة</th>
      <th style="width:18%">الجهة المكلفة بالتنفيذ</th>
      <th style="width:14%">مـسنـدة التنفيذ</th>
      <th style="width:18%">الجهة التابعة للتنفيذ</th>
    </tr>
    ${recommendations.map((r,i)=>`
    <tr>
      <td style="background:${COM_GREEN};color:#fff;font-weight:700;">${i+1}</td>
      <td class="right" style="min-height:22px">${r.text||"&nbsp;"}</td>
      <td>${r.jt||"&nbsp;"}</td>
      <td>${r.ms||"&nbsp;"}</td>
      <td>${r.jf||"&nbsp;"}</td>
    </tr>`).join("")}
  </table>

  <!-- قرار اللجنة -->
  <div class="decision-box">
    <div class="dt">قرار اللجنة الإدارية:</div>
    <div class="dc">${decision||"&nbsp;"}</div>
  </div>

  <!-- التوقيعات -->
  <table>
    <tr>
      <th class="sig-th">الاسم</th>
      <th class="sig-th">الوصف الوظيفي</th>
      <th class="sig-th">العمل المكلف به</th>
      <th class="sig-th">التوقيع</th>
    </tr>
    ${activeMembers.map(m=>`
    <tr>
      <td class="sig-td right">${m.name||"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"}</td>
      <td>${m.role}</td>
      <td>${m.job}</td>
      <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
    </tr>`).join("")}
  </table>

  <!-- التذييل -->
  <div class="footer">
    <div class="footer-left">وانتهى الاجتماع في تمام الساعة (${endTime||"........"}) بالشكر لجميع الحاضرين</div>
    <div class="footer-right">يعتمد / مدير المدرسة</div>
  </div>

</div>
<script>window.onload=()=>window.print()</script>
</body></html>`);
  };

  return (
    <div dir="rtl" className="space-y-4">
      {/* رأس الصفحة */}
      <div className="rounded-b-2xl overflow-hidden shadow-xl" style={{background:`linear-gradient(135deg,#1a3a2a,${COM_GREEN})`}}>
        <div className="p-6 text-white">
          <h2 className="text-2xl font-black mb-1">📋 اجتماعات اللجان والفرق</h2>
          <p className="opacity-80 text-sm">وفق الدليل التنظيمي والإجرائي — وزارة التعليم</p>
        </div>
      </div>

      {/* تبويبات */}
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm overflow-x-auto">
        {[{id:"form",l:"📝 إنشاء محضر"},{id:"preview",l:"👁️ معاينة"},{id:"history",l:`📚 السجل (${history.length})`}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)}
            className={"flex-shrink-0 px-4 py-2 rounded-xl text-xs font-black transition-all "+(tab===t.id?"text-white shadow":"text-gray-500 hover:bg-gray-50")}
            style={tab===t.id?{background:`linear-gradient(135deg,${COM_GREEN},#2d6a4f)`}:{}}>
            {t.l}
          </button>
        ))}
      </div>

      {/* - نموذج الإدخال - */}
      {tab==="form" && (
        <div className="space-y-4">

          {/* اختيار اللجنة */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-black text-sm mb-3" style={{color:COM_GREEN}}>🏛️ اختيار اللجنة</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SCHOOL_COMMITTEES.map(c=>(
                <button key={c.id} onClick={()=>setSelectedCom(c.id)}
                  className="p-3 rounded-2xl border-2 text-right transition-all"
                  style={{borderColor:selectedCom===c.id?COM_GREEN:"#e5e7eb",background:selectedCom===c.id?COM_LIGHT:"#fff"}}>
                  <div className="font-black text-xs" style={{color:selectedCom===c.id?COM_GREEN:"#374151"}}>{c.label}</div>
                  <div className="text-xs mt-0.5" style={{color:"#6b7280"}}>{c.type} — {c.members.length} أعضاء</div>
                </button>
              ))}
            </div>
          </div>

          {/* بيانات الاجتماع */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
            <h3 className="font-black text-sm" style={{color:COM_GREEN}}>📅 بيانات الاجتماع</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">رقم الاجتماع</label>
                <input value={meetingNum} onChange={e=>setMeetingNum(e.target.value)} type="number" min="1" max="50"
                  className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold text-center focus:outline-none"
                  style={{fontFamily:"inherit",borderColor:COM_GREEN+"55"}}/>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">يوم الاجتماع</label>
                <select value={dayName} onChange={e=>setDayName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold focus:outline-none" style={{fontFamily:"inherit"}}>
                  {DAYS_AR.map(d=><option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">الحصة / الوقت</label>
                <select value={period} onChange={e=>setPeriod(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold focus:outline-none" style={{fontFamily:"inherit"}}>
                  {COM_PERIODS.map(p=><option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              {/* منتقي التاريخ الهجري */}
              <div className="col-span-2 sm:col-span-3">
                <label className="text-xs font-bold text-gray-500 block mb-1">التاريخ الهجري</label>
                <div className="flex gap-2 items-center">
                  <select value={dateDay} onChange={e=>setDateDay(e.target.value)}
                    className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold text-center focus:outline-none" style={{fontFamily:"inherit"}}>
                    <option value="">يوم</option>
                    {Array.from({length:30},(_,i)=>i+1).map(d=><option key={d} value={d}>{String(d).padStart(2,"0")}</option>)}
                  </select>
                  <span className="font-bold text-gray-400">/</span>
                  <select value={dateMonth} onChange={e=>setDateMonth(e.target.value)}
                    className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold focus:outline-none" style={{fontFamily:"inherit"}}>
                    <option value="">الشهر</option>
                    {HIJRI_M.map((m,i)=><option key={i} value={m}>{m}</option>)}
                  </select>
                  <span className="font-bold text-gray-400">/</span>
                  <select value={dateYear} onChange={e=>setDateYear(e.target.value)}
                    className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold text-center focus:outline-none" style={{fontFamily:"inherit"}}>
                    {[1446,1447,1448,1449].map(y=><option key={y} value={y}>{y}</option>)}
                  </select>
                  <span className="text-sm font-bold text-gray-500">هـ</span>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">مقر الاجتماع</label>
                <select value={location} onChange={e=>setLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold focus:outline-none" style={{fontFamily:"inherit"}}>
                  {["إدارة المدرسة","غرفة الاجتماعات","المكتبة","قاعة النشاط","الفصل الدراسي"].map(l=><option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">الفئة المستهدفة</label>
                <input value={targetGroup} onChange={e=>setTargetGroup(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none" style={{fontFamily:"inherit"}}/>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">وقت انتهاء الاجتماع</label>
                <input value={endTime} onChange={e=>setEndTime(e.target.value)} placeholder="مثال: 10:30 ص"
                  className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none" style={{fontFamily:"inherit"}}/>
              </div>
            </div>
          </div>

          {/* جدول الأعمال */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
            <h3 className="font-black text-sm" style={{color:COM_GREEN}}>📋 جدول أعمال الاجتماع</h3>
            {agenda.map((a,i)=>(
              <div key={i} className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black text-white flex-shrink-0" style={{background:COM_GREEN}}>{i+1}</div>
                <input value={a} onChange={e=>setAgenda(ag=>ag.map((x,j)=>j===i?e.target.value:x))}
                  placeholder={`البند ${i+1}...`}
                  className="flex-1 px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none"
                  style={{fontFamily:"inherit",borderColor:a?COM_GREEN+"44":"#e5e7eb"}}/>
                {agenda.length>3&&<button onClick={()=>setAgenda(ag=>ag.filter((_,j)=>j!==i))} className="text-red-400 px-2 text-sm">✕</button>}
              </div>
            ))}
            <button onClick={()=>setAgenda(ag=>[...ag,""])} className="text-xs font-black hover:underline" style={{color:COM_GREEN}}>+ إضافة بند</button>
          </div>

          {/* التوصيات */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
            <h3 className="font-black text-sm" style={{color:COM_GREEN}}>✅ التوصيات</h3>
            {recommendations.map((r,i)=>(
              <div key={i} className="border border-gray-200 rounded-2xl p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black text-white flex-shrink-0" style={{background:COM_GREEN}}>{i+1}</div>
                  <input value={r.text} onChange={e=>updateRec(i,"text",e.target.value)} placeholder="نص التوصية..."
                    className="flex-1 px-3 py-1.5 rounded-xl border-2 border-gray-200 text-sm focus:outline-none" style={{fontFamily:"inherit"}}/>
                </div>
                <div className="grid grid-cols-3 gap-2 mr-8">
                  <input value={r.jt} onChange={e=>updateRec(i,"jt",e.target.value)} placeholder="الجهة المكلفة"
                    className="px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none" style={{fontFamily:"inherit"}}/>
                  <input value={r.ms} onChange={e=>updateRec(i,"ms",e.target.value)} placeholder="مسند التنفيذ"
                    className="px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none" style={{fontFamily:"inherit"}}/>
                  <input value={r.jf} onChange={e=>updateRec(i,"jf",e.target.value)} placeholder="الجهة التابعة"
                    className="px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none" style={{fontFamily:"inherit"}}/>
                </div>
              </div>
            ))}
            <button onClick={addRec} className="text-xs font-black hover:underline" style={{color:COM_GREEN}}>+ إضافة توصية</button>
          </div>

          {/* قرار اللجنة */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-black text-sm mb-3" style={{color:COM_GREEN}}>⚖️ قرار اللجنة الإدارية</h3>
            <textarea value={decision} onChange={e=>setDecision(e.target.value)} rows={3}
              placeholder="قرار اللجنة..."
              className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none resize-none" style={{fontFamily:"inherit"}}/>
          </div>

          {/* الأعضاء */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-black text-sm mb-3" style={{color:COM_GREEN}}>👥 أعضاء {com?.label}</h3>
            <div className="space-y-2 mb-3">
              {members.map((m,i)=>(
                <div key={i} className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black text-white flex-shrink-0" style={{background:COM_GREEN}}>{i+1}</div>
                  {/* اسم العضو — من الحسابات أو يدوي */}
                  <select value={m.name} onChange={e=>updateMember(i,"name",e.target.value)}
                    className="flex-1 px-2 py-1.5 rounded-xl border-2 border-gray-200 text-xs font-bold focus:outline-none" style={{fontFamily:"inherit"}}>
                    <option value="">— اختر أو أدخل الاسم —</option>
                    {teachers.map(t=><option key={t} value={t}>{t}</option>)}
                    {accounts.filter(a=>!teachers.includes(a.name)).map(a=><option key={a.id} value={a.name}>{a.name}</option>)}
                  </select>
                  <input value={m.name} onChange={e=>updateMember(i,"name",e.target.value)}
                    placeholder="أو اكتب الاسم" className="w-28 px-2 py-1.5 rounded-xl border-2 border-gray-200 text-xs focus:outline-none" style={{fontFamily:"inherit"}}/>
                  <input value={m.role} onChange={e=>updateMember(i,"role",e.target.value)}
                    className="w-32 px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none" style={{fontFamily:"inherit"}}/>
                  <select value={m.job} onChange={e=>updateMember(i,"job",e.target.value)}
                    className="w-28 px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none" style={{fontFamily:"inherit"}}>
                    {["رئيساً","عضو","مقرراً","مقرراً للجنة","مشرفاً"].map(j=><option key={j} value={j}>{j}</option>)}
                  </select>
                  <button onClick={()=>removeMember(i)} className="text-red-400 text-sm px-1 hover:text-red-600">✕</button>
                </div>
              ))}
            </div>
            <button onClick={addMember} className="text-xs font-black hover:underline" style={{color:COM_GREEN}}>+ إضافة عضو</button>
          </div>

          {saved && <div className="bg-green-50 border border-green-200 rounded-2xl p-3 text-center font-black text-green-700 text-sm">✅ تم حفظ المحضر في السجل</div>}

          <div className="flex gap-3">
            <button onClick={saveMeeting}
              className="flex-1 py-4 rounded-2xl text-white font-black text-sm shadow-lg"
              style={{background:`linear-gradient(135deg,${COM_GREEN},#2d6a4f)`}}>
              💾 حفظ المحضر
            </button>
            <button onClick={printMeeting}
              className="flex-1 py-4 rounded-2xl text-white font-black text-sm shadow-lg"
              style={{background:"linear-gradient(135deg,#0f172a,#1e3a5f)"}}>
              🖨️ طباعة المحضر الرسمي
            </button>
          </div>
        </div>
      )}

      {/* - معاينة المحضر - */}
      {tab==="preview" && (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          {/* كليشة المعاينة */}
          <div className="p-4 border-b-4" style={{borderColor:COM_GREEN}}>
            <div className="flex items-start justify-between">
              <div className="text-xs leading-relaxed" style={{color:COM_GREEN}}>
                <div className="font-black">الإدارة العامة للتعليم</div>
                <div className="font-bold">بمحافظة جدة</div>
                <div className="font-bold">{SP.name}</div>
              </div>
              <div className="text-center">
                <div className="font-black text-sm" style={{color:COM_GREEN}}>وزارة التعليم</div>
                <div className="text-xs text-gray-400">Ministry of Education</div>
              </div>
            </div>
          </div>
          {/* عنوان */}
          <div className="flex justify-between items-center px-5 py-3 border-b">
            <div className="text-base font-black" style={{color:COM_GREEN}}>● الاجتماع: {com?.label}</div>
            <div className="border-2 px-4 py-1 rounded font-black text-sm" style={{borderColor:COM_GREEN}}>رقم ( {meetingNum} )</div>
          </div>
          {/* جدول بيانات */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs" style={{borderCollapse:"collapse"}}>
              <thead>
                <tr style={{background:COM_GREEN}}>
                  {["مقر الاجتماع","إدارة المدرسة","موعد الاجتماع",period,"الفئة المستهدفة","فريق العمل","الحاضـرون"].map(h=>(
                    <th key={h} className="px-3 py-2 text-white font-bold text-center border" style={{borderColor:COM_GREEN+"88"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-3 py-2 text-center border border-gray-300 font-bold">{location}</td>
                  <td className="px-3 py-2 text-center border border-gray-300">{dayName} {dateStr}</td>
                  <td colSpan={2} className="px-3 py-2 border border-gray-300"/>
                  <td className="px-3 py-2 text-center border border-gray-300">{targetGroup}</td>
                  <td className="px-3 py-2 text-center border border-gray-300">{workTeam}</td>
                  <td className="px-3 py-2 text-center border border-gray-300 font-black">{members.filter(m=>m.name).length}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* أعمال */}
          <div className="px-5 py-3">
            <div className="font-black text-sm mb-2 border-r-4 pr-2" style={{color:COM_GREEN,borderColor:COM_GREEN}}>جـدول أعمال الاجتماع:</div>
            <table className="w-full text-xs" style={{borderCollapse:"collapse"}}>
              {agenda.filter(a=>a.trim()).map((a,i)=>(
                <tr key={i}>
                  <td className="w-8 text-center font-black text-white py-1.5 px-2" style={{background:COM_GREEN}}>{i+1}</td>
                  <td className="border border-gray-300 px-3 py-1.5">{a}</td>
                </tr>
              ))}
            </table>
          </div>
          {/* توصيات */}
          <div className="px-5 pb-3">
            <div className="font-black text-sm mb-2 border-r-4 pr-2" style={{color:COM_GREEN,borderColor:COM_GREEN}}>التوصيات:</div>
            <table className="w-full text-xs" style={{borderCollapse:"collapse"}}>
              <thead>
                <tr style={{background:COM_GREEN}}>
                  {["م","التوصية","الجهة المكلفة","مسند التنفيذ","الجهة التابعة"].map(h=>(
                    <th key={h} className="px-2 py-1.5 text-white font-bold text-center border" style={{borderColor:COM_GREEN+"88"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recommendations.map((r,i)=>(
                  <tr key={i}>
                    <td className="w-8 text-center font-black text-white py-1.5" style={{background:COM_GREEN}}>{i+1}</td>
                    <td className="border border-gray-300 px-3 py-1.5 text-right">{r.text||<span className="text-gray-300">—</span>}</td>
                    <td className="border border-gray-300 px-2 py-1.5 text-center text-gray-500">{r.jt||"—"}</td>
                    <td className="border border-gray-300 px-2 py-1.5 text-center text-gray-500">{r.ms||"—"}</td>
                    <td className="border border-gray-300 px-2 py-1.5 text-center text-gray-500">{r.jf||"—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* قرار */}
          {decision&&<div className="mx-5 mb-3 border-2 rounded-xl p-3 text-sm" style={{borderColor:COM_GREEN}}>
            <div className="font-black text-xs mb-1" style={{color:COM_GREEN}}>قرار اللجنة الإدارية:</div>
            <div className="text-gray-700 text-xs leading-relaxed">{decision}</div>
          </div>}
          {/* التوقيعات */}
          <div className="px-5 pb-3">
            <table className="w-full text-xs" style={{borderCollapse:"collapse"}}>
              <thead>
                <tr style={{background:COM_GREEN}}>
                  {["الاسم","الوصف الوظيفي","العمل المكلف به","التوقيع"].map(h=>(
                    <th key={h} className="px-3 py-2 text-white font-bold border" style={{borderColor:COM_GREEN+"88"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {members.map((m,i)=>(
                  <tr key={i} className={i%2===0?"":"bg-gray-50"}>
                    <td className="border border-gray-300 px-3 py-2 font-bold">{m.name||<span className="text-gray-300">—</span>}</td>
                    <td className="border border-gray-300 px-3 py-2 text-center">{m.role}</td>
                    <td className="border border-gray-300 px-3 py-2 text-center">{m.job}</td>
                    <td className="border border-gray-300 px-8 py-2"/>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* تذييل */}
          <div className="flex justify-between items-center px-5 py-3 border-t-2 text-xs" style={{borderColor:COM_GREEN}}>
            <div className="text-gray-600">وانتهى الاجتماع في تمام الساعة ({endTime||"........"}) بالشكر لجميع الحاضرين</div>
            <div className="font-black text-sm" style={{color:COM_GREEN}}>يعتمد / مدير المدرسة</div>
          </div>
          {/* زر الطباعة */}
          <div className="p-4">
            <button onClick={printMeeting} className="w-full py-3 rounded-2xl text-white font-black text-sm"
              style={{background:`linear-gradient(135deg,${COM_GREEN},#2d6a4f)`}}>
              🖨️ طباعة المحضر الرسمي بالألوان
            </button>
          </div>
        </div>
      )}

      {/* - السجل - */}
      {tab==="history" && (
        <div className="space-y-3">
          {history.length===0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">📚</div><div className="font-black text-gray-400">لا توجد محاضر مسجلة بعد</div></div>
          ) : history.map(entry=>(
            <div key={entry.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="flex items-center justify-between px-5 py-3 border-b" style={{background:COM_LIGHT}}>
                <div>
                  <div className="font-black text-sm" style={{color:COM_GREEN}}>{entry.comLabel}</div>
                  <div className="text-xs text-gray-500 mt-0.5">اجتماع رقم {entry.meetingNum} — {entry.dateStr}</div>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="text-xs text-gray-400">{entry.savedAt}</span>
                  <button onClick={()=>{if(confirm("حذف المحضر؟")){const u=history.filter(h=>h.id!==entry.id);setHistory(u);DB.set("school-committee-history",u);}}} className="text-red-400 text-xs hover:text-red-600">🗑️</button>
                </div>
              </div>
              <div className="px-5 py-3">
                <div className="text-xs text-gray-500 mb-1 font-bold">أعمال الاجتماع:</div>
                <div className="space-y-1">
                  {(entry.agenda||[]).map((a,i)=><div key={i} className="text-xs text-gray-700">• {a}</div>)}
                </div>
                {entry.recommendations?.filter(r=>r.text).length>0&&(
                  <div className="mt-2">
                    <div className="text-xs font-bold text-gray-500 mb-1">التوصيات:</div>
                    {entry.recommendations.filter(r=>r.text).map((r,i)=>(
                      <div key={i} className="text-xs text-gray-600">✅ {r.text}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


const CR_TXT_C = ["#0f172a", "#b91c1c", "#c2410c", "#b45309", "#15803d", "#0f766e", "#1d4ed8", "#6d28d9", "#db2777", "#64748b"];

const CR_HL_C = ["#fef08a", "#fecaca", "#bbf7d0", "#bfdbfe", "#e9d5ff", "#fed7aa", "#f1f5f9"];

const CR_EMO = ["📌", "📢", "⚠️", "❗", "✅", "☑️", "❌", "⭐", "🌟", "🔔", "📅", "⏰", "🕒", "📍", "📎", "📝", "📚", "🎓", "🏫", "🏆", "💡", "🎯", "👏", "🤝", "🇸🇦", "➡️", "⬅️", "🔹", "🔸", "🟢", "🔴", "🟡"];

const CR_MRK = ["•", "◆", "■", "●", "★", "✓", "✗", "➤", "◀", "▶", "←", "→", "①", "②", "③", "④", "⑤", "☐", "☑", "※", "—", "ـــ"];

const CR_BRK = [["«", "»"], ["(", ")"], ["[", "]"], ["{", "}"], ["﴿", "﴾"], ["\"", "\""], ["⟨", "⟩"]];

const CR_ED_CSS = `.cre{border:1.5px solid #dbe4e1;border-radius:16px;overflow:hidden;background:#fff}
.cre-tb{display:flex;flex-wrap:wrap;gap:4px;padding:6px;background:linear-gradient(180deg,#f8fafc,#f1f5f9);border-bottom:1px solid #e2e8f0;position:sticky;top:0;z-index:2}
.cre-tb button,.cre-tb select{font-family:inherit;cursor:pointer;border:1px solid #e2e8f0;background:#fff;border-radius:9px;min-width:32px;height:32px;padding:0 7px;font-weight:900;font-size:13.5px;color:#0f172a}
.cre-tb button:hover{border-color:#0f766e;color:#0f766e}.cre-tb button.on{background:#064e3b;color:#fff;border-color:#064e3b}
.cre-tb .sep{width:1px;background:#e2e8f0;margin:2px 3px}
.cre-pop{display:flex;flex-wrap:wrap;gap:4px;padding:8px;background:#fff;border-bottom:1px solid #e2e8f0}
.cre-pop button{font-family:inherit;cursor:pointer;border:1px solid #e2e8f0;background:#fff;border-radius:8px;min-width:34px;height:34px;font-size:18px}
.cre-pop .sw{width:26px;height:26px;min-width:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #cbd5e1}
.cre-area{min-height:180px;max-height:52vh;overflow:auto;padding:12px 14px;outline:none;font-size:16px;font-weight:500;line-height:2;color:#0f172a}
.cre-area b,.cre-area strong,.rich b,.rich strong{font-weight:900}
.cre-area:empty:before{content:attr(data-ph);color:#94a3b8}
.rich ul,.rich ol,.cre-area ul,.cre-area ol{padding-inline-start:26px;margin:4px 0}.rich h3,.cre-area h3{font-size:1.3em;font-weight:900;color:#064e3b;margin:6px 0}.rich hr,.cre-area hr{border:none;border-top:2px dashed #a7f3d0;margin:10px 0}
.rich blockquote,.cre-area blockquote{border-inline-start:4px solid #0f766e;background:#f0fdfa;margin:6px 0;padding:6px 12px;border-radius:8px}`;

function CrEditor({ html, onChange, base = 16, lh = 2 }) {
  const ref = useRef(null); const [pop, setPop] = useState(""); const sel = useRef(null);
  useEffect(() => { if (ref.current && ref.current.innerHTML !== (html || "")) ref.current.innerHTML = html || ""; try { document.execCommand("styleWithCSS", false, true); } catch {} }, []);
  const save = () => { const s0 = window.getSelection(); if (s0 && s0.rangeCount && ref.current && ref.current.contains(s0.anchorNode)) sel.current = s0.getRangeAt(0).cloneRange(); };
  const restore = () => { ref.current && ref.current.focus(); const r = sel.current; if (r) { const s0 = window.getSelection(); s0.removeAllRanges(); s0.addRange(r); } };
  const emit = () => onChange(ref.current ? ref.current.innerHTML : "");
  const cmd = (c, v = null) => { restore(); try { document.execCommand(c, false, v); } catch {} save(); emit(); };
  const ins = t => { restore(); try { document.execCommand("insertText", false, t); } catch {} save(); emit(); };
  // إدراج عنصر كتلة (صندوق) كما هو دون أن يدمجه المتصفح في السطر
  const insH = h => { restore(); const s0 = window.getSelection(); if (!s0 || !s0.rangeCount) return; const r = s0.getRangeAt(0); r.deleteContents(); const fr = r.createContextualFragment(h); const last = fr.lastChild; r.insertNode(fr); if (last) { const nr = document.createRange(); nr.setStartAfter(last); nr.collapse(true); s0.removeAllRanges(); s0.addRange(nr); } save(); emit(); };
  // وضع الأقواس حول التحديد مع الحفاظ على تنسيقه
  const wrap = ([a, b]) => { restore(); const s0 = window.getSelection(); if (!s0 || !s0.rangeCount) return; const r = s0.getRangeAt(0); const e = r.cloneRange(); e.collapse(false); e.insertNode(document.createTextNode(b)); const st = r.cloneRange(); st.collapse(true); st.insertNode(document.createTextNode(a)); save(); emit(); };
  const B = ({ t, on, ti, c }) => <button type="button" title={ti} onMouseDown={e => e.preventDefault()} onClick={on} style={c ? { color: c } : null}>{t}</button>;
  return <div className="cre"><style>{CR_ED_CSS}</style>
    <div className="cre-tb">
      <B t="↶" ti="تراجع" on={() => cmd("undo")} /><B t="↷" ti="إعادة" on={() => cmd("redo")} /><span className="sep" />
      <B t={<b>B</b>} ti="عريض" on={() => cmd("bold")} /><B t={<i>I</i>} ti="مائل" on={() => cmd("italic")} /><B t={<u>U</u>} ti="تسطير" on={() => cmd("underline")} /><B t={<s>S</s>} ti="شطب" on={() => cmd("strikeThrough")} /><span className="sep" />
      <select title="حجم النص المحدد" onMouseDown={save} onChange={e => { if (e.target.value) cmd("fontSize", e.target.value); e.target.value = ""; }} defaultValue=""><option value="">حجم</option><option value="2">صغير</option><option value="3">عادي</option><option value="4">متوسط</option><option value="5">كبير</option><option value="6">كبير جداً</option><option value="7">ضخم</option></select>
      <B t="A+" ti="تكبير التحديد" on={() => { restore(); const v = +(document.queryCommandValue("fontSize") || 3); cmd("fontSize", String(Math.min(7, v + 1))); }} /><B t="A−" ti="تصغير التحديد" on={() => { restore(); const v = +(document.queryCommandValue("fontSize") || 3); cmd("fontSize", String(Math.max(1, v - 1))); }} />
      <B t="🎨" ti="لون النص" on={() => { save(); setPop(pop === "c" ? "" : "c"); }} /><B t="🖍️" ti="تظليل" on={() => { save(); setPop(pop === "h" ? "" : "h"); }} /><span className="sep" />
      <B t="⇥" ti="محاذاة يمين" on={() => cmd("justifyRight")} /><B t="≡" ti="توسيط" on={() => cmd("justifyCenter")} /><B t="⇤" ti="محاذاة يسار" on={() => cmd("justifyLeft")} /><B t="☰" ti="ضبط" on={() => cmd("justifyFull")} /><span className="sep" />
      <B t="• قائمة" ti="قائمة نقطية" on={() => cmd("insertUnorderedList")} /><B t="١. قائمة" ti="قائمة مرقمة" on={() => cmd("insertOrderedList")} /><B t="عنوان" ti="عنوان فرعي" on={() => cmd("formatBlock", "h3")} /><B t="فقرة" ti="نص عادي" on={() => cmd("formatBlock", "div")} /><B t="❝" ti="اقتباس" on={() => cmd("formatBlock", "blockquote")} /><B t="―" ti="خط فاصل" on={() => cmd("insertHorizontalRule")} /><span className="sep" />
      <B t="« »" ti="أقواس" on={() => { save(); setPop(pop === "b" ? "" : "b"); }} /><B t="★" ti="رموز وعلامات" on={() => { save(); setPop(pop === "m" ? "" : "m"); }} /><B t="😀" ti="ملصقات" on={() => { save(); setPop(pop === "e" ? "" : "e"); }} /><B t="⚠️ صندوق" ti="صندوق ملاحظة" on={() => { save(); setPop(pop === "x" ? "" : "x"); }} /><span className="sep" />
      <B t="⌫ تنسيق" ti="إزالة التنسيق" on={() => cmd("removeFormat")} />
    </div>
    {pop === "c" && <div className="cre-pop">{CR_TXT_C.map(c => <button key={c} type="button" className="sw" style={{ background: c }} onMouseDown={e => e.preventDefault()} onClick={() => { cmd("foreColor", c); setPop(""); }} />)}</div>}
    {pop === "h" && <div className="cre-pop">{CR_HL_C.map(c => <button key={c} type="button" className="sw" style={{ background: c }} onMouseDown={e => e.preventDefault()} onClick={() => { cmd("hiliteColor", c === "#f1f5f9" ? "transparent" : c); setPop(""); }} />)}</div>}
    {pop === "b" && <div className="cre-pop">{CR_BRK.map(p => <button key={p[0]} type="button" style={{ fontSize: 15, padding: "0 10px", width: "auto" }} onMouseDown={e => e.preventDefault()} onClick={() => { wrap(p); setPop(""); }}>{p[0]} … {p[1]}</button>)}<span style={{ fontSize: 12, fontWeight: 800, color: "#64748b", alignSelf: "center" }}>حدّد كلمة لتُوضع بين القوسين</span></div>}
    {pop === "m" && <div className="cre-pop">{CR_MRK.map(m => <button key={m} type="button" onMouseDown={e => e.preventDefault()} onClick={() => ins(m + " ")}>{m}</button>)}</div>}
    {pop === "e" && <div className="cre-pop">{CR_EMO.map(m => <button key={m} type="button" onMouseDown={e => e.preventDefault()} onClick={() => ins(m + " ")}>{m}</button>)}</div>}
    {pop === "x" && <div className="cre-pop">{[["⚠️ ملاحظة مهمة: ", "#f59e0b", "#fffbeb"], ["✅ مطلوب: ", "#16a34a", "#f0fdf4"], ["📅 موعد: ", "#2563eb", "#eff6ff"], ["❗ تنبيه: ", "#dc2626", "#fef2f2"]].map(([t, c, bg]) => <button key={t} type="button" style={{ width: "auto", padding: "0 10px", fontSize: 13.5, fontWeight: 900, background: bg, borderColor: c, color: c }} onMouseDown={e => e.preventDefault()} onClick={() => { insH(`<div style="border:2px solid ${c};background:${bg};border-radius:12px;padding:8px 12px;margin:6px 0"><b style="color:${c}">${t}</b>اكتب هنا…</div><div><br></div>`); setPop(""); }}>{t}</button>)}</div>}
    <div ref={ref} className="cre-area" contentEditable suppressContentEditableWarning dir="rtl" data-ph="اكتب نص التعميم هنا… حدّد أي كلمة ثم اختر التنسيق من الشريط" style={{ fontSize: base, lineHeight: lh }} onInput={() => { save(); emit(); }} onKeyUp={save} onMouseUp={save} onBlur={() => { save(); emit(); }} />
  </div>;
}


const ANN_TEMPLATES = [
  {
    id: "cinematic",
    name: "سينمائي",
    icon: "🎬",
    render: (ann, cIcons, onClick) => {
      const pColor = ann.priority==="عاجل"?"#ef4444":ann.priority==="مهم"?"#f59e0b":"#0d9488";
      return (
        <div key={ann.id} onClick={()=>onClick(ann)}
          style={{
            position:"relative", borderRadius:20, overflow:"hidden",
            background: ann.bgColor||"#0f172a",
            minHeight:220, cursor:"pointer",
            boxShadow:"0 8px 32px rgba(0,0,0,.25)",
            transition:"transform .25s, box-shadow .25s",
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.02)";e.currentTarget.style.boxShadow="0 16px 48px rgba(0,0,0,.35)"}}
          onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,.25)"}}>
          {/* خلفية تدرجية داكنة */}
          <div style={{position:"absolute",inset:0,background:`linear-gradient(135deg,${pColor}33,#0f172a,#1e293b)`}}/>
          {/* خطوط زخرفية */}
          <div style={{position:"absolute",top:-40,left:-40,width:180,height:180,borderRadius:"50%",border:"2px solid "+pColor+"33"}}/>
          <div style={{position:"absolute",top:-20,left:-20,width:120,height:120,borderRadius:"50%",border:"1px solid "+pColor+"22"}}/>
          <div style={{position:"absolute",bottom:-30,right:-30,width:140,height:140,borderRadius:"50%",border:"2px solid "+pColor+"22"}}/>
          {/* المحتوى */}
          <div style={{position:"relative",padding:"22px 20px",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <span style={{fontSize:22}}>{cIcons[ann.category]||"📢"}</span>
                <span style={{background:pColor,color:"#fff",borderRadius:20,padding:"2px 12px",fontSize:11,fontWeight:900}}>{ann.priority}</span>
                {ann.pinned&&<span style={{background:"rgba(251,191,36,.2)",color:"#fbbf24",borderRadius:20,padding:"2px 10px",fontSize:10,fontWeight:700}}>📌 مثبت</span>}
              </div>
              <AnnAudience ann={ann} size="sm" />
              <h3 style={{fontSize:18,fontWeight:900,color:"#f1f5f9",lineHeight:1.4,marginBottom:4,textShadow:"0 2px 8px rgba(0,0,0,.4)"}}><AnnT a={ann} /></h3>
              <AnnDateLine ann={ann} size="sm" dark />
              <div style={{fontSize:12,color:"#94a3b8",lineHeight:1.7,maxHeight:56,overflow:"hidden"}}
                dangerouslySetInnerHTML={{__html:ann.content?.replace(/<[^>]*>/g," ").substring(0,120)+"…"}}/>
            </div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:14}}>
              <span />
              <span style={{fontSize:11,color:pColor,fontWeight:700,display:"flex",alignItems:"center",gap:4}}>اقرأ المزيد ◄</span>
            </div>
          </div>
        </div>
      );
    }
  },
  {
    id: "magazine",
    name: "مجلة",
    icon: "📰",
    render: (ann, cIcons, onClick) => {
      const pColor = ann.priority==="عاجل"?"#ef4444":ann.priority==="مهم"?"#f59e0b":"#0d9488";
      const cats = {"تعاميم":"#7c3aed","إعلانات":"#0d9488","تدريب":"#0d3b6e","اجتماعات":"#d97706"};
      const catColor = cats[ann.category]||"#0d9488";
      return (
        <div key={ann.id} onClick={()=>onClick(ann)}
          style={{
            background:"#fff", borderRadius:0, overflow:"hidden",
            borderRight:"5px solid "+pColor,
            borderBottom:"1px solid #e2e8f0",
            cursor:"pointer", position:"relative",
            transition:"background .2s",
          }}
          onMouseEnter={e=>e.currentTarget.style.background="#f8fafc"}
          onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
          <div style={{padding:"16px 18px"}}>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}>
              <span style={{background:catColor,color:"#fff",padding:"2px 10px",borderRadius:4,fontSize:10,fontWeight:900,letterSpacing:".05em"}}>{ann.category}</span>
              {ann.pinned&&<span style={{fontSize:10,color:"#f59e0b"}}>📌</span>}
            </div>
            <AnnAudience ann={ann} size="sm" />
            <h3 style={{fontSize:16,fontWeight:900,color:"#1e293b",lineHeight:1.4,marginBottom:2}}><AnnT a={ann} /></h3>
            <AnnDateLine ann={ann} size="sm" />
            <div style={{fontSize:12,color:"#64748b",lineHeight:1.8,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}
              dangerouslySetInnerHTML={{__html:ann.content?.replace(/<[^>]*>/g," ")}}/>
          </div>
        </div>
      );
    }
  },
  {
    id: "cards3d",
    name: "بطاقات",
    icon: "🃏",
    render: (ann, cIcons, onClick) => {
      const pColor = ann.priority==="عاجل"?"#ef4444":ann.priority==="مهم"?"#f59e0b":"#0d9488";
      const gradients = {
        "تعاميم":"linear-gradient(135deg,#667eea,#764ba2)",
        "إعلانات":"linear-gradient(135deg,#0d9488,#065f46)",
        "تدريب":"linear-gradient(135deg,#1e3a5f,#1d4ed8)",
        "اجتماعات":"linear-gradient(135deg,#d97706,#b45309)",
      };
      const grad = gradients[ann.category]||"linear-gradient(135deg,#0d9488,#0d3b6e)";
      return (
        <div key={ann.id} onClick={()=>onClick(ann)}
          style={{
            borderRadius:20,overflow:"hidden",cursor:"pointer",
            boxShadow:"0 10px 30px rgba(0,0,0,.15), 0 4px 10px rgba(0,0,0,.1)",
            transition:"transform .3s, box-shadow .3s",
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-6px) rotate(-1deg)";e.currentTarget.style.boxShadow="0 20px 50px rgba(0,0,0,.2)"}}
          onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0) rotate(0)";e.currentTarget.style.boxShadow="0 10px 30px rgba(0,0,0,.15)"}}>
          {/* رأس البطاقة */}
          <div style={{background:ann.bgColor?ann.bgColor:grad,padding:"20px 18px 16px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <span style={{fontSize:32}}>{cIcons[ann.category]||"📢"}</span>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                <span style={{background:"rgba(255,255,255,.25)",color:"#fff",borderRadius:20,padding:"3px 10px",fontSize:10,fontWeight:900}}>{ann.priority}</span>
                {ann.pinned&&<span style={{fontSize:10,color:"#fbbf24"}}>📌 مثبت</span>}
              </div>
            </div>
            <AnnAudience ann={ann} size="sm" />
            <h3 style={{fontSize:16,fontWeight:900,color:"#fff",lineHeight:1.4,textShadow:"0 1px 4px rgba(0,0,0,.3)"}}><AnnT a={ann} /></h3>
            <AnnDateLine ann={ann} size="sm" dark />
          </div>
          {/* جسم البطاقة */}
          <div style={{background:"#fff",padding:"14px 18px"}}>
            <div style={{fontSize:12,color:"#475569",lineHeight:1.8,marginBottom:10,display:"-webkit-box",WebkitLineClamp:3,WebkitBoxOrient:"vertical",overflow:"hidden"}}
              dangerouslySetInnerHTML={{__html:ann.content?.replace(/<[^>]*>/g," ")}}/>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span />
              <span style={{fontSize:11,color:pColor,fontWeight:900}}>◄ تفاصيل</span>
            </div>
          </div>
        </div>
      );
    }
  },
  {
    id: "minimal",
    name: "بسيط",
    icon: "✦",
    render: (ann, cIcons, onClick) => {
      const pColor = ann.priority==="عاجل"?"#ef4444":ann.priority==="مهم"?"#f59e0b":"#0d9488";
      return (
        <div key={ann.id} onClick={()=>onClick(ann)}
          style={{
            padding:"18px 20px",background:"#fff",
            borderRadius:14,cursor:"pointer",
            border:"1px solid #f1f5f9",
            boxShadow:"0 2px 8px rgba(0,0,0,.06)",
            transition:"all .2s",position:"relative",overflow:"hidden",
          }}
          onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,.12)";e.currentTarget.style.borderColor=pColor+"44"}}
          onMouseLeave={e=>{e.currentTarget.style.boxShadow="0 2px 8px rgba(0,0,0,.06)";e.currentTarget.style.borderColor="#f1f5f9"}}>
          <div style={{position:"absolute",top:0,right:0,width:3,height:"100%",background:pColor}}/>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,paddingRight:10}}>
            <span style={{fontSize:18}}>{cIcons[ann.category]||"📢"}</span>
            <span style={{fontSize:11,color:"#94a3b8",fontWeight:700,flex:1}}>{ann.category}</span>
            {ann.priority!=="عادي"&&<span style={{background:pColor+"15",color:pColor,borderRadius:20,padding:"1px 10px",fontSize:10,fontWeight:900}}>{ann.priority}</span>}
          </div>
          <div style={{paddingRight:10}}><AnnAudience ann={ann} size="sm" /></div>
          <h3 style={{fontSize:15,fontWeight:900,color:"#1e293b",lineHeight:1.4,marginBottom:2,paddingRight:10}}><AnnT a={ann} /></h3>
          <div style={{paddingRight:10}}><AnnDateLine ann={ann} size="sm" /></div>
          <div style={{fontSize:12,color:"#64748b",lineHeight:1.7,paddingRight:10,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}
            dangerouslySetInnerHTML={{__html:ann.content?.replace(/<[^>]*>/g," ")}}/>
        </div>
      );
    }
  },
];

function CreativeAnnouncementsView({ announcements }) {
  const [tplIdx, setTplIdx]     = React.useState(0);
  const [selected, setSelected] = React.useState(null);
  const [imgFull, setImgFull]   = React.useState(false);
  const [tplPickerOpen, setTplPickerOpen] = React.useState(false);
  const [animKey, setAnimKey]   = React.useState(0);

  const cIcons = {"تعاميم":"📜","إعلانات":"📢","تدريب":"🎓","اجتماعات":"🤝"};
  const template = ANN_TEMPLATES[tplIdx];
  const pinned = announcements.filter(a=>a.pinned);
  const rest   = announcements.filter(a=>!a.pinned);
  const all    = [...pinned, ...rest];

  const changeTemplate = (idx) => {
    setTplIdx(idx);
    setAnimKey(p=>p+1);
    setTplPickerOpen(false);
  };

  // ── عرض الإعلان المفرد (fullscreen) ──
  if (selected) {
    const pColor = selected.priority==="عاجل"?"#ef4444":selected.priority==="مهم"?"#f59e0b":"#0d9488";
    return (
      <div style={{
        position:"fixed",inset:0,zIndex:1000,
        background:"rgba(0,0,0,.92)",backdropFilter:"blur(12px)",
        display:"flex",alignItems:"center",justifyContent:"center",
        padding:16,
        animation:"fadeIn .3s ease",
      }}>
        <style>{`
          @keyframes fadeIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
          @keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
          .ann-detail-scroll::-webkit-scrollbar{width:4px}
          .ann-detail-scroll::-webkit-scrollbar-track{background:transparent}
          .ann-detail-scroll::-webkit-scrollbar-thumb{background:#334155;border-radius:4px}
        `}</style>

        <div className="ann-detail-scroll" style={{
          background:"#0f172a",
          borderRadius:24,
          width:"100%",maxWidth:680,
          maxHeight:"92vh",overflow:"auto",
          boxShadow:"0 32px 80px rgba(0,0,0,.6)",
          animation:"slideUp .35s ease",
        }}>
          {/* رأس التفصيل */}
          <div style={{
            background:`linear-gradient(135deg,${pColor},${pColor}99,#0d3b6e)`,
            padding:"28px 24px 22px",position:"relative",overflow:"hidden",
          }}>
            {/* زخارف خلفية */}
            <div style={{position:"absolute",top:-50,left:-50,width:200,height:200,borderRadius:"50%",border:"2px solid rgba(255,255,255,.1)"}}/>
            <div style={{position:"absolute",bottom:-30,right:-30,width:150,height:150,borderRadius:"50%",border:"1px solid rgba(255,255,255,.08)"}}/>

            <button onClick={()=>setSelected(null)}
              style={{position:"absolute",top:16,left:16,background:"rgba(255,255,255,.2)",border:"none",
                color:"#fff",borderRadius:"50%",width:34,height:34,cursor:"pointer",fontSize:16,
                display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900}}>
              ✕
            </button>

            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              <span style={{fontSize:28}}>{cIcons[selected.category]||"📢"}</span>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                <span style={{background:"rgba(255,255,255,.25)",color:"#fff",borderRadius:20,padding:"3px 12px",fontSize:11,fontWeight:900}}>{selected.priority}</span>
                <span style={{background:"rgba(255,255,255,.15)",color:"rgba(255,255,255,.9)",borderRadius:20,padding:"3px 12px",fontSize:11,fontWeight:700}}>{selected.category}</span>
                {selected.pinned&&<span style={{background:"rgba(251,191,36,.25)",color:"#fbbf24",borderRadius:20,padding:"3px 10px",fontSize:10,fontWeight:700}}>📌 مثبت</span>}
              </div>
            </div>

            <h2 style={{fontSize:22,fontWeight:900,color:"#fff",lineHeight:1.4,marginBottom:8,
              textShadow:"0 2px 8px rgba(0,0,0,.3)"}}><AnnT a={selected} /></h2>
            <div style={{fontSize:11,color:"rgba(255,255,255,.7)",fontWeight:700}}>{selected.date}</div>
          </div>

          {/* محتوى التفصيل */}
          <div style={{padding:"22px 24px"}}>
            <div style={{
              fontSize:15,lineHeight:2,color:"#cbd5e1",
              fontFamily:"'Cairo',sans-serif",
            }} className="annhtml" dangerouslySetInnerHTML={{__html:annFit(selected.content)}}/>
            {selected.ack ? <React.Suspense fallback={null}><AnnAckBox api={annAckApi()} ann={selected} /></React.Suspense> : null}
            <style>{ANN_HTML_CSS}</style>

            {/* التعليقات */}
            <div style={{marginTop:20,paddingTop:16,borderTop:"1px solid #1e293b"}}>
              <div style={{ display: "flex", justifyContent: "center", margin: "6px 0 12px" }}><AnnViews id={selected.id} /></div>
              <PublicComments itemKey={`ann-${selected.id}`} itemTitle={selected.title} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" style={{fontFamily:"'Cairo',sans-serif",minHeight:"100%",background:"transparent"}}>
      <style>{`
        @keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse-ring{0%{transform:scale(1);opacity:1}100%{transform:scale(1.5);opacity:0}}
        .ann-card-grid-${animKey} > *{animation:fadeInUp .4s ease both}
        .ann-card-grid-${animKey} > *:nth-child(1){animation-delay:.05s}
        .ann-card-grid-${animKey} > *:nth-child(2){animation-delay:.10s}
        .ann-card-grid-${animKey} > *:nth-child(3){animation-delay:.15s}
        .ann-card-grid-${animKey} > *:nth-child(4){animation-delay:.20s}
        .ann-card-grid-${animKey} > *:nth-child(5){animation-delay:.25s}
        .ann-card-grid-${animKey} > *:nth-child(n+6){animation-delay:.30s}
        .tpl-btn:hover{transform:scale(1.08)!important}
      `}</style>

      {/* ── شريط اختيار القالب ── */}
      <div style={{
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"12px 4px",marginBottom:16,
      }}>
        <div style={{fontSize:13,fontWeight:900,color:"#1e293b"}}>
          {all.length} إعلان
        </div>

        {/* زر القوالب */}
        <div style={{position:"relative"}}>
          <button onClick={()=>setTplPickerOpen(p=>!p)}
            style={{
              display:"flex",alignItems:"center",gap:8,
              background:"linear-gradient(135deg,#0d3b6e,#0d9488)",
              color:"#fff",border:"none",borderRadius:40,
              padding:"8px 18px",cursor:"pointer",
              fontFamily:"'Cairo',sans-serif",fontWeight:700,fontSize:13,
              boxShadow:"0 4px 14px rgba(13,148,136,.35)",
              transition:"transform .2s",
            }}
            onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"}
            onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
            <span style={{fontSize:18}}>{template.icon}</span>
            <span>قالب: {template.name}</span>
            <span style={{opacity:.8}}>{tplPickerOpen?"▲":"▼"}</span>
          </button>

          {tplPickerOpen && (
            <div style={{
              position:"absolute",top:"calc(100% + 8px)",left:0,
              background:"#fff",borderRadius:16,
              boxShadow:"0 12px 40px rgba(0,0,0,.18)",
              border:"1px solid #e2e8f0",
              padding:10,zIndex:100,minWidth:240,
              animation:"fadeIn .2s ease",
            }}>
              <div style={{fontSize:11,fontWeight:700,color:"#94a3b8",marginBottom:8,paddingRight:6}}>
                اختر قالب العرض
              </div>
              {ANN_TEMPLATES.map((t,i)=>(
                <button key={t.id} onClick={()=>changeTemplate(i)} className="tpl-btn"
                  style={{
                    display:"flex",alignItems:"center",gap:10,width:"100%",
                    padding:"10px 12px",borderRadius:12,border:"none",cursor:"pointer",
                    fontFamily:"'Cairo',sans-serif",textAlign:"right",
                    background:i===tplIdx?"linear-gradient(135deg,#0d3b6e,#0d9488)":"transparent",
                    color:i===tplIdx?"#fff":"#1e293b",
                    fontWeight:i===tplIdx?900:700,fontSize:13,
                    transition:"all .15s",marginBottom:2,
                  }}>
                  <span style={{fontSize:20}}>{t.icon}</span>
                  <span>{t.name}</span>
                  {i===tplIdx&&<span style={{marginRight:"auto",fontSize:10,opacity:.8}}>✓ نشط</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── شبكة الإعلانات ── */}
      {all.length === 0 ? (
        <div style={{textAlign:"center",padding:"60px 20px",color:"#94a3b8"}}>
          <div style={{fontSize:56,marginBottom:14}}>📭</div>
          <div style={{fontWeight:800,fontSize:18,marginBottom:8}}>لا توجد إعلانات بعد</div>
          <p style={{fontSize:13}}>ستظهر هنا عند إضافة أول إعلان</p>
        </div>
      ) : (
        <div
          className={`ann-card-grid-${animKey}`}
          style={{
            display:"grid",
            gridTemplateColumns: template.id==="magazine"
              ? "1fr"
              : template.id==="minimal"
              ? "1fr"
              : "repeat(auto-fill,minmax(280px,1fr))",
            gap: template.id==="magazine" ? 0 : 16,
            borderRadius: template.id==="magazine" ? 14 : 0,
            overflow: template.id==="magazine" ? "hidden" : "visible",
            border: template.id==="magazine" ? "1px solid #e2e8f0" : "none",
          }}>
          {all.map(ann => template.render(ann, cIcons, setSelected))}
        </div>
      )}
    </div>
  );
}


const CV_TT = "school-cv-tt";

const cvTI = T => Object.fromEntries(((T && T.T) || []).map((n, i) => [i, { name: ttClean(n) }]));

const cvTiOf = (T, name) => { if (!T || !T.T) return -1; const r = cvMatch(name, cvTI(T)); return r == null ? -1 : +r; };

const cvSlots = (T, ti, date) => { const di = T && T.C ? ttDayIdx(T, maDate(date)) : -1; if (di < 0 || ti < 0) return []; const out = []; Object.keys(T.C).forEach(ck => maArr(T.C[ck][di]).forEach((c, p) => { if (c && c[1] === ti) { const s = (T.S && T.S[c[0]]) || ""; if (!/احتياط/.test(s)) out.push({ p, ck, s }); } })); return out.sort((a, b) => a.p - b.p); };

const cvTmOf = (times, p) => { const x = (times || [])[p] || []; const f = z => String(z || "").replace(/^0/, ""); return x[0] ? `${f(x[0])}-${f(x[1])}` : ""; };

const cvHijOf = iso => { const h = annGToHijri(iso); return `${h.y}/${h.m}/${h.d}`; };

const cvCkC = ck => { const [lv, sec] = String(ck).split("-"); return `${sec}/${lv}`; };

const cvPIdx = p => TT_ORD.indexOf(p);

function cvWkOf(plan, date) {
  const ws = wkStart(date); const r = Object.values(plan).find(x => x && x.date && x.wk && wkStart(x.date) === ws); if (r) return r.wk;
  const s = CV_SEED.find(x => wkStart(x[3]) === ws); if (s) return s[2];
  const b = CV_SEED[0]; return b[2] + Math.round((maDate(ws) - maDate(wkStart(b[3]))) / (7 * 864e5));
}

const cvHol = d => { const X = maHolX(d); if (X) return X.work ? "" : (X.n || "إجازة"); const H = typeof DU_OFF_H !== "undefined" ? DU_OFF_H : {}; return H[d] || ""; };

function cvTkOf(plan, name) { const TS = cvTeachers(plan); const ex = TS.filter(x => cvNorm(x.name) === cvNorm(name)); if (ex.length === 1) return ex[0].tk; const E = Object.fromEntries(TS.map(x => [x.tk, { name: x.name }])); return (ex.length ? null : cvMatch(name, E)) || ("tx" + asmK(name)); }

function cvNextV(plan, ev, tk) { for (let v = 1; v <= 3; v++) { const e = ptObj(ptObj(ev[tk])[v]); if (!e.fin) return v; } return 3; }

async function cvReadNames(file) {
  const X = await loadXLSX(); const wb = X.read(await file.arrayBuffer(), { type: "array" });
  const rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: "" }).filter(r => r.some(x => String(x).trim()));
  let hi = rows.findIndex(r => r.some(x => /اسم|الاسم|المعلم/.test(String(x)))); let nc = -1, sc = -1;
  if (hi >= 0) { nc = rows[hi].findIndex(x => /اسم|الاسم|المعلم/.test(String(x))); sc = rows[hi].findIndex(x => /التخصص|المادة|تخصص/.test(String(x))); }
  if (nc < 0) { let best = 0; const cols = Math.max(0, ...rows.map(r => r.length)); for (let c = 0; c < cols; c++) { const n = rows.filter(r => /[\u0600-\u06FF]{2,}\s+[\u0600-\u06FF]{2,}/.test(String(r[c]))).length; if (n > best) { best = n; nc = c; } } }
  if (nc < 0) return [];
  const out = [], seen = new Set();
  rows.slice(hi + 1).forEach(r => { const n = String(r[nc] || "").replace(/\s+/g, " ").trim(); if (!n || !/[\u0600-\u06FF]/.test(n) || /^(م|الاسم|اسم المعلم|المعلم)$/.test(n)) return; const k = cvNorm(n); if (seen.has(k)) return; seen.add(k); out.push({ n, s: sc >= 0 ? String(r[sc] || "").trim() : "" }); });
  return out;
}

function CvAdd({ D, setD, toast, by }) {
  const [sT, setST] = useState(null); const [uT, setUT] = useState(null); const [src, setSrc] = useState("school"); const [times, setTimes] = useState(TT_DEF_TIMES);
  const [xt, setXt] = useState(null); const [mode, setMode] = useState("t"); const [busy, setBusy] = useState(""); const [showL, setShowL] = useState(false); const [newN, setNewN] = useState("");
  const [date, setDate] = useState(maKey(new Date()));
  const [tn, setTn] = useState(""); const [v, setV] = useState(1); const [slot, setSlot] = useState(null); const [man, setMan] = useState({ p: "الأولى", tm: "", c: "", s: "" });
  const [onlyL, setOnlyL] = useState(true); const [sel, setSel] = useState({});
  const [au, setAu] = useState({ start: maKey(new Date()), per: 2, v: "auto", from: "list" }); const [prev, setPrev] = useState(null);
  const nRef = useRef(null), tRef = useRef(null);
  useEffect(() => { (async () => {
    const [a, c, u, x] = await Promise.all([maGet(TT_NODE), maGet(TT_CFG), maGet(CV_TT), maGet(`${CV_CFG}/xt`)]);
    const T0 = ttFresh(a); setST(T0); setTimes(c && Array.isArray(c.times) && c.times.length ? c.times : (T0.times || TT_DEF_TIMES));
    if (u && u.C) { setUT(u); setSrc("up"); } setXt(maArr(x));
  })(); }, []);
  const T = src === "up" && uT ? uT : sT;
  if (!T || xt === null) return <div className="ma-card p-8 text-center font-bold text-gray-400">⏳ جاري تحميل الجدول والأسماء…</div>;
  const tms = src === "up" && uT && uT.times ? uT.times : times;
  const plan = D.plan; const k0 = maKey(new Date());
  const tName = ti => ttClean(T.T[ti]);
  const allNames = [...new Set([...xt.map(x => x.n), ...cvTeachers(plan).map(x => x.name), ...T.T.map(ttClean)])].filter(Boolean);
  const visOf = name => { const tk = cvTkOf(plan, name); return Object.values(plan).filter(r => r && r.tk === tk).sort((a, b) => a.v - b.v); };
  const evOf = (tk, vv) => ptObj(ptObj(D.ev[tk])[vv]);
  const saveXt = async L => { setXt(L); const ok = await cvPatch({ [`${CV_CFG}/xt`]: L.length ? L : null }); toast(ok ? `✅ حُفظت القائمة (${maAr(L.length)} معلماً)` : "📱 حُفظت على الجهاز"); };
  const upNames = async e => { const fl = e.target.files && e.target.files[0]; e.target.value = ""; if (!fl) return; setBusy("n"); try { const L = await cvReadNames(fl); if (!L.length) toast("⚠️ لم أجد أسماء في الملف — تأكد أن عمود الأسماء عنوانه «الاسم» أو «اسم المعلم»"); else { const seen = new Set(xt.map(x => cvNorm(x.n))); const add = L.filter(x => !seen.has(cvNorm(x.n))); await saveXt([...xt, ...add]); toast(`✅ أُضيف ${maAr(add.length)} معلماً من الملف${L.length - add.length ? ` (و${maAr(L.length - add.length)} موجودون مسبقاً)` : ""}`); setShowL(true); } } catch { toast("⚠️ تعذّرت قراءة الملف"); } setBusy(""); };
  const upTT = async e => { const fl = e.target.files && e.target.files[0]; e.target.value = ""; if (!fl) return; setBusy("t"); try { const X = await loadXLSX(); const wb = X.read(await fl.arrayBuffer(), { type: "array" }); const tt = ttParseWorkbook(X, wb); const val = { ...tt, at: Date.now(), src: fl.name, by }; const ok = await maPut(CV_TT, val); if (ok) { setUT(val); setSrc("up"); } toast(ok ? `✅ رُفع الجدول: ${maAr(tt.T.length)} معلماً • ${maAr(Object.keys(tt.C).length)} فصلاً` : "⚠️ تعذّر حفظ الجدول"); } catch (er) { toast("⚠️ " + ((er && er.message) || "تعذّرت قراءة الملف")); } setBusy(""); };
  // ── إنشاء/نقل زيارة
  const mk = (base, { t, s, p, tm, c, date: dt, v: vv }) => {
    const tk = cvTkOf(plan, t); const ex = Object.values(plan).find(r => r && r.tk === tk && +r.v === +vv);
    const hij = cvHijOf(dt); const wk = cvWkOf(plan, dt);
    if (ex) return { ...ex, date: dt, hij, wk, p, tm, c, s: s || ex.s, moved: ex.moved || ex.date, mby: by, mat: Date.now() };
    const T0 = cvTeachers(plan).find(x => x.tk === tk);
    return { id: "x" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), n: base, v: +vv, wk, date: dt, hij, t: T0 ? T0.name : t, s: s || "", p, tm, c, tk, add: 1, by, at: Date.now() };
  };
  const commit = async rows => {
    if (!rows.length) return false; const o = {}; const links = { ...D.cfg.links };
    rows.forEach(r => { o[`${CV_PLAN}/${r.id}`] = r; if (!links[r.tk]) { const rid = cvMatch(r.t, D.lic); if (rid) { links[r.tk] = rid; o[`${CV_CFG}/links/${r.tk}`] = rid; } } });
    const ok = await cvPatch(o);
    setD(d => ({ ...d, plan: { ...d.plan, ...Object.fromEntries(rows.map(r => [r.id, r])) }, cfg: { ...d.cfg, links } }));
    toast(ok ? `✅ ${rows.length > 1 ? `أُضيفت ${maAr(rows.length)} زيارات` : rows[0].moved && rows[0].mat ? "نُقلت الزيارة إلى الموعد الجديد" : "أُضيفت الزيارة"} — تظهر في الجدول وللمعلم` : "📱 حُفظ على الجهاز وسيُرفع عند عودة الاتصال");
    return true;
  };
  const nBase = () => Math.max(0, ...Object.values(plan).map(r => +(r && r.n) || 0)) + 1;
  const dateBar = () => <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 13.5 }}>📅 اليوم:</b><input type="date" className="ma-inp" style={{ width: 160, height: 38 }} value={date} onChange={e => { if (e.target.value) { setDate(e.target.value); setSlot(null); setSel({}); } }} /><span className="pt-st" style={{ background: "#f0fdfa", color: "#0f766e" }}>{maDay(maDate(date))} {cvHij(cvHijOf(date))}</span>{maDate(date).getDay() >= 5 ? <span className="pt-st" style={{ background: "#fee2e2", color: "#b91c1c" }}>ليس يوم دراسة</span> : null}{cvHol(date) && <span className="pt-st" style={{ background: "#fef3c7", color: "#92400e" }}>🏖️ {cvHol(date)}</span>}</div>;

  // ── (١) اختيار معلم
  const ti = tn ? cvTiOf(T, tn) : -1; const slots = ti >= 0 ? cvSlots(T, ti, date) : [];
  const tk = tn ? cvTkOf(plan, tn) : ""; const myV = tn ? visOf(tn) : [];
  const exV = myV.find(r => +r.v === +v); const exDone = exV && evOf(tk, v).fin;
  const dayVis = Object.values(plan).filter(r => r && r.date === date);
  const pickT = n => { setTn(n); setSlot(null); const t2 = cvTkOf(plan, n); setV(cvNextV(plan, D.ev, t2)); const L = xt.find(x => cvNorm(x.n) === cvNorm(n)); const pv = visOf(n)[0]; setMan(m => ({ ...m, s: (L && L.s) || (pv && pv.s) || "" })); };
  const saveOne = async () => {
    if (!tn.trim()) { toast("👤 اختر المعلم"); return; } if (exDone) { toast("✅ هذه الزيارة منفذة ومعتمدة — اختر رقم زيارة آخر"); return; }
    const x = slot ? { p: TT_ORD[slot.p], tm: cvTmOf(tms, slot.p), c: cvCkC(slot.ck), s: slot.s || man.s } : { p: man.p, tm: man.tm, c: man.c, s: man.s };
    if (!slot && !man.c && man.p !== "بالتنسيق" && !window.confirm("لم تحدد الفصل — حفظ الزيارة بدون فصل؟")) return;
    const r = mk(nBase(), { t: tn.trim(), ...x, date, v });
    if (exV && !window.confirm(`لدى ${tn} زيارة ${CV_VN[v - 1]} بتاريخ ${maDay(maDate(exV.date))} ${cvHij(exV.hij)} — نقلها إلى ${maDay(maDate(date))} ${cvHij(cvHijOf(date))}؟`)) return;
    setBusy("s"); await commit([r]); setBusy(""); setSlot(null);
  };

  // ── (٢) حسب حصص اليوم
  const di = ttDayIdx(T, maDate(date)); const P = T.P || 7;
  const listTi = new Set(xt.map(x => cvTiOf(T, x.n)).filter(i => i >= 0));
  const useL = onlyL && listTi.size > 0;
  const byP = Array.from({ length: P }, (_, p) => { const L = []; if (di >= 0) Object.keys(T.C).forEach(ck => { const c = maArr(T.C[ck][di])[p]; if (c && c[1] >= 0 && !/احتياط/.test((T.S && T.S[c[0]]) || "") && (!useL || listTi.has(c[1]))) L.push({ ti: c[1], ck, s: (T.S && T.S[c[0]]) || "", p }); }); return L.sort((a, b) => tName(a.ti).localeCompare(tName(b.ti), "ar")); });
  const selL = Object.values(sel).sort((a, b) => a.p - b.p);
  const addSel = async () => {
    if (!selL.length) return; let n = nBase(); const usedV = {}; const rows = [];
    for (const x of selL) { const nmT = tName(x.ti); const t2 = cvTkOf(plan, nmT); let vv = usedV[t2] ? usedV[t2] + 1 : cvNextV(plan, D.ev, t2); if (vv > 3) continue; usedV[t2] = vv; if (evOf(t2, vv).fin) continue; const r = mk(n++, { t: nmT, s: x.s, p: TT_ORD[x.p], tm: cvTmOf(tms, x.p), c: cvCkC(x.ck), date, v: vv }); rows.push(r); }
    const mv = rows.filter(r => r.mat).length;
    if (mv && !window.confirm(`${maAr(mv)} من المحددين لديهم زيارة مجدولة بنفس الرقم في يوم آخر — ستُنقل إلى هذا اليوم. متابعة؟`)) return;
    setBusy("d"); if (await commit(rows)) setSel({}); setBusy("");
  };

  // ── (٣) توزيع تلقائي
  const runAuto = () => {
    const names = au.from === "list" ? xt.map(x => x.n) : au.from === "plan" ? cvTeachers(plan).map(x => x.name) : T.T.map(ttClean);
    const miss = [], Q = [];
    names.forEach(nmT => { const t2 = cvTkOf(plan, nmT); const ti2 = cvTiOf(T, nmT); if (ti2 < 0) { miss.push(nmT); return; } let vv = null; const has = vx => Object.values(plan).some(r => r && r.tk === t2 && +r.v === vx); if (au.v === "auto") { for (let x = 1; x <= 3; x++) if (!has(x)) { vv = x; break; } } else if (!has(+au.v)) vv = +au.v; if (vv) Q.push({ n: nmT, tk: t2, ti: ti2, v: vv }); });
    const busyD = {}, used = {}; Object.values(plan).forEach(r => { if (!r || !r.date) return; busyD[r.date] = (busyD[r.date] || 0) + 1; const pi = cvPIdx(r.p); if (pi >= 0) (used[r.date] = used[r.date] || []).push(pi); });
    const out = []; let n = nBase(); const d = maDate(au.start);
    for (let i = 0; i < 160 && Q.length; i++, d.setDate(d.getDate() + 1)) {
      const dk = maKey(d); const w = d.getDay(); if (w > 4 || cvHol(dk) || ttDayIdx(T, d) < 0) continue;
      let cap = Math.max(0, (+au.per || 2) - (busyD[dk] || 0)); if (!cap) continue;
      for (let j = 0; j < Q.length && cap > 0; ) { const x = Q[j]; const opts = cvSlots(T, x.ti, dk).filter(o => !(used[dk] || []).includes(o.p)); const o = opts.find(o2 => o2.p >= 1 && o2.p <= 5) || opts[0]; if (!o) { j++; continue; } (used[dk] = used[dk] || []).push(o.p); busyD[dk] = (busyD[dk] || 0) + 1; cap--; out.push(mk(n++, { t: x.n, s: o.s, p: TT_ORD[o.p], tm: cvTmOf(tms, o.p), c: cvCkC(o.ck), date: dk, v: x.v })); Q.splice(j, 1); }
    }
    setPrev({ rows: out, miss, left: Q.map(x => x.n) });
  };
  const applyAuto = async () => { if (!prev || !prev.rows.length) return; if (!window.confirm(`إضافة ${maAr(prev.rows.length)} زيارة إلى الجدول؟`)) return; setBusy("a"); if (await commit(prev.rows)) setPrev(null); setBusy(""); };

  const notInTT = xt.filter(x => cvTiOf(T, x.n) < 0);
  return (
    <div className="grid gap-3">
      <div className="ma-card p-3 grid gap-2">
        <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 14 }}>🗓️ الجدول المستخدم:</b><button className={`in-chip ${src === "school" ? "on" : ""}`} onClick={() => setSrc("school")}>🏫 جدول المدرسة</button>{uT && <button className={`in-chip ${src === "up" ? "on" : ""}`} onClick={() => setSrc("up")}>📤 الجدول المرفوع ({uT.src || "Excel"})</button>}<input ref={tRef} type="file" accept=".xlsx,.xls" hidden onChange={upTT} /><button className="ma-btn" style={{ marginRight: "auto" }} disabled={busy === "t"} onClick={() => tRef.current && tRef.current.click()}>{busy === "t" ? "⏳" : "📤 رفع جدول الحصص (Excel)"}</button></div>
        <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 14 }}>👥 قائمة المعلمين المطلوب زيارتهم:</b><span className="pt-st" style={{ background: xt.length ? "#dcfce7" : "#f1f5f9", color: xt.length ? "#15803d" : "#64748b" }}>{xt.length ? `${maAr(xt.length)} معلماً` : "لم تُرفع بعد"}</span>{xt.length > 0 && <button className="ma-btn" style={{ padding: "4px 12px" }} onClick={() => setShowL(!showL)}>{showL ? "إخفاء" : "عرض وتعديل"}</button>}<input ref={nRef} type="file" accept=".xlsx,.xls,.csv" hidden onChange={upNames} /><button className="ma-btn" style={{ marginRight: "auto" }} disabled={busy === "n"} onClick={() => nRef.current && nRef.current.click()}>{busy === "n" ? "⏳" : "📤 رفع الأسماء (Excel)"}</button></div>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>ملف الأسماء: عمود بعنوان «الاسم» أو «اسم المعلم» (و«التخصص» اختياري). ملف الجدول: تصدير aSc نفسه المستخدم في جدول المدرسة. الجدول المرفوع هنا لا يغيّر جدول المدرسة.</div>
        {showL && <div className="grid gap-2" style={{ background: "#f8fafc", borderRadius: 14, padding: 10 }}>
          <div className="flex gap-1 flex-wrap">{xt.map((x, i) => <span key={i} className="in-fl" style={{ background: cvTiOf(T, x.n) >= 0 ? "#fff" : "#fff7ed", color: "#0f172a", border: "1px solid #e2e8f0", fontSize: 12.5 }}>{cvTiOf(T, x.n) >= 0 ? "" : "⚠️ "}{x.n}{x.s ? ` • ${x.s}` : ""}<button onClick={() => saveXt(xt.filter((_, j) => j !== i))} style={{ border: "none", background: "none", color: "#dc2626", fontWeight: 900, cursor: "pointer", padding: "0 2px" }}>×</button></span>)}</div>
          <div className="flex gap-2"><input className="ma-inp" style={{ flex: 1, height: 36 }} list="cv-all-names" placeholder="إضافة معلم للقائمة" value={newN} onChange={e => setNewN(e.target.value)} /><button className="ma-btn pri" onClick={() => { const n = newN.trim(); if (!n || xt.some(x => cvNorm(x.n) === cvNorm(n))) return; saveXt([...xt, { n, s: "" }]); setNewN(""); }}>＋ إضافة</button></div>
          {notInTT.length > 0 && <div style={{ fontSize: 12, fontWeight: 800, color: "#9a3412" }}>⚠️ غير موجودين في الجدول المختار (تُضاف زياراتهم يدوياً بالحصة والفصل): {notInTT.map(x => x.n).join("، ")}</div>}
        </div>}
        <datalist id="cv-all-names">{allNames.map(n => <option key={n} value={n} />)}</datalist>
      </div>

      <div className="ma-tabs">{[["t", "👤 اختيار المعلم واليوم"], ["d", "🗓️ معلمو اليوم حسب الحصص"], ["a", "⚡ توزيع تلقائي من القائمة"]].map(([k, l]) => <button key={k} className={`ma-tab ${mode === k ? "on" : ""}`} onClick={() => setMode(k)}>{l}</button>)}</div>

      {mode === "t" && <div className="ma-card p-4 grid gap-3">
        {dateBar()}
        <div className="grid gap-2" style={{ gridTemplateColumns: "1fr auto" }}><input className="ma-inp" list="cv-all-names" placeholder="👤 اكتب أو اختر اسم المعلم" value={tn} onChange={e => pickT(e.target.value)} />{tn && <button className="ma-btn" onClick={() => pickT("")}>مسح</button>}</div>
        {xt.length > 0 && !tn && <div className="flex gap-1 flex-wrap">{xt.map((x, i) => <button key={i} className="cv-chip" onClick={() => pickT(x.n)}>{x.n}</button>)}</div>}
        {tn && <>
          <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 13 }}>رقم الزيارة:</b>{[1, 2, 3].map(x => { const r = myV.find(y => +y.v === x); const dn = evOf(tk, x).fin; return <button key={x} className="cv-chip" style={v === x ? { background: "#0f766e", color: "#fff" } : null} onClick={() => setV(x)}>{CV_VN[x - 1]} {dn ? "✅" : r ? `📅 ${maDay(maDate(r.date))} ${cvHij(r.hij)}` : "• جديدة"}</button>; })}</div>
          {exV && !exDone && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#7c3aed" }}>🔁 الزيارة {CV_VN[v - 1]} مجدولة {maDay(maDate(exV.date))} {cvHij(exV.hij)} — عند الحفظ تُنقل إلى اليوم المختار</div>}
          {exDone && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#15803d" }}>✅ الزيارة {CV_VN[v - 1]} منفذة ومعتمدة — اختر رقماً آخر</div>}
          <div><b style={{ fontSize: 13.5 }}>📚 حصص {tn} يوم {maDay(maDate(date))}</b>{ti < 0 && <span style={{ fontSize: 12, fontWeight: 800, color: "#9a3412" }}> — الاسم غير موجود في الجدول المختار، حدّد الحصة يدوياً</span>}</div>
          {ti >= 0 && <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))" }}>{slots.map(o => { const taken = dayVis.some(r => cvPIdx(r.p) === o.p && r.tk !== tk); const on = slot && slot.p === o.p && slot.ck === o.ck; return <button key={o.p + o.ck} type="button" onClick={() => setSlot(on ? null : o)} style={{ textAlign: "right", border: `2px solid ${on ? "#0f766e" : "#e2e8f0"}`, background: on ? "#f0fdfa" : "#fff", borderRadius: 16, padding: "10px 12px", fontFamily: "inherit", cursor: "pointer" }}><div style={{ fontWeight: 900, fontSize: 14 }}>الحصة {TT_ORD[o.p]}</div><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{cvTm(cvTmOf(tms, o.p)) || "—"}</div><div style={{ fontSize: 12.5, fontWeight: 800 }}>{maClassName(o.ck)} • {o.s}</div>{taken && <div style={{ fontSize: 11, fontWeight: 800, color: "#b45309" }}>⚠️ لديك زيارة أخرى في هذه الحصة</div>}</button>; })}{!slots.length && <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا حصص لهذا المعلم في هذا اليوم حسب الجدول</div>}</div>}
          {!slot && <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))" }}>
            <label style={{ fontSize: 12, fontWeight: 800 }}>الحصة<select className="ma-inp" value={man.p} onChange={e => setMan({ ...man, p: e.target.value, tm: cvTmOf(tms, cvPIdx(e.target.value)) || man.tm })}>{[...TT_ORD.slice(0, P), "بالتنسيق"].map(p => <option key={p}>{p}</option>)}</select></label>
            <label style={{ fontSize: 12, fontWeight: 800 }}>الوقت<input className="ma-inp" placeholder="8:30-9:15" value={man.tm} onChange={e => setMan({ ...man, tm: e.target.value })} /></label>
            <label style={{ fontSize: 12, fontWeight: 800 }}>الفصل (فصل/صف مثل 5/1)<input className="ma-inp" placeholder="5/1" value={man.c} onChange={e => setMan({ ...man, c: e.target.value })} /></label>
            <label style={{ fontSize: 12, fontWeight: 800 }}>التخصص<input className="ma-inp" placeholder="المادة" value={man.s} onChange={e => setMan({ ...man, s: e.target.value })} /></label>
          </div>}
          <button className="ma-btn pri" style={{ justifyContent: "center", padding: 12, fontSize: 14.5 }} disabled={busy === "s" || exDone} onClick={saveOne}>{busy === "s" ? "⏳" : exV ? `📆 نقل الزيارة ${CV_VN[v - 1]} إلى ${maDay(maDate(date))}` : `➕ إضافة الزيارة ${CV_VN[v - 1]} يوم ${maDay(maDate(date))}`}</button>
        </>}
        {dayVis.length > 0 && <div className="grid gap-1"><b style={{ fontSize: 13 }}>📌 زيارات {maDay(maDate(date))} المجدولة ({maAr(dayVis.length)})</b>{dayVis.sort((a, b) => cvPIdx(a.p) - cvPIdx(b.p)).map(r => <div key={r.id} className="in-row" style={{ padding: "6px 10px" }}><span className="pt-st" style={{ background: "#ccfbf1", color: "#0f766e" }}>{r.p}</span><b style={{ fontSize: 13 }}>{r.t}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 800 }}>{r.s} • {cvCls(r.c)} • الزيارة {CV_VN[r.v - 1] || maAr(r.v)}</span></div>)}</div>}
      </div>}

      {mode === "d" && <div className="ma-card p-4 grid gap-3">
        {dateBar()}
        <div className="flex gap-2 items-center flex-wrap">{listTi.size > 0 && <label style={{ fontSize: 12.5, fontWeight: 800, display: "flex", gap: 4, alignItems: "center" }}><input type="checkbox" checked={onlyL} onChange={e => setOnlyL(e.target.checked)} />فقط المعلمون في القائمة المرفوعة</label>}<span style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>اضغط على المعلم لتحديده ثم «إضافة المحددين» — تُرتب الزيارات حسب الحصص</span></div>
        {di < 0 ? <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 16 }}>هذا اليوم ليس من أيام الجدول</div> :
          <div className="grid gap-2">{byP.map((L, p) => { const vd = dayVis.filter(r => cvPIdx(r.p) === p); return <div key={p} style={{ border: "1px solid #eef2f6", borderRadius: 16, padding: "8px 10px", background: "#fff" }}>
            <div className="flex gap-2 items-center flex-wrap" style={{ marginBottom: 6 }}><b style={{ fontSize: 13.5, color: "#0f766e" }}>الحصة {TT_ORD[p]}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{cvTm(cvTmOf(tms, p))}</span>{vd.map(r => <span key={r.id} className="in-fl" style={{ background: "#ede9fe", color: "#6d28d9" }}>📌 {r.t}</span>)}</div>
            <div className="flex gap-1 flex-wrap">{L.map(x => { const key = `${p}_${x.ti}`; const on = !!sel[key]; const vs = visOf(tName(x.ti)); const dn = vs.filter(r => evOf(r.tk, r.v).fin).length; return <button key={key + x.ck} className="cv-chip" style={on ? { background: "#0f766e", color: "#fff" } : null} onClick={() => setSel(s => { const n = { ...s }; if (n[key]) delete n[key]; else n[key] = x; return n; })}>{on ? "✓ " : ""}{tName(x.ti)} <small style={{ opacity: .75 }}>• {maClassName(x.ck)} • {x.s}{vs.length ? ` • ${maAr(dn)}/${maAr(vs.length)}` : ""}</small></button>; })}{!L.length && <span style={{ fontSize: 12, color: "#94a3b8", fontWeight: 800 }}>لا يوجد</span>}</div>
          </div>; })}</div>}
        {selL.length > 0 && <div style={{ position: "sticky", bottom: 8 }}><button className="ma-btn pri" style={{ width: "100%", justifyContent: "center", padding: 12, fontSize: 14.5 }} disabled={busy === "d"} onClick={addSel}>{busy === "d" ? "⏳" : `➕ إضافة المحددين (${maAr(selL.length)}) — ${selL.map(x => `${TT_ORD[x.p]}: ${tName(x.ti).split(" ")[0]}`).join(" • ")}`}</button></div>}
      </div>}

      {mode === "a" && <div className="ma-card p-4 grid gap-3">
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>يوزّع الزيارات على أيام الدراسة ابتداءً من التاريخ المختار، ويختار لكل معلم حصة من جدوله في ذلك اليوم دون تعارض مع زياراتك الأخرى، ويتخطى الإجازات. الزيارات الموجودة لا تتغير.</div>
        <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))" }}>
          <label style={{ fontSize: 12, fontWeight: 800 }}>البداية<input type="date" className="ma-inp" value={au.start} onChange={e => e.target.value && setAu({ ...au, start: e.target.value })} /></label>
          <label style={{ fontSize: 12, fontWeight: 800 }}>زيارات في اليوم<select className="ma-inp" value={au.per} onChange={e => setAu({ ...au, per: +e.target.value })}>{[1, 2, 3, 4].map(n => <option key={n} value={n}>{maAr(n)}</option>)}</select></label>
          <label style={{ fontSize: 12, fontWeight: 800 }}>رقم الزيارة<select className="ma-inp" value={au.v} onChange={e => setAu({ ...au, v: e.target.value })}><option value="auto">التالية لكل معلم</option>{[1, 2, 3].map(n => <option key={n} value={n}>{CV_VN[n - 1]}</option>)}</select></label>
          <label style={{ fontSize: 12, fontWeight: 800 }}>المعلمون<select className="ma-inp" value={au.from} onChange={e => setAu({ ...au, from: e.target.value })}><option value="list">القائمة المرفوعة ({maAr(xt.length)})</option><option value="plan">معلمو جدول الزيارات</option><option value="tt">كل معلمي الجدول</option></select></label>
        </div>
        <div className="flex gap-2"><button className="ma-btn pri" onClick={runAuto}>👁 معاينة التوزيع</button>{prev && <button className="ma-btn" onClick={() => setPrev(null)}>إلغاء</button>}</div>
        {prev && <>
          {prev.rows.length > 0 ? <div style={{ maxHeight: 420, overflow: "auto", border: "1px solid #e2e8f0", borderRadius: 14 }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}><thead><tr style={{ background: "#0f766e", color: "#fff", position: "sticky", top: 0 }}><th style={{ padding: 6 }}>اليوم</th><th>الحصة</th><th>المعلم</th><th>الفصل والمادة</th><th>الزيارة</th></tr></thead><tbody>{prev.rows.map(r => <tr key={r.id} style={{ borderBottom: "1px solid #eef2f6" }}><td style={{ padding: "5px 8px", fontWeight: 800 }}>{maDay(maDate(r.date))} {cvHij(r.hij)}</td><td style={{ textAlign: "center" }}>{r.p} <small style={{ color: "#64748b" }}>{cvTm(r.tm)}</small></td><td style={{ fontWeight: 800 }}>{r.t}</td><td>{cvCls(r.c)} • {r.s}</td><td style={{ textAlign: "center" }}>{CV_VN[r.v - 1]}</td></tr>)}</tbody></table></div> : <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد زيارات جديدة لإضافتها</div>}
          {prev.miss.length > 0 && <div style={{ fontSize: 12, fontWeight: 800, color: "#9a3412" }}>⚠️ غير موجودين في الجدول: {prev.miss.join("، ")}</div>}
          {prev.left.length > 0 && <div style={{ fontSize: 12, fontWeight: 800, color: "#9a3412" }}>⚠️ لم يُعثر لهم على حصة متاحة: {prev.left.join("، ")}</div>}
          {prev.rows.length > 0 && <button className="ma-btn pri" style={{ justifyContent: "center", padding: 12 }} disabled={busy === "a"} onClick={applyAuto}>{busy === "a" ? "⏳" : `✅ اعتماد وإضافة ${maAr(prev.rows.length)} زيارة`}</button>}
        </>}
      </div>}
    </div>
  );
}


function CvAdminWatcher({ navigate }) {
  const [V, setV] = useState([]); const [now, setNow] = useState(Date.now());
  const [lead, setLead] = useState(() => { try { return +localStorage.getItem("cv-alead") || 15; } catch { return 15; } });
  const [snz, setSnz] = useState({}); const [hid, setHid] = useState(() => { try { return JSON.parse(sessionStorage.getItem("cv-ahid") || "{}"); } catch { return {}; } });
  const fired = useRef({});
  const load = async () => { try { const k = maKey(new Date()); if (maOff(k)) { setV([]); return; } const [plan, ev] = await Promise.all([maGet(CV_PLAN), maGet(CV_EVAL)]); const E = ptObj(ev);
    setV(Object.values(ptObj(plan)).map(cvFixRow).filter(r => r && r.date === k && cvAt(r) && !ptObj(ptObj(E[r.tk])[r.v]).fin).sort((a, b) => cvAt(a) - cvAt(b))); } catch {} };
  useEffect(() => { load(); const a = setInterval(load, 120000); const t = setInterval(() => setNow(Date.now()), 1000); return () => { clearInterval(a); clearInterval(t); }; }, []);
  const winOf = r => { const at = +cvAt(r); return { at, from: at - lead * 60000, to: at + 45 * 60000 }; };
  const cur = V.find(r => { const w = winOf(r); return now >= w.from && now <= w.to && !hid[r.id] && !(snz[r.id] > now); });
  const next = V.find(r => +cvAt(r) > now && r !== cur);
  useEffect(() => { if (!cur) return; const w = winOf(cur); const f = fired.current[cur.id] = fired.current[cur.id] || {};
    const say = (t, b) => { try { if ("Notification" in window && Notification.permission === "granted") new Notification(t, { body: b, tag: "cv-" + cur.id }); } catch {} };
    if (!f.pre && now < w.at) { f.pre = 1; cvChime(3); say(`🔔 زيارة صفية بعد ${maAr(Math.max(1, Math.round((w.at - now) / 60000)))} دقيقة`, `${cur.t} • ${cur.s} • الحصة ${cur.p} • ${cvCls(cur.c)}`); }
    if (!f.start && now >= w.at && now < w.at + 60000) { f.start = 1; cvChime(4); say("⏰ حان موعد الزيارة الصفية الآن", `${cur.t} • ${cvCls(cur.c)}`); } }, [cur && cur.id, now >= (cur ? winOf(cur).at : 0)]);
  const open = r => { try { localStorage.setItem("cv-open", JSON.stringify({ tk: r.tk, v: r.v, at: Date.now() })); } catch {} navigate("classvisits"); };
  const hide = r => { const n = { ...hid, [r.id]: 1 }; setHid(n); try { sessionStorage.setItem("cv-ahid", JSON.stringify(n)); } catch {} };
  const rest = V.filter(r => r !== cur && +cvAt(r) > now);
  if (cur) { const at = winOf(cur).at; const left = Math.round((at - now) / 1000); const started = left <= 0;
    return <div className={`cvw ${started ? "now" : ""}`} dir="rtl" role="alert" aria-live="assertive"><style>{CV_ALERT_CSS + CVW_CSS}</style>
      <div className="cvw-in"><span className="bell" aria-hidden="true">🔔</span>
        <div style={{ minWidth: 0 }}><h3>{started ? "⏰ حان موعد الزيارة الصفية الآن" : "🎯 تنبيه عاجل: زيارة صفية قريبة"}</h3><div className="who">أ. {cur.t}</div>
          <div className="det"><b>📘 {cur.s}</b><b>🚪 {cvCls(cur.c)}</b><b>🕘 الحصة {cur.p}{cur.tm ? ` • ${cvTm(cur.tm)}` : ""}</b><b>🔢 الزيارة {CV_VN[cur.v - 1]}</b></div></div>
        <div className="cd"><div className="n">{cvwFmt(left)}</div><small>{started ? "منذ بداية الحصة" : "متبقٍ على الموعد"}</small></div></div>
      <div className="cvw-act"><button className="go" onClick={() => open(cur)}>🔭 ابدأ الرصد</button>{!started && <button onClick={() => setSnz(s => ({ ...s, [cur.id]: Date.now() + 5 * 60000 }))}>⏰ ذكّرني بعد ٥ دقائق</button>}<button onClick={() => hide(cur)}>✕ إخفاء</button>
        <button onClick={() => { const n = lead === 15 ? 10 : lead === 10 ? 5 : 15; setLead(n); try { localStorage.setItem("cv-alead", String(n)); } catch {} }} title="مدة التنبيه قبل الموعد">⏱ قبل {maAr(lead)} د</button></div>
      {rest.length > 0 && <div className="cvw-nx"><span style={{ background: "none", paddingInline: 0 }}>بقية زيارات اليوم:</span>{rest.map(r => <span key={r.id}>{cvTm(r.tm).split(" ")[0] || r.p} • {String(r.t).split(" ")[0]}</span>)}</div>}
    </div>; }
  if (next) { const left = Math.round((+cvAt(next) - now) / 60000);
    return <button className="cvw-pill" dir="rtl" onClick={() => open(next)} title="فتح الزيارات الصفية"><style>{CVW_CSS}</style>🎯 الزيارة القادمة {cvTm(next.tm).split(" ")[0]} • أ. {String(next.t).split(" ").slice(0, 2).join(" ")} • بعد {left >= 60 ? `${maAr(Math.floor(left / 60))} س ${maAr(left % 60)} د` : `${maAr(left)} د`}</button>; }
  return null;
}


function CvApproved({ D, TS }) {
  const [q, setQ] = useState("");
  const rows = TS.flatMap(t => t.vis.map(r => ({ t, r, e: ptObj(ptObj(D.ev[t.tk])[r.v]) }))).filter(o => o.e.fin).filter(o => !q || cvNorm(o.t.name).includes(cvNorm(q)) || cvNorm(o.t.s).includes(cvNorm(q))).sort((a, b) => a.t.name.localeCompare(b.t.name, "ar") || a.r.v - b.r.v);
  const lvOf = (e, n) => +obIt(e, n).lv || 0; const pctOf = e => { const a = obAvg(e); return a == null ? null : Math.round(a / 4 * 1000) / 10; };
  const LC = { 4: ["#15803d", "#dcfce7"], 3: ["#0d9488", "#ccfbf1"], 2: ["#b45309", "#fef3c7"], 1: ["#b91c1c", "#fee2e2"] };
  const print = () => { const body = `<section class="pg">${pxHead(`${maDay(new Date())}<br>${maHijri(new Date())}`)}<div class="tt"><span>جدول الزيارات الصفية المعتمدة ونتائجها — ${maAr(rows.length)} زيارة</span></div>
    <table style="font-size:8.5px"><thead><tr><th>م</th><th>المعلم</th><th>المادة</th><th>الزيارة</th><th>التاريخ</th>${OB_ITEMS.map(it => `<th title="${OB_SHORT[it.n - 1]}">${maAr(it.n)}</th>`).join("")}<th>المتوسط</th><th>النسبة</th><th>التقدير</th></tr></thead><tbody>${rows.map((o, i) => { const ov = obOverall(o.e); const p = pctOf(o.e); return `<tr><td class="c">${maAr(i + 1)}</td><td><b>${ptEsc(o.t.name)}</b></td><td class="c">${ptEsc(o.t.s || "")}</td><td class="c">${CV_VN[o.r.v - 1] || maAr(o.r.v)}</td><td class="c">${cvHij(o.r.hij)}</td>${OB_ITEMS.map(it => { const l = lvOf(o.e, it.n); return `<td class="c" style="font-weight:800;${l ? `background:${LC[l][1]};color:${LC[l][0]}` : "color:#cbd5e1"}">${l ? maAr(l) : "—"}</td>`; }).join("")}<td class="c"><b>${obAvg(o.e) == null ? "—" : maAr(Math.round(obAvg(o.e) * 100) / 100)}</b></td><td class="c"><b>${p == null ? "—" : maAr(p) + "٪"}</b></td><td class="c" style="font-weight:800;color:${ov ? ov[1] : "#64748b"}">${ov ? ov[0] : "—"}</td></tr>`; }).join("")}</tbody></table>
    <table style="font-size:8.5px"><tbody><tr>${OB_ITEMS.map(it => `<td><b>${maAr(it.n)}</b> ${OB_SHORT[it.n - 1]}</td>`).slice(0, 9).join("")}</tr><tr>${OB_ITEMS.map(it => `<td><b>${maAr(it.n)}</b> ${OB_SHORT[it.n - 1]}</td>`).slice(9).join("")}<td></td></tr></tbody></table>
    <div style="font-size:9px;color:#475569">سلم الأداء: ٤ متحقق بدرجة عالية • ٣ متحقق • ٢ متحقق جزئياً • ١ بحاجة إلى تطوير • المتوسط من المؤشرات المرصودة، والنسبة = المتوسط ÷ ٤ × ١٠٠.</div>
    ${vsRow()}</section>`; pxOpen(body, "الزيارات الصفية المعتمدة", true); };
  const printOne = o => { const ov = obOverall(o.e); const p = pctOf(o.e); pxOpen(`<section class="pg">${pxHead(`${maDay(maDate(o.r.date))}<br>${cvHij(o.r.hij)}`)}<div class="tt"><span>نتيجة الزيارة الصفية ${CV_VN[o.r.v - 1] || ""} — ${ptEsc(o.t.name)}</span></div>
    <div class="inf"><div class="w2"><b>المعلم</b>${ptEsc(o.t.name)}</div><div><b>المادة</b>${ptEsc(o.t.s || "")}</div><div><b>الفصل / الحصة</b>${cvCls(o.r.c)} • ${o.r.p || ""}</div></div>
    <table><thead><tr><th style="width:5%">م</th><th>المؤشر</th><th style="width:22%">مستوى الأداء</th></tr></thead><tbody>${obItemsOf(o.e).map(it => { const l = lvOf(o.e, it.n); return `<tr><td class="c">${maAr(obNo(it))}</td><td>${it.t}</td><td class="c">${l ? `<span class="sc" style="background:${LC[l][1]};color:${LC[l][0]}">${maAr(l)} — ${OB_LV[l][0]}</span>` : "—"}</td></tr>`; }).join("")}</tbody></table>
    <div class="res" style="grid-template-columns:repeat(3,1fr)"><div><b>${obAvg(o.e) == null ? "—" : maAr(Math.round(obAvg(o.e) * 100) / 100)}</b>المتوسط من ٤</div><div><b>${p == null ? "—" : maAr(p) + "٪"}</b>النسبة</div><div><b style="color:${ov ? ov[1] : "#64748b"};font-size:12px">${ov ? ov[0] : "—"}</b>التقدير العام</div></div>
    <div class="fb"><div><b>نقاط القوة</b>${ptEsc(o.e.str || "")}</div><div><b>فرص التحسين</b>${ptEsc(o.e.imp || "")}</div><div style="grid-column:span 2"><b>التوصيات</b>${ptEsc(o.e.rec || "")}</div></div>
    <div class="sg"><div>المعلم<br>${ptEsc(o.t.name)}<br>التوقيع: ........</div><div>الزائر<br>${ptEsc(o.e.by || "")}</div></div>${vsRow()}</section>`, "نتيجة الزيارة الصفية"); };
  return <div className="grid gap-3" dir="rtl">
    <div className="ma-card p-3 flex gap-2 flex-wrap items-center"><b>📋 الزيارات الصفية المعتمدة ({maAr(rows.length)})</b><input className="ma-inp" style={{ flex: "1 1 200px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="بحث باسم المعلم أو المادة…" /><button className="ma-btn gold" disabled={!rows.length} onClick={print}>🖨 طباعة الجدول</button></div>
    {rows.length ? <div className="ma-card" style={{ overflowX: "auto", padding: 8 }}><table className="nq-tbl" style={{ minWidth: 1100, fontSize: 12 }}><thead><tr><th>م</th><th style={{ textAlign: "right" }}>المعلم</th><th>المادة</th><th>الزيارة</th><th>التاريخ</th>{OB_ITEMS.map(it => <th key={it.n} title={OB_SHORT[it.n - 1]}>{maAr(it.n)}</th>)}<th>المتوسط</th><th>النسبة</th><th>التقدير</th><th></th></tr></thead>
      <tbody>{rows.map((o, i) => { const ov = obOverall(o.e); const p = pctOf(o.e); return <tr key={o.t.tk + o.r.v}><td>{maAr(i + 1)}</td><td style={{ textAlign: "right", fontWeight: 800 }}>{o.t.name}</td><td>{o.t.s}</td><td>{CV_VN[o.r.v - 1]}</td><td>{cvHij(o.r.hij)}</td>{OB_ITEMS.map(it => { const l = lvOf(o.e, it.n); return <td key={it.n} title={OB_SHORT[it.n - 1]} style={{ background: l ? LC[l][1] : "", color: l ? LC[l][0] : "#cbd5e1", fontWeight: 900 }}>{l ? maAr(l) : "—"}</td>; })}<td><b>{obAvg(o.e) == null ? "—" : maAr(Math.round(obAvg(o.e) * 100) / 100)}</b></td><td><b>{p == null ? "—" : `${maAr(p)}٪`}</b></td><td>{ov ? <span className="sc-badge" style={{ background: ov[2], color: ov[1] }}>{ov[0]}</span> : "—"}</td><td><button className="ma-btn" style={{ padding: "3px 8px" }} onClick={() => printOne(o)}>🖨</button></td></tr>; })}</tbody></table>
      <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b", marginTop: 6, lineHeight: 1.9 }}>{OB_ITEMS.map(it => `${maAr(it.n)} ${OB_SHORT[it.n - 1]}`).join(" • ")}</div></div>
      : <div className="ma-card p-6 text-center font-bold" style={{ color: "#64748b" }}>لا توجد زيارات معتمدة بعد.</div>}
  </div>;
}


function CvMove({ D, setD, r, close, toast }) {
  const [x, setX] = useState({ date: r.date, hij: r.hij, p: r.p, tm: r.tm, c: r.c });
  const [TT, setTT] = useState(null); const [man, setMan] = useState(false);
  useEffect(() => { (async () => { const [t, c] = await Promise.all([maGet(TT_NODE).then(ttFresh), maGet(TT_CFG)]); const T = t && t.C ? t : TT_PDF; setTT({ T, times: ttFixTimes(c && Array.isArray(c.times) && c.times.length ? c.times : (T.times || TT_PDF.times)) }); })().catch(() => setTT({ T: TT_PDF, times: ttFixTimes(TT_PDF.times) })); }, []);
  // أيام الدوام من اليوم فصاعداً (يشمل اليوم نفسه) + حصص المعلم في اليوم المختار من الجدول
  const days = (() => { const out = []; const d = new Date(); for (let i = 0; out.length < 25 && i < 60; i++) { const k = maKey(d); if (!maOff(k)) out.push(k); d.setDate(d.getDate() + 1); } return out; })();
  const ti = TT ? (() => { const idx = {}; TT.T.T.forEach((n, i) => { idx[i] = { name: ttClean(n) }; }); const m = cvMatch(r.t, idx); return m == null ? -1 : +m; })() : -1;
  const lessonsOn = k => { if (!TT || ti < 0) return []; const di = ttDayIdx(TT.T, maDate(k)); if (di < 0) return []; const L = []; Object.keys(TT.T.C).forEach(ck => maArr(TT.T.C[ck][di]).forEach((c, p) => { if (c && c[1] === ti && c[0] >= 0) L.push({ p, ck, s: (TT.T.SA && TT.T.SA[c[0]]) || TT.T.S[c[0]] || "", t: TT.times[p] || [] }); })); return L.sort((a, b) => a.p - b.p); };
  const others = k => Object.values(ptObj(D.plan)).filter(v => v && v.id !== r.id && v.date === k);
  const nowMin = (() => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); })(); const today = maKey(new Date());
  const pickLesson = (k, L) => { const h = hfxHij(k); const f = z => String(z || "").replace(/^0/, ""); const [lv, sec] = L.ck.split("-"); setX({ date: k, hij: h ? `${h.y}/${h.m}/${h.d}` : x.hij, p: TT_ORD[L.p], tm: L.t[0] ? `${f(L.t[0])}-${f(L.t[1])}` : x.tm, c: `${sec}/${lv}` }); };
  const save = async () => { const v = { ...r, ...x, moved: r.moved || r.date }; const ok = await maPut(`${CV_PLAN}/${r.id}`, v); if (ok) { setD(d => ({ ...d, plan: { ...d.plan, [r.id]: v } })); toast("✅ عُدّل موعد الزيارة"); close();
      if (v.t && (v.date !== r.date || v.p !== r.p || v.tm !== r.tm)) pushSend({ to: { names: [v.t] }, title: "🎯 موعد زيارتك الصفية", body: `${maDay(maDate(v.date))} ${hfxHijTxt(v.date)}${v.p ? " • الحصة " + v.p : ""}${v.c ? " • فصل " + v.c : ""}`, url: "/#teacher", tag: "cv-" + r.id, by: "الزيارات الصفية" });
    } else toast("⚠️ تعذّر الحفظ"); };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }} onClick={close}>
      <div className="ma-card p-4 grid gap-3" style={{ width: "min(560px,100%)", maxHeight: "90vh", overflow: "auto" }} onClick={e => e.stopPropagation()}>
        <b style={{ fontSize: 16 }}>📆 تعديل موعد زيارة {r.t} ({CV_VN[r.v - 1]})</b>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: "#0f766e" }}>الموعد الحالي: {maDay(maDate(r.date))} {cvHij(r.hij)} • الحصة {r.p}{r.tm ? ` • ${cvTm(r.tm)}` : ""}{r.c ? ` • ${cvCls(r.c)}` : ""}</div>
        <div style={{ fontSize: 13, fontWeight: 900 }}>١) اختر اليوم (من اليوم فصاعداً):</div>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 6 }}>{days.map(k => { const L = lessonsOn(k); const n = others(k).length; const on = x.date === k; return <button key={k} type="button" onClick={() => { const h = hfxHij(k); setX({ ...x, date: k, hij: h ? `${h.y}/${h.m}/${h.d}` : x.hij }); }} style={{ flex: "none", minWidth: 92, borderRadius: 14, padding: "6px 8px", cursor: "pointer", fontFamily: "inherit", border: `1.5px solid ${on ? "#0f766e" : "#e2e8f0"}`, background: on ? "#0f766e" : k === today ? "#f0fdfa" : "#fff", color: on ? "#fff" : "#0f172a", textAlign: "center" }}>
          <b style={{ display: "block", fontSize: 13 }}>{k === today ? "اليوم" : maDay(maDate(k))}</b><small style={{ display: "block", fontSize: 11, fontWeight: 800, opacity: .85 }}>{asmHij(maDate(k), false)}</small>
          <small style={{ display: "block", fontSize: 10.5, fontWeight: 900, color: on ? "#fde68a" : L.length ? "#15803d" : "#b91c1c" }}>{TT ? (ti < 0 ? "—" : L.length ? `${maAr(L.length)} حصص له` : "لا حصص") : "…"}</small>
          {n > 0 && <small style={{ display: "block", fontSize: 10.5, fontWeight: 900, color: on ? "#fff" : "#6d28d9" }}>🗓️ {maAr(n)} زيارات</small>}</button>; })}</div>
        <div style={{ fontSize: 13, fontWeight: 900 }}>٢) اختر حصته من الجدول يوم {maDay(maDate(x.date))} {asmHij(maDate(x.date))}:</div>
        {!TT ? <div style={{ color: "#94a3b8", fontWeight: 800 }}>⏳ جاري تحميل الجدول…</div> : ti < 0 ? <div style={{ color: "#b45309", fontWeight: 800, fontSize: 13 }}>لم يُعثر على اسم المعلم في الجدول المدرسي — استخدم التعديل اليدوي بالأسفل.</div> : (() => { const L = lessonsOn(x.date); if (!L.length) return <div style={{ color: "#b91c1c", fontWeight: 800, fontSize: 13 }}>لا حصص له في هذا اليوم حسب الجدول — اختر يوماً آخر.</div>; const O = others(x.date);
          return <div className="grid gap-1">{L.map(L1 => { const past = x.date === today && L1.t[1] && mlToMin(L1.t[1]) <= nowMin; const clash = O.find(v => v.p === TT_ORD[L1.p]); const sel = x.p === TT_ORD[L1.p] && x.c === `${L1.ck.split("-")[1]}/${L1.ck.split("-")[0]}`; return <button key={L1.p + L1.ck} type="button" disabled={past} onClick={() => pickLesson(x.date, L1)} style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", textAlign: "right", fontFamily: "inherit", cursor: past ? "not-allowed" : "pointer", opacity: past ? .45 : 1, borderRadius: 14, padding: "8px 12px", border: `1.5px solid ${sel ? "#0f766e" : clash ? "#f59e0b" : "#e2e8f0"}`, background: sel ? "#f0fdfa" : "#fff" }}>
            <span style={{ background: "#0f172a", color: "#fff", borderRadius: 999, padding: "1px 10px", fontWeight: 900, fontSize: 12.5 }}>{TT_ORD[L1.p]}</span><b style={{ fontSize: 13.5 }}>{L1.t[0] ? `${mlFmtT(L1.t[0])} – ${mlFmtT(L1.t[1])}` : ""}</b><span style={{ fontWeight: 800, fontSize: 13 }}>{maClassName(L1.ck)}</span><span style={{ fontWeight: 800, fontSize: 12.5, color: "#475569" }}>{L1.s}</span>
            {past && <span style={{ fontSize: 11.5, fontWeight: 900, color: "#64748b" }}>انتهت</span>}{clash && !past && <span style={{ fontSize: 11.5, fontWeight: 900, color: "#b45309" }}>⚠️ زيارة أ. {String(clash.t).split(" ")[0]} في نفس الحصة</span>}{sel && <span style={{ marginInlineStart: "auto", fontWeight: 900, color: "#0f766e" }}>✓ مختارة</span>}</button>; })}</div>; })()}
        <button type="button" className="ma-btn" style={{ justifySelf: "start", padding: "4px 12px" }} onClick={() => setMan(m => !m)}>{man ? "▲ إخفاء التعديل اليدوي" : "✎ تعديل يدوي (أيام التعويض / حصة أخرى)"}</button>
        {man && <>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>أيام التعويض المتاحة — اضغط لاختيار اليوم:</div>
        <div className="flex gap-1 flex-wrap">{D.cfg.comp.filter(c => c[0] >= maKey(new Date())).map(c => <button key={c[0]} className={`cv-chip`} style={x.date === c[0] ? { background: "#0f766e", color: "#fff" } : null} onClick={() => setX({ ...x, date: c[0], hij: c[1] })}>{maDay(maDate(c[0]))} {cvHij(c[1])}</button>)}</div>
        <div className="grid gap-2" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <label style={{ fontSize: 12, fontWeight: 800 }}>التاريخ الميلادي<input type="date" className="ma-inp" value={x.date} onChange={e => setX({ ...x, date: e.target.value })} /></label>
          <label style={{ fontSize: 12, fontWeight: 800 }}>التاريخ الهجري (سنة/شهر/يوم)<input className="ma-inp" value={x.hij} onChange={e => setX({ ...x, hij: e.target.value })} /></label>
          <label style={{ fontSize: 12, fontWeight: 800 }}>الحصة<select className="ma-inp" value={x.p} onChange={e => setX({ ...x, p: e.target.value })}>{[...TT_ORD.slice(0, 7), "بالتنسيق"].map(p => <option key={p}>{p}</option>)}</select></label>
          <label style={{ fontSize: 12, fontWeight: 800 }}>الوقت<input className="ma-inp" value={x.tm} placeholder="8:30-9:15" onChange={e => setX({ ...x, tm: e.target.value })} /></label>
          <label style={{ fontSize: 12, fontWeight: 800 }}>الفصل (فصل/صف مثل 5/1)<input className="ma-inp" value={x.c} onChange={e => setX({ ...x, c: e.target.value })} /></label>
        </div></>}
        <div style={{ fontSize: 13, fontWeight: 900, color: "#0f172a", background: "#f8fafc", borderRadius: 12, padding: "8px 12px" }}>الموعد الجديد: {maDay(maDate(x.date))} {cvHij(x.hij)} • الحصة {x.p}{x.tm ? ` • ${cvTm(x.tm)}` : ""}{x.c ? ` • ${cvCls(x.c)}` : ""}</div>
        <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={close}>إلغاء</button><button className="ma-btn pri" onClick={save}>💾 حفظ الموعد</button></div>
      </div>
    </div>
  );
}


const CV_GRP = [["math", "رياضيات", /رياض/], ["sci", "علوم", /علوم|فيزياء|كيمياء|أحياء/], ["eng", "إنجليزي", /انجليز|إنجليز|english/i], ["ar", "لغة عربية", /لغتي|عربي|العربية/], ["isl", "دراسات إسلامية", /إسلام|اسلام|قرآن|قران|تجويد|دين|فقه|توحيد|حديث/], ["soc", "اجتماعيات", /اجتماع|تاريخ|جغراف|وطنية/], ["dig", "رقمية", /رقمي|حاسب|حاسوب|تقني/], ["art", "فنية", /فني|فنون/], ["pe", "بدنية", /بدني|رياضة/], ["life", "مهارات حياتية", /حياتي|أسري|مهني|تفكير/]];

const cvGrp = s => { const x = CV_GRP.find(g => g[2].test(String(s || ""))); return x ? x[0] : "oth"; };

const cvGrpL = k => (CV_GRP.find(g => g[0] === k) || [0, "أخرى"])[1];

function cvReflowMix(plan, ev, start, TT, times, perDay = 4, mix = true) {
  const V = Object.values(plan).filter(Boolean).sort((a, b) => a.v - b.v || a.n - b.n);
  const done = r => ptObj(ptObj(ev[r.tk])[r.v]).fin;
  const mov = V.filter(r => !done(r) && r.date >= start); // الزيارات السابقة لتاريخ البداية تبقى بتاريخها (قد تكون نُفّذت ولم تُقيَّم بعد)
  const fixed = V.filter(r => !mov.includes(r));
  const wkOf = {}; CV_SEED.forEach(x => { wkOf[wkStart(x[3])] = x[2]; });
  const wkNum = d => { const w = wkStart(d); if (wkOf[w]) return wkOf[w]; const ks = Object.keys(wkOf).sort(); const b = ks[ks.length - 1]; return b ? wkOf[b] + Math.round((maDate(w) - maDate(b)) / 6048e5) : 0; };
  const hij = d => { const h = hfxHij(d); return h ? `${h.y}/${h.m}/${h.d}` : ""; };
  const tIdx = {}; if (TT && TT.T) TT.T.forEach((n, i) => { tIdx[i] = { name: ttClean(n) }; });
  const ORD = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
  const pTime = {}; CV_SEED.forEach(x => { if (x[8] && !pTime[x[7]]) pTime[x[7]] = x[8]; });
  const lastOf = {}; fixed.forEach(r => { if (!lastOf[r.tk] || r.date > lastOf[r.tk]) lastOf[r.tk] = r.date; });
  const busy = {}; fixed.forEach(r => { busy[r.date] = (busy[r.date] || 0) + 1; });
  const optsFor = (r, d) => { if (!(TT && TT.T && TT.C) || r.p === "بالتنسيق") return null; const ti = cvMatch(r.t, tIdx); const dIdx = ttDayIdx(TT, maDate(d)); if (ti == null || dIdx < 0) return null; const o = []; const gR = cvGrp(r.s); Object.keys(TT.C).forEach(ck => maArr(TT.C[ck][dIdx]).forEach((c, p) => { if (!c || c[1] !== +ti) return; const sn = String((TT.S && TT.S[c[0]]) || ""); if (/نشاط|احتياط/.test(sn)) return; o.push({ ck, p, same: cvGrp(sn) === gR ? 1 : 0 }); })); return o; };
  const gapOk = (r, d) => !lastOf[r.tk] || (maDate(d) - maDate(lastOf[r.tk])) / 864e5 >= 7;
  const q = [...mov]; const out = {}; const d0 = maDate(start); let guard = 0;
  while (q.length && guard++ < 400) {
    const d = maKey(d0); d0.setDate(d0.getDate() + 1); if (maOff(d)) continue;
    const used = []; const gU = new Set(), tU = new Set(); let n = busy[d] || 0;
    const tryPick = (strictG, strictGap) => { for (let i = 0; i < q.length && n < perDay; i++) { const r = q[i]; const g = cvGrp(r.s);
      if (tU.has(r.tk) || (mix && strictG && gU.has(g)) || (strictGap && !gapOk(r, d))) continue;
      const prevV = q.slice(0, i).some(x => x.tk === r.tk); if (prevV) continue; // لا تسبق زيارةٌ زيارةً قبلها لنفس المعلم
      const op = optsFor(r, d); let pick = null;
      if (op) { const want = Math.max(0, ORD.indexOf(r.p)); const free = op.filter(o => !used.includes(o.p)).sort((a, b) => (b.same - a.same) || Math.abs(a.p - want) - Math.abs(b.p - want) || a.p - b.p); if (!free.length) continue; pick = free[0]; }
      const nr = { ...r, date: d, hij: hij(d) || r.hij, wk: wkNum(d) || r.wk, resched: start, grp: g };
      if (pick) { const tm = (times && times[pick.p] && times[pick.p][0]) ? times[pick.p] : pTime[ORD[pick.p]] ? pTime[ORD[pick.p]].split("-") : []; const f = z => String(z || "").replace(/^0/, ""); const [lv, sec] = pick.ck.split("-"); nr.p = ORD[pick.p] || nr.p; nr.tm = tm[0] ? `${f(tm[0])}-${f(tm[1])}` : nr.tm; nr.c = `${sec}/${lv}`; nr.ttok = 1; used.push(pick.p); }
      else nr.ttok = op ? 0 : undefined;
      out[r.id] = nr; lastOf[r.tk] = d; tU.add(r.tk); gU.add(g); n++; q.splice(i, 1); i--; } };
    tryPick(true, true); tryPick(false, true); if (n < perDay && guard > 60) tryPick(false, false);
  }
  q.forEach(r => { out[r.id] = { ...r }; });
  return out;
}

function CvResched({ D, setD, toast }) {
  const [start, setStart] = useState(() => { const r = ptObj(D.cfg).resched; return r && r > "2026-10-11" ? r : "2026-10-11"; }); const [prev, setPrev] = useState(null); const [busy, setBusy] = useState(false);
  const [perDay, setPerDay] = useState(4); const [mix, setMix] = useState(true);
  const run = async () => { setBusy(true); const [tt, cfg] = await Promise.all([maGet(TT_NODE).then(ttFresh), maGet(TT_CFG)]); const T = tt && tt.C ? tt : (typeof TT_SAMPLE !== "undefined" ? TT_SAMPLE : null); const times = ttFixTimes(cfg && Array.isArray(cfg.times) ? cfg.times : (T && T.times) || TT_DEF_TIMES); setPrev({ out: cvReflowMix(D.plan, D.ev, start, T, times, perDay, mix), src: tt && tt.C ? "جدول المدرسة المرفوع" : "الجدول المرجعي" }); setBusy(false); };
  const apply = async () => { if (!window.confirm(`تطبيق الجدولة الجديدة لـ ${maAr(Object.keys(prev.out).length)} زيارة ابتداءً من ${maDay(maDate(start))}؟`)) return; setBusy(true); const np = { ...D.plan, ...prev.out }; const ok = await maPut(CV_PLAN, np); if (ok) { await cvPatch({ [`${CV_CFG}/resched`]: start }); setD(d => ({ ...d, plan: np, cfg: { ...d.cfg, resched: start } })); setPrev(null);
      // 🔔 لكل معلم تغيّر موعد زيارته: إشعار واحد بأقرب موعد
      const by = {}; Object.values(prev.out).forEach(v => { const o = ptObj(D.plan)[v.id] || {}; if (!v || !v.t || !v.date || v.date === o.date) return; if (!by[v.t] || v.date < by[v.t].date) by[v.t] = v; });
      for (const [t, v] of Object.entries(by)) pushSend({ to: { names: [t] }, title: "🎯 موعد زيارتك الصفية", body: `${maDay(maDate(v.date))} ${hfxHijTxt(v.date)}${v.p ? " • الحصة " + v.p : ""}${v.c ? " • فصل " + v.c : ""}`, url: "/#teacher", tag: "cv-" + v.id, by: "الزيارات الصفية" }); } setBusy(false); toast(ok ? "✅ طُبّقت الجدولة الجديدة — يراها المعلمون فوراً" : "⚠️ تعذّر الحفظ"); };
  const ch = prev ? Object.values(prev.out).sort((a, b) => a.date.localeCompare(b.date) || a.n - b.n) : [];
  return (
    <div className="ma-card p-4 grid gap-3" style={{ border: "2px solid #7c3aed" }}>
      <b style={{ fontSize: 15 }}>↪️ إعادة جدولة الزيارات ابتداءً من تاريخ</b>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>تُوزَّع الزيارات غير المنفذة على أيام الدوام ابتداءً من التاريخ المختار (تُستثنى الجمعة والسبت والإجازات الرسمية)، <b>بعدد ثابت من الزيارات يومياً</b>، و<b>يجمع كل يوم تخصصات مختلفة</b> (رياضيات • علوم • إنجليزي • لغة عربية • دراسات إسلامية • اجتماعيات • …). تُختار <b>الحصة من جدول المعلم الفعلي</b> دون تعارض بين حصص زيارات اليوم، ولا يُزار المعلم مرتين في أقل من أسبوع، وتبقى زيارته الأولى قبل الثانية. الزيارات المعتمدة لا تتغير.</div>
      <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 13 }}>عدد الزيارات في اليوم:</b>{[2, 3, 4, 5].map(n => <button key={n} className={`in-chip ${perDay === n ? "on" : ""}`} onClick={() => { setPerDay(n); setPrev(null); }}>{maAr(n)}</button>)}
        <label className={`in-chip ${mix ? "on" : ""}`} style={{ cursor: "pointer" }}><input type="checkbox" checked={mix} onChange={e => { setMix(e.target.checked); setPrev(null); }} style={{ marginInlineEnd: 6 }} />التنويع بين التخصصات يومياً</label></div>
      <div className="flex gap-2 items-center flex-wrap"><label style={{ fontWeight: 800, fontSize: 13 }}>البداية: <input type="date" className="ma-inp" style={{ width: 170, display: "inline-block" }} value={start} onChange={e => setStart(e.target.value)} /></label><span style={{ fontWeight: 800, color: "#7c3aed" }}>{maDay(maDate(start))}</span><button className="ma-btn pri" disabled={busy} onClick={run}>{busy ? "⏳" : "👁 معاينة الجدولة"}</button>{D.cfg.resched && <span className="in-fl" style={{ background: "#ede9fe", color: "#6d28d9" }}>آخر جدولة: من {maDay(maDate(D.cfg.resched))}</span>}</div>
      {prev && <>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>مصدر الحصص: {prev.src} • ✓ = الحصة من جدول المعلم</div>
        {(() => { const byD = {}; ch.forEach(r => (byD[r.date] = byD[r.date] || []).push(r)); const ds = Object.keys(byD).sort(); return <div className="grid gap-1" style={{ maxHeight: 260, overflow: "auto", border: "1px solid #ede9fe", borderRadius: 14, padding: 8 }}>
          <b style={{ fontSize: 13, color: "#6d28d9" }}>📅 توزيع الأيام: {maAr(ds.length)} يوماً • من {maDay(maDate(ds[0]))} {cvHij(byD[ds[0]][0].hij)} إلى {maDay(maDate(ds[ds.length - 1]))} {cvHij(byD[ds[ds.length - 1]][0].hij)}</b>
          {ds.map(d => <div key={d} className="flex items-center gap-1 flex-wrap" style={{ fontSize: 12, fontWeight: 800 }}><span style={{ width: 150, color: "#334155" }}>{maDay(maDate(d))} {cvHij(byD[d][0].hij)}</span>{byD[d].map(r => <span key={r.id} className="in-fl" style={{ background: "#f5f3ff", color: "#5b21b6" }}>{cvGrpL(cvGrp(r.s))} • {String(r.t).split(" ")[0]}</span>)}</div>)}</div>; })()}
        <div style={{ maxHeight: 420, overflow: "auto", border: "1px solid #ede9fe", borderRadius: 14 }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}><thead><tr style={{ background: "#7c3aed", color: "#fff", position: "sticky", top: 0 }}><th style={{ padding: 6 }}>المعلم</th><th>الزيارة</th><th>الموعد السابق</th><th>الموعد الجديد</th></tr></thead><tbody>{ch.map(r => { const o = D.plan[r.id]; const same = o.date === r.date && o.p === r.p; return <tr key={r.id} style={{ borderBottom: "1px solid #f3e8ff", background: same ? "#fff" : "#faf5ff" }}><td style={{ padding: "5px 8px", fontWeight: 800 }}>{r.t}</td><td style={{ textAlign: "center" }}>{CV_VN[r.v - 1]}</td><td style={{ color: "#94a3b8" }}>{maDay(maDate(o.date))} {cvHij(o.hij)} • {o.p}</td><td style={{ fontWeight: 800, color: same ? "#334155" : "#6d28d9" }}>{maDay(maDate(r.date))} {cvHij(r.hij)} • الحصة {r.p}{r.tm ? ` (${cvTm(r.tm)})` : ""} • {cvCls(r.c)} {r.ttok ? "✓" : r.ttok === 0 ? "⚠️" : ""}</td></tr>; })}</tbody></table></div>
        <div className="flex gap-2"><button className="ma-btn pri" disabled={busy} onClick={apply}>✅ تطبيق الجدولة الجديدة</button><button className="ma-btn" onClick={() => setPrev(null)}>إلغاء</button></div>
      </>}
    </div>
  );
}


function DailyAttendanceTrackerPage({ teachers }) {

  const DAYS_AR     = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
  const HIJRI_MONTHS= ["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
  const GREG_MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const DAYS_LIST   = Array.from({length:31},(_,i)=>i+1);
  // السنوات الهجرية من 1446 إلى 1452
  const HIJRI_YEARS = Array.from({length:7},(_,i)=>1446+i);
  // السنوات الميلادية من 2024 إلى 2030
  const GREG_YEARS  = Array.from({length:7},(_,i)=>2024+i);

  const STATUS_OPTIONS = [
    { val:"حاضر",   label:"✅ حاضر",   color:"#059669", bg:"#d1fae5" },
    { val:"غائب",   label:"❌ غائب",   color:"#dc2626", bg:"#fee2e2" },
    { val:"متأخر",  label:"⏰ متأخر",  color:"#d97706", bg:"#fef3c7" },
    { val:"مستأذن", label:"📋 مستأذن",color:"#2563eb", bg:"#dbeafe" },
  ];

  const ABSENCE_TYPES = [
    {val:"اضطراري",icon:"🔴"},{val:"مرضي",icon:"🏥"},
    {val:"اعتيادي",icon:"📋"},{val:"وفاة",icon:"🖤"},
    {val:"موعد مستشفى",icon:"🩺"},{val:"أخرى",icon:"📌"},
  ];

  // ── حساب التاريخ الحالي الصحيح عند الفتح ──
  const initDate = () => {
    const today = new Date();
    const dow   = today.getDay(); // 0=الأحد
    const dayName = DAYS_AR[dow] || DAYS_AR[0];
    const dayNum  = today.getDate();
    const gregM   = GREG_MONTHS[today.getMonth()];
    const gregY   = today.getFullYear();
    // تحويل إلى هجري
    let hijriM = HIJRI_MONTHS[9], hijriY = 1447; // افتراضي
    try {
      const h = gregorianToHijri(gregY, today.getMonth()+1, dayNum);
      hijriM = HIJRI_MONTHS[h.m - 1];
      hijriY = h.y;
    } catch(e){}
    return { dayName, dayNum, gregM, gregY, hijriM, hijriY };
  };

  const init = initDate();

  // ── state ──
  const [records,   setRecords]   = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [saving,    setSaving]    = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [view,      setView]      = useState("entry");
  const [search,    setSearch]    = useState("");
  const [selDay,    setSelDay]    = useState(init.dayName);
  const [selDayNum, setSelDayNum] = useState(init.dayNum);
  const [selHijriM, setSelHijriM] = useState(init.hijriM);
  const [selHijriY, setSelHijriY] = useState(init.hijriY);
  const [selGregM,  setSelGregM]  = useState(init.gregM);
  const [selGregY,  setSelGregY]  = useState(init.gregY);

  // ── عند تغيير يوم/شهر/سنة هجري → تحديث الميلادي ──
  const onHijriChange = (dayNum, hijriM, hijriY) => {
    setSelDayNum(dayNum);
    setSelHijriM(hijriM);
    setSelHijriY(hijriY);
    try {
      const hIdx = HIJRI_MONTHS.indexOf(hijriM) + 1;
      if (hIdx < 1) return;
      const d = hijriToGregorian(hijriY, hIdx, dayNum);
      setSelGregM(GREG_MONTHS[d.getMonth()]);
      setSelGregY(d.getFullYear());
      // تحديث اسم اليوم
      const dow = d.getDay();
      setSelDay(DAYS_AR[dow] !== undefined ? DAYS_AR[dow] : "—");
    } catch(e){}
  };

  // ── عند تغيير يوم/شهر/سنة ميلادي → تحديث الهجري ──
  const onGregChange = (dayNum, gregM, gregY) => {
    setSelDayNum(dayNum);
    setSelGregM(gregM);
    setSelGregY(gregY);
    try {
      const gIdx = GREG_MONTHS.indexOf(gregM) + 1;
      if (gIdx < 1) return;
      const h = gregorianToHijri(gregY, gIdx, dayNum);
      setSelHijriM(HIJRI_MONTHS[h.m - 1]);
      setSelHijriY(h.y);
      // تحديث اسم اليوم
      const d = new Date(gregY, gIdx-1, dayNum);
      const dow = d.getDay();
      setSelDay(DAYS_AR[dow] !== undefined ? DAYS_AR[dow] : "—");
    } catch(e){}
  };

  const dateKey = selDayNum+"-"+selHijriM+"-"+selHijriY;

  useEffect(() => {
    DB.get("school-daily-attendance", []).then(d => {
      setRecords(Array.isArray(d) ? d : []);
      setLoading(false);
    });
  }, []);

  const persist = (newRecs) => {
    setRecords(newRecs);
    setSaving(true);
    DB.set("school-daily-attendance", newRecs).then(() => {
      setSaving(false);
      setLastSaved(new Date().toLocaleTimeString("ar-SA-u-nu-latn",{hour:"2-digit",minute:"2-digit"}));
    });
  };

  const getRec    = (name) => records.find(r=>r.teacherName===name && r.dateKey===dateKey) || {};
  const getStatus = (name) => getRec(name).status || "";

  const patch = (name, fields) => {
    const idx  = records.findIndex(r=>r.teacherName===name && r.dateKey===dateKey);
    const base = { teacherName:name, dateKey, day:selDay, dayNum:selDayNum, hijriMonth:selHijriM, hijriYear:selHijriY, gregMonth:selGregM, gregYear:selGregY };
    const prev = idx >= 0 ? records[idx] : base;
    const next = {...prev, ...fields, updatedAt:new Date().toISOString()};
    persist(idx>=0 ? records.map((r,i)=>i===idx?next:r) : [...records, next]);
  };

  const setStatus = (name, val) => {
    if (val === getStatus(name)) patch(name,{status:"",absenceType:"",farisEntered:null});
    else if (val !== "غائب")     patch(name,{status:val,absenceType:"",farisEntered:null});
    else                          patch(name,{status:"غائب"});
  };

  const getStatusInfo  = (val) => STATUS_OPTIONS.find(s=>s.val===val);
  const getAbsTypeInfo = (val) => ABSENCE_TYPES.find(a=>a.val===val);

  const teacherList = Array.isArray(teachers)
    ? teachers.map(t=>typeof t==="string"?t:t.name).filter(Boolean) : [];
  const filtered = teacherList.filter(t=>!search||t.includes(search));

  const dayStat = (key) => teacherList.filter(t=>getStatus(t)===key).length;

  const getTeacherStats = (name) => {
    const recs = records.filter(r=>r.teacherName===name);
    const s = {حاضر:0,غائب:0,متأخر:0,مستأذن:0};
    recs.forEach(r=>{if(s[r.status]!==undefined)s[r.status]++;});
    return {...s, total:recs.length};
  };

  const deleteTeacherRecords = (name) => {
    if (!window.confirm("هل تريد حذف جميع سجلات \""+name+"\"؟ لا يمكن التراجع.")) return;
    persist(records.filter(r=>r.teacherName!==name));
  };

  const [pinnedTeachers, setPinnedTeachers] = useState({});
  const togglePin = (name) => setPinnedTeachers(p=>({...p,[name]:!p[name]}));
  const isPinned  = (name) => !!pinnedTeachers[name];

  const printReport = () => {
    const rows = filtered.map(t=>{
      const r=getRec(t), si=getStatusInfo(r.status||""), at=getAbsTypeInfo(r.absenceType||"");
      return "<tr><td>"+t+"</td><td style=\"text-align:center;font-weight:900;color:"+(si?.color||"#94a3b8")+"\">"+(si?.label||"—")+"</td><td style=\"text-align:center;color:#7c3aed\">"+(at?at.icon+" "+at.val:"—")+"</td><td style=\"text-align:center;font-weight:900;color:"+(r.farisEntered?"#059669":r.farisEntered===false?"#dc2626":"#94a3b8")+"\">"+(r.farisEntered===true?"✅ نعم":r.farisEntered===false?"❌ لا":"—")+"</td></tr>";
    }).join("");
    const st = {حاضر:dayStat("حاضر"),غائب:dayStat("غائب"),متأخر:dayStat("متأخر"),مستأذن:dayStat("مستأذن")};
    printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="UTF-8"><title>كشف الحضور اليومي</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet"><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Cairo',sans-serif;direction:rtl;font-size:12px}.page{max-width:760px;margin:0 auto;border:3px solid #0d3b6e}.hdr{background:linear-gradient(135deg,#0d3b6e,#1a5276,#0d9488);color:#fff;display:flex;align-items:stretch;min-height:78px}.hc{flex:1;padding:10px 15px;display:flex;flex-direction:column;justify-content:center}.hc.c{flex:0 0 95px;align-items:center}.hc.r{text-align:right}.hc.l{text-align:left}.logo{height:55px;filter:brightness(0) invert(1)}.tb{background:#1a2f5e;color:#fff;text-align:center;padding:9px;font-size:14px;font-weight:900;border-top:4px solid #f59e0b}.meta{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:2px solid #0d9488}.mc{padding:6px 10px;border-left:1px solid #c7d2e8;background:#f8fafd}.mc:last-child{border-left:none}.ml{font-size:9px;color:#64748b;font-weight:700}.mv{font-size:11px;font-weight:700}.stats{display:grid;grid-template-columns:repeat(4,1fr);margin:8px 12px;border:2px solid #c7d2e8;border-radius:8px;overflow:hidden}.st{padding:7px;text-align:center;border-left:1px solid #c7d2e8}.st:first-child{border-left:none}.stn{font-size:17px;font-weight:900}.stl{font-size:9px;color:#64748b}table{width:100%;border-collapse:collapse;margin:0 0 8px}thead tr{background:linear-gradient(135deg,#0d3b6e,#1d4ed8);color:#fff}th,td{padding:6px 10px;border:1px solid #c7d2e8;font-size:11px}th{font-weight:900;text-align:center}td:first-child{text-align:right}tbody tr:nth-child(even){background:#f8fafd}.sig{display:grid;grid-template-columns:1fr 1fr;margin:0 12px 8px;border:2px solid #c7d2e8;border-radius:8px;overflow:hidden}.sb{padding:10px;text-align:center;border-left:1px solid #c7d2e8}.sb:first-child{border-left:none}.sr{font-size:9px;color:#64748b}.sn{border-top:1.5px dashed #0d9488;padding-top:5px;font-size:11px;font-weight:900;color:#0d3b6e;margin-top:12px}.footer{background:#0d1b2e;color:rgba(255,255,255,.5);text-align:center;padding:5px;font-size:9px}@media print{@page{size:A4;margin:8mm}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style></head><body><div class="page"><div class="hdr"><div class="hc r"><div style="font-size:10px;opacity:.8">المملكة العربية السعودية</div><div style="font-size:13px;font-weight:900">وزارة التعليم</div><div style="font-size:10px;opacity:.8">إدارة تعليم ${SP.city}</div></div><div class="hc c"><img src="${LOGO_URL}" class="logo"/></div><div class="hc l"><div style="font-size:11px;opacity:.8">${SP.name}</div></div></div><div class="tb">كشف متابعة الحضور اليومي للمعلمين</div><div class="meta"><div class="mc"><div class="ml">اليوم</div><div class="mv">${selDay}</div></div><div class="mc"><div class="ml">الهجري</div><div class="mv">${selDayNum} ${selHijriM} ${selHijriY}هـ</div></div><div class="mc"><div class="ml">الميلادي</div><div class="mv">${selDayNum} ${selGregM} ${selGregY}م</div></div><div class="mc"><div class="ml">الإجمالي</div><div class="mv">${teacherList.length} معلم</div></div></div><div class="stats"><div class="st"><div class="stn" style="color:#059669">${st.حاضر}</div><div class="stl">حاضر</div></div><div class="st"><div class="stn" style="color:#dc2626">${st.غائب}</div><div class="stl">غائب</div></div><div class="st"><div class="stn" style="color:#d97706">${st.متأخر}</div><div class="stl">متأخر</div></div><div class="st"><div class="stn" style="color:#2563eb">${st.مستأذن}</div><div class="stl">مستأذن</div></div></div><table><thead><tr><th>اسم المعلم</th><th>الحالة</th><th>نوع الغياب</th><th>فارس</th></tr></thead><tbody>${rows}</tbody></table><div class="sig"><div class="sb"><div class="sr">مشرف الحضور</div><div class="sn">______________</div></div><div class="sb"><div class="sr">مدير المدرسة</div><div class="sn">${SP.principal}</div></div></div><div class="footer">${SP.name} — كشف الحضور اليومي</div></div><script>window.onload=()=>window.print();</script></body></html>`);
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="text-center text-gray-400"><div className="text-5xl mb-3 animate-bounce">📅</div><p className="font-bold">جاري التحميل…</p></div>
    </div>
  );

  return (
    <div dir="rtl" className="max-w-4xl mx-auto space-y-4 pb-10" style={{fontFamily:"'Cairo',sans-serif"}}>
      <style>{`
        .sb2{border:2px solid #e2e8f0;border-radius:10px;padding:5px 10px;font-size:11px;font-weight:900;cursor:pointer;background:#f8fafd;color:#475569;font-family:'Cairo',sans-serif;transition:all .15s;white-space:nowrap;}
        .sb2:hover{transform:scale(1.04);}
        .sb2.on{border-color:transparent!important;box-shadow:0 2px 10px rgba(0,0,0,.15);}
        .tb2{border:2px solid #e9d5ff;border-radius:9px;padding:5px 11px;font-size:11px;font-weight:900;cursor:pointer;background:#faf5ff;color:#7c3aed;font-family:'Cairo',sans-serif;transition:all .15s;white-space:nowrap;}
        .tb2:hover{background:#ede9fe;transform:scale(1.03);}
        .tb2.on{background:linear-gradient(135deg,#7c3aed,#6d28d9);color:#fff;border-color:transparent;box-shadow:0 2px 8px rgba(124,58,237,.3);}
        .fb2{border-radius:999px;padding:4px 12px;font-size:11px;font-weight:900;cursor:pointer;font-family:'Cairo',sans-serif;transition:all .15s;border:2px solid;}
        .fb2:hover{transform:scale(1.04);}
        .dat-sel{width:100%;padding:9px 10px;border-radius:12px;border:2px solid;font-size:13px;font-weight:900;font-family:'Cairo',sans-serif;background:#fff;focus:outline-none;cursor:pointer;}
      `}</style>

      {/* ── ترويسة ── */}
      <div className="rounded-2xl overflow-hidden shadow-xl text-white"
        style={{background:"linear-gradient(135deg,#0d3b6e 0%,#1a5276 50%,#0d9488 100%)"}}>
        <div className="flex items-stretch" style={{minHeight:80}}>
          <div className="flex-1 flex flex-col justify-center text-right px-5 py-3 border-l border-white/20">
            <div className="text-xs opacity-70">المملكة العربية السعودية</div>
            <div className="font-black text-sm">وزارة التعليم</div>
            <div className="text-xs opacity-70 mt-0.5">إدارة تعليم — جدة</div>
          </div>
          <div className="flex items-center justify-center px-4 gap-3">
            <div style={{width:"1.5px",height:52,background:"rgba(255,255,255,.3)",borderRadius:2}}/>
            <img src={LOGO_URL} alt="" style={{filter:"brightness(0) invert(1)",height:52}} />
            <div style={{width:"1.5px",height:52,background:"rgba(255,255,255,.3)",borderRadius:2}}/>
          </div>
          <div className="flex-1 flex flex-col justify-center text-left px-5 py-3">
            <div className="font-black text-sm">{SP.name}</div>
            <div className="text-xs opacity-70 mt-0.5">متابعة الحضور اليومي</div>
          </div>
        </div>
        <div className="text-center py-2.5 font-black text-base border-t-4" style={{background:"rgba(0,0,0,.28)",borderColor:"#f59e0b"}}>
          📅 كشف متابعة الحضور اليومي للمعلمين
        </div>
      </div>

      {/* ── تبديل العرض ── */}
      <div className="flex gap-2 flex-wrap items-center">
        {[{id:"entry",label:"📝 إدخال الحضور"},{id:"weekly",label:"📊 الإحصائيات"}].map(v=>(
          <button key={v.id} onClick={()=>setView(v.id)}
            className="px-5 py-2.5 rounded-xl font-black text-sm border-2 transition-all"
            style={{background:view===v.id?"linear-gradient(135deg,#0d3b6e,#1d4ed8)":"#fff",color:view===v.id?"#fff":"#475569",borderColor:view===v.id?"transparent":"#c7d2e8"}}>
            {v.label}
          </button>
        ))}
        <div className="flex-1"/>
        {view==="entry" && (
          <button onClick={printReport} className="px-5 py-2.5 rounded-xl font-black text-sm text-white"
            style={{background:"linear-gradient(135deg,#f59e0b,#d97706)"}}>
            🖨️ طباعة
          </button>
        )}
      </div>

      {view==="entry" && (<>

        {/* ── اختيار التاريخ ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-3 font-black text-sm text-white flex items-center gap-2"
            style={{background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)"}}>
            <span>📅</span> اختيار التاريخ
          </div>

          <div className="p-4 space-y-4">
            {/* ── صف التاريخ الهجري ── */}
            <div>
              <div className="text-xs font-black mb-2 flex items-center gap-1.5" style={{color:"#7c3aed"}}>
                🌙 التاريخ الهجري
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs font-black text-gray-500 mb-1 block">اليوم</label>
                  <select value={selDayNum}
                    onChange={e => onHijriChange(Number(e.target.value), selHijriM, selHijriY)}
                    className="dat-sel" style={{borderColor:"#ddd6fe"}}>
                    {DAYS_LIST.map(d=><option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-black text-gray-500 mb-1 block">الشهر الهجري</label>
                  <select value={selHijriM}
                    onChange={e => onHijriChange(selDayNum, e.target.value, selHijriY)}
                    className="dat-sel" style={{borderColor:"#ddd6fe"}}>
                    {HIJRI_MONTHS.map(m=><option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-black text-gray-500 mb-1 block">السنة الهجرية</label>
                  <select value={selHijriY}
                    onChange={e => onHijriChange(selDayNum, selHijriM, Number(e.target.value))}
                    className="dat-sel" style={{borderColor:"#ddd6fe"}}>
                    {HIJRI_YEARS.map(y=><option key={y} value={y}>{y}هـ</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* ── صف التاريخ الميلادي ── */}
            <div>
              <div className="text-xs font-black mb-2 flex items-center gap-1.5" style={{color:"#0369a1"}}>
                ☀️ التاريخ الميلادي
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs font-black text-gray-500 mb-1 block">اليوم</label>
                  <select value={selDayNum}
                    onChange={e => onGregChange(Number(e.target.value), selGregM, selGregY)}
                    className="dat-sel" style={{borderColor:"#bae6fd"}}>
                    {DAYS_LIST.map(d=><option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-black text-gray-500 mb-1 block">الشهر الميلادي</label>
                  <select value={selGregM}
                    onChange={e => onGregChange(selDayNum, e.target.value, selGregY)}
                    className="dat-sel" style={{borderColor:"#bae6fd"}}>
                    {GREG_MONTHS.map(m=><option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-black text-gray-500 mb-1 block">السنة الميلادية</label>
                  <select value={selGregY}
                    onChange={e => onGregChange(selDayNum, selGregM, Number(e.target.value))}
                    className="dat-sel" style={{borderColor:"#bae6fd"}}>
                    {GREG_YEARS.map(y=><option key={y} value={y}>{y}م</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* ── شريط ملخص اليوم المختار ── */}
            <div className="rounded-xl px-4 py-3 flex items-center justify-between gap-3 border-2"
              style={{background:"linear-gradient(135deg,#eff6ff,#f5f3ff)",borderColor:"#c4b5fd"}}>
              <div>
                <div className="font-black text-sm" style={{color:"#1d4ed8"}}>
                  📌 {selDay === "—" ? "يوم عطلة" : selDay} — {selDayNum} {selHijriM} {selHijriY}هـ
                </div>
                <div className="text-xs font-bold mt-0.5" style={{color:"#0369a1"}}>
                  ☀️ {selDayNum} {selGregM} {selGregY}م
                </div>
              </div>
              <div className="flex items-center gap-2">
                {selDay === "—" && (
                  <span className="text-xs font-black px-2 py-1 rounded-lg" style={{background:"#fef3c7",color:"#d97706"}}>
                    ⚠️ يوم عطلة
                  </span>
                )}
                <span className="text-xs font-bold" style={{color:saving?"#d97706":"#059669"}}>
                  {saving?"💾 يحفظ…":lastSaved?"✅ محفوظ "+lastSaved:""}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── إحصائيات اليوم ── */}
        <div className="grid grid-cols-4 gap-2">
          {STATUS_OPTIONS.map(s=>(
            <div key={s.val} className="rounded-2xl p-3 text-center shadow-sm" style={{background:s.bg}}>
              <div className="text-2xl font-black" style={{color:s.color}}>{dayStat(s.val)}</div>
              <div className="text-xs font-bold mt-0.5" style={{color:s.color}}>{s.val}</div>
            </div>
          ))}
        </div>

        {/* ── بحث ── */}
        <input value={search} onChange={e=>setSearch(e.target.value)}
          placeholder="🔍 بحث باسم المعلم..."
          className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm" />

        {/* ── قائمة المعلمين ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-3 font-black text-sm text-white flex items-center justify-between"
            style={{background:"linear-gradient(135deg,#065f46,#0d9488)"}}>
            <div className="flex items-center gap-2"><span>👨‍🏫</span> قائمة المعلمين</div>
            <span className="text-xs opacity-70">{filtered.length} معلم</span>
          </div>

          <div className="divide-y divide-gray-100">
            {filtered.map((teacher, i) => {
              const rec = getRec(teacher);
              const st  = rec.status || "";
              const si  = getStatusInfo(st);
              const at  = getAbsTypeInfo(rec.absenceType || "");
              const fi  = rec.farisEntered;

              return (
                <div key={i} className="p-4 space-y-3">
                  <div className="flex items-start gap-3 flex-wrap sm:flex-nowrap">
                    <div className="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black flex-shrink-0 mt-1"
                      style={{background:"#f1f5f9",color:"#64748b"}}>{i+1}</div>
                    <div className="flex-1 min-w-0 mt-0.5">
                      <div className="font-black text-sm text-gray-800">{teacher}</div>
                    </div>
                    <div className="flex gap-1.5 flex-wrap items-center">
                      {STATUS_OPTIONS.map(s=>(
                        <button key={s.val} onClick={()=>setStatus(teacher, s.val)}
                          className={"sb2"+(st===s.val?" on":"")}
                          style={st===s.val?{background:s.bg,color:s.color,borderColor:s.color}:{}}>
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {st === "غائب" && (
                    <div className="mr-10 rounded-2xl border-2 border-red-100 overflow-hidden" style={{background:"#fff8f8"}}>
                      <div className="px-4 pt-3 pb-2">
                        <div className="text-xs font-black text-red-700 mb-2">📋 نوع الغياب</div>
                        <div className="flex flex-wrap gap-2">
                          {ABSENCE_TYPES.map(a=>(
                            <button key={a.val}
                              onClick={()=>patch(teacher,{absenceType: rec.absenceType===a.val?"":a.val})}
                              className={"tb2"+(rec.absenceType===a.val?" on":"")}>
                              {a.icon} {a.val}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="px-4 pb-3 border-t border-red-100 pt-2 mt-1">
                        <div className="text-xs font-black text-red-700 mb-2">💻 هل تم إدخال الغياب في فارس؟</div>
                        <div className="flex gap-2">
                          <button onClick={()=>patch(teacher,{farisEntered: fi===true ? null : true})} className="fb2"
                            style={{background:fi===true?"#d1fae5":"#f8fafd",color:fi===true?"#065f46":"#6b7280",borderColor:fi===true?"#6ee7b7":"#e2e8f0",fontWeight:900,fontSize:12}}>
                            ✅ نعم، تم الإدخال
                          </button>
                          <button onClick={()=>patch(teacher,{farisEntered: fi===false ? null : false})} className="fb2"
                            style={{background:fi===false?"#fee2e2":"#f8fafd",color:fi===false?"#991b1b":"#6b7280",borderColor:fi===false?"#fca5a5":"#e2e8f0",fontWeight:900,fontSize:12}}>
                            ❌ لا، لم يُدخَل بعد
                          </button>
                        </div>
                        {fi===true && <div className="mt-2 text-xs font-black text-green-700">✅ تم تسجيل إدخال الغياب في فارس</div>}
                        {fi===false && <div className="mt-2 text-xs font-black text-red-600 animate-pulse">⚠️ الغياب لم يُدخَل في فارس بعد</div>}
                      </div>
                    </div>
                  )}

                  {st && st !== "غائب" && (
                    <div className="mr-10">
                      <span className="text-xs font-black px-3 py-1 rounded-full" style={{background:si?.bg,color:si?.color}}>
                        {si?.label}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="py-12 text-center text-gray-400">
                <div className="text-4xl mb-2">🔍</div>
                <div className="font-bold">لا توجد نتائج</div>
              </div>
            )}
          </div>
        </div>
      </>)}

      {view==="weekly" && (()=>{
        const uniqueDays = [...new Set(records.map(r=>r.dateKey))].sort();
        if (uniqueDays.length === 0) return (
          <div className="bg-white rounded-2xl p-10 text-center text-gray-400 shadow-sm border border-gray-100">
            <div className="text-4xl mb-2">📊</div>
            <div className="font-bold">لا توجد بيانات بعد</div>
          </div>
        );
        return (
          <div className="space-y-4">
            {teacherList.map((t,i) => {
              const stats = getTeacherStats(t);
              if (stats.total === 0) return null;
              return (
                <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-4 py-3 flex items-center justify-between"
                    style={{background:"linear-gradient(135deg,#f8fafd,#eff6ff)"}}>
                    <div className="font-black text-sm text-gray-800">{t}</div>
                    <div className="flex gap-2 text-xs font-black">
                      <span style={{color:"#059669"}}>✅ {stats.حاضر}</span>
                      <span style={{color:"#dc2626"}}>❌ {stats.غائب}</span>
                      <span style={{color:"#d97706"}}>⏰ {stats.متأخر}</span>
                      <span style={{color:"#2563eb"}}>📋 {stats.مستأذن}</span>
                    </div>
                    <button onClick={()=>deleteTeacherRecords(t)}
                      className="text-xs font-black px-3 py-1 rounded-xl"
                      style={{background:"#fee2e2",color:"#dc2626"}}>
                      🗑️ حذف
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        );
      })()}
    </div>
  );
}


const dcId = () => "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

async function dcQAdd(path, v) { const q = await dcQGet(); q.push({ path, v }); await idbKV.set("dc-q", q); }

let _dcFl = false;

async function dcFlush() {
  if (_dcFl) return (await dcQGet()).length; _dcFl = true;
  const q = await dcQGet(); const rest = [];
  for (const x of q) { const ok = navigator.onLine !== false && await maPut(x.path, x.v); if (!ok) rest.push(x); }
  await idbKV.set("dc-q", rest); _dcFl = false; return rest.length;
}

async function dcPut(path, v) { const ok = navigator.onLine !== false && await maPut(path, v); if (!ok) await dcQAdd(path, v); return ok; }

const dcCompress = f => new Promise((res, rej) => { const rd = new FileReader(); rd.onload = () => { const im = new Image(); im.onload = () => { const M = 1000; const k = Math.min(1, M / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .7)); }; im.onerror = rej; im.src = rd.result; }; rd.onerror = rej; rd.readAsDataURL(f); });

const dcNowPer = (times) => { const n = new Date(); const m = n.getHours() * 60 + n.getMinutes(); const T = (times || TT_DEF_TIMES).slice(0, 7); const i = T.findIndex(([a, b]) => { const x = mlToMin(a), y = mlToMin(b); return x != null && y != null && m >= x && m < y; }); return i >= 0 ? String(i + 1) : ""; };

const DC_CSS = `
.dc-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.dc-seg button{border:2px solid #e2e8f0;background:#fff;border-radius:18px;padding:12px;font-family:inherit;font-weight:900;font-size:14.5px;cursor:pointer;color:#334155;display:flex;align-items:center;justify-content:center;gap:8px}
.dc-seg button.on{border-color:#1e3a8a;background:#1e3a8a;color:#fff}
.dc-cls{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}
.dc-ct{border:2px solid #eef2f6;background:#fff;border-radius:16px;padding:9px 6px;font-family:inherit;cursor:pointer;text-align:center;position:relative}
.dc-ct b{display:block;font-size:14.5px;font-weight:900}.dc-ct small{font-size:11px;font-weight:800;color:#64748b}
.dc-ct .n{position:absolute;top:5px;left:5px;background:#fee2e2;color:#b91c1c;border-radius:999px;padding:0 7px;font-size:11px;font-weight:900}
.dc-stu{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:6px;max-height:360px;overflow:auto;padding:2px}
.dc-s{display:flex;align-items:center;gap:8px;border:2px solid #eef2f6;background:#fff;border-radius:14px;padding:7px 9px;font-family:inherit;cursor:pointer;text-align:right;font-weight:800;font-size:13px}
.dc-s.on{border-color:#1e3a8a;background:#eff6ff}
.dc-s i{font-style:normal;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:#f1f5f9;font-size:11.5px;flex-shrink:0}
.dc-s.on i{background:#1e3a8a;color:#fff}
.dc-cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.dc-cat{border:2px solid #e2e8f0;border-color:color-mix(in srgb,var(--c) 30%,#fff);background:#f8fafc;background:color-mix(in srgb,var(--c) 7%,#fff);color:var(--c);border-radius:16px;padding:12px 8px;font-family:inherit;font-weight:900;font-size:13.5px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center}
.dc-cat span{font-size:26px;line-height:1}
.dc-cat.on{background:var(--c);border-color:var(--c);color:#fff;box-shadow:0 12px 22px -14px var(--c)}
.dc-ph{width:96px;height:96px;border-radius:14px;border:2px dashed #cbd5e1;background:#f8fafc;display:grid;place-items:center;font-size:12px;font-weight:800;color:#64748b;cursor:pointer;font-family:inherit;position:relative;overflow:hidden}
.dc-ph img{width:100%;height:100%;object-fit:cover}
.dc-ph .x{position:absolute;top:4px;left:4px;width:22px;height:22px;border-radius:50%;border:none;background:#dc2626;color:#fff;font-weight:900;cursor:pointer;line-height:1}
.dc-save{position:sticky;bottom:8px;z-index:20}
@media (max-width:640px){.dc-cls{grid-template-columns:repeat(3,1fr)}.dc-stu{grid-template-columns:1fr}.dc-cats{grid-template-columns:repeat(2,1fr)}}
`;

function DailyConductPage({ by = "الإدارة", me = null, admin = false, staff = false }) {
  const full = admin || staff;
  const [tab, setTab] = useState("rec"); const [kind, setKind] = useState("s");
  const [classes, setClasses] = useState([]); const [ros, setRos] = useState({}); const [times, setTimes] = useState(TT_DEF_TIMES);
  const [dateK, setDateK] = useState(maKey(new Date())); const [day, setDay] = useState({});
  const [ck, setCk] = useState(null); const [sel, setSel] = useState([]); const [q, setQ] = useState("");
  const [cat, setCat] = useState(""); const [other, setOther] = useState(""); const [note, setNote] = useState(""); const [per, setPer] = useState(""); const [imgs, setImgs] = useState([]);
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [pend, setPend] = useState(0); const [mine, setMine] = useState(!full);
  const fRef = useRef(null);
  const toast = t => { setMsg(t); clearTimeout(toast.t); toast.t = setTimeout(() => setMsg(""), 3800); };
  useEffect(() => { (async () => {
    const [m, r, tc] = await Promise.all([maGet(MA_META), maGet(MA_ROSTER), maGet(TT_CFG)]);
    setClasses(maClasses(m && Array.isArray(m.counts) ? m.counts.map(n => +n || 0) : [6, 4, 4])); setRos(ptObj(r));
    const tm = ttTimesOn(maKey(new Date()), tc && Array.isArray(tc.times) && tc.times.length ? tc.times : TT_DEF_TIMES); setTimes(tm); setPer(p => p || dcNowPer(tm));
  })(); const f = async () => setPend(await dcFlush()); f(); const t = setInterval(f, 20000); window.addEventListener("online", f); return () => { clearInterval(t); window.removeEventListener("online", f); }; }, []);
  const loadDay = async () => { const d = ptObj(await maGet(`${DC_NODE}/${dateK}`)); const qq = await dcQGet(); qq.forEach(x => { if (x.v && x.v.dk === dateK && x.v.id && x.path.startsWith(DC_NODE + "/")) d[x.v.id] = x.v; }); setDay(d); };
  useEffect(() => { loadDay(); }, [dateK]);
  const studentsOf = k => maArr(ros[k] && ros[k].students).filter(x => x && x.id && x.name);
  const dayL = Object.values(day).filter(r => r && r.id).sort((a, b) => (b.at || 0) - (a.at || 0));
  const myL = dayL.filter(r => !mine || r.by === by);
  const dayByCk = {}; dayL.filter(r => !r.x).forEach(r => dayByCk[r.ck] = (dayByCk[r.ck] || 0) + 1);
  const cats = kind === "c" ? DC_CLS : DC_STU; const cc = cat && dcCat(cat, kind);
  const ready = ck && cat && (kind === "c" || sel.length) && (!cc.txt || other.trim());
  const addImg = async e => { const fs = [...(e.target.files || [])]; e.target.value = ""; const room = 2 - imgs.length; if (!fs.length || room <= 0) return; const out = []; for (const f of fs.slice(0, room)) { try { out.push(await dcCompress(f)); } catch {} } setImgs(p => [...p, ...out].slice(0, 2)); };
  const save = async () => {
    if (!ready) { toast(!ck ? "🏫 اختر الفصل" : kind === "s" && !sel.length ? "👦 اختر الطالب" : !cat ? "اختر نوع المخالفة" : "✍️ اكتب نوع المخالفة في «أخرى»"); return; }
    setBusy(true);
    const now = new Date(); const tm = `${maPad(now.getHours())}:${maPad(now.getMinutes())}`;
    const gid = imgs.length ? dcId() : "";
    const base = { k: kind, dk: dateK, time: tm, ck, cat, other: cc.txt ? other.trim() : "", note: note.trim(), per, img: gid, ni: imgs.length, by, bh: (me && me.hash) || "", role: (me && me.role) || (admin ? "admin" : "") };
    const L = kind === "c" ? [{ ...base, id: dcId(), at: now.getTime() }] : studentsOf(ck).filter(s => sel.includes(s.id)).map((s, i) => ({ ...base, id: dcId() + i, at: now.getTime() + i, sid: s.id, name: s.name, nh: s.nh || "" }));
    let bad = 0;
    if (gid && !(await dcPut(`${DC_IMG}/${gid}`, imgs))) bad++;
    for (const r of L) { if (!(await dcPut(`${DC_NODE}/${dateK}/${r.id}`, r))) bad++; }
    setDay(p => { const n = { ...p }; L.forEach(r => n[r.id] = r); return n; });
    setPend((await dcQGet()).length); setBusy(false);
    toast(bad ? "📱 حُفظ على جهازك وسيُرفع تلقائياً عند عودة الاتصال" : `✅ حُفظ: ${dcLbl(L[0])} — ${kind === "c" ? maClassName(ck) : L.length > 1 ? maAr(L.length) + " طلاب" : L[0].name.split(" ").slice(0, 2).join(" ")}`);
    setSel([]); setCat(""); setOther(""); setNote(""); setImgs([]);
  };
  const cancel = async (r) => {
    if (!full && r.by !== by) return;
    if (!r.x && !window.confirm(`إلغاء رصد «${dcLbl(r)}»${r.name ? " للطالب " + r.name : ""}؟ (يبقى محفوظاً ويمكن إعادته)`)) return;
    const v = r.x ? { ...r, x: null } : { ...r, x: { by, at: Date.now() } };
    setDay(p => ({ ...p, [r.id]: v })); await dcPut(`${DC_NODE}/${r.dk}/${r.id}`, v); setPend((await dcQGet()).length);
  };
  const pick = s => setSel(p => p.includes(s.id) ? p.filter(x => x !== s.id) : [...p, s.id]);
  const isToday = dateK === maKey(new Date());
  return (
    <div className="ma pt px-2 md:px-4 py-4" dir="rtl">
      <style>{MA_CSS + PT_CSS + IN_CSS + DC_CSS}</style>
      <div className="grid gap-4" style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="in-hero" style={{ background: "linear-gradient(135deg,#172554,#1e3a8a 55%,#0f766e)" }}>
          <div style={{ position: "relative", zIndex: 1 }} className="flex items-center gap-3 flex-wrap">
            <div style={{ width: 58, height: 58, borderRadius: 18, background: "rgba(255,255,255,.16)", display: "grid", placeItems: "center", fontSize: 30 }}>🚸</div>
            <div style={{ flex: "1 1 220px", minWidth: 0 }}><div style={{ fontSize: 20, fontWeight: 900 }}>متابعة السلوك اليومي</div><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9 }}>مخالفات الطلاب ومخالفات الفصول • {maDay(maDate(dateK))} {maHijri(maDate(dateK))}</div></div>
            <div className="flex gap-2 items-center flex-wrap"><input type="date" className="ma-inp" style={{ width: 150, height: 38 }} value={dateK} max={maKey(new Date())} onChange={e => e.target.value && setDateK(e.target.value)} />{pend > 0 && <span className="pt-st" style={{ background: "#fef3c7", color: "#92400e" }}>📱 {maAr(pend)} بانتظار الرفع</span>}</div>
          </div>
        </div>
        <div className="ma-tabs">{[["rec", "✍️ رصد جديد"], ["log", `📋 ${full ? "سجل اليوم" : "رصدي"} (${maAr((full ? dayL : dayL.filter(r => r.by === by)).filter(r => !r.x).length)})`], ...(full ? [["rep", "📊 التقرير والمتكررون"]] : [])].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

        {tab === "rec" && <>
          <div className="dc-seg"><button className={kind === "s" ? "on" : ""} onClick={() => { setKind("s"); setCat(""); }}>👦 مخالفة طالب</button><button className={kind === "c" ? "on" : ""} onClick={() => { setKind("c"); setCat(""); setSel([]); }}>🏫 مخالفة على الفصل</button></div>
          <div className="ma-card p-3"><div className="flex items-center gap-2"><b style={{ fontSize: 14 }}>🏫 الفصل</b>{ck && <span className="pt-st" style={{ background: MA_LV[+ck[0] - 1]?.soft, color: MA_LV[+ck[0] - 1]?.c }}>{maClassName(ck)}</span>}</div>
            <div className="dc-cls mt-2">{classes.map(c => <button key={c.ck} className="dc-ct" style={ck === c.ck ? { borderColor: MA_LV[c.lv].c, background: MA_LV[c.lv].soft } : null} onClick={() => { setCk(c.ck); setSel([]); setQ(""); }}>{dayByCk[c.ck] ? <span className="n">{maAr(dayByCk[c.ck])}</span> : null}<b style={{ color: MA_LV[c.lv].c }}>{maClassName(c.ck)}</b><small>{maAr(studentsOf(c.ck).length)} طالب</small></button>)}</div>
          </div>
          {kind === "s" && ck && <div className="ma-card p-3 grid gap-2">
            <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 14 }}>👦 الطالب {sel.length > 1 ? `(${maAr(sel.length)} محددون)` : ""}</b><input className="ma-inp" style={{ width: 180, height: 34, marginRight: "auto" }} placeholder="🔍 بحث" value={q} onChange={e => setQ(e.target.value)} />{sel.length > 0 && <button className="ma-btn" style={{ padding: "3px 10px" }} onClick={() => setSel([])}>إلغاء التحديد</button>}</div>
            <div className="dc-stu">{studentsOf(ck).filter(s => !q || s.name.includes(q)).map((s, i) => { const td = dayL.filter(r => r.sid === s.id && !r.x).length; return <button key={s.id} className={`dc-s ${sel.includes(s.id) ? "on" : ""}`} onClick={() => pick(s)}><i>{sel.includes(s.id) ? "✓" : maAr(i + 1)}</i><span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</span>{td > 0 && <span className="pt-st" style={{ marginRight: "auto", background: "#fee2e2", color: "#b91c1c", padding: "1px 7px" }}>{maAr(td)}</span>}</button>; })}</div>
            {!studentsOf(ck).length && <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 14 }}>لا توجد أسماء لهذا الفصل — تُرفع كشوف الطلاب من «سجل التأخر الصباحي ← الفصول»</div>}
          </div>}
          {ck && <div className="ma-card p-3 grid gap-3">
            <b style={{ fontSize: 14 }}>{kind === "c" ? "🏫 مخالفة الفصل" : "⚠️ نوع المخالفة"}</b>
            <div className="dc-cats">{cats.map(c => <button key={c.k} type="button" className={`dc-cat ${cat === c.k ? "on" : ""}`} style={{ "--c": c.c }} onClick={() => setCat(cat === c.k ? "" : c.k)}><span>{c.ic}</span>{c.t}</button>)}</div>
            {cc && cc.txt && <input className="ma-inp" placeholder={kind === "c" ? "اكتب مخالفة الفصل" : "اكتب نوع المخالفة"} value={other} onChange={e => setOther(e.target.value)} />}
            <div className="grid gap-2" style={{ gridTemplateColumns: "minmax(120px,170px) 1fr" }}>
              <label style={{ fontSize: 12.5, fontWeight: 800 }}>الحصة<select className="ma-inp" value={per} onChange={e => setPer(e.target.value)}><option value="">—</option>{TT_ORD.slice(0, 7).map((p, i) => <option key={i} value={String(i + 1)}>{p}</option>)}</select></label>
              <label style={{ fontSize: 12.5, fontWeight: 800 }}>ملاحظة (اختياري)<input className="ma-inp" placeholder="تفاصيل المخالفة" value={note} onChange={e => setNote(e.target.value)} /></label>
            </div>
            <div className="grid gap-2"><b style={{ fontSize: 13 }}>📷 صور (حتى صورتين — اختياري)</b>
              <div className="flex gap-2 flex-wrap">{imgs.map((s, i) => <div key={i} className="dc-ph"><img src={s} alt="" /><button className="x" onClick={() => setImgs(imgs.filter((_, j) => j !== i))}>×</button></div>)}{imgs.length < 2 && <button type="button" className="dc-ph" onClick={() => fRef.current?.click()}>＋ صورة</button>}<input ref={fRef} type="file" accept="image/*" multiple hidden onChange={addImg} /></div>
            </div>
          </div>}
          {ck && <div className="dc-save"><button className="ma-btn pri" style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15, opacity: ready ? 1 : .55 }} disabled={busy} onClick={save}>{busy ? "⏳ جاري الحفظ…" : `💾 حفظ ${kind === "c" ? "مخالفة الفصل" : sel.length > 1 ? `المخالفة لـ ${maAr(sel.length)} طلاب` : "المخالفة"}`}</button></div>}
          {ck && dayL.filter(r => r.ck === ck).length > 0 && <div className="ma-card p-3 grid gap-2"><b style={{ fontSize: 13.5 }}>📋 رصد {maClassName(ck)} {isToday ? "اليوم" : "في هذا اليوم"}</b>{dayL.filter(r => r.ck === ck).map(r => <DcRow key={r.id} r={r} onCancel={cancel} canEdit={full || r.by === by} />)}</div>}
        </>}

        {tab === "log" && <div className="grid gap-2">
          {full && <div className="ma-card p-2 flex gap-2 items-center flex-wrap"><button className={`in-chip ${!mine ? "on" : ""}`} onClick={() => setMine(false)}>الكل</button><button className={`in-chip ${mine ? "on" : ""}`} onClick={() => setMine(true)}>رصدي فقط</button></div>}
          {(full ? myL : dayL.filter(r => r.by === by)).map(r => <DcRow key={r.id} r={r} onCancel={cancel} canEdit={full || r.by === by} />)}
          {!(full ? myL : dayL.filter(r => r.by === by)).length && <div className="ma-card p-8 text-center" style={{ color: "#15803d", fontWeight: 900 }}>لا يوجد رصد {isToday ? "اليوم" : "في هذا اليوم"}</div>}
        </div>}
        {tab === "rep" && full && <DcReport classes={classes} by={by} />}
      </div>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, maxWidth: "92vw" }}>{msg}</div>}
    </div>
  );
}


function DailyQuizPage({ classList }) {
  const [tab, setTab] = useState("create");
  const [plans, setPlans] = useState([]);
  const [activePlan, setActivePlan] = useState(null);
  const [form, setForm] = useState({ title:"", subject:"", days:8, questions:[] });
  const [newQ, setNewQ] = useState({ text:"", options:["","","",""], answer:0 });
  const [dayIdx, setDayIdx] = useState(0);
  const [studentName, setStudentName] = useState("");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState([]);

  useEffect(() => {
    DB.get("school-daily-quiz-plans",[]).then(d=>setPlans(Array.isArray(d)?d:[]));
    DB.get("school-daily-quiz-results",[]).then(d=>setResults(Array.isArray(d)?d:[]));
  },[]);

  const savePlans = p => { setPlans(p); DB.set("school-daily-quiz-plans",p); };
  const saveResults = r => { setResults(r); DB.set("school-daily-quiz-results",r); };

  const addQ = () => {
    if (!newQ.text.trim() || newQ.options.some(o=>!o.trim())) { alert("أكمل السؤال والخيارات الأربعة"); return; }
    setForm(f=>({...f, questions:[...f.questions,{...newQ,id:Date.now()}]}));
    setNewQ({text:"",options:["","","",""],answer:0});
  };

  const createPlan = () => {
    if (!form.title.trim()||form.questions.length<1) { alert("أدخل العنوان وسؤالاً واحداً على الأقل"); return; }
    const qPerDay = Math.ceil(form.questions.length/form.days);
    const days = Array.from({length:form.days},(_,i)=>({
      day:i+1,
      questions: form.questions.slice(i*qPerDay,(i+1)*qPerDay),
    })).filter(d=>d.questions.length>0);
    const plan = {id:Date.now(), title:form.title, subject:form.subject, days, createdAt:new Date().toLocaleDateString("ar-SA")};
    savePlans([plan,...plans]);
    setForm({title:"",subject:"",days:8,questions:[]});
    setTab("run");
    setActivePlan(plan);
  };

  const submitAnswer = () => {
    if (!studentName.trim()) { alert("أدخل اسمك"); return; }
    const todayQs = activePlan?.days[dayIdx]?.questions||[];
    const score = todayQs.filter((q,qi)=>answers[qi]===q.answer).length;
    const entry = {id:Date.now(),planId:activePlan.id,planTitle:activePlan.title,day:dayIdx+1,studentName,score,total:todayQs.length,date:new Date().toLocaleDateString("ar-SA")};
    saveResults([entry,...results]);
    setSubmitted(true);
  };

  const todayQs = activePlan?.days[dayIdx]?.questions||[];
  const dayResults = results.filter(r=>r.planId===activePlan?.id&&r.day===dayIdx+1);

  return (
    <div dir="rtl" className="space-y-4">
      <div className="rounded-b-2xl overflow-hidden shadow-xl" style={{background:"linear-gradient(135deg,#7c3aed,#2563eb)"}}>
        <div className="p-6 text-white">
          <h2 className="text-2xl font-black mb-1">🎯 الاختبار الجماعي اليومي</h2>
          <p className="opacity-80 text-sm">توزيع المعايير على أيام — الإجابة مخفية حتى يجاوب الجميع</p>
        </div>
      </div>
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm overflow-x-auto">
        {[{id:"create",l:"➕ إنشاء خطة"},{id:"run",l:"▶️ تشغيل اختبار"},{id:"results",l:"📊 النتائج"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)}
            className={"flex-shrink-0 px-4 py-2 rounded-xl text-xs font-black transition-all "+(tab===t.id?"bg-purple-600 text-white shadow":"text-gray-500 hover:bg-gray-50")}>
            {t.l}
          </button>
        ))}
      </div>

      {/* إنشاء خطة */}
      {tab==="create" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
            <h3 className="font-black text-gray-800 text-sm">📋 بيانات الخطة</h3>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="text-xs font-bold text-gray-500 block mb-1">عنوان الخطة</label>
                <input value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder="مثال: اختبار الوحدة الأولى" className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-purple-400 focus:outline-none" style={{fontFamily:"inherit"}}/></div>
              <div><label className="text-xs font-bold text-gray-500 block mb-1">المادة</label>
                <input value={form.subject} onChange={e=>setForm(f=>({...f,subject:e.target.value}))} placeholder="رياضيات، علوم..." className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-purple-400 focus:outline-none" style={{fontFamily:"inherit"}}/></div>
            </div>
            <div><label className="text-xs font-bold text-gray-500 block mb-1">عدد الأيام: {form.days}</label>
              <input type="range" min="1" max="30" value={form.days} onChange={e=>setForm(f=>({...f,days:Number(e.target.value)}))} className="w-full"/></div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
            <h3 className="font-black text-gray-800 text-sm">❓ إضافة أسئلة ({form.questions.length} سؤال)</h3>
            <textarea value={newQ.text} onChange={e=>setNewQ(p=>({...p,text:e.target.value}))} placeholder="نص السؤال..." rows={2}
              className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-purple-400 focus:outline-none resize-none" style={{fontFamily:"inherit"}}/>
            <div className="grid grid-cols-2 gap-2">
              {newQ.options.map((op,i)=>(
                <div key={i} className="flex items-center gap-2">
                  <input type="radio" name="ans" checked={newQ.answer===i} onChange={()=>setNewQ(p=>({...p,answer:i}))} className="accent-green-500"/>
                  <input value={op} onChange={e=>setNewQ(p=>({...p,options:p.options.map((o,j)=>j===i?e.target.value:o)}))}
                    placeholder={`خيار ${i+1}${i===newQ.answer?" ✓ (الصحيح)":""}`}
                    className="flex-1 px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-green-400" style={{fontFamily:"inherit"}}/>
                </div>
              ))}
            </div>
            <div className="text-xs text-gray-400">حدد الدائرة بجانب الإجابة الصحيحة ✓</div>
            <button onClick={addQ} className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm">+ إضافة السؤال</button>
            {form.questions.length>0 && (
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {form.questions.map((q,i)=>(
                  <div key={q.id} className="flex items-center justify-between bg-purple-50 rounded-xl px-3 py-2">
                    <span className="text-xs font-bold text-purple-800 truncate">{i+1}. {q.text}</span>
                    <button onClick={()=>setForm(f=>({...f,questions:f.questions.filter(x=>x.id!==q.id)}))} className="text-red-400 text-xs px-2">✕</button>
                  </div>
                ))}
              </div>
            )}
            {form.questions.length>0 && (
              <div className="bg-blue-50 rounded-xl p-3 text-xs text-blue-700 font-bold">
                📅 {form.questions.length} سؤال ÷ {form.days} أيام = {Math.ceil(form.questions.length/form.days)} سؤال/يوم تقريباً
              </div>
            )}
          </div>
          <button onClick={createPlan} disabled={!form.title||form.questions.length===0}
            className="w-full py-3 rounded-2xl text-white font-black text-base disabled:opacity-40"
            style={{background:"linear-gradient(135deg,#7c3aed,#2563eb)"}}>
            ✅ إنشاء الخطة وتوزيعها
          </button>
        </div>
      )}

      {/* تشغيل الاختبار */}
      {tab==="run" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <label className="text-xs font-bold text-gray-500 block mb-1">اختر الخطة</label>
            <select value={activePlan?.id||""} onChange={e=>{const p=plans.find(x=>x.id===Number(e.target.value));setActivePlan(p);setDayIdx(0);setSubmitted(false);setRevealed(false);setAnswers({});}}
              className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold focus:outline-none" style={{fontFamily:"inherit"}}>
              <option value="">— اختر خطة —</option>
              {plans.map(p=><option key={p.id} value={p.id}>{p.title} | {p.subject}</option>)}
            </select>
          </div>
          {activePlan && (
            <>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {activePlan.days.map((d,i)=>(
                  <button key={i} onClick={()=>{setDayIdx(i);setSubmitted(false);setRevealed(false);setAnswers({});}}
                    className={"flex-shrink-0 px-4 py-2 rounded-xl text-xs font-black transition-all border-2 "+
                      (dayIdx===i?"bg-purple-600 text-white border-purple-600":"bg-white text-gray-600 border-gray-200 hover:border-purple-300")}>
                    يوم {d.day}
                    <div className="text-xs opacity-70">{d.questions.length} سؤال</div>
                  </button>
                ))}
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-black text-gray-800">اليوم {activePlan.days[dayIdx]?.day} — {activePlan.subject}</h3>
                  <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold">{todayQs.length} سؤال</span>
                </div>
                {!submitted ? (
                  <div className="space-y-4">
                    <input value={studentName} onChange={e=>setStudentName(e.target.value)} placeholder="اسم الطالب" className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-purple-400 focus:outline-none" style={{fontFamily:"inherit"}}/>
                    {todayQs.map((q,qi)=>(
                      <div key={q.id} className="bg-gray-50 rounded-xl p-4">
                        <div className="font-bold text-gray-800 text-sm mb-3">{qi+1}. {q.text}</div>
                        <div className="grid grid-cols-1 gap-2">
                          {q.options.map((op,oi)=>(
                            <button key={oi} onClick={()=>setAnswers(p=>({...p,[qi]:oi}))}
                              className={"w-full text-right px-4 py-2.5 rounded-xl border-2 text-sm font-bold transition-all "+
                                (answers[qi]===oi?"border-purple-500 bg-purple-50 text-purple-800":"border-gray-200 bg-white text-gray-700 hover:border-purple-300")}>
                              {["أ","ب","ج","د"][oi]}. {op}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <button onClick={submitAnswer} disabled={Object.keys(answers).length<todayQs.length}
                      className="w-full py-3 rounded-2xl text-white font-black disabled:opacity-40"
                      style={{background:"linear-gradient(135deg,#7c3aed,#2563eb)"}}>
                      ✅ تسليم الإجابات
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <div className="text-4xl mb-2">⏳</div>
                    <div className="font-black text-gray-700 mb-1">تم التسليم!</div>
                    <div className="text-sm text-gray-400 mb-4">انتظر حتى يجاوب بقية الطلاب</div>
                    <div className="text-xs text-gray-400 mb-3">{dayResults.length} طالب سلّم حتى الآن</div>
                    {!revealed ? (
                      <button onClick={()=>setRevealed(true)} className="px-6 py-2.5 rounded-xl bg-green-600 text-white font-black text-sm hover:bg-green-700">
                        🎯 كشف الإجابات الصحيحة
                      </button>
                    ) : (
                      <div className="space-y-3 text-right">
                        {todayQs.map((q,qi)=>(
                          <div key={q.id} className="bg-gray-50 rounded-xl p-4">
                            <div className="font-bold text-sm mb-2">{qi+1}. {q.text}</div>
                            {q.options.map((op,oi)=>(
                              <div key={oi} className={"flex items-center gap-2 px-3 py-2 rounded-xl mb-1 text-sm "+(oi===q.answer?"bg-green-100 text-green-800 font-black":answers[qi]===oi&&oi!==q.answer?"bg-red-100 text-red-700":"text-gray-500")}>
                                {oi===q.answer?"✅":answers[qi]===oi?"❌":"○"} {["أ","ب","ج","د"][oi]}. {op}
                              </div>
                            ))}
                          </div>
                        ))}
                        <div className="bg-purple-50 rounded-xl p-4 text-center">
                          <div className="text-2xl font-black text-purple-700">{todayQs.filter((q,qi)=>answers[qi]===q.answer).length}/{todayQs.length}</div>
                          <div className="text-xs text-purple-500 font-bold">نتيجتك</div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
          {plans.length===0 && <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">📋</div><div className="font-black text-gray-400">أنشئ خطة أولاً من تبويب "إنشاء خطة"</div></div>}
        </div>
      )}

      {/* النتائج */}
      {tab==="results" && (
        <div className="space-y-4">
          {plans.map(plan=>{
            const planRes=results.filter(r=>r.planId===plan.id);
            if(!planRes.length) return null;
            return (
              <div key={plan.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="px-5 py-3 border-b font-black text-gray-800 text-sm flex items-center justify-between">
                  <span>📊 {plan.title}</span><span className="text-xs text-gray-400">{plan.subject}</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50"><tr>
                      <th className="px-4 py-2 text-right text-xs font-black text-gray-500">الطالب</th>
                      <th className="px-3 py-2 text-center text-xs font-black text-purple-600">اليوم</th>
                      <th className="px-3 py-2 text-center text-xs font-black text-green-600">النتيجة</th>
                      <th className="px-3 py-2 text-center text-xs font-black text-gray-400">التاريخ</th>
                    </tr></thead>
                    <tbody>
                      {planRes.map((r,i)=>{
                        const pct=Math.round(r.score/r.total*100);
                        const col=pct>=80?"text-green-600":pct>=60?"text-amber-600":"text-red-600";
                        return <tr key={r.id} className={i%2===0?"":"bg-gray-50"}>
                          <td className="px-4 py-2 font-bold text-gray-800">{r.studentName}</td>
                          <td className="px-3 py-2 text-center text-xs text-purple-600 font-bold">يوم {r.day}</td>
                          <td className={"px-3 py-2 text-center font-black "+col}>{r.score}/{r.total} ({pct}%)</td>
                          <td className="px-3 py-2 text-center text-xs text-gray-400">{r.date}</td>
                        </tr>;
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
          {results.length===0 && <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">📊</div><div className="font-black text-gray-400">لا توجد نتائج بعد</div></div>}
        </div>
      )}
    </div>
  );
}


function DcReport({ classes, by }) {
  const [per, setPer] = useState({ kind: "month", from: maKey(new Date()), to: maKey(new Date()) });
  const [f, t] = inPeriod(per.kind, per.from, per.to);
  const [data, setData] = useState(null); const [ck, setCk] = useState(""); const [minN, setMinN] = useState(2); const [stu, setStu] = useState(null); const [msg, setMsg] = useState("");
  useEffect(() => { setData(null); (async () => setData(await fbRange(DC_NODE, f, t)))(); }, [f, t]);
  if (!data) return <div className="ma-card p-10 text-center font-bold text-gray-400">⏳ جاري إعداد التقرير…</div>;
  const all = []; Object.values(ptObj(data)).forEach(d => Object.values(ptObj(d)).forEach(r => { if (r && r.id && !r.x) all.push(r); }));
  const R = all.filter(r => !ck || r.ck === ck).sort((a, b) => (b.at || 0) - (a.at || 0));
  const S = R.filter(r => r.k !== "c"), C = R.filter(r => r.k === "c");
  const cnt = (L, fn) => { const o = {}; L.forEach(r => { const k = fn(r); o[k] = (o[k] || 0) + 1; }); return o; };
  const bySC = cnt(S, r => r.cat), byCC = cnt(C, r => r.cat);
  const otherS = cnt(S.filter(r => r.cat === "other" && r.other), r => r.other), otherC = cnt(C.filter(r => r.cat === "other" && r.other), r => r.other);
  const byCk = {}; classes.forEach(c => byCk[c.ck] = { ck: c.ck, lv: c.lv, s: 0, c: 0, stu: new Set(), cats: {} });
  R.forEach(r => { const o = byCk[r.ck] = byCk[r.ck] || { ck: r.ck, lv: +String(r.ck)[0] - 1, s: 0, c: 0, stu: new Set(), cats: {} }; if (r.k === "c") o.c++; else { o.s++; o.stu.add(r.sid); } const lb = dcLbl(r); o.cats[lb] = (o.cats[lb] || 0) + 1; });
  const CK = Object.values(byCk).filter(o => o.s + o.c).sort((a, b) => (b.s + b.c) - (a.s + a.c));
  const byStu = {}; S.forEach(r => { const o = byStu[r.sid] = byStu[r.sid] || { sid: r.sid, name: r.name, ck: r.ck, nh: r.nh, n: 0, c: {}, L: [] }; o.n++; const lb = dcLbl(r); o.c[lb] = (o.c[lb] || 0) + 1; o.L.push(r); });
  const rep = Object.values(byStu).filter(s => s.n >= minN).sort((a, b) => b.n - a.n);
  const byBy = cnt(R, r => r.by || "—");
  const mx = o => Math.max(1, ...Object.values(o));
  const sub = `من ${maHijri(maDate(f))}<br>إلى ${maHijri(maDate(t))}`;
  const catRows = (o, kind, oth) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, n]) => { const c = dcCat(k, kind); return `<tr><td class="r">${c.ic} ${ptEsc(c.t)}${k === "other" && Object.keys(oth).length ? `<br><small>${Object.entries(oth).map(([x, m]) => ptEsc(x) + " ×" + maAr(m)).join(" • ")}</small>` : ""}</td><td style="width:45%"><div class="bar"><i style="width:${Math.round(n / mx(o) * 100)}%;background:${c.c}"></i></div></td><td><b>${maAr(n)}</b></td></tr>`; }).join("") || `<tr><td colspan="3">لا يوجد</td></tr>`;
  const print = () => inOpen(`<section class="pg">${inHdr("تقرير متابعة السلوك اليومي", sub)}<div class="kp"><div><b>${maAr(S.length)}</b>مخالفة طلاب</div><div><b>${maAr(Object.keys(byStu).length)}</b>طالب مخالف</div><div><b>${maAr(C.length)}</b>مخالفة فصول</div><div><b>${maAr(rep.length)}</b>طالب متكرر (${maAr(minN)}+)</div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><h3>👦 مخالفات الطلاب حسب النوع</h3><table>${catRows(bySC, "s", otherS)}</table></div><div><h3>🏫 مخالفات الفصول حسب النوع</h3><table>${catRows(byCC, "c", otherC)}</table></div></div>
    <h3>🏫 الفصول الأكثر مخالفات</h3><table><thead><tr><th>م</th><th>الفصل</th><th>مخالفات الطلاب</th><th>عدد الطلاب</th><th>مخالفات الفصل</th><th>المجموع</th><th>الأكثر تكراراً</th></tr></thead><tbody>${CK.map((o, i) => `<tr><td>${maAr(i + 1)}</td><td><b>${maClassName(o.ck)}</b></td><td>${maAr(o.s)}</td><td>${maAr(o.stu.size)}</td><td>${maAr(o.c)}</td><td><b>${maAr(o.s + o.c)}</b></td><td class="r">${Object.entries(o.cats).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => ptEsc(k) + " ×" + maAr(n)).join(" • ")}</td></tr>`).join("") || `<tr><td colspan="7">لا يوجد</td></tr>`}</tbody></table>
    <h3>🔁 الطلاب المتكررون (${maAr(minN)} مخالفات فأكثر)</h3><table><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>العدد</th><th>التفصيل</th></tr></thead><tbody>${rep.map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(s.name)}</b></td><td>${maClassName(s.ck)}</td><td><b>${maAr(s.n)}</b></td><td class="r">${Object.entries(s.c).map(([k, n]) => ptEsc(k) + " ×" + maAr(n)).join(" • ")}</td></tr>`).join("") || `<tr><td colspan="5">لا يوجد طلاب متكررون</td></tr>`}</tbody></table>${inSig(by, "وكيل شؤون الطلاب")}</section>`, "تقرير السلوك اليومي");
  const excel = async () => { const X = await loadXLSX(); const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, X.utils.json_to_sheet(R.map(r => ({ "التاريخ": r.dk, "الهجري": maHijri(maDate(r.dk)), "الوقت": r.time, "النوع": r.k === "c" ? "مخالفة فصل" : "مخالفة طالب", "الطالب": r.name || "", "الفصل": maClassName(r.ck), "المخالفة": dcLbl(r), "الحصة": r.per ? TT_ORD[+r.per - 1] : "", "الملاحظة": r.note || "", "الصور": r.ni || 0, "المسجّل": r.by || "" }))), "الرصد"); X.utils.book_append_sheet(wb, X.utils.json_to_sheet(rep.map(s => ({ "الطالب": s.name, "الفصل": maClassName(s.ck), "العدد": s.n, "التفصيل": Object.entries(s.c).map(([k, n]) => `${k} ×${n}`).join(" • ") }))), "المتكررون"); X.writeFile(wb, `متابعة-السلوك-${f}-${t}.xlsx`); };
  const printStu = s => inOpen(`<section class="pg">${inHdr("سجل مخالفات الطالب", sub)}<table><tr><td class="r" style="font-size:14px"><b>${ptEsc(s.name)}</b></td><td>${maClassName(s.ck)}</td><td>عدد المخالفات: <b>${maAr(s.n)}</b></td></tr></table><table style="margin-top:8px"><thead><tr><th>م</th><th>اليوم والتاريخ</th><th>الحصة</th><th>المخالفة</th><th>الملاحظة</th><th>المسجّل</th></tr></thead><tbody>${[...s.L].sort((a, b) => (a.at || 0) - (b.at || 0)).map((r, i) => `<tr><td>${maAr(i + 1)}</td><td>${maDay(maDate(r.dk))} ${maHijri(maDate(r.dk))}</td><td>${r.per ? TT_ORD[+r.per - 1] : "—"}</td><td>${ptEsc(dcLbl(r))}</td><td class="r">${ptEsc(r.note || "")}</td><td>${ptEsc(r.by || "")}</td></tr>`).join("")}</tbody></table>${inSig(by, "الموجه الطلابي")}</section>`, "سجل الطالب");
  const sendStu = async s => { if (!s.nh) { alert("الطالب غير مربوط برقم الهوية"); return; } const id = "dc" + Date.now().toString(36); const text = [`ولي أمر الطالب ${s.name} — ${maClassName(s.ck)}`, `نحيطكم علماً بالمخالفات المسجلة من ${maHijri(maDate(f))} إلى ${maHijri(maDate(t))}:`, ...[...s.L].sort((a, b) => (a.at || 0) - (b.at || 0)).map(r => `• ${maHijri(maDate(r.dk))}: ${dcLbl(r)}${r.note ? " — " + r.note : ""}`), "نأمل تعاونكم مع المدرسة في متابعة الطالب وتوجيهه."].join("\n"); const ok = await maPut(`${PT_PREP}/${id}`, { id, nh: s.nh, sname: s.name, ck: s.ck, type: "warn", title: "🚸 متابعة السلوك اليومي", text, at: Date.now(), by }); setMsg(ok ? "📤 وصل لبوابة ولي الأمر" : "⚠️ تعذّر الإرسال"); setTimeout(() => setMsg(""), 3000); };
  const Bars = ({ o, kind, oth }) => <div className="grid gap-2 mt-3">{Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, n]) => { const c = dcCat(k, kind); return <div key={k}><div className="flex justify-between" style={{ fontSize: 12.5, fontWeight: 800 }}><span>{c.ic} {c.t}</span><b>{maAr(n)}</b></div><InBar v={n} max={mx(o)} c={c.c} />{k === "other" && Object.keys(oth).length > 0 && <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700 }}>{Object.entries(oth).map(([x, m]) => `${x} ×${maAr(m)}`).join(" • ")}</div>}</div>; })}{!Object.keys(o).length && <span style={{ color: "#15803d", fontWeight: 900 }}>لا يوجد</span>}</div>;
  return (
    <div className="grid gap-3">
      <div className="ma-card p-3 grid gap-2"><InPer per={per} setPer={setPer} /><div className="flex gap-2 flex-wrap items-center"><select className="ma-inp" style={{ width: 150, height: 36 }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>من {maHijri(maDate(f))} إلى {maHijri(maDate(t))}</span><div className="flex gap-2" style={{ marginRight: "auto" }}><button className="ma-btn pri" onClick={print}>🖨️ طباعة</button><button className="ma-btn grn" onClick={excel}>📊 Excel</button></div></div></div>
      <div className="pt-kpis"><div className="pt-kpi" style={{ "--c": "#dc2626" }}><b>{maAr(S.length)}</b><small>مخالفة طلاب</small></div><div className="pt-kpi" style={{ "--c": "#1e3a8a" }}><b>{maAr(Object.keys(byStu).length)}</b><small>طالب مخالف</small></div><div className="pt-kpi" style={{ "--c": "#a16207" }}><b>{maAr(C.length)}</b><small>مخالفة فصول</small></div><div className="pt-kpi" style={{ "--c": "#7c3aed" }}><b>{maAr(rep.length)}</b><small>طالب متكرر</small></div></div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="ma-card p-4"><b>👦 مخالفات الطلاب حسب النوع</b><Bars o={bySC} kind="s" oth={otherS} /></div>
        <div className="ma-card p-4"><b>🏫 مخالفات الفصول حسب النوع</b><Bars o={byCC} kind="c" oth={otherC} /></div>
      </div>
      <div className="ma-card p-4"><b>🏫 الفصول الأكثر مخالفات</b><div className="grid gap-2 mt-3">{CK.map((o, i) => <div key={o.ck} className="in-row" style={{ cursor: "pointer" }} onClick={() => setCk(ck === o.ck ? "" : o.ck)}><span className="in-med" style={{ fontSize: 16 }}>{maAr(i + 1)}</span><b style={{ width: 100, color: MA_LV[o.lv] ? MA_LV[o.lv].c : "#0f172a" }}>{maClassName(o.ck)}</b><div style={{ flex: "1 1 160px" }}><InBar v={o.s + o.c} max={Math.max(1, ...CK.map(x => x.s + x.c))} c={MA_LV[o.lv] ? MA_LV[o.lv].c : "#475569"} /></div><span className="in-fl" style={{ background: "#fee2e2", color: "#b91c1c" }}>👦 {maAr(o.s)} ({maAr(o.stu.size)} طالب)</span><span className="in-fl" style={{ background: "#fef3c7", color: "#92400e" }}>🏫 {maAr(o.c)}</span><b style={{ fontSize: 18 }}>{maAr(o.s + o.c)}</b></div>)}{!CK.length && <span style={{ color: "#15803d", fontWeight: 900 }}>لا مخالفات في الفترة</span>}</div></div>
      <div className="ma-card p-4"><div className="flex items-center gap-2 flex-wrap"><b>🔁 الطلاب المتكررون</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>من</span>{[2, 3, 5].map(n => <button key={n} className={`in-chip ${minN === n ? "on" : ""}`} onClick={() => setMinN(n)}>{maAr(n)}+ مخالفات</button>)}</div>
        <div className="grid gap-2 mt-3">{rep.map((s, i) => <div key={s.sid} className="in-row" style={{ cursor: "pointer" }} onClick={() => setStu(s)}><span className="in-med" style={{ fontSize: 16 }}>{maAr(i + 1)}</span><b style={{ flex: "1 1 160px" }}>{s.name}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 800 }}>{maClassName(s.ck)}</span><span className="flex gap-1 flex-wrap">{Object.entries(s.c).map(([k, n]) => <span key={k} className="in-fl" style={{ background: "#f1f5f9", color: "#334155" }}>{k} {maAr(n)}</span>)}</span><b style={{ fontSize: 18, color: s.n >= 5 ? "#b91c1c" : "#b45309" }}>{maAr(s.n)}</b></div>)}{!rep.length && <span style={{ color: "#15803d", fontWeight: 900 }}>لا يوجد طلاب متكررون في الفترة</span>}</div></div>
      <div className="ma-card p-4"><b>✍️ المسجّلون</b><div className="flex gap-2 flex-wrap mt-2">{Object.entries(byBy).sort((a, b) => b[1] - a[1]).map(([k, n]) => <span key={k} className="in-fl" style={{ background: "#eff6ff", color: "#1e3a8a" }}>{k} • {maAr(n)}</span>)}</div></div>
      {stu && <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }} onClick={() => setStu(null)}><div className="ma-card" style={{ width: "min(640px,100%)", maxHeight: "88vh", overflow: "auto", padding: 0 }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "14px 18px", background: "linear-gradient(135deg,#1e3a8a,#172554)", color: "#fff" }}><div style={{ fontSize: 18, fontWeight: 900 }}>🚸 {stu.name}</div><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>{maClassName(stu.ck)} • {maAr(stu.n)} مخالفة خلال الفترة</div></div>
        <div className="p-4 grid gap-2">{[...stu.L].sort((a, b) => (b.at || 0) - (a.at || 0)).map(r => <DcRow key={r.id} r={r} canEdit={false} />)}
          <div className="flex gap-2 flex-wrap justify-end mt-2"><button className="ma-btn" onClick={() => printStu(stu)}>🖨️ سجل الطالب</button><button className="ma-btn pri" onClick={() => sendStu(stu)}>📤 إرسال لولي الأمر</button><button className="ma-btn" onClick={() => setStu(null)}>إغلاق</button></div></div>
      </div></div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}


const DG_READ = {
  ar: "أفضل المواد أداءً نسبياً، ويتركّز الضعف في الأسئلة المرتبطة بالمهارات التحليلية الدقيقة (كالسؤال ٥ والسؤال ٢)، بينما ارتفع الأداء في الأسئلة المباشرة. يُوصى بتعزيز مهارات الفهم القرائي والتحليل النحوي عبر تدريبات قصيرة متكررة.",
  ma: "المادة الأكثر حرجاً؛ انخفضت نسب النجاح في معظم الأسئلة انخفاضاً حاداً وبلغ بعضها أقل من ٣٪، ما يعكس فجوة في المفاهيم التأسيسية. يُوصى ببرنامج تأسيس مكثّف يبدأ من المهارات السابقة قبل الانتقال إلى منهج الصف.",
  sc: "ظهرت أسئلة لم يُجب عنها أي طالب إجابة صحيحة تقريباً (كالسؤال ١٩)، ما يستدعي مراجعة مدى تغطية هذه المفاهيم سابقاً. النجاح تركّز في الأسئلة المفاهيمية المباشرة. يُوصى بربط المفاهيم العلمية بالتجارب والأمثلة المحسوسة.",
  en: "تتوزّع بين فئة متقدمة محدودة (أعلى درجة ١٩/٢٠) وأغلبية ضعيفة، خاصة في الأسئلة الأولى المرتبطة بالأساسيات (٢ و٣ و٤). يُوصى بتقسيم الطلاب إلى مجموعتين: تأسيس للمبتدئين، وإثراء للمتقدمين." };

function DgClassView({ D, setD, ck, sk, by, canEdit = true }) {
  const sub = DG_SUB.find(x => x.k === sk); const L = D.S.filter(s => s.ck === ck); const post = dgPostOn(D);
  const tn = dgTeachers(D.T, ck, sk).map(i => ttClean(D.T.T[i]));
  const st = dgStat(L.map(s => s.pre[sk])), gr = dgStat(D.S.map(s => s.pre[sk])), sp = dgStat(L.map(s => s.post[sk]));
  const rows = [...L].sort((a, b) => (b.pre[sk] ?? -1) - (a.pre[sk] ?? -1));
  const ak = `${ck}_${sk}`; const [txt, setTxt] = useState(ptObj(D.act[ak]).txt || ""); const [saved, setSaved] = useState("");
  useEffect(() => { setTxt(ptObj(D.act[ak]).txt || ""); }, [ak]);
  const W = dgWeak(D.q[sk]); const weak = W.slice(0, 5), strong = W.slice(-5).reverse();
  const savePost = async (s, raw) => { const v = raw === "" ? null : Math.max(0, Math.min(DG_MAX, +raw)); if (raw !== "" && isNaN(+raw)) return; if (v === s.post[sk]) return;
    const ok = await maPut(`${DG_NODE}/post/${s.key}/${sk}`, v); if (!ok) { alert("⚠️ تعذّر الحفظ"); return; }
    setD(x => ({ ...x, G: { ...x.G, post: { ...ptObj(x.G.post), [s.key]: { ...ptObj(ptObj(x.G.post)[s.key]), [sk]: v } } }, S: x.S.map(y => y.key === s.key ? { ...y, post: { ...y.post, [sk]: v } } : y) })); };
  const saveAct = async () => { const v = { txt: txt.trim(), by, at: Date.now() }; await maPut(`${DG_NODE}/act/${ak}`, v); setD(x => ({ ...x, act: { ...x.act, [ak]: v } })); setSaved("✅ حُفظت الخطة"); setTimeout(() => setSaved(""), 2500); };
  const sugg = `🎯 أولويات المعالجة في ${sub.l} — ${maClassName(ck)}:\n• التركيز على الأسئلة الأضعف: ${weak.map(w => `س${maAr(w.i)} (${dgF(w.p)}٪)`).join("، ")}\n• مجموعة التأسيس (${maAr(rows.filter(s => dgLv(s.pre[sk]) && dgLv(s.pre[sk]).k === "vl").length)} طالب): أوراق عمل قصيرة يومية للمهارات السابقة.\n• مجموعة الدعم: تعلم تعاوني مع زميل متقن + تدريب موجّه.\n• مجموعة الإثراء: أنشطة تحدٍّ وقيادة مجموعات الأقران.\n• إعادة قياس قصير كل أسبوعين، ثم الاختبار البعدي.`;
  return <div className="grid gap-3">
    <div className="dg-sub" style={{ "--c": sub.c }}>
      <div className="dg-row"><h3 style={{ fontSize: 18 }}>{sub.ic} {sub.l} — {maClassName(ck)}</h3><span className="dg-chip" style={{ background: sub.c2, color: sub.c }}>👤 {tn.length ? tn.join("، ") : "لم يُحدَّد المعلم في الجدول"}</span>
        <span style={{ marginInlineStart: "auto" }} className="flex gap-2 flex-wrap"><button className="ma-btn gold" onClick={() => dgPrintClass(D, ck, sk)}>🖨 تقرير الفصل</button><button className="ma-btn" onClick={() => dgPrintCards(D, rows, `${maClassName(ck)} — ${sub.l}`)}>🎴 بطاقات الطلاب</button></span></div>
      <div className="dg-row" style={{ alignItems: "stretch" }}>
        <DgRing v={st.pct} c={sub.c} sub="متوسط الفصل" size={108} />
        <div className="grid gap-2" style={{ flex: "1 1 260px" }}>
          <div className="dg-mini" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(92px,1fr))" }}>
            <div><small>المتوسط /٢٠</small><b>{dgF(st.avg)}</b></div><div><small>متوسط الصف</small><b>{dgF(gr.avg)}</b></div>
            <div><small>الفرق عن الصف</small><b className={st.avg >= gr.avg ? "dg-up" : "dg-dn"}>{st.avg == null ? "—" : `${st.avg >= gr.avg ? "▲" : "▼"} ${dgF(Math.abs(st.avg - gr.avg))}`}</b></div>
            <div><small>نسبة الاجتياز</small><b>{st.pass == null ? "—" : `${dgF(st.pass)}٪`}</b></div><div><small>أعلى / أدنى</small><b>{st.n ? `${maAr(st.max)} / ${maAr(st.min)}` : "—"}</b></div><div><small>المرصودون</small><b>{maAr(st.n)} / {maAr(L.length)}</b></div>
          </div>
          <DgDist d={st.dist} n={st.n} />
        </div>
        {post && sp.n > 0 && <div className="grid" style={{ justifyItems: "center", gap: 4 }}><DgRing v={sp.pct} c="#a8874a" sub="البعدي" size={96} /><b className={sp.avg >= st.avg ? "dg-up" : "dg-dn"} style={{ fontSize: 13 }}>{sp.avg >= st.avg ? "▲ تحسّن" : "▼ تراجع"} {dgF(Math.abs((sp.pct || 0) - (st.pct || 0)))}٪</b></div>}
      </div>
    </div>
    <div className="dg-card"><b style={{ fontSize: 15, color: "#12305a" }}>🧭 مجموعات المعالجة المقترحة</b>
      <div className="dg-grp mt-2">{DG_LV.slice().reverse().map(x => { const g = rows.filter(s => dgLv(s.pre[sk]) && dgLv(s.pre[sk]).k === x.k); return <div key={x.k} style={{ "--c": x.c, "--bg": x.bg }}><h4>{x.gi} {x.g} ({maAr(g.length)})</h4><div style={{ fontSize: 11, fontWeight: 800, color: x.c, marginBottom: 4 }}>مستوى {x.l}</div>{g.map(s => <span key={s.key}>{s.n.split(" ").slice(0, 2).join(" ")}</span>)}</div>; })}</div></div>
    <div className="dg-card" style={{ overflowX: "auto" }}>
      <div className="dg-row"><b style={{ fontSize: 15, color: "#12305a" }}>👥 درجات الطلاب ({maAr(L.length)})</b>{post && <span className="dg-chip" style={{ background: "#fef3c7", color: "#92400e" }}>✍️ أدخل درجة البعدي من ٢٠ — تُحفظ تلقائياً</span>}</div>
      <table className="dg-tb" style={{ minWidth: post ? 720 : 560 }}><thead><tr><th>م</th><th className="r">الطالب</th><th>القبلي /٢٠</th><th style={{ minWidth: 110 }}></th><th>المستوى</th><th>المجموعة</th>{post && <><th>البعدي /٢٠</th><th>التغيّر</th></>}</tr></thead>
        <tbody>{rows.map((s, i) => { const v = s.pre[sk], lv = dgLv(v), p = s.post[sk], d = v != null && p != null ? p - v : null;
          return <tr key={s.key}><td style={{ color: "#94a3b8" }}>{maAr(i + 1)}</td><td className="r" style={{ fontWeight: 900 }}>{s.n}</td><td style={{ fontSize: 16, color: lv ? lv.c : "#94a3b8" }}>{v == null ? "—" : maAr(v)}</td>
            <td><div className="dg-bar"><i style={{ width: `${(v || 0) / DG_MAX * 100}%`, background: lv ? lv.c : "#cbd5e1" }} /></div></td>
            <td>{lv ? <span className="dg-chip" style={{ background: lv.bg, color: lv.c }}>{lv.l}</span> : <span style={{ color: "#94a3b8", fontSize: 12 }}>غير مرصود</span>}</td><td>{lv ? `${lv.gi} ${lv.g}` : "—"}</td>
            {post && <><td>{canEdit ? <input className="dg-in" type="number" min="0" max="20" defaultValue={p ?? ""} onBlur={e => savePost(s, e.target.value.trim())} onKeyDown={e => { if (e.key === "Enter") e.target.blur(); }} /> : (p == null ? "—" : maAr(p))}</td>
              <td className={d == null ? "" : d >= 0 ? "dg-up" : "dg-dn"} style={{ fontWeight: 900 }}>{d == null ? "—" : `${d > 0 ? "▲ +" : d < 0 ? "▼ " : "• "}${maAr(Math.abs(d))}`}</td></>}</tr>; })}</tbody></table>
    </div>
    <div className="dg-card grid gap-2"><b style={{ fontSize: 15, color: "#12305a" }}>🔥 خريطة الأسئلة العشرين — نسبة الإجابة الصحيحة على مستوى الصف</b><DgHeat q={D.q[sk]} />
      <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
        <div style={{ background: "#fef2f2", borderRadius: 14, padding: 10 }}><b style={{ color: "#b91c1c", fontSize: 13 }}>⚠️ أضعف ٥ أسئلة</b><div className="flex gap-1 flex-wrap mt-1">{weak.map(w => <span key={w.i} className="dg-chip" style={{ background: "#fff", color: "#b91c1c" }}>س{maAr(w.i)} • {dgF(w.p)}٪</span>)}</div></div>
        <div style={{ background: "#f0fdf4", borderRadius: 14, padding: 10 }}><b style={{ color: "#15803d", fontSize: 13 }}>🌟 أقوى ٥ أسئلة</b><div className="flex gap-1 flex-wrap mt-1">{strong.map(w => <span key={w.i} className="dg-chip" style={{ background: "#fff", color: "#15803d" }}>س{maAr(w.i)} • {dgF(w.p)}٪</span>)}</div></div></div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#334155", lineHeight: 1.9, background: "#f8fafc", borderRadius: 14, padding: "8px 12px", borderRight: `4px solid ${sub.c}` }}><b>قراءة وتوصية: </b>{DG_READ[sk]}</div></div>
    <div className="dg-card grid gap-2"><div className="dg-row"><b style={{ fontSize: 15, color: "#12305a" }}>🛠️ الخطة العلاجية للفصل</b>{ptObj(D.act[ak]).at && <small style={{ color: "#64748b", fontWeight: 800 }}>آخر تحديث: {ptObj(D.act[ak]).by} • {ptWhen(D.act[ak].at)}</small>}
      {canEdit && <span style={{ marginInlineStart: "auto" }} className="flex gap-2">{!txt && <button className="ma-btn" onClick={() => setTxt(sugg)}>✨ اقتراح خطة</button>}<button className="ma-btn pri" onClick={saveAct}>💾 حفظ</button></span>}</div>
      <textarea className="ma-inp" readOnly={!canEdit} style={{ minHeight: 120, height: "auto", padding: 10, lineHeight: 1.9 }} value={txt} onChange={e => setTxt(e.target.value)} placeholder="اكتب خطة المعالجة: المهارات المستهدفة، الاستراتيجيات، المجموعات، مواعيد إعادة القياس…" />{saved && <b style={{ color: "#15803d" }}>{saved}</b>}</div>
  </div>;
}

const dgDs = (d, n) => `<div class="ds">${DG_LV.slice().reverse().map(x => d[x.k] ? `<i style="width:${d[x.k] / (n || 1) * 100}%;background:${x.c}"></i>` : "").join("")}</div><div style="font-size:9.5px;font-weight:700;color:#475569">${DG_LV.map(x => `<span style="color:${x.c}">■</span> ${x.l} ${maAr(d[x.k] || 0)}`).join(" &nbsp; ")}</div>`;

function dgPrintClass(D, ck, sk) { const sub = DG_SUB.find(x => x.k === sk); const L = D.S.filter(s => s.ck === ck).sort((a, b) => (b.pre[sk] ?? -1) - (a.pre[sk] ?? -1)); const post = dgPostOn(D) && L.some(s => s.post[sk] != null);
  const st = dgStat(L.map(s => s.pre[sk])), gr = dgStat(D.S.map(s => s.pre[sk])), sp = dgStat(L.map(s => s.post[sk])); const tn = dgTeachers(D.T, ck, sk).map(i => ttClean(D.T.T[i])); const W = dgWeak(D.q[sk]); const A = ptObj(D.act[`${ck}_${sk}`]);
  const rows = L.map((s, i) => { const v = s.pre[sk], l = dgLv(v), p = s.post[sk], d = v != null && p != null ? p - v : null; return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(s.n)}</b></td><td><b style="color:${l ? l.c : "#94a3b8"}">${v == null ? "—" : maAr(v)}</b></td><td>${l ? `<span class="lv" style="background:${l.bg};color:${l.c}">${l.l}</span>` : "غير مرصود"}</td><td>${l ? l.g : "—"}</td>${post ? `<td>${p == null ? "—" : maAr(p)}</td><td style="color:${d == null ? "#64748b" : d >= 0 ? "#15803d" : "#b91c1c"};font-weight:900">${d == null ? "—" : (d > 0 ? "▲ +" : d < 0 ? "▼ " : "") + maAr(Math.abs(d))}</td>` : ""}</tr>`; }).join("");
  inOpen(`<section class="pg">${inHdr(`نتائج الاختبار التشخيصي ${post ? "(القبلي والبعدي)" : "(القبلي)"} — ${sub.l}`, `${maClassName(ck)}<br>${tn.length ? "المعلم: " + ptEsc(tn.join("، ")) : ""}`)}
    <div class="kq"><div><small>متوسط الفصل /٢٠</small><b>${dgF(st.avg)}</b></div><div><small>النسبة</small><b>${dgF(st.pct)}٪</b></div><div><small>متوسط الصف</small><b>${dgF(gr.avg)}</b></div><div><small>الاجتياز (١٠ فأكثر)</small><b>${dgF(st.pass)}٪</b></div><div><small>أعلى / أدنى</small><b>${st.n ? `${maAr(st.max)} / ${maAr(st.min)}` : "—"}</b></div><div><small>${post ? "متوسط البعدي" : "المرصودون"}</small><b>${post ? `${dgF(sp.pct)}٪` : `${maAr(st.n)}/${maAr(L.length)}`}</b></div></div>
    ${dgDs(st.dist, st.n)}
    <h3>👥 درجات الطلاب ومجموعات المعالجة</h3><table><thead><tr><th>م</th><th class="r">اسم الطالب</th><th>القبلي /٢٠</th><th>المستوى</th><th>المجموعة</th>${post ? "<th>البعدي /٢٠</th><th>التغيّر</th>" : ""}</tr></thead><tbody>${rows}</tbody></table>
    <h3>🔥 نسب الإجابة الصحيحة للأسئلة العشرين (على مستوى الصف)</h3>${dgHm(D.q[sk])}
    <div class="rd"><b>أضعف الأسئلة:</b> ${W.slice(0, 5).map(w => `س${maAr(w.i)} (${dgF(w.p)}٪)`).join("، ")} &nbsp;•&nbsp; <b>أقواها:</b> ${W.slice(-5).reverse().map(w => `س${maAr(w.i)} (${dgF(w.p)}٪)`).join("، ")}<br><b>قراءة وتوصية:</b> ${DG_READ[sk]}</div>
    ${A.txt ? `<h3>🛠️ الخطة العلاجية للفصل</h3><div class="rd" style="white-space:pre-wrap">${ptEsc(A.txt)}</div>` : ""}
    <div class="sg"><div>معلم المادة<br><b class="pn">${ptEsc(tn.join("، "))}</b><span>............</span></div>${vsCell("dep")}${vsCell("mgr")}</div></section>`, `التشخيصي — ${maClassName(ck)} — ${sub.l}`, DG_PCSS); }


const dgSaveIq = async (setD, sk, i, v) => { await maPut(`${DG_NODE}/iq/${sk}/${i}`, v || null); setD(x => ({ ...x, G: { ...x.G, iq: { ...ptObj(x.G.iq), [sk]: { ...ptObj(ptObj(x.G.iq)[sk]), [i]: v } } } })); };

function DiagAdmin({ by = "الإدارة" }) {
  const [D, setD] = useState(null); const [tab, setTab] = useState("dash"); const [sel, setSel] = useState(null); const [q, setQ] = useState(""); const [fl, setFl] = useState(""); const [msg, setMsg] = useState(""); const xRef = useRef(null);
  useEffect(() => { dgLoad().then(setD); vsLoad().catch(() => {}); }, []);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3200); };
  if (!D) return <div className="ma-card p-10 text-center font-bold" style={{ color: "#94a3b8" }}>⏳ جارٍ تحميل نتائج الاختبار التشخيصي وربطها بالفصول والجدول…</div>;
  const post = dgPostOn(D); const PC = ptObj(D.cfg.post);
  const open = (ck, sk) => { setSel({ ck, sk }); setTab("cls"); };
  const setMap = async (s, ck, sid) => { const v = ck ? { ck, sid: sid || "" } : null; await maPut(`${DG_NODE}/map/${s.key}`, v || { ck: "", sid: "" }); const r = D.R.find(x => x.ck === ck && x.sid === sid);
    setD(x => ({ ...x, S: x.S.map(y => y.key === s.key ? { ...y, ck: ck || "", sid: sid || "", nh: r ? r.nh : "", rn: r ? r.name : "", man: true } : y) })); toast("✅ تم الربط"); };
  const savePC = async p => { const v = { ...PC, ...p }; await maPut(`${DG_NODE}/cfg/post`, v); setD(x => ({ ...x, cfg: { ...x.cfg, post: v } })); toast("✅ حُفظ"); };
  const onX = async e => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
    try { const X = await loadXLSX(); const wb = X.read(await f.arrayBuffer()); const rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: "" }).filter(r => r.some(x => String(x).trim()));
      const h = rows[0].map(x => String(x)); const cN = h.findIndex(x => /اسم|الطالب/.test(x)); const cols = DG_SUB.map(s => ({ k: s.k, i: h.findIndex(x => s.re.test(x) || (s.k === "ar" && /عربي/.test(x))) }));
      if (cN < 0) throw new Error("لم أجد عمود «اسم الطالب»"); const pool = D.S.map(s => ({ name: s.n, s })); const o = {}; let ok = 0, miss = [];
      rows.slice(1).forEach(r => { const m = dgMatch(String(r[cN]), pool); if (!m) { if (String(r[cN]).trim()) miss.push(String(r[cN]).trim()); return; } cols.forEach(c => { if (c.i < 0) return; const v = String(r[c.i]).trim(); if (v === "" || isNaN(+v)) return; o[`${DG_NODE}/post/${m.s.key}/${c.k}`] = Math.max(0, Math.min(DG_MAX, +v)); }); ok++; });
      if (!window.confirm(`قُرئت درجات ${maAr(ok)} طالباً${miss.length ? ` • لم يُطابق ${maAr(miss.length)}` : ""} — اعتمادها كدرجات الاختبار البعدي؟`)) return;
      await fbPatch(o); if (!PC.on) await savePC({ on: true }); setD(await dgLoad()); toast(`✅ اعتُمدت درجات ${maAr(ok)} طالباً${miss.length ? ` — غير مطابَق: ${miss.slice(0, 3).join("، ")}${miss.length > 3 ? "…" : ""}` : ""}`); } catch (err) { alert("تعذّر الاستيراد: " + (err?.message || err)); } };
  const tot = s => dgTot(s.pre); const rank = [...D.S].filter(tot).sort((a, b) => tot(b).pct - tot(a).pct);
  const L = D.S.filter(s => (!q || cvNorm(s.n).includes(cvNorm(q))) && (!fl || (fl === "un" ? !s.ck : s.ck === fl)));
  const gain = s => { const a = dgTot(s.pre), b = dgTot(s.post); if (!a || !b) return null; const keys = DG_SUB.filter(x => s.pre[x.k] != null && s.post[x.k] != null).map(x => x.k); if (!keys.length) return null; const pa = keys.reduce((t, k) => t + s.pre[k], 0), pb = keys.reduce((t, k) => t + s.post[k], 0); return { d: pb - pa, pct: Math.round((pb - pa) / (keys.length * DG_MAX) * 1000) / 10 }; };
  const tabs = [["dash", "📊 لوحة القيادة"], ["cls", "🏫 الفصول والمعلمون"], ["stu", `👥 الطلاب (${maAr(D.S.length)})`], ["post", "📈 البعدي والمقارنة"], ["growth", "🚀 نمو الطلاب"], ["items", "🧩 تحليل الفقرات"]];
  return <div className="dg ma grid gap-3" dir="rtl" style={{ maxWidth: 1200, margin: "0 auto" }}><style>{MA_CSS + DG_CSS}</style>
    <DgHero D={D}><div className="flex gap-2 flex-wrap" style={{ marginTop: 12 }}><button className="ma-btn gold" onClick={() => dgPrintOverview(D)}>🖨 التقرير العام</button><button className="ma-btn" style={{ background: "rgba(255,255,255,.14)", color: "#fff", borderColor: "rgba(255,255,255,.35)" }} onClick={() => dgPrintCards(D, rank.concat(D.S.filter(s => !tot(s))), "جميع الطلاب")}>🎴 بطاقات كل الطلاب</button></div></DgHero>
    <div className="dg-tabs">{tabs.map(([k, l]) => <button key={k} className={`dg-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === "dash" && <>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(255px,1fr))" }}>{DG_SUB.map(x => { const s = dgStat(D.S.map(y => y.pre[x.k])); const sp = dgStat(D.S.map(y => y.post[x.k])); return <div key={x.k} className="dg-sub" style={{ "--c": x.c }}>
        <h3>{x.ic} {x.l}</h3><div className="dg-row"><DgRing v={s.pct} c={x.c} sub="المتوسط" />{sp.n > 0 && <DgRing v={sp.pct} c="#a8874a" sub="البعدي" size={80} />}<div className="dg-mini" style={{ flex: 1, gridTemplateColumns: "1fr 1fr" }}><div><small>المتوسط</small><b>{dgF(s.avg)}</b></div><div><small>الوسيط</small><b>{dgF(s.med)}</b></div><div><small>الاجتياز</small><b>{dgF(s.pass)}٪</b></div><div><small>الأعلى</small><b>{maAr(s.max)}</b></div></div></div>
        <DgDist d={s.dist} n={s.n} /><DgHeat q={D.q[x.k]} cols={5} /></div>; })}</div>
      <div className="dg-card" style={{ overflowX: "auto" }}><b style={{ fontSize: 15, color: "#12305a" }}>🗺️ خريطة الفصول × المواد (متوسط النسبة) — اضغط أي خانة لفتح لوحة الفصل</b>
        <table className="dg-mx" style={{ minWidth: 620, marginTop: 6 }}><thead><tr><th>الفصل</th>{DG_SUB.map(x => <th key={x.k} style={{ color: x.c }}>{x.ic} {x.l}</th>)}<th>الطلاب</th></tr></thead>
          <tbody>{D.cks.map(ck => { const Ls = D.S.filter(s => s.ck === ck); return <tr key={ck}><th style={{ background: "#12305a", color: "#fff", borderRadius: 12 }}>{maClassName(ck)}</th>{DG_SUB.map(x => { const s = dgStat(Ls.map(y => y.pre[x.k])); const [bg, c] = dgHeatC(s.pct); const tn = dgTeachers(D.T, ck, x.k).map(i => ttClean(D.T.T[i]).split(" ").slice(0, 2).join(" ")); return <td key={x.k} style={{ background: bg, color: c }} onClick={() => open(ck, x.k)}>{s.pct == null ? "—" : `${dgF(s.pct)}٪`}<small>{tn.join("، ") || "—"}</small></td>; })}<td style={{ background: "#f8fafc", color: "#334155", cursor: "default" }}>{maAr(Ls.length)}</td></tr>; })}</tbody></table>
        {D.S.some(s => !s.ck) && <div style={{ marginTop: 6, fontSize: 12.5, fontWeight: 800, color: "#b45309" }}>⚠️ {maAr(D.S.filter(s => !s.ck).length)} طالباً لم يُربطوا بفصل بعد — <button className="ma-btn" style={{ padding: "1px 10px", fontSize: 12 }} onClick={() => { setFl("un"); setTab("stu"); }}>ربطهم الآن</button></div>}</div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
        <div className="dg-card"><b style={{ fontSize: 15, color: "#a8874a" }}>🏆 الأعلى أداءً</b><div className="dg-pod mt-2">{rank.slice(0, 10).map((s, i) => <div key={s.key}><b className="m">{maAr(i + 1)}</b><div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 13 }}>{s.n}</b><div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>{s.ck ? maClassName(s.ck) : "—"} • {dgF(tot(s).pct)}٪</div></div></div>)}</div></div>
        <div className="dg-card"><b style={{ fontSize: 15, color: "#b91c1c" }}>🆘 بحاجة إلى دعم عاجل</b><div className="grid gap-1 mt-2">{rank.slice(-10).reverse().map(s => <div key={s.key} className="dg-row" style={{ background: "#fef2f2", borderRadius: 12, padding: "6px 10px", gap: 8 }}><b style={{ fontSize: 13, flex: 1 }}>{s.n}</b><small style={{ fontWeight: 800, color: "#64748b" }}>{s.ck ? maClassName(s.ck) : "—"}</small><span className="dg-chip" style={{ background: "#fff", color: "#b91c1c" }}>{dgF(tot(s).pct)}٪</span></div>)}</div>
          {D.S.filter(s => !tot(s)).length > 0 && <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b", marginTop: 6 }}>غير مرصودين إطلاقاً: {D.S.filter(s => !tot(s)).map(s => s.n).join("، ")}</div>}</div></div>
    </>}
    {tab === "cls" && <>
      <div className="dg-card grid gap-2"><div className="flex gap-1 flex-wrap">{D.cks.map(ck => <button key={ck} className={`dg-tab ${sel && sel.ck === ck ? "on" : ""}`} onClick={() => setSel({ ck, sk: (sel && sel.sk) || "ar" })}>{maClassName(ck)}</button>)}</div>
        {sel && <div className="flex gap-1 flex-wrap">{DG_SUB.map(x => <button key={x.k} className="dg-tab" style={sel.sk === x.k ? { background: x.c, borderColor: x.c, color: "#fff" } : { color: x.c }} onClick={() => setSel({ ...sel, sk: x.k })}>{x.ic} {x.l}</button>)}</div>}</div>
      {sel ? <DgClassView key={sel.ck + sel.sk} D={D} setD={setD} ck={sel.ck} sk={sel.sk} by={by} /> : <div className="dg-card text-center font-bold" style={{ color: "#64748b" }}>اختر فصلاً لعرض لوحته</div>}
    </>}
    {tab === "stu" && <div className="dg-card grid gap-2" style={{ overflowX: "auto" }}>
      <div className="flex gap-2 flex-wrap"><input className="ma-inp" style={{ flex: "1 1 220px" }} placeholder="🔎 ابحث باسم الطالب…" value={q} onChange={e => setQ(e.target.value)} /><select className="ma-inp" style={{ width: 200 }} value={fl} onChange={e => setFl(e.target.value)}><option value="">كل الفصول</option><option value="un">⚠️ غير مرتبطين بفصل</option>{D.cks.map(ck => <option key={ck} value={ck}>{maClassName(ck)}</option>)}</select></div>
      <table className="dg-tb" style={{ minWidth: 900 }}><thead><tr><th className="r">الطالب</th><th>الفصل (الربط)</th>{DG_SUB.map(x => <th key={x.k} style={{ color: x.c }}>{x.s}</th>)}<th>المجموع</th>{post && <th>التغيّر</th>}</tr></thead>
        <tbody>{L.map(s => { const t = tot(s), g = gain(s); return <tr key={s.key}><td className="r" style={{ fontWeight: 900 }}>{s.n}{s.rn && cvNorm(s.rn) !== cvNorm(s.n) && <div style={{ fontSize: 10.5, color: "#94a3b8" }}>في الكشف: {s.rn}</div>}</td>
          <td><DgMapCell D={D} s={s} onSet={setMap} /></td>
          {DG_SUB.map(x => { const v = s.pre[x.k], p = s.post[x.k], l = dgLv(v); return <td key={x.k} style={{ color: l ? l.c : "#94a3b8", background: l ? l.bg + "88" : undefined }}>{v == null ? "—" : maAr(v)}{p != null && <div style={{ fontSize: 11, color: "#a16207" }}>بعدي {maAr(p)}</div>}</td>; })}
          <td>{t ? `${maAr(t.sum)} (${dgF(t.pct)}٪)` : "—"}</td>{post && <td className={g ? g.d >= 0 ? "dg-up" : "dg-dn" : ""}>{g ? `${g.d >= 0 ? "▲ +" : "▼ "}${maAr(Math.abs(g.d))}` : "—"}</td>}</tr>; })}</tbody></table></div>}
    {tab === "growth" && <React.Suspense fallback={RD_WAIT}><DgGrowthClass D={D} subs={DG_SUB} api={{ className: maClassName }} /></React.Suspense>}
    {tab === "items" && <React.Suspense fallback={RD_WAIT}><DgItemsView D={D} api={dgIApi(by)} admin by={by} onIq={(sk, i, v) => dgSaveIq(setD, sk, i, v)} onRow={(sk, ck, ix, r) => dgSaveRow(setD, sk, ck, ix, r)} /></React.Suspense>}
    {tab === "post" && <>
      <div className="dg-card grid gap-2" style={{ borderTop: "5px solid #a8874a" }}><b style={{ fontSize: 15, color: "#12305a" }}>⚙️ الاختبار البعدي</b>
        <div className="flex gap-2 flex-wrap items-end"><label className="flex items-center gap-2" style={{ fontWeight: 900 }}><input type="checkbox" checked={!!PC.on} onChange={e => savePC({ on: e.target.checked })} /> فتح رصد البعدي للمعلمين</label>
          <label className="text-sm font-bold">تاريخ التطبيق<input type="date" className="ma-inp" defaultValue={PC.date || ""} onBlur={e => savePC({ date: e.target.value })} /></label>
          <input ref={xRef} type="file" accept=".xlsx,.xls,.csv" hidden onChange={onX} /><button className="ma-btn grn" onClick={() => xRef.current?.click()}>📥 استيراد درجات البعدي (Excel)</button><React.Suspense fallback={null}><DgItemsImport D={D} api={dgIApi(by)} onDone={async m => { setD(await dgLoad()); toast(m); setTab("items"); }} /></React.Suspense></div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>عند الفتح يُدخل كل معلم درجات طلابه في مادته من لوحة فصله (من ٢٠)، أو تستورد ملف Excel بأعمدة: «اسم الطالب • عربي • رياضيات • علوم • إنجليزي».</div></div>
      <div className="dg-card" style={{ overflowX: "auto" }}><b style={{ fontSize: 15, color: "#12305a" }}>📋 متابعة رصد البعدي</b><table className="dg-mx" style={{ minWidth: 600, marginTop: 6 }}><thead><tr><th>الفصل</th>{DG_SUB.map(x => <th key={x.k} style={{ color: x.c }}>{x.ic} {x.s}</th>)}</tr></thead>
        <tbody>{D.cks.map(ck => { const Ls = D.S.filter(s => s.ck === ck); return <tr key={ck}><th style={{ background: "#12305a", color: "#fff", borderRadius: 12 }}>{maClassName(ck)}</th>{DG_SUB.map(x => { const n = Ls.filter(s => s.post[x.k] != null).length; const done = Ls.length && n === Ls.length; return <td key={x.k} onClick={() => open(ck, x.k)} style={{ background: done ? "#dcfce7" : n ? "#fef3c7" : "#f1f5f9", color: done ? "#15803d" : n ? "#92400e" : "#64748b" }}>{maAr(n)} / {maAr(Ls.length)}<small>{done ? "✓ مكتمل" : n ? "جارٍ" : "لم يبدأ"}</small></td>; })}</tr>; })}</tbody></table></div>
      {D.S.some(s => dgHas(D, s)) && <>
        <div className="dg-card"><b style={{ fontSize: 15, color: "#12305a" }}>📈 المقارنة: القبلي ⟵ البعدي</b>
          <div className="grid gap-3 mt-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))" }}>{DG_SUB.map(x => { const both = D.S.filter(s => s.pre[x.k] != null && s.post[x.k] != null); const a = dgStat(both.map(s => s.pre[x.k])), b = dgStat(both.map(s => s.post[x.k])); const up = both.filter(s => s.post[x.k] > s.pre[x.k]).length;
            return <div key={x.k} className="dg-sub" style={{ "--c": x.c }}><h3>{x.ic} {x.l}</h3>{!both.length ? <small style={{ color: "#94a3b8", fontWeight: 800 }}>لم يُرصد بعد</small> : <>
              {[["القبلي", a.pct, "#94a3b8"], ["البعدي", b.pct, x.c]].map(([l, v, c]) => <div key={l} className="dg-row" style={{ gap: 8 }}><b style={{ width: 52, fontSize: 12.5 }}>{l}</b><div className="dg-bar" style={{ flex: 1, height: 14 }}><i style={{ width: `${v}%`, background: c }} /></div><b style={{ fontSize: 13 }}>{dgF(v)}٪</b></div>)}
              <div className={b.pct >= a.pct ? "dg-up" : "dg-dn"} style={{ fontWeight: 900 }}>{b.pct >= a.pct ? "▲" : "▼"} {dgF(Math.abs(b.pct - a.pct))} نقطة • تحسّن {maAr(up)} من {maAr(both.length)} طالباً</div></>}</div>; })}</div></div>
        <div className="dg-card"><b style={{ fontSize: 15, color: "#15803d" }}>🚀 الأكثر تحسّناً</b><div className="dg-pod mt-2">{D.S.filter(s => gain(s)).sort((a, b) => gain(b).d - gain(a).d).slice(0, 12).map((s, i) => <div key={s.key} style={{ background: "linear-gradient(90deg,#f0fdf4,#fff)", borderColor: "#bbf7d0" }}><b className="m" style={{ background: "linear-gradient(135deg,#15803d,#22c55e)" }}>{maAr(i + 1)}</b><div style={{ flex: 1 }}><b style={{ fontSize: 13 }}>{s.n}</b><div style={{ fontSize: 11.5, fontWeight: 800, color: "#15803d" }}>▲ +{maAr(gain(s).d)} درجة • {s.ck ? maClassName(s.ck) : ""}</div></div></div>)}</div></div>
      </>}
    </>}
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div>;
}

function DgMapCell({ D, s, onSet }) {
  const [ed, setEd] = useState(false); const [ck, setCk] = useState(s.ck || ""); const [sid, setSid] = useState(s.sid || "");
  if (!ed) return <span className="flex items-center gap-1 justify-center">{s.ck ? <span className="dg-chip" style={{ background: s.man ? "#e0e7ff" : "#f1f5f9", color: "#12305a" }}>{maClassName(s.ck)}{s.man ? " ✋" : ""}</span> : <span className="dg-chip" style={{ background: "#fef3c7", color: "#92400e" }}>غير مرتبط</span>}<button className="ma-btn" style={{ padding: "0 8px", fontSize: 11.5 }} onClick={() => setEd(true)}>✏️</button></span>;
  const pool = D.R.filter(r => r.ck === ck);
  return <span className="flex items-center gap-1 flex-wrap justify-center"><select className="ma-inp" style={{ width: 120, height: 32 }} value={ck} onChange={e => { setCk(e.target.value); setSid(""); }}><option value="">— الفصل —</option>{[...new Set([...D.cks, ...D.R.map(r => r.ck)])].sort((a, b) => a.localeCompare(b, "en", { numeric: true })).map(k => <option key={k} value={k}>{maClassName(k)}</option>)}</select>
    {ck && pool.length > 0 && <select className="ma-inp" style={{ width: 170, height: 32 }} value={sid} onChange={e => setSid(e.target.value)}><option value="">— الطالب في الكشف —</option>{pool.map(r => <option key={r.sid} value={r.sid}>{r.name}</option>)}</select>}
    <button className="ma-btn pri" style={{ padding: "0 8px", fontSize: 11.5 }} onClick={() => { onSet(s, ck, sid); setEd(false); }}>✓</button><button className="ma-btn" style={{ padding: "0 8px", fontSize: 11.5 }} onClick={() => setEd(false)}>✕</button></span>;
}

function dgPrintOverview(D) { const tot = s => dgTot(s.pre); const rank = D.S.filter(tot).sort((a, b) => tot(b).pct - tot(a).pct);
  const subs = DG_SUB.map(x => { const s = dgStat(D.S.map(y => y.pre[x.k])); return `<tr><td class="r"><b style="color:${x.c}">${x.ic} ${x.l}</b></td><td>${maAr(s.n)}</td><td>${dgF(s.avg)}</td><td><b>${dgF(s.pct)}٪</b></td><td>${dgF(s.med)}</td><td>${maAr(s.min)} – ${maAr(s.max)}</td><td>${dgF(s.pass)}٪</td>${DG_LV.map(l => `<td style="color:${l.c}">${maAr(s.dist[l.k])}</td>`).join("")}</tr>`; }).join("");
  const mx = D.cks.map(ck => { const Ls = D.S.filter(s => s.ck === ck); return `<tr><td><b>${maClassName(ck)}</b></td>${DG_SUB.map(x => { const s = dgStat(Ls.map(y => y.pre[x.k])); const [bg, c] = dgHeatC(s.pct); const tn = dgTeachers(D.T, ck, x.k).map(i => ttClean(D.T.T[i])).join("، "); return `<td style="background:${bg};color:${c}"><b>${s.pct == null ? "—" : dgF(s.pct) + "٪"}</b><br><small style="color:#475569">${ptEsc(tn)}</small></td>`; }).join("")}<td>${maAr(Ls.length)}</td></tr>`; }).join("");
  const post = D.S.some(s => dgHas(D, s)); const cmp = post ? `<h3>📈 المقارنة بين القبلي والبعدي</h3><table><thead><tr><th class="r">المادة</th><th>المرصودون في الاختبارين</th><th>القبلي</th><th>البعدي</th><th>الفرق</th><th>عدد المتحسّنين</th></tr></thead><tbody>${DG_SUB.map(x => { const b = D.S.filter(s => s.pre[x.k] != null && s.post[x.k] != null); const A = dgStat(b.map(s => s.pre[x.k])), B = dgStat(b.map(s => s.post[x.k])); return `<tr><td class="r"><b>${x.l}</b></td><td>${maAr(b.length)}</td><td>${dgF(A.pct)}٪</td><td>${dgF(B.pct)}٪</td><td style="color:${(B.pct || 0) >= (A.pct || 0) ? "#15803d" : "#b91c1c"};font-weight:900">${b.length ? ((B.pct >= A.pct ? "▲ " : "▼ ") + dgF(Math.abs(B.pct - A.pct))) : "—"}</td><td>${maAr(b.filter(s => s.post[x.k] > s.pre[x.k]).length)}</td></tr>`; }).join("")}</tbody></table>` : "";
  inOpen(`<section class="pg">${inHdr("التقرير العام للاختبار التشخيصي — الصف الثالث المتوسط", `${maAr(D.S.length)} طالباً<br>٤ مواد × ٢٠ سؤالاً`)}
    <h3>📊 المؤشرات العامة لكل مادة</h3><table><thead><tr><th class="r">المادة</th><th>المرصودون</th><th>المتوسط /٢٠</th><th>النسبة</th><th>الوسيط</th><th>الأدنى–الأعلى</th><th>الاجتياز</th>${DG_LV.map(l => `<th>${l.l}</th>`).join("")}</tr></thead><tbody>${subs}</tbody></table>
    <h3>🗺️ متوسطات الفصول في كل مادة مع معلميها</h3><table><thead><tr><th>الفصل</th>${DG_SUB.map(x => `<th>${x.l}</th>`).join("")}<th>الطلاب</th></tr></thead><tbody>${mx}</tbody></table>
    ${DG_SUB.map(x => `<h3>${x.ic} ${x.l} — نسب الإجابة الصحيحة للأسئلة</h3>${dgHm(D.q[x.k])}`).join("")}
    ${cmp}
    <h3>🏆 أعلى عشرة طلاب</h3><table><thead><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th>${DG_SUB.map(x => `<th>${x.s}</th>`).join("")}<th>النسبة</th></tr></thead><tbody>${rank.slice(0, 10).map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(s.n)}</td><td>${s.ck ? maClassName(s.ck) : "—"}</td>${DG_SUB.map(x => `<td>${s.pre[x.k] == null ? "—" : maAr(s.pre[x.k])}</td>`).join("")}<td><b>${dgF(tot(s).pct)}٪</b></td></tr>`).join("")}</tbody></table>
    <h3>🆘 الطلاب الأحوج إلى دعم عاجل</h3><table><thead><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th>${DG_SUB.map(x => `<th>${x.s}</th>`).join("")}<th>النسبة</th></tr></thead><tbody>${rank.slice(-10).reverse().map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(s.n)}</td><td>${s.ck ? maClassName(s.ck) : "—"}</td>${DG_SUB.map(x => `<td>${s.pre[x.k] == null ? "—" : maAr(s.pre[x.k])}</td>`).join("")}<td><b style="color:#b91c1c">${dgF(tot(s).pct)}٪</b></td></tr>`).join("")}</tbody></table>
    <div class="rd"><b>التوصيات العامة:</b> ١) برنامج تأسيس مكثّف للرياضيات والعلوم يعالج المفاهيم السابقة. ٢) أوراق عمل علاجية مستهدفة للأسئلة الأضعف. ٣) تقسيم الطلاب إلى مجموعات (تأسيس / دعم / تعزيز / إثراء). ٤) خطة فردية للفئة الأضعف بمشاركة الموجّه الطلابي وأولياء الأمور. ٥) استكمال رصد غير المرصودين. ٦) اختبار بعدي لقياس الأثر ومقارنته بالقبلي.</div>
    ${vsRow(["dep", "mgr"])}</section>`, "التقرير العام للاختبار التشخيصي", DG_PCSS); }


export { CircDailyAdmin, CircDirect, CircTeacherView, CircViewer, ClassTTPublic, ClassTable, ClassVisitsPage, CommitteeMeetingPage, CrEditor, CreativeAnnouncementsView, CvAdd, CvAdminWatcher, CvApproved, CvMove, CvResched, DailyAttendanceTrackerPage, DailyConductPage, DailyQuizPage, DcReport, DgClassView, DiagAdmin };
