// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { AnnAckBox, AnnAckPick, AnnAckCount, AnnAckGuardian, annAckApi, ABSX, AG_CSS, AG_TYPES, AL_A, AL_CSS, AL_GRID, AL_INK, AL_L, ANN_AUDIENCES, ANN_FX_CSS, ASM_CFG, ASM_CSS, ASM_DP_RULE, ASM_NODE, ASM_PCSS, ASM_Q, ASM_ST, AT_CM, AT_CSS, AT_EV, AT_EVL, AT_FQ, AT_LOG, AT_NODE, AT_ROLES, AT_ST, AgAlertCard, AlNotify, AnnAudience, AnnDateLine, AnnT, AnnViews, AtCmBox, AtCmView, AtStars, Badge, CVW_CSS, CV_ALERT_CSS, CreativeAnnouncementsView, DB, DU_AT, DU_SIG, DU_TY, ExcReport, GD_ABS_SUMMON, GD_CSS, GD_LATE_WARN, HD_CSS, HD_NODE, HD_T, IN_CSS, InPer, LIC_NODE, MA_ATT, MA_CSS, MA_IDX, MA_LATE, MA_LV, MA_META, MA_ROSTER, MNAV_CSS, NAV_TOOL_DESC, NoticeAdmin, PT_CSS, PT_EXC, PT_PREP, PT_STAFF, PosterStudio, PublicComments, RichEditor, SIDX, SP, STT_CSS, Sticker, StudentAbsencePage, TT_ABS, TT_CFG, TT_LOG, TT_NODE, TT_ORD, TT_PDF, UalDefyAdmin, absxExcPatch, absxRec, absxS, agAlerts, agAr, agChime, agDate, agDay, agFmt, agKey, agLeft, agMin, agPhase, agSave, agType, agUk, alEsc, alLegend, alSvgTrend, alSvgWeek, annCompressHtml, annDefyAlert, annFit, annGToHijri, annTitleClean, asmCut, asmDP, asmDays, asmEff, asmHas, asmHij, asmK, asmLateM, asmMine, asmPast, asmTeachers, asmWeek, atGetSeen, atId, atItems, atLate, atPeople, atSetSeen, atTasks, atUpdates, cvChime, cvLoad, cvMatch, cvNorm, cvTeachers, cx, duAst, duDue, duLoad, duSigOf, fbPatch, fbRange, gdInviteAfter, gdLvl, gdNextDays, hdParse, inHdr, inOpen, inPeriod, inSig, licHash, licNormId, loadXLSX, maAr, maArr, maClassName, maClasses, maDate, maDay, maGet, maGreg, maHijri, maKey, maNormDay, maOff, maPad, maPut, maWorkDay, mlFmtT, mlToMin, navStyleOf, printWindow, psImgs, psTxt, ptEsc, ptId, ptObj, ptVals, pushSend, sidxAbs, spxCompute, spxLoad, stickerRot, sttFindMe, sttPlan, sttWkLoad, ttAbsLbl, ttAbsRng, ttClean, ttDayIdx, ttFixTimes, ttFresh, ttPTo, ualNext, useAgenda, weekLabel } from "../App.jsx";

function AITeacherPage() {
  const CLAUDE_API_KEY = import.meta.env.VITE_CLAUDE_API_KEY || "";
  const [tab, setTab] = useState("questions"); // questions | summary | essay
  const [inputText, setInputText] = useState("");
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [numQ, setNumQ] = useState(10);
  const [level, setLevel] = useState("متوسط");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [essayText, setEssayText] = useState("");
  const [essayLang, setEssayLang] = useState("عربي");

  const callClaude = async (prompt) => {
    if (!CLAUDE_API_KEY) {
      setError("⚠️ يجب إضافة VITE_CLAUDE_API_KEY في إعدادات Vercel");
      return null;
    }
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json","x-api-key":CLAUDE_API_KEY,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
        body:JSON.stringify({model:"claude-sonnet-5-5",max_tokens:2000,messages:[{role:"user",content:prompt}]})
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      return data.content?.[0]?.text || "";
    } catch(e) { setError("خطأ في الاتصال: "+e.message); return null; }
  };

  const generateQuestions = async () => {
    if (!inputText.trim()) { alert("أدخل نص المنهج أو الموضوع"); return; }
    setLoading(true); setResult(""); setError("");
    const prompt = `أنت معلم خبير في التعليم السعودي. بناءً على النص التالي، أنشئ ${numQ} سؤالاً اختيارياً (MCQ) باللغة العربية لطلاب ${grade} في مادة ${subject} بمستوى ${level}.

النص:
${inputText}

الصيغة المطلوبة لكل سؤال:
س[رقم]: [نص السؤال]
أ) [خيار]
ب) [خيار]  
ج) [خيار]
د) [خيار]
✅ الإجابة: [الحرف الصحيح]

ابدأ مباشرة بالأسئلة.`;
    const text = await callClaude(prompt);
    if (text) setResult(text);
    setLoading(false);
  };

  const generateSummary = async () => {
    if (!inputText.trim()) { alert("أدخل نص المنهج"); return; }
    setLoading(true); setResult(""); setError("");
    const prompt = `لخّص النص التالي لطلاب ${grade} في مادة ${subject} بأسلوب واضح ومنظم باللغة العربية.
اجعل الملخص يشمل:
1. أهم المفاهيم والتعريفات
2. النقاط الرئيسية مرقمة
3. خلاصة في جملتين

النص:
${inputText}`;
    const text = await callClaude(prompt);
    if (text) setResult(text);
    setLoading(false);
  };

  const correctEssay = async () => {
    if (!essayText.trim()) { alert("أدخل نص المقالة"); return; }
    setLoading(true); setResult(""); setError("");
    const prompt = `أنت مصحح لغوي خبير. قيّم المقالة التالية المكتوبة باللغة ${essayLang} وقدّم:

1. **الدرجة الإجمالية** (من 100)
2. **نقاط القوة** (3-4 نقاط)
3. **الأخطاء اللغوية والنحوية** مع التصحيح
4. **ملاحظات على الأسلوب والتنظيم**
5. **توصيات للتحسين**

المقالة:
${essayText}

قدّم التقييم باللغة العربية بصيغة واضحة ومنظمة.`;
    const text = await callClaude(prompt);
    if (text) setResult(text);
    setLoading(false);
  };

  const copyResult = () => { navigator.clipboard.writeText(result); };
  const printResult = () => {
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><style>body{font-family:'Cairo',sans-serif;padding:20px;direction:rtl;line-height:2}h1{color:#7c3aed}pre{white-space:pre-wrap;font-family:inherit}</style></head><body><h1>🤖 مساعد المعلم الذكي</h1><pre>${result}</pre><script>window.onload=()=>window.print()</script></body></html>`);
  };

  return (
    <div dir="rtl" className="space-y-4">
      <div className="rounded-b-2xl overflow-hidden shadow-xl" style={{background:"linear-gradient(135deg,#7c3aed,#ec4899)"}}>
        <div className="p-6 text-white">
          <h2 className="text-2xl font-black mb-1">🤖 مساعد المعلم الذكي</h2>
          <p className="opacity-80 text-sm">مدعوم بـ Claude AI — أسئلة، ملخصات، وتصحيح مقالات</p>
        </div>
      </div>

      {!CLAUDE_API_KEY && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4">
          <div className="font-black text-amber-800 mb-1">⚠️ يلزم إعداد مفتاح API</div>
          <div className="text-xs text-amber-700 leading-relaxed">أضف متغير <strong>VITE_CLAUDE_API_KEY</strong> في إعدادات Vercel ← Environment Variables</div>
        </div>
      )}

      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm overflow-x-auto">
        {[{id:"questions",l:"❓ توليد أسئلة"},{id:"summary",l:"📝 ملخص تلقائي"},{id:"essay",l:"✏️ تصحيح مقالة"}].map(t=>(
          <button key={t.id} onClick={()=>{setTab(t.id);setResult("");setError("");}}
            className={"flex-shrink-0 px-4 py-2 rounded-xl text-xs font-black transition-all "+(tab===t.id?"bg-purple-600 text-white shadow":"text-gray-500 hover:bg-gray-50")}>
            {t.l}
          </button>
        ))}
      </div>

      {(tab==="questions"||tab==="summary") && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <div><label className="text-xs font-bold text-gray-500 block mb-1">المادة</label>
              <input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="رياضيات..." className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-purple-400 focus:outline-none" style={{fontFamily:"inherit"}}/></div>
            <div><label className="text-xs font-bold text-gray-500 block mb-1">الصف</label>
              <input value={grade} onChange={e=>setGrade(e.target.value)} placeholder="الأول متوسط" className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-purple-400 focus:outline-none" style={{fontFamily:"inherit"}}/></div>
            {tab==="questions" && (
              <div><label className="text-xs font-bold text-gray-500 block mb-1">عدد الأسئلة: {numQ}</label>
                <input type="range" min="3" max="30" value={numQ} onChange={e=>setNumQ(Number(e.target.value))} className="w-full mt-2"/></div>
            )}
          </div>
          {tab==="questions" && (
            <div><label className="text-xs font-bold text-gray-500 block mb-1">المستوى</label>
              <div className="flex gap-2">
                {["سهل","متوسط","صعب"].map(l=>(
                  <button key={l} onClick={()=>setLevel(l)}
                    className={"px-4 py-1.5 rounded-xl text-xs font-black border-2 transition-all "+(level===l?"border-purple-500 bg-purple-600 text-white":"border-gray-200 text-gray-600 hover:border-purple-300")}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <label className="text-xs font-bold text-gray-500 block mb-1">📄 نص المنهج أو الموضوع</label>
            <textarea value={inputText} onChange={e=>setInputText(e.target.value)} rows={6}
              placeholder="الصق نص المنهج هنا، أو اكتب الموضوع الذي تريد إنشاء أسئلة أو ملخص عنه..."
              className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-purple-400 focus:outline-none resize-none" style={{fontFamily:"inherit"}}/>
          </div>
          <button onClick={tab==="questions"?generateQuestions:generateSummary} disabled={loading||!inputText.trim()}
            className="w-full py-3 rounded-2xl text-white font-black disabled:opacity-40"
            style={{background:"linear-gradient(135deg,#7c3aed,#ec4899)"}}>
            {loading?"⏳ جاري المعالجة...":tab==="questions"?"🎯 توليد الأسئلة":"📝 إنشاء الملخص"}
          </button>
        </div>
      )}

      {tab==="essay" && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
          <div className="flex gap-2">
            {["عربي","إنجليزي"].map(l=>(
              <button key={l} onClick={()=>setEssayLang(l)}
                className={"px-4 py-2 rounded-xl text-sm font-black border-2 transition-all "+(essayLang===l?"border-purple-500 bg-purple-600 text-white":"border-gray-200 text-gray-600")}>
                {l==="عربي"?"🔤 عربي":"🔠 إنجليزي"}
              </button>
            ))}
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 block mb-1">✏️ نص المقالة / الكتابة</label>
            <textarea value={essayText} onChange={e=>setEssayText(e.target.value)} rows={8}
              placeholder="الصق كتابة الطالب هنا للتصحيح والتقييم..."
              className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-purple-400 focus:outline-none resize-none" style={{fontFamily:"inherit"}} dir={essayLang==="إنجليزي"?"ltr":"rtl"}/>
          </div>
          <button onClick={correctEssay} disabled={loading||!essayText.trim()}
            className="w-full py-3 rounded-2xl text-white font-black disabled:opacity-40"
            style={{background:"linear-gradient(135deg,#7c3aed,#ec4899)"}}>
            {loading?"⏳ جاري التصحيح...":"🔍 تصحيح وتقييم المقالة"}
          </button>
        </div>
      )}

      {error && <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700 font-bold">{error}</div>}

      {result && (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-black text-gray-800 text-sm">✨ النتيجة</h3>
            <div className="flex gap-2">
              <button onClick={copyResult} className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg font-bold hover:bg-gray-200">📋 نسخ</button>
              <button onClick={printResult} className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-lg font-bold hover:bg-purple-200">🖨️ طباعة</button>
            </div>
          </div>
          <div className="p-5">
            <pre className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap" style={{fontFamily:"inherit"}}>{result}</pre>
          </div>
        </div>
      )}
    </div>
  );
}


function AbsAlertPage({ by = "الإدارة" }) {
  const [X, setX] = useState(null); const [reps, setReps] = useState([]); const [f, setF] = useState("red"); const [open, setOpen] = useState(""); const [bulk, setBulk] = useState(null); const [busy, setBusy] = useState(false); const [q, setQ] = useState("");
  const today = maKey(new Date());
  const load = async () => { setX(null); const [r, p] = await Promise.all([spxLoad("2000-01-01", today), maGet(PT_PREP)]); setX(spxCompute(r)); setReps(ptVals(p)); };
  useEffect(() => { load(); }, []);
  if (!X) return <div className="ma-card p-8 text-center font-bold text-gray-400">⏳ جارٍ حساب غياب كل الطلاب…</div>;
  // حد الغياب يُحسب بالأيام بدون عذر — الغياب بعذر يظهر للاطلاع فقط
  const L = X.list.filter(s => s.inRos).map(s => { const E = new Set(maArr(s.absED)); return { ...s, absAll: s.abs, absEx: E.size, abs: s.absU ?? s.abs, absD: s.absD.filter(k => !E.has(k)) }; });
  const invOf = s => s.nh ? gdInviteAfter(reps.filter(r => r.nh === s.nh), s.absD) : null;
  const red = L.filter(s => s.abs >= GD_ABS_SUMMON).sort((a, b) => b.abs - a.abs), amber = L.filter(s => s.abs >= 3 && s.abs < GD_ABS_SUMMON).sort((a, b) => b.abs - a.abs), late = L.filter(s => s.late >= GD_LATE_WARN).sort((a, b) => b.late - a.late);
  const noInv = red.filter(s => !invOf(s));
  const rows = (f === "red" ? red : f === "amber" ? amber : late).filter(s => !q || cvNorm(s.name).includes(cvNorm(q)));
  const stIv = s => { const iv = invOf(s); if (!iv) return s.abs >= GD_ABS_SUMMON ? ["⚠️ لم يُستدعَ", "#fee2e2", "#b91c1c"] : null; const R = iv.resp || {}; return iv.self ? [`🗓️ حجز ولي الأمر ${iv.date ? maDay(maDate(iv.date)) : ""} ${mlFmtT(iv.time)}`, "#dcfce7", "#15803d"] : R.st === "ok" ? [`✅ أكّد الحضور ${iv.date ? maDay(maDate(iv.date)) : ""}`, "#dcfce7", "#15803d"] : R.st === "other" ? ["📅 طلب موعدًا آخر", "#fef3c7", "#92400e"] : ["⏳ أُرسلت الدعوة", "#ede9fe", "#6d28d9"]; };
  const sendBulk = async () => { setBusy(true); const T = noInv.filter(s => s.nh); const o = {}; T.forEach((s, i) => { const id = "iv" + (Date.now() + i).toString(36); o[`${PT_PREP}/${id}`] = { id, nh: s.nh, sname: s.name, ck: s.ck, type: "invite", title: "📩 دعوة لحضور ولي الأمر", text: `ولي أمر الطالب ${s.name} — ${maClassName(s.ck)}\nبلغ غياب ابنكم ${maAr(s.abs)} أيام (${s.absD.slice(-6).map(k => `${maDay(maDate(k))} ${maHijri(maDate(k))}`).join("، ")}).\nنأمل حضوركم للمدرسة في الموعد المحدد لمناقشة أسباب الغياب، شاكرين تعاونكم.`, date: bulk.date, time: bulk.time, place: bulk.place, at: Date.now(), by }; });
    const ok = await fbPatch(o); setBusy(false); setBulk(null); if (ok) load(); else alert("تعذّر الإرسال"); };
  const K = [["red", `🔴 بلغوا ${maAr(GD_ABS_SUMMON)} أيام فأكثر`, red.length, "#b91c1c"], ["amber", "🟠 قريبون (٣–٤ أيام)", amber.length, "#c2410c"], ["late", `⏰ تأخر ${maAr(GD_LATE_WARN)} مرات فأكثر`, late.length, "#ea580c"]];
  return <div className="ma px-2 md:px-6 py-3" dir="rtl"><style>{MA_CSS + GD_CSS}</style><div style={{ maxWidth: 980, margin: "0 auto" }} className="grid gap-3">
    <div className="ma-card p-4" style={{ background: "linear-gradient(135deg,#450a0a,#b91c1c)", color: "#fff" }}><b style={{ fontSize: 18 }}>🚨 حد الغياب واستدعاء أولياء الأمور</b><div style={{ fontSize: 13, fontWeight: 800, opacity: .9, marginTop: 4 }}>منذ بداية العام • يظهر لولي الأمر تحذير في بوابته عند {maAr(GD_ABS_SUMMON)} أيام ويستطيع حجز موعد بنفسه، وتصلك هنا حالته</div>
      <div className="flex gap-2 flex-wrap mt-3">{K.map(([k, l, n, c]) => <button key={k} onClick={() => setF(k)} style={{ flex: "1 1 150px", border: "none", borderRadius: 14, padding: "10px 12px", fontFamily: "inherit", cursor: "pointer", background: f === k ? "#fff" : "rgba(255,255,255,.15)", color: f === k ? c : "#fff", fontWeight: 900 }}><div style={{ fontSize: 24 }}>{maAr(n)}</div><div style={{ fontSize: 12.5 }}>{l}</div></button>)}</div></div>
    {f === "red" && noInv.length > 0 && <div className="ma-card p-3 flex items-center gap-2 flex-wrap" style={{ border: "2px solid #fecaca" }}><b style={{ color: "#b91c1c" }}>⚠️ {maAr(noInv.length)} طالب بلغ الحد ولم يُستدعَ ولي أمره بعد</b>
      {!bulk ? <button className="ma-btn" style={{ background: "#7c3aed", color: "#fff", border: "none", marginRight: "auto" }} onClick={() => setBulk({ date: gdNextDays(1)[0], time: "08:00", place: "مكتب وكيل شؤون الطلاب" })}>📩 استدعاء الجميع بموعد واحد</button>
        : <div className="flex gap-2 flex-wrap items-end" style={{ width: "100%" }}><label style={{ fontSize: 12.5, fontWeight: 800 }}>اليوم<br /><input type="date" className="ma-inp" value={bulk.date} onChange={e => setBulk({ ...bulk, date: e.target.value })} /></label><label style={{ fontSize: 12.5, fontWeight: 800 }}>الوقت<br /><input type="time" className="ma-inp" value={bulk.time} onChange={e => setBulk({ ...bulk, time: e.target.value })} /></label><label style={{ fontSize: 12.5, fontWeight: 800, flex: 1 }}>المكان<br /><input className="ma-inp" value={bulk.place} onChange={e => setBulk({ ...bulk, place: e.target.value })} /></label><button className="ma-btn pri" disabled={busy || !bulk.date} onClick={sendBulk}>📤 إرسال {maAr(noInv.filter(s => s.nh).length)} دعوة</button><button className="ma-btn" onClick={() => setBulk(null)}>إلغاء</button>{noInv.some(s => !s.nh) && <small style={{ width: "100%", color: "#b45309", fontWeight: 800 }}>{maAr(noInv.filter(s => !s.nh).length)} طالب بلا هوية مربوطة لا تصلهم الدعوة إلكترونيًا</small>}</div>}
    </div>}
    <input className="ma-inp" value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث باسم الطالب" />
    <div className="grid gap-2">{rows.map(s => { const st = stIv(s); const on = open === s.sid; const lv = gdLvl(s.abs); return <div key={s.sid} className="ma-card" style={{ padding: 12, borderRight: `5px solid ${f === "late" ? "#ea580c" : lv ? lv.c : "#cbd5e1"}` }}>
      <div className="flex items-center gap-2 flex-wrap" style={{ cursor: "pointer" }} onClick={() => setOpen(on ? "" : s.sid)}>
        <b style={{ fontSize: 15, flex: "1 1 180px" }}>{s.name}</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{maClassName(s.ck)}</span>
        <span className="pt-st" style={{ background: "#fef2f2", color: "#b91c1c" }}>🚫 {maAr(s.abs)} يوم{s.attPct != null ? ` • حضور ${maAr(s.attPct)}٪` : ""}</span>
        <span className="pt-st" style={{ background: "#fff7ed", color: "#c2410c" }}>⏰ {maAr(s.late)}</span>
        {st && <span className="pt-st" style={{ background: st[1], color: st[2] }}>{st[0]}</span>}
        <span style={{ color: "#94a3b8" }}>{on ? "▲" : "▼"}</span>
      </div>
      {on && <div className="grid gap-2 mt-3">
        <div className="flex gap-1 flex-wrap">{[...s.absD].reverse().map(k => <span key={k} className="pt-st" style={{ background: "#fef2f2", color: "#b91c1c" }}>{maDay(maDate(k))} {maHijri(maDate(k))}</span>)}</div>
        <AlNotify stu={{ ...s, abs: s.absD, late: s.lateL }} by={by} per={[X.T.first || today, today]} />
      </div>}
    </div>; })}{!rows.length && <div className="ma-card p-6 text-center" style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا يوجد طلاب في هذه القائمة</div>}</div>
  </div></div>;
}


const ABX_SRC = { exc: "عذر ولي الأمر (مقبول)", man: "تعديل الإدارة", "exc-x": "رُفض عذر ولي الأمر" };

function AbsExcPage({ by = "الإدارة" }) {
  const today = maKey(new Date());
  const [tab, setTab] = useState("day"); const [dk, setDk] = useState(() => maOff(today) ? (typeof maWorkDay === "function" ? maWorkDay() : today) : today);
  const [ros, setRos] = useState(null); const [X, setX] = useState(null); const [day, setDay] = useState(null); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [sync, setSync] = useState(null);
  const [q, setQ] = useState(""); const [sel, setSel] = useState(null); const [sa, setSa] = useState(null); const [why, setWhy] = useState(""); const [ckF, setCkF] = useState("");
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  // تحميل + مزامنة الأعذار المقبولة سابقاً (مرة عند الفتح)
  useEffect(() => { (async () => { const [r, ax, ex] = await Promise.all([maGet(MA_ROSTER), maGet(ABSX), maGet(PT_EXC)]); setRos(ptObj(r)); const A = ptObj(ax);
    const P = absxExcPatch(ptVals(ex).filter(x => x.status === "ok" || x.status === "no").map(x => ({ ...x, by: x.replyBy || x.by || "عذر ولي الأمر" })), A); const n = Object.keys(P).length;
    if (n) { await fbPatch(P); Object.entries(P).forEach(([p, v]) => { const [, k, sid] = p.split("/"); A[k] = { ...ptObj(A[k]), [sid]: v }; }); } setX(A); setSync(n); })().catch(() => { setX({}); setRos({}); }); }, []);
  useEffect(() => { setDay(null); maGet(`${MA_ATT}/${dk}`).then(d => setDay(maNormDay(d))).catch(() => setDay({})); }, [dk]);
  const setK = async (k, sid, s, nm) => { const v = s ? { s, src: "man", r: why.trim(), by, at: Date.now() } : null; const ok = await maPut(`${ABSX}/${k}/${sid}`, v);
    if (ok) { setX(x => { const d = { ...ptObj(x[k]) }; if (v) d[sid] = v; else delete d[sid]; return { ...x, [k]: d }; }); toast(`✅ ${nm || ""}: ${s === "e" ? "بعذر" : s === "u" ? "بدون عذر" : "أُعيد للتصنيف التلقائي"}`); } else toast("⚠️ تعذّر الحفظ"); };
  const bulk = async (L, s) => { if (!L.length || !window.confirm(`تصنيف ${maAr(L.length)} يوم/طالب «${s === "e" ? "بعذر" : "بدون عذر"}»؟${why.trim() ? `\nالسبب: ${why.trim()}` : ""}`)) return; setBusy(true);
    const P = {}; L.forEach(({ k, sid }) => { P[`${ABSX}/${k}/${sid}`] = { s, src: "man", r: why.trim(), by, at: Date.now() }; }); const ok = await fbPatch(P); setBusy(false);
    if (ok) { setX(x => { const n = { ...x }; L.forEach(({ k, sid }) => { n[k] = { ...ptObj(n[k]), [sid]: P[`${ABSX}/${k}/${sid}`] }; }); return n; }); toast(`✅ صُنّف ${maAr(L.length)}`); } else toast("⚠️ تعذّر الحفظ"); };
  const openStu = async s => { setSel(s); setSa(null); const a = ptObj(await maGet(`${SIDX}/${s.id}/a`)); setSa(Object.keys(a).filter(k => !maOff(k)).sort().reverse()); };
  if (!X || !ros) return <div className="ma-card p-10 text-center font-bold" style={{ color: "#94a3b8" }}>⏳ جارٍ التحميل ومزامنة أعذار أولياء الأمور…</div>;
  const Chip = ({ k, sid }) => { const r = absxRec(X, k, sid); const e = r.s === "e"; return <span className="pt-st" title={r.src ? `${ABX_SRC[r.src] || ""}${r.by ? " — " + r.by : ""}${r.r ? " • " + r.r : ""}` : "لم يُرفع عذر"} style={{ background: e ? "#dcfce7" : "#fee2e2", color: e ? "#15803d" : "#b91c1c", fontWeight: 900 }}>{e ? "✅ بعذر" : "❌ بدون عذر"}{r.src === "man" ? " ✎" : r.src === "exc" ? " 📝" : ""}</span>; };
  const Btns = ({ k, sid, nm }) => { const r = absxRec(X, k, sid); return <span className="flex gap-1 flex-wrap">{r.s !== "e" && <button className="ma-btn grn" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => setK(k, sid, "e", nm)}>✅ بعذر</button>}{r.s === "e" && <button className="ma-btn" style={{ padding: "3px 10px", fontSize: 12, color: "#b91c1c" }} onClick={() => setK(k, sid, "u", nm)}>❌ بدون عذر</button>}{r.src === "man" && <button className="ma-btn" style={{ padding: "3px 10px", fontSize: 12 }} title="إلغاء التعديل اليدوي والعودة لعذر ولي الأمر إن وُجد" onClick={() => setK(k, sid, null, nm)}>↺</button>}</span>; };
  const absToday = day ? Object.entries(day).flatMap(([ck, r]) => maArr(r.absent).filter(a => a && a.id).map(a => ({ ck, id: a.id, name: a.name }))).filter(x => !ckF || x.ck === ckF).sort((a, b) => a.ck.localeCompare(b.ck, undefined, { numeric: true }) || String(a.name).localeCompare(String(b.name), "ar")) : [];
  const nE = absToday.filter(x => absxS(X, dk, x.id) === "e").length;
  const allStu = Object.entries(ros).flatMap(([ck, r]) => maArr(r && r.students).filter(s => s && s.id && s.name).map(s => ({ ...s, ck })));
  const found = q.trim().length >= 2 ? allStu.filter(s => cvNorm(s.name).includes(cvNorm(q))).slice(0, 12) : [];
  return <div className="ma grid gap-3" dir="rtl" style={{ maxWidth: 1000, margin: "0 auto" }}><style>{MA_CSS}</style>
    <div className="ma-card p-4" style={{ background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff" }}><b style={{ fontSize: 18 }}>📋 تصنيف الغياب — بعذر / بدون عذر</b>
      <div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9, marginTop: 4, lineHeight: 1.9 }}>كل غياب «بدون عذر» حتى يُقبل عذر ولي الأمر فيتحول تلقائياً «بعذر» 📝 — أو تعدّله أنت يدوياً ✎ لأي طالب في أي يوم. الغياب بعذر لا يُنقص نسبة حضور الطالب ولا يدخل في الإنذار واستدعاء ولي الأمر.{sync ? ` • زُامِن الآن ${maAr(sync)} يوم من أعذار مقبولة سابقاً.` : ""}</div></div>
    <div className="ma-tabs">{[["day", "📅 حسب اليوم"], ["stu", "🔎 حسب الطالب"], ["rep", "📊 تقرير الأعذار والغياب"], ["ntc", "📣 رسالة الأعذار"]].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === "rep" && <ExcReport ros={ros} />}{tab === "ntc" && <NoticeAdmin by={by} only="exc" />}
    {tab !== "rep" && <div className="ma-card p-3 flex gap-2 items-center flex-wrap"><span style={{ fontWeight: 800, fontSize: 13 }}>سبب التعديل (اختياري):</span><input className="ma-inp" style={{ flex: "1 1 220px" }} value={why} onChange={e => setWhy(e.target.value)} placeholder="مثال: تقرير طبي سُلّم للوكيل • ظرف عام (أمطار)" /></div>}
    {tab === "day" && <div className="ma-card p-3 grid gap-2">
      <div className="flex gap-2 items-center flex-wrap"><input type="date" className="ma-inp" style={{ width: 170 }} value={dk} onChange={e => e.target.value && setDk(e.target.value)} /><b>{maDay(maDate(dk))} {maHijri(maDate(dk))}</b>
        <select className="ma-inp" style={{ width: 160 }} value={ckF} onChange={e => setCkF(e.target.value)}><option value="">كل الفصول</option>{Object.keys(day || {}).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map(ck => <option key={ck} value={ck}>{maClassName(ck)}</option>)}</select>
        {absToday.length > 0 && <span style={{ fontWeight: 900, fontSize: 13 }}>غائب {maAr(absToday.length)} • ✅ بعذر {maAr(nE)} • ❌ بدون عذر {maAr(absToday.length - nE)}</span>}
        {absToday.length > 0 && <span style={{ marginInlineStart: "auto" }} className="flex gap-1"><button className="ma-btn grn" disabled={busy} onClick={() => bulk(absToday.filter(x => absxS(X, dk, x.id) !== "e").map(x => ({ k: dk, sid: x.id })), "e")}>✅ الكل بعذر</button><button className="ma-btn" disabled={busy} style={{ color: "#b91c1c" }} onClick={() => bulk(absToday.filter(x => absxS(X, dk, x.id) === "e").map(x => ({ k: dk, sid: x.id })), "u")}>❌ الكل بدون عذر</button></span>}</div>
      {day === null ? <div className="p-6 text-center text-gray-400 font-bold">⏳</div> : !absToday.length ? <div className="p-6 text-center font-bold" style={{ color: "#94a3b8" }}>لا يوجد غياب مرصود في هذا اليوم</div> :
        <div className="grid gap-1">{absToday.map(x => <div key={x.ck + x.id} className="flex gap-2 items-center flex-wrap" style={{ border: "1px solid #e5eaf0", borderRadius: 12, padding: "7px 10px" }}><b style={{ flex: "1 1 180px", fontSize: 13.5 }}>{x.name}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{maClassName(x.ck)}</span><Chip k={dk} sid={x.id} /><Btns k={dk} sid={x.id} nm={x.name} /></div>)}</div>}
      <div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>📝 = من عذر ولي الأمر المقبول • ✎ = تعديل الإدارة (لا يغيّره عذر لاحق) • ↺ يلغي التعديل اليدوي</div></div>}
    {tab === "stu" && <div className="ma-card p-3 grid gap-2">
      <input className="ma-inp" value={q} onChange={e => { setQ(e.target.value); setSel(null); }} placeholder="🔎 اكتب اسم الطالب (حرفان على الأقل)" />
      {!sel && found.length > 0 && <div className="grid gap-1">{found.map(s => <button key={s.id} className="ma-btn" style={{ justifyContent: "space-between", display: "flex" }} onClick={() => openStu(s)}><b>{s.name}</b><span style={{ color: "#64748b" }}>{maClassName(s.ck)}</span></button>)}</div>}
      {sel && <div className="grid gap-2"><div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 16 }}>👦 {sel.name}</b><span style={{ color: "#64748b", fontWeight: 800 }}>{maClassName(sel.ck)}</span><button className="ma-btn" style={{ marginInlineStart: "auto" }} onClick={() => setSel(null)}>✕</button></div>
        {sa === null ? <div className="p-4 text-center text-gray-400 font-bold">⏳</div> : !sa.length ? <div className="p-4 text-center font-bold" style={{ color: "#15803d" }}>✅ لا يوجد غياب مسجّل</div> : (() => { const e = sa.filter(k => absxS(X, k, sel.id) === "e").length; return <>
          <div className="flex gap-2 flex-wrap"><span className="pt-st" style={{ background: "#f1f5f9", color: "#334155", fontWeight: 900 }}>أيام الغياب {maAr(sa.length)}</span><span className="pt-st" style={{ background: "#dcfce7", color: "#15803d", fontWeight: 900 }}>✅ بعذر {maAr(e)}</span><span className="pt-st" style={{ background: "#fee2e2", color: "#b91c1c", fontWeight: 900 }}>❌ بدون عذر {maAr(sa.length - e)} — تُحتسب في النسبة والإنذار</span>
            <span style={{ marginInlineStart: "auto" }} className="flex gap-1"><button className="ma-btn grn" disabled={busy} onClick={() => bulk(sa.filter(k => absxS(X, k, sel.id) !== "e").map(k => ({ k, sid: sel.id })), "e")}>✅ كلها بعذر</button></span></div>
          <div className="grid gap-1">{sa.map(k => <div key={k} className="flex gap-2 items-center flex-wrap" style={{ border: "1px solid #e5eaf0", borderRadius: 12, padding: "7px 10px" }}><b style={{ flex: "1 1 180px", fontSize: 13.5 }}>{maDay(maDate(k))} {maHijri(maDate(k))}</b><Chip k={k} sid={sel.id} /><Btns k={k} sid={sel.id} nm={sel.name} /></div>)}</div></>; })()}</div>}
    </div>}
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div>;
}


const ABF_EXC = ["ظروف صحية", "أُدخل غيابه بالخطأ", "مشاركة رياضية", "موعد (طبي أو رسمي)", "حضر ولم يُدخل في التحضير", "أخرى"];

const ABF_WHY = ["خطأ في الرصد (الطالب حاضر)", "حضر متأخرًا بعد التحضير", "رُصد في فصل غير فصله", "مهمة رسمية / نشاط مدرسي", "عذر طبي مقبول", "أخرى"];

function AbsFixPage({ user }) {
  const isP = !!user && (user.role === "مدير" || user.role === "principal");
  const canX = isP || (!!user && ["وكيل", "deputy", "admin"].includes(user.role));
  const [X, setX] = useState({}); const [ex, setEx] = useState(null); const [exWhy, setExWhy] = useState(ABF_EXC[0]); const [exTxt, setExTxt] = useState("");
  const [S, setS] = useState(null); const [q, setQ] = useState(""); const [st, setSt] = useState(null); const [rows, setRows] = useState(null); const [act, setAct] = useState(null); const [why, setWhy] = useState(ABF_WHY[0]); const [note, setNote] = useState(""); const [per, setPer] = useState([]); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  useEffect(() => { maGet(MA_ROSTER).then(r => setS(Object.entries(ptObj(r)).flatMap(([ck, x]) => maArr(x && x.students).filter(s => s && s.id && s.name).map(s => ({ id: s.id, name: s.name, ck }))))).catch(() => setS([])); }, []);
  const loadSt = async s => { setSt(s); setRows(null); setAct(null); const [ia, ip] = await Promise.all([maGet(`${SIDX}/${s.id}/a`), maGet(`${SIDX}/${s.id}/p`)]); const ix = { ...ptObj(ip), ...ptObj(ia) }; const ks = Object.keys(ix).sort().reverse();
    const L = await Promise.all(ks.map(async dk => { const ck = typeof ix[dk] === "string" ? ix[dk] : s.ck; const rec = await maGet(`${MA_ATT}/${dk}/${ck}`); const r = ptObj(rec); const inA = maArr(r.absent).some(a => a && (a.id === s.id || cvNorm(a.name) === cvNorm(s.name))); const pt = maArr(r.part).find(a => a && a.id === s.id); return { dk, ck, r, inA, pt }; }));
    const F = L.filter(x => x.inA || x.pt); setRows(F); const xs = await Promise.all(F.map(x => maGet(`${ABSX}/${x.dk}/${s.id}`).catch(() => null))); setX(Object.fromEntries(F.map((x, i) => [x.dk, ptObj(xs[i])]))); };
  const setExc = async (row, on) => { if (on && exWhy === "أخرى" && !exTxt.trim()) { alert("اكتب السبب"); return; } setBusy(true); const r = on ? (exWhy === "أخرى" ? exTxt.trim() : exWhy) + (exWhy !== "أخرى" && exTxt.trim() ? " — " + exTxt.trim() : "") : "إلغاء العذر"; const v = { s: on ? "e" : "u", src: "man", r, by: user.name || "الإدارة", at: Date.now() };
    const ok = await maPut(`${ABSX}/${row.dk}/${st.id}`, v); setBusy(false); if (ok === false) { alert("تعذّر الحفظ — تحقق من الاتصال"); return; } setX(o => ({ ...o, [row.dk]: v })); setEx(null); setExTxt(""); const D = maDate(row.dk); setMsg(on ? `✅ صار غياب ${st.name} يوم ${maDay(D)} ${maHijri(D)} «بعذر»: ${r}` : `↩️ أُعيد الغياب «بدون عذر»`); setTimeout(() => setMsg(""), 4500);
    if (on) try { pushSend({ to: { uids: ["s_" + st.id] }, title: "✅ احتُسب الغياب بعذر", body: `${st.name} — ${maDay(D)} ${maHijri(D)} • ${r}`, url: "/#parent", urlS: "/#parent", tag: "absx-" + row.dk, by: user.name || "الإدارة" }); } catch {} };
  const apply = async () => {
    const x = act; if (!x) return; if (x.mode === "part" && !per.length) { alert("اختر الحصة أو الحصص التي غاب عنها"); return; }
    setBusy(true); const dk = x.row.dk, ck = x.row.ck; const prev = ptObj(await maGet(`${MA_ATT}/${dk}/${ck}`)); const before = maArr(prev.absent);
    const absent = before.filter(a => !(a && (a.id === st.id || cvNorm(a.name) === cvNorm(st.name))));
    let part = maArr(prev.part).filter(a => a && a.id !== st.id); if (x.mode === "part") part = [...part, { id: st.id, name: st.name, n: per.length, per: [...per].sort((a, b) => a - b), by: user.name || "مدير المدرسة" }];
    const now = new Date(); const tm = now.toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" });
    const reason = `${x.mode === "del" ? "حذف غياب" : `تحويل إلى غياب ${per.length > 1 ? "حصص" : "حصة"} (${per.map(p => TT_ORD[p]).join("، ")})`} للطالب ${st.name}: ${why}${note.trim() ? " — " + note.trim() : ""}`;
    const rec = { ...prev, absent, part, savedAt: now.getTime(), lastEditBy: user.name || "مدير المدرسة", lastEditTime: tm, edits: [...maArr(prev.edits), { by: user.name || "مدير المدرسة", role: "مدير المدرسة", reason, at: now.getTime(), time: tm, before: before.length, after: absent.length, sid: st.id, act: x.mode }] };
    const ok = await maPut(`${MA_ATT}/${dk}/${ck}`, rec);
    if (ok) {
      await sidxAbs(dk, ck, absent.map(a => a && a.id).filter(Boolean), before.map(a => a && a.id).filter(Boolean)).catch(() => {});
      await maPut(`${SIDX}/${st.id}/p/${dk}`, x.mode === "part" ? ck : null).catch(() => {});
      const dayAll = ptObj(await maGet(`${MA_ATT}/${dk}`)); dayAll[ck] = rec; const vals = Object.values(dayAll).filter(Boolean); const D = maDate(dk);
      await maPut(`${MA_IDX}/${dk}`, { date: dk, hijri: maHijri(D), dayName: maDay(D), classes: vals.length, total: vals.reduce((a, r) => a + (r.total || 0), 0), absent: vals.reduce((a, r) => a + maArr(r.absent).length, 0), names: vals.flatMap(r => maArr(r.absent).map(a => ({ n: a.name, c: r.ck }))) });
      setMsg(x.mode === "del" ? `✅ حُذف غياب ${st.name} يوم ${maDay(D)} ${maHijri(D)}` : `✅ صار غياب حصة: ${per.map(p => TT_ORD[p]).join("، ")}`); setTimeout(() => setMsg(""), 4000);
      setAct(null); setNote(""); setPer([]); await loadSt(st);
    } else alert("تعذّر الحفظ — تحقق من الاتصال");
    setBusy(false); };
  const R = q.trim().length >= 2 && S ? S.filter(s => cvNorm(s.name).includes(cvNorm(q))).slice(0, 30) : [];
  const card = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 14 };
  const btn = (bg, c, bd) => ({ fontFamily: "inherit", fontWeight: 800, fontSize: 13, borderRadius: 11, padding: "7px 12px", cursor: "pointer", background: bg, color: c, border: `1px solid ${bd || bg}` });
  return <div className="px-2 md:px-6 py-4" dir="rtl" style={{ display: "grid", gap: 12, maxWidth: 980 }}>
    <div style={{ borderRadius: 22, padding: "16px 18px", color: "#fff", background: "linear-gradient(135deg,#7f1d1d,#b91c1c 55%,#c9a227)" }}><b style={{ fontSize: 20 }}>✏️ تعديل غياب الطلاب وتحويله بعذر</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .92 }}>تحويل يوم الغياب إلى «بعذر» مع السبب (ظروف صحية، أُدخل بالخطأ، مشاركة رياضية، موعد…)، أو حذف غياب رُصد خطأً، أو تحويله إلى غياب حصة. يُسجَّل كل تعديل باسمك وسببه ووقته.</div></div>
    {!canX && <div style={{ ...card, background: "#fef2f2", borderColor: "#fecaca", fontWeight: 800, color: "#991b1b" }}>🔒 التعديل لمدير المدرسة والوكيل. يمكنك الاطلاع دون تعديل.</div>}
    {canX && !isP && <div style={{ ...card, background: "#fffbeb", borderColor: "#fde68a", fontWeight: 800, color: "#92400e" }}>تستطيع تحويل الغياب «بعذر» — أما الحذف وتحويله إلى غياب حصة فلمدير المدرسة.</div>}
    {msg && <div style={{ ...card, background: "#ecfdf5", borderColor: "#a7f3d0", fontWeight: 800, color: "#065f46" }}>{msg}</div>}
    <div style={card}><b>🔎 ابحث عن الطالب</b><input value={q} onChange={e => setQ(e.target.value)} placeholder="اكتب جزءًا من اسم الطالب…" style={{ width: "100%", boxSizing: "border-box", marginTop: 8, fontFamily: "inherit", fontSize: 15, border: "1.5px solid #cbd5e1", borderRadius: 12, padding: "9px 12px" }} />
      {!S ? <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 6 }}>⏳</div> : R.length > 0 && <div style={{ display: "grid", gap: 4, marginTop: 8, maxHeight: 260, overflow: "auto" }}>{R.map(s => <button key={s.id} onClick={() => { loadSt(s); setQ(""); }} style={{ ...btn(st && st.id === s.id ? "#fef2f2" : "#f8fafc", "#0f172a", "#e2e8f0"), textAlign: "right", display: "flex", justifyContent: "space-between" }}><span>{s.name}</span><small style={{ color: "#64748b" }}>{maClassName(s.ck)}</small></button>)}</div>}</div>
    {st && <div style={card}><div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "center" }}><div><b style={{ fontSize: 17 }}>{st.name}</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>{maClassName(st.ck)}{rows ? ` • ${maAr(rows.filter(x => x.inA).length)} يوم غياب (بعذر ${maAr(rows.filter(x => x.inA && ptObj(X[x.dk]).s === "e").length)} • بدون عذر ${maAr(rows.filter(x => x.inA && ptObj(X[x.dk]).s !== "e").length)}) • ${maAr(rows.filter(x => x.pt).length)} غياب حصة` : ""}</div></div><button style={btn("#fff", "#0f172a", "#cbd5e1")} onClick={() => loadSt(st)}>⟳ تحديث</button></div>
      {!rows ? <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 8 }}>⏳ جارٍ تحميل سجل الغياب…</div> : !rows.length ? <div style={{ marginTop: 10, fontWeight: 800, color: "#15803d" }}>✅ لا يوجد غياب مسجّل لهذا الطالب.</div> :
        <div style={{ display: "grid", gap: 6, marginTop: 10 }}>{rows.map(x => { const D = maDate(x.dk); const ed = maArr(x.r.edits).filter(e => e && e.sid === st.id); return <div key={x.dk} style={{ border: `1.5px solid ${x.inA ? "#fecaca" : "#fed7aa"}`, background: x.inA ? "#fff7f7" : "#fffbeb", borderRadius: 14, padding: "9px 11px", display: "grid", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "center" }}><div><b>{maDay(D)} {maHijri(D)}</b> <small style={{ color: "#64748b", fontWeight: 700 }}>({x.dk})</small><div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>{x.inA ? (ptObj(X[x.dk]).s === "e" ? <span style={{ color: "#15803d" }}>🟢 غياب بعذر{ptObj(X[x.dk]).r ? `: ${X[x.dk].r}` : ""}</span> : "🔴 غياب يوم كامل — بدون عذر") : `🟠 غياب ${maArr(x.pt.per).length ? "الحصة " + maArr(x.pt.per).map(p => TT_ORD[p]).join("، ") : maAr(x.pt.n || 1) + " حصة"}`} • رصد: {x.r.teacher || "—"}{x.r.time ? ` ${x.r.time}` : ""}</div></div>
            {canX && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{x.inA && (ptObj(X[x.dk]).s === "e" ? <button style={btn("#fff", "#475569", "#cbd5e1")} disabled={busy} onClick={() => { if (confirm("إعادة هذا اليوم إلى «غياب بدون عذر»؟")) setExc(x, false); }}>↩️ إلغاء العذر</button> : <button style={btn("#ecfdf5", "#15803d", "#86efac")} onClick={() => { setEx(x.dk); setAct(null); setExWhy(ABF_EXC[0]); setExTxt(""); }}>✅ تحويل إلى بعذر</button>)}{isP && x.inA && <button style={btn("#fff7ed", "#c2410c", "#fdba74")} onClick={() => { setAct({ row: x, mode: "part" }); setPer([]); setWhy(ABF_WHY[1]); }}>⏱ غياب حصة فقط</button>}{isP && <button style={btn("#fef2f2", "#b91c1c", "#fca5a5")} onClick={() => { setAct({ row: x, mode: "del" }); setEx(null); setWhy(ABF_WHY[0]); }}>🗑️ حذف الغياب</button>}</div>}</div>
          {ex === x.dk && <div style={{ background: "#fff", border: "1.5px solid #86efac", borderRadius: 12, padding: 10, display: "grid", gap: 8 }}>
            <b style={{ color: "#15803d" }}>✅ تحويل الغياب إلى «بعذر» — اختر السبب</b>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{ABF_EXC.map(w => <button key={w} onClick={() => setExWhy(w)} style={btn(exWhy === w ? "#15803d" : "#fff", exWhy === w ? "#fff" : "#334155", exWhy === w ? "#15803d" : "#cbd5e1")}>{w}</button>)}</div>
            <input value={exTxt} onChange={e => setExTxt(e.target.value)} placeholder={exWhy === "أخرى" ? "اكتب السبب (مطلوب)" : "تفاصيل إضافية (اختياري)"} style={{ fontFamily: "inherit", fontSize: 14, border: `1px solid ${exWhy === "أخرى" ? "#15803d" : "#cbd5e1"}`, borderRadius: 10, padding: "7px 9px" }} />
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><button disabled={busy} onClick={() => setExc(x, true)} style={btn("#15803d", "#fff")}>{busy ? "⏳" : "✅ اعتماد الغياب بعذر"}</button><button onClick={() => setEx(null)} style={btn("#fff", "#0f172a", "#cbd5e1")}>إلغاء</button><small style={{ color: "#64748b", fontWeight: 700 }}>الغياب بعذر لا يُنقص نسبة الحضور ولا يُحتسب في الإنذار والاستدعاء، ويصل ولي الأمر إشعار.</small></div></div>}
          {ed.length > 0 && <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>📝 {ed.map(e => `${e.reason} — ${e.by} ${e.time || ""}`).join(" • ")}</div>}
          {act && act.row.dk === x.dk && <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 10, display: "grid", gap: 8 }}>
            <b style={{ color: act.mode === "del" ? "#b91c1c" : "#c2410c" }}>{act.mode === "del" ? "🗑️ حذف الغياب — اذكر السبب" : "⏱ اختر الحصة أو الحصص التي غاب عنها"}</b>
            {act.mode === "part" && <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{TT_ORD.slice(0, 7).map((o, p) => { const on = per.includes(p); return <button key={p} onClick={() => setPer(on ? per.filter(z => z !== p) : [...per, p])} style={btn(on ? "#c2410c" : "#fff", on ? "#fff" : "#334155", on ? "#c2410c" : "#cbd5e1")}>{o}</button>; })}</div>}
            <select value={why} onChange={e => setWhy(e.target.value)} style={{ fontFamily: "inherit", fontSize: 14, border: "1px solid #cbd5e1", borderRadius: 10, padding: "7px 9px" }}>{ABF_WHY.map(w => <option key={w}>{w}</option>)}</select>
            <input value={note} onChange={e => setNote(e.target.value)} placeholder="ملاحظة (اختياري)" style={{ fontFamily: "inherit", fontSize: 14, border: "1px solid #cbd5e1", borderRadius: 10, padding: "7px 9px" }} />
            <div style={{ display: "flex", gap: 6 }}><button disabled={busy} onClick={apply} style={btn(act.mode === "del" ? "#b91c1c" : "#c2410c", "#fff")}>{busy ? "⏳" : "✅ تأكيد"}</button><button onClick={() => setAct(null)} style={btn("#fff", "#0f172a", "#cbd5e1")}>إلغاء</button></div></div>}
        </div>; })}</div>}</div>}
    <div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, lineHeight: 1.8 }}>التعديل يحدّث سجل الغياب اليومي وعدّاد الغياب وتقارير الطالب وسجل الانضباط مباشرة. «الغياب بعذر» يبقى يوم غياب لكنه لا يُنقص نسبة الحضور ولا يدخل في سلم الإنذارات. «غياب الحصة» لا يُحتسب يوم غياب.</div>
  </div>;
}


const rosAddTxt = s => s && s.add ? `مضاف ${maHijri(maDate(s.add))} — يُحتسب من تاريخ إضافته` : "";

function alSvgClass(CL, mode) {
  const rows = CL.slice(0, 18), W = 680, lw = 130, top = 34, rh = mode === "both" ? 34 : 26, H = top + rows.length * rh + 12;
  const mx = Math.max(1, ...rows.map(c => Math.max(mode !== "late" ? c.abs : 0, mode !== "abs" ? c.late : 0)));
  const x0 = W - lw, span = x0 - 56; const bar = (y, v, c, tip) => { const w = Math.max(v ? 3 : 0, v / mx * span); return `<g><title>${alEsc(tip)}</title><rect x="${x0 - w}" y="${y}" width="${w}" height="11" rx="4" fill="${c}"/><text x="${x0 - w - 6}" y="${y + 10}" font-size="11.5" font-weight="800" fill="${AL_INK}" text-anchor="end">${maAr(v)}</text></g>`; };
  const ticks = [0, .25, .5, .75, 1].map(f => `<line x1="${x0 - f * span}" x2="${x0 - f * span}" y1="${top - 6}" y2="${H - 8}" stroke="${AL_GRID}"/>`).join("");
  const body = rows.map((c, i) => { const y = top + i * rh; const lv = MA_LV[c.lv]; let g = `<text x="${W - 4}" y="${y + (mode === "both" ? 17 : 11)}" font-size="12.5" font-weight="800" fill="${lv ? lv.c : AL_INK}" text-anchor="end">${alEsc(maClassName(c.ck))}</text>`;
    let yy = y + 2; if (mode !== "late") { g += bar(yy, c.abs, AL_A, `${maClassName(c.ck)}: ${c.abs} حالة غياب لـ ${c.absStu.size} طالب`); yy += 14; } if (mode !== "abs") g += bar(yy, c.late, AL_L, `${maClassName(c.ck)}: ${c.late} حالة تأخر لـ ${c.lateStu.size} طالب • ${c.mins} دقيقة`); return g; }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;display:block;font-family:inherit;direction:ltr" direction="ltr">${alLegend(mode, W - 4, 14)}${ticks}${body}</svg>`;
}

const alLevel = n => n >= 10 ? ["🔴", "مرتفع جداً", "#b42318", "#fef3f2"] : n >= 5 ? ["🟠", "مرتفع", "#b45309", "#fffbeb"] : ["🔵", "متابعة", "#1d4ed8", "#eff6ff"];

function AbsLateReportPage({ by = "الإدارة" }) {
  const [per, setPer] = useState({ kind: "month", from: maKey(new Date()), to: maKey(new Date()) });
  const [f, t] = inPeriod(per.kind, per.from, per.to);
  const [D, setD] = useState(null); const [mode, setMode] = useState("both"); const [minN, setMinN] = useState(2); const [ck, setCk] = useState(""); const [q, setQ] = useState(""); const [stu, setStu] = useState(null); const [sk, setSk] = useState("tot");
  useEffect(() => { setD(null); (async () => { const [ros, meta, att, late] = await Promise.all([maGet(MA_ROSTER), maGet(MA_META), fbRange(MA_ATT, f, t), fbRange(MA_LATE, f, t)]); setD({ ros: ptObj(ros), classes: maClasses(meta && Array.isArray(meta.counts) ? meta.counts.map(n => +n || 0) : [6, 4, 4]), att: ptObj(att), late: ptObj(late) }); })(); }, [f, t]);
  if (!D) return <div className="ma pt px-2 md:px-4 py-4" dir="rtl"><style>{MA_CSS + PT_CSS + IN_CSS}</style><div className="ma-card p-10 text-center font-bold text-gray-400" style={{ maxWidth: 1100, margin: "0 auto" }}>⏳ جاري جمع بيانات الغياب والتأخر…</div></div>;
  // ── التجميع
  const S = {}, C = {}; const nm = {};
  D.classes.forEach(c => { C[c.ck] = { ck: c.ck, lv: c.lv, n: 0, abs: 0, absStu: new Set(), late: 0, lateStu: new Set(), mins: 0, days: 0 }; maArr(D.ros[c.ck] && D.ros[c.ck].students).forEach(s => { if (s && s.id) { nm[s.id] = { name: s.name, ck: c.ck, nh: s.nh || "", add: s.add || "", mv: maArr(s.mv).length }; C[c.ck].n++; } }); });
  const gS = (id, name, ck0) => { const b = nm[id] || {}; return S[id] = S[id] || { sid: id, name: b.name || name || "—", ck: b.ck || ck0, nh: b.nh || "", add: b.add || "", mv: b.mv || 0, abs: [], late: [], mins: 0 }; };
  const gC = k => C[k] = C[k] || { ck: k, lv: +String(k)[0] - 1, n: 0, abs: 0, absStu: new Set(), late: 0, lateStu: new Set(), mins: 0, days: 0 };
  const wd = {}, dA = {}, dL = {};
  Object.entries(D.att).forEach(([dk, day]) => Object.entries(ptObj(day)).forEach(([k, r]) => { if (!r) return; const c = gC(k); c.days++; maArr(r.absent).forEach(a => { dA[dk] = (dA[dk] || 0) + 1; if (!a || !a.id) return; const s = gS(a.id, a.name, k); s.abs.push(dk); c.abs++; c.absStu.add(a.id); const w = maDate(dk).getDay(); wd[w] = wd[w] || { a: 0, l: 0 }; wd[w].a++; }); }));
  Object.entries(D.late).forEach(([dk, day]) => Object.values(ptObj(day)).forEach(r => { if (!r || !r.id) return; dL[dk] = (dL[dk] || 0) + 1; const s = gS(r.id, r.name, r.ck); const k = s.ck || r.ck; s.late.push({ dk, time: r.time, mins: +r.mins || 0, reason: r.reason || "" }); s.mins += +r.mins || 0; if (k) { const c = gC(k); c.late++; c.lateStu.add(r.id); c.mins += +r.mins || 0; } const w = maDate(dk).getDay(); wd[w] = wd[w] || { a: 0, l: 0 }; wd[w].l++; }));
  const WD0 = [["0", "الأحد"], ["1", "الاثنين"], ["2", "الثلاثاء"], ["3", "الأربعاء"], ["4", "الخميس"]];
  const val = s => mode === "abs" ? s.abs.length : mode === "late" ? s.late.length : s.abs.length + s.late.length;
  const cVal = c => mode === "abs" ? c.abs : mode === "late" ? c.late : c.abs + c.late;
  const CL = Object.values(C).filter(c => cVal(c) > 0).sort((a, b) => cVal(b) - cVal(a));
  const mxC = Math.max(1, ...CL.map(cVal));
  const all = Object.values(S).filter(s => val(s) > 0);
  const SKF = { tot: s => val(s), abs: s => s.abs.length, late: s => s.late.length, mins: s => s.mins };
  const rep = all.filter(s => val(s) >= minN && (!ck || s.ck === ck) && (!q || s.name.includes(q))).sort((a, b) => sk === "ck" ? a.ck.localeCompare(b.ck, "en", { numeric: true }) || val(b) - val(a) : sk === "name" ? a.name.localeCompare(b.name, "ar") : (SKF[sk](b) - SKF[sk](a)) || val(b) - val(a) || b.abs.length - a.abs.length);
  const days = [...new Set([...Object.keys(dA), ...Object.keys(D.att), ...Object.keys(dL)])].filter(k => !maOff(k)).sort();
  const svgC = alSvgClass(CL, mode), svgW = alSvgWeek(WD0, wd, mode), svgT = alSvgTrend(days, dA, dL, mode);
  const lvCnt = [0, 0, 0]; rep.forEach(s => { const n = val(s); lvCnt[n >= 10 ? 0 : n >= 5 ? 1 : 2]++; });
  const totA = all.reduce((a, s) => a + s.abs.length, 0), totL = all.reduce((a, s) => a + s.late.length, 0);
  const uA = all.filter(s => s.abs.length).length, uL = all.filter(s => s.late.length).length;
  const stuN = Object.values(C).reduce((a, c) => a + c.n, 0); const absRate = stuN && days.length ? Math.round(totA / (stuN * days.length) * 1000) / 10 : 0;
  const MODES = [["both", "🚫⏰ الغياب والتأخر"], ["abs", "🚫 الغياب"], ["late", "⏰ التأخر الصباحي"]];
  const mLbl = MODES.find(m => m[0] === mode)[1];
  const WD = [["0", "الأحد"], ["1", "الاثنين"], ["2", "الثلاثاء"], ["3", "الأربعاء"], ["4", "الخميس"]];
  const mxW = Math.max(1, ...WD.map(([k]) => wd[k] ? (mode === "abs" ? wd[k].a : mode === "late" ? wd[k].l : wd[k].a + wd[k].l) : 0));
  const sub = `من ${maHijri(maDate(f))}<br>إلى ${maHijri(maDate(t))}`;
  const dts = L => L.map(d => maHijri(maDate(d)).replace(/\s*هـ$/, "")).join("، ");
  const print = () => { const totLbl = mode === "both" ? "المجموع (غياب + تأخر)" : mode === "abs" ? "أيام الغياب" : "مرات التأخر";
    inOpen(`<section class="pg">${inHdr(`تقرير ${mLbl.replace(/^[^ ]+ /, "")} — الفصول والطلاب المتكررون`, sub)}
    <div class="kp"><div><b>${maAr(totA)}</b>حالة غياب<br><small>${maAr(uA)} طالب</small></div><div><b>${maAr(totL)}</b>حالة تأخر صباحي<br><small>${maAr(uL)} طالب</small></div><div><b>${maAr(absRate)}٪</b>نسبة الغياب<br><small>${maAr(days.length)} يوم دراسي</small></div><div><b>${maAr(all.filter(x => val(x) >= minN).length)}</b>طالب متكرر<br><small>${maAr(minN)} مرات فأكثر</small></div></div>
    <div class="al2"><div class="alc"><h4>🏫 الفصول الأكثر</h4>${svgC}</div><div class="alc"><h4>📅 حسب أيام الأسبوع</h4>${svgW}</div></div>
    ${svgT ? `<div class="alc"><h4>📈 الاتجاه اليومي خلال الفترة</h4>${svgT}</div>` : ""}
    <h3>🏫 ترتيب الفصول</h3><table><thead><tr><th>م</th><th>الفصل</th><th>عدد الطلاب</th><th>حالات الغياب</th><th>طلاب غائبون</th><th>حالات التأخر</th><th>طلاب متأخرون</th><th>دقائق التأخر</th></tr></thead><tbody>${CL.map((c, i) => `<tr><td>${maAr(i + 1)}</td><td><b>${maClassName(c.ck)}</b></td><td>${maAr(c.n)}</td><td>${maAr(c.abs)}</td><td>${maAr(c.absStu.size)}</td><td>${maAr(c.late)}</td><td>${maAr(c.lateStu.size)}</td><td>${maAr(c.mins)}</td></tr>`).join("") || `<tr><td colspan="8">لا يوجد</td></tr>`}</tbody></table></section>
    <section class="pg">${inHdr(`الطلاب المتكررون (${maAr(minN)} مرات فأكثر)${ck ? " — " + maClassName(ck) : ""}`, sub)}
    <div class="allg"><span>🔴 مرتفع جداً: ١٠ فأكثر (${maAr(lvCnt[0])})</span><span>🟠 مرتفع: ٥–٩ (${maAr(lvCnt[1])})</span><span>🔵 متابعة: أقل من ٥ (${maAr(lvCnt[2])})</span><span>«${totLbl}» = عدد أيام الغياب + عدد مرات التأخر</span></div>
    <table><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>أيام الغياب</th><th>مرات التأخر</th><th>دقائق التأخر</th><th>${totLbl}</th><th>المستوى</th><th>تواريخ الغياب (يوم/شهر)</th></tr></thead><tbody>${rep.map((x, i) => { const L = alLevel(val(x)); return `<tr><td>${maAr(i + 1)}</td><td class="r alnm"><b>${ptEsc(x.name)}</b></td><td class="alnm">${maClassName(x.ck).replace(" متوسط", "")}</td><td><b style="color:${AL_A}">${maAr(x.abs.length)}</b></td><td><b style="color:${AL_L}">${maAr(x.late.length)}</b></td><td>${x.mins ? maAr(x.mins) : "—"}</td><td><b>${maAr(val(x))}</b></td><td style="white-space:nowrap">${L[0]} ${L[1]}</td><td class="r" style="font-size:9px">${[...x.abs].sort().map(d => String(asmHij(maDate(d), false)).split("/").reverse().join("/")).join("، ") || "—"}</td></tr>`; }).join("") || `<tr><td colspan="9">لا يوجد طلاب متكررون</td></tr>`}</tbody></table>${inSig(by, "وكيل شؤون الطلاب")}</section>`, "تقرير الغياب والتأخر", `.al2{display:grid;grid-template-columns:1.5fr 1fr;gap:8px;margin:8px 0}.alc{border:1px solid #e2e8f0;border-radius:10px;padding:6px 8px;break-inside:avoid;margin-bottom:6px}.alc h4{margin:0 0 4px;font-size:11.5px;color:#0f172a}.kp small{font-size:9px;color:#64748b}.allg{display:block;font-size:10px;font-weight:700;margin:6px 0;color:#334155;line-height:1.9}.allg span{display:inline-block;margin-left:12px}.alnm{white-space:nowrap}tr{break-inside:avoid}`); };
  const excel = async () => { const X = await loadXLSX(); const wb = X.utils.book_new();
    X.utils.book_append_sheet(wb, X.utils.json_to_sheet(rep.map(s => ({ "الطالب": s.name, "الفصل": maClassName(s.ck), "عدد الغياب": s.abs.length, "أيام الغياب": dts([...s.abs].sort()), "عدد التأخر": s.late.length, "أيام التأخر": dts(s.late.map(x => x.dk).sort()), "دقائق التأخر": s.mins, "المجموع": val(s) }))), "الطلاب المتكررون");
    X.utils.book_append_sheet(wb, X.utils.json_to_sheet(CL.map(c => ({ "الفصل": maClassName(c.ck), "عدد الطلاب": c.n, "حالات الغياب": c.abs, "طلاب غائبون": c.absStu.size, "حالات التأخر": c.late, "طلاب متأخرون": c.lateStu.size, "دقائق التأخر": c.mins }))), "الفصول");
    X.writeFile(wb, `الغياب-والتأخر-${f}-${t}.xlsx`); };
  return (
    <div className="ma pt px-2 md:px-4 py-4" dir="rtl">
      <style>{MA_CSS + PT_CSS + IN_CSS + AL_CSS}</style>
      <div className="grid gap-4" style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="in-hero" style={{ background: "linear-gradient(135deg,#7f1d1d,#b91c1c 50%,#c2410c)" }}>
          <div style={{ position: "relative", zIndex: 1 }} className="flex items-center gap-3 flex-wrap">
            <div style={{ width: 58, height: 58, borderRadius: 18, background: "rgba(255,255,255,.16)", display: "grid", placeItems: "center", fontSize: 30 }}>🔁</div>
            <div style={{ flex: "1 1 220px", minWidth: 0 }}><div style={{ fontSize: 20, fontWeight: 900 }}>تقرير الغياب والتأخر الصباحي</div><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9 }}>الفصول الأكثر غياباً وتأخراً • الطلاب المتكررون • من {maHijri(maDate(f))} إلى {maHijri(maDate(t))}</div></div>
            <div className="flex gap-2"><button className="ma-btn" onClick={print}>🖨️ طباعة</button><button className="ma-btn grn" onClick={excel}>📊 Excel</button></div>
          </div>
        </div>
        <div className="ma-card p-3 grid gap-2"><InPer per={per} setPer={setPer} /><div className="flex gap-2 flex-wrap items-center">{MODES.map(([k, l]) => <button key={k} className={`in-chip ${mode === k ? "on" : ""}`} onClick={() => setMode(k)}>{l}</button>)}</div></div>
        <div className="pt-kpis"><div className="pt-kpi" style={{ "--c": "#b91c1c" }}><b>{maAr(totA)}</b><small>حالة غياب • {maAr(uA)} طالب</small></div><div className="pt-kpi" style={{ "--c": "#c2410c" }}><b>{maAr(totL)}</b><small>حالة تأخر صباحي • {maAr(uL)} طالب</small></div><div className="pt-kpi" style={{ "--c": "#7c3aed" }}><b>{maAr(all.filter(s => val(s) >= minN).length)}</b><small>طالب متكرر ({maAr(minN)}+)</small></div><div className="pt-kpi" style={{ "--c": "#0f766e" }}><b>{maAr(absRate)}٪</b><small>نسبة الغياب • {maAr(days.length)} يوم دراسي</small></div><div className="pt-kpi" style={{ "--c": "#334155" }}><b style={{ fontSize: 18 }}>{CL[0] ? maClassName(CL[0].ck) : "—"}</b><small>الفصل الأكثر</small></div></div>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))" }}>
          <div className="ma-card p-4"><div className="flex items-center gap-2"><b style={{ flex: 1 }}>🏫 الفصول الأكثر — {mLbl}</b>{ck && <button className="in-chip on" onClick={() => setCk("")}>✕ {maClassName(ck)}</button>}</div>
            {CL.length ? <div style={{ marginTop: 10 }} dangerouslySetInnerHTML={{ __html: svgC }} /> : <div style={{ color: "#15803d", fontWeight: 900, marginTop: 10 }}>لا يوجد غياب أو تأخر في هذه الفترة 🌟</div>}
            {CL.length > 0 && <div className="flex gap-1 flex-wrap mt-2">{CL.slice(0, 18).map(c => <button key={c.ck} className={`in-chip ${ck === c.ck ? "on" : ""}`} style={{ fontSize: 11.5, padding: "3px 9px" }} onClick={() => setCk(ck === c.ck ? "" : c.ck)}>{maClassName(c.ck).replace(" متوسط", "")}</button>)}</div>}
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b", marginTop: 6 }}>اضغط اسم الفصل لعرض طلابه المتكررين فقط • مرّر المؤشر على الشريط للتفاصيل</div></div>
          <div className="ma-card p-4"><b>📅 حسب أيام الأسبوع</b><div style={{ marginTop: 10 }} dangerouslySetInnerHTML={{ __html: svgW }} />
            {(() => { const k = WD0.map(([x, l]) => [l, (wd[x] || {}).a || 0, (wd[x] || {}).l || 0]).sort((a, b) => (b[1] + b[2]) - (a[1] + a[2]))[0]; return k && (k[1] + k[2]) > 0 ? <div style={{ fontSize: 12.5, fontWeight: 800, color: "#334155", marginTop: 6 }}>💡 أكثر الأيام غياباً وتأخراً: <b>{k[0]}</b> ({maAr(k[1])} غياب • {maAr(k[2])} تأخر)</div> : null; })()}</div>
        </div>
        {svgT && <div className="ma-card p-4"><b>📈 الاتجاه اليومي خلال الفترة</b><div style={{ marginTop: 10 }} dangerouslySetInnerHTML={{ __html: svgT }} /></div>}
        <div className="ma-card p-4">
          <div className="flex items-center gap-2 flex-wrap"><b>🔁 الطلاب المتكررون</b>{[2, 3, 5, 10].map(n => <button key={n} className={`in-chip ${minN === n ? "on" : ""}`} onClick={() => setMinN(n)}>{maAr(n)}+ مرات</button>)}<select className="ma-inp" style={{ width: 150, height: 36 }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{D.classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select><input className="ma-inp" style={{ width: 170, height: 36, marginRight: "auto" }} placeholder="🔍 بحث" value={q} onChange={e => setQ(e.target.value)} /></div>
          <div className="flex gap-2 flex-wrap mt-2" style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>{[0, 1, 2].map(x => { const L = alLevel([10, 5, 2][x]); return <span key={x} style={{ background: L[3], color: L[2], borderRadius: 99, padding: "3px 10px" }}>{L[0]} {L[1]} {["(١٠ فأكثر)", "(٥–٩)", "(أقل من ٥)"][x]}: {maAr(lvCnt[x])}</span>; })}<span style={{ padding: "3px 4px" }}>• «المجموع» = أيام الغياب + مرات التأخر</span></div>
          {!rep.length ? <div style={{ color: "#15803d", fontWeight: 900, marginTop: 12 }}>لا يوجد طلاب متكررون بهذا الشرط 🌟</div> :
            <div style={{ overflowX: "auto", marginTop: 10 }}><table className="al-tbl"><thead><tr>
              <th>م</th>{[["name", "الطالب"], ["ck", "الفصل"], ...(mode !== "late" ? [["abs", "أيام الغياب"]] : []), ...(mode !== "abs" ? [["late", "مرات التأخر"], ["mins", "دقائق التأخر"]] : []), ["tot", mode === "both" ? "المجموع" : mode === "abs" ? "الإجمالي" : "الإجمالي"]].map(([k, l]) => <th key={k} className="srt" onClick={() => setSk(k)}>{l}{sk === k ? " ▾" : ""}</th>)}<th>المستوى</th></tr></thead>
              <tbody>{rep.map((x, i) => { const L = alLevel(val(x)); return <tr key={x.sid} onClick={() => setStu(x)}>
                <td className="n">{maAr(i + 1)}</td><td className="nm">{x.name}{x.add ? <span title={rosAddTxt(x)} style={{ marginInlineStart: 6, fontSize: 10.5, fontWeight: 900, color: "#0e7490", background: "#cffafe", borderRadius: 999, padding: "1px 7px" }}>🆕 {maHijri(maDate(x.add))}</span> : null}{x.mv ? <span title="منقول — سجله معه" style={{ marginInlineStart: 4, fontSize: 10.5 }}>🔀</span> : null}</td><td style={{ color: MA_LV[+x.ck[0] - 1] ? MA_LV[+x.ck[0] - 1].c : "#0f172a", fontWeight: 800 }}>{maClassName(x.ck)}</td>
                {mode !== "late" && <td><span className="al-n" style={{ color: AL_A }}>{maAr(x.abs.length)}</span><div className="al-mini"><i style={{ width: Math.min(100, x.abs.length * 10) + "%", background: AL_A }} /></div></td>}
                {mode !== "abs" && <td><span className="al-n" style={{ color: AL_L }}>{maAr(x.late.length)}</span><div className="al-mini"><i style={{ width: Math.min(100, x.late.length * 10) + "%", background: AL_L }} /></div></td>}
                {mode !== "abs" && <td style={{ color: "#475569", fontWeight: 800 }}>{x.mins ? `${maAr(x.mins)} د` : "—"}</td>}
                <td><b style={{ fontSize: 17 }}>{maAr(val(x))}</b></td><td><span style={{ background: L[3], color: L[2], borderRadius: 99, padding: "3px 10px", fontWeight: 900, fontSize: 12, whiteSpace: "nowrap" }}>{L[0]} {L[1]}</span></td></tr>; })}</tbody></table></div>}
          <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b", marginTop: 8 }}>اضغط على أي طالب لعرض تواريخ غيابه وتأخره وإرسال تنبيه أو دعوة لولي أمره • اضغط عنوان العمود للترتيب</div>
        </div>
      </div>
      {stu && <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }} onClick={() => setStu(null)}><div className="ma-card" style={{ width: "min(600px,100%)", maxHeight: "88vh", overflow: "auto", padding: 0 }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "14px 18px", background: "linear-gradient(135deg,#b91c1c,#7f1d1d)", color: "#fff" }}><div style={{ fontSize: 18, fontWeight: 900 }}>{stu.name}</div>{stu.add ? <div style={{ fontSize: 12, fontWeight: 900, background: "rgba(255,255,255,.18)", borderRadius: 999, padding: "1px 10px", display: "inline-block", margin: "2px 0" }}>🆕 {rosAddTxt(stu)}</div> : null}<div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>{maClassName(stu.ck)} • غياب {maAr(stu.abs.length)} • تأخر {maAr(stu.late.length)}</div></div>
        <div className="p-4 grid gap-3">
          {stu.abs.length > 0 && <div><b>🚫 أيام الغياب</b><div className="flex gap-1 flex-wrap mt-2">{[...stu.abs].sort().map(d => <span key={d} className="in-fl" style={{ background: "#fee2e2", color: "#b91c1c" }}>{maDay(maDate(d))} {maHijri(maDate(d))}</span>)}</div></div>}
          {stu.late.length > 0 && <div><b>⏰ التأخر الصباحي</b><div className="grid gap-1 mt-2">{[...stu.late].sort((a, b) => a.dk.localeCompare(b.dk)).map((x, i) => <div key={i} className="in-row" style={{ padding: "6px 10px" }}><b style={{ fontSize: 12.5 }}>{maDay(maDate(x.dk))} {maHijri(maDate(x.dk))}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 800 }}>حضر {mlFmtT(x.time)} • {maAr(x.mins)} دقيقة{x.reason ? ` • ${x.reason}` : ""}</span></div>)}</div></div>}
          <AlNotify stu={stu} by={by} per={[f, t]} />
          <div className="flex justify-end"><button className="ma-btn" onClick={() => setStu(null)}>إغلاق</button></div>
        </div>
      </div></div>}
    </div>
  );
}


function AbsenceAdminPortal({ onBack }) {
  const [step, setStep] = React.useState("login"); // login | main
  const [nationalId, setNationalId] = React.useState("");
  const [adminInfo, setAdminInfo] = React.useState(null);
  const [error, setError] = React.useState("");

  const handleLogin = async () => {
    const id = nationalId.trim();
    if (!id) { setError("أدخل رقم الهوية الوطنية"); return; }
    const admins = await DB.get("school-absence-admins", []);
    const found = admins.find(a => a.nationalId === id);
    if (!found) { setError("رقم الهوية غير مسجّل أو غير مخوّل"); return; }
    setAdminInfo(found);
    setStep("main");
  };

  if (step === "login") return (
    <div dir="rtl" style={{minHeight:"100vh",background:"linear-gradient(135deg,#0d3b6e,#0d9488)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Cairo',sans-serif",padding:16}}>
      <div style={{background:"#fff",borderRadius:24,padding:32,width:"100%",maxWidth:400,boxShadow:"0 20px 60px rgba(0,0,0,.3)"}}>
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{fontSize:48,marginBottom:8}}>🎒</div>
          <h2 style={{fontWeight:900,fontSize:20,color:"#0d3b6e",margin:0}}>بوابة غياب الطلاب</h2>
          <p style={{fontSize:12,color:"#64748b",marginTop:4}}>أدخل رقم هويتك الوطنية للدخول</p>
        </div>
        <input
          value={nationalId} onChange={e=>{setNationalId(e.target.value);setError("");}}
          onKeyDown={e=>e.key==="Enter"&&handleLogin()}
          placeholder="رقم الهوية الوطنية"
          style={{width:"100%",padding:"12px 16px",borderRadius:12,border:"2px solid #e2e8f0",fontSize:16,fontFamily:"'Cairo',sans-serif",marginBottom:12,boxSizing:"border-box",textAlign:"center",letterSpacing:2}}
        />
        {error && <p style={{color:"#dc2626",fontSize:13,textAlign:"center",marginBottom:8,fontWeight:700}}>{error}</p>}
        <button onClick={handleLogin}
          style={{width:"100%",padding:"13px",borderRadius:12,background:"linear-gradient(135deg,#0d3b6e,#0d9488)",color:"#fff",fontWeight:900,fontSize:15,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
          دخول
        </button>
        <button onClick={onBack}
          style={{width:"100%",padding:"10px",borderRadius:12,background:"#f1f5f9",color:"#64748b",fontWeight:700,fontSize:13,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif",marginTop:8}}>
          ← رجوع
        </button>
      </div>
    </div>
  );

  return (
    <div dir="rtl" style={{minHeight:"100vh",background:"#f8fafd",fontFamily:"'Cairo',sans-serif"}}>
      {/* رأس الصفحة */}
      <div style={{background:"linear-gradient(135deg,#0d3b6e,#0d9488)",color:"#fff",padding:"16px 20px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div>
          <div style={{fontWeight:900,fontSize:16}}>🎒 غياب الطلاب</div>
          <div style={{fontSize:12,opacity:.8}}>مرحباً {adminInfo.name}</div>
        </div>
        <button onClick={()=>{setStep("login");setNationalId("");setAdminInfo(null);}}
          style={{background:"rgba(255,255,255,.2)",border:"none",color:"#fff",borderRadius:10,padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
          خروج
        </button>
      </div>
      {/* صفحة الغياب */}
      <StudentAbsencePage adminMode={true} />
    </div>
  );
}


function AbsenceStatsPage({ teachers, attendance, week, weekArchive }) {
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [viewMode, setViewMode] = useState("overview"); // overview | teacher

  // دمج كل الأسابيع (الحالي + المؤرشفة)
  const allWeeks = [
    { id: "current", week, attendance, label: weekLabel(week) + " (الحالي)" },
    ...(weekArchive || []).map(w => ({ id: w.id, week: w.week, attendance: w.attendance, label: weekLabel(w.week) }))
  ];

  // حساب إحصائيات كل معلم عبر كل الأسابيع
  const teacherStats = teachers.map((name, ti) => {
    let totalDays = 0, absent = 0, lateMorn = 0, latePeriod = 0, lateMins = 0;
    const weeklyData = [];

    allWeeks.forEach(({ week: w, attendance: att, label }) => {
      let wAbsent=0, wLateMorn=0, wLatePeriod=0, wPresent=0, wMins=0;
      w.days.forEach((day, di) => {
        const r = att[ti]?.[di] || {};
        const st = r.status || "حاضر";
        totalDays++;
        if (st === "غائب") { absent++; wAbsent++; }
        else if (st === "متأخر") {
          const mins = parseInt(r.lateMinutes) || 0;
          lateMins += mins; wMins += mins;
          if (r.lateType === "حصص") { latePeriod++; wLatePeriod++; }
          else { lateMorn++; wLateMorn++; }
        } else { wPresent++; }
      });
      weeklyData.push({ label, absent: wAbsent, late: wLateMorn+wLatePeriod, present: wPresent, days: w.days.length });
    });

    const present = totalDays - absent - lateMorn - latePeriod;
    const rate = totalDays > 0 ? Math.round((present / totalDays) * 100) : 100;
    return { name, totalDays, absent, lateMorn, latePeriod, lateMins, present, rate, weeklyData };
  }).sort((a,b) => a.rate - b.rate);

  const totalAbsences = teacherStats.reduce((s,t)=>s+t.absent,0);
  const totalLate = teacherStats.reduce((s,t)=>s+t.lateMorn+t.latePeriod,0);
  const avgRate = teacherStats.length > 0 ? Math.round(teacherStats.reduce((s,t)=>s+t.rate,0)/teacherStats.length) : 100;
  const topPerformers = [...teacherStats].sort((a,b)=>b.rate-a.rate).slice(0,3);
  const atRisk = teacherStats.filter(t=>t.absent>=3||t.rate<80);

  const st = selectedTeacher ? teacherStats.find(t=>t.name===selectedTeacher) : null;

  return (
    <div dir="rtl">
      {/* رأس الصفحة */}
      <div className="rounded-b-2xl overflow-hidden mb-6 shadow-xl" style={{background:"linear-gradient(135deg,#1e3a5f,#dc2626)"}}>
        <div className="p-6 text-white">
          <h2 className="text-2xl font-black mb-1">📊 التحليل الإحصائي للأداء</h2>
          <p className="opacity-80 text-sm">تحليل شامل لحضور وغياب المعلمين — {allWeeks.length} أسبوع مسجل</p>
          <div className="grid grid-cols-4 gap-3 mt-4">
            {[
              {label:"نسبة الحضور الكلية", value:avgRate+"%", icon:"✅", color:"#22c55e"},
              {label:"إجمالي الغياب", value:totalAbsences, icon:"❌", color:"#ef4444"},
              {label:"إجمالي التأخر", value:totalLate, icon:"⚠️", color:"#f59e0b"},
              {label:"في خطر", value:atRisk.length, icon:"🔴", color:"#f97316"},
            ].map(s=>(
              <div key={s.label} className="bg-white bg-opacity-10 rounded-2xl p-3 text-center">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-xl font-black" style={{color:s.color}}>{s.value}</div>
                <div className="text-xs opacity-70 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* تبويب العرض */}
      <div className="flex gap-2 mb-6">
        {[{id:"overview",label:"نظرة عامة",icon:"📈"},{id:"teacher",label:"تحليل لكل معلم",icon:"👨‍🏫"}].map(t=>(
          <button key={t.id} onClick={()=>setViewMode(t.id)}
            className={`px-4 py-2.5 rounded-xl text-sm font-black transition-all ${viewMode===t.id?"bg-blue-600 text-white shadow-lg":"bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"}`}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* ===== نظرة عامة ===== */}
      {viewMode === "overview" && (
        <div className="space-y-6">
          {/* المعلمون في خطر */}
          {atRisk.length > 0 && (
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5">
              <h3 className="font-black text-red-800 mb-3 flex items-center gap-2">🔴 تنبيه — معلمون يحتاجون متابعة ({atRisk.length})</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {atRisk.map(t=>(
                  <div key={t.name} className="bg-white rounded-xl px-4 py-3 flex items-center justify-between border border-red-100">
                    <span className="font-bold text-gray-800 text-sm">{t.name}</span>
                    <div className="flex gap-2 text-xs">
                      {t.absent>0&&<span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">{t.absent} غياب</span>}
                      {(t.lateMorn+t.latePeriod)>0&&<span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-bold">{t.lateMorn+t.latePeriod} تأخر</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* نجوم الأسبوع */}
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
            <h3 className="font-black text-green-800 mb-3">🏆 الأكثر التزاماً</h3>
            <div className="flex gap-3 flex-wrap">
              {topPerformers.map((t,i)=>(
                <div key={t.name} className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-green-100">
                  <span className="text-xl">{i===0?"🥇":i===1?"🥈":"🥉"}</span>
                  <div><div className="font-black text-gray-800 text-sm">{t.name}</div>
                    <div className="text-xs text-green-700 font-bold">{t.rate}% حضور</div></div>
                </div>
              ))}
            </div>
          </div>

          {/* الرسم البياني الرئيسي */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-black text-gray-800 mb-4">📊 نسبة الحضور لكل معلم</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {teacherStats.map(t=>{
                const rateColor = t.rate>=95?"#22c55e":t.rate>=85?"#84cc16":t.rate>=75?"#f59e0b":"#ef4444";
                const bgColor = t.rate>=95?"#dcfce7":t.rate>=85?"#ecfccb":t.rate>=75?"#fef3c7":"#fee2e2";
                return (
                  <div key={t.name} className="cursor-pointer hover:scale-[1.01] transition-transform"
                    onClick={()=>{setSelectedTeacher(t.name);setViewMode("teacher");}}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-gray-700 truncate max-w-[55%]">{t.name}</span>
                      <div className="flex items-center gap-2 text-xs">
                        {t.absent>0&&<span className="text-red-600 font-bold">{t.absent}❌</span>}
                        {(t.lateMorn+t.latePeriod)>0&&<span className="text-amber-600 font-bold">{t.lateMorn+t.latePeriod}⚠️</span>}
                        <span className="font-black px-2 py-0.5 rounded-full text-xs" style={{background:bgColor,color:rateColor}}>{t.rate}%</span>
                      </div>
                    </div>
                    <div className="h-3 rounded-full" style={{background:"#f3f4f6"}}>
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{width:t.rate+"%", background:`linear-gradient(to left, ${rateColor}, ${rateColor}88)`}}/>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-4 mt-4 text-xs text-gray-500 flex-wrap">
              {[{c:"#22c55e",l:"ممتاز ≥95%"},{c:"#84cc16",l:"جيد ≥85%"},{c:"#f59e0b",l:"متوسط ≥75%"},{c:"#ef4444",l:"ضعيف <75%"}].map(x=>(
                <span key={x.l} className="flex items-center gap-1"><span className="w-3 h-3 rounded-full" style={{background:x.c}}></span>{x.l}</span>
              ))}
            </div>
          </div>

          {/* جدول تفصيلي */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-black text-gray-800">📋 جدول تفاصيل المعلمين</h3>
              <span className="text-xs text-gray-400">{allWeeks.length} أسبوع</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-right text-xs font-black text-gray-500">المعلم</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-red-600">غياب</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-amber-600">تأخر ص</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-orange-600">تأخر ح</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-gray-500">دقائق</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-green-600">الحضور</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-blue-600">النسبة</th>
                  </tr>
                </thead>
                <tbody>
                  {[...teacherStats].sort((a,b)=>b.absent-a.absent).map((t,i)=>{
                    const rateColor=t.rate>=95?"bg-green-100 text-green-700":t.rate>=85?"bg-lime-100 text-lime-700":t.rate>=75?"bg-amber-100 text-amber-700":"bg-red-100 text-red-700";
                    return (
                      <tr key={t.name} className={(i%2===0?"":"bg-gray-50")+" hover:bg-blue-50 cursor-pointer"}
                        onClick={()=>{setSelectedTeacher(t.name);setViewMode("teacher");}}>
                        <td className="px-4 py-3 font-bold text-gray-800 text-sm">{t.name}</td>
                        <td className="px-3 py-3 text-center font-black text-red-600">{t.absent||"—"}</td>
                        <td className="px-3 py-3 text-center font-black text-amber-600">{t.lateMorn||"—"}</td>
                        <td className="px-3 py-3 text-center font-black text-orange-600">{t.latePeriod||"—"}</td>
                        <td className="px-3 py-3 text-center text-gray-500 text-xs">{t.lateMins>0?t.lateMins+"د":"—"}</td>
                        <td className="px-3 py-3 text-center font-black text-green-600">{t.present}</td>
                        <td className="px-3 py-3 text-center">
                          <span className={"text-xs font-black px-2 py-1 rounded-full "+rateColor}>{t.rate}%</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===== تحليل معلم محدد ===== */}
      {viewMode === "teacher" && (
        <div className="space-y-5">
          {/* اختيار معلم */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <label className="text-xs font-bold text-gray-500 mb-2 block">اختر معلماً للتحليل التفصيلي</label>
            <div className="flex gap-2 flex-wrap">
              <select value={selectedTeacher||""} onChange={e=>setSelectedTeacher(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm"
                style={{fontFamily:"inherit"}}>
                <option value="">— اختر معلماً —</option>
                {teachers.map(t=><option key={t} value={t}>{t}</option>)}
              </select>
              <button onClick={()=>setViewMode("overview")}
                className="px-4 py-2 rounded-xl bg-gray-100 text-gray-600 text-sm font-bold hover:bg-gray-200">
                ← العودة
              </button>
            </div>
          </div>

          {st && (
            <>
              {/* بطاقة ملخص المعلم */}
              <div className="rounded-2xl overflow-hidden shadow-xl" style={{background:"linear-gradient(135deg,#1e3a5f,#2563eb)"}}>
                <div className="p-5 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-2xl font-black">
                      {st.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-black">{st.name}</h3>
                      <p className="opacity-70 text-sm">{st.totalDays} يوم مسجل — {allWeeks.length} أسبوع</p>
                    </div>
                    <div className="mr-auto text-center">
                      <div className="text-4xl font-black" style={{color:st.rate>=95?"#86efac":st.rate>=80?"#fde68a":"#fca5a5"}}>{st.rate}%</div>
                      <div className="text-xs opacity-70">نسبة الحضور</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      {label:"أيام الحضور",value:st.present,color:"#86efac"},
                      {label:"الغياب",value:st.absent,color:"#fca5a5"},
                      {label:"تأخر صباحي",value:st.lateMorn,color:"#fde68a"},
                      {label:"تأخر حصص",value:st.latePeriod,color:"#fb923c"},
                    ].map(s=>(
                      <div key={s.label} className="bg-white bg-opacity-10 rounded-xl p-3 text-center">
                        <div className="text-xl font-black" style={{color:s.color}}>{s.value}</div>
                        <div className="text-xs opacity-70 mt-0.5">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* شريط الحضور المرئي */}
                <div className="h-3 flex">
                  <div style={{width:st.totalDays?(st.present/st.totalDays*100)+"%":"0%",background:"#22c55e"}}/>
                  <div style={{width:st.totalDays?((st.lateMorn+st.latePeriod)/st.totalDays*100)+"%":"0%",background:"#f59e0b"}}/>
                  <div style={{width:st.totalDays?(st.absent/st.totalDays*100)+"%":"0%",background:"#ef4444"}}/>
                </div>
              </div>

              {/* مخطط الأسابيع */}
              {st.weeklyData.length > 1 && (
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-black text-gray-800 mb-4">📅 الأداء الأسبوعي</h3>
                  <div className="space-y-3">
                    {st.weeklyData.map((w,i)=>{
                      const rate = w.days>0?Math.round((w.present/w.days)*100):100;
                      const color = rate>=100?"#22c55e":rate>=80?"#84cc16":rate>=60?"#f59e0b":"#ef4444";
                      return (
                        <div key={i}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-gray-600 font-bold truncate max-w-[65%]">{w.label}</span>
                            <div className="flex gap-1 text-xs">
                              {w.absent>0&&<span className="bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold">{w.absent}❌</span>}
                              {w.late>0&&<span className="bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded font-bold">{w.late}⚠️</span>}
                              <span className="font-black" style={{color}}>{rate}%</span>
                            </div>
                          </div>
                          <div className="h-2.5 rounded-full" style={{background:"#f3f4f6"}}>
                            <div className="h-full rounded-full transition-all" style={{width:rate+"%",background:color}}/>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* دقائق التأخر */}
              {st.lateMins > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                  <h3 className="font-black text-amber-800 mb-2">⏱️ إجمالي دقائق التأخر</h3>
                  <div className="text-3xl font-black text-amber-700">{st.lateMins} <span className="text-base font-bold">دقيقة</span></div>
                  <div className="text-xs text-amber-600 mt-1">= {Math.floor(st.lateMins/60)} ساعة و {st.lateMins%60} دقيقة</div>
                </div>
              )}
            </>
          )}

          {!st && selectedTeacher === null && (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
              <div className="text-4xl mb-2">👨‍🏫</div>
              <p className="font-black text-gray-600">اختر معلماً من القائمة أعلاه لعرض تحليله التفصيلي</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}


function StatCard({ icon, label, value, color }) {
  return (
    <div className={`rounded-2xl p-4 ${color} shadow-sm flex items-center gap-4 transition-transform hover:scale-105`}>
      <div className="text-3xl">{icon}</div>
      <div><div className="text-2xl font-black">{value}</div><div className="text-sm opacity-80 font-medium">{label}</div></div>
    </div>
  );
}

function ActivitiesPage({ activities, setActivities, saveActivities }) {
  const [studio, setStudio] = useState(null);
  const [f, setF] = useState("الكل");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editAct, setEditAct] = useState(null);
  const emptyAct = { title:"", description:"", type:"ثقافي", status:"قادم", date:"", responsible:"", image:"🎯" };
  const [newAct, setNewAct] = useState(emptyAct);

  const types = ["الكل", "ديني", "رياضي", "علمي", "ثقافي", "ترفيهي"];
  const tc = { "ديني":"green", "رياضي":"blue", "علمي":"purple", "ثقافي":"amber", "ترفيهي":"teal" };
  const sc = { "قادم":"bg-blue-100 text-blue-700", "جاري":"bg-green-100 text-green-700", "مكتمل":"bg-gray-100 text-gray-600" };
  const icons = ["🎯","📚","⚽","🔬","🎨","🎵","🏆","🌍","💡","🤝","🎉","🏫","🌱","🦁","🎭","🖥️","📖","🏅","🌟","🎤"];
  const filtered = f === "الكل" ? activities : activities.filter(a => a.type === f);

  const add = () => {
    if (!newAct.title) return;
    const u = [{ ...newAct, id: Date.now() }, ...activities];
    setActivities(u); actAfter(saveActivities(u), "✅ تم حفظ النشاط على الخادم"); setNewAct(emptyAct); setShowForm(false);
  };
  const del = (id) => { if (!window.confirm("حذف هذا النشاط؟")) return; const u = activities.filter(a => a.id !== id); setActivities(u); actAfter(saveActivities(u), "🗑️ تم الحذف"); };
  const [actMsg, setActMsg] = useState("");
  const actAfter = (p, okMsg) => { setActMsg("⏳ جاري الحفظ على الخادم…"); Promise.resolve(p).then(ok => { if (ok === "big") { setActMsg(""); alert("⚠️ حجم الصور كبير جداً — صغّر الصور أو قلّل عددها ثم احفظ مرة أخرى"); } else if (ok === false) { setActMsg(""); alert("⚠️ حُفظ على هذا الجهاز لكن تعذّر رفعه للخادم الآن (الاتصال ضعيف) — سيُعاد رفعه تلقائياً عند تحسن الاتصال. لا تحذف بيانات المتصفح."); } else { setActMsg(okMsg); setTimeout(() => setActMsg(""), 3000); } }); };
  const startEdit = (act) => { setEditId(act.id); setEditAct({ ...act }); };
  const saveEdit = () => {
    const u = activities.map(a => a.id === editId ? { ...editAct } : a);
    setActivities(u); actAfter(saveActivities(u), "✅ تم حفظ التعديل على الخادم"); setEditId(null); setEditAct(null);
  };

  const printAct = (act) => {
    const statusColor = act.status === "قادم" ? "#2563eb" : act.status === "جاري" ? "#16a34a" : "#6b7280";
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>${act.title}</title>
    <style>
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Noto Sans Arabic',Arial,sans-serif;direction:rtl;background:#fff;color:#111;padding:32px}
      .header{text-align:center;margin-bottom:24px;padding-bottom:14px;border-bottom:3px solid #0d9488}
      .school{font-size:13px;color:#555;margin-bottom:4px}
      .icon{font-size:48px;margin:8px 0}
      .title{font-size:22px;font-weight:900;color:#0d9488;margin-bottom:8px}
      .meta{display:flex;gap:16px;justify-content:center;font-size:12px;color:#555;flex-wrap:wrap;margin-top:8px}
      .badge{border-radius:20px;padding:2px 12px;font-weight:700;background:${statusColor}22;color:${statusColor}}
      .body{font-size:15px;line-height:2;color:#222;margin-top:20px;padding:16px;border-radius:8px;border:1px solid #eee;background:#f9fafb}
      .footer{text-align:center;margin-top:28px;font-size:10px;color:#aaa;border-top:1px solid #eee;padding-top:12px}
      @media print{@page{size:A4;margin:2cm}body{padding:0}}
    </style></head><body>
    <div class="header">
      <div class="school">${SP.name}</div>
      <div class="icon">${act.image||"🎯"}</div>
      <div class="title">${act.title}</div>
      <div class="meta">
        <span class="badge">${act.status}</span>
        <span>📅 ${act.date||"—"}</span>
        <span>👤 ${act.responsible||"—"}</span>
        <span>🏷️ ${act.type}</span>
      </div>
    </div>
    <div class="body">${act.description||"لا يوجد وصف"}</div>
    <div class="footer">${SP.name} — ${new Date().toLocaleDateString('ar-SA')}</div>
    <script>window.onload=()=>window.print()</script>
    </body></html>`);
  };

  const ActForm = ({ data, setData, onSave, onCancel, saveLabel }) => (
    <div className="bg-white rounded-2xl p-5 border border-teal-200 shadow-sm space-y-4">
      {/* الأيقونة */}
      <div>
        <label className="text-xs font-bold text-gray-500 mb-2 block">اختر أيقونة النشاط</label>
        <div className="flex gap-2 flex-wrap">
          {icons.map(ic => (
            <button key={ic} onClick={() => setData(p=>({...p, image:ic}))}
              className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center border-2 transition-all ${data.image===ic?"border-teal-500 bg-teal-50":"border-gray-200 hover:border-teal-300"}`}>
              {ic}
            </button>
          ))}
        </div>
      </div>
      {/* العنوان */}
      <div>
        <label className={cx.label}>عنوان النشاط *</label>
        <input value={data.title} onChange={e => setData(p=>({...p, title:e.target.value}))}
          className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm" placeholder="اسم النشاط" />
      </div>
      {/* الوصف — محرر غني */}
      <div>
        <label className={cx.label}>الوصف (يدعم الألوان وأحجام الخط)</label>
        <RichEditor value={data.description} onChange={v => setData(p=>({...p, description:v}))} />
      </div>
      {/* الحقول الأخرى */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className={cx.label}>النوع</label>
          <select value={data.type} onChange={e => setData(p=>({...p, type:e.target.value}))}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white">
            {types.filter(t=>t!=="الكل").map(t=><option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className={cx.label}>الحالة</label>
          <select value={data.status} onChange={e => setData(p=>({...p, status:e.target.value}))}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white">
            <option>قادم</option><option>جاري</option><option>مكتمل</option>
          </select>
        </div>
        <div>
          <label className={cx.label}>التاريخ</label>
          <input value={data.date} onChange={e => setData(p=>({...p, date:e.target.value}))}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm" placeholder="مثال: ١٤٤٧/٨/١" />
        </div>
        <div>
          <label className={cx.label}>المسؤول</label>
          <input value={data.responsible} onChange={e => setData(p=>({...p, responsible:e.target.value}))}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm" placeholder="اسم المسؤول" />
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={onSave} disabled={!data.title}
          className="bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white font-bold px-6 py-2.5 rounded-xl text-sm">
          {saveLabel}
        </button>
        <button onClick={onCancel} className="border border-gray-200 text-gray-500 font-bold px-4 py-2.5 rounded-xl text-sm">إلغاء</button>
      </div>
    </div>
  );

  if (studio) return <PosterStudio init={studio} onClose={() => setStudio(null)} />;
  const actStudio = act => setStudio({ kind: "rep", title: act.title, date: act.date || "", by: act.responsible || "", type: act.type || "", body: psTxt(act.description), imgs: psImgs(act.description), ref: "act-" + act.id, theme: "emerald" });
  return (
    <div dir="rtl" style={{ maxWidth: 1100, margin: "0 auto", width: "100%" }}>
      <button type="button" onClick={() => { window.location.hash = "healthplan"; }} style={{ width: "100%", border: "none", cursor: "pointer", fontFamily: "inherit", textAlign: "right", borderRadius: 18, padding: "14px 18px", marginBottom: 16, color: "#fff", background: "linear-gradient(120deg,#1d7a93,#2490ab 55%,#3aa7c1)", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 10px 24px -14px rgba(29,122,147,.8)" }}>
        <span style={{ fontSize: 34 }}>🩺</span><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 17 }}>الخطة المشتركة للبرامج الصحية المدرسية 1448هـ</b><small style={{ fontWeight: 700, opacity: .9 }}>البرامج بآلية تنفيذها ودور الموجه الصحي والشواهد — توثيق بالصور والاستمارات وطباعة تقرير التنفيذ</small></span><span style={{ background: "#fff", color: "#1d7a93", borderRadius: 999, padding: "6px 14px", fontWeight: 900, fontSize: 13 }}>فتح ←</span></button>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h2 className="text-2xl font-black text-teal-900">الأنشطة المدرسية</h2>
        <button onClick={() => setStudio({ kind: "rep", theme: "emerald" })} style={{ background: "linear-gradient(135deg,#0b3d36,#d4a017)", color: "#fff", border: "none", borderRadius: 12, padding: "10px 16px", fontWeight: 900, fontSize: 13.5, cursor: "pointer", fontFamily: "'Cairo',sans-serif" }}>🎨 تقرير نشاط بالصور</button>
        {actMsg && <span style={{ fontSize: 13, fontWeight: 800, color: "#0f766e", background: "#f0fdfa", border: "1px solid #99f6e4", borderRadius: 999, padding: "4px 12px" }}>{actMsg}</span>}
        <button onClick={() => { setShowForm(!showForm); setEditId(null); }}
          className="bg-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-700">
          {showForm ? "✕ إلغاء" : "+ نشاط جديد"}
        </button>
      </div>

      {showForm && (
        <div className="mb-6">
          <h3 className="font-bold text-teal-800 mb-3">إضافة نشاط جديد</h3>
          {ActForm({ data: newAct, setData: setNewAct, onSave: add, onCancel: () => setShowForm(false), saveLabel: "✅ إضافة النشاط" })}
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard icon="📅" label="قادمة" value={activities.filter(a=>a.status==="قادم").length} color="bg-blue-50" />
        <StatCard icon="🔄" label="جارية" value={activities.filter(a=>a.status==="جاري").length} color="bg-green-50" />
        <StatCard icon="✅" label="مكتملة" value={activities.filter(a=>a.status==="مكتمل").length} color="bg-gray-50" />
      </div>

      <div className="flex gap-2 mb-5 overflow-x-auto pb-2">
        {types.map(type => (
          <button key={type} onClick={() => setF(type)}
            className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap ${f===type?"bg-teal-600 text-white":"bg-white text-gray-600 border border-gray-200"}`}>{type}</button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map(act => (
          <div key={act.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
            {editId === act.id ? (
              <div className="p-4">
                <div className="text-sm font-black text-teal-700 mb-3">✏️ تعديل النشاط</div>
                {ActForm({ data: editAct, setData: setEditAct, onSave: saveEdit, onCancel: () => { setEditId(null); setEditAct(null); }, saveLabel: "💾 حفظ التعديلات" })}
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-l from-teal-500 to-emerald-600 p-6 text-center relative">
                  <span className="text-5xl">{act.image}</span>
                  <div className="absolute top-2 left-2 flex gap-1">
                    <button onClick={() => printAct(act)} className="bg-white bg-opacity-20 hover:bg-opacity-40 text-white text-xs px-2 py-1 rounded-lg font-bold">🖨️</button>
                    <button onClick={() => actStudio(act)} title="تقرير نشاط بالصور" className="bg-white bg-opacity-20 hover:bg-opacity-40 text-white text-xs px-2 py-1 rounded-lg font-bold">🎨 تقرير</button>
                    <button onClick={() => startEdit(act)} className="bg-white bg-opacity-20 hover:bg-opacity-40 text-white text-xs px-2 py-1 rounded-lg font-bold">✏️</button>
                    <button onClick={() => del(act.id)} className="bg-red-500 bg-opacity-80 hover:bg-opacity-100 text-white text-xs px-2 py-1 rounded-lg font-bold">🗑️</button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-gray-900">{act.title}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${sc[act.status]}`}>{act.status}</span>
                  </div>
                  <div className="text-gray-500 text-sm mb-3 leading-relaxed annhtml" style={{ display: "flow-root" }} dangerouslySetInnerHTML={{ __html: annFit(act.description || "") }}></div>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>📅 {act.date}</span><span>👤 {act.responsible}</span>
                  </div>
                  <div className="mt-2"><Badge color={tc[act.type]}>{act.type}</Badge></div>
                  <PublicComments itemKey={`act-${act.id}`} itemTitle={act.title} />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}


const AOPS_CSS = `.ops-st{position:fixed;z-index:9780;left:16px;bottom:112px;width:min(380px,calc(100vw - 32px));display:grid;gap:8px;font-family:'Cairo',Tahoma,sans-serif}
.ops-c{border-radius:20px;color:#fff;padding:12px 14px;box-shadow:0 22px 44px -22px rgba(15,23,42,.85);animation:cvwIn .4s cubic-bezier(.2,1.3,.4,1)}
.ops-c.r{background:linear-gradient(135deg,#7f1d1d,#b91c1c 55%,#dc2626)}.ops-c.a{background:linear-gradient(135deg,#78350f,#b45309 55%,#d97706)}
.ops-c h4{margin:0;font-size:14.5px;font-weight:900;display:flex;align-items:center;gap:6px}.ops-c p{margin:4px 0 0;font-size:12.5px;font-weight:800;opacity:.95;line-height:1.8}
.ops-c .b{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.ops-c button{font-family:inherit;cursor:pointer;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;border-radius:12px;padding:5px 12px;font-weight:900;font-size:12.5px}
.ops-c button.go{background:#fff;color:#7f1d1d;border-color:#fff}.ops-c.a button.go{color:#78350f}
.ops-min{position:fixed;z-index:9780;left:16px;bottom:112px;border:none;border-radius:999px;padding:8px 14px;color:#fff;font-family:'Cairo',Tahoma,sans-serif;font-weight:900;font-size:13px;cursor:pointer;background:linear-gradient(135deg,#b91c1c,#d97706);box-shadow:0 14px 28px -14px rgba(127,29,29,.8)}
@media print{.ops-st,.ops-min{display:none}}`;

async function opsDutyPending(D, dk, nowM) {
  const [sig, att] = await Promise.all([maGet(`${DU_SIG}/${dk}`), maGet(`${DU_AT}/${dk}`)]); const G = ptObj(sig), A = ptObj(att); const out = [];
  duDue(D, dk).forEach(s => { const f = mlToMin(s.f); if (f == null || nowM < f + 5) return; maArr(s.tn).forEach(n => { const k = `${s.id}_${asmK(n)}`; if (G[k] || duSigOf(G, s, n)) return; const a = A[k]; if (a && duAst(a.st)) return; out.push({ s, n }); }); });
  return out; }

function AdmOpsWatcher({ navigate }) {
  const [X, setX] = useState(null); const [min, setMin] = useState(false); const [hid, setHid] = useState({}); const seen = useRef({ sb: -1 }); const hdRef = useRef({ at: 0, L: [] });
  const load = async () => { try { const now = new Date(); const dk = maKey(now); if (maOff(dk)) { setX(null); return; } const nowM = now.getHours() * 60 + now.getMinutes();
    const [tt, ab, lg, D] = await Promise.all([maGet(TT_NODE), maGet(`${TT_ABS}/${dk}`), maGet(`${TT_LOG}/${dk}`), duLoad()]); const T = ttFresh(tt); const di = ttDayIdx(T, now);
    const absO = ptObj(ab); const absList = Object.values(absO).filter(x => x && x.ti != null).sort((a, b) => (a.o || 0) - (b.o || 0)).map(x => +x.ti);
    const plan = di >= 0 ? sttPlan(T, di, absList, ptObj(lg), ttAbsRng(absO), (await sttWkLoad(T, dk))) : {}; const pend = Object.values(plan).filter(x => !x.done);
    if (Date.now() - hdRef.current.at > 600000) { try { const [h, nm] = await Promise.all([maGet(HD_NODE), maGet(HD_T)]); const N = ptObj(nm); const L = []; Object.entries(ptObj(h)).forEach(([hk, r]) => { const rec = ptObj(r)[dk]; if (rec && rec.ph !== "m" && /غياب/.test(String(rec.st || "")) && !/استئذان/.test(String(rec.st || ""))) L.push(ptObj(N[hk]).n || ""); }); hdRef.current = { at: Date.now(), L: L.filter(Boolean) }; } catch {} }
    const hdMiss = hdRef.current.L.filter(n => { const i = sttFindMe(T, n); return i >= 0 && !absList.includes(i); });
    const du = await opsDutyPending(D, dk, nowM);
    setX({ dk, abs: absList.map(i => ttClean(T.T[i])), pend: pend.length, pendP: [...new Set(pend.map(x => x.p))].sort((a, b) => a - b), hdMiss, du }); } catch {} };
  useEffect(() => { load(); const t = setInterval(load, 120000); return () => clearInterval(t); }, []);
  useEffect(() => { if (!X) return; const sb = X.pend + X.hdMiss.length; if (sb > 0 && sb > seen.current.sb) { cvChime(2); setMin(false); try { if ("Notification" in window && Notification.permission === "granted") new Notification("🛡️ مطلوب توزيع احتياط", { body: `${X.pend ? `${maAr(X.pend)} حصة بلا احتياط` : ""}${X.hdMiss.length ? ` • غياب: ${X.hdMiss.join("، ")}` : ""}`, tag: "ops-sb" }); } catch {} } seen.current.sb = sb; }, [X]);
  if (!X) return null; const sbOn = (X.pend > 0 || X.hdMiss.length > 0) && !hid.sb; const duOn = X.du.length > 0 && !hid.du; if (!sbOn && !duOn) return null;
  if (min) return <button className="ops-min" dir="rtl" onClick={() => setMin(false)}><style>{CV_ALERT_CSS + CVW_CSS + AOPS_CSS}</style>🚨 {sbOn ? `احتياط ${maAr(X.pend + X.hdMiss.length)}` : ""}{sbOn && duOn ? " • " : ""}{duOn ? `توقيع ${maAr(X.du.length)}` : ""}</button>;
  const names = [...new Set(X.du.map(x => x.n))];
  return <div className="ops-st" dir="rtl" role="status"><style>{CV_ALERT_CSS + CVW_CSS + AOPS_CSS}</style>
    {sbOn && <div className="ops-c r"><h4>🛡️ مطلوب احتياط للغائبين</h4>
      {X.hdMiss.length > 0 && <p>🚫 سُجّل غياب في الحضور ولم يُضف للغائبين في الجدول: <b>{X.hdMiss.join("، ")}</b></p>}
      {X.pend > 0 && <p>⏳ {maAr(X.pend)} {X.pend >= 3 && X.pend <= 10 ? "حصص" : "حصة"} بلا احتياط معتمد (الحصص: {X.pendP.map(p => TT_ORD[p]).join("، ")}) • الغائبون: {X.abs.join("، ")}</p>}
      <div className="b"><button className="go" onClick={() => navigate("periodfollow")}>🗓️ توزيع الاحتياط وتعديله</button><button onClick={() => setMin(true)}>➖ تصغير</button><button onClick={() => setHid(h => ({ ...h, sb: 1 }))}>✕</button></div></div>}
    {duOn && <div className="ops-c a"><h4>✍️ لم يوقّعوا على الإشراف/المناوبة اليوم ({maAr(names.length)})</h4>
      <p>{X.du.slice(0, 6).map(x => `${String(x.n).split(" ").slice(0, 2).join(" ")} — ${(DU_TY[x.s.ty] || DU_TY.oth).l}`).join(" • ")}{X.du.length > 6 ? " …" : ""}</p>
      <div className="b"><button className="go" onClick={() => navigate("duty")}>🛡️ فتح الإشراف والمناوبة</button><button onClick={() => setMin(true)}>➖ تصغير</button><button onClick={() => setHid(h => ({ ...h, du: 1 }))}>✕</button></div></div>}
  </div>;
}


const atGuessRole = t => { t = String(t || ""); return /موجه|مرشد|توجيه/.test(t) ? "gc" : /تعليم/.test(t) ? "ea" : /مدرسي/.test(t) ? "sc" : /طلاب|وكيل/.test(t) ? "sa" : "ot"; };

const AT_WD = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];

const AT_BANK = {
  sa: ["متابعة غياب الطلاب في الحصة الأولى واعتماده", "متابعة التأخر الصباحي وتطبيق الإجراءات", "التواصل مع أولياء أمور الطلاب الغائبين", "الإشراف على الطابور الصباحي وانضباط الطلاب", "متابعة الانضباط في الفسحة والممرات", "متابعة انصراف الطلاب نهاية اليوم", "رصد المخالفات السلوكية وتوثيقها في نظام نور", "متابعة الطلاب المتكرر غيابهم وإحالتهم للموجه", "متابعة الزي المدرسي والمظهر العام", "مراجعة أعذار الغياب الواردة من أولياء الأمور", "متابعة نظافة الفصول والساحات", "تحديث بيانات الطلاب في نظام نور"],
  ea: ["متابعة حضور المعلمين للحصص وتوزيع الانتظار", "متابعة تحضير الدروس في منصة مدرستي", "متابعة الواجبات والاختبارات القصيرة في منصة مدرستي", "زيارة صفية أو متابعة تنفيذ الخطة الأسبوعية", "متابعة توزيع المنهج وسير الخطة الدراسية", "متابعة خطط علاج الطلاب المتأخرين دراسياً", "متابعة التدريب على اختبارات نافس", "مراجعة سجلات التقويم والدرجات", "متابعة الأنشطة الصفية والمشاريع", "تنظيم حصص الانتظار وتوثيقها", "متابعة الاحتياجات التعليمية والوسائل", "اجتماع أو تواصل مع رؤساء الأقسام"],
  gc: ["مقابلة الطلاب المحالين وتوثيق الجلسات", "متابعة حالات الغياب المتكرر ودراسة أسبابها", "التواصل مع أولياء الأمور للحالات الخاصة", "متابعة الطلاب المتأخرين دراسياً وخطط علاجهم", "تنفيذ برنامج إرشادي أو توعوي", "متابعة الحالات السلوكية ودراسة الحالة", "تحديث السجل الإرشادي للطلاب", "متابعة الطلاب المتفوقين والموهوبين", "زيارة الفصول للتوعية الإرشادية", "متابعة الحالات الصحية والاجتماعية", "إعداد تقرير الحالات الأسبوعي", "رصد الطلاب المحتاجين للدعم النفسي"],
  sc: ["متابعة صيانة المبنى والمرافق", "متابعة المقصف المدرسي واشتراطاته", "متابعة النقل المدرسي", "متابعة أمن وسلامة المدرسة", "متابعة العهد والمستودع"],
  ot: ["متابعة البريد والمعاملات الواردة", "تحديث البيانات في الأنظمة"],
};

const atPk = n => "a" + asmK(n).slice(1);

const atTo = t => Object.keys(ptObj(t && t.to)).filter(k => ptObj(t.to)[k]);

function AdmTasksPage({ by = "مدير المدرسة", me = null }) {
  const [cm, setCm] = useState({}); const [cmEd, setCmEd] = useState(null); const [ev, setEv] = useState({}); const [evEd, setEvEd] = useState({});
  const [D, setD] = useState(null); const [tab, setTab] = useState("day"); const [dk, setDk] = useState(maKey(new Date())); const [log, setLog] = useState({}); const [msg, setMsg] = useState("");
  const [ed, setEd] = useState(null); const [bank, setBank] = useState(null); const [rk, setRk] = useState("week"); const [rf, setRf] = useState(""); const [rt, setRt] = useState(maKey(new Date())); const [rep, setRep] = useState(null);
  const [addP, setAddP] = useState({ n: "", r: "sa", nid: "" }); const [imp, setImp] = useState(null); const [busy, setBusy] = useState(false); const [seen, setSeen] = useState(atGetSeen(me)); const [fl, setFl] = useState(""); const [q, setQ] = useState("");
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3200); };
  const load = async () => { const [d, lg, c] = await Promise.all([maGet(AT_NODE), maGet(`${AT_LOG}/${dk}`), maGet(`${AT_CM}/${dk}`)]); setD(ptObj(d)); setLog(ptObj(lg)); setCm(ptObj(c)); };
  useEffect(() => { load(); const t = setInterval(load, 40000); return () => clearInterval(t); }, [dk]);
  const range = () => { const now = new Date(); if (rk === "week") { const W = asmWeek(maKey(now)); return [W[0], W[4]]; } if (rk === "month") { const s0 = new Date(now); s0.setDate(now.getDate() - 29); return [maKey(s0), maKey(now)]; } return [rf, rt]; };
  const [F0, T0] = range();
  useEffect(() => { if (tab !== "rep" || !F0 || !T0) return; setRep(null); fbRange(AT_LOG, F0, T0).then(x => setRep(ptObj(x))).catch(() => setRep({})); if (rk === "week") maGet(`${AT_EV}/${F0}`).then(x => { setEv(ptObj(x)); setEvEd({}); }); }, [tab, F0, T0]);
  const saveEv = async pk => { const e = { ...ptObj(ev[pk]), ...ptObj(evEd[pk]) }; if (!e.s) { alert("اختر عدد النجوم"); return; } const v = { s: e.s, note: (e.note || "").trim(), by, at: Date.now() }; const ok = await maPut(`${AT_EV}/${F0}/${pk}`, v); if (ok) { setEv(x => ({ ...x, [pk]: v })); setEvEd(x => { const n = { ...x }; delete n[pk]; return n; }); toast("🏅 حُفظ التقييم ويظهر للإداري"); } };
  const saveCm = async (pk, x, v) => { const k = `${x.t.id}_${pk}`; const c = { ...ptObj(cm[k]), m: v, by, at: Date.now() }; if (!v) { delete c.m; } setCm(o => ({ ...o, [k]: c })); await maPut(`${AT_CM}/${dk}/${k}`, c); toast("💬 وصل تعليقك للإداري"); };
  if (!D) return <div className="p-10 text-center font-bold text-gray-400">⏳</div>;
  const P = atPeople(D); const TK = atTasks(D); const today = maKey(new Date()); const D0 = maDate(dk);
  const save = async (path, v) => { const ok = await maPut(`${AT_NODE}/${path}`, v); if (!ok) toast("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return ok; };
  const ups = atUpdates(D, log, seen);
  const markSeen = () => { const n = Date.now(); atSetSeen(me, n); setSeen(n); };

  // ── الإداريون
  const addPerson = async (x) => { const nm = String(x.n || "").replace(/\s+/g, " ").trim(); if (!nm) return null; const k = atPk(nm); const cur = ptObj(D.P)[k]; const v = { ...(cur || {}), k, n: nm, r: x.r || (cur && cur.r) || "sa", o: (cur && cur.o) || P.length + 1, off: 0 };
    const nid = licNormId(x.nid || ""); if (nid.length === 10) { v.idHash = await licHash(nid); v.id4 = nid.slice(-4);
      // يُضاف لبوابة الإداريين حتى يدخل برقم هويته إن لم يكن مسجلاً
      const st = ptVals(await maGet(PT_STAFF)); if (!st.find(s => s.idHash === v.idHash)) { const id = ptId(); await maPut(`${PT_STAFF}/${id}`, { id, name: nm, idHash: v.idHash, id4: v.id4, job: AT_ROLES[v.r].l, role: v.r === "gc" ? "counselor" : v.r === "ot" ? "admin" : "deputy" }); } }
    await save(`P/${k}`, v); return v; };
  const onFile = async e => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; setBusy(true);
    try { const XLSX = await loadXLSX(); const wb = XLSX.read(await f.arrayBuffer()); const out = [];
      wb.SheetNames.forEach(sn => { const rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, defval: "" }); let hi = -1, nc = -1, ic = -1, jc = -1;
        for (let i = 0; i < Math.min(rows.length, 40) && hi < 0; i++) { const r = rows[i].map(x => String(x ?? "").trim()); const a = r.findIndex(x => /الاسم|الإسم|اسم/.test(x)); if (a >= 0) { hi = i; nc = a; ic = r.findIndex(x => /السجل|الهوية|رقم الهوية/.test(x)); jc = r.findIndex(x => /المسمى|الوظيفة|العمل|الصفة|المهمة|الدور/.test(x)); } }
        const body = hi >= 0 ? rows.slice(hi + 1) : rows; if (hi < 0) { nc = 0; }
        body.forEach(r => { const n = String(r[nc] ?? "").replace(/\s+/g, " ").trim(); if (!n || n.length < 5 || /^\d+$/.test(n)) return; const job = jc >= 0 ? String(r[jc] ?? "") : ""; out.push({ n, r: atGuessRole(job), job, nid: ic >= 0 ? String(r[ic] ?? "") : "" }); }); });
      if (!out.length) alert("لم أجد أسماء في الملف — اجعل في الصف الأول عمود «الاسم» و(اختياري) «المسمى الوظيفي» و«رقم الهوية»"); else setImp(out);
    } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); }
    setBusy(false); };
  const confirmImp = async () => { setBusy(true); for (const x of imp) await addPerson(x); setBusy(false); setImp(null); await load(); toast(`✅ أُضيف ${maAr(imp.length)} إداري`); };
  const tpl = async () => { const XLSX = await loadXLSX(); const ws = XLSX.utils.aoa_to_sheet([["الاسم", "المسمى الوظيفي", "رقم الهوية"], ["", "وكيل شؤون الطلاب", ""], ["", "وكيل الشؤون التعليمية", ""], ["", "موجه طلابي", ""], ["", "موجه طلابي", ""]]); ws["!cols"] = [{ wch: 34 }, { wch: 24 }, { wch: 14 }]; const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "الإداريون"); XLSX.writeFile(wb, "قالب_الإداريين.xlsx"); };

  // ── المهام
  const blank = () => ({ id: "", t: "", d: "", to: {}, fq: "d", wd: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 }, due: today, from: today, pr: 0, tm: "", multi: "", tg: "" });
  const saveTask = async () => { const lines = ed.id ? [ed.t.trim()] : [ed.t, ...String(ed.multi || "").split(/\n+/)].map(x => String(x || "").replace(/^[\s\-•*\d.)]+/, "").trim()).filter(Boolean);
    if (!lines.length) { alert("اكتب عنوان المهمة"); return; } if (!atTo(ed).length) { alert("اختر من سيُنفّذ المهمة"); return; } if (ed.fq === "w" && !Object.values(ptObj(ed.wd)).some(Boolean)) { alert("اختر أيام الأسبوع"); return; }
    const o = {}; const base = { d: ed.d.trim(), to: ed.to, fq: ed.fq, wd: ed.fq === "w" ? ed.wd : null, due: ed.fq === "o" ? (ed.due || today) : null, from: ed.from || today, pr: ed.pr ? 1 : 0, tm: ed.tm || "", tg: (ed.tg || "").trim(), by };
    lines.forEach((t, i) => { const id = ed.id || atId() + i; const old = ptObj(D.T)[id]; o[`${AT_NODE}/T/${id}`] = { ...(old || {}), ...base, id, t, at: old ? old.at : Date.now() + i, ed: old ? Date.now() : null }; });
    const ok = await fbPatch(o); if (!ok) { toast("⚠️ تعذّر الحفظ"); return; }
    if (!ed.id) pushSend({ to: { names: atTo(ed).map(k => (ptObj(D.P)[k] || {}).n).filter(Boolean) }, title: ed.pr ? "🔴 مهمة جديدة مهمة" : "📌 مهمة جديدة", body: lines.length > 1 ? `${lines[0]} (+${lines.length - 1})` : lines[0], url: "/#staff:mytasks", urlA: "/#staff:mytasks", tag: "at-" + Date.now(), by });
    setEd(null); await load(); toast(ed.id ? "✅ عُدّلت المهمة" : `✅ أُضيفت ${maAr(lines.length)} مهمة وأُرسل التنبيه للمكلّفين`); };
  const delTask = async t => { if (!window.confirm(`حذف المهمة «${t.t}»؟\n(تبقى سجلات التنفيذ السابقة في التقارير)`)) return; await save(`T/${t.id}/off`, 1); load(); };
  const ping = async (p, m) => { await save(`ping/${p.k}`, { at: Date.now(), by, m: m || "" }); pushSend({ to: { names: [p.n] }, title: "🔔 تذكير من " + by, body: m || "يرجى إنجاز المهام المتبقية والتأشير عليها", url: "/#staff:mytasks", urlA: "/#staff:mytasks", tag: "ping", by, urgent: 1 }); toast(`🔔 أُرسل تذكير إلى ${p.n}`); };
  const addBank = async () => { const sel = Object.entries(bank.sel).filter(([, v]) => v).map(([t]) => t); if (!sel.length) { setBank(null); return; } const to = bank.to; if (!Object.keys(to).length) { alert("اختر المكلّف"); return; } const o = {}; sel.forEach((t, i) => { const id = atId() + i; o[`${AT_NODE}/T/${id}`] = { id, t, d: "", to, fq: "d", from: today, pr: 0, tm: "", by, at: Date.now() + i }; }); await fbPatch(o); setBank(null); await load(); toast(`✅ أُضيفت ${maAr(sel.length)} مهمة يومية`); };

  // ── متابعة اليوم
  const dayRows = P.map(p => { const it = atItems(D, log, p.k, dk); const dn = it.filter(x => x.r && x.r.st === "d").length, nn = it.filter(x => x.r && x.r.st === "n").length, pn = it.filter(x => x.r && x.r.st === "p").length, lt = it.filter(x => atLate(x, dk)).length; return { p, it, dn, nn, pn, lt, w: it.length - dn - nn - pn, pc: it.length ? Math.round(dn / it.length * 100) : 0 }; });
  const sum = dayRows.reduce((s, r) => ({ tot: s.tot + r.it.length, dn: s.dn + r.dn, nn: s.nn + r.nn, pn: s.pn + r.pn, w: s.w + r.w, lt: s.lt + r.lt }), { tot: 0, dn: 0, nn: 0, pn: 0, w: 0, lt: 0 });
  const sig = inSig(by, "وكيل المدرسة");
  const printDay = () => inOpen(`<section class="pg">${inHdr("متابعة تنفيذ المهام اليومية للإداريين", `${maDay(D0)}<br>${asmHij(D0)}<br>${maGreg(D0)}`)}
    <div class="kp"><div><b>${maAr(sum.tot)}</b>إجمالي المهام</div><div><b style="color:#15803d">${maAr(sum.dn)}</b>✅ نُفّذت</div><div><b style="color:#b91c1c">${maAr(sum.nn)}</b>❌ لم تُنفذ</div><div><b style="color:#7c3aed">${maAr(sum.pn)}</b>⏸️ تأجّلت</div><div><b>${sum.tot ? maAr(Math.round(sum.dn / sum.tot * 100)) : "٠"}٪</b>نسبة الإنجاز</div></div>
    ${dayRows.filter(r => r.it.length).map(r => `<h3 style="margin:10px 0 4px;font-size:14px">${(AT_ROLES[r.p.r] || AT_ROLES.ot).ic} ${ptEsc(r.p.n)} — ${(AT_ROLES[r.p.r] || AT_ROLES.ot).l} (${maAr(r.dn)}/${maAr(r.it.length)})</h3><table><thead><tr><th>م</th><th class="r">المهمة</th><th>الحالة</th><th class="r">السبب / الملاحظة</th></tr></thead><tbody>${r.it.map((x, i) => { const S = x.r ? AT_ST[x.r.st] : atLate(x, dk) ? AT_ST.late : AT_ST.w; return `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(x.t.t)}</td><td style="background:${S.bg};color:${S.c};font-weight:900">${S.ic} ${S.l}</td><td class="r">${ptEsc([x.r && x.r.why, x.r && x.r.note].filter(Boolean).join(" — "))}</td></tr>`; }).join("")}</tbody></table>`).join("")}${sig}</section>`, "مهام الإداريين", ASM_PCSS);

  // ── التقارير
  const repRows = () => { if (!rep) return []; const days = []; let d = maDate(F0); for (let i = 0; i < 200; i++) { const k = maKey(d); if (k > T0 || k > today) break; days.push(k); d = new Date(d.getTime() + 864e5); }
    return P.map(p => { const c = { tot: 0, dn: 0, nn: 0, w: 0 }; const miss = []; const byT = {}; days.forEach(k => atItems(D, k === dk ? log : ptObj(rep[k]), p.k, k).forEach(x => { if (x.carry) return; c.tot++; const bt = byT[x.t.id] || (byT[x.t.id] = { t: x.t, tot: 0, dn: 0 }); bt.tot++; if (x.r && x.r.st === "d") { c.dn++; bt.dn++; } else if (x.r) { c.nn++; miss.push({ k, x }); } else { c.w++; if (k < today) miss.push({ k, x }); } })); return { p, c, miss, byT: Object.values(byT), pc: c.tot ? Math.round(c.dn / c.tot * 100) : 0 }; }); };
  const pcC = p => p >= 90 ? "#15803d" : p >= 75 ? "#0f766e" : p >= 50 ? "#b45309" : "#b91c1c";
  const printRep = rows => inOpen(`<section class="pg">${inHdr("تقرير تنفيذ المهام اليومية للإداريين", `من ${asmHij(maDate(F0))}<br>إلى ${asmHij(maDate(T0))}`)}
    <table><thead><tr><th>م</th><th class="r">الإداري</th><th>الصفة</th><th>المهام</th><th>✅ نُفّذت</th><th>❌ لم تُنفذ</th><th>⏳ لم يُؤشَّر</th><th>نسبة الإنجاز</th>${rk === "week" ? "<th>التقييم</th><th class=\"r\">ملاحظة المدير</th>" : ""}</tr></thead><tbody>${rows.map((r, i) => { const e = ptObj(ev[r.p.k]); return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(r.p.n)}</b></td><td>${(AT_ROLES[r.p.r] || AT_ROLES.ot).l}</td><td>${maAr(r.c.tot)}</td><td>${maAr(r.c.dn)}</td><td style="color:#b91c1c;font-weight:900">${maAr(r.c.nn)}</td><td>${maAr(r.c.w)}</td><td style="font-weight:900;color:${pcC(r.pc)}">${maAr(r.pc)}٪</td>${rk === "week" ? `<td style="color:#b8860b;font-weight:900;white-space:nowrap">${e.s ? "★".repeat(e.s) + "☆".repeat(5 - e.s) + "<br>" + AT_EVL[e.s] : "—"}</td><td class="r">${ptEsc(e.note || "")}</td>` : ""}</tr>`; }).join("")}</tbody></table>
    ${rows.filter(r => r.miss.length).map(r => `<h3 style="margin:10px 0 4px;font-size:13.5px">${ptEsc(r.p.n)} — المهام غير المنفذة</h3><table><thead><tr><th>اليوم</th><th class="r">المهمة</th><th class="r">السبب</th></tr></thead><tbody>${r.miss.map(m => `<tr><td>${maDay(maDate(m.k))} ${asmHij(maDate(m.k), false)}</td><td class="r">${ptEsc(m.x.t.t)}</td><td class="r">${ptEsc(m.x.r ? [m.x.r.why, m.x.r.note].filter(Boolean).join(" — ") : "لم يُؤشَّر عليها")}</td></tr>`).join("")}</tbody></table>`).join("")}${sig}</section>`, "تقرير مهام الإداريين", ASM_PCSS);

  const TaskTo = ({ t }) => <span className="flex gap-1 flex-wrap">{atTo(t).map(k => { const p = ptObj(D.P)[k]; if (!p) return null; const R = AT_ROLES[p.r] || AT_ROLES.ot; return <span key={k} className="at-chip" style={{ background: R.bg, color: R.c }}>{R.ic} {p.n.split(" ").slice(0, 2).join(" ")}</span>; })}</span>;
  const pickTo = (obj, set) => <div className="grid gap-2">
    <div className="at-pick">{[["الجميع", P.map(p => p.k)], ...Object.entries(AT_ROLES).filter(([r]) => P.some(p => p.r === r)).map(([r, R]) => [`${R.ic} ${R.l}${P.filter(p => p.r === r).length > 1 ? " (الكل)" : ""}`, P.filter(p => p.r === r).map(p => p.k)])].map(([l, ks]) => <button key={l} type="button" onClick={() => set(Object.fromEntries(ks.map(k => [k, 1])))}>{l}</button>)}</div>
    <div className="at-pick">{P.map(p => <button key={p.k} type="button" className={obj[p.k] ? "on" : ""} onClick={() => { const n = { ...obj }; if (n[p.k]) delete n[p.k]; else n[p.k] = 1; set(n); }}>{(AT_ROLES[p.r] || AT_ROLES.ot).ic} {p.n}</button>)}</div></div>;

  const shownT = TK.filter(t => !t.off && (!fl || ptObj(t.to)[fl]) && (!q || cvNorm(t.t).includes(cvNorm(q))));
  return <div className="grid gap-3" dir="rtl"><style>{AT_CSS + ASM_CSS}</style>
    {cmEd && <AtCmBox title={"💬 تعليق على: " + cmEd.x.t.t} sub={cmEd.p.n + ((cm[`${cmEd.x.t.id}_${cmEd.p.k}`] || {}).rp ? " • ردّه: " + cm[`${cmEd.x.t.id}_${cmEd.p.k}`].rp : "")} init={(cm[`${cmEd.x.t.id}_${cmEd.p.k}`] || {}).m || ""} ph="اكتب توجيهك أو ملاحظتك على هذه المهمة…" onSave={v => saveCm(cmEd.p.k, cmEd.x, v)} onClose={() => setCmEd(null)} />}
    {msg && <div style={{ position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", borderRadius: 999, padding: "10px 18px", fontWeight: 900, fontSize: 13.5 }}>{msg}</div>}
    <div className="at-hero"><div style={{ position: "relative", zIndex: 1 }} className="grid gap-2">
      <b style={{ fontSize: 20 }}>📌 المهام اليومية للإداريين</b>
      <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>أضف المهام وأسندها • يؤشّر الإداري «تم التنفيذ» أو «لم تُنفذ» مع السبب • تصلك التنبيهات لحظياً</div>
      <div className="flex gap-2 flex-wrap items-center">
        <button className="at-bell" onClick={() => setDk(maKey(new Date(D0.getTime() - 864e5)))}>→</button><b style={{ fontSize: 14 }}>{maDay(D0)} {asmHij(D0)}</b><button className="at-bell" onClick={() => setDk(maKey(new Date(D0.getTime() + 864e5)))}>←</button>{dk !== today && <button className="at-bell" onClick={() => setDk(today)}>اليوم</button>}
        <button className="at-bell" onClick={() => { setTab("day"); markSeen(); }}>🔔 التحديثات <b>{maAr(ups.length)}</b></button>
        {typeof Notification !== "undefined" && Notification.permission === "default" && <button className="at-bell" onClick={() => Notification.requestPermission()}>تفعيل إشعارات الجهاز</button>}
      </div>
    </div></div>
    <div className="ma-tabs">{[["day", "📋 متابعة اليوم"], ["tasks", `🗂️ المهام (${maAr(TK.filter(t => !t.off).length)})`], ["rep", "📈 التقارير"], ["ppl", `👥 الإداريون (${maAr(P.length)})`]].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

    {!P.length && tab !== "ppl" && <div className="at-card text-center grid gap-2"><div style={{ fontSize: 42 }}>👥</div><b>أضف أسماء الإداريين أولاً</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700 }}>وكيل شؤون الطلاب • وكيل الشؤون التعليمية • الموجهون الطلابيون — من ملف Excel أو يدوياً</div><button className="ma-btn pri" style={{ justifySelf: "center" }} onClick={() => setTab("ppl")}>👥 إضافة الإداريين</button></div>}

    {tab === "day" && P.length > 0 && <>
      <div className="at-kp">{[["#1e3a8a", sum.tot, "إجمالي المهام"], ["#15803d", sum.dn, "✅ نُفّذت"], ["#b91c1c", sum.nn, "❌ لم تُنفذ"], ["#c2410c", sum.lt, "⏰ متأخرة"], ["#0f766e", sum.tot ? Math.round(sum.dn / sum.tot * 100) + "٪" : "—", "نسبة الإنجاز"]].map(([c, v, l]) => <div key={l} style={{ "--c": c }}><b>{typeof v === "number" ? maAr(v) : maAr(v)}</b><small>{l}</small></div>)}</div>
      {ups.length > 0 && <div className="at-card" style={{ borderColor: "#bfdbfe", background: "#f8fbff" }}><div className="flex items-center gap-2"><b style={{ fontSize: 14 }}>🔔 آخر التحديثات ({maAr(ups.length)})</b><button className="ma-btn" style={{ marginRight: "auto" }} onClick={markSeen}>✓ اطّلعت</button></div>
        <div className="grid gap-1 mt-2">{ups.slice(0, 12).map((u, i) => { const S = AT_ST[u.r.st]; return <div key={i} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", fontSize: 13, fontWeight: 800, background: "#fff", borderRadius: 12, padding: "6px 10px", borderRight: `4px solid ${S.c}` }}><span style={{ color: S.c }}>{S.ic} {S.l}</span><b>{u.p.n}</b><span style={{ color: "#334155" }}>{u.t.t}</span>{u.r.why && <span style={{ color: "#b91c1c" }}>• {u.r.why}</span>}<small style={{ marginRight: "auto", color: "#94a3b8" }}>{new Date(u.r.at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}</small></div>; })}</div></div>}
      <div className="flex gap-2 flex-wrap"><button className="ma-btn pri" onClick={() => { setEd(blank()); setTab("tasks"); }}>➕ مهمة جديدة</button><button className="ma-btn gold" onClick={printDay}>🖨 طباعة متابعة اليوم</button></div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>{dayRows.map(r => { const R = AT_ROLES[r.p.r] || AT_ROLES.ot; return <div key={r.p.k} className="at-card grid gap-2" style={{ borderTop: `5px solid ${R.c}` }}>
        <div className="flex items-center gap-2 flex-wrap"><span style={{ fontSize: 24 }}>{R.ic}</span><div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 15 }}>{r.p.n}</b><div style={{ fontSize: 12, fontWeight: 800, color: R.c }}>{R.l}</div></div><b style={{ fontSize: 20, color: pcC(r.pc) }}>{r.it.length ? maAr(r.pc) + "٪" : "—"}</b></div>
        {r.it.length > 0 && <div className="at-bar"><i style={{ width: r.pc + "%" }} /></div>}
        <div className="flex gap-1 flex-wrap"><span className="at-chip" style={{ background: "#dcfce7", color: "#15803d" }}>✅ {maAr(r.dn)}</span><span className="at-chip" style={{ background: "#fee2e2", color: "#b91c1c" }}>❌ {maAr(r.nn)}</span>{r.pn > 0 && <span className="at-chip" style={{ background: "#ede9fe", color: "#7c3aed" }}>⏸️ {maAr(r.pn)}</span>}<span className="at-chip" style={{ background: "#fef3c7", color: "#b45309" }}>⏳ {maAr(r.w)}</span>{r.lt > 0 && <span className="at-chip" style={{ background: "#ffedd5", color: "#c2410c" }}>⏰ متأخرة {maAr(r.lt)}</span>}</div>
        <div className="grid gap-1">{r.it.map(x => { const S = x.r ? AT_ST[x.r.st] : atLate(x, dk) ? AT_ST.late : AT_ST.w; return <div key={x.t.id} style={{ fontSize: 13, fontWeight: 800, padding: "6px 9px", borderRadius: 12, background: S.bg + "88", borderRight: `4px solid ${S.c}` }}><span style={{ color: S.c }}>{S.ic}</span> {x.t.pr ? "🔴 " : ""}{x.t.t}{x.t.tg ? <small style={{ color: "#a21caf" }}> 🎯 {x.t.tg}</small> : null}{x.carry ? <small style={{ color: "#c2410c" }}> (مُرحّلة)</small> : null}{x.t.own ? <small style={{ color: "#0f766e" }}> ✍️ أضافها بنفسه</small> : null}<button title="تعليق" onClick={() => setCmEd({ p: r.p, x })} style={{ float: "left", border: 0, background: "none", cursor: "pointer", fontSize: 14 }}>💬</button>{x.r && (x.r.why || x.r.note) && <div style={{ fontSize: 12, color: x.r.st === "n" ? "#b91c1c" : "#334155", fontWeight: 700 }}>{[x.r.why, x.r.note].filter(Boolean).join(" — ")}</div>}<AtCmView c={cm[`${x.t.id}_${r.p.k}`]} /></div>; })}{!r.it.length && <div style={{ fontSize: 12.5, color: "#94a3b8", fontWeight: 800 }}>لا مهام في هذا اليوم</div>}</div>
        {dk === today && r.w > 0 && <button className="ma-btn" style={{ justifySelf: "start" }} onClick={() => ping(r.p, `متبقٍ ${r.w} مهمة لم يُؤشَّر عليها اليوم`)}>🔔 تذكير</button>}
      </div>; })}</div>
    </>}

    {tab === "tasks" && P.length > 0 && <>
      {!ed && <div className="flex gap-2 flex-wrap items-center"><button className="ma-btn pri" onClick={() => setEd(blank())}>➕ مهمة / عدة مهام</button><button className="ma-btn grn" onClick={() => setBank({ r: P[0].r, sel: {}, to: {} })}>📚 بنك المهام الجاهزة</button><input className="ma-inp" style={{ flex: "1 1 180px", height: 40 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث في المهام" /><select className="ma-inp" style={{ width: 200, height: 40 }} value={fl} onChange={e => setFl(e.target.value)}><option value="">كل الإداريين</option>{P.map(p => <option key={p.k} value={p.k}>{p.n}</option>)}</select></div>}
      {ed && <div className="at-card grid gap-3" style={{ borderColor: "#bfdbfe" }}>
        <b style={{ fontSize: 15 }}>{ed.id ? "✏️ تعديل مهمة" : "➕ مهمة جديدة"}</b>
        <input className="ma-inp" value={ed.t} onChange={e => setEd({ ...ed, t: e.target.value })} placeholder="عنوان المهمة (مثال: متابعة غياب الحصة الأولى)" />
        {!ed.id && <textarea className="ma-inp" rows={3} style={{ height: "auto" }} value={ed.multi} onChange={e => setEd({ ...ed, multi: e.target.value })} placeholder={"لإضافة عدة مهام دفعة واحدة: اكتب كل مهمة في سطر\nمتابعة التأخر الصباحي\nالتواصل مع أولياء الأمور"} />}
        <textarea className="ma-inp" rows={2} style={{ height: "auto" }} value={ed.d} onChange={e => setEd({ ...ed, d: e.target.value })} placeholder="تفاصيل أو تعليمات (اختياري)" />
        <label style={{ fontWeight: 800, fontSize: 13 }}>🎯 المستهدف (اختياري)<input className="ma-inp" style={{ marginTop: 4 }} value={ed.tg || ""} onChange={e => setEd({ ...ed, tg: e.target.value })} placeholder="اسم الطالب أو المعلم أو الفصل أو الجهة المستهدفة بالمهمة" /></label>
        <div><b style={{ fontSize: 13 }}>👤 المكلّف بالتنفيذ</b>{pickTo(ptObj(ed.to), to => setEd({ ...ed, to }))}</div>
        <div className="flex gap-3 flex-wrap items-center">
          <div className="at-pick">{Object.entries(AT_FQ).map(([k, l]) => <button key={k} type="button" className={ed.fq === k ? "on" : ""} onClick={() => setEd({ ...ed, fq: k })}>{l}</button>)}</div>
          {ed.fq === "w" && <div className="at-pick">{AT_WD.map((w, i) => <button key={i} type="button" className={ptObj(ed.wd)[i] ? "on" : ""} onClick={() => setEd({ ...ed, wd: { ...ptObj(ed.wd), [i]: ptObj(ed.wd)[i] ? 0 : 1 } })}>{w}</button>)}</div>}
          {ed.fq === "o" ? <label style={{ fontWeight: 800, fontSize: 13 }}>التاريخ <input type="date" className="ma-inp" style={{ width: 160 }} value={ed.due || ""} onChange={e => setEd({ ...ed, due: e.target.value })} /></label> : <label style={{ fontWeight: 800, fontSize: 13 }}>تبدأ من <input type="date" className="ma-inp" style={{ width: 160 }} value={ed.from || ""} onChange={e => setEd({ ...ed, from: e.target.value })} /></label>}
          <label style={{ fontWeight: 800, fontSize: 13 }}>تُنجز قبل الساعة <input type="time" className="ma-inp" style={{ width: 120 }} value={ed.tm || ""} onChange={e => setEd({ ...ed, tm: e.target.value })} /></label>
          <label className="flex items-center gap-1" style={{ fontWeight: 900, fontSize: 13, color: "#b91c1c", cursor: "pointer" }}><input type="checkbox" checked={!!ed.pr} onChange={e => setEd({ ...ed, pr: e.target.checked ? 1 : 0 })} /> 🔴 مهمة عاجلة</label>
        </div>
        <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setEd(null)}>إلغاء</button><button className="ma-btn pri" onClick={saveTask}>💾 حفظ وإرسال</button></div>
      </div>}
      {bank && <div className="at-card grid gap-3" style={{ borderColor: "#bbf7d0" }}>
        <b style={{ fontSize: 15 }}>📚 بنك المهام الجاهزة — اختر المهام ثم المكلّف</b>
        <div className="at-pick">{Object.entries(AT_ROLES).map(([r, R]) => <button key={r} type="button" className={bank.r === r ? "on" : ""} onClick={() => setBank({ ...bank, r })}>{R.ic} {R.l}</button>)}</div>
        <div className="grid gap-1">{(AT_BANK[bank.r] || []).map(t => { const has = TK.some(x => !x.off && x.t === t); return <label key={t} className="flex items-center gap-2" style={{ fontSize: 13.5, fontWeight: 800, padding: "6px 10px", borderRadius: 12, background: bank.sel[t] ? "#ecfdf5" : "#f8fafc", cursor: "pointer" }}><input type="checkbox" checked={!!bank.sel[t]} onChange={e => setBank({ ...bank, sel: { ...bank.sel, [t]: e.target.checked } })} />{t}{has && <small style={{ color: "#94a3b8" }}> (مضافة سابقاً)</small>}</label>; })}</div>
        <div><b style={{ fontSize: 13 }}>👤 المكلّف</b>{pickTo(bank.to, to => setBank({ ...bank, to }))}</div>
        <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setBank(null)}>إلغاء</button><button className="ma-btn pri" onClick={addBank}>➕ إضافة المحدد ({maAr(Object.values(bank.sel).filter(Boolean).length)}) كمهام يومية</button></div>
      </div>}
      <div className="grid gap-2">{shownT.map(t => <div key={t.id} className="at-task" style={{ borderRightWidth: 5, borderRightColor: t.pr ? "#dc2626" : "#1e3a8a" }}>
        <div className="tt"><b>{t.pr ? "🔴 " : ""}{t.t}</b>{t.d && <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", whiteSpace: "pre-wrap" }}>{t.d}</div>}
          <div className="flex gap-1 flex-wrap mt-1 items-center"><span className="at-chip" style={{ background: "#eef2ff", color: "#3730a3" }}>{AT_FQ[t.fq] || "يومية"}{t.fq === "w" ? ": " + AT_WD.filter((w, i) => ptObj(t.wd)[i]).join("، ") : t.fq === "o" ? " — " + asmHij(maDate(t.due || t.from || today)) : ""}</span>{t.tm && <span className="at-chip" style={{ background: "#f1f5f9", color: "#475569" }}>⏱ قبل {mlFmtT(t.tm)}</span>}<TaskTo t={t} /></div></div>
        <div className="at-bt"><button onClick={() => setEd({ ...blank(), ...t, to: ptObj(t.to), wd: ptObj(t.wd), d: t.d || "", tm: t.tm || "", tg: t.tg || "", multi: "" })}>✏️</button><button style={{ color: "#b91c1c" }} onClick={() => delTask(t)}>🗑</button></div>
      </div>)}{!shownT.length && !ed && <div className="at-card text-center" style={{ color: "#94a3b8", fontWeight: 900 }}>لا توجد مهام بعد — ابدأ بـ«➕ مهمة» أو «📚 بنك المهام»</div>}</div>
    </>}

    {tab === "rep" && P.length > 0 && <div className="grid gap-3">
      <div className="at-card flex gap-2 flex-wrap items-center"><div className="ma-tabs" style={{ padding: 4 }}>{[["week", "هذا الأسبوع"], ["month", "آخر ٣٠ يوماً"], ["custom", "فترة محددة"]].map(([k, l]) => <button key={k} className={`ma-tab ${rk === k ? "on" : ""}`} onClick={() => setRk(k)}>{l}</button>)}</div>
        {rk === "custom" && <><input type="date" className="ma-inp" style={{ width: 150 }} value={rf} onChange={e => setRf(e.target.value)} /><input type="date" className="ma-inp" style={{ width: 150 }} value={rt} onChange={e => setRt(e.target.value)} /></>}
        {F0 && <span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{asmHij(maDate(F0))} — {asmHij(maDate(T0))}</span>}</div>
      {!rep ? <div className="p-8 text-center text-gray-400 font-bold">{rk === "custom" && !rf ? "اختر الفترة" : "⏳"}</div> : (() => { const rows = repRows(); return <>
        <button className="ma-btn gold" style={{ justifySelf: "start" }} onClick={() => printRep(rows)}>🖨 طباعة التقرير</button>
        {rows.map(r => { const R = AT_ROLES[r.p.r] || AT_ROLES.ot; return <div key={r.p.k} className="at-card grid gap-2" style={{ borderTop: `5px solid ${R.c}` }}>
          <div className="flex items-center gap-2 flex-wrap"><span style={{ fontSize: 22 }}>{R.ic}</span><b style={{ fontSize: 15 }}>{r.p.n}</b><span className="at-chip" style={{ background: R.bg, color: R.c }}>{R.l}</span><b style={{ marginRight: "auto", fontSize: 20, color: pcC(r.pc) }}>{maAr(r.pc)}٪</b></div>
          <div className="at-bar"><i style={{ width: r.pc + "%" }} /></div>
          <div className="flex gap-1 flex-wrap"><span className="at-chip" style={{ background: "#eef2ff", color: "#3730a3" }}>المهام {maAr(r.c.tot)}</span><span className="at-chip" style={{ background: "#dcfce7", color: "#15803d" }}>✅ {maAr(r.c.dn)}</span><span className="at-chip" style={{ background: "#fee2e2", color: "#b91c1c" }}>❌ {maAr(r.c.nn)}</span><span className="at-chip" style={{ background: "#fef3c7", color: "#b45309" }}>⏳ لم يُؤشَّر {maAr(r.c.w)}</span></div>
          {r.byT.length > 0 && <details><summary style={{ cursor: "pointer", fontWeight: 900, fontSize: 13 }}>نسبة إنجاز كل مهمة</summary><div className="grid gap-1 mt-2">{r.byT.sort((a, b) => a.dn / a.tot - b.dn / b.tot).map(b => { const pc = Math.round(b.dn / b.tot * 100); return <div key={b.t.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1.6fr) minmax(0,1fr) auto", gap: 8, alignItems: "center", fontSize: 12.5, fontWeight: 800 }}><span>{b.t.t}</span><div className="at-bar"><i style={{ width: pc + "%" }} /></div><b style={{ color: pcC(pc) }}>{maAr(b.dn)}/{maAr(b.tot)}</b></div>; })}</div></details>}
          {rk === "week" && (() => { const e = { ...ptObj(ev[r.p.k]), ...ptObj(evEd[r.p.k]) }; const dirty = !!evEd[r.p.k]; return <div style={{ background: "#fffbeb", border: "1.5px solid #fde68a", borderRadius: 14, padding: "8px 10px" }} className="grid gap-2">
            <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 13.5 }}>🏅 تقييم الأسبوع</b><AtStars v={e.s || 0} set={v => setEvEd(x => ({ ...x, [r.p.k]: { ...ptObj(x[r.p.k]), s: v } }))} />{e.s ? <span className="at-chip" style={{ background: "#fef3c7", color: "#92400e" }}>{AT_EVL[e.s]}</span> : <small style={{ color: "#94a3b8", fontWeight: 800 }}>لم يُقيَّم بعد • مقترح حسب الإنجاز: {AT_EVL[r.pc >= 90 ? 5 : r.pc >= 80 ? 4 : r.pc >= 65 ? 3 : r.pc >= 50 ? 2 : 1]}</small>}</div>
            <div className="flex gap-2 flex-wrap"><input className="ma-inp" style={{ flex: "1 1 220px", height: 38 }} value={e.note || ""} onChange={ev2 => setEvEd(x => ({ ...x, [r.p.k]: { ...ptObj(x[r.p.k]), s: e.s, note: ev2.target.value } }))} placeholder="ملاحظة المدير على أداء الأسبوع…" /><button className="ma-btn pri" disabled={!dirty} onClick={() => saveEv(r.p.k)}>حفظ التقييم</button></div>
          </div>; })()}
          {r.miss.length > 0 && <details><summary style={{ cursor: "pointer", fontWeight: 900, fontSize: 13, color: "#b91c1c" }}>المهام غير المنفذة وأسبابها ({maAr(r.miss.length)})</summary><div className="grid gap-1 mt-2">{r.miss.map((m, i) => <div key={i} style={{ fontSize: 12.5, fontWeight: 800, padding: "5px 9px", borderRadius: 10, background: "#fff7f7", borderRight: "4px solid #fca5a5" }}>{maDay(maDate(m.k))} {asmHij(maDate(m.k), false)} • {m.x.t.t} — <span style={{ color: "#b91c1c" }}>{m.x.r ? [m.x.r.why, m.x.r.note].filter(Boolean).join(" — ") : "لم يُؤشَّر عليها"}</span></div>)}</div></details>}
        </div>; })}</>; })()}
    </div>}

    {tab === "ppl" && <div className="grid gap-3">
      <div className="at-card grid gap-3">
        <b>📥 استيراد الإداريين من ملف Excel</b>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>أعمدة الملف: «الاسم» (إلزامي) و«المسمى الوظيفي» (وكيل شؤون الطلاب / وكيل الشؤون التعليمية / موجه طلابي) و«رقم الهوية» (اختياري — ليدخل الإداري بوابته برقم هويته ويرى مهامه). يُحفظ رقم الهوية مشفّراً ولا يظهر منه إلا آخر ٤ أرقام.</div>
        <div className="flex gap-2 flex-wrap"><label className="ma-btn pri" style={{ cursor: "pointer" }}>{busy ? "⏳ جارٍ القراءة…" : "📂 اختيار ملف Excel"}<input type="file" accept=".xlsx,.xls,.csv" style={{ display: "none" }} onChange={onFile} disabled={busy} /></label><button className="ma-btn" onClick={tpl}>⬇️ تنزيل قالب جاهز</button></div>
        {imp && <div className="grid gap-2" style={{ background: "#f8fafc", borderRadius: 16, padding: 10 }}><b style={{ fontSize: 13.5 }}>المعاينة ({maAr(imp.length)}) — صحّح الصفة إن لزم:</b>
          {imp.map((x, i) => <div key={i} className="flex gap-2 items-center flex-wrap"><span style={{ flex: "1 1 200px", fontWeight: 800, fontSize: 13.5 }}>{x.n}{licNormId(x.nid).length === 10 ? <small style={{ color: "#0f766e" }}> 🪪 …{licNormId(x.nid).slice(-4)}</small> : null}</span><select className="ma-inp" style={{ width: 200, height: 38 }} value={x.r} onChange={e => setImp(imp.map((y, j) => j === i ? { ...y, r: e.target.value } : y))}>{Object.entries(AT_ROLES).map(([r, R]) => <option key={r} value={r}>{R.l}</option>)}</select><button className="ma-btn" onClick={() => setImp(imp.filter((y, j) => j !== i))}>✕</button></div>)}
          <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setImp(null)}>إلغاء</button><button className="ma-btn pri" disabled={busy} onClick={confirmImp}>✅ اعتماد وإضافة</button></div></div>}
      </div>
      <div className="at-card grid gap-2">
        <b>➕ إضافة يدوية</b>
        <div className="flex gap-2 flex-wrap"><input className="ma-inp" style={{ flex: "2 1 220px" }} value={addP.n} onChange={e => setAddP({ ...addP, n: e.target.value })} placeholder="الاسم" /><select className="ma-inp" style={{ flex: "1 1 180px" }} value={addP.r} onChange={e => setAddP({ ...addP, r: e.target.value })}>{Object.entries(AT_ROLES).map(([r, R]) => <option key={r} value={r}>{R.l}</option>)}</select><input className="ma-inp" style={{ flex: "1 1 150px" }} inputMode="numeric" value={addP.nid} onChange={e => setAddP({ ...addP, nid: e.target.value })} placeholder="رقم الهوية (اختياري)" /><button className="ma-btn pri" disabled={busy} onClick={async () => { if (!addP.n.trim()) return; setBusy(true); const v = await addPerson(addP); setBusy(false); if (v) { setAddP({ n: "", r: addP.r, nid: "" }); await load(); toast("✅ أُضيف " + v.n); } }}>إضافة</button></div>
      </div>
      <div className="at-card grid gap-1">{P.map((p, i) => { const R = AT_ROLES[p.r] || AT_ROLES.ot; return <div key={p.k} className="flex items-center gap-2 flex-wrap" style={{ padding: "7px 9px", borderRadius: 12, background: i % 2 ? "#fff" : "#f8fafc" }}><span style={{ fontSize: 20 }}>{R.ic}</span><b style={{ flex: "1 1 180px", fontSize: 14 }}>{p.n}{p.id4 ? <small style={{ color: "#0f766e" }}> 🪪 …{maAr(p.id4)}</small> : <small style={{ color: "#94a3b8" }}> (بلا هوية — يُطابَق بالاسم)</small>}</b><select className="ma-inp" style={{ width: 190, height: 36 }} value={p.r} onChange={async e => { await save(`P/${p.k}/r`, e.target.value); load(); }}>{Object.entries(AT_ROLES).map(([r, x]) => <option key={r} value={r}>{x.l}</option>)}</select><button className="ma-btn" onClick={async () => { if (!window.confirm(`إزالة ${p.n} من قائمة المهام؟ (تبقى سجلاته)`)) return; await save(`P/${p.k}/off`, 1); load(); }}>✕</button></div>; })}{!P.length && <div className="text-center" style={{ color: "#94a3b8", fontWeight: 900, padding: 14 }}>لا توجد أسماء بعد</div>}</div>
    </div>}
  </div>;
}


function AdminAttendancePage() {
  /* ─── بيانات دائمة ─── */
  const LS_ADMINS   = "admin_att_staff_v1";
  const LS_ATT      = "admin_att_records_v1";
  const LS_WEEK     = "admin_att_week_v1";
  const LS_ARCHIVE  = "admin_att_archive_v1";

  const loadLS = (k, def) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } };
  const saveLS = (k, v)   => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const defaultWeek = () => {
    const today = new Date();
    const day = today.getDay(); // 0=sun
    const diff = -day; // الجمعة/السبت → يعودان لأحد الأسبوع المنتهي
    const sun = new Date(today); sun.setDate(today.getDate() + diff);
    const DAYS = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
    return {
      days: DAYS.map((name, i) => {
        const d = new Date(sun); d.setDate(sun.getDate() + i);
        return { name, dateM: d.toLocaleDateString("ar-SA-u-nu-latn", { year:"numeric", month:"2-digit", day:"2-digit" }) };
      })
    };
  };

  const [admins,   setAdmins]   = useState(() => loadLS(LS_ADMINS,  []));
  const [att,      setAtt]      = useState(() => loadLS(LS_ATT,     {}));
  const [week,     setWeek]     = useState(() => loadLS(LS_WEEK,    defaultWeek()));
  const [archive,  setArchive]  = useState(() => loadLS(LS_ARCHIVE, []));
  const [loaded,   setLoaded]   = useState(false);

  // تحميل من Firebase عند الفتح ودمج مع localStorage
  useEffect(() => {
    Promise.all([
      DB.get("school-admin-staff",   null),
      DB.get("school-admin-att",     null),
      DB.get("school-admin-week",    null),
      DB.get("school-admin-archive", null),
    ]).then(([fbStaff, fbAtt, fbWeek, fbArchive]) => {
      if (Array.isArray(fbStaff) && fbStaff.length > 0)        { setAdmins(fbStaff);    saveLS(LS_ADMINS,  fbStaff);    }
      else if (loadLS(LS_ADMINS,[]).length > 0)                 { DB.set("school-admin-staff",   loadLS(LS_ADMINS,[]));    }
      if (fbAtt && typeof fbAtt==="object" && Object.keys(fbAtt).length) { setAtt(fbAtt); saveLS(LS_ATT, fbAtt); }
      else if (Object.keys(loadLS(LS_ATT,{})).length)           { DB.set("school-admin-att",     loadLS(LS_ATT,{}));       }
      if (fbWeek && fbWeek.days)                                { setWeek(fbWeek);        saveLS(LS_WEEK,    fbWeek);      }
      if (Array.isArray(fbArchive))                             { setArchive(fbArchive);  saveLS(LS_ARCHIVE, fbArchive);   }
      setLoaded(true);
    });
  }, []);

  // حفظ في Firebase + localStorage عند كل تغيير
  useEffect(() => { if (!loaded) return; DB.set("school-admin-staff",   admins);  saveLS(LS_ADMINS,  admins);  }, [admins,  loaded]);
  useEffect(() => { if (!loaded) return; DB.set("school-admin-att",     att);     saveLS(LS_ATT,     att);     }, [att,     loaded]);
  useEffect(() => { if (!loaded) return; DB.set("school-admin-week",    week);    saveLS(LS_WEEK,    week);    }, [week,    loaded]);
  useEffect(() => { if (!loaded) return; DB.set("school-admin-archive", archive); saveLS(LS_ARCHIVE, archive); }, [archive, loaded]);

  /* ─── UI state ─── */
  const [selDay,       setSelDay]       = useState(0);
  const [searchQ,      setSearchQ]      = useState("");
  const [showAddAdmin, setShowAddAdmin] = useState(false);
  const [newName,      setNewName]      = useState("");
  const [newId,        setNewId]        = useState("");
  const [showImport,   setShowImport]   = useState(false);
  const [showSummary,  setShowSummary]  = useState(false);
  const [showDatePick, setShowDatePick] = useState(false);
  const [showArchive,  setShowArchive]  = useState(false);
  const [archYear,     setArchYear]     = useState(new Date().getFullYear());
  const [archMonth,    setArchMonth]    = useState(new Date().getMonth()+1);
  const [printYear,    setPrintYear]    = useState(new Date().getFullYear());

  /* ─── ثوابت ─── */
  const STATUS_OPTS = [
    { val:"حاضر",    label:"حاضر",            icon:"✅", bg:"#dcfce7", brd:"#16a34a", clr:"#15803d" },
    { val:"متأخر",   label:"متأخر صباحاً",    icon:"🌅", bg:"#fef3c7", brd:"#d97706", clr:"#92400e" },
    { val:"مستأذن",  label:"مستأذن",          icon:"📋", bg:"#dbeafe", brd:"#2563eb", clr:"#1d4ed8" },
    { val:"غائب",    label:"غائب",            icon:"❌", bg:"#fee2e2", brd:"#dc2626", clr:"#991b1b" },
    { val:"انسحاب",  label:"انسحاب (بدون إذن)",icon:"🚶", bg:"#fdf4ff", brd:"#9333ea", clr:"#6b21a8" },
  ];
  const EXCUSE_REASONS = ["موعد مستشفى","مرض","مولود","وفاة","حالة طارئة","إجراءات رسمية","أخرى"];

  /* ─── مساعد تحديث ─── */
  const upd = (ai, di, field, val) => {
    setAtt(prev => ({
      ...prev,
      [ai]: {
        ...prev[ai],
        [di]: {
          ...(prev[ai]?.[di] || {}),
          [field]: val,
          ...(field === "status" && val === "حاضر"   ? { lateMin:"", excuseReason:"", excuseOther:"", excuseFrom:"", excuseTo:"", exitTime:"", notes:"" } : {}),
          ...(field === "status" && val === "غائب"   ? { lateMin:"", excuseFrom:"", excuseTo:"", exitTime:"" } : {}),
          ...(field === "status" && val === "انسحاب" ? { lateMin:"", excuseReason:"", excuseFrom:"", excuseTo:"" } : {}),
          ...(field === "status" && val === "مستأذن" ? { lateMin:"", exitTime:"" } : {}),
        }
      }
    }));
  };
  const getR = (ai, di) => att[ai]?.[di] || {};
  const getStatus = (ai, di) => getR(ai, di).status || "حاضر";

  /* ─── إحصائيات ─── */
  const cnt = (di, st) => admins.filter((_,ai) => getStatus(ai,di) === st).length;
  const totalPresent = (di) => admins.length - cnt(di,"غائب") - cnt(di,"انسحاب");
  const weekStats = (ai) => {
    const abs  = week.days.filter((_,di) => getStatus(ai,di) === "غائب").length;
    const late = week.days.filter((_,di) => getStatus(ai,di) === "متأخر").length;
    const exc  = week.days.filter((_,di) => getStatus(ai,di) === "مستأذن").length;
    const wlk  = week.days.filter((_,di) => getStatus(ai,di) === "انسحاب").length;
    const lateMins = week.days.reduce((s,_,di) => {
      const r = getR(ai,di); return r.status === "متأخر" ? s + (parseInt(r.lateMin)||0) : s;
    }, 0);
    return { abs, late, exc, wlk, lateMins };
  };

  /* ─── إضافة إداري ─── */
  const addAdmin = () => {
    const n = newName.trim(); if (!n) return;
    setAdmins(prev => [...prev, { name: n, id: newId.trim() }]);
    setNewName(""); setNewId(""); setShowAddAdmin(false);
  };
  const delAdmin = (ai) => {
    if (!confirm("حذف هذا الإداري؟")) return;
    setAdmins(prev => prev.filter((_,i) => i !== ai));
    setAtt(prev => {
      const nxt = {...prev}; delete nxt[ai];
      const reindexed = {};
      Object.keys(nxt).forEach(k => { const ki = parseInt(k); reindexed[ki > ai ? ki-1 : ki] = nxt[k]; });
      return reindexed;
    });
  };

  /* ─── استيراد إكسل ─── */
  const handleImportXLSX = async (file) => {
    await loadXLSX();
    const buf = await file.arrayBuffer();
    const wb = window.XLSX.read(buf);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const data = window.XLSX.utils.sheet_to_json(ws, { header:1 });
    const rows = data.flat().filter(c => String(c||"").trim().length > 2 && isNaN(String(c||"").trim()));
    if (rows.length > 0) {
      const names = rows.map(r => String(r).trim()).filter(Boolean);
      const toAdd = names.filter(n => !admins.find(a => a.name === n));
      setAdmins(prev => [...prev, ...toAdd.map(n => ({ name:n, id:"" }))]);
      alert(`✅ تم إضافة ${toAdd.length} إداري جديد`);
    }
    setShowImport(false);
  };

  /* ─── أرشفة الأسبوع ─── */
  const archiveWeek = () => {
    if (!confirm("هل تريد أرشفة هذا الأسبوع وبدء أسبوع جديد؟")) return;
    const entry = { week: JSON.parse(JSON.stringify(week)), att: JSON.parse(JSON.stringify(att)), archivedAt: new Date().toISOString() };
    setArchive(prev => [entry, ...prev]);
    setAtt({});
    const nw = defaultWeek(); setWeek(nw);
    setShowSummary(false); setSelDay(0);
    alert("✅ تمت الأرشفة وبدأ أسبوع جديد");
  };

  /* ─── طباعة اليوم ─── */
  const printDay = () => {
    const day = week.days[selDay];
    const rows = admins.map((a, ai) => {
      const r = getR(ai, selDay); const st = r.status || "حاضر";
      const stOpt = STATUS_OPTS.find(o => o.val === st) || STATUS_OPTS[0];
      let detail = "—";
      if (st === "متأخر")   detail = `تأخر صباحي — ${r.lateMin||"—"} دقيقة`;
      if (st === "مستأذن")  detail = `من ${r.excuseFrom||"—"} إلى ${r.excuseTo||"—"}${r.excuseReason?" | "+r.excuseReason:""}${r.excuseReason==="أخرى"&&r.excuseOther?" ("+r.excuseOther+")":""}`;
      if (st === "غائب")    detail = r.notes || "—";
      if (st === "انسحاب")  detail = `انسحاب الساعة ${r.exitTime||"—"}`;
      return `<tr style="background:${stOpt.bg}"><td>${ai+1}</td><td style="text-align:right;padding:6px 10px">${a.name}${a.id?` <small style="color:#888">(${a.id})</small>`:""}</td><td>${stOpt.icon} ${stOpt.label}</td><td>${detail}</td><td>${r.notes||"—"}</td></tr>`;
    }).join("");
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>دوام الإداريين</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Noto Sans Arabic',Arial,sans-serif;padding:24px;direction:rtl}
    .hdr{text-align:center;margin-bottom:16px;padding-bottom:10px;border-bottom:3px solid #7c3aed}
    .hdr h1{font-size:18px;color:#7c3aed;font-weight:900}.hdr p{font-size:12px;color:#555;margin-top:3px}
    .stats{display:flex;gap:10px;justify-content:center;margin-bottom:14px;flex-wrap:wrap}
    .st{background:#f5f3ff;border:1px solid #ddd8fe;border-radius:8px;padding:7px 16px;text-align:center}
    .st span{display:block;font-size:20px;font-weight:900}.st small{font-size:10px;color:#555}
    table{width:100%;border-collapse:collapse;font-size:12px}
    th{background:#7c3aed;color:#fff;padding:7px;text-align:center}
    td{border:1px solid #e5e7eb;padding:5px;text-align:center}
    .footer{text-align:center;margin-top:16px;font-size:10px;color:#999}
    @media print{@page{size:A4;margin:1.5cm}}</style></head><body>
    <div class="hdr"><h1>${SP.name}</h1>
    <p>سجل دوام الإداريين — ${day.name} | ${day.dateM} م</p></div>
    <div class="stats">
      <div class="st"><span>${totalPresent(selDay)}</span><small>✅ حاضر</small></div>
      <div class="st"><span>${cnt(selDay,"متأخر")}</span><small>🌅 متأخر</small></div>
      <div class="st"><span>${cnt(selDay,"مستأذن")}</span><small>📋 مستأذن</small></div>
      <div class="st"><span>${cnt(selDay,"غائب")}</span><small>❌ غائب</small></div>
      <div class="st"><span>${cnt(selDay,"انسحاب")}</span><small>🚶 انسحاب</small></div>
    </div>
    <table><thead><tr><th>م</th><th>اسم الإداري</th><th>الحالة</th><th>التفاصيل</th><th>ملاحظات</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <div class="footer">تم الإصدار ${new Date().toLocaleDateString("ar-SA")} — بوابة ${SP.short} الإلكترونية</div>
    <script>window.onload=()=>window.print()</script></body></html>`);
  };

  /* ─── طباعة ملخص الأسبوع ─── */
  const printWeekSummary = (wk, wkAtt, title="ملخص الأسبوع") => {
    const getWSt = (ai,di) => (wkAtt[ai]?.[di]?.status) || "حاضر";
    const getWR  = (ai,di) => wkAtt[ai]?.[di] || {};
    const rows = admins.map((a,ai) => {
      const abs  = wk.days.filter((_,di) => getWSt(ai,di)==="غائب").length;
      const late = wk.days.filter((_,di) => getWSt(ai,di)==="متأخر").length;
      const exc  = wk.days.filter((_,di) => getWSt(ai,di)==="مستأذن").length;
      const wlk  = wk.days.filter((_,di) => getWSt(ai,di)==="انسحاب").length;
      const color = abs>0?"#fef2f2":late+wlk>0?"#fdf4ff":"#fff";
      const daysCells = wk.days.map((_,di)=>{
        const st=getWSt(ai,di); const r=getWR(ai,di);
        const ic = st==="حاضر"?"✅":st==="متأخر"?"🌅":st==="مستأذن"?"📋":st==="انسحاب"?"🚶":"❌";
        const subTxt = st==="متأخر"&&r.lateMin?`<br><small>${r.lateMin}د</small>`
          : st==="مستأذن"&&(r.excuseFrom||r.excuseTo)?`<br><small>${r.excuseFrom||""}${r.excuseTo?"→"+r.excuseTo:""}</small>`:"";
        return `<td>${ic}${subTxt}</td>`;
      }).join("");
      return `<tr style="background:${color}"><td>${ai+1}</td><td style="text-align:right;padding:5px 8px">${a.name}${a.id?` <small>(${a.id})</small>`:""}</td>
        ${daysCells}
        <td style="color:#ea580c;font-weight:bold">${late||"—"}</td>
        <td style="color:#2563eb;font-weight:bold">${exc||"—"}</td>
        <td style="color:#9333ea;font-weight:bold">${wlk||"—"}</td>
        <td style="color:#dc2626;font-weight:bold">${abs||"—"}</td></tr>`;
    }).join("");
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>${title}</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Noto Sans Arabic',Arial,sans-serif;padding:20px;direction:rtl}
    .hdr{text-align:center;margin-bottom:14px;padding-bottom:8px;border-bottom:3px solid #7c3aed}
    .hdr h1{font-size:16px;color:#7c3aed;font-weight:900}.hdr p{font-size:11px;color:#555;margin-top:2px}
    table{width:100%;border-collapse:collapse;font-size:10px}
    th{background:#7c3aed;color:#fff;padding:6px;text-align:center}
    td{border:1px solid #e5e7eb;padding:4px;text-align:center}
    .footer{text-align:center;margin-top:12px;font-size:9px;color:#aaa}
    @media print{@page{size:A4 landscape;margin:1cm}}</style></head><body>
    <div class="hdr"><h1>${SP.name}</h1>
    <p>${title} — ${wk.days[0]?.dateM} إلى ${wk.days[wk.days.length-1]?.dateM} م</p></div>
    <table><thead><tr><th>م</th><th>اسم الإداري</th>
    ${wk.days.map(d=>`<th>${d.name}</th>`).join("")}
    <th>🌅متأخر</th><th>📋مستأذن</th><th>🚶انسحاب</th><th>❌غائب</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <div class="footer">تم الإصدار ${new Date().toLocaleDateString("ar-SA")} — بوابة ${SP.short} الإلكترونية</div>
    <script>window.onload=()=>window.print()</script></body></html>`);
  };

  /* ─── طباعة من بداية العام ─── */
  const printYearReport = () => {
    const thisYear = archive.filter(e => {
      const d = new Date(e.archivedAt); return d.getFullYear() === printYear;
    });
    if (thisYear.length === 0 && !confirm("لا يوجد أرشيف لهذا العام. هل تريد طباعة الأسبوع الحالي فقط؟")) return;
    const allWeeks = [...thisYear.map(e => ({ wk: e.week, wkAtt: e.att })), { wk: week, wkAtt: att }];
    // تجميع إجماليات لكل إداري
    const summary = admins.map((a,ai) => {
      let totalAbs=0, totalLate=0, totalExc=0, totalWlk=0, totalLateMins=0;
      allWeeks.forEach(({ wk:wk_, wkAtt:wa }) => {
        wk_.days.forEach((_,di) => {
          const st = wa[ai]?.[di]?.status || "حاضر";
          const r = wa[ai]?.[di] || {};
          if (st==="غائب")   totalAbs++;
          if (st==="متأخر")  { totalLate++; totalLateMins += parseInt(r.lateMin||0); }
          if (st==="مستأذن") totalExc++;
          if (st==="انسحاب") totalWlk++;
        });
      });
      return { a, totalAbs, totalLate, totalExc, totalWlk, totalLateMins };
    });
    const rows = summary.map((s,i) => {
      const color = s.totalAbs>2?"#fef2f2":s.totalLate>3?"#fdf4ff":"#fff";
      return `<tr style="background:${color}"><td>${i+1}</td>
        <td style="text-align:right;padding:5px 10px">${s.a.name}${s.a.id?` <small>(${s.a.id})</small>`:""}</td>
        <td style="color:#ea580c;font-weight:bold">${s.totalLate||"—"}</td>
        <td style="color:#ea580c">${s.totalLateMins>0?s.totalLateMins+"د":"—"}</td>
        <td style="color:#2563eb;font-weight:bold">${s.totalExc||"—"}</td>
        <td style="color:#9333ea;font-weight:bold">${s.totalWlk||"—"}</td>
        <td style="color:#dc2626;font-weight:bold">${s.totalAbs||"—"}</td></tr>`;
    }).join("");
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>تقرير دوام الإداريين ${printYear}</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Noto Sans Arabic',Arial,sans-serif;padding:24px;direction:rtl}
    .hdr{text-align:center;margin-bottom:16px;padding-bottom:10px;border-bottom:3px solid #7c3aed}
    .hdr h1{font-size:18px;color:#7c3aed;font-weight:900}.hdr p{font-size:12px;color:#555;margin-top:3px}
    table{width:100%;border-collapse:collapse;font-size:12px}
    th{background:#7c3aed;color:#fff;padding:7px;text-align:center}
    td{border:1px solid #e5e7eb;padding:5px;text-align:center}
    .footer{text-align:center;margin-top:16px;font-size:10px;color:#999}
    @media print{@page{size:A4;margin:1.5cm}}</style></head><body>
    <div class="hdr"><h1>${SP.name}</h1>
    <p>تقرير دوام الإداريين التراكمي — عام ${printYear} م (${allWeeks.length} أسبوع)</p></div>
    <table><thead><tr>
      <th>م</th><th>اسم الإداري</th><th>🌅تأخر</th><th>دقائق تأخر</th><th>📋استئذان</th><th>🚶انسحاب</th><th>❌غياب</th>
    </tr></thead><tbody>${rows}</tbody></table>
    <div class="footer">تم الإصدار ${new Date().toLocaleDateString("ar-SA")} — بوابة ${SP.short} الإلكترونية</div>
    <script>window.onload=()=>window.print()</script></body></html>`);
  };

  const filtered = admins.map((a,i) => ({a,ai:i})).filter(({a}) => a.name.includes(searchQ));

  /* ─── JSX ─── */
  return (
    <div dir="rtl">
      {/* Header */}
      <div className="rounded-b-2xl p-6 mb-5 text-white shadow-xl" style={{ background:"linear-gradient(135deg,#7c3aed 0%,#5b21b6 100%)" }}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right">
            <div className="text-4xl mb-1">🏢</div>
            <h2 className="text-2xl font-black">سجل دوام الإداريين</h2>
            <p className="opacity-80 text-sm mt-1">{SP.name} — {new Date().getFullYear()}م</p>
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            <button onClick={printDay} className="bg-white text-purple-700 px-3 py-2 rounded-xl text-xs font-bold hover:bg-purple-50 shadow">🖨️ طباعة اليوم</button>
            <button onClick={() => setShowSummary(!showSummary)} className="bg-white text-indigo-700 px-3 py-2 rounded-xl text-xs font-bold hover:bg-indigo-50 shadow">📊 ملخص الأسبوع</button>
            <button onClick={() => setShowArchive(!showArchive)} className="bg-white text-amber-700 px-3 py-2 rounded-xl text-xs font-bold hover:bg-amber-50 shadow">📁 الأرشيف والتقارير</button>
            <button onClick={() => setShowAddAdmin(true)} className="bg-white text-green-700 px-3 py-2 rounded-xl text-xs font-bold hover:bg-green-50 shadow">➕ إضافة إداري</button>
            <button onClick={() => setShowImport(true)} className="bg-white text-blue-700 px-3 py-2 rounded-xl text-xs font-bold hover:bg-blue-50 shadow">📥 إكسل</button>
          </div>
        </div>
      </div>

      {/* إحصائيات اليوم */}
      {!showSummary && !showArchive && (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-4">
          {STATUS_OPTS.map(opt => (
            <div key={opt.val} className="rounded-2xl p-3 text-center border-2" style={{ background:opt.bg, borderColor:opt.brd }}>
              <div className="text-2xl font-black" style={{ color:opt.clr }}>{cnt(selDay,opt.val)}</div>
              <div className="text-xs font-bold mt-1" style={{ color:opt.clr }}>{opt.icon} {opt.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* تبويب الأيام */}
      {!showSummary && !showArchive && (
        <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
          {week.days.map((d,i) => (
            <button key={i} onClick={() => setSelDay(i)}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex-shrink-0 ${selDay===i?"bg-purple-600 text-white shadow-lg scale-105":"bg-white border-2 border-gray-200 text-gray-600 hover:border-purple-300"}`}>
              <div>{d.name}</div>
              <div className="text-xs opacity-70">{d.dateM}</div>
            </button>
          ))}
          <button onClick={() => setShowDatePick(!showDatePick)}
            className="px-3 py-2 rounded-xl text-xs font-bold bg-white border-2 border-dashed border-purple-300 text-purple-600 hover:bg-purple-50 flex-shrink-0">
            📅 تغيير الأسبوع
          </button>
        </div>
      )}

      {/* تغيير تاريخ الأسبوع */}
      {showDatePick && (
        <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-4 mb-4">
          <h3 className="font-bold text-purple-800 mb-3 text-sm">📅 تحديد أسبوع جديد</h3>
          <AdminWeekPicker week={week} setWeek={w => { setWeek(w); setShowDatePick(false); setSelDay(0); }} />
          <button onClick={() => setShowDatePick(false)} className="mt-2 text-xs text-gray-500 hover:text-gray-700">إلغاء</button>
        </div>
      )}

      {/* ملخص الأسبوع */}
      {showSummary && !showArchive && (
        <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-black text-purple-800">📊 ملخص دوام الأسبوع</h3>
            <div className="flex gap-2">
              <button onClick={() => printWeekSummary(week, att)} className="text-xs px-3 py-1.5 rounded-lg bg-purple-600 text-white font-bold">🖨️ طباعة</button>
              <button onClick={archiveWeek} className="text-xs px-3 py-1.5 rounded-lg bg-amber-500 text-white font-bold">📁 أرشفة</button>
              <button onClick={() => setShowSummary(false)} className="text-xs px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 font-bold">✕</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-purple-50">
                  <th className="p-2 text-right">م</th>
                  <th className="p-2 text-right">الإداري</th>
                  {week.days.map((d,i) => <th key={i} className="p-2 text-center">{d.name}</th>)}
                  <th className="p-2 text-center text-orange-700">متأخر</th>
                  <th className="p-2 text-center text-blue-700">مستأذن</th>
                  <th className="p-2 text-center text-purple-700">انسحاب</th>
                  <th className="p-2 text-center text-red-700">غائب</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((a,ai) => {
                  const s = weekStats(ai);
                  const bg = s.abs>0?"#fef2f2":s.wlk>0?"#fdf4ff":s.late>0?"#fef3c7":"#fff";
                  return (
                    <tr key={ai} style={{ background:bg }} className="border-t border-gray-100">
                      <td className="p-2 text-center text-gray-400">{ai+1}</td>
                      <td className="p-2 font-medium text-gray-800">{a.name}{a.id&&<span className="text-xs text-gray-400 mr-1">({a.id})</span>}</td>
                      {week.days.map((_,di) => {
                        const st = getStatus(ai,di); const r = getR(ai,di);
                        const opt = STATUS_OPTS.find(o=>o.val===st)||STATUS_OPTS[0];
                        return <td key={di} className="p-1 text-center">
                          <div>{opt.icon}</div>
                          {st==="متأخر"&&r.lateMin&&<div className="text-xs text-orange-500">{r.lateMin}د</div>}
                          {st==="انسحاب"&&r.exitTime&&<div className="text-xs text-purple-500">{r.exitTime}</div>}
                        </td>;
                      })}
                      <td className="p-2 text-center font-bold text-orange-600">{s.late||"—"}</td>
                      <td className="p-2 text-center font-bold text-blue-600">{s.exc||"—"}</td>
                      <td className="p-2 text-center font-bold text-purple-600">{s.wlk||"—"}</td>
                      <td className="p-2 text-center font-bold text-red-600">{s.abs||"—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* الأرشيف والتقارير */}
      {showArchive && (
        <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-amber-800 text-lg">📁 الأرشيف والتقارير التراكمية</h3>
            <button onClick={() => setShowArchive(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
          </div>
          {/* تقرير من بداية العام */}
          <div className="bg-amber-50 rounded-xl p-4 mb-4 border border-amber-200">
            <h4 className="font-bold text-amber-800 mb-3 text-sm">📋 طباعة تقرير من بداية العام</h4>
            <div className="flex gap-3 flex-wrap items-center">
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">السنة الميلادية</label>
                <select value={printYear} onChange={e => setPrintYear(parseInt(e.target.value))}
                  className="px-3 py-2 rounded-lg border border-amber-300 text-sm focus:outline-none bg-white">
                  {[2022,2023,2024,2025,2026,2027,2028].map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <button onClick={printYearReport} className="bg-amber-600 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-amber-700 mt-4">
                🖨️ طباعة التقرير التراكمي {printYear}
              </button>
            </div>
          </div>
          {/* قائمة الأرشيف */}
          <h4 className="font-bold text-gray-700 mb-2 text-sm">📂 الأسابيع المحفوظة ({archive.length} أسبوع)</h4>
          {archive.length === 0 ? (
            <div className="text-center py-6 text-gray-400 text-sm">لا يوجد أرشيف بعد. استخدم زر "أرشفة" في ملخص الأسبوع.</div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {archive.map((e,i) => {
                const d = new Date(e.archivedAt);
                return (
                  <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-2 border border-gray-100">
                    <div>
                      <div className="text-sm font-bold text-gray-800">{e.week.days[0]?.dateM} — {e.week.days[e.week.days.length-1]?.dateM}</div>
                      <div className="text-xs text-gray-400">تمت الأرشفة: {d.toLocaleDateString("ar-SA")}</div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => printWeekSummary(e.week, e.att, `ملخص أسبوع ${e.week.days[0]?.dateM}`)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-purple-600 text-white font-bold hover:bg-purple-700">🖨️</button>
                      <button onClick={() => { if(confirm("حذف هذا الأسبوع من الأرشيف؟")) setArchive(prev=>prev.filter((_,j)=>j!==i)); }}
                        className="text-xs px-2 py-1.5 rounded-lg bg-red-100 text-red-600 font-bold hover:bg-red-200">🗑️</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* جدول الحضور اليومي */}
      {!showSummary && !showArchive && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-purple-600 text-white px-4 py-3 text-center">
            <span className="font-black">{week.days[selDay]?.name}</span>
            <span className="mx-2 opacity-60">|</span>
            <span className="text-sm opacity-90">{week.days[selDay]?.dateM} م</span>
          </div>
          {/* بحث */}
          <div className="p-3 border-b border-gray-100">
            <input value={searchQ} onChange={e => setSearchQ(e.target.value)}
              placeholder="🔍 بحث عن إداري..." dir="rtl"
              className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm" />
          </div>
          {admins.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-5xl mb-3">👥</div>
              <div className="font-bold">لا يوجد إداريون مضافون بعد</div>
              <div className="text-sm mt-1">اضغط "إضافة إداري" أو استورد من إكسل</div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background:"#faf5ff" }}>
                    <th className="p-3 text-right text-xs font-bold text-gray-500 w-8">م</th>
                    <th className="p-3 text-right text-xs font-bold text-gray-500">الإداري</th>
                    <th className="p-3 text-center text-xs font-bold text-gray-500">الحالة</th>
                    <th className="p-3 text-center text-xs font-bold text-orange-700">التفاصيل</th>
                    <th className="p-3 text-center text-xs font-bold text-gray-500">وقت الخروج</th>
                    <th className="p-3 text-center text-xs font-bold text-gray-400">ملاحظات</th>
                    <th className="p-3 w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(({ a, ai }) => {
                    const r = getR(ai, selDay);
                    const st = r.status || "حاضر";
                    const opt = STATUS_OPTS.find(o => o.val === st) || STATUS_OPTS[0];
                    return (
                      <tr key={ai} style={{ background: opt.bg + "55" }} className="border-t border-gray-100">
                        <td className="p-2 text-center text-xs text-gray-400 font-bold">{ai+1}</td>
                        <td className="p-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: opt.brd }}></div>
                            <div>
                              <div className="font-medium text-gray-800 text-sm">{a.name}</div>
                              {a.id && <div className="text-xs text-gray-400">هوية: {a.id}</div>}
                            </div>
                          </div>
                        </td>
                        {/* الحالة */}
                        <td className="p-1.5">
                          <div className="flex flex-wrap gap-1 justify-center">
                            {STATUS_OPTS.map(o => (
                              <button key={o.val} onClick={() => upd(ai, selDay, "status", o.val)}
                                className="px-1.5 py-1 rounded-lg text-xs font-bold transition-all border-2"
                                style={{
                                  background: st===o.val ? o.bg : "#f9fafb",
                                  borderColor: st===o.val ? o.brd : "#e5e7eb",
                                  color: st===o.val ? o.clr : "#9ca3af",
                                }}>
                                {o.icon} {o.val === "انسحاب" ? "انسحاب" : o.val}
                              </button>
                            ))}
                          </div>
                        </td>
                        {/* التفاصيل */}
                        <td className="p-1.5 text-center">
                          {st === "متأخر" && (
                            <div className="flex items-center gap-1 justify-center">
                              <input type="number" min="1" max="180" placeholder="دقائق"
                                value={r.lateMin || ""}
                                onChange={e => upd(ai, selDay, "lateMin", e.target.value)}
                                className="w-16 px-2 py-1.5 rounded-lg border-2 border-orange-200 text-center text-xs font-bold focus:outline-none focus:border-orange-400 bg-orange-50" />
                              <span className="text-xs text-orange-600 font-bold">د</span>
                            </div>
                          )}
                          {st === "مستأذن" && (
                            <div className="space-y-1">
                              {/* وقت الاستئذان */}
                              <div className="flex items-center gap-1 justify-center">
                                <span className="text-xs text-blue-600 font-bold flex-shrink-0">من</span>
                                <input type="time"
                                  value={r.excuseFrom || ""}
                                  onChange={e => upd(ai, selDay, "excuseFrom", e.target.value)}
                                  className="flex-1 px-1.5 py-1 rounded-lg border-2 border-blue-200 text-xs font-bold focus:outline-none focus:border-blue-400 bg-blue-50 text-blue-700" />
                              </div>
                              <div className="flex items-center gap-1 justify-center">
                                <span className="text-xs text-blue-600 font-bold flex-shrink-0">إلى</span>
                                <input type="time"
                                  value={r.excuseTo || ""}
                                  onChange={e => upd(ai, selDay, "excuseTo", e.target.value)}
                                  className="flex-1 px-1.5 py-1 rounded-lg border-2 border-blue-200 text-xs font-bold focus:outline-none focus:border-blue-400 bg-blue-50 text-blue-700" />
                              </div>
                              {/* سبب الاستئذان */}
                              <select value={r.excuseReason || ""}
                                onChange={e => upd(ai, selDay, "excuseReason", e.target.value)}
                                className="px-2 py-1 rounded-lg border-2 border-blue-200 text-xs font-bold focus:outline-none bg-blue-50 text-blue-700 w-full">
                                <option value="">— السبب —</option>
                                {EXCUSE_REASONS.map(r => <option key={r}>{r}</option>)}
                              </select>
                              {r.excuseReason === "أخرى" && (
                                <input type="text" placeholder="اذكر السبب..."
                                  value={r.excuseOther || ""}
                                  onChange={e => upd(ai, selDay, "excuseOther", e.target.value)}
                                  className="w-full px-2 py-1 rounded-lg border-2 border-blue-200 text-xs focus:outline-none focus:border-blue-400" />
                              )}
                            </div>
                          )}
                          {st === "غائب" && <span className="text-red-400 text-lg">❌</span>}
                          {st === "حاضر" && <span className="text-green-400 text-lg">✅</span>}
                          {st === "انسحاب" && <span className="text-xs text-purple-600 font-bold">خروج بدون إذن</span>}
                        </td>
                        {/* وقت الخروج */}
                        <td className="p-1.5 text-center">
                          {(st === "مستأذن" || st === "انسحاب") && (
                            <input type="time"
                              value={r.exitTime || ""}
                              onChange={e => upd(ai, selDay, "exitTime", e.target.value)}
                              className="px-2 py-1 rounded-lg border-2 border-gray-200 text-xs focus:outline-none focus:border-purple-400 text-center" />
                          )}
                          {(st === "حاضر" || st === "غائب" || st === "متأخر") && <span className="text-gray-200 text-lg">—</span>}
                        </td>
                        {/* ملاحظات */}
                        <td className="p-1.5">
                          <input type="text" placeholder="ملاحظة..."
                            value={r.notes || ""}
                            onChange={e => upd(ai, selDay, "notes", e.target.value)}
                            className="w-full px-2 py-1 rounded-lg border-2 border-gray-200 text-xs focus:outline-none focus:border-purple-400 text-center"
                            style={{ minWidth:"80px" }} />
                        </td>
                        <td className="p-1 text-center">
                          <button onClick={() => delAdmin(ai)}
                            style={{ background:"#fee2e2", border:"1px solid #fca5a5",
                                     borderRadius:8, color:"#dc2626", cursor:"pointer",
                                     fontSize:11, fontWeight:800, padding:"3px 8px",
                                     fontFamily:"'Cairo',sans-serif" }}
                            title="حذف الإداري">🗑️ حذف</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* نافذة إضافة إداري */}
      {showAddAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black text-gray-800 text-lg">➕ إضافة إداري</h3>
              <button onClick={() => setShowAddAdmin(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">الاسم <span className="text-red-500">*</span></label>
                <input type="text" value={newName} onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key==="Enter"&&addAdmin()}
                  placeholder="اسم الإداري رباعياً"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm" dir="rtl" autoFocus />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">رقم الهوية <span className="text-gray-400">(اختياري)</span></label>
                <input type="text" value={newId} onChange={e => setNewId(e.target.value)}
                  placeholder="رقم الهوية الوطنية"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm" dir="rtl" />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={addAdmin} className="flex-1 bg-purple-600 text-white py-2.5 rounded-xl font-bold hover:bg-purple-700">إضافة</button>
              <button onClick={() => { setShowAddAdmin(false); setNewName(""); setNewId(""); }} className="px-4 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200">إلغاء</button>
            </div>
          </div>
        </div>
      )}

      {/* نافذة استيراد إكسل */}
      {showImport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black text-gray-800 text-lg">📥 استيراد من إكسل</h3>
              <button onClick={() => setShowImport(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
            </div>
            <div className="bg-blue-50 rounded-xl p-3 text-sm text-blue-700 mb-4 font-medium">
              يجب أن يحتوي الملف على عمود بأسماء الإداريين. سيتم إضافة الأسماء الجديدة تلقائياً.
            </div>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-purple-300 rounded-xl p-8 cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all">
              <div className="text-4xl mb-2">📂</div>
              <div className="font-bold text-gray-700">اضغط لاختيار ملف إكسل</div>
              <div className="text-xs text-gray-400 mt-1">يدعم .xlsx و .xls</div>
              <input type="file" accept=".xlsx,.xls" className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) handleImportXLSX(f); }} />
            </label>
            <button onClick={() => setShowImport(false)} className="w-full mt-3 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200">إلغاء</button>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminWeekPicker({ week, setWeek }) {
  const [startDate, setStartDate] = useState("");
  const generate = () => {
    if (!startDate) return;
    const d = new Date(startDate);
    const DAYS = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
    setWeek({
      days: DAYS.map((name, i) => {
        const nd = new Date(d); nd.setDate(d.getDate() + i);
        return { name, dateM: nd.toLocaleDateString("ar-SA-u-nu-latn", { year:"numeric", month:"2-digit", day:"2-digit" }) };
      })
    });
  };
  return (
    <div className="flex gap-2 flex-wrap items-end">
      <div>
        <label className="text-xs font-bold text-gray-600 block mb-1">تاريخ أول الأسبوع (الأحد)</label>
        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
          className="px-3 py-2 rounded-xl border-2 border-purple-200 text-sm focus:outline-none focus:border-purple-400" />
      </div>
      <button onClick={generate} className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-purple-700">تطبيق</button>
    </div>
  );
}


const toArNum = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

function AdminMegaNav({ groups, pageById, page, onNavigate }) {
  const [open, setOpen] = useState(null);
  const [q, setQ] = useState("");
  const wrapRef = useRef(null);
  const tRef = useRef(null);

  useEffect(() => {
    const onDown = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(null); };
    const onKey = e => { if (e.key === "Escape") { setOpen(null); setQ(""); } };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, []);
  useEffect(() => { setOpen(null); setQ(""); }, [page]);

  const clearT = () => { if (tRef.current) { clearTimeout(tRef.current); tRef.current = null; } };
  const hoverOpen = title => { clearT(); if (open && open !== "__search") setOpen(title); else tRef.current = setTimeout(() => setOpen(title), 140); };
  const hoverLeave = () => { clearT(); if (open !== "__search") tRef.current = setTimeout(() => setOpen(null), 260); };
  const go = id => { clearT(); setOpen(null); setQ(""); onNavigate(id); };

  const curGroup = groups.find(g => g.ids.includes(page));
  const curPage = pageById[page];
  const openGroup = groups.find(g => g.title === open);

  const allTools = groups.flatMap(g => g.ids.map(id => pageById[id]).filter(Boolean).map(p => ({ ...p, g })));
  const term = q.trim();
  const results = term ? allTools.filter(p => p.label.includes(term) || (NAV_TOOL_DESC[p.id] || "").includes(term) || p.g.title.includes(term)) : [];

  const renderTool = (p, g, i, showTag) => {
    const s = navStyleOf(g);
    return (
      <button key={p.id} onClick={() => go(p.id)}
        className={`mnav-tool ${page === p.id ? "active" : ""}`}
        style={{ "--soft": s.soft + "99", "--gc": s.grad[1], "--gc2": s.grad[0] + "55" }}>
        <Sticker icon={p.icon} grad={s.grad} rot={stickerRot(i)} />
        <div className="tt">
          <b>{p.label}</b>
          <small>{NAV_TOOL_DESC[p.id] || g.title}</small>
          {showTag && <span className="mnav-tag" style={{ background:s.soft, color:s.grad[1] }}>{g.icon} {g.title}</span>}
        </div>
      </button>
    );
  };

  return (
    <div className="mnav" ref={wrapRef} onMouseLeave={hoverLeave} onMouseEnter={clearT}>
      <style>{MNAV_CSS}</style>
      <div className="mnav-bar">
        <button className="mnav-home" onClick={() => go("home")}>
          <span className="ico">🏡</span>الرئيسية
        </button>

        <div className="mnav-groups">
          {groups.map(g => {
            const s = navStyleOf(g);
            const isOpen = open === g.title;
            const isCur = curGroup && curGroup.title === g.title;
            return (
              <button key={g.title}
                className={`mnav-trg ${isOpen ? "open" : ""} ${isCur ? "cur" : ""}`}
                style={{ "--gc": `linear-gradient(90deg, ${s.grad[0]}, ${s.grad[1]})`, color: isCur ? s.grad[1] : undefined }}
                onMouseEnter={() => hoverOpen(g.title)}
                onClick={() => { clearT(); setOpen(isOpen ? null : g.title); }}
                aria-expanded={isOpen}>
                <span className="gico" style={{ background:`linear-gradient(135deg, ${s.grad[0]}, ${s.grad[1]})`, boxShadow:`0 5px 12px -5px ${s.grad[1]}` }}>{g.icon}</span>
                {s.short || g.title}
                <span className="cnt" style={{ background:s.soft, color:s.grad[1] }}>{toArNum(g.ids.length)}</span>
                <span className="chev">▼</span>
              </button>
            );
          })}
        </div>

        <div className="mnav-search">
          <span className="s-ico">🔍</span>
          <input value={q} placeholder="ابحث عن أداة…"
            onChange={e => { setQ(e.target.value); setOpen(e.target.value.trim() ? "__search" : null); }}
            onFocus={() => { if (q.trim()) setOpen("__search"); }}
            onKeyDown={e => { if (e.key === "Enter" && results[0]) go(results[0].id); }} />
        </div>
      </div>

      {curPage && page !== "home" && (
        <div className="mnav-crumb">
          <span>🏡 الرئيسية</span><span>‹</span>
          {curGroup && <><span className="dot" style={{ background:navStyleOf(curGroup).grad[1] }}></span><span>{curGroup.title}</span><span>‹</span></>}
          <b>{curPage.icon} {curPage.label}</b>
        </div>
      )}

      {openGroup && (() => {
        const s = navStyleOf(openGroup);
        const tools = openGroup.ids.map(id => pageById[id]).filter(Boolean);
        return (
          <div className="mnav-panel" key={openGroup.title}>
            <div className="mnav-side" style={{ background:`linear-gradient(160deg, ${s.grad[0]}, ${s.grad[1]})` }}>
              <div className="big">{openGroup.icon}</div>
              <h3>{openGroup.title}</h3>
              <p>{s.desc}</p>
              <span className="pill">{toArNum(tools.length)} أدوات</span>
            </div>
            <div className="mnav-grid">
              {tools.map((p, i) => renderTool(p, openGroup, i, false))}
            </div>
          </div>
        );
      })()}

      {open === "__search" && term && (
        <div className="mnav-panel search">
          <div className="mnav-grid">
            {results.length ? results.map((p, i) => renderTool(p, p.g, i, true))
              : <div className="mnav-empty">لا توجد أداة تطابق «{term}»</div>}
          </div>
        </div>
      )}
    </div>
  );
}


const AG_REM = [5, 10, 15, 30, 60];

const AG_DUR = [15, 30, 45, 60, 90];

const AG_REP = [["none", "مرة واحدة"], ["daily", "كل يوم دراسي"], ["weekly", "أسبوعياً"]];

const agDayName = k => agDate(k).toLocaleDateString("ar-SA", { weekday: "long" });

const agHij = k => { try { return agDate(k).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long" }); } catch { return ""; } };

function AgForm({ init, teachers, onClose }) {
  const [f, setF] = useState(() => init || { type: "visit", title: "", who: "", place: "", date: agKey(new Date()), time: "", dur: 30, remind: 15, repeat: "none", notes: "" });
  const [err, setErr] = useState("");
  const set = (k, v) => setF(x => ({ ...x, [k]: v }));
  const T = agType(f.type);
  const names = (teachers || []).map(t => typeof t === "string" ? t : t && t.name).filter(Boolean);
  const save = () => {
    if (!f.time) { setErr("حدّد وقت المهمة حتى يصلك التنبيه."); return; }
    if (!f.date) { setErr("حدّد تاريخ المهمة."); return; }
    const title = (f.title || "").trim() || (f.type === "visit" && f.who ? `زيارة صفية — ${f.who}` : T.l);
    const t = { ...f, title, id: f.id || `ag${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, at: f.at || Date.now() };
    agSave(S => ({ ...S, tasks: f.id ? S.tasks.map(x => x.id === f.id ? t : x) : [...S.tasks, t] }));
    onClose();
  };
  const hide = () => {
    if (!window.confirm(f.repeat !== "none" ? "إخفاء هذه المهمة المتكررة من كل الأيام؟" : "إخفاء هذه المهمة؟")) return;
    agSave(S => ({ ...S, tasks: S.tasks.map(x => x.id === f.id ? { ...x, deleted: true, deletedAt: Date.now() } : x) }));
    onClose();
  };
  useEffect(() => { const k = e => { if (e.key === "Escape") onClose(); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return <div className="ag-ov" dir="rtl" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="ag-md" role="dialog" aria-modal="true" aria-label={f.id ? "تعديل مهمة" : "مهمة جديدة"}>
      <div className="ag-md-h"><b>{f.id ? "✎ تعديل مهمة" : "＋ مهمة جديدة"}</b><button className="ag-btn ag-ghost" onClick={onClose} aria-label="إغلاق">✕</button></div>
      <div className="ag-md-b">
        <div className="ag-f"><label>نوع المهمة</label>
          <div className="ag-chips">{AG_TYPES.map(t => <button key={t.id} type="button" className={`ag-chip ${f.type === t.id ? "on" : ""}`} onClick={() => set("type", t.id)}>{t.ic} {t.l}</button>)}</div>
        </div>
        <div className="ag-f"><label htmlFor="ag-title">عنوان المهمة</label><input id="ag-title" className="ag-in" value={f.title} onChange={e => set("title", e.target.value)} placeholder={T.ph} /></div>
        <div className="ag-2">
          <div className="ag-f"><label htmlFor="ag-who">{T.who}</label>
            <input id="ag-who" className="ag-in" list="ag-teachers" value={f.who} onChange={e => set("who", e.target.value)} placeholder={f.type === "visit" ? "اكتب أو اختر اسم المعلم" : ""} />
            <datalist id="ag-teachers">{names.map(n => <option key={n} value={n} />)}</datalist>
          </div>
          <div className="ag-f"><label htmlFor="ag-place">المكان / الدور / الفصل</label><input id="ag-place" className="ag-in" value={f.place} onChange={e => set("place", e.target.value)} placeholder="مثال: الدور الثاني — ٢/٣" /></div>
        </div>
        <div className="ag-2">
          <div className="ag-f"><label htmlFor="ag-date">التاريخ</label><input id="ag-date" type="date" className="ag-in" value={f.date} onChange={e => set("date", e.target.value)} /></div>
          <div className="ag-f"><label htmlFor="ag-time">الوقت</label><input id="ag-time" type="time" className="ag-in" value={f.time} onChange={e => { set("time", e.target.value); setErr(""); }} /></div>
        </div>
        <div className="ag-f"><label>نبّهني قبل الموعد بـ</label>
          <div className="ag-chips">{AG_REM.map(m => <button key={m} type="button" className={`ag-chip ${+f.remind === m ? "on" : ""}`} onClick={() => set("remind", m)}>{m === 60 ? "ساعة" : `${agAr(m)} دقيقة`}</button>)}</div>
        </div>
        <div className="ag-2">
          <div className="ag-f"><label>المدة المتوقعة</label>
            <div className="ag-chips">{AG_DUR.map(m => <button key={m} type="button" className={`ag-chip ${+f.dur === m ? "on" : ""}`} onClick={() => set("dur", m)}>{agAr(m)} د</button>)}</div>
          </div>
          <div className="ag-f"><label>التكرار</label>
            <div className="ag-chips">{AG_REP.map(([v, l]) => <button key={v} type="button" className={`ag-chip ${f.repeat === v ? "on" : ""}`} onClick={() => set("repeat", v)}>{l}</button>)}</div>
          </div>
        </div>
        <div className="ag-f"><label htmlFor="ag-notes">ملاحظات</label><textarea id="ag-notes" className="ag-in" rows={2} value={f.notes} onChange={e => set("notes", e.target.value)} placeholder="اختياري" /></div>
        {err && <div className="ag-err">{err}</div>}
      </div>
      <div className="ag-md-f">
        <button className="ag-btn ag-add" onClick={save}>{f.id ? "حفظ التعديل" : "إضافة المهمة"}</button>
        <button className="ag-btn ag-ic" onClick={onClose}>إلغاء</button>
        {f.id && <button className="ag-btn ag-ic" style={{ marginInlineStart: "auto", color: "#b91c1c", borderColor: "#fecaca" }} onClick={hide}>إخفاء المهمة</button>}
      </div>
    </div>
  </div>;
}

function AgendaBoard({ uk, teachers, navigate }) {
  const key = agUk(uk);
  const S = useAgenda(key);
  const today = agKey(new Date());
  const [dk, setDk] = useState(today);
  const [form, setForm] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [perm, setPerm] = useState(() => ("Notification" in window ? Notification.permission : "na"));
  const [snd, setSnd] = useState(() => { try { return localStorage.getItem("ag_sound") !== "off"; } catch { return true; } });
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 15000); return () => clearInterval(t); }, []);
  if (!S) return <div className="ag" dir="rtl"><style>{AG_CSS}</style><div className="ag-box"><div className="ag-hd"><h3>🗓️ مفكرتي اليومية</h3><span className="ag-pill">جارٍ التحميل…</span></div></div></div>;

  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return agKey(d); });
  const todayL = agDay(S, today);
  const L = agDay(S, dk);
  const alerts = agAlerts(S, now);
  const doneN = todayL.filter(o => o.done).length;
  const next = todayL.find(o => ["wait", "soon", "now"].includes(agPhase(o, now)));
  const toggle = o => agSave(X => { const d = { ...X.done }; if (d[o.ok]) delete d[o.ok]; else d[o.ok] = Date.now(); return { ...X, done: d }; });
  const askPerm = async () => { try { const p = await Notification.requestPermission(); setPerm(p); if (p === "granted") agChime(); } catch {} };
  const toggleSnd = () => { const v = !snd; setSnd(v); try { localStorage.setItem("ag_sound", v ? "on" : "off"); } catch {} if (v) agChime(); };
  const openNew = () => setForm({ type: "visit", title: "", who: "", place: "", date: dk, time: "", dur: 30, remind: 15, repeat: "none", notes: "" });

  // شريط الوقت
  const mins = L.map(o => agMin(o.time));
  const s0 = Math.max(0, Math.min(390, ...(mins.length ? mins.map(m => m - 20) : [390])));
  const e0 = Math.min(1440, Math.max(840, ...(L.length ? L.map(o => agMin(o.time) + (o.dur || 30) + 20) : [840])));
  const pos = m => `calc(16px + (100% - 32px) * ${(m - s0) / (e0 - s0)})`;
  const nowMin = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  const step = e0 - s0 > 600 ? 120 : 60; const ticks = []; for (let h = Math.ceil(s0 / step) * step; h <= e0; h += step) ticks.push(h);
  let lastP = -1, lane = 0;
  const marks = L.map(o => { const p = (agMin(o.time) - s0) / (e0 - s0); lane = lastP >= 0 && p - lastP < .07 ? 1 - lane : 0; lastP = p; return { o, lane }; });

  return <div className="ag" dir="rtl"><style>{AG_CSS}</style>
    <div className="ag-box">
      <div className="ag-hd">
        <h3>🗓️ مفكرتي اليومية</h3>
        <span className="ag-pill">{agDayName(today)} {agHij(today)}</span>
        {todayL.length > 0 && <span className="ag-pill" style={{ background: doneN === todayL.length ? "#16a34a" : undefined }}>✓ أنجزت {agAr(doneN)} من {agAr(todayL.length)}</span>}
        <span style={{ marginInlineStart: "auto" }} className="flex gap-2 flex-wrap items-center">
          {perm !== "na" && perm !== "granted" && <button className="ag-btn ag-ghost" onClick={askPerm} title={perm === "denied" ? "الإشعارات محظورة من إعدادات المتصفح" : ""}>{perm === "denied" ? "🔕 الإشعارات محظورة" : "🔔 فعّل إشعارات المتصفح"}</button>}
          <button className="ag-btn ag-ghost" onClick={toggleSnd} aria-pressed={snd}>{snd ? "🔊 الصوت يعمل" : "🔇 الصوت مغلق"}</button>
          <button className="ag-btn ag-add" onClick={openNew}>＋ مهمة جديدة</button>
        </span>
      </div>

      <div className="ag-body">
        {alerts.map(({ o, ph }) => <AgAlertCard key={o.ok + ph} o={o} ph={ph} now={now} />)}

        <div className="ag-top">
          <div className="ag-next">
            {next ? <>
              <small>{agPhase(next, now) === "now" ? "جارية الآن" : "المهمة القادمة"} • {agFmt(next.time)}</small>
              <b>{agType(next.type).ic} {next.title}</b>
              <div className="ag-cd">{agPhase(next, now) === "now" ? "الآن" : `بعد ${agLeft(next.ts - now)}`}</div>
              <span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{[next.who, next.place, `تنبيه قبلها بـ ${agAr(next.remind ?? 15)} د`].filter(Boolean).join(" • ")}</span>
            </> : todayL.length ? <>
              <small>اليوم</small><b>لا مهام متبقية اليوم 🎉</b>
              <span style={{ fontSize: 13, fontWeight: 800, color: "#64748b" }}>أنجزت {agAr(doneN)} من {agAr(todayL.length)}{todayL.length - doneN > 0 ? ` • فاتت ${agAr(todayL.length - doneN)} دون تأشير` : ""}</span>
            </> : <>
              <small>اليوم</small><b>لا مهام مسجلة لليوم</b>
              <span style={{ fontSize: 13, fontWeight: 800, color: "#64748b" }}>أضف زيارة أو جولة، وسيظهر لك تنبيه هنا قبل موعدها.</span>
            </>}
          </div>
          <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
            <div style={{ fontSize: 12.5, fontWeight: 900, color: "#334155" }}>الأيام القادمة</div>
            <div className="ag-week">
              {days.map(k => { const n = agDay(S, k).length; const g = agDate(k).getDay(); return (
                <button key={k} className={`ag-day ${k === dk ? "on" : ""} ${g >= 5 ? "off" : ""} ${n ? "has" : ""}`} onClick={() => setDk(k)} aria-pressed={k === dk}>
                  <span>{k === today ? "اليوم" : agDayName(k).replace("ال", "")}</span><b>{agAr(agDate(k).getDate())}</b><i>{n ? agAr(n) : ""}</i>
                </button>); })}
            </div>
            {dk !== today && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#0f766e" }}>تعرض الآن مهام {agDayName(dk)} {agHij(dk)}</div>}
          </div>
        </div>

        {L.length > 0 && <div className="ag-rail" aria-hidden="true">
          <div className="ag-axis" />
          {ticks.map((h, i) => <span key={h} className={`ag-tick ${i % 2 ? "odd" : ""}`} style={{ right: pos(h) }}>{agFmt(`${Math.floor(h / 60)}:00`).replace(":٠٠", "")}</span>)}
          {L.map(o => <span key={"s" + o.ok} className="ag-span" style={{ right: pos(agMin(o.time)), width: `calc((100% - 32px) * ${(o.dur || 30) / (e0 - s0)})`, background: agType(o.type).c }} />)}
          {marks.map(({ o, lane }) => { const T = agType(o.type); return (
            <button key={o.ok} className={`ag-mk ${o.done ? "dn" : ""}`} style={{ right: pos(agMin(o.time)), top: lane ? 30 : 8 }} onClick={() => setForm(S.tasks.find(t => t.id === o.id))} tabIndex={-1}>
              <em style={{ background: T.bg, color: T.c }}>{o.done ? "✓" : T.ic}</em>
              {!lane && <small style={{ color: T.c }}>{agFmt(o.time)}</small>}
            </button>); })}
          {dk === today && nowMin >= s0 && nowMin <= e0 && <span className="ag-now" style={{ right: pos(nowMin) }} />}
        </div>}

        <div className="ag-list">
          {L.length ? L.map(o => { const T = agType(o.type); const ph = dk === today ? agPhase(o, now) : (o.done ? "done" : dk < today ? "late" : "wait"); return (
            <div key={o.ok} className={`ag-row ${ph}`}>
              <button className={`ag-ck ${o.done ? "y" : ""}`} onClick={() => toggle(o)} aria-label={o.done ? "إلغاء التأشير" : "تأشير كمنجزة"}>{o.done ? "✓" : ""}</button>
              <div className="ag-time">{agFmt(o.time)}</div>
              <div style={{ minWidth: 0 }}>
                <div className="ag-tt">{T.ic} {o.title}</div>
                <div className="ag-meta">
                  <span className="ag-tag" style={{ background: T.bg, color: T.c }}>{T.l}</span>
                  {o.who && <span>👤 {o.who}</span>}
                  {o.place && <span>📍 {o.place}</span>}
                  {o.repeat !== "none" && o.repeat && <span>🔁 {o.repeat === "daily" ? "يومي" : "أسبوعي"}</span>}
                  <span>⏰ قبلها {agAr(o.remind ?? 15)} د</span>
                  {ph === "late" && <span className="ag-tag" style={{ background: "#fee2e2", color: "#b91c1c" }}>فات موعدها</span>}
                  {ph === "now" && <span className="ag-tag" style={{ background: "#fee2e2", color: "#b91c1c" }}>جارية الآن</span>}
                  {ph === "soon" && <span className="ag-tag" style={{ background: "#fef3c7", color: "#92400e" }}>بعد {agLeft(o.ts - now)}</span>}
                </div>
                {o.notes && <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginTop: 3 }}>📝 {o.notes}</div>}
              </div>
              <div className="ag-acts">
                {o.type === "visit" && navigate && <button className="ag-ic" onClick={() => navigate("classvisits")}>الزيارات الصفية</button>}
                <button className="ag-ic" onClick={() => setForm(S.tasks.find(t => t.id === o.id))}>✎ تعديل</button>
              </div>
            </div>); }) : <div className="ag-empty">
              لا مهام في {dk === today ? "هذا اليوم" : agDayName(dk)}.
              <div style={{ marginTop: 10 }}><button className="ag-btn ag-add" onClick={openNew}>＋ أضف مهمة</button></div>
            </div>}
        </div>
      </div>
    </div>
    {form && <AgForm init={form} teachers={teachers} onClose={() => setForm(null)} />}
  </div>;
}


function AnnFxPanel({ hlC, setHlC, hlA, setHlA, hlM, setHlM, doHl, wrapSel, wrapIn, exec, unFx, saveSel, onClose }) {
  const HLC = ["#fde047", "#86efac", "#7dd3fc", "#f9a8d4", "#fdba74", "#c4b5fd", "#d4a017", "#94a3b8"];
  const B = ({ t, on, children, st }) => <button type="button" title={t} onMouseDown={e => e.preventDefault()} onClick={on} style={{ border: "1.5px solid #e2e8f0", background: "#fff", borderRadius: 10, padding: "5px 10px", fontSize: 12.5, fontWeight: 800, cursor: "pointer", fontFamily: "inherit", color: "#0f1e3d", ...st }}>{children}</button>;
  const H = ({ children }) => <div style={{ fontSize: 12, fontWeight: 900, color: "#b08d57", margin: "6px 0 4px", gridColumn: "1/-1" }}>{children}</div>;
  const row = { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" };
  const prev = hlM === "half" ? { backgroundImage: `linear-gradient(transparent 55%, ${hlC}${Math.round(hlA * 255).toString(16).padStart(2, "0")} 55%)` } : hlM === "wave" ? { textDecoration: `underline wavy ${hlC}`, textUnderlineOffset: 5 } : { background: hlC + Math.round(hlA * 255).toString(16).padStart(2, "0") };
  return <div dir="rtl" onMouseDown={e => { if (e.target.tagName !== "INPUT") e.preventDefault(); }} style={{ background: "linear-gradient(180deg,#fffdf5,#fff)", borderBottom: "1.5px solid #f1e3b0", padding: "8px 12px", display: "grid", gap: 4 }}>
    <div style={{ display: "flex", alignItems: "center" }}><b style={{ flex: 1, color: "#0f1e3d", fontSize: 13.5 }}>✨ التحرير المتقدم <small style={{ color: "#64748b", fontWeight: 700 }}>— حدّد جزءاً من النص ثم اختر</small></b><B t="إغلاق" on={onClose}>✕</B></div>
    <H>🖍️ التظليل</H>
    <div style={row}>{HLC.map(c => <button key={c} type="button" onClick={() => setHlC(c)} title="لون التظليل" style={{ width: 26, height: 26, borderRadius: 999, background: c, border: hlC === c ? "3px solid #0f1e3d" : "2px solid #fff", boxShadow: "0 0 0 1px #cbd5e1", cursor: "pointer" }} />)}
      <input type="color" value={hlC} onChange={e => setHlC(e.target.value)} title="لون مخصص" style={{ width: 30, height: 28, border: "none", background: "none", cursor: "pointer" }} />
      <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 800 }}>الدرجة<input type="range" min="0.12" max="0.8" step="0.04" value={hlA} onChange={e => setHlA(+e.target.value)} style={{ width: 110 }} /><small>{hlA <= .25 ? "خفيف" : hlA <= .5 ? "متوسط" : "قوي"}</small></label></div>
    <div style={row}>{[["full", "كامل"], ["half", "نصف سفلي (قلم تظليل)"], ["wave", "خط متموج"]].map(([k, l]) => <B key={k} t={l} on={() => setHlM(k)} st={hlM === k ? { background: "#0f1e3d", color: "#fde68a", borderColor: "#0f1e3d" } : null}>{l}</B>)}
      <span style={{ fontSize: 13, fontWeight: 800, padding: "2px 8px", borderRadius: 4, ...prev }}>معاينة التظليل</span>
      <B t="تظليل" on={() => doHl(false)} st={{ background: "#0f1e3d", color: "#fff" }}>🖍️ ظلّل</B><B t="يُرسم التظليل تدريجياً عند فتح الإعلان" on={() => doHl(true)}>✍️ تظليل متحرك</B></div>
    <H>🔠 مؤثرات النص</H>
    <div style={row}>
      <B t="ظل" on={() => wrapIn('<span style="text-shadow:0 2px 6px rgba(15,30,61,.35)">', "</span>")}>ظل</B>
      <B t="توهج ذهبي" on={() => wrapIn('<span style="text-shadow:0 0 8px rgba(212,160,23,.75),0 0 2px rgba(212,160,23,.9);font-weight:800">', "</span>")} st={{ textShadow: "0 0 6px #d4a017" }}>توهج</B>
      <B t="تدرّج كحلي ذهبي" on={() => wrapIn('<span style="background:linear-gradient(90deg,#0f1e3d,#b08d57);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:900">', "</span>")}><span style={{ background: "linear-gradient(90deg,#0f1e3d,#b08d57)", WebkitBackgroundClip: "text", color: "transparent" }}>تدرّج</span></B>
      <B t="لمعان متحرك" on={() => wrapIn('<span class="ann-shine">', "</span>")}>✦ لمعان</B>
      <B t="خط مفرّغ" on={() => wrapIn('<span style="-webkit-text-stroke:1px #0f1e3d;color:transparent;font-weight:900">', "</span>")}>مفرّغ</B>
      <B t="شطب" on={() => exec("strikeThrough")}><s>شطب</s></B>
      <B t="مرتفع" on={() => exec("superscript")}>س²</B><B t="منخفض" on={() => exec("subscript")}>س₂</B>
      <B t="ملصق كحلي" on={() => wrapIn('<span style="background:#0f1e3d;color:#fde68a;border-radius:999px;padding:1px 12px;font-weight:900">', "</span>")} st={{ background: "#0f1e3d", color: "#fde68a" }}>شارة</B>
      <B t="إطار حول الكلمة" on={() => wrapIn('<span style="border:1.5px solid #d4a017;border-radius:8px;padding:0 6px">', "</span>")}>إطار</B></div>
    <H>👁️ التحكم في إظهار النص</H>
    <div style={row}>
      <B t="يظهر النص ضبابياً ويتضح عند الضغط أو المرور" on={() => wrapIn('<span class="ann-sp" tabindex="0" title="اضغط لإظهار النص">', "</span>")}>🌫️ يظهر بالضغط</B>
      <B t="قسم يُطوى ويُفتح بعنوان" on={() => { const t = prompt("عنوان القسم القابل للطي:", "اضغط لعرض التفاصيل"); if (t == null) return; wrapSel(`<details class="ann-det"><summary>${t.replace(/[<>]/g, "")}</summary><div>`, "</div></details><p></p>", "اكتب التفاصيل هنا…"); }}>📂 قسم قابل للطي</B>
      <B t="يظهر بتلاشٍ تدريجي عند فتح الإعلان" on={() => wrapIn('<span class="ann-fade" style="display:inline-block">', "</span>")}>🌅 ظهور تدريجي</B>
      <B t="نبض للفت الانتباه" on={() => wrapIn('<span class="ann-pulse">', "</span>")}>💓 نبض</B></div>
    <H>🗂️ صناديق وزخارف</H>
    <div style={row}>{[["note", "ℹ️ ملاحظة"], ["warn", "⚠️ تنبيه"], ["imp", "❗ هام"], ["ok", "✅ إنجاز"], ["gold", "🏅 إطار ذهبي"], ["navy", "🔷 كحلي رسمي"]].map(([k, l]) => <B key={k} t={l} on={() => wrapSel(`<div class="ann-box ${k}">`, "</div><p></p>", l + ": ")}>{l}</B>)}
      <B t="اقتباس" on={() => wrapSel('<div class="ann-quote">', "</div><p></p>", "نص الاقتباس")}>❝ اقتباس</B>
      <B t="فاصل زخرفي" on={() => exec("insertHTML", '<hr class="ann-hr" /><p></p>')}>〰️ فاصل</B>
      <B t="تباعد أسطر أوسع" on={() => wrapSel('<div style="line-height:2.2">', "</div>")}>↕️ تباعد</B>
      <B t="إزالة التنسيق عن الجزء المحدد" on={unFx} st={{ color: "#b91c1c", borderColor: "#fecaca" }}>🧹 إزالة التنسيق</B></div>
  </div>;
}


const annTitleHtml = a => a && a.titleHtml ? annTitleClean(a.titleHtml) : String((a && a.title) || "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

function AnnTitleFx({ val, setVal }) {
  const ref = useRef(null); const C = ["#0f1e3d", "#d4a017", "#b08d57", "#dc2626", "#0d9488", "#2563eb", "#7c3aed", "#059669", "#db2777"];
  useEffect(() => { if (ref.current) ref.current.innerHTML = val.titleHtml ? annTitleClean(val.titleHtml) : String(val.title || "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])); }, []);
  useEffect(() => { const el = ref.current; if (el && !val.titleHtml && document.activeElement !== el && el.textContent !== (val.title || "")) el.textContent = val.title || ""; }, [val.title, val.titleHtml]);
  const push = () => { const el = ref.current; if (!el) return; const h = annTitleClean(el.innerHTML); const plain = el.innerText.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim(); setVal(p => ({ ...p, title: plain, titleHtml: h })); };
  const wrap = st => { const sl = window.getSelection(); if (!sl || !sl.rangeCount || sl.isCollapsed || !ref.current.contains(sl.anchorNode)) { alert("حدّد الكلمة أو الكلمات في العنوان أولاً"); return; } const r = sl.getRangeAt(0); const sp = document.createElement("span"); Object.assign(sp.style, st); sp.appendChild(r.extractContents()); r.insertNode(sp); sl.removeAllRanges(); push(); };
  const B = { border: "1.5px solid #e2e8f0", background: "#fff", borderRadius: 8, padding: "3px 9px", fontSize: 12, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" };
  return <div dir="rtl" style={{ border: "1.5px dashed #d4a017", borderRadius: 12, padding: 8, background: "#fffdf5", display: "grid", gap: 6 }}>
    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}><b style={{ fontSize: 12, color: "#92400e" }}>✨ عنوان منسّق — حدّد كلمة ثم اختر لونها • Enter لسطر جديد:</b>
      {C.map(c => <button key={c} type="button" title="لون الكلمات المحددة" onMouseDown={e => { e.preventDefault(); wrap({ color: c }); }} style={{ width: 22, height: 22, borderRadius: 999, background: c, border: "2px solid #fff", boxShadow: "0 0 0 1px #cbd5e1", cursor: "pointer" }} />)}
      <button type="button" style={B} onMouseDown={e => { e.preventDefault(); wrap({ fontSize: "0.75em", fontWeight: "700" }); }}>أصغر</button>
      <button type="button" style={B} onMouseDown={e => { e.preventDefault(); document.execCommand("insertLineBreak"); push(); }}>↵ سطر جديد</button>
      <button type="button" style={{ ...B, color: "#b91c1c" }} onMouseDown={e => { e.preventDefault(); if (ref.current) { ref.current.textContent = ref.current.innerText; push(); } }}>🧹 مسح التلوين</button></div>
    <div ref={ref} contentEditable suppressContentEditableWarning onInput={push} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); document.execCommand("insertLineBreak"); push(); } }}
      style={{ minHeight: 42, padding: "6px 10px", borderRadius: 10, background: "#fff", border: "1.5px solid #e2e8f0", fontWeight: 900, fontSize: 19, lineHeight: 1.6, color: val.titleColor || "#1f2937", textAlign: val.titleAlign || "right", outline: "none" }} />
  </div>;
}

function DebField({ as = "input", value, onChange, onBlur, ...rest }) { const [v, setV] = useState(value ?? ""); const t = useRef(null); const foc = useRef(false); const cb = useRef(onChange); cb.current = onChange;
  useEffect(() => { if (!foc.current && !t.current) setV(value ?? ""); }, [value]);
  const commit = x => { if (t.current) { clearTimeout(t.current); t.current = null; } cb.current && cb.current({ target: { value: x } }); };
  useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
  return React.createElement(as, { ...rest, value: v, onFocus: () => { foc.current = true; }, onChange: e => { const x = e.target.value; setV(x); if (t.current) clearTimeout(t.current); t.current = setTimeout(() => commit(x), 300); }, onBlur: e => { foc.current = false; if (t.current) commit(v); onBlur && onBlur(e); } }); }

const ANN_HIJRI_MONTHS = ["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];

function annHijriToG(hy, hm, hd) {
  // تقدير أولي ثم بحث دقيق حول التقدير
  const approx = Date.UTC(622, 6, 16) + ((hy - 1) * 354.367 + (hm - 1) * 29.5306 + (hd - 1)) * 86400000;
  for (let off = -30; off <= 30; off++) {
    const iso = new Date(approx + off * 86400000).toISOString().slice(0, 10);
    const h = annGToHijri(iso);
    if (h.y === hy && h.m === hm && h.d === hd) return iso;
  }
  return null; // اليوم غير موجود (مثل ٣٠ في شهر من ٢٩ يومًا)
}

function annDateLabel(iso) {
  const d = new Date(iso + "T12:00:00Z");
  const h = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-arab", { day:"numeric", month:"long", year:"numeric", timeZone:"UTC" }).format(d).replace(/\s*هـ$/, "");
  const g = new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-arab", { day:"numeric", month:"long", year:"numeric", timeZone:"UTC" }).format(d);
  const w = new Intl.DateTimeFormat("ar-SA", { weekday:"long", timeZone:"UTC" }).format(d);
  return `${w} ${h} هـ — ${g} م`;
}

function annTodayISO() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;
}

function AnnDefyPick({ ann, setAnn }) { const [ls, setLs] = useState(false); const on = !!ann.defy; const base = typeof ann.id === "number" && ann.id > 1e12 ? maKey(new Date(ann.id)) : maKey(new Date());
  return <div dir="rtl" style={{ margin: "0 0 10px", borderRadius: 14, padding: "10px 12px", background: on ? "linear-gradient(135deg,#111827,#450a0a)" : "#f8fafc", color: on ? "#fff" : "#334155", border: on ? "2px solid #c9a227" : "1.5px dashed #cbd5e1", display: "grid", gap: 8 }}>
    <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 900, fontSize: 13, cursor: "pointer" }}><input type="checkbox" checked={on} onChange={e => setAnn(p => ({ ...p, defy: e.target.checked, defyDay: p.defyDay || ualNext(base) }))} />⛔ إعلان تنبيه على الحضور — رصد «الغياب رغم التنبيه»</label>
    {on && <><div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", fontSize: 12.5, fontWeight: 800 }}><span style={{ color: "#fde68a" }}>📅 اليوم المستهدف:</span><input type="date" value={ann.defyDay || ""} onChange={e => setAnn(p => ({ ...p, defyDay: e.target.value }))} style={{ padding: "6px 8px", borderRadius: 9, border: "none", fontFamily: "inherit", fontWeight: 800 }} />{ann.defyDay && <span>{maDay(maDate(ann.defyDay))} {maHijri(maDate(ann.defyDay))}</span>}</div>
      <small style={{ fontWeight: 700, opacity: .9, lineHeight: 1.8 }}>كل طالب يغيب في هذا اليوم بدون عذر تظهر في بوابة ولي أمره علامة «⛔ غياب رغم التنبيه» مع حصر الأيام ورسالة: تكرّر غياب ابنكم رغم تنبيهكم؛ فعلى وليّ الأمر تحمّل مسؤولية الإجراءات المتخذة بحق الطالب وفق لائحة السلوك والمواظبة.</small>
      {ann.id && ann.defyDay && ann.defyDay <= maKey(new Date()) && <button type="button" onClick={() => setLs(!ls)} style={{ justifySelf: "start", border: "none", borderRadius: 10, padding: "7px 12px", background: "#c9a227", color: "#111827", fontWeight: 900, cursor: "pointer", fontFamily: "inherit" }}>⛔ الغائبون رغم التنبيه</button>}
      {ls && <div style={{ color: "#111827" }}><UalDefyAdmin a={annDefyAlert(ann.id, { title: ann.title, day: ann.defyDay })} by="الإدارة" onClose={() => setLs(false)} /></div>}</>}
  </div>; }

function AnnDatePicker({ ann, setAnn }) {
  const [mode, setMode] = React.useState("hijri");
  const [err, setErr] = React.useState("");
  const iso = ann.dateG || "";
  const h = iso ? annGToHijri(iso) : annGToHijri(annTodayISO());
  const apply = (newIso) => { setErr(""); setAnn(p => ({ ...p, dateG: newIso, date: annDateLabel(newIso) })); };
  const setHijri = (y, m, d) => {
    const g = annHijriToG(y, m, d);
    if (!g) { setErr(`لا يوجد يوم ${d} في شهر ${ANN_HIJRI_MONTHS[m-1]} ${y}هـ`); return; }
    apply(g);
  };
  const box = { padding:"7px 8px", borderRadius:8, border:"1.5px solid #e2e8f0", fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none", background:"#fff" };
  const tab = (on) => ({ padding:"5px 14px", borderRadius:20, border:"none", cursor:"pointer", fontWeight:700, fontSize:12, fontFamily:"'Cairo',sans-serif", background: on ? "#0d9488" : "#f1f5f9", color: on ? "#fff" : "#475569" });
  const years = []; for (let y = 1420; y <= 1470; y++) years.push(y);
  return (
    <div dir="rtl" style={{ background:"#f8fafc", border:"1.5px solid #e2e8f0", borderRadius:12, padding:10, marginBottom:10 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:8 }}>
        <span style={{ fontWeight:800, fontSize:12, color:"#0d3b6e" }}>🎯 الفئة المستهدفة:</span>
        <select value={ann.audience || ""} onChange={e => setAnn(p => ({ ...p, audience: e.target.value }))}
          style={{ ...box, fontWeight:700, minWidth:150 }}>
          <option value="">— اختر —</option>
          {ANN_AUDIENCES.map(a => <option key={a.v} value={a.v}>{a.icon} {a.v}</option>)}
        </select>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:8 }}>
        <span style={{ fontWeight:800, fontSize:12, color:"#0d3b6e" }}>📅 تاريخ الإعلان:</span>
        <button type="button" style={tab(mode==="hijri")} onClick={()=>setMode("hijri")}>هجري</button>
        <button type="button" style={tab(mode==="greg")} onClick={()=>setMode("greg")}>ميلادي</button>
        <button type="button" style={{ ...tab(false), background:"#fff", border:"1.5px solid #e2e8f0" }} onClick={()=>apply(annTodayISO())}>اليوم</button>
      </div>
      {mode === "greg" ? (
        <input type="date" value={iso} onChange={e => e.target.value && apply(e.target.value)} style={{ ...box, width:"100%" }} />
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"70px 1fr 90px", gap:6 }}>
          <select value={h.d} onChange={e => setHijri(h.y, h.m, +e.target.value)} style={box}>
            {Array.from({length:30},(_,i)=>i+1).map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={h.m} onChange={e => setHijri(h.y, +e.target.value, Math.min(h.d, 29))} style={box}>
            {ANN_HIJRI_MONTHS.map((n,i) => <option key={i} value={i+1}>{n}</option>)}
          </select>
          <select value={h.y} onChange={e => setHijri(+e.target.value, h.m, Math.min(h.d, 29))} style={box}>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      )}
      {err && <div style={{ color:"#dc2626", fontSize:11, marginTop:6, fontWeight:700 }}>{err}</div>}
      <div style={{ fontSize:12, color:"#0f766e", marginTop:8, fontWeight:700 }}>
        {iso ? annDateLabel(iso) : (ann.date ? `التاريخ الحالي: ${ann.date}` : "لم يُحدد — سيُستخدم تاريخ اليوم")}
      </div>
    </div>
  );
}

function AnnouncementsPage({ announcements, setAnnouncements, saveAnnouncements, viewMode = "desktop" }) {
  const [studio, setStudio] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newAnn, setNewAnn] = useState({ title: "", content: "", category: "إعلانات", priority: "عادي", bgColor: "", titleColor: "#1f2937", titleSize: "text-xl", titleAlign: "right" });
  const [filter, setFilter] = useState("الكل");
  const [editId, setEditId] = useState(null);
  const [editAnn, setEditAnn] = useState(null);
  const [expandedId, setExpandedId] = useState(null); // for mobile card expand
  const [annReplyName,  setAnnReplyName]  = useState({}); // { [annId]: "الاسم" }
  const [annReplyText,  setAnnReplyText]  = useState({}); // { [annId]: "نص التعليق" }
  const [replyFormOpen, setReplyFormOpen] = useState({}); // { [annId]: bool }

  // ── إضافة رد/تعليق على إعلان ──
  const addAnnReply = (annId) => {
    const name = (annReplyName[annId]||"").trim();
    const text = (annReplyText[annId]||"").trim();
    if (!name) { alert("أدخل اسمك أولاً"); return; }
    if (!text) { alert("أدخل نص تعليقك"); return; }
    const newReply = { id: Date.now(), name, text, date: new Date().toLocaleDateString("ar-SA") };
    const u = announcements.map(a => a.id === annId
      ? { ...a, replies: [...(a.replies||[]), newReply] }
      : a
    );
    setAnnouncements(u); saveAnnouncements(u);
    setAnnReplyName(p=>({...p,[annId]:""}));
    setAnnReplyText(p=>({...p,[annId]:""}));
    setReplyFormOpen(p=>({...p,[annId]:false}));
  };

  // ── حذف رد ──
  const delAnnReply = (annId, replyId) => {
    const u = announcements.map(a => a.id === annId
      ? { ...a, replies: (a.replies||[]).filter(r=>r.id!==replyId) }
      : a
    );
    setAnnouncements(u); saveAnnouncements(u);
  };
  const categories = ["الكل", "تعاميم", "إعلانات", "تدريب", "اجتماعات"];
  const pColors = { "عاجل": "red", "مهم": "amber", "عادي": "teal" };
  const pBg    = { "عاجل": "#fef2f2", "مهم": "#fffbeb", "عادي": "#f0fdfa" };
  const pBorder= { "عاجل": "#ef4444", "مهم": "#f59e0b", "عادي": "#0d9488" };
  const cIcons = { "تعاميم": "📜", "إعلانات": "📢", "تدريب": "🎓", "اجتماعات": "🤝" };
  const annBgColors = [
    { label: "بدون", value: "" }, { label: "أخضر", value: "#DCFCE7" },
    { label: "أزرق", value: "#DBEAFE" }, { label: "بنفسجي", value: "#F3E8FF" },
    { label: "وردي", value: "#FFE4E6" }, { label: "أصفر", value: "#FEF3C7" },
    { label: "تركوازي", value: "#CCFBF1" }, { label: "برتقالي", value: "#FFEDD5" },
    { label: "رمادي", value: "#F3F4F6" },
  ];
  const filtered = filter === "الكل" ? announcements : announcements.filter(a => a.category === filter);
  const [creativeMode, setCreativeMode] = React.useState(false);

  const [annSaving, setAnnSaving] = React.useState("");
  const afterSave = (p, okMsg) => {
    setAnnSaving("⏳ جاري الحفظ على الخادم…");
    Promise.resolve(p).then(ok => {
      if (ok === false) { setAnnSaving(""); alert("⚠️ تم حفظ الإعلان على هذا الجهاز لكن تعذّر رفعه للخادم الآن (الاتصال ضعيف أو الصورة كبيرة).\nسيُعاد رفعه تلقائياً — لا تغلق الصفحة قبل ظهور رسالة النجاح."); }
      else { setAnnSaving(okMsg || "✅ تم الحفظ على الخادم — الرابط يعمل من أي جهاز"); setTimeout(() => setAnnSaving(""), 3500); }
    });
  };
  const add = async () => {
    if (!newAnn.title || !newAnn.content) return;
    setAnnSaving("⏳ جاري تجهيز الإعلان…");
    const content = await annCompressHtml(newAnn.content);
    const item = { ...newAnn, content, id: Date.now(), date: newAnn.date || new Date().toLocaleDateString("ar-SA-u-nu-arab", { year: "numeric", month: "2-digit", day: "2-digit" }), pinned: false };
    if (JSON.stringify(item).length > 9000000) { setAnnSaving(""); alert("⚠️ حجم الإعلان كبير جداً (الصور). صغّر الصورة أو استخدم صورة أقل دقة ثم أعد المحاولة."); return; }
    const u = [item, ...announcements];
    setAnnouncements(u); afterSave(saveAnnouncements(u), "✅ تم نشر الإعلان وحفظه على الخادم — الرابط جاهز للإرسال");
    setNewAnn({ title: "", content: "", category: "إعلانات", priority: "عادي", bgColor: "", titleColor: "#1f2937", titleSize: "text-xl", titleAlign: "right" }); setShowForm(false);
  };
  const del = (id) => { if (!window.confirm("حذف هذا الإعلان؟")) return; const u = announcements.filter(a => a.id !== id); setAnnouncements(u); afterSave(saveAnnouncements(u), "🗑️ تم الحذف"); };
  const pin = (id) => { const u = announcements.map(a => a.id === id ? { ...a, pinned: !a.pinned } : a); setAnnouncements(u); saveAnnouncements(u); };
  const startEdit = (ann) => { setEditId(ann.id); setEditAnn({ ...ann }); };
  const saveEdit = async () => {
    const content = await annCompressHtml(editAnn.content);
    const u = announcements.map(a => a.id === editId ? { ...editAnn, content } : a);
    setAnnouncements(u); afterSave(saveAnnouncements(u)); setEditId(null); setEditAnn(null);
  };

  const printAnn = (ann) => {
    const prioColor = ann.priority === "عاجل" ? "#dc2626" : ann.priority === "مهم" ? "#d97706" : "#0d9488";
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>${ann.title}</title>
    <style>${ANN_FX_CSS}
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Noto Sans Arabic',Arial,sans-serif;direction:rtl;background:#fff;color:#111;padding:32px}
      .header{text-align:center;margin-bottom:24px;padding-bottom:14px;border-bottom:3px solid ${prioColor}}
      .school{font-size:13px;color:#555;margin-bottom:6px}
      .title{font-size:22px;font-weight:900;color:${ann.titleColor||"#1f2937"};margin-bottom:8px}
      .meta{display:flex;gap:12px;justify-content:center;font-size:11px;color:#888;flex-wrap:wrap}
      .aud{display:inline-block;background:#0f766e;color:#fff;border-radius:999px;padding:5px 16px;font-size:14px;font-weight:900;margin-bottom:10px}
      .adate{font-size:15px;font-weight:800;color:#0f766e;margin-bottom:10px}
      .badge{background:${prioColor}22;color:${prioColor};border-radius:20px;padding:2px 10px;font-weight:700}
      .body{font-size:15px;line-height:2;color:#222;margin-top:20px;background:${ann.bgColor||"#fff"};padding:16px;border-radius:8px;border:1px solid #eee}
      .footer{text-align:center;margin-top:28px;font-size:10px;color:#aaa;border-top:1px solid #eee;padding-top:12px}
      @media print{@page{size:A4;margin:2cm}body{padding:0}}
    </style></head><body>
    <div class="header">
      <div class="school">${SP.name}</div>
      ${ann.audience ? `<div class="aud">موجّه إلى: ${ann.audience}</div>` : ""}
      <div class="title">${cIcons[ann.category]||"📌"} ${annTitleHtml(ann)}</div>
      <div class="adate">📅 ${ann.date}</div>
      <div class="meta">
        <span class="badge">${ann.priority}</span>
        <span>${ann.category}</span>
      </div>
    </div>
    <div class="body">${ann.content}</div>
    <div class="footer">${SP.name} — ${new Date().toLocaleDateString('ar-SA')}</div>
    <script>window.onload=()=>window.print()</script>
    </body></html>`);
  };

  /* ══════════════════════════════════════════
     📱 وضع الجوال
  ══════════════════════════════════════════ */
  if (studio) return <PosterStudio init={studio} onClose={() => setStudio(null)} />;
  if (viewMode === "mobile") {
    return (
      <div dir="rtl" style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif", minHeight:"100%", background:"#f8fafc" }}>
        {annSaving && <div style={{ position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)", zIndex:500, background:"#0f172a", color:"#fff", padding:"12px 20px", borderRadius:14, fontWeight:800, fontSize:13.5, boxShadow:"0 14px 30px -10px rgba(0,0,0,.5)", fontFamily:"'Cairo',sans-serif", maxWidth:"92vw", textAlign:"center" }}>{annSaving}</div>}

        {/* رأس الصفحة */}
        <div style={{
          background:"linear-gradient(135deg,#0d9488,#0f766e)",
          padding:"14px 14px 10px",
          display:"flex", alignItems:"center", justifyContent:"space-between",
        }}>
          <div>
            <div style={{ color:"#fff", fontWeight:900, fontSize:16 }}>📢 الإعلانات والتعاميم</div>
            <div style={{ color:"rgba(255,255,255,0.75)", fontSize:11, marginTop:2 }}>{announcements.length} إعلان مسجّل</div>
          </div>
          <button onClick={() => setShowForm(!showForm)} style={{
            background: showForm ? "#ef4444" : "#fff",
            color: showForm ? "#fff" : "#0d9488",
            border:"none", borderRadius:20, padding:"8px 16px",
            fontWeight:900, fontSize:13, cursor:"pointer",
            boxShadow:"0 2px 8px rgba(0,0,0,0.15)",
          }}>
            {showForm ? "✕ إلغاء" : "+ جديد"}
          </button>
        </div>

        {/* نموذج إضافة إعلان — جوال */}
        {showForm && (
          <div style={{ background:"#fff", margin:"10px 10px 0", borderRadius:16, padding:14, boxShadow:"0 4px 20px rgba(0,0,0,0.08)", border:"1px solid #e2e8f0" }}>
            <div style={{ fontSize:13, fontWeight:800, color:"#0d9488", marginBottom:10 }}>✏️ إعلان جديد</div>

            {/* العنوان */}
            <DebField type="text" placeholder="عنوان الإعلان..." value={newAnn.title}
              onChange={e => setNewAnn(p=>({...p,title:e.target.value,titleHtml:""}))}
              style={{ width:"100%", padding:"10px 12px", borderRadius:10, border:"2px solid #e2e8f0",
                       fontSize:15, fontWeight:800, color: newAnn.titleColor, marginBottom:8,
                       fontFamily:"'Cairo',sans-serif", boxSizing:"border-box",
                       outline:"none" }} />

            {/* ألوان العنوان */}
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:8, flexWrap:"wrap" }}>
              <span style={{ fontSize:11, color:"#94a3b8", fontWeight:700 }}>🎨 لون العنوان:</span>
              {["#1f2937","#0d9488","#dc2626","#7c3aed","#d97706","#2563eb","#db2777"].map(c => (
                <button key={c} onClick={() => setNewAnn(p=>({...p,titleColor:c}))}
                  style={{ width:22, height:22, borderRadius:"50%", background:c, border: newAnn.titleColor===c?"3px solid #1e293b":"2px solid #e2e8f0", cursor:"pointer" }} />
              ))}
            </div>

            {/* المحتوى — textarea بسيط في الجوال */}
            <DebField as="textarea" placeholder="محتوى الإعلان..." value={newAnn.content.replace(/<[^>]*>/g,'')}
              onChange={e => setNewAnn(p=>({...p,content:e.target.value}))}
              rows={4}
              style={{ width:"100%", padding:"10px 12px", borderRadius:10, border:"2px solid #e2e8f0",
                       fontSize:13, lineHeight:1.8, resize:"vertical", fontFamily:"'Cairo',sans-serif",
                       boxSizing:"border-box", outline:"none", marginBottom:8 }} />

            <AnnDatePicker ann={newAnn} setAnn={setNewAnn} /><AnnDefyPick ann={newAnn} setAnn={setNewAnn} /><React.Suspense fallback={null}><AnnAckPick api={annAckApi()} ann={newAnn} setAnn={setNewAnn} /></React.Suspense>
            {/* التصنيف والأولوية */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10 }}>
              <select value={newAnn.category} onChange={e=>setNewAnn(p=>({...p,category:e.target.value}))}
                style={{ padding:"8px 10px", borderRadius:10, border:"1.5px solid #e2e8f0", fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none" }}>
                {categories.filter(c=>c!=="الكل").map(c=><option key={c}>{c}</option>)}
              </select>
              <select value={newAnn.priority} onChange={e=>setNewAnn(p=>({...p,priority:e.target.value}))}
                style={{ padding:"8px 10px", borderRadius:10, border:"1.5px solid #e2e8f0", fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none" }}>
                <option>عادي</option><option>مهم</option><option>عاجل</option>
              </select>
            </div>

            {/* لون الخلفية */}
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:12, flexWrap:"wrap" }}>
              <span style={{ fontSize:11, color:"#94a3b8", fontWeight:700 }}>🖼️ خلفية البطاقة:</span>
              {annBgColors.map(c => (
                <button key={c.value} onClick={()=>setNewAnn(p=>({...p,bgColor:c.value}))}
                  style={{ width:22, height:22, borderRadius:"50%", background:c.value||"#fff",
                           border: newAnn.bgColor===c.value?"3px solid #0d9488":"2px solid #e2e8f0", cursor:"pointer",
                           boxShadow:!c.value?"inset 0 0 0 1px #e2e8f0":"none",
                           display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#ccc" }}>
                  {!c.value?"✕":""}
                </button>
              ))}
            </div>

            <button onClick={add} style={{
              width:"100%", padding:"12px", borderRadius:12, border:"none",
              background:"linear-gradient(135deg,#0d9488,#0f766e)",
              color:"#fff", fontWeight:900, fontSize:14, cursor:"pointer",
              fontFamily:"'Cairo',sans-serif",
            }}>📢 نشر الإعلان</button>
          </div>
        )}

        {/* فلاتر التصنيف */}
        <div style={{ display:"flex", gap:6, padding:"10px 10px 0", overflowX:"auto", WebkitOverflowScrolling:"touch", scrollbarWidth:"none" }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} style={{
              padding:"6px 14px", borderRadius:20, fontSize:12, fontWeight:700, whiteSpace:"nowrap",
              border:"none", cursor:"pointer", flexShrink:0, fontFamily:"'Cairo',sans-serif",
              background: filter===cat ? "#0d9488" : "#fff",
              color: filter===cat ? "#fff" : "#64748b",
              boxShadow: filter===cat ? "0 2px 8px rgba(13,148,136,0.3)" : "0 1px 4px rgba(0,0,0,0.06)",
            }}>
              {cat==="الكل" ? "📋 الكل" : `${cIcons[cat]} ${cat}`}
            </button>
          ))}
        </div>

        {/* قائمة الإعلانات */}
        <div style={{ padding:"8px 10px 16px", display:"flex", flexDirection:"column", gap:8 }}>
          {filtered.length === 0 && (
            <div style={{ textAlign:"center", padding:"40px 20px", color:"#94a3b8" }}>
              <div style={{ fontSize:36, marginBottom:8 }}>📭</div>
              <div style={{ fontWeight:700, fontSize:13 }}>لا توجد إعلانات</div>
            </div>
          )}
          {filtered.sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0)).map(ann => {
            const isExpanded = expandedId === ann.id;
            const isEditing  = editId === ann.id;
            const borderClr  = pBorder[ann.priority] || "#0d9488";
            return (
              <div key={ann.id} style={{
                background: ann.bgColor || "#fff",
                borderRadius:14, overflow:"hidden",
                boxShadow:"0 2px 12px rgba(0,0,0,0.06)",
                borderRight:`4px solid ${borderClr}`,
              }}>
                {isEditing ? (
                  /* وضع التعديل — جوال */
                  <div style={{ padding:12 }}>
                    <div style={{ fontSize:12, fontWeight:800, color:"#0d9488", marginBottom:8 }}>✏️ تعديل الإعلان</div>
                    <DebField value={editAnn.title} onChange={e=>setEditAnn(p=>({...p,title:e.target.value,titleHtml:""}))}
                      style={{ width:"100%", padding:"8px 10px", borderRadius:10, border:"2px solid #0d9488", fontSize:14, fontWeight:800, color:editAnn.titleColor||"#1f2937", fontFamily:"'Cairo',sans-serif", boxSizing:"border-box", outline:"none", marginBottom:8 }} />
                    <DebField as="textarea" value={editAnn.content.replace(/<[^>]*>/g,'')}
                      onChange={e=>setEditAnn(p=>({...p,content:e.target.value}))} rows={3}
                      style={{ width:"100%", padding:"8px 10px", borderRadius:10, border:"1.5px solid #e2e8f0", fontSize:12, resize:"vertical", fontFamily:"'Cairo',sans-serif", boxSizing:"border-box", outline:"none", marginBottom:8, lineHeight:1.8 }} />
                    <AnnDatePicker ann={editAnn} setAnn={setEditAnn} /><AnnDefyPick ann={editAnn} setAnn={setEditAnn} /><React.Suspense fallback={null}><AnnAckPick api={annAckApi()} ann={editAnn} setAnn={setEditAnn} /></React.Suspense>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginBottom:8 }}>
                      <select value={editAnn.category} onChange={e=>setEditAnn(p=>({...p,category:e.target.value}))}
                        style={{ padding:"7px 8px", borderRadius:8, border:"1.5px solid #e2e8f0", fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none" }}>
                        {categories.filter(c=>c!=="الكل").map(c=><option key={c}>{c}</option>)}
                      </select>
                      <select value={editAnn.priority} onChange={e=>setEditAnn(p=>({...p,priority:e.target.value}))}
                        style={{ padding:"7px 8px", borderRadius:8, border:"1.5px solid #e2e8f0", fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none" }}>
                        <option>عادي</option><option>مهم</option><option>عاجل</option>
                      </select>
                    </div>
                    <div style={{ display:"flex", gap:8 }}>
                      <button onClick={saveEdit} style={{ flex:1, padding:"9px", borderRadius:10, border:"none", background:"#0d9488", color:"#fff", fontWeight:800, fontSize:13, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>💾 حفظ</button>
                      <button onClick={()=>{setEditId(null);setEditAnn(null);}} style={{ padding:"9px 14px", borderRadius:10, border:"1.5px solid #e2e8f0", background:"#fff", color:"#64748b", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>إلغاء</button>
                    </div>
                  </div>
                ) : (
                  /* وضع العرض — جوال */
                  <>
                    {/* رأس البطاقة — قابل للنقر للتوسيع */}
                    <div onClick={() => setExpandedId(isExpanded ? null : ann.id)}
                      style={{ padding:"12px 12px 8px", cursor:"pointer" }}>
                      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:8 }}>
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap", marginBottom:4 }}>
                            {ann.pinned && <span style={{ fontSize:10, background:"#fef3c7", color:"#92400e", borderRadius:10, padding:"1px 7px", fontWeight:800 }}>📌 مثبّت</span>}
                            <span style={{ fontSize:10, background: pBg[ann.priority]||"#f0fdfa", color:borderClr, borderRadius:10, padding:"1px 7px", fontWeight:800, border:`1px solid ${borderClr}33` }}>{ann.priority}</span>
                            <span style={{ fontSize:10, color:"#94a3b8", fontWeight:600 }}>{cIcons[ann.category]} {ann.category}</span>
                          </div>
                          <AnnAudience ann={ann} size="sm" />
                          <div style={{ fontSize:14, fontWeight:900, color:ann.titleColor||"#1f2937", lineHeight:1.3 }}>
                            <AnnT a={ann} />
                          </div>
                          <AnnDateLine ann={ann} size="sm" />
                        </div>
                        <div style={{ fontSize:18, color:"#cbd5e1", flexShrink:0, marginTop:2 }}>
                          {isExpanded ? "▴" : "▾"}
                        </div>
                      </div>
                    </div>

                    {/* المحتوى — يظهر عند التوسيع */}
                    {isExpanded && (
                      <>
                        <div style={{ borderTop:"1px solid rgba(0,0,0,0.05)", margin:"0 12px" }} />
                        <div style={{ padding:"10px 12px" }}
                          className="text-sm leading-loose text-gray-700 annhtml"
                          dangerouslySetInnerHTML={{ __html: annFit(ann.content) }} />
                        {ann.ack ? <div style={{ padding: "0 12px" }}><React.Suspense fallback={null}><AnnAckCount api={annAckApi()} ann={ann} /></React.Suspense></div> : null}
                        {/* أزرار الإجراءات */}
                        <div style={{ display:"flex", gap:6, padding:"0 12px 8px", flexWrap:"wrap" }}>
                          <button onClick={()=>startEdit(ann)} style={{ flex:"1 1 auto", padding:"8px 6px", borderRadius:10, border:"1.5px solid #dbeafe", background:"#eff6ff", color:"#2563eb", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>✏️ تعديل</button>
                          <button onClick={()=>pin(ann.id)} style={{ flex:"1 1 auto", padding:"8px 6px", borderRadius:10, border:"1.5px solid #fef3c7", background:"#fffbeb", color:"#92400e", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>{ann.pinned?"📌 إلغاء":"📌 تثبيت"}</button>
                          <button onClick={()=>printAnn(ann)} style={{ flex:"1 1 auto", padding:"8px 6px", borderRadius:10, border:"1.5px solid #f3e8ff", background:"#faf5ff", color:"#7c3aed", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>🖨️</button>
                          <button onClick={()=>setStudio({ kind: "ann", title: ann.title, body: psTxt(ann.content), imgs: psImgs(ann.content), ref: "ann-" + ann.id })} title="تصميم بالصور" style={{ flex:"1 1 auto", padding:"8px 6px", borderRadius:10, border:"1.5px solid #fde68a", background:"#fffbeb", color:"#b45309", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>🎨</button>
                          <button onClick={()=>{if(confirm("حذف هذا الإعلان؟"))del(ann.id);}} style={{ flex:"1 1 auto", padding:"8px 6px", borderRadius:10, border:"1.5px solid #fee2e2", background:"#fff5f5", color:"#dc2626", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>🗑️ حذف</button>
                        </div>
                        {/* قسم الردود والتعليقات */}
                        <div style={{ borderTop:"1px solid rgba(0,0,0,0.05)", margin:"0 12px 12px", paddingTop:10 }}>
                          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
                            <span style={{ fontSize:11.5, fontWeight:800, color:"#1d4ed8" }}>
                              💬 الردود والتعليقات {(ann.replies||[]).length > 0 && `(${ann.replies.length})`}
                            </span>
                            <button onClick={()=>setReplyFormOpen(p=>({...p,[ann.id]:!p[ann.id]}))}
                              style={{ fontSize:11, padding:"4px 10px", borderRadius:8, border:"none",
                                background: replyFormOpen[ann.id]?"#1d4ed8":"#dbeafe",
                                color: replyFormOpen[ann.id]?"#fff":"#1d4ed8", fontWeight:700, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
                              {replyFormOpen[ann.id]?"✕ إلغاء":"+ أضف رد"}
                            </button>
                          </div>
                          {(ann.replies||[]).map(r=>(
                            <div key={r.id} style={{ background:"#f0f9ff", border:"1px solid #bae6fd", borderRadius:8,
                              padding:"8px 10px", marginBottom:6, fontSize:12 }}>
                              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:3 }}>
                                <span style={{ fontWeight:800, color:"#0369a1" }}>👤 {r.name}</span>
                                <div style={{ display:"flex", gap:4, alignItems:"center" }}>
                                  <span style={{ fontSize:10, color:"#94a3b8" }}>{r.date}</span>
                                  <button onClick={()=>delAnnReply(ann.id,r.id)}
                                    style={{ fontSize:10, background:"none", border:"none", color:"#fca5a5", cursor:"pointer" }}>✕</button>
                                </div>
                              </div>
                              <div style={{ color:"#0c4a6e", lineHeight:1.7 }}>{r.text}</div>
                            </div>
                          ))}
                          {replyFormOpen[ann.id] && (
                            <div style={{ background:"#f0f9ff", borderRadius:10, padding:10, border:"1.5px solid #bae6fd" }}>
                              <input value={annReplyName[ann.id]||""} onChange={e=>setAnnReplyName(p=>({...p,[ann.id]:e.target.value}))}
                                placeholder="اسمك..."
                                style={{ width:"100%", padding:"7px 10px", borderRadius:8, border:"1px solid #e2e8f0",
                                  fontFamily:"'Cairo',sans-serif", fontSize:12, marginBottom:6, outline:"none", boxSizing:"border-box" }} />
                              <textarea value={annReplyText[ann.id]||""} onChange={e=>setAnnReplyText(p=>({...p,[ann.id]:e.target.value}))}
                                placeholder="تعليقك..."
                                rows={2}
                                style={{ width:"100%", padding:"7px 10px", borderRadius:8, border:"1px solid #e2e8f0",
                                  fontFamily:"'Cairo',sans-serif", fontSize:12, resize:"none", marginBottom:6, outline:"none", boxSizing:"border-box" }} />
                              <button onClick={()=>addAnnReply(ann.id)}
                                style={{ width:"100%", padding:"8px", borderRadius:8, border:"none",
                                  background:"#1d4ed8", color:"#fff", fontWeight:800, fontSize:12,
                                  cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
                                💬 إرسال التعليق
                              </button>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* ══════════════════════════════════════════
     🖥️ وضع الكمبيوتر — التصميم الأصلي
  ══════════════════════════════════════════ */
  return (
    <div>
      {annSaving && <div style={{ position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)", zIndex:500, background:"#0f172a", color:"#fff", padding:"12px 20px", borderRadius:14, fontWeight:800, fontSize:13.5, boxShadow:"0 14px 30px -10px rgba(0,0,0,.5)", fontFamily:"'Cairo',sans-serif", maxWidth:"92vw", textAlign:"center" }}>{annSaving}</div>}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <h2 className="text-2xl font-black text-teal-900">الإعلانات والتعاميم</h2>
          <button onClick={()=>setCreativeMode(p=>!p)}
            style={{display:"flex",alignItems:"center",gap:6,padding:"6px 14px",borderRadius:20,
              background:creativeMode?"linear-gradient(135deg,#0d3b6e,#0d9488)":"#f1f5f9",
              color:creativeMode?"#fff":"#64748b",border:"none",cursor:"pointer",
              fontFamily:"'Cairo',sans-serif",fontWeight:700,fontSize:12,
              boxShadow:creativeMode?"0 4px 14px rgba(13,148,136,.3)":"none",transition:"all .2s"}}>
            <span>{creativeMode?"✦":"◈"}</span>
            <span>{creativeMode?"العرض الكلاسيكي":"العرض الإبداعي"}</span>
          </button>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setStudio({ kind: "ann" })} style={{ background: "linear-gradient(135deg,#0f1e3d,#d4a017)", color: "#fff", border: "none", borderRadius: 12, padding: "10px 16px", fontWeight: 900, fontSize: 13.5, cursor: "pointer", fontFamily: "'Cairo',sans-serif" }}>🎨 تصميم إعلان بالصور</button>
          <button onClick={() => setShowForm(!showForm)} className="bg-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-700">
            {showForm ? "✕ إلغاء" : "+ إعلان جديد"}
          </button>
        </div>
      </div>
      {showForm && (
        <div className="bg-white rounded-2xl p-5 shadow-md border border-teal-200 mb-6">
          <h3 className="font-bold text-teal-800 mb-4">إضافة إعلان جديد</h3>
          <div className="space-y-3">
            <DebField type="text" placeholder="عنوان الإعلان" value={newAnn.title} onChange={e => setNewAnn(p => ({...p, title: e.target.value, titleHtml: ""}))}
              className={"w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none font-black " + (newAnn.titleSize||"text-xl")}
              style={{ color: newAnn.titleColor || "#1f2937" }} />
            <AnnTitleFx val={newAnn} setVal={setNewAnn} />
            <div className="flex gap-2 flex-wrap items-center">
              <span className="text-xs font-bold text-gray-500">🎨 لون العنوان:</span>
              {["#1f2937","#0d9488","#dc2626","#7c3aed","#d97706","#2563eb","#059669","#db2777","#be123c","#0369a1","#92400e","#166534"].map(c => (
                <button key={c} onClick={() => setNewAnn(p=>({...p,titleColor:c}))}
                  className={"w-7 h-7 rounded-full border-4 transition-transform hover:scale-110 " + (newAnn.titleColor===c?"border-gray-800 scale-110":"border-transparent")}
                  style={{backgroundColor:c}} />
              ))}
              <span className="text-xs font-bold text-gray-500 mr-2">📏 حجم العنوان:</span>
              {[{l:"صغير",v:"text-base"},{l:"متوسط",v:"text-xl"},{l:"كبير",v:"text-2xl"},{l:"كبير جداً",v:"text-3xl"}].map(s=>(
                <button key={s.v} onClick={()=>setNewAnn(p=>({...p,titleSize:s.v}))}
                  className={"px-2 py-1 rounded-lg text-xs font-bold border " + (newAnn.titleSize===s.v?"bg-teal-600 text-white border-teal-600":"bg-white text-gray-600 border-gray-200")}>
                  {s.l}
                </button>
              ))}
              <span className="text-xs font-bold text-gray-500 mr-2">📍 موضع العنوان:</span>
              {[{l:"▶ يمين",v:"right"},{l:"◉ وسط",v:"center"},{l:"◀ يسار",v:"left"}].map(p=>(
                <button key={p.v} onClick={()=>setNewAnn(prev=>({...prev,titleAlign:p.v}))}
                  className={"px-2 py-1 rounded-lg text-xs font-bold border " + ((newAnn.titleAlign||"right")===p.v?"bg-teal-600 text-white border-teal-600":"bg-white text-gray-600 border-gray-200")}>
                  {p.l}
                </button>
              ))}
            </div>
            <RichEditor value={newAnn.content} onChange={v => setNewAnn(p => ({...p, content: v}))} />
            <AnnDatePicker ann={newAnn} setAnn={setNewAnn} /><AnnDefyPick ann={newAnn} setAnn={setNewAnn} /><React.Suspense fallback={null}><AnnAckPick api={annAckApi()} ann={newAnn} setAnn={setNewAnn} /></React.Suspense>
            <div className="flex gap-3 flex-wrap items-center">
              <select value={newAnn.category} onChange={e => setNewAnn(p => ({...p, category: e.target.value}))}
                className="px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm focus:outline-none">
                {categories.filter(c => c !== "الكل").map(c => <option key={c} value={c}>{c}</option>)}</select>
              <select value={newAnn.priority} onChange={e => setNewAnn(p => ({...p, priority: e.target.value}))}
                className="px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm focus:outline-none">
                <option value="عادي">عادي</option><option value="مهم">مهم</option><option value="عاجل">عاجل</option></select>
              <select value={newAnn.bgColor || ""} onChange={e => setNewAnn(p => ({...p, bgColor: e.target.value}))}
                className="px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm focus:outline-none">
                {annBgColors.map(c => <option key={c.value} value={c.value}>🎨 {c.label}</option>)}</select>
              <button onClick={add} className="bg-teal-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-700">نشر الإعلان</button>
            </div>
          </div>
        </div>
      )}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap ${filter === cat ? "bg-teal-600 text-white" : "bg-white text-gray-600 border border-gray-200"}`}>
            {cat === "الكل" ? "📋 الكل" : `${cIcons[cat]} ${cat}`}
          </button>
        ))}
      </div>
      {creativeMode ? (
        <div style={{background:"#f8fafc",borderRadius:20,padding:20,marginTop:4}}>
          <CreativeAnnouncementsView announcements={filtered.sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0))} />
        </div>
      ) : (
      <div className="space-y-3">
        {filtered.sort((a,b) => (b.pinned?1:0)-(a.pinned?1:0)).map(ann => (
          <div key={ann.id} className={`rounded-2xl shadow-sm border-r-4 hover:shadow-md transition-all ${ann.priority === "عاجل" ? "border-red-500" : ann.priority === "مهم" ? "border-amber-500" : "border-teal-500"}`}
            style={{ backgroundColor: ann.bgColor || "#ffffff" }}>

            {/* وضع التعديل */}
            {editId === ann.id ? (
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-black text-teal-700">✏️ تعديل الإعلان</span>
                </div>
                <DebField value={editAnn.title} onChange={e => setEditAnn(p => ({...p, title: e.target.value, titleHtml: ""}))}
                  className={"w-full px-4 py-2.5 rounded-xl border-2 border-teal-300 focus:outline-none font-black " + (editAnn.titleSize||"text-xl")}
                  style={{color: editAnn.titleColor||"#1f2937"}} placeholder="العنوان" />
                <AnnTitleFx key={"e" + editId} val={editAnn} setVal={setEditAnn} />
                <div className="flex gap-2 flex-wrap items-center">
                  <span className="text-xs font-bold text-gray-500">🎨 لون العنوان:</span>
                  {["#1f2937","#0d9488","#dc2626","#7c3aed","#d97706","#2563eb","#059669","#db2777"].map(c => (
                    <button key={c} onClick={() => setEditAnn(p=>({...p,titleColor:c}))}
                      className={"w-7 h-7 rounded-full border-4 transition-transform hover:scale-110 " + (editAnn.titleColor===c?"border-gray-800 scale-110":"border-transparent")}
                      style={{backgroundColor:c}} />
                  ))}
                  <span className="text-xs font-bold text-gray-500 mr-2">📏 حجم:</span>
                  {[{l:"صغير",v:"text-base"},{l:"متوسط",v:"text-xl"},{l:"كبير",v:"text-2xl"},{l:"كبير جداً",v:"text-3xl"}].map(s=>(
                    <button key={s.v} onClick={()=>setEditAnn(p=>({...p,titleSize:s.v}))}
                      className={"px-2 py-1 rounded-lg text-xs font-bold border " + (editAnn.titleSize===s.v?"bg-teal-600 text-white border-teal-600":"bg-white text-gray-600 border-gray-200")}>
                      {s.l}
                    </button>
                  ))}
                </div>
                <RichEditor value={editAnn.content} onChange={v => setEditAnn(p => ({...p, content: v}))} />
                <AnnDatePicker ann={editAnn} setAnn={setEditAnn} /><AnnDefyPick ann={editAnn} setAnn={setEditAnn} /><React.Suspense fallback={null}><AnnAckPick api={annAckApi()} ann={editAnn} setAnn={setEditAnn} /></React.Suspense>
                <div className="flex gap-2 flex-wrap items-center">
                  <select value={editAnn.category} onChange={e => setEditAnn(p => ({...p, category: e.target.value}))}
                    className="px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white">
                    {categories.filter(c => c !== "الكل").map(c => <option key={c}>{c}</option>)}</select>
                  <select value={editAnn.priority} onChange={e => setEditAnn(p => ({...p, priority: e.target.value}))}
                    className="px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white">
                    <option>عادي</option><option>مهم</option><option>عاجل</option></select>
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-xs text-gray-500 font-bold">🎨 خلفية البطاقة:</span>
                    {annBgColors.map(c => (
                      <button key={c.value} onClick={() => setEditAnn(p => ({...p, bgColor: c.value}))}
                        className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${editAnn.bgColor === c.value ? "border-teal-500 scale-110" : "border-gray-300"}`}
                        style={{ backgroundColor: c.value || "#fff" }} title={c.label}>
                        {!c.value && <span className="text-xs text-gray-400 leading-none">✕</span>}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={saveEdit} className="bg-teal-600 text-white font-bold px-5 py-2 rounded-xl text-sm hover:bg-teal-700">💾 حفظ التعديلات</button>
                  <button onClick={() => { setEditId(null); setEditAnn(null); }} className="border border-gray-200 text-gray-500 font-bold px-4 py-2 rounded-xl text-sm">إلغاء</button>
                </div>
              </div>
            ) : (
              /* وضع العرض */
              <div className="p-5">
                <AnnAudience ann={ann} />
                <div className="flex items-start justify-between gap-3 mb-1 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap" style={{ flex: "1 1 260px", minWidth: 0 }}>
                    <span className="text-xl">{cIcons[ann.category] || "📌"}</span>
                    <h3 className={"font-bold ann-title-r " + (ann.titleSize||"text-lg")} style={{color: ann.titleColor||"#1f2937", lineHeight: 1.5, minWidth: 0, flex: "1 1 200px", overflowWrap: "break-word"}}><AnnT a={ann} /></h3>
                    {ann.pinned && <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-bold">📌 مثبّت</span>}
                  </div>
                  <div className="flex gap-1 flex-shrink-0 flex-wrap justify-end">
                    <button onClick={() => { const url = window.location.origin + window.location.pathname + "#ann-" + ann.id; navigator.clipboard.writeText(url).then(() => alert("✅ تم نسخ الرابط!\n" + url)); }} className="text-xs px-2 py-1.5 rounded-lg hover:bg-green-50 text-green-600 font-bold border border-green-100">🔗 رابط</button>
                    <button onClick={() => printAnn(ann)} className="text-xs px-2 py-1.5 rounded-lg hover:bg-purple-50 text-purple-600 font-bold border border-purple-100">🖨️ طباعة</button>
                    <button onClick={() => setStudio({ kind: "ann", title: ann.title, body: psTxt(ann.content), imgs: psImgs(ann.content), ref: "ann-" + ann.id })} className="text-xs px-2 py-1.5 rounded-lg hover:bg-amber-50 text-amber-700 font-bold border border-amber-200">🎨 تصميم</button>
                    <button onClick={() => startEdit(ann)} className="text-xs px-2 py-1.5 rounded-lg hover:bg-blue-50 text-blue-500 font-bold border border-blue-100">✏️ تعديل</button>
                    <button onClick={() => pin(ann.id)} className="text-xs px-2 py-1.5 rounded-lg hover:bg-yellow-50 font-bold border border-gray-100">{ann.pinned ? "📌 إلغاء" : "📌"}</button>
                    <button onClick={() => del(ann.id)} className="text-xs px-2 py-1.5 rounded-lg hover:bg-red-50 text-red-500 font-bold border border-red-100">🗑️</button>
                  </div>
                </div>
                <AnnDateLine ann={ann} />
                <div className="text-gray-700 text-sm leading-relaxed mb-3 annhtml" dangerouslySetInnerHTML={{ __html: annFit(ann.content) }}></div>
                {ann.ack ? <React.Suspense fallback={null}><AnnAckCount api={annAckApi()} ann={ann} /></React.Suspense> : null}
                <div className="mb-3"><AnnViews id={ann.id} readOnly /></div>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span />
                  <div className="flex gap-2"><Badge color="gray">{ann.category}</Badge><Badge color={pColors[ann.priority]}>{ann.priority}</Badge></div>
                </div>
                {/* ── قسم الردود والتعليقات (ديسكتوب) ── */}
                <div className="mt-4 border-t border-gray-100 pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-black text-blue-700">
                      💬 الردود والتعليقات {(ann.replies||[]).length > 0 && <span className="bg-blue-100 text-blue-700 rounded-full px-2 py-0.5 mr-1">{ann.replies.length}</span>}
                    </span>
                    <button onClick={()=>setReplyFormOpen(p=>({...p,[ann.id]:!p[ann.id]}))}
                      className={`text-xs px-3 py-1.5 rounded-lg font-bold border transition-all ${replyFormOpen[ann.id]?"bg-blue-600 text-white border-blue-600":"bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"}`}>
                      {replyFormOpen[ann.id]?"✕ إلغاء":"+ أضف رد / تعليق"}
                    </button>
                  </div>
                  {(ann.replies||[]).map(r=>(
                    <div key={r.id} className="flex items-start gap-2 mb-2 bg-sky-50 border border-sky-200 rounded-xl px-3 py-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-black text-sky-800">👤 {r.name}</span>
                          <span className="text-xs text-gray-400">{r.date}</span>
                        </div>
                        <div className="text-sm text-sky-900 leading-relaxed">{r.text}</div>
                      </div>
                      <button onClick={()=>delAnnReply(ann.id,r.id)}
                        className="text-xs text-red-300 hover:text-red-500 font-bold flex-shrink-0 mt-0.5">✕</button>
                    </div>
                  ))}
                  {replyFormOpen[ann.id] && (
                    <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 mt-2">
                      <div className="flex gap-2 mb-2">
                        <input value={annReplyName[ann.id]||""} onChange={e=>setAnnReplyName(p=>({...p,[ann.id]:e.target.value}))}
                          placeholder="اسمك..."
                          className="flex-shrink-0 w-36 px-3 py-2 rounded-lg border border-gray-200 text-sm font-bold focus:outline-none focus:border-blue-400" />
                        <input value={annReplyText[ann.id]||""} onChange={e=>setAnnReplyText(p=>({...p,[ann.id]:e.target.value}))}
                          placeholder="اكتب تعليقك أو ردّك على هذا الإعلان..."
                          className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-blue-400"
                          onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();addAnnReply(ann.id);} }} />
                        <button onClick={()=>addAnnReply(ann.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex-shrink-0">
                          💬 إرسال
                        </button>
                      </div>
                      <div className="text-xs text-gray-400">اضغط Enter للإرسال</div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      )}
    </div>
  );
}


const ASM_ORD = ["p", "l", "lx", "x", "o", "a", "g"];

function AsmReports({ cfg, L, single }) {
  const [rk, setRk] = useState("month"); const [f, setF] = useState(""); const [t, setT] = useState(maKey(new Date())); const [data, setData] = useState(null); const [sel, setSel] = useState(single ? L[0] && L[0].k : null); const [q, setQ] = useState(""); const [flt, setFlt] = useState("");
  const range = () => { const now = new Date(); if (rk === "week") { const W = asmWeek(maKey(now)); return [W[0], W[4]]; } if (rk === "month") { const s0 = new Date(now); s0.setDate(now.getDate() - 29); return [maKey(s0), maKey(now)]; } if (rk === "term") return [cfg && cfg.term ? cfg.term : `${now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1}-08-01`, maKey(now)]; return [f, t]; };
  const [F0, T0] = range();
  useEffect(() => { if (!F0 || !T0) return; let a = true; setData(null); fbRange(ASM_NODE, F0, T0).then(d => a && setData(ptObj(d))).catch(() => a && setData({})); return () => { a = false; }; }, [F0, T0]);
  const days = data ? asmDays(cfg, data, F0, T0) : [];
  const rows = L.map(tc => { const c = {}; ASM_ORD.forEach(k => { c[k] = 0; }); const det = []; days.forEach(k => { const e = asmEff(cfg, data[k], k, tc.k); if (e.st) { c[e.st] = (c[e.st] || 0) + 1; det.push({ k, st: e.st, r: e.r || {}, auto: e.auto, lm: asmLateM(e.r, asmCut(cfg, data[k])) }); } }); const iss = c.l + c.a + c.o + c.g; const pc = days.length ? Math.round((c.p + c.lx + c.x) / days.length * 100) : 100; return { t: tc, c, det, iss, pc }; });
  const view = rows.filter(r => (!q || cvNorm(r.t.n).includes(cvNorm(q))) && (!flt || r.c[flt] > 0)).sort((a, b) => b.iss - a.iss || a.t.n.localeCompare(b.t.n, "ar"));
  const S = sel ? rows.find(r => r.t.k === sel) : null;
  const pcC = p => p >= 95 ? "#15803d" : p >= 85 ? "#0f766e" : p >= 70 ? "#b45309" : "#b91c1c";
  const lbl = `${asmHij(maDate(F0))} — ${asmHij(maDate(T0))}`;
  const printAll = () => inOpen(`<section class="pg">${inHdr("تقرير حضور المعلمين اليومي (الطابور والدوام)", `الفترة<br>${lbl}<br>أيام الرصد: ${maAr(days.length)}`)}<table><thead><tr><th>م</th><th class="r">المعلم</th>${ASM_ORD.map(k => `<th>${ASM_ST[k].ic}<br>${ASM_ST[k].l}</th>`).join("")}<th>نسبة الحضور</th></tr></thead><tbody>${view.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(r.t.n)}</b></td>${ASM_ORD.map(k => `<td style="background:${r.c[k] && k !== "p" ? ASM_ST[k].bg : "#fff"};font-weight:900;color:${r.c[k] && k !== "p" ? ASM_ST[k].c : "#94a3b8"}">${r.c[k] ? maAr(r.c[k]) : "—"}</td>`).join("")}<td><b style="color:${pcC(r.pc)}">${maAr(r.pc)}٪</b></td></tr>`).join("")}</tbody></table>${inSig(`${SP.principalShort}`, "مدير المدرسة")}</section>`, "تقرير حضور المعلمين");
  const printOne = r => inOpen(`<section class="pg">${inHdr(`تقرير حضور المعلم: ${ptEsc(r.t.n)}`, `الفترة<br>${lbl}`)}<div class="kp">${ASM_ORD.map(k => `<div><b style="color:${ASM_ST[k].c}">${maAr(r.c[k])}</b>${ASM_ST[k].ic} ${ASM_ST[k].l}</div>`).join("")}</div><table><thead><tr><th>م</th><th>اليوم</th><th>التاريخ</th><th>الحالة</th><th>الوقت</th><th class="r">ملاحظة / خروج / عودة</th></tr></thead><tbody>${r.det.filter(x => x.st !== "p").map((x, i) => `<tr><td>${maAr(i + 1)}</td><td>${maDay(maDate(x.k))}</td><td>${asmHij(maDate(x.k))}</td><td style="background:${ASM_ST[x.st].bg};color:${ASM_ST[x.st].c};font-weight:900">${ASM_ST[x.st].ic} ${ASM_ST[x.st].l}${x.auto ? " (تلقائي)" : ""}</td><td>${x.r.t ? mlFmtT(x.r.t) : "—"}</td><td class="r">${ptEsc([x.r.note, x.r.out ? `خرج ${mlFmtT(x.r.out)}` : "", x.r.ret ? `عاد ${mlFmtT(x.r.ret)}` : ""].filter(Boolean).join(" • "))}</td></tr>`).join("") || `<tr><td colspan="6">🌟 لا ملاحظات — حضور منتظم</td></tr>`}</tbody></table>${inSig(`${SP.principalShort}`, "مدير المدرسة")}</section>`, "تقرير المعلم");
  return <div className="grid gap-3" dir="rtl"><style>{HD_CSS}</style>
    <div className="ma-card p-3 flex gap-2 flex-wrap items-center">
      <div className="ma-tabs" style={{ padding: 4 }}>{[["week", "هذا الأسبوع"], ["month", "آخر ٣٠ يوماً"], ["term", "منذ بداية الفصل"], ["custom", "فترة محددة"]].map(([k, l]) => <button key={k} className={`ma-tab ${rk === k ? "on" : ""}`} onClick={() => setRk(k)}>{l}</button>)}</div>
      {rk === "custom" && <><input type="date" className="ma-inp" style={{ width: 150 }} value={f} onChange={e => setF(e.target.value)} /><input type="date" className="ma-inp" style={{ width: 150 }} value={t} onChange={e => setT(e.target.value)} /></>}
      <span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{lbl} • أيام الرصد {maAr(days.length)}</span>
      {!single && <button className="ma-btn gold" style={{ marginRight: "auto" }} disabled={!data} onClick={printAll}>🖨 تقرير كل المعلمين</button>}
    </div>
    {!data ? <div className="p-8 text-center text-gray-400 font-bold">⏳</div> : <>
      {!single && <><div className="flex gap-1 flex-wrap items-center"><input className="ma-inp" style={{ maxWidth: 220 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث بالاسم" />{[["", "الكل"], ...ASM_ORD.filter(k => k !== "p").map(k => [k, `${ASM_ST[k].ic} ${ASM_ST[k].l}`])].map(([k, l]) => <button key={k || "all"} className="stt-chip" style={flt === k ? { background: k ? ASM_ST[k].c : "#0f172a", color: "#fff", borderColor: "transparent" } : null} onClick={() => setFlt(k)}>{l}{k ? ` (${maAr(rows.filter(r => r.c[k] > 0).length)})` : ""}</button>)}</div>
        <div className="ma-card" style={{ padding: 0, overflow: "auto" }}><table className="hd-tbl" style={{ minWidth: 760, width: "100%" }}><thead><tr><th style={{ textAlign: "right" }}>المعلم</th>{ASM_ORD.map(k => <th key={k} title={ASM_ST[k].l}>{ASM_ST[k].ic}<br /><span style={{ fontSize: 10.5 }}>{ASM_ST[k].l}</span></th>)}<th>الحضور</th></tr></thead>
          <tbody>{view.map(r => <tr key={r.t.k} style={{ cursor: "pointer" }} onClick={() => setSel(r.t.k)}><td className="n" style={{ textAlign: "right", fontWeight: 900, padding: "8px 10px" }}>{r.t.n}</td>{ASM_ORD.map(k => <td key={k} style={{ textAlign: "center" }}>{r.c[k] ? <span className="stt-lv" style={{ background: k === "p" ? "#f1f5f9" : ASM_ST[k].bg, color: k === "p" ? "#334155" : ASM_ST[k].c }}>{maAr(r.c[k])}</span> : <span style={{ color: "#cbd5e1" }}>—</span>}</td>)}<td style={{ textAlign: "center" }}><b style={{ color: pcC(r.pc) }}>{maAr(r.pc)}٪</b></td></tr>)}</tbody></table></div>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>اضغط على أي معلم لعرض سجله يوماً بيوم وطباعته.</div></>}
      {S && <div style={single ? null : { position: "fixed", inset: 0, zIndex: 700, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "flex-end", justifyContent: "center", padding: 10 }} onClick={() => !single && setSel(null)}>
        <div className="ma-card p-4 grid gap-3" style={{ width: "min(720px,100%)", maxHeight: single ? undefined : "88vh", overflow: "auto" }} onClick={e => e.stopPropagation()}>
          <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 17 }}>👤 {S.t.n}</b><span className="stt-lv" style={{ background: "#f1f5f9", color: pcC(S.pc) }}>الحضور {maAr(S.pc)}٪</span><span style={{ marginRight: "auto" }} className="flex gap-2"><button className="ma-btn gold" onClick={() => printOne(S)}>🖨 طباعة</button>{!single && <button className="ma-btn" onClick={() => setSel(null)}>إغلاق</button>}</span></div>
          <div className="flex gap-1 flex-wrap">{ASM_ORD.map(k => <span key={k} className="stt-lv" style={{ background: ASM_ST[k].bg, color: ASM_ST[k].c, fontSize: 13 }}>{ASM_ST[k].ic} {ASM_ST[k].l}: {maAr(S.c[k])}</span>)}</div>
          <div className="grid gap-1">{S.det.filter(x => x.st !== "p").map(x => <div key={x.k} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", padding: "8px 10px", borderRadius: 12, background: ASM_ST[x.st].bg + "88", border: `1px solid ${ASM_ST[x.st].c}33` }}>
            <b style={{ fontSize: 13.5, minWidth: 140 }}>{maDay(maDate(x.k))} {asmHij(maDate(x.k), false)}</b><span className="stt-lv" style={{ background: "#fff", color: ASM_ST[x.st].c }}>{ASM_ST[x.st].ic} {ASM_ST[x.st].l}{x.auto ? " (تلقائي)" : ""}</span>
            <span style={{ fontSize: 12.5, fontWeight: 800, color: "#334155" }}>{[x.r.t ? `${x.st === "l" || x.st === "lx" ? "وصل" : "رُصد"} ${mlFmtT(x.r.t)}` : "", x.lm ? `تأخر ${maAr(x.lm)} د` : "", x.r.note, x.r.h && x.r.h.length ? `✎ عُدّل (كان: ${x.r.h.map(h => (ASM_ST[h.st] || {}).l || h.st).join("، ")})` : "", x.r.out ? `خرج ${mlFmtT(x.r.out)}` : "", x.r.ret ? `عاد ${mlFmtT(x.r.ret)}` : ""].filter(Boolean).join(" • ")}</span></div>)}
            {!S.det.some(x => x.st !== "p") && <div style={{ textAlign: "center", fontWeight: 900, color: "#15803d", padding: 14 }}>🌟 حضور منتظم — لا ملاحظات في هذه الفترة</div>}</div>
        </div></div>}
    </>}
  </div>;
}


const ttPFrom = (times, hm) => { const m = mlToMin(hm); if (m == null) return 0; const i = (times || []).findIndex(t => mlToMin(t[1]) > m); return i < 0 ? 99 : i; };

const ASM_NOTE = { p: { t: "✅ حضر — تعديل وقت الحضور", r: ["حضر مبكراً وتأخر رصده", "كان في الساحة", "رُصد متأخراً بالخطأ", "كان مع الطلاب"], ph: "ملاحظة (اختياري)", at: "وقت الحضور الفعلي — عدّله إذا تأخر رصده" }, l: { t: "⏰ متأخر", r: ["تأخر صباحي", "ازدحام مروري", "ظرف طارئ", "بدون عذر"], ph: "سبب التأخر (اختياري)", at: "وقت الوصول — يُسجَّل الآن تلقائياً ويمكنك تعديله", lt: 1 }, a: { t: "🚶 تواجد ولم يحضر الطابور", r: ["كان في غرفة المعلمين", "كان في الفصل", "وصل أثناء الطابور ولم يحضره", "مشغول بعمل آخر"], ph: "ملاحظة (اختياري)" }, x: { t: "📝 مستأذن", r: ["استئذان مسبق", "ظرف طارئ", "مهمة رسمية", "إجازة", "مناوبة خارج الساحة", "خروج بإذن"], ph: "سبب الاستئذان (اختياري)", out: "وقت الخروج من المدرسة (إن خرج — اتركه فارغاً لاستئذان الطابور فقط)" }, lx: { t: "🕐 تأخر لظرف", r: ["ظرف صحي", "ظرف أسري", "ازدحام أو حادث مروري", "مراجعة جهة حكومية", "مهمة رسمية"], ph: "الظرف (اختياري)", at: "وقت الوصول" }, o: { t: "🏃 خرج دون إذن", r: ["خرج دون إبلاغ الإدارة", "لم يُعثر عليه في المدرسة", "ترك حصته وخرج"], ph: "ملاحظة (اختياري)", out: "وقت الخروج", req: 1 } };

const ASM_LATE_OK = ["l", "lx", "g", "o", "x"];

function asmQGet() { try { return JSON.parse(localStorage.getItem(ASM_Q) || "{}") || {}; } catch { return {}; } }

function asmQSet(q) { try { localStorage.setItem(ASM_Q, JSON.stringify(q)); } catch {} }

async function asmFlush() { const q = asmQGet(); const ks = Object.keys(q); if (!ks.length) return 0; const ok = await fbPatch(q); if (ok) { const n = asmQGet(); ks.forEach(k => { if (JSON.stringify(n[k]) === JSON.stringify(q[k])) delete n[k]; }); asmQSet(n); return Object.keys(n).length; } return ks.length; }

async function asmWrite(obj) { const q = { ...asmQGet(), ...obj }; asmQSet(q); return (await asmFlush()) === 0; }

const asmLvl = (n, w) => n <= 0 ? { l: "منتظم", c: "#15803d", bg: "#dcfce7" } : n < w - 1 ? { l: "ملاحظة", c: "#b45309", bg: "#fef3c7" } : n < w ? { l: "يحتاج متابعة", c: "#c2410c", bg: "#ffedd5" } : { l: "يستحق تنبيهاً", c: "#b91c1c", bg: "#fee2e2" };

function AssemblyPage({ by = "الإدارة", canEdit = true, ro = false, me = null }) {
  const [cfg, setCfg] = useState(null); const [tab, setTab] = useState(ro ? "me" : "day");
  const [dateK, setDateK] = useState(maKey(new Date())); const [day, setDay] = useState({});
  const [wk, setWk] = useState(null); const [rng, setRng] = useState({ kind: "month", f: "", t: "", data: null });
  const [q, setQ] = useState(""); const [flt, setFlt] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [pend, setPend] = useState(Object.keys(asmQGet()).length); const [unlock, setUnlock] = useState(false); const [now, setNow] = useState(new Date());
  const [note, setNote] = useState(null); const [addN, setAddN] = useState(""); const [imp, setImp] = useState(null); const [hdi, setHdi] = useState(null);
  const [ttT, setTtT] = useState(null); const [tAbs, setTAbs] = useState({}); const [ttTimes, setTtTimes] = useState(null); // ربط «غائب اليوم» بغياب جدول الحصص
  useEffect(() => { if (ro) return; maGet(TT_NODE).then(a => setTtT(ttFresh(a))).catch(() => {}); maGet(TT_CFG).then(c => setTtTimes(ttFixTimes(c && Array.isArray(c.times) && c.times.length ? c.times : TT_PDF.times))).catch(() => setTtTimes(ttFixTimes(TT_PDF.times))); }, []);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3200); };
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 20000); const f = async () => setPend(await asmFlush()); f(); const t2 = setInterval(f, 12000); window.addEventListener("online", f); return () => { clearInterval(t); clearInterval(t2); window.removeEventListener("online", f); }; }, []);
  useEffect(() => { (async () => { const c = await maGet(ASM_CFG); const c1 = c && typeof c === "object" ? c : { cut: "07:05", warn: 3, T: {} };
    if (canEdit && !ro && !c1.dpFrom && c1.dp !== 0) { const k = maKey(new Date()); c1.dpFrom = k; c1.dp = 1; fbPatch({ [`${ASM_CFG}/dpFrom`]: k, [`${ASM_CFG}/dp`]: 1 }); }
    setCfg(c1); })(); }, []);
  const loadDay = async () => { if (!ro) maGet(`${TT_ABS}/${dateK}`).then(x => setTAbs(ptObj(x))).catch(() => {}); const d = await maGet(`${ASM_NODE}/${dateK}`); const qd = asmQGet(); const o = { ...ptObj(d) }; Object.entries(qd).forEach(([p, v]) => { const m = p.match(new RegExp(`^${ASM_NODE}/${dateK}/(.+)$`)); if (m) { if (v === null) delete o[m[1]]; else o[m[1]] = v; } }); setDay(o); };
  const W = asmWeek(dateK);
  const loadWeek = async () => { const d = await fbRange(ASM_NODE, W[0], W[4]); setWk(ptObj(d)); };
  useEffect(() => { loadDay(); loadWeek(); const t = setInterval(() => { if (!note) { loadDay(); } }, 30000); return () => clearInterval(t); }, [dateK]);
  const runRange = async (kind = rng.kind, f0 = rng.f, t0 = rng.t) => {
    const t = new Date(); let f = f0, to = t0 || maKey(t);
    if (kind === "month") { const s = new Date(t); s.setDate(t.getDate() - 29); f = maKey(s); to = maKey(t); }
    if (kind === "term") { f = cfg && cfg.term ? cfg.term : `${t.getMonth() >= 7 ? t.getFullYear() : t.getFullYear() - 1}-08-01`; to = maKey(t); }
    if (!f) return; setRng(r => ({ ...r, kind, f, t: to, data: null })); const d = await fbRange(ASM_NODE, f, to); setRng(r => ({ ...r, kind, f, t: to, data: ptObj(d) }));
  };
  useEffect(() => { if (tab === "rng" && cfg) runRange(); }, [tab, cfg && cfg.term]);
  if (!cfg) return <div className="p-10 text-center font-bold text-gray-400">⏳</div>;

  const L = asmTeachers(cfg); const warn = +cfg.warn || 3;
  const D = maDate(dateK); const isToday = dateK === maKey(new Date()); const wd = D.getDay(); const work = wd !== 5 && wd !== 6;
  const cut = asmCut(cfg, day); const past = asmPast(dateK, cut);
  const nowHM = maPad(now.getHours()) + ":" + maPad(now.getMinutes());
  const left = isToday ? mlToMin(cut) - (now.getHours() * 60 + now.getMinutes()) : null;
  const dpOn = asmDP(cfg, dateK) || (dateK >= ASM_DP_RULE && dateK <= maKey(new Date()) && work) || (cfg.dp !== 0 && cfg.dpFrom && dateK >= cfg.dpFrom && dateK <= maKey(new Date()) && work);
  const locked = !canEdit ? (!isToday || past) : dpOn ? (!isToday && !unlock) : (!isToday && !unlock) || (past && !unlock);
  const wkDay = k => k === dateK ? day : ptObj(wk && wk[k]);
  const wkAbs = tk => W.filter(k => asmEff(cfg, wkDay(k), k, tk).st === "a").length;
  const eff = tk => asmEff(cfg, day, dateK, tk);
  const cnt = s => L.filter(t => eff(t.k).st === s).length; const un = L.filter(t => !eff(t.k).st).length;

  const saveCfg = async (patch) => { const n = { ...cfg, ...patch }; setCfg(n); const o = {}; Object.entries(patch).forEach(([k, v]) => { o[`${ASM_CFG}/${k}`] = v; }); const ok = await fbPatch(o); if (!ok) toast("⚠️ تعذّر حفظ الإعدادات"); return ok; };
  const lateOK = k => canEdit && isToday && work && ASM_LATE_OK.includes(k);
  // مزامنة «غائب اليوم» مع غياب جدول الحصص (school-tt-abs) لتوزيع حصص الانتظار تلقائياً
  const ttIdx = t => ttT ? sttFindMe(ttT, t.n) : -1;
  const syncAbs = async (t, on, opt = {}) => {
    const ti = ttIdx(t); if (ti < 0) return on ? " — لم يُعثر على اسمه في جدول الحصص" : "";
    const cur = ptObj(tAbs); const key = "t" + ti; const tms = ttTimes || ttFixTimes(TT_PDF.times);
    if (on && cur[key] && (opt.from || opt.ret)) { const rec = { ...cur[key], ...(opt.from ? { fromP: ttPFrom(tms, opt.from), out: opt.from } : {}), ...(opt.ret ? { toP: ttPTo(tms, opt.ret), ret: opt.ret } : {}) }; setTAbs({ ...cur, [key]: rec }); const ok = await maPut(`${TT_ABS}/${dateK}/${key}`, rec); return ok ? (opt.ret ? ` — عُدّل في جدول الحصص (${ttAbsLbl(rec, tms)})` : ` — من الحصة ${TT_ORD[rec.fromP] || ""} في جدول الحصص`) : " — ⚠️ تعذّر تحديث جدول الحصص"; }
    if (on) { if (cur[key]) return " — مسجّل غائباً في جدول الحصص"; const o = Object.values(cur).filter(x => x && x.ti != null).length + 1; const rec = { ti, o, at: Date.now(), by, src: "asm", ...(opt.from ? { fromP: ttPFrom(tms, opt.from), out: opt.from } : {}) }; setTAbs({ ...cur, [key]: rec }); const ok = await maPut(`${TT_ABS}/${dateK}/${key}`, rec); return ok ? ` — أُضيف لغياب جدول الحصص (احتياط ${maAr(Math.min(o, 3))})` : " — ⚠️ تعذّر إضافته لجدول الحصص"; }
    if (!cur[key] || cur[key].src !== "asm") return "";
    const rest = Object.values(cur).filter(x => x && x.ti != null && +x.ti !== ti).sort((a, b) => (a.o || 0) - (b.o || 0)); const n = {}; rest.forEach((x, i) => { n["t" + x.ti] = { ...x, o: i + 1 }; });
    setTAbs(n); await maPut(`${TT_ABS}/${dateK}`, Object.keys(n).length ? n : null); return " — أُزيل من غياب جدول الحصص";
  };
  const setSt = async (t, st, extra = {}) => {
    const fix = extra.fix && isToday; delete extra.fix;
    if (locked && !lateOK(st) && !fix) { toast(past ? `⏹ انتهى وقت الحصر (${mlFmtT(cut)}) — يمكنك تسجيل «متأخر» أو «غائب اليوم»` : "🔒 الرصد لليوم الحالي فقط"); return; }
    const cur = day[t.k]; const path = `${ASM_NODE}/${dateK}/${t.k}`; const keep = extra.keep; delete extra.keep;
    // سجل التعديلات: لا يضيع أي رصد سابق — يُحفظ ما كان قبل التصحيح
    const hist = cur && cur.st ? [...maArr(cur.h), { st: cur.st, t: cur.t || "", by: cur.by || "", at: cur.at || 0, ...(cur.note ? { note: cur.note } : {}) }].slice(-6) : null;
    if (dpOn && cur && cur.st === st && !keep && st !== "p") { const rec = { st: "p", t: nowHM, by, at: Date.now(), h: hist }; setDay(d => ({ ...d, [t.k]: rec })); const ok = await asmWrite({ [path]: rec }); setPend(Object.keys(asmQGet()).length); const m = st === "g" || cur.out ? await syncAbs(t, false) : ""; toast(ok ? `↩ أُعيد ${t.n} «حاضراً»${m}` : "📴 حُفظ على الجهاز — سيُرفع عند عودة الاتصال"); return; }
    if (cur && cur.st === st && !extra.note && !extra.out && !keep) { setDay(d => { const n = { ...d }; delete n[t.k]; return n; }); const ok = await asmWrite({ [path]: null }); setPend(Object.keys(asmQGet()).length); const m = st === "g" || cur.out ? await syncAbs(t, false) : ""; if (!ok) toast("📴 حُفظ على الجهاز — سيُرفع عند عودة الاتصال"); else if (m) toast("↩ أُلغي الغياب" + m); return; }
    const rec = { st, t: nowHM, by, at: Date.now(), ...extra }; if (!rec.note) delete rec.note; if (!rec.out) delete rec.out; if (hist && (cur.st !== st || keep)) rec.h = hist; else if (cur && cur.h) rec.h = cur.h; if (cur && cur.ret && cur.st === st) rec.ret = cur.ret;
    setDay(d => ({ ...d, [t.k]: rec })); const ok = await asmWrite({ [path]: rec }); setPend(Object.keys(asmQGet()).length);
    const linked = r => r && (r.st === "g" || (r.out && (r.st === "o" || r.st === "x")));
    const m = st === "g" ? await syncAbs(t, true) : linked(rec) ? await syncAbs(t, true, { from: rec.out }) : linked(cur) ? await syncAbs(t, false) : "";
    if (!ok) toast("📴 حُفظ على الجهاز — سيُرفع عند عودة الاتصال"); else if (st === "g") toast(`🚫 ${t.n} غائب اليوم${m}`); else if (st === "l") { const lm = asmLateM(rec, cut); toast(`⏰ ${t.n} متأخر — وصل ${mlFmtT(rec.t)}${lm ? ` (تأخر ${maAr(lm)} دقيقة)` : ""}${m}`); } else if (st === "p" && hist) toast(`✅ صُحِّح: ${t.n} حاضر`); else if (st === "o") toast(`🏃 ${t.n} خرج دون إذن ${rec.out ? mlFmtT(rec.out) : ""}${m}`); else if (m) toast("✓ تم" + m);
  };
  // عودة معلم غائب/خارج: تُسجَّل ساعة العودة وتتوقف تغطية حصصه بعد عودته في جدول الحصص
  const retT = async t => { const cur = day[t.k]; if (!cur) return; const hm = (window.prompt(`وقت عودة ${t.n} (مثال 09:20):`, nowHM) || "").trim(); if (!/^\d{1,2}:\d{2}$/.test(hm)) return; const ret = hm.padStart(5, "0");
    const rec = { ...cur, ret }; setDay(d => ({ ...d, [t.k]: rec })); await asmWrite({ [`${ASM_NODE}/${dateK}/${t.k}`]: rec }); const m = await syncAbs(t, true, { ret }); toast(`↩️ ${t.n} عاد ${mlFmtT(ret)}${m}`); };
  const allPresent = async () => {
    const rest = L.filter(t => !(day[t.k] && day[t.k].st)); if (!rest.length) return; if (!window.confirm(`تسجيل «حضر» لـ ${maAr(rest.length)} معلم غير مرصود؟`)) return;
    const o = {}; const n = { ...day }; rest.forEach(t => { const r = { st: "p", t: nowHM, by, at: Date.now() }; o[`${ASM_NODE}/${dateK}/${t.k}`] = r; n[t.k] = r; }); setDay(n); const ok = await asmWrite(o); setPend(Object.keys(asmQGet()).length); toast(ok ? `✅ سُجّل حضور ${maAr(rest.length)} معلم` : "📴 حُفظ على الجهاز");
  };
  const setCut = async (v, always) => { if (!v) return; if (always) await saveCfg({ cut: v }); setDay(d => ({ ...d, _cut: v })); await asmWrite({ [`${ASM_NODE}/${dateK}/_cut`]: v }); toast(`⏱ ينتهي الحصر الساعة ${mlFmtT(v)}${always ? " (افتراضياً لكل الأيام)" : " اليوم"}`); };

  // ── 📥 الرصد من ملف «حضوري»: من سجّل حضوره حتى وقت الطابور = حضر، والباقي اقتراح يعدّله الوكيل قبل الاعتماد
  const hdPropose = (r, cv) => { if (!r) return ""; const st = String(r.st || ""); if (/اجازة|إجازة|استئذان/.test(st)) return "x"; if (/غياب/.test(st) || !r.a) return ""; return r.a <= cv ? "p" : "l"; };
  const hdVal = (H, it) => H.sel[it.t.k] !== undefined ? H.sel[it.t.k] : it.cur ? "" : hdPropose(it.r, H.cut);
  const hdOpen = async file => {
    setBusy(true);
    try {
      const P = await hdParse(file); const rows = P.rows.filter(x => x.dk === dateK);
      if (!rows.length) { const ds = [...new Set(P.rows.map(x => x.dk))].sort(); toast(P.rows.length ? `الملف لا يحتوي على يوم ${maDay(D)} ${asmHij(D)} — تاريخ الملف: ${ds.slice(0, 3).map(k => asmHij(maDate(k))).join("، ")}. اختر ذلك اليوم أولاً ثم ارفع الملف` : "لم أتعرّف على الملف — ارفع تقرير «حضوري» بصيغة Excel"); return; }
      // المطابقة برقم الهوية أولاً، ثم بالاسم مقارنةً بكل القائمة (حتى لا يلتبس اسمان متشابهان)
      const used = new Set(); const M = {}; const dict = Object.fromEntries(L.map(t => [t.k, { name: t.n }]));
      L.forEach(t => { const r = t.rid ? rows.find(x => x.nid === licNormId(t.rid)) : null; if (r) { M[t.k] = r; used.add(r); } });
      rows.forEach(r => { if (used.has(r)) return; const k = cvMatch(r.n, dict); if (k && !M[k]) { M[k] = r; used.add(r); } });
      const items = L.map(t => { const cur = day[t.k]; return { t, r: M[t.k] || null, cur: cur && cur.st ? cur : null }; });
      setHdi({ items, extra: rows.filter(x => !used.has(x)), cut: cfg.hdCut || "07:30", sel: {}, name: file.name });
    } catch (e) { toast("تعذّر قراءة الملف: " + (e?.message || e)); }
    finally { setBusy(false); }
  };
  const hdApply = async () => {
    const H = hdi; const o = {}; const n = { ...day }; const gs = []; let c = 0;
    H.items.forEach(it => { const v = hdVal(H, it); if (!v) return; const cur = day[it.t.k]; if (cur && cur.st === v) return;
      const hist = cur && cur.st ? [...maArr(cur.h), { st: cur.st, t: cur.t || "", by: cur.by || "", at: cur.at || 0, ...(cur.note ? { note: cur.note } : {}) }].slice(-6) : null;
      const rec = { st: v, t: (it.r && it.r.a) || nowHM, by, at: Date.now(), src: "hd", ...(v === "l" || v === "lx" ? { lc: H.cut } : {}), ...(hist ? { h: hist } : {}) };
      o[`${ASM_NODE}/${dateK}/${it.t.k}`] = rec; n[it.t.k] = rec; c++; if (v === "g") gs.push(it.t); });
    if (H.cut !== (cfg.hdCut || "07:30")) saveCfg({ hdCut: H.cut });
    setHdi(null); if (!c) { toast("لا تغييرات للاعتماد"); return; }
    setDay(n); const ok = await asmWrite(o); setPend(Object.keys(asmQGet()).length);
    for (const t of gs) await syncAbs(t, true);
    toast(ok ? `📥 اعتُمد رصد ${maAr(c)} معلم من ملف حضوري — يمكنك تعديل أي معلم من أزراره` : "📴 حُفظ على الجهاز — سيُرفع عند عودة الاتصال");
  };

  // ── استيراد الأسماء
  const doImport = async (src) => {
    setBusy(true); let names = [];
    try {
      if (src === "cv") { const d = await cvLoad(); names = cvTeachers(d.plan).map(t => ({ n: t.name, s: t.s, rid: d.cfg.links[t.tk] || cvMatch(t.name, d.lic) })); }
      if (src === "lic") { const l = ptObj(await maGet(LIC_NODE)); names = Object.entries(l).filter(([, x]) => x && x.name).map(([id, x]) => ({ n: x.name, rid: id })); }
      if (src === "site") { const t = await DB.get("school-teachers", []); names = (Array.isArray(t) ? t : []).map(x => ({ n: typeof x === "string" ? x : x && x.name })).filter(x => x.n); }
      if (src === "tt") { const a = await maGet(TT_NODE); const T = ttFresh(a); names = T.T.map(n => ({ n: ttClean(n) })); }
    } catch (e) { alert("تعذّر الاستيراد: " + (e?.message || e)); }
    const lic = src === "lic" ? null : await maGet(LIC_NODE);
    const cur = ptObj(cfg.T); const exists = Object.values(cur).filter(x => x && x.n);
    const add = {}; let o = Object.keys(cur).length;
    names.forEach(x => { const nm = String(x.n || "").replace(/\s+/g, " ").trim(); if (!nm) return; const k = asmK(nm); const dup = cur[k] || add[k] || exists.find(e => cvMatch(nm, { e: { name: e.n } }) === "e"); if (dup) { if (dup.off && cur[dup.k]) add[dup.k] = { ...dup, off: 0 }; return; } add[k] = { k, n: nm, s: x.s || "", rid: x.rid || (lic ? cvMatch(nm, lic) : null) || "", o: ++o }; });
    setBusy(false); setImp({ src, add, total: names.length });
  };
  const confirmImp = async () => { const T = { ...ptObj(cfg.T), ...imp.add }; await saveCfg({ T }); setImp(null); toast(`✅ أُضيف ${maAr(Object.keys(imp.add).length)} معلم`); };
  const addOne = async () => { const nm = addN.trim(); if (!nm) return; const k = asmK(nm); const lic = await maGet(LIC_NODE); const T = { ...ptObj(cfg.T), [k]: { k, n: nm, s: "", rid: cvMatch(nm, lic) || "", o: L.length + 1 } }; await saveCfg({ T }); setAddN(""); toast("✅ أُضيف " + nm); };
  const hideT = async t => { if (!window.confirm(`إخفاء «${t.n}» من قائمة الطابور؟ (تبقى سجلاته السابقة)`)) return; await saveCfg({ T: { ...ptObj(cfg.T), [t.k]: { ...t, off: 1 } } }); };

  // ── الطباعة
  const sig = inSig(by, "وكيل المدرسة");
  const printDay = () => {
    const g = s => L.filter(t => eff(t.k).st === s);
    const tbl = L.map((t, i) => { const e = eff(t.k); const s = ASM_ST[e.st]; const n = wkAbs(t.k); return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(t.n)}</b></td><td>${ptEsc(t.s || "")}</td><td style="background:${s ? s.bg : "#fff"};color:${s ? s.c : "#94a3b8"};font-weight:900">${s ? s.ic + " " + s.l : "لم يُرصد"}</td><td>${e.r && e.r.t ? maAr(e.r.t) + (asmLateM(e.r, cut) ? ` (تأخر ${maAr(asmLateM(e.r, cut))} د)` : "") : e.dp ? "افتراضي" : e.auto ? "بعد انتهاء الحصر" : ""}</td><td style="font-weight:900;color:${asmLvl(n, warn).c}">${maAr(n)}</td><td class="r">${ptEsc((e.r && e.r.note) || "")}</td></tr>`; }).join("");
    inOpen(`<section class="pg">${inHdr("سجل حضور المعلمين للطابور الصباحي", `${maDay(D)}<br>${asmHij(D)}<br>${maGreg(D)}`)}
      <div class="kp" style="grid-template-columns:repeat(6,1fr)"><div><b>${maAr(cnt("p"))}</b>✅ حضروا</div><div><b style="color:#b91c1c">${maAr(cnt("a"))}</b>🚶 تواجد ولم يحضر الطابور</div><div><b style="color:#b45309">${maAr(cnt("x"))}</b>📝 مستأذنون</div><div><b style="color:#c2410c">${maAr(cnt("l"))}</b>⏰ متأخرون</div><div><b style="color:#7f1d1d">${maAr(cnt("g"))}</b>🚫 غائبون اليوم</div><div><b>${L.length ? maAr(Math.round(cnt("p") / Math.max(1, L.length - cnt("x") - cnt("g")) * 100)) : "٠"}٪</b>نسبة الحضور</div></div>
      <div style="text-align:center;font-size:11px;font-weight:800;color:#64748b">وقت انتهاء الحصر: ${mlFmtT(cut)}</div>
      <table><thead><tr><th>م</th><th class="r">المعلم</th><th>التخصص</th><th>الحالة</th><th>وقت الرصد</th><th>غياب الأسبوع</th><th class="r">ملاحظة</th></tr></thead><tbody>${tbl}</tbody></table>${sig}</section>`, "حضور الطابور", ASM_PCSS);
  };
  const weekTable = (days, getDay) => {
    const rows = L.map(t => { const st = days.map(k => asmEff(cfg, getDay(k), k, t.k).st); const a = st.filter(x => x === "a").length, p = st.filter(x => x === "p").length, x = st.filter(x => x === "x").length; return { t, st, a, p, x }; });
    return rows;
  };
  const printWeek = () => {
    const rows = weekTable(W, wkDay).sort((a, b) => b.a - a.a || a.t.n.localeCompare(b.t.n, "ar"));
    const head = `<tr><th>م</th><th class="r">المعلم</th>${W.map(k => `<th>${maDay(maDate(k))}<br><small>${asmHij(maDate(k), false)}</small></th>`).join("")}<th>حضر</th><th>لم يحضر</th><th>مستأذن</th><th>المستوى</th></tr>`;
    const body = rows.map((r, i) => { const lv = asmLvl(r.a, warn); return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(r.t.n)}</b></td>${r.st.map(s => `<td style="background:${s ? ASM_ST[s].bg : "#fff"}">${s ? ASM_ST[s].ic : "·"}</td>`).join("")}<td>${maAr(r.p)}</td><td style="color:#b91c1c;font-weight:900">${maAr(r.a)}</td><td>${maAr(r.x)}</td><td><span class="lv" style="background:${lv.bg};color:${lv.c}">${lv.l}</span></td></tr>`; }).join("");
    const tp = rows.reduce((s, r) => s + r.p, 0), ta = rows.reduce((s, r) => s + r.a, 0);
    inOpen(`<section class="pg">${inHdr("الإحصائية الأسبوعية لحضور المعلمين للطابور الصباحي", `من ${asmHij(maDate(W[0]))}<br>إلى ${asmHij(maDate(W[4]))}`)}
      <div class="kp"><div><b>${maAr(L.length)}</b>عدد المعلمين</div><div><b>${maAr(tp)}</b>مرات الحضور</div><div><b style="color:#b91c1c">${maAr(ta)}</b>مرات عدم الحضور</div><div><b>${tp + ta ? maAr(Math.round(tp / (tp + ta) * 100)) : "٠"}٪</b>نسبة الانضباط</div></div>
      <table><thead>${head}</thead><tbody>${body}</tbody></table>
      <div style="font-size:10.5px;color:#64748b;margin-top:6px">✅ حضر • ❌ لم يحضر • 📝 مستأذن • · لا يوجد حصر</div>${sig}</section>`, "إحصائية الطابور الأسبوعية", ASM_PCSS);
  };
  const printRange = () => {
    const days = asmDays(cfg, rng.data, rng.f, rng.t);
    const rows = weekTable(days, k => rng.data[k]).sort((a, b) => b.a - a.a);
    inOpen(`<section class="pg">${inHdr("تقرير حضور المعلمين للطابور الصباحي", `من ${asmHij(maDate(rng.f))}<br>إلى ${asmHij(maDate(rng.t))}<br>أيام الحصر: ${maAr(days.length)}`)}
      <table><thead><tr><th>م</th><th class="r">المعلم</th><th>حضر</th><th>لم يحضر</th><th>مستأذن</th><th>نسبة الحضور</th><th>المستوى</th><th class="r">تواريخ عدم الحضور</th></tr></thead><tbody>${rows.map((r, i) => { const lv = asmLvl(r.a, warn); const pc = r.p + r.a ? Math.round(r.p / (r.p + r.a) * 100) : 100; return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(r.t.n)}</b></td><td>${maAr(r.p)}</td><td style="color:#b91c1c;font-weight:900">${maAr(r.a)}</td><td>${maAr(r.x)}</td><td><div class="bar"><i style="width:${pc}%;background:${pc >= 90 ? "#16a34a" : pc >= 75 ? "#f59e0b" : "#dc2626"}"></i></div>${maAr(pc)}٪</td><td><span class="lv" style="background:${lv.bg};color:${lv.c}">${lv.l}</span></td><td class="r" style="font-size:9.5px">${days.filter((k, j) => r.st[j] === "a").map(k => asmHij(maDate(k), false)).join("، ")}</td></tr>`; }).join("")}</tbody></table>${sig}</section>`, "تقرير الطابور", ASM_PCSS);
  };
  const printNotice = (t, dates) => {
    inOpen(`<section class="pg">${inHdr("إشعار بعدم حضور الطابور الصباحي", `${maDay(new Date())}<br>${asmHij(new Date())}`)}
      <div class="lt">المكرّم الأستاذ / <b>${ptEsc(t.n)}</b> &nbsp;&nbsp;&nbsp; وفقه الله<br>السلام عليكم ورحمة الله وبركاته،<br>
      يُعدّ الطابور الصباحي بدايةً تربوية ليوم الطلاب، وحضور المعلمين له من صور القدوة والانضباط. وقد لوحظ عدم حضوركم الطابور الصباحي <b>${dates.length === 1 ? "مرة واحدة" : dates.length === 2 ? "مرتين" : `(${maAr(dates.length)}) ${dates.length <= 10 ? "مرات" : "مرة"}`}</b> في الأيام التالية:</div>
      <table><thead><tr><th>م</th><th>اليوم</th><th>التاريخ</th></tr></thead><tbody>${dates.map((k, i) => `<tr><td>${maAr(i + 1)}</td><td>${maDay(maDate(k))}</td><td>${asmHij(maDate(k))}</td></tr>`).join("")}</tbody></table>
      <div class="lt">نأمل منكم الحرص على الحضور قبل الساعة <b>${mlFmtT(cfg.cut || "07:05")}</b>، شاكرين لكم تعاونكم وحرصكم.</div>
      <div class="sg"><div>المعلم (بالعلم والاطلاع)<br><b class="pn">${ptEsc(t.n)}</b><span>............</span></div><div>وكيل المدرسة<br><span>............</span></div><div>مدير المدرسة<br><b class="pn">${SP.principalShort}</b><span>............</span></div></div></section>`, "إشعار", ASM_PCSS);
  };

  // ── عرض المعلم (بالهوية)
  const mine = ro ? asmMine(cfg, me) : null;
  const MeView = () => {
    if (!mine) return <div className="ma-card p-8 text-center"><div style={{ fontSize: 42 }}>🔎</div><b>لم يُعثر على اسمك في قائمة الطابور</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700, marginTop: 6 }}>راجع وكيل المدرسة لإضافة اسمك</div></div>;
    const n = wkAbs(mine.k); const lv = asmLvl(n, warn);
    return <div className="grid gap-3">
      <div className="asm-me grid gap-3">
        <div className="flex items-center gap-3"><div className="asm-av" style={{ background: "linear-gradient(135deg,#6d28d9,#be185d)", width: 50, height: 50, fontSize: 20 }}>{mine.n.trim()[0]}</div><div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 17 }}>أ. {mine.n}</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>الأسبوع: {asmHij(maDate(W[0]), false)} إلى {asmHij(maDate(W[4]))}</div></div><span className="asm-lvl" style={{ background: lv.bg, color: lv.c }}>{lv.l}</span></div>
        <div className="asm-days">{W.map(k => { const e = asmEff(cfg, wkDay(k), k, mine.k); const s = ASM_ST[e.st]; return <div key={k} style={{ background: s ? s.bg : "#f8fafc", color: s ? s.c : "#94a3b8", border: k === maKey(new Date()) ? "2px solid #6d28d9" : "2px solid transparent" }}>{maDay(maDate(k))}<span>{s ? s.ic : "·"}</span><small style={{ fontSize: 10.5 }}>{s ? s.l : k > maKey(new Date()) ? "قادم" : "لا حصر"}</small>{e.r && e.r.t && <small style={{ display: "block", fontSize: 10, color: "#64748b" }}>{maAr(e.r.t)}</small>}</div>; })}</div>
        <div style={{ borderRadius: 16, padding: "12px 14px", background: n ? "#fff7ed" : "#f0fdf4", fontWeight: 900, fontSize: 14.5, color: n ? "#9a3412" : "#166534" }}>{n ? `عدد مرات عدم حضور الطابور هذا الأسبوع: ${maAr(n)}` : "🌟 شكراً لانضباطك — حضرت الطابور طوال هذا الأسبوع"}</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8" }}>⏱ ينتهي حصر الطابور يومياً الساعة {mlFmtT(cfg.cut || "07:05")}</div>
      </div>
      <div className="flex gap-2 justify-center"><button className="ma-btn" onClick={() => setDateK(maKey(new Date(maDate(W[0]).getTime() - 7 * 864e5)))}>→ الأسبوع السابق</button>{!isToday && <button className="ma-btn" onClick={() => setDateK(maKey(new Date()))}>هذا الأسبوع</button>}</div>
    </div>;
  };
  if (ro) return <div className="ma px-2 md:px-5 py-3" dir="rtl"><style>{MA_CSS + STT_CSS + ASM_CSS}</style><div style={{ maxWidth: 720, margin: "0 auto" }} className="grid gap-3"><div className="asm-hero"><div style={{ fontSize: 22, fontWeight: 900 }}>🎺 حضوري للطابور الصباحي</div><div style={{ fontSize: 13, fontWeight: 800, opacity: .9 }}>{maDay(new Date())} • {asmHij(new Date())}</div></div>{wk ? <MeView /> : <div className="p-8 text-center text-gray-400 font-bold">⏳</div>}{mine && <><b style={{ fontSize: 15 }}>🗂️ سجلي في الفترة</b><AsmReports cfg={cfg} L={[mine]} single /></>}</div></div>;

  const shown = L.filter(t => (!q || cvNorm(t.n).includes(cvNorm(q))) && (!flt || (flt === "u" ? !eff(t.k).st : eff(t.k).st === flt)));
  const avC = ["#6d28d9", "#0891b2", "#db2777", "#059669", "#ea580c", "#2563eb", "#9333ea"];
  const wRows = wk ? weekTable(W, wkDay).sort((a, b) => b.a - a.a || a.t.n.localeCompare(b.t.n, "ar")) : [];

  return (
    <div className="ma px-2 md:px-6 py-3" dir="rtl">
      <style>{MA_CSS + STT_CSS + ASM_CSS}</style>
      <div className="grid gap-3" style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="asm-hero">
          <div className="grid gap-2" style={{ position: "relative", zIndex: 1 }}>
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>{SP.name}</div><div style={{ fontSize: 22, fontWeight: 900 }}>🎺 حضور المعلمين للطابور الصباحي</div><div style={{ fontSize: 13.5, fontWeight: 800 }}>{maDay(D)} • {asmHij(D)}</div></div>
              <div className="flex gap-2 items-center"><input type="date" className="ma-inp" style={{ width: 150, height: 38, color: "#0f172a", background: "#fff", fontWeight: 800 }} value={dateK} onChange={e => e.target.value && setDateK(e.target.value)} />{!isToday && <button className="ma-btn" onClick={() => setDateK(maKey(new Date()))}>اليوم</button>}</div>
            </div>
            <div className="flex gap-2 flex-wrap items-center">
              {isToday && work && (left > 0 ? <span className="asm-clock"><i />الحصر مفتوح • ينتهي {mlFmtT(cut)} (بعد {maAr(left)} د)</span> : <span className="asm-clock" style={{ background: "rgba(0,0,0,.25)" }}>⏹ انتهى الحصر الساعة {mlFmtT(cut)}</span>)}
              {!work && <span className="asm-clock">🌙 لا دوام في هذا اليوم</span>}
              {canEdit && isToday && <label className="asm-clock" style={{ cursor: "pointer" }}>⏱ وقت الانتهاء <input type="time" value={cut} onChange={e => setCut(e.target.value, false)} style={{ border: "none", borderRadius: 8, padding: "2px 6px", fontFamily: "inherit", fontWeight: 900, color: "#312e81" }} /></label>}
              {pend > 0 && <span className="asm-clock" style={{ background: "#f59e0b" }}>📴 {maAr(pend)} بانتظار الرفع</span>}
            </div>
          </div>
        </div>

        <div className="ma-tabs">{[["day", "📋 حصر اليوم"], ["week", "📊 الأسبوع"], ["rng", "📈 الشهر والفصل"], ["rep", "🗂️ تقارير المعلمين"], ...(canEdit ? [["cfg", "⚙️ المعلمون والإعدادات"]] : [])].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

        {!L.length && tab !== "cfg" && <div className="ma-card p-6 text-center grid gap-3"><div style={{ fontSize: 44 }}>👥</div><b style={{ fontSize: 16 }}>لا توجد قائمة معلمين للطابور بعد</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700 }}>استورد الأسماء بضغطة واحدة</div>{canEdit && <div className="flex gap-2 flex-wrap justify-center"><button className="ma-btn pri" disabled={busy} onClick={() => doImport("cv")}>🎯 من الزيارات الصفية</button><button className="ma-btn grn" disabled={busy} onClick={() => doImport("lic")}>🪪 من هويات المعلمين</button><button className="ma-btn" disabled={busy} onClick={() => doImport("tt")}>🗓️ من الجدول المدرسي</button><button className="ma-btn" disabled={busy} onClick={() => doImport("site")}>📋 من قائمة الموقع</button></div>}</div>}

        {tab === "day" && L.length > 0 && <>
          <div className="asm-kp six">{[["p", "حضروا", "#15803d"], ["l", "متأخرون", "#c2410c"], ["a", "تواجدوا ولم يحضروا الطابور", "#b91c1c"], ["x", "مستأذنون", "#b45309"], ["g", "غائبون اليوم", "#7f1d1d"], ["u", "لم يُرصد", "#64748b"]].map(([k, l, c]) => <button key={k} className={flt === k ? "on" : ""} style={{ "--c": c }} onClick={() => setFlt(flt === k ? "" : k)}><b>{maAr(k === "u" ? un : cnt(k))}</b><small>{l}</small></button>)}</div>
          {!ro && ttT && (() => { const absTi = Object.values(ptObj(tAbs)).filter(x => x && x.ti != null).sort((a, b) => (a.o || 0) - (b.o || 0)); const miss = absTi.map(x => ({ x, t: L.find(t => ttIdx(t) === +x.ti) })).filter(y => !y.t || eff(y.t.k).st !== "g"); const gN = cnt("g"); if (!absTi.length && !gN) return null; return <div className="asm-sync">
            <span>🚫 غياب اليوم في جدول الحصص: <b>{maAr(absTi.length)}</b></span>
            {miss.map(({ x, t }) => <span key={x.ti} className="c">{ttClean(ttT.T[x.ti])}{t && !(locked && !lateOK("g")) ? <button onClick={() => setSt(t, "g")}>تسجيله غائباً هنا</button> : null}</span>)}
            <span style={{ fontSize: 12, color: "#9f1239", width: "100%" }}>زر «🚫 غائب اليوم» يضيف المعلم تلقائياً لغياب جدول الحصص، فتُوزَّع حصصه على الاحتياط في «الجدول المدرسي».</span>
          </div>; })()}
          {dpOn && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#14532d", background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: 14, padding: "8px 12px" }}>✅ الجميع مسجّل «حاضر» تلقائياً — عدّل فقط من غاب أو تأخر أو استأذن أو تواجد ولم يحضر الطابور. يمكنك التعديل في أي وقت، وكل تصحيح يُحفظ مع ما قبله ويظهر في تقارير المعلمين.{!isToday && !unlock && canEdit ? " (لتصحيح يوم سابق اضغط «🔓 تعديل»)" : ""}</div>}
          {!dpOn && past && asmHas(day) && un === 0 && cnt("a") > 0 && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#9a3412", background: "#fff7ed", borderRadius: 14, padding: "8px 12px" }}>⏹ بعد انتهاء الحصر يُحسب من لم يُرصد «لم يحضر» تلقائياً</div>}
          {!dpOn && !asmHas(day) && past && work && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", background: "#f1f5f9", borderRadius: 14, padding: "8px 12px" }}>لم يُسجَّل حصر للطابور في هذا اليوم</div>}
          <div className="flex gap-2 flex-wrap items-center">
            <input className="ma-inp" style={{ flex: "1 1 200px", height: 42 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث عن معلم…" />
            {canEdit && !ro && <label className="ma-btn pri" style={{ cursor: "pointer", opacity: busy ? .5 : 1 }}>📥 من ملف حضوري<input type="file" accept=".xlsx,.xls,.csv" hidden disabled={busy} onChange={e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (f) hdOpen(f); }} /></label>}
            {!locked && un > 0 && <button className="ma-btn grn" onClick={allPresent}>✅ الباقون حضروا</button>}
            <button className="ma-btn gold" onClick={printDay}>🖨 إحصائية اليوم</button>
            {canEdit && (past || !isToday) && <button className="ma-btn" onClick={() => setUnlock(!unlock)}>{unlock ? "🔒 قفل" : "🔓 تعديل"}</button>}
          </div>
          <div className="grid gap-2">{shown.map((t, i) => { const e = eff(t.k); const s = ASM_ST[e.st]; const n = wkAbs(t.k); const lv = asmLvl(n, warn); return (
            <div key={t.k} className="asm-row" style={{ background: s ? s.bg + "88" : "#fff", borderColor: s ? s.c + "44" : "#eef2f7" }}>
              <div className="asm-av" style={{ background: avC[i % avC.length] }}>{t.n.trim()[0]}</div>
              <div className="nm"><b>{t.n}</b><small>{t.s ? t.s + " • " : ""}{e.r && e.r.t ? `${e.r.st === "lx" || e.r.st === "l" ? "وصل" : e.r.st === "p" ? "حضر" : "رُصد"} ${maAr(e.r.t)}` : e.dp ? "حاضر (افتراضي)" : e.auto ? "بعد انتهاء الحصر" : "لم يُرصد"}{e.r && e.r.src === "hd" ? " • 📥 حضوري" : ""}{e.r && asmLateM(e.r, cut) ? ` • تأخر ${maAr(asmLateM(e.r, cut))} د` : ""}{e.r && maArr(e.r.h).length ? " • ✎ معدَّل" : ""}{e.r && e.r.st === "p" ? <button type="button" title="تعديل وقت الحضور أو إضافة ملاحظة" onClick={() => setNote({ t, st: "p", v: e.r.note || "", tm: e.r.t || nowHM, out: "", ed: 1 })} style={{ marginInlineStart: 6, fontFamily: "inherit", fontSize: 11, fontWeight: 900, border: "1px solid #bbf7d0", background: "#f0fdf4", color: "#15803d", borderRadius: 8, padding: "0 6px", cursor: "pointer" }}>✎ الوقت</button> : null}{""}{e.r && e.r.note ? ` • ${e.r.note}` : ""}{e.r && e.r.out ? ` • خرج ${mlFmtT(e.r.out)}` : ""}{e.r && e.r.ret ? ` • عاد ${mlFmtT(e.r.ret)}` : ""}</small>{canEdit && (!locked || isToday) && !(e.r && (e.r.st === "x" || e.r.st === "o")) && (() => { const own = e.r && ASM_NOTE[e.r.st] && ASM_NOTE[e.r.st].at; return <button className="asm-wk" title="تعديل وقت الحضور" style={{ background: "#7c3aed", color: "#fff", border: "none", cursor: "pointer", marginRight: 4, padding: "3px 10px", fontWeight: 900 }} onClick={() => setNote(own ? { t, st: e.r.st, v: e.r.note || "", tm: e.r.t || nowHM, out: e.r.out || "", ed: 1 } : { t, st: "p", v: e.r ? "رُصد بالخطأ وكان حاضراً" : "", tm: isToday ? nowHM : "" })}>🕒 {own ? "تعديل الوقت" : e.r ? "حضر مبكراً؟" : "وقت الحضور"}</button>; })()}{e.r && !e.r.ret && (e.r.st === "g" || e.r.st === "o" || (e.r.st === "x" && e.r.out)) && isToday && canEdit && <button className="asm-wk" style={{ background: "#0f766e", color: "#fff", border: "none", cursor: "pointer", marginRight: 4 }} onClick={() => retT(t)}>↩️ عاد</button>}{n > 0 && <span className="asm-wk" style={{ background: lv.bg, color: lv.c, marginRight: 4 }}>❌ {maAr(n)} هذا الأسبوع</span>}</div>
              <div className="asm-bt">{Object.entries(ASM_ST).map(([k, x]) => <button key={k} title={k === "p" && day[t.k] && day[t.k].st === "p" ? "اضغط مرة أخرى لإلغاء «حضر»" : undefined} disabled={locked && !lateOK(k) && !(k === "p" && day[t.k] && day[t.k].st === "p" && isToday)} onClick={() => { const c0 = day[t.k]; if (k === "p" && c0 && c0.st === "p") { setSt(t, "p", { fix: 1 }); return; } if (ASM_NOTE[k] && k !== "p") { if (c0 && c0.st === k) setNote({ t, st: k, v: c0.note || "", tm: c0.t || nowHM, out: c0.out || "", ed: 1 }); else setNote({ t, st: k, v: "", tm: isToday ? nowHM : "", out: k === "o" ? nowHM : "" }); } else setSt(t, k); }} style={e.st === k && !e.auto ? { background: x.c, borderColor: x.c, color: "#fff" } : e.st === k ? { borderColor: x.c, color: x.c, borderStyle: "dashed" } : null}><span>{x.ic}</span>{x.l}</button>)}</div>
            </div>); })}{!shown.length && <div className="ma-card p-6 text-center text-gray-400 font-bold">لا يوجد</div>}</div>
        </>}

        {tab === "week" && L.length > 0 && <div className="grid gap-3">
          <div className="flex gap-2 flex-wrap items-center">
            <button className="ma-btn" onClick={() => setDateK(maKey(new Date(maDate(W[0]).getTime() - 7 * 864e5)))}>→ السابق</button>
            <b style={{ fontSize: 14 }}>{asmHij(maDate(W[0]), false)} — {asmHij(maDate(W[4]))}</b>
            <button className="ma-btn" onClick={() => setDateK(maKey(new Date(maDate(W[0]).getTime() + 7 * 864e5)))}>التالي ←</button>
            <button className="ma-btn gold" style={{ marginRight: "auto" }} onClick={printWeek}>🖨 الإحصائية الأسبوعية</button>
          </div>
          {!wk ? <div className="p-8 text-center text-gray-400 font-bold">⏳</div> : <>
            <div className="asm-kp">{(() => { const tp = wRows.reduce((s, r) => s + r.p, 0), ta = wRows.reduce((s, r) => s + r.a, 0); return [["#6d28d9", tp + ta ? maAr(Math.round(tp / (tp + ta) * 100)) + "٪" : "—", "نسبة الانضباط"], ["#15803d", maAr(wRows.filter(r => r.a === 0 && r.p > 0).length), "منتظمون تماماً"], ["#b91c1c", maAr(ta), "مرات عدم الحضور"], ["#c2410c", maAr(wRows.filter(r => r.a >= warn).length), `${maAr(warn)} مرات فأكثر`]].map(([c, v, l]) => <button key={l} style={{ "--c": c, cursor: "default" }}><b>{v}</b><small>{l}</small></button>); })()}</div>
            <div className="ma-card" style={{ overflowX: "auto", padding: 0 }}><table className="asm-tbl" style={{ minWidth: 560 }}><thead><tr><th style={{ right: 0, zIndex: 2 }}>المعلم</th>{W.map(k => <th key={k}>{maDay(maDate(k)).replace("ال", "")}<small>{asmHij(maDate(k), false)}</small></th>)}<th>❌</th><th>المستوى</th></tr></thead>
              <tbody>{wRows.map(r => { const lv = asmLvl(r.a, warn); const dates = W.filter((k, j) => r.st[j] === "a"); return <tr key={r.t.k}><td className="n">{r.t.n.split(" ").slice(0, 3).join(" ")}</td>{r.st.map((s, j) => <td key={j}><span className="asm-dot" style={{ background: s ? ASM_ST[s].bg : "#f8fafc" }}>{s ? ASM_ST[s].ic : "·"}</span></td>)}<td style={{ fontWeight: 900, color: "#b91c1c", fontSize: 15 }}>{maAr(r.a)}</td><td><span className="asm-lvl" style={{ background: lv.bg, color: lv.c }}>{lv.l}</span>{canEdit && r.a > 0 && <button className="ma-btn" style={{ padding: "3px 8px", fontSize: 11, marginRight: 4 }} onClick={() => printNotice(r.t, dates)}>✉️ إشعار</button>}</td></tr>; })}</tbody></table></div>
          </>}
        </div>}

        {tab === "rng" && L.length > 0 && <div className="grid gap-3">
          <div className="ma-card p-3 flex gap-2 flex-wrap items-center">
            <div className="ma-tabs" style={{ padding: 4 }}>{[["month", "آخر ٣٠ يوماً"], ["term", "منذ بداية الفصل"], ["custom", "فترة محددة"]].map(([k, l]) => <button key={k} className={`ma-tab ${rng.kind === k ? "on" : ""}`} onClick={() => k === "custom" ? setRng({ ...rng, kind: k, data: null }) : runRange(k)}>{l}</button>)}</div>
            {rng.kind === "custom" && <><input type="date" className="ma-inp" style={{ width: 150 }} value={rng.f} onChange={e => setRng({ ...rng, f: e.target.value })} /><input type="date" className="ma-inp" style={{ width: 150 }} value={rng.t} onChange={e => setRng({ ...rng, t: e.target.value })} /><button className="ma-btn pri" onClick={() => runRange("custom", rng.f, rng.t)}>عرض</button></>}
            <button className="ma-btn gold" style={{ marginRight: "auto" }} disabled={!rng.data} onClick={printRange}>🖨 طباعة التقرير</button>
          </div>
          {!rng.data ? <div className="p-8 text-center text-gray-400 font-bold">{rng.kind === "custom" ? "اختر الفترة ثم «عرض»" : "⏳"}</div> : (() => { const days = asmDays(cfg, rng.data, rng.f, rng.t); const rows = weekTable(days, k => rng.data[k]).sort((a, b) => b.a - a.a); const mx = Math.max(1, ...rows.map(r => r.a)); return <div className="ma-card p-3 grid gap-2">
            <div style={{ fontSize: 13, fontWeight: 800, color: "#64748b" }}>أيام الحصر في الفترة: {maAr(days.length)}</div>
            {rows.map(r => { const lv = asmLvl(r.a, warn); const pc = r.p + r.a ? Math.round(r.p / (r.p + r.a) * 100) : 100; return <div key={r.t.k} style={{ display: "grid", gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr) auto", gap: 8, alignItems: "center", padding: "6px 4px", borderBottom: "1px solid #f1f5f9" }}>
              <div style={{ minWidth: 0 }}><b style={{ fontSize: 13.5, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.t.n}</b><small style={{ fontWeight: 800, color: "#94a3b8" }}>حضر {maAr(r.p)} • مستأذن {maAr(r.x)} • {maAr(pc)}٪</small></div>
              <div style={{ height: 12, borderRadius: 9, background: "#f1f5f9", overflow: "hidden" }}><i style={{ display: "block", height: "100%", width: `${r.a / mx * 100}%`, background: lv.c, borderRadius: 9 }} /></div>
              <span className="asm-lvl" style={{ background: lv.bg, color: lv.c }}>❌ {maAr(r.a)}</span></div>; })}
          </div>; })()}
        </div>}

        {tab === "rep" && L.length > 0 && <AsmReports cfg={cfg} L={L} />}
        {tab === "cfg" && canEdit && <div className="grid gap-3">
          <div className="ma-card p-4 grid gap-3">
            <b>⏱ الإعدادات</b>
            <div className="flex gap-3 flex-wrap items-center">
              <label style={{ fontWeight: 800, fontSize: 13 }}>وقت انتهاء الحصر الافتراضي <input type="time" className="ma-inp" style={{ width: 130 }} value={cfg.cut || "07:05"} onChange={e => e.target.value && saveCfg({ cut: e.target.value })} /></label>
              <label style={{ fontWeight: 800, fontSize: 13 }}>التنبيه عند عدم الحضور <select className="ma-inp" style={{ width: 110 }} value={warn} onChange={e => saveCfg({ warn: +e.target.value })}>{[2, 3, 4, 5].map(n => <option key={n} value={n}>{maAr(n)} مرات</option>)}</select> أسبوعياً</label>
              <label style={{ fontWeight: 800, fontSize: 13 }}>بداية الفصل الدراسي <input type="date" className="ma-inp" style={{ width: 160 }} value={cfg.term || ""} onChange={e => saveCfg({ term: e.target.value })} /></label>
            </div>
            <div style={{ borderRadius: 16, padding: 12, background: "#f0fdf4", border: "1.5px solid #bbf7d0" }} className="grid gap-2">
              <label className="flex items-center gap-2" style={{ fontWeight: 900, fontSize: 14, cursor: "pointer" }}><input type="checkbox" checked={cfg.dp !== 0} onChange={e => saveCfg(e.target.checked ? { dp: 1, dpFrom: cfg.dpFrom || maKey(new Date()) } : { dp: 0 })} /> ✅ الجميع حاضر افتراضياً (أعدّل الاستثناءات فقط)</label>
              {cfg.dp !== 0 && <label style={{ fontWeight: 800, fontSize: 13 }}>يُطبَّق ابتداءً من <input type="date" className="ma-inp" style={{ width: 160 }} value={cfg.dpFrom || ""} onChange={e => e.target.value && saveCfg({ dpFrom: e.target.value })} /> <small style={{ color: "#64748b" }}>— الأيام قبل هذا التاريخ تبقى كما سُجِّلت سابقاً دون تغيير. إن جعلته أقدم، يُحسب غير المرصود في تلك الأيام حاضراً، وتبقى كل الحالات المرصودة كما هي.</small></label>}
            </div>
          </div>
          <div className="ma-card p-4 grid gap-3">
            <div className="flex items-center gap-2 flex-wrap"><b>👥 قائمة المعلمين ({maAr(L.length)})</b><span style={{ marginRight: "auto", fontSize: 12, fontWeight: 800, color: "#64748b" }}>🪪 = مربوط برقم الهوية (يرى سجله في بوابة المعلمين)</span></div>
            <div className="flex gap-2 flex-wrap"><button className="ma-btn pri" disabled={busy} onClick={() => doImport("cv")}>🎯 استيراد من الزيارات</button><button className="ma-btn grn" disabled={busy} onClick={() => doImport("lic")}>🪪 من الهويات</button><button className="ma-btn" disabled={busy} onClick={() => doImport("tt")}>🗓️ من الجدول</button><button className="ma-btn" disabled={busy} onClick={() => doImport("site")}>📋 من قائمة الموقع</button></div>
            <div className="flex gap-2"><input className="ma-inp" style={{ flex: 1 }} value={addN} onChange={e => setAddN(e.target.value)} placeholder="➕ إضافة معلم بالاسم…" onKeyDown={e => e.key === "Enter" && addOne()} /><button className="ma-btn pri" onClick={addOne}>إضافة</button></div>
            <div className="grid gap-1">{L.map((t, i) => <div key={t.k} className="flex items-center gap-2" style={{ padding: "6px 8px", borderRadius: 12, background: i % 2 ? "#fff" : "#f8fafc" }}><b style={{ width: 26, color: "#94a3b8", fontSize: 12 }}>{maAr(i + 1)}</b><span style={{ flex: 1, fontWeight: 800, fontSize: 13.5 }}>{t.n}{t.s ? <small style={{ color: "#94a3b8" }}> • {t.s}</small> : null}</span>{t.rid ? <span title="مربوط بالهوية">🪪</span> : <span title="غير مربوط" style={{ opacity: .35 }}>🪪</span>}<button className="ma-btn" style={{ padding: "3px 10px", fontSize: 12, color: "#b91c1c" }} onClick={() => hideT(t)}>إخفاء</button></div>)}</div>
          </div>
        </div>}
      </div>

      {note && <div className="stt-sheet" style={{ position: "fixed", inset: 0, zIndex: 700, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={() => setNote(null)}><div style={{ width: "min(520px,100%)", background: "#fff", borderRadius: "24px 24px 0 0", padding: "16px 16px 0", maxHeight: "86dvh", overflowY: "auto", WebkitOverflowScrolling: "touch" }} onClick={e => e.stopPropagation()} dir="rtl">
        {(() => { const N = ASM_NOTE[note.st || "x"]; const C = ASM_ST[note.st || "x"]; return <>
        <b style={{ fontSize: 16 }}>{N.t} — {note.t.n}</b>
        <div className="flex gap-1 flex-wrap mt-2">{N.r.map(r => <button key={r} className="stt-chip" style={note.v === r ? { background: C.c, color: "#fff", borderColor: C.c } : null} onClick={() => setNote({ ...note, v: r })}>{r}</button>)}</div>
        <input className="ma-inp" style={{ marginTop: 8 }} value={note.v} onChange={e => setNote({ ...note, v: e.target.value })} placeholder={N.ph} />
        {N.at && <label style={{ display: "block", marginTop: 8, fontSize: 13, fontWeight: 800 }}>{N.at}<input type="time" className="ma-inp" style={{ marginTop: 4 }} value={note.tm || ""} onChange={e => setNote({ ...note, tm: e.target.value })} /></label>}
        {N.at && note.tm && (() => { const lm = asmLateM({ st: "l", t: note.tm }, cut); return <><div style={{ fontSize: 13, fontWeight: 900, color: lm ? "#c2410c" : "#15803d", marginTop: 6 }}>{lm ? `⏱ ${note.st === "p" ? "هذا الوقت بعد" : "مدة التأخر:"} ${note.st === "p" ? "" : maAr(lm) + " دقيقة بعد "}انتهاء الطابور (${mlFmtT(cut)})` : `وصل قبل انتهاء الطابور (${mlFmtT(cut)})`}</div>
          {!lm && (note.st === "l" || note.st === "lx") && <button className="ma-btn grn" style={{ marginTop: 6, width: "100%" }} onClick={async () => { await setSt(note.t, "p", { keep: 1, fix: 1, t: note.tm, note: note.v.trim() }); setNote(null); }}>✅ حضر مبكراً — حوّله إلى «حضر» بوقت {mlFmtT(note.tm)}</button>}
          {lm > 0 && note.st === "p" && <button className="ma-btn" style={{ marginTop: 6, width: "100%", color: "#c2410c", borderColor: "#fdba74" }} onClick={async () => { await setSt(note.t, "l", { keep: 1, t: note.tm, note: note.v.trim() }); setNote(null); }}>⏰ تسجيله «متأخراً» بوقت {mlFmtT(note.tm)}</button>}</>; })()}
        {N.out && <label style={{ display: "block", marginTop: 8, fontSize: 13, fontWeight: 800 }}>{N.out}<input type="time" className="ma-inp" style={{ marginTop: 4 }} value={note.out || ""} onChange={e => setNote({ ...note, out: e.target.value })} /></label>}
        {N.out && <div style={{ fontSize: 12, fontWeight: 800, color: "#0369a1", marginTop: 6 }}>🗓️ عند تحديد وقت الخروج تُضاف حصصه المتبقية لجدول الحصص لتُغطّى بالانتظار، وعند عودته اضغط «↩️ عاد».</div>}
        <div className="flex gap-2 justify-end mt-3 flex-wrap" style={{ position: "sticky", bottom: 0, background: "#fff", padding: "10px 0 calc(12px + env(safe-area-inset-bottom))", borderTop: "1px solid #eef2f7", zIndex: 2 }}>{note.ed && <button className="ma-btn" style={{ color: "#b91c1c", borderColor: "#fecaca" }} onClick={async () => { await setSt(note.t, note.st, { fix: 1 }); setNote(null); }}>🗑 إلغاء الرصد</button>}{note.ed && note.st !== "p" && <button className="ma-btn grn" style={{ marginInlineEnd: "auto" }} onClick={async () => { await setSt(note.t, "p", { keep: 1 }); setNote(null); }}>↩ إرجاعه «حاضر»</button>}<button className="ma-btn" onClick={() => setNote(null)}>إلغاء</button><button className="ma-btn pri" style={{ background: C.c, borderColor: C.c }} onClick={async () => { if (N.req && !note.out) { alert("حدد وقت الخروج"); return; } await setSt(note.t, note.st || "x", { keep: 1, fix: note.st === "p" ? 1 : 0, note: note.v.trim(), ...(N.at && note.tm ? { t: note.tm } : {}), ...(N.out && note.out ? { out: note.out } : {}) }); setNote(null); }}>حفظ</button></div></>; })()}
      </div></div>}
      {hdi && (() => { const H = hdi; const vals = H.items.map(it => hdVal(H, it)); const cn = k => vals.filter(v => v === k).length; const setSel = (k, v) => setHdi(h => ({ ...h, sel: { ...h.sel, [k]: v } }));
        return <div style={{ position: "fixed", inset: 0, zIndex: 700, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 10 }} onClick={() => setHdi(null)}><div className="ma-card" style={{ width: "min(680px,100%)", maxHeight: "90vh", overflow: "auto", padding: 14, display: "grid", gap: 10 }} onClick={e => e.stopPropagation()} dir="rtl">
          <div><b style={{ fontSize: 16 }}>📥 رصد الطابور من ملف «حضوري»</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{maDay(D)} {asmHij(D)} • {H.name}</div></div>
          <div className="flex gap-2 flex-wrap items-center" style={{ fontSize: 13.5, fontWeight: 800 }}>من سجّل حضوره حتى الساعة<input type="time" className="ma-inp" style={{ width: 120, height: 38 }} value={H.cut} onChange={e => e.target.value && setHdi(h => ({ ...h, cut: e.target.value, sel: {} }))} />يُرصد ✅ حضر، ومن سجّل بعدها يُرصد ⏰ متأخر بوقت دخوله ودقائق تأخره تلقائياً</div>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: "#14532d", background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: 12, padding: "7px 10px", lineHeight: 1.8 }}>غيّر حالة أي معلم من القائمة قبل الاعتماد، أو اعتمد ثم عدّل من أزراره كالمعتاد. «بلا تغيير» يترك المعلم كما هو. من رُصد يدوياً قبل الرفع يبقى كما هو إلا إن غيّرته.</div>
          <div className="flex gap-2 flex-wrap">{["p", "l", "x", "g", "a"].map(k => <span key={k} style={{ background: ASM_ST[k].bg, color: ASM_ST[k].c, borderRadius: 999, padding: "3px 10px", fontWeight: 900, fontSize: 12.5, whiteSpace: "nowrap" }}>{ASM_ST[k].ic} {ASM_ST[k].l}: {maAr(cn(k))}</span>)}<span style={{ background: "#f1f5f9", color: "#475569", borderRadius: 999, padding: "3px 10px", fontWeight: 900, fontSize: 12.5 }}>بلا تغيير: {maAr(cn(""))}</span></div>
          <div className="grid gap-1">{H.items.map((it, i) => { const v = vals[i]; const S = ASM_ST[v]; const r = it.r; return <div key={it.t.k} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: 8, alignItems: "center", padding: "6px 8px", borderRadius: 10, background: S ? S.bg + "99" : "#f8fafc" }}>
            <div style={{ minWidth: 0 }}><b style={{ fontSize: 13.5 }}>{it.t.n}</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{r ? <>حضوري: {r.a ? `دخل ${maAr(r.a)}${r.a > H.cut ? ` • تأخر ${maAr(mlToMin(r.a) - mlToMin(H.cut))} د` : ""}` : "لم يسجّل حضوره"}{r.st && !/^حضور$/.test(r.st) ? ` • ${r.st}` : ""}</> : <span style={{ color: "#b91c1c" }}>غير موجود في الملف</span>}{it.cur ? ` • مرصود سابقاً: ${ASM_ST[it.cur.st] ? ASM_ST[it.cur.st].l : ""}` : ""}</div></div>
            <select className="ma-inp" style={{ height: 36, padding: "0 6px", fontSize: 13, fontWeight: 800, width: 170, color: S ? S.c : "#475569" }} value={v} onChange={e => setSel(it.t.k, e.target.value)}><option value="">— بلا تغيير</option>{Object.entries(ASM_ST).map(([k, x]) => <option key={k} value={k}>{x.ic} {x.l}</option>)}</select>
          </div>; })}</div>
          {H.extra.length > 0 && <details style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}><summary style={{ cursor: "pointer" }}>في الملف {maAr(H.extra.length)} اسم ليس في قائمة الطابور (إداريون أو أسماء غير مربوطة)</summary><div style={{ marginTop: 6, lineHeight: 1.9 }}>{H.extra.map(x => `${x.n}${x.a ? " (" + maAr(x.a) + ")" : ""}`).join(" • ")}</div></details>}
          <div className="flex gap-2 justify-end" style={{ position: "sticky", bottom: -14, background: "#fff", padding: "8px 0" }}><button className="ma-btn" onClick={() => setHdi(null)}>إلغاء</button><button className="ma-btn pri" onClick={hdApply}>✅ اعتماد الرصد</button></div>
        </div></div>; })()}
      {imp && <div style={{ position: "fixed", inset: 0, zIndex: 700, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 14 }} onClick={() => setImp(null)}><div className="ma-card" style={{ width: "min(520px,100%)", maxHeight: "85vh", overflow: "auto", padding: 16 }} onClick={e => e.stopPropagation()} dir="rtl">
        <b style={{ fontSize: 16 }}>📥 استيراد الأسماء</b>
        <div style={{ fontSize: 13, fontWeight: 800, color: "#64748b", margin: "4px 0 8px" }}>وُجد {maAr(imp.total)} اسماً • الجديد منها {maAr(Object.keys(imp.add).length)} (المكرر يُتجاهل تلقائياً)</div>
        <div className="grid gap-1">{Object.values(imp.add).map(t => <div key={t.k} style={{ padding: "5px 8px", borderRadius: 10, background: "#f8fafc", fontWeight: 800, fontSize: 13 }}>{t.n}{t.rid ? " 🪪" : ""}</div>)}</div>
        <div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setImp(null)}>إلغاء</button><button className="ma-btn pri" disabled={!Object.keys(imp.add).length} onClick={confirmImp}>✅ إضافة {maAr(Object.keys(imp.add).length)}</button></div>
      </div></div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, maxWidth: "92vw", textAlign: "center" }}>{msg}</div>}
    </div>);
}


export { AITeacherPage, AbsAlertPage, AbsExcPage, AbsFixPage, AbsLateReportPage, AbsenceAdminPortal, AbsenceStatsPage, ActivitiesPage, AdmOpsWatcher, AdmTasksPage, AdminAttendancePage, AdminMegaNav, AgendaBoard, AnnFxPanel, AnnouncementsPage, AsmReports, AssemblyPage };
