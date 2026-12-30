// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { PerfReviewMine } from "../PerfReview.jsx";
import { prvApi, lvApi, DB, DEFAULT_TEACHERS_WITH_IDS, EXR_CSS, FIREBASE_URL, HD_T, HFX_SCHOOL, HfxSigPad, ImageLightbox, LIC_NODE, MA_CSS, MA_LV, MA_ROSTER, MOE_LOGO, MessagesPage, ND_CAT, ND_PRI, ND_PROV, NdTag, PERFORMANCE_DOMAINS, PERF_RATINGS, PG_CAT, PG_CSS, PG_DK, PG_GD, PG_INK, PG_NODE, PG_RANKS, PG_SOFT, PH_NODE, PLRS_ADD_T, PLR_BG, PLR_CSS, PLR_G, PLR_G2, PLR_GD, PLR_NODE, PLR_ST, PLR_SUB, PNX_CSS, PNX_EV, PNX_S, PNX_T, PT_CSS, PT_ROLES, PT_ROLE_LBL, PT_STAFF, PT_STAFF_ROLES, PX4_Q, PX4_SC, PX_CRIT, PX_GRP, PX_INK, PX_NODE, PX_NV, PX_SC, PageVisitorCounter, PgTable, PnxEv, PxForm, PxResults, SCHOOL_LOGO, SDX_SCHOOL, SP, SPX_WD, SUBJECTS, SdxCount, StaffPermsPanel, TT_CFG, TT_DEF_TIMES, TT_LOG, TT_NODE, TT_ORD, TT_SAMPLE, TT_ST, TT_SUBC, TtCellModal, TtClock, VsSigCfg, WaBtn, asmK, crStaff, cvMatch, cvNorm, cx, dgF, hdK, hfxHijTxt, licHash, licNormId, licParseStaffFile, loadXLSX, maAr, maArr, maClassName, maDate, maDay, maGet, maGreg, maHijri, maKey, maOff, maOffName, maPut, mlFmtT, mlToMin, ndOf, ndSuggest, ndYears, nqCompress, pgAutoGroups, pgDay, pgHij, pgHours, pgId, pgLoad, pgSpecOf, phOf, plrEvidence, plrLoad, plrMeets, plrMem, plrNm, plrSameName, plrSigOf, pnxAt, pnxCompute, pnxLoad, pnxRT, pnxReportHTML, pnxStudentHTML, printWindow, ptEsc, ptGuessRole, ptId, ptNameN, ptObj, ptSeedSync, ptVals, ptWhen, pushSend, px4Html, pxDone, pxEvOf, pxFormHtml, pxGrpL, pxHead, pxIsS4, pxLoad, pxLvl, pxOpen, pxRes, pxTm, pxTmV, pxVisits, sdxShort, spxRange, sttFindMe, stuHash, ttClean, ttDayIdx, ttFresh, ttK, ttParseWorkbook, ttShort, ttStOf, ttStamp, ttTimesOn, usePnxLive, vsGet, vsLoad, vsRow, waUrl, xcCover, xcIdxHead } from "../App.jsx";
import PlrIntel, { piPages } from "../PlrIntel.jsx";

function ParentPortal({ classList, setClassList, saveClass, messages, setMessages, saveMessages, surveys, setSurveys, saveSurveys, siteFont, onBack, onSuggestions, initialStudentId }) {
  const [nationalId, setNationalId] = useState(initialStudentId || "");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [tab, setTab] = useState("notes"); // notes | grades | messages | surveys
  const [replyTexts, setReplyTexts] = useState({});
  const [replying, setReplying] = useState({});
  const [editingPhone, setEditingPhone] = useState(false);
  const [phoneInput, setPhoneInput] = useState("");
  const [portalLightbox, setPortalLightbox] = useState(null); // {src,name}

  const saveParentPhone = (phone) => {
    if (!result || !setClassList) return;
    const updated = classList.map(cls =>
      cls.id === result.cls.id
        ? { ...cls, students: cls.students.map(s => s.id === result.student.id ? { ...s, parentPhone: phone } : s) }
        : cls
    );
    setClassList(updated);
    if (saveClass) saveClass({ ...result.cls, students: result.cls.students.map(s => s.id === result.student.id ? { ...s, parentPhone: phone } : s) });
    setResult(prev => ({ ...prev, student: { ...prev.student, parentPhone: phone } }));
    setEditingPhone(false);
  };

  const handleSearch = (idOverride) => {
    const id = (idOverride !== undefined ? idOverride : nationalId).trim();
    if (!id) { setError("أدخل رقم الهوية"); return; }
    setSearched(true);
    setError("");
    for (const cls of classList) {
      const student = cls.students?.find(s => s.nationalId && s.nationalId.trim() === id);
      if (student) {
        setResult({ student, cls });
        const hasUnread = messages.some(m => m.type === "teacher_note" && m.studentId === student.nationalId && !m.read);
        setTab(hasUnread ? "notes" : "grades");
        return;
      }
    }
    setResult(null);
    setError("لم يتم العثور على طالب بهذا الرقم. تأكد من صحة رقم الهوية.");
  };

  // بحث تلقائي إذا وصل ولي الأمر عبر رابط مخصص
  useEffect(() => {
    if (initialStudentId && classList.length > 0) {
      handleSearch(initialStudentId);
    }
  }, [classList.length]);

  const gradeCount = result ? Object.values(result.student.grades || {}).reduce((acc, g) => { if (g) acc[g] = (acc[g] || 0) + 1; return acc; }, {}) : {};
  const totalGraded = Object.values(gradeCount).reduce((a, b) => a + b, 0);
  const excellentCount = (gradeCount.excel || 0) + (gradeCount.vgood || 0);
  const weakCount = (gradeCount.weak || 0);

  return (
    <div dir="rtl" className="min-h-screen flex flex-col" style={{ fontFamily: siteFont, background: "linear-gradient(135deg, #1B3A6B 0%, #2E6DA4 60%, #1a8fe3 100%)" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap');`}</style>
      {/* رأس الصفحة */}
      <div className="text-center text-white pt-10 pb-6 px-4">
        <div className="text-5xl mb-3">🏫</div>
        <h1 className="text-2xl font-black mb-1">{SP.name}</h1>
        <p className="opacity-80 text-sm">بوابة أولياء الأمور — متابعة مستوى الطالب</p>
        <button onClick={onSuggestions}
          className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black text-sm shadow-lg"
          style={{background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.3)"}}>
          💬 آراء ومقترحات
        </button>
      </div>

      <div className="w-full px-2 pb-10 flex-1">
        {/* بطاقة البحث */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-4">
          <h2 className="font-black text-gray-800 text-center mb-4">🔍 أدخل رقم هوية الطالب</h2>
          <div className="flex gap-2">
            <input type="text" value={nationalId} onChange={e => { setNationalId(e.target.value); setError(""); setSearched(false); setResult(null); }}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
              placeholder="رقم الهوية الوطنية للطالب"
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm text-center tracking-widest font-bold" />
            <button onClick={handleSearch}
              className="bg-blue-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-blue-700 text-sm">بحث</button>
          </div>
          {error && (
            <div className="mt-3 bg-red-50 text-red-600 text-xs font-bold p-3 rounded-xl text-center">{error}</div>
          )}
        </div>

        {/* نتيجة البحث */}
        {result && (
          <div className="space-y-4">
            {/* بيانات الطالب */}
            <div className={cx.cardXl}>
              <div className="p-5 text-white text-center" style={{ background: "linear-gradient(135deg, #1B3A6B, #2E6DA4)" }}>
                <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-3xl mx-auto mb-3">👨‍🎓</div>
                <h3 className="text-xl font-black">{result.student.name}</h3>
                <p className="opacity-80 text-sm mt-1">{result.cls.level} / شعبة {result.cls.section}</p>
              </div>
              <div className="grid grid-cols-2 gap-px bg-gray-100">
                <div className="bg-white p-3 text-center">
                  <div className="text-xs text-gray-400 font-bold">الفصل الدراسي</div>
                  <div className="font-black text-gray-800 text-sm mt-1">الفصل {result.cls.semester || "—"}</div>
                </div>
                <div className="bg-white p-3 text-center">
                  <div className="text-xs text-gray-400 font-bold">المعلم</div>
                  <div className="font-black text-gray-800 text-sm mt-1">{result.cls.teacher || "—"}</div>
                </div>
              </div>

              {/* ===== جوال ولي الأمر ===== */}
              <div className="px-4 py-3 border-t border-gray-100">
                <div className="text-xs font-bold text-gray-500 mb-2">📱 جوال ولي الأمر (لاستقبال إشعارات واتساب)</div>
                {result.student.parentPhone && !editingPhone ? (
                  <div className="flex items-center gap-2">
                    <span className="flex-1 bg-green-50 border border-green-200 text-green-800 text-sm font-bold px-3 py-2 rounded-xl text-center tracking-wide">
                      {result.student.parentPhone}
                    </span>
                    <button onClick={() => { setPhoneInput(result.student.parentPhone); setEditingPhone(true); }}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-2 rounded-xl font-bold transition-all">
                      تعديل
                    </button>
                  </div>
                ) : editingPhone ? (
                  <div className="flex gap-2">
                    <input type="tel" value={phoneInput} onChange={e => setPhoneInput(e.target.value)}
                      placeholder="05XXXXXXXX"
                      className="flex-1 px-3 py-2 rounded-xl border-2 border-green-300 focus:border-green-500 focus:outline-none text-sm text-center font-bold tracking-wide"
                      style={{fontFamily:"inherit"}}
                      onKeyDown={e => e.key === "Enter" && phoneInput.trim() && saveParentPhone(phoneInput.trim())}
                    />
                    <button onClick={() => phoneInput.trim() && saveParentPhone(phoneInput.trim())}
                      className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all">
                      حفظ
                    </button>
                    <button onClick={() => setEditingPhone(false)}
                      className="bg-gray-100 text-gray-500 text-xs font-bold px-3 py-2 rounded-xl">
                      إلغاء
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input type="tel" value={phoneInput} onChange={e => setPhoneInput(e.target.value)}
                        placeholder="05XXXXXXXX — أدخل جوالك لاستقبال الإشعارات"
                        className="flex-1 px-3 py-2 rounded-xl border-2 border-dashed border-green-300 focus:border-green-500 focus:outline-none text-sm text-center font-bold"
                        style={{fontFamily:"inherit"}}
                        onKeyDown={e => e.key === "Enter" && phoneInput.trim() && saveParentPhone(phoneInput.trim())}
                      />
                      <button onClick={() => phoneInput.trim() && saveParentPhone(phoneInput.trim())}
                        className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all">
                        💾 حفظ
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 text-center">
                      📲 سيتمكن المعلم من إرسال إشعار واتساب مباشرة عند وجود ملاحظة
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* تبويبات ولي الأمر */}
            {(() => {
              const studentNotes = messages.filter(m => m.type === "teacher_note" && m.studentId === result.student.nationalId);
              const unreadNotes = studentNotes.filter(m => !m.read).length;
              const tabs = [
                { id: "notes",    label: "ملاحظات المعلم", icon: "🔔", badge: unreadNotes },
                { id: "grades",   label: "التقييمات",       icon: "📊" },
                { id: "messages", label: "رسالة",           icon: "✉️" },
              ];
              return (
                <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm">
                  {tabs.map(t => (
                    <button key={t.id} onClick={() => setTab(t.id)}
                      className={`flex-1 py-2 rounded-xl text-xs font-black transition-all relative ${tab === t.id ? "bg-blue-600 text-white shadow" : "text-gray-500 hover:bg-gray-50"}`}>
                      {t.icon} <span className="hidden sm:inline">{t.label}</span>
                      {t.badge > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-xs font-black rounded-full flex items-center justify-center leading-none animate-pulse">{t.badge}</span>
                      )}
                    </button>
                  ))}
                </div>
              );
            })()}

            {/* ===== تبويب ملاحظات المعلم ===== */}
            {tab === "notes" && (() => {
              const studentNotes = messages.filter(m => m.type === "teacher_note" && m.studentId === result.student.nationalId);

              const markRead = (id) => {
                const updated = messages.map(m => m.id === id ? { ...m, read: true } : m);
                setMessages(updated); saveMessages(updated);
              };
              const submitReply = (id) => {
                const txt = (replyTexts[id] || "").trim();
                if (!txt) return;
                const updated = messages.map(m => m.id === id ? { ...m, reply: txt, repliedAt: new Date().toLocaleDateString("ar-SA"), read: true } : m);
                setMessages(updated); saveMessages(updated);
                setReplyTexts(p => ({ ...p, [id]: "" }));
                setReplying(p => ({ ...p, [id]: false }));
              };

              if (studentNotes.length === 0) return (
                <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                  <div className="text-4xl mb-3">🔔</div>
                  <div className="font-black text-gray-700 mb-1">لا توجد ملاحظات من المعلم</div>
                  <div className="text-sm text-gray-400">ستظهر هنا أي ملاحظات يرسلها المعلم لك</div>
                </div>
              );

              return (
                <div className="space-y-3">
                  <div className={cx.cardXl}>
                    <div className="px-4 py-3 font-black text-white text-sm flex items-center gap-2" style={{ background: "linear-gradient(135deg,#b45309,#f59e0b)" }}>
                      <span className="text-lg">📨</span>
                      <span>ملاحظات المعلم ({studentNotes.length})</span>
                      {studentNotes.filter(m => !m.read).length > 0 && (
                        <span className="mr-auto bg-white text-amber-700 text-xs font-black px-2 py-0.5 rounded-full animate-pulse">
                          {studentNotes.filter(m => !m.read).length} جديد
                        </span>
                      )}
                    </div>
                    <div className="divide-y divide-gray-100">
                      {studentNotes.map(note => {
                        if (!note.read) markRead(note.id);
                        return (
                          <div key={note.id} className={`p-4 ${!note.read ? "bg-amber-50" : ""}`}>
                            {/* رأس الملاحظة */}
                            <div className="flex items-start justify-between gap-2 mb-3">
                              <div className="flex items-center gap-2">
                                <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-xl shrink-0">👨‍🏫</div>
                                <div>
                                  <div className="font-black text-gray-800 text-sm">المعلم</div>
                                  <div className="text-xs text-gray-400">{note.date} · {note.time}</div>
                                </div>
                              </div>
                              {!note.read && <span className="shrink-0 text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full font-bold">جديد</span>}
                            </div>
                            {/* نص الملاحظة */}
                            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-gray-800 leading-relaxed mb-3">
                              {note.text}
                            </div>
                            {/* مرفقات الملاحظة */}
                            {note.attachments && note.attachments.length > 0 && (
                              <div className="mb-3 space-y-2">
                                {note.attachments.map((att, i) => (
                                  att.type && att.type.startsWith("image") ? (
                                    <div key={i} className="relative cursor-zoom-in group" onClick={()=>setPortalLightbox({src:att.data,name:att.name})}>
                                      <img src={att.data} alt={att.name} className="max-w-full rounded-xl border border-amber-200 shadow-sm hover:shadow-lg transition-all" style={{maxHeight:220,objectFit:"contain"}} />
                                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                                        <span className="bg-black bg-opacity-50 text-white text-xs font-black px-3 py-1.5 rounded-full">🔍 اضغط للتكبير</span>
                                      </div>
                                    </div>
                                  ) : (
                                    <a key={i} href={att.data} download={att.name} target="_blank" rel="noreferrer"
                                      className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100 transition-all">
                                      <span>📄 {att.name}</span>
                                      <span className="mr-auto text-xs bg-red-200 px-2 py-0.5 rounded-full">تحميل PDF</span>
                                    </a>
                                  )
                                ))}
                              </div>
                            )}
                            {/* الرد */}
                            {note.reply ? (
                              <div className="flex gap-2 items-start">
                                <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-base shrink-0">👨‍👦</div>
                                <div className="flex-1 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2">
                                  <div className="text-xs font-black text-blue-700 mb-1">ردّك — {note.repliedAt}</div>
                                  <div className="text-sm text-gray-800">{note.reply}</div>
                                </div>
                              </div>
                            ) : (
                              <div>
                                {replying[note.id] ? (
                                  <div className="space-y-2">
                                    <textarea
                                      value={replyTexts[note.id] || ""}
                                      onChange={e => setReplyTexts(p => ({ ...p, [note.id]: e.target.value }))}
                                      rows={2}
                                      placeholder="اكتب ردّك هنا..."
                                      className="w-full px-3 py-2 rounded-xl border-2 border-blue-200 focus:border-blue-400 focus:outline-none text-sm resize-none"
                                      style={{ fontFamily: "inherit" }}
                                    />
                                    <div className="flex gap-2">
                                      <button onClick={() => submitReply(note.id)}
                                        className="flex-1 py-2 rounded-xl bg-blue-600 text-white text-xs font-black hover:bg-blue-700 transition-all">
                                        📤 إرسال الرد
                                      </button>
                                      <button onClick={() => setReplying(p => ({ ...p, [note.id]: false }))}
                                        className="px-4 py-2 rounded-xl bg-gray-100 text-gray-600 text-xs font-bold hover:bg-gray-200">
                                        إلغاء
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <button onClick={() => setReplying(p => ({ ...p, [note.id]: true }))}
                                    className="w-full py-2 rounded-xl border-2 border-dashed border-blue-300 text-blue-600 text-xs font-black hover:bg-blue-50 transition-all">
                                    💬 ردّ على الملاحظة
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* التقييمات الأسبوعية */}
            {tab === "grades" && (() => {
              const evals = result.student.evals || [];
              const LMAP = GRADE_MAP;
              const CATS = [{ key:"behavior", label:"السلوك", icon:"🌿" }, { key:"homework", label:"الواجبات", icon:"📝" }, { key:"participation", label:"المشاركة", icon:"🙋" }, { key:"discipline", label:"الانضباط", icon:"⚖️" }];

              if (evals.length === 0) return (
                <div className="bg-white rounded-2xl shadow-xl p-5 text-center">
                  <div className="text-3xl mb-2">📋</div>
                  <div className="text-sm text-gray-400 font-bold">لا توجد تقييمات أسبوعية بعد</div>
                </div>
              );

              const lastEval = evals[evals.length - 1];
              const lastLv = LMAP[lastEval?.level];

              const studentPhotos = result.student.photos || [];
              const studentPdfs  = result.student.pdfs  || [];

              return (
                <>
                  {/* صور الطالب — قابلة للتكبير */}
                  {studentPhotos.length > 0 && (
                    <div className={cx.cardXl}>
                      <div className="px-4 py-3 font-black text-white text-sm" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>🖼️ صور الطالب</div>
                      <div className="p-4 flex gap-3 flex-wrap">
                        {studentPhotos.map((ph,i) => (
                          <div key={i} className="relative cursor-zoom-in group" onClick={()=>setPortalLightbox({src:ph.data,name:ph.name})}>
                            <img src={ph.data} alt={ph.name}
                              className="w-28 h-28 object-cover rounded-2xl border-2 border-purple-200 shadow-md hover:shadow-xl hover:border-purple-400 transition-all"
                            />
                            <div className="absolute inset-0 rounded-2xl flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all">
                              <span className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-all drop-shadow-lg">🔍</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      {studentPdfs.length > 0 && (
                        <div className="px-4 pb-4 space-y-2">
                          {studentPdfs.map((pdf,i)=>(
                            <a key={i} href={pdf.data} download={pdf.name} target="_blank" rel="noreferrer"
                              className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100 transition-all">
                              📄 {pdf.name}
                              <span className="mr-auto text-xs bg-red-200 px-2 py-0.5 rounded-full">⬇️ تحميل</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {lastLv && (
                    <div className={cx.cardXl}>
                      <div className="px-4 py-3 font-black text-white text-sm" style={{ background: "#1B3A6B" }}>⭐ آخر تقييم أسبوعي</div>
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="text-xs text-gray-400">{lastEval.day} {lastEval.dateH}</div>
                          <span className="px-4 py-2 rounded-full font-black text-sm" style={{ background: lastLv.bg, color: lastLv.c }}>{lastLv.label}</span>
                        </div>
                        {/* ملخص المواد — آخر مستوى لكل مادة */}
                        {evals.some(e=>e.subject) && (
                          <div className="mb-3">
                            <div className="text-xs font-black text-gray-500 mb-2">📊 آخر مستوى لكل مادة</div>
                            <div className="grid grid-cols-3 gap-1.5">
                              {SUBJECTS.map(subj => {
                                const last = [...evals].reverse().find(e=>e.subject===subj.key);
                                if (!last) return null;
                                const lv = LMAP[last.level];
                                return (
                                  <div key={subj.key} className="rounded-xl overflow-hidden border" style={{borderColor:subj.color+"44"}}>
                                    <div className="flex items-center gap-1 px-2 py-1" style={{background:subj.bg}}>
                                      <span className="text-xs">{subj.icon}</span>
                                      <span className="text-xs font-black truncate" style={{color:subj.color}}>{subj.label}</span>
                                    </div>
                                    <div className="text-center font-black text-xs py-1.5" style={{background:lv?.bg||"#f5f5f5",color:lv?.c||"#333"}}>
                                      {lv?.label||"—"}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {CATS.map(cat => {
                          const d = lastEval.categories?.[cat.key];
                          if (!d?.text && !d?.face) return null;
                          return (
                            <div key={cat.key} className="flex items-start gap-2 rounded-xl px-3 py-2 mb-2"
                              style={{ background: d.color || "#f9fafb", border: "1px solid #e5e7eb" }}>
                              <span className="text-lg flex-shrink-0">{cat.icon}</span>
                              <div className="flex-1">
                                <div className="text-xs font-black text-gray-600">{cat.label}</div>
                                <div className="text-sm text-gray-700 mt-0.5">{d.text}</div>
                              </div>
                              {d.face && <span className="text-xl">{d.face}</span>}
                            </div>
                          );
                        })}
                        {/* مرفقات التقييم */}
                        {lastEval.attachments && lastEval.attachments.length > 0 && (
                          <div className="mt-2 space-y-2">
                            <div className="text-xs font-black text-gray-500">📎 مرفقات التقييم</div>
                            {lastEval.attachments.map((att, i) => (
                              att.type && att.type.startsWith("image") ? (
                                <div key={i} className="relative cursor-zoom-in group" onClick={()=>setPortalLightbox({src:att.data,name:att.name})}>
                                  <img src={att.data} alt={att.name} className="max-w-full rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all" style={{maxHeight:200,objectFit:"contain"}} />
                                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                                    <span className="bg-black bg-opacity-50 text-white text-xs font-black px-3 py-1.5 rounded-full">🔍 اضغط للتكبير</span>
                                  </div>
                                </div>
                              ) : (
                                <a key={i} href={att.data} download={att.name} target="_blank" rel="noreferrer"
                                  className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-xs font-bold text-red-700">
                                  📄 {att.name}
                                </a>
                              )
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {evals.length > 1 && (
                    <div className={cx.cardXl}>
                      <div className="px-4 py-3 font-black text-white text-sm" style={{ background: "#1B3A6B" }}>📅 سجل التقييمات ({evals.length})</div>
                      <div className="divide-y divide-gray-100">
                        {[...evals].reverse().map(ev => {
                          const lv = LMAP[ev.level];
                          return (
                            <div key={ev.id} className="flex items-center justify-between px-4 py-3">
                              <div>
                                <div className="text-xs font-black text-gray-600">{ev.day} {ev.dateH}</div>
                                <div className="text-xs text-gray-400 mt-0.5">
                                  {CATS.filter(c => ev.categories?.[c.key]?.text).map(c => c.icon + " " + c.label).join(" · ")}
                                </div>
                              </div>
                              {lv ? <span className="px-3 py-1 rounded-full text-xs font-black" style={{ background: lv.bg, color: lv.c }}>{lv.label}</span>
                                : <span className="text-xs text-gray-300">—</span>}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              );
            })()}

            {/* تبويب الرسائل */}
            {tab === "messages" && (
              <div className={cx.cardXl}>
                <MessagesPage
                  messages={messages}
                  setMessages={setMessages}
                  saveMessages={saveMessages}
                  isParent={true}
                  parentName={result.student.name}
                />
              </div>
            )}

          </div>
        )}

        {/* زر العودة */}
        <div className="mt-6 text-center">
          <button onClick={onBack} className="text-white opacity-70 hover:opacity-100 text-sm font-bold underline">← العودة إلى صفحة الدخول</button>
        </div>
      </div>
      {/* Lightbox مكبّر الصور — ولي الأمر */}
      {portalLightbox && <ImageLightbox src={portalLightbox.src} name={portalLightbox.name} onClose={()=>setPortalLightbox(null)} />}
    </div>
  );
}

const GRADE_MAP = {
  weak:  { label:"ضعيف",    bg:"#FF6B6B", color:"#fff",    c:"#fff" },
  accept:{ label:"مقبول",   bg:"#FFD93D", color:"#5a4200", c:"#5a4200" },
  good:  { label:"جيد",     bg:"#A8E6CF", color:"#1a4a30", c:"#1a4a30" },
  vgood: { label:"جيد جداً",bg:"#4ECDC4", color:"#fff",    c:"#fff" },
  excel: { label:"ممتاز",   bg:"#2ECC71", color:"#fff",    c:"#fff" },
};


const pxGrpOf = s => { const x = PX_GRP.find(g => g[2].test(String(s || ""))); return x ? x[0] : null; };

const PX_GC = { sci: ["#0e7490", "#cffafe"], math: ["#4338ca", "#e0e7ff"], ar: ["#15803d", "#dcfce7"], eng: ["#9f1239", "#ffe4e6"] };

function pxTeachers(T) {
  const M = {}; if (!T || !T.C) return M;
  Object.keys(T.C).forEach(ck => maArr(T.C[ck]).forEach(day => maArr(day).forEach(c => { if (!c || c[0] < 0 || c[1] < 0) return; const g = pxGrpOf(T.S[c[0]]); if (!g) return; const o = M[c[1]] = M[c[1]] || { ti: c[1], n: ttClean(T.T[c[1]]), cnt: {} }; o.cnt[g] = (o.cnt[g] || 0) + 1; })));
  Object.values(M).forEach(o => { o.g = Object.entries(o.cnt).sort((a, b) => b[1] - a[1])[0][0]; }); return M;
}

const pxBusy = (T, ti, di, p) => Object.keys(T.C).some(ck => { const c = maArr(T.C[ck][di])[p]; return c && c[1] === ti; });

function pxGen(T, start, maxV = 3, keep = {}) {
  const M = pxTeachers(T); const out = {}; const G = {}; Object.values(M).forEach(o => (G[o.g] = G[o.g] || []).push(o));
  const done = new Set(Object.values(keep).map(v => v.host && v.host.ti)); const queue = {}; PX_GRP.forEach(([g]) => { queue[g] = (G[g] || []).filter(o => !done.has(o.ti)).sort((a, b) => a.n.localeCompare(b.n, "ar")); });
  let d = maDate(start); let n = Object.keys(keep).length;
  for (let guard = 0; guard < 120 && PX_GRP.some(([g]) => queue[g].length); guard++, d.setDate(d.getDate() + 1)) {
    const dk = maKey(d); if (maOff(dk)) continue; const di = ttDayIdx(T, d); if (di < 0) continue; const usedVis = new Set();
    PX_GRP.forEach(([g]) => { const Q = queue[g]; if (!Q.length) return; let best = null;
      Q.forEach((h, hi) => { if (best && best.hi < hi && best.vis.length >= Math.min(maxV, (G[g] || []).length - 1)) return;
        Object.keys(T.C).forEach(ck => maArr(T.C[ck][di]).forEach((c, p) => { if (!c || c[1] !== h.ti || pxGrpOf(T.S[c[0]]) !== g) return;
          const vis = (G[g] || []).filter(o => o.ti !== h.ti && !usedVis.has(o.ti) && !pxBusy(T, o.ti, di, p)).slice(0, maxV); if (!vis.length) return;
          const sc = vis.length * 10 - Math.abs(p - 2.5) - hi * 3; if (!best || sc > best.sc) best = { sc, hi, h, ck, p, vis }; })); });
      if (!best) return; Q.splice(best.hi, 1); best.vis.forEach(v => usedVis.add(v.ti)); n++;
      const id = "px" + dk.replace(/-/g, "") + g; out[id] = { id, no: n, g, date: dk, di, p: best.p, ck: best.ck, host: { ti: best.h.ti, n: best.h.n }, vis: best.vis.map(v => ({ ti: v.ti, n: v.n })), at: Date.now() }; });
  }
  return { plan: out, left: PX_GRP.flatMap(([g]) => queue[g].map(o => ({ g, n: o.n }))) };
}

function pxPrintPlan(D, by) { const V = pxVisits(D); let i = 0; const days = [...new Set(V.map(v => v.date))];
  const rows = days.map(dk => { const dt = maDate(dk); const L = V.filter(v => v.date === dk); return `<tr><td colspan="9" style="background:linear-gradient(90deg,${PX_NV},${PX_INK});color:#fff;font-weight:800;font-size:11px;padding:5px 10px">📅 ${maDay(dt)} — ${maHijri(dt)} <span style="float:left;font-weight:600;opacity:.85">${maAr(L.length)} زيارات</span></td></tr>` + L.map(v => { i++; const fin = pxDone(D, v); const C = PX_GC[v.g] || ["#334155", "#f1f5f9"]; return `<tr><td class="c">${maAr(i)}</td><td class="c"><span class="sc" style="background:${C[1]};color:${C[0]}">${pxGrpL(v.g)}</span></td><td class="c"><b>${TT_ORD[v.p] || ""}</b></td><td class="c" style="direction:ltr">${pxTmV(D, v)}</td><td class="c">${maClassName(v.ck)}</td><td><b>${ptEsc(v.host.n)}</b></td><td>${v.vis.map(x => ptEsc(x.n)).join("، ")}</td><td class="c">${fin === v.vis.length ? "✔ منفذة" : fin ? `${maAr(fin)}/${maAr(v.vis.length)}` : ""}</td><td></td></tr>`; }).join(""); }).join("");
  pxOpen(`<section class="pg">${pxHead(`${maDay(new Date())}<br>${maHijri(new Date())}`)}<div class="tt"><span>جدول تبادل الزيارات بين المعلمين — العلوم • الرياضيات • لغتي • الإنجليزي</span></div><table style="font-size:9.5px"><thead><tr><th style="width:4%">م</th><th style="width:11%">المادة</th><th style="width:8%">الحصة</th><th style="width:11%">الوقت</th><th style="width:11%">الفصل</th><th style="width:15%">المعلم المستضاف</th><th>المعلمون الزائرون</th><th style="width:8%">التنفيذ</th><th style="width:10%">توقيع المستضاف</th></tr></thead><tbody>${rows}</tbody></table>
  <div style="font-size:9.5px;color:#475569;margin-top:6px">رُتّب الجدول آلياً من الجدول المدرسي: الزيارة في حصة المعلم المستضاف، والزائرون من نفس التخصص ليس لديهم حصة في الوقت نفسه. يدخل الزائر بهويته في بوابة المعلمين ← «تبادل الزيارات» ويقيّم ثم يعتمد، فتظهر النتيجة والملاحظات للمعلم المستضاف.</div>
  ${vsRow()}</section>`, "جدول تبادل الزيارات", true); }

function PxEdit({ D, v, onSave, onClose }) {
  const T = D.T; const M = pxTeachers(T); const [f, setF] = useState({ date: v.date, p: v.p, ck: v.ck, tm: v.tm || "", vis: v.vis.map(x => x.ti) }); const [busy, setBusy] = useState(false);
  const di = ttDayIdx(T, maDate(f.date)); const P = T.P || 7;
  const hostAt = p => di < 0 ? null : Object.keys(T.C).find(ck => { const c = maArr(T.C[ck][di])[p]; return c && c[1] === v.host.ti; });
  const grp = Object.values(M).filter(o => o.g === v.g && o.ti !== v.host.ti).sort((a, b) => a.n.localeCompare(b.n, "ar"));
  const setP = p => { const ck = hostAt(p); setF(x => ({ ...x, p, ck: ck || x.ck })); };
  const save = async () => { if (!f.vis.length) { alert("اختر زائراً واحداً على الأقل"); return; } if (maOff(f.date)) { if (!confirm("التاريخ إجازة — الحفظ رغم ذلك؟")) return; } setBusy(true);
    const nv = { ...v, date: f.date, di, p: +f.p, ck: f.ck, tm: f.tm.trim() || null, vis: f.vis.map(ti => ({ ti, n: (M[ti] || {}).n || (v.vis.find(x => x.ti === ti) || {}).n || ttClean(T.T[ti]) })), edAt: Date.now() }; if (!nv.tm) delete nv.tm;
    const ok = await maPut(`${PX_NODE}/plan/${v.id}`, nv); setBusy(false); if (!ok) { alert("تعذّر الحفظ"); return; } onSave(nv);
    if (nv.date >= maKey(new Date()) && (nv.date !== v.date || nv.p !== v.p || JSON.stringify(nv.vis) !== JSON.stringify(v.vis))) { const when = `${maDay(maDate(nv.date))} ${hfxHijTxt(nv.date)} • الحصة ${TT_ORD[nv.p] || maAr(nv.p + 1)}`;
      if (nv.host) pushSend({ to: { names: [nv.host.n], ti: nv.host.ti != null ? [nv.host.ti] : [] }, title: "🤝 زيارة تبادلية لحصتك", body: `${when} • الزائرون: ${nv.vis.map(x => x.n).join("، ")}`, url: "/#teacher", tag: "px-" + nv.id, by: "تبادل الزيارات" });
      pushSend({ to: { names: nv.vis.map(x => x.n), ti: nv.vis.map(x => x.ti).filter(x => x != null) }, title: "🤝 لديك زيارة تبادلية", body: `${when} • لحصة أ. ${nv.host ? nv.host.n : ""}`, url: "/#teacher", tag: "px-" + nv.id, by: "تبادل الزيارات" }); } };
  return <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9000, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}><div onClick={e => e.stopPropagation()} dir="rtl" className="ma-card p-4 grid gap-3" style={{ width: "min(620px,100%)", maxHeight: "90vh", overflowY: "auto" }}>
    <b style={{ fontSize: 16 }}>✏️ تعديل موعد زيارة {v.host.n} — {pxGrpL(v.g)}</b>
    <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))" }}>
      <label className="text-sm font-bold">التاريخ<input type="date" className="ma-inp" value={f.date} onChange={e => setF({ ...f, date: e.target.value })} /><small style={{ color: "#64748b" }}>{f.date ? `${maDay(maDate(f.date))} ${maHijri(maDate(f.date))}` : ""}{f.date && maOff(f.date) ? " — إجازة" : ""}</small></label>
      <label className="text-sm font-bold">الحصة<select className="ma-inp" value={f.p} onChange={e => setP(+e.target.value)}>{Array.from({ length: P }, (_, p) => { const ck = hostAt(p); return <option key={p} value={p}>{TT_ORD[p]} ({pxTm(D.times, p)}){ck ? ` — ${maClassName(ck)}` : " — لا حصة للمعلم"}</option>; })}</select></label>
      <label className="text-sm font-bold">الفصل<select className="ma-inp" value={f.ck} onChange={e => setF({ ...f, ck: e.target.value })}>{Object.keys(T.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).map(ck => <option key={ck} value={ck}>{maClassName(ck)}</option>)}</select></label>
      <label className="text-sm font-bold">وقت مخصص (اختياري)<input className="ma-inp" value={f.tm} placeholder={pxTm(D.times, f.p)} onChange={e => setF({ ...f, tm: e.target.value })} /></label>
    </div>
    {di >= 0 && !hostAt(f.p) && <div style={{ background: "#fef3c7", color: "#92400e", borderRadius: 10, padding: "6px 10px", fontWeight: 800, fontSize: 13 }}>⚠️ ليس للمعلم المستضاف حصة في هذا الوقت حسب الجدول المدرسي</div>}
    <div><b className="text-sm">الزائرون</b><div className="grid gap-1 mt-1">{grp.map(o => { const b = di >= 0 && pxBusy(T, o.ti, di, +f.p); const on = f.vis.includes(o.ti); return <label key={o.ti} style={{ display: "flex", gap: 8, alignItems: "center", padding: "6px 10px", borderRadius: 10, background: on ? "#ecfdf5" : "#f8fafc", border: `1px solid ${on ? "#86efac" : "#e2e8f0"}`, fontWeight: 800, fontSize: 13.5 }}><input type="checkbox" checked={on} onChange={e => setF(x => ({ ...x, vis: e.target.checked ? [...x.vis, o.ti] : x.vis.filter(t => t !== o.ti) }))} />{o.n}{b ? <span style={{ marginInlineStart: "auto", color: "#b91c1c", fontSize: 12 }}>⚠️ لديه حصة في هذا الوقت</span> : <span style={{ marginInlineStart: "auto", color: "#15803d", fontSize: 12 }}>✓ متاح</span>}</label>; })}</div></div>
    <div className="flex gap-2"><button className="ma-btn pri" disabled={busy} onClick={save}>{busy ? "⏳" : "💾 حفظ التعديل"}</button><button className="ma-btn" onClick={onClose}>إلغاء</button></div>
  </div></div>;
}

function PeerXAdmin({ by = "الإدارة" }) {
  const [D, setD] = useState(null); const [tab, setTab] = useState("plan"); const [start, setStart] = useState(() => { const d = new Date(); d.setDate(d.getDate() + 1); return maKey(d); }); const [maxV, setMaxV] = useState(3); const [open, setOpen] = useState(null); const [busy, setBusy] = useState(false); const [ed, setEd] = useState(null);
  const load = () => pxLoad().then(setD); useEffect(() => { load(); }, []);
  if (!D) return <div className="ma-card p-8 text-center font-bold text-gray-400">⏳ جارٍ تحميل الجدول المدرسي وتبادل الزيارات…</div>;
  const V = pxVisits(D); const M = pxTeachers(D.T); const anyEv = Object.keys(D.ev).length > 0;
  const gen = async () => { if (V.length && !confirm(anyEv ? "إعادة إنشاء الزيارات القادمة التي لم تُقيَّم (تبقى الزيارات المقيّمة والسابقة بتواريخها)؟" : "إعادة إنشاء الجدول بالكامل؟")) return; setBusy(true);
    const keep = Object.fromEntries(V.filter(v => (ptObj(D.ev[v.id]) && Object.keys(ptObj(D.ev[v.id])).length) || v.date < maKey(new Date())).map(v => [v.id, v])); // المقيّمة والسابقة تبقى كما هي
    const r = pxGen(D.T, start, +maxV || 3, keep); const plan = { ...keep, ...r.plan };
    const ok = await maPut(`${PX_NODE}/plan`, plan); await maPut(`${PX_NODE}/cfg`, { start, max: +maxV || 3, at: Date.now(), by }); setBusy(false); if (!ok) { alert("تعذّر الحفظ"); return; } setD(d => ({ ...d, plan }));
    { const C = {}; const add = (n, k) => { if (!n) return; (C[n] = C[n] || { h: 0, v: 0, first: "" }); C[n][k]++; }; Object.values(r.plan).forEach(v => { if (!v || !v.host) return; add(v.host.n, "h"); (v.vis || []).forEach(x => add(x.n, "v")); [v.host, ...(v.vis || [])].forEach(x => { if (x && C[x.n] && (!C[x.n].first || v.date < C[x.n].first)) C[x.n].first = v.date; }); });
      for (const [n, c] of Object.entries(C)) pushSend({ to: { names: [n] }, title: "🤝 جدول تبادل الزيارات", body: `${c.v ? `تزور ${maAr(c.v)} حصة` : ""}${c.v && c.h ? " • " : ""}${c.h ? `يُزار لك ${maAr(c.h)} حصة` : ""}${c.first ? ` • أولها ${maDay(maDate(c.first))} ${hfxHijTxt(c.first)}` : ""}`, url: "/#teacher", tag: "px-gen", by: "تبادل الزيارات" }); }
    alert(`✅ أُنشئ ${maAr(Object.keys(r.plan).length)} زيارة${r.left.length ? `\n⚠️ تعذّر جدولة: ${r.left.map(x => x.n).join("، ")}` : ""}`); };
  const del = async v => { if (!confirm(`حذف زيارة ${v.host.n}؟`)) return; await maPut(`${PX_NODE}/plan/${v.id}`, null); setD(d => { const p = { ...d.plan }; delete p[v.id]; return { ...d, plan: p }; }); };
  const fins = V.flatMap(v => v.vis.map(x => ({ v, x, e: pxEvOf(D, v, x.ti) })).filter(o => o.e.fin));
  return <div className="ma pt grid gap-3" dir="rtl" style={{ maxWidth: 1180, margin: "0 auto" }}><style>{MA_CSS + PT_CSS}</style>
    <div className="pt-hero" style={{ background: "linear-gradient(135deg,#0d4f3c,#12305a)" }}><div style={{ position: "relative", zIndex: 1 }}><div style={{ fontSize: 20, fontWeight: 900 }}>🤝 تبادل الزيارات بين المعلمين</div><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>العلوم • الرياضيات • لغتي • الإنجليزي — جدولة آلية من الجدول المدرسي، وتقييم الزائر بهويته ثم الاعتماد</div>
      <div className="pt-kpis" style={{ marginTop: 12 }}>{[[maAr(V.length), "زيارة مجدولة"], [maAr(V.reduce((a, v) => a + v.vis.length, 0)), "تقييم مطلوب"], [maAr(fins.length), "تقييم معتمد"], [fins.length ? `${maAr(Math.round(fins.reduce((a, o) => a + (pxRes(o.e).pct || 0), 0) / fins.length))}٪` : "—", "متوسط النتائج"]].map(([a, b]) => <div key={b} style={{ background: "rgba(255,255,255,.14)", borderRadius: 16, padding: "10px 12px" }}><div style={{ fontSize: 22, fontWeight: 900 }}>{a}</div><div style={{ fontSize: 12, fontWeight: 800, opacity: .85 }}>{b}</div></div>)}</div></div></div>
    <div className="ma-tabs">{[["plan", "📅 جدول الزيارات"], ["res", `📊 النتائج المعتمدة (${maAr(fins.length)})`], ["tch", "👥 معلمو التخصصات"], ["vsig", "✍️ المعتمدون والتوقيعات"]].map(([x, l]) => <button key={x} className={`ma-tab ${tab === x ? "on" : ""}`} onClick={() => setTab(x)}>{l}</button>)}</div>
    {tab === "plan" && <>
      <div className="ma-card p-3 flex gap-2 flex-wrap items-end"><label className="text-sm font-bold">بداية الزيارات<input type="date" className="ma-inp" value={start} onChange={e => setStart(e.target.value)} /></label><label className="text-sm font-bold">عدد الزائرين للزيارة<select className="ma-inp" value={maxV} onChange={e => setMaxV(e.target.value)}>{[1, 2, 3].map(n => <option key={n} value={n}>{maAr(n)}</option>)}</select></label>
        <button className="ma-btn pri" disabled={busy} onClick={gen}>{busy ? "⏳" : V.length ? "🔄 إعادة إنشاء الجدول" : "✨ إنشاء الجدول من الجدول المدرسي"}</button>{V.length > 0 && <button className="ma-btn gold" onClick={() => pxPrintPlan(D, by)}>🖨 طباعة الجدول</button>}
        <span style={{ fontSize: 12, fontWeight: 700, color: "#64748b", flex: "1 1 260px" }}>زيارة واحدة لكل تخصص يومياً (أيام الدوام فقط)، في حصة المعلم المستضاف، والزائرون من نفس التخصص ممن ليس لديهم حصة في الوقت نفسه.</span></div>
      {V.length ? <div className="grid gap-3">{[...new Set(V.map(v => v.date))].map(dk => { const dt = maDate(dk); const L = V.filter(v => v.date === dk); const isT = dk === maKey(new Date());
        return <div key={dk} className="grid gap-2"><div style={{ display: "flex", alignItems: "center", gap: 10, borderRadius: 14, padding: "8px 14px", color: "#fff", background: isT ? "linear-gradient(90deg,#b91c1c,#7f1d1d)" : "linear-gradient(90deg,#12305a,#0d4f3c)" }}><b style={{ fontSize: 15.5 }}>📅 {maDay(dt)}</b><span style={{ fontWeight: 700, opacity: .9 }}>{maHijri(dt)}</span>{isT && <span className="sc-badge" style={{ background: "#fff", color: "#b91c1c" }}>اليوم</span>}{maOff(dk) && <span className="sc-badge" style={{ background: "#fde68a", color: "#78350f" }}>🌴 {maOffName(dk)} — عدّل مواعيد هذا اليوم</span>}<span style={{ marginInlineStart: "auto", fontSize: 12.5, fontWeight: 800, opacity: .85 }}>{maAr(L.length)} زيارات</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", gap: 10 }}>{L.map(v => { const C = PX_GC[v.g] || ["#334155", "#f1f5f9"]; const f = pxDone(D, v); const evd = Object.keys(ptObj(D.ev[v.id])).length > 0;
            return <div key={v.id} style={{ background: "#fff", borderRadius: 18, border: "1px solid #e2e8f0", borderTop: `5px solid ${C[0]}`, padding: "12px 14px", display: "grid", gap: 8, boxShadow: "0 12px 26px -22px rgba(15,23,42,.7)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}><span className="sc-badge" style={{ background: C[1], color: C[0] }}>{pxGrpL(v.g)}</span><span className="sc-badge" style={{ background: "#0f172a", color: "#fff" }}>الحصة {TT_ORD[v.p]}</span><span style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", direction: "ltr" }}>{pxTmV(D, v)}</span><span style={{ marginInlineStart: "auto", fontSize: 12.5, fontWeight: 800, color: "#475569" }}>🚪 {maClassName(v.ck)}</span></div>
              <div><div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>المعلم المستضاف</div><b style={{ fontSize: 16 }}>{v.host.n}</b></div>
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{v.vis.map(x => { const e = pxEvOf(D, v, x.ti); return <span key={x.ti} style={{ display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 99, padding: "3px 10px", fontSize: 12.5, fontWeight: 800, background: e.fin ? "#dcfce7" : e.at ? "#fef3c7" : "#f1f5f9", color: e.fin ? "#15803d" : e.at ? "#92400e" : "#334155" }}>{e.fin ? `✓ ${maAr(pxRes(e).pct)}٪` : e.at ? "✏️" : "👤"} {x.n}</span>; })}</div>
              <div style={{ height: 6, borderRadius: 9, background: "#f1f5f9", overflow: "hidden" }}><div style={{ width: `${f / v.vis.length * 100}%`, height: "100%", background: C[0] }} /></div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12.5 }} onClick={() => setEd(v)}>✏️ تعديل الموعد</button><button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12.5 }} onClick={() => setOpen(open === v.id ? null : v.id)}>📊 النتائج {maAr(f)}/{maAr(v.vis.length)}</button>{!evd && <button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12.5, color: "#b91c1c", marginInlineStart: "auto" }} onClick={() => del(v)}>✕</button>}</div>
              {open === v.id && <PxResults D={D} v={v} onPrint={x => pxOpen(pxFormHtml(D, v, x), "نتيجة الزيارة")} />}</div>; })}</div></div>; })}</div>
        : <div className="ma-card p-6 text-center font-bold" style={{ color: "#64748b" }}>لم يُنشأ الجدول بعد — اختر تاريخ البداية واضغط «إنشاء الجدول».</div>}</>}
    {tab === "vsig" && <VsSigCfg />}
    {tab === "res" && <><div className="flex gap-2 flex-wrap"><button className="ma-btn" style={{ background: "#0b2545", color: "#fff", borderColor: "#0b2545" }} disabled={!fins.length} onClick={() => pxRecordPrint(D, fins, by)}>📚 سجل الزيارات التبادلية (غلاف + فهرس + النماذج)</button><button className="ma-btn gold" disabled={!fins.length} onClick={() => pxOpen(fins.map(o => pxFormHtml(D, o.v, o.x)).join(""), "استمارات تبادل الزيارات")}>🖨 طباعة كل الاستمارات المعتمدة</button>
      {[...new Set(fins.filter(o => pxIsS4(o.e)).map(o => o.v.g))].sort((a, b) => { const ia = PX_GRP.findIndex(x => x[0] === a), ib = PX_GRP.findIndex(x => x[0] === b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); }).map(g => [g, pxGrpL(g)]).map(([g, l]) => <button key={g} className="ma-btn pri" onClick={() => pxOpen(px4Html(D, fins.filter(o => pxIsS4(o.e) && o.v.g === g).sort((a, b) => a.v.date.localeCompare(b.v.date)), { by }), `متابعة الزيارات التبادلية — ${l}`)}>🖨 نموذج المتابعة المجمّع EA-PS-S-004 — {l}</button>)}</div>
      {fins.some(o => pxIsS4(o.e)) && <div className="ma-card" style={{ overflowX: "auto", padding: 8 }}><b style={{ display: "block", padding: 6, color: "#3b3a7a" }}>📄 الزيارات المرصودة بنموذج المتابعة EA-PS-S-004</b><table className="nq-tbl" style={{ minWidth: 760 }}><thead><tr><th>م</th><th>المادة</th><th style={{ textAlign: "right" }}>المُزار</th><th style={{ textAlign: "right" }}>الزائر</th><th>التاريخ</th>{PX4_Q.map((_, i) => <th key={i}>{maAr(i + 1)}</th>)}<th>بطاقة</th><th>لقاء</th><th>الجودة</th><th></th></tr></thead>
        <tbody>{fins.filter(o => pxIsS4(o.e)).map((o, i) => { const R = pxRes(o.e); const L = pxLvl(R.pct); const q = ptObj(o.e.q); return <tr key={o.v.id + o.x.ti}><td>{maAr(i + 1)}</td><td>{pxGrpL(o.v.g)}</td><td style={{ textAlign: "right", fontWeight: 800 }}>{o.v.host.n}</td><td style={{ textAlign: "right" }}>{o.x.n}</td><td>{maHijri(maDate(o.v.date))}</td>{PX4_Q.map((_, j) => { const S = PX4_SC[q[j + 1]] || ["—", "#64748b", "#f1f5f9"]; return <td key={j} style={{ background: S[2], color: S[1], fontWeight: 900 }}>{q[j + 1] === "y" ? "✓" : q[j + 1] === "p" ? "◐" : q[j + 1] === "n" ? "✗" : "—"}</td>; })}<td>{o.e.card ? "☑" : "☐"}</td><td>{o.e.post ? "☑" : "☐"}</td><td><span className="sc-badge" style={{ background: L[2], color: L[1] }}>{maAr(R.pct)}٪</span></td><td><button className="ma-btn" style={{ padding: "3px 8px" }} onClick={() => pxOpen(pxFormHtml(D, o.v, o.x), "نموذج المتابعة")}>🖨</button></td></tr>; })}</tbody></table>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginTop: 6 }}>{PX4_Q.map((t, i) => `${maAr(i + 1)} ${t}`).join(" • ")} — ✓ متحقق • ◐ جزئياً • ✗ غير متحقق</div></div>}
      {fins.length && fins.every(o => pxIsS4(o.e)) ? null : fins.length ? <div className="ma-card" style={{ overflowX: "auto", padding: 8 }}><table className="nq-tbl" style={{ minWidth: 760 }}><thead><tr><th>م</th><th>المادة</th><th style={{ textAlign: "right" }}>المستضاف</th><th style={{ textAlign: "right" }}>الزائر</th><th>التاريخ</th>{PX_CRIT.map((_, i) => <th key={i}>{maAr(i + 1)}</th>)}<th>النسبة</th><th></th></tr></thead>
        <tbody>{fins.filter(o => !pxIsS4(o.e)).map((o, i) => { const R = pxRes(o.e); const L = pxLvl(R.pct); const sc = ptObj(o.e.sc); return <tr key={o.v.id + o.x.ti}><td>{maAr(i + 1)}</td><td>{pxGrpL(o.v.g)}</td><td style={{ textAlign: "right", fontWeight: 800 }}>{o.v.host.n}</td><td style={{ textAlign: "right" }}>{o.x.n}</td><td>{maHijri(maDate(o.v.date))}</td>{PX_CRIT.map((_, j) => { const s = sc[j + 1]; const S = PX_SC[s] || PX_SC.na; return <td key={j} style={{ background: S[2], color: S[1], fontWeight: 900 }}>{s === "na" || s == null ? "غ" : maAr(s)}</td>; })}<td><span className="sc-badge" style={{ background: L[2], color: L[1] }}>{maAr(R.pct)}٪</span></td><td><button className="ma-btn" style={{ padding: "3px 8px" }} onClick={() => pxOpen(pxFormHtml(D, o.v, o.x), "نتيجة الزيارة")}>🖨</button></td></tr>; })}</tbody></table>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginTop: 6 }}>{PX_CRIT.map(([t], i) => `${maAr(i + 1)} ${t}`).join(" • ")}</div></div> : <div className="ma-card p-6 text-center font-bold" style={{ color: "#64748b" }}>لا توجد تقييمات معتمدة بعد.</div>}</>}
    {ed && <PxEdit D={D} v={ed} onClose={() => setEd(null)} onSave={nv => { setD(d => ({ ...d, plan: { ...d.plan, [nv.id]: nv } })); setEd(null); }} />}
    {tab === "tch" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 10 }}>{PX_GRP.map(([g, l]) => <div key={g} className="ma-card p-3"><b>{l}</b>{Object.values(M).filter(o => o.g === g).map(o => <div key={o.ti} style={{ fontSize: 13, fontWeight: 700, padding: "3px 0", borderBottom: "1px dashed #e2e8f0" }}>{o.n} <small style={{ color: "#64748b" }}>({maAr(o.cnt[g])} حصة)</small></div>)}</div>)}</div>}
  </div>;
}

function pxRecordPrint(D, fins, by) {
  if (!fins.length) { alert("لا توجد زيارات تبادلية منفّذة ومعتمدة بعد"); return; }
  const F = fins.slice().sort((a, b) => String(a.v.date).localeCompare(String(b.v.date)));
  const nV = new Set(F.map(o => o.x.ti)).size, nH = new Set(F.map(o => o.v.host.n)).size; const G = [...new Set(F.map(o => o.v.g))];
  const cover = xcCover({ title: "سجل الزيارات التبادلية بين المعلمين", sub: "تبادل الخبرات ونقل الممارسات المتميّزة بين الزملاء داخل الصف", icon: "🤝", pal: ["#0b2545", "#12305a", "#0d4f3c"], quote: "تعلّمٌ من الزميل وإلى الزميل: نزور لنتعلّم، ونتحاور لنتطوّر، وننقل الممارسة المتميّزة إلى صفوفنا — وفق نموذج متابعة الزيارات التبادلية EA-PS-S-004.", stats: [[maAr(F.length), "زيارة منفّذة"], [maAr(nV), "معلماً زائراً"], [maAr(nH), "معلماً مُزاراً"], [maAr(G.length), "تخصصات"]] });
  const idx = `<section class="xi" style="--a2:#0d4f3c">${xcIdxHead("فهرس الزيارات التبادلية")}<h2>📑 فهرس سجل الزيارات التبادلية المنفّذة</h2>
  <table><thead><tr><th>م</th><th>التخصص</th><th>المعلم الزائر</th><th>المعلم المُزار</th><th>الفصل</th><th>الحصة</th><th>تاريخ الزيارة</th><th>النموذج</th></tr></thead><tbody>${F.map((o, i) => `<tr><td>${maAr(i + 1)}</td><td>${pxGrpL(o.v.g)}</td><td class="r">${ptEsc(o.x.n)}</td><td class="r">${ptEsc(o.v.host.n)}</td><td>${maClassName(o.v.ck)}</td><td>${TT_ORD[o.v.p] || ""}</td><td>${maHijri(maDate(o.v.date))}</td><td>${pxIsS4(o.e) ? "EA-PS-S-004" : "الاستمارة السابقة"}</td></tr>`).join("")}</tbody></table>
  <div style="display:flex;justify-content:space-around;margin-top:8mm;font-weight:900;color:#0b2545"><div>وكيل الشؤون التعليمية<br>..................</div><div>مدير المدرسة<br>..................</div></div></section>`;
  const grp = G.filter(g => F.some(o => pxIsS4(o.e) && o.v.g === g)).map(g => px4Html(D, F.filter(o => pxIsS4(o.e) && o.v.g === g), { by })).join("");
  const forms = F.filter(o => !pxIsS4(o.e)).map(o => pxFormHtml(D, o.v, o.x)).join("");
  pxOpen(cover + idx + grp + forms, "سجل الزيارات التبادلية");
}


// ➕ زيارة تبادلية يسجّلها المعلم بنفسه — لأي زميل وأي تخصص وبأي تاريخ (حتى السابق) — وتُقيَّم بالاستمارة المختصرة EA-PS-S-004
const pxHostSubj = (T, ti) => { const m = {}; Object.keys(T.C || {}).forEach(ck => maArr(T.C[ck]).forEach(day => maArr(day).forEach(c => { if (c && c[1] === ti && c[0] >= 0) m[c[0]] = (m[c[0]] || 0) + 1; }))); const b = Object.entries(m).sort((a, b) => b[1] - a[1])[0]; return b ? ttClean(T.S[b[0]]) : ""; };
function PxSelfNew({ D, me, ti, onSaved, onClose }) {
  const T = D.T; const L = maArr(T.T).map((n, i) => ({ ti: i, n: ttClean(n) })).filter(o => o.n && o.ti !== ti).sort((a, b) => a.n.localeCompare(b.n, "ar"));
  const [f, setF] = useState({ host: "", date: maKey(new Date()), p: 0, ck: "", subj: "" }); const [busy, setBusy] = useState(false);
  const hti = f.host === "" ? -1 : +f.host; const di = ttDayIdx(T, maDate(f.date)); const P = T.P || 7;
  const hostAt = p => (hti < 0 || di < 0) ? null : Object.keys(T.C).find(ck => { const c = maArr(T.C[ck][di])[p]; return c && c[1] === hti; });
  const subjAt = p => { const ck = hostAt(p); if (!ck) return ""; const c = maArr(T.C[ck][di])[p]; return ttClean(T.S[c[0]]); };
  const pick = (k, v) => setF(x => { const n = { ...x, [k]: v }; const h = n.host === "" ? -1 : +n.host; if (k !== "ck" && k !== "subj") { const d2 = ttDayIdx(T, maDate(n.date)); const ck = (h >= 0 && d2 >= 0) ? Object.keys(T.C).find(c => { const z = maArr(T.C[c][d2])[n.p]; return z && z[1] === h; }) : null; if (ck) n.ck = ck; const sb = ck ? ttClean(T.S[maArr(T.C[ck][d2])[n.p][0]]) : (h >= 0 ? pxHostSubj(T, h) : ""); if (sb) n.subj = sb; } return n; });
  const save = async () => { if (hti < 0) { alert("اختر المعلم المُزار"); return; } if (!f.date) { alert("حدّد تاريخ الزيارة"); return; } if (!f.ck) { alert("اختر الفصل"); return; }
    if (maOff(f.date) && !confirm("التاريخ المختار إجازة — الحفظ رغم ذلك؟")) return; setBusy(true);
    const subj = f.subj || pxHostSubj(T, hti); const g = pxGrpOf(subj) || ("x:" + (subj || "تخصص آخر")); const myTi = ti >= 0 ? ti : "u_" + String(me.name || "").replace(/[.#$/\[\]\s]+/g, "_");
    const id = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const v = { id, g, date: f.date, di, p: +f.p, ck: f.ck, host: { ti: hti, n: L.find(o => o.ti === hti)?.n || ttClean(T.T[hti]) }, vis: [{ ti: myTi, n: me.name }], self: 1, by: me.name, at: Date.now() };
    const ok = await maPut(`${PX_NODE}/plan/${id}`, v); setBusy(false); if (!ok) { alert("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return; }
    pushSend({ to: { names: [v.host.n], ti: [hti] }, title: "🤝 زيارة تبادلية لحصتك", body: `زارك أ. ${me.name} • ${maDay(maDate(v.date))} ${maHijri(maDate(v.date))} • الحصة ${TT_ORD[v.p] || maAr(v.p + 1)}`, url: "/#teacher:px", tag: "px-" + id, by: "تبادل الزيارات" });
    onSaved(v, myTi); };
  return <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9000, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}><div onClick={e => e.stopPropagation()} dir="rtl" className="ma-card p-4 grid gap-3" style={{ width: "min(620px,100%)", maxHeight: "92vh", overflowY: "auto" }}>
    <b style={{ fontSize: 17, color: PX_INK }}>➕ تسجيل زيارة تبادلية لزميل</b>
    <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", background: "#f0fdf4", borderRadius: 10, padding: "6px 10px" }}>لأي زميل من أي تخصص، وبأي تاريخ — حتى لو كانت الزيارة قد تمت سابقاً. بعد الحفظ تُفتح الاستمارة المختصرة (EA-PS-S-004) للتقييم.</div>
    <label className="text-sm font-bold">المعلم المُزار<select className="ma-inp" value={f.host} onChange={e => pick("host", e.target.value)}><option value="">— اختر الزميل —</option>{L.map(o => <option key={o.ti} value={o.ti}>{o.n}{pxHostSubj(T, o.ti) ? ` — ${pxHostSubj(T, o.ti)}` : ""}</option>)}</select></label>
    <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))" }}>
      <label className="text-sm font-bold">تاريخ الزيارة<input type="date" className="ma-inp" value={f.date} onChange={e => pick("date", e.target.value)} /><small style={{ color: "#64748b" }}>{f.date ? `${maDay(maDate(f.date))} ${maHijri(maDate(f.date))}` : ""}{f.date && maOff(f.date) ? " — إجازة" : ""}{f.date && f.date < maKey(new Date()) ? " • زيارة سابقة" : ""}</small></label>
      <label className="text-sm font-bold">الحصة<select className="ma-inp" value={f.p} onChange={e => pick("p", +e.target.value)}>{Array.from({ length: P }, (_, p) => { const ck = hostAt(p); return <option key={p} value={p}>{TT_ORD[p]} ({pxTm(D.times, p)}){hti >= 0 ? (ck ? ` — ${maClassName(ck)} • ${subjAt(p)}` : " — لا حصة له") : ""}</option>; })}</select></label>
      <label className="text-sm font-bold">الفصل<select className="ma-inp" value={f.ck} onChange={e => pick("ck", e.target.value)}><option value="">—</option>{Object.keys(T.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).map(ck => <option key={ck} value={ck}>{maClassName(ck)}</option>)}</select></label>
      <label className="text-sm font-bold">المادة<input className="ma-inp" value={f.subj} placeholder="تُحدَّد من الجدول" onChange={e => pick("subj", e.target.value)} /></label></div>
    {hti >= 0 && di >= 0 && !hostAt(f.p) && <div style={{ background: "#fef3c7", color: "#92400e", borderRadius: 10, padding: "6px 10px", fontWeight: 800, fontSize: 13 }}>⚠️ ليس للزميل حصة في هذا الوقت حسب الجدول — يمكنك الحفظ مع تحديد الفصل يدوياً</div>}
    <div className="flex gap-2"><button className="ma-btn pri" disabled={busy} onClick={save}>{busy ? "⏳" : "💾 حفظ وفتح الاستمارة"}</button><button className="ma-btn" onClick={onClose}>إلغاء</button></div>
  </div></div>;
}
function PeerXTeacher({ me }) {
  const [D, setD] = useState(null); const [cur, setCur] = useState(null); const [open, setOpen] = useState(null); const [nw, setNw] = useState(false);
  useEffect(() => { pxLoad().then(setD); }, []);
  if (!D) return <div className="ma-card p-8 text-center font-bold text-gray-400">⏳ جارٍ التحميل…</div>;
  const ti0 = sttFindMe(D.T, me.name); const ti = ti0 >= 0 ? ti0 : "u_" + String(me.name || "").replace(/[.#$/\[\]\s]+/g, "_"); const V = pxVisits(D); const k = maKey(new Date());
  const asV = V.filter(v => v.vis.some(x => x.ti === ti)); const asH = V.filter(v => v.host.ti === ti);
  if (cur) return <PxForm D={D} v={cur} me={me} ti={ti} onClose={() => setCur(null)} onSaved={(e2, fin) => { setD(d => ({ ...d, ev: { ...d.ev, [cur.id]: { ...ptObj(d.ev[cur.id]), [ti]: e2 } } })); if (fin) { alert("✅ اعتُمد التقييم وأُرسل للمعلم المستضاف"); setCur(null); } else alert("💾 حُفظت المسودة"); }} />;
  const row = (v, role) => { const dt = maDate(v.date); const e = pxEvOf(D, v, ti); const today = v.date === k; return <div key={v.id + role} className="ma-card p-3 grid gap-2" style={{ borderRight: `5px solid ${today ? "#dc2626" : PX_INK}` }}>
    <div className="flex gap-2 items-center flex-wrap"><span className="sc-badge" style={{ background: "#e8eef6", color: PX_NV }}>{pxGrpL(v.g)}</span><b>{role === "v" ? `زيارة الأستاذ ${v.host.n}` : "زيارة لحصتي"}</b>{today && <span className="sc-badge" style={{ background: "#fee2e2", color: "#b91c1c" }}>اليوم</span>}</div>
    <div style={{ fontSize: 13, fontWeight: 700, color: "#334155" }}>📅 {maDay(dt)} {maHijri(dt)} • ⏰ الحصة {TT_ORD[v.p]} ({pxTmV(D, v)}) • 🚪 {maClassName(v.ck)}{role === "h" ? ` • الزائرون: ${v.vis.map(x => x.n).join("، ")}` : ""}</div>
    {role === "v" ? <div className="flex gap-2 flex-wrap">{v.self && v.by === me.name && !e.fin && <button className="ma-btn" style={{ color: "#b91c1c" }} onClick={async () => { if (!confirm("حذف هذه الزيارة المسجّلة؟")) return; await maPut(`${PX_NODE}/plan/${v.id}`, null); await maPut(`${PX_NODE}/ev/${v.id}`, null); setD(d => { const pl = { ...d.plan }; delete pl[v.id]; return { ...d, plan: pl }; }); }}>🗑 حذف</button>}{e.fin ? <span className="sc-badge" style={{ background: "#dcfce7", color: "#15803d" }}>✓ اعتمدت التقييم — {maAr(pxRes(e).pct)}٪</span> : <button className="ma-btn pri" onClick={() => setCur(v)}>{e.at ? "✏️ إكمال التقييم" : "📝 ابدأ التقييم"}</button>}{e.fin && <button className="ma-btn" onClick={() => setCur(v)}>عرض</button>}</div>
      : <><button className="ma-btn" style={{ justifySelf: "start" }} onClick={() => setOpen(open === v.id ? null : v.id)}>{pxDone(D, v) ? `📊 نتائج الزيارة (${maAr(pxDone(D, v))})` : "⏳ لم يُعتمد تقييم بعد"}</button>{open === v.id && <PxResults D={D} v={v} onPrint={x => pxOpen(pxFormHtml(D, v, x), "نتيجة الزيارة")} />}</>}</div>; };
  return <div className="grid gap-3" dir="rtl">
    <div className="ma-card p-3" style={{ background: "linear-gradient(135deg,#0d4f3c,#12305a)", color: "#fff" }}><b style={{ fontSize: 16 }}>🤝 تبادل الزيارات بين المعلمين</b><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9 }}>زُر زميلك في وقت فراغك، قيّم وفق المعايير الاثني عشر ثم اعتمد — وتظهر لك نتائج من زاروك وملاحظاتهم</div></div>
    <button className="ma-btn pri" style={{ justifySelf: "start", fontSize: 15, padding: "10px 18px", background: "linear-gradient(135deg,#0d4f3c,#12305a)", color: "#fff", border: "none" }} onClick={() => setNw(true)}>➕ تسجيل زيارة تبادلية لزميل (بأي تاريخ)</button>
    {nw && <PxSelfNew D={D} me={me} ti={ti0} onClose={() => setNw(false)} onSaved={(v) => { setD(d => ({ ...d, plan: { ...d.plan, [v.id]: v } })); setNw(false); setCur(v); }} />}
    {asV.length > 0 && <><b>🧭 زيارات مطلوبة منك ({maAr(asV.length)})</b>{asV.map(v => row(v, "v"))}</>}
    {asH.length > 0 && <><b>🏫 زيارات لحصصك ({maAr(asH.length)})</b>{asH.map(v => row(v, "h"))}</>}
    {!asV.length && !asH.length && <div className="ma-card p-4 font-bold" style={{ color: "#64748b" }}>لا توجد زيارات تبادلية لك بعد — سجّل زيارتك لأي زميل من الزر أعلاه.</div>}
  </div>;
}


function PerfResultsAdminPage() {
  const [results,  setResults]  = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [selected, setSelected] = useState(null);
  const [search,   setSearch]   = useState("");

  useEffect(() => {
    Promise.all([
      DB.get("school-perf-results",  []),
      DB.get("school-perf-teachers", []),
    ]).then(([res, tch]) => {
      setResults( Array.isArray(res) ? res : []);
      setTeachers(Array.isArray(tch) ? tch : []);
      setLoading(false);
    });
  }, []);

  const levelInfo = (s) => {
    if (s >= 90) return { label:"ممتاز",        color:"#059669", bg:"#d1fae5" };
    if (s >= 75) return { label:"جيد جداً",     color:"#0d9488", bg:"#ccfbf1" };
    if (s >= 60) return { label:"جيد",           color:"#d97706", bg:"#fef3c7" };
    if (s >= 50) return { label:"مقبول",         color:"#f97316", bg:"#ffedd5" };
    return             { label:"يحتاج تطوير",   color:"#dc2626", bg:"#fee2e2" };
  };

  const filtered  = results.filter(r => !search || r.teacherName.includes(search));
  const submitted = new Set(results.map(r => r.teacherId));
  const pending   = teachers.filter(t => !submitted.has(t.id));

  if (loading) return (
    <div className="flex items-center justify-center py-20 text-gray-400">
      <div className="text-center"><div className="text-4xl mb-3 animate-bounce">📊</div><p>جاري التحميل…</p></div>
    </div>
  );
  // إعادة تحميل البيانات
  const refresh = () => {
    setLoading(true);
    Promise.all([
      DB.get("school-perf-results",  []),
      DB.get("school-perf-teachers", []),
    ]).then(([res, tch]) => {
      setResults( Array.isArray(res) ? res : []);
      setTeachers(Array.isArray(tch) ? tch : []);
      setLoading(false);
    });
  };

  // ── تفاصيل معلم محدد ──
  if (selected) {
    const { totalFrom100, totalFrom5, domainDetails, teacherName, teacherId, date } = selected;
    const lvl = levelInfo(totalFrom100);
    return (
      <div dir="rtl" className="max-w-2xl mx-auto px-3 py-4 space-y-4">
        <button onClick={() => setSelected(null)} className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-1">← قائمة النتائج</button>

        {/* بطاقة المعلم */}
        <div className="rounded-2xl p-6 text-white shadow-xl" style={{ background:`linear-gradient(135deg,${lvl.color},${lvl.color}99)` }}>
          <div className="text-2xl mb-2">📊</div>
          <h2 className="font-black text-xl">{teacherName}</h2>
          <p className="opacity-70 text-xs mb-5">رقم الهوية: {teacherId} — بتاريخ: {date}</p>
          <div className="flex items-center gap-4">
            <div className="bg-white/25 rounded-2xl px-5 py-3 text-center">
              <div className="text-4xl font-black">{totalFrom100}</div>
              <div className="text-xs opacity-80">من 100</div>
            </div>
            <div className="bg-white/25 rounded-2xl px-5 py-3 text-center">
              <div className="text-4xl font-black">{totalFrom5}</div>
              <div className="text-xs opacity-80">من 5</div>
            </div>
            <div className="flex-1">
              <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width:(totalFrom100)+"%" }} />
              </div>
              <div className="font-black mt-1.5">{lvl.label}</div>
            </div>
          </div>
        </div>

        {/* جدول تفصيلي */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b" style={{ background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)" }}>
            <h3 className="font-black text-white text-sm">📋 تفصيل التقييم الذاتي</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 text-gray-600">
                  <th className="px-3 py-2.5 text-right font-black border-b">م</th>
                  <th className="px-3 py-2.5 text-right font-black border-b">عنصر التقييم</th>
                  <th className="px-3 py-2.5 text-center font-black border-b">الوزن</th>
                  <th className="px-3 py-2.5 text-center font-black border-b">التقدير</th>
                  <th className="px-3 py-2.5 text-center font-black border-b">الدرجة</th>
                  <th className="px-3 py-2.5 text-center font-black border-b">شاهد</th>
                </tr>
              </thead>
              <tbody>
                {(domainDetails||[]).map((d, idx) => {
                  const dom    = PERFORMANCE_DOMAINS[idx];
                  const rating = PERF_RATINGS.find(r => r.value === d.rating);
                  return (
                    <tr key={d.id} className={idx%2===0?"bg-white":"bg-gray-50/50"}>
                      <td className="px-3 py-2.5 text-center font-black text-gray-400">{idx+1}</td>
                      <td className="px-3 py-2.5 font-bold text-gray-700">
                        {dom?.icon} {d.title}
                      </td>
                      <td className="px-3 py-2.5 text-center font-bold text-gray-500">{d.weight}%</td>
                      <td className="px-3 py-2.5 text-center">
                        {d.rating > 0 ? (
                          <span className="inline-flex w-8 h-8 rounded-lg items-center justify-center font-black text-sm" style={{ background:rating?.bg, color:rating?.color }}>
                            {d.rating}
                          </span>
                        ) : <span className="text-gray-300">—</span>}
                      </td>
                      <td className="px-3 py-2.5 text-center font-black" style={{ color: d.scoreFor100 ? dom?.color : "#ccc" }}>
                        {d.scoreFor100 > 0 ? d.scoreFor100 : "—"}
                      </td>
                      <td className="px-3 py-2.5 text-center text-base">
                        {selected.evidence?.[d.id]===true ? "✅" : selected.evidence?.[d.id]===false ? "❌" : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-blue-100" style={{ background:"#eff6ff" }}>
                  <td colSpan={2} className="px-3 py-3 font-black text-gray-800">المجموع الكلي</td>
                  <td className="px-3 py-3 text-center font-black text-gray-600">100%</td>
                  <td className="px-3 py-3 text-center font-black text-blue-700">{totalFrom5} / 5</td>
                  <td className="px-3 py-3 text-center font-black text-green-700">{totalFrom100} / 100</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* ملاحظات */}
        {Object.keys(selected.notes||{}).some(k=>selected.notes[k]) && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-black text-gray-700 text-sm mb-3">📝 ملاحظات المعلم</h3>
            {PERFORMANCE_DOMAINS.map(dom => {
              const note = selected.notes?.[dom.id];
              if (!note) return null;
              return (
                <div key={dom.id} className="mb-2 p-2.5 rounded-xl text-xs" style={{ background:dom.bg }}>
                  <span className="font-black" style={{ color:dom.color }}>{dom.icon} {dom.title}: </span>
                  <span className="text-gray-700">{note}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // ── القائمة الرئيسية ──
  const avgScore = results.length > 0 ? Math.round(results.reduce((s,r) => s+(r.totalFrom100||0), 0) / results.length) : 0;

  return (
    <div dir="rtl" className="max-w-3xl mx-auto px-3 py-4 space-y-4">
      {/* Header */}
      <div className="rounded-2xl p-5 text-white shadow-lg" style={{ background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)" }}>
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="text-4xl">📊</div>
            <div>
              <h2 className="font-black text-xl">نتائج التقويم الذاتي</h2>
              <p className="opacity-70 text-xs">عناصر الأداء الوظيفي — {PERFORMANCE_DOMAINS.length} عنصراً من 100 درجة</p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={refresh}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black bg-white/20 hover:bg-white/30 transition-all border border-white/30">
              🔄 تحديث
            </button>
            <button
              onClick={() => { window.location.href = window.location.href.split('#')[0] + '#teacherportal'; window.location.reload(); }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black bg-white/20 hover:bg-white/30 transition-all border border-white/30">
              👨‍🏫 بوابة المعلم
            </button>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {[
            { v:results.length,      l:"أكمل التقييم", color:"#4ade80" },
            { v:pending.length,      l:"لم يُكمل",      color:"#fbbf24" },
            { v:teachers.length,     l:"إجمالي",        color:"#93c5fd" },
            { v:`${avgScore}/100`,   l:"متوسط الدرجات", color:"#c084fc" },
          ].map(s => (
            <div key={s.l} className="bg-white/15 rounded-xl py-2 px-2 text-center">
              <div className="text-xl font-black" style={{color:s.color}}>{s.v}</div>
              <div className="text-xs opacity-75">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* بحث */}
      <input type="text" value={search} onChange={e => setSearch(e.target.value)}
        placeholder="🔍 بحث باسم المعلم…"
        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm" />

      {/* قائمة المكتملين */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <div className="text-5xl mb-3">📭</div>
          <p className="font-bold">لا توجد نتائج بعد</p>
          <p className="text-xs mt-1">سيظهر التقييم هنا فور إرساله من المعلم</p>
        </div>
      ) : (
        <div className="space-y-2">
          <h3 className="font-black text-gray-600 text-xs px-1">✅ أكملوا التقييم ({filtered.length})</h3>
          {filtered.map(rec => {
            const lvl = levelInfo(rec.totalFrom100||0);
            const filledCount = PERFORMANCE_DOMAINS.filter(d => rec.ratings?.[d.id] > 0).length;
            return (
              <button key={rec.id} onClick={() => setSelected(rec)}
                className="w-full text-right bg-white rounded-2xl p-4 shadow-sm border-2 hover:shadow-md transition-all"
                style={{ borderColor:(lvl.color)+"25" }}>
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm"
                    style={{ background:`linear-gradient(135deg,${lvl.color},${lvl.color}88)` }}>
                    <div className="text-center text-white">
                      <div className="text-lg font-black">{rec.totalFrom5||0}</div>
                      <div className="text-xs opacity-80">/5</div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-black text-gray-800 text-sm truncate">{rec.teacherName}</div>
                    <div className="text-xs text-gray-400">{rec.date} · {filledCount}/{PERFORMANCE_DOMAINS.length} عنصر</div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="h-1.5 flex-1 rounded-full bg-gray-100 overflow-hidden">
                        <div className="h-full rounded-full transition-all" style={{ width:(rec.totalFrom100||0)+"%", background:lvl.color }} />
                      </div>
                      <span className="text-xs font-black" style={{ color:lvl.color }}>{rec.totalFrom100||0}/100</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-black px-2.5 py-1 rounded-xl" style={{ background:lvl.bg, color:lvl.color }}>{lvl.label}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* المعلقون */}
      {pending.length > 0 && (
        <div>
          <h3 className="font-black text-gray-600 text-xs px-1 mb-2">⏳ لم يُكملوا التقييم ({pending.length})</h3>
          <div className="bg-white rounded-2xl divide-y border border-gray-100 shadow-sm">
            {pending.map(t => (
              <div key={t.id} className="flex items-center gap-3 px-4 py-3">
                <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center font-black text-amber-600 text-sm">{t.name.charAt(0)}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-gray-700 truncate">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.id}</div>
                </div>
                <span className="text-xs bg-amber-100 text-amber-700 font-bold px-2 py-0.5 rounded-full flex-shrink-0">معلّق</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


function PerformanceStandardsPortal({ siteFont, onBack }) {
  const [step, setStep]                   = useState("login");
  const [teachersList, setTeachersList]   = useState([]);
  const [loadingList, setLoadingList]     = useState(true);
  const [loginId, setLoginId]             = useState("");
  const [loginError, setLoginError]       = useState("");
  const [currentTeacher, setCurrentTeacher] = useState(null);
  // ratings: { "d1": 0-5, "d2": 0-5, ... }
  const [ratings, setRatings]             = useState({});
  const [evidence, setEvidence]           = useState({});   // { "d1": true/false }
  const [notes, setNotes]                 = useState({});   // { "d1": string }
  const [activeDomain, setActiveDomain]   = useState(0);
  const [saving, setSaving]               = useState(false);
  const [savedResult, setSavedResult]     = useState(null);
  const [uploadMsg, setUploadMsg]         = useState("");
  const fileRef = useRef(null);

  useEffect(() => {
    (async () => {
      // 1. حاول تحميل القائمة المرفوعة خصيصاً لبطاقة الأداء
      const perfList = await DB.get("school-perf-teachers", []);
      if (Array.isArray(perfList) && perfList.length > 0) {
        setTeachersList(perfList);
        setLoadingList(false);
        return;
      }
      // 2. جرّب قائمة حسابات المعلمين (من صفحة الإعدادات)
      const accounts = await DB.get("school-teacher-accounts", []);
      if (Array.isArray(accounts) && accounts.length > 0) {
        const mapped = accounts.map(a => ({ name: a.name, id: a.id }));
        setTeachersList(mapped);
        setLoadingList(false);
        return;
      }
      // 3. استخدم القائمة الافتراضية مع الأرقام المضمّنة
      //    (يرجى رفع قائمة بالأرقام الصحيحة من الإعدادات)
      setTeachersList(DEFAULT_TEACHERS_WITH_IDS);
      // احفظها في Firebase تلقائياً لتُستخدم في المرات القادمة
      await DB.set("school-perf-teachers", DEFAULT_TEACHERS_WITH_IDS);
      setLoadingList(false);
    })();
  }, []);

  // ─── رفع ملف Excel/CSV ───
  // دالة ذكية لاستخراج أسماء المعلمين وأرقام هوياتهم من أي تنسيق Excel/CSV
  const extractTeachersFromRows = (rows) => {
    const teachers = [];
    // طريقة 1: ابحث في أول 20 صف عن عنوان "الإسم" + "رقم الهوية"
    let nameIdx = -1, idIdx = -1, headerRow = -1;
    for (let ri = 0; ri < Math.min(rows.length, 20); ri++) {
      const row = rows[ri] || [];
      const ni = row.findIndex(c => typeof c === "string" && (c.includes("الإسم") || c.includes("الاسم") || c.toLowerCase() === "name"));
      const ii = row.findIndex(c => typeof c === "string" && (c.includes("رقم الهوية") || c.includes("هوية") || c.includes("الهوية")));
      if (ni >= 0 && ii >= 0) { nameIdx = ni; idIdx = ii; headerRow = ri; break; }
    }
    if (nameIdx >= 0 && idIdx >= 0) {
      rows.slice(headerRow + 1).forEach(row => {
        if (!row) return;
        const name = String(row[nameIdx]||"").trim();
        const id   = String(row[idIdx]||"").trim().replace(/[^\d]/g,"");
        if (name && /^\d{9,10}$/.test(id)) teachers.push({ name, id });
      });
      return teachers;
    }
    // طريقة 2: فحص كل خلية — إذا كانت رقم هوية ابحث عن اسم عربي في نفس الصف
    rows.forEach(row => {
      if (!row) return;
      for (let ci = 0; ci < row.length; ci++) {
        const cell = String(row[ci]||"").trim();
        if (/^\d{9,10}$/.test(cell)) {
          for (let ni = 0; ni < row.length; ni++) {
            if (ni === ci) continue;
            const nameStr = String(row[ni]||"").trim();
            if (/^[\u0600-\u06FF\s]{5,}$/.test(nameStr) && nameStr.split(" ").length >= 2) {
              teachers.push({ name: nameStr, id: cell }); break;
            }
          }
        }
      }
    });
    return teachers;
  };

  const handleExcelUpload = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const ext = file.name.split(".").pop().toLowerCase();
    if (!["xlsx","xls","csv"].includes(ext)) { setUploadMsg("❌ يُقبل xlsx أو xls أو csv فقط"); return; }
    setUploadMsg("⏳ جاري المعالجة…");
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        let teachers = [];
        if (ext === "csv") {
          const lines = ev.target.result.split(/\r?\n/).filter(Boolean);
          const rows  = lines.map(l => l.split(",").map(c => c.trim().replace(/^"|"$/g,"")));
          teachers = extractTeachersFromRows(rows);
          // fallback للـ CSV البسيط: عمود 1 اسم، عمود 2 هوية
          if (!teachers.length) {
            for (let i = 1; i < rows.length; i++) {
              const name = rows[i][0]; const id = (rows[i][1]||"").replace(/[^0-9]/g,"");
              if (name && /^\d{9,10}$/.test(id)) teachers.push({ name, id });
            }
          }
        } else {
          if (!window.XLSX) { setUploadMsg("❌ مكتبة XLSX غير محمّلة"); return; }
          const wb   = window.XLSX.read(ev.target.result, { type:"array" });
          const ws   = wb.Sheets[wb.SheetNames[0]];
          const rows = window.XLSX.utils.sheet_to_json(ws, { header:1, defval:null });
          teachers = extractTeachersFromRows(rows);
        }
        // إزالة التكرارات
        const unique = [];
        const seen   = new Set();
        teachers.forEach(t => { if (!seen.has(t.id)) { seen.add(t.id); unique.push(t); } });
        if (!unique.length) { setUploadMsg("❌ لم يتم التعرف على البيانات. تأكد أن الملف يحتوي على أسماء المعلمين وأرقام هوياتهم"); return; }
        await DB.set("school-perf-teachers", unique);
        setTeachersList(unique);
        setUploadMsg(`✅ تم رفع ${unique.length} معلم/معلمة بنجاح`);
        setTimeout(() => setUploadMsg(""), 5000);
      } catch(err) { setUploadMsg("❌ خطأ: " + err.message); }
    };
    if (ext === "csv") reader.readAsText(file, "utf-8");
    else               reader.readAsArrayBuffer(file);
    e.target.value = "";
  };

  // ─── تسجيل الدخول ───
  const handleLogin = () => {
    const id = loginId.trim();
    if (!id) { setLoginError("أدخل رقم الهوية الوطنية"); return; }
    const teacher = teachersList.find(t => t.id === id);
    if (!teacher) { setLoginError("رقم الهوية غير مسجل. تواصل مع الإدارة."); return; }
    // ١٤٤٨: الدخول يفتح المراجعة النصف سنوية الجديدة (سجلات المدرسة السابقة مؤرشفة ولا تُعرض)
    setCurrentTeacher(teacher); setStep("prv"); setLoginError("");
  };

  // ─── حساب الدرجات ───
  // درجة عنصر واحد من 100 = تقييم(1-5) × وزنه% × 20
  // مجموع كل العناصر = الدرجة من 100
  // ثم من 5 = (المجموع / 100) × 5
  const calcScores = (ratingsObj) => {
    let totalFrom100 = 0;
    const domainDetails = PERFORMANCE_DOMAINS.map(d => {
      const val = ratingsObj[d.id] || 0;
      // الدرجة من 100 لهذا العنصر = (val / 5) × weight
      const scoreFor100 = val > 0 ? (val / 5) * d.weight : 0;
      return { id: d.id, title: d.title, icon: d.icon, color: d.color, bg: d.bg,
               weight: d.weight, rating: val, scoreFor100: Math.round(scoreFor100 * 100) / 100 };
    });
    totalFrom100 = domainDetails.reduce((s, d) => s + d.scoreFor100, 0);
    totalFrom100 = Math.round(totalFrom100 * 100) / 100;
    const totalFrom5 = Math.round((totalFrom100 / 100) * 5 * 100) / 100;
    return { totalFrom100, totalFrom5, domainDetails };
  };

  const levelInfo = (score100) => {
    if (score100 >= 90) return { label:"ممتاز",          color:"#059669", bg:"#d1fae5" };
    if (score100 >= 75) return { label:"جيد جداً",       color:"#0d9488", bg:"#ccfbf1" };
    if (score100 >= 60) return { label:"جيد",             color:"#d97706", bg:"#fef3c7" };
    if (score100 >= 50) return { label:"مقبول",           color:"#f97316", bg:"#ffedd5" };
    return                     { label:"يحتاج تطوير",     color:"#dc2626", bg:"#fee2e2" };
  };

  // ─── الإرسال ───
  const handleSubmit = async () => {
    const filled = PERFORMANCE_DOMAINS.filter(d => ratings[d.id] > 0);
    if (filled.length < PERFORMANCE_DOMAINS.length) {
      const ans = window.confirm(`لم تقيّم ${PERFORMANCE_DOMAINS.length - filled.length} عنصراً. هل تريد الإرسال مع ترك الفراغات؟`);
      if (!ans) return;
    }
    setSaving(true);
    const { totalFrom100, totalFrom5, domainDetails } = calcScores(ratings);
    const rec = {
      id:          currentTeacher.id + "_" + Date.now(),
      teacherId:   currentTeacher.id,
      teacherName: currentTeacher.name,
      date: new Date().toLocaleDateString("ar-SA-u-nu-latn",{year:"numeric",month:"2-digit",day:"2-digit"}),
      totalFrom100, totalFrom5, domainDetails,
      ratings, evidence, notes,
    };
    const existing = await DB.get("school-perf-results", []);
    const filtered = Array.isArray(existing) ? existing.filter(r => r.teacherId !== currentTeacher.id) : [];
    await DB.set("school-perf-results", [rec, ...filtered]);
    setSavedResult(rec);
    setSaving(false);
    setStep("results");
  };

  const domain  = PERFORMANCE_DOMAINS[activeDomain];
  const total   = PERFORMANCE_DOMAINS.length;

  // ══════════════ شاشة الدخول ══════════════
  if (loadingList) return (
    <div className="min-h-screen flex items-center justify-center" style={{ fontFamily:siteFont, background:"linear-gradient(135deg,#0f172a,#1e3a5f)" }}>
      <div className="text-white text-center"><div className="text-5xl mb-4 animate-bounce">📊</div><p>جاري التحميل…</p></div>
    </div>
  );

  if (step === "prv" && currentTeacher) return (
    <div dir="rtl" className="min-h-screen pb-16" style={{ fontFamily: siteFont, background: "linear-gradient(135deg,#f8fafc,#eef2ff)" }}>
      <div className="sticky top-0 z-40 shadow-lg" style={{ background: "linear-gradient(135deg,#0b2545,#1e3a8a)" }}><div className="flex items-center justify-between px-4 h-14 text-white"><div className="font-black text-sm">📊 المراجعة النصف سنوية للأداء الوظيفي — ١٤٤٨هـ</div>
        <button onClick={() => { setStep("login"); setCurrentTeacher(null); setLoginId(""); }} className="text-xs font-bold" style={{ color: "#fde68a" }}>خروج</button></div></div>
      <div className="p-3"><PerfReviewMine api={prvApi()} me={{ name: currentTeacher.name, id: currentTeacher.id }} /></div></div>);
  if (step === "login") return (
    <div dir="rtl" className="min-h-screen" style={{ fontFamily:siteFont, background:"linear-gradient(135deg,#0f172a 0%,#1e3a5f 50%,#1d4ed8 100%)" }}>
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-lg">
          <div className="text-center text-white mb-8">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-4 shadow-2xl" style={{ background:"rgba(255,255,255,0.12)", backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,0.2)" }}>📊</div>
            <h1 className="text-2xl font-black mb-2">{SP.name}</h1>
            <p className="text-sm opacity-70 bg-white/10 rounded-full px-5 py-2 inline-block">المراجعة النصف سنوية للأداء الوظيفي للمعلمين — ١٤٤٨هـ</p>
            <div className="mt-2"><PageVisitorCounter pageKey="self-assessment" label="زيارة" /></div>
          </div>

          <div className="bg-white rounded-3xl p-7 shadow-2xl mb-4">
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3" style={{ background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)" }}>👨‍🏫</div>
              <h2 className="font-black text-gray-800 text-xl">دخول المعلم / المعلمة</h2>
              <p className="text-gray-400 text-xs mt-1">أدخل رقم هويتك لبدء التقييم الذاتي</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 mb-1.5 block">رقم الهوية الوطنية</label>
                <input type="text" inputMode="numeric" value={loginId}
                  onChange={e => { setLoginId(e.target.value); setLoginError(""); }}
                  onKeyDown={e => e.key === "Enter" && handleLogin()}
                  placeholder="أدخل رقم هويتك"
                  className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-center tracking-widest font-black text-xl" />
              </div>
              {loginError && <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-bold p-3 rounded-xl text-center">{loginError}</div>}
              <button onClick={handleLogin} className="w-full py-4 rounded-2xl font-black text-white text-base hover:shadow-xl transition-all" style={{ background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)" }}>
                بدء التقييم الذاتي ◄
              </button>
            </div>
          </div>

          {/* رفع قائمة المعلمين */}
          <div className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/20 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">📥</span>
              <div>
                <p className="text-white font-black text-sm">رفع قائمة المعلمين (للإدارة فقط)</p>
                <p className="text-white/60 text-xs">ملف Excel أو CSV: العمود الأول الاسم، الثاني رقم الهوية</p>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" onChange={handleExcelUpload} className="hidden" />
              <button onClick={() => fileRef.current?.click()} className="flex-1 py-2.5 rounded-xl font-bold text-sm border-2 border-white/40 text-white hover:bg-white/10 transition-all">
                📂 اختيار ملف
              </button>
              {teachersList.length > 0 && (
                <span className="bg-white/25 text-white text-xs font-black rounded-xl px-3 py-2">{teachersList.length} معلم</span>
              )}
            </div>
            {uploadMsg && <p className="text-xs mt-2 font-bold" style={{ color: uploadMsg.startsWith("✅")?"#86efac":uploadMsg.startsWith("⏳")?"#fde68a":"#fca5a5" }}>{uploadMsg}</p>}
          </div>

          <div className="text-center">
            <button onClick={onBack} className="text-white/50 hover:text-white text-xs font-bold transition-all">← العودة للصفحة الرئيسية</button>
          </div>
        </div>
      </div>
    </div>
  );

  // ══════════════ شاشة النتائج السابقة ══════════════
  if (step === "results" && savedResult) {
    const { totalFrom100, totalFrom5, domainDetails, teacherName, date } = savedResult;
    const lvl = levelInfo(totalFrom100);
    return (
      <div dir="rtl" className="min-h-screen pb-16" style={{ fontFamily:siteFont, background:"linear-gradient(135deg,#f8fafc,#eff6ff)" }}>
        <div className="sticky top-0 z-40 shadow-lg" style={{ background:`linear-gradient(135deg,${lvl.color},${lvl.color}bb)` }}>
          <div className="flex items-center justify-between px-4 h-14 text-white">
            <div className="flex items-center gap-3">
              <span className="text-xl">✅</span>
              <div>
                <div className="font-black text-sm">نتيجة التقويم الذاتي</div>
                <div className="text-xs opacity-70">{teacherName}</div>
              </div>
            </div>
            <button onClick={() => { setStep("login"); setCurrentTeacher(null); setLoginId(""); setSavedResult(null); }} className="text-xs opacity-70 hover:opacity-100 font-bold">خروج</button>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-3 pt-5 space-y-4">
          {/* بطاقة النتيجة الإجمالية */}
          <div className="rounded-3xl p-7 text-white text-center shadow-2xl" style={{ background:`linear-gradient(135deg,${lvl.color},${lvl.color}99)` }}>
            <div className="text-5xl mb-3">✅</div>
            <h2 className="font-black text-xl mb-1">تم إرسال تقييمك بنجاح</h2>
            <p className="opacity-75 text-sm mb-6">بتاريخ {date} — سيطّلع عليه المدير</p>
            <div className="flex items-center justify-center gap-6">
              <div className="bg-white/25 rounded-2xl px-6 py-4 text-center">
                <div className="text-5xl font-black">{totalFrom100}</div>
                <div className="text-sm opacity-80 mt-1">الدرجة من 100</div>
              </div>
              <div className="text-3xl opacity-60">/</div>
              <div className="bg-white/25 rounded-2xl px-6 py-4 text-center">
                <div className="text-5xl font-black">{totalFrom5}</div>
                <div className="text-sm opacity-80 mt-1">الدرجة من 5</div>
              </div>
            </div>
            <div className="mt-5">
              <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width:(totalFrom100)+"%" }} />
              </div>
              <div className="font-black text-lg mt-2">{lvl.label}</div>
            </div>
          </div>

          {/* جدول تفصيلي بكل العناصر */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100" style={{ background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)" }}>
              <h3 className="font-black text-white text-sm">📋 تفصيل التقييم لكل عنصر</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    <th className="px-3 py-2 text-right font-black">م</th>
                    <th className="px-3 py-2 text-right font-black">عنصر التقييم</th>
                    <th className="px-3 py-2 text-center font-black">الوزن</th>
                    <th className="px-3 py-2 text-center font-black">التقدير<br/>(1-5)</th>
                    <th className="px-3 py-2 text-center font-black">الدرجة<br/>من 100</th>
                    <th className="px-3 py-2 text-center font-black">شاهد</th>
                  </tr>
                </thead>
                <tbody>
                  {(domainDetails||[]).map((d, idx) => {
                    const rating = PERF_RATINGS.find(r => r.value === d.rating);
                    const dom    = PERFORMANCE_DOMAINS[idx];
                    return (
                      <tr key={d.id} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                        <td className="px-3 py-2.5 text-center font-black text-gray-500">{idx+1}</td>
                        <td className="px-3 py-2.5 font-bold text-gray-800" style={{ direction:"rtl" }}>
                          <span className="ml-1">{dom?.icon}</span>{d.title}
                        </td>
                        <td className="px-3 py-2.5 text-center font-black text-gray-600">{d.weight}%</td>
                        <td className="px-3 py-2.5 text-center">
                          {d.rating > 0 ? (
                            <span className="inline-block w-8 h-8 rounded-lg text-sm font-black flex items-center justify-center" style={{ background: rating?.bg, color: rating?.color }}>
                              {d.rating}
                            </span>
                          ) : <span className="text-gray-300">—</span>}
                        </td>
                        <td className="px-3 py-2.5 text-center font-black" style={{ color: d.scoreFor100 ? dom?.color : "#ccc" }}>
                          {d.scoreFor100 > 0 ? d.scoreFor100 : "—"}
                        </td>
                        <td className="px-3 py-2.5 text-center text-base">
                          {savedResult.evidence?.[d.id] === true ? "✅" : savedResult.evidence?.[d.id] === false ? "❌" : "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr style={{ background:"linear-gradient(135deg,#1e3a5f22,#1d4ed822)" }}>
                    <td colSpan={2} className="px-3 py-3 font-black text-gray-800 text-sm">المجموع الكلي</td>
                    <td className="px-3 py-3 text-center font-black text-gray-600">100%</td>
                    <td className="px-3 py-3 text-center font-black text-blue-700 text-base">{totalFrom5} / 5</td>
                    <td className="px-3 py-3 text-center font-black text-green-700 text-base">{totalFrom100} / 100</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* ملاحظات */}
          {Object.keys(savedResult.notes||{}).some(k => savedResult.notes[k]) && (
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="font-black text-gray-700 text-sm mb-3">📝 الملاحظات المُدخلة</h3>
              {PERFORMANCE_DOMAINS.map(dom => {
                const note = savedResult.notes?.[dom.id];
                if (!note) return null;
                return (
                  <div key={dom.id} className="mb-2 p-2.5 rounded-xl text-xs" style={{ background:dom.bg }}>
                    <span className="font-black" style={{ color:dom.color }}>{dom.icon} {dom.title}: </span>
                    <span className="text-gray-700">{note}</span>
                  </div>
                );
              })}
            </div>
          )}

          <button onClick={() => { setStep("assessment"); setActiveDomain(0); setSavedResult(null); setRatings(savedResult?.ratings||{}); setEvidence(savedResult?.evidence||{}); setNotes(savedResult?.notes||{}); }}
            className="w-full py-3.5 rounded-2xl font-black text-white text-sm shadow-lg"
            style={{ background:"linear-gradient(135deg,#7c3aed,#1d4ed8)" }}>
            🔄 تعديل التقييم وإعادة الإرسال
          </button>
          <button onClick={() => { setStep("login"); setCurrentTeacher(null); setLoginId(""); setSavedResult(null); }}
            className="w-full py-2.5 rounded-xl font-bold text-sm border-2 border-gray-200 text-gray-500 hover:bg-gray-50">
            ← العودة
          </button>
        </div>
      </div>
    );
  }

  // ══════════════ شاشة التقييم ══════════════
  const progressPct = Math.round((activeDomain / total) * 100);
  const { totalFrom100: previewTotal, totalFrom5: previewFrom5 } = calcScores(ratings);
  const filledCount = PERFORMANCE_DOMAINS.filter(d => ratings[d.id] > 0).length;

  return (
    <div dir="rtl" className="min-h-screen pb-16" style={{ fontFamily:siteFont, background:"linear-gradient(135deg,#f8fafc,#eff6ff)" }}>
      {/* شريط التنقل */}
      <div className="sticky top-0 z-40 shadow-lg" style={{ background:`linear-gradient(135deg,${domain.color},${domain.color}cc)` }}>
        <div className="flex items-center justify-between px-4 h-14 text-white">
          <div className="flex items-center gap-3">
            <span className="text-xl">{domain.icon}</span>
            <div>
              <div className="font-black text-sm">{domain.title}</div>
              <div className="text-xs opacity-70">عنصر {activeDomain+1} من {total}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-xs opacity-80 hidden sm:block">{currentTeacher?.name}</div>
            <button onClick={() => { setStep("login"); setCurrentTeacher(null); setLoginId(""); }} className="text-xs opacity-70 hover:opacity-100 font-bold">خروج</button>
          </div>
        </div>
        <div className="h-1.5 bg-white/20">
          <div className="h-full bg-white/75 transition-all duration-500" style={{ width:progressPct+"%" }} />
        </div>
      </div>

      <div className="max-w-xl mx-auto px-3 pt-5 space-y-4">
        {/* بطاقة المعلم + التقدم */}
        <div className="rounded-2xl p-4 text-white shadow-lg" style={{ background:`linear-gradient(135deg,${domain.color},${domain.color}99)` }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-black text-lg">{currentTeacher?.name?.charAt(0)}</div>
              <div>
                <div className="font-black text-sm">{currentTeacher?.name}</div>
                <div className="text-xs opacity-75">بطاقة التقويم الذاتي للأداء الوظيفي</div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs opacity-75">مكتمل</div>
              <div className="font-black text-lg">{filledCount}/{total}</div>
            </div>
          </div>
          {/* شريط التقدم الإجمالي */}
          {filledCount > 0 && (
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width:((filledCount/total)*100)+"%"}} />
              </div>
              <div className="text-xs font-black opacity-90">المتوقع: {previewTotal}/100 = {previewFrom5}/5</div>
            </div>
          )}
        </div>

        {/* بطاقة العنصر الحالي */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-md border-2" style={{ borderColor:(domain.color)+"30" }}>
          {/* رأس العنصر */}
          <div className="p-5" style={{ background:domain.bg }}>
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm" style={{ background:domain.color }}>
                <span>{domain.icon}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-black text-white px-2 py-0.5 rounded-lg" style={{ background:domain.color }}>م{domain.num}</span>
                  <span className="text-xs font-black bg-white/80 text-gray-600 px-2 py-0.5 rounded-lg border">الوزن: {domain.weight}%</span>
                </div>
                <h2 className="font-black text-gray-800 text-base mt-1.5">{domain.title}</h2>
              </div>
            </div>

            {/* تفصيلات العنصر */}
            <div className="mt-4 space-y-1.5">
              <p className="text-xs font-black text-gray-500 mb-2">أمثلة على تحقق العنصر:</p>
              {domain.details.map((detail, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full bg-white flex items-center justify-center font-black text-gray-500 text-xs border" style={{ borderColor:(domain.color)+"50" }}>{i+1}</span>
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* قسم التقييم */}
          <div className="p-5">
            <p className="text-xs font-black text-gray-500 mb-4 text-center">اختر مستواك في هذا العنصر:</p>

            {/* أزرار سلم التقدير 1-5 */}
            <div className="grid grid-cols-5 gap-2 mb-4">
              {PERF_RATINGS.slice().reverse().map(r => {
                const selected = ratings[domain.id] === r.value;
                return (
                  <button key={r.value}
                    onClick={() => setRatings(prev => ({ ...prev, [domain.id]: r.value }))}
                    className="rounded-2xl py-3 px-1 transition-all border-2 flex flex-col items-center gap-1"
                    style={{
                      background:   selected ? r.bg : "#f9fafb",
                      borderColor:  selected ? r.color : "#e5e7eb",
                      boxShadow:    selected ? `0 4px 14px ${r.color}50` : "none",
                      transform:    selected ? "scale(1.06)" : "scale(1)",
                    }}>
                    <span className="text-2xl font-black" style={{ color: selected ? r.color : "#9ca3af" }}>{r.value}</span>
                    <span className="text-center font-black leading-tight" style={{ fontSize:9, color: selected ? r.color : "#aaa" }}>{r.fullLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* وصف التقدير المختار */}
            {ratings[domain.id] > 0 && (() => {
              const r = PERF_RATINGS.find(x => x.value === ratings[domain.id]);
              // حساب الدرجة الجزئية
              const partial = Math.round((ratings[domain.id] / 5) * domain.weight * 100) / 100;
              return (
                <div className="rounded-2xl p-4 mb-4 border" style={{ background:r.bg, borderColor:(r.color)+"40" }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-black text-sm" style={{ color:r.color }}>{r.value} — {r.fullLabel}</span>
                      <p className="text-xs mt-0.5" style={{ color:r.color }}>{r.desc}</p>
                    </div>
                    <div className="text-center bg-white rounded-xl px-3 py-2 shadow-sm">
                      <div className="font-black text-lg" style={{ color:r.color }}>{partial}</div>
                      <div className="text-xs text-gray-400">من {domain.weight}</div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* توافر الشاهد */}
            <div className="rounded-xl p-3.5 bg-blue-50 border border-blue-100 mb-3">
              <p className="text-xs font-black text-blue-800 mb-2.5">🗂️ هل يتوفر لديك شاهد أو دليل على تحقق هذا العنصر؟</p>
              <div className="flex gap-3">
                {[{v:true,l:"نعم — يتوفر شاهد ✅"},{v:false,l:"لا — لا يتوفر شاهد ❌"}].map(opt => (
                  <button key={String(opt.v)}
                    onClick={() => setEvidence(prev => ({ ...prev, [domain.id]: opt.v }))}
                    className="flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all border-2"
                    style={{
                      background: evidence[domain.id] === opt.v ? (opt.v ? "#d1fae5" : "#fee2e2") : "#fff",
                      borderColor: evidence[domain.id] === opt.v ? (opt.v ? "#059669" : "#dc2626") : "#e5e7eb",
                      color: evidence[domain.id] === opt.v ? (opt.v ? "#059669" : "#dc2626") : "#9ca3af",
                    }}>
                    {opt.l}
                  </button>
                ))}
              </div>
            </div>

            {/* ملاحظة */}
            <div>
              <label className="text-xs font-bold text-gray-500 mb-1.5 block">ملاحظة / توضيح (اختياري):</label>
              <textarea value={notes[domain.id]||""}
                onChange={e => setNotes(prev => ({ ...prev, [domain.id]: e.target.value }))}
                placeholder="أضف أي ملاحظة أو شاهد أو توضيح..."
                rows={2}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:border-blue-300 focus:outline-none resize-none" />
            </div>
          </div>
        </div>

        {/* أزرار التنقل */}
        <div className="flex gap-3">
          {activeDomain > 0 && (
            <button onClick={() => { setActiveDomain(a => a-1); window.scrollTo(0,0); }}
              className="flex-1 py-3.5 rounded-2xl font-black text-sm border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-all">
              ◄ السابق
            </button>
          )}
          {activeDomain < total - 1 ? (
            <button onClick={() => { setActiveDomain(a => a+1); window.scrollTo(0,0); }}
              className="flex-1 py-3.5 rounded-2xl font-black text-white text-sm shadow-lg transition-all"
              style={{ background:`linear-gradient(135deg,${domain.color},${domain.color}cc)` }}>
              التالي ◄
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={saving}
              className="flex-1 py-3.5 rounded-2xl font-black text-white text-sm shadow-lg transition-all"
              style={{ background:"linear-gradient(135deg,#059669,#0d9488)", opacity:saving?0.7:1 }}>
              {saving ? "⏳ جاري الحفظ…" : "✅ إرسال التقييم للمدير"}
            </button>
          )}
        </div>

        {/* تنقل سريع بين العناصر */}
        <div className="bg-white rounded-2xl p-3 shadow-sm">
          <p className="text-xs font-bold text-gray-400 mb-2.5 text-center">انتقل مباشرة لأي عنصر</p>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6">
            {PERFORMANCE_DOMAINS.map((d, i) => {
              const rated = ratings[d.id] > 0;
              const rInfo = rated ? PERF_RATINGS.find(r => r.value === ratings[d.id]) : null;
              return (
                <button key={d.id}
                  onClick={() => { setActiveDomain(i); window.scrollTo(0,0); }}
                  className="rounded-xl py-2 px-1 text-center transition-all border-2 flex flex-col items-center gap-0.5"
                  style={{
                    background: activeDomain===i ? d.bg : rated ? rInfo?.bg : "#f9fafb",
                    borderColor: activeDomain===i ? d.color : rated ? rInfo?.color : "#e5e7eb",
                  }}>
                  <span className="text-base">{d.icon}</span>
                  <span className="font-black" style={{ fontSize:9, color: activeDomain===i ? d.color : rated ? rInfo?.color : "#aaa" }}>
                    م{d.num}{rated ? ` (${ratings[d.id]})` : ""}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ملخص مؤقت للدرجة */}
        {filledCount > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100">
            <p className="text-xs font-black text-gray-500 mb-3 text-center">📊 ملخص درجاتك حتى الآن</p>
            <div className="flex items-center justify-around">
              <div className="text-center">
                <div className="text-3xl font-black text-blue-700">{previewTotal}</div>
                <div className="text-xs text-gray-400 font-bold">من 100</div>
              </div>
              <div className="text-gray-200 text-2xl">/</div>
              <div className="text-center">
                <div className="text-3xl font-black text-teal-700">{previewFrom5}</div>
                <div className="text-xs text-gray-400 font-bold">من 5</div>
              </div>
              <div className="text-center">
                <div className="font-black text-sm" style={{ color: levelInfo(previewTotal).color }}>{levelInfo(previewTotal).label}</div>
                <div className="text-xs text-gray-400">({filledCount}/{total} عنصر)</div>
              </div>
            </div>
            <div className="mt-3 h-2.5 rounded-full bg-gray-100 overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700"
                style={{ width:previewTotal+"%", background:"linear-gradient(90deg,#1d4ed8,#059669)" }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


const TT_CSS = `
.tt-hero{border-radius:26px;color:#fff;padding:20px 22px;background:radial-gradient(700px 260px at 90% -30%,rgba(125,211,252,.35),transparent 60%),linear-gradient(135deg,#0c4a6e,#0369a1 55%,#0891b2);position:relative;overflow:hidden}
.tt-now{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:5px 14px;font-weight:900;font-size:13px}
.tt-now i{width:9px;height:9px;border-radius:50%;background:#4ade80;box-shadow:0 0 0 4px rgba(74,222,128,.3);animation:ttP 1.6s infinite}@keyframes ttP{50%{box-shadow:0 0 0 8px rgba(74,222,128,0)}}
.tt-wrap{overflow-x:auto;border-radius:20px;border:1px solid #e2e8f0;background:#fff}
.tt-g{border-collapse:separate;border-spacing:0;width:100%;min-width:880px}
.tt-g th{position:sticky;top:0;z-index:2;background:#0f172a;color:#fff;font-size:12px;font-weight:900;padding:8px 4px}
.tt-g th.now{background:linear-gradient(180deg,#0891b2,#0e7490)}
.tt-g th small{display:block;font-size:10px;opacity:.75;font-weight:700}
.tt-g td{border-bottom:1px solid #f1f5f9;border-left:1px solid #f1f5f9;padding:4px;vertical-align:top}
.tt-g td.rh{position:sticky;right:0;z-index:1;background:#fff;font-weight:900;font-size:13px;white-space:nowrap;padding:6px 10px;border-left:2px solid #e2e8f0}
.tt-c{position:relative;display:block;width:100%;min-height:58px;border-radius:12px;border:1.5px solid transparent;background:#f8fafc;padding:6px 7px 5px;text-align:right;font-family:inherit;cursor:pointer;transition:transform .12s,box-shadow .15s;overflow:hidden}
.tt-c:hover{transform:translateY(-1px);box-shadow:0 8px 16px -12px rgba(15,23,42,.5)}
.tt-c::before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:var(--sc)}
.tt-c b{display:block;font-size:12px;font-weight:900;color:#0f172a;margin-top:2px}
.tt-c small{display:block;font-size:11px;font-weight:800;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-c .st{position:absolute;left:4px;bottom:4px;font-size:10px;font-weight:900;border-radius:999px;padding:1px 6px}
.tt-c.now{box-shadow:0 0 0 2px #0891b2}
.tt-c.cf{border-color:#ef4444!important;background:#fef2f2}
.tt-c.sel{box-shadow:0 0 0 3px #f59e0b}
.tt-c .nt{position:absolute;left:4px;top:6px;font-size:11px}
.tt-legend{display:flex;gap:6px;flex-wrap:wrap}.tt-legend span{font-size:11.5px;font-weight:900;border-radius:999px;padding:3px 10px}
.tt-st{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.tt-st button{border:2px solid #e2e8f0;background:#fff;border-radius:16px;padding:10px 4px;font-family:inherit;font-weight:900;font-size:12.5px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px}
.tt-st button span{font-size:22px}
.tt-chip{padding:6px 11px;border-radius:999px;border:1.5px solid #e2e8f0;background:#fff;font-family:inherit;font-weight:800;font-size:12px;cursor:pointer;color:#334155}
.tt-chip.on{background:#0369a1;border-color:#0369a1;color:#fff}
@media (max-width:640px){.tt-st{grid-template-columns:repeat(3,1fr)}}
`;

function PeriodFollowPage({ by = "الإدارة", canEdit = true }) {
  const [tt, setTt] = useState(null);
  const [cfg, setCfg] = useState({ times: TT_DEF_TIMES, work: ["06:30", "13:30"] }); const [unlock, setUnlock] = useState(false);
  const [tab, setTab] = useState("day");
  const [view, setView] = useState("cls");
  const [dateK, setDateK] = useState(maKey(new Date()));
  const [log, setLog] = useState({});
  const [cell, setCell] = useState(null);   // {d,p,ck}
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [now, setNow] = useState(new Date());
  const [absT, setAbsT] = useState(null);
  const [ed, setEd] = useState(null);       // نسخة التحرير للجدول
  const [edSel, setEdSel] = useState(null); const [edMode, setEdMode] = useState("edit"); const [edDay, setEdDay] = useState(0); const [edCell, setEdCell] = useState(null);
  const [cfgEd, setCfgEd] = useState(null); const [mv, setMv] = useState(null);
  const fileRef = useRef(null);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  // ── تقرير المعلمين لفترة
  const [rp, setRp] = useState({ kind: "week", data: null, loading: false, t: "" });
  const runRep = async () => {
    setRp(p => ({ ...p, loading: true })); const all = await maGet(TT_LOG); const t0 = new Date(); let f = maKey(t0);
    if (rp.kind === "week") { const s = new Date(t0); s.setDate(t0.getDate() - t0.getDay()); f = maKey(s); } else if (rp.kind === "month") { const s = new Date(t0); s.setDate(t0.getDate() - 29); f = maKey(s); } else if (rp.kind === "year") { const y = t0.getMonth() >= 7 ? t0.getFullYear() : t0.getFullYear() - 1; f = `${y}-08-01`; }
    const rows = []; Object.entries(all && typeof all === "object" ? all : {}).forEach(([dk, day]) => { if (dk < f || dk > maKey(t0)) return; Object.entries(day || {}).forEach(([k, v]) => { if (v) { const [d, p, ck] = k.split("_"); rows.push({ dk, d: +d, p: +p, ck, ...v }); } }); });
    setRp(p => ({ ...p, loading: false, data: rows, f, to: maKey(t0) }));
  };
  useEffect(() => { if (tab === "rep") runRep(); }, [tab, rp.kind]);
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  useEffect(() => { (async () => { const [a, c] = await Promise.all([maGet(TT_NODE).then(ttFresh), maGet(TT_CFG)]); setTt(a && a.C ? a : false); if (c && Array.isArray(c.times)) setCfg({ times: c.times, work: Array.isArray(c.work) ? c.work : ["06:30", "13:30"] }); })(); }, []);
  useEffect(() => { (async () => { const l = await maGet(`${TT_LOG}/${dateK}`); setLog(l && typeof l === "object" ? l : {}); })(); }, [dateK]);
  const D = maDate(dateK); const isToday = dateK === maKey(new Date());
  if (tt === null) return <div className="p-10 text-center font-bold text-gray-400">جاري التحميل…</div>;

  // ── لا يوجد جدول بعد
  const importFile = async (e) => {
    const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; setBusy(true);
    try { const XLSX = await loadXLSX(); const wb = XLSX.read(await f.arrayBuffer()); const x = ttParseWorkbook(XLSX, wb); setEd({ ...x, src: f.name }); setTab("tt"); toast(`✅ قُرئ الجدول: ${maAr(Object.keys(x.C).length)} فصل • ${maAr(x.T.length)} معلم • ${maAr(x.D.length)} أيام × ${maAr(x.P)} حصص — راجعه ثم احفظ`); }
    catch (err) { alert("تعذّر قراءة الجدول: " + (err?.message || err)); }
    setBusy(false);
  };
  const saveTT = async (x) => { setBusy(true); const v = { ...x, at: Date.now(), by }; const ok = await maPut(TT_NODE, v); setBusy(false); if (!ok) { alert("⚠️ تعذّر حفظ الجدول"); return false; } setTt(v); setEd(null); toast("💾 تم حفظ الجدول"); return true; };
  if (!tt && !ed) return (
    <div className="ma px-3 md:px-6 py-6" dir="rtl"><style>{MA_CSS + TT_CSS}</style>
      <div className="ma-card p-8 text-center" style={{ maxWidth: 640, margin: "0 auto" }}>
        <div style={{ fontSize: 54 }}>🗓️</div><div style={{ fontSize: 20, fontWeight: 900 }}>متابعة الحصص اليومية</div>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: "#64748b", margin: "8px 0 18px" }}>ارفع ملف الجدول المدرسي (تصدير aSc بصيغة Excel) — يُقرأ الفصول والمعلمون والمواد وحصص الاحتياط تلقائياً</div>
        <input ref={fileRef} type="file" accept=".xlsx,.xls" hidden onChange={importFile} />
        <div className="flex gap-2 justify-center flex-wrap">
          <button className="ma-btn grn" style={{ padding: "12px 20px" }} disabled={busy} onClick={() => fileRef.current?.click()}>{busy ? "⏳" : "📥 رفع ملف الجدول"}</button>
          {typeof TT_SAMPLE !== "undefined" && <button className="ma-btn pri" style={{ padding: "12px 20px" }} disabled={busy} onClick={() => { setEd({ ...TT_SAMPLE, src: "ورقة1.xlsx" }); setTab("tt"); }}>⚡ استخدام الجدول المرفق (ورقة1)</button>}
        </div>
      </div>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>);

  const T = ed || tt;
  const cks = Object.keys(T.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const di = ttDayIdx(T, D);
  const times = ttTimesOn(maKey(D), cfg.times.slice(0, T.P), T.P);
  const work = cfg.work || ["06:30", "13:30"];
  const nowM = now.getHours() * 60 + now.getMinutes();
  const workOpen = isToday && di >= 0 && nowM >= mlToMin(work[0]) && nowM <= mlToMin(work[1]);
  const canRec = workOpen || unlock;
  const roMsg = di < 0 ? "لا يوجد دوام في هذا اليوم" : !isToday ? "الرصد متاح لليوم الحالي فقط أثناء الدوام الرسمي — هذا عرض للاطلاع" : `الرصد متاح وقت الدوام الرسمي فقط (${mlFmtT(work[0])} – ${mlFmtT(work[1])}) — هذا عرض للاطلاع`;
  const curP = (() => { if (!isToday) return -1; const m = now.getHours() * 60 + now.getMinutes(); return times.findIndex(([a, b]) => { const x = mlToMin(a), y = mlToMin(b); return m >= x && m < y; }); })();
  const sc = si => TT_SUBC[si % TT_SUBC.length] || "#64748b";
  const subName = si => si >= 0 ? T.S[si] : "—";
  const resOf = (d, p) => maArr(T.R && T.R[T.D[d]] && T.R[T.D[d]][p]);
  const freeOf = (d, p) => { const busyT = new Set(cks.map(ck => T.C[ck][d][p][1])); const res = new Set(resOf(d, p)); return T.T.map((_, i) => i).filter(i => !busyT.has(i) && !res.has(i)); };
  const lg = (d, p, ck) => log[ttK(d, p, ck)];
  const putLog = async (d, p, ck, v) => {
    const k = ttK(d, p, ck); const rec = v ? { ...v, ...ttStamp(log[k], times, p, isToday), by, at: Date.now() } : null;
    setLog(o => { const n = { ...o }; if (rec) n[k] = rec; else delete n[k]; return n; });
    const ok = rec ? await maPut(`${TT_LOG}/${dateK}/${k}`, rec) : (await fetch(`${FIREBASE_URL}/school/${TT_LOG}/${dateK}/${k}.json`, { method: "DELETE" }).then(() => true).catch(() => false));
    if (!ok) toast("⚠️ تعذّر الحفظ — تحقق من الاتصال");
    return ok;
  };
  const logFix = log;
  const L = (d, p, ck) => logFix[ttK(d, p, ck)];
  // عدد حصص الاحتياط لكل معلم هذا الأسبوع (من السجل المحمّل لليوم فقط + تخزين أسبوعي خفيف)
  const subCount = {}; Object.values(logFix).forEach(v => { if (v && v.st === "sub" && v.sub != null) subCount[v.sub] = (subCount[v.sub] || 0) + 1; });

  // ── إحصاء اليوم
  const dayCells = di >= 0 ? cks.flatMap(ck => T.C[ck][di].map((c, p) => ({ ck, p, c }))).filter(x => x.c[0] >= 0) : [];
  const cnt = st => dayCells.filter(x => (L(di, x.p, x.ck) || {}).st === st).length;
  const recN = dayCells.filter(x => L(di, x.p, x.ck)).length;
  const allOk = async (p) => { if (!window.confirm(`تسجيل «حضر» لكل حصص ${TT_ORD[p]} غير المرصودة؟`)) return; setBusy(true); for (const ck of cks) { if (T.C[ck][di][p][0] >= 0 && !L(di, p, ck)) await putLog(di, p, ck, { st: "ok" }); } setBusy(false); toast(`✅ الحصة ${TT_ORD[p]}: حضر الجميع`); };
  const markAbsentTeacher = async (ti) => {
    setBusy(true); let n = 0;
    for (const ck of cks) for (let p = 0; p < T.P; p++) if (T.C[ck][di][p][1] === ti && !L(di, p, ck)) { await putLog(di, p, ck, { st: "absent", note: "غياب المعلم" }); n++; }
    setBusy(false); setAbsT(null); toast(`❌ سُجّل غياب ${ttClean(T.T[ti])} — ${maAr(n)} حصة تحتاج احتياطاً`);
  };

  // ── خانة في الشبكة اليومية
  const Cell = ({ d, p, ck, teacherView, ti: tiV }) => {
    let si, ti, cK = ck;
    if (teacherView) { cK = cks.find(k => T.C[k][d][p][1] === tiV); if (!cK) { const isRes = resOf(d, p).includes(tiV); const subHere = Object.entries(logFix).find(([k, v]) => v && v.st === "sub" && v.sub === tiV && +k.split("_")[0] === d && +k.split("_")[1] === p); if (subHere) { const ck2 = subHere[0].split("_")[2]; return <div className="tt-c" style={{ "--sc": "#1d4ed8", background: "#dbeafe" }} onClick={() => setCell({ d, p, ck: ck2 })}><small>🔄 احتياط</small><b>{maClassName(ck2)}</b></div>; } return isRes ? <div className="tt-c" style={{ "--sc": "#94a3b8", background: "repeating-linear-gradient(45deg,#f8fafc,#f8fafc 6px,#eef2f7 6px,#eef2f7 12px)", cursor: "default" }}><small>🛡️ مناوبة احتياط</small></div> : <div style={{ minHeight: 58 }} />; } }
    [si, ti] = T.C[cK][d][p]; if (si < 0) return <div style={{ minHeight: 58 }} />;
    const v = L(d, p, cK); const s = v && ttStOf(v.st);
    return (
      <button type="button" className={`tt-c ${p === curP ? "now" : ""}`} style={{ "--sc": sc(si), background: s ? s.bg : "#f8fafc", borderColor: s ? s.c + "55" : "transparent" }} onClick={() => setCell({ d, p, ck: cK })}>
        {v && (maArr(v.notes).length || v.note) ? <span className="nt">📝</span> : null}
        <small style={{ color: sc(si) }}>{subName(si)}</small>
        <b>{teacherView ? maClassName(cK) : ttShort(T, ti)}</b>
        {s && <span className="st" style={{ background: "#fff", color: s.c }}>{s.ic} {v.st === "late" ? maAr(v.mins) + "د" : v.st === "sub" ? ttShort(T, v.sub) : v.st === "early" ? "-" + maAr(v.out) + "د" : s.l}</span>}
      </button>);
  };

  // ── الطباعة
  const pcss = `@page{size:A4 landscape;margin:7mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Cairo,Tahoma,sans-serif;color:#0f172a}
.pg{page-break-after:always;border:2px solid #0369a1;border-radius:14px;padding:10px 12px;position:relative}.pg:last-child{page-break-after:auto}
.pg::before{content:"";position:absolute;inset:0 0 auto 0;height:5px;border-radius:12px 12px 0 0;background:linear-gradient(90deg,#0c4a6e,#0891b2,#fbbf24)}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-size:11px;line-height:1.7;padding:6px 0 8px;border-bottom:2px solid #bae6fd}.hd .l{text-align:left}.lg{width:56px;height:56px}
.tt{text-align:center;margin:8px 0}.tt span{display:inline-block;background:linear-gradient(135deg,#0369a1,#0c4a6e);color:#fff;font-weight:900;font-size:15px;padding:6px 22px;border-radius:999px}
.kp{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:6px 0 8px}.kp div{border-radius:10px;padding:5px;text-align:center;font-size:10px;font-weight:800;color:#475569;border:1.5px solid #e2e8f0}.kp b{display:block;font-size:17px}
table.g{width:100%;border-collapse:collapse;font-size:9.5px;table-layout:fixed}table.g th{background:#0f172a;color:#fff;padding:4px;font-weight:900}table.g td{border:1px solid #e2e8f0;padding:3px;text-align:center;height:34px;vertical-align:middle}table.g td.rh{font-weight:900;background:#f8fafc;width:78px}
.c b{display:block;font-size:9.5px}.c i{font-style:normal;display:block;font-size:8.5px;font-weight:900}
table.n{width:100%;border-collapse:collapse;font-size:10.5px;margin-top:8px}table.n th{background:#0369a1;color:#fff;padding:4px}table.n td{border-bottom:1px solid #e2e8f0;padding:4px;text-align:center}.r{text-align:right}
.sg{display:flex;justify-content:space-around;margin-top:12px;font-weight:800;font-size:11.5px;text-align:center}.sg span{display:block;margin-top:10px;color:#94a3b8}.sg .pn{display:block;margin-top:3px;color:#0369a1}`;
  const hdr = (title, sub) => `<div class="hd"><div><b>المملكة العربية السعودية</b><br>وزارة التعليم<br>${SP.region}<br><b>${SP.name}</b></div><div><img src="${SCHOOL_LOGO}" class="lg"></div><div class="l">${sub}</div></div><div class="tt"><span>${title}</span></div>`;
  const sig = `<div class="sg"><div>مسجّل المتابعة<br><b class="pn">${ptEsc(by)}</b><span>............</span></div><div>وكيل الشؤون التعليمية<br><span>............</span></div><div>مدير المدرسة<br><b class="pn">${SP.principalShort}</b><span>............</span></div></div>`;
  const openP = (body, t) => printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${t}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet"><style>${pcss}</style></head><body>${body}<script>setTimeout(()=>print(),800)</script></body></html>`);
  const printDay = () => {
    if (di < 0) { alert("لا يوجد دوام في هذا اليوم حسب الجدول"); return; }
    const head = `<tr><th>الفصل</th>${times.map((t, p) => `<th>${TT_ORD[p]}<br><small>${mlFmtT(t[0])}</small></th>`).join("")}</tr>`;
    const body = cks.map(ck => `<tr><td class="rh">${maClassName(ck)}</td>${T.C[ck][di].map(([si, ti], p) => { if (si < 0) return "<td></td>"; const v = L(di, p, ck); const s = v && ttStOf(v.st); return `<td class="c" style="background:${s ? s.bg : "#fff"};border-top:3px solid ${sc(si)}"><i style="color:${sc(si)}">${ptEsc(subName(si))}</i><b>${ptEsc(ttShort(T, ti))}</b>${s ? `<i style="color:${s.c}">${s.ic} ${v.st === "late" ? maAr(v.mins) + " د" : v.st === "sub" ? ptEsc(ttShort(T, v.sub)) : v.st === "early" ? "-" + maAr(v.out) + " د" : s.l}${maArr(v.notes).length || v.note ? " 📝" : ""}</i>` : ""}</td>`; }).join("")}</tr>`).join("");
    const notes = Object.entries(logFix).filter(([, v]) => v && (v.st !== "ok" || maArr(v.notes).length || v.note)).map(([k, v]) => { const [d, p, ck] = k.split("_"); return { d: +d, p: +p, ck, v }; }).sort((a, b) => a.p - b.p || a.ck.localeCompare(b.ck));
    openP(`<section class="pg">${hdr("سجل متابعة الحصص اليومية", `${maDay(D)}<br>${maHijri(D)}<br>${maGreg(D)}`)}
      <div class="kp">${[["ok", "حضر"], ["late", "تأخر"], ["sub", "احتياط"], ["early", "خروج مبكر"], ["absent", "لم يدخل"]].map(([k, l]) => `<div style="background:${TT_ST[k].bg};border-color:${TT_ST[k].c}55"><b style="color:${TT_ST[k].c}">${maAr(cnt(k))}</b>${TT_ST[k].ic} ${l}</div>`).join("")}<div><b>${maAr(recN)} من ${maAr(dayCells.length)}</b>حصص مرصودة</div></div>
      <table class="g"><thead>${head}</thead><tbody>${body}</tbody></table>${sig}</section>
      ${notes.length ? `<section class="pg">${hdr("أبرز الملاحظات والحالات", `${maDay(D)}<br>${maHijri(D)}`)}<table class="n"><thead><tr><th>م</th><th>الحصة</th><th>الفصل</th><th>المادة</th><th>المعلم</th><th>الحالة</th><th class="r">الملاحظات</th></tr></thead><tbody>${notes.map((x, i) => { const [si, ti] = T.C[x.ck][x.d][x.p]; const s = ttStOf(x.v.st); return `<tr><td>${maAr(i + 1)}</td><td>${TT_ORD[x.p]}</td><td>${maClassName(x.ck)}</td><td>${ptEsc(subName(si))}</td><td>${ptEsc(ttClean(T.T[ti]))}</td><td style="color:${s.c};font-weight:900">${s.ic} ${s.l}${x.v.st === "late" ? " " + maAr(x.v.mins) + " د" : x.v.st === "sub" ? " — " + ptEsc(ttClean(T.T[x.v.sub])) : x.v.st === "early" ? " " + maAr(x.v.out) + " د" : ""}</td><td class="r">${ptEsc(maArr(x.v.notes).join("، "))}${x.v.note ? " — " + ptEsc(x.v.note) : ""}</td></tr>`; }).join("")}</tbody></table>${sig}</section>` : ""}`, "متابعة الحصص");
  };

  const tStats = (() => { const o = T.T.map((n, i) => ({ i, n, ok: 0, late: 0, lm: 0, absent: 0, early: 0, em: 0, cov: 0, notes: [] })); (rp.data || []).forEach(r => { const x = o[r.ti]; if (x) { if (r.st === "ok") x.ok++; if (r.st === "late") { x.late++; x.lm += +r.mins || 0; } if (r.st === "absent") x.absent++; if (r.st === "early") { x.early++; x.em += +r.out || 0; } if (r.st === "sub") x.absent++; maArr(r.notes).forEach(n => x.notes.push(n)); } if (r.st === "sub" && o[r.sub]) o[r.sub].cov++; }); return o; })();
  const printRep = () => {
    const kl = { day: "اليوم", week: "الأسبوع", month: "آخر ٣٠ يوماً", year: "العام الدراسي" }[rp.kind];
    const rows = tStats.filter(x => x.ok + x.late + x.absent + x.early + x.cov || (rp.t !== "" && x.i === +rp.t)).filter(x => rp.t === "" || x.i === +rp.t);
    openP(`<section class="pg">${hdr(`تقرير متابعة حصص المعلمين — ${kl}`, `من ${maHijri(maDate(rp.f))}<br>إلى ${maHijri(maDate(rp.to))}`)}
      <table class="n"><thead><tr><th>م</th><th class="r">المعلم</th><th>✅ حضر</th><th>⏰ تأخر (مرات/دقائق)</th><th>🚪 خروج مبكر</th><th>❌ لم يدخل / غطاه احتياط</th><th>🔄 غطّى احتياطاً</th><th class="r">أبرز الملاحظات</th></tr></thead><tbody>${rows.map((x, k) => { const nc = {}; x.notes.forEach(n => nc[n] = (nc[n] || 0) + 1); return `<tr><td>${maAr(k + 1)}</td><td class="r"><b>${ptEsc(ttClean(x.n))}</b></td><td>${maAr(x.ok)}</td><td style="color:#c2410c;font-weight:900">${maAr(x.late)} / ${maAr(x.lm)} د</td><td style="color:#7c3aed;font-weight:900">${maAr(x.early)} / ${maAr(x.em)} د</td><td style="color:#b91c1c;font-weight:900">${maAr(x.absent)}</td><td style="color:#1d4ed8;font-weight:900">${maAr(x.cov)}</td><td class="r">${Object.entries(nc).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n, c]) => `${n} (${maAr(c)})`).join("، ")}</td></tr>`; }).join("") || `<tr><td colspan="8">لا توجد بيانات</td></tr>`}</tbody></table>${sig}</section>`, "تقرير المعلمين");
  };

  // ── تحرير الجدول
  const E = ed || tt;
  const conflicts = (() => { const s = new Set(); if (!ed) return s; E.D.forEach((_, d) => { for (let p = 0; p < E.P; p++) { const seen = {}; Object.keys(E.C).forEach(ck => { const t = E.C[ck][d][p][1]; if (t >= 0) { if (seen[t]) { s.add(ttK(d, p, ck)); s.add(ttK(d, p, seen[t])); } else seen[t] = ck; } }); } }); return s; })();
  const setEC = (ck, d, p, v) => setEd(x => { const C = { ...x.C, [ck]: x.C[ck].map((row, i) => i === d ? row.map((c, j) => j === p ? v : c) : row) }; return { ...x, C }; });
  const onEdClick = (ck, d, p) => {
    if (edMode === "swap") {
      if (!edSel) { setEdSel({ ck, d, p }); return; }
      const a = edSel; if (a.ck === ck && a.d === d && a.p === p) { setEdSel(null); return; }
      const va = E.C[a.ck][a.d][a.p], vb = E.C[ck][d][p];
      setEd(x => { const C = JSON.parse(JSON.stringify(x.C)); C[a.ck][a.d][a.p] = vb; C[ck][d][p] = va; return { ...x, C }; }); setEdSel(null); toast("🔁 تم تبديل الحصتين — راجع التعارضات ثم احفظ");
    } else setEdCell({ ck, d, p });
  };
  const transfer = () => {
    const { from, to, ck } = mv; if (from === "" || to === "" || from === to) { alert("اختر المعلمين"); return; }
    let n = 0; setEd(x => { const C = JSON.parse(JSON.stringify(x.C)); Object.keys(C).forEach(k => { if (ck && k !== ck) return; C[k].forEach(row => row.forEach(c => { if (c[1] === +from) { c[1] = +to; n++; } })); }); return { ...x, C }; });
    setMv(null); setTimeout(() => toast(`✅ نُقلت الحصص إلى ${ttClean(E.T[+to])} — راجع التعارضات ثم احفظ`), 50);
  };

  const hasDay = di >= 0;
  return (
    <div className="ma px-3 md:px-6 py-4" dir="rtl">
      <style>{MA_CSS + (typeof PT_CSS !== "undefined" ? PT_CSS : "") + TT_CSS}</style>
      <div className="grid gap-4" style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div className="tt-hero">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, opacity: .85 }}>{SP.name}</div>
              <div style={{ fontSize: 24, fontWeight: 900 }}>🗓️ متابعة الحصص اليومية</div>
              <div style={{ fontSize: 14, fontWeight: 800 }}>{maDay(D)} • {maHijri(D)} • {maGreg(D)}</div>
              <div className="flex gap-2 flex-wrap mt-2">{isToday ? <TtClock times={times} /> : null}</div>
            </div>
            <div className="flex gap-2 flex-wrap items-center">
              <input type="date" className="ma-inp" style={{ width: 170, height: 38, color: "#0f172a", background: "#fff", fontWeight: 800 }} value={dateK} onChange={e => e.target.value && setDateK(e.target.value)} />
              {!isToday && <button className="ma-btn" onClick={() => setDateK(maKey(new Date()))}>اليوم</button>}
              {canEdit && <button className="ma-btn" onClick={() => setCfgEd({ times: times.map(x => [...x]), work: [...work] })}>⚙️ أوقات الحصص والدوام</button>}
            </div>
          </div>
        </div>
        {cfgEd && <div className="ma-card p-4"><b>⚙️ أوقات الدوام والحصص</b><div className="flex gap-2 items-center flex-wrap mt-2" style={{ fontSize: 12.5, fontWeight: 900, background: "#f0f9ff", border: "1px solid #bae6fd", borderRadius: 14, padding: "8px 12px" }}>🏫 الدوام الرسمي (وقت الرصد) من<input type="time" className="ma-inp" style={{ height: 34, width: 130 }} value={cfgEd.work[0]} onChange={e => setCfgEd({ ...cfgEd, work: [e.target.value, cfgEd.work[1]] })} />إلى<input type="time" className="ma-inp" style={{ height: 34, width: 130 }} value={cfgEd.work[1]} onChange={e => setCfgEd({ ...cfgEd, work: [cfgEd.work[0], e.target.value] })} /></div><div className="grid gap-2 mt-2" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))" }}>{cfgEd.times.map((t, p) => <div key={p} className="flex gap-1 items-center" style={{ fontSize: 12.5, fontWeight: 800 }}><span style={{ width: 70 }}>{TT_ORD[p]}</span><input type="time" className="ma-inp" style={{ height: 34 }} value={t[0]} onChange={e => setCfgEd({ ...cfgEd, times: cfgEd.times.map((x, i) => i === p ? [e.target.value, x[1]] : x) })} /><input type="time" className="ma-inp" style={{ height: 34 }} value={t[1]} onChange={e => setCfgEd({ ...cfgEd, times: cfgEd.times.map((x, i) => i === p ? [x[0], e.target.value] : x) })} /></div>)}</div><div className="flex gap-2 mt-3"><button className="ma-btn pri" onClick={async () => { await maPut(TT_CFG, { times: cfgEd.times, work: cfgEd.work }); setCfg({ times: cfgEd.times, work: cfgEd.work }); setCfgEd(null); toast("✅ تم حفظ الأوقات"); }}>💾 حفظ</button><button className="ma-btn" onClick={() => setCfgEd(null)}>إلغاء</button></div></div>}

        <div className="ma-tabs">{[["day", "📋 المتابعة اليومية"], ["tt", `🗓️ الجدول الدراسي${ed ? " ✏️" : ""}`], ["rep", "📊 تقارير المعلمين"]].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

        {tab === "day" && (ed ? <div className="ma-card p-4" style={{ fontWeight: 800, color: "#b45309" }}>✏️ لديك تعديلات على الجدول غير محفوظة — احفظها من تبويب «الجدول الدراسي» أولاً</div> : !hasDay ? <div className="ma-card p-8 text-center" style={{ fontWeight: 900, color: "#64748b" }}>🌙 لا يوجد دوام يوم {maDay(D)} حسب الجدول</div> : <>
          <div className="flex items-center gap-2 flex-wrap" style={{ padding: "10px 14px", borderRadius: 16, fontWeight: 900, fontSize: 13.5, background: canRec ? "#ecfdf5" : "#fff7ed", border: `1.5px solid ${canRec ? "#6ee7b7" : "#fdba74"}`, color: canRec ? "#047857" : "#9a3412" }}>
            <span style={{ flex: 1 }}>{workOpen ? `🟢 الرصد مفتوح — وقت الدوام الرسمي (${mlFmtT(work[0])} – ${mlFmtT(work[1])})` : unlock ? "🔓 الرصد مفتوح استثنائياً خارج الدوام (للتصحيح)" : `🔒 ${roMsg} • اضغط على أي حصة لمعرفة تفاصيلها`}</span>
            {canEdit && !workOpen && di >= 0 && <button className="ma-btn" style={{ padding: "5px 12px", fontSize: 12 }} onClick={() => { if (unlock) setUnlock(false); else if (window.confirm("فتح الرصد خارج وقت الدوام لتصحيح السجل؟")) setUnlock(true); }}>{unlock ? "🔒 إغلاق" : "🔓 فتح للتصحيح"}</button>}
          </div>
          <div className="pt-kpis">
            {[["ok", "حضر"], ["late", "تأخر"], ["sub", "احتياط"], ["early", "خروج مبكر"], ["absent", "لم يدخل"]].map(([k, l]) => <div key={k} className="pt-kpi" style={{ "--c": TT_ST[k].c, background: TT_ST[k].bg, cursor: "default" }}><b>{maAr(cnt(k))}</b><small>{TT_ST[k].ic} {l}</small></div>)}
            <div className="pt-kpi" style={{ "--c": "#0369a1", cursor: "default" }}><b>{maAr(recN)} من {maAr(dayCells.length)}</b><small>حصص مرصودة</small></div>
          </div>
          <div className="flex gap-2 flex-wrap items-center">
            <div className="ma-tabs" style={{ padding: 4 }}>{[["cls", "🚪 حسب الفصول"], ["tch", "👤 حسب المعلمين"]].map(([k, l]) => <button key={k} style={{ whiteSpace: "nowrap" }} className={`ma-tab ${view === k ? "on" : ""}`} onClick={() => setView(k)}>{l}</button>)}</div>
            {canRec && <button className="ma-btn" style={{ color: "#b91c1c" }} onClick={() => setAbsT("")}>🚫 معلم غائب اليوم</button>}
            <button className="ma-btn gold" onClick={printDay}>🖨 طباعة سجل اليوم</button>
            <div className="tt-legend" style={{ marginRight: "auto" }}>{Object.values(TT_ST).map(s => <span key={s.l} style={{ background: s.bg, color: s.c }}>{s.ic} {s.l}</span>)}<span style={{ background: "#f1f5f9", color: "#64748b" }}>⚪ لم تُرصد</span></div>
          </div>
          <div className="tt-wrap"><table className="tt-g"><thead><tr><th style={{ right: 0, zIndex: 3 }}>{view === "cls" ? "الفصل" : "المعلم"}</th>{times.map((t, p) => <th key={p} className={p === curP ? "now" : ""}>{TT_ORD[p]}<small>{mlFmtT(t[0])} – {mlFmtT(t[1])}</small>{view === "cls" && canRec && <button type="button" onClick={() => allOk(p)} disabled={busy} style={{ marginTop: 3, background: "rgba(255,255,255,.15)", color: "#fff", border: "1px solid rgba(255,255,255,.3)", borderRadius: 999, fontSize: 10, fontWeight: 800, fontFamily: "inherit", padding: "1px 8px", cursor: "pointer" }}>✅ الكل حضر</button>}</th>)}</tr></thead>
            <tbody>{view === "cls" ? cks.map(ck => <tr key={ck}><td className="rh" style={{ color: MA_LV[+ck[0] - 1]?.c }}>{maClassName(ck)}</td>{times.map((_, p) => <td key={p}><Cell d={di} p={p} ck={ck} /></td>)}</tr>)
              : T.T.map((n, ti) => <tr key={ti}><td className="rh">{ttClean(n)}</td>{times.map((_, p) => <td key={p}><Cell d={di} p={p} teacherView ti={ti} /></td>)}</tr>)}</tbody></table></div>
        </>)}

        {tab === "tt" && <div className="grid gap-3">
          <div className="ma-card p-3 flex gap-2 flex-wrap items-center">
            <input ref={fileRef} type="file" accept=".xlsx,.xls" hidden onChange={importFile} />
            {!ed ? <>
              {canEdit && <button className="ma-btn gold" onClick={() => setEd(JSON.parse(JSON.stringify(tt)))}>✏️ تعديل الجدول (نقل الحصص)</button>}
              {canEdit && <button className="ma-btn grn" onClick={() => fileRef.current?.click()}>📥 استيراد جدول جديد</button>}
              <span style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>{tt.src ? `المصدر: ${tt.src}` : ""}{tt.at ? ` • آخر حفظ ${ptWhen(tt.at)}` : ""}</span>
            </> : <>
              <div className="ma-tabs" style={{ padding: 4 }}>{[["edit", "✏️ تعديل خانة"], ["swap", "🔁 تبديل حصتين"]].map(([k, l]) => <button key={k} className={`ma-tab ${edMode === k ? "on" : ""}`} onClick={() => { setEdMode(k); setEdSel(null); }}>{l}</button>)}</div>
              <button className="ma-btn" onClick={() => setMv({ from: "", to: "", ck: "" })}>👥 نقل حصص معلم لآخر</button>
              <span style={{ fontWeight: 900, fontSize: 12.5, color: conflicts.size ? "#dc2626" : "#15803d" }}>{conflicts.size ? `⚠️ ${maAr(conflicts.size / 2 | 0 || 1)} تعارض (معلم في فصلين بنفس الحصة)` : "✓ لا توجد تعارضات"}</span>
              <div style={{ marginRight: "auto" }} className="flex gap-2"><button className="ma-btn" onClick={() => { if (!tt || window.confirm("إلغاء التعديلات؟")) { setEd(null); if (!tt) setTab("day"); } }}>إلغاء</button><button className="ma-btn pri" disabled={busy} onClick={() => { if (conflicts.size && !window.confirm("يوجد تعارض في الجدول — حفظ رغم ذلك؟")) return; saveTT(ed); }}>💾 حفظ الجدول</button></div>
            </>}
          </div>
          {edMode === "swap" && ed && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#b45309" }}>🔁 اضغط الحصة الأولى ثم الحصة الثانية لتبديلهما (في نفس الفصل أو بين فصلين)</div>}
          <div className="flex gap-1 flex-wrap">{E.D.map((d, i) => <button key={d} className={`tt-chip ${edDay === i ? "on" : ""}`} onClick={() => setEdDay(i)}>{d}</button>)}</div>
          <div className="tt-wrap"><table className="tt-g"><thead><tr><th>الفصل</th>{Array.from({ length: E.P }, (_, p) => <th key={p}>{TT_ORD[p]}</th>)}</tr></thead>
            <tbody>{Object.keys(E.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).map(ck => <tr key={ck}><td className="rh" style={{ color: MA_LV[+ck[0] - 1]?.c }}>{maClassName(ck)}</td>{E.C[ck][edDay].map(([si, ti], p) => <td key={p}><button type="button" className={`tt-c ${conflicts.has(ttK(edDay, p, ck)) ? "cf" : ""} ${edSel && edSel.ck === ck && edSel.d === edDay && edSel.p === p ? "sel" : ""}`} style={{ "--sc": si >= 0 ? sc(si) : "#e2e8f0", cursor: ed ? "pointer" : "default" }} onClick={() => ed && onEdClick(ck, edDay, p)}><small style={{ color: si >= 0 ? sc(si) : "#94a3b8" }}>{si >= 0 ? E.S[si] : "فراغ"}</small><b>{ttShort(E, ti)}</b></button></td>)}</tr>)}
              {E.R && <tr><td className="rh" style={{ color: "#64748b" }}>🛡️ الاحتياط</td>{Array.from({ length: E.P }, (_, p) => <td key={p} style={{ fontSize: 10.5, fontWeight: 800, color: "#64748b", lineHeight: 1.6 }}>{maArr(E.R[E.D[edDay]] && E.R[E.D[edDay]][p]).map(i => ttShort(E, i)).join("، ")}</td>)}</tr>}
            </tbody></table></div>
        </div>}

        {tab === "rep" && <div className="grid gap-3">
          <div className="ma-card p-3 flex gap-2 flex-wrap items-center">
            <div className="ma-tabs" style={{ padding: 4 }}>{[["day", "اليوم"], ["week", "الأسبوع"], ["month", "الشهر"], ["year", "العام"]].map(([k, l]) => <button key={k} className={`ma-tab ${rp.kind === k ? "on" : ""}`} onClick={() => setRp({ ...rp, kind: k })}>{l}</button>)}</div>
            <select className="ma-inp" style={{ width: 220 }} value={rp.t} onChange={e => setRp({ ...rp, t: e.target.value })}><option value="">جميع المعلمين</option>{T.T.map((n, i) => <option key={i} value={i}>{ttClean(n)}</option>)}</select>
            <button className="ma-btn gold" style={{ marginRight: "auto" }} disabled={!rp.data} onClick={printRep}>🖨 طباعة التقرير</button>
          </div>
          {rp.loading || !rp.data ? <div className="p-8 text-center font-bold text-gray-400">جاري التحميل…</div> : <div className="ma-card p-3" style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 720 }}><thead><tr style={{ background: "#0f172a", color: "#fff" }}>{["المعلم", "✅ حضر", "⏰ تأخر", "🚪 خروج مبكر", "❌ لم يدخل", "🔄 غطّى احتياطاً", "أبرز الملاحظات"].map(h => <th key={h} style={{ padding: 8, fontWeight: 900 }}>{h}</th>)}</tr></thead>
              <tbody>{tStats.filter(x => rp.t === "" ? x.ok + x.late + x.absent + x.early + x.cov : x.i === +rp.t).map(x => { const nc = {}; x.notes.forEach(n => nc[n] = (nc[n] || 0) + 1); return <tr key={x.i} style={{ borderBottom: "1px solid #f1f5f9" }}><td style={{ padding: 8, fontWeight: 900 }}>{ttClean(x.n)}</td><td style={{ textAlign: "center", color: "#15803d", fontWeight: 900 }}>{maAr(x.ok)}</td><td style={{ textAlign: "center", color: "#c2410c", fontWeight: 900 }}>{maAr(x.late)}{x.lm ? ` (${maAr(x.lm)} د)` : ""}</td><td style={{ textAlign: "center", color: "#7c3aed", fontWeight: 900 }}>{maAr(x.early)}</td><td style={{ textAlign: "center", color: "#b91c1c", fontWeight: 900 }}>{maAr(x.absent)}</td><td style={{ textAlign: "center", color: "#1d4ed8", fontWeight: 900 }}>{maAr(x.cov)}</td><td style={{ fontSize: 12, color: "#475569", fontWeight: 700 }}>{Object.entries(nc).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n, c]) => `${n} (${maAr(c)})`).join("، ")}</td></tr>; })}</tbody></table>
            {!rp.data.length && <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا توجد متابعات مسجّلة في هذه الفترة</div>}
          </div>}
        </div>}
      </div>

      {cell && <TtCellModal T={T} cell={cell} cur={L(cell.d, cell.p, cell.ck) || {}} times={times} res={resOf(cell.d, cell.p)} fr={freeOf(cell.d, cell.p)} subCount={subCount} busy={busy} setBusy={setBusy} putLog={putLog} setCell={setCell} toast={toast} sc={sc} subName={subName} ro={!canRec} roMsg={roMsg} />}
      {absT !== null && <div style={{ position: "fixed", inset: 0, zIndex: 600, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => setAbsT(null)}>
        <div className="ma-card" style={{ width: "min(460px,100%)", padding: 20 }} onClick={e => e.stopPropagation()}>
          <b style={{ fontSize: 16 }}>🚫 تسجيل غياب معلم اليوم</b>
          <div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, margin: "4px 0 10px" }}>تُسجَّل كل حصصه «لم يدخل» ثم تختار الاحتياط لكل حصة بالضغط عليها</div>
          <select className="ma-inp" value={absT} onChange={e => setAbsT(e.target.value)}><option value="">— اختر المعلم —</option>{T.T.map((n, i) => { const k = cks.filter(ck => T.C[ck][di] && T.C[ck][di].some(c => c[1] === i)).length; return <option key={i} value={i}>{ttClean(n)} ({maAr(T.C && cks.reduce((a, ck) => a + (T.C[ck][di] || []).filter(c => c[1] === i).length, 0))} حصص)</option>; })}</select>
          <div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setAbsT(null)}>إلغاء</button><button className="ma-btn" style={{ background: "#dc2626", color: "#fff", border: "none" }} disabled={absT === "" || busy} onClick={() => markAbsentTeacher(+absT)}>تسجيل الغياب</button></div>
        </div>
      </div>}
      {edCell && ed && (() => { const { ck, d, p } = edCell; const [si, ti] = ed.C[ck][d][p]; return (
        <div style={{ position: "fixed", inset: 0, zIndex: 600, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => setEdCell(null)}>
          <div className="ma-card" style={{ width: "min(460px,100%)", padding: 20 }} onClick={e => e.stopPropagation()}>
            <b style={{ fontSize: 16 }}>✏️ {maClassName(ck)} — {ed.D[d]} — الحصة {TT_ORD[p]}</b>
            <label style={{ display: "block", fontSize: 12.5, fontWeight: 800, marginTop: 12 }}>المادة<select className="ma-inp" value={si} onChange={e => setEC(ck, d, p, [+e.target.value, ti])}><option value={-1}>— فراغ —</option>{ed.S.map((s, i) => <option key={i} value={i}>{s}</option>)}</select></label>
            <label style={{ display: "block", fontSize: 12.5, fontWeight: 800, marginTop: 10 }}>المعلم<select className="ma-inp" value={ti} onChange={e => setEC(ck, d, p, [si, +e.target.value])}><option value={-1}>—</option>{ed.T.map((t, i) => { const busyH = Object.keys(ed.C).some(k => k !== ck && ed.C[k][d][p][1] === i); return <option key={i} value={i}>{ttClean(t)}{busyH ? " ⚠️ مشغول" : ""}</option>; })}</select></label>
            <div className="flex justify-end mt-3"><button className="ma-btn pri" onClick={() => setEdCell(null)}>تم</button></div>
          </div>
        </div>); })()}
      {mv && ed && <div style={{ position: "fixed", inset: 0, zIndex: 600, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => setMv(null)}>
        <div className="ma-card" style={{ width: "min(480px,100%)", padding: 20 }} onClick={e => e.stopPropagation()}>
          <b style={{ fontSize: 16 }}>👥 نقل حصص معلم إلى معلم آخر</b>
          <label style={{ display: "block", fontSize: 12.5, fontWeight: 800, marginTop: 12 }}>من المعلم<select className="ma-inp" value={mv.from} onChange={e => setMv({ ...mv, from: e.target.value })}><option value="">—</option>{ed.T.map((t, i) => <option key={i} value={i}>{ttClean(t)}</option>)}</select></label>
          <label style={{ display: "block", fontSize: 12.5, fontWeight: 800, marginTop: 10 }}>إلى المعلم<select className="ma-inp" value={mv.to} onChange={e => setMv({ ...mv, to: e.target.value })}><option value="">—</option>{ed.T.map((t, i) => <option key={i} value={i}>{ttClean(t)}</option>)}</select></label>
          <label style={{ display: "block", fontSize: 12.5, fontWeight: 800, marginTop: 10 }}>الفصل<select className="ma-inp" value={mv.ck} onChange={e => setMv({ ...mv, ck: e.target.value })}><option value="">كل فصوله</option>{Object.keys(ed.C).map(k => <option key={k} value={k}>{maClassName(k)}</option>)}</select></label>
          <div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setMv(null)}>إلغاء</button><button className="ma-btn pri" onClick={transfer}>نقل</button></div>
        </div>
      </div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, maxWidth: "92vw", textAlign: "center" }}>{msg}</div>}
    </div>
  );
}


const PnxBars = ({ items, empty = "لا يوجد", c }) => items.length ? <div>{items.slice(0, 8).map(x => <div key={x.t} style={{ display: "grid", gridTemplateColumns: "minmax(0,170px) 1fr 40px", gap: 8, alignItems: "center", fontSize: 12.5, fontWeight: 800, margin: "4px 0" }}><span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.ic} {x.t}</span><div className="pnx-bar"><div style={{ width: `${100 * x.n / Math.max(1, ...items.map(y => y.n))}%`, background: x.c || c }} /></div><b style={{ textAlign: "left" }}>{x.n}</b></div>)}</div> : <div style={{ color: "#94a3b8", fontWeight: 800 }}>{empty}</div>;

const PnxPer = ({ arr, c }) => { const m = Math.max(1, ...arr); return <div className="pnx-pb">{arr.map((n, i) => <div key={i}><div style={{ fontSize: 11.5, fontWeight: 900, color: c }}>{n || ""}</div><i style={{ height: 4 + 76 * n / m, background: n === m && n ? c : c + "55" }} /><div style={{ fontSize: 11, fontWeight: 800, color: "#475569", marginTop: 3 }}>{TT_ORD[i] || i + 1}</div></div>)}</div>; };

const PnxWd = ({ arr, c }) => { const m = Math.max(1, ...arr); return <div className="pnx-pb">{arr.map((n, i) => <div key={i}><div style={{ fontSize: 11.5, fontWeight: 900, color: c }}>{n}</div><i style={{ height: 4 + 76 * n / m, background: n === m && n ? c : c + "55" }} /><div style={{ fontSize: 11, fontWeight: 800, color: "#475569", marginTop: 3 }}>{SPX_WD[i]}</div></div>)}</div>; };

function PeriodNotesPage({ by = "الإدارة" }) {
  const today = maKey(new Date());
  const [per, setPer] = useState("week"); const [d1, setD1] = useState(today); const [d2, setD2] = useState(today);
  const [raw, setRaw] = useState(null); const [busy, setBusy] = useState(false); const [stamp, setStamp] = useState(0); const [rk, setRk] = useState(0);
  const [tab, setTab] = useState("tch"); const [sel, setSel] = useState(null); const [ck, setCk] = useState(""); const [q, setQ] = useState(""); const [fk, setFk] = useState("");
  const [f, t] = per === "today" ? [today, today] : spxRange(per, d1, d2);
  useEffect(() => { let on = true; setBusy(true); pnxLoad(f, t).then(r => { if (on) { setRaw(r); setStamp(Date.now()); setBusy(false); } }).catch(() => on && setBusy(false)); return () => { on = false; }; }, [f, t, rk]);
  const live = usePnxLive(() => setRk(x => x + 1), t >= today);
  const X = React.useMemo(() => raw ? pnxCompute(raw) : null, [raw]);
  const rt = X ? pnxRT(X) : ""; const K = X && X.K;
  const pdf = (kind, one) => X && printWindow(pnxReportHTML(kind, X, one));
  const isS = tab === "stu" || tab === "cls";
  const Hero = () => <div className={"pnx-hero" + (isS ? " st" : "")}>
    <div className="flex items-start justify-between gap-3 flex-wrap">
      <div><div className="flex gap-2 items-center flex-wrap"><span className={"pnx-live" + (live ? "" : " off")}><i />{live ? "مباشر" : "تحديث تلقائي كل دقيقة"}</span><span style={{ fontSize: 12, fontWeight: 800, opacity: .85 }}>آخر تحديث {stamp ? pnxAt(stamp) : "—"}</span></div>
        <h2 style={{ fontSize: 26, fontWeight: 900, margin: "4px 0 0" }}>📡 حصر ملاحظات الحصص اليومية</h2>
        <div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{rt}{X ? ` • ${X.tch.length} معلماً • ${K.stuN} طالباً عليهم ملاحظات` : ""}</div></div>
      <div className="flex gap-2 flex-wrap pnx-noprint">
        <button className="pnx-btn ghost" disabled={busy} onClick={() => setRk(x => x + 1)}>{busy ? "⏳" : "🔄"} تحديث</button>
        <button className="pnx-btn gold" disabled={!X} onClick={() => pdf("tch")}>🖨️ تقرير المعلمين</button>
        <button className="pnx-btn gold" disabled={!X} onClick={() => pdf("stu")}>🖨️ تقرير الطلاب والفصول</button>
      </div>
    </div>
    {X && <div className="pnx-kpis">{(isS ? [["🚸", "مخالفات الطلاب", K.stuEv, `${K.stuN} طالباً`], ["⏰", "تأخر طلاب عن الحصة", K.lateP, "رصد المعلمين"], ["🏫", "ملاحظات على الفصول", K.clsEv, "نظافة • ترتيب • انضباط"], ["🏆", "أكثر فصل ملاحظات", X.cls[0] ? X.cls[0].tot : 0, X.cls[0] ? X.cls[0].name : "—"]]
      : [["⏰", "تأخر عن دخول الحصة", K.late, `${K.lateMin} دقيقة`], ["🚪", "خروج قبل النهاية", K.early, `${K.earlyMin} دقيقة`], ["❌", "غياب عن الحصة", K.absent, "بديل أو بدون"], ["🔄", "مخالفات الانتظار", K.so, "حصص الاحتياط"], ["📘", "ملاحظات على الأداء", K.neg, `⭐ إشادات ${K.pos}`], ["👁", "لم يطّلع عليها المعلم", K.unread, `${K.tchN} معلماً عليهم ملاحظات`]]).map(([ic, l, v, em]) => <div key={l} className="pnx-kpi"><small>{ic} {l}</small><b><SdxCount v={v} /></b><em>{em}</em></div>)}</div>}
  </div>;
  const filt = L => L.filter(x => (!q || cvNorm(x.name).includes(cvNorm(q))) && (!ck || x.ck === ck || (x.ev && x.ev.some(e => e.ck === ck))));
  const Tch = () => { const L = filt(X.tch); const s = sel != null && X.tch.find(t => t.ti === sel);
    return <div className="grid gap-3">
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="pnx-card"><div className="pnx-h" style={{ color: PNX_T.c2 }}>📊 أنواع المخالفات</div><PnxBars items={X.tTop} /></div>
        <div className="pnx-card"><div className="pnx-h" style={{ color: PNX_T.c2 }}>🕐 حسب الحصة</div><PnxPer arr={X.tP} c={PNX_T.c} /></div>
        <div className="pnx-card"><div className="pnx-h" style={{ color: PNX_T.c2 }}>📅 حسب اليوم</div><PnxWd arr={X.tW} c={PNX_T.c} /></div>
      </div>
      {(X.tNeg.length > 0 || X.tRsn.length > 0) && <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}><div className="pnx-card"><div className="pnx-h" style={{ color: PNX_T.c2 }}>📘 ملاحظات الأداء الأكثر تكراراً</div><PnxBars items={X.tNeg} /></div><div className="pnx-card"><div className="pnx-h" style={{ color: PNX_T.c2 }}>💬 أسباب التأخر والخروج</div><PnxBars items={X.tRsn} empty="لا توجد أسباب مسجلة" /></div></div>}
      <div className="pnx-card">
        <div className="flex gap-2 flex-wrap items-center mb-2"><div className="pnx-h" style={{ margin: 0, color: PNX_T.c2 }}>👨‍🏫 ترتيب المعلمين — من الأكثر ملاحظات ({L.length})</div><input className="pnx-inp" style={{ marginRight: "auto", width: 200 }} placeholder="🔎 بحث باسم المعلم…" value={q} onChange={e => setQ(e.target.value)} /></div>
        <div className="grid gap-2">{L.map(x => <div key={x.ti} className="pnx-li" style={sel === x.ti ? { borderColor: PNX_T.c, boxShadow: `0 0 0 3px ${PNX_T.c}22` } : {}} onClick={() => setSel(sel === x.ti ? null : x.ti)}>
          <div className="pnx-rank" style={{ background: x.issues ? (x.pts >= 6 ? "#b91c1c" : PNX_T.c) : "#15803d" }}>{x.rank}</div><div className="nm">{x.name}</div>
          <div className="pnx-hide flex gap-1 flex-wrap">{x.unread > 0 && <span className="pnx-chip" style={{ background: "#fef3c7", color: "#92400e" }}>⏳ {x.unread} لم يطّلع</span>}{x.pos > 0 && <span className="pnx-chip" style={{ background: "#dcfce7", color: "#15803d" }}>⭐ {x.pos}</span>}{!x.issues && <span className="pnx-chip" style={{ background: "#dcfce7", color: "#15803d" }}>✅ بلا ملاحظات</span>}</div>
          {[["late", x.late, `${x.lateMin}د`], ["early", x.early, `${x.earlyMin}د`], ["absent", x.absent, ""], ["so", x.so, ""], ["neg", x.neg, ""]].map(([k, v, s]) => <div key={k} className="pnx-cnt pnx-hide"><b style={{ color: v ? PNX_EV[k].c : "#cbd5e1" }}>{v}</b><small>{PNX_EV[k].ic} {s || PNX_EV[k].l.split(" ")[0]}</small></div>)}
          <div className="pnx-cnt"><b style={{ fontSize: 17, color: x.issues ? PNX_T.c2 : "#15803d" }}>{x.issues}</b><small>ملاحظة • أثر {x.pts}</small></div>
        </div>)}{!L.length && <div style={{ textAlign: "center", color: "#15803d", fontWeight: 900, padding: 16 }}>✅ لا توجد ملاحظات على المعلمين في الفترة</div>}</div>
      </div>
      {s && <div className="pnx-card" style={{ borderTop: `5px solid ${PNX_T.c}` }}>
        <div className="flex items-center gap-2 flex-wrap mb-2"><div className="pnx-h" style={{ margin: 0, color: PNX_T.c2 }}>👤 أ. {s.name} — {s.issues} ملاحظة • {s.lateMin + s.earlyMin} دقيقة</div><button className="pnx-btn pri sm" style={{ marginRight: "auto" }} onClick={() => pdf("one", s.ti)}>🖨️ تقرير المعلم</button><a className="pnx-btn wa sm" target="_blank" rel="noreferrer" href={waUrl("", `السلام عليكم ورحمة الله\nالأستاذ الفاضل / ${s.name}\n\nنحيطكم علماً بملاحظات متابعة سير الحصص ${rt}:\n⏰ تأخر عن دخول الحصة: ${s.late} (${s.lateMin} د)\n🚪 خروج قبل النهاية: ${s.early} (${s.earlyMin} د)\n❌ غياب عن الحصة: ${s.absent}\n📘 ملاحظات على الأداء: ${s.neg}\n\nيمكنكم الاطلاع على التفاصيل من صفحتكم في بوابة المعلمين «ملاحظات متابعة حصصي».\nمع التحية — إدارة ${SDX_SCHOOL}`)}>💬 واتساب</a></div>
        <div className="grid gap-2">{s.ev.map((e, i) => <PnxEv key={i} e={e} />)}</div></div>}
    </div>; };
  const Stu = () => { const L = filt(X.stu);
    return <div className="grid gap-3">
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="pnx-card"><div className="pnx-h" style={{ color: PNX_S.c2 }}>🚸 مخالفات الطلاب داخل الحصص</div><PnxBars items={X.sTop} c={PNX_S.c} /></div>
        <div className="pnx-card"><div className="pnx-h" style={{ color: PNX_S.c2 }}>🕐 حسب الحصة</div><PnxPer arr={X.sP} c={PNX_S.c} /></div>
        <div className="pnx-card"><div className="pnx-h" style={{ color: PNX_S.c2 }}>📅 حسب اليوم</div><PnxWd arr={X.sW} c={PNX_S.c} /></div>
      </div>
      <div className="pnx-card">
        <div className="flex gap-2 flex-wrap items-center mb-2"><div className="pnx-h" style={{ margin: 0, color: PNX_S.c2 }}>🎓 الطلاب — من الأكثر ملاحظات ({L.length})</div><div className="flex gap-2" style={{ marginRight: "auto" }}><select className="pnx-inp" value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{X.cls.map(c => <option key={c.ck} value={c.ck}>{c.name}</option>)}</select><input className="pnx-inp" style={{ width: 180 }} placeholder="🔎 بحث…" value={q} onChange={e => setQ(e.target.value)} /></div></div>
        <div className="grid gap-2">{L.map((s, i) => <div key={s.sid} className="pnx-li" style={{ gridTemplateColumns: "34px minmax(150px,1.2fr) 100px minmax(160px,2fr) 60px", ...(sel === s.sid ? { borderColor: PNX_S.c } : {}) }} onClick={() => setSel(sel === s.sid ? null : s.sid)}>
          <div className="pnx-rank" style={{ background: s.n >= 5 ? "#b91c1c" : PNX_S.c }}>{i + 1}</div><div className="nm">{s.name}</div><span className="pnx-chip pnx-hide" style={{ background: "#f1f5f9", color: "#334155" }}>{(() => { try { return maClassName(s.ck); } catch { return s.ck; } })()}</span>
          <div className="pnx-hide flex gap-1 flex-wrap">{s.top.slice(0, 3).map(x => <span key={x.t} className="pnx-chip" style={{ background: x.c + "18", color: x.c }}>{x.ic} {x.t}{x.n > 1 ? " ×" + x.n : ""}</span>)}</div>
          <b style={{ fontSize: 17, color: PNX_S.c2, textAlign: "center" }}>{s.n}</b>
        </div>)}{!L.length && <div style={{ textAlign: "center", color: "#15803d", fontWeight: 900, padding: 16 }}>🌟 لا توجد مخالفات طلاب في الفترة</div>}</div>
      </div>
      {(() => { const s = X.stu.find(x => x.sid === sel); return s ? <div className="pnx-card" style={{ borderTop: `5px solid ${PNX_S.c}` }}><div className="flex items-center gap-2 flex-wrap mb-2"><div className="pnx-h" style={{ margin: 0, color: PNX_S.c2 }}>🎓 {s.name} — {s.n} ملاحظة</div><button className="pnx-btn pri sm" style={{ marginRight: "auto" }} onClick={() => printWindow(pnxStudentHTML(s, X))}>🖨️ تقرير الطالب</button></div>
        <div className="grid gap-1">{s.ev.map((e, i) => <div key={i} className="flex items-center gap-2" style={{ padding: "7px 10px", borderRadius: 12, background: e.c.c + "10", borderRight: `4px solid ${e.c.c}`, fontSize: 13, fontWeight: 700 }}><span>{e.c.ic}</span><b style={{ color: e.c.c }}>{e.c.t}</b><span style={{ flex: 1, color: "#475569" }}>{e.note}</span><small style={{ color: "#64748b" }}>{maDay(maDate(String(e.dk).slice(0, 10)))} {sdxShort(String(e.dk).slice(0, 10))} {e.per} • {e.by}</small></div>)}</div></div> : null; })()}
    </div>; };
  const Cls = () => <div className="grid gap-3">
    <div className="pnx-card"><div className="pnx-h" style={{ color: PNX_S.c2 }}>🏫 أكثر ملاحظات الفصول</div><PnxBars items={X.cTop} c={PNX_S.c} empty="لا توجد ملاحظات على الفصول" /></div>
    <div className="pnx-card"><div className="pnx-h" style={{ color: PNX_S.c2 }}>🏫 الفصول — من الأكثر ملاحظات</div>
      <div className="grid gap-2">{X.cls.map((c, i) => <div key={c.ck} className="pnx-li" style={{ gridTemplateColumns: "34px minmax(120px,1fr) minmax(140px,2fr) repeat(4,minmax(60px,.5fr))" }} onClick={() => { setCk(c.ck); setTab("stu"); }}>
        <div className="pnx-rank" style={{ background: PNX_S.c }}>{i + 1}</div><div className="nm">{c.name}</div><div className="pnx-bar"><div style={{ width: `${100 * c.tot / Math.max(1, X.cls[0].tot)}%`, background: PNX_S.c }} /></div>
        {[[c.stu, "مخالفة طلاب"], [c.stuN, "طالباً"], [c.cls.length, "مخالفة فصل"], [c.cn.length, "ملاحظة معلم"]].map(([v, l]) => <div key={l} className="pnx-cnt"><b style={{ color: v ? PNX_S.c2 : "#cbd5e1" }}>{v}</b><small>{l}</small></div>)}
      </div>)}</div></div>
    {X.cls.filter(c => c.cls.length || c.cn.length).map(c => <div key={c.ck} className="pnx-card"><div className="pnx-h" style={{ color: PNX_S.c2 }}>🏫 {c.name}</div><div className="grid gap-1">{[...c.cn.map(x => ({ dk: x.dk, ic: "🏫", t: x.t, c: "#0369a1", s: `${TT_ORD[x.p] || ""} • ${x.tch}` })), ...c.cls.map(x => ({ dk: x.dk, ic: x.c.ic, t: x.c.t + (x.note ? " — " + x.note : ""), c: x.c.c, s: `${x.per} • ${x.by}` }))].sort((a, b) => String(b.dk).localeCompare(String(a.dk))).slice(0, 20).map((x, i) => <div key={i} className="flex gap-2 items-center" style={{ fontSize: 12.5, fontWeight: 700, padding: "5px 8px", borderRadius: 10, background: x.c + "10" }}><span>{x.ic}</span><b style={{ color: x.c, flex: 1 }}>{x.t}</b><small style={{ color: "#64748b" }}>{sdxShort(String(x.dk).slice(0, 10))} {x.s}</small></div>)}</div></div>)}
  </div>;
  const Feed = () => { const L = X.feed.filter(x => !fk || x.kind === fk).slice(0, 120);
    return <div className="pnx-card"><div className="flex gap-2 items-center flex-wrap mb-2"><div className="pnx-h" style={{ margin: 0 }}>📡 السجل المباشر — أحدث الرصد أولاً</div><div className="flex gap-1" style={{ marginRight: "auto" }}>{[["", "الكل"], ["t", "👨‍🏫 المعلمون"], ["s", "🎓 الطلاب"], ["c", "🏫 الفصول"]].map(([k, l]) => <button key={k} className="pnx-btn sm" style={fk === k ? { background: "#0f172a", color: "#fff" } : {}} onClick={() => setFk(k)}>{l}</button>)}</div></div>
      <div className="pnx-feed">{L.map((x, i) => { const z = x.kind === "t" ? PNX_EV[x.k] : null; const col = z ? z.c : x.cc || x.c || "#0e7490"; return <div key={i} className="pnx-fi" style={{ borderRight: `5px solid ${col}` }}>
        <div className="tm"><b>{x.at ? pnxAt(x.at) : "—"}</b>{sdxShort(String(x.dk).slice(0, 10))}</div>
        <div style={{ minWidth: 0 }}><div style={{ fontSize: 13, fontWeight: 900 }}>{x.kind === "t" ? "👨‍🏫" : x.kind === "s" ? "🎓" : "🏫"} {x.who} <small style={{ color: "#64748b" }}>{x.kind !== "c" ? (() => { try { return maClassName(x.ck); } catch { return ""; } })() : ""} {x.kind === "t" ? (TT_ORD[x.p] ? "• الحصة " + TT_ORD[x.p] : "") : x.per}</small></div><div style={{ fontSize: 12.5, fontWeight: 700, color: col }}>{z ? z.ic + " " : (x.ic || "") + " "}{x.txt}</div></div>
        <small style={{ color: "#94a3b8", fontWeight: 800 }}>{x.by}</small></div>; })}{!L.length && <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 900, padding: 16 }}>لا يوجد رصد في الفترة</div>}</div></div>; };
  return <div className="pnx grid gap-3" dir="rtl"><style>{PNX_CSS}</style>
    {Hero()}
    <div className="pnx-card pnx-noprint flex items-end gap-2 flex-wrap" style={{ padding: 12 }}>
      <div className="flex gap-1 flex-wrap">{[["today", "اليوم"], ["week", "هذا الأسبوع"], ["month", "هذا الشهر"], ["all", "منذ بداية الإدخال"], ["day", "يوم محدد"], ["custom", "بين تاريخين"]].map(([k, l]) => <button key={k} className="pnx-btn sm" style={per === k ? { background: "#0f172a", color: "#fff", borderColor: "#0f172a" } : {}} onClick={() => setPer(k)}>{l}</button>)}</div>
      {per === "day" && <input type="date" className="pnx-inp" value={d1} max={today} onChange={e => e.target.value && setD1(e.target.value)} />}
      {per === "custom" && <><input type="date" className="pnx-inp" value={d1} max={today} onChange={e => e.target.value && setD1(e.target.value)} /><input type="date" className="pnx-inp" value={d2} max={today} onChange={e => e.target.value && setD2(e.target.value)} /></>}
    </div>
    <div className="pnx-tabs pnx-noprint">{[["tch", "👨‍🏫 المعلمون"], ["stu", "🎓 الطلاب"], ["cls", "🏫 الفصول"], ["feed", "📡 السجل المباشر"]].map(([k, l]) => <button key={k} className={"pnx-tab" + (tab === k ? " on" : "")} onClick={() => { setTab(k); setSel(null); setQ(""); }}>{l}</button>)}</div>
    {!X ? <div className="pnx-card" style={{ textAlign: "center", padding: 40, fontWeight: 900 }}>⏳ جارٍ تحميل الرصد…</div> : <>{tab === "tch" && Tch()}{tab === "stu" && Stu()}{tab === "cls" && Cls()}{tab === "feed" && Feed()}</>}
  </div>;
}


const PG_STYLES = ["تدريب أقران", "تبادل زيارات", "تدريب مصغر", "تجربة", "ورشة عمل", "لقاء تربوي", "درس تطبيقي"];

const PG_FREE_ROLES = ["مدير المدرسة", "وكيل المدرسة", "الموجه الطلابي", "أمين مصادر التعلم"];

const PG_SECS = [["intro", "مقدمة • الرؤية • الرسالة • القيم"], ["goals", "الأهداف العامة والخاصة"], ["team", "فريق النمو المهني بالمدرسة"], ["plan", "الخطة الزمنية للتنمية المهنية داخل المدرسة"], ["comp", "حصر الكفاءات من المعلمين"], ["needs", "الاحتياجات التدريبية للمعلمين"], ["ranks", "سجل رتب المعلمين والرخص المهنية"], ["free", "النمو المهني للمفرغين"], ["intp", "النمو المهني المنفذ بالمدرسة (مُدرِّب)"], ["ext", "النمو المهني المنفذ خارج المدرسة (مستفيد)"], ["open", "النمو المهني للمعلمين (مفتوح)"], ["test", "النمو المهني للمعلمين (تخصصي – إثرائي – تربوي)"], ["att", "تقرير حضور منسوبي المدرسة للبرامج المهنية"], ["grp", "مجموعات التعلم (الداخلية) حسب التخصصات"], ["self", "قرار التطوير الذاتي للمعلم"], ["apldec", "قرار تنفيذ الدروس التطبيقية"], ["apl", "سجل تنفيذ الدروس التطبيقية"], ["plc", "تقرير جلسة مجتمع التعلم المهني"], ["rep", "تقرير برنامج (تنفيذ برنامج مهني)"], ["sum", "لوحة مؤشرات النمو المهني (إضافة)"]];

const pgCourses = (D, kind, all) => { const L = []; Object.entries(D.t).forEach(([tk, x]) => Object.entries(ptObj(ptObj(x).c)).forEach(([id, c]) => { if (c && c.kind === kind && (all || c.st === "a")) L.push({ ...c, id, tk, tn: ptObj(x).name || (D.TS.find(t => t.tk === tk) || {}).name || "" }); })); return L.sort((a, b) => String(a.date || "").localeCompare(String(b.date || ""))); };

const pgPending = D => { let n = 0; Object.values(D.t).forEach(x => Object.values(ptObj(ptObj(x).c)).forEach(c => { if (c && c.st === "p") n++; })); return n; };

const PG_PCSS = `@page{size:A4;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font-family:'Noto Kufi Arabic','Noto Naskh Arabic',Tahoma,sans-serif;color:#1f2937;background:#e5e7eb}
.pp{width:210mm;height:297mm;margin:0 auto 6mm;background:#fff;position:relative;overflow:hidden;page-break-after:always;padding:30mm 12mm 22mm;display:flex;flex-direction:column}
@media print{body{background:#fff}.pp{margin:0}}
.pp .tb{position:absolute;inset:0 0 auto 0;height:7mm;background:${PG_INK}}.pp .tb::after{content:"";position:absolute;inset:auto 0 -1.2mm 0;height:1.2mm;background:linear-gradient(90deg,transparent,${PG_GD},transparent)}
.pp .hd{position:absolute;top:9mm;right:12mm;left:12mm;display:grid;grid-template-columns:1fr auto 1fr;align-items:start;font-size:9.5px;line-height:1.9;color:#334155;border-bottom:1px solid #cfe3df;padding-bottom:2mm}
.pp .hd .r{text-align:center;justify-self:start}.pp .hd .l{text-align:right;justify-self:end}.pp .hd .c{text-align:center;font-size:11px;font-weight:700;color:#1f2937}.pp .hd .c img{height:15mm;display:block;margin:0 auto 1mm}
.pp .hd .c i{display:block;width:16mm;height:1.3mm;border-radius:2mm;background:${PG_GD};margin:1mm auto 0}
.pp h2{display:flex;align-items:center;gap:8px;margin:6mm 0 4mm;font-size:17px;color:${PG_DK};font-weight:800}.pp h2 b{min-width:10mm;height:10mm;border-radius:3mm;background:${PG_INK};color:#fff;display:grid;place-items:center;font-size:12px;box-shadow:2px 2px 0 ${PG_DK}}
.pp h2 small{font-size:11px;color:${PG_GD};font-weight:700}.pp h2 .ln{flex:1;height:1.5px;background:linear-gradient(270deg,${PG_GD},transparent);margin-right:6px}
.pp table{width:100%;border-collapse:collapse;font-size:10px}.pp th{background:${PG_INK};color:#fff;font-weight:700;padding:5px 4px;border:1px solid #2b7a72}.pp td{border:1px solid #c9dcd8;padding:4px;text-align:center;height:8.6mm}
.pp td.n{background:${PG_SOFT};width:8mm;color:${PG_DK};font-weight:700}.pp td.r{text-align:right}.pp tr:nth-child(even) td{background:#fafcfc}.pp tr:nth-child(even) td.n{background:${PG_SOFT}}
.pp .dt{color:#64748b;font-size:9px;white-space:nowrap}
.pp .nt{margin-top:4mm;border:1px solid #ecd9b8;border-right:4px solid ${PG_GD};background:#fbf5ea;border-radius:3mm;padding:3mm 4mm;font-size:10px;line-height:1.9}.pp .nt b{color:#9a3412;display:block}
.pp .sgb{margin-top:auto;display:flex;gap:8mm;justify-content:space-between;align-items:flex-end;padding-top:6mm}
.pp .sgc{position:relative;width:70mm;border:1px solid #c9dcd8;border-radius:4mm;padding:6mm 4mm 3mm;font-size:10px;line-height:2.1;color:#64748b}
.pp .sgc em{position:absolute;top:-3.5mm;left:6mm;background:${PG_INK};color:#fff;font-style:normal;font-weight:700;border-radius:2mm;padding:0 4mm;font-size:10px}.pp .sgc b{color:${PG_DK};font-weight:800;margin-right:3mm}.pp .sgc img{height:11mm;vertical-align:middle;margin-right:3mm}
.pp .ft{position:absolute;inset:auto 0 0 0;height:12mm;background:linear-gradient(90deg,${PG_DK},${PG_INK} 60%,#5fbf9a);display:flex;align-items:center;justify-content:space-between;padding:0 10mm;color:#fff;font-size:9.5px}
.pp .ft::before{content:"";position:absolute;inset:-1mm 0 auto 0;height:1mm;background:linear-gradient(90deg,transparent,${PG_GD},transparent)}.pp .ft b{font-size:13px}.pp .ft i{font-style:normal;width:8mm;height:8mm;border-radius:50%;background:#fff;color:${PG_DK};display:grid;place-items:center;font-weight:800}
.pp p.tx{font-size:11.5px;line-height:2.25;text-align:justify;margin:0}
.pp .two{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:5mm}.pp .bx{border:1px solid #c9dcd8;border-right:5px solid ${PG_INK};border-radius:4mm;padding:4mm;background:#fbfdfd}.pp .bx h3{margin:0 0 2mm;color:${PG_DK};font-size:14px}
.pp .vals{display:grid;grid-template-columns:1fr 1fr;gap:3mm}.pp .vals div{border:1px solid #d8e6e3;border-radius:3mm;padding:3mm 4mm;font-size:11px;display:flex;gap:3mm;align-items:center}.pp .vals i{font-style:normal;width:6mm;height:6mm;border-radius:50%;border:1.5px solid ${PG_GD};color:${PG_GD};display:grid;place-items:center;font-size:9px}
.pp ul.gl{list-style:none;margin:0;padding:0}.pp ul.gl li{font-size:11px;padding:2.4mm 0;border-bottom:1px dashed #cfe3df;display:flex;gap:3mm;align-items:center}.pp ul.gl li i{font-style:normal;width:6mm;height:6mm;border-radius:50%;background:${PG_INK};color:#fff;display:grid;place-items:center;font-size:9px;flex:none}
.pp .ok{color:${PG_INK};font-weight:800}.pp .ci{display:inline-block;width:3mm;height:3mm;border:1px solid #475569;border-radius:50%;vertical-align:middle;margin:0 1mm}.pp .ci.on{background:${PG_INK};border-color:${PG_INK}}
.pp .let{border:1px solid #c9dcd8;border-radius:5mm;padding:6mm;background:#fbfdfd;font-size:11.5px;line-height:2.3}.pp .let .sb{color:#9a3412;font-weight:800;border-bottom:1px solid #fca5a5;display:inline-block;padding-bottom:1mm}
.pp .let .hl{background:${PG_SOFT};border-right:4px solid ${PG_INK};border-radius:2mm;padding:3mm 4mm;font-weight:800;margin:3mm 0}.pp .meta{display:flex;justify-content:space-between;border:1px solid #c9dcd8;border-radius:3mm;padding:2mm 4mm;font-size:10px;margin-bottom:3mm;color:#475569}
.pp .kv td.k{background:${PG_SOFT};font-weight:700;color:${PG_DK};width:30mm}.pp .bnd{background:${PG_DK}!important;color:#fff;font-weight:800}
.pp .cc{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin:3mm 0}.pp .cc div{border:1px solid #c9dcd8;border-radius:3mm;padding:3mm;text-align:center;background:#fbfdfd}.pp .cc b{display:block;font-size:20px;color:${PG_DK}}.pp .cc small{font-size:9.5px;color:#64748b}
.cv{width:210mm;height:297mm;margin:0 auto 6mm;position:relative;overflow:hidden;background:#fff;page-break-after:always}
.cv .c1{position:absolute;width:150mm;height:150mm;border-radius:50%;background:#e6f1ef;left:-30mm;top:-60mm}.cv .c2{position:absolute;width:130mm;height:130mm;border-radius:50%;background:linear-gradient(135deg,#2e9c8a,#6fb7a6);right:-25mm;top:-45mm;opacity:.85}
.cv .c3{position:absolute;width:110mm;height:110mm;border-radius:50%;background:#efe6d8;right:-30mm;top:55mm}.cv .ring{position:absolute;width:250mm;height:250mm;border-radius:50%;border:1px solid ${PG_GD};left:-60mm;top:-110mm}
.cv .lg{position:absolute;right:38mm;top:32mm;width:58mm;height:58mm;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 6mm 14mm rgba(0,0,0,.12)}.cv .lg img{width:42mm}
.cv .tl{position:absolute;right:28mm;top:160mm;text-align:right}.cv .tl small{display:block;color:${PG_INK};font-size:38px;font-weight:800;line-height:1}.cv .tl b{display:block;color:${PG_DK};font-size:58px;font-weight:800;line-height:1.25}
.cv .yr{position:absolute;right:28mm;top:212mm;background:${PG_DK};color:#fff;border-radius:10mm;padding:3mm 9mm;font-size:16px;font-weight:700}.cv .yr::after{content:"";position:absolute;left:-26mm;top:50%;width:18mm;height:1mm;background:${PG_GD}}
.cv .mn{position:absolute;left:18mm;top:38mm;font-size:10.5px;line-height:2;color:${PG_INK}}
.cv .bt{position:absolute;right:18mm;left:18mm;bottom:22mm;border-top:1px solid ${PG_GD};padding-top:4mm;display:grid;grid-template-columns:1fr 1fr 1fr;font-size:10px;color:#64748b}.cv .bt b{display:block;color:${PG_DK};font-size:12px;margin-top:2mm}
.cv .bb{position:absolute;inset:auto 0 0 0;height:12mm;background:linear-gradient(90deg,${PG_DK},${PG_INK} 60%,#5fbf9a)}
.bk{width:210mm;height:297mm;margin:0 auto;position:relative;overflow:hidden;background:linear-gradient(160deg,#5fbf9a,${PG_INK} 45%,${PG_DK});color:#fff;text-align:center}
.bk .lg{position:absolute;left:50%;top:95mm;transform:translateX(-50%);width:62mm;height:62mm;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 5mm rgba(255,255,255,.18)}.bk .lg img{width:44mm}.bk h1{position:absolute;top:175mm;width:100%;font-size:30px;margin:0}.bk p{position:absolute;top:192mm;width:100%;margin:0;font-size:13px;line-height:2}`;

const pgHd = D => `<div class="tb"></div><div class="hd"><div class="r">المملكة العربية السعودية<br>وزارة التعليم<br>${SP.region}</div><div class="c"><img src="${MOE_LOGO}">${SP.name}<i></i></div><div class="l">العام الدراسي: ${ptEsc(D.cfg.year)}<br>الرقم الوزاري: ${ptEsc(D.cfg.minNo)}</div></div>`;

const pgMgr = (D, ttl = "مدير المدرسة") => { const m = vsGet().mgr; return `<div class="sgc"><em>${ttl}</em>الاسم: <b>${ptEsc(D.team[0] && D.team[0].n || m.n)}</b><br>التوقيع: ${D.cfg.mgrSig !== false && m.sig ? `<img src="${m.sig}">` : "...................................."}</div>`; };

const pgBox = (ttl, n, sig) => `<div class="sgc"><em>${ttl}</em>الاسم: <b>${ptEsc(n || "")}</b>${n ? "" : "...................................."}<br>التوقيع: ${sig ? `<img src="${sig}">` : "...................................."}</div>`;

const pgPage = (D, no, ttl, sub, body, sign = "mgr") => `<section class="pp">${pgHd(D)}<h2><b>${maAr(String(no).padStart(2, "0"))}</b>${ttl}${sub ? ` <small>(${sub})</small>` : ""}<span class="ln"></span></h2>${body}${sign === "mgr" ? `<div class="sgb"><span></span>${pgMgr(D)}</div>` : sign || ""}<div class="ft"><b>سجل النمو المهني</b><span>${SP.name}</span><i>@P@</i></div></section>`;

const pgRows = (rows, cols, min, start = 1) => { const L = [...rows]; while (L.length < min) L.push(null); return L.map((r, i) => `<tr><td class="n">${maAr(i + start)}</td>${cols.map(c => `<td class="${c.r ? "r" : ""}">${r ? c.f(r) : (c.blank || "")}</td>`).join("")}</tr>`).join(""); };

const pgTbl = (heads, rows, cols, min) => `<table><thead><tr><th style="width:8mm">م</th>${heads.map(h => `<th${h[1] ? ` style="width:${h[1]}"` : ""}>${h[0]}</th>`).join("")}</tr></thead><tbody>${pgRows(rows, cols, min)}</tbody></table>`;

const PG_DTB = `<span class="dt">....../....../١٤٤....هـ</span>`;

const pgD = d => d ? pgHij(d) : PG_DTB;

const pgNote = t => `<div class="nt"><b>ملاحظة</b>${t.map(x => `◆ ${x}`).join("<br>")}</div>`;

function pgSecPages(D, id, no) {
  const T = D.cfg.txt; const P = (t, s, b, g) => [pgPage(D, no, t, s, b, g)]; const TS = D.TS;
  if (id === "intro") return P("مقدمة", "", `<p class="tx">${ptEsc(T.intro)}</p><div class="two"><div class="bx"><h3>الرؤية</h3><p class="tx">${ptEsc(T.vision)}</p></div><div class="bx"><h3>الرسالة</h3><p class="tx">${ptEsc(T.mission)}</p></div></div><h2 style="margin-top:7mm"><b>✦</b>القيم<span class="ln"></span></h2><div class="vals">${maArr(T.values).map((v, i) => `<div><i>${maAr(i + 1)}</i>${ptEsc(v)}</div>`).join("")}</div>`, "");
  if (id === "goals") return P("الأهداف العامة", "", `<ul class="gl">${maArr(T.gGoals).map(g => `<li><i>◆</i>${ptEsc(g)}</li>`).join("")}</ul><h2 style="margin-top:7mm"><b>✦</b>الأهداف الخاصة<span class="ln"></span></h2><ul class="gl">${maArr(T.sGoals).map((g, i) => `<li><i>${maAr(i + 1)}</i>${ptEsc(g)}</li>`).join("")}</ul>`, "");
  if (id === "team") return P("فريق النمو المهني بالمدرسة", "", pgTbl([["الاسم", "52mm"], ["الدور", "32mm"], ["المهمة الرئيسة"], ["التوقيع", "26mm"]], D.team, [{ f: r => `<b style="color:${PG_INK}">${ptEsc(r.n)}</b>` }, { f: r => `<b>${ptEsc(r.role)}</b>` }, { f: r => ptEsc(r.task), r: 1 }, { f: r => r.sig ? `<img src="${r.sig}" style="height:8mm">` : "" }], 7).replace(/height:8\.6mm/g, ""));
  if (id === "plan") return P("الخطة الزمنية للتنمية المهنية داخل المدرسة", "", pgTbl([["البرنامج / النشاط"], ["الفئة المستهدفة", "26mm"], ["التاريخ", "26mm"], ["الفصل الدراسي", "17mm"], ["الجهة المنفذة", "24mm"], ["ملاحظات", "22mm"]], D.plan, [{ f: r => ptEsc(r.p), r: 1 }, { f: r => ptEsc(r.tgt) }, { f: r => pgD(r.date), blank: PG_DTB }, { f: r => ptEsc(r.term) }, { f: r => ptEsc(r.ent) }, { f: r => ptEsc(r.note) }], 15));
  if (id === "comp") { const R = [...Object.values(D.t).flatMap(x => maArr(ptObj(x).comp).filter(c => c && c.prog).map(c => ({ tn: x.name, prog: c.prog, note: c.note }))), ...maArr(D.man.comp)]; return P("حصر الكفاءات من المعلمين", "", pgTbl([["اسم المعلم", "60mm"], ["اسم البرنامج"], ["ملاحظات", "40mm"]], R, [{ f: r => ptEsc(r.tn), r: 1 }, { f: r => ptEsc(r.prog), r: 1 }, { f: r => ptEsc(r.note) }], 15) + pgNote(["حصر الكفاءات من المعلمين ممن يمكن الاستفادة منهم في تقديم برامج تدريبية داخلية."])); }
  if (id === "needs") { const rows = TS.map(t => ({ t, S: ndSel(D, t.tk), X: ptObj(D.t[t.tk]) })); const pages = []; const PP = 9;
    for (let i = 0; i < Math.max(rows.length, 1); i += PP) { const part = rows.slice(i, i + PP); pages.push(pgPage(D, no, "الاحتياجات التدريبية للمعلمين", i ? "تابع" : "حسب التخصص وسنوات الخبرة والرخصة المهنية", `<table><thead><tr><th style="width:8mm">م</th><th style="width:40mm">اسم المعلم</th><th style="width:24mm">التخصص</th><th>أبرز البرامج التدريبية التي يحتاجها</th><th style="width:26mm">توقيع المعلم</th></tr></thead><tbody>${part.map((r, j) => { const sg = ptObj(ptObj(r.X.sig).needs).img; const oth = ptObj(r.X.needs).other; return `<tr><td class="n">${maAr(i + j + 1)}</td><td class="r"><b>${ptEsc(r.t.name)}</b></td><td>${ptEsc(r.X.spec || r.t.spec)}</td><td class="r" style="font-size:9px;line-height:1.75;padding:3px 5px">${r.S.slice().sort((a, b) => a.pri - b.pri).map(s => { const p = ndOf(s.id); const P = ND_PROV[p[2]]; return `<div><span style="display:inline-block;min-width:11mm;text-align:center;border-radius:2mm;padding:0 1.5mm;margin-left:1.5mm;background:${(ND_PRI[s.pri] || ND_PRI[2])[2]};color:${(ND_PRI[s.pri] || ND_PRI[2])[1]};font-weight:700">${(ND_PRI[s.pri] || ND_PRI[2])[0]}</span>${ptEsc(p[1])} <span style="color:${P.c};font-weight:700">— ${ptEsc(P.sh)}</span></div>`; }).join("")}${oth ? `<div style="color:#475569">📝 ${ptEsc(oth)}</div>` : ""}${!r.S.length && !oth ? `<span style="color:#94a3b8">لم تُحدد بعد</span>` : ""}</td><td>${sg ? `<img src="${sg}" style="height:8mm">` : ""}</td></tr>`; }).join("")}</tbody></table>`)); }
    const M = ndCount(D); const L = ND_CAT.map(p => [p, M[p[0]] || []]).filter(x => x[1].length).sort((a, b) => b[1].length - a[1].length);
    pages.push(pgPage(D, no, "حصر البرامج التدريبية المطلوبة", "مرتبة حسب عدد المعلمين المحتاجين", `<table><thead><tr><th style="width:8mm">م</th><th>البرنامج التدريبي</th><th style="width:40mm">الجهة / المنصة</th><th style="width:26mm">المجال</th><th style="width:12mm">العدد</th><th style="width:20mm">أولوية عالية</th></tr></thead><tbody>${(L.length ? L : [[null, []]]).map(([p, a], i) => p ? `<tr><td class="n">${maAr(i + 1)}</td><td class="r"><b>${ptEsc(p[1])}</b>${p[4] ? ` <span class="dt">(${p[4]} ساعة)</span>` : ""}<div style="font-size:8.5px;color:#64748b">${ptEsc(a.map(x => x.n.split(" ").slice(0, 2).join(" ")).join("، "))}</div></td><td style="font-size:9px"><b style="color:${ND_PROV[p[2]].c}">${ptEsc(ND_PROV[p[2]].l.split(" (")[0])}</b><br>${ptEsc(ND_PROV[p[2]].pf)}</td><td style="font-size:9px">${ND_AREA[p[3]]}</td><td><b style="font-size:13px;color:${PG_INK}">${maAr(a.length)}</b></td><td>${maAr(a.filter(x => x.pri === 1).length)}</td></tr>` : `<tr><td colspan="6" style="color:#94a3b8">لم تُحدد احتياجات بعد</td></tr>`).join("")}</tbody></table>${pgNote(["برامج المعهد الوطني للتطوير المهني التعليمي: التسجيل عبر منصة «نمو» ومنصة FutureX بحساب المعلم.", "برامج معهد الإدارة العامة: دورات إلكترونية مجانية بشهادة معتمدة عبر منصة «إثرائي».", "تُعتمد هذه الاحتياجات أساساً لبناء «الخطة الزمنية للتنمية المهنية داخل المدرسة» وتوزيع المرشحين على البرامج."])}`));
    return pages; }
  if (id === "ranks") { const pages = []; for (let i = 0; i < Math.max(TS.length, 1); i += 22) { const part = TS.slice(i, i + 22); pages.push(pgPage(D, no, "سجل رتب المعلمين والرخص المهنية", i ? "تابع" : "", `<table><thead><tr><th style="width:8mm">م</th><th style="width:48mm">اسم المعلم</th><th style="width:28mm">التخصص</th><th>الرتبة</th><th style="width:24mm">رقم الرخصة المهنية</th><th style="width:22mm">تاريخ الانتهاء</th></tr></thead><tbody>${part.map((t, j) => { const x = ptObj(D.t[t.tk]); return `<tr><td class="n">${maAr(i + j + 1)}</td><td class="r">${ptEsc(t.name)}</td><td>${ptEsc(x.spec || t.spec)}</td><td style="font-size:9px">${PG_RANKS.map(r => `<span class="ci ${x.rank === r ? "on" : ""}"></span>${r}`).join(" ")}</td><td>${ptEsc(x.lic || "")}</td><td>${x.exp ? pgHij(x.exp) : ""}</td></tr>`; }).join("")}</tbody></table>${pgNote(["يُحدَّث السجل عند صدور أي تعديل على رتبة المعلم أو رخصته المهنية — يُدخل كل معلم بياناته من بوابته وتظهر هنا تلقائياً."])}`, "mgr")); } return pages; }
  if (id === "free") { const roles = PG_FREE_ROLES; const rows = roles.map(r => { const L = D.free.filter(x => x.role === r); while (L.length < 3) L.push(null); return L.slice(0, Math.max(3, L.length)).map((x, j, a) => `<tr>${j === 0 ? "" : ""}<td class="r">${x ? ptEsc(x.prog) : ""}</td><td style="font-size:9.5px"><span class="ci ${x && x.kind === "tr" ? "on" : ""}"></span>مدرب <span class="ci ${x && x.kind === "bn" ? "on" : ""}"></span>مستفيد</td>${j === 0 ? `<td rowspan="${a.length}" style="background:#f3f8f7;font-weight:800">${r}</td>` : ""}<td>${x ? pgD(x.date) : PG_DTB}</td></tr>`).join(""); }).join("");
    return P("النمو المهني للمفرغين", "", `<table><thead><tr><th>اسم البرنامج</th><th style="width:30mm">مدرب / مستفيد</th><th style="width:34mm">الدور</th><th style="width:28mm">التاريخ</th></tr></thead><tbody>${rows}</tbody></table>`); }
  if (id === "intp") return P("النمو المهني المنفذ بالمدرسة", "مُدرِّب", pgTbl([["اسم البرنامج"], ["اسم المنفذ", "32mm"], ["عمله", "22mm"], ["عدد أيام التدريب", "16mm"], ["التاريخ", "26mm"], ["عدد المعلمين المستهدفين", "18mm"]], D.intp, [{ f: r => ptEsc(r.prog), r: 1 }, { f: r => ptEsc(r.by) }, { f: r => ptEsc(r.job) }, { f: r => maAr(r.days || "") }, { f: r => pgD(r.date), blank: PG_DTB }, { f: r => maAr(maArr(r.att).length || r.n || "") }], 10) + pgNote(["لا بد من تطابق السجل مع توقيع المعلمين على حضور البرنامج المدرج في الملف.", "البرامج المهنية التي يتم تنظيمها من قبل المدرسة وليس من قبل جهة أخرى.", "البرامج المنفذة من غير الزيارات التبادلية."]));
  const crs = (kind) => [...pgCourses(D, kind), ...maArr(D.man[kind])];
  if (id === "ext") return P("النمو المهني المنفذ خارج المدرسة", "مستفيد", pgTbl([["اسم البرنامج"], ["اسم المستفيد", "38mm"], ["الجهة المنفذة", "30mm"], ["عدد أيام التدريب", "16mm"], ["التاريخ", "26mm"]], crs("ext"), [{ f: r => ptEsc(r.t), r: 1 }, { f: r => ptEsc(r.tn) }, { f: r => ptEsc(r.ent) }, { f: r => maAr(r.days || "") }, { f: r => pgD(r.date), blank: PG_DTB }], 10) + pgNote(["البرامج المهنية التي يتم تنظيمها من قبل جهة أخرى (خارجي) كمستفيد — يُدخلها المعلم من بوابته مع صورة الشهادة وتُعتمد من الإدارة."]));
  if (id === "open") return P("النمو المهني للمعلمين", "مفتوح", pgTbl([["اسم المعلم", "40mm"], ["اسم البرنامج"], ["الجهة المنفذة", "30mm"], ["التاريخ", "26mm"], ["عدد أيام البرنامج", "16mm"]], crs("open"), [{ f: r => ptEsc(r.tn), r: 1 }, { f: r => ptEsc(r.t), r: 1 }, { f: r => ptEsc(r.ent) }, { f: r => pgD(r.date), blank: PG_DTB }, { f: r => maAr(r.days || "") }], 15) + pgNote(["حفظ صورة من مشهد الحضور للمتدرب (مرفقة في ملف المعلم الإلكتروني)."]));
  if (id === "test") { const L = crs("test"); const rows = pgRows(L, [{ f: r => ptEsc(r.tn), r: 1 }, ...PG_CAT.map(([k]) => ({ f: r => `<span class="ci ${r.cat === k ? "on" : ""}"></span>`, blank: `<span class="ci"></span>` })), { f: r => pgDay(r.date) }, { f: r => pgD(r.date), blank: PG_DTB }, { f: r => ptEsc(r.t + (r.note ? " — " + r.note : "")) }], 15);
    return P("النمو المهني للمعلمين", "تخصصي – إثرائي – تربوي", `<table><thead><tr><th rowspan="2" style="width:8mm">م</th><th rowspan="2" style="width:44mm">اسم المعلم</th><th colspan="3">نوع الاختبارات / البرامج</th><th rowspan="2" style="width:16mm">اليوم</th><th rowspan="2" style="width:26mm">التاريخ</th><th rowspan="2">ملاحظات</th></tr><tr>${PG_CAT.map(c => `<th style="width:13mm">${c[1]}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>` + pgNote(["يتضمن الاختبارات والبرامج النوعية المعدة من إدارة التعليم للمعلمين وفق تصنيف (تخصصي – تربوي – إثرائي)."])); }
  if (id === "att") { const L = []; D.intp.forEach(p => maArr(p.att).forEach(tk => { const t = TS.find(x => x.tk === tk); const g = ptObj(ptObj(ptObj(D.t[tk]).sig)["in_" + p.id]); L.push({ n: t ? t.name : tk, p, sig: g.img }); }));
    const pages = []; for (let i = 0; i < Math.max(L.length, 1); i += 20) pages.push(pgPage(D, no, "تقرير حضور منسوبي المدرسة للبرامج المهنية", i ? "تابع" : "", `<table><thead><tr><th style="width:8mm">م</th><th style="width:40mm">الاسم</th><th>اسم البرنامج</th><th style="width:20mm">مكان البرنامج</th><th style="width:12mm">مدته</th><th style="width:24mm">تاريخه</th><th style="width:22mm">منفذه</th><th style="width:20mm">التوقيع</th></tr></thead><tbody>${pgRows(L.slice(i, i + 20), [{ f: r => ptEsc(r.n), r: 1 }, { f: r => ptEsc(r.p.prog), r: 1 }, { f: r => ptEsc(r.p.place || "المدرسة") }, { f: r => maAr(r.p.days || "") }, { f: r => pgD(r.p.date), blank: PG_DTB }, { f: r => ptEsc(r.p.by) }, { f: r => r.sig ? `<img src="${r.sig}" style="height:7mm">` : "" }], 20, i + 1)}</tbody></table>`)); return pages; }
  if (id === "grp") { const G = (D.grp.length ? D.grp : pgAutoGroups(D)).filter(g => g && g.spec); return (G.length ? G : [{ spec: "", m: [] }]).map((g, gi) => { const M = maArr(g.m).map(tk => TS.find(x => x.tk === tk)).filter(Boolean); const rows = [...M]; while (rows.length < 12) rows.push(null); const sg = M.filter(t => ptObj(ptObj(ptObj(D.t[t.tk]).sig)["grp"]).img).length;
    return pgPage(D, no, `مجتمع التعلم المهني — ${ptEsc(g.spec || "..........")}`, G.length > 1 ? `${maAr(gi + 1)} من ${maAr(G.length)}` : "", `<table class="kv"><tr><td class="k">المجتمع / التخصص</td><td><b style="color:${PG_INK};font-size:12px">${ptEsc(g.spec || "")}</b></td><td class="k">عدد الأعضاء</td><td>${maAr(M.length)}</td><td class="k">وقّع إلكترونياً</td><td>${maAr(sg)} / ${maAr(M.length)}</td></tr><tr><td class="k">منسق المجتمع</td><td colspan="5" class="r">${ptEsc(g.lead || (M[0] ? M[0].name : ""))}</td></tr></table>
<table style="margin-top:4mm"><thead><tr><th style="width:8mm">م</th><th>اسم المعلم</th><th style="width:34mm">التخصص</th><th style="width:40mm">التوقيع الإلكتروني بالعلم</th><th style="width:26mm">تاريخ التوقيع</th></tr></thead><tbody>${rows.map((t, k) => { const g2 = t ? ptObj(ptObj(ptObj(D.t[t.tk]).sig)["grp"]) : {}; return `<tr><td class="n">${maAr(k + 1)}</td><td class="r">${t ? `<b>${ptEsc(t.name)}</b>` : ""}</td><td>${t ? ptEsc(pgSpecOf(D, t)) : ""}</td><td>${g2.img ? `<img src="${g2.img}" style="height:8mm">` : ""}</td><td class="dt">${g2.at ? pgHij(maKey(new Date(g2.at))) : ""}</td></tr>`; }).join("")}</tbody></table>
${(() => { const AD = Object.values(D.t).map(x => ptObj(x)).filter(x => ptObj(ptObj(x.sig).grp_adm).img); return AD.length ? `<table style="margin-top:3mm"><thead><tr><th colspan="${Math.min(AD.length, 4)}">اطلاع الإداريين وتوقيعهم</th></tr></thead><tbody>${Array.from({ length: Math.ceil(AD.length / 4) }).map((_, r) => `<tr>${AD.slice(r * 4, r * 4 + 4).map(x => `<td style="height:auto;padding:2mm"><b style="font-size:9.5px">${ptEsc(x.name || "")}</b><br><img src="${ptObj(x.sig).grp_adm.img}" style="height:8mm"></td>`).join("")}</tr>`).join("")}</tbody></table>` : ""; })()}<div class="nt" style="margin-top:4mm"><b>الموضوعات المقترح مناقشتها</b><div style="white-space:pre-wrap;min-height:22mm">${ptEsc(g.topics || "")}</div></div>`); }); }
  if (id === "self") { const tks = Object.keys(D.t).filter(tk => ptVals(ptObj(D.t[tk]).self).length || ptObj(ptObj(D.t[tk]).sig).self); const list = tks.length ? tks : [null];
    return list.map(tk => { const x = tk ? ptObj(D.t[tk]) : {}; const L = ptVals(x.self).sort((a, b) => String(a.date).localeCompare(String(b.date))); const sg = ptObj(ptObj(x.sig).self);
      return pgPage(D, no, "قرار التطوير الذاتي للمعلم", "", `<div class="let"><div style="display:flex;justify-content:space-between;font-weight:800;color:${PG_DK}"><span>المكرم المعلم / ${tk ? ptEsc(x.name) : "......................................."}</span><span>وفقه الله</span></div>السلام عليكم ورحمة الله وبركاته، وبعد:<br>${ptEsc(T.selfDec)}</div><div style="height:4mm"></div>${pgTbl([["البرنامج / الدورة", "60mm"], ["تاريخه", "28mm"], ["أهم المهارات المكتسبة والمنفذة"]], L, [{ f: r => ptEsc(r.t), r: 1 }, { f: r => pgD(r.date), blank: PG_DTB }, { f: r => ptEsc(r.skills), r: 1 }], 6).replace(/<td /g, '<td style="height:12mm" ')}`, `<div class="sgb">${pgBox("المعلم", tk ? x.name : "", sg.img)}${pgMgr(D)}</div>`); }); }
  const dec = (k, ttl, subj, hl) => { const d = ptObj(D.dec[k]); return P(ttl, "", `<div class="meta"><span>الرقم: <b>${ptEsc(d.no || "..............")}</b></span><span>التاريخ: <b>${d.date ? pgHij(d.date) : "....../....../١٤٤....هـ"}</b></span><span>المرفقات: <b>${ptEsc(d.att || "..............")}</b></span></div><div class="let"><span class="sb">بشأن: ${subj}</span><br><b style="color:${PG_DK}">الزملاء معلمي المدرسة / وفقهم الله</b><br>السلام عليكم ورحمة الله وبركاته، وبعد:<br>${ptEsc(T.decBase)}<div class="hl">${hl}</div><div style="text-align:center;font-weight:800;color:${PG_DK};font-size:14px">شاكرين لكم تعاونكم</div></div>`, `<div class="sgb">${pgMgr(D)}<span style="font-size:9.5px;color:#9a3412;line-height:2">◆ صورة لكل معلم مع التحية والتقدير.<br>◆ صورة في ملف القرارات والتكاليف.</span></div>`); };
  if (id === "apldec") return dec("apl", "قرار تنفيذ الدروس التطبيقية", `جدول الدروس التطبيقية للعام الدراسي ${ptEsc(D.cfg.year)}`, "فقد تقرر تكليفكم في برنامج الدروس التطبيقية حسب الجدول المرفق؛ بهدف التنمية المهنية لمنسوبي المدرسة.");
  if (id === "apl") { const L = D.apl; const pages = []; for (let i = 0; i < Math.max(L.length, 1); i += 18) pages.push(pgPage(D, no, "سجل تنفيذ الدروس التطبيقية", i ? "تابع" : "", pgTbl([["المعلم المنفذ", "36mm"], ["اليوم", "15mm"], ["التاريخ", "24mm"], ["الصف", "14mm"], ["المادة", "18mm"], ["الحصة", "12mm"], ["المعلمون المستهدفون بالزيارة"], ["مقر التنفيذ", "20mm"]], L.slice(i, i + 18), [{ f: r => ptEsc(r.tn), r: 1 }, { f: r => pgDay(r.date) }, { f: r => pgD(r.date), blank: PG_DTB }, { f: r => ptEsc(r.cls) }, { f: r => ptEsc(r.subj) }, { f: r => maAr(r.p || "") }, { f: r => ptEsc(r.tgs || maArr(r.tg).join("، ")), r: 1 }, { f: r => ptEsc(r.place) }], 18).replace("<tbody>", "<tbody>"))); return pages; }
  if (id === "plc") { const L = Object.values(D.plc).sort((a, b) => String(a.date).localeCompare(String(b.date))); return (L.length ? L : [{}]).map(s => pgPage(D, no, "تقرير جلسة مجتمع التعلم المهني", "", `<table class="kv"><tr><td class="k">موضوع الجلسة</td><td class="r">${ptEsc(s.topic || "")}</td><td class="k">أوعية وأدوات التطوير المهني</td><td>${ptEsc(s.kind || "")}</td></tr><tr><td class="k">مقر التنفيذ</td><td>${ptEsc(s.place || "")}</td><td class="k">نوع الفئة المستهدفة (التخصص)</td><td>${ptEsc(s.spec || "")}</td></tr><tr><td class="k">عدد الحاضرين</td><td>${maAr(maArr(s.att).length || s.pres || "")}</td><td class="k">عدد الغائبين</td><td>${maAr(s.abs || "")}</td></tr><tr><td class="k">اليوم</td><td>${pgDay(s.date)}</td><td class="k">التاريخ</td><td>${pgD(s.date)}</td></tr></table>
    <table style="margin-top:3mm"><tr><th colspan="2" class="bnd">أهداف الجلسة</th></tr>${[0, 1, 2].map(i => `<tr><td class="n">${maAr(i + 1)}</td><td class="r">${ptEsc(maArr(s.goals)[i] || "")}</td></tr>`).join("")}</table>
    <table style="margin-top:3mm"><tr><th colspan="2">نتائج الجلسة</th></tr>${[0, 1, 2].map(i => `<tr><td class="n">${maAr(i + 1)}</td><td class="r">${ptEsc(maArr(s.res)[i] || "")}</td></tr>`).join("")}</table>
    <table style="margin-top:3mm"><tr><th colspan="6" class="bnd">الحاضرون</th></tr><tr><th>م</th><th>الاسم</th><th>التوقيع</th><th>م</th><th>الاسم</th><th>التوقيع</th></tr>${(() => { const A = maArr(s.att).map(tk => (TS.find(t => t.tk === tk) || { name: tk }).name); const n = Math.max(4, Math.ceil(A.length / 2)); return Array.from({ length: n }, (_, i) => `<tr><td class="n">${maAr(i + 1)}</td><td class="r">${ptEsc(A[i] || "")}</td><td></td><td class="n">${maAr(i + n + 1)}</td><td class="r">${ptEsc(A[i + n] || "")}</td><td></td></tr>`).join(""); })()}</table>
    <div class="nt"><b>أوعية التطوير المهني</b>◆ التدريب المصغر، تدريب الأقران، البحث الإجرائي، ورشة تدريبية، لقاءات واجتماعات، بحث الدرس... وغيرها.</div>`, `<div class="sgb">${pgBox("المنفذ", s.by || "", "")}${pgMgr(D)}</div>`)); }
  if (id === "rep") { const L = Object.values(D.rep).sort((a, b) => String(a.date).localeCompare(String(b.date))); return (L.length ? L : [{ topic: "مجتمعات التعلم المهنية", gGoal: "دعم وتفعيل مجتمعات التعلم المهنية بالمدرسة", sGoal: "إبراز دور المدير في دعم تكوين مجتمعات التعلم المهنية", kpi: "عقد ورش عمل لمعلمي التخصص والبدء بتكوين مجتمعات تعلم مهنية لكل تخصص", goals: "إبراز دور مجتمعات التعلم المهنية وأهميتها – تطوير الهيئة التعليمية وحل المشكلات وإيجاد الطرق المناسبة", pos: "إحساس المعلمين بأهمية مجتمعات التعلم ودورها في تطوير وتحسين العملية التعليمية", recs: ["عقد لقاءات وورش عمل للتخصصات", "رفع التقارير لمدير المدرسة", "العمل على تذليل الصعوبات والعمل الجماعي بين المعلمين"], style: ["ورشة عمل"] }]).map(r => pgPage(D, no, "تقرير برنامج", "نموذج تقرير تنفيذ برنامج مهني", `<table class="kv"><tr><td class="k">موضوع البرنامج</td><td class="r" colspan="5">${ptEsc(r.topic || "")}</td></tr><tr><td class="k">الهدف العام</td><td class="r" colspan="5">${ptEsc(r.gGoal || "")}</td></tr><tr><td class="k">الهدف الخاص</td><td class="r" colspan="5">${ptEsc(r.sGoal || "")}</td></tr><tr><td class="k">مؤشر الإنجاز</td><td class="r" colspan="5">${ptEsc(r.kpi || "")}</td></tr>
    <tr><td class="k" rowspan="2">زمن التنفيذ (الفصل)</td><th>التاريخ</th><th>المستهدفون</th><th>الفئة</th><th>العدد</th><th>مدة البرنامج</th></tr><tr><td>${pgD(r.date)}</td><td>${ptEsc(r.tgt || "")}</td><td>${ptEsc(r.cat || "")}</td><td>${maAr(r.n || "")}</td><td>${ptEsc(r.dur || "")}</td></tr>
    <tr><td class="k">أسلوب التنفيذ</td><td class="r" colspan="5" style="font-size:9.5px">${PG_STYLES.map(x => `<span class="ci ${maArr(r.style).includes(x) ? "on" : ""}"></span>${x}`).join(" &nbsp;")}</td></tr><tr><td class="k">أهداف البرنامج</td><td class="r" colspan="5">${ptEsc(r.goals || "")}</td></tr><tr><td class="k">الإيجابيات</td><td class="r" colspan="5">${ptEsc(r.pos || "")}</td></tr>
    ${[0, 1, 2].map(i => `<tr>${i === 0 ? `<td class="k" rowspan="3">التوصيات</td>` : ""}<td class="r" colspan="5"><span class="ci on" style="background:${PG_GD};border-color:${PG_GD};color:#fff;width:4mm;height:4mm;font-size:7px;text-align:center">${maAr(i + 1)}</span> ${ptEsc(maArr(r.recs)[i] || "")}</td></tr>`).join("")}</table>
    <table style="margin-top:3mm"><tr><th>اسم منفذ البرنامج</th><th style="width:40mm">العمل المكلف به</th><th style="width:30mm">التوقيع</th></tr>${(maArr(r.exec).length ? r.exec : [{}]).map(e => `<tr><td class="r">${ptEsc(e.n || "")}</td><td>${ptEsc(e.task || "")}</td><td></td></tr>`).join("")}</table>`)); }
  if (id === "sum") { const n = TS.length; const ranks = PG_RANKS.map(r => TS.filter(t => ptObj(D.t[t.tk]).rank === r).length); const lic = TS.filter(t => ptObj(D.t[t.tk]).lic).length; const cAll = Object.values(D.t).reduce((a, x) => a + Object.values(ptObj(x.c)).filter(c => c && c.st === "a").length, 0); const days = TS.reduce((a, t) => a + pgHours(D, t.tk), 0);
    const top = TS.map(t => ({ n: t.name, d: pgHours(D, t.tk), c: Object.values(ptObj(ptObj(D.t[t.tk]).c)).filter(c => c && c.st === "a").length })).filter(x => x.c).sort((a, b) => b.d - a.d).slice(0, 12);
    return P("لوحة مؤشرات النمو المهني", "خلاصة توثيقية", `<div class="cc"><div><b>${maAr(n)}</b><small>معلماً في السجل</small></div><div><b>${maAr(lic)}</b><small>لديهم رخصة مهنية مسجلة</small></div><div><b>${maAr(cAll)}</b><small>برنامجاً معتمداً</small></div><div><b>${maAr(days)}</b><small>يوماً تدريبياً</small></div></div>
      <div class="cc">${PG_RANKS.map((r, i) => `<div><b>${maAr(ranks[i])}</b><small>رتبة ${r}</small></div>`).join("")}</div><div class="cc"><div><b>${maAr(D.intp.length)}</b><small>برنامجاً داخل المدرسة</small></div><div><b>${maAr(Object.keys(D.plc).length)}</b><small>جلسة مجتمع تعلم</small></div><div><b>${maAr(D.apl.length)}</b><small>درساً تطبيقياً</small></div><div><b>${maAr((D.grp.length ? D.grp : pgAutoGroups(D)).length)}</b><small>مجموعة تعلم</small></div></div>
      <h2><b>✦</b>الأكثر نمواً مهنياً<span class="ln"></span></h2>${pgTbl([["المعلم"], ["البرامج المعتمدة", "30mm"], ["الأيام التدريبية", "30mm"]], top, [{ f: r => ptEsc(r.n), r: 1 }, { f: r => maAr(r.c) }, { f: r => maAr(r.d) }], 6)}`); }
  return [];
}

function pgPrint(D, ids, cover = true) { const vis = PG_SECS.filter(([id]) => !D.cfg.hide[id]); let no = 0; const parts = []; const toc = [];
  vis.forEach(([id, l]) => { no++; const pg = pgSecPages(D, id, no); if (ids && !ids.includes(id)) return; parts.push({ id, l, no, pg }); });
  let pn = (cover ? 2 : 0); const body = parts.map(p => { const html = p.pg.map(h => { pn++; return h.replace("@P@", maAr(pn)); }).join(""); toc.push({ ...p, at: pn - p.pg.length + 1, to: pn }); return html; }).join("");
  const cv = `<section class="cv"><div class="c1"></div><div class="c2"></div><div class="c3"></div><div class="ring"></div><div class="lg"><img src="${MOE_LOGO}"></div><div class="mn">المملكة العربية السعودية • وزارة التعليم<br>${SP.region}</div><div class="tl"><small>سجل</small><b>النمو المهني</b></div><div class="yr">للعام الدراسي ${ptEsc(D.cfg.year)}</div><div class="bt"><div>المدرسة<b>${SP.name}</b></div><div>مدير المدرسة<b>${ptEsc(D.team[0] && D.team[0].n || "")}</b></div><div>مسؤول السجل<b>${ptEsc(D.cfg.resp || ".................................")}</b></div></div><div class="bb"></div></section>`;
  const tocP = `<section class="pp">${pgHd(D)}<h2><b>◆</b>محتويات سجل النمو المهني<span class="ln"></span></h2><table><thead><tr><th style="width:8mm">م</th><th>المحتويات</th><th style="width:22mm">الصفحة</th></tr></thead><tbody>${toc.map((t, i) => `<tr><td class="n">${maAr(i + 1)}</td><td class="r">${t.l}</td><td><b style="color:${PG_GD}">${t.at === t.to ? maAr(t.at) : `${maAr(t.at)} – ${maAr(t.to)}`}</b></td></tr>`).join("")}</tbody></table><div class="ft"><b>سجل النمو المهني</b><span>${SP.name}</span><i>${maAr(2)}</i></div></section>`;
  const back = `<section class="bk"><div class="lg"><img src="${MOE_LOGO}"></div><h1>سجل النمو المهني</h1><p>${SP.name}<br>${SP.region} • العام الدراسي ${ptEsc(D.cfg.year)}</p></section>`;
  const html = (cover ? cv + tocP : "") + body + (cover ? back : "");
  printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>سجل النمو المهني</title><link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;600;700;800&family=Noto+Naskh+Arabic:wght@400;700&display=swap" rel="stylesheet"><style>${PG_PCSS}</style></head><body>${html}<script>(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>print(),900))</script></body></html>`); }

function PgPick({ TS, sel, onChange, label = "اختر المعلمين" }) { const [q, setQ] = useState(""); const S = new Set(maArr(sel));
  return <div className="grid gap-1"><div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 12.5 }}>{label} ({maAr(S.size)})</b><input className="ma-inp" style={{ flex: "1 1 160px", height: 32 }} placeholder="🔎 بحث…" value={q} onChange={e => setQ(e.target.value)} /><button className="ma-btn" style={{ padding: "2px 10px" }} onClick={() => onChange(TS.map(t => t.tk))}>الكل</button><button className="ma-btn" style={{ padding: "2px 10px" }} onClick={() => onChange([])}>لا أحد</button></div>
    <div style={{ maxHeight: 150, overflow: "auto" }}>{TS.filter(t => !q || cvNorm(t.name).includes(cvNorm(q))).map(t => <button key={t.tk} className={`pg-chip ${S.has(t.tk) ? "on" : ""}`} onClick={() => { const n = new Set(S); n.has(t.tk) ? n.delete(t.tk) : n.add(t.tk); onChange([...n]); }}>{S.has(t.tk) ? "✓ " : ""}{t.name.split(" ").slice(0, 3).join(" ")}</button>)}</div></div>; }

const ND_AREA = { tch: "التدريس والممارسات الصفية", ass: "التقويم", ai: "التقنية والذكاء الاصطناعي", spc: "تخصصي", inc: "الموهبة وصعوبات التعلم", wel: "الرعاية والوقاية", soft: "المهارات الشخصية والإدارية", prof: "المسار المهني" };

const ndSel = (D, tk) => maArr(ptObj(ptObj(D.t[tk]).needs).sel).filter(s => s && ndOf(s.id));

const NdAdd = ({ have, onAdd, label = "➕ إضافة برنامج" }) => <select className="ma-inp" style={{ width: "auto", minWidth: 190, padding: "4px 8px", fontSize: 12.5 }} value="" onChange={e => e.target.value && onAdd(e.target.value)}>
  <option value="">{label}</option>{Object.entries(ND_PROV).map(([k, P]) => <optgroup key={k} label={`${P.l} — ${P.s}`}>{ND_CAT.filter(p => p[2] === k && !have.includes(p[0])).map(p => <option key={p[0]} value={p[0]}>{p[1]}</option>)}</optgroup>)}</select>;

const ndCount = D => { const M = {}; D.TS.forEach(t => ndSel(D, t.tk).forEach(s => { (M[s.id] = M[s.id] || []).push({ tk: t.tk, n: t.name, pri: s.pri }); })); return M; };

function NdAdmin({ D, setT, toast }) {
  const [q, setQ] = useState(""); const [fp, setFp] = useState(""); const [view, setView] = useState("t");
  const save = (tk, sel, extra = {}) => setT(tk, "needs", { ...ptObj(ptObj(D.t[tk]).needs), sel, at: Date.now(), by: "الإدارة", ...extra });
  const M = ndCount(D); const filled = D.TS.filter(t => ndSel(D, t.tk).length).length; const byT = D.TS.filter(t => ptObj(ptObj(D.t[t.tk]).needs).src === "t" || ndSel(D, t.tk).some(s => s.src === "t")).length;
  const top = Object.entries(M).sort((a, b) => b[1].length - a[1].length);
  const autoAll = () => { const empty = D.TS.filter(t => !ndSel(D, t.tk).length); if (!empty.length) return toast("كل المعلمين لديهم احتياجات"); if (!window.confirm(`اقتراح تلقائي لـ ${maAr(empty.length)} معلم ليس لديهم احتياجات؟ (يمكنك التعديل بعدها)`)) return; empty.forEach(t => save(t.tk, ndSuggest(D, t))); toast(`✨ اقتُرحت البرامج لـ ${maAr(empty.length)} معلم`); };
  const V = D.TS.filter(t => (!q.trim() || t.name.includes(q.trim())) && (!fp || ndSel(D, t.tk).some(s => s.id === fp)));
  return <div className="grid gap-2">
    <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>{[["المعلمون", D.TS.length, PG_INK], ["حُددت احتياجاتهم", filled, "#15803d"], ["حددها المعلم بنفسه", byT, "#0e7490"], ["برامج مطلوبة", top.length, "#a16207"]].map(([l, n, c]) => <div key={l} className="pg-card" style={{ padding: "8px 12px", borderTop: `4px solid ${c}` }}><b style={{ fontSize: 22, color: c }}>{maAr(n)}</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{l}</div></div>)}</div>
    <div className="flex gap-2 flex-wrap items-center"><button className={`pg-chip ${view === "t" ? "on" : ""}`} onClick={() => setView("t")}>👤 حسب المعلم</button><button className={`pg-chip ${view === "p" ? "on" : ""}`} onClick={() => setView("p")}>📚 حصر البرامج حسب الجهة</button>
      <button className="ma-btn" onClick={autoAll}>✨ اقتراح تلقائي لمن لم تُحدد احتياجاته</button></div>
    {view === "t" && <>
      <div className="flex gap-2 flex-wrap"><input className="ma-inp" style={{ flex: "1 1 180px" }} placeholder="🔎 بحث باسم المعلم" value={q} onChange={e => setQ(e.target.value)} /><select className="ma-inp" style={{ flex: "0 1 260px" }} value={fp} onChange={e => setFp(e.target.value)}><option value="">كل البرامج</option>{top.map(([id, a]) => <option key={id} value={id}>{ndOf(id)[1]} ({maAr(a.length)})</option>)}</select></div>
      {V.map((t, i) => { const S = ndSel(D, t.tk); const X = ptObj(D.t[t.tk]); const nd = ptObj(X.needs); const sg = ptObj(ptObj(X.sig).needs).img;
        return <div key={t.tk} className="pg-card" style={{ padding: 10, display: "grid", gap: 6 }}>
          <div className="flex gap-2 items-center flex-wrap"><b style={{ color: PG_INK }}>{maAr(i + 1)}.</b><b>{t.name}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 800 }}>{X.spec || t.spec || "—"}{ndYears(t) != null ? ` • ${maAr(ndYears(t))} سنة خبرة` : ""}{t.hl === false ? " • لم يحصل على الرخصة" : ""}</span>
            {S.some(s => s.src === "t") ? <span className="pg-st" style={{ background: "#e0f2fe", color: "#0369a1" }}>🙋 حدّدها المعلم</span> : S.length ? <span className="pg-st" style={{ background: "#f1f5f9", color: "#475569" }}>✨ مقترحة</span> : null}{sg && <span className="pg-st" style={{ background: "#dcfce7", color: "#15803d" }}>✍️ وقّع</span>}
            <span style={{ marginInlineStart: "auto" }} className="flex gap-1"><button className="ma-btn" style={{ padding: "2px 9px" }} title="اقتراح حسب التخصص والخبرة والرخصة" onClick={() => save(t.tk, ndSuggest(D, t))}>✨ اقتراح</button></span></div>
          <div className="flex gap-1 flex-wrap items-center">{S.map(s => <NdTag key={s.id} id={s.id} pri={s.pri} onClick={() => save(t.tk, S.map(x => x.id === s.id ? { ...x, pri: x.pri % 3 + 1 } : x))} onDel={() => save(t.tk, S.filter(x => x.id !== s.id))} />)}<NdAdd have={S.map(s => s.id)} onAdd={id => save(t.tk, [...S, { id, pri: 2, src: "a" }])} /></div>
          {nd.other && <div style={{ fontSize: 12.5, fontWeight: 700, color: "#334155" }}>📝 احتياجات أخرى: {nd.other}</div>}</div>; })}</>}
    {view === "p" && <div className="grid gap-2">{Object.entries(ND_PROV).map(([k, P]) => <div key={k} className="pg-card" style={{ padding: 10, borderInlineStart: `5px solid ${P.c}` }}><b style={{ color: P.c }}>{P.l}</b> <span className="pg-st" style={{ background: P.bg, color: P.c }}>{P.s} • {P.pf}</span>
      <div className="grid gap-1" style={{ marginTop: 6 }}>{ND_CAT.filter(p => p[2] === k).map(p => { const a = M[p[0]] || []; return <div key={p[0]} className="pg-item" style={{ opacity: a.length ? 1 : .6 }}><span style={{ minWidth: 34, textAlign: "center", fontWeight: 900, fontSize: 16, color: a.length ? P.c : "#94a3b8" }}>{maAr(a.length)}</span><div style={{ minWidth: 0 }}><b>{p[1]}</b>{p[4] && <span style={{ fontSize: 11.5, color: "#64748b", fontWeight: 800 }}> • {p[4]} ساعة</span>}<div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{ND_AREA[p[3]]} — {p[5]}</div>{a.length > 0 && <div style={{ fontSize: 12, fontWeight: 800, color: "#334155" }}>{a.map(x => x.n.split(" ").slice(0, 2).join(" ")).join("، ")}</div>}</div><span /></div>; })}</div></div>)}
      <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", lineHeight: 1.9 }}>🔗 التسجيل: برامج المعهد الوطني عبر منصة «نمو» وFutureX بحساب المعلم • برامج معهد الإدارة العامة مجانية ومعتمدة عبر منصة «إثرائي» • أسماء دورات معهد الإدارة هنا وفق مجالات المنصة، فتأكد من العنوان الدقيق والموعد عند التسجيل.</div></div>}
  </div>;
}

function PgAdmin({ by = "الإدارة" }) {
  const [D, setD] = useState(null); const [sec, setSec] = useState("intro"); const [msg, setMsg] = useState(""); const [ed, setEd] = useState(null); const [prev, setPrev] = useState(null); const [pick, setPick] = useState(null);
  const load = () => pgLoad().then(setD); useEffect(() => { load(); vsLoad().catch(() => {}); }, []);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 2600); };
  if (!D) return <div className="ma-card p-10 text-center font-bold" style={{ color: "#94a3b8" }}>⏳ جارٍ تحميل سجل النمو المهني…</div>;
  const put = async (path, v, key) => { const ok = await maPut(`${PG_NODE}/${path}`, v); toast(ok ? "✅ حُفظ" : "⚠️ تعذّر الحفظ"); return ok; };
  const setK = (k, v) => { setD(x => ({ ...x, [k]: v })); put(k, v); };
  const setCfg = (k, v) => { const c = { ...D.cfg, [k]: v }; setD(x => ({ ...x, cfg: c })); put(`cfg/${k}`, v); };
  const setTxt = (k, v) => { const t = { ...D.cfg.txt, [k]: v }; setD(x => ({ ...x, cfg: { ...x.cfg, txt: t } })); put(`cfg/txt/${k}`, v); };
  const setT = (tk, k, v) => { setD(x => ({ ...x, t: { ...x.t, [tk]: { ...ptObj(x.t[tk]), [k]: v } } })); put(`t/${tk}/${k}`, v); };
  const setC = (tk, id, p) => { setD(x => { const T0 = ptObj(x.t[tk]); return { ...x, t: { ...x.t, [tk]: { ...T0, c: { ...ptObj(T0.c), [id]: { ...ptObj(ptObj(T0.c)[id]), ...p } } } } }; }); Object.entries(p).forEach(([k, v]) => maPut(`${PG_NODE}/t/${tk}/c/${id}/${k}`, v)); toast("✅ تم"); };
  const hide = id => setCfg("hide", { ...D.cfg.hide, [id]: !D.cfg.hide[id] });
  const vis = PG_SECS.filter(([id]) => !D.cfg.hide[id]); const noOf = id => vis.findIndex(x => x[0] === id) + 1;
  const pend = pgPending(D); const TN = D.TS.map(t => t.name); const dl = <datalist id="pg-tn">{[...TN, ...D.staff.map(s => s.name)].map(n => <option key={n} value={n} />)}</datalist>;
  const S = PG_SECS.find(x => x[0] === sec);
  const courseList = kind => { const L = pgCourses(D, kind, true); return <div className="grid gap-2">{!L.length && <div style={{ color: "#94a3b8", fontWeight: 800, fontSize: 13 }}>لم يُدخل المعلمون شيئاً بعد في هذا القسم — يُدخلونه من بوابة المعلم «📗 سجلي المهني».</div>}
    {L.map(c => <div key={c.tk + c.id} className="pg-item"><span className="pg-st" style={{ background: c.st === "a" ? "#dcfce7" : c.st === "r" ? "#fee2e2" : "#fef3c7", color: c.st === "a" ? "#15803d" : c.st === "r" ? "#b91c1c" : "#92400e" }}>{c.st === "a" ? "✓ معتمد" : c.st === "r" ? "↩ مُعاد" : "⏳ بانتظار"}</span>
      <div style={{ minWidth: 0 }}><b>{c.t}</b><div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>👤 {c.tn} • {c.ent || "—"} • {c.days ? `${maAr(c.days)} يوم` : ""} • {c.date ? pgHij(c.date) : ""}{c.cat ? ` • ${(PG_CAT.find(x => x[0] === c.cat) || [0, ""])[1]}` : ""}</div>{c.rn && <div style={{ fontSize: 12, color: "#b91c1c", fontWeight: 800 }}>ملاحظة الإدارة: {c.rn}</div>}</div>
      <div className="flex gap-1 items-center">{c.img && <img src={c.img} alt="الشهادة" onClick={() => setPrev(c.img)} style={{ height: 44, borderRadius: 8, cursor: "zoom-in", border: "1px solid #e2e8f0" }} />}{c.st !== "a" && <button className="ma-btn pri" style={{ padding: "3px 10px" }} onClick={() => setC(c.tk, c.id, { st: "a", ab: by, aat: Date.now() })}>✓ اعتماد</button>}{c.st !== "r" && <button className="ma-btn" style={{ padding: "3px 10px", color: "#b91c1c" }} onClick={() => { const n = window.prompt("سبب الإعادة للمعلم:", c.rn || ""); if (n != null) setC(c.tk, c.id, { st: "r", rn: n }); }}>↩ إعادة</button>}</div></div>)}
    <details><summary style={{ fontWeight: 900, cursor: "pointer", color: PG_INK }}>➕ إضافة يدوية من الإدارة</summary><PgTable rows={maArr(D.man[kind])} onChange={v => { setD(x => ({ ...x, man: { ...x.man, [kind]: v } })); put(`man/${kind}`, v); }} cols={[{ k: "tn", l: "المعلم", dl: "pg-tn", w: 180 }, { k: "t", l: "البرنامج" }, { k: "ent", l: "الجهة", w: 130 }, { k: "days", l: "الأيام", t: "num", w: 70 }, { k: "date", l: "التاريخ", t: "date", w: 140 }, ...(kind === "test" ? [{ k: "cat", l: "النوع", t: "sel", o: PG_CAT, w: 100 }] : [])]} /></details></div>; };
  const body = (() => { switch (sec) {
    case "intro": return <div className="grid gap-2">{[["intro", "المقدمة"], ["vision", "الرؤية"], ["mission", "الرسالة"]].map(([k, l]) => <label key={k} className="grid gap-1" style={{ fontWeight: 900, fontSize: 13 }}>{l}<textarea className="ma-inp" style={{ minHeight: 90, height: "auto", padding: 10, lineHeight: 1.9 }} defaultValue={D.cfg.txt[k]} onBlur={e => setTxt(k, e.target.value)} /></label>)}
      <label className="grid gap-1" style={{ fontWeight: 900, fontSize: 13 }}>القيم (كل قيمة في سطر)<textarea className="ma-inp" style={{ minHeight: 120, height: "auto", padding: 10, lineHeight: 1.9 }} defaultValue={maArr(D.cfg.txt.values).join("\n")} onBlur={e => setTxt("values", e.target.value.split("\n").map(s => s.trim()).filter(Boolean))} /></label></div>;
    case "goals": return <div className="grid gap-2">{[["gGoals", "الأهداف العامة"], ["sGoals", "الأهداف الخاصة"]].map(([k, l]) => <label key={k} className="grid gap-1" style={{ fontWeight: 900, fontSize: 13 }}>{l} (كل هدف في سطر)<textarea className="ma-inp" style={{ minHeight: 150, height: "auto", padding: 10, lineHeight: 1.9 }} defaultValue={maArr(D.cfg.txt[k]).join("\n")} onBlur={e => setTxt(k, e.target.value.split("\n").map(s => s.trim()).filter(Boolean))} /></label>)}</div>;
    case "team": return <PgTable rows={D.team} onChange={v => setK("team", v)} cols={[{ k: "n", l: "الاسم", dl: "pg-tn", w: 220 }, { k: "role", l: "الدور", w: 170 }, { k: "task", l: "المهمة الرئيسة" }]} />;
    case "plan": return <PgTable rows={D.plan} onChange={v => setK("plan", v)} cols={[{ k: "p", l: "البرنامج / النشاط" }, { k: "tgt", l: "الفئة المستهدفة", w: 140 }, { k: "date", l: "التاريخ", t: "date", w: 140 }, { k: "term", l: "الفصل", t: "sel", o: ["الأول", "الثاني", "الثالث"], w: 90 }, { k: "ent", l: "الجهة المنفذة", w: 130 }, { k: "note", l: "ملاحظات", w: 120 }]} />;
    case "comp": return <div className="grid gap-2"><b style={{ fontSize: 13, color: PG_INK }}>من بوابات المعلمين ({maAr(Object.values(D.t).reduce((a, x) => a + maArr(ptObj(x).comp).length, 0))})</b>{Object.entries(D.t).flatMap(([tk, x]) => maArr(ptObj(x).comp).map((c, i) => <div key={tk + i} className="pg-item"><span>🎓</span><div><b>{c.prog}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{x.name}{c.note ? ` • ${c.note}` : ""}</div></div><span /></div>))}
      <b style={{ fontSize: 13, color: PG_INK }}>إضافة يدوية</b><PgTable rows={maArr(D.man.comp)} onChange={v => { setD(x => ({ ...x, man: { ...x.man, comp: v } })); put("man/comp", v); }} cols={[{ k: "tn", l: "اسم المعلم", dl: "pg-tn", w: 220 }, { k: "prog", l: "اسم البرنامج" }, { k: "note", l: "ملاحظات", w: 160 }]} /></div>;
    case "needs": return <NdAdmin D={D} setT={setT} toast={toast} />;
    case "ranks": return <div style={{ overflowX: "auto" }}><table className="pg-tb" style={{ minWidth: 760 }}><thead><tr><th>م</th><th>المعلم</th><th>التخصص</th><th>الرتبة</th><th>رقم الرخصة</th><th>تاريخ الانتهاء</th><th>أيام التدريب المعتمدة</th></tr></thead><tbody>{D.TS.map((t, i) => { const x = ptObj(D.t[t.tk]); return <tr key={t.tk}><td style={{ fontWeight: 900, color: PG_INK, paddingTop: 10 }}>{maAr(i + 1)}</td><td style={{ fontWeight: 900, paddingTop: 10 }}>{t.name}</td><td><input defaultValue={x.spec || t.spec} onBlur={e => setT(t.tk, "spec", e.target.value)} /></td><td><select value={x.rank || ""} onChange={e => setT(t.tk, "rank", e.target.value)}><option value="">—</option>{PG_RANKS.map(r => <option key={r}>{r}</option>)}</select></td><td><input defaultValue={x.lic || ""} onBlur={e => setT(t.tk, "lic", e.target.value)} /></td><td><input type="date" defaultValue={x.exp || ""} onBlur={e => setT(t.tk, "exp", e.target.value)} /></td><td style={{ textAlign: "center", fontWeight: 900, paddingTop: 10 }}>{maAr(pgHours(D, t.tk))}</td></tr>; })}</tbody></table>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginTop: 6 }}>يُكمل كل معلم بياناته من بوابته، وتستطيع التعديل هنا. قائمة المعلمين من سجل الرخص المهنية في الموقع.</div></div>;
    case "free": return <PgTable rows={D.free} onChange={v => setK("free", v)} blank={{ role: "مدير المدرسة", kind: "bn" }} cols={[{ k: "role", l: "الدور", t: "sel", o: PG_FREE_ROLES, w: 160 }, { k: "prog", l: "اسم البرنامج" }, { k: "kind", l: "مدرب / مستفيد", t: "sel", o: [["tr", "مدرب"], ["bn", "مستفيد"]], w: 120 }, { k: "date", l: "التاريخ", t: "date", w: 140 }]} />;
    case "intp": return <div className="grid gap-2"><PgTable rows={D.intp} onChange={v => setK("intp", v.map(r => r.id ? r : { ...r, id: pgId() }))} cols={[{ k: "prog", l: "اسم البرنامج" }, { k: "by", l: "اسم المنفذ", dl: "pg-tn", w: 170 }, { k: "job", l: "عمله", w: 110 }, { k: "days", l: "الأيام", t: "num", w: 70 }, { k: "date", l: "التاريخ", t: "date", w: 140 }, { k: "place", l: "المكان", w: 110 }]} />
      {D.intp.filter(p => p.id).map((p, i) => <div key={p.id} className="pg-card" style={{ padding: 10 }}><b style={{ color: PG_INK }}>👥 الحضور: {p.prog || `برنامج ${maAr(i + 1)}`}</b> <small style={{ color: "#64748b", fontWeight: 800 }}>— يظهر للمعلم في بوابته للتوقيع على الحضور</small><PgPick TS={D.TS} sel={p.att} onChange={a => setK("intp", D.intp.map(x => x.id === p.id ? { ...x, att: a } : x))} /></div>)}</div>;
    case "ext": case "open": case "test": return courseList(sec);
    case "att": { const n = D.intp.reduce((a, p) => a + maArr(p.att).length, 0); return <div className="grid gap-2"><div style={{ fontWeight: 800, color: "#475569", fontSize: 13 }}>يُبنى تلقائياً من برامج «النمو المهني المنفذ بالمدرسة» وحضورها، ويظهر توقيع كل معلم بعد توقيعه من بوابته ({maAr(n)} حضور).</div>{D.intp.map(p => <div key={p.id} className="pg-item"><span>📋</span><div><b>{p.prog}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{maArr(p.att).map(tk => { const t = D.TS.find(x => x.tk === tk); const s = ptObj(ptObj(ptObj(D.t[tk]).sig)["in_" + p.id]).img; return `${s ? "✍️" : "⏳"} ${t ? t.name.split(" ").slice(0, 2).join(" ") : tk}`; }).join(" • ")}</div></div><span /></div>)}</div>; }
    case "grp": { const G = D.grp.length ? D.grp : pgAutoGroups(D); const save = v => setK("grp", v); return <div className="grid gap-2"><div className="flex gap-2 flex-wrap"><button className="ma-btn" onClick={() => { if (!D.grp.length || window.confirm("إعادة التوليد من التخصصات؟")) save(pgAutoGroups(D)); }}>✨ توليد المجتمعات الأربعة (رياضيات • علوم • عربي • إنجليزي) من معلمي الموقع</button><button className="ma-btn" onClick={() => save([...G, { id: pgId(), spec: "", m: [], topics: "" }])}>＋ مجموعة</button></div>
      {G.map((g, i) => <div key={g.id || i} className="pg-card" style={{ padding: 10, display: "grid", gap: 6 }}><div className="flex gap-2 items-center"><b style={{ color: PG_INK }}>{maAr(i + 1)}.</b><input className="ma-inp" style={{ flex: 1 }} defaultValue={g.spec} placeholder="التخصص" onBlur={e => save(G.map((x, j) => j === i ? { ...x, spec: e.target.value } : x))} /><button className="ma-btn" style={{ color: "#b91c1c" }} onClick={() => { if (window.confirm("حذف المجموعة؟")) save(G.filter((_, j) => j !== i)); }}>🗑</button></div>
        <div className="flex gap-1 flex-wrap">{maArr(g.m).map(tk => { const t = D.TS.find(x => x.tk === tk); const ok = ptObj(ptObj(ptObj(D.t[tk]).sig)["grp"]).img; return t ? <span key={tk} style={{ fontSize: 12, fontWeight: 800, borderRadius: 999, padding: "2px 9px", background: ok ? "#dcfce7" : "#fef3c7", color: ok ? "#15803d" : "#92400e" }}>{ok ? "✍️" : "⏳"} {t.name}</span> : null; })}</div>
        <PgPick TS={D.TS} sel={g.m} label="أعضاء المجتمع" onChange={m => save(G.map((x, j) => j === i ? { ...x, m } : x))} /><textarea className="ma-inp" style={{ minHeight: 60, height: "auto", padding: 8 }} defaultValue={g.topics} placeholder="الموضوعات المقترح مناقشتها (كل موضوع في سطر)" onBlur={e => save(G.map((x, j) => j === i ? { ...x, topics: e.target.value } : x))} /></div>)}</div>; }
    case "self": { const L = Object.entries(D.t).filter(([, x]) => ptVals(ptObj(x).self).length); return <div className="grid gap-2"><label className="grid gap-1" style={{ fontWeight: 900, fontSize: 13 }}>نص القرار (يظهر لكل معلم في بوابته باسمه)<textarea className="ma-inp" style={{ minHeight: 110, height: "auto", padding: 10, lineHeight: 1.9 }} defaultValue={D.cfg.txt.selfDec} onBlur={e => setTxt("selfDec", e.target.value)} /></label><b style={{ color: PG_INK }}>المعلمون الذين أدخلوا تطويرهم الذاتي ({maAr(L.length)})</b>{L.map(([tk, x]) => <div key={tk} className="pg-item"><span>{ptObj(ptObj(x.sig).self).img ? "✍️" : "⏳"}</span><div><b>{x.name}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{ptVals(x.self).map(s => s.t).join(" • ")}</div></div><span /></div>)}</div>; }
    case "apldec": return <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))" }}>{[["no", "رقم القرار", "text"], ["date", "تاريخ القرار", "date"], ["att", "المرفقات", "text"]].map(([k, l, t]) => <label key={k} className="text-sm font-bold">{l}<input type={t} className="ma-inp" defaultValue={ptObj(D.dec.apl)[k] || ""} onBlur={e => { const v = { ...ptObj(D.dec.apl), [k]: e.target.value }; setD(x => ({ ...x, dec: { ...x.dec, apl: v } })); put("dec/apl", v); }} /></label>)}</div>;
    case "apl": return <PgTable rows={D.apl} onChange={v => setK("apl", v)} cols={[{ k: "tn", l: "المعلم المنفذ", dl: "pg-tn", w: 180 }, { k: "date", l: "التاريخ", t: "date", w: 140 }, { k: "cls", l: "الصف", w: 80 }, { k: "subj", l: "المادة", w: 100 }, { k: "p", l: "الحصة", w: 60 }, { k: "tgs", l: "المعلمون المستهدفون (مفصولون بفاصلة)" }, { k: "place", l: "مقر التنفيذ", w: 110 }]} />;
    case "plc": case "rep": { const M = sec === "plc" ? D.plc : D.rep; const L = Object.values(M).sort((a, b) => String(a.date).localeCompare(String(b.date))); return <div className="grid gap-2"><div className="flex gap-2"><button className="ma-btn pri" onClick={() => setEd({ k: sec, v: { id: pgId(), date: maKey(new Date()), goals: ["", "", ""], res: ["", "", ""], recs: ["", "", ""], att: [], style: [], exec: [{}] } })}>＋ {sec === "plc" ? "جلسة جديدة" : "تقرير برنامج جديد"}</button></div>
      {!L.length && <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد بعد — {sec === "rep" ? "يُطبع نموذج «مجتمعات التعلم المهنية» الافتراضي" : "يُطبع نموذج فارغ"}.</div>}
      {L.map(s => <div key={s.id} className="pg-item"><span>{sec === "plc" ? "🧑‍🤝‍🧑" : "📑"}</span><div><b>{s.topic || "—"}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{pgDay(s.date)} {pgHij(s.date)}{sec === "plc" ? ` • ${maAr(maArr(s.att).length)} حاضر` : ""}</div></div><div className="flex gap-1"><button className="ma-btn" onClick={() => setEd({ k: sec, v: s })}>✏️</button><button className="ma-btn" style={{ color: "#b91c1c" }} onClick={() => { if (!window.confirm("حذف؟")) return; const n = { ...M }; delete n[s.id]; setD(x => ({ ...x, [sec]: n })); put(sec, Object.keys(n).length ? n : null); }}>🗑</button></div></div>)}</div>; }
    case "sum": return <div style={{ fontWeight: 800, color: "#475569", fontSize: 13, lineHeight: 2 }}>صفحة إضافية تُبنى تلقائياً: عدد المعلمين، المرخّصون، توزيع الرتب، البرامج المعتمدة والأيام التدريبية، برامج المدرسة وجلسات مجتمعات التعلم والدروس التطبيقية، والأكثر نمواً مهنياً. يمكنك إخفاؤها إن لم تناسبك.</div>;
    default: return null; } })();
  const saveEd = () => { const { k, v } = ed; const n = { ...(k === "plc" ? D.plc : D.rep), [v.id]: v }; setD(x => ({ ...x, [k]: n })); put(`${k}/${v.id}`, v); setEd(null); };
  return <div className="pg ma grid gap-3" dir="rtl" style={{ maxWidth: 1250, margin: "0 auto" }}><style>{MA_CSS + PG_CSS}</style>{dl}
    {(() => { const o = typeof window !== "undefined" ? window.location.origin : ""; const L = [["🎯 احتياجاتي التدريبية (المعلمون)", `${o}/#teacher:pgneeds`, `🎯 الزملاء المعلمون الكرام\nنأمل تحديد احتياجاتكم التدريبية في سجل النمو المهني (٣ إلى ٥ برامج) واعتمادها بالتوقيع:\n${o}/#teacher:pgneeds`], ["✍️ التوقيع على مجتمعات التعلم (المعلمون)", `${o}/#teacher:pgsig`, `✍️ الزملاء المعلمون الكرام\nنأمل التوقيع بالعلم على مجتمع التعلم المهني الخاص بتخصصكم:\n${o}/#teacher:pgsig`], ["🏛️ التوقيع على مجتمعات التعلم (الإداريون)", `${o}/#staff:pgsig`, `🏛️ الزملاء الإداريون الكرام\nنأمل الاطلاع والتوقيع على مجتمعات التعلم المهنية للمعلمين:\n${o}/#staff:pgsig`]];
      return <details className="pg-card" style={{ padding: 10 }}><summary style={{ cursor: "pointer", fontWeight: 900, color: PG_INK }}>🔗 روابط للقروبات: احتياجاتي التدريبية • التوقيع على مجتمعات التعلم</summary><div className="grid gap-2" style={{ marginTop: 8 }}>{L.map(([t, u, m]) => <div key={u} className="pg-item" style={{ flexWrap: "wrap" }}><div style={{ flex: "1 1 220px", minWidth: 0 }}><b>{t}</b><div style={{ fontSize: 12, direction: "ltr", textAlign: "left", color: "#64748b", fontWeight: 700, wordBreak: "break-all" }}>{u}</div></div><button className="ma-btn" onClick={() => { try { navigator.clipboard.writeText(m); toast("✅ نُسخت الرسالة مع الرابط"); } catch {} }}>📋 نسخ</button><a className="ma-btn" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(m)}`} style={{ background: "#25d366", color: "#fff", border: "none" }}>🟢 واتساب</a></div>)}<div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>يفتح الرابط بوابة المعلم/الإداري، وبعد الدخول بالسجل المدني يصل مباشرة إلى الصفحة المطلوبة.</div></div></details>; })()}
    {pick && (() => { const all = vis.map(x => x[0]); const S = new Set(pick.ids); const tog = id => setPick(p => ({ ...p, ids: S.has(id) ? p.ids.filter(x => x !== id) : [...p.ids, id] })); const grpN = (D.grp.length ? D.grp : pgAutoGroups(D)).filter(g => g && g.spec).length;
      return <div onClick={e => { if (e.target === e.currentTarget) setPick(null); }} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }}>
        <div className="pg-card" style={{ width: "min(640px,100%)", maxHeight: "90vh", overflow: "auto", display: "grid", gap: 8 }}>
          <div className="flex items-center gap-2"><b style={{ fontSize: 17, color: PG_DK, flex: 1 }}>🖨 اختر الصفحات التي تُطبع</b><button className="ma-btn" onClick={() => setPick(null)}>✕</button></div>
          <div className="flex gap-2 flex-wrap"><button className="ma-btn" onClick={() => setPick(p => ({ ...p, ids: all }))}>☑ تحديد الكل</button><button className="ma-btn" onClick={() => setPick(p => ({ ...p, ids: [] }))}>☐ إلغاء الكل</button>
            <label className="flex items-center gap-2" style={{ fontWeight: 800, fontSize: 13, marginRight: "auto" }}><input type="checkbox" checked={pick.cover} onChange={e => setPick(p => ({ ...p, cover: e.target.checked }))} /> الغلاف والفهرس والغلاف الخلفي</label></div>
          <div className="grid gap-1">{vis.map(([id, l]) => <label key={id} className="pg-item" style={{ cursor: "pointer", opacity: S.has(id) ? 1 : .55 }}><input type="checkbox" checked={S.has(id)} onChange={() => tog(id)} style={{ width: 18, height: 18 }} /><div><b>{maAr(noOf(id))}. {l}</b>{id === "grp" && <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>كل مجتمع في صفحة مستقلة ({maAr(grpN)} صفحات)</div>}</div><span /></label>)}</div>
          <div className="md-note" style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>الأرقام في العناوين تبقى كما هي في السجل الكامل، والفهرس يُبنى من الصفحات المختارة فقط. الصفحات المحذوفة من السجل (🙈) لا تظهر هنا.</div>
          <button className="ma-btn gold" disabled={!pick.ids.length} onClick={() => { pgPrint(D, all.filter(x => S.has(x)), pick.cover); setPick(null); }}>🖨 طباعة {maAr(pick.ids.length)} من {maAr(all.length)} صفحات</button></div></div>; })()}
    <div className="pg-hero"><h1>📗 سجل النمو المهني</h1><p>ملف رسمي حيّ بنفس تصميم السجل: تحرّر كل صفحة وتضيف وتحذف، ويُدخل كل معلم بياناته ورتبته ورخصته ودوراته وتطويره الذاتي من بوابته فتظهر هنا للاعتماد، ويوقّع إلكترونياً على القرارات والحضور ومجموعات التعلم.</p>
      <div className="pg-kp"><div><small>المعلمون</small><b>{maAr(D.TS.length)}</b></div><div><small>⏳ بانتظار الاعتماد</small><b>{maAr(pend)}</b></div><div><small>برامج معتمدة</small><b>{maAr(Object.values(D.t).reduce((a, x) => a + Object.values(ptObj(x.c)).filter(c => c && c.st === "a").length, 0))}</b></div><div><small>صفحات ظاهرة</small><b>{maAr(vis.length)} / {maAr(PG_SECS.length)}</b></div></div>
      <div className="flex gap-2 flex-wrap mt-3"><button className="ma-btn gold" onClick={() => setPick({ ids: vis.map(x => x[0]), cover: true })}>🖨 طباعة السجل كاملاً (اختيار الصفحات)</button>
        <label className="flex items-center gap-2" style={{ fontWeight: 800, fontSize: 12.5 }}>العام <input className="ma-inp" style={{ width: 150, height: 34 }} defaultValue={D.cfg.year} onBlur={e => setCfg("year", e.target.value)} /></label>
        <label className="flex items-center gap-2" style={{ fontWeight: 800, fontSize: 12.5 }}>مسؤول السجل <input className="ma-inp" style={{ width: 190, height: 34 }} list="pg-tn" defaultValue={D.cfg.resp || ""} onBlur={e => setCfg("resp", e.target.value)} /></label>
        <label className="flex items-center gap-2" style={{ fontWeight: 800, fontSize: 12.5 }}><input type="checkbox" checked={D.cfg.mgrSig !== false} onChange={e => setCfg("mgrSig", e.target.checked)} /> توقيع المدير المحفوظ في الطباعة</label></div></div>
    <div className="pg-lay">
      <div className="pg-nav">{PG_SECS.map(([id, l]) => <button key={id} className={`${sec === id ? "on" : ""} ${D.cfg.hide[id] ? "off" : ""}`} onClick={() => setSec(id)}><b>{D.cfg.hide[id] ? "—" : maAr(noOf(id))}</b>{l}{["ext", "open", "test"].includes(id) && pgCourses(D, id, true).filter(c => c.st === "p").length > 0 && <i>{maAr(pgCourses(D, id, true).filter(c => c.st === "p").length)}</i>}</button>)}</div>
      <div className="pg-card"><div className="pg-h"><h2><b>{D.cfg.hide[sec] ? "—" : maAr(String(noOf(sec)).padStart(2, "0"))}</b>{S[1]}</h2><span className="ln" /><button className="ma-btn" onClick={() => hide(sec)}>{D.cfg.hide[sec] ? "👁 إظهار في السجل" : "🙈 حذف من السجل"}</button><button className="ma-btn gold" disabled={!!D.cfg.hide[sec]} onClick={() => pgPrint(D, [sec], false)}>🖨 طباعة الصفحة</button></div>{body}</div>
    </div>
    {ed && <div className="stt-sheet" onClick={() => setEd(null)}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ padding: 16, display: "grid", gap: 8, maxHeight: "90vh", overflow: "auto" }}>
      <b style={{ fontSize: 16, color: PG_DK }}>{ed.k === "plc" ? "🧑‍🤝‍🧑 جلسة مجتمع التعلم المهني" : "📑 تقرير تنفيذ برنامج مهني"}</b>
      {(ed.k === "plc" ? [["topic", "موضوع الجلسة"], ["kind", "أوعية وأدوات التطوير المهني"], ["place", "مقر التنفيذ"], ["spec", "الفئة المستهدفة (التخصص)"], ["abs", "عدد الغائبين"], ["by", "المنفذ"]] : [["topic", "موضوع البرنامج"], ["gGoal", "الهدف العام"], ["sGoal", "الهدف الخاص"], ["kpi", "مؤشر الإنجاز"], ["tgt", "المستهدفون"], ["cat", "الفئة"], ["n", "العدد"], ["dur", "مدة البرنامج"], ["goals", "أهداف البرنامج"], ["pos", "الإيجابيات"]]).map(([k, l]) => <label key={k} className="text-sm font-bold">{l}<input className="ma-inp" list={k === "by" ? "pg-tn" : undefined} value={ed.v[k] || ""} onChange={e => setEd({ ...ed, v: { ...ed.v, [k]: e.target.value } })} /></label>)}
      <label className="text-sm font-bold">التاريخ<input type="date" className="ma-inp" value={ed.v.date || ""} onChange={e => setEd({ ...ed, v: { ...ed.v, date: e.target.value } })} /></label>
      {(ed.k === "plc" ? [["goals", "أهداف الجلسة"], ["res", "نتائج الجلسة"]] : [["recs", "التوصيات"]]).map(([k, l]) => <div key={k} className="grid gap-1"><b style={{ fontSize: 13 }}>{l}</b>{[0, 1, 2].map(i => <input key={i} className="ma-inp" value={maArr(ed.v[k])[i] || ""} placeholder={`${maAr(i + 1)}.`} onChange={e => { const a = [...maArr(ed.v[k])]; a[i] = e.target.value; setEd({ ...ed, v: { ...ed.v, [k]: a } }); }} />)}</div>)}
      {ed.k === "plc" && <PgPick TS={D.TS} sel={ed.v.att} label="الحاضرون" onChange={a => setEd({ ...ed, v: { ...ed.v, att: a } })} />}
      {ed.k === "rep" && <><div><b style={{ fontSize: 13 }}>أسلوب التنفيذ</b><div>{PG_STYLES.map(x => <button key={x} className={`pg-chip ${maArr(ed.v.style).includes(x) ? "on" : ""}`} onClick={() => { const s = new Set(maArr(ed.v.style)); s.has(x) ? s.delete(x) : s.add(x); setEd({ ...ed, v: { ...ed.v, style: [...s] } }); }}>{x}</button>)}</div></div>
        <b style={{ fontSize: 13 }}>منفذو البرنامج</b><PgTable rows={maArr(ed.v.exec)} onChange={v => setEd(e => ({ ...e, v: { ...e.v, exec: v } }))} cols={[{ k: "n", l: "الاسم", dl: "pg-tn" }, { k: "task", l: "العمل المكلف به", w: 200 }]} /></>}
      <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setEd(null)}>إلغاء</button><button className="ma-btn pri" onClick={saveEd}>💾 حفظ</button></div></div></div>}
    {prev && <div className="stt-sheet" onClick={() => setPrev(null)}><img src={prev} alt="" style={{ maxWidth: "94vw", maxHeight: "90vh", borderRadius: 12, margin: "auto" }} /></div>}
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div>;
}


const PG_KIND = [["ext", "برنامج خارج المدرسة (مستفيد)", "🏛️"], ["open", "برنامج مفتوح (منصات/عن بعد)", "🌐"], ["test", "اختبار أو برنامج نوعي من إدارة التعليم", "🎯"]];

function NdTeacher({ D, T, X, put, setPad }) {
  const nd = ptObj(X.needs); const S = maArr(nd.sel).filter(s => s && ndOf(s.id)); const sug = ndSuggest(D, T).map(s => s.id); const [oth, setOth] = useState(nd.other || ""); const sig = ptObj(ptObj(X.sig).needs);
  const save = (sel, o) => put("needs", { ...nd, sel, other: o ?? nd.other ?? "", at: Date.now(), by: T.name, src: "t" });
  const tog = id => { const has = S.find(s => s.id === id); save(has ? S.filter(s => s.id !== id) : [...S, { id, pri: S.length < 2 ? 1 : 2, src: "t" }]); };
  return <div className="grid gap-2">
    <div className="pg-card" style={{ background: "linear-gradient(135deg,#f0fdfa,#fff)" }}><b style={{ color: PG_DK, fontSize: 15 }}>🎯 احتياجاتي التدريبية</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>اختر البرامج التي تحتاجها لتطوير مهاراتك (يُفضّل ٣ إلى ٥)، وحدّد الأولوية بالضغط عليها. البرامج المعلَّمة بـ ✨ مقترحة لك حسب تخصصك وخبرتك. تُرفع اختياراتك لفريق النمو المهني لتُبنى منها خطة التدريب.</div>
      {S.length > 0 && <div className="flex gap-1 flex-wrap" style={{ marginTop: 8 }}>{S.map(s => <NdTag key={s.id} id={s.id} pri={s.pri} onClick={() => save(S.map(x => x.id === s.id ? { ...x, pri: x.pri % 3 + 1 } : x))} onDel={() => tog(s.id)} />)}</div>}</div>
    {Object.entries(ND_PROV).map(([k, P]) => <div key={k} className="pg-card" style={{ padding: 10, borderInlineStart: `5px solid ${P.c}` }}><b style={{ color: P.c }}>{P.l}</b> <span className="pg-st" style={{ background: P.bg, color: P.c }}>{P.s} • {P.pf}</span>
      <div className="grid gap-1" style={{ marginTop: 6, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>{ND_CAT.filter(p => p[2] === k).map(p => { const on = S.some(s => s.id === p[0]); return <label key={p[0]} className="pg-item" style={{ cursor: "pointer", borderColor: on ? P.c : undefined, background: on ? P.bg : undefined }}><input type="checkbox" checked={on} onChange={() => tog(p[0])} style={{ width: 18, height: 18 }} /><div style={{ minWidth: 0 }}><b>{sug.includes(p[0]) ? "✨ " : ""}{p[1]}</b><div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700 }}>{p[5]}{p[4] ? ` • ${p[4]} ساعة` : ""}</div></div><span /></label>; })}</div></div>)}
    <div className="pg-card grid gap-2"><b style={{ color: PG_DK }}>📝 احتياجات أخرى لم ترد في القائمة</b><textarea className="ma-inp" style={{ minHeight: 60, height: "auto", padding: 8 }} value={oth} onChange={e => setOth(e.target.value)} onBlur={() => oth !== (nd.other || "") && save(S, oth)} placeholder="مثال: توظيف السبورة التفاعلية في تدريس الهندسة" />
      <div className="flex gap-2 items-center flex-wrap">{sig.img ? <><span className="pg-st" style={{ background: "#dcfce7", color: "#15803d" }}>✅ اعتمدت احتياجاتك بالتوقيع {ptWhen(sig.at)}</span><img src={sig.img} alt="" style={{ height: 34 }} /></> : <button className="ma-btn pri" disabled={!S.length} onClick={() => setPad("needs")}>✍️ اعتماد احتياجاتي بالتوقيع</button>}</div></div>
  </div>;
}

function PgTeacher({ me, tab0 }) {
  const [D, setD] = useState(null); const [tab, setTab] = useState(tab0 || "card"); const [f, setF] = useState(null); const [pad, setPad] = useState(null); const [msg, setMsg] = useState(""); const [sf, setSf] = useState({ t: "", date: "", skills: "" }); const [cp, setCp] = useState({ prog: "", note: "" });
  useEffect(() => { pgLoad().then(setD); }, []);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 2600); };
  if (!D) return <div className="ma-card p-10 text-center font-bold" style={{ color: "#94a3b8" }}>⏳ جارٍ تحميل سجلك المهني…</div>;
  const T = D.TS.find(t => t.tk === me.rid) || D.TS.find(t => cvMatch(t.name, { me: { name: me.name } }) === "me") || { tk: me.rid || ("t" + asmK(me.name)), name: me.name, spec: "" };
  const tk = T.tk; const X = { name: T.name, ...ptObj(D.t[tk]) }; const sig = ptObj(X.sig);
  const put = async (k, v) => { const ok = await maPut(`${PG_NODE}/t/${tk}/${k}`, v); if (!X.name || !ptObj(D.t[tk]).name) maPut(`${PG_NODE}/t/${tk}/name`, T.name); setD(x => ({ ...x, t: { ...x.t, [tk]: { name: T.name, ...ptObj(x.t[tk]), [k]: v } } })); toast(ok ? "✅ حُفظ" : "⚠️ تعذّر الحفظ"); };
  const C = Object.entries(ptObj(X.c)).map(([id, c]) => ({ ...c, id })).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const myIn = D.intp.filter(p => maArr(p.att).includes(tk)); const G = (D.grp.length ? D.grp : pgAutoGroups(D)).find(g => maArr(g.m).includes(tk)); const myApl = D.apl.filter(a => a.tn && (cvMatch(a.tn, { me: { name: T.name } }) === "me" || String(a.tgs || "").includes(T.name.split(" ")[0])));
  const isAdm = !!me.role && me.role !== "teacher" && me.role !== "t"; const needSig = myIn.filter(p => !sig["in_" + p.id]).length + (G && !sig.grp ? 1 : 0) + (isAdm && !sig.grp_adm ? 1 : 0) + (ptVals(X.self).length && !sig.self ? 1 : 0);
  const saveSig = async (k, img) => { const v = { ...sig, [k]: { img, at: Date.now() } }; await put("sig", v); setPad(null); };
  const addC = async () => { if (!f.t || !f.date) { alert("أدخل اسم البرنامج وتاريخه"); return; } const id = f.id || pgId(); const v = { kind: f.kind, t: f.t.trim(), ent: f.ent || "", days: +f.days || 0, date: f.date, cat: f.cat || "", note: f.note || "", img: f.img || "", st: "p", at: Date.now() }; await maPut(`${PG_NODE}/t/${tk}/c/${id}`, v); if (!ptObj(D.t[tk]).name) await maPut(`${PG_NODE}/t/${tk}/name`, T.name); setD(x => ({ ...x, t: { ...x.t, [tk]: { name: T.name, ...ptObj(x.t[tk]), c: { ...ptObj(ptObj(x.t[tk]).c), [id]: v } } } })); setF(null); toast("✅ أُرسل للاعتماد"); };
  const tabs = [["card", "🪪 بطاقتي المهنية"], ["c", `📚 برامجي ودوراتي (${maAr(C.length)})`], ["self", "🧭 التطوير الذاتي"], ["sig", `✍️ للتوقيع${needSig ? ` (${maAr(needSig)})` : ""}`], ["needs", `🎯 احتياجاتي التدريبية${maArr(ptObj(X.needs).sel).length ? ` (${maAr(maArr(ptObj(X.needs).sel).length)})` : ""}`], ["comp", "🎓 كفاءاتي"]];
  return <div className="pg ma grid gap-3" dir="rtl" style={{ maxWidth: 1000, margin: "0 auto" }}><style>{MA_CSS + PG_CSS}</style>
    <div className="pg-tch"><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>📗 سجل النمو المهني • {D.cfg.year}</div><div style={{ fontSize: 22, fontWeight: 900 }}>أ. {T.name}</div><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{X.spec || T.spec || "—"} {X.rank ? `• رتبة ${X.rank}` : ""} {X.lic ? `• رخصة ${X.lic}` : ""}</div>
      <div className="pg-kp"><div><small>برامج معتمدة</small><b>{maAr(C.filter(c => c.st === "a").length)}</b></div><div><small>⏳ بانتظار الاعتماد</small><b>{maAr(C.filter(c => c.st === "p").length)}</b></div><div><small>أيام تدريبية معتمدة</small><b>{maAr(pgHours(D, tk))}</b></div><div><small>✍️ بانتظار توقيعك</small><b>{maAr(needSig)}</b></div></div></div>
    <div className="dg-tabs flex gap-1 flex-wrap">{tabs.map(([k, l]) => <button key={k} className={`pg-chip ${tab === k ? "on" : ""}`} style={{ padding: "7px 14px", fontSize: 13 }} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === "card" && <div className="pg-card grid gap-3"><b style={{ color: PG_DK, fontSize: 15 }}>🪪 بياناتي في «سجل رتب المعلمين والرخص المهنية»</b>
      <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}><label className="text-sm font-bold">التخصص<input className="ma-inp" defaultValue={X.spec || T.spec} onBlur={e => put("spec", e.target.value)} /></label><label className="text-sm font-bold">رقم الرخصة المهنية<input className="ma-inp" defaultValue={X.lic || ""} onBlur={e => put("lic", e.target.value)} /></label><label className="text-sm font-bold">تاريخ انتهاء الرخصة<input type="date" className="ma-inp" defaultValue={X.exp || ""} onBlur={e => put("exp", e.target.value)} /></label></div>
      <div><b style={{ fontSize: 13 }}>الرتبة</b><div>{PG_RANKS.map(r => <button key={r} className={`pg-chip ${X.rank === r ? "on" : ""}`} style={{ padding: "6px 16px", fontSize: 14 }} onClick={() => put("rank", r)}>{X.rank === r ? "● " : "○ "}{r}</button>)}</div></div>
      {G && <div className="pg-item"><span>👥</span><div><b>مجموعة التعلم: {G.spec}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{maArr(G.m).map(k => (D.TS.find(t => t.tk === k) || {}).name).filter(Boolean).join(" • ")}</div></div><span /></div>}
      {myApl.length > 0 && <div className="pg-item"><span>🎬</span><div><b>الدروس التطبيقية</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{myApl.map(a => `${a.tn} • ${pgDay(a.date)} ${pgHij(a.date)} • ${a.subj || ""} الحصة ${maAr(a.p || "")}`).join(" | ")}</div></div><span /></div>}</div>}
    {tab === "c" && <div className="grid gap-2"><div className="flex gap-2 flex-wrap">{PG_KIND.map(([k, l, ic]) => <button key={k} className="ma-btn pri" onClick={() => setF({ kind: k, t: "", ent: "", days: "", date: "", cat: k === "test" ? "spec" : "" })}>{ic} ＋ {l}</button>)}</div>
      {!C.length && <div className="pg-card text-center" style={{ color: "#64748b", fontWeight: 800 }}>أضف دوراتك وبرامجك — تُرسل للإدارة للاعتماد ثم تظهر في السجل الرسمي باسمك.</div>}
      {C.map(c => { const K = PG_KIND.find(x => x[0] === c.kind) || PG_KIND[0]; return <div key={c.id} className="pg-item"><span style={{ fontSize: 22 }}>{K[2]}</span><div style={{ minWidth: 0 }}><b>{c.t}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{K[1]} • {c.ent || "—"} • {c.days ? `${maAr(c.days)} يوم` : ""} • {pgHij(c.date)}</div>{c.st === "r" && <div style={{ fontSize: 12, color: "#b91c1c", fontWeight: 800 }}>↩ أُعيد: {c.rn || "راجع الإدارة"} — عدّله وأعد إرساله</div>}</div>
        <div className="flex gap-1 items-center"><span className="pg-st" style={{ background: c.st === "a" ? "#dcfce7" : c.st === "r" ? "#fee2e2" : "#fef3c7", color: c.st === "a" ? "#15803d" : c.st === "r" ? "#b91c1c" : "#92400e" }}>{c.st === "a" ? "✓ معتمد" : c.st === "r" ? "مُعاد" : "⏳ بانتظار"}</span>{c.st !== "a" && <button className="ma-btn" style={{ padding: "2px 8px" }} onClick={() => setF({ ...c })}>✏️</button>}</div></div>; })}</div>}
    {tab === "self" && <div className="grid gap-2"><div className="pg-card" style={{ lineHeight: 2.1, fontSize: 13.5, fontWeight: 700 }}><div className="flex" style={{ justifyContent: "space-between", fontWeight: 900, color: PG_DK }}><span>المكرم المعلم / {T.name}</span><span>وفقه الله</span></div>السلام عليكم ورحمة الله وبركاته، وبعد:<br />{D.cfg.txt.selfDec}</div>
      <div className="pg-card grid gap-2"><b style={{ color: PG_DK }}>➕ برنامج اكتسبته ذاتياً</b><div className="grid gap-2" style={{ gridTemplateColumns: "2fr 1fr" }}><input className="ma-inp" placeholder="البرنامج / الدورة" value={sf.t} onChange={e => setSf({ ...sf, t: e.target.value })} /><input type="date" className="ma-inp" value={sf.date} onChange={e => setSf({ ...sf, date: e.target.value })} /></div><textarea className="ma-inp" style={{ minHeight: 60, height: "auto", padding: 8 }} placeholder="أهم المهارات المكتسبة والمنفذة في الصف" value={sf.skills} onChange={e => setSf({ ...sf, skills: e.target.value })} /><div><button className="ma-btn pri" onClick={async () => { if (!sf.t) return; const id = pgId(); const v = { ...ptObj(X.self), [id]: { ...sf, at: Date.now() } }; await put("self", v); setSf({ t: "", date: "", skills: "" }); }}>💾 إضافة</button></div>
        {Object.entries(ptObj(X.self)).filter(([, s]) => s && typeof s === "object").map(([id, s]) => <div key={id} className="pg-item"><span>🧭</span><div><b>{s.t}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{pgHij(s.date)} • {s.skills}</div></div><button className="ma-btn" style={{ color: "#b91c1c", padding: "2px 8px" }} onClick={() => { const v = { ...ptObj(X.self) }; delete v[id]; put("self", Object.keys(v).length ? v : null); }}>🗑</button></div>)}</div></div>}
    {tab === "sig" && <div className="grid gap-2">{[...(Object.keys(ptObj(X.self)).filter(k => k !== "_").length ? [["self", "🧭 قرار التطوير الذاتي (الإقرار بالبيانات)"]] : []), ...(G ? [["grp", `👥 التوقيع بالعلم على مجتمع التعلم المهني: ${G.spec}`]] : []), ...(isAdm ? [["grp_adm", `🏛️ الاطلاع والتوقيع على مجتمعات التعلم المهنية (${(D.grp.length ? D.grp : pgAutoGroups(D)).filter(g => g && g.spec).map(g => g.spec).join(" • ")})`]] : []), ...myIn.map(p => ["in_" + p.id, `📋 حضور برنامج: ${p.prog} (${pgHij(p.date)})`])].map(([k, l]) => <div key={k} className="pg-item"><span>{sig[k] ? "✅" : "✍️"}</span><div><b>{l}</b>{sig[k] && <div style={{ fontSize: 12, color: "#15803d", fontWeight: 800 }}>وُقّع {ptWhen(sig[k].at)}</div>}</div>{sig[k] ? <img src={sig[k].img} alt="" style={{ height: 36 }} /> : <button className="ma-btn pri" onClick={() => setPad(k)}>✍️ وقّع</button>}</div>)}
      {!needSig && <div className="pg-card text-center" style={{ color: "#15803d", fontWeight: 900 }}>✓ لا يوجد ما يحتاج توقيعك الآن</div>}</div>}
    {tab === "needs" && <NdTeacher D={D} T={T} X={X} put={put} setPad={setPad} />}
    {tab === "comp" && <div className="pg-card grid gap-2"><b style={{ color: PG_DK }}>🎓 برامج يمكنني تقديمها لزملائي (حصر الكفاءات)</b><div className="grid gap-2" style={{ gridTemplateColumns: "2fr 1fr auto" }}><input className="ma-inp" placeholder="اسم البرنامج" value={cp.prog} onChange={e => setCp({ ...cp, prog: e.target.value })} /><input className="ma-inp" placeholder="ملاحظة" value={cp.note} onChange={e => setCp({ ...cp, note: e.target.value })} /><button className="ma-btn pri" onClick={() => { if (!cp.prog) return; put("comp", [...maArr(X.comp), cp]); setCp({ prog: "", note: "" }); }}>＋</button></div>
      {maArr(X.comp).map((c, i) => <div key={i} className="pg-item"><span>🎓</span><div><b>{c.prog}</b><div style={{ fontSize: 12, color: "#64748b" }}>{c.note}</div></div><button className="ma-btn" style={{ color: "#b91c1c", padding: "2px 8px" }} onClick={() => put("comp", maArr(X.comp).filter((_, j) => j !== i))}>🗑</button></div>)}</div>}
    {f && <div className="stt-sheet" onClick={() => setF(null)}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ padding: 16, display: "grid", gap: 8 }}>
      <b style={{ fontSize: 16, color: PG_DK }}>{(PG_KIND.find(x => x[0] === f.kind) || [])[2]} {(PG_KIND.find(x => x[0] === f.kind) || [])[1]}</b>
      <label className="text-sm font-bold">اسم البرنامج / الدورة<input className="ma-inp" value={f.t} onChange={e => setF({ ...f, t: e.target.value })} /></label>
      <div className="grid gap-2" style={{ gridTemplateColumns: "1fr 1fr" }}><label className="text-sm font-bold">الجهة المنفذة<input className="ma-inp" value={f.ent} onChange={e => setF({ ...f, ent: e.target.value })} placeholder="إدارة التعليم، منصة مدرستي…" /></label><label className="text-sm font-bold">عدد الأيام<input type="number" className="ma-inp" value={f.days} onChange={e => setF({ ...f, days: e.target.value })} /></label></div>
      <label className="text-sm font-bold">التاريخ<input type="date" className="ma-inp" value={f.date} onChange={e => setF({ ...f, date: e.target.value })} /></label>
      {f.kind === "test" && <div><b style={{ fontSize: 13 }}>النوع</b><div>{PG_CAT.map(([k, l]) => <button key={k} className={`pg-chip ${f.cat === k ? "on" : ""}`} onClick={() => setF({ ...f, cat: k })}>{l}</button>)}</div></div>}
      <label className="text-sm font-bold">ملاحظة (اختياري)<input className="ma-inp" value={f.note || ""} onChange={e => setF({ ...f, note: e.target.value })} /></label>
      <label className="text-sm font-bold">📎 صورة الشهادة أو مشهد الحضور<input type="file" accept="image/*" className="ma-inp" onChange={async e => { const fl = e.target.files?.[0]; if (!fl) return; const d = await nqCompress(fl, 1000); setF(x => ({ ...x, img: d })); }} /></label>{f.img && <img src={f.img} alt="" style={{ maxHeight: 120, borderRadius: 10, justifySelf: "start" }} />}
      <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setF(null)}>إلغاء</button><button className="ma-btn pri" onClick={addC}>📤 إرسال للاعتماد</button></div></div></div>}
    {pad && <HfxSigPad title="التوقيع الإلكتروني" onCancel={() => setPad(null)} onDone={img => saveSig(pad, img)} />}
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div>;
}


const PLR_REV = ["هل تحولت الاجتماعات إلى تغيّر ملحوظ داخل الحصة؟ وما الدليل؟", "ما التوصيات التي لم تُنفذ؟ ولماذا؟", "ما الاحتياج التدريبي المشترك بين المواد؟", "ما أول اجتماع في الدورة القادمة؟"];

const plrRecRate = (D, k) => { let n = 0, d = 0; plrMeets(D, k).forEach(m => maArr(m.recs).forEach(r => { if (r && r.t) { n++; if (r.st === "تم") d++; else if (r.st === "جارٍ") d += .5; } })); return n ? Math.round(d / n * 100) : null; };

const plrDone = m => !!(m.date && m.date <= maKey(new Date()) && (m.sum || Object.keys(ptObj(m.att)).length));

function plrSuggest(D, k, E) { const e = ptObj(E && E[k]); const M = plrMeets(D, k); const last = [...M].reverse().find(m => plrDone(m)); const no = (M.length ? Math.max(...M.map(m => +m.no || 0)) : 0) + 1;
  const open = M.flatMap(m => maArr(m.recs).filter(r => r && r.t && r.st !== "تم").map(r => r.t)); const sub = PLR_SUB.find(s => s.k === k); const w = ptObj(e.dg).weak || []; const nq = e.nq; const P = ptObj(e.dg).post;
  const ev = [`التشخيصي القبلي: ${dgF(ptObj(e.dg).pct)}٪ • اجتياز ${dgF(ptObj(e.dg).pass)}٪ • ${maAr(ptObj(e.dg).vl || 0)} طالباً في مستوى «ضعيف جداً»`, w.length ? `أضعف الأسئلة: ${w.map(x => `س${maAr(x.i)} (${dgF(x.p)}٪)`).join("، ")}` : "", P ? `البعدي: ${dgF(P.pre)}٪ ← ${dgF(P.post)}٪ (${P.post >= P.pre ? "▲" : "▼"} ${dgF(Math.abs(P.post - P.pre))}) • تحسّن ${maAr(P.up)} من ${maAr(P.n)}` : "", nq && nq.pct != null ? `نافس التدريبي في الموقع: ${dgF(nq.pct)}٪ (${maAr(nq.n)} محاولة)` : "", nq && nq.q.length ? `أضعف أسئلة نافس: ${nq.q.map(q => `«${q.t}» ${maAr(q.p)}٪`).join(" • ")}` : "", open.length ? `توصيات لم تكتمل: ${maAr(open.length)}` : ""].filter(Boolean);
  let s;
  if (P && P.post < P.pre + 5) s = { t: "لماذا لم يظهر الأثر؟ مراجعة الممارسة قبل تغيير الأولوية", g: "أن يحلل الفريق أسباب ضعف النمو بين القبلي والبعدي ويحدد ما يُعدَّل في الممارسة أو الدعم.", ax: ["مقارنة القبلي بالبعدي لكل فصل ومجموعة.", "عينات من الطلاب الذين لم يتحسنوا.", "تعديل واحد في الممارسة يُجرَّب أسبوعين."], p: "قرار بتعديل الممارسة وخطة قياس قصيرة." };
  else if (P) s = { t: "تثبيت الممارسة الناجحة وتعميمها", g: "أن يوثّق الفريق الممارسة التي صنعت النمو ويحوّلها إلى روتين متفق عليه في المادة.", ax: ["أعلى الفصول نمواً وما الذي فعله المعلم؟", "خطوات الممارسة كما طُبّقت فعلاً.", "الطلاب الذين ما زالوا دون الإتقان."], p: "دليل ممارسة مكتوب من صفحة واحدة + خطة للمتبقين." };
  else if (nq && nq.q.length && (!w.length || nq.pct < 40)) s = { t: `فجوة نافس: ${nq.q[0].t.slice(0, 40)}…`, g: "أن يحدد الفريق المهارة التي تقيسها أضعف أسئلة نافس في الموقع ويبني لها تدريباً صفياً قصيراً.", ax: [`تحليل السؤال الأضعف (${maAr(nq.q[0].p)}٪) ومشتتاته.`, "ربطه بمهارة الكتاب المدرسي ونواتج التعلم.", "نموذج تدريس ونشاط نقل بصيغة نافس."], p: "بنك أسئلة قصير بصيغة نافس يُطبَّق أسبوعياً." };
  else if (w.length) s = { t: `المهارة الأضعف في التشخيصي: السؤال ${maAr(w[0].i)}`, g: `أن يفسّر الفريق انخفاض النجاح في السؤال ${maAr(w[0].i)} (${dgF(w[0].p)}٪) ويختار ممارسة تدريسية واحدة تعالجه.`, ax: [`ماذا يقيس السؤال ${maAr(w[0].i)}؟ وأين أخطأ الطلاب؟`, `هل يشترك معه السؤالان ${w.slice(1).map(x => maAr(x.i)).join(" و")} في المهارة؟`, "اختيار ممارسة واحدة ونبض قصير لقياسها."], p: "ممارسة مشتركة تُطبَّق ثلاث مرات قبل الاجتماع التالي." };
  else s = { t: "بناء التشخيص المدرسي", g: "أن يتفق الفريق على مجال أول وأداة قصيرة ومعيار تصحيح.", ax: ["تحديد المجالات.", "اختيار المجال الأكثر تأثيراً.", "ضبط زمن الأداة ومستواها."], p: "تطبيق تشخيص قصير وتحديد خط الأساس." };
  const recs = [{ t: `تطبيق الممارسة المقترحة في كل فصول ${sub.l}`, who: "أعضاء المجتمع", due: "أسبوعان" }, { t: "إحضار ثلاث عينات طلابية (قوي/متوسط/متعثر) للاجتماع التالي", who: "كل معلم", due: "الاجتماع التالي" }, { t: "تحديث لوحة التقدم بنتائج النبض القصير", who: "منسق البيانات", due: "أسبوع" }];
  return { no, ev, s, recs, last, open };
}

const PLR_PCSS = `@page{size:A4 landscape;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;background:#d1d5db;font-family:'Noto Kufi Arabic',Tahoma,sans-serif;color:#1f2937}
.pg{width:297mm;height:210mm;margin:0 auto 5mm;background:#fff;position:relative;overflow:hidden;page-break-after:always;padding:8mm 11mm 11mm;display:flex;flex-direction:column}@media print{body{background:#fff}.pg{margin:0}}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-size:9.5px;line-height:1.55;border-bottom:1.5px solid ${PLR_GD};padding-bottom:2mm}.hd .r{font-weight:800;color:${PLR_G}}.hd .l{text-align:left;font-weight:700}.hd .l b{color:${PLR_G}}.hd img{height:14mm}
.tb{display:grid;grid-template-columns:1.25fr 1fr;margin-top:2.5mm;border-bottom:2px solid ${PLR_GD}}.tb .a{background:${PLR_G};color:#fff;font-weight:800;font-size:15px;padding:2.5mm 5mm}.tb .b{background:${PLR_BG};color:${PLR_G2};font-weight:700;font-size:10.5px;padding:2mm 4mm;display:flex;align-items:center;justify-content:center;text-align:center}
.bd{flex:1;display:flex;flex-direction:column;gap:2.4mm;padding-top:2.5mm;min-height:0}
table{width:100%;border-collapse:collapse;font-size:9.6px}th{background:${PLR_G};color:#fff;font-weight:700;padding:1.6mm 2mm;border:1px solid #1f5c46}td{border:1px solid #cfd8d3;padding:1.4mm 2mm;text-align:center;line-height:1.55}td.r{text-align:right}td.k{background:#eef3f0;font-weight:800;color:${PLR_G};width:30mm}tr:nth-child(even) td{background:#fafbfa}tr:nth-child(even) td.k{background:#eef3f0}
.box{display:grid;grid-template-columns:28mm 1fr;border:1px solid #d6c99a;background:${PLR_BG};font-size:10px}.box b{background:${PLR_G2};color:#fff;display:grid;place-items:center;font-weight:800}.box div{padding:2mm 3mm;line-height:1.8}
.sec{display:flex;align-items:center;gap:2mm;font-weight:800;color:${PLR_G};font-size:12px}.sec::before{content:"";width:1.6mm;height:5mm;background:${PLR_GD};border-radius:1mm}
p.tx{margin:0;font-size:10.5px;line-height:2;text-align:justify}.st{color:#64748b;font-size:9px}
.sgr{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:4mm;margin-top:auto}.sgr div{border:1px solid #cfd8d3;border-top:3px solid ${PLR_G};border-radius:2mm;padding:1.6mm 3mm;font-size:9.5px;line-height:1.75}.sgr b{color:${PLR_G}}.sgr img{height:9mm;vertical-align:middle}
.ft{position:absolute;inset:auto 11mm 4mm 11mm;border-top:1px solid ${PLR_GD};padding-top:1.4mm;text-align:center;font-size:8.8px;color:#64748b}.ft b{color:${PLR_G}}
.cv{width:297mm;height:210mm;margin:0 auto 5mm;position:relative;overflow:hidden;page-break-after:always;color:#fff;background:radial-gradient(500px 300px at 85% 10%,rgba(201,162,39,.18),transparent 60%),radial-gradient(600px 360px at 10% 100%,rgba(255,255,255,.07),transparent 60%),linear-gradient(160deg,#0f5132,${PLR_G} 60%,#072b20)}
.cv::before{content:"";position:absolute;inset:7mm;border:1.2px solid ${PLR_GD};border-radius:2mm}.cv::after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1.2px);background-size:7mm 7mm}
.cv>*{position:relative;z-index:1}.cv .h{display:flex;justify-content:center;align-items:center;gap:10mm;margin-top:13mm;font-size:10.5px;line-height:1.7;text-align:center}.cv .h .lg{background:#fff;border-radius:3mm;padding:2mm 4mm}.cv .h .lg img{height:14mm;display:block}.cv .h b{color:${PLR_GD}}
.cv .s{text-align:center;color:${PLR_GD};font-weight:700;font-size:12px;margin-top:3mm}.cv h1{text-align:center;margin:1mm 0 0;font-size:46px;font-weight:800;letter-spacing:-.5px}.cv h1 em{font-style:normal;color:#f3d77a}
.cv .sb{text-align:center;font-size:13px;opacity:.9;margin-top:1mm}.cv .sb i{font-style:normal;color:${PLR_GD};margin:0 3mm}
.cv .cy{display:flex;justify-content:center;align-items:center;gap:3mm;margin-top:6mm;direction:rtl}.cv .cy div{border:1px solid rgba(201,162,39,.7);background:rgba(255,255,255,.06);border-radius:8mm;padding:2mm 4mm;font-size:10.5px;font-weight:700;display:flex;align-items:center;gap:2mm}.cv .cy div b{width:6mm;height:6mm;border-radius:50%;background:${PLR_GD};color:${PLR_G};display:grid;place-items:center;font-size:10px}.cv .cy span{color:${PLR_GD}}
.cv .cards{display:grid;grid-template-columns:repeat(4,1fr);gap:5mm;margin:6mm 18mm 0}.cv .cd{background:#fff;color:#1f2937;border-radius:3mm;padding:4mm;text-align:center;border-top:2mm solid var(--c)}.cv .cd i{display:grid;place-items:center;width:12mm;height:12mm;margin:0 auto;border-radius:50%;background:var(--c);color:#fff;font-style:normal;font-weight:800;font-size:13px}.cv .cd b{display:block;font-size:15px;margin-top:2mm}.cv .cd small{display:block;color:#64748b;font-size:10px;margin-top:1mm}.cv .cd em{display:inline-block;font-style:normal;font-size:9px;margin-top:2mm;background:#f1f5f9;border-radius:3mm;padding:0 3mm;color:var(--c);font-weight:800}
.cv .bt{position:absolute;inset:auto 18mm 13mm 18mm;display:grid;grid-template-columns:2fr 1fr;border-radius:2mm;overflow:hidden}.cv .bt .a{background:linear-gradient(90deg,#e9c44e,${PLR_GD});color:${PLR_G};padding:3mm 6mm}.cv .bt .a b{display:block;font-size:17px}.cv .bt .a small{font-size:10px;font-weight:700}.cv .bt .b{background:rgba(255,255,255,.08);display:grid;place-items:center;font-size:11px;font-weight:700;text-align:center;padding:2mm}`;

const plrHd = D => `<div class="hd"><div class="r">المملكة العربية السعودية<br>وزارة التعليم<br><span style="font-weight:600;color:#334155">${SP.region}</span></div><img src="${MOE_LOGO}" alt=""><div class="l"><b>${SP.full}</b><br>العام الدراسي ${ptEsc(D.cfg.year)}<br><b>سجل مجتمعات التعلّم المهنية</b></div></div>`;

const plrSig = (D, list) => { const V = vsGet(); const L = list.map(k => k === "mgr" ? { t: "قائد المدرسة", n: V.mgr.n, sig: V.mgr.sig } : k === "dep" ? { t: "وكيل الشؤون التعليمية", n: V.dep.n, sig: V.dep.sig } : k === "co" ? { t: "منسق المجتمعات المهنية", n: D.cfg.coord || "" } : k === "cn" ? { t: "الموجه الطلابي", n: "" } : k);
  return `<div class="sgr" style="--n:${L.length}">${L.map(x => `<div><b>${ptEsc(x.t)}</b><br>الاسم: ${x.n ? `<b>${ptEsc(x.n)}</b>` : "........................."}<br>التوقيع: ${V.show && x.sig ? `<img src="${x.sig}">` : "........................."}</div>`).join("")}</div>`; };

const plrPg = (D, a, b, body) => `<section class="pg">${plrHd(D)}<div class="tb"><div class="a">${a}</div><div class="b">${b} • ${SP.name}</div></div><div class="bd">${body}</div><div class="ft">سجل مجتمعات التعلّم المهنية &nbsp;|&nbsp; ${SP.full} &nbsp;|&nbsp; صفحة <b>@P@</b></div></section>`;

const plrMeetPage = (D, k, m, dn) => { const S = PLR_SUB.find(s => s.k === k); const A = ptObj(m.att); const mem = dn ? plrMem(D, k).filter(x => x.n && ptObj(A[asmK(x.n)]).img) : plrMem(D, k); const R = [...maArr(m.recs).filter(r => r && r.t)]; while (!dn && R.length < 3) R.push({});
  return plrPg(D, `${ptEsc(D.sub[k].label)} | الاجتماع ${maAr(m.no || "")}`, ptEsc(m.t || ""), `<table><tr><td class="k">التاريخ:</td><td>${m.date ? pgHij(m.date) : ""}</td><td class="k">اليوم:</td><td>${m.date ? pgDay(m.date) : ""}</td><td class="k">الوقت:</td><td>${ptEsc(m.time || "")}</td><td class="k">المكان:</td><td>${ptEsc(m.place || "مصادر التعلم / ........")}</td></tr></table>
    <table><tr><th style="width:32mm">عنصر الجلسة</th><th>المحتوى / التوثيق</th></tr><tr><td class="k">هدف الاجتماع</td><td class="r">${ptEsc(m.g || "")}</td></tr><tr><td class="k">محاور النقاش</td><td class="r">${maArr(m.ax).map((x, i) => `${maAr(i + 1)}. ${ptEsc(x)}`).join("<br>")}</td></tr><tr><td class="k">خلاصة ما نوقش</td><td class="r" style="height:11mm;white-space:pre-wrap">${ptEsc(m.sum || "")}</td></tr><tr><td class="k">المنتج المتوقع</td><td class="r">${ptEsc(m.p || "")}</td></tr></table>
    <table><tr><th style="width:8mm">م</th><th>التوصية المحددة</th><th style="width:40mm">المسؤول</th><th style="width:26mm">المهلة</th><th style="width:30mm">حالة المتابعة</th></tr>${R.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(r.t || "")}</td><td>${ptEsc(r.who || "")}</td><td>${ptEsc(r.due || "")}</td><td>${r.st ? `<b style="color:${r.st === "تم" ? "#15803d" : r.st === "جارٍ" ? "#b45309" : "#64748b"}">${r.st}</b>` : '<span class="st">لم يبدأ / جارٍ / تم</span>'}</td></tr>`).join("")}</table>
    <table><tr><th style="width:8mm">م</th><th>الاسم</th><th style="width:30mm">الصفة</th><th style="width:34mm">توقيع الحضور</th><th>متابعة توصية سابقة</th></tr>${(mem.length ? mem : [{}, {}, {}]).map((x, i) => { const a = ptObj(A[asmK(x.n || "")]); return `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(x.n || "")}</td><td>${ptEsc(x.role || "عضو")}</td><td>${a.img ? `<img src="${a.img}" style="height:7mm">` : ""}</td><td class="r">${ptEsc(a.f || "")}</td></tr>`; }).join("")}</table>${plrSig(D, ["dep", "mgr"])}`); };

function plrPrint(D, opt = {}) { const P = []; const PK = opt.pick; const dn = !!(PK && PK.done); const all = !PK && !opt.k && !opt.m;
  if (PK ? (PK.intro || PK.team) : (all || opt.intro)) {
    if (!PK || PK.intro) { P.push(`<section class="cv"><div class="h"><div>المملكة العربية السعودية<br><b>وزارة التعليم</b><br>${SP.region}</div><div class="lg"><img src="${MOE_LOGO}"></div><div>العام الدراسي<br><b>${ptEsc(D.cfg.year)}</b><br>سجل تنظيمي ومتابعة</div></div><div class="s">من واقع الحصة .. إلى أثر ملموس في تعلّم الطلاب</div><h1>سجل مجتمعات <em>التعلّم المهنية</em></h1><div class="sb">${PLR_SUB.map(s => s.tag === "اللغة العربية" ? "اللغة العربية" : s.l).join('<i>|</i>')}</div>
      <div class="cy">${["تشخيص بداية العام", "تجربة ممارسة تدريسية", "فحص أعمال الطلاب", "تعديل الدعم", "إعادة القياس والقرار"].map((x, i) => `${i ? "<span>←</span>" : ""}<div><b>${maAr(i + 1)}</b>${x}</div>`).join("")}</div>
      <div class="cards">${PLR_SUB.map(s => `<div class="cd" style="--c:${s.c}"><i>${s.ic}</i><b>${s.k === "ar" ? "القراءة" : s.l}</b><small>${s.d}</small><em>${s.tag}</em></div>`).join("")}</div>
      <div class="bt"><div class="a"><b>${SP.full}</b><small>سجل مجتمعات التعلّم المهنية للمواد الأربع – العام الدراسي ${ptEsc(D.cfg.year)}</small></div><div class="b">حين نتشارك الخبرة .. يرتقي الأداء ويزدهر تعلّم أبنائنا</div></div></section>`);
    P.push(plrPg(D, "مقدمة السجل وأهدافه", "البدء من واقع الحصة", `<div class="box"><b>فكرة السجل</b><div>${ptEsc(D.txt.idea)}</div></div><p class="tx">${ptEsc(D.txt.intro)}</p><table><tr><th style="width:60mm">الهدف</th><th>كيف يظهر داخل الاجتماع؟</th></tr>${D.goals.map(g => `<tr><td class="k" style="width:60mm">${ptEsc(g.g)}</td><td class="r">${ptEsc(g.h)}</td></tr>`).join("")}</table><div class="box"><b>استعراض النتائج</b><div>${ptEsc(D.txt.res)}</div></div><div class="box"><b>زمن الاجتماع</b><div>${ptEsc(D.txt.time)}</div></div>`));
    }
    if (!PK || PK.team) P.push(plrPg(D, "الفريق المنظّم لمجتمعات التعلّم", "اعتماد وتنظيم ومتابعة", `<table><tr><th style="width:8mm">م</th><th style="width:36mm">الصفة</th><th style="width:28mm">الدور</th><th>المهمة</th><th style="width:52mm">الاسم</th><th style="width:30mm">التوقيع</th></tr>${(dn ? D.team.filter(t => t && t.n && plrSigOf(D, "_team", t.n).img) : D.team).map((t, i) => { const g = t.n ? plrSigOf(D, "_team", t.n) : {}; return `<tr><td>${maAr(i + 1)}</td><td class="k" style="width:36mm">${ptEsc(t.s)}</td><td>${ptEsc(t.r)}</td><td class="r">${ptEsc(t.t)}</td><td><b>${ptEsc(t.n || "")}</b></td><td>${g.img ? `<img src="${g.img}" style="height:9mm;max-width:28mm;object-fit:contain">` : ""}</td></tr>`; }).join("")}</table><table><tr><th style="width:50mm">ضابط الاجتماع</th><th>المعيار</th></tr>${D.rules.map(r => `<tr><td class="k" style="width:50mm">${ptEsc(r.k)}</td><td class="r">${ptEsc(r.v)}</td></tr>`).join("")}</table>`));
  }
  PLR_SUB.filter(s => PK ? (ptObj(PK.subs)[s.k] || plrMeets(D, s.k).some(m => ptObj(PK.meets)[m.id])) : all ? !ptObj(D.cfg.hide)[s.k] : opt.k === s.k).forEach(s => { const M0 = plrMeets(D, s.k); const M = dn ? M0.filter(plrDone) : M0; const mem = plrMem(D, s.k);
    if (PK ? ptObj(PK.subs)[s.k] : !opt.m) { const ML = dn ? mem.filter(x => x.n && plrSigOf(D, s.k, x.n).img) : [...mem]; while (!dn && ML.length < 5) ML.push({}); P.push(plrPg(D, `مجتمع تعلم ${ptEsc(D.sub[s.k].label)}`, "فريق المادة وخريطة الاجتماعات", `<div class="box"><b>بداية العمل</b><div>${ptEsc(D.sub[s.k].start || "")}</div></div><div class="sec">تشكيل فريق المادة</div><table><tr><th style="width:8mm">م</th><th>اسم العضو</th><th style="width:40mm">الصفة</th><th style="width:50mm">المادة / المهمة</th><th style="width:34mm">التوقيع</th></tr>${ML.map((x, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(x.n || "")}</b></td><td>${ptEsc(x.role || "عضو")}</td><td>${ptEsc(D.sub[s.k].label)}</td><td>${x.n && plrSigOf(D, s.k, x.n).img ? `<img src="${plrSigOf(D, s.k, x.n).img}" style="height:9mm;max-width:32mm;object-fit:contain">` : ""}</td></tr>`).join("")}</table>${(() => { const C = mem.filter(x => x.n).map(x => ({ n: x.n, g: plrSigOf(D, s.k, x.n) })).filter(x => x.g.note || x.g.cm || x.g.sg); return C.length ? `<table><tr><th style="width:40mm">العضو</th><th>ملاحظة</th><th>تعليق</th><th>اقتراح</th></tr>${C.map(x => `<tr><td class="r"><b>${ptEsc(x.n)}</b></td><td class="r">${ptEsc(x.g.note || "")}</td><td class="r">${ptEsc(x.g.cm || "")}</td><td class="r">${ptEsc(x.g.sg || "")}</td></tr>`).join("")}</table>` : ""; })()}<table><tr><th style="width:18mm">رقم الاجتماع</th><th style="width:55mm">العنوان</th><th>الهدف</th><th style="width:70mm">المنتج / التوصية المتوقعة</th></tr>${M.map(m => `<tr><td><b>${maAr(m.no || "")}</b></td><td class="r"><b>${ptEsc(m.t || "")}</b>${m.date ? `<br><span class="st">${pgHij(m.date)}</span>` : ""}</td><td class="r">${ptEsc(m.g || "")}</td><td class="r">${ptEsc(m.p || "")}</td></tr>`).join("")}</table>`)); }
    M.filter(m => PK ? ptObj(PK.meets)[m.id] : (!opt.m || opt.m === m.id)).forEach(m => { P.push(plrMeetPage(D, s.k, m, dn)); if (m.ana && m.ana.n) P.push(...piPages(m.ana, plrAnaCtx(D, s.k, `مرفق الاجتماع ${maAr(m.no || "")}: ${ptEsc(m.t || "")}`))); }); });
  if (PK ? PK.sum : all && !ptObj(D.cfg.hide).sum) { P.push(plrPg(D, "ملخص أثر المجتمعات المهنية واعتماد السجل", "يستكمل بعد دورة الاجتماعات", `<table><tr><th>المادة</th><th style="width:24mm">الاجتماعات المخططة</th><th style="width:18mm">المنفذ</th><th style="width:24mm">نسبة تنفيذ التوصيات</th><th>أبرز ممارسة ثبت أثرها</th><th>الخطوة التالية</th></tr>${PLR_SUB.map(s => { const M = plrMeets(D, s.k); const r = plrRecRate(D, s.k); const x = ptObj(D.sum[s.k]); return `<tr><td class="k" style="width:40mm">${ptEsc(D.sub[s.k].label)}</td><td>${maAr(M.length)}</td><td>${maAr(M.filter(plrDone).length)}</td><td>${r == null ? "" : maAr(r) + "٪"}</td><td class="r">${ptEsc(x.best || "")}</td><td class="r">${ptEsc(x.next || "")}</td></tr>`; }).join("")}</table>
    <table><tr><th style="width:80mm">سؤال المراجعة</th><th>خلاصة الفريق</th></tr>${PLR_REV.map((q, i) => `<tr><td class="k" style="width:80mm;text-align:right">${q}</td><td class="r" style="height:9mm">${ptEsc(D.rev["q" + i] || "")}</td></tr>`).join("")}</table>${plrSig(D, ["mgr", "dep", "co", "cn"])}<div style="font-size:10px;margin-top:1mm">يعتمد السجل للعمل به ومتابعة توصياته خلال العام الدراسي ${ptEsc(D.cfg.year)} — قائد المدرسة: <b>${ptEsc(vsGet().mgr.n)}</b> &nbsp; التاريخ: ${D.appr.date ? pgHij(D.appr.date) : "...... / ...... / 1448هـ"}</div>`)); }
  return plrDoc(P); }
// 📊 مرفق التحليل الذكي لاجتماع (الأسماء من كشوف الفصول المحمّلة مسبقاً)
let PLR_NAMES = {};
async function plrNamesLoad() { try { const R = ptObj(await maGet(MA_ROSTER)); const o = {}; Object.values(R).forEach(r => maArr(ptObj(r).students).forEach(x => { if (x && x.id && x.name) o[String(x.id)] = x.name; })); PLR_NAMES = o; } catch {} }
const plrAnaCtx = (D, k, title, names) => ({ pg: (a, b, body) => plrPg(D, a, b, body), sig: l => plrSig(D, l), label: D.sub[k].label, title, names: names || (sid => PLR_NAMES[sid]), mem: plrMem(D, k).filter(x => x && x.n).map(x => ({ n: x.n, role: x.role, img: plrSigOf(D, k, x.n).img })) });
function plrDoc(P) {
  if (!P.length) return false; let n = 0; const html = P.map(h => { n++; return h.replace("@P@", maAr(n)); }).join("");
  printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>سجل مجتمعات التعلّم المهنية</title><link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;600;700;800&display=swap" rel="stylesheet"><style>${PLR_PCSS}</style></head><body>${html}<script>(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>print(),900))</script></body></html>`); }

function PlrMeetEd({ D, k, m, onSave, onClose, onDel }) { const [v, setV] = useState(() => ({ ...m, ax: [...maArr(m.ax), "", "", ""].slice(0, Math.max(3, maArr(m.ax).length)), recs: [...maArr(m.recs)] }));
  const f = (key, l, t) => <label className="text-sm font-bold">{l}<input type={t || "text"} className="ma-inp" value={v[key] || ""} onChange={e => setV({ ...v, [key]: e.target.value })} /></label>;
  return <div className="stt-sheet" onClick={onClose}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ padding: 16, display: "grid", gap: 8, maxHeight: "92vh", overflow: "auto", width: "min(820px,100%)" }}>
    <b style={{ fontSize: 16, color: PLR_G }}>✏️ {D.sub[k].label} — الاجتماع {maAr(v.no || "")}</b>
    <div className="grid gap-2" style={{ gridTemplateColumns: "80px 1fr" }}>{f("no", "الرقم", "number")}{f("t", "عنوان الاجتماع")}</div>
    <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>{f("date", "التاريخ", "date")}{f("time", "الوقت")}{f("place", "المكان")}</div>
    <label className="text-sm font-bold">هدف الاجتماع<textarea className="ma-inp" style={{ minHeight: 56, height: "auto", padding: 8 }} value={v.g || ""} onChange={e => setV({ ...v, g: e.target.value })} /></label>
    <div className="grid gap-1"><b style={{ fontSize: 13 }}>محاور النقاش</b>{v.ax.map((x, i) => <div key={i} className="flex gap-1"><input className="ma-inp" value={x} placeholder={`${maAr(i + 1)}.`} onChange={e => { const a = [...v.ax]; a[i] = e.target.value; setV({ ...v, ax: a }); }} /><button className="ma-btn" onClick={() => setV({ ...v, ax: v.ax.filter((_, j) => j !== i) })}>✕</button></div>)}<button className="ma-btn" style={{ justifySelf: "start" }} onClick={() => setV({ ...v, ax: [...v.ax, ""] })}>＋ محور</button></div>
    <label className="text-sm font-bold">خلاصة ما نوقش<textarea className="ma-inp" style={{ minHeight: 70, height: "auto", padding: 8 }} value={v.sum || ""} onChange={e => setV({ ...v, sum: e.target.value })} /></label>
    {f("p", "المنتج المتوقع")}
    <b style={{ fontSize: 13 }}>التوصيات (فعل + فئة + مسؤول + موعد)</b>
    <PgTable rows={v.recs} onChange={r => setV(x => ({ ...x, recs: r }))} cols={[{ k: "t", l: "التوصية المحددة" }, { k: "who", l: "المسؤول", w: 160 }, { k: "due", l: "المهلة", w: 110 }, { k: "st", l: "الحالة", t: "sel", o: PLR_ST, w: 100 }]} addLabel="＋ توصية" />
    {v.ana && v.ana.n > 0 && <div className="grid gap-2" style={{ background: PLR_BG, border: "1.5px solid #e6d9a8", borderRadius: 16, padding: 12 }}><div className="flex gap-2 items-center"><b style={{ color: PLR_G }}>📊 التحليل المرفق ({maAr(v.ana.n)} طالباً • {maAr(v.ana.strug)} يحتاجون دعماً)</b><button className="ma-btn" style={{ marginInlineStart: "auto", color: "#b91c1c", padding: "2px 10px" }} onClick={() => setV({ ...v, ana: null })}>🗑 إزالة المرفق</button></div>
      {[["real", "وصف الواقع"], ["issue", "القضية المقترحة"]].map(([key, l]) => <label key={key} className="text-sm font-bold">{l}<textarea className="ma-inp" style={{ minHeight: 70, height: "auto", padding: 8, lineHeight: 1.9 }} value={ptObj(v.ana.notes)[key] || ""} onChange={e => setV({ ...v, ana: { ...v.ana, notes: { ...ptObj(v.ana.notes), [key]: e.target.value } } })} /></label>)}
      <b style={{ fontSize: 13 }}>أساليب المعالجة</b><PgTable rows={maArr(ptObj(v.ana.notes).treat)} onChange={r => setV(x => ({ ...x, ana: { ...x.ana, notes: { ...ptObj(x.ana.notes), treat: r } } }))} cols={[{ k: "t", l: "الأسلوب" }, { k: "who", l: "المسؤول", w: 150 }, { k: "due", l: "المهلة", w: 100 }]} addLabel="＋ أسلوب" /></div>}
    <div className="flex gap-2 justify-between"><button className="ma-btn" style={{ color: "#b91c1c" }} onClick={onDel}>🗑 حذف الاجتماع</button><span className="flex gap-2"><button className="ma-btn" onClick={onClose}>إلغاء</button><button className="ma-btn pri" style={{ background: PLR_G, borderColor: PLR_G }} onClick={() => onSave({ ...v, no: +v.no || v.no, ax: v.ax.filter(x => x && x.trim()) })}>💾 حفظ</button></span></div></div></div>; }

const plrLink = () => { try { return location.origin + "/#teacher:plr"; } catch { return "/#teacher:plr"; } };

const plrSigMsg = (D, k, x) => `المكرم الأستاذ/ ${x.n} وفقه الله\nالسلام عليكم ورحمة الله وبركاته\n\nنأمل توقيعكم على تشكيل فريق «مجتمع تعلم ${D.sub[k].label}» بصفتكم: ${x.role || "عضو"}، ويمكنكم إضافة ملاحظة أو تعليق أو اقتراح.\n\n🔗 ${plrLink()}\n(الدخول برقم السجل المدني ← مجتمعات التعلّم المهنية)`;

function PlrSigAdmin({ D, k, mem, by, onChange, toast }) {
  const [P, setP] = useState({}); const [open, setOpen] = useState(true);
  useEffect(() => { maGet(PH_NODE).then(v => setP(ptObj(v))).catch(() => {}); }, []);
  const L = mem.filter(x => x && x.n); const done = L.filter(x => plrSigOf(D, k, x.n).img);
  const ping = async xs => { if (!xs.length) return; const r = await pushSend({ to: { names: xs.map(x => x.n) }, title: "✍️ توقيع فريق مجتمع التعلّم", body: `نأمل توقيعك على تشكيل فريق «مجتمع تعلم ${D.sub[k].label}» — ويمكنك كتابة ملاحظة أو اقتراح`, url: "/#teacher:plr", tag: "plr-sig-" + k, by }); toast(r && r.sent ? `🔔 وصل التنبيه إلى ${maAr(r.sent)} جهاز` : "🔔 أُرسل — من لم يفعّل إشعارات الجوال أرسل له الرابط بالواتساب"); };
  const copy = async x => { try { await navigator.clipboard.writeText(plrSigMsg(D, k, x)); toast("📋 نُسخ نص الرسالة مع الرابط"); } catch { window.prompt("انسخ الرسالة:", plrSigMsg(D, k, x)); } };
  const reset = async x => { if (!window.confirm(`إلغاء توقيع ${x.n} ليوقّع من جديد؟`)) return; await maPut(`${PLR_NODE}/msig/${k}/${asmK(x.n)}`, null); onChange(x.n, null); };
  return <div className="grid gap-2" style={{ borderTop: "1.5px dashed #d6c99a", paddingTop: 10 }}>
    <div className="flex gap-2 items-center flex-wrap"><button type="button" onClick={() => setOpen(o => !o)} style={{ background: "none", border: 0, font: "inherit", cursor: "pointer", padding: 0 }}><b style={{ fontSize: 14, color: PLR_G }}>✍️ توقيع أعضاء الفريق ({maAr(done.length)} من {maAr(L.length)}) {open ? "▲" : "▼"}</b></button>
      {L.length > done.length && <button className="ma-btn" style={{ marginInlineStart: "auto" }} onClick={() => ping(L.filter(x => !plrSigOf(D, k, x.n).img))}>🔔 تنبيه من لم يوقّع ({maAr(L.length - done.length)})</button>}</div>
    {open && <div className="grid gap-2">{L.map((x, i) => { const g = plrSigOf(D, k, x.n); const ph = phOf(P, x.n); return <div key={x.n + i} className="grid gap-1" style={{ border: `1.5px solid ${g.img ? "#bbf7d0" : "#e2e8f0"}`, background: g.img ? "#f6fef9" : "#fff", borderRadius: 14, padding: "8px 12px" }}>
      <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 14 }}>{x.n}</b><span className="plr-st" style={{ background: "#f1f5f9", color: "#475569" }}>{x.role || "عضو"}</span>
        {g.img ? <><span className="plr-st" style={{ background: "#dcfce7", color: "#15803d" }}>✓ وقّع {ptWhen(g.at)}</span><img src={g.img} alt="" style={{ height: 32, background: "#fff", borderRadius: 6 }} /></> : <span className="plr-st" style={{ background: "#fef3c7", color: "#92400e" }}>⏳ لم يوقّع</span>}
        <span style={{ marginInlineStart: "auto" }} className="flex gap-1 flex-wrap">{!g.img && <><WaBtn small ph={ph} txt={plrSigMsg(D, k, x)} label={ph ? "واتساب" : "واتساب (بلا رقم)"} /><button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => copy(x)}>📋 نسخ الرابط</button><button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => ping([x])}>🔔</button></>}{g.img && <button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12, color: "#b91c1c" }} onClick={() => reset(x)}>↺ إعادة التوقيع</button>}</span></div>
      {(g.note || g.cm || g.sg) && <div className="grid gap-1" style={{ fontSize: 12.5, fontWeight: 700, color: "#334155" }}>{g.note && <div>📝 <b>ملاحظة:</b> {g.note}</div>}{g.cm && <div>💬 <b>تعليق:</b> {g.cm}</div>}{g.sg && <div>💡 <b>اقتراح:</b> {g.sg}</div>}</div>}
    </div>; })}</div>}
  </div>;
}

function PlrPrintDlg({ D, onClose, toast }) {
  const all = {}; PLR_SUB.forEach(s => plrMeets(D, s.k).forEach(m => { all[m.id] = 1; }));
  const [pk, setPk] = useState({ intro: true, team: true, subs: Object.fromEntries(PLR_SUB.map(s => [s.k, !ptObj(D.cfg.hide)[s.k]])), meets: {}, sum: false, done: true });
  const tg = (g, id) => setPk(p => ({ ...p, [g]: { ...p[g], [id]: !p[g][id] } }));
  const teamSig = maArr(D.team).filter(t => t && t.n && plrSigOf(D, "_team", t.n).img).length;
  const go = () => { const r = plrPrint(D, { pick: pk }); if (r === false) toast("لا يوجد ما يُطبع وفق الاختيار — حدّد اجتماعاً أو قسماً (أو ألغِ «الموقّع والمكتمل فقط»)"); else onClose(); };
  const ck = (on, fn, ch, dis) => <label className="flex gap-2 items-center" style={{ fontWeight: 800, fontSize: 13.5, cursor: "pointer", opacity: dis ? .5 : 1, padding: "3px 0" }}><input type="checkbox" checked={!!on && !dis} disabled={!!dis} onChange={fn} style={{ width: 17, height: 17, accentColor: PLR_G }} />{ch}</label>;
  return <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }} onClick={onClose}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ background: "#fff", borderRadius: 22, width: "min(680px,100%)", maxHeight: "92vh", overflow: "auto", padding: 18, display: "grid", gap: 10 }}>
    <b style={{ fontSize: 17, color: PLR_G }}>🖨 طباعة سجل مجتمعات التعلّم</b>
    <div style={{ background: pk.done ? "#f0fdf4" : "#f8fafc", border: `1.5px solid ${pk.done ? "#86efac" : "#e2e8f0"}`, borderRadius: 14, padding: "8px 12px" }}>{ck(pk.done, () => setPk(p => ({ ...p, done: !p.done })), <span>✅ طباعة الموقَّع والمكتمل فقط <small style={{ color: "#64748b", fontWeight: 700 }}>— لا يُطبع الاجتماع غير المنعقد، ولا الصفوف الفارغة، ولا من لم يوقّع</small></span>)}</div>
    <div className="grid gap-1"><b style={{ fontSize: 13.5, color: "#475569" }}>📘 الأقسام العامة</b>
      {ck(pk.intro, () => setPk(p => ({ ...p, intro: !p.intro })), "الغلاف والمقدمة والأهداف")}
      {ck(pk.team, () => setPk(p => ({ ...p, team: !p.team })), <span>الفريق المنظّم والضوابط <small style={{ color: teamSig ? "#15803d" : "#b45309" }}>(وقّع {maAr(teamSig)} من {maAr(maArr(D.team).filter(t => t && t.n).length)})</small></span>)}
      {ck(pk.sum, () => setPk(p => ({ ...p, sum: !p.sum })), "ملخص الأثر واعتماد السجل")}</div>
    {PLR_SUB.map(s => { const M = plrMeets(D, s.k); const mem = plrMem(D, s.k); const on = M.filter(m => pk.meets[m.id]).length; return <div key={s.k} className="grid gap-1" style={{ border: "1px solid #e5ebe7", borderRight: `5px solid ${s.c}`, borderRadius: 14, padding: "8px 12px" }}>
      <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 14 }}>{s.ic} {D.sub[s.k].label}</b>{M.length > 0 && <button className="ma-btn" style={{ marginInlineStart: "auto", padding: "2px 10px", fontSize: 12 }} onClick={() => setPk(p => { const v = on < M.length; const n = { ...p.meets }; M.forEach(m => { n[m.id] = v; }); return { ...p, meets: n }; })}>{on < M.length ? "تحديد كل الاجتماعات" : "إلغاء التحديد"}</button>}</div>
      {ck(pk.subs[s.k], () => tg("subs", s.k), <span>صفحة الفريق وخريطة الاجتماعات <small style={{ color: "#64748b" }}>(وقّع {maAr(mem.filter(x => x.n && plrSigOf(D, s.k, x.n).img).length)} من {maAr(mem.length)})</small></span>)}
      {M.length ? M.map(m => { const d = plrDone(m); const A = Object.values(ptObj(m.att)).filter(a => a && a.img).length; return <div key={m.id}>{ck(pk.meets[m.id], () => tg("meets", m.id), <span>الاجتماع {maAr(m.no || "")}: {m.t || "—"} <small style={{ color: d ? "#15803d" : "#b45309", fontWeight: 800 }}>{d ? `✓ منعقد • ✍️ ${maAr(A)}/${maAr(mem.length)}` : "⏳ لم يكتمل"}</small></span>, pk.done && !d)}</div>; }) : <small style={{ color: "#94a3b8", fontWeight: 700 }}>لا توجد اجتماعات بعد</small>}
    </div>; })}
    <div className="flex gap-2 flex-wrap"><button className="ma-btn pri" style={{ background: PLR_G, borderColor: PLR_G, padding: "10px 18px" }} onClick={go}>🖨 طباعة المحدد</button><button className="ma-btn gold" onClick={() => { plrPrint(D); onClose(); }}>السجل كاملاً (بالفراغات)</button><button className="ma-btn" onClick={onClose}>إلغاء</button></div>
  </div></div>;
}

function PlrAdmin({ by = "الإدارة" }) {
  const [pdlg, setPdlg] = useState(0); const [D, setD] = useState(null); const [tab, setTab] = useState("rec"); const [ed, setEd] = useState(null); const [E, setE] = useState(null); const [busyE, setBusyE] = useState(false); const [msg, setMsg] = useState("");
  useEffect(() => { plrLoad().then(setD); vsLoad().catch(() => {}); plrNamesLoad(); }, []);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 2500); };
  if (!D) return <div className="ma-card p-10 text-center font-bold" style={{ color: "#94a3b8" }}>⏳ جارٍ تحميل سجل مجتمعات التعلّم…</div>;
  const put = async (p, v) => { const ok = await maPut(`${PLR_NODE}/${p}`, v); toast(ok ? "✅ حُفظ" : "⚠️ تعذّر الحفظ"); };
  const setTop = (k, v) => { setD(x => ({ ...x, [k]: v })); put(k, v); };
  const setSub = (k, p) => { const n = { ...D.sub[k], ...p }; setD(x => ({ ...x, sub: { ...x.sub, [k]: n } })); Object.entries(p).forEach(([a, b]) => put(`sub/${k}/${a}`, b)); };
  const saveMeet = (k, m) => { const id = m.id || pgId(); setSub(k, { meets: { ...D.sub[k].meets, [id]: { ...m, id } } }); setEd(null); };
  const delMeet = (k, id) => { if (!window.confirm("حذف الاجتماع؟")) return; const n = { ...D.sub[k].meets, [id]: { id, del: 1 } }; setSub(k, { meets: n }); setEd(null); };
  const loadE = async () => { setBusyE(true); try { setE(await plrEvidence()); } catch { toast("تعذّر تحميل البيانات"); } setBusyE(false); };
  const S = PLR_SUB.find(s => s.k === tab);
  return <div className="plr ma grid gap-3" dir="rtl" style={{ maxWidth: 1200, margin: "0 auto" }}><style>{MA_CSS + PG_CSS + PLR_CSS}</style>
    <div className="plr-hero"><h1>سجل مجتمعات <em>التعلّم المهنية</em></h1><p>{D.txt.idea}</p><div className="plr-cy">{["تشخيص بداية العام", "تجربة ممارسة تدريسية", "فحص أعمال الطلاب", "تعديل الدعم", "إعادة القياس والقرار"].map((x, i) => <span key={x}><b>{maAr(i + 1)}</b>{x}</span>)}</div>
      <div className="flex gap-2 flex-wrap mt-3"><button className="ma-btn gold" onClick={() => setPdlg(1)}>🖨 طباعة (اختيار الاجتماع / الموقّع فقط)</button><button className="ma-btn" style={{ background: "rgba(255,255,255,.12)", color: "#fff", borderColor: "rgba(255,255,255,.35)" }} onClick={() => plrPrint(D, { intro: 1, k: "__" })}>🖨 الغلاف والمقدمة والفريق</button>
        <label className="flex items-center gap-2" style={{ fontWeight: 800, fontSize: 12.5 }}>منسق المجتمعات المهنية <input className="ma-inp" style={{ width: 200, height: 34 }} defaultValue={D.cfg.coord || ""} onBlur={e => { const c = { ...D.cfg, coord: e.target.value }; setD(x => ({ ...x, cfg: c })); put("cfg/coord", e.target.value); }} /></label></div></div>
    <PlrsAdminCard D={D} setD={setD} toast={toast} />{!!pdlg && <PlrPrintDlg D={D} toast={toast} onClose={() => setPdlg(0)} />}
    <div className="plr-tabs"><button className={`plr-tab ${tab === "rec" ? "on" : ""}`} onClick={() => setTab("rec")}>📘 المقدمة والفريق والضوابط</button>{PLR_SUB.map(s => <button key={s.k} className={`plr-tab ${tab === s.k ? "on" : ""}`} onClick={() => setTab(s.k)}><span style={{ color: tab === s.k ? "#f3d77a" : s.c }}>{s.ic}</span>{s.k === "ar" ? "اللغة العربية" : s.l} <small>({maAr(plrMeets(D, s.k).length)})</small></button>)}<button className={`plr-tab ${tab === "sum" ? "on" : ""}`} onClick={() => setTab("sum")}>🏁 الملخص والاعتماد</button></div>
    {tab === "rec" && <div className="grid gap-3">
      <div className="plr-card grid gap-2">{[["idea", "فكرة السجل"], ["intro", "المقدمة"], ["res", "استعراض النتائج"], ["time", "زمن الاجتماع"]].map(([k, l]) => <label key={k} className="grid gap-1" style={{ fontWeight: 900, fontSize: 13 }}>{l}<textarea className="ma-inp" style={{ minHeight: 60, height: "auto", padding: 8, lineHeight: 1.9 }} defaultValue={D.txt[k]} onBlur={e => { const t = { ...D.txt, [k]: e.target.value }; setD(x => ({ ...x, txt: t })); put(`txt/${k}`, e.target.value); }} /></label>)}</div>
      <div className="plr-card"><b style={{ color: PLR_G }}>🎯 الأهداف</b><PgTable rows={D.goals} onChange={v => setTop("goals", v)} cols={[{ k: "g", l: "الهدف", w: 240 }, { k: "h", l: "كيف يظهر داخل الاجتماع؟" }]} addLabel="＋ هدف" /></div>
      <div className="plr-card"><b style={{ color: PLR_G }}>👥 الفريق المنظّم</b><PgTable rows={D.team} onChange={v => setTop("team", v)} cols={[{ k: "s", l: "الصفة", w: 170 }, { k: "r", l: "الدور", w: 130 }, { k: "t", l: "المهمة" }, { k: "n", l: "الاسم", w: 210 }]} addLabel="＋ عضو" /></div>
      <div className="plr-card"><b style={{ color: PLR_G }}>⚖️ ضوابط الاجتماع</b><PgTable rows={D.rules} onChange={v => setTop("rules", v)} cols={[{ k: "k", l: "الضابط", w: 200 }, { k: "v", l: "المعيار" }]} addLabel="＋ ضابط" /></div></div>}
    {S && (() => { const k = S.k; const M = plrMeets(D, k); const mem = plrMem(D, k); const sug = E ? plrSuggest(D, k, E) : null; return <div className="grid gap-3">
      <div className="plr-card grid gap-2" style={{ borderTop: `5px solid ${S.c}` }}><div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 17, color: PLR_G }}>{S.ic} مجتمع تعلم {D.sub[k].label}</b><span style={{ marginInlineStart: "auto" }} className="flex gap-2"><button className="ma-btn gold" onClick={() => plrPrint(D, { k })}>🖨 طباعة مجتمع المادة</button><button className="ma-btn" onClick={() => { const h = { ...ptObj(D.cfg.hide), [k]: !ptObj(D.cfg.hide)[k] }; setD(x => ({ ...x, cfg: { ...x.cfg, hide: h } })); put("cfg/hide", h); }}>{ptObj(D.cfg.hide)[k] ? "👁 إظهار في السجل" : "🙈 استبعاد من السجل الكامل"}</button></span></div>
        <div className="grid gap-2" style={{ gridTemplateColumns: "1fr 2fr" }}><label className="text-sm font-bold">اسم المجتمع<input className="ma-inp" defaultValue={D.sub[k].label} onBlur={e => setSub(k, { label: e.target.value })} /></label><label className="text-sm font-bold">بداية العمل (إشارة البدء)<input className="ma-inp" defaultValue={D.sub[k].start} onBlur={e => setSub(k, { start: e.target.value })} /></label></div>
        <div><div className="flex gap-2 items-center"><b style={{ fontSize: 13 }}>👥 فريق المادة ({maAr(mem.length)}) {!Array.isArray(D.sub[k].mem) || !D.sub[k].mem.length ? <small style={{ color: "#64748b" }}>— تلقائياً من الجدول المدرسي</small> : null}</b>{Array.isArray(D.sub[k].mem) && D.sub[k].mem.length > 0 && <button className="ma-btn" style={{ padding: "2px 10px" }} onClick={() => setSub(k, { mem: null })}>↺ من الجدول</button>}</div>
          <PgTable rows={mem} onChange={v => setSub(k, { mem: v })} cols={[{ k: "n", l: "اسم العضو", w: 260 }, { k: "role", l: "الصفة", t: "sel", o: ["رئيس مجتمع المادة", "رئيس الفريق", "مقرر الاجتماع", "عضو"], w: 170 }]} addLabel="＋ عضو" /></div>
        <PlrSigAdmin D={D} k={k} mem={mem} by={by} toast={toast} onChange={(n, v) => setD(x => { const ms = { ...ptObj(ptObj(x.G).msig) }; const sk = { ...ptObj(ms[k]) }; if (v) sk[asmK(n)] = v; else delete sk[asmK(n)]; ms[k] = sk; return { ...x, G: { ...x.G, msig: ms } }; })} /></div>
      <div className="plr-card grid gap-2"><div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 15, color: PLR_G }}>🗓️ الاجتماعات</b><button className="ma-btn pri" style={{ marginInlineStart: "auto", background: PLR_G, borderColor: PLR_G }} onClick={() => setEd({ k, m: { no: (M.length ? Math.max(...M.map(x => +x.no || 0)) : 0) + 1, t: "", g: "", ax: ["", "", ""], p: "", place: "مصادر التعلم", recs: [{}, {}, {}] } })}>＋ اجتماع جديد</button></div>
        {M.map(m => { const A = Object.keys(ptObj(m.att)).length; const R = maArr(m.recs).filter(r => r && r.t); return <div key={m.id} className="plr-m" style={{ "--c": S.c }}><span className="n">{maAr(m.no || "")}</span><div style={{ minWidth: 0 }}><b style={{ fontSize: 14.5 }}>{m.t || "—"}</b><div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>{m.date ? `${pgDay(m.date)} ${pgHij(m.date)}` : "لم يُحدَّد الموعد"}{m.time ? ` • ${m.time}` : ""} • ✍️ {maAr(A)}/{maAr(mem.length)} وقّعوا • 📌 {maAr(R.filter(r => r.st === "تم").length)}/{maAr(R.length)} توصية منفذة{m.ana && m.ana.n ? <span style={{ marginInlineStart: 6, background: "#fef3c7", color: "#92400e", borderRadius: 99, padding: "1px 8px", fontWeight: 900 }}>📊 تحليل مرفق ({maAr(m.ana.strug)} بحاجة لدعم)</span> : null}</div></div>
          <div className="flex gap-1"><button className="ma-btn" onClick={() => setEd({ k, m })}>✏️ تحرير</button><button className="ma-btn gold" onClick={() => plrPrint(D, { k, m: m.id })}>🖨</button></div></div>; })}</div>
      <div className="plr-card" style={{ padding: 10 }}><PlrIntel api={lvApi()} evid={async () => { const e = await plrEvidence(); setE(e); return e; }} k={k} label={D.sub[k].label} color={S.c} meets={M} sug={sug}
        mem={mem.filter(x => x && x.n).map(x => ({ n: x.n, role: x.role, img: plrSigOf(D, k, x.n).img }))}
        onAttach={(mid, ana) => { const m0 = D.sub[k].meets[mid]; if (!m0) return; setSub(k, { meets: { ...D.sub[k].meets, [mid]: { ...m0, ana } } }); toast("📎 أُرفق التحليل بالاجتماع — يظهر عند طباعته"); }}
        onAdopt={ana => sug && setEd({ k, m: { no: sug.no, t: sug.s.t, g: sug.s.g, ax: sug.s.ax, p: sug.s.p, place: "مصادر التعلم", recs: sug.recs, ana } })}
        onPrint={(ana, names) => { const r = plrDoc(piPages(ana, plrAnaCtx(D, k, "تقرير التحليل الذكي لبيانات المادة", names))); if (r === false) toast("لا توجد بيانات للطباعة"); }} /></div>
    </div>; })()}
    {tab === "sum" && <div className="grid gap-3"><div className="plr-card" style={{ overflowX: "auto" }}><table className="pg-tb" style={{ minWidth: 760 }}><thead><tr><th>المادة</th><th>المخططة</th><th>المنفذ</th><th>تنفيذ التوصيات</th><th>أبرز ممارسة ثبت أثرها</th><th>الخطوة التالية</th></tr></thead><tbody>{PLR_SUB.map(s => { const M = plrMeets(D, s.k); const r = plrRecRate(D, s.k); const x = ptObj(D.sum[s.k]); return <tr key={s.k}><td style={{ fontWeight: 900, paddingTop: 10 }}>{D.sub[s.k].label}</td><td style={{ textAlign: "center", paddingTop: 10 }}>{maAr(M.length)}</td><td style={{ textAlign: "center", paddingTop: 10 }}>{maAr(M.filter(plrDone).length)}</td><td style={{ textAlign: "center", paddingTop: 10, fontWeight: 900 }}>{r == null ? "—" : maAr(r) + "٪"}</td><td><input defaultValue={x.best || ""} onBlur={e => { const v = { ...x, best: e.target.value }; setD(d => ({ ...d, sum: { ...d.sum, [s.k]: v } })); put(`sum/${s.k}`, v); }} /></td><td><input defaultValue={x.next || ""} onBlur={e => { const v = { ...x, next: e.target.value }; setD(d => ({ ...d, sum: { ...d.sum, [s.k]: v } })); put(`sum/${s.k}`, v); }} /></td></tr>; })}</tbody></table></div>
      <div className="plr-card grid gap-2">{PLR_REV.map((q, i) => <label key={i} className="grid gap-1" style={{ fontWeight: 900, fontSize: 13 }}>{q}<textarea className="ma-inp" style={{ minHeight: 50, height: "auto", padding: 8 }} defaultValue={D.rev["q" + i] || ""} onBlur={e => { const v = { ...D.rev, ["q" + i]: e.target.value }; setD(x => ({ ...x, rev: v })); put(`rev/q${i}`, e.target.value); }} /></label>)}
        <label className="text-sm font-bold" style={{ maxWidth: 260 }}>تاريخ اعتماد السجل<input type="date" className="ma-inp" defaultValue={D.appr.date || ""} onBlur={e => put("appr/date", e.target.value)} /></label></div></div>}
    {ed && <PlrMeetEd D={D} k={ed.k} m={ed.m} onClose={() => setEd(null)} onSave={m => saveMeet(ed.k, m)} onDel={() => ed.m.id ? delMeet(ed.k, ed.m.id) : setEd(null)} />}
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div>;
}


function PlrMemSign({ D, s, me, myName, onSaved }) {
  const n = myName(s.k); const x = plrMem(D, s.k).find(m => m.n === n) || { n, role: "عضو" }; const g = plrSigOf(D, s.k, n);
  const [f, setF] = useState({ note: g.note || "", cm: g.cm || "", sg: g.sg || "" }); const [pad, setPad] = useState(false); const [busy, setBusy] = useState(false); const [ok, setOk] = useState("");
  const save = async img => { setBusy(true); const v = { ...g, n, role: x.role || "عضو", note: f.note.trim(), cm: f.cm.trim(), sg: f.sg.trim(), ...(img ? { img, at: Date.now() } : { up: Date.now() }) }; Object.keys(v).forEach(z => (v[z] === "" || v[z] === undefined) && delete v[z]);
    const r = await maPut(`${PLR_NODE}/msig/${s.k}/${asmK(n)}`, v); setBusy(false); setPad(false); if (r) { onSaved(s.k, n, v); setOk(img ? "✅ تم التوقيع — شكراً لك" : "✅ حُفظت ملاحظاتك"); setTimeout(() => setOk(""), 3000); } else setOk("⚠️ تعذّر الحفظ"); };
  const changed = (f.note || "") !== (g.note || "") || (f.cm || "") !== (g.cm || "") || (f.sg || "") !== (g.sg || "");
  return <div className="grid gap-2" style={{ border: `2px solid ${g.img ? "#bbf7d0" : PLR_GD}`, background: g.img ? "#f6fef9" : "#fffbeb", borderRadius: 16, padding: 12 }}>
    <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 14.5, color: PLR_G }}>✍️ توقيع عضوية فريق المادة</b><span className="plr-st" style={{ background: "#fff", color: "#475569" }}>صفتك: {x.role || "عضو"}</span>
      {g.img && <><span className="plr-st" style={{ background: "#dcfce7", color: "#15803d" }}>✓ وقّعت {ptWhen(g.at)}</span><img src={g.img} alt="" style={{ height: 34, background: "#fff", borderRadius: 6 }} /></>}</div>
    <div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>بتوقيعك تؤكد اطلاعك على تشكيل الفريق وخريطة الاجتماعات. الكتابة أدناه اختيارية وتصل للإدارة مع توقيعك.</div>
    {[["note", "📝 ملاحظة"], ["cm", "💬 تعليق"], ["sg", "💡 اقتراح"]].map(([k, l]) => <label key={k} className="grid gap-1" style={{ fontWeight: 900, fontSize: 12.5 }}>{l}<textarea className="ma-inp" style={{ minHeight: 42, height: "auto", padding: 8 }} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} placeholder="اختياري" /></label>)}
    <div className="flex gap-2 flex-wrap items-center">{!g.img ? <button className="ma-btn pri" style={{ background: PLR_G, borderColor: PLR_G }} disabled={busy} onClick={() => setPad(true)}>✍️ وقّع الآن</button> : <><button className="ma-btn pri" style={{ background: PLR_G, borderColor: PLR_G }} disabled={busy || !changed} onClick={() => save(null)}>💾 حفظ الملاحظات</button><button className="ma-btn" disabled={busy} onClick={() => setPad(true)}>✍️ إعادة التوقيع</button></>}{ok && <b style={{ fontSize: 13, color: /⚠️/.test(ok) ? "#b91c1c" : "#15803d" }}>{ok}</b>}</div>
    {pad && <HfxSigPad title="توقيع عضوية فريق المادة" onCancel={() => setPad(false)} onDone={img => save(img)} />}
  </div>;
}


function PlrTeacher({ me }) {
  const [D, setD] = useState(null); const [pad, setPad] = useState(null); const [msg, setMsg] = useState("");
  useEffect(() => { plrLoad().then(setD); }, []);
  if (!D) return <div className="ma-card p-10 text-center font-bold" style={{ color: "#94a3b8" }}>⏳ جارٍ التحميل…</div>;
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 2500); };
  const mine = PLR_SUB.filter(s => plrMem(D, s.k).some(x => x.n && cvMatch(x.n, { me: { name: me.name } }) === "me"));
  const myName = k => (plrMem(D, k).find(x => x.n && cvMatch(x.n, { me: { name: me.name } }) === "me") || {}).n || me.name;
  const sign = async (k, m, img, f) => { const key = asmK(myName(k)); const v = { img, at: Date.now(), f: f || "" }; await maPut(`${PLR_NODE}/sub/${k}/meets/${m.id}/att/${key}`, v); setD(x => { const s = x.sub[k]; return { ...x, sub: { ...x.sub, [k]: { ...s, meets: { ...s.meets, [m.id]: { ...s.meets[m.id], att: { ...ptObj(s.meets[m.id].att), [key]: v } } } } } }; }); setPad(null); toast("✅ وُقّع الحضور"); };
  const setRec = async (k, m, i, st) => { const R = [...maArr(m.recs)]; R[i] = { ...R[i], st }; await maPut(`${PLR_NODE}/sub/${k}/meets/${m.id}/recs`, R); setD(x => { const s = x.sub[k]; return { ...x, sub: { ...x.sub, [k]: { ...s, meets: { ...s.meets, [m.id]: { ...s.meets[m.id], recs: R } } } } }; }); toast("✅ تم التحديث"); };
  const first = String(me.name).split(" ")[0];
  return <div className="plr ma grid gap-3" dir="rtl" style={{ maxWidth: 1000, margin: "0 auto" }}><style>{MA_CSS + PG_CSS + PLR_CSS}</style>
    <div className="plr-hero"><h1>مجتمعات <em>التعلّم المهنية</em></h1><p>أهلاً أ. {first} — هنا اجتماعات مجتمع مادتك: الهدف والمحاور، وتوقيع حضورك ومتابعتك للتوصية السابقة، والتوصيات المسندة إليك.</p></div>
    {!mine.length && <div className="plr-card text-center" style={{ color: "#64748b", fontWeight: 800 }}>لست ضمن فرق مجتمعات التعلم الأربعة (العربية، الرياضيات، العلوم، الإنجليزية) حسب الجدول المدرسي.</div>}
    {mine.map(s => { const M = plrMeets(D, s.k); const key = asmK(myName(s.k)); return <div key={s.k} className="plr-card grid gap-2" style={{ borderTop: `5px solid ${s.c}` }}><b style={{ fontSize: 16, color: PLR_G }}>{s.ic} مجتمع تعلم {D.sub[s.k].label}</b>
      <PlrMemSign D={D} s={s} me={me} myName={myName} onSaved={(k, n, v) => setD(x => { const ms = { ...ptObj(ptObj(x.G).msig) }; ms[k] = { ...ptObj(ms[k]), [asmK(n)]: v }; return { ...x, G: { ...x.G, msig: ms } }; })} /><div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>{D.sub[s.k].start}</div>
      {M.map(m => { const a = ptObj(ptObj(m.att)[key]); const R = maArr(m.recs).map((r, i) => ({ ...r, i })).filter(r => r.t); const mineR = R.filter(r => r.who && (r.who.includes(first) || /أعضاء|كل معلم|الجميع/.test(r.who)));
        return <div key={m.id} className="plr-m" style={{ "--c": s.c, gridTemplateColumns: "auto minmax(0,1fr)" }}><span className="n">{maAr(m.no || "")}</span><div className="grid gap-1" style={{ minWidth: 0 }}><b>{m.t}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{m.date ? `${pgDay(m.date)} ${pgHij(m.date)}${m.time ? " • " + m.time : ""} • ${m.place || ""}` : "الموعد يُحدَّد لاحقاً"}</div>
          <div style={{ fontSize: 12.5, fontWeight: 700 }}>🎯 {m.g}</div>{maArr(m.ax).length > 0 && <div style={{ fontSize: 12, color: "#334155" }}>{maArr(m.ax).map((x, i) => `${maAr(i + 1)}. ${x}`).join("  ")}</div>}
          {mineR.length > 0 && <div className="grid gap-1" style={{ background: "#f8fafc", borderRadius: 12, padding: 8 }}><b style={{ fontSize: 12.5, color: PLR_G }}>📌 توصيات مسندة إليك</b>{mineR.map(r => <div key={r.i} className="flex gap-2 items-center flex-wrap" style={{ fontSize: 12.5, fontWeight: 700 }}><span style={{ flex: 1 }}>{r.t} <small style={{ color: "#64748b" }}>({r.due || ""})</small></span>{PLR_ST.map(x => <button key={x} className={`pg-chip ${r.st === x ? "on" : ""}`} onClick={() => setRec(s.k, m, r.i, x)}>{x}</button>)}</div>)}</div>}
          <div className="flex gap-2 items-center flex-wrap">{a.img ? <><span className="plr-st" style={{ background: "#dcfce7", color: "#15803d" }}>✓ وقّعت الحضور {ptWhen(a.at)}</span><img src={a.img} alt="" style={{ height: 30 }} /></> : <button className="ma-btn pri" style={{ background: PLR_G, borderColor: PLR_G }} onClick={() => setPad({ k: s.k, m, f: "" })}>✍️ توقيع الحضور</button>}{a.f && <small style={{ color: "#475569", fontWeight: 700 }}>متابعتي: {a.f}</small>}</div></div></div>; })}</div>; })}
    {pad && !pad.go && <div className="stt-sheet" onClick={() => setPad(null)}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ padding: 16, display: "grid", gap: 8 }}><b style={{ color: PLR_G }}>متابعة توصية سابقة (اختياري)</b><textarea className="ma-inp" style={{ minHeight: 60, height: "auto", padding: 8 }} placeholder="مثال: طبّقت الروتين في ٣ حصص، وأحضرت ٣ عينات" value={pad.f} onChange={e => setPad({ ...pad, f: e.target.value })} /><button className="ma-btn pri" onClick={() => setPad({ ...pad, go: 1 })}>متابعة للتوقيع ←</button></div></div>}
    {pad && pad.go && <HfxSigPad title="توقيع الحضور" onCancel={() => setPad(null)} onDone={img => sign(pad.k, pad.m, img, pad.f)} />}
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div>;
}


const plrsLink = () => { try { return location.origin + "/#plrs"; } catch { return "/#plrs"; } };

const plrsGroupMsg = () => `الزملاء الكرام في ${SP.name}\nالسلام عليكم ورحمة الله وبركاته\n\nنأمل التكرم بالدخول برقم الهوية والتوقيع على سجل «مجتمعات التعلّم المهنية» (تشكيل الفرق وخريطة الاجتماعات)، ويمكنكم إضافة ملاحظة أو اقتراح بند جديد.\n\n🔗 ${plrsLink()}\n\nشاكرين تعاونكم`;

function PlrsAdminCard({ D, setD, toast }) {
  const [open, setOpen] = useState(false); const [st, setSt] = useState(null);
  useEffect(() => { crStaff().then(setSt).catch(() => setSt([])); }, []);
  const MS = ptObj(ptObj(D.G).msig); const rows = []; Object.entries(MS).forEach(([k, o]) => Object.entries(ptObj(o)).forEach(([nk, v]) => { if (v && (v.img || v.note || maArr(v.add).length)) rows.push({ k, nk, v }); }));
  const lbl = k => k === "_team" ? "الفريق المنظّم" : k === "_gen" ? "اطلاع عام" : `مجتمع ${(D.sub[k] || {}).label || k}`;
  const signedN = new Set(rows.filter(r => r.v.img).map(r => plrNm(r.v.n))); const notSigned = st ? st.filter(s => !rows.some(r => r.v.img && (r.v.hk === s.hk || plrSameName(r.v.n, s.n)))) : [];
  const adds = rows.flatMap(r => maArr(r.v.add).map((a, i) => ({ ...r, a, i })));
  const approve = async x => { const t = x.a.t; if (t === "goal") { const g = [...maArr(D.goals), { g: x.a.x, h: "" }]; setD(d => ({ ...d, goals: g })); await maPut(`${PLR_NODE}/goals`, g); }
    else if (t === "rule") { const g = [...maArr(D.rules), { k: x.a.x.slice(0, 40), v: x.a.x }]; setD(d => ({ ...d, rules: g })); await maPut(`${PLR_NODE}/rules`, g); }
    const add = maArr(x.v.add).map((a, i) => i === x.i ? { ...a, ok: Date.now() } : a); await maPut(`${PLR_NODE}/msig/${x.k}/${x.nk}/add`, add);
    setD(d => { const ms = { ...ptObj(ptObj(d.G).msig) }; ms[x.k] = { ...ptObj(ms[x.k]), [x.nk]: { ...x.v, add } }; return { ...d, G: { ...d.G, msig: ms } }; }); toast(t === "goal" || t === "rule" ? "✅ اعتُمد وأُضيف للسجل" : "✅ اعتُمد"); };
  const copy = async () => { try { await navigator.clipboard.writeText(plrsGroupMsg()); toast("📋 نُسخت الرسالة مع الرابط"); } catch { window.prompt("انسخ:", plrsGroupMsg()); } };
  const TM = maArr(D.team).filter(t => t && t.n).map(t => ({ ...t, g: plrSigOf(D, "_team", t.n) })); const tmNo = TM.filter(t => !t.g.img);
  const tmMsg = () => `الزملاء الكرام أعضاء «الفريق المنظّم لمجتمعات التعلّم المهنية»\nالسلام عليكم ورحمة الله وبركاته\n\nنأمل التكرم بالدخول برقم الهوية والتوقيع إلكترونياً على تشكيل الفريق المنظّم ومهامه${tmNo.length && tmNo.length < TM.length ? `\n(المتبقي: ${tmNo.map(t => t.n).join("، ")})` : ""}\n\n🔗 ${plrsLink()}\n\nشاكرين تعاونكم`;
  const tmPush = async () => { const L = tmNo.length ? tmNo : TM; if (!L.length) { toast("أضف أسماء الفريق المنظّم أولاً"); return; } const r = await pushSend({ to: { names: L.map(t => t.n) }, title: "✍️ توقيع الفريق المنظّم لمجتمعات التعلّم", body: "أنت عضو في الفريق المنظّم — نأمل الدخول برقم الهوية والتوقيع إلكترونياً", url: "/#plrs", tag: "plrs-team", urgent: true }); toast(r && r.sent ? `🔔 وصل ${maAr(r.sent)} جهاز` : "🔔 أُرسل — من لم يفعّل الإشعارات أرسل له بالواتساب"); };
  return <div className="plr-card grid gap-2" style={{ border: `2px solid ${PLR_GD}`, background: "linear-gradient(160deg,#fffbeb,#fff)" }}><style>{EXR_CSS}</style>
    <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 16, color: PLR_G }}>🔗 رابط التوقيع الموحّد لجميع المنسوبين</b><span className="plr-st" style={{ background: "#dcfce7", color: "#15803d" }}>وقّع {maAr(signedN.size)}{st ? ` من ${maAr(st.length)}` : ""}</span>{adds.filter(x => !x.a.ok).length > 0 && <span className="plr-st" style={{ background: "#fef3c7", color: "#92400e" }}>➕ {maAr(adds.filter(x => !x.a.ok).length)} بند بانتظار الاعتماد</span>}</div>
    <div className="grid gap-2" style={{ background: "#fff", border: "1.5px solid #99f6e4", borderRadius: 14, padding: "8px 12px" }}><div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 14, color: "#0f766e" }}>👥 توقيع الفريق المنظّم</b><span className="plr-st" style={{ background: tmNo.length ? "#fef3c7" : "#dcfce7", color: tmNo.length ? "#92400e" : "#15803d" }}>وقّع {maAr(TM.length - tmNo.length)} من {maAr(TM.length)}</span>
      <span className="flex gap-2 flex-wrap" style={{ marginInlineStart: "auto" }}><button className="ma-btn" style={{ background: "#0f766e", color: "#fff", borderColor: "#0f766e" }} onClick={tmPush}>🔔 إرسال طلب التوقيع للفريق{tmNo.length && tmNo.length < TM.length ? ` (${maAr(tmNo.length)})` : ""}</button><a className="ma-btn" style={{ background: "#16a34a", color: "#fff", borderColor: "#16a34a" }} href={`https://wa.me/?text=${encodeURIComponent(tmMsg())}`} target="_blank" rel="noreferrer">📲 واتساب للفريق</a></span></div>
      <div className="flex gap-1 flex-wrap">{TM.map(t => <span key={t.n} className="plr-st" style={{ background: t.g.img ? "#dcfce7" : "#f1f5f9", color: t.g.img ? "#15803d" : "#64748b", alignItems: "center", gap: 4 }}>{t.g.img ? "✓" : "⏳"} {t.n}{t.g.img && <img src={t.g.img} alt="" style={{ height: 16 }} />}</span>)}{!TM.length && <small style={{ color: "#94a3b8", fontWeight: 700 }}>أضف أسماء الفريق المنظّم من تبويب «المقدمة والفريق والضوابط»</small>}</div></div>
    <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>أرسله لقروب المعلمين والإداريين: يدخل كلٌّ برقم هويته، فتظهر له البنود الخاصة به (فريق مادته أو الفريق المنظّم أو الاطلاع على السجل)، ويُسأل قبل التوقيع إن كان يريد كتابة ملاحظة أو إضافة بند.</div>
    <div className="flex gap-2 flex-wrap items-center"><code style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, padding: "4px 10px", fontSize: 12.5, direction: "ltr" }}>{plrsLink()}</code>
      <a className="ma-btn" style={{ background: "#16a34a", color: "#fff", borderColor: "#16a34a" }} href={`https://wa.me/?text=${encodeURIComponent(plrsGroupMsg())}`} target="_blank" rel="noreferrer">📲 إرسال للقروب بالواتساب</a><button className="ma-btn" onClick={copy}>📋 نسخ الرسالة</button>
      {notSigned.length > 0 && <button className="ma-btn" onClick={async () => { const r = await pushSend({ to: { names: notSigned.map(s => s.n) }, title: "✍️ توقيع سجل مجتمعات التعلّم", body: "نأمل الدخول برقم الهوية والتوقيع — ويمكنك إضافة ملاحظة أو بند", url: "/#plrs", tag: "plrs" }); toast(r && r.sent ? `🔔 وصل ${maAr(r.sent)} جهاز` : "🔔 أُرسل — من لم يفعّل الإشعارات أرسل له بالواتساب"); }}>🔔 تنبيه من لم يوقّع ({maAr(notSigned.length)})</button>}
      <button className="ma-btn" style={{ marginInlineStart: "auto" }} onClick={() => setOpen(o => !o)}>{open ? "▲ إخفاء" : "▼ التوقيعات والملاحظات"}</button></div>
    {open && <div className="grid gap-2">
      {adds.length > 0 && <div className="exr-tw" style={{ maxHeight: "40vh" }}><table className="exr-t" style={{ minWidth: 640 }}><thead><tr><th>المقترِح</th><th>المجتمع</th><th>نوع البند</th><th>النص</th><th>الحالة</th></tr></thead><tbody>{adds.map(x => <tr key={x.k + x.nk + x.i}><td className="r"><b>{x.v.n}</b></td><td>{lbl(x.k)}</td><td>{(PLRS_ADD_T.find(y => y[0] === x.a.t) || ["", "بند"])[1]}</td><td className="r" style={{ maxWidth: 320 }}>{x.a.x}</td><td>{x.a.ok ? <span className="exr-p" style={{ background: "#dcfce7", color: "#15803d" }}>✓ اعتُمد</span> : <button className="exr-b" style={{ background: PLR_G, color: "#fff", borderColor: PLR_G }} onClick={() => approve(x)}>✅ اعتماد{x.a.t === "goal" ? " وإضافة للأهداف" : x.a.t === "rule" ? " وإضافة للضوابط" : ""}</button>}</td></tr>)}</tbody></table></div>}
      <div className="exr-tw" style={{ maxHeight: "45vh" }}><table className="exr-t" style={{ minWidth: 640 }}><thead><tr><th>الاسم</th><th>البند الموقَّع</th><th>الصفة</th><th>التوقيع</th><th>الملاحظة</th></tr></thead><tbody>{rows.sort((a, b) => (b.v.at || 0) - (a.v.at || 0)).map(r => <tr key={r.k + r.nk}><td className="r"><b>{r.v.n}</b></td><td>{lbl(r.k)}</td><td style={{ fontSize: 12 }}>{r.v.role || "—"}</td><td>{r.v.img ? <><img src={r.v.img} alt="" style={{ height: 28, verticalAlign: "middle" }} /> <small style={{ color: "#64748b" }}>{ptWhen(r.v.at)}</small></> : "—"}</td><td className="r" style={{ fontSize: 12, maxWidth: 260, whiteSpace: "pre-wrap" }}>{r.v.note || r.v.cm || r.v.sg || "—"}</td></tr>)}</tbody></table></div>
      {st && notSigned.length > 0 && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#92400e" }}>⏳ لم يوقّع بعد ({maAr(notSigned.length)}): {notSigned.map(s => s.n).join("، ")}</div>}
    </div>}
  </div>;
}


function plrsItems(D, n) {
  const out = [];
  PLR_SUB.forEach(s => { const m = plrMem(D, s.k).find(x => x && plrSameName(x.n, n)); if (m) out.push({ k: s.k, key: m.n, role: m.role || "عضو", t: `عضوية فريق «مجتمع تعلم ${D.sub[s.k].label}»`, ic: s.ic, c: s.c }); });
  const tm = maArr(D.team).find(x => x && plrSameName(x.n, n)); if (tm) out.push({ k: "_team", key: tm.n, role: [tm.s, tm.r].filter(Boolean).join(" — ") || "عضو الفريق المنظّم", t: "عضوية الفريق المنظّم لمجتمعات التعلّم", ic: "👥", c: "#0f766e" });
  if (!out.length) out.push({ k: "_gen", key: n, role: "منسوب المدرسة", t: "الاطلاع على سجل مجتمعات التعلّم المهنية", ic: "📘", c: "#475569" });
  return out;
}

const plrsSigOf = (D, it) => ptObj(ptObj(ptObj(ptObj(D.G).msig)[it.k])[asmK(it.key)]);

function PlrsDirect({ onBack }) {
  const [D, setD] = useState(null); const [nid, setNid] = useState(""); const [err, setErr] = useState(""); const [me, setMe] = useState(null);
  const [ask, setAsk] = useState(null); const [pad, setPad] = useState(null); const [busy, setBusy] = useState(false); const [ok, setOk] = useState("");
  useEffect(() => { plrLoad().then(d => { setD(d); try { const m = JSON.parse(localStorage.getItem("plrs-me") || "null"); if (m && m.n) setMe(m); } catch {} }).catch(() => setD({ err: 1 })); }, []);
  const verify = async () => { setErr(""); const n = licNormId(nid); if (n.length !== 10) { setErr("أدخل رقم الهوية كاملاً (١٠ أرقام)"); return; } setBusy(true);
    try { const hk = hdK(await licHash(n)); const [st, hn] = await Promise.all([crStaff(), maGet(HD_T)]); let t = st.find(x => x.hk === hk); if (!t) { const h = ptObj(ptObj(hn)[hk]); if (h.n) t = { hk, n: h.n }; }
      if (!t) { setErr("رقم الهوية غير مسجل في بيانات منسوبي المدرسة — تواصل مع الإدارة"); return; } const m = { hk, n: t.n }; try { localStorage.setItem("plrs-me", JSON.stringify(m)); } catch {} setMe(m); } finally { setBusy(false); } };
  const wrap = ch => <div className="plr ma" dir="rtl" style={{ minHeight: "100vh", background: "linear-gradient(160deg,#f6f1e1,#f8fafc 55%,#ecfdf5)", padding: "14px 10px 40px" }}><style>{MA_CSS + PLR_CSS}</style><div style={{ maxWidth: 720, margin: "0 auto" }} className="grid gap-3">
    <div className="plr-hero" style={{ padding: "16px 18px" }}><h1 style={{ fontSize: 21 }}>✍️ توقيع سجل مجتمعات <em>التعلّم المهنية</em></h1><p style={{ margin: 0 }}>{HFX_SCHOOL}</p></div>{ch}</div></div>;
  if (!D) return wrap(<div className="plr-card text-center font-bold">⏳ جاري التحميل…</div>);
  if (D.err) return wrap(<div className="plr-card text-center font-bold" style={{ color: "#b91c1c" }}>تعذّر الاتصال — حاول مرة أخرى</div>);
  if (!me) return wrap(<div className="plr-card grid gap-2" style={{ maxWidth: 460, justifySelf: "center", width: "100%" }}><b style={{ fontSize: 16 }}>🔐 أدخل رقم هويتك (معلم أو إداري)</b>
    <input className="ma-inp" style={{ fontSize: 20, textAlign: "center", letterSpacing: 3, height: 50 }} inputMode="numeric" maxLength={10} value={nid} onChange={e => setNid(e.target.value.replace(/\D/g, ""))} onKeyDown={e => e.key === "Enter" && verify()} placeholder="رقم الهوية" />
    {err && <div style={{ color: "#b91c1c", fontWeight: 900, fontSize: 13.5 }}>⚠️ {err}</div>}<button className="ma-btn pri" style={{ background: PLR_G, borderColor: PLR_G, justifyContent: "center", padding: 12, fontSize: 15 }} disabled={busy} onClick={verify}>{busy ? "⏳" : "دخول"}</button>
    <small style={{ color: "#64748b", fontWeight: 700 }}>يُستخدم رقم الهوية للتحقق فقط ولا يُحفظ.</small></div>);
  const IT = plrsItems(D, me.n);
  const save = async (it, img) => { setBusy(true); const g = plrsSigOf(D, it); const a = ask || {}; const add = [...maArr(g.add), ...(a.addX && a.addX.trim() ? [{ t: a.addT || "other", x: a.addX.trim(), at: Date.now() }] : [])];
    const v = { ...g, n: it.key, role: it.role, hk: me.hk, img: img || g.img, at: g.at || Date.now(), ...(a.note && a.note.trim() ? { note: [g.note, a.note.trim()].filter(Boolean).join("\n") } : {}), ...(add.length ? { add } : {}), up: Date.now() };
    const r = await maPut(`${PLR_NODE}/msig/${it.k}/${asmK(it.key)}`, v); setBusy(false); setPad(null);
    if (!r) { setOk("⚠️ تعذّر الحفظ — حاول مرة أخرى"); return; }
    setD(x => { const ms = { ...ptObj(ptObj(x.G).msig) }; ms[it.k] = { ...ptObj(ms[it.k]), [asmK(it.key)]: v }; return { ...x, G: { ...x.G, msig: ms } }; });
    if ((a.note && a.note.trim()) || (a.addX && a.addX.trim())) pushSend({ to: { roles: ["a"] }, title: `🌿 ${me.n} — ${a.addX ? "اقتراح بند" : "ملاحظة"} على مجتمعات التعلّم`, body: (a.addX || a.note || "").slice(0, 120), url: "/#plcr", tag: "plrs-" + asmK(it.key), by: me.n });
    setAsk(null); setOk(img ? "✅ تم التوقيع والإرسال — شكراً لك" : "✅ أُرسلت إضافتك للإدارة"); setTimeout(() => setOk(""), 4000); };
  const saveAtt = async ({ k, m, key }, img) => { setBusy(true); const v = { ...ptObj(ptObj(m.att)[asmK(key)]), img, at: Date.now(), hk: me.hk }; const r = await maPut(`${PLR_NODE}/sub/${k}/meets/${m.id}/att/${asmK(key)}`, v); setBusy(false); setPad(null);
    if (!r) { setOk("⚠️ تعذّر الحفظ — حاول مرة أخرى"); return; }
    setD(x => { const sb = x.sub[k]; const mm = ptObj(sb.meets)[m.id]; return { ...x, sub: { ...x.sub, [k]: { ...sb, meets: { ...sb.meets, [m.id]: { ...mm, att: { ...ptObj(mm.att), [asmK(key)]: v } } } } } }; });
    setOk("✅ تم توقيع الحضور — شكراً لك"); setTimeout(() => setOk(""), 4000); };
  return wrap(<>
    <div className="plr-card flex gap-2 items-center flex-wrap"><b style={{ fontSize: 15.5 }}>👤 {me.n}</b><button className="ma-btn" style={{ marginInlineStart: "auto", padding: "4px 12px", fontSize: 12.5 }} onClick={() => { try { localStorage.removeItem("plrs-me"); } catch {} setMe(null); setNid(""); }}>لست أنا</button></div>
    {ok && <div className="plr-card" style={{ background: /⚠️/.test(ok) ? "#fef2f2" : "#f0fdf4", color: /⚠️/.test(ok) ? "#b91c1c" : "#15803d", fontWeight: 900, textAlign: "center", fontSize: 15 }}>{ok}</div>}
    {IT.map(it => { const g = plrsSigOf(D, it); return <div key={it.k} className="plr-card grid gap-2" style={{ borderRight: `6px solid ${g.img ? "#16a34a" : it.c}` }}>
      <div className="flex gap-2 items-center flex-wrap"><span style={{ fontSize: 22 }}>{it.ic}</span><b style={{ fontSize: 15 }}>{it.t}</b><span className="plr-st" style={{ background: "#f1f5f9", color: "#475569" }}>صفتك: {it.role}</span>
        {g.img ? <span className="plr-st" style={{ marginInlineStart: "auto", background: "#dcfce7", color: "#15803d" }}>✓ وقّعت {ptWhen(g.at)}</span> : <span className="plr-st" style={{ marginInlineStart: "auto", background: "#fef3c7", color: "#92400e" }}>⏳ بانتظار توقيعك</span>}</div>
      {it.k !== "_gen" && it.k !== "_team" && (() => { const M = plrMeets(D, it.k); const today = maKey(new Date()); const MA = M.filter(m => m.date && m.date <= today); return M.length ? <div className="grid gap-1"><div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>🗓️ خريطة الاجتماعات: {M.slice(0, 6).map(m => `${maAr(m.no || "")}) ${m.t || "—"}`).join(" • ")}</div>
        {MA.length > 0 && <div className="grid gap-1" style={{ background: "#f8fafc", borderRadius: 12, padding: "6px 10px" }}><b style={{ fontSize: 13 }}>✍️ توقيع حضور الاجتماعات</b>{MA.map(m => { const a = ptObj(ptObj(m.att)[asmK(it.key)]); return <div key={m.id} className="flex gap-2 items-center flex-wrap" style={{ fontSize: 13, fontWeight: 800 }}><span>الاجتماع {maAr(m.no || "")}: {m.t || "—"} <small style={{ color: "#64748b" }}>{pgHij(m.date)}</small></span>
          {a.img ? <span className="plr-st" style={{ marginInlineStart: "auto", background: "#dcfce7", color: "#15803d" }}>✓ وقّعت الحضور</span> : <button className="ma-btn" style={{ marginInlineStart: "auto", padding: "3px 12px", background: PLR_G, color: "#fff", borderColor: PLR_G }} onClick={() => setPad({ t: `حضور الاجتماع ${maAr(m.no || "")} — ${D.sub[it.k].label}`, mt: { k: it.k, m, key: it.key } })}>✍️ توقيع الحضور</button>}</div>; })}</div>}</div> : null; })()}
      {it.k === "_gen" && <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>{D.txt.idea}</div>}
      {(g.note || maArr(g.add).length > 0) && <div className="grid gap-1" style={{ fontSize: 12.5, fontWeight: 700, background: "#f8fafc", borderRadius: 10, padding: "6px 10px" }}>{g.note && <div style={{ whiteSpace: "pre-wrap" }}>📝 {g.note}</div>}{maArr(g.add).map((a, i) => <div key={i}>➕ {(PLRS_ADD_T.find(x => x[0] === a.t) || ["", "بند"])[1]}: {a.x} {a.ok ? <b style={{ color: "#15803d" }}>✓ اعتُمد</b> : <span style={{ color: "#94a3b8" }}>(قيد المراجعة)</span>}</div>)}</div>}
      <div className="flex gap-2 flex-wrap">{!g.img ? <button className="ma-btn pri" style={{ background: PLR_G, borderColor: PLR_G, fontSize: 15, padding: "10px 18px" }} onClick={() => setAsk({ it, step: "q", note: "", addT: "topic", addX: "" })}>✍️ وقّع الآن</button>
        : <button className="ma-btn" onClick={() => setAsk({ it, step: "f", only: 1, note: "", addT: "topic", addX: "" })}>➕ إضافة ملاحظة أو بند</button>}</div>
    </div>; })}
    {ask && !pad && <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }} onClick={() => !busy && setAsk(null)}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ background: "#fff", borderRadius: 22, width: "min(520px,100%)", padding: 18, display: "grid", gap: 10 }}>
      {ask.step === "q" ? <><div style={{ fontSize: 34, textAlign: "center" }}>💬</div><b style={{ fontSize: 17, textAlign: "center" }}>قبل التوقيع: هل تريد كتابة ملاحظة أو إضافة أحد البنود؟</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700, textAlign: "center" }}>ما تكتبه يصل للإدارة مع توقيعك، ويمكن اعتماد البند المقترح في السجل.</div>
        <button className="ma-btn" style={{ justifyContent: "center", padding: 12, fontSize: 15 }} onClick={() => setAsk({ ...ask, step: "f", mode: "note" })}>📝 نعم، أكتب ملاحظة</button>
        <button className="ma-btn" style={{ justifyContent: "center", padding: 12, fontSize: 15 }} onClick={() => setAsk({ ...ask, step: "f", mode: "add" })}>➕ نعم، أضيف بنداً</button>
        <button className="ma-btn pri" style={{ justifyContent: "center", padding: 12, fontSize: 15, background: PLR_G, borderColor: PLR_G }} onClick={() => setPad(ask.it)}>✍️ لا، أوقّع مباشرة</button></>
      : <><b style={{ fontSize: 16 }}>{ask.only ? "➕ إضافة ملاحظة أو بند" : "📝 ملاحظتك / ➕ البند المقترح"}</b>
        {(ask.only || ask.mode !== "add") && <label className="grid gap-1" style={{ fontWeight: 900, fontSize: 13 }}>📝 ملاحظة<textarea className="ma-inp" rows={3} style={{ height: "auto", padding: 8 }} value={ask.note} onChange={e => setAsk({ ...ask, note: e.target.value })} placeholder="اكتب ملاحظتك…" /></label>}
        {(ask.only || ask.mode === "add") && <div className="grid gap-1"><b style={{ fontSize: 13 }}>➕ البند المقترح</b><div className="flex gap-1 flex-wrap">{PLRS_ADD_T.map(([k, l]) => <button key={k} className="ma-btn" style={{ padding: "4px 10px", fontSize: 12.5, ...(ask.addT === k ? { background: PLR_G, color: "#fff", borderColor: PLR_G } : {}) }} onClick={() => setAsk({ ...ask, addT: k })}>{l}</button>)}</div>
          <textarea className="ma-inp" rows={3} style={{ height: "auto", padding: 8 }} value={ask.addX} onChange={e => setAsk({ ...ask, addX: e.target.value })} placeholder="نص البند…" /></div>}
        {!ask.only && ask.mode !== "add" && <button className="ma-btn" style={{ justifySelf: "start", padding: "3px 10px", fontSize: 12 }} onClick={() => setAsk({ ...ask, mode: "add" })}>＋ إضافة بند أيضاً</button>}
        <div className="flex gap-2 flex-wrap">{ask.only ? <button className="ma-btn pri" style={{ background: PLR_G, borderColor: PLR_G }} disabled={busy || (!ask.note.trim() && !ask.addX.trim())} onClick={() => save(ask.it, null)}>📤 إرسال</button>
          : <button className="ma-btn pri" style={{ background: PLR_G, borderColor: PLR_G }} disabled={!ask.note.trim() && !ask.addX.trim()} onClick={() => setPad(ask.it)}>✍️ التالي: التوقيع والإرسال</button>}<button className="ma-btn" onClick={() => setAsk(ask.only ? null : { ...ask, step: "q" })}>رجوع</button></div></>}
    </div></div>}
    {pad && <HfxSigPad title={pad.t} onCancel={() => setPad(null)} onDone={img => pad.mt ? saveAtt(pad.mt, img) : save(pad, img)} />}
    {onBack && <button className="ma-btn" style={{ justifySelf: "center" }} onClick={onBack}>الصفحة الرئيسية</button>}
  </>);
}


function PollPage({ teachers }) {
  const [votes, setVotes] = useState({});
  const [loading, setLoading] = useState(true);
  const [myVote, setMyVote] = useState(null);
  const [week, setWeek] = useState(() => {
    const now = new Date(); const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    return startOfWeek.toISOString().split("T")[0];
  });
  const [winners, setWinners] = useState([]);

  useEffect(() => {
    const key = `school-poll-${week}`;
    DB.get(key, {}).then(d => {
      setVotes(d && typeof d === "object" ? d : {});
      setLoading(false);
    });
    DB.get("school-poll-winners", []).then(d => setWinners(Array.isArray(d) ? d : []));
    const saved = localStorage.getItem(`poll-vote-${week}`);
    if (saved) setMyVote(saved);
  }, [week]);

  const handleVote = async (name) => {
    if (myVote) return;
    const key = `school-poll-${week}`;
    const updated = { ...votes, [name]: (votes[name] || 0) + 1 };
    setVotes(updated); setMyVote(name);
    localStorage.setItem(`poll-vote-${week}`, name);
    await DB.set(key, updated);
  };

  const totalVotes = Object.values(votes).reduce((s, v) => s + v, 0);
  const sorted = [...(teachers || [])].sort((a,b) => (votes[b]||0) - (votes[a]||0));
  const topTeacher = sorted[0] && votes[sorted[0]] > 0 ? sorted[0] : null;

  const announceWinner = async () => {
    if (!topTeacher) return;
    const w = { name: topTeacher, votes: votes[topTeacher], week };
    const updated = [w, ...winners.slice(0, 9)];
    setWinners(updated); await DB.set("school-poll-winners", updated);
    alert(`✅ تم إعلان ${topTeacher} معلماً متميزاً للأسبوع!`);
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="text-4xl animate-bounce">🏆</div></div>;

  return (
    <div className="space-y-5">
      <div className="page-header-bar" style={{background:"linear-gradient(135deg,#0d9488,#065f46)"}}>
        <div className={cx.row}>
          <div>
            <h2 className="text-2xl font-black">🏆 تميّز المعلم</h2>
            <p className="opacity-80 text-sm mt-1">تصويت أسبوعي لاختيار المعلم المتميز</p>
          </div>
          {topTeacher && (
            <button onClick={announceWinner} className="px-5 py-2.5 bg-white text-teal-700 font-black rounded-2xl hover:shadow-lg text-sm">
              🎖 إعلان المتميز
            </button>
          )}
        </div>
      </div>

      {myVote && (
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 text-center">
          <span className="font-black text-teal-700">✅ صوّتت لـ {myVote} — شكراً على مشاركتك</span>
        </div>
      )}

      <div className={cx.card}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-gray-800">نتائج التصويت</h3>
          <span className="text-sm text-gray-400">{totalVotes} صوت</span>
        </div>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {sorted.slice(0, 15).map((name, i) => {
            const v = votes[name] || 0;
            const pct = totalVotes > 0 ? Math.round(v / totalVotes * 100) : 0;
            return (
              <div key={name} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                  style={{ background: i === 0 ? "#fbbf24" : i === 1 ? "#9ca3af" : i === 2 ? "#cd7f32" : "#f3f4f6", color: i <= 2 ? "white" : "#6b7280" }}>
                  {i+1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-gray-800 truncate">{name}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{v} ({pct}%)</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: pct+"%", background: i === 0 ? "#fbbf24" : "#0d9488" }} />
                  </div>
                </div>
                {!myVote && (
                  <button onClick={() => handleVote(name)} className="px-3 py-1.5 bg-teal-600 text-white text-xs font-bold rounded-lg hover:bg-teal-700 flex-shrink-0">
                    صوّت
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {winners.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-amber-100">
          <h3 className="font-black text-amber-700 mb-4">🏆 المعلمون المتميزون</h3>
          <div className="space-y-2">
            {winners.map((w, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <span className="text-xl">{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : "🏅"}</span>
                <span className="font-bold text-gray-800 flex-1">{w.name}</span>
                <span className="text-xs text-gray-400">{w.votes} صوت</span>
                <span className="text-xs text-gray-300">{w.week}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


function IdChecker() {
  const [v, setV] = useState(""); const [r, setR] = useState(null); const [busy, setBusy] = useState(false);
  const check = async () => { const n = licNormId(v); if (n.length !== 10) { setR({ err: "أدخل ١٠ أرقام" }); return; } setBusy(true); const h = await stuHash(n); const ros = await maGet(MA_ROSTER); let hit = null; Object.entries(ptObj(ros)).forEach(([ck, x]) => maArr(x && x.students).forEach(st => { if (st && st.nh === h) hit = { ck, name: st.name }; })); setBusy(false); setR(hit ? { ok: hit } : { no: true }); };
  return (
    <div className="pt-item flex gap-2 flex-wrap items-center">
      <b style={{ fontSize: 14 }}>🔍 فحص هوية طالب:</b>
      <input className="ma-inp" style={{ width: 200 }} inputMode="numeric" value={v} onChange={e => { setV(licNormId(e.target.value).slice(0, 10)); setR(null); }} onKeyDown={e => e.key === "Enter" && check()} placeholder="رقم هوية الطالب" />
      <button className="ma-btn pri" disabled={busy} onClick={check}>فحص</button>
      {r && (r.ok ? <span className="pt-st" style={{ background: "#dcfce7", color: "#15803d" }}>✅ مربوط: {r.ok.name} — {maClassName(r.ok.ck)} (يستطيع ولي الأمر الدخول)</span> : r.no ? <span className="pt-st" style={{ background: "#fee2e2", color: "#b91c1c" }}>❌ غير مربوط بأي طالب — أعد رفع كشف فصله من نور أو اربطه يدوياً</span> : <span style={{ color: "#b91c1c", fontWeight: 800 }}>{r.err}</span>)}
    </div>
  );
}

function PortalsAdminPage() {
  const [lic, setLic] = useState([]); const [staff, setStaff] = useState([]); const [roles, setRoles] = useState({});
  const [cov, setCov] = useState({ t: 0, n: 0 }); const [q, setQ] = useState(""); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  const [add, setAdd] = useState({ name: "", nid: "", role: "counselor" }); const fileRef = useRef(null);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  const load = async () => {
    await ptSeedSync();
    const [l, s, r, ros] = await Promise.all([maGet(LIC_NODE), maGet(PT_STAFF), maGet(PT_ROLES), maGet(MA_ROSTER)]);
    setLic(ptVals(l).filter(x => x.name).sort((a, b) => a.name.localeCompare(b.name, "ar"))); setStaff(ptVals(s).sort((a, b) => a.name.localeCompare(b.name, "ar"))); setRoles(ptObj(r));
    let t = 0, n = 0; ptVals(ros).forEach(x => maArr(x.students).forEach(st => { if (st) { t++; if (st.nh) n++; } })); setCov({ t, n });
  };
  useEffect(() => { load(); }, []);
  const base = window.location.origin + window.location.pathname;
  const links = [["qiraa", "🎙️", "رابط اختبار القراءة الجهرية للطلاب", "يدخل الطالب برقم هويته ويقرأ النص بصوته فيظهر تقييمه وأخطاؤه فوراً", "#0b2545", "📖 أبناءنا الطلاب: اختبار القراءة الجهرية — ادخل برقم هويتك واقرأ النص بصوت واضح:"], ["teacher", "👨‍🏫", "بوابة المعلمين", "غياب الحصة الثانية • تصنيف الطلاب • التقويم التكويني • أداء الطلاب", "#0d9488", "🔔 نأمل الدخول إلى بوابة المعلمين برقم السجل المدني:"], ["staff", "🗂️", "بوابة الإداريين والمرشد", "التأخر الصباحي • الإحصائيات • الأعذار", "#ea580c", "🔔 بوابة الإداريين والمرشد الطلابي (الدخول بالسجل المدني):"], ["attend", "📋", "رابط غياب الطلاب — الحصة الثانية", "يدخل المعلم برقم هويته فتظهر الفصول مباشرة دون الدخول لبوابة المعلمين (يتذكّره الجهاز ٣٠ يوماً)", "#0d9488", "📋 زملائي المعلمين: رابط رصد غياب الطلاب في الحصة الثانية — ادخل برقم هويتك واختر الفصل واعتمد الغياب:"], ["late", "🌅", "رابط رصد التأخر الصباحي", "يفتح سجل التأخر مباشرة بعد الدخول بهوية الإداري أو المرشد", "#c2410c", "🌅 رابط رصد التأخر الصباحي (الدخول بالسجل المدني):"], ["visits", "🎯", "رابط الزيارات الصفية للمعلمين", "موعد الزيارة • التقييم • عناصر التقييم • التنبيه وطلب التأجيل", "#0f766e", "🎯 زملائي المعلمين: مواعيد زياراتكم الصفية وتقييمكم عبر الرابط التالي برقم الهوية:"], ["marji", "📚", "رابط مراجع نافس للطلاب", "يدخل طالب الثالث المتوسط برقم هويته فيقرأ مراجع الرياضيات والعلوم ولغتي ويحل ويكتب في دفتره الخاص", "#5b21b6", "📚 أبنائي طلاب الثالث المتوسط: مراجع نافس الأسبوعية — ادخل برقم هويتك وحل في دفترك:"], ["treasure", "🗺️", "رابط رحلة الكنز إلى نافس", "يدخل طالب الثالث المتوسط برقم هويته ويتقدم في ٢٠ مرحلة (قراءة • رياضيات • علوم)", "#b45309", "🗺️ أبنائي طلاب الثالث المتوسط: انطلقوا في رحلة الكنز إلى نافس — ادخل برقم هويتك وابدأ:"], ["nafes", "🎯", "رابط منصة الاختبارات التدريبية", "يختار الطالب فصله واسمه ثم يؤدي الاختبار ويرى نتيجته والتغذية الراجعة", "#1d4ed8", "🎯 أبنائي الطلاب: اختبار تدريبي على نافس — اختر فصلك واسمك وابدأ:"], ["rwt", "📖", "رابط حصر الضعف القرائي وقياسه", "يدخل المعلم بهويته فيحصر طلاب فصوله ويقيس مستواهم القرائي ويتابع علاجهم", "#c2410c", "📖 زملائي المعلمين: رابط حصر الطلاب ذوي الضعف القرائي وقياس مستواهم — ادخل برقم هويتك:"], ["duty", "🛡️", "رابط الإشراف والمناوبة", "يدخل المعلم بهويته فيرى مهامه في الإشراف والمناوبة والملف الرسمي", "#0f766e", "🛡️ زملائي المعلمين: جدول الإشراف اليومي والمناوبة — اطّلعوا على مهامكم برقم الهوية:"], ["termplan", "📚", "رابط الخطة الفصلية", "تعرض أحدث خطة فصلية منشورة لأولياء الأمور", "#6d28d9", "📚 أولياء الأمور الكرام: يسعدنا مشاركتكم الخطة الفصلية عبر الرابط:"], ["parent", "👪", "بوابة أولياء الأمور", "المستوى • الغياب • التأخر • الإعلانات • الأعذار", "#2563eb", "👪 أولياء الأمور الكرام: يمكنكم متابعة أبنائكم عبر البوابة التالية بإدخال رقم هوية الطالب:"]];
  const setRoleLic = async (id, role) => { setRoles(p => ({ ...p, [id]: role })); await maPut(`${PT_ROLES}/${id}`, role); toast("✅ تم تحديث الصلاحية"); };
  const setRoleStaff = async (x, role) => { const v = { ...x, role }; setStaff(p => p.map(y => y.id === x.id ? v : y)); await maPut(`${PT_STAFF}/${x.id}`, v); toast("✅ تم تحديث الصلاحية"); };
  const delStaff = async (x) => { if (!window.confirm(`حذف ${x.name}؟`)) return; try { await fetch(`${FIREBASE_URL}/school/${PT_STAFF}/${x.id}.json`, { method: "DELETE" }); } catch {} setStaff(p => p.filter(y => y.id !== x.id)); };
  const addOne = async () => {
    const n = licNormId(add.nid); if (!add.name.trim() || n.length !== 10) { alert("أدخل الاسم ورقم السجل المدني (١٠ أرقام)"); return; }
    setBusy(true); const h = await licHash(n); const ex = staff.find(y => y.idHash === h);
    const v = { ...(ex || { id: ptId() }), name: add.name.trim(), idHash: h, id4: n.slice(-4), job: ex?.job || PT_ROLE_LBL[add.role], role: add.role };
    await maPut(`${PT_STAFF}/${v.id}`, v); setStaff(p => [...p.filter(y => y.id !== v.id), v]); setAdd({ name: "", nid: "", role: "counselor" }); setBusy(false); toast("✅ تمت الإضافة");
  };
  const onFile = async e => {
    const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
    setBusy(true);
    try {
      const list = await licParseStaffFile(f); const licH = new Set(lic.map(x => x.idHash)); let added = 0;
      const next = [...staff];
      for (const x of list) {
        const role = ptGuessRole(x.job); if (role === "teacher") continue; // المعلمون يدخلون من سجل الرخصة
        const h = await licHash(x.nid); if (licH.has(h) && !PT_STAFF_ROLES.includes(role)) continue;
        const ex = next.find(y => y.idHash === h); const v = { ...(ex || { id: ptId() }), name: x.name, idHash: h, id4: x.nid.slice(-4), job: x.job, role: ex?.role || role };
        await maPut(`${PT_STAFF}/${v.id}`, v); if (ex) next[next.indexOf(ex)] = v; else { next.push(v); added++; }
      }
      setStaff(next.sort((a, b) => a.name.localeCompare(b.name, "ar"))); toast(`✅ تمت إضافة ${maAr(added)} من الإداريين`);
    } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); }
    setBusy(false);
  };
  const flt = x => !q || x.name.includes(q);
  const roleSel = (val, onCh) => <select className="ma-inp" style={{ width: 150, height: 36 }} value={val} onChange={e => onCh(e.target.value)}>{Object.entries(PT_ROLE_LBL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>;
  return (
    <div className="ma pt px-3 md:px-6 py-4" dir="rtl">
      <style>{MA_CSS + PT_CSS}</style>
      <div className="grid gap-4">
        <div className="pt-hero" style={{ background: "linear-gradient(135deg,#0f172a,#1e3a8a 55%,#0f766e)" }}><div style={{ position: "relative", zIndex: 1 }}><div style={{ fontSize: 22, fontWeight: 900 }}>🔐 بوابات الدخول والصلاحيات</div><div style={{ fontSize: 13, fontWeight: 700, opacity: .85 }}>روابط الدخول بالهوية الوطنية لكل فئة، وتحديد من هو الإداري والمرشد الطلابي</div></div></div>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {links.map(([h, ic, t, ds, c, wa]) => { const u = `${base}#${h}`; return (
            <div key={h} className="pt-item" style={{ borderTop: `4px solid ${c}` }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: c }}>{ic} {t}</div><div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", margin: "4px 0 8px" }}>{ds}</div>
              <div dir="ltr" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: "6px 10px", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", userSelect: "all" }}>{u}</div>
              <div className="flex gap-2 mt-2"><button className="ma-btn" onClick={() => { try { navigator.clipboard.writeText(u); toast("✅ تم النسخ"); } catch {} }}>📋 نسخ</button><a className="ma-btn" style={{ background: c, color: "#fff", border: "none" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(wa + "\n" + u)}`}>💬 واتساب</a><a className="ma-btn" href={u} target="_blank" rel="noreferrer">↗ فتح</a></div>
            </div>); })}
        </div>
        <IdChecker />
        <div className="pt-item" style={{ background: cov.t && cov.n === cov.t ? "#f0fdf4" : "#fffbeb", borderColor: cov.t && cov.n === cov.t ? "#bbf7d0" : "#fde68a" }}>
          <b>👪 جاهزية دخول أولياء الأمور:</b> <span style={{ fontWeight: 900 }}>{maAr(cov.n)} من {maAr(cov.t)} طالب</span> مربوطون برقم الهوية.
          {cov.n < cov.t && <button className="ma-btn" style={{ marginRight: 8, padding: "4px 12px", fontSize: 12 }} disabled={busy} onClick={async () => {
            setBusy(true); const [legacy, ros] = await Promise.all([maGet("school-excuse-students"), maGet(MA_ROSTER)]); const byName = {}; maArr(legacy).forEach(x => { const id = licNormId(x && (x.nationalId || x.id)); if (x && x.name && id.length === 10) byName[ptNameN(x.name)] = id; });
            let linked = 0; for (const [ck, r] of Object.entries(ptObj(ros))) { let ch = false; const students = []; for (const st of maArr(r && r.students)) { if (st && !st.nh && byName[ptNameN(st.name)]) { const id = byName[ptNameN(st.name)]; students.push({ ...st, nh: await stuHash(id), n4: id.slice(-4) }); ch = true; linked++; } else students.push(st); } if (ch) await maPut(`${MA_ROSTER}/${ck}`, { ...r, students }); }
            setBusy(false); toast(linked ? `🔗 رُبط ${maAr(linked)} طالب بالهوية من السجلات السابقة` : "لم أجد هويات مطابقة في السجلات السابقة — أعد رفع كشوف نور"); load();
          }}>🔗 ربط تلقائي من السجلات السابقة</button>}
          {cov.n < cov.t && <div style={{ fontSize: 12.5, fontWeight: 700, color: "#92400e", marginTop: 4 }}>لتفعيل البقية: أعد استيراد كشوف نور (التي فيها عمود «رقم السجل المدني») من صفحة «غياب الطلاب ← الفصول والطلاب» أو «تصنيف الطلاب ← الفصول». لن يضيع الغياب أو التصنيف المسجّل.</div>}
        </div>
        <StaffPermsPanel />
        <div className="ma-card p-4">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3"><div><div style={{ fontWeight: 900, fontSize: 15 }}>👨‍🏫 المعلمون ({maAr(lic.length)})</div><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>من «سجل الرخصة المهنية» — يمكن منح معلم صلاحية المرشد أو الوكيل لدخول بوابة الإداريين أيضاً</div></div><input className="ma-inp" style={{ maxWidth: 220 }} placeholder="🔍 بحث" value={q} onChange={e => setQ(e.target.value)} /></div>
          {lic.filter(flt).map(x => <div key={x.id} className="flex items-center gap-2 flex-wrap" style={{ padding: "7px 4px", borderTop: "1px solid #f1f5f9" }}><b style={{ flex: "1 1 200px" }}>{x.name} {x.idHash ? <small style={{ color: "#15803d" }}>✓ مربوط بالهوية</small> : <small style={{ color: "#dc2626" }}>✕ بلا هوية</small>}</b>{roleSel(roles[x.id] || "teacher", r => setRoleLic(x.id, r))}</div>)}
        </div>
      </div>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}


export { ParentPortal, PeerXAdmin, PeerXTeacher, PerfResultsAdminPage, PerformanceStandardsPortal, PeriodFollowPage, PeriodNotesPage, PgAdmin, PgTeacher, PlrAdmin, PlrMemSign, PlrTeacher, PlrsAdminCard, PlrsDirect, PollPage, PortalsAdminPage };
