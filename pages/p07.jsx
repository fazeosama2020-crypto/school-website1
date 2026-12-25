// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
const XtBannerL = React.lazy(() => import("../XTable.jsx").then(m => ({ default: m.XtBanner })));
import { AbsAction, BK2, BK2_LBL, BK2_META, BK2_NODES, BN_DEF, BN_NODE, DB, DC_STU, FG_TEACHERS_DEFAULT, FIREBASE_URL, HD_CFG, HD_DEF, HD_NODE, HD_T, HIJRI_MONTHS, HdUpReminder, IN_CFG, IN_DEF, IN_LV, InBar, LIC_CSS, LIC_IMG_NODE, LIC_NODE, LIC_REASONS, LIC_SPECS, LV_DEF, LV_NODE, LV_TERMS, MA_ATT, MA_CSS, MA_IDX, MA_LATE, MA_LV, MA_META, MA_ROSTER, MOE_LOGO, MaOffCard, NQ_SCHOOL, PAM_EDU_SVG, PAM_QUOTES, PT_PREP, PeriodStudent, RD_WAIT, ROS_LEFT, ROS_LOG, RetentionAlert, SCHOOL_LOGO, SC_DIMS, SD_CR, SIDX, SIDX_META, SP, SchoolLogo, TT_ABS, TT_LOG, TT_NODE, absApi, asmHij, bk2Run, bnCat, cx, dbFirebasePut, fbPatch, fbRange, hdDay, hdDur, hdFarisMark, hdWeekDays, hdWeekLbl, hdWeekOf, hdWeekStars, hubShade, idMapGet, idMapPut, inBadges, inCertHTML, inCompute, inHdr, inLvChip, inOpen, inPct, inPortal, inSig, ldLoad, licCompressImage, licGet, licHash, licId, licNormId, licParseStaffFile, licStatus, licToAr, loadXLSX, maAr, maArr, maClassName, maClasses, maDate, maDay, maGet, maGreg, maHijri, maId, maKey, maNormDay, maOff, maPad, maPut, maWorkDay, mlFmtT, mlToMin, pLabel, perApi, printWindow, ptCan, ptEsc, ptObj, ptReadRosters, ptStaffLogin, ptVals, ptWhen, pushSend, readFileAsync, rosAllOf, rosApply, rosItems, rosLog, rosNN, rosPlan, rosSum, sdDate, sdIn, sdPL, sdRange, sidxAbs, sidxRebuild, sttFindMe, sttPlan, sttWkLoad, stuHash, trPrintCss, trWho, ttAbsRng, ttDayIdx, ttFresh, ttK, weekLabel, wkEnd, wkStart } from "../App.jsx";
const StuAllResultsL = React.lazy(() => import("./p06.jsx").then(m => ({ default: m.StuAllResults })));

function InRank({ D, by }) {
  const C = Object.values(D.R.C).filter(c => c.n).sort((a, b) => b.score - a.score);
  const med = i => i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : maAr(i + 1);
  const print = () => {
    const rows = C.map((c, i) => `<tr><td style="font-size:14px">${med(i)}</td><td><b>${maClassName(c.ck)}</b></td><td>${maAr(c.n)}</td><td>${inPct(c.attRate)}</td><td>${maAr(c.lateN)} (${maAr(Math.round(c.latePer * 10) / 10)} لكل طالب)</td><td>${inPct(c.posRate)}</td><td>${maAr(c.r)} / ${maAr(c.y)}</td><td><b>${maAr(c.score)}</b></td></tr>`).join("");
    const top = C[0];
    inOpen(`<section class="pg">${inHdr("مقارنة الفصول — مؤشر الانضباط", `من ${maHijri(maDate(D.f))}<br>إلى ${maHijri(maDate(D.t))}`)}${top ? `<div style="text-align:center;margin:10px 0;padding:12px;border-radius:14px;background:linear-gradient(135deg,#fef3c7,#fff);border:2px solid #fbbf24"><div style="font-size:40px">🏆</div><div style="font-size:20px;font-weight:900;color:#b45309">الفصل المثالي: ${maClassName(top.ck)}</div><div style="font-size:12px;font-weight:700">مؤشر الانضباط ${maAr(top.score)} من ١٠٠</div></div>` : ""}<table><thead><tr><th>الترتيب</th><th>الفصل</th><th>الطلاب</th><th>نسبة الحضور</th><th>التأخر</th><th>المتابعة الإيجابية</th><th>🔴/🟡</th><th>المؤشر /١٠٠</th></tr></thead><tbody>${rows}</tbody></table><div style="font-size:10px;color:#64748b;margin-top:6px">المؤشر = الحضور ٥٠٪ + الانضباط في الموعد ٣٠٪ + المتابعة اليومية الإيجابية ٢٠٪</div>${inSig(by, "وكيل شؤون الطلاب")}</section>`, "مقارنة الفصول");
  };
  const honor = () => { const top = C[0]; if (!top) return; const css = `@page{size:A4 landscape;margin:0}.ct{width:297mm;height:209mm;padding:14mm;position:relative;background:radial-gradient(circle at 20% 20%,#fef3c7,transparent 45%),radial-gradient(circle at 80% 80%,#ccfbf1,transparent 45%),#fff}.fr{position:absolute;inset:8mm;border:4px double #b45309;border-radius:20px}.in{position:relative;text-align:center;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px}`;
    inOpen(`<div class="ct"><div class="fr"></div><div class="in"><img src="${SCHOOL_LOGO}" style="width:86px"><div style="font-size:14px;font-weight:800;color:#64748b">${SP.name}</div><div style="font-size:80px">🏆</div><div style="font-size:36px;font-weight:900;color:#0f766e">لوحة الشرف — الفصل المثالي</div><div style="font-size:44px;font-weight:900;color:#b45309">${maClassName(top.ck)}</div><div style="font-size:16px;font-weight:700;color:#334155;line-height:2">تهنئ إدارة المدرسة طلاب الفصل ومعلميهم على تصدّر مؤشر الانضباط<br>للفترة من ${maHijri(maDate(D.f))} إلى ${maHijri(maDate(D.t))} بنسبة حضور ${inPct(top.attRate)}</div><div style="display:flex;gap:120px;margin-top:14px;font-weight:800">وكيل شؤون الطلاب<br>............<span>مدير المدرسة<br><b style="color:#0f766e">${SP.principalShort}</b></span></div></div></div>`, "لوحة الشرف", css); };
  const mx = Math.max(...C.map(c => c.score), 1);
  return (
    <div className="grid gap-3">
      <div className="ma-card p-3 flex gap-2 flex-wrap items-center"><b style={{ fontSize: 13.5 }}>المؤشر = الحضور ٥٠٪ + الانضباط في الموعد ٣٠٪ + المتابعة الإيجابية ٢٠٪</b><div className="flex gap-2" style={{ marginRight: "auto" }}><button className="ma-btn" onClick={print}>🖨️ طباعة الترتيب</button><button className="ma-btn gold" onClick={honor}>🏆 لوحة شرف الفصل المثالي</button></div></div>
      {C[0] && <div className="ma-card p-4 text-center" style={{ background: "linear-gradient(135deg,#fef3c7,#fff)", border: "2px solid #fbbf24" }}><div style={{ fontSize: 44 }}>🏆</div><div style={{ fontSize: 13, fontWeight: 800, color: "#92400e" }}>الفصل المثالي للفترة</div><div style={{ fontSize: 30, fontWeight: 900, color: "#b45309" }}>{maClassName(C[0].ck)}</div><div style={{ fontSize: 13, fontWeight: 800 }}>مؤشر {maAr(C[0].score)} من ١٠٠ • حضور {inPct(C[0].attRate)}</div></div>}
      <div className="grid gap-2">{C.map((c, i) => (
        <div key={c.ck} className="in-row">
          <div className="in-med">{med(i)}</div>
          <div style={{ width: 120 }}><b style={{ fontSize: 15, color: MA_LV[c.lv].c }}>{maClassName(c.ck)}</b><div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 800 }}>{maAr(c.n)} طالب</div></div>
          <div style={{ flex: "1 1 260px", minWidth: 0 }} className="grid gap-1">
            <div className="flex items-center gap-2" style={{ fontSize: 11.5, fontWeight: 800 }}><span style={{ width: 70 }}>الحضور</span><div style={{ flex: 1 }}><InBar v={c.attRate || 0} c="#0d9488" /></div><span style={{ width: 52 }}>{inPct(c.attRate)}</span></div>
            <div className="flex items-center gap-2" style={{ fontSize: 11.5, fontWeight: 800 }}><span style={{ width: 70 }}>في الموعد</span><div style={{ flex: 1 }}><InBar v={Math.max(0, 1 - c.latePer)} c="#ea580c" /></div><span style={{ width: 52 }}>{maAr(c.lateN)} تأخر</span></div>
            <div className="flex items-center gap-2" style={{ fontSize: 11.5, fontWeight: 800 }}><span style={{ width: 70 }}>إيجابية</span><div style={{ flex: 1 }}><InBar v={c.posRate || 0} c="#7c3aed" /></div><span style={{ width: 52 }}>{inPct(c.posRate)}</span></div>
          </div>
          <div style={{ textAlign: "center", minWidth: 70 }}><div style={{ fontSize: 24, fontWeight: 900, color: i < 3 ? "#b45309" : "#0f766e" }}>{maAr(c.score)}</div><div style={{ width: 70 }}><InBar v={c.score} max={mx} c="linear-gradient(90deg,#fbbf24,#b45309)" /></div></div>
        </div>))}</div>
    </div>
  );
}


function InTrend({ s, f, t }) {
  // أعمدة أسبوعية: غياب (أحمر) وتأخر (برتقالي)
  const W = []; let d = maDate(wkStart(f)); const end = maDate(t);
  while (d <= end && W.length < 45) { const k = maKey(d); const e = wkEnd(k); W.push({ k, e, a: s.abs.filter(x => x >= k && x <= e).length, l: s.late.filter(x => x.dk >= k && x.dk <= e).length }); d.setDate(d.getDate() + 7); }
  const mx = Math.max(2, ...W.map(w => Math.max(w.a, w.l))); const bw = 20, slot = 74, H = 110, top = 16; const TW = Math.max(320, W.length * slot + 20);
  return (
    <div style={{ overflowX: "auto" }}>
      <svg width={TW} height={H + top + 36} style={{ direction: "ltr", display: "block", marginInlineStart: "auto" }}>
        {W.map((w, i) => { const x = TW - 10 - (i + 1) * slot + (slot - bw * 2) / 2; const ha = w.a / mx * H, hl = w.l / mx * H; return (
          <g key={w.k}><rect x={x} y={top + H - ha} width={bw - 3} height={Math.max(ha, 1.5)} rx="5" fill={w.a ? "#ef4444" : "#e2e8f0"} /><rect x={x + bw} y={top + H - hl} width={bw - 3} height={Math.max(hl, 1.5)} rx="5" fill={w.l ? "#f59e0b" : "#e2e8f0"} />
            {w.a ? <text x={x + bw / 2 - 1} y={top + H - ha - 4} fontSize="11" textAnchor="middle" fontWeight="900" fill="#b91c1c">{maAr(w.a)}</text> : null}{w.l ? <text x={x + bw * 1.5 - 1} y={top + H - hl - 4} fontSize="11" textAnchor="middle" fontWeight="900" fill="#b45309">{maAr(w.l)}</text> : null}
            <text x={x + bw} y={top + H + 16} fontSize="10" textAnchor="middle" fill="#64748b" fontWeight="800">{maHijri(maDate(w.k)).split(" ").slice(0, 2).join(" ")}</text><text x={x + bw} y={top + H + 29} fontSize="9" textAnchor="middle" fill="#94a3b8" fontWeight="700">أسبوع</text></g>); })}
      </svg>
      <div className="flex gap-3" style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}><span><i style={{ display: "inline-block", width: 10, height: 10, borderRadius: 3, background: "#ef4444" }} /> غياب</span><span><i style={{ display: "inline-block", width: 10, height: 10, borderRadius: 3, background: "#f59e0b" }} /> تأخر</span><span>(كل عمودين = أسبوع)</span></div>
    </div>
  );
}

function InStudent({ D, sid, setSid, by }) {
  const { S, days } = D.R; const [q, setQ] = useState(""); const [idm, setIdm] = useState(idMapGet); const [imp, setImp] = useState("");
  const s = sid && S[sid]; const fullId = x => x && x.nh && idm[x.nh];
  const nKnown = Object.values(S).filter(x => fullId(x)).length, nLinked = Object.values(S).filter(x => x.nh).length;
  const importIds = async (file) => { if (!file) return; setImp("⏳ جارٍ قراءة الملف…"); try { const X = await loadXLSX(); const wb = X.read(await file.arrayBuffer(), { type: "array" }); const ids = new Set();
      wb.SheetNames.forEach(sn => X.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: false }).forEach(row => (row || []).forEach(c => { const v = licNormId(c); if (v.length === 10 && /^[12]/.test(v)) ids.add(v); })));
      if (!ids.size) { setImp("⚠️ لم يُعثر على أرقام هويات (١٠ أرقام) في الملف"); return; }
      const HS = new Set(Object.values(S).map(x => x.nh).filter(Boolean)); const pairs = []; for (const v of ids) { const h = await stuHash(v); if (HS.has(h)) pairs.push([h, v]); }
      idMapPut(pairs); setIdm(idMapGet()); setImp(`✅ قُرئ ${maAr(ids.size)} رقماً — طابق ${maAr(pairs.length)} طالباً مربوطاً بالهوية`); } catch (e) { setImp("⚠️ تعذّرت قراءة الملف — " + (e && e.message || "")); } };
  const hits = q.trim().length >= 2 ? Object.values(S).filter(x => x.name.includes(q.trim()) || (x.n4 && q.trim() === x.n4) || (x.nh && idm[x.nh] && licNormId(q).length >= 4 && idm[x.nh].includes(licNormId(q)))).slice(0, 12) : [];
  const findById = async () => { const n = licNormId(q); if (n.length !== 10) return; const h = await stuHash(n); const x = Object.values(S).find(y => y.nh === h); if (x) { idMapPut([[h, n]]); setIdm(idMapGet()); setSid(x.sid); setQ(""); } else alert("لم يُعثر على طالب بهذه الهوية"); };
  if (!s) return (
    <div className="ma-card p-4 grid gap-3">
      <b style={{ fontSize: 15 }}>👤 ابحث عن طالب بالاسم أو رقم الهوية</b>
      <div style={{ background: "#f0fdfa", border: "1px dashed #5eead4", borderRadius: 14, padding: "9px 12px", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", fontSize: 12.5, fontWeight: 800, color: "#115e59" }}>
        <span style={{ flex: "1 1 260px" }}>🪪 الهويات الكاملة المعروفة على هذا الجهاز: {maAr(nKnown)} من {maAr(nLinked)} طالباً مربوطاً<br /><small style={{ color: "#64748b", fontWeight: 700 }}>تُحفظ على هذا الجهاز فقط ولا تُرفع للموقع — تُضاف تلقائياً عند البحث بالهوية أو رفع إشعارات الفترة، أو باستيراد كشف من نور</small></span>
        <label className="ma-btn pri" style={{ cursor: "pointer" }}>📥 استيراد هويات من نور (Excel)<input type="file" accept=".xlsx,.xls,.csv" hidden onChange={e => { importIds(e.target.files[0]); e.target.value = ""; }} /></label>
        {imp && <span style={{ flex: "1 1 100%", color: /⚠️/.test(imp) ? "#b45309" : "#15803d" }}>{imp}</span>}</div>
      <div className="flex gap-2 flex-wrap"><input className="ma-inp" style={{ flex: "1 1 240px" }} placeholder="اسم الطالب أو رقم الهوية" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && findById()} />{licNormId(q).length === 10 && <button className="ma-btn pri" onClick={findById}>بحث بالهوية</button>}</div>
      <div className="grid gap-2">{hits.map(x => <button key={x.sid} className="in-row" style={{ cursor: "pointer", fontFamily: "inherit", textAlign: "right" }} onClick={() => { setSid(x.sid); setQ(""); }}><div className="in-av" style={{ background: IN_LV[x.lvl][2] }}>{x.name[0]}</div><b style={{ flex: 1 }}>{x.name}</b><span style={{ fontSize: 12, fontWeight: 800, color: x.n4 ? "#0f766e" : "#b45309", background: x.n4 ? "#f0fdfa" : "#fffbeb", borderRadius: 8, padding: "2px 8px", direction: "ltr" }}>{fullId(x) ? `🪪 ${fullId(x)}` : x.n4 ? `🪪 ******${x.n4}` : "غير مربوط بالهوية"}</span><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{maClassName(x.ck)}</span>{inLvChip(x.lvl)}</button>)}</div>
      {!hits.length && <div className="grid gap-2"><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>أو اختر من الفصول:</div><div className="in-grid">{D.classes.map(c => <details key={c.ck} className="in-cell"><summary style={{ cursor: "pointer" }}>{maClassName(c.ck)} ({maAr(Object.values(S).filter(x => x.ck === c.ck).length)})</summary><div className="grid gap-1 mt-2">{Object.values(S).filter(x => x.ck === c.ck).sort((a, b) => a.name.localeCompare(b.name, "ar")).map(x => <button key={x.sid} onClick={() => setSid(x.sid)} style={{ all: "unset", cursor: "pointer", fontSize: 12, padding: "2px 0" }}>{IN_LV[x.lvl][0]} {x.name}</button>)}</div></details>)}</div></div>}
    </div>
  );
  const B = inBadges(s, days.length); const [ic, lt, lc, lbg] = IN_LV[s.lvl];
  const isE = k => ptObj(ptObj(ptObj(D.absx)[k])[s.sid]).s === "e"; const absE = s.abs.filter(isE).length;
  const dcCat = r => { const c = (typeof DC_STU !== "undefined" ? DC_STU : []).find(x => x.k === r.cat); return c ? `${c.ic} ${c.t}` : r.other ? `✍️ ${r.other}` : `📌 ${r.cat || "ملاحظة"}`; };
  const dcL = Object.values(ptObj(D.dc)).flatMap(o => Object.values(ptObj(o))).filter(r => r && r.k !== "c" && String(r.sid) === String(s.sid)).sort((a, b) => (b.at || 0) - (a.at || 0));
  const lastLate = [...s.late].sort((a, b) => b.dk.localeCompare(a.dk));
  const print = () => {
    const sc = s.sc ? SC_DIMS.map(dm => { const v = s.sc[dm.k]; const L = v != null ? dm.lv[v] : null; return `<td>${dm.ic} ${dm.t}<br>${L ? `<span class="lv" style="background:${L[2]};color:${L[1]}">${L[0]}</span>` : "—"}</td>`; }).join("") : `<td colspan="3">لا يوجد تصنيف</td>`;
    inOpen(`<section class="pg">${inHdr("ملف الطالب الشامل", `من ${maHijri(maDate(D.f))}<br>إلى ${maHijri(maDate(D.t))}`)}
      <table><tr><td class="r" style="font-size:14px"><b>${ptEsc(s.name)}</b><br>${maClassName(s.ck)}</td><td><span class="lv" style="background:${lbg};color:${lc};font-size:12px">${ic} ${lt}</span></td></tr></table>
      <div class="kp"><div><b>${maAr(s.abs.length)}</b>أيام الغياب</div><div><b>${maAr(s.late.length)}</b>مرات التأخر</div><div><b>${maAr(s.bnNeg)}</b>ملاحظات سلوكية</div><div><b>${maAr(s.sd.pos)}</b>ملاحظة إيجابية</div><div><b>${maAr(s.sd.neg)}</b>تحتاج اهتماماً</div></div>
      <h3>🏷️ تصنيف المعلمين</h3><table><tr>${sc}</tr></table>
      ${s.flags.length ? `<h3>🚨 المؤشرات</h3><table>${s.flags.map(x => `<tr><td class="r">${x[0]} ${ptEsc(x[1])}</td></tr>`).join("")}</table>` : ""}
      ${B.length ? `<h3>🏅 الأوسمة</h3><div>${B.map(b => `<span class="lv" style="background:${b[3]};color:#fff;margin:2px">${b[0]} ${b[1]}</span>`).join(" ")}</div>` : ""}
      <h3>🚫 الغياب (${maAr(s.abs.length)} يوماً: بعذر ${maAr(absE)} • بدون عذر ${maAr(s.abs.length - absE)})</h3><table><tr><td class="r">${s.abs.length ? [...s.abs].sort().map(k => `${maDay(maDate(k))} ${maHijri(maDate(k))}${isE(k) ? " (بعذر)" : ""}`).join(" • ") : "لا يوجد غياب 🌟"}</td></tr></table>
      ${dcL.length ? `<h3>🏫 المخالفات داخل الفصل (${maAr(dcL.length)})</h3><table><thead><tr><th>التاريخ</th><th>الحصة</th><th class="r">المخالفة</th><th>المعلم</th></tr></thead><tbody>${dcL.map(r => `<tr><td>${maDay(maDate(r.dk))} ${maHijri(maDate(r.dk))}</td><td>${r.per ? maAr(r.per) : "—"}</td><td class="r">${ptEsc(dcCat(r))}${r.note ? " — " + ptEsc(r.note) : ""}</td><td>${ptEsc(r.by || "")}</td></tr>`).join("")}</tbody></table>` : ""}
      <h3>⏰ التأخر الصباحي</h3><table><thead><tr><th>التاريخ</th><th>الحضور</th><th>المدة</th><th>السبب</th></tr></thead><tbody>${lastLate.map(r => `<tr><td>${maDay(maDate(r.dk))} ${maHijri(maDate(r.dk))}</td><td>${ptEsc(r.time || "")}</td><td>${maAr(+r.mins || 0)} د</td><td>${ptEsc(r.reason || "")}</td></tr>`).join("") || `<tr><td colspan="4">لا يوجد تأخر 🌟</td></tr>`}</tbody></table>
      ${s.bn.length ? `<h3>📝 الملاحظات السلوكية</h3><table>${s.bn.map(r => `<tr><td>${maHijri(maDate(r.dk))}</td><td class="r">${bnCat(D.bcats || BN_DEF, r.cat).ic} ${ptEsc(bnCat(D.bcats || BN_DEF, r.cat).t)}${r.note ? " — " + ptEsc(r.note) : ""}</td><td>${ptEsc(r.by || "")}</td></tr>`).join("")}</table>` : ""}
      ${s.sd.notes.length ? `<h3>📒 ملاحظات المعلمين</h3><table><thead><tr><th>التاريخ</th><th>المادة</th><th>الملاحظة</th></tr></thead><tbody>${s.sd.notes.slice(-15).map(n => `<tr><td>${maHijri(sdDate(n.dk))}</td><td>${ptEsc(n.subject)}</td><td class="r">${ptEsc(n.txt)}</td></tr>`).join("")}</tbody></table>` : ""}
      ${inSig(by)}</section>`, "ملف الطالب");
  };
  const cert = () => { const c = inCertHTML(s.name, s.ck, B, D.f, D.t); inOpen(c.body, "شهادة تميز", c.css); };
  return (
    <div className="grid gap-3">
      <div className="ma-card p-4" style={{ borderTop: `5px solid ${lc}` }}>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="in-av" style={{ width: 60, height: 60, borderRadius: 20, fontSize: 26, background: `linear-gradient(135deg,${lc},#0f172a)` }}>{s.name[0]}</div>
          <div style={{ flex: "1 1 220px", minWidth: 0 }}><div style={{ fontSize: 20, fontWeight: 900 }}>{s.name}</div><div style={{ fontSize: 13, fontWeight: 800, color: "#64748b" }}>الصف {maClassName(s.ck)}{fullId(s) ? ` • الهوية ${fullId(s)}` : s.n4 ? ` • الهوية ***${s.n4}` : " • غير مربوط بالهوية"}</div></div>
          <span className="in-fl" style={{ background: lbg, color: lc, fontSize: 14, padding: "7px 14px" }}>{ic} {lt}</span>
          <div className="flex gap-1 flex-wrap"><button className="ma-btn" onClick={() => setSid(null)}>🔍 طالب آخر</button><button className="ma-btn pri" onClick={print}>🖨️ طباعة الملف</button>{B.length > 0 && <button className="ma-btn gold" onClick={cert}>🏅 شهادة تميّز</button>}</div>
        </div>
        <div className="pt-kpis mt-3">
          <div className="pt-kpi" style={{ "--c": "#dc2626" }}><b>{maAr(s.abs.length)}</b><small>🚫 أيام الغياب{s.abs.length ? ` (بعذر ${maAr(absE)})` : ""}</small></div>
          <div className="pt-kpi" style={{ "--c": "#7c3aed" }}><b>{maAr(dcL.length + s.bn.length)}</b><small>📝 مخالفات وملاحظات سلوكية</small></div>
          <div className="pt-kpi" style={{ "--c": "#ea580c" }}><b>{maAr(s.late.length)}</b><small>⏰ مرات التأخر ({maAr(s.lateMins)} د)</small></div>
          <div className="pt-kpi" style={{ "--c": "#15803d" }}><b>{maAr(s.sd.pos)}</b><small>📒 ملاحظة إيجابية</small></div>
          <div className="pt-kpi" style={{ "--c": "#b91c1c" }}><b>{maAr(s.sd.neg)}</b><small>📒 تحتاج اهتماماً</small></div>
        </div>
        {s.flags.length > 0 && <div className="flex gap-1 flex-wrap mt-3">{s.flags.map((x, i) => <span key={i} className="in-fl" style={{ background: x[2] === "r" ? "#fee2e2" : "#fef3c7", color: x[2] === "r" ? "#b91c1c" : "#92400e" }}>{x[0]} {x[1]}</span>)}</div>}
      </div>
      {B.length > 0 && <div className="ma-card p-4"><b style={{ fontSize: 15 }}>🏅 الأوسمة خلال الفترة</b><div className="flex gap-2 flex-wrap mt-3">{B.map(b => <div key={b[1]} className="in-badge" style={{ "--c": b[3] }}><span>{b[0]}</span><b>{b[1]}</b><small>{b[2]}</small></div>)}</div></div>}
      <div className="ma-card p-4"><b style={{ fontSize: 15 }}>📈 مسار الحضور أسبوعاً بأسبوع</b><div className="mt-3"><InTrend s={s} f={D.f} t={D.t} /></div></div>
      <React.Suspense fallback={RD_WAIT}><StuAllResultsL key={s.sid} school me={{ sid: s.sid, ck: s.ck, nh: s.nh, name: s.name }} /></React.Suspense>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="ma-card p-4"><b style={{ fontSize: 15 }}>🏷️ تصنيف المعلمين</b>
          {s.sc ? <div className="grid gap-2 mt-3">{SC_DIMS.map(dm => { const v = s.sc[dm.k]; const L = v != null ? dm.lv[v] : null; return <div key={dm.k} className="flex items-center gap-2" style={{ background: dm.soft, borderRadius: 12, padding: "7px 10px" }}><b style={{ color: dm.ac, flex: 1 }}>{dm.ic} {dm.t}</b>{L ? <span className="sc-badge" style={{ background: L[2], color: L[1] }}>{L[0]}</span> : "—"}</div>; })}
            <div className="grid gap-1 mt-1">{s.sc.subj.slice(0, 8).map((r, i) => <div key={i} style={{ fontSize: 11.5, fontWeight: 700, color: "#475569" }}>📚 {r.subject} — 👤 {r.teacher} <small style={{ color: "#7c3aed" }}>{pLabel(r.pm, r.pk)}</small></div>)}</div>
            {s.sc.notes.slice(0, 6).map((n, i) => <div key={i} style={{ fontSize: 12.5, fontWeight: 700, background: "#f8fafc", borderRadius: 10, padding: "6px 9px" }}>📝 {n.subject} ({n.dim}): {n.txt}</div>)}</div>
            : <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 8 }}>لم يُصنَّف بعد</div>}
        </div>
        <div className="ma-card p-4"><b style={{ fontSize: 15 }}>📒 المتابعة اليومية</b>
          <div className="grid gap-2 mt-3">{SD_CR.map(cr => { const a = s.sd.k[cr.k]; const good = a.filter(v => v === 0).length; return <div key={cr.k}><div className="flex justify-between" style={{ fontSize: 12.5, fontWeight: 800 }}><span>{cr.ic} {cr.t}</span><span style={{ color: "#64748b" }}>{a.length ? `${maAr(good)} من ${maAr(a.length)} ممتاز` : "—"}</span></div><InBar v={good} max={a.length || 1} c={cr.ac} /></div>; })}</div>
          <div className="grid gap-1 mt-3" style={{ maxHeight: 220, overflow: "auto" }}>{[...s.sd.notes].reverse().slice(0, 20).map((n, i) => <div key={i} style={{ fontSize: 12, fontWeight: 700, borderRight: "3px solid #0d9488", padding: "4px 8px", background: "#f0fdfa", borderRadius: 8 }}><small style={{ color: "#64748b" }}>{sdPL(n.dk)} • {n.subject}</small><div>{n.txt}</div></div>)}</div>
        </div>
        <div className="ma-card p-4"><b style={{ fontSize: 15 }}>📝 الملاحظات السلوكية ({maAr(s.bn.length)})</b>
          <div className="grid gap-1 mt-3" style={{ maxHeight: 260, overflow: "auto" }}>{[...s.bn].sort((a, b) => (b.at || 0) - (a.at || 0)).map(r => { const c = bnCat(D.bcats || BN_DEF, r.cat); return <div key={r.id} style={{ fontSize: 12.5, fontWeight: 700, background: c.c + "12", borderRight: `3px solid ${c.c}`, borderRadius: 10, padding: "6px 9px" }}>{c.ic} {c.t}{r.note ? " — " + r.note : ""}<div style={{ fontSize: 11, color: "#64748b" }}>{maDay(maDate(r.dk))} {maHijri(maDate(r.dk))} • {r.by}</div></div>; })}{!s.bn.length && <div style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا ملاحظات سلوكية</div>}</div>
        </div>
        <div className="ma-card p-4"><b style={{ fontSize: 15 }}>🏫 المخالفات داخل الفصل ({maAr(dcL.length)})</b>
          <div className="grid gap-1 mt-3" style={{ maxHeight: 260, overflow: "auto" }}>{dcL.map(r => <div key={r.id} style={{ fontSize: 12.5, fontWeight: 700, background: "#faf5ff", borderRight: "3px solid #7c3aed", borderRadius: 8, padding: "5px 9px" }}><small style={{ color: "#64748b" }}>{maDay(maDate(r.dk))} {maHijri(maDate(r.dk))}{r.per ? ` • الحصة ${maAr(r.per)}` : ""}{r.by ? ` • ${r.by}` : ""}</small><div>{dcCat(r)}{r.note ? ` — ${r.note}` : ""}</div></div>)}{!dcL.length && <div style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا توجد مخالفات</div>}</div>
        </div>
        <div className="ma-card p-4"><b style={{ fontSize: 15 }}>⏰ التأخر والغياب</b>
          <div className="grid gap-1 mt-3" style={{ maxHeight: 260, overflow: "auto" }}>
            {lastLate.map((r, i) => <div key={"l" + i} style={{ fontSize: 12.5, fontWeight: 700, background: "#fff7ed", borderRadius: 10, padding: "6px 9px" }}>⏰ {maDay(maDate(r.dk))} {maHijri(maDate(r.dk))} — {r.time} ({maAr(+r.mins || 0)} د) {r.reason ? "• " + r.reason : ""}</div>)}
            {[...s.abs].sort().reverse().map(k => <div key={"a" + k} style={{ fontSize: 12.5, fontWeight: 700, background: isE(k) ? "#f0fdf4" : "#fef2f2", borderRadius: 10, padding: "6px 9px" }}>🚫 غياب {maDay(maDate(k))} {maHijri(maDate(k))} <b style={{ color: isE(k) ? "#15803d" : "#b91c1c" }}>{isE(k) ? "بعذر" : "بدون عذر"}</b></div>)}
            {!lastLate.length && !s.abs.length && <div style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا غياب ولا تأخر</div>}
          </div>
        </div>
      </div>
    </div>
  );
}


function InTools() {
  const [cfg, setCfg] = useState(null); const [ix, setIx] = useState(null); const [bk, setBk] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [rs, setRs] = useState({ id: "", node: "" });
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  const load = async () => { const [c, m, b] = await Promise.all([maGet(IN_CFG), maGet(SIDX_META), maGet(BK2_META)]); setCfg({ ...IN_DEF, ...ptObj(c) }); setIx(m || false); setBk(ptObj(b)); };
  useEffect(() => { load(); }, []);
  if (!cfg) return <div className="ma-card p-8 text-center font-bold text-gray-400">⏳</div>;
  const saveCfg = async () => { const ok = await maPut(IN_CFG, { abs: +cfg.abs || 3, late: +cfg.late || 3, neg: +cfg.neg || 3, beh: +cfg.beh || 3 }); toast(ok ? "✅ حُفظت المعايير" : "⚠️ تعذّر الحفظ"); };
  const rebuild = async () => { setBusy("ix"); const n = await sidxRebuild(); setBusy(""); toast(n >= 0 ? `✅ بُني الفهرس لـ ${maAr(n)} طالب` : "⚠️ تعذّر البناء"); load(); };
  const backup = async () => { setBusy("bk"); const ok = await bk2Run(maKey(new Date())); setBusy(""); toast(ok ? "✅ تم أخذ نسخة احتياطية" : "⚠️ تعذّرت النسخة"); load(); };
  const download = async () => { setBusy("dl"); const snap = {}; for (const n of BK2_NODES) { const v = await maGet(n); if (v != null) snap[n] = v; } const blob = new Blob([JSON.stringify({ at: new Date().toISOString(), school: `${SP.name}`, nodes: snap })], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `نسخة-احتياطية-${maKey(new Date())}.json`; document.body.appendChild(a); a.click(); a.remove(); setBusy(""); };
  const restore = async () => {
    if (!rs.id || !rs.node) return;
    if (!window.confirm(`استرجاع «${BK2_LBL[rs.node] || rs.node}» من نسخة ${rs.id}؟ سيُستبدل المحتوى الحالي لهذا القسم.`)) return;
    if (!window.confirm("تأكيد نهائي: سيُفقد أي تغيير تم بعد تاريخ النسخة لهذا القسم. متابعة؟")) return;
    setBusy("rs"); const v = await maGet(`${BK2}/${rs.id}/nodes/${rs.node}`); const ok = v != null && await maPut(rs.node, v); setBusy(""); toast(ok ? "✅ تم الاسترجاع" : "⚠️ لا توجد بيانات لهذا القسم في النسخة");
  };
  const restoreFile = async (e) => {
    const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
    try { const j = JSON.parse(await f.text()); const nodes = ptObj(j.nodes); const ks = Object.keys(nodes).filter(k => BK2_NODES.includes(k)); if (!ks.length) { alert("الملف ليس نسخة احتياطية صالحة"); return; }
      const pick = window.prompt(`الأقسام في الملف:\n${ks.map((k, i) => `${i + 1}- ${BK2_LBL[k] || k}`).join("\n")}\n\nاكتب رقم القسم المراد استرجاعه (أو «الكل»):`); if (!pick) return;
      const sel = pick.trim() === "الكل" ? ks : [ks[+pick - 1]].filter(Boolean); if (!sel.length) return;
      if (!window.confirm(`استرجاع ${sel.map(k => BK2_LBL[k] || k).join("، ")}؟ سيُستبدل المحتوى الحالي.`)) return;
      setBusy("rs"); let ok = true; for (const k of sel) if (!(await maPut(k, nodes[k]))) ok = false; setBusy(""); toast(ok ? "✅ تم الاسترجاع من الملف" : "⚠️ تعذّر استرجاع بعض الأقسام");
    } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); }
  };
  const fld = (k, l) => <label style={{ fontSize: 12.5, fontWeight: 800 }}>{l}<input type="number" min="1" className="ma-inp" style={{ width: 90, marginTop: 4 }} value={cfg[k]} onChange={e => setCfg({ ...cfg, [k]: e.target.value })} /></label>;
  return (
    <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
      <div className="ma-card p-4 grid gap-3"><b style={{ fontSize: 15 }}>🚨 معايير الإنذار المبكر</b><div className="flex gap-3 flex-wrap">{fld("abs", "🚫 أيام الغياب")}{fld("late", "⏰ مرات التأخر")}{fld("neg", "📒 الملاحظات السلبية")}{fld("beh", "📝 الملاحظات السلوكية")}</div><div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>تصل الحالة إلى 🟡 عند بلوغ المعيار، وإلى 🔴 عند ضعفه أو اجتماع أكثر من مؤشر.</div><button className="ma-btn pri" style={{ justifySelf: "start" }} onClick={saveCfg}>💾 حفظ المعايير</button></div>
      <div className="ma-card p-4 grid gap-3"><b style={{ fontSize: 15 }}>⚡ فهرس الطلاب (تسريع بوابة ولي الأمر)</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>يحفظ غياب وتأخر كل طالب في ملف صغير خاص به، فتفتح بوابة ولي الأمر بسرعة ويقل استهلاك قاعدة البيانات كثيراً. يتحدث تلقائياً عند كل رصد.</div><div style={{ fontSize: 12.5, fontWeight: 900, color: ix ? "#15803d" : "#b45309" }}>{ix ? `✅ الفهرس مفعّل — آخر بناء ${ptWhen(ix.built)} (${maAr(ix.n || 0)} طالب)` : "⏳ لم يُبنَ بعد"}</div><button className="ma-btn" style={{ justifySelf: "start" }} disabled={!!busy} onClick={rebuild}>{busy === "ix" ? "⏳ جاري البناء…" : "🔁 إعادة بناء الفهرس"}</button></div>
      <div className="ma-card p-4 grid gap-3"><b style={{ fontSize: 15 }}>🛡️ النسخ الاحتياطي</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>تُؤخذ نسخة تلقائياً كل أسبوع عند دخول المدير (يُحتفظ بآخر ٣ نسخ) وتشمل: الكشوف، الغياب، التأخر، التصنيف، المتابعة اليومية، سجلات التقويم، الجدول، الإداريين، الأعذار.</div>
        <div style={{ fontSize: 12.5, fontWeight: 900 }}>آخر نسخة: {bk && bk.at ? ptWhen(bk.at) : "لا يوجد"}</div>
        <div className="flex gap-2 flex-wrap"><button className="ma-btn pri" disabled={!!busy} onClick={backup}>{busy === "bk" ? "⏳" : "📸 نسخة الآن"}</button><button className="ma-btn" disabled={!!busy} onClick={download}>{busy === "dl" ? "⏳" : "⬇️ تنزيل نسخة على جهازي"}</button><label className="ma-btn" style={{ cursor: "pointer" }}>📂 استرجاع من ملف<input type="file" accept=".json" hidden onChange={restoreFile} /></label></div>
        {bk && maArr(bk.list).length > 0 && <div className="flex gap-2 flex-wrap items-center" style={{ background: "#fff7ed", borderRadius: 14, padding: 10 }}><b style={{ fontSize: 12.5 }}>♻️ استرجاع قسم:</b><select className="ma-inp" style={{ width: 150, height: 36 }} value={rs.id} onChange={e => setRs({ ...rs, id: e.target.value })}><option value="">النسخة</option>{maArr(bk.list).slice().reverse().map(x => <option key={x} value={x}>{maHijri(maDate(x))}</option>)}</select><select className="ma-inp" style={{ width: 190, height: 36 }} value={rs.node} onChange={e => setRs({ ...rs, node: e.target.value })}><option value="">القسم</option>{BK2_NODES.map(n => <option key={n} value={n}>{BK2_LBL[n] || n}</option>)}</select><button className="ma-btn" style={{ color: "#b91c1c" }} disabled={!rs.id || !rs.node || !!busy} onClick={restore}>استرجاع</button></div>}
      </div>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}


// ═══ 🚨 الإنذار المبكر — لوحة تحليلية: مؤشرات عامة + محركات الخطر + الفصول + الأيام + بطاقة تحليلية لكل طالب + جدول ═══
const EW_CSS = `.ew{display:grid;gap:14px;font-family:inherit}.ew *{box-sizing:border-box}
.ew-hero{position:relative;overflow:hidden;border-radius:26px;padding:18px;background:linear-gradient(135deg,#0b2545 0%,#13406b 60%,#155e75 100%);color:#fff;box-shadow:0 18px 40px -20px rgba(11,37,69,.7)}
.ew-hero:after{content:"";position:absolute;inset:auto -60px -90px auto;width:280px;height:280px;border-radius:50%;border:34px solid rgba(245,215,122,.12)}
.ew-hg{position:relative;z-index:1;display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:center}
.ew-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px}
.ew-kp{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:10px 12px;cursor:pointer;text-align:right;color:#fff;transition:.15s}
.ew-kp:hover{background:rgba(255,255,255,.15)}.ew-kp.on{background:#fff;color:#0b2545}.ew-kp b{display:block;font-size:26px;font-weight:900;line-height:1.1}.ew-kp small{font-size:12px;font-weight:800;opacity:.85}
.ew-kp i{display:block;height:5px;border-radius:9px;background:rgba(255,255,255,.15);margin-top:7px;overflow:hidden}.ew-kp i span{display:block;height:100%;border-radius:9px}
.ew-sub{font-size:12.5px;font-weight:700;color:#bfdbfe;margin-top:8px}
.ew-g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px}
.ew-c{background:#fff;border-radius:22px;padding:14px 16px;box-shadow:0 1px 0 #e5e7eb,0 10px 28px -20px rgba(11,37,69,.45);border:1px solid #eef2f7}
.ew-h{display:flex;align-items:center;gap:8px;font-weight:900;font-size:15.5px;color:#0b2545;margin-bottom:10px}.ew-h small{margin-inline-start:auto;font-size:11.5px;color:#64748b;font-weight:800}
.ew-br{display:grid;grid-template-columns:132px 1fr 64px;gap:8px;align-items:center;font-size:12.5px;font-weight:800;margin:6px 0;color:#334155}
.ew-bt{height:14px;border-radius:9px;background:#f1f5f9;overflow:hidden;display:flex}.ew-bt span{height:100%}
.ew-cl{display:grid;grid-template-columns:86px 1fr 92px;gap:8px;align-items:center;font-size:12.5px;font-weight:800;margin:5px 0;cursor:pointer;border-radius:10px;padding:2px 4px}.ew-cl:hover,.ew-cl.on{background:#f1f5f9}
.ew-tool{display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:#fff;border-radius:18px;padding:10px 12px;border:1px solid #eef2f7}
.ew-chip{border:1.5px solid #e2e8f0;background:#f8fafc;border-radius:999px;padding:7px 13px;font-weight:900;font-size:13px;cursor:pointer;color:#334155}.ew-chip.on{background:#0b2545;border-color:#0b2545;color:#f5d77a}
.ew-seg{display:inline-flex;background:#f1f5f9;border-radius:12px;padding:3px}.ew-seg button{border:0;background:transparent;border-radius:9px;padding:6px 12px;font-weight:900;font-size:12.5px;cursor:pointer;color:#475569}.ew-seg button.on{background:#fff;color:#0b2545;box-shadow:0 1px 4px rgba(0,0,0,.08)}
.ew-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:12px}
.ew-s{background:#fff;border-radius:20px;overflow:hidden;border:1px solid #eef2f7;box-shadow:0 10px 26px -22px rgba(11,37,69,.6);display:flex;flex-direction:column}
.ew-sh{display:flex;gap:10px;align-items:center;padding:12px 14px;background:linear-gradient(90deg,var(--bg),#fff)}
.ew-av{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;font-weight:900;font-size:20px;color:#fff;background:var(--c);flex:none;position:relative}
.ew-av em{position:absolute;bottom:-6px;left:-6px;font-style:normal;font-size:10.5px;background:#0b2545;color:#f5d77a;border-radius:8px;padding:1px 5px;font-weight:900}
.ew-nm{font-weight:900;font-size:15px;color:#0f172a;line-height:1.3}.ew-cs{font-size:12px;font-weight:800;color:#64748b}
.ew-rk{margin-inline-start:auto;text-align:center;flex:none}.ew-rk svg{display:block}.ew-rk small{display:block;font-size:10px;font-weight:900;color:var(--c)}
.ew-m{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:10px 12px 4px}
.ew-mt{background:#f8fafc;border-radius:12px;padding:6px 4px;text-align:center;border:1px solid #f1f5f9}.ew-mt b{display:block;font-size:18px;font-weight:900;line-height:1.1}.ew-mt small{font-size:10.5px;font-weight:800;color:#64748b}
.ew-mt.r{background:#fef2f2;border-color:#fecaca}.ew-mt.r b{color:#b91c1c}.ew-mt.y{background:#fffbeb;border-color:#fde68a}.ew-mt.y b{color:#b45309}
.ew-days{padding:6px 12px 2px}.ew-days div{display:flex;gap:2px;flex-wrap:wrap;direction:rtl}.ew-days i{width:9px;height:14px;border-radius:3px;background:#d1fae5}.ew-days i.a{background:#ef4444}.ew-days i.e{background:#93c5fd}.ew-days i.l{background:#f59e0b}.ew-days i.t{outline:2px solid #0b2545;outline-offset:1px}
.ew-days small{display:block;font-size:10.5px;font-weight:800;color:#94a3b8;margin-bottom:3px}
.ew-fl{display:flex;gap:5px;flex-wrap:wrap;padding:6px 12px}.ew-fl span{font-size:11.5px;font-weight:800;border-radius:999px;padding:3px 9px}
.ew-act{display:flex;gap:6px;padding:10px 12px;border-top:1px solid #f1f5f9;margin-top:auto;background:#fcfdfe}.ew-act>*{flex:1;justify-content:center;text-align:center;font-size:12.5px!important;padding:7px 6px!important}
.ew-tb{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}.ew-tb th{position:sticky;top:0;background:#0b2545;color:#fff;font-weight:900;padding:9px 8px;cursor:pointer;white-space:nowrap}.ew-tb th:first-child{border-radius:0 12px 0 0}.ew-tb th:last-child{border-radius:12px 0 0 0}
.ew-tb td{padding:8px;border-bottom:1px solid #f1f5f9;text-align:center;font-weight:700}.ew-tb tr:hover td{background:#f8fafc}.ew-tb td.nm{text-align:right;font-weight:900;cursor:pointer;color:#0b2545}
.ew-pill{display:inline-block;min-width:34px;border-radius:9px;padding:2px 7px;font-weight:900}
.ew-today{display:flex;gap:8px;flex-wrap:wrap}.ew-today span{background:#fef2f2;color:#991b1b;border-radius:12px;padding:5px 10px;font-weight:800;font-size:12.5px;cursor:pointer}.ew-today span.l{background:#fffbeb;color:#92400e}
@media(max-width:640px){.ew-hg{grid-template-columns:1fr}.ew-list{grid-template-columns:1fr}.ew-br{grid-template-columns:100px 1fr 56px}}`;

const EW_MAX = 12; // أعلى نقاط خطر ممكنة
function EwRing({ v, max, c, size = 54, w = 7, label }) { const r = (size - w) / 2, C = 2 * Math.PI * r, p = Math.max(0, Math.min(1, v / max));
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef2f7" strokeWidth={w} /><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform={`rotate(-90 ${size / 2} ${size / 2})`} /><text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle" fontSize={size * .3} fontWeight="900" fill={c}>{label}</text></svg>; }
function EwDonut({ parts, size = 150 }) { const tot = parts.reduce((s, p) => s + p[1], 0) || 1; let a = -Math.PI / 2; const R = size / 2 - 6, r = R - 22;
  const arc = (a0, a1) => { const L = a1 - a0 > Math.PI ? 1 : 0; const P = (rr, aa) => [size / 2 + rr * Math.cos(aa), size / 2 + rr * Math.sin(aa)]; const [x0, y0] = P(R, a0), [x1, y1] = P(R, a1), [x2, y2] = P(r, a1), [x3, y3] = P(r, a0); return `M${x0} ${y0}A${R} ${R} 0 ${L} 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 ${L} 0 ${x3} ${y3}Z`; };
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>{parts.map(([l, v, c], i) => { if (!v) return null; const a0 = a, a1 = a + (v / tot) * Math.PI * 2 - (v === tot ? 0.0001 : 0); a = a1; return <path key={i} d={arc(a0, a1)} fill={c} />; })}<text x="50%" y="46%" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff">{maAr(Math.round(((parts[0][1] + parts[1][1]) / tot) * 100))}٪</text><text x="50%" y="62%" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#bfdbfe">يحتاجون متابعة</text></svg>; }

function InWarn({ D, by, openStu }) {
  const { S } = D.R; const days = D.R.days || [];
  const [lv, setLv] = useState("ry"); const [ck, setCk] = useState(""); const [q, setQ] = useState(""); const [msg, setMsg] = useState(""); const [sent, setSent] = useState({});
  const [view, setView] = useState("cards"); const [drv, setDrv] = useState(""); const [srt, setSrt] = useState(["pts", -1]);
  const all = Object.values(S); const N = all.length || 1;
  const na = s => s.abs.length - maArr(s.absE).length;
  const DRV = [["abs", "🚫", "الغياب بدون عذر", s => s.flags.find(f => f[0] === "🚫")], ["late", "⏰", "التأخر الصباحي", s => s.flags.find(f => f[0] === "⏰")], ["sd", "📒", "ملاحظات المتابعة اليومية", s => s.flags.find(f => f[0] === "📒")], ["bn", "📝", "الملاحظات السلوكية", s => s.flags.find(f => f[0] === "📝")], ["sc", "🏷️", "تصنيف المعلمين", s => s.flags.find(f => f[0] === "🏷️")]];
  const L = all.filter(s => (lv === "all" ? true : lv.includes(s.lvl)) && (!ck || s.ck === ck) && (!q || s.name.includes(q)) && (!drv || DRV.find(d => d[0] === drv)[3](s)))
    .sort((a, b) => { const [k, d] = srt; const v = s => k === "name" ? s.name : k === "abs" ? na(s) : k === "late" ? s.late.length : k === "sd" ? s.sd.neg : k === "bn" ? s.bnNeg : k === "ck" ? s.ck : s.pts; const x = v(a), y = v(b); return (typeof x === "string" ? x.localeCompare(y, "ar") : x - y) * d || b.pts - a.pts || a.name.localeCompare(b.name, "ar"); });
  const nR = all.filter(s => s.lvl === "r").length, nY = all.filter(s => s.lvl === "y").length, nG = all.length - nR - nY;
  const totAbs = all.reduce((t, s) => t + na(s), 0), totLate = all.reduce((t, s) => t + s.late.length, 0), totNeg = all.reduce((t, s) => t + s.sd.neg + s.bnNeg, 0);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  const alertText = s => [`السلام عليكم ورحمة الله — ولي أمر الطالب ${s.name} (${maClassName(s.ck)})`, `نود إحاطتكم بالمؤشرات التالية خلال الفترة من ${maHijri(maDate(D.f))} إلى ${maHijri(maDate(D.t))}:`, ...s.flags.map(x => `${x[0]} ${x[1]}`), `نأمل التواصل مع الموجه الطلابي لمتابعة الطالب ودعمه، شاكرين تعاونكم.`, `إدارة ${SP.name}`].join("\n");
  const send = async (s) => {
    if (!s.nh) { alert("الطالب غير مربوط برقم الهوية — أعد استيراد كشف نور الذي فيه رقم السجل المدني"); return; }
    const id = "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const ok = await maPut(`${PT_PREP}/${id}`, { id, nh: s.nh, sname: s.name, ck: s.ck, type: "warn", title: "🔔 تنبيه من المدرسة — متابعة الطالب", text: alertText(s), at: Date.now(), by });
    if (ok) setSent(p => ({ ...p, [s.sid]: 1 })); toast(ok ? "📤 وصل التنبيه إلى بوابة ولي الأمر" : "⚠️ تعذّر الإرسال");
  };
  // محركات الخطر
  const drivers = DRV.map(([k, ic, t, fn]) => { const r = all.filter(s => { const f = fn(s); return f && f[2] === "r"; }).length, y = all.filter(s => { const f = fn(s); return f && f[2] === "y"; }).length; return { k, ic, t, r, y }; });
  const dMax = Math.max(1, ...drivers.map(d => d.r + d.y));
  // الفصول
  const cls = D.classes.map(c => { const X = all.filter(s => s.ck === c.ck); const r = X.filter(s => s.lvl === "r").length, y = X.filter(s => s.lvl === "y").length; return { ck: c.ck, n: X.length, r, y, g: X.length - r - y, p: X.length ? (r + y) / X.length : 0 }; }).filter(c => c.n).sort((a, b) => b.p - a.p);
  // الأيام: غياب وتأخر المحتاجين يومياً
  const flagged = all.filter(s => s.lvl !== "g"); const dayStat = days.slice(-30).map(dk => ({ dk, a: flagged.filter(s => s.abs.includes(dk)).length, l: flagged.filter(s => s.late.some(x => x.dk === dk)).length }));
  const dsMax = Math.max(1, ...dayStat.map(d => d.a + d.l)); const lastDay = days[days.length - 1];
  const todayA = lastDay ? flagged.filter(s => s.abs.includes(lastDay)) : [], todayL = lastDay ? flagged.filter(s => s.late.some(x => x.dk === lastDay)) : [];
  const sortBy = k => setSrt(([k0, d]) => [k, k0 === k ? -d : (k === "name" || k === "ck" ? 1 : -1)]);
  const lvC = l => IN_LV[l][2];
  const print = () => {
    const bar = (v, m, c) => `<div style="height:9px;background:#f1f5f9;border-radius:6px;overflow:hidden"><div style="width:${Math.round(v / Math.max(1, m) * 100)}%;height:100%;background:${c}"></div></div>`;
    const drvH = drivers.map(d => `<tr><td class="r">${d.ic} ${d.t}</td><td>${maAr(d.r)}</td><td>${maAr(d.y)}</td><td style="width:45%">${bar(d.r + d.y, dMax, "#b91c1c")}</td></tr>`).join("");
    const clsH = cls.map(c => `<tr><td><b>${maClassName(c.ck)}</b></td><td>${maAr(c.n)}</td><td style="color:#b91c1c">${maAr(c.r)}</td><td style="color:#b45309">${maAr(c.y)}</td><td>${maAr(Math.round(c.p * 100))}٪</td><td style="width:35%">${bar(c.r + c.y, c.n, "#b45309")}</td></tr>`).join("");
    const rows = L.map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(s.name)}</b></td><td>${maClassName(s.ck)}</td><td><span class="lv" style="background:${IN_LV[s.lvl][3]};color:${IN_LV[s.lvl][2]}">${IN_LV[s.lvl][0]} ${IN_LV[s.lvl][1]}</span></td><td>${maAr(na(s))}</td><td>${maAr(s.late.length)}</td><td>${maAr(s.sd.neg)}</td><td>${maAr(s.bnNeg)}</td><td><b>${maAr(s.pts)}</b>/${maAr(EW_MAX)}</td><td class="r" style="font-size:9.5px">${s.flags.map(x => x[0] + " " + ptEsc(x[1])).join("<br>")}</td><td style="width:80px"></td></tr>`).join("");
    inOpen(`<section class="pg">${inHdr("تقرير الإنذار المبكر — تحليل الطلاب المحتاجين للمتابعة", `من ${maHijri(maDate(D.f))}<br>إلى ${maHijri(maDate(D.t))}`)}<div class="kp"><div><b>${maAr(nR)}</b>🔴 خطر</div><div><b>${maAr(nY)}</b>🟡 متابعة</div><div><b>${maAr(nG)}</b>🟢 مستقر</div><div><b>${maAr(Math.round((nR + nY) / N * 100))}٪</b>نسبة المحتاجين</div><div><b>${maAr(totAbs)}</b>يوم غياب</div><div><b>${maAr(totLate)}</b>حالة تأخر</div></div>
      <h3 style="margin:8px 0 4px;font-size:13px">محركات الخطر (عدد الطلاب حسب المؤشر)</h3><table><thead><tr><th>المؤشر</th><th>خطر</th><th>متابعة</th><th>النسبة</th></tr></thead><tbody>${drvH}</tbody></table>
      <h3 style="margin:8px 0 4px;font-size:13px">الفصول مرتبة حسب نسبة المحتاجين</h3><table><thead><tr><th>الفصل</th><th>الطلاب</th><th>خطر</th><th>متابعة</th><th>النسبة</th><th></th></tr></thead><tbody>${clsH}</tbody></table></section>
      <section class="pg">${inHdr("قائمة الطلاب المحتاجين للمتابعة والإجراءات", `من ${maHijri(maDate(D.f))}<br>إلى ${maHijri(maDate(D.t))}`)}<table><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>الحالة</th><th>غياب</th><th>تأخر</th><th>ملاحظات</th><th>سلوك</th><th>نقاط الخطر</th><th>المؤشرات</th><th>الإجراء المتخذ</th></tr></thead><tbody>${rows || `<tr><td colspan="11">لا يوجد طلاب في القائمة 🌟</td></tr>`}</tbody></table>${inSig(by)}</section>`, "الإنذار المبكر");
  };
  const KP = [["ry", nR + nY, "يحتاجون متابعة", "#f5d77a"], ["r", nR, "🔴 خطر — تدخل عاجل", "#f87171"], ["y", nY, "🟡 متابعة", "#fbbf24"], ["g", nG, "🟢 مستقر", "#34d399"], ["all", all.length, "كل الطلاب", "#93c5fd"]];
  return (
    <div className="ew"><style>{EW_CSS}</style>
      <div className="ew-hero"><div className="ew-hg">
        <EwDonut parts={[["خطر", nR, "#ef4444"], ["متابعة", nY, "#f59e0b"], ["مستقر", nG, "#10b981"]]} />
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#f5d77a" }}>🚨 الإنذار المبكر • من {maHijri(maDate(D.f))} إلى {maHijri(maDate(D.t))} • {maAr(days.length)} يوماً دراسياً</div>
          <div style={{ fontSize: 22, fontWeight: 900, margin: "2px 0 10px" }}>{nR ? `${maAr(nR)} طالباً يحتاجون تدخلاً عاجلاً` : "لا يوجد طلاب في مستوى الخطر 🌟"}</div>
          <div className="ew-k">{KP.map(([k, v, t, c]) => <button key={k} className={"ew-kp" + (lv === k ? " on" : "")} onClick={() => { setLv(k); setDrv(""); }}><b style={lv === k ? null : { color: c }}>{maAr(v)}</b><small>{t}</small><i><span style={{ width: `${Math.round(v / N * 100)}%`, background: c }} /></i></button>)}</div>
          <div className="ew-sub">إجمالي الفترة: {maAr(totAbs)} يوم غياب بدون عذر • {maAr(totLate)} حالة تأخر • {maAr(totNeg)} ملاحظة سلبية ‏— متوسط نقاط الخطر للمحتاجين {maAr(flagged.length ? (flagged.reduce((t, s) => t + s.pts, 0) / flagged.length).toFixed(1) : 0)} من {maAr(EW_MAX)}</div>
        </div></div></div>

      <div className="ew-g2">
        <div className="ew-c"><div className="ew-h">🎯 محركات الخطر<small>اضغط مؤشراً لتصفية الطلاب</small></div>
          {drivers.map(d => <div key={d.k} className="ew-br" style={{ cursor: "pointer", background: drv === d.k ? "#f1f5f9" : "", borderRadius: 10, padding: "2px 4px" }} onClick={() => { setDrv(drv === d.k ? "" : d.k); setLv("all"); }}>
            <span>{d.ic} {d.t}</span><div className="ew-bt"><span style={{ width: `${d.r / dMax * 100}%`, background: "#ef4444" }} /><span style={{ width: `${d.y / dMax * 100}%`, background: "#f59e0b" }} /></div>
            <span style={{ textAlign: "left" }}><b style={{ color: "#b91c1c" }}>{maAr(d.r)}</b> + <b style={{ color: "#b45309" }}>{maAr(d.y)}</b></span></div>)}
          <div style={{ display: "flex", gap: 12, fontSize: 11.5, fontWeight: 800, color: "#64748b", marginTop: 6 }}><span>🟥 مستوى خطر</span><span>🟧 مستوى متابعة</span></div>
        </div>
        <div className="ew-c"><div className="ew-h">🏫 الفصول حسب نسبة المحتاجين<small>اضغط فصلاً للتصفية</small></div>
          <div style={{ maxHeight: 236, overflow: "auto" }}>{cls.map(c => <div key={c.ck} className={"ew-cl" + (ck === c.ck ? " on" : "")} onClick={() => setCk(ck === c.ck ? "" : c.ck)}>
            <span>{maClassName(c.ck)}</span><div className="ew-bt"><span style={{ width: `${c.r / c.n * 100}%`, background: "#ef4444" }} /><span style={{ width: `${c.y / c.n * 100}%`, background: "#f59e0b" }} /><span style={{ width: `${c.g / c.n * 100}%`, background: "#a7f3d0" }} /></div>
            <span style={{ textAlign: "left" }}>{maAr(Math.round(c.p * 100))}٪ <small style={{ color: "#94a3b8" }}>({maAr(c.r + c.y)}/{maAr(c.n)})</small></span></div>)}</div>
        </div>
      </div>

      <div className="ew-c"><div className="ew-h">📅 غياب وتأخر الطلاب المحتاجين يوماً بيوم<small>آخر {maAr(dayStat.length)} يوماً دراسياً</small></div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 120, direction: "rtl", padding: "0 2px" }}>{dayStat.map(d => <div key={d.dk} title={`${maHijri(maDate(d.dk))}: غياب ${d.a} • تأخر ${d.l}`} style={{ flex: 1, display: "flex", flexDirection: "column-reverse", height: "100%", gap: 1 }}>
          <div style={{ height: `${d.a / dsMax * 100}%`, background: "linear-gradient(#f87171,#dc2626)", borderRadius: "4px 4px 0 0", minHeight: d.a ? 3 : 0 }} /><div style={{ height: `${d.l / dsMax * 100}%`, background: "#fbbf24", borderRadius: 4, minHeight: d.l ? 3 : 0 }} /></div>)}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 800, color: "#94a3b8", marginTop: 4 }}><span>{dayStat[0] ? maHijri(maDate(dayStat[0].dk)) : ""}</span><span>🟥 غياب • 🟨 تأخر</span><span>{lastDay ? maHijri(maDate(lastDay)) : ""}</span></div>
        {lastDay && <div style={{ marginTop: 10 }}><div style={{ fontWeight: 900, fontSize: 13.5, color: "#0b2545", marginBottom: 6 }}>📍 آخر يوم مرصود ({maHijri(maDate(lastDay))}): {maAr(todayA.length)} غائب و{maAr(todayL.length)} متأخر من المحتاجين</div>
          <div className="ew-today">{todayA.map(s => <span key={"a" + s.sid} onClick={() => openStu(s.sid)}>🚫 {s.name.split(" ").slice(0, 2).join(" ")} • {maClassName(s.ck)}</span>)}{todayL.map(s => <span key={"l" + s.sid} className="l" onClick={() => openStu(s.sid)}>⏰ {s.name.split(" ").slice(0, 2).join(" ")} • {maClassName(s.ck)}</span>)}{!todayA.length && !todayL.length && <span style={{ background: "#dcfce7", color: "#15803d" }}>✓ حضر جميع المحتاجين في الموعد</span>}</div></div>}
      </div>

      <div className="ew-tool">
        {[["ry", "🔴🟡 المحتاجون"], ["r", "🔴 خطر"], ["y", "🟡 متابعة"], ["all", "الكل"]].map(([k, l]) => <button key={k} className={`ew-chip ${lv === k ? "on" : ""}`} onClick={() => setLv(k)}>{l}</button>)}
        {drv && <button className="ew-chip on" onClick={() => setDrv("")}>✕ {DRV.find(d => d[0] === drv)[2]}</button>}
        <select className="ma-inp" style={{ width: 140, height: 36 }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{D.classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select>
        <input className="ma-inp" style={{ width: 160, height: 36 }} placeholder="🔍 اسم الطالب" value={q} onChange={e => setQ(e.target.value)} />
        <div className="ew-seg"><button className={view === "cards" ? "on" : ""} onClick={() => setView("cards")}>🗂️ بطاقات</button><button className={view === "table" ? "on" : ""} onClick={() => setView("table")}>📋 جدول</button></div>
        <span style={{ fontWeight: 900, color: "#0b2545", fontSize: 13 }}>{maAr(L.length)} طالباً</span>
        <button className="ma-btn" style={{ marginRight: "auto" }} onClick={print}>🖨️ تقرير الطباعة</button>
      </div>
      <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>ℹ️ المعايير: غياب {maAr(D.cfg.abs)} أيام فأكثر • تأخر {maAr(D.cfg.late)} مرات فأكثر • {maAr(D.cfg.neg)} ملاحظات سلبية فأكثر • {maAr(D.cfg.beh || 3)} ملاحظات سلوكية فأكثر • تصنيف المعلمين — نقاط الخطر من {maAr(EW_MAX)}: ٤ فأكثر خطر، ٢–٣ متابعة</div>

      {view === "cards" ? <div className="ew-list">
        {L.slice(0, 120).map(s => { const c = lvC(s.lvl), bg = IN_LV[s.lvl][3]; const aSet = new Set(s.abs), eSet = new Set(maArr(s.absE)), lSet = new Set(s.late.map(x => x.dk)); const dd = days.slice(-40);
          const M = [["غياب", na(s), D.cfg.abs], ["تأخر", s.late.length, D.cfg.late], ["متابعة", s.sd.neg, D.cfg.neg], ["سلوك", s.bnNeg, D.cfg.beh || 3], ["بعذر", maArr(s.absE).length, 0]];
          return <div key={s.sid} className="ew-s" style={{ "--c": c, "--bg": bg }}>
            <div className="ew-sh"><div className="ew-av">{(s.name || "؟")[0]}<em>{IN_LV[s.lvl][0]}</em></div>
              <div style={{ minWidth: 0 }}><div className="ew-nm">{s.name}</div><div className="ew-cs">{maClassName(s.ck)} • {IN_LV[s.lvl][1]}</div></div>
              <div className="ew-rk"><EwRing v={s.pts} max={EW_MAX} c={c} label={maAr(s.pts)} /><small>نقاط الخطر</small></div></div>
            <div className="ew-m">{M.map(([t, v, th], i) => <div key={i} className={"ew-mt" + (th && v >= th * 2 ? " r" : th && v >= th ? " y" : "")}><b>{maAr(v)}</b><small>{t}</small></div>)}</div>
            {dd.length > 0 && <div className="ew-days"><small>سجل آخر {maAr(dd.length)} يوماً (الأحدث يساراً): 🟥 غياب • 🟦 بعذر • 🟧 تأخر</small><div>{dd.map(k => <i key={k} title={maHijri(maDate(k))} className={(eSet.has(k) ? "e" : aSet.has(k) ? "a" : lSet.has(k) ? "l" : "") + (k === lastDay ? " t" : "")} />)}</div></div>}
            <div className="ew-fl">{s.flags.map((x, i) => <span key={i} style={{ background: x[2] === "r" ? "#fee2e2" : "#fef3c7", color: x[2] === "r" ? "#b91c1c" : "#92400e" }}>{x[0]} {x[1]}</span>)}{!s.flags.length && <span style={{ background: "#dcfce7", color: "#15803d" }}>✓ لا مؤشرات سلبية</span>}</div>
            <div className="ew-act">
              <button className="ma-btn" onClick={() => openStu(s.sid)}>👤 الملف</button>
              {s.flags.length > 0 && <button className="ma-btn" disabled={!!sent[s.sid]} onClick={() => send(s)}>{sent[s.sid] ? "✓ أُرسل" : "📤 ولي الأمر"}</button>}
              {s.flags.length > 0 && <a className="ma-btn" style={{ textDecoration: "none" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(alertText(s) + "\n" + inPortal())}`}>💬 واتساب</a>}
            </div></div>; })}
        {L.length > 120 && <div className="ew-c" style={{ textAlign: "center", fontWeight: 900 }}>يُعرض أول ١٢٠ طالباً — استخدم التصفية أو عرض الجدول</div>}
      </div> : <div className="ew-c" style={{ padding: 0, overflow: "auto", maxHeight: 640 }}>
        <table className="ew-tb"><thead><tr>{[["#", ""], ["الطالب", "name"], ["الفصل", "ck"], ["الحالة", "pts"], ["غياب", "abs"], ["تأخر", "late"], ["متابعة", "sd"], ["سلوك", "bn"], ["نقاط الخطر", "pts"], ["إجراء", ""]].map(([t, k], i) => <th key={i} onClick={() => k && sortBy(k)}>{t}{srt[0] === k && k ? (srt[1] > 0 ? " ▲" : " ▼") : ""}</th>)}</tr></thead>
          <tbody>{L.map((s, i) => { const c = lvC(s.lvl); const cell = (v, th) => <span className="ew-pill" style={th && v >= th * 2 ? { background: "#fee2e2", color: "#b91c1c" } : th && v >= th ? { background: "#fef3c7", color: "#92400e" } : { color: "#475569" }}>{maAr(v)}</span>;
            return <tr key={s.sid}><td>{maAr(i + 1)}</td><td className="nm" onClick={() => openStu(s.sid)}>{s.name}</td><td>{maClassName(s.ck)}</td><td><span className="ew-pill" style={{ background: IN_LV[s.lvl][3], color: c }}>{IN_LV[s.lvl][0]} {s.lvl === "r" ? "خطر" : s.lvl === "y" ? "متابعة" : "مستقر"}</span></td>
              <td>{cell(na(s), D.cfg.abs)}</td><td>{cell(s.late.length, D.cfg.late)}</td><td>{cell(s.sd.neg, D.cfg.neg)}</td><td>{cell(s.bnNeg, D.cfg.beh || 3)}</td>
              <td><div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}><div style={{ width: 70, height: 8, background: "#f1f5f9", borderRadius: 9, overflow: "hidden" }}><div style={{ width: `${s.pts / EW_MAX * 100}%`, height: "100%", background: c }} /></div><b style={{ color: c }}>{maAr(s.pts)}</b></div></td>
              <td>{s.flags.length > 0 && <button className="ma-btn" style={{ padding: "4px 8px", fontSize: 12 }} disabled={!!sent[s.sid]} onClick={() => send(s)}>{sent[s.sid] ? "✓" : "📤"}</button>}</td></tr>; })}</tbody></table>
        {!L.length && <div className="p-8 text-center" style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا يوجد طلاب في هذه القائمة</div>}
      </div>}
      {view === "cards" && !L.length && <div className="ew-c" style={{ textAlign: "center", color: "#15803d", fontWeight: 900, padding: 30 }}>🌟 لا يوجد طلاب في هذه القائمة خلال الفترة</div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}

function inWeekText(s, f, t, B) {
  const na = s.abs.length, nl = s.late.length;
  const L = [`📊 *التقرير الأسبوعي* — ${SP.name}`, `👦 ${s.name} — ${maClassName(s.ck)}`, `🗓️ من ${maHijri(maDate(f))} إلى ${maHijri(maDate(t))}`, ``,
    `🚫 الغياب: ${na ? maAr(na) + " يوم" + (maArr(s.absE).length ? ` (منها ${maAr(maArr(s.absE).length)} بعذر)` : "") : "لا يوجد ✅"}`, `⏰ التأخر الصباحي: ${nl ? maAr(nl) + " مرة" : "لا يوجد ✅"}`,
    s.sd.pos + s.sd.neg ? `📒 المتابعة اليومية: ${maAr(s.sd.pos)} إيجابية • ${maAr(s.sd.neg)} تحتاج اهتماماً` : "",
    s.bn && s.bn.filter(r => r.pv).length ? `🧭 السلوك: ${s.bn.filter(r => r.pv).map(r => bnCat(BN_DEF, r.cat).t + (r.note ? " (" + r.note + ")" : "")).join("، ")}` : ""];
  if (B.length) L.push(``, `🏅 أوسمة الأسبوع: ${B.map(b => b[0] + " " + b[1]).join(" • ")}`);
  s.sd.notes.slice(-3).forEach(n => L.push(`• ${n.subject}: ${n.txt}`));
  L.push(``, `للتفاصيل: بوابة أولياء الأمور (برقم هوية الطالب)`, inPortal());
  return L.filter(x => x !== "").join("\n").replace(/\n\n+/g, "\n\n");
}

const inAvC = ["#0d9488", "#2563eb", "#7c3aed", "#db2777", "#ea580c", "#0891b2"];

function InWeekly({ by }) {
  const [ck, setCk] = useState(null); const [wk, setWk] = useState(wkStart(maKey(new Date()))); const [D, setD] = useState(null); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [classes, setClasses] = useState([]);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  useEffect(() => { (async () => { const m = await maGet(MA_META); setClasses(maClasses(m && Array.isArray(m.counts) ? m.counts.map(n => +n || 0) : [6, 4, 4])); })(); }, []);
  const we = wkEnd(wk);
  useEffect(() => { if (!ck) return; setD(null); (async () => { const [ros, att, late, sd] = await Promise.all([maGet(MA_ROSTER), fbRange(MA_ATT, wk, we), fbRange(MA_LATE, wk, we), sdRange(ck, wk, we)]); const c = classes.find(x => x.ck === ck) || { ck, lv: +ck[0] - 1 }; const bnw = await fbRange(BN_NODE, wk, we); const DD = { f: wk, t: we, ros: { [ck]: ptObj(ros)[ck] }, classes: [c], att, late, sc: {}, sd: { [ck]: sdIn(sd, wk, we) }, bn: bnw, cfg: IN_DEF }; setD({ ...DD, R: inCompute(DD) }); })(); }, [ck, wk, classes.length]);
  const shift = n => { const x = maDate(wk); x.setDate(x.getDate() + 7 * n); setWk(maKey(x)); };
  const L = D ? Object.values(D.R.S).sort((a, b) => a.name.localeCompare(b.name, "ar")) : [];
  const nD = D ? D.R.days.length : 0;
  const sendAll = async () => {
    const withId = L.filter(s => s.nh); if (!withId.length) { alert("طلاب هذا الفصل غير مربوطين بأرقام الهوية — أعد استيراد كشف نور"); return; }
    if (!window.confirm(`إرسال التقرير الأسبوعي إلى بوابة أولياء أمور ${maAr(withId.length)} طالب؟`)) return;
    setBusy(true); const o = {}; const at = Date.now();
    withId.forEach((s, i) => { const id = `wk${wk.replace(/-/g, "")}${s.sid}`; const B = inBadges(s, nD); o[`${PT_PREP}/${id}`] = { id, nh: s.nh, sname: s.name, ck: s.ck, type: "week", title: `📊 التقرير الأسبوعي — ${maHijri(maDate(wk))}`, text: inWeekText(s, wk, we, B).replace(/\*/g, ""), badges: B.map(b => b[0] + " " + b[1]), f: wk, t: we, at: at + i, by }; });
    const ok = await fbPatch(o); setBusy(false); toast(ok ? `📤 أُرسل التقرير إلى ${maAr(withId.length)} ولي أمر` : "⚠️ تعذّر الإرسال");
  };
  const printCards = () => {
    const css = `.cd{border:2px solid #0d9488;border-radius:16px;padding:10px 14px;margin-bottom:8px;page-break-inside:avoid}.cd h4{margin:0;font-size:14px}.bd span{display:inline-block;color:#fff;border-radius:999px;padding:2px 10px;font-size:10.5px;font-weight:900;margin:2px}`;
    inOpen(`<section class="pg">${inHdr(`التقرير الأسبوعي — ${maClassName(ck)}`, `من ${maHijri(maDate(wk))}<br>إلى ${maHijri(maDate(we))}`)}${L.map(s => { const B = inBadges(s, nD); return `<div class="cd"><h4>👦 ${ptEsc(s.name)}</h4><div style="font-size:11.5px;font-weight:700;margin-top:4px">🚫 الغياب: ${s.abs.length ? maAr(s.abs.length) + " يوم" : "لا يوجد ✅"} &nbsp; ⏰ التأخر: ${s.late.length ? maAr(s.late.length) : "لا يوجد ✅"} &nbsp; 📒 إيجابية ${maAr(s.sd.pos)} • تحتاج اهتماماً ${maAr(s.sd.neg)}</div>${B.length ? `<div class="bd">${B.map(b => `<span style="background:${b[3]}">${b[0]} ${b[1]}</span>`).join("")}</div>` : ""}${s.sd.notes.slice(-2).map(n => `<div style="font-size:10.5px;color:#475569">• ${ptEsc(n.subject)}: ${ptEsc(n.txt)}</div>`).join("")}</div>`; }).join("")}${inSig(by, "رائد الفصل")}</section>`, "التقرير الأسبوعي", css);
  };
  const certs = () => { const W = L.map(s => ({ s, B: inBadges(s, nD) })).filter(x => x.B.length >= 2); if (!W.length) { alert("لا يوجد طلاب حصلوا على وسامين فأكثر هذا الأسبوع"); return; } const all = W.map(x => inCertHTML(x.s.name, x.s.ck, x.B, wk, we)); inOpen(all.map(c => c.body).join(""), "شهادات التميز", all[0].css); };
  return (
    <div className="grid gap-3">
      <div className="ma-card p-3 flex gap-2 items-center flex-wrap"><b>🗓️ الأسبوع:</b><button className="ma-btn" onClick={() => shift(-1)}>→ السابق</button><b style={{ fontSize: 13.5, color: "#0f766e" }}>{maHijri(maDate(wk))} – {maHijri(maDate(we))}</b><button className="ma-btn" onClick={() => shift(1)}>التالي ←</button></div>
      <div className="in-grid">{classes.map(c => <button key={c.ck} className="in-cell" style={{ cursor: "pointer", fontFamily: "inherit", borderColor: ck === c.ck ? MA_LV[c.lv].c : "#eef2f6", background: ck === c.ck ? MA_LV[c.lv].soft || "#f0fdfa" : "#fff", fontSize: 14 }} onClick={() => setCk(c.ck)}>🏫 {maClassName(c.ck)}</button>)}</div>
      {ck && (!D ? <div className="ma-card p-8 text-center font-bold text-gray-400">⏳ جاري التحميل…</div> : <>
        <div className="ma-card p-3 flex gap-2 flex-wrap"><button className="ma-btn pri" disabled={busy} onClick={sendAll}>{busy ? "⏳" : "📤 إرسال لبوابة أولياء الأمور (الفصل كاملاً)"}</button><button className="ma-btn" onClick={printCards}>🖨️ طباعة بطاقات الفصل</button><button className="ma-btn gold" onClick={certs}>🏅 شهادات المتميزين</button><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b", alignSelf: "center" }}>أيام مرصودة هذا الأسبوع: {maAr(nD)}</span></div>
        <div className="grid gap-2">{L.map(s => { const B = inBadges(s, nD); return (
          <div key={s.sid} className="in-row">
            <div className="in-av" style={{ background: inAvC[s.name.length % inAvC.length] }}>{s.name[0]}</div>
            <div style={{ flex: "1 1 240px", minWidth: 0 }}><b>{s.name}</b>
              <div className="flex gap-1 flex-wrap mt-1"><span className="in-fl" style={{ background: s.abs.length ? "#fee2e2" : "#dcfce7", color: s.abs.length ? "#b91c1c" : "#15803d" }}>🚫 {s.abs.length ? maAr(s.abs.length) : "لا غياب"}</span><span className="in-fl" style={{ background: s.late.length ? "#ffedd5" : "#dcfce7", color: s.late.length ? "#c2410c" : "#15803d" }}>⏰ {s.late.length ? maAr(s.late.length) : "لا تأخر"}</span>{s.sd.pos + s.sd.neg > 0 && <span className="in-fl" style={{ background: "#eef2ff", color: "#4338ca" }}>📒 {maAr(s.sd.pos)}+ / {maAr(s.sd.neg)}−</span>}{B.map(b => <span key={b[1]} className="in-fl" style={{ background: b[3], color: "#fff" }}>{b[0]} {b[1]}</span>)}</div></div>
            <a className="ma-btn" style={{ textDecoration: "none" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(inWeekText(s, wk, we, B))}`}>💬 واتساب</a>
          </div>); })}</div>
      </>)}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}


function PamQuote() {
  const [i, setI] = useState(() => Math.floor(Math.random() * PAM_QUOTES.length));
  useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % PAM_QUOTES.length), 6000); return () => clearInterval(t); }, []);
  return <div className="pam-qr" aria-live="polite">✨ <span key={i}>{PAM_QUOTES[i]}</span></div>;
}

const LD_CSS = `
.ld{display:grid;gap:16px;margin-bottom:18px;font-family:'Cairo',Tahoma,sans-serif}
.ld-top{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap}
.ld-top h1{margin:0;font-size:clamp(26px,3vw,34px);font-weight:900;background:linear-gradient(90deg,#0f766e,#1d4ed8,#7c3aed);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1.3}
.ld-top p{margin:0;font-size:15px;font-weight:800;color:#64748b}
.ld-chip{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:5px 14px;font-weight:900;font-size:13.5px;background:#fff;border:1.5px solid #e2e8f0;color:#334155;box-shadow:0 8px 16px -14px rgba(15,23,42,.5)}
.ld-hd{position:relative;overflow:hidden;border-radius:32px;color:#fff;padding:22px 24px;display:grid;grid-template-columns:minmax(0,1.4fr) minmax(280px,1fr);gap:18px;align-items:center;
  background:radial-gradient(520px 260px at 96% -10%,rgba(45,212,191,.6),transparent 62%),radial-gradient(460px 280px at 4% 110%,rgba(251,191,36,.45),transparent 60%),radial-gradient(420px 260px at 50% 130%,rgba(236,72,153,.32),transparent 62%),linear-gradient(120deg,#053d38 0%,#0f766e 34%,#1d4ed8 74%,#5b21b6 100%);background-size:150% 150%;animation:hrMesh 20s ease-in-out infinite alternate;box-shadow:0 34px 64px -34px rgba(30,64,175,.7)}
.ld-hd::before{content:"";position:absolute;inset:0;background-image:${typeof PAM_EDU_SVG !== "undefined" ? PAM_EDU_SVG : "none"};background-size:280px 280px;opacity:.08;filter:invert(1);pointer-events:none}
.ld-id{position:relative;display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.ld-lg{width:104px;height:104px;border-radius:50%;background:#fff;padding:5px;flex:none;box-shadow:0 0 0 5px rgba(253,230,138,.7),0 0 0 12px rgba(255,255,255,.12),0 18px 34px -14px rgba(0,0,0,.6);animation:hrFloat 6s ease-in-out infinite}
.ld-lg img{width:100%;height:100%;border-radius:50%;object-fit:contain}
.ld-id h2{margin:0;font-size:clamp(24px,2.6vw,32px);font-weight:900;line-height:1.3;text-shadow:0 5px 20px rgba(0,0,0,.25)}.ld-id h2 span{color:#fde68a}
.ld-id .sl{font-size:15px;font-weight:800;opacity:.9}
.ld-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.ld-tags b{font-size:12.5px;font-weight:900;padding:4px 11px;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22)}
.ld-gl{position:relative;border-radius:26px;padding:16px 18px;background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.08));border:1px solid rgba(255,255,255,.3);backdrop-filter:blur(10px);box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}
.ld-clk{display:flex;align-items:center;gap:12px}.ld-clk .t{font-size:clamp(36px,3.6vw,48px);font-weight:900;line-height:1;font-variant-numeric:tabular-nums}
.ld-clk .d{font-size:14px;font-weight:800;line-height:1.8;opacity:.92}
.ld-st{position:relative;grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.ld-sb{font-family:inherit;cursor:pointer;color:#fff;display:flex;align-items:center;gap:12px;border-radius:22px;padding:12px 14px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);transition:transform .2s,background .2s;text-align:right}
.ld-sb:hover{transform:translateY(-3px);background:rgba(255,255,255,.2)}.ld-sb:focus-visible{outline:3px solid #fde68a}
.ld-sb b{display:block;font-size:26px;font-weight:900;line-height:1.1}.ld-sb small{font-size:13.5px;font-weight:800;opacity:.92}
.ld-eg{flex:none;width:62px;height:48px;border-radius:50%;display:grid;place-items:center;font-size:25px;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.9) 0 9%,rgba(255,255,255,0) 42%),linear-gradient(150deg,var(--b),var(--a));box-shadow:inset 0 -6px 10px rgba(0,0,0,.22),inset 0 4px 8px rgba(255,255,255,.4),0 5px 0 var(--d),0 14px 20px -10px var(--a)}
.ld-eg i{font-style:normal;filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))}
.ld-q{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.ld-qb{font-family:inherit;cursor:pointer;display:flex;align-items:center;gap:13px;padding:12px 14px;border-radius:22px;background:rgba(255,255,255,.95);border:1.5px solid #eef2f7;text-align:right;transition:transform .2s cubic-bezier(.2,1.4,.4,1),box-shadow .2s,border-color .2s;box-shadow:0 14px 26px -24px rgba(15,23,42,.6)}
.ld-qb:hover,.ld-qb:focus-visible{transform:translateY(-4px);border-color:var(--a);box-shadow:0 20px 30px -20px var(--a);outline:none}
.ld-qb b{display:block;font-size:16.5px;font-weight:900;color:#0f172a}.ld-qb small{display:block;font-size:12.5px;font-weight:700;color:#64748b}
.ld-qb .ar{margin-inline-start:auto;color:var(--a);font-weight:900;font-size:18px;transition:transform .2s}.ld-qb:hover .ar{transform:translateX(-4px)}
.ld-k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.ld-kb{font-family:inherit;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 16px;border-radius:24px;text-align:right;background:linear-gradient(160deg,#fff,var(--t));border:1.5px solid #eef2f7;transition:transform .2s;box-shadow:0 16px 30px -26px var(--a)}
.ld-kb:hover{transform:translateY(-3px)}.ld-kb:focus-visible{outline:3px solid #fbbf24}
.ld-kb b{display:block;font-size:30px;font-weight:900;color:var(--a);line-height:1.1}.ld-kb small{font-size:14px;font-weight:900;color:#334155}.ld-kb i.s{display:block;font-style:normal;font-size:12px;font-weight:800;color:#64748b}
.ld-2{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:14px}
.ld-c{background:rgba(255,255,255,.95);border-radius:26px;border:1.5px solid #eef2f7;overflow:hidden;box-shadow:0 20px 38px -32px rgba(15,23,42,.6)}
.ld-ch{display:flex;align-items:center;gap:10px;padding:12px 16px;background:linear-gradient(90deg,var(--t),#fff)}
.ld-ch b{font-size:17px;font-weight:900;color:#0f172a}.ld-ch button{margin-inline-start:auto;font-family:inherit;cursor:pointer;border:none;background:none;color:var(--a);font-weight:900;font-size:13.5px}
.ld-tb{width:100%;border-collapse:separate;border-spacing:0;font-size:14.5px}
.ld-tb th{font-size:13px;font-weight:900;color:#475569;background:#f8fafc;padding:8px;text-align:center}
.ld-tb td{padding:9px 8px;text-align:center;font-weight:800;border-top:1px solid #f1f5f9}.ld-tb td.n{text-align:right;font-weight:900}
.ld-tb tr.tot td{background:linear-gradient(90deg,#fef9c3,#fff);font-weight:900}
.ld-bar{height:9px;border-radius:999px;background:#f1f5f9;overflow:hidden;min-width:70px}.ld-bar i{display:block;height:100%;border-radius:999px}
.ld-li{display:flex;gap:10px;align-items:center;padding:10px 16px;border-top:1px solid #f1f5f9;cursor:pointer;transition:background .15s}.ld-li:hover{background:#f8fafc}
.ld-li b{font-size:14.5px;font-weight:900;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ld-li small{font-size:12px;font-weight:800;color:#64748b}
@media (max-width:1100px){.ld-q{grid-template-columns:repeat(2,minmax(0,1fr))}.ld-k{grid-template-columns:repeat(2,minmax(0,1fr))}.ld-2{grid-template-columns:1fr}}
@media (max-width:760px){.ld-hd{grid-template-columns:1fr;padding:18px}.ld-st{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ld-sb{flex-direction:column;text-align:center;padding:10px 6px;gap:6px}.ld-sb b{font-size:20px}.ld-sb small{font-size:11.5px}.ld-sb .ld-eg{width:48px;height:38px;font-size:19px}.ld-q{grid-template-columns:1fr 1fr;gap:9px}.ld-qb{flex-direction:column;text-align:center;gap:8px}.ld-qb .ar{display:none}.ld-qb small{display:none}}
@media (prefers-reduced-motion:reduce){.ld-hd,.ld-lg{animation:none!important}}
`;

const ldEgg = (a, b) => ({ "--a": a, "--b": b, "--d": hubShade(a, -0.35) });

function LeadGrades({ navigate }) {
  const [S, setS] = useState(null);
  useEffect(() => { (async () => { const dk = maWorkDay(); const [att, ros, meta, late] = await Promise.all([maGet(`${MA_ATT}/${dk}`), maGet(MA_ROSTER), maGet(MA_META), maGet(`${MA_LATE}/${dk}`)]);
    const L = MA_LV.map((x, i) => ({ i, n: x.n, c: x.c, st: 0, ab: 0, lt: 0, cls: 0, rec: 0 }));
    Object.entries(ptObj(ros)).forEach(([ck, r]) => { const lv = +ck[0] - 1; if (L[lv]) { L[lv].st += maArr(r && r.students).filter(s => s && s.name).length; L[lv].cls++; } });
    Object.entries(ptObj(att)).forEach(([ck, r]) => { const lv = +ck[0] - 1; if (L[lv] && r) { L[lv].ab += maArr(r.absent).length; L[lv].rec++; if (!L[lv].st && r.total) L[lv].st += +r.total || 0; } });
    ptVals(late).forEach(x => { const lv = +String(x.ck || "")[0] - 1; if (L[lv]) L[lv].lt++; });
    setS({ dk, L: L.filter(x => x.st || x.ab || x.cls) }); })().catch(() => setS({ dk: "", L: [] })); }, []);
  const T = S ? S.L.reduce((a, x) => ({ st: a.st + x.st, ab: a.ab + x.ab, lt: a.lt + x.lt }), { st: 0, ab: 0, lt: 0 }) : null;
  const pc = (a, b) => b ? Math.round(a / b * 1000) / 10 : 0;
  return <div className="ld-c" style={{ "--a": "#dc2626", "--t": "#fef2f2" }}>
    <div className="ld-ch"><span className="ld-eg" style={{ ...ldEgg("#dc2626", "#fda4af"), width: 46, height: 36, fontSize: 19 }}><i>📊</i></span><b>ملخص الغياب والتأخر حسب الصف</b><span className="ld-chip" style={{ fontSize: 12, padding: "2px 10px" }}>{S && S.dk ? `${maDay(maDate(S.dk))} ${asmHij(maDate(S.dk))}` : "…"}</span><button onClick={() => navigate("attendstats")}>عرض التفاصيل ←</button></div>
    {!S ? <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳</div> : !S.L.length ? <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا توجد بيانات رصد بعد</div> :
      <div style={{ overflowX: "auto" }}><table className="ld-tb"><thead><tr><th style={{ textAlign: "right" }}>الصف</th><th>الطلاب</th><th>الغائبون</th><th>نسبة الغياب</th><th>المتأخرون</th></tr></thead><tbody>
        {S.L.map(x => <tr key={x.i}><td className="n" style={{ color: x.c }}>{x.n}</td><td>{maAr(x.st)}</td><td style={{ color: "#dc2626" }}>{maAr(x.ab)}</td><td><div className="flex items-center gap-2 justify-center"><b style={{ minWidth: 44 }}>{maAr(pc(x.ab, x.st))}٪</b><div className="ld-bar"><i style={{ width: `${Math.min(100, pc(x.ab, x.st) * 5)}%`, background: pc(x.ab, x.st) > 10 ? "#dc2626" : pc(x.ab, x.st) > 5 ? "#f59e0b" : "#16a34a" }} /></div></div></td><td style={{ color: "#ea580c" }}>{maAr(x.lt)}</td></tr>)}
        <tr className="tot"><td className="n">الإجمالي</td><td>{maAr(T.st)}</td><td style={{ color: "#dc2626" }}>{maAr(T.ab)}</td><td><b>{maAr(pc(T.ab, T.st))}٪</b></td><td style={{ color: "#ea580c" }}>{maAr(T.lt)}</td></tr></tbody></table></div>}
  </div>;
}

async function leadLive() {
  const out = { stu: null, tch: null, stars: null };
  let d = maDate(maWorkDay()); for (let i = 0; i < 10; i++) { const k = maKey(d); if (!maOff(k)) { const att = ptObj(await maGet(`${MA_ATT}/${k}`)); const R = Object.values(att).filter(r => r && typeof r === "object"); if (R.length) { const total = R.reduce((a, r) => a + (+r.total || 0), 0), ab = R.reduce((a, r) => a + maArr(r.absent).length, 0); out.stu = { dk: k, total, ab, cls: R.length }; break; } } d.setDate(d.getDate() - 1); }
  const [all, nm, c] = await Promise.all([maGet(HD_NODE), maGet(HD_T), maGet(HD_CFG)]); const A = ptObj(all), N = ptObj(nm), cfg = { ...HD_DEF, ...ptObj(c) };
  const T = Object.keys(A).filter(hk => { const j = ptObj(N[hk]).job || ""; return !j || /معلم/.test(j); }); let last = ""; T.forEach(hk => Object.keys(ptObj(A[hk])).forEach(k => { if (!maOff(k) && k > last) last = k; }));
  if (last) { const L = T.map(hk => ptObj(A[hk])[last] ? { r: ptObj(A[hk])[last], d: hdDay(ptObj(A[hk])[last], cfg) } : null).filter(x => x && x.d && x.d.kind !== "off");
    const onlyNR = L.length > 0 && L.every(x => x.r.st === "لم يسجّل حضوره");
    if (onlyNR) { const since = (() => { const d = maDate(last); d.setDate(d.getDate() - 30); return maKey(d); })(); const known = T.filter(hk => Object.keys(ptObj(A[hk])).some(k => k >= since && k < last && ptObj(A[hk])[k].ph !== "m")).length; const pend = L.length; const n = Math.max(known, pend);
      out.tch = { dk: last, n, mor: true, nr: true, present: n - pend, abs: 0, pend, leave: 0, late: 0, lateMin: 0, perm: 0, early: 0 }; }
    else out.tch = { dk: last, n: L.length, mor: L.some(x => x.r.ph === "m"), present: L.filter(x => (x.d.kind === "work" || x.d.kind === "perm") && x.d.a != null).length, abs: L.filter(x => x.d.kind === "abs").length, pend: L.filter(x => x.d.kind === "pend").length, leave: L.filter(x => x.d.kind === "leave").length, late: L.filter(x => x.d.kind === "work" && x.d.late > 0).length, lateMin: L.filter(x => x.d.kind === "work").reduce((a, x) => a + x.d.late, 0), perm: L.filter(x => x.d.kind === "perm").length, early: L.filter(x => x.d.kind === "work" && x.d.early > 0).length };
    let ws = hdWeekOf(last); let st = hdWeekStars(A, N, cfg, ws); const up = hdWeekDays(ws).filter(k => T.some(hk => ptObj(A[hk])[k] && ptObj(A[hk])[k].ph !== "m")).length;
    if (up < 3) { const p = maDate(ws); p.setDate(p.getDate() - 7); ws = maKey(p); st = hdWeekStars(A, N, cfg, ws); }
    out.stars = { ws, L: st }; }
  return out;
}


// ══════════ 💎 نبض المدرسة — لوحة فاتحة احترافية أعلى لوحة القيادة (يوم • أسبوع • شهر • عام) ══════════
const LP_CSS = `
.lp{position:relative;border-radius:28px;padding:18px 18px 74px;color:#0f2a43;overflow:hidden;isolation:isolate;font-family:inherit;
 background:radial-gradient(60% 50% at 0% 0%,#e0f2fe 0%,transparent 70%),radial-gradient(50% 60% at 100% 100%,#ccfbf1 0%,transparent 70%),linear-gradient(180deg,#f7fbfe 0%,#eef6fb 100%);
 box-shadow:0 28px 60px -40px #0b4d6e,0 0 0 1px #dbe9f2,0 1px 0 #fff inset}
.lp:before{content:"";position:absolute;inset:0;z-index:-1;opacity:.5;background-image:radial-gradient(#cfe3ee 1px,transparent 1.2px);background-size:18px 18px;-webkit-mask-image:linear-gradient(180deg,#000,transparent 55%);mask-image:linear-gradient(180deg,#000,transparent 55%)}
.lp-hd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:14px;align-items:center}
.lp-moe{display:flex;align-items:center;gap:10px}.lp-moe img{height:54px;width:auto}.lp-moe span{border-inline-start:2px solid #cfe0ea;padding-inline-start:10px;font-size:12.5px;font-weight:800;color:#0f4c64;line-height:1.5}
.lp-rib{position:relative;justify-self:center;display:flex;align-items:center;gap:14px;padding:12px 34px 14px;color:#fff;border-radius:22px 70px 22px 70px;
 background:linear-gradient(120deg,#0b3b5c 0%,#0e5a73 45%,#13807f 100%);box-shadow:0 18px 30px -18px #0b3b5c,0 1px 0 #ffffff40 inset;max-width:100%}
.lp-rib:after{content:"";position:absolute;inset:auto 30px -4px 30px;height:4px;border-radius:9px;background:linear-gradient(90deg,transparent,#e9c45a,#f6dd8f,#e9c45a,transparent)}
.lp-rib h1{margin:0;font-size:clamp(20px,2.5vw,32px);font-weight:900;line-height:1.3;letter-spacing:-.2px;text-shadow:0 3px 12px #0006}
.lp-rib i{font-style:normal;font-size:clamp(24px,2.6vw,34px);filter:drop-shadow(0 3px 6px #0005)}
.lp-lg{width:84px;height:84px;border-radius:50%;padding:4px;background:conic-gradient(from 210deg,#f6dd8f,#c9a227,#fff3c4,#b8860b,#f6dd8f);box-shadow:0 12px 24px -12px #0b3b5c}
.lp-lg img{width:100%;height:100%;border-radius:50%;background:#fff;object-fit:contain}
.lp-sky{position:absolute;top:0;right:8%;width:min(420px,40%);height:130px;z-index:-1;opacity:.16;background:url(/brand/skyline.jpg) center bottom/contain no-repeat;mix-blend-mode:multiply;-webkit-mask-image:radial-gradient(ellipse 50% 60% at 50% 60%,#000 35%,transparent 80%);mask-image:radial-gradient(ellipse 50% 60% at 50% 60%,#000 35%,transparent 80%)}
.lp-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px}
.lp-clk{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e1edf4;border-radius:18px;padding:9px 16px;box-shadow:0 12px 24px -22px #0b3b5c}
.lp-clk .ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(135deg,#13807f,#0e5a73);color:#fff;font-size:20px}
.lp-clk b{display:block;font-size:22px;font-weight:900;color:#0b3b5c;font-variant-numeric:tabular-nums}.lp-clk small{font-size:12px;color:#5b7486;font-weight:700}
.lp-per{display:flex;align-items:center;gap:6px;background:#fff;border:1px solid #e1edf4;border-radius:18px;padding:5px;box-shadow:0 12px 24px -22px #0b3b5c}
.lp-per>span{font-size:12.5px;font-weight:900;color:#0f4c64;padding:0 8px}
.lp-per button{border:0;background:transparent;font-family:inherit;font-weight:800;font-size:13.5px;color:#3b5566;padding:8px 14px;border-radius:13px;cursor:pointer;display:flex;gap:6px;align-items:center}
.lp-per button.on{background:linear-gradient(135deg,#13807f,#14a39a);color:#fff;box-shadow:0 8px 16px -10px #13807f}
.lp-gr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:14px}
.lp-g{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;text-align:right;border-radius:22px;padding:14px 14px;cursor:pointer;font-family:inherit;color:#0f2a43;overflow:hidden;
 border:1px solid var(--bd);background:linear-gradient(160deg,#fff 0%,var(--bg) 100%);box-shadow:0 16px 30px -26px #0b3b5c,0 1px 0 #fff inset;transition:transform .25s,box-shadow .25s}
.lp-g:hover{transform:translateY(-3px);box-shadow:0 24px 36px -26px #0b3b5c}
.lp-g:before{content:"";position:absolute;top:-40px;left:-40px;width:110px;height:110px;border-radius:50%;background:var(--c);opacity:.09}
.lp-g .ic{font-size:30px;line-height:1}.lp-g .t{font-size:14.5px;font-weight:900;margin-top:6px}.lp-g .s{font-size:12px;color:#5b7486;font-weight:700;margin-top:3px}
.lp-row{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:12px;margin-top:12px}
.lp-p{border-radius:22px;background:#fff;border:1px solid #e1edf4;box-shadow:0 16px 30px -26px #0b3b5c;overflow:hidden;min-width:0}
.lp-p h4{margin:0;padding:11px 16px;font-size:14.5px;font-weight:900;color:#fff;display:flex;align-items:center;gap:8px;background:linear-gradient(120deg,#0b3b5c,#0e5a73 55%,#13807f)}
.lp-p h4 small{margin-inline-start:auto;color:#d5f1ee;font-weight:700;font-size:12px}
.lp-pb{padding:12px 16px 14px}
.lp-lv{display:grid;gap:12px}
.lp-lr{display:grid;grid-template-columns:96px minmax(0,1fr) 50px;gap:10px;align-items:center;font-size:13.5px;font-weight:900}
.lp-tr{height:12px;border-radius:99px;background:#eaf2f7;overflow:hidden}.lp-tr i{display:block;height:100%;border-radius:99px;margin-inline-start:auto}
.lp-mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px}
.lp-mini button{font-family:inherit;cursor:pointer;color:#0f2a43;border-radius:16px;padding:10px 6px;border:1px solid #e1edf4;background:linear-gradient(170deg,#fff,#f4f9fc);text-align:center;box-shadow:0 10px 20px -18px #0b3b5c}
.lp-mini .i{font-size:20px}.lp-mini small{display:block;font-size:12px;color:#3b5566;font-weight:800;margin-top:2px}.lp-mini b{display:block;font-size:19px;font-weight:900;color:#0b3b5c}
.lp-ft{position:absolute;inset:auto 0 0 0;height:62px;display:grid;place-items:center;color:#fff;background:linear-gradient(120deg,#0b3b5c,#0e5a73 50%,#13807f);border-top:3px solid #e9c45a}
.lp-ft:before{content:"";position:absolute;inset:-26px 0 auto 0;height:28px;background:radial-gradient(60% 100% at 50% 100%,#0e5a73,transparent 70%);opacity:.0}
.lp-ft b{font-size:clamp(17px,1.9vw,24px);font-weight:800;font-style:italic;display:flex;align-items:center;gap:14px}.lp-ft b:before,.lp-ft b:after{content:"";width:min(160px,12vw);height:1.5px;background:linear-gradient(90deg,transparent,#f6dd8f)}.lp-ft b:after{transform:scaleX(-1)}
@media(max-width:1000px){.lp-gr{grid-template-columns:repeat(2,minmax(0,1fr))}.lp-row{grid-template-columns:minmax(0,1fr)}}
@media(max-width:700px){.lp{padding:14px 12px 70px}.lp-hd{grid-template-columns:minmax(0,1fr);justify-items:center;text-align:center}.lp-moe{order:3}.lp-rib{padding:10px 18px 12px;border-radius:18px 40px 18px 40px}.lp-bar{justify-content:center}.lp-per{flex-wrap:wrap;justify-content:center}.lp-per>span{display:none}.lp-per button{padding:7px 10px}.lp-g{grid-template-columns:minmax(0,1fr);text-align:center;justify-items:center}.lp-g .ic{display:none}.lp-g svg{order:-1}.lp-lr{grid-template-columns:56px minmax(0,1fr) 44px}.lp-hm{display:none}}
`;
const lpCol = p => p == null ? "#94a3b8" : p >= 95 ? "#0f9f6e" : p >= 90 ? "#1d8fd8" : p >= 85 ? "#e0a106" : "#e0533f";
function LpRing({ v, c, size = 104, txt }) { const sw = 12, R = (size - sw) / 2, C = 2 * Math.PI * R, p = v == null ? 0 : Math.max(0, Math.min(100, v)); const id = "lpr" + Math.random().toString(36).slice(2, 7);
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block", flex: "none" }}><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c} stopOpacity=".55" /><stop offset="1" stopColor={c} /></linearGradient></defs>
    <circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="#e6eef4" strokeWidth={sw} /><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={`url(#${id})`} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${C * p / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dasharray 1s" }} />
    <text x="50%" y="56%" textAnchor="middle" fill="#0f2a43" fontSize={size * .23} fontWeight="900">{txt != null ? txt : v == null ? "—" : maAr(Math.round(v)) + "٪"}</text></svg>; }
function LpSpark({ pts: D }) {
  if (D.length < 2) return <div style={{ color: "#94a3b8", fontSize: 13, fontWeight: 700, padding: "40px 0", textAlign: "center" }}>يظهر المنحنى بعد يومين من الرصد</div>;
  const W = 440, H = 190, p = 26, lo = Math.max(0, Math.floor(Math.min(...D.map(d => d.v)) - 5)), hi = Math.min(100, Math.ceil(Math.max(...D.map(d => d.v)) + 3)), many = D.length > 10;
  const x = i => W - p - i * (W - 2 * p) / (D.length - 1), y = v => H - 34 - (v - lo) / (hi - lo || 1) * (H - 70);
  const P = D.map((d, i) => [x(i), y(d.v)]); let line = `M${P[0][0]} ${P[0][1]}`; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, d] = P[i], m = (a + c) / 2; line += ` C${m} ${b} ${m} ${d} ${c} ${d}`; }
  return <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }}><defs><linearGradient id="lpa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14a39a" stopOpacity=".28" /><stop offset="1" stopColor="#14a39a" stopOpacity="0" /></linearGradient><linearGradient id="lpl" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#e0a106" /><stop offset=".25" stopColor="#14a39a" /><stop offset="1" stopColor="#1d8fd8" /></linearGradient></defs>
    {P.map((q, i) => !many || i % 2 === 0 ? <line key={"g" + i} x1={q[0]} x2={q[0]} y1={q[1]} y2={H - 30} stroke="#e3edf3" strokeDasharray="3 4" /> : null)}
    <path d={`${line} L ${P[P.length - 1][0]} ${H - 30} L ${P[0][0]} ${H - 30} Z`} fill="url(#lpa)" /><path d={line} fill="none" stroke="url(#lpl)" strokeWidth="3.5" strokeLinecap="round" />
    {P.map((q, i) => <g key={i}><circle cx={q[0]} cy={q[1]} r={i === 0 ? 7 : many ? 3.5 : 5.5} fill="#fff" stroke={i === 0 ? "#e0a106" : lpCol(D[i].v)} strokeWidth={i === 0 ? 4 : 3} />{(!many || i % 3 === 0) && <text x={q[0]} y={q[1] - 12} textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0f2a43">{maAr(Math.round(D[i].v))}٪</text>}{(!many || i % 3 === 0) && <text x={q[0]} y={H - 10} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#3b5566">{D[i].l}</text>}</g>)}
    <line x1={p - 6} x2={W - p + 6} y1={H - 30} y2={H - 30} stroke="#cfdde7" /></svg>;
}
const lpDays = n => { const out = []; let d = maDate(maWorkDay()); for (let i = 0; i < n * 2 + 10 && out.length < n; i++) { const k = maKey(d); d.setDate(d.getDate() - 1); if (!maOff(k)) out.push(k); } return out; };
async function lpDetail(keys) { return (await Promise.all(keys.map(async k => { const [att, late] = await Promise.all([maGet(`${MA_ATT}/${k}`), maGet(`${MA_LATE}/${k}`)]); const R = Object.entries(ptObj(att)).filter(([, r]) => r && typeof r === "object"); if (!R.length) return null;
  const gT = {}, gA = {}; let tot = 0, ab = 0; R.forEach(([ck, r]) => { const lv = String(ck).split("-")[0]; const t = +r.total || 0, a = maArr(r.absent).length; tot += t; ab += a; gT[lv] = (gT[lv] || 0) + t; gA[lv] = (gA[lv] || 0) + a; });
  return { k, tot, ab, late: Object.keys(ptObj(late)).length, gT, gA }; }))).filter(Boolean); }
async function lpIndex(from, to, ros) { const I = ptObj(await maGet(MA_IDX)); const size = {}; Object.entries(ptObj(ros)).forEach(([ck, r]) => { const lv = String(ck).split("-")[0]; size[lv] = (size[lv] || 0) + maArr(r && r.students).length; });
  const keys = Object.keys(I).filter(k => k >= from && k <= to && !maOff(k) && I[k] && +I[k].total).sort().reverse();
  const late = {}; for (let i = 0; i < keys.length; i += 20) await Promise.all(keys.slice(i, i + 20).map(async k => { try { const r = await fetch(`${FIREBASE_URL}/school/${MA_LATE}/${k}.json?shallow=true`); const j = await r.json(); late[k] = j ? Object.keys(j).length : 0; } catch { late[k] = 0; } }));
  const sumSize = Object.values(size).reduce((a, b) => a + b, 0) || 1;
  return keys.map(k => { const x = I[k]; const gA = {}; maArr(x.names).forEach(n => { const lv = String(n.c || "").split("-")[0]; if (lv) gA[lv] = (gA[lv] || 0) + 1; }); const gT = {}; Object.entries(size).forEach(([lv, s]) => { gT[lv] = Math.round(s / sumSize * x.total); }); return { k, tot: +x.total, ab: +x.absent || 0, late: late[k] || 0, gT, gA }; });
}
const LP_PER = [["d", "يوم"], ["w", "أسبوع"], ["m", "شهر"], ["y", "عام"]];
function LeadPulse({ navigate, clock, dayName, hijri, greg, live, unreadMsgs }) {
  const [per, setPer] = useState(() => { try { return localStorage.getItem("lp-per") || "d"; } catch { return "d"; } }); const [C, setC] = useState({}); const [busy, setBusy] = useState(false);
  useEffect(() => { try { localStorage.setItem("lp-per", per); } catch {} if (C[per]) return; let a = true; setBusy(true);
    (async () => { let D;
      if (per === "d" || per === "w") D = C.w || await lpDetail(lpDays(7));
      else { const to = maKey(maDate(maWorkDay())); const t = maDate(to); const fromD = per === "m" ? (() => { const x = maDate(to); x.setDate(x.getDate() - 30); return x; })() : new Date(t.getMonth() >= 7 ? t.getFullYear() : t.getFullYear() - 1, 7, 1); D = await lpIndex(maKey(fromD), to, await maGet(MA_ROSTER)); }
      if (a) setC(o => ({ ...o, [per]: D, ...(per === "d" || per === "w" ? { d: D, w: D } : {}) })); })().catch(() => a && setC(o => ({ ...o, [per]: [] }))).finally(() => a && setBusy(false)); return () => { a = false; }; }, [per]);
  const D = C[per]; const S = D ? (per === "d" ? D.slice(0, 1) : per === "w" ? D.slice(0, 5) : D) : null;
  const agg = L => { if (!L || !L.length) return null; const tot = L.reduce((s, x) => s + x.tot, 0), ab = L.reduce((s, x) => s + x.ab, 0), late = L.reduce((s, x) => s + x.late, 0); const gT = {}, gA = {}; L.forEach(x => { Object.entries(x.gT).forEach(([k, v]) => gT[k] = (gT[k] || 0) + v); Object.entries(x.gA).forEach(([k, v]) => gA[k] = (gA[k] || 0) + v); }); return { n: L.length, tot, ab, late, rate: tot ? (1 - ab / tot) * 100 : null, gT, gA, avgTot: tot / L.length }; };
  const A = agg(S), Wk = agg(C.w ? C.w.slice(0, 5) : null), T0 = C.w && C.w[0], T1 = C.w && C.w[1];
  const prev = per === "d" && T0 && T1 && T0.tot && T1.tot ? (1 - T0.ab / T0.tot) * 100 - (1 - T1.ab / T1.tot) * 100 : null;
  const TC = live && live.tch; const tRate = TC && TC.n ? TC.present / TC.n * 100 : null;
  const best = S && S.length > 1 ? S.reduce((b, x) => x.tot && (1 - x.ab / x.tot) > (1 - b.ab / (b.tot || 1)) ? x : b, S[0]) : null;
  const pl = { d: "اليوم", w: "الأسبوع", m: "آخر ٣٠ يوماً", y: "العام الدراسي" }[per]; const dl = k => `${maDay(maDate(k))} ${asmHij(maDate(k), false)}`;
  const punct = A && A.tot ? 100 - A.late / (A.avgTot * A.n) * 100 : null;
  const cards = [
    ["attendstats", A && A.rate, `حضور الطلاب — ${pl}`, A ? (per === "d" ? `${maAr(A.tot - A.ab)} من ${maAr(A.tot)}${prev != null ? ` • ${prev >= 0 ? "▲" : "▼"} ${maAr(Math.abs(prev).toFixed(1))}` : ""}` : `متوسط ${maAr(A.n)} يوم دوام`) : busy ? "…" : "لم يُرصد بعد", "🎓", "#1d8fd8", "#e8f4fd", "#cfe6f8"],
    ["hdisc", tRate, "حضور المعلمين", TC ? `${maAr(TC.present)} من ${maAr(TC.n)} • ${dl(TC.dk)}` : live ? "لم يُرفع بعد" : "…", "🗓️", "#64748b", "#f1f5f9", "#e2e8f0"],
    per === "d" ? ["attendstats", Wk && Wk.rate, "متوسط حضور الأسبوع", Wk ? `آخر ${maAr(Wk.n)} أيام دوام` : "…", "👥", "#14a39a", "#e6f7f4", "#c8ece6"]
      : ["attendstats", best && best.tot ? (1 - best.ab / best.tot) * 100 : null, "أعلى يوم حضوراً", best ? dl(best.k) : "…", "🏆", "#14a39a", "#e6f7f4", "#c8ece6"],
    ["morninglate", punct, per === "d" ? "التأخر الصباحي اليوم" : `التأخر الصباحي — ${pl}`, A ? `${maAr(A.late)} حالة${per !== "d" && A.n ? ` • ${maAr(Math.round(A.late / A.n))} يومياً` : ""} • انضباط ${maAr(Math.round(punct || 0))}٪` : "…", "⏰", "#e0a106", "#fff8e6", "#f6e3b0", per === "d" && A ? maAr(A.late) : null]];
  const pts = (() => { const L = per === "d" || per === "w" ? (C.w || []).slice(0, 7) : D || []; if (per === "y") { const wk = {}; L.forEach(x => { const d = maDate(x.k); d.setDate(d.getDate() - d.getDay()); const k = maKey(d); const o = wk[k] = wk[k] || { t: 0, a: 0 }; o.t += x.tot; o.a += x.ab; }); return Object.keys(wk).sort().reverse().map(k => ({ v: wk[k].t ? (1 - wk[k].a / wk[k].t) * 100 : 0, l: asmHij(maDate(k), false).split(/[\/\s]/).slice(0, 2).join("/") })); }
    return L.filter(x => x.tot).map(x => ({ v: (1 - x.ab / x.tot) * 100, l: per === "m" ? maAr(+x.k.slice(8)) : maDay(maDate(x.k)).replace(/^ال/, "") })); })();
  const GN = { 1: "الأول", 2: "الثاني", 3: "الثالث" }; const GC = { 1: "linear-gradient(270deg,#0f9f6e,#5fd3a8)", 2: "linear-gradient(270deg,#e0a106,#f6cf5a)", 3: "linear-gradient(270deg,#1d6fd8,#6fb5f2)" };
  const G = A ? ["1", "2", "3"].filter(l => A.gT[l]).map(l => ({ l, r: (1 - (A.gA[l] || 0) / A.gT[l]) * 100 })) : [];
  return <div className="lp" dir="rtl"><style>{LP_CSS}</style><div className="lp-sky" />
    <div className="lp-hd"><div className="lp-lg"><img src={SCHOOL_LOGO} alt="شعار المدرسة" /></div>
      <div className="lp-rib"><h1>{SP.name}</h1><i>🏫</i></div>
      <div className="lp-moe"><span>{SP.region.replace(/^الإدارة/, "الإدارة")}</span><img src={MOE_LOGO} alt="وزارة التعليم" /></div></div>
    <div className="lp-bar"><div className="lp-per"><span>عرض البيانات حسب:</span>{LP_PER.map(([k, l]) => <button key={k} className={per === k ? "on" : ""} onClick={() => setPer(k)}>📅 {l}</button>)}{busy && <span>⏳</span>}</div>
      <div className="lp-clk"><div className="ic">🕰️</div><div><b>{clock}</b><small>{dayName} {hijri} • {greg}</small></div></div></div>
    <div className="lp-gr">{cards.map(([id, v, t, s, ic, c, bg, bd, txt], i) => <button key={i} className="lp-g" style={{ "--c": c, "--bg": bg, "--bd": bd }} onClick={() => navigate(id)}><div style={{ minWidth: 0 }}><div className="ic">{ic}</div><div className="t">{t}</div><div className="s">{s}</div></div><LpRing v={v} c={c} txt={txt} /></button>)}</div>
    <div className="lp-row">
      <div className="lp-p"><h4>📈 حضور الطلاب {per === "y" ? "أسبوعاً بأسبوع" : per === "m" ? "يوماً بيوم" : "خلال آخر أيام الدوام"}<small>{per === "y" ? "العام الدراسي" : per === "m" ? "آخر ٣٠ يوماً" : `آخر ${maAr(Math.min(7, pts.length))} أيام`} • الأحدث يميناً</small></h4><div className="lp-pb">{D ? <LpSpark pts={pts} /> : <div style={{ height: 160 }} />}</div></div>
      <div className="lp-p"><h4>🏫 الحضور حسب الصف<small>{pl}</small></h4><div className="lp-pb"><div className="lp-lv">{G.length ? G.map(x => <div key={x.l} className="lp-lr"><span>{GN[x.l]}<span className="lp-hm"> المتوسط</span></span><div className="lp-tr"><i style={{ width: `${x.r}%`, background: GC[x.l] }} /></div><b style={{ textAlign: "center", color: "#0f2a43" }}>{maAr(Math.round(x.r))}٪</b></div>) : <div style={{ color: "#94a3b8", fontSize: 13, fontWeight: 700 }}>{D ? "لا يوجد رصد" : "…"}</div>}</div>
        <div className="lp-mini"><button onClick={() => navigate("attendstats")}><div className="i">👥</div><small>{per === "d" ? "غائب اليوم" : "متوسط الغياب يومياً"}</small><b>{A ? maAr(per === "d" ? A.ab : Math.round(A.ab / A.n)) : "—"}</b></button><button onClick={() => navigate("morninglate")}><div className="i">⏰</div><small>{per === "d" ? "متأخر صباحاً" : "تأخر خلال الفترة"}</small><b>{A ? maAr(A.late) : "—"}</b></button><button onClick={() => navigate("messages")}><div className="i">✉️</div><small>رسالة جديدة</small><b>{maAr(unreadMsgs || 0)}</b></button></div></div></div>
    </div>
    <div className="lp-ft"><b>معاً .. لبيئة تعليمية متميزة</b></div>
  </div>;
}

function LeadDash({ navigate, clock, dayName, hijri, greg, greet, attendRate, totalStudents, unreadMsgs, tN, tPresent, tAbsent, tLate, recentAnn, upcomingAct }) {
  const [live, setLive] = useState(null);
  useEffect(() => { let a = true; leadLive().then(v => a && setLive(v)).catch(() => a && setLive({})); const t = setInterval(() => leadLive().then(v => a && setLive(v)).catch(() => {}), 180000); return () => { a = false; clearInterval(t); }; }, []);
  const S = live && live.stu, TC = live && live.tch; const dl = k => k ? `${maDay(maDate(k))} ${asmHij(maDate(k), false)}` : "";
  const tRate = TC && TC.n ? Math.round(TC.present / TC.n * 100) : null;
  const Q = [["morningattend", "غياب الطلاب", "📋", "#059669", "#34d399", "رصد غياب الحصة الثانية"], ["attendstats", "إحصائية الغياب", "📊", "#dc2626", "#fb7185", "نسب ومؤشرات يومية"], ["morninglate", "التأخر الصباحي", "🌅", "#ea580c", "#fbbf24", "سجل وتقارير التأخر"],
    ["attendance", "الحضور اليومي", "📅", "#0891b2", "#67e8f9", "حضور المعلمين"], ["announcements", "الإعلانات", "📣", "#db2777", "#f9a8d4", "نشر وتصميم الإعلانات"], ["formative", "التقويم التكويني", "📘", "#2563eb", "#93c5fd", "سجل الدرجات"],
    ["studentclassify", "تصنيف الطلاب", "🏷️", "#7c3aed", "#c4b5fd", "دراسياً وسلوكياً"], ["prolicense", "الرخصة المهنية", "🪪", "#ca8a04", "#fde047", "متابعة الرخص"], ["student-absence", "سجل غياب الطلاب", "🎒", "#9333ea", "#f0abfc", "الأيام والأعذار"]];
  const K = [["attendstats", "إجمالي الطلاب (حسب الرصد)", S ? maAr(S.total) : live ? "—" : "…", S ? `غائب ${maAr(S.ab)} (${maAr(S.total ? Math.round(S.ab / S.total * 1000) / 10 : 0)}٪) • ${dl(S.dk)}` : live ? "لم يُرصد غياب بعد" : "", "👥", "#0369a1", "#7dd3fc", "#e0f2fe"],
    ["hdisc", "حضور المعلمين", TC ? maAr(TC.present) : live ? "—" : "…", TC ? `من ${maAr(TC.n)} • ${maAr(tRate)}٪ • ${TC.mor ? "🌅 صباحاً" : "🏁 نهاية الدوام"} ${dl(TC.dk)}` : live ? "لم يُرفع «حضوري» بعد" : "", "✅", "#059669", "#6ee7b7", "#dcfce7"],
    ["hdisc", TC && TC.mor ? "لم يسجّلوا حضورهم بعد" : "غياب المعلمين", TC ? maAr(TC.mor ? TC.pend : TC.abs) : live ? "—" : "…", TC ? (TC.mor ? "يُحسم الغياب بعد رفع نهاية الدوام" : `مستأذنون ${maAr(TC.perm)}${TC.leave ? ` • إجازة ${maAr(TC.leave)}` : ""}`) : "", "🚫", "#dc2626", "#fda4af", "#fee2e2"],
    ["hdisc", "تأخر المعلمين", TC ? (TC.nr ? "—" : maAr(TC.late)) : live ? "—" : "…", TC ? (TC.nr ? "يحتاج تقرير الحضور الكامل" : `${hdDur(TC.lateMin)}${!TC.mor ? ` • انصراف مبكر ${maAr(TC.early)}` : ""}`) : "", "⏰", "#d97706", "#fde68a", "#fef3c7"]];
  const news = [...(recentAnn || []).map(a => ({ k: "a" + a.id, t: a.title, s: a.date || "", ic: "📣", go: "announcements" })), ...(upcomingAct || []).map(a => ({ k: "v" + a.id, t: a.title, s: a.date || "", ic: "🎉", go: "activities" }))].slice(0, 5);
  return <div className="ld" dir="rtl"><style>{LD_CSS}</style>
    <div className="ld-top"><div style={{ flex: "1 1 260px" }}><h1>لوحة قيادة المدرسة</h1><p>متابعة اليوم الدراسي وإدارة أعمال المدرسة • {greet}</p></div><span className="ld-chip">📆 {dayName}</span><span className="ld-chip">🌙 {hijri}</span><span className="ld-chip" style={{ display: "inline-flex" }}><PamQuoteMini /></span></div>
    <HdUpReminder onGo={() => { try { localStorage.setItem("hd-tab", "up"); } catch {} navigate("hdisc"); }} />
    <RetentionAlert />
    <LeadPulse navigate={navigate} clock={clock} dayName={dayName} hijri={hijri} greg={greg} live={live} unreadMsgs={unreadMsgs} />
    <div className="ld-q">{Q.map(([id, l, ic, a, b, d]) => <button key={id} className="ld-qb" style={ldEgg(a, b)} onClick={() => navigate(id)}><span className="ld-eg" style={ldEgg(a, b)}><i>{ic}</i></span><span style={{ minWidth: 0 }}><b>{l}</b><small>{d}</small></span><span className="ar">←</span></button>)}</div>
    <div className="ld-k">{K.map(([id, l, v, s, ic, a, b, t], i) => <button key={i} className="ld-kb" style={{ ...ldEgg(a, b), "--t": t }} onClick={() => navigate(id)}><span className="ld-eg" style={ldEgg(a, b)}><i>{ic}</i></span><span><small>{l}</small><b>{v}</b><i className="s">{s}</i></span></button>)}</div>
    <div className="ld-2"><LeadGrades navigate={navigate} />
      <div className="ld-c" style={{ "--a": "#db2777", "--t": "#fdf2f8" }}><div className="ld-ch"><span className="ld-eg" style={{ ...ldEgg("#db2777", "#f9a8d4"), width: 46, height: 36, fontSize: 19 }}><i>📣</i></span><b>آخر الإعلانات والأنشطة</b><button onClick={() => navigate("announcements")}>عرض الكل ←</button></div>
        {news.length ? news.map(n => <div key={n.k} className="ld-li" onClick={() => navigate(n.go)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && navigate(n.go)}><span style={{ fontSize: 22 }}>{n.ic}</span><span style={{ minWidth: 0, flex: 1 }}><b style={{ display: "block" }}>{n.t}</b>{n.s && <small>{n.s}</small>}</span><span style={{ color: "#db2777", fontWeight: 900 }}>←</span></div>) : <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا توجد إعلانات حديثة</div>}</div>
    </div>
    {live && live.stars && <div className="ld-c" style={{ "--a": "#b45309", "--t": "#fffbeb" }}><div className="ld-ch"><span className="ld-eg" style={{ ...ldEgg("#d97706", "#fde68a"), width: 46, height: 36, fontSize: 19 }}><i>⭐</i></span><b>المعلمون المميزون في الانضباط</b><span className="ld-chip" style={{ fontSize: 12, padding: "2px 10px" }}>أسبوع {hdWeekLbl(live.stars.ws)}</span><button onClick={() => navigate("hdisc")}>التفاصيل ←</button></div>
      <div style={{ padding: "12px 16px", display: "flex", gap: 8, flexWrap: "wrap" }}>{live.stars.L.length ? live.stars.L.map(x => <span key={x.hk} style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 999, padding: "6px 14px", fontWeight: 900, fontSize: 14.5, background: "linear-gradient(135deg,#fef3c7,#fde68a)", border: "1.5px solid #fbbf24", color: "#78350f", boxShadow: "0 8px 14px -10px #b45309" }}>⭐ {x.n}</span>) : <span style={{ color: "#94a3b8", fontWeight: 800 }}>لا يوجد معلم حقق الانضباط الكامل في هذا الأسبوع</span>}</div>
      <div style={{ padding: "0 16px 12px", fontSize: 12.5, fontWeight: 800, color: "#92400e" }}>حضور كامل دون غياب ولا تأخر ولا انصراف مبكر ولا استئذان طوال أيام الأسبوع</div></div>}
  </div>;
}

function PamQuoteMini() { const [i, setI] = useState(() => Math.floor(Math.random() * PAM_QUOTES.length)); useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % PAM_QUOTES.length), 8000); return () => clearInterval(t); }, []); return <>✨ {PAM_QUOTES[i]}</>; }


const LDR_CSS = `
.ld{display:grid;gap:12px}.ld-hero{border-radius:24px;padding:18px 20px;color:#fff;background:radial-gradient(420px 220px at 90% 0%,rgba(201,162,39,.35),transparent 60%),linear-gradient(135deg,#0b1730,#12305a 55%,#0f766e);display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.ld-hero h2{margin:0;font-size:22px;font-weight:900}.ld-hero p{margin:2px 0 0;font-size:13px;font-weight:700;opacity:.88}
.ld-ring{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--c) calc(var(--p)*1%),rgba(255,255,255,.18) 0);flex:none}.ld-ring>div{width:66px;height:66px;border-radius:50%;background:#0f2346;display:grid;place-items:center;text-align:center;line-height:1.05}.ld-ring b{font-size:22px}.ld-ring small{font-size:10px;font-weight:800;opacity:.8}
.ld-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.ld-kp button{background:#fff;border:1.5px solid #e2e8f0;border-radius:16px;padding:10px 8px;text-align:center;cursor:pointer;font:inherit;border-bottom:4px solid var(--c)}.ld-kp b{display:block;font-size:22px;font-weight:900;color:var(--c)}.ld-kp small{font-weight:800;color:#64748b;font-size:11.5px}
.ld-it{background:#fff;border:1.5px solid #e2e8f0;border-inline-start:6px solid var(--c);border-radius:16px;padding:12px 14px;display:grid;gap:6px}
.ld-it h4{margin:0;font-size:15px;font-weight:900;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.ld-it p{margin:0;font-size:12.5px;font-weight:700;color:#475569;line-height:1.8}
.ld-tag{font-size:11px;font-weight:900;border-radius:999px;padding:2px 9px;background:var(--bg);color:var(--c)}
.ld-chips{display:flex;gap:4px;flex-wrap:wrap}.ld-chips span{font-size:11.5px;font-weight:800;background:#f1f5f9;color:#334155;border-radius:8px;padding:2px 8px}
.ld-acts{display:flex;gap:6px;flex-wrap:wrap}.ld-b{border:1.5px solid #cbd5e1;background:#fff;border-radius:11px;padding:6px 12px;font:inherit;font-weight:900;font-size:12.5px;cursor:pointer;color:#0f172a}.ld-b.pri{background:#12305a;border-color:#12305a;color:#fff}.ld-b:disabled{opacity:.5}
.ld-ok{background:#f0fdf4;border:1.5px solid #bbf7d0;border-radius:16px;padding:12px 14px;font-weight:800;color:#166534;font-size:13px}
`;

const LDR_SEV = { 3: ["عاجل", "#b91c1c", "#fee2e2"], 2: ["مهم", "#c2410c", "#ffedd5"], 1: ["للمتابعة", "#1d4ed8", "#dbeafe"] };

function LeaderBoard({ me, go }) {
  const [X, setX] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [at, setAt] = useState(0);
  const load = async () => { try { setX(await ldLoad()); setAt(Date.now()); } catch (e) { setX({ err: String(e && e.message || e) }); } };
  useEffect(() => { load(); const t = setInterval(load, 180000); return () => clearInterval(t); }, []);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  const run = async (k, fn) => { setBusy(k); try { await fn(); } finally { setBusy(""); } };
  if (!X) return <div className="ma-card p-10 text-center font-bold" style={{ color: "#94a3b8" }}>⏳ جارٍ تجميع ما يحتاج قرارك اليوم…</div>;
  if (X.err) return <div className="ma-card p-6 text-center font-bold" style={{ color: "#b91c1c" }}>تعذّر التحميل — {X.err} <button className="ld-b" onClick={load}>إعادة</button></div>;
  const by = me.name; const can = v => !v || ["principal", "deputy"].includes(me.role) || ptCan(me, v);
  const chips = (L, n = 8) => <div className="ld-chips">{L.slice(0, n).map((x, i) => <span key={i}>{x}</span>)}{L.length > n && <span>+{maAr(L.length - n)}</span>}</div>;
  const push = async (names, title, body, url) => { const r = await pushSend({ to: { names }, title, body, url, by, urgent: 1 }); toast(r && r.sent ? `🔔 وصل إلى ${maAr(r.sent)} جهاز` : "🔔 أُرسل — من لم يفعّل الإشعارات لن يصله"); };
  const I = [];
  if (X.rem && X.rmt && X.rmt.miss.length) I.push({ sev: 3, ic: "🏠", t: `${maAr(X.rmt.miss.length)} حصة عن بعد بدأت ولم يُحضَّر طلابها`, d: `حُضّرت ${maAr(X.rmt.done)} من ${maAr(X.rmt.tot)} حصة اليوم`, L: [...new Set(X.rmt.miss.map(l => l.tn).filter(Boolean))],
    acts: [{ l: "🔔 تذكير المعلمين", k: "rmt", fn: () => push([...new Set(X.rmt.miss.map(l => l.tn).filter(Boolean))], "📋 لم تُحضّر طلاب حصتك", "افتح بوابة المعلم وحضّر الحصة", "/#teacher") }, { l: "فتح المتابعة", v: "rmtadm" }] });
  if (X.faris.length) I.push({ sev: 3, ic: "🚫", t: `${maAr(X.faris.length)} غياب لم يُدخل في «فارس»`, d: "يبقى التنبيه حتى تؤشّر على كل غياب بعد إدخاله", L: X.faris.map(x => `${x.n} — ${maDay(maDate(x.dk))} ${asmHij(maDate(x.dk))}`),
    acts: [{ l: "✅ أُدخلت كلها في فارس", k: "far", fn: async () => { if (!window.confirm(`تأكيد إدخال ${maAr(X.faris.length)} غياب في فارس؟`)) return; for (const x of X.faris) await hdFarisMark(x, by); toast("✅ سُجّل الإدخال في فارس"); await load(); } }, { l: "فتح الغياب وفارس", v: "hdadmin", tab: "abs" }] });
  if (X.consec.length) I.push({ sev: 3, ic: "👨‍🎓", t: `${maAr(X.consec.length)} طالباً غابوا ٣ أيام متتالية`, d: `آخر ثلاثة أيام دراسة: ${X.last3.map(k => maDay(maDate(k))).join("، ")}`, L: X.consec.map(s => `${s.n} (${maClassName(s.ck)})`), acts: [{ l: "الإنذار المبكر ورسائل أولياء الأمور", v: "absalert" }] });
  if (X.circ.length) { const all = [...new Set(X.circ.flatMap(c => c.names))]; I.push({ sev: 2, ic: "📨", t: `${maAr(all.length)} لم يطّلعوا على تعاميم هذا الأسبوع`, d: X.circ.map(c => `«${c.c.title}»: ${maAr(c.pend.length)}`).join(" • "), L: all,
    acts: [{ l: "🔔 تنبيههم", k: "cd", fn: () => push(all, "📨 تعميم بانتظار اطلاعك", "افتح «تعاميمي» للاطلاع والتوقيع", "/#teacher:circd") }, { l: "فتح التعاميم", v: "circdadm" }] }); }
  if (X.lateRep.length) I.push({ sev: 2, ic: "⏰", t: `${maAr(X.lateRep.length)} معلمين تكرر تأخرهم ٣ مرات فأكثر هذا الأسبوع`, d: "مرشّحون للتوجيه أو نموذج المساءلة", L: X.lateRep.map(w => `${w.n}: ${maAr(w.c)} مرات • ${maAr(w.m)} د`), acts: [{ l: "سجل الانضباط", v: "hdadmin" }] });
  if (X.atLateL.length) I.push({ sev: 2, ic: "📌", t: `${maAr(X.atLateL.length)} مهام إدارية متأخرة اليوم`, d: `أُنجز ${maAr(X.atDone)} من ${maAr(X.atTot)} مهمة`, L: X.atLateL.map(x => `${x.p}: ${x.t}`), acts: [{ l: "فتح المهام", v: "admtasks" }, { l: "🔔 تذكيرهم", k: "at", fn: () => push([...new Set(X.atLateL.map(x => x.p))], "📌 مهام متأخرة", "لديك مهام اليوم لم تُنجز — افتح «مهامي اليومية»", "/#staff:mytasks") }] });
  if (X.inb.length) I.push({ sev: 2, ic: "📝", t: `${maAr(X.inb.length)} عذر وملاحظة من أولياء الأمور بانتظار الرد`, L: X.inb.slice(0, 20).map(x => `${x.k === "exc" ? "عذر" : "ملاحظة"}: ${x.sname || ""}`), acts: [{ l: "فتح الوارد", v: "inbox" }] });
  if (X.work && !X.rem && X.ixToday.classes != null && X.ixToday.classes < X.allCls && new Date().getHours() >= 9) I.push({ sev: 2, ic: "📋", t: `${maAr(X.allCls - X.ixToday.classes)} فصلاً لم يُرصد غيابها اليوم`, d: `رصد ${maAr(X.ixToday.classes)} من ${maAr(X.allCls)}`, acts: [{ l: "إحصائية الغياب", v: "stats" }] });
  if (X.notes.length) I.push({ sev: 1, ic: "📡", t: `${maAr(X.notes.length)} ملاحظة على المعلمين في الحصص اليوم`, d: `تأخر ${maAr(X.notes.filter(n => n.st === "late").length)} • غياب ${maAr(X.notes.filter(n => n.st === "absent").length)} • خروج مبكر ${maAr(X.notes.filter(n => n.st === "early").length)}`, acts: [{ l: "حصر ملاحظات الحصص", v: "pnotes" }] });
  if (X.hfxW.length) I.push({ sev: 1, ic: "📄", t: `${maAr(X.hfxW.length)} نموذج مُرسل لم يرد عليه المعلم منذ يومين`, L: X.hfxW.map(c => c.n || "—"), acts: [] });
  if (X.visits.length && !X.rem) I.push({ sev: 1, ic: "🎯", t: `${maAr(X.visits.length)} زيارة صفية مجدولة اليوم`, L: X.visits.map(v => `${v.t}${v.p ? " • الحصة " + v.p : ""}`), acts: [{ l: "الزيارات الصفية", v: "cvadm" }] });
  I.sort((a, b) => b.sev - a.sev);
  const urgent = I.filter(x => x.sev === 3).length; const score = Math.max(0, 100 - I.reduce((s, x) => s + (x.sev === 3 ? 20 : x.sev === 2 ? 8 : 2), 0));
  const first = String(me.name || "").split(" ")[0]; const h = new Date().getHours();
  const K = [
    ["#b91c1c", X.rem ? (X.rmt ? `${maAr(X.rmt.done)}/${maAr(X.rmt.tot)}` : "—") : maAr(maArr(X.ixToday.names).length || X.ixToday.absent || 0), X.rem ? "حصص عن بعد حُضّرت" : "طالب غائب اليوم", X.rem ? "rmtadm" : "stats"],
    ["#7c2d12", X.tday.up ? maAr(X.tday.abs.length) : "—", X.tday.up ? "معلم غائب اليوم" : "لم يُرفع حضوري اليوم", "hdadmin"],
    ["#c2410c", X.tday.up ? maAr(X.tday.late.length) : "—", "معلم متأخر اليوم", "hdadmin"],
    ["#4338ca", maAr(X.notes.length), "ملاحظة حصص اليوم", "pnotes"],
    ["#0f766e", X.atTot ? `${maAr(X.atDone)}/${maAr(X.atTot)}` : "—", "مهام الإداريين اليوم", "admtasks"]];
  return <div className="ld ma" dir="rtl"><style>{LDR_CSS}</style>
    <div className="ld-hero"><div className="ld-ring" style={{ "--p": score, "--c": score >= 80 ? "#4ade80" : score >= 55 ? "#facc15" : "#f87171" }}><div><b>{maAr(score)}</b><small>جاهزية اليوم</small></div></div>
      <div style={{ flex: 1, minWidth: 220 }}><h2>{h < 12 ? "صباح الخير" : "مساء الخير"} أ. {first} 🧭</h2><p>{maDay(new Date())} {asmHij(new Date())}{X.rem ? " • 🏠 دوام عن بعد" : !X.work ? " • لا دوام اليوم" : ""}</p>
        <p style={{ marginTop: 6, fontSize: 14, opacity: 1 }}>{I.length ? `لديك ${maAr(I.length)} بنود تحتاج قرارك${urgent ? ` — منها ${maAr(urgent)} عاجلة` : ""}` : "✨ لا شيء ينتظر قرارك الآن — كل الأقسام منضبطة"}</p></div>
      <button className="ld-b" style={{ background: "rgba(255,255,255,.12)", color: "#fff", borderColor: "rgba(255,255,255,.35)" }} onClick={load}>↻ تحديث {at ? new Date(at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" }) : ""}</button></div>
    <div className="ld-kp">{K.map(([c, v, l, view], i) => <button key={i} style={{ "--c": c }} onClick={() => can(view) && go(view)}><b>{v}</b><small>{l}</small></button>)}</div>
    {X.tday.up && (X.tday.abs.length > 0 || X.tday.late.length > 0) && <div className="ld-it" style={{ "--c": "#64748b" }}><h4>👤 المعلمون اليوم من «حضوري»</h4>{X.tday.abs.length > 0 && <div><b style={{ fontSize: 12.5, color: "#b91c1c" }}>غائب: </b>{chips(X.tday.abs, 12)}</div>}{X.tday.late.length > 0 && <div><b style={{ fontSize: 12.5, color: "#c2410c" }}>متأخر: </b>{chips(X.tday.late, 12)}</div>}</div>}
    {!I.length && <div className="ld-ok">✅ لا توجد بنود معلّقة. ستظهر هنا تلقائياً: غياب لم يُدخل في فارس، طلاب غابوا ٣ أيام، تعاميم لم يُطّلع عليها، مهام متأخرة، أعذار أولياء الأمور، وتكرار تأخر المعلمين.</div>}
    {I.map((x, i) => { const S = LDR_SEV[x.sev]; return <div key={i} className="ld-it" style={{ "--c": S[1] }}>
      <h4><span>{x.ic}</span><span style={{ flex: 1 }}>{x.t}</span><span className="ld-tag" style={{ "--c": S[1], "--bg": S[2] }}>{S[0]}</span></h4>
      {x.d && <p>{x.d}</p>}{x.L && x.L.length > 0 && chips(x.L)}
      {x.acts.length > 0 && <div className="ld-acts">{x.acts.filter(a => a.fn || can(a.v)).map((a, j) => <button key={j} className={`ld-b ${j === 0 ? "pri" : ""}`} disabled={!!busy} onClick={() => a.fn ? run(a.k, a.fn) : (a.tab && (() => { try { localStorage.setItem("hd-tab", a.tab); } catch {} })(), go(a.v))}>{busy && busy === a.k ? "⏳" : a.l}</button>)}</div>}
    </div>; })}
    <div style={{ fontSize: 11.5, fontWeight: 800, color: "#94a3b8", textAlign: "center" }}>تتحدث اللوحة كل ٣ دقائق • ويصلك كل خميس ملخص الأسبوع على جوالك إن فعّلت إشعارات الجوال</div>
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div>;
}


function LessonPrepPage() {
  const CLAUDE_API_KEY = import.meta.env.VITE_CLAUDE_API_KEY || "";
  const [lessonTitle,   setLessonTitle]   = useState("");
  const [subject,       setSubject]       = useState("");
  const [grade,         setGrade]         = useState("");
  const [pastedText,    setPastedText]    = useState("");
  const [pastedImage,   setPastedImage]   = useState(null);
  const [loading,       setLoading]       = useState(false);
  const [result,        setResult]        = useState(null);
  const [error,         setError]         = useState("");
  const [activeSection, setActiveSection] = useState("all");

  const SUBJECTS = ["القرآن الكريم","التربية الإسلامية","اللغة العربية","الرياضيات","العلوم","الاجتماعيات","اللغة الإنجليزية","التقنية","الفنون","التربية البدنية"];
  const GRADES   = ["الأول المتوسط","الثاني المتوسط","الثالث المتوسط","الأول الثانوي","الثاني الثانوي","الثالث الثانوي"];

  // معالجة لصق الصور
  const handlePaste = (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith("image/")) {
        const file = items[i].getAsFile();
        const reader = new FileReader();
        reader.onload = ev => setPastedImage(ev.target.result);
        reader.readAsDataURL(file);
        e.preventDefault();
        break;
      }
    }
  };

  const generate = async () => {
    if (!lessonTitle.trim() && !pastedText.trim() && !pastedImage) {
      setError("أدخل عنوان الدرس أو النص أو الصورة"); return;
    }
    if (!subject || !grade) { setError("اختر المادة والمرحلة الدراسية"); return; }

    setLoading(true); setError(""); setResult(null);

    const imageMsg = pastedImage ? [
      { type: "image", source: { type: "base64", media_type: "image/jpeg", data: pastedImage.split(",")[1] } },
      { type: "text", text: "هذه صورة من الكتاب المدرسي. استخرج محتوى الدرس منها وأضفها لتحليلك." }
    ] : [];

    const titlePart  = lessonTitle ? ("عنوان الدرس: " + lessonTitle + "\n") : "";
    const textPart   = pastedText  ? ("محتوى الدرس:\n" + pastedText + "\n") : "";
    const jsonSchema = '{"title":"...","duration":"...","objectives":[{"level":"معرفة","text":"..."},{"level":"فهم","text":"..."},{"level":"تطبيق","text":"..."},{"level":"تحليل","text":"..."},{"level":"تقييم","text":"..."},{"level":"إبداع","text":"..."}],"higherThinking":[{"skill":"التفكير الناقد","activity":"..."},{"skill":"حل المشكلات","activity":"..."},{"skill":"الإبداع والابتكار","activity":"..."},{"skill":"التعاون","activity":"..."}],"strategy":{"name":"...","why":"...","steps":["...","...","...","..."]},"lessonPlan":[{"phase":"التهيئة","duration":"5 دقائق","activity":"...","method":"..."},{"phase":"العرض والشرح","duration":"20 دقيقة","activity":"...","method":"..."},{"phase":"التطبيق","duration":"15 دقيقة","activity":"...","method":"..."},{"phase":"التقويم","duration":"5 دقائق","activity":"...","method":"..."},{"phase":"الختام","duration":"5 دقائق","activity":"...","method":"..."}],"resources":["...","..."],"assessment":"...","tips":["...","..."]}';
    const prompt = "أنت خبير تربوي متخصص في المناهج السعودية. حضّر درساً احترافياً كاملاً بناءً على المعلومات التالية:\n" +
      "المادة: " + subject + "\n" +
      "المرحلة: " + grade + "\n" +
      titlePart + textPart +
      "\nأرجع النتيجة بتنسيق JSON فقط بهذا الشكل بالضبط، لا تضف أي نص خارج الـ JSON:\n" + jsonSchema;

    try {
      const msgs = [
        ...(imageMsg.length > 0 ? [{ role:"user", content: imageMsg }] : []),
        { role:"user", content: prompt }
      ];

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": CLAUDE_API_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model: "claude-sonnet-5-5",
          max_tokens: 4000,
          messages: pastedImage
            ? [{ role:"user", content: [
                { type:"image", source:{ type:"base64", media_type: (pastedImage.split(";")[0].split(":")[1] || "image/png"), data: pastedImage.split(",")[1] }},
                { type:"text", text: prompt }
              ]}]
            : [{ role:"user", content: prompt }]
        })
      });

      const data = await res.json();
      if (data.error) {
        setError("خطأ من Claude: " + (data.error.message || JSON.stringify(data.error)));
        setLoading(false); return;
      }
      const rawText = data?.content?.[0]?.text || "";
      if (!rawText) { setError("لم يرجع Claude أي نص — تحقق من المفتاح والرصيد"); setLoading(false); return; }
      let cleanJson = rawText.trim();
      const jMatch = cleanJson.match(/\{[\s\S]*\}/);
      if (jMatch) cleanJson = jMatch[0];
      else cleanJson = cleanJson.replace(/```json|```/g,"").trim();
      try {
        const parsed = JSON.parse(cleanJson);
        setResult(parsed);
      } catch(parseErr) {
        setError("خطأ في قراءة رد Claude — جرب مرة أخرى. تفاصيل: " + parseErr.message);
      }
    } catch(e) {
      setError("خطأ في الاتصال: " + e.message);
    }
    setLoading(false);
  };

  const levelColors = {
    "معرفة": {bg:"#dbeafe",col:"#1e40af"},
    "فهم":   {bg:"#e0e7ff",col:"#3730a3"},
    "تطبيق":{bg:"#d1fae5",col:"#065f46"},
    "تحليل":{bg:"#fef3c7",col:"#92400e"},
    "تقييم":{bg:"#fce7f3",col:"#9d174d"},
    "إبداع":{bg:"#ede9fe",col:"#4c1d95"},
  };
  const phaseColors = ["#0d9488","#2563eb","#7c3aed","#f59e0b","#ef4444"];

  const sections = [
    {id:"all",      label:"الكل",           icon:"📋"},
    {id:"obj",      label:"الأهداف",         icon:"🎯"},
    {id:"think",    label:"مهارات التفكير",  icon:"🧠"},
    {id:"strategy", label:"الاستراتيجية",    icon:"💡"},
    {id:"plan",     label:"خطة الحصة",       icon:"📅"},
    {id:"tips",     label:"نصائح",           icon:"⭐"},
  ];

  return (
    <div className="w-full">
      {/* رأس الصفحة */}
      <div className="rounded-b-2xl p-6 text-white shadow-xl relative overflow-hidden mb-4"
        style={{background:"linear-gradient(135deg,#0f172a 0%,#1e3a5f 40%,#7c3aed 100%)"}}>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(120deg,transparent 40%,rgba(255,255,255,.07) 60%,transparent 80%)"}} />
        <div className="relative flex items-center gap-4">
          <div style={{width:56,height:56,borderRadius:18,background:"rgba(255,255,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28}}>📚</div>
          <div>
            <h2 className="text-2xl font-black">تحضير الدرس الذكي</h2>
            <p className="opacity-75 text-sm mt-0.5">أدخل عنوان الدرس أو انسخ محتواه — الذكاء الاصطناعي يحضّر لك درساً احترافياً كاملاً</p>
          </div>
        </div>
      </div>

      <div className="px-2 space-y-4">
        {/* نموذج الإدخال */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
          <h3 className="font-black text-gray-800 text-sm">بيانات الدرس</h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">المادة الدراسية</label>
              <select value={subject} onChange={e=>setSubject(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm font-bold"
                style={{fontFamily:"inherit"}}>
                <option value="">اختر المادة</option>
                {SUBJECTS.map(s=><option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">المرحلة الدراسية</label>
              <select value={grade} onChange={e=>setGrade(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm font-bold"
                style={{fontFamily:"inherit"}}>
                <option value="">اختر المرحلة</option>
                {GRADES.map(g=><option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-500 block mb-1">عنوان الدرس (اختياري إن أضفت نصاً)</label>
            <input value={lessonTitle} onChange={e=>setLessonTitle(e.target.value)}
              placeholder="مثال: الكسور العشرية، درس التضاد، الخلية وأجزاؤها..."
              className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm"
              style={{fontFamily:"inherit"}} />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-500 block mb-1">
              محتوى الدرس — انسخ من الكتاب أو اكتب ما تريد
            </label>
            <textarea
              value={pastedText}
              onChange={e=>setPastedText(e.target.value)}
              onPaste={handlePaste}
              rows={5}
              placeholder={"الصق نص الدرس من الكتاب هنا...\nأو اضغط Ctrl+V للصق صورة من الكتاب مباشرة"}
              className="w-full px-3 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm resize-none"
              style={{fontFamily:"inherit"}} />
          </div>

          {/* صورة ملصوقة */}
          {pastedImage && (
            <div className="relative rounded-xl overflow-hidden border-2 border-purple-200">
              <img src={pastedImage} alt="صورة الدرس" className="w-full max-h-64 object-contain bg-gray-50" />
              <button onClick={()=>setPastedImage(null)}
                className="absolute top-2 left-2 bg-red-500 text-white text-xs font-black px-3 py-1.5 rounded-lg">
                🗑 حذف الصورة
              </button>
              <div className="absolute top-2 right-2 bg-purple-600 text-white text-xs font-black px-3 py-1 rounded-lg">
                📷 صورة من الكتاب
              </div>
            </div>
          )}

          {error && <div className="bg-red-50 text-red-600 text-xs font-bold p-3 rounded-xl border border-red-100">{error}</div>}

          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-2xl text-white font-black text-base shadow-xl disabled:opacity-60 relative overflow-hidden"
            style={{background:"linear-gradient(135deg,#1e3a5f,#7c3aed)"}}>
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <span className="animate-spin text-xl">⚙️</span>
                جاري تحضير الدرس... قد يستغرق 15-30 ثانية
              </span>
            ) : "🚀 حضّر الدرس بالذكاء الاصطناعي"}
          </button>
        </div>

        {/* النتائج */}
        {result && (
          <div className="space-y-4">
            {/* شريط التنقل بين الأقسام */}
            <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 flex gap-1.5 overflow-x-auto">
              {sections.map(s=>(
                <button key={s.id} onClick={()=>setActiveSection(s.id)}
                  className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black transition-all"
                  style={{background:activeSection===s.id?"linear-gradient(135deg,#1e3a5f,#7c3aed)":"#f8fafc",
                    color:activeSection===s.id?"#fff":"#374151"}}>
                  <span>{s.icon}</span><span>{s.label}</span>
                </button>
              ))}
            </div>

            {/* معلومات عامة */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📚</span>
                <div>
                  <div className="text-xs text-gray-400">الدرس</div>
                  <div className="font-black text-gray-800">{result.title}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⏱</span>
                <div>
                  <div className="text-xs text-gray-400">المدة</div>
                  <div className="font-black text-gray-800">{result.duration}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">📖</span>
                <div>
                  <div className="text-xs text-gray-400">المادة</div>
                  <div className="font-black text-gray-800">{subject} — {grade}</div>
                </div>
              </div>
            </div>

            {/* الأهداف — بلوم */}
            {(activeSection==="all"||activeSection==="obj") && (
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-xl">🎯</span> أهداف الدرس — تصنيف بلوم
                </h3>
                <div className="space-y-2">
                  {result.objectives?.map((obj,i)=>{
                    const c = levelColors[obj.level] || {bg:"#f3f4f6",col:"#374151"};
                    return (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl"
                        style={{background:c.bg}}>
                        <span className="text-xs font-black px-2.5 py-1 rounded-lg flex-shrink-0 text-white"
                          style={{background:c.col}}>{obj.level}</span>
                        <span className="text-sm font-medium text-gray-800">{obj.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* مهارات التفكير العليا */}
            {(activeSection==="all"||activeSection==="think") && (
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-xl">🧠</span> مهارات التفكير العليا
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {result.higherThinking?.map((ht,i)=>(
                    <div key={i} className="p-4 rounded-2xl border border-purple-100 bg-purple-50">
                      <div className="font-black text-purple-800 text-sm mb-1">{ht.skill}</div>
                      <div className="text-xs text-gray-600 leading-relaxed">{ht.activity}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* الاستراتيجية */}
            {(activeSection==="all"||activeSection==="strategy") && result.strategy && (
              <div className="rounded-2xl p-5 shadow-sm text-white overflow-hidden relative"
                style={{background:"linear-gradient(135deg,#0d9488,#0891b2)"}}>
                <div style={{position:"absolute",inset:0,background:"linear-gradient(120deg,transparent 40%,rgba(255,255,255,.08) 60%,transparent 80%)"}} />
                <div className="relative">
                  <h3 className="font-black mb-1 flex items-center gap-2 text-lg">
                    <span>💡</span> الاستراتيجية: {result.strategy.name}
                  </h3>
                  <p className="opacity-80 text-sm mb-4">{result.strategy.why}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {result.strategy.steps?.map((step,i)=>(
                      <div key={i} className="flex items-start gap-2 bg-white bg-opacity-15 rounded-xl p-3">
                        <span className="w-6 h-6 rounded-full bg-white bg-opacity-25 flex items-center justify-center text-xs font-black flex-shrink-0">{i+1}</span>
                        <span className="text-xs leading-relaxed">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* خطة الحصة */}
            {(activeSection==="all"||activeSection==="plan") && (
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-xl">📅</span> خطة سير الحصة
                </h3>
                <div className="space-y-3">
                  {result.lessonPlan?.map((phase,i)=>(
                    <div key={i} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                          style={{background:phaseColors[i]||"#64748b"}}>
                          {i+1}
                        </div>
                        {i < (result.lessonPlan.length-1) && <div className="w-0.5 flex-1 bg-gray-200 my-1" />}
                      </div>
                      <div className="flex-1 pb-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-black text-sm text-gray-800">{phase.phase}</span>
                          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{phase.duration}</span>
                          {phase.method && <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-bold">{phase.method}</span>}
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{phase.activity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* المصادر والتقييم والنصائح */}
            {(activeSection==="all"||activeSection==="tips") && (
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <h3 className="font-black text-gray-800 mb-3 text-sm flex items-center gap-1">📊 التقييم</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{result.assessment}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <h3 className="font-black text-gray-800 mb-3 text-sm flex items-center gap-1">📚 المصادر</h3>
                  <ul className="space-y-1">
                    {result.resources?.map((r,i)=>(
                      <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                        <span className="text-teal-500 font-black mt-0.5">•</span>{r}
                      </li>
                    ))}
                  </ul>
                </div>
                {result.tips?.length > 0 && (
                  <div className="col-span-2 rounded-2xl p-4 border border-amber-100" style={{background:"#fffbeb"}}>
                    <h3 className="font-black text-amber-800 mb-3 text-sm flex items-center gap-1">⭐ نصائح للمعلم</h3>
                    <div className="space-y-2">
                      {result.tips.map((tip,i)=>(
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-amber-500 font-black">✦</span>
                          <span className="text-sm text-amber-900">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* زر الطباعة */}
            <button onClick={()=>{
              const w=window.open("","_blank","width=900,height=700");
              w.document.write(`<!DOCTYPE html><html dir="rtl"><head><meta charset="UTF-8">
                <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
                <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Cairo',sans-serif;padding:20px;color:#1a1a1a}
                h1{font-size:20px;font-weight:900;color:#1e3a5f;margin-bottom:16px}
                .sec{margin-bottom:20px}.sec-title{font-size:14px;font-weight:900;color:#7c3aed;margin-bottom:8px;border-right:4px solid #7c3aed;padding-right:8px}
                .obj{display:flex;align-items:center;gap:8px;margin-bottom:6px;padding:6px 10px;border-radius:8px}
                .badge{font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px;color:#fff;white-space:nowrap}
                .phase{display:flex;gap:12px;margin-bottom:12px}.phase-num{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:13px;flex-shrink:0}
                .tip{display:flex;gap:8px;margin-bottom:6px}@media print{@page{margin:15mm}}</style>
              </head><body>
              <h1>📚 تحضير درس: ${result.title}</h1>
              <p style="color:#666;font-size:12px;margin-bottom:20px">${subject} — ${grade} — ${result.duration}</p>
              <div class="sec"><div class="sec-title">🎯 أهداف الدرس</div>
                ${result.objectives?.map(o=>`<div class="obj" style="background:${levelColors[o.level]?.bg||"#f3f4f6"}"><span class="badge" style="background:${levelColors[o.level]?.col||"#64748b"}">${o.level}</span><span style="font-size:12px">${o.text}</span></div>`).join("")}
              </div>
              <div class="sec"><div class="sec-title">🧠 مهارات التفكير العليا</div>
                ${result.higherThinking?.map(h=>`<div class="obj" style="background:#f5f3ff"><b style="color:#7c3aed;font-size:12px">${h.skill}:</b> <span style="font-size:11px">${h.activity}</span></div>`).join("")}
              </div>
              <div class="sec"><div class="sec-title">💡 الاستراتيجية: ${result.strategy?.name}</div>
                <p style="font-size:12px;color:#555;margin-bottom:8px">${result.strategy?.why}</p>
                ${result.strategy?.steps?.map((s,i)=>`<div class="obj" style="background:#f0fdfa"><span class="badge" style="background:#0d9488">${i+1}</span><span style="font-size:11px">${s}</span></div>`).join("")}
              </div>
              <div class="sec"><div class="sec-title">📅 خطة الحصة</div>
                ${result.lessonPlan?.map((p,i)=>`<div class="phase"><div class="phase-num" style="background:${phaseColors[i]||"#64748b"}">${i+1}</div><div><b style="font-size:12px">${p.phase}</b> <span style="font-size:10px;color:#999">(${p.duration})</span><br><span style="font-size:11px;color:#555">${p.activity}</span></div></div>`).join("")}
              </div>
              <div class="sec"><div class="sec-title">⭐ نصائح للمعلم</div>
                ${result.tips?.map(t=>`<div class="tip"><span style="color:#f59e0b">✦</span><span style="font-size:12px">${t}</span></div>`).join("")}
              </div>
              <script>window.onload=()=>window.print()</script></body></html>`);
              w.document.close();
            }}
              className="w-full py-3 rounded-2xl font-black text-sm text-white shadow-lg"
              style={{background:"linear-gradient(135deg,#0f172a,#1e3a5f)"}}>
              🖨️ طباعة تحضير الدرس
            </button>
          </div>
        )}
      </div>
    </div>
  );
}


function LessonRecommendPage({ classList }) {
  const [selClass,   setSelClass]   = useState("");
  const [selStudent, setSelStudent] = useState("");
  const [plans,      setPlans]      = useState({});
  const [showForm,   setShowForm]   = useState(false);
  const [saving,     setSaving]     = useState(false);
  const [editId,     setEditId]     = useState(null);
  const [form,       setForm]       = useState({
    subject:"", type:"pages", detail:"", link:"", days:[], dateDay:"", dateMonth:"", dateYear:"1448", notes:"", status:"جديدة"
  });

  const SUBJECTS = ["القرآن الكريم","التربية الإسلامية","اللغة العربية","الرياضيات","العلوم","الاجتماعيات","اللغة الإنجليزية","التقنية","الفنون","التربية البدنية","أخرى"];
  const DAYS_W   = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
  const H_MONTHS = ["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الثانية","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
  const STATUS_OPTIONS = [
    { val:"جديدة",       col:"#6366f1", bg:"#eef2ff", icon:"🆕" },
    { val:"قيد التنفيذ", col:"#f59e0b", bg:"#fffbeb", icon:"⏳" },
    { val:"تحسّن",        col:"#10b981", bg:"#ecfdf5", icon:"📈" },
    { val:"لم يتحسّن",   col:"#ef4444", bg:"#fef2f2", icon:"📉" },
    { val:"مكتملة",      col:"#0d9488", bg:"#f0fdfa", icon:"✅" },
  ];
  const typeLabels = { pages:"📄 صفحات محددة", video:"▶️ رابط فيديو", pdf:"📎 رابط PDF", mixed:"🔀 مختلط" };

  useEffect(() => {
    DB.get("school-remedial-plans", {}).then(d => setPlans(d&&typeof d==="object"?d:{}));
  }, []);

  const savePlans = async (updated) => { setPlans(updated); await DB.set("school-remedial-plans", updated); };

  const cls = classList.find(c => c.id === selClass);
  const students = cls ? cls.students.filter(s => s.name) : [];
  const sk = selClass + "_" + selStudent;
  const studentPlans = plans[sk] || [];

  const resetForm = () => {
    setForm({ subject:"", type:"pages", detail:"", link:"", days:[], dateDay:"", dateMonth:"", dateYear:"1448", notes:"", status:"جديدة" });
    setEditId(null); setShowForm(false);
  };

  const savePlan = async () => {
    if (!form.subject || !form.detail) { alert("أدخل المادة والتفاصيل"); return; }
    setSaving(true);
    let updated;
    if (editId) {
      updated = { ...plans, [sk]: studentPlans.map(p => p.id===editId ? { ...p, ...form, editedAt:new Date().toLocaleDateString("ar-SA") } : p) };
    } else {
      const np = { ...form, id:Date.now(), createdAt:new Date().toLocaleDateString("ar-SA"), followUps:[], teacherNote:"" };
      updated = { ...plans, [sk]: [...studentPlans, np] };
    }
    await savePlans(updated);
    resetForm(); setSaving(false);
  };

  const startEdit = (plan) => {
    setForm({ subject:plan.subject, type:plan.type, detail:plan.detail, link:plan.link||"",
      days:plan.days||[], dateDay:plan.dateDay||"", dateMonth:plan.dateMonth||"",
      dateYear:plan.dateYear||"1448", notes:plan.notes||"", status:plan.status });
    setEditId(plan.id); setShowForm(true);
  };

  const updateStatus = async (planId, newStatus) => {
    const updated = { ...plans, [sk]: studentPlans.map(p => p.id===planId
      ? { ...p, status:newStatus, followUps:[...(p.followUps||[]), { status:newStatus, date:new Date().toLocaleDateString("ar-SA") }] } : p
    )};
    await savePlans(updated);
  };

  const saveTeacherNote = async (planId, note) => {
    const updated = { ...plans, [sk]: studentPlans.map(p => p.id===planId ? { ...p, teacherNote:note } : p) };
    await savePlans(updated);
  };

  const deletePlan = async (planId) => {
    if (!window.confirm("حذف الخطة؟")) return;
    const updated = { ...plans, [sk]: studentPlans.filter(p => p.id!==planId) };
    await savePlans(updated);
  };

  const toggleDay = (d) => setForm(f => ({ ...f, days: f.days.includes(d) ? f.days.filter(x=>x!==d) : [...f.days, d] }));

  return (
    <div className="space-y-5 w-full">

      {/* رأس */}
      <div className="rounded-b-2xl p-6 text-white shadow-xl relative overflow-hidden"
        style={{background:"linear-gradient(135deg,#1e3a5f 0%,#7c3aed 60%,#6366f1 100%)"}}>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(120deg,transparent 40%,rgba(255,255,255,.07) 60%,transparent 80%)"}} />
        <div className="relative">
          <h2 className="text-2xl font-black mb-1">🩺 الخطط العلاجية</h2>
          <p className="opacity-75 text-sm">إضافة خطط دعم فردية ومتابعة تحسّن الطالب</p>
        </div>
      </div>

      {/* اختيار الفصل والطالب */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-black text-gray-500 block mb-1.5">الفصل</label>
            <select value={selClass} onChange={e=>{ setSelClass(e.target.value); setSelStudent(""); resetForm(); }}
              className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm font-bold"
              style={{fontFamily:"inherit"}}>
              <option value="">— اختر الفصل —</option>
              {classList.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-black text-gray-500 block mb-1.5">الطالب</label>
            <select value={selStudent} onChange={e=>{ setSelStudent(e.target.value); resetForm(); }}
              disabled={!selClass}
              className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm font-bold disabled:opacity-50"
              style={{fontFamily:"inherit"}}>
              <option value="">— اختر الطالب —</option>
              {students.map(s=><option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </div>
        </div>
      </div>

      {selStudent && (
        <div className="space-y-4">
          {/* شريط المعلومات + زر الإضافة */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-xl">👤</div>
              <div>
                <div className="font-black text-gray-800">{selStudent}</div>
                <div className="text-xs text-gray-400">{studentPlans.length} خطة علاجية</div>
              </div>
            </div>
            <button onClick={()=>{ if(showForm&&!editId){resetForm();}else{setEditId(null);setShowForm(true);} }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white font-black text-sm shadow-lg"
              style={{background:"linear-gradient(135deg,#7c3aed,#6366f1)"}}>
              {showForm && !editId ? "✕ إلغاء" : "+ إضافة خطة"}
            </button>
          </div>

          {/* نموذج الإضافة / التعديل */}
          {showForm && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-purple-100 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-purple-700 text-sm">{editId ? "✏️ تعديل الخطة" : "📋 خطة علاجية جديدة"}</h3>
                {editId && <button onClick={resetForm} className="text-gray-400 hover:text-gray-600 text-sm">✕ إلغاء التعديل</button>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">المادة</label>
                  <select value={form.subject} onChange={e=>setForm(f=>({...f,subject:e.target.value}))}
                    className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm" style={{fontFamily:"inherit"}}>
                    <option value="">اختر المادة</option>
                    {SUBJECTS.map(s=><option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">نوع الخطة</label>
                  <select value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}
                    className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm" style={{fontFamily:"inherit"}}>
                    <option value="pages">📄 صفحات محددة</option>
                    <option value="video">▶️ رابط فيديو</option>
                    <option value="pdf">📎 رابط PDF / ملف</option>
                    <option value="mixed">🔀 مختلط</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">
                  {form.type==="pages"?"الصفحات / الدروس المحددة":"تفاصيل الخطة"}
                </label>
                <textarea value={form.detail} onChange={e=>setForm(f=>({...f,detail:e.target.value}))}
                  rows={2} placeholder={form.type==="pages"?"مثال: صفحات 45-52، درس الكسور...":"اكتب التفاصيل..."}
                  className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm resize-none" style={{fontFamily:"inherit"}} />
              </div>

              {(form.type==="video"||form.type==="pdf"||form.type==="mixed") && (
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">الرابط</label>
                  <input value={form.link} onChange={e=>setForm(f=>({...f,link:e.target.value}))}
                    placeholder="https://..." className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm" style={{fontFamily:"inherit"}} />
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1.5">أيام التنفيذ</label>
                <div className="flex gap-2 flex-wrap">
                  {DAYS_W.map(d=>(
                    <button key={d} onClick={()=>toggleDay(d)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                      style={{background:form.days.includes(d)?"linear-gradient(135deg,#7c3aed,#6366f1)":"#f5f3ff",
                        color:form.days.includes(d)?"#fff":"#7c3aed",border:"1.5px solid",borderColor:form.days.includes(d)?"#6366f1":"#ddd6fe"}}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">تاريخ البدء (هجري)</label>
                <div className="flex gap-2 items-center">
                  <select value={form.dateDay} onChange={e=>setForm(f=>({...f,dateDay:e.target.value}))}
                    className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold text-center focus:outline-none" style={{fontFamily:"inherit"}}>
                    <option value="">يوم</option>
                    {Array.from({length:30},(_,i)=>i+1).map(d=><option key={d} value={d}>{String(d).padStart(2,"0")}</option>)}
                  </select>
                  <span className="font-bold text-gray-400">/</span>
                  <select value={form.dateMonth} onChange={e=>setForm(f=>({...f,dateMonth:e.target.value}))}
                    className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold focus:outline-none" style={{fontFamily:"inherit"}}>
                    <option value="">الشهر</option>
                    {H_MONTHS.map((m,i)=><option key={i} value={m}>{m}</option>)}
                  </select>
                  <span className="font-bold text-gray-400">/</span>
                  <select value={form.dateYear} onChange={e=>setForm(f=>({...f,dateYear:e.target.value}))}
                    className="w-24 px-2 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold text-center focus:outline-none" style={{fontFamily:"inherit"}}>
                    {[1445,1446,1447,1448,1449].map(y=><option key={y} value={y}>{y}</option>)}
                  </select>
                  <span className="text-sm font-bold text-gray-500">هـ</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 block mb-1">ملاحظات</label>
                <input value={form.notes} onChange={e=>setForm(f=>({...f,notes:e.target.value}))}
                  placeholder="أي ملاحظات إضافية..." className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm" style={{fontFamily:"inherit"}} />
              </div>

              <button onClick={savePlan} disabled={saving}
                className="w-full py-3 rounded-2xl text-white font-black text-sm shadow-lg disabled:opacity-50"
                style={{background:"linear-gradient(135deg,#7c3aed,#6366f1)"}}>
                {saving ? "⏳ جاري الحفظ..." : editId ? "💾 حفظ التعديلات" : "💾 إضافة الخطة العلاجية"}
              </button>
            </div>
          )}

          {/* قائمة الخطط */}
          {studentPlans.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center shadow-sm border">
              <div className="text-4xl mb-2">📋</div>
              <div className="font-black text-gray-400">لا توجد خطط علاجية لهذا الطالب بعد</div>
            </div>
          ) : studentPlans.map(plan => {
            const st = STATUS_OPTIONS.find(s=>s.val===plan.status)||STATUS_OPTIONS[0];
            const dateStr = plan.dateDay&&plan.dateMonth
              ? `${String(plan.dateDay).padStart(2,"0")} / ${plan.dateMonth} / ${plan.dateYear} هـ` : "";
            return (
              <div key={plan.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* شريط الحالة */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b" style={{background:st.bg}}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-black text-sm" style={{color:st.col}}>{plan.subject}</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full font-bold text-white" style={{background:st.col}}>
                      {st.icon} {plan.status}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-lg font-bold bg-white text-purple-700 border border-purple-100">
                      {typeLabels[plan.type]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">{plan.createdAt}</span>
                    <button onClick={()=>startEdit(plan)} className="text-blue-400 hover:text-blue-600 text-xs px-1" title="تعديل">✏️</button>
                    <button onClick={()=>deletePlan(plan.id)} className="text-red-300 hover:text-red-500 text-xs px-1" title="حذف">🗑</button>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <p className="text-sm text-gray-700 font-medium">{plan.detail}</p>

                  {plan.link && (
                    <a href={plan.link} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 text-xs text-blue-600 hover:underline font-bold">
                      🔗 {plan.type==="video" ? "▶️ فتح الفيديو" : "📎 فتح الملف"}
                    </a>
                  )}

                  <div className="flex flex-wrap gap-2 items-center">
                    {plan.days?.map(d=>(
                      <span key={d} className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-purple-50 text-purple-700">{d}</span>
                    ))}
                    {dateStr && <span className="text-xs text-gray-400">📅 {dateStr}</span>}
                    {plan.notes && <span className="text-xs text-gray-500 italic">· {plan.notes}</span>}
                  </div>

                  {/* رأي المعلم / تعليقه */}
                  <TeacherNoteBox
                    planId={plan.id}
                    initialNote={plan.teacherNote||""}
                    onSave={(note)=>saveTeacherNote(plan.id,note)}
                  />

                  {/* سجل متابعة التحسن */}
                  {plan.followUps?.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-xs font-black text-gray-500">سجل المتابعة:</div>
                      <div className="flex gap-1.5 flex-wrap">
                        {plan.followUps.map((f,i)=>{
                          const fst=STATUS_OPTIONS.find(s=>s.val===f.status);
                          return fst ? (
                            <span key={i} className="text-xs px-2.5 py-1 rounded-xl font-bold"
                              style={{background:fst.bg,color:fst.col,border:`1px solid ${fst.col}33`}}>
                              {fst.icon} {f.date}: {f.status}
                            </span>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}

                  {/* تحديث الحالة */}
                  <div className="flex gap-1.5 flex-wrap pt-2 border-t border-gray-50 items-center">
                    <span className="text-xs text-gray-400 font-bold">تحديث:</span>
                    {STATUS_OPTIONS.map(s=>(
                      <button key={s.val} onClick={()=>updateStatus(plan.id,s.val)}
                        className="text-xs px-3 py-1 rounded-xl font-bold transition-all hover:opacity-80"
                        style={{background:plan.status===s.val?s.col:s.bg,color:plan.status===s.val?"#fff":s.col,border:`1.5px solid ${s.col}40`}}>
                        {s.icon} {s.val}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!selStudent && !selClass && (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border">
          <div className="text-4xl mb-3">🩺</div>
          <div className="font-black text-gray-500">اختر فصلاً وطالباً لإدارة خططه العلاجية</div>
        </div>
      )}
    </div>
  );
}

function TeacherNoteBox({ planId, initialNote, onSave }) {
  const [editing, setEditing] = useState(false);
  const [note,    setNote]    = useState(initialNote);
  const [saving,  setSaving]  = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onSave(note);
    setSaving(false);
    setEditing(false);
  };

  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50 p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-black text-blue-700">💬 رأي المعلم / متابعته</span>
        {!editing
          ? <button onClick={()=>setEditing(true)} className="text-xs text-blue-500 font-bold hover:underline">✏️ {note ? "تعديل" : "إضافة"}</button>
          : <div className="flex gap-2">
              <button onClick={handleSave} disabled={saving}
                className="text-xs bg-blue-600 text-white px-3 py-0.5 rounded-lg font-bold disabled:opacity-50">
                {saving ? "..." : "حفظ"}
              </button>
              <button onClick={()=>{ setNote(initialNote); setEditing(false); }} className="text-xs text-gray-400 font-bold">إلغاء</button>
            </div>
        }
      </div>
      {editing ? (
        <textarea value={note} onChange={e=>setNote(e.target.value)} rows={2}
          placeholder="اكتب ملاحظاتك حول تحسن الطالب أو عدمه..."
          className="w-full px-3 py-2 rounded-xl border border-blue-200 bg-white text-sm focus:outline-none focus:border-blue-400 resize-none"
          style={{fontFamily:"inherit"}} autoFocus />
      ) : note ? (
        <p className="text-sm text-blue-800 font-medium leading-relaxed">{note}</p>
      ) : (
        <p className="text-xs text-blue-400 italic">لم يُضف المعلم ملاحظة بعد</p>
      )}
    </div>
  );
}


function LicenseTeacherPortal({ siteFont, onBack }) {
  const [step, setStep] = useState("login"); // login | form | done
  const [nid, setNid] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [rec, setRec] = useState(null);
  const [img, setImg] = useState(null);
  const [year, setYear] = useState("1448");
  const fileRef = useRef(null);

  useEffect(() => { licGet("school-license2-meta").then(m => m && m.year && setYear(String(m.year))); }, []);

  const login = async () => {
    const n = licNormId(nid);
    if (n.length !== 10) { setErr("أدخل رقم السجل المدني كاملاً (١٠ أرقام)"); return; }
    setBusy(true); setErr("");
    const h = await licHash(n);
    const items = await licGet(LIC_NODE);
    const list = items && typeof items === "object" ? Object.values(items).filter(Boolean) : [];
    const r = list.find(x => x.idHash === h);
    setBusy(false);
    if (!r) { setErr("رقم السجل المدني غير مسجّل في النظام — يرجى مراجعة وكيل شؤون المعلمين"); return; }
    setRec({ reasons: [], ...r });
    if (r.hasImg) licGet(`${LIC_IMG_NODE}/${r.id}`).then(d => setImg(typeof d === "string" ? d : null));
    setStep("form");
  };
  const set = (patch) => setRec(p => ({ ...p, ...patch }));
  const onFile = async (e) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    if (f.size > 12 * 1024 * 1024) { alert("الملف كبير جداً (الحد ١٢ ميجا)"); return; }
    setBusy(true);
    const data = await licCompressImage(f);
    if (data.length > 9000000) { setBusy(false); alert("الملف كبير — ارفع صورة بدقة أقل"); return; }
    const ok = await dbFirebasePut(`${LIC_IMG_NODE}/${rec.id}`, data);
    setBusy(false);
    if (!ok) { alert("⚠️ تعذّر رفع الملف — تحقق من الاتصال وأعد المحاولة"); return; }
    setImg(data); set({ hasImg: true, imgType: f.type.startsWith("image/") ? "image" : "pdf" });
  };
  const submit = async () => {
    if (!rec.spec) { alert("اختر تخصصك"); return; }
    if (rec.years === "" || rec.years == null) { alert("أدخل عدد سنوات الخبرة"); return; }
    if (rec.hasLicense == null) { alert("أجب على سؤال: هل لديك رخصة مهنية؟"); return; }
    if (rec.hasLicense === true && !rec.hasImg) { alert("ارفع نسخة واضحة من الرخصة المهنية"); return; }
    if (rec.hasLicense === false && !(rec.reasons || []).length && !String(rec.reasonText || "").trim()) { alert("اذكر أسباب عدم الحصول على الرخصة"); return; }
    setBusy(true);
    const out = { ...rec, filledBy: "teacher", filledAt: Date.now(), updated: Date.now() };
    const ok = await dbFirebasePut(`${LIC_NODE}/${rec.id}`, out);
    setBusy(false);
    if (!ok) { alert("⚠️ تعذّر الحفظ — تحقق من الاتصال وأعد المحاولة"); return; }
    setRec(out); setStep("done");
  };

  const shell = (children) => (
    <div dir="rtl" className="lic" style={{ minHeight: "100vh", fontFamily: siteFont || "'Cairo',sans-serif", background: "radial-gradient(900px 400px at 90% -10%,rgba(45,212,191,.35),transparent 60%),linear-gradient(160deg,#06302b,#0b4f45 50%,#0f766e)", padding: "20px 14px 40px" }}>
      <style>{LIC_CSS}</style>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#fff", marginBottom: 18 }}>
          <img src={SCHOOL_LOGO} alt="" style={{ width: 64, height: 64, borderRadius: "50%", background: "#fff", padding: 4, boxShadow: "0 0 0 3px #d4a017" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, opacity: .8 }}>وزارة التعليم — {SP.region}</div>
            <div style={{ fontSize: 20, fontWeight: 900 }}>{SP.name}</div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#fde68a" }}>🪪 سجل متابعة الرخصة المهنية للعام الدراسي {licToAr(year)} هـ</div>
          </div>
          {onBack && <button onClick={onBack} style={{ background: "rgba(255,255,255,.15)", color: "#fff", border: "1px solid rgba(255,255,255,.3)", borderRadius: 12, padding: "8px 12px", fontFamily: "inherit", fontWeight: 800, cursor: "pointer" }}>← الرئيسية</button>}
        </div>
        {children}
      </div>
    </div>
  );

  if (step === "login") return shell(
    <div className="lic-card" style={{ padding: 26, textAlign: "center" }}>
      <div style={{ fontSize: 46 }}>🔐</div>
      <h2 style={{ fontSize: 20, fontWeight: 900, margin: "6px 0 4px" }}>دخول المعلم</h2>
      <p style={{ color: "#64748b", fontWeight: 700, fontSize: 13.5, marginBottom: 16 }}>أدخل رقم سجلك المدني لتحديث بيانات رخصتك المهنية</p>
      <input className="lic-inp" inputMode="numeric" maxLength={10} value={nid} onChange={e => { setNid(licNormId(e.target.value).slice(0, 10)); setErr(""); }} onKeyDown={e => e.key === "Enter" && login()} placeholder="رقم السجل المدني (١٠ أرقام)" style={{ maxWidth: 340, textAlign: "center", fontSize: 20, letterSpacing: 3, margin: "0 auto", display: "block" }} />
      {err && <div style={{ color: "#b91c1c", fontWeight: 800, fontSize: 13, marginTop: 10 }}>{err}</div>}
      <button className="lic-btn pri" onClick={login} disabled={busy} style={{ marginTop: 16, padding: "12px 34px", fontSize: 15 }}>{busy ? "⏳ جاري التحقق…" : "دخول ←"}</button>
      <div style={{ fontSize: 11.5, color: "#94a3b8", fontWeight: 700, marginTop: 14 }}>🔒 لا يُعرض رقم السجل المدني ولا يُحفظ كاملاً</div>
    </div>
  );

  if (step === "done") { const s = licStatus(rec); return shell(
    <div className="lic-card" style={{ padding: 28, textAlign: "center" }}>
      <div style={{ fontSize: 56 }}>✅</div>
      <h2 style={{ fontSize: 21, fontWeight: 900, margin: "6px 0" }}>شكراً أ. {rec.name}</h2>
      <p style={{ color: "#475569", fontWeight: 700 }}>تم حفظ بياناتك بنجاح ووصلت إلى إدارة المدرسة</p>
      <div style={{ display: "inline-flex", gap: 10, flexWrap: "wrap", justifyContent: "center", margin: "14px 0" }}>
        <span style={{ background: "#f1f5f9", padding: "6px 12px", borderRadius: 999, fontWeight: 800, fontSize: 13 }}>📚 {rec.spec}</span>
        <span style={{ background: "#f1f5f9", padding: "6px 12px", borderRadius: 999, fontWeight: 800, fontSize: 13 }}>⏳ {licToAr(rec.years)} سنة</span>
        <span style={{ background: s.bg, color: s.c, padding: "6px 12px", borderRadius: 999, fontWeight: 900, fontSize: 13 }}>{s.ic} {s.l}</span>
      </div>
      <div><button className="lic-btn" onClick={() => setStep("form")}>✏️ تعديل بياناتي</button></div>
    </div>
  ); }

  // النموذج
  return shell(
    <div className="lic-card" style={{ padding: 22 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 14, marginBottom: 16, borderBottom: "1px solid #eef2f6" }}>
        <span className="lic-av" style={{ width: 50, height: 50, fontSize: 22, borderRadius: 16, background: "linear-gradient(135deg,#14b8a6,#0f766e)" }}>{rec.name.trim().charAt(0)}</span>
        <div><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>مرحباً</div><div style={{ fontSize: 19, fontWeight: 900 }}>أ. {rec.name}</div></div>
      </div>
      <div className="grid gap-3 mb-5" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12, marginBottom: 20 }}>
        <div>
          <div className="lic-lbl"><span className="lic-step">١</span> التخصص</div>
          <input className="lic-inp" list="lic-specs-p" value={rec.spec || ""} placeholder="اختر أو اكتب تخصصك" onChange={e => set({ spec: e.target.value })} />
          <datalist id="lic-specs-p">{LIC_SPECS.map(s => <option key={s} value={s} />)}</datalist>
        </div>
        <div>
          <div className="lic-lbl"><span className="lic-step">٢</span> عدد سنوات الخبرة</div>
          <input className="lic-inp" type="number" inputMode="numeric" min="0" max="45" value={rec.years || ""} placeholder="مثال: 12" onChange={e => set({ years: e.target.value })} />
        </div>
      </div>
      <div className="lic-lbl"><span className="lic-step">٣</span> هل لديك رخصة مهنية سارية؟</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        <button className="lic-yn" onClick={() => set({ hasLicense: true })} style={rec.hasLicense === true ? { borderColor: "#22c55e", background: "#f0fdf4", color: "#15803d" } : undefined}>✅ نعم</button>
        <button className="lic-yn" onClick={() => set({ hasLicense: false })} style={rec.hasLicense === false ? { borderColor: "#f87171", background: "#fef2f2", color: "#b91c1c" } : undefined}>⏳ لا</button>
      </div>
      {rec.hasLicense === true && (<div style={{ marginBottom: 20 }}>
        <div className="lic-lbl"><span className="lic-step">٤</span> ارفع نسخة واضحة من الرخصة</div>
        <input ref={fileRef} type="file" accept="image/*,application/pdf" hidden onChange={onFile} />
        {rec.hasImg && img ? (
          <div style={{ border: "1.5px solid #86efac", borderRadius: 18, padding: 10, background: "#f7fef9", textAlign: "center" }}>
            {String(img).startsWith("data:image") ? <img src={img} alt="" style={{ maxWidth: "100%", maxHeight: 360, borderRadius: 12 }} /> : <div style={{ padding: 14, fontWeight: 800 }}>📄 تم رفع ملف PDF</div>}
            <div><button className="lic-btn" style={{ marginTop: 8 }} onClick={() => fileRef.current?.click()} disabled={busy}>🔄 استبدال</button></div>
          </div>
        ) : (
          <div className="lic-drop" onClick={() => !busy && fileRef.current?.click()}>
            <div style={{ fontSize: 36 }}>{busy ? "⏳" : "📷"}</div>
            <div style={{ fontWeight: 900, color: "#0f766e" }}>{busy ? "جاري الرفع…" : "اضغط لتصوير الرخصة أو رفعها"}</div>
            <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>تأكد أن الاسم ورقم الرخصة وتاريخها واضحة</div>
          </div>
        )}
      </div>)}
      {rec.hasLicense === false && (<div style={{ marginBottom: 20 }}>
        <div className="lic-lbl"><span className="lic-step">٤</span> أسباب عدم الحصول على الرخصة</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
          {LIC_REASONS.map(x => { const on = (rec.reasons || []).includes(x); return <button key={x} className={`lic-chip ${on ? "on" : ""}`} onClick={() => set({ reasons: on ? rec.reasons.filter(y => y !== x) : [...(rec.reasons || []), x] })}>{on ? "✓" : "＋"} {x}</button>; })}
        </div>
        <textarea className="lic-inp" rows={4} style={{ lineHeight: 1.9 }} value={rec.reasonText || ""} placeholder="اكتب الأسباب بالتفصيل…" onChange={e => set({ reasonText: e.target.value })} />
        <div className="lic-lbl" style={{ marginTop: 14 }}><span className="lic-step">٥</span> متى تتوقع الحصول عليها؟</div>
        <input className="lic-inp" list="lic-exp-p" value={rec.expected || ""} placeholder="مثال: الفصل الدراسي الثاني ١٤٤٨هـ" onChange={e => set({ expected: e.target.value })} />
        <datalist id="lic-exp-p">{["نهاية الفصل الدراسي الأول", "الفصل الدراسي الثاني", "الفصل الدراسي الثالث", "خلال شهر", "خلال ثلاثة أشهر", "العام الدراسي القادم"].map(x => <option key={x} value={x} />)}</datalist>
      </div>)}
      <button className="lic-btn pri" onClick={submit} disabled={busy} style={{ width: "100%", justifyContent: "center", padding: "14px", fontSize: 16 }}>{busy ? "⏳ جاري الحفظ…" : "💾 حفظ وإرسال البيانات"}</button>
    </div>
  );
}


function LoginPage({ users, onLogin, siteFont, onParentPortal, onTeacherPortal, onStudentRaffle, onPublicAnnouncements, onExcusePortal, onTeacherProfile, onSuggestions, onAbsenceAdmin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    const u = users.find(u => u.username === username && u.password === password);
    if (u) { onLogin(u); setError(""); } else setError("اسم المستخدم أو كلمة المرور غير صحيحة");
  };

  const [adm, setAdm] = useState(false); const [byId, setById] = useState(false); const [nid, setNid] = useState(""); const [idBusy, setIdBusy] = useState(false);
  const idLogin = async () => { setIdBusy(true); setError(""); const r = await ptStaffLogin(nid); setIdBusy(false);
    if (r.err) { setError(r.err); return; } if (!["deputy", "principal"].includes(r.role)) { setError("الدخول برقم الهوية هنا مخصّص للوكلاء — الإداريون والموجهون يدخلون من «بوابة الإداريين والمرشد الطلابي»"); return; }
    onLogin({ username: "wakil-" + String(r.rid || "").slice(-6), role: r.role === "principal" ? "مدير" : "وكيل", name: r.name, job: r.job || "", byId: 1 }); };
  const goHash = h => { window.location.hash = h; window.location.reload(); };
  const card = (h, ic, t, items, c, c2, cta, idTag, onClick) => (
    <div className="gt-card" style={{ "--c": c, "--c2": c2 }} onClick={onClick} role="button">
      <div className="flex items-center justify-between"><div className="gt-ic">{ic}</div>{idTag && <span className="gt-id">🪪 {idTag}</span>}</div>
      <h3>{t}</h3>
      <ul>{items.map(x => <li key={x}>{x}</li>)}</ul>
      <div className="gt-go"><span>{cta}</span><span>←</span></div>
    </div>
  );
  return (
    <div dir="rtl" className="gt" style={{ fontFamily: siteFont }}>
      <style>{PT_GATE_CSS}</style>
      <div className="gt-in">
        <div className="gt-hd">
          <SchoolLogo size="lg" animate={true} />
          <div><h1>{SP.name}</h1><p>البوابة الإلكترونية — اختر فئتك للدخول</p></div>
        </div>
        <React.Suspense fallback={null}><div style={{ margin: "0 0 14px" }}><XtBannerL /></div></React.Suspense>
        <a href="#mr2" onClick={e => { e.preventDefault(); window.location.hash = "mr2"; window.location.reload(); }} style={{ display: "flex", alignItems: "center", gap: 10, margin: "0 0 14px", padding: "10px 14px", borderRadius: 16, background: "linear-gradient(135deg,#fffbeb,#fff)", border: "1.5px solid #e2c56b", color: "#0b2d4a", fontWeight: 900, textDecoration: "none" }}><span style={{ fontSize: 24 }}>📘</span><span style={{ flex: 1 }}>مراجعة الرياضيات للصف الثاني المتوسط<br /><small style={{ fontWeight: 700, color: "#64748b" }}>١٢٠ سؤالاً على نمط الاختبار المركزي مع الحل والشرح</small></span><span>←</span></a>
        <div className="gt-grid">
          <div className="gt-card" style={{ "--c": "#14b8a6", "--c2": "#0f766e", cursor: adm ? "default" : "pointer" }} onClick={() => !adm && setAdm(true)}>
            <div className="flex items-center justify-between"><div className="gt-ic">🏫</div><span className="gt-id">🔑 كلمة مرور</span></div>
            <h3>مدير المدرسة</h3>
            {!adm ? <>
              <ul><li>لوحة متابعة كل ما يجري</li><li>التصنيف والغياب والتأخر</li><li>متابعة المعلمين والإعلانات</li><li>الصلاحيات وأولياء الأمور</li></ul>
              <div className="gt-go"><span>دخول الإدارة</span><span>←</span></div>
            </> : <div className="gt-form" onClick={e => e.stopPropagation()}>
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="اسم المستخدم" autoFocus onKeyDown={e => e.key === "Enter" && handleLogin()} />
              <div style={{ position: "relative" }}><input type={showPass ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="كلمة المرور" onKeyDown={e => e.key === "Enter" && handleLogin()} /><button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}>{showPass ? "🙈" : "👁️"}</button></div>
              {error && <div style={{ background: "#fee2e2", color: "#b91c1c", fontSize: 12, fontWeight: 800, padding: 8, borderRadius: 10, textAlign: "center" }}>{error}</div>}
              <button type="button" onClick={handleLogin} className="gt-go" style={{ border: "none", color: "#fff", fontFamily: "inherit", cursor: "pointer" }}><span>دخول — الإدارة</span><span>←</span></button>
              <button type="button" onClick={() => { setById(!byId); setError(""); }} style={{ background: "none", border: "none", color: "#0f766e", fontFamily: "inherit", fontWeight: 900, fontSize: 12.5, cursor: "pointer", textDecoration: "underline" }}>🪪 {byId ? "إخفاء" : "دخول الوكلاء برقم الهوية"}</button>
              {byId && <div style={{ display: "grid", gap: 6, background: "#f0fdfa", border: "1.5px dashed #5eead4", borderRadius: 12, padding: 8 }}>
                <input type="text" inputMode="numeric" value={nid} onChange={e => setNid(e.target.value)} placeholder="رقم الهوية الوطنية (١٠ أرقام)" onKeyDown={e => e.key === "Enter" && idLogin()} />
                <button type="button" disabled={idBusy} onClick={idLogin} className="gt-go" style={{ border: "none", color: "#fff", fontFamily: "inherit", cursor: "pointer", background: "linear-gradient(135deg,#0d4f3c,#12305a)" }}><span>{idBusy ? "جارٍ التحقق…" : "دخول الوكيل"}</span><span>←</span></button></div>}
            </div>}
          </div>
          {card("teacher", "👨‍🏫", "المعلمون", ["زياراتي الصفية وتقييمي", "غياب الحصة الثانية", "تصنيف الطلاب", "التقويم التكويني"], "#8b5cf6", "#6d28d9", "بوابة المعلمين", "الهوية الوطنية", () => goHash("teacher"))}
          {card("staff", "🗂️", "الإداريون والمرشد الطلابي", ["إدخال التأخر الصباحي", "إحصائية الغياب اليومية والأسبوعية", "خلاصة تصنيف الطلاب", "أعذار وملاحظات أولياء الأمور"], "#f59e0b", "#ea580c", "بوابة الإداريين", "الهوية الوطنية", () => goHash("staff"))}
          {card("parent", "👪", "أولياء الأمور", ["المستوى الدراسي والملاحظات", "الغياب والتأخر", "الإعلانات والتعليق عليها", "رفع الأعذار والملاحظات"], "#38bdf8", "#2563eb", "بوابة أولياء الأمور", "هوية الطالب", () => goHash("parent"))}
        </div>
        <div className="gt-more">
          <button onClick={() => goHash("stats")} style={{ background: "linear-gradient(135deg,#7a5c12,#c9a227)", borderColor: "transparent" }}>📊 المدرسة في أرقام</button>
          <button onClick={() => goHash("jadwal")} style={{ background: "linear-gradient(135deg,#0b2545,#1e3a8a 60%,#c9a227)", borderColor: "transparent" }}>🗓️ جدول الحصص للطلاب</button>
          <button onClick={() => goHash("weekly")} style={{ background: "linear-gradient(135deg,#0f766e,#0e7490)", borderColor: "transparent" }}>🗓️ الخطة الأسبوعية</button>
          <button onClick={() => goHash("termplan")} style={{ background: "linear-gradient(135deg,#6d28d9,#0891b2)", borderColor: "transparent" }}>📚 الخطة الفصلية</button>
          <button onClick={onPublicAnnouncements}>📢 إعلانات المدرسة</button>
          <button onClick={onTeacherPortal}>📊 التقويم الذاتي لمعايير الأداء</button>
          <button onClick={onStudentRaffle}>🎰 سحب الجوائز</button>
          <button onClick={onExcusePortal}>📋 بوابة الأعذار (السابقة)</button>
          <button onClick={onAbsenceAdmin}>🎒 بوابة إداري الغياب (السابقة)</button>
        </div>
      </div>
    </div>
  );
}

const PT_GATE_CSS = `
.gt{min-height:100vh;font-family:Cairo,Tahoma,sans-serif;background:radial-gradient(1200px 500px at 85% -10%,rgba(45,212,191,.35),transparent 60%),radial-gradient(900px 500px at 0% 110%,rgba(251,191,36,.18),transparent 60%),linear-gradient(160deg,#042f2e,#064e3b 45%,#0f172a);color:#fff;padding:28px 16px 40px}
.gt-in{max-width:1120px;margin:0 auto}
.gt-hd{display:flex;align-items:center;gap:16px;flex-wrap:wrap;justify-content:center;text-align:center;margin-bottom:26px}
.gt-hd h1{font-size:26px;font-weight:900;margin:0}.gt-hd p{margin:2px 0 0;opacity:.75;font-weight:700;font-size:13.5px}
.gt-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.gt-card{position:relative;border-radius:26px;padding:20px 18px 18px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(10px);display:flex;flex-direction:column;gap:10px;overflow:hidden;transition:transform .2s,background .2s;text-align:right;color:#fff;font-family:inherit;cursor:pointer}
.gt-card:hover{transform:translateY(-4px);background:rgba(255,255,255,.11)}
.gt-card::before{content:"";position:absolute;inset:0 0 auto 0;height:5px;background:linear-gradient(90deg,var(--c),var(--c2))}
.gt-ic{width:58px;height:58px;border-radius:18px;display:grid;place-items:center;font-size:28px;background:linear-gradient(135deg,var(--c),var(--c2));box-shadow:0 14px 26px -14px var(--c)}
.gt-card h3{margin:0;font-size:18px;font-weight:900}
.gt-card ul{margin:0;padding:0 16px 0 0;font-size:12.5px;font-weight:700;opacity:.82;line-height:1.9}
.gt-go{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:8px;background:linear-gradient(135deg,var(--c),var(--c2));border-radius:14px;padding:10px 14px;font-weight:900;font-size:13.5px}
.gt-id{font-size:11px;font-weight:800;background:rgba(255,255,255,.14);border-radius:999px;padding:2px 10px;align-self:flex-start}
.gt-form{display:grid;gap:8px;margin-top:4px}
.gt-form input{width:100%;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.95);color:#0f172a;font-family:inherit;font-weight:700;font-size:13.5px;outline:none}
.gt-more{margin-top:26px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.gt-more button{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#fff;border-radius:999px;padding:8px 14px;font-family:inherit;font-weight:800;font-size:12.5px;cursor:pointer}
.gt-more button:hover{background:rgba(255,255,255,.16)}
@media (max-width:1000px){.gt-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.gt-grid{grid-template-columns:1fr}.gt-hd h1{font-size:20px}}
`;


function LuckyWheelManual() {
  const [names, setNames] = useState("");
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [angle, setAngle] = useState(0);
  const [history, setHistory] = useState([]);
  const canvasRef = useRef(null);
  const colors = ["#0d9488","#2563eb","#7c3aed","#db2777","#d97706","#059669","#dc2626","#0284c7","#65a30d","#9333ea"];

  const nameList = names.split("\n").map(n=>n.trim()).filter(Boolean);

  const drawWheel = (rot) => {
    const canvas = canvasRef.current;
    if (!canvas || nameList.length === 0) return;
    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2, cy = canvas.height / 2, r = cx - 10;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const slice = (2 * Math.PI) / nameList.length;
    nameList.forEach((name, i) => {
      const start = rot + i * slice, end = start + slice;
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.strokeStyle = "white"; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(start + slice / 2);
      ctx.textAlign = "right"; ctx.fillStyle = "white";
      ctx.font = `bold ${Math.min(14, 100/nameList.length + 8)}px sans-serif`;
      ctx.fillText(name.length > 10 ? name.substring(0,10)+"…" : name, r - 10, 5);
      ctx.restore();
    });
    // المؤشر
    ctx.beginPath(); ctx.moveTo(cx + r - 5, cy);
    ctx.lineTo(cx + r + 20, cy - 10); ctx.lineTo(cx + r + 20, cy + 10);
    ctx.fillStyle = "#1f2937"; ctx.fill();
  };

  useEffect(() => { drawWheel(angle * Math.PI / 180); }, [names, angle]);

  const spin = () => {
    if (spinning || nameList.length === 0) return;
    setSpinning(true); setWinner(null);
    const extra = 1800 + Math.random() * 1800;
    const target = angle + extra;
    const slice = 360 / nameList.length;
    const finalAngle = target % 360;
    const winIdx = Math.floor(((360 - finalAngle) % 360) / slice) % nameList.length;
    let start = null;
    const animate = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start, duration = 4000;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      const cur = angle + extra * ease;
      setAngle(cur);
      drawWheel((cur * Math.PI) / 180);
      if (progress < 1) requestAnimationFrame(animate);
      else {
        setSpinning(false);
        const w = nameList[winIdx];
        setWinner(w);
        setHistory(h => [{ name: w, time: new Date().toLocaleTimeString("ar-SA") }, ...h.slice(0,9)]);
      }
    };
    requestAnimationFrame(animate);
  };

  const handleExcel = (e) => {
    const file = e.target.files[0]; if (!file) return;
    readFileAsync(file, "text").then(ev => { const lines = ev.split("\n").map(l=>l.split(",")[0].trim()).filter(Boolean); setNames(lines.join("\n")); });
  };

  return (
    <div>
      <div className="page-header-bar mb-6" style={{background:"linear-gradient(135deg,#7c3aed,#db2777)"}}>
        <h2 className="text-2xl font-black">🎯 عجلة الحظ</h2>
        <p className="opacity-80 text-sm mt-1">اختر طالباً عشوائياً بطريقة ممتعة</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
            <label className="text-sm font-black text-gray-700 mb-2 block">📋 أسماء الطلاب</label>
            <textarea value={names} onChange={e => setNames(e.target.value)} rows={10}
              placeholder={"أحمد محمد\nسلطان علي\nعمر خالد\n..."}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm resize-none mb-2" />
            <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-purple-600">
              📥 استيراد من Excel
              <input type="file" accept=".csv,.txt" className="hidden" onChange={handleExcel} />
            </label>
          </div>
          {history.length > 0 && (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <h3 className="font-black text-gray-700 text-sm mb-3">📜 سجل الاختيارات</h3>
              <div className="space-y-1">
                {history.map((h,i) => (
                  <div key={i} className="flex items-center justify-between text-sm px-3 py-1.5 bg-gray-50 rounded-lg">
                    <span className="font-bold text-gray-700">🏆 {h.name}</span>
                    <span className="text-xs text-gray-400">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="text-center">
          <div className="relative inline-block mb-4">
            <canvas ref={canvasRef} width={300} height={300} className="rounded-full shadow-2xl cursor-pointer" onClick={spin} />
            {nameList.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-full">
                <p className="text-gray-400 font-bold text-sm">أضف الأسماء أولاً</p>
              </div>
            )}
          </div>
          {winner && (
            <div className="bg-gradient-to-l from-purple-600 to-pink-600 rounded-2xl p-5 text-white mb-4 animate-pulse">
              <div className="text-3xl mb-1">🎉</div>
              <p className="text-xl font-black">{winner}</p>
              <p className="text-sm opacity-80 mt-1">الطالب المختار</p>
            </div>
          )}
          <button onClick={spin} disabled={spinning || nameList.length === 0}
            className={"w-full py-4 rounded-2xl font-black text-white text-lg transition-all " + (spinning||nameList.length===0?"opacity-40 cursor-not-allowed":"hover:shadow-xl")}
            style={{background:"linear-gradient(135deg,#7c3aed,#db2777)"}}>
            {spinning ? "🌀 جاري الدوران..." : "🎯 أدِر العجلة!"}
          </button>
        </div>
      </div>
    </div>
  );
}


function LvReport({ by = "", admin = false, classes, studentsOf }) {
  const [all, setAll] = useState(null); const [term, setTerm] = useState(LV_TERMS[0]); const [subj, setSubj] = useState(""); const [view, setView] = useState("sum");
  useEffect(() => { maGet(LV_NODE).then(v => setAll(ptObj(v))).catch(() => setAll({})); }, []);
  if (!all) return <div className="tr-card" style={{ textAlign: "center", color: "#94a3b8" }}>⏳ جارٍ تجميع التصنيفات…</div>;
  const recs = []; Object.entries(all).forEach(([ck, o]) => Object.values(ptObj(o)).forEach(r => { if (!r || !r.teacher || (r.term || LV_TERMS[0]) !== term) return; if (!admin && by && r.teacher !== by) return; recs.push({ ...r, ck }); }));
  const subjects = [...new Set(recs.map(r => r.subject).filter(Boolean))].sort((a, b) => a.localeCompare(b, "ar"));
  const R = recs.filter(r => !subj || r.subject === subj);
  const nm = {}; classes.forEach(c => studentsOf(c.ck).forEach(s => { nm[s.id] = s.name; }));
  const rows = R.map(r => { const S = studentsOf(r.ck); const c = LV_DEF.map((_, i) => S.filter(s => ptObj(ptObj(r.r)[s.id]).l === i).length); const done = c.reduce((a, b) => a + b, 0); return { ...r, n: S.length, c, done }; }).sort((a, b) => a.ck.localeCompare(b.ck, undefined, { numeric: true }) || String(a.subject).localeCompare(String(b.subject), "ar"));
  const T = LV_DEF.map((_, i) => rows.reduce((a, r) => a + r.c[i], 0)); const tot = T.reduce((a, b) => a + b, 0); const pc = n => tot ? Math.round(n / tot * 100) : 0;
  const low = {}; R.forEach(r => Object.entries(ptObj(r.r)).forEach(([sid, x]) => { if (x && x.l === 3) (low[sid] = low[sid] || { sid, ck: r.ck, n: nm[sid] || "—", L: [] }).L.push({ s: r.subject, t: r.teacher, a: x.a || LV_DEF[3].act, p: x.p }); }));
  const lowL = Object.values(low).sort((a, b) => b.L.length - a.L.length || a.ck.localeCompare(b.ck, undefined, { numeric: true }));
  const top = {}; R.forEach(r => Object.entries(ptObj(r.r)).forEach(([sid, x]) => { if (x && x.l === 0) (top[sid] = top[sid] || { ck: r.ck, n: nm[sid] || "—", L: [] }).L.push(r.subject); }));
  const topL = Object.values(top).sort((a, b) => b.L.length - a.L.length);
  const bar = c => <div style={{ display: "flex", height: 10, borderRadius: 8, overflow: "hidden", background: "#f1f5f9", minWidth: 120 }}>{LV_DEF.map((L, i) => { const t = c.reduce((a, b) => a + b, 0); return <i key={i} style={{ display: "block", width: `${t ? c[i] / t * 100 : 0}%`, background: L.c }} />; })}</div>;
  const print = () => { const lvb = i => `<span class="lvb" style="background:${LV_DEF[i].bg};color:${LV_DEF[i].c}">${LV_DEF[i].ic} ${LV_DEF[i].t}</span>`;
    inOpen(`<section class="pg">${inHdr("حصر تصنيف مستويات الطلاب", `${term}<br>${maDay(new Date())}<br>${asmHij(new Date())}`)}
      <div class="info"><span>🗓️ ${ptEsc(term)}</span><span>📚 ${ptEsc(subj || "جميع المواد")}</span><span>📋 ${maAr(rows.length)} سجلاً</span><span>👥 ${maAr(tot)} تصنيفاً</span>${!admin && by ? `<span>👤 ${ptEsc(by)}</span>` : ""}</div>
      <div class="kp4">${LV_DEF.map((L, i) => `<div style="background:${L.bg};border-color:${L.c};color:${L.c}"><b>${maAr(T[i])}</b>${L.ic} ${L.t}<br><small>${maAr(pc(T[i]))}٪ • ${L.rg}</small></div>`).join("")}</div>
      <div class="stk">${LV_DEF.map((L, i) => `<i style="width:${pc(T[i])}%;background:${L.c}"></i>`).join("")}</div>
      <h3>📊 الحصر حسب الفصل والمادة</h3><table><thead><tr><th>الفصل</th><th>المادة</th><th>المعلم</th><th>الطلاب</th>${LV_DEF.map(L => `<th>${L.ic} ${L.t.split(" ")[0]}</th>`).join("")}<th>لم يُصنَّف</th></tr></thead><tbody>${rows.map(r => `<tr><td>${maClassName(r.ck)}</td><td>${ptEsc(r.subject)}</td><td>${ptEsc(r.teacher)}</td><td>${maAr(r.n)}</td>${r.c.map((n, i) => `<td style="color:${LV_DEF[i].c};font-weight:900">${maAr(n)}</td>`).join("")}<td>${maAr(Math.max(0, r.n - r.done))}</td></tr>`).join("")}</tbody></table>
      ${lowL.length ? `<h3 style="color:#dc2626">⚠️ الطلاب المتدنون (${maAr(lowL.length)}) — الأولوية لمن تدنّى في أكثر من مادة</h3><table><thead><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th><th>عدد المواد</th><th>المواد والمعلمون</th><th>الإجراء</th></tr></thead><tbody>${lowL.map((x, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(x.n)}</b></td><td>${maClassName(x.ck)}</td><td style="color:#dc2626;font-weight:900">${maAr(x.L.length)}</td><td class="note">${x.L.map(y => `${ptEsc(y.s)} (${ptEsc(y.t)})`).join("، ")}</td><td class="note">${x.L.map(y => ptEsc(y.a)).filter((v, j, a) => a.indexOf(v) === j).join(" • ")}</td></tr>`).join("")}</tbody></table>` : ""}
      ${topL.length ? `<h3 style="color:#15803d">🌟 الطلاب المميزون (${maAr(topL.length)})</h3><div class="note" style="line-height:2">${topL.map(x => `<b>${ptEsc(x.n)}</b> (${maClassName(x.ck)}: ${x.L.map(ptEsc).join("، ")})`).join(" • ")}</div>` : ""}
      <div class="note" style="margin-top:6px">معايير التصنيف: ${LV_DEF.map(L => `${L.t} ${L.rg}`).join(" • ")} — نسبة الإتقان = درجة الطالب ÷ الدرجة الكاملة في أداة التقويم المعتمدة.</div>
      ${inSig(admin ? "وكيل الشؤون التعليمية" : by, "مدير المدرسة")}</section>`, "حصر تصنيف مستويات الطلاب", trPrintCss("#6d28d9")); };
  return <div className="grid gap-3">
    <div className="tr-card"><div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <select className="tr-inp" style={{ width: 190 }} value={term} onChange={e => setTerm(e.target.value)}>{LV_TERMS.map(t => <option key={t}>{t}</option>)}</select>
      <select className="tr-inp" style={{ width: 190 }} value={subj} onChange={e => setSubj(e.target.value)}><option value="">📚 جميع المواد</option>{subjects.map(x => <option key={x}>{x}</option>)}</select>
      {[["sum", "📊 الحصر"], ["low", `⚠️ المتدنون (${maAr(lowL.length)})`], ["top", `🌟 المميزون (${maAr(topL.length)})`]].map(([k, l]) => <button key={k} className={`tr-chip ${view === k ? "on" : ""}`} onClick={() => setView(k)}>{l}</button>)}
      <button className="tr-btn p" style={{ marginInlineStart: "auto" }} disabled={!rows.length} onClick={print}>🖨️ طباعة تقرير الحصر</button></div></div>
    {!rows.length ? <div className="tr-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا توجد تصنيفات في {term}{subj ? ` لمادة ${subj}` : ""} بعد.</div> : <>
      <div className="tr-stats">{LV_DEF.map((L, i) => <div key={i} className="tr-stat" style={{ background: L.bg, color: L.c, cursor: "default" }}><small>{L.ic} {L.t}</small><b>{maAr(T[i])}</b><small style={{ opacity: .85 }}>{maAr(pc(T[i]))}٪ • {L.rg}</small></div>)}<div className="tr-stat" style={{ background: "#f1f5f9", color: "#475569", cursor: "default" }}><small>📋 السجلات</small><b>{maAr(rows.length)}</b><small>{maAr(tot)} تصنيفاً</small></div></div>
      {view === "sum" && <div className="tr-card" style={{ overflowX: "auto" }}><table className="nq-tbl"><thead><tr><th>الفصل</th><th>المادة</th><th>المعلم</th><th>الطلاب</th>{LV_DEF.map((L, i) => <th key={i}>{L.ic} {L.t.split(" ")[0]}</th>)}<th>لم يُصنَّف</th><th>التوزيع</th></tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}><td style={{ fontWeight: 900 }}>{maClassName(r.ck)}</td><td>{r.subject}</td><td>{r.teacher}</td><td>{maAr(r.n)}</td>{r.c.map((n, j) => <td key={j} style={{ color: LV_DEF[j].c, fontWeight: 900 }}>{maAr(n)}</td>)}<td style={{ color: r.n - r.done ? "#b45309" : "#94a3b8" }}>{maAr(Math.max(0, r.n - r.done))}</td><td>{bar(r.c)}</td></tr>)}</tbody></table></div>}
      {view === "low" && <div className="tr-card" style={{ overflowX: "auto" }}>{!lowL.length ? <div style={{ textAlign: "center", color: "#15803d", fontWeight: 900 }}>✅ لا يوجد طلاب متدنون</div> : <table className="nq-tbl"><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>عدد المواد</th><th>المواد (المعلم)</th><th>الإجراء</th></tr></thead>
        <tbody>{lowL.map((x, i) => <tr key={x.sid} style={x.L.length > 1 ? { background: "#fff7f7" } : null}><td>{maAr(i + 1)}</td><td style={{ fontWeight: 900, textAlign: "right" }}>{x.n}</td><td>{maClassName(x.ck)}</td><td><span className="nq-badge" style={{ background: x.L.length > 1 ? "#dc2626" : "#fee2e2", color: x.L.length > 1 ? "#fff" : "#b91c1c" }}>{maAr(x.L.length)}</span></td><td style={{ textAlign: "right", fontSize: 12.5 }}>{x.L.map(y => `${y.s} (${y.t})${y.p ? ` ${y.p}٪` : ""}`).join("، ")}</td><td style={{ textAlign: "right", fontSize: 12 }}>{[...new Set(x.L.map(y => y.a))].join(" • ")}</td></tr>)}</tbody></table>}</div>}
      {view === "top" && <div className="tr-card" style={{ overflowX: "auto" }}>{!topL.length ? <div style={{ textAlign: "center", color: "#64748b", fontWeight: 900 }}>لا يوجد طلاب مصنفون «مميز» بعد</div> : <table className="nq-tbl"><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>المواد</th></tr></thead><tbody>{topL.map((x, i) => <tr key={i}><td>{maAr(i + 1)}</td><td style={{ fontWeight: 900, textAlign: "right" }}>{x.n}</td><td>{maClassName(x.ck)}</td><td>{x.L.join("، ")}</td></tr>)}</tbody></table>}</div>}
    </>}
  </div>;
}


const M_ZOOMS = [[.86, "مضغوط"], [.93, "متوسط"], [1, "عادي"]];

function MRail({ groups, pageById, page, onNav, onAll, lay, setLay }) {
  const [g, setG] = useState(null);
  const short = t => { const w = String(t || "").replace(/^(ال)?/, "").split(/\s+/)[0]; return w.length > 7 ? w.slice(0, 6) + "…" : w; };
  const G = groups.filter(x => x.ids && x.ids.length);
  const actG = G.findIndex(x => x.ids.includes(page));
  const z = M_ZOOMS.find(x => x[0] === lay.z) || M_ZOOMS[0];
  const nextZ = () => { const i = M_ZOOMS.findIndex(x => x[0] === lay.z); setLay({ ...lay, z: M_ZOOMS[(i + 1) % M_ZOOMS.length][0] }); };
  const B = ({ on, ic, t, onClick, title }) => <button onClick={onClick} title={title || t} style={{ width: 50, minHeight: 50, flexShrink: 0, border: "none", borderRadius: 14, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1, padding: "5px 2px", fontFamily: "'Cairo',sans-serif",
    background: on ? "#fff" : "transparent", color: on ? "#0f766e" : "rgba(255,255,255,.92)", boxShadow: on ? "0 4px 12px -4px rgba(0,0,0,.35)" : "none" }}><span style={{ fontSize: 19, lineHeight: 1 }}>{ic}</span><span style={{ fontSize: 8.5, fontWeight: 900, lineHeight: 1.2, maxWidth: 48, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{t}</span></button>;
  return <>
    <div dir="rtl" style={{ width: 58, flexShrink: 0, background: "linear-gradient(180deg,#0f766e,#0b3f3c)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "6px 0", overflowY: "auto", overflowX: "hidden", scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
      <B ic="☰" t="الكل" onClick={() => { setG(null); onAll(); }} title="كل الأقسام" />
      <B ic="🏠" t="الرئيسية" on={page === "home"} onClick={() => { setG(null); onNav("home"); }} />
      <i style={{ width: 30, height: 1, background: "rgba(255,255,255,.25)", margin: "2px 0", flexShrink: 0 }} />
      {G.map((x, i) => <B key={x.title} ic={x.icon} t={short(x.title)} title={x.title} on={g === i || (g == null && actG === i)} onClick={() => setG(g === i ? null : i)} />)}
      <span style={{ flex: 1 }} />
      <B ic="🔍" t={z[1]} onClick={nextZ} title="حجم العرض" />
      <B ic="⬇️" t="شريط سفلي" onClick={() => setLay({ ...lay, rail: false })} title="عرض الأقسام في شريط سفلي" />
    </div>
    {g != null && G[g] && <div onClick={() => setG(null)} style={{ position: "fixed", inset: 0, zIndex: 880, background: "rgba(15,23,42,.35)" }}>
      <div onClick={e => e.stopPropagation()} dir="rtl" style={{ position: "absolute", top: 0, bottom: 0, right: 58, width: "min(270px,74vw)", background: "#fff", boxShadow: "-12px 0 30px -12px rgba(0,0,0,.4)", display: "flex", flexDirection: "column", animation: "mRailIn .16s ease-out", paddingTop: "env(safe-area-inset-top)" }}>
        <style>{`@keyframes mRailIn{from{transform:translateX(30px);opacity:0}to{transform:none;opacity:1}}`}</style>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 12px 10px", borderBottom: `3px solid ${G[g].color || "#0f766e"}` }}><span style={{ fontSize: 22 }}>{G[g].icon}</span><b style={{ flex: 1, fontSize: 14.5, color: "#0f172a" }}>{G[g].title}</b><button onClick={() => setG(null)} style={{ border: "none", background: "#f1f5f9", borderRadius: 99, width: 30, height: 30, fontWeight: 900, cursor: "pointer" }}>✕</button></div>
        <div style={{ overflowY: "auto", flex: 1, padding: 6, WebkitOverflowScrolling: "touch", overscrollBehavior: "contain" }}>{G[g].ids.map(id => { const pg = pageById[id]; if (!pg) return null; const on = page === id;
          return <button key={id} onClick={() => { setG(null); onNav(id); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: "9px 10px", marginBottom: 3, border: "none", borderRadius: 12, cursor: "pointer", textAlign: "right", fontFamily: "'Cairo',sans-serif", background: on ? "linear-gradient(135deg,#0d9488,#0f766e)" : "#f8fafc", color: on ? "#fff" : "#1e293b" }}><span style={{ fontSize: 18, width: 24, textAlign: "center" }}>{pg.icon}</span><span style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.4 }}>{pg.label}</span></button>; })}</div>
      </div></div>}
  </>;
}


function MaRangeStats({ classes }) {
  const td = maKey(new Date()); const m1 = (() => { const d = new Date(); d.setDate(1); return maKey(d); })();
  const [f, setF] = useState(m1); const [t, setT] = useState(td); const [D, setD] = useState(null); const [busy, setBusy] = useState(false); const [q, setQ] = useState(""); const [ck, setCk] = useState("");
  const load = async () => { if (!f || !t || f > t) return; setBusy(true); try { const [A, L] = await Promise.all([fbRange(MA_ATT, f, t), fbRange(MA_LATE, f, t)]); const days = Object.keys(ptObj(A)).filter(k => k >= f && k <= t && !maOff(k)).sort(); setD({ f, t, days, A: Object.fromEntries(days.map(k => [k, maNormDay(A[k])])), L: Object.fromEntries(Object.entries(ptObj(L)).map(([k, v]) => [k, Object.values(ptObj(v)).filter(x => x && x.id)])) }); } catch { setD({ f, t, days: [], A: {}, L: {}, err: 1 }); } setBusy(false); };
  useEffect(() => { load(); }, []);
  const pick = (a, b) => { setF(a); setT(b); };
  const qk = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return maKey(d); };
  const card = (v, l, c) => <div style={{ flex: "1 1 130px", background: "#fff", border: "1.5px solid #e2e8f0", borderTop: `4px solid ${c}`, borderRadius: 16, padding: "10px 12px" }}><b style={{ fontSize: 24, color: c }}>{v}</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{l}</div></div>;
  let body = null;
  if (D) {
    const cls = classes.filter(c => !ck || c.ck === ck);
    const byC = cls.map(c => { const recs = D.days.map(k => D.A[k] && D.A[k][c.ck]).filter(Boolean); const ab = recs.reduce((a, r) => a + r.absent.length, 0), tot = recs.reduce((a, r) => a + (r.total || 0), 0); const lt = D.days.reduce((a, k) => a + maArr(D.L[k]).filter(e => e.ck === c.ck).length, 0); return { ...c, ab, tot, days: recs.length, rate: tot ? ab / tot : 0, lt }; });
    const perDay = D.days.map(k => { const v = Object.entries(ptObj(D.A[k])).filter(([c]) => !ck || c === ck).map(([, r]) => r); return { k, ab: v.reduce((a, r) => a + r.absent.length, 0), tot: v.reduce((a, r) => a + (r.total || 0), 0), lt: maArr(D.L[k]).filter(e => !ck || e.ck === ck).length }; });
    const S = {}; D.days.forEach(k => Object.entries(ptObj(D.A[k])).forEach(([c, r]) => { if (ck && c !== ck) return; r.absent.forEach(a => { const id = a.id || a.name; const x = S[id] = S[id] || { id, name: a.name, ck: c, ab: 0, lt: 0, days: [] }; x.ab++; x.days.push(k); }); }));
    D.days.forEach(k => maArr(D.L[k]).forEach(e => { if (ck && e.ck !== ck) return; const id = e.id; const x = S[id] = S[id] || { id, name: e.name || "", ck: e.ck, ab: 0, lt: 0, days: [] }; x.lt++; if (!x.name && e.name) x.name = e.name; }));
    const stu = Object.values(S).filter(x => !q.trim() || String(x.name).includes(q.trim())).sort((a, b) => b.ab - a.ab || b.lt - a.lt);
    const tAb = perDay.reduce((a, d) => a + d.ab, 0), tTot = perDay.reduce((a, d) => a + d.tot, 0), tLt = perDay.reduce((a, d) => a + d.lt, 0); const maxD = Math.max(1, ...perDay.map(d => d.ab)); const maxC = Math.max(1, ...byC.map(x => x.ab));
    const pc = v => maAr((v * 100).toFixed(1)) + "٪"; const badge = n => n >= 10 ? ["#7f1d1d", "#fee2e2"] : n >= 5 ? ["#b91c1c", "#fee2e2"] : n >= 3 ? ["#b45309", "#fef3c7"] : ["#334155", "#f1f5f9"];
    const print = () => printWindow(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>إحصائية الغياب</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Arial;font-size:11.5px}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #c9a227;padding-bottom:6px}.hd img{height:54px}h1{color:#0b2545;font-size:17px;margin:0;text-align:center}h2{background:#0b2545;color:#fff;font-size:12.5px;padding:4px 10px;border-radius:6px;margin:10px 0 5px}table{width:100%;border-collapse:collapse}th{background:#e2e8f0;color:#0b2545;padding:4px;border:1px solid #94a3b8}td{border:1px solid #94a3b8;padding:4px;text-align:center}.k{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px}.k div{border:1.5px solid #cbd5e1;border-radius:8px;padding:5px;text-align:center}.k b{display:block;font-size:17px;color:#0b2545}</style></head><body>
<div class="hd"><div style="font-weight:800;font-size:10.5px;line-height:1.6">المملكة العربية السعودية<br>وزارة التعليم<br>${NQ_SCHOOL}</div><div><h1>إحصائية غياب وتأخر الطلاب</h1><div style="text-align:center;font-weight:800;color:#c9a227">من ${maHijri(maDate(D.f))} إلى ${maHijri(maDate(D.t))}${ck ? " — " + maClassName(ck) : ""}</div></div><img src="${MOE_LOGO}"></div>
<div class="k"><div><b>${maAr(D.days.length)}</b>أيام دراسية</div><div><b>${maAr(tAb)}</b>حالة غياب</div><div><b>${tTot ? pc(tAb / tTot) : "—"}</b>نسبة الغياب</div><div><b>${maAr(Object.values(S).filter(x => x.ab).length)}</b>طالباً غاب</div><div><b>${maAr(tLt)}</b>حالة تأخر</div></div>
<h2>حسب الفصل</h2><table><tr><th>الفصل</th><th>أيام محضّرة</th><th>الغياب</th><th>نسبة الغياب</th><th>التأخر</th></tr>${byC.map(x => `<tr><td>${maClassName(x.ck)}</td><td>${maAr(x.days)}</td><td>${maAr(x.ab)}</td><td>${x.tot ? pc(x.rate) : "—"}</td><td>${maAr(x.lt)}</td></tr>`).join("")}</table>
<h2>حصر الطلاب الغائبين مرتبين حسب عدد أيام الغياب (${maAr(stu.filter(x => x.ab).length)} طالباً)</h2><table><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>أيام الغياب</th><th>التأخر</th><th style="width:42%">تواريخ الغياب</th></tr>${stu.filter(x => x.ab).map((x, i) => `<tr><td>${maAr(i + 1)}</td><td style="text-align:right">${x.name}</td><td>${maClassName(x.ck)}</td><td><b>${maAr(x.ab)}</b></td><td>${maAr(x.lt)}</td><td style="text-align:right;font-size:10px">${x.days.sort().map(k => maAr(k.slice(5).split("-").reverse().join("/"))).join(" ، ")}</td></tr>`).join("")}</table>
<h2>الكشف المفصل حسب الفصل</h2>${byC.filter(c => stu.some(x => x.ab && x.ck === c.ck)).map(c => { const L = stu.filter(x => x.ab && x.ck === c.ck).sort((a, b) => b.ab - a.ab || String(a.name).localeCompare(String(b.name), "ar")); return `<div style="break-inside:avoid;margin-bottom:8px"><div style="background:#e8eef7;color:#0b2545;font-weight:800;padding:3px 10px;border-radius:5px;margin-bottom:3px">${maClassName(c.ck)} — ${maAr(L.length)} طالباً غاب • ${maAr(c.ab)} حالة غياب</div><table><tr><th style="width:5%">م</th><th style="width:30%">الطالب</th><th style="width:9%">أيام</th><th>تواريخ الغياب</th></tr>${L.map((x, i) => `<tr><td>${maAr(i + 1)}</td><td style="text-align:right">${x.name}</td><td>${maAr(x.ab)}</td><td style="text-align:right;font-size:10px">${x.days.sort().map(k => maAr(k.slice(5).split("-").reverse().join("/"))).join(" ، ")}</td></tr>`).join("")}</table></div>`; }).join("")}
<div style="display:flex;justify-content:space-between;margin-top:14px;font-weight:800"><span>وكيل شؤون الطلاب: ....................</span><span>مدير المدرسة: ....................</span></div>
<script>onload=()=>setTimeout(()=>print(),600)<\/script></body></html>`);
    body = <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{card(maAr(D.days.length), "يوم دراسي", "#0b2545")}{card(maAr(tAb), "حالة غياب", "#b91c1c")}{card(tTot ? pc(tAb / tTot) : "—", "نسبة الغياب", "#c2410c")}{card(maAr(Object.values(S).filter(x => x.ab).length), "طالباً غاب يوماً فأكثر", "#7c3aed")}{card(maAr(tLt), "حالة تأخر صباحي", "#b45309")}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="ma-btn" onClick={print}>🖨 طباعة / PDF</button></div>
      <div className="ma-card p-3"><b style={{ color: "#0b2545" }}>📅 الغياب حسب اليوم</b><div style={{ display: "grid", gap: 4, marginTop: 8 }}>{perDay.map(d => <div key={d.k} style={{ display: "grid", gridTemplateColumns: "150px 1fr 90px", gap: 8, alignItems: "center", fontSize: 12.5, fontWeight: 800 }}><span>{maDay(maDate(d.k))} {maHijri(maDate(d.k))}</span><div style={{ background: "#f1f5f9", borderRadius: 99, height: 12 }}><div style={{ width: `${d.ab / maxD * 100}%`, background: "linear-gradient(90deg,#f87171,#b91c1c)", height: 12, borderRadius: 99 }} /></div><span style={{ color: "#b91c1c" }}>{maAr(d.ab)}{d.tot ? ` (${pc(d.ab / d.tot)})` : ""}</span></div>)}{!perDay.length && <span className="text-gray-400 font-bold">لا توجد سجلات تحضير في هذه الفترة</span>}</div></div>
      <div className="ma-card p-3" style={{ overflowX: "auto" }}><b style={{ color: "#0b2545" }}>🏫 حسب الفصل</b><table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse", marginTop: 8, fontSize: 13 }}><thead><tr style={{ background: "#0b2545", color: "#fff" }}>{["الفصل", "أيام محضّرة", "الغياب", "", "نسبة الغياب", "التأخر"].map((h, i) => <th key={i} style={{ padding: 6 }}>{h}</th>)}</tr></thead><tbody>{byC.map(x => <tr key={x.ck} style={{ borderBottom: "1px solid #e2e8f0", textAlign: "center", fontWeight: 700 }}><td style={{ padding: 6, fontWeight: 900 }}>{maClassName(x.ck)}</td><td>{maAr(x.days)}</td><td style={{ color: "#b91c1c", fontWeight: 900 }}>{maAr(x.ab)}</td><td style={{ width: "25%" }}><div style={{ background: "#f1f5f9", borderRadius: 99, height: 10 }}><div style={{ width: `${x.ab / maxC * 100}%`, background: "#ef4444", height: 10, borderRadius: 99 }} /></div></td><td>{x.tot ? pc(x.rate) : "—"}</td><td style={{ color: "#b45309" }}>{maAr(x.lt)}</td></tr>)}</tbody></table></div>
      <div className="ma-card p-3"><div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: "#0b2545", flex: 1 }}>👤 الطلاب ({maAr(stu.length)})</b><input className="ma-inp" style={{ maxWidth: 220 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث باسم الطالب" /></div>
        <div style={{ display: "grid", gap: 5, marginTop: 8 }}>{stu.slice(0, 200).map((x, i) => { const [c, bg] = badge(x.ab); return <div key={x.id} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", border: "1px solid #e2e8f0", borderRadius: 12, padding: "6px 10px", background: "#fff" }}><b style={{ minWidth: 26, color: "#94a3b8" }}>{maAr(i + 1)}</b><b style={{ flex: "1 1 180px" }}>{x.name}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{maClassName(x.ck)}</span><span style={{ background: bg, color: c, borderRadius: 99, padding: "2px 10px", fontWeight: 900, fontSize: 12.5 }}>غياب {maAr(x.ab)}</span>{x.lt > 0 && <span style={{ background: "#fef3c7", color: "#92400e", borderRadius: 99, padding: "2px 10px", fontWeight: 900, fontSize: 12.5 }}>تأخر {maAr(x.lt)}</span>}</div>; })}</div></div>
    </>;
  }
  return <div className="grid gap-3">
    <div className="ma-card p-3" style={{ display: "grid", gap: 8, borderTop: "4px solid #c9a227" }}><b style={{ color: "#0b2545", fontSize: 15 }}>📆 إحصائية الغياب والتأخر بين تاريخين</b>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "end" }}>
        <label style={{ display: "grid", gap: 2, fontSize: 12.5, fontWeight: 800, color: "#475569" }}>من<input type="date" className="ma-inp" value={f} max={t} onChange={e => setF(e.target.value)} /></label>
        <label style={{ display: "grid", gap: 2, fontSize: 12.5, fontWeight: 800, color: "#475569" }}>إلى<input type="date" className="ma-inp" value={t} min={f} onChange={e => setT(e.target.value)} /></label>
        <label style={{ display: "grid", gap: 2, fontSize: 12.5, fontWeight: 800, color: "#475569" }}>الفصل<select className="ma-inp" value={ck} onChange={e => setCk(e.target.value)}><option value="">جميع الفصول</option>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select></label>
        <button className="ma-btn grn" disabled={busy || !f || !t || f > t} onClick={load}>{busy ? "⏳" : "📊 عرض الإحصائية"}</button></div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{[["اليوم", td, td], ["هذا الأسبوع", (() => { const d = new Date(); d.setDate(d.getDate() - d.getDay()); return maKey(d); })(), td], ["آخر ٧ أيام", qk(7), td], ["هذا الشهر", m1, td], ["آخر ٣٠ يوماً", qk(30), td], ["منذ بداية العام", (() => { const d = new Date(); return `${d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1}-08-01`; })(), td]].map(([l, a, b]) => <button key={l} type="button" className="ma-btn" style={{ padding: "4px 10px", fontSize: 12.5 }} onClick={() => pick(a, b)}>{l}</button>)}</div>
      {D && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>الفترة المعروضة: {maHijri(maDate(D.f))} — {maHijri(maDate(D.t))}{D.err ? " • ⚠️ تعذّر التحميل" : ""}</div>}</div>
    {busy && !D ? <div className="ma-card p-6 text-center font-bold text-gray-400">⏳</div> : body}
  </div>;
}


function MeetingsPage({ teachers }) {
  const [meetings, setMeetings] = useState([]);
  const [form,     setForm]     = useState({title:"",teacher:"",date:"",dateH:"",time:"",type:"حضوري",notes:""});
  const [showForm, setShowForm] = useState(false);
  const [filter,   setFilter]   = useState("all");

  useEffect(()=>{
    DB.get("school-meetings",[]).then(d=>setMeetings(Array.isArray(d)?d:[]));
  },[]);

  const saveMeetings = m => { setMeetings(m); DB.set("school-meetings",m); };

  const addMeeting = () => {
    if (!form.title.trim()||!form.teacher||!form.dateH) { alert("أكمل البيانات المطلوبة"); return; }
    saveMeetings([{id:Date.now(),...form,status:"مجدول",createdAt:new Date().toLocaleDateString("ar-SA")},...meetings]);
    setForm({title:"",teacher:"",date:"",dateH:"",time:"",type:"حضوري",notes:""});
    setShowForm(false);
  };

  const updateStatus = (id,status) => saveMeetings(meetings.map(m=>m.id===id?{...m,status}:m));
  const deleteMeeting = id => { if(confirm("حذف الاجتماع؟")) saveMeetings(meetings.filter(m=>m.id!==id)); };

  const filtered = filter==="all"?meetings:meetings.filter(m=>m.status===filter);

  const statusColors = {
    "مجدول":{bg:"#dbeafe",c:"#1d4ed8"},
    "منجز": {bg:"#dcfce7",c:"#166534"},
    "مؤجل": {bg:"#fef3c7",c:"#854d0e"},
    "ملغي": {bg:"#fee2e2",c:"#991b1b"},
  };

  const HIJRI_MONTHS_M = ["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];

  return (
    <div dir="rtl" className="space-y-4">
      <div className="rounded-b-2xl overflow-hidden shadow-xl" style={{background:"linear-gradient(135deg,#0f172a,#0891b2)"}}>
        <div className="p-6 text-white">
          <h2 className="text-2xl font-black mb-1">📅 الاجتماعات والمواعيد</h2>
          <p className="opacity-80 text-sm">جدولة اجتماعات أولياء الأمور والمعلمين</p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button onClick={()=>setShowForm(!showForm)} className="px-4 py-2 rounded-xl font-black text-sm text-white" style={{background:"linear-gradient(135deg,#0891b2,#0284c7)"}}>
          ➕ إضافة اجتماع
        </button>
        {["all","مجدول","منجز","مؤجل"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            className={"px-4 py-2 rounded-xl font-black text-xs transition-all "+(filter===f?"bg-blue-600 text-white":"bg-white text-gray-600 border border-gray-200")}>
            {f==="all"?"الكل":f}
          </button>
        ))}
        <div className="mr-auto text-xs text-gray-400 flex items-center">{filtered.length} اجتماع</div>
      </div>

      {showForm && (
        <div className="bg-cyan-50 border-2 border-cyan-200 rounded-2xl p-5 space-y-3">
          <div className="font-black text-cyan-800 text-sm">➕ اجتماع جديد</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-xs font-bold text-gray-500 block mb-1">عنوان الاجتماع *</label>
              <input value={form.title} onChange={e=>setForm(p=>({...p,title:e.target.value}))} placeholder="مثال: اجتماع أولياء الأمور الفصل الأول" className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none" style={{fontFamily:"inherit"}}/>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">المعلم المسؤول *</label>
              <select value={form.teacher} onChange={e=>setForm(p=>({...p,teacher:e.target.value}))} className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none" style={{fontFamily:"inherit"}}>
                <option value="">— اختر —</option>
                <option value="مدير المدرسة">مدير المدرسة</option>
                {teachers.map(t=><option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">نوع الاجتماع</label>
              <select value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))} className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none" style={{fontFamily:"inherit"}}>
                {["حضوري","عن بُعد (زووم)","هاتفي","مزدوج"].map(t=><option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">التاريخ الهجري *</label>
              <div className="flex gap-1">
                <select value={form.dateDay||""} onChange={e=>setForm(p=>({...p,dateDay:e.target.value}))} className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-xs focus:outline-none text-center" style={{fontFamily:"inherit"}}>
                  <option value="">يوم</option>
                  {Array.from({length:30},(_,i)=>i+1).map(d=><option key={d} value={d}>{String(d).padStart(2,"0")}</option>)}
                </select>
                <select value={form.dateMonth||""} onChange={e=>setForm(p=>({...p,dateMonth:e.target.value}))} className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-xs focus:outline-none" style={{fontFamily:"inherit"}}>
                  <option value="">شهر</option>
                  {HIJRI_MONTHS_M.map((m,i)=><option key={i} value={m}>{m}</option>)}
                </select>
                <select value={form.dateYear||"1448"} onChange={e=>setForm(p=>({...p,dateYear:e.target.value}))} className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-xs focus:outline-none text-center" style={{fontFamily:"inherit"}}>
                  {[1447,1448,1449].map(y=><option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">الوقت</label>
              <div className="flex gap-1">
                <select value={form.timeH||""} onChange={e=>setForm(p=>({...p,timeH:e.target.value}))} className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-xs focus:outline-none text-center" style={{fontFamily:"inherit"}}>
                  <option value="">س</option>
                  {Array.from({length:12},(_,i)=>i+1).map(h=><option key={h} value={h}>{String(h).padStart(2,"0")}</option>)}
                </select>
                <select value={form.timeM||"00"} onChange={e=>setForm(p=>({...p,timeM:e.target.value}))} className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-xs focus:outline-none text-center" style={{fontFamily:"inherit"}}>
                  {["00","15","30","45"].map(m=><option key={m} value={m}>{m}</option>)}
                </select>
                <select value={form.timeP||"ص"} onChange={e=>setForm(p=>({...p,timeP:e.target.value}))} className="flex-1 px-2 py-2 rounded-xl border-2 border-gray-200 text-xs focus:outline-none text-center" style={{fontFamily:"inherit"}}>
                  <option>ص</option><option>م</option>
                </select>
              </div>
            </div>
            <div className="col-span-2">
              <label className="text-xs font-bold text-gray-500 block mb-1">ملاحظات</label>
              <textarea value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))} rows={2} placeholder="أجندة الاجتماع أو ملاحظات..." className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none resize-none" style={{fontFamily:"inherit"}}/>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={addMeeting} className="flex-1 py-2.5 rounded-xl bg-cyan-600 text-white font-black hover:bg-cyan-700">✅ إضافة</button>
            <button onClick={()=>setShowForm(false)} className="px-4 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold">إلغاء</button>
          </div>
        </div>
      )}

      {filtered.length===0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">📅</div><div className="font-black text-gray-400">لا توجد اجتماعات</div></div>
      ) : (
        <div className="space-y-3">
          {filtered.map(m=>{
            const sc=statusColors[m.status]||{bg:"#f3f4f6",c:"#374151"};
            const timeStr=m.timeH?`${String(m.timeH).padStart(2,"0")}:${m.timeM||"00"} ${m.timeP||""}`:""
            const dateStr=m.dateDay?`${m.dateDay}/${m.dateMonth||""}/${m.dateYear||"1448"} هـ`:m.dateH||"—";
            return (
              <div key={m.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="flex items-center justify-between px-5 py-3">
                  <div className="flex-1">
                    <div className="font-black text-gray-800 text-sm">{m.title}</div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                      <span>👤 {m.teacher}</span>
                      <span>📅 {dateStr}</span>
                      {timeStr&&<span>⏰ {timeStr}</span>}
                      <span className="px-2 py-0.5 rounded-full font-bold" style={{background:"#f3f4f6",color:"#374151"}}>{m.type}</span>
                    </div>
                    {m.notes&&<div className="text-xs text-gray-400 mt-1 truncate">{m.notes}</div>}
                  </div>
                  <div className="flex items-center gap-2 mr-3">
                    <span className="px-2 py-1 rounded-lg font-black text-xs" style={{background:sc.bg,color:sc.c}}>{m.status}</span>
                    <div className="flex gap-1">
                      {m.status==="مجدول"&&<>
                        <button onClick={()=>updateStatus(m.id,"منجز")} className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-lg hover:bg-green-100 font-bold">✅</button>
                        <button onClick={()=>updateStatus(m.id,"مؤجل")} className="text-xs bg-amber-50 text-amber-600 px-2 py-1 rounded-lg hover:bg-amber-100 font-bold">⏸</button>
                      </>}
                      <button onClick={()=>deleteMeeting(m.id)} className="text-xs bg-red-50 text-red-400 px-2 py-1 rounded-lg hover:bg-red-100">🗑️</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


const MSG_RECIPIENTS = ["مدير المدرسة", "المعلم المسؤول", "الموجه الطلابي", "الجميع"];

const MSG_TYPES = [
  { value: "suggestion", label: "اقتراح", icon: "💡", color: "#dbeafe" },
  { value: "complaint",  label: "شكوى",  icon: "📣", color: "#fee2e2" },
  { value: "inquiry",    label: "استفسار",icon: "❓", color: "#fef9c3" },
  { value: "praise",     label: "إشادة", icon: "🌟", color: "#d1fae5" },
  { value: "message",    label: "رسالة",  icon: "✉️", color: "#ede9fe" },
];

function MessagesPage({ messages, setMessages, saveMessages, isParent, parentName }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ recipient: "مدير المدرسة", type: "suggestion", name: parentName || "", phone: "", text: "" });
  const [saved, setSaved] = useState(false);
  const [filterType, setFilterType] = useState("all");
  const [filterRecipient, setFilterRecipient] = useState("all");
  const [searchQ, setSearchQ] = useState("");
  const [replyId, setReplyId] = useState(null);
  const [replyText, setReplyText] = useState("");

  const sendMsg = () => {
    if (!form.text.trim()) { alert("الرجاء كتابة نص الرسالة"); return; }
    const msg = { id: Date.now(), ...form, date: new Date().toLocaleDateString("ar-SA"), time: new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" }), read: false, reply: "" };
    const updated = [msg, ...messages];
    setMessages(updated);
    saveMessages(updated);
    setForm({ recipient: "مدير المدرسة", type: "suggestion", name: parentName || "", phone: "", text: "" });
    setShowForm(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const markRead = (id) => {
    const updated = messages.map(m => m.id === id ? { ...m, read: true } : m);
    setMessages(updated); saveMessages(updated);
  };

  const sendReply = (id) => {
    if (!replyText.trim()) return;
    const updated = messages.map(m => m.id === id ? { ...m, reply: replyText, repliedAt: new Date().toLocaleDateString("ar-SA"), read: true } : m);
    setMessages(updated); saveMessages(updated);
    setReplyId(null); setReplyText("");
  };

  const deleteMsg = (id) => {
    if (!confirm("حذف هذه الرسالة؟")) return;
    const updated = messages.filter(m => m.id !== id);
    setMessages(updated); saveMessages(updated);
  };

  const filtered = messages.filter(m => {
    if (filterType !== "all" && m.type !== filterType) return false;
    if (filterRecipient !== "all" && m.recipient !== filterRecipient) return false;
    if (searchQ && !m.text.includes(searchQ) && !m.name.includes(searchQ)) return false;
    return true;
  });

  const unread = messages.filter(m => !m.read).length;

  return (
    <div dir="rtl">
      {/* بانر الشراكة */}
      <div className="rounded-b-2xl overflow-hidden mb-6 shadow-xl" style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 60%, #0ea5e9 100%)" }}>
        <div className="p-8 text-white">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-7xl flex-shrink-0">🤝</div>
            <div className="text-center md:text-right flex-1">
              <h2 className="text-2xl font-black mb-2">شراكة الأسرة والمدرسة</h2>
              <p className="text-blue-100 leading-relaxed text-sm">
                تؤمن {SP.name} بأن نجاح الطالب يبدأ من شراكة حقيقية بين الأسرة والمدرسة.
                هذه المنصة جسر تواصل مفتوح بين أولياء الأمور والمدرسة — شاركونا آراءكم ومقترحاتكم واستفساراتكم،
                فأنتم شركاؤنا في بناء جيل واعٍ ومتميز.
              </p>
              <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
                {["🎯 نستمع لكم", "💬 نردّ على رسائلكم", "🌱 نبني معاً", "🏆 أبناؤكم أولويتنا"].map(t => (
                  <span key={t} className="bg-white bg-opacity-20 px-3 py-1.5 rounded-full text-xs font-bold">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white bg-opacity-10 px-6 py-3 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex gap-2 flex-wrap">
            {/* زر دعوة أولياء الأمور */}
            {!isParent && (
              <button onClick={() => {
                const link = (typeof window !== "undefined" ? window.location.origin : "https://school-website1-sigma.vercel.app");
                const msg = encodeURIComponent(
                  `🏫 *${SP.name}*\n\n` +
                  `✉️ *بوابة التواصل مع الأسرة*\n\n` +
                  `أعزاءنا أولياء الأمور،\n` +
                  `يسعدنا إطلاق بوابة التواصل المدرسي حيث يمكنكم إرسال آرائكم ومقترحاتكم واستفساراتكم مباشرةً لإدارة المدرسة.\n\n` +
                  `👈 اضغط الرابط وأدخل رقم هوية الطالب:\n${link}\n\n` +
                  `_ثم اختر تبويب "رسالة" ✉️_`
                );
                window.open(`https://wa.me/?text=${msg}`, "_blank");
              }}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-black text-xs flex items-center gap-1.5 shadow">
                <span className="text-base">📲</span> دعوة أولياء الأمور عبر واتساب
              </button>
            )}
            {saved && <span className="bg-green-400 text-white px-4 py-1.5 rounded-full text-sm font-black">✅ تم إرسال رسالتك بنجاح!</span>}
          </div>
        </div>
      </div>

      {/* زر إرسال رسالة */}
      {!showForm && (
        <button onClick={() => setShowForm(true)}
          className="w-full mb-5 py-4 rounded-2xl text-white font-black text-base shadow-lg hover:shadow-xl transition-all"
          style={{ background: "linear-gradient(135deg, #2563eb, #0ea5e9)" }}>
          ✉️ إرسال رسالة / رأي / مقترح جديد
        </button>
      )}

      {/* نموذج الإرسال */}
      {showForm && (
        <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-black text-gray-800 text-lg">✉️ رسالة جديدة</h3>
            <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
          </div>
          <div className="space-y-4">
            {/* نوع الرسالة */}
            <div>
              <label className="text-xs font-black text-gray-600 mb-2 block">نوع الرسالة</label>
              <div className="flex gap-2 flex-wrap">
                {MSG_TYPES.map(t => (
                  <button key={t.value} onClick={() => setForm(p => ({ ...p, type: t.value }))}
                    className="px-3 py-2 rounded-xl text-sm font-bold border-2 transition-all"
                    style={{ background: form.type === t.value ? t.color : "#f9fafb", borderColor: form.type === t.value ? "#2563eb" : "#e5e7eb", color: form.type === t.value ? "#1e3a5f" : "#9ca3af" }}>
                    {t.icon} {t.label}
                  </button>
                ))}
              </div>
            </div>
            {/* الجهة المرسل إليها */}
            <div>
              <label className="text-xs font-black text-gray-600 mb-2 block">الرسالة موجهة إلى</label>
              <select value={form.recipient} onChange={e => setForm(p => ({ ...p, recipient: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:border-blue-400 focus:outline-none font-bold"
                style={{ fontFamily: "inherit" }}>
                {MSG_RECIPIENTS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            {/* الاسم والجوال */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-black text-gray-600 mb-1 block">الاسم (اختياري)</label>
                <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="اسم ولي الأمر"
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 text-sm focus:border-blue-400 focus:outline-none"
                  style={{ fontFamily: "inherit" }} />
              </div>
              <div>
                <label className="text-xs font-black text-gray-600 mb-1 block">رقم التواصل (اختياري)</label>
                <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  placeholder="05xxxxxxxx" dir="ltr"
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 text-sm focus:border-blue-400 focus:outline-none text-right"
                  style={{ fontFamily: "inherit" }} />
              </div>
            </div>
            {/* نص الرسالة */}
            <div>
              <label className="text-xs font-black text-gray-600 mb-1 block">نص الرسالة / الرأي / الاقتراح *</label>
              <textarea value={form.text} onChange={e => setForm(p => ({ ...p, text: e.target.value }))}
                rows={5} placeholder="اكتب رسالتك هنا..."
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:border-blue-400 focus:outline-none resize-none"
                style={{ fontFamily: "inherit" }} />
            </div>
            <div className="flex gap-3">
              <button onClick={sendMsg}
                className="flex-1 py-3 rounded-xl text-white font-black hover:shadow-lg transition-all"
                style={{ background: "linear-gradient(135deg, #2563eb, #0ea5e9)" }}>
                📤 إرسال الرسالة
              </button>
              <button onClick={() => setShowForm(false)} className="px-6 py-3 rounded-xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200">إلغاء</button>
            </div>
          </div>
        </div>
      )}

      {/* فلاتر وبحث — للإدارة فقط */}
      {!isParent && messages.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-4 shadow-sm">
          <div className="flex flex-wrap gap-3 items-center">
            <input value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="🔍 بحث..."
              className="flex-1 min-w-32 px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-blue-400" />
            <select value={filterType} onChange={e => setFilterType(e.target.value)}
              className="px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none" style={{ fontFamily: "inherit" }}>
              <option value="all">جميع الأنواع</option>
              {MSG_TYPES.map(t => <option key={t.value} value={t.value}>{t.icon} {t.label}</option>)}
            </select>
            <select value={filterRecipient} onChange={e => setFilterRecipient(e.target.value)}
              className="px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none" style={{ fontFamily: "inherit" }}>
              <option value="all">جميع الجهات</option>
              {MSG_RECIPIENTS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>
      )}

      {/* قائمة الرسائل */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border-2 border-dashed border-blue-100">
          <div className="text-5xl mb-3">📬</div>
          <div className="font-bold text-gray-400">لا توجد رسائل بعد — كن أول من يشارك!</div>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(msg => {
            // ملاحظات المعلم — عرض خاص
            if (msg.type === "teacher_note") return (
              <div key={msg.id} className="bg-white rounded-2xl border-2 shadow-sm overflow-hidden transition-all"
                style={{ borderColor: msg.read ? "#fcd34d" : "#f59e0b" }}>
                <div className="flex items-center justify-between px-4 py-3" style={{ background: "linear-gradient(135deg,#fef3c7,#fde68a)" }}>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">📨</span>
                    <span className="font-black text-amber-800 text-sm">ملاحظة معلم</span>
                    <span className="text-xs text-amber-700 bg-white bg-opacity-70 px-2 py-0.5 rounded-full font-bold">→ {msg.studentName || "طالب"}</span>
                    {!msg.read && <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold animate-pulse">جديد</span>}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-amber-700">
                    <span>{msg.time} | {msg.date}</span>
                    {!isParent && (
                      <>
                        {!msg.read && <button onClick={() => markRead(msg.id)} className="text-amber-700 hover:text-amber-900 font-bold px-2 py-0.5 rounded-lg hover:bg-amber-100">✓ قراءة</button>}
                        <button onClick={() => deleteMsg(msg.id)} className="text-red-400 hover:text-red-600 px-1">🗑️</button>
                      </>
                    )}
                  </div>
                </div>
                <div className="px-4 py-3">
                  <div className="text-xs font-bold text-gray-500 mb-2">👨‍🏫 المعلم → طالب: {msg.studentName}{msg.studentId && ` (${msg.studentId})`}</div>
                  <p className="text-sm text-gray-800 leading-relaxed bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">{msg.text}</p>
                  {msg.reply && (
                    <div className="mt-3 bg-blue-50 border border-blue-200 rounded-xl p-3">
                      <div className="text-xs font-black text-blue-700 mb-1">💬 رد ولي الأمر — {msg.repliedAt}</div>
                      <p className="text-sm text-blue-800">{msg.reply}</p>
                    </div>
                  )}
                </div>
              </div>
            );

            const t = MSG_TYPES.find(x => x.value === msg.type) || MSG_TYPES[4];
            return (
              <div key={msg.id} className="bg-white rounded-2xl border shadow-sm overflow-hidden transition-all"
                style={{ borderColor: msg.read ? "#e5e7eb" : "#bfdbfe", borderWidth: msg.read ? 1 : 2 }}>
                {/* رأس الرسالة */}
                <div className="flex items-center justify-between px-4 py-3" style={{ background: t.color }}>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{t.icon}</span>
                    <span className="font-black text-gray-800 text-sm">{t.label}</span>
                    <span className="text-xs text-gray-500 bg-white bg-opacity-60 px-2 py-0.5 rounded-full">→ {msg.recipient}</span>
                    {!msg.read && <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">جديد</span>}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{msg.time} | {msg.date}</span>
                    {!isParent && (
                      <>
                        {!msg.read && <button onClick={() => markRead(msg.id)} className="text-blue-600 hover:text-blue-800 font-bold px-2 py-0.5 rounded-lg hover:bg-blue-50">✓ قراءة</button>}
                        <button onClick={() => deleteMsg(msg.id)} className="text-red-400 hover:text-red-600 px-1">🗑️</button>
                      </>
                    )}
                  </div>
                </div>
                {/* محتوى الرسالة */}
                <div className="px-4 py-3">
                  {msg.name && <div className="text-xs font-bold text-gray-500 mb-1">👤 {msg.name}{msg.phone && ` | 📞 ${msg.phone}`}</div>}
                  <p className="text-sm text-gray-800 leading-relaxed">{msg.text}</p>
                  {/* الرد */}
                  {msg.reply && (
                    <div className="mt-3 bg-teal-50 border border-teal-200 rounded-xl p-3">
                      <div className="text-xs font-black text-teal-700 mb-1">↩️ رد الإدارة — {msg.repliedAt}</div>
                      <p className="text-sm text-teal-800">{msg.reply}</p>
                    </div>
                  )}
                  {/* نموذج الرد للإدارة */}
                  {!isParent && !msg.reply && replyId === msg.id && (
                    <div className="mt-3 flex gap-2">
                      <input value={replyText} onChange={e => setReplyText(e.target.value)}
                        placeholder="اكتب الرد هنا..."
                        className="flex-1 px-3 py-2 rounded-xl border-2 border-teal-300 text-sm focus:outline-none focus:border-teal-500"
                        style={{ fontFamily: "inherit" }} />
                      <button onClick={() => sendReply(msg.id)} className="bg-teal-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-teal-700">إرسال</button>
                      <button onClick={() => setReplyId(null)} className="bg-gray-100 text-gray-500 px-3 py-2 rounded-xl text-sm font-bold">✕</button>
                    </div>
                  )}
                  {!isParent && !msg.reply && replyId !== msg.id && (
                    <button onClick={() => { setReplyId(msg.id); setReplyText(""); }}
                      className="mt-2 text-xs text-teal-600 font-bold hover:underline">↩️ ردّ على هذه الرسالة</button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


function MonthlyReportPage({ teachers, attendance, week, weekArchive, classList, announcements, activities }) {
  const [reportType, setReportType] = useState("monthly"); // monthly | semester
  const [selectedMonth, setSelectedMonth] = useState(10);
  const [selectedYear, setSelectedYear] = useState(1448);
  const [semester, setSemester] = useState("الثالث");

  // دمج كل الأسابيع
  const allWeeks = [
    { id:"current", week, attendance, label: weekLabel(week) },
    ...(weekArchive||[]).map(w=>({ id:w.id, week:w.week, attendance:w.attendance, label:weekLabel(w.week) }))
  ];

  // تصفية الأسابيع حسب الشهر الهجري المختار
  const filteredWeeks = reportType === "monthly"
    ? allWeeks.filter(w => {
        const h = w.week.days[0]?.dateH || "";
        const parts = h.split("/");
        if (parts.length < 3) return false;
        return parseInt(parts[1]) === selectedMonth && parseInt(parts[2]) === selectedYear;
      })
    : allWeeks;

  const displayWeeks = filteredWeeks.length > 0 ? filteredWeeks : allWeeks.slice(0,1);

  // إحصائيات المعلمين
  const teacherStats = teachers.map((name, ti) => {
    let totalDays=0, absent=0, lateMorn=0, latePeriod=0, lateMins=0;
    displayWeeks.forEach(({attendance:att, week:w}) => {
      w.days.forEach((_,di) => {
        const r = att[ti]?.[di] || {};
        const st = r.status || "حاضر";
        totalDays++;
        if (st==="غائب") absent++;
        else if (st==="متأخر") {
          lateMins += parseInt(r.lateMinutes)||0;
          if (r.lateType==="حصص") latePeriod++;
          else lateMorn++;
        }
      });
    });
    const present = totalDays - absent - lateMorn - latePeriod;
    const rate = totalDays>0 ? Math.round((present/totalDays)*100) : 100;
    return { name, totalDays, absent, lateMorn, latePeriod, lateMins, present, rate };
  });

  const totalAbsent = teacherStats.reduce((s,t)=>s+t.absent,0);
  const totalLate   = teacherStats.reduce((s,t)=>s+t.lateMorn+t.latePeriod,0);
  const avgRate     = teacherStats.length>0 ? Math.round(teacherStats.reduce((s,t)=>s+t.rate,0)/teacherStats.length) : 100;
  const totalStudents = classList.reduce((s,c)=>s+c.students.filter(st=>st.name).length,0);

  const printReport = () => {
    const period = reportType==="monthly"
      ? HIJRI_MONTHS[selectedMonth-1]+" "+selectedYear+" هـ"
      : "الفصل "+semester+" "+selectedYear+" هـ";

    const rows = teacherStats.map((t,i) => {
      const rateColor = t.rate>=95?"#dcfce7":t.rate>=80?"#fef3c7":"#fee2e2";
      const rateText  = t.rate>=95?"#166534":t.rate>=80?"#92400e":"#991b1b";
      return `<tr style="background:${i%2===0?"#fff":"#f9fafb"}">
        <td style="padding:8px 12px;font-weight:600">${t.name}</td>
        <td style="text-align:center;color:#dc2626;font-weight:700">${t.absent||"—"}</td>
        <td style="text-align:center;color:#d97706;font-weight:700">${t.lateMorn||"—"}</td>
        <td style="text-align:center;color:#ea580c;font-weight:700">${t.latePeriod||"—"}</td>
        <td style="text-align:center;color:#64748b">${t.lateMins>0?t.lateMins+"د":"—"}</td>
        <td style="text-align:center;font-weight:700;color:#16a34a">${t.present}</td>
        <td style="text-align:center"><span style="background:${rateColor};color:${rateText};padding:3px 10px;border-radius:20px;font-weight:700;font-size:12px">${t.rate}%</span></td>
      </tr>`;
    }).join("");

    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8">
    <title>التقرير الشهري — ${period}</title>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
    <style>
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Cairo',sans-serif;direction:rtl;color:#1e293b;background:#fff;padding:20px}
      .header{background:linear-gradient(135deg,#0f4c75,#0d9488);color:white;padding:20px 24px;border-radius:12px;margin-bottom:20px}
      .header h1{font-size:20px;font-weight:900}
      .header p{font-size:13px;opacity:.8;margin-top:4px}
      .kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px}
      .kpi{background:#f8fafc;border-radius:10px;padding:12px;text-align:center;border:1px solid #e2e8f0}
      .kpi-num{font-size:24px;font-weight:900;margin-bottom:4px}
      .kpi-lbl{font-size:11px;color:#64748b;font-weight:600}
      table{width:100%;border-collapse:collapse;font-size:13px}
      th{background:#1e3a5f;color:white;padding:10px 12px;text-align:right;font-weight:700}
      tr:hover{background:#f0f9ff}
      .footer{text-align:center;margin-top:20px;font-size:10px;color:#94a3b8;border-top:1px solid #e2e8f0;padding-top:12px}
      @media print{@page{size:A4;margin:1.5cm}body{padding:0}}
    </style></head><body>
    <div class="header">
      <h1>🏫 ${SP.name}</h1>
      <p>تقرير الحضور والغياب — ${period} | ${displayWeeks.length} أسبوع | إجمالي الأيام: ${teacherStats[0]?.totalDays||0} يوم لكل معلم</p>
    </div>
    <div class="kpi-grid">
      <div class="kpi"><div class="kpi-num" style="color:#22c55e">${avgRate}%</div><div class="kpi-lbl">معدل الحضور</div></div>
      <div class="kpi"><div class="kpi-num" style="color:#ef4444">${totalAbsent}</div><div class="kpi-lbl">إجمالي الغياب</div></div>
      <div class="kpi"><div class="kpi-num" style="color:#f59e0b">${totalLate}</div><div class="kpi-lbl">إجمالي التأخر</div></div>
      <div class="kpi"><div class="kpi-num" style="color:#3b82f6">${teachers.length}</div><div class="kpi-lbl">عدد المعلمين</div></div>
    </div>
    <table>
      <thead><tr>
        <th>اسم المعلم / الإداري</th>
        <th style="text-align:center">غياب</th>
        <th style="text-align:center">تأخر صباحي</th>
        <th style="text-align:center">تأخر حصص</th>
        <th style="text-align:center">الدقائق</th>
        <th style="text-align:center">حضور</th>
        <th style="text-align:center">نسبة الحضور</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="footer">
      ${SP.name} — بوابة الإدارة الإلكترونية © ١٤٤٨ هـ |
      تاريخ الطباعة: ${new Date().toLocaleDateString("ar-SA")}
    </div>
    <script>window.onload=()=>window.print()</script>
    </body></html>`);
  };

  return (
    <div dir="rtl">
      {/* رأس الصفحة */}
      <div className="rounded-b-2xl overflow-hidden mb-6 shadow-xl" style={{background:"linear-gradient(135deg,#0f4c75,#1B6CA8)"}}>
        <div className="p-6 text-white">
          <h2 className="text-2xl font-black mb-1">📋 التقرير الشهري والفصلي</h2>
          <p className="opacity-80 text-sm">تقارير متكاملة جاهزة للطباعة للمشرف والإدارة</p>
        </div>
      </div>

      {/* إعدادات التقرير */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-5">
        <h3 className="font-black text-gray-800 mb-4 text-sm">⚙️ إعدادات التقرير</h3>

        {/* نوع التقرير */}
        <div className="flex gap-3 mb-4">
          {[{v:"monthly",l:"📅 شهري"},{v:"semester",l:"📚 فصلي"}].map(t=>(
            <button key={t.v} onClick={()=>setReportType(t.v)}
              className={"flex-1 py-2.5 rounded-xl text-sm font-black border-2 transition-all " +
                (reportType===t.v?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-600 border-gray-200 hover:border-blue-300")}>
              {t.l}
            </button>
          ))}
        </div>

        {reportType==="monthly" ? (
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className={cx.label}>الشهر الهجري</label>
              <select value={selectedMonth} onChange={e=>setSelectedMonth(Number(e.target.value))}
                className={cx.input} style={{fontFamily:"inherit"}}>
                {HIJRI_MONTHS.map((m,i)=><option key={i+1} value={i+1}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className={cx.label}>السنة الهجرية</label>
              <select value={selectedYear} onChange={e=>setSelectedYear(Number(e.target.value))}
                className={cx.input} style={{fontFamily:"inherit"}}>
                {Array.from({length:10},(_,i)=>1444+i).map(y=><option key={y} value={y}>{y} هـ</option>)}
              </select>
            </div>
            <div className="flex items-end">
              <div className="w-full bg-blue-50 border border-blue-200 rounded-xl px-3 py-2 text-xs text-blue-700 font-bold text-center">
                {filteredWeeks.length} أسبوع مطابق
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={cx.label}>الفصل الدراسي</label>
              <select value={semester} onChange={e=>setSemester(e.target.value)}
                className={cx.input} style={{fontFamily:"inherit"}}>
                <option>الأول</option><option>الثاني</option><option>الثالث</option>
              </select>
            </div>
            <div>
              <label className={cx.label}>السنة الهجرية</label>
              <select value={selectedYear} onChange={e=>setSelectedYear(Number(e.target.value))}
                className={cx.input} style={{fontFamily:"inherit"}}>
                {Array.from({length:5},(_,i)=>1445+i).map(y=><option key={y} value={y}>{y} هـ</option>)}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* معاينة الإحصائيات */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          {icon:"📅",label:"أسابيع في التقرير",value:displayWeeks.length,color:"#3b82f6",bg:"#eff6ff"},
          {icon:"✅",label:"معدل الحضور",value:avgRate+"%",color:avgRate>=90?"#22c55e":avgRate>=80?"#f59e0b":"#ef4444",bg:avgRate>=90?"#dcfce7":avgRate>=80?"#fef3c7":"#fee2e2"},
          {icon:"❌",label:"إجمالي الغياب",value:totalAbsent,color:"#dc2626",bg:"#fee2e2"},
          {icon:"⚠️",label:"إجمالي التأخر",value:totalLate,color:"#d97706",bg:"#fef3c7"},
        ].map(s=>(
          <div key={s.label} className="rounded-2xl p-4 text-center" style={{background:s.bg}}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-2xl font-black" style={{color:s.color}}>{s.value}</div>
            <div className="text-xs font-bold opacity-70" style={{color:s.color}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* جدول المعلمين */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 mb-5">
        <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between" style={{background:"#1e3a5f"}}>
          <h3 className="font-black text-white text-sm">📊 تفاصيل الحضور</h3>
          <span className="text-xs text-blue-200">{displayWeeks.length} أسبوع — {teacherStats[0]?.totalDays||0} يوم لكل معلم</span>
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
                <th className="px-3 py-3 text-center text-xs font-black text-green-600">حضور</th>
                <th className="px-3 py-3 text-center text-xs font-black text-blue-600">النسبة</th>
              </tr>
            </thead>
            <tbody>
              {teacherStats.sort((a,b)=>b.absent-a.absent).map((t,i)=>{
                const rc=t.rate>=95?"bg-green-100 text-green-700":t.rate>=80?"bg-amber-100 text-amber-700":"bg-red-100 text-red-700";
                return (
                  <tr key={t.name} className={i%2===0?"":"bg-gray-50"}>
                    <td className="px-4 py-3 font-bold text-gray-800 text-sm">{t.name}</td>
                    <td className="px-3 py-3 text-center font-black text-red-600">{t.absent||"—"}</td>
                    <td className="px-3 py-3 text-center font-black text-amber-600">{t.lateMorn||"—"}</td>
                    <td className="px-3 py-3 text-center font-black text-orange-600">{t.latePeriod||"—"}</td>
                    <td className="px-3 py-3 text-center text-gray-400 text-xs">{t.lateMins>0?t.lateMins+"د":"—"}</td>
                    <td className="px-3 py-3 text-center font-black text-green-600">{t.present}</td>
                    <td className="px-3 py-3 text-center"><span className={"text-xs font-black px-2 py-1 rounded-full "+rc}>{t.rate}%</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* زر الطباعة */}
      <button onClick={printReport}
        className="w-full py-4 rounded-2xl text-white font-black text-base shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
        style={{background:"linear-gradient(135deg,#0f4c75,#0d9488)"}}>
        🖨️ طباعة التقرير / حفظ PDF
        <span className="text-sm opacity-70 font-normal">جاهز للمشرف والإدارة</span>
      </button>
    </div>
  );
}


const MA_LATE_REASONS = ["بُعد السكن", "تأخر المواصلات / الباص", "ازدحام مروري", "الاستيقاظ المتأخر", "تأخر ولي الأمر في إيصاله", "ظرف عائلي", "عذر صحي", "بدون عذر"];

const MA_LOCK = "school-mattend-lock";

const MX_CSS = `
.mx-split{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:640px){.mx-split{grid-template-columns:1fr}}
.mx-z{border-radius:20px;padding:10px;min-height:90px}
.mx-z.pd{background:linear-gradient(180deg,#fff1f2,#fff);border:2px dashed #fca5a5}
.mx-z.dn{background:linear-gradient(180deg,#f0fdf4,#fff);border:2px solid #bbf7d0}
.mx-z .zh{font-size:12.5px;font-weight:900;margin-bottom:8px;display:flex;align-items:center;gap:6px}
.mx-z.pd .zh{color:#b91c1c}.mx-z.dn .zh{color:#15803d}
.mx-z .zh b{border-radius:999px;padding:0 9px;color:#fff;font-size:12px}
.mx-z.pd .zh b{background:#dc2626}.mx-z.dn .zh b{background:#16a34a}
.mx-z .zt{display:flex;flex-wrap:wrap;gap:10px}
.ze{font-size:12.5px;font-weight:800;color:#94a3b8;padding:10px}
.mx-t{position:relative;width:118px;display:grid;justify-items:center;gap:3px;padding:24px 8px 10px;border-radius:22px;background:#fff;cursor:pointer;font-family:inherit;transition:transform .18s,box-shadow .18s;border:2px solid transparent}
.mx-t:hover{transform:translateY(-3px)}
.mx-t.dn{border-color:color-mix(in srgb,var(--c) 30%,#fff);background:linear-gradient(170deg,var(--soft),#fff 70%);box-shadow:0 14px 24px -20px var(--c)}
.mx-t.pd{border-color:#fca5a5;background:linear-gradient(170deg,#fee2e2,#fff 75%);box-shadow:0 14px 24px -18px #dc2626}
.mx-t.on{box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 30%,transparent),0 16px 26px -18px var(--c)}
.mx-t.hot{border-color:#dc2626}
.mx-t .st{position:absolute;top:6px;inset-inline:6px;border-radius:999px;font-size:10px;font-weight:900;padding:1px 6px;text-align:center;display:flex;align-items:center;justify-content:center;gap:4px}
.mx-t.dn .st{background:#dcfce7;color:#15803d}.mx-t.pd .st{background:#dc2626;color:#fff}
.mx-t .dt{width:7px;height:7px;border-radius:50%;background:#fff;animation:mxBl 1.1s infinite}
@keyframes mxBl{50%{opacity:.2}}
.mx-t .gg{position:relative;width:64px;height:64px;display:grid;place-items:center}
.mx-t .gg svg{position:absolute;inset:0;transform:rotate(-90deg)}
.mx-t .gg .bg{fill:none;stroke:color-mix(in srgb,var(--c) 14%,#fff);stroke-width:6}
.mx-t .gg .fg{fill:none;stroke:var(--rc);stroke-width:6;stroke-linecap:round;transition:stroke-dasharray .6s}
.mx-t .gg b{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:22px;font-weight:900;background:radial-gradient(circle at 32% 28%,color-mix(in srgb,var(--c) 65%,#fff),var(--c) 60%,color-mix(in srgb,var(--c) 70%,#000));box-shadow:inset 0 -3px 6px rgba(0,0,0,.15)}
.mx-t.pd .gg b{background:radial-gradient(circle at 32% 28%,#fca5a5,#dc2626 60%,#7f1d1d)}
.mx-t .lb{font-size:12.5px;font-weight:900;color:var(--c)}
.mx-t.pd .lb{color:#b91c1c}
.mx-t .ct{display:flex;gap:4px;font-size:10.5px;font-weight:900}
.mx-t .ct span{border-radius:8px;padding:1px 6px}
.mx-t .ct .n{background:#f1f5f9;color:#475569}
.mx-t .ct .a{background:#dc2626;color:#fff}.mx-t .ct .a.z{background:#16a34a}.mx-t .ct .a.w{background:#fecaca;color:#b91c1c}
.mx-t .pc{font-size:10.5px;font-weight:800;color:#64748b}
.mx-t .tg{font-size:10px;font-weight:900}
.mx-t .hf{position:absolute;top:-10px;left:-6px;background:linear-gradient(135deg,#ef4444,#991b1b);color:#fff;border-radius:999px;padding:1px 7px;font-size:10.5px;font-weight:900}
.mx-rep{border-radius:24px;padding:14px;background:linear-gradient(180deg,#0f2847,#14365f);color:#fff;display:grid;gap:12px;box-shadow:0 20px 40px -26px #0f2847}
.mx-rep .rh{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px;border-bottom:1px solid rgba(201,162,39,.45);padding-bottom:8px}
.mx-rep .rh span{font-size:17px;font-weight:900;color:#f5d77a}.mx-rep .rh small{font-size:12px;font-weight:700;opacity:.85}
.mx-kp{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
@media(max-width:560px){.mx-kp{grid-template-columns:repeat(2,1fr)}}
.mx-kp div{border-radius:16px;padding:10px;background:rgba(255,255,255,.08);border:1px solid rgba(201,162,39,.35);display:grid;justify-items:center}
.mx-kp b{font-size:24px;font-weight:900}.mx-kp span{font-size:11.5px;font-weight:800;opacity:.85}
.mx-kp .r b{color:#fca5a5}.mx-kp .g b{color:#86efac}
.mx-tb{overflow-x:auto;border-radius:14px;background:#fff}
.mx-tb table{width:100%;border-collapse:collapse;color:#1e293b;font-size:12.5px;font-weight:800}
.mx-tb th{background:#c9a227;color:#0f2847;padding:7px 6px;font-weight:900}
.mx-tb td{padding:7px 6px;text-align:center;border-bottom:1px solid #eef2f6}
.mx-tb td:first-child{text-align:right;white-space:nowrap}
.mx-tb td i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-inline-end:6px}
.mx-tb td.ab{color:#b91c1c;font-weight:900}
.mx-tb tr.tt td{background:#0f2847;color:#f5d77a;font-weight:900;border:none}
.mx-tb .pb{display:inline-flex;align-items:center;gap:6px;direction:ltr}
.mx-tb .pb i{height:8px;border-radius:9px;display:block;flex:none;margin:0}
.mx-tb .pb em{font-style:normal}
.mx-bw{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:640px){.mx-bw{grid-template-columns:1fr}}
.mx-bw .bx{border-radius:16px;padding:10px;background:#fff;color:#1e293b;display:grid;gap:6px;align-content:start}
.mx-bw .bx.g{border-top:5px solid #16a34a}.mx-bw .bx.r{border-top:5px solid #dc2626}
.mx-bw .bh{font-weight:900;font-size:13.5px}
.mx-rk{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:800}
.mx-rk .no{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;color:#fff;font-weight:900;flex:none;font-size:13px}
.mx-rk b{min-width:64px}
.mx-rk .br{flex:1;height:8px;border-radius:9px;background:#f1f5f9;overflow:hidden;direction:ltr}
.mx-rk .br i{display:block;height:100%;border-radius:9px}
.mx-rk .v{font-weight:900;min-width:38px;text-align:center}
.mx-rk small{color:#64748b;font-weight:800;white-space:nowrap}
`;

function MorningAttendancePage({ mode = "admin", onBack, section = "take", initTab }) {
  const [absAct, setAbsAct] = useState(false);
  const isT = mode === "teacher";
  const isStats = !isT && section === "stats";
  const [tab, setTab] = useState(isStats ? (initTab || "stats") : "take");
  const [counts, setCounts] = useState([6, 4, 4]);
  const [rosters, setRosters] = useState({});        // ck -> {students:[{id,name}]}
  const [dateK, setDateK] = useState(() => isStats ? maWorkDay() : maKey(new Date()));
  const [day, setDay] = useState({});                 // ck -> record for dateK
  const [ck, setCk] = useState(null);
  const [absent, setAbsent] = useState({});           // working set: id -> true
  const [teacher, setTeacher] = useState("");
  const [teachers, setTeachers] = useState(typeof FG_TEACHERS_DEFAULT !== "undefined" ? FG_TEACHERS_DEFAULT : []);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [idx, setIdx] = useState(null);               // archive index
  const [imp, setImp] = useState(null);               // import preview
  const [mgCk, setMgCk] = useState(null);
  const [archQ, setArchQ] = useState("");
  const fileRef = useRef(null);
  const [tick, setTick] = useState(Date.now());
  const [me, setMe] = useState(null);                 // المعلم الداخل بسجله المدني {name, hash}
  const [myTT, setMyTT] = useState(null);             // فصول المعلم من الجدول {ti, mine:[ck], p2:[ck], subs:[ck]}
  const [showAllCls, setShowAllCls] = useState(false);
  const [nidIn, setNidIn] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [editing, setEditing] = useState(null);       // {reason} عند فتح التعديل
  const [editAsk, setEditAsk] = useState(null);       // نافذة سبب التعديل {r, other}
  const [staffImp, setStaffImp] = useState(null);
  const [late, setLate] = useState([]);               // تأخر اليوم
  const [wkLate, setWkLate] = useState(null);
  const [lateQ, setLateQ] = useState("");
  const [lk, setLk] = useState({ mode: "open", at: "09:00", day: "", open: "" }); // إقفال إدخال الغياب للمعلمين (بيد المدير)
  useEffect(() => { const f = async () => { const v = await maGet(MA_LOCK); if (v && typeof v === "object") setLk(p => ({ ...p, ...v })); }; f(); const t = setInterval(f, 20000); return () => clearInterval(t); }, []);
  const [lateCk, setLateCk] = useState("");
  const [lateStart, setLateStart] = useState("06:45");
  const [lateAdd, setLateAdd] = useState(null);       // {s, time, reason, home}
  const staffRef = useRef(null);
  const [deadline, setDeadline] = useState("08:30");
  const [wkStart, setWkStart] = useState(null);       // مفتاح يوم الأحد
  const [wk, setWk] = useState(null);                 // { dk: {ck: rec} }
  const notified = useRef({});
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3200); };
  const classes = maClasses(counts);
  const D = maDate(dateK);

  useEffect(() => {
    (async () => {
      const [meta, ros, ft] = await Promise.all([maGet(MA_META), maGet(MA_ROSTER), maGet("formative-teachers")]);
      if (meta && Array.isArray(meta.counts)) setCounts(meta.counts.map(n => +n || 0));
      if (meta && meta.deadline) setDeadline(meta.deadline);
      if (meta && meta.lateStart) setLateStart(meta.lateStart);
      setRosters(ros && typeof ros === "object" ? ros : {});
      if (Array.isArray(ft) && ft.length) setTeachers(ft);
      try { const t = localStorage.getItem("ma-teacher"); if (t) setTeacher(t); } catch {}
      try { const m = JSON.parse(localStorage.getItem("ma-me") || "null"); if (m && m.name && (m.day === maKey(new Date()) || (m.exp && m.exp > Date.now()))) setMe(m); } catch {}
      const lic = await maGet(LIC_NODE);
      const licNames = lic && typeof lic === "object" ? Object.values(lic).filter(r => r && r.name).map(r => r.name) : [];
      if (licNames.length) setTeachers(p => [...new Set([...licNames, ...p])].sort((a, b) => a.localeCompare(b, "ar")));
      setLoading(false);
    })();
  }, []);
  useEffect(() => { (async () => { const d = await maGet(`${MA_ATT}/${dateK}`); setDay(maNormDay(d)); })(); }, [dateK]);
  const followToday = useRef(true);
  useEffect(() => { const f = () => { const t = isStats ? maWorkDay() : maKey(new Date()); if (followToday.current) setDateK(d => d === t ? d : t); }; f(); document.addEventListener("visibilitychange", f); window.addEventListener("focus", f); return () => { document.removeEventListener("visibilitychange", f); window.removeEventListener("focus", f); }; }, []);
  useEffect(() => {
    const t = setInterval(async () => {
      setTick(Date.now());
      const today = isStats ? maWorkDay() : maKey(new Date());
      // الرابط نفسه كل يوم: يتحول التاريخ تلقائياً لليوم الجديد (وفي الإجازة تعرض الإحصائية آخر يوم دوام)
      if (followToday.current && today !== dateK) { setDateK(today); setCk(null); return; }
      if (dateK === today && !isT) { const d = maNormDay(await maGet(`${MA_ATT}/${dateK}`)); setDay(p => JSON.stringify(p) === JSON.stringify(d) ? p : d); }
    }, 30000);
    return () => clearInterval(t);
  }, [dateK, isT]);
  // عند اختيار فصل: تحميل التحضير المحفوظ أو البدء بالجميع حاضر
  useEffect(() => {
    if (!ck) return;
    const rec = day[ck];
    setAbsent(rec ? Object.fromEntries((rec.absent || []).map(a => [a.id, true])) : {});
    setEditing(null);
  }, [ck, dateK, day[ck]?.savedAt]);

  const studentsOf = k => { const r = rosters[k]; return maArr(r && r.students).filter(x => x && x.id && x.name); };
  const cur = ck ? studentsOf(ck).filter(x => !x.add || x.add <= dateK) : []; // الطالب المضاف لا يظهر في تحضير أيام قبل إضافته
  const absCount = Object.keys(absent).filter(id => absent[id] && cur.some(s => s.id === id)).length;

  // ── الحفظ والاعتماد
  const approver = isT ? (me?.name || "") : teacher;
  const saveAttendance = async () => {
    if (tLocked) { alert("🔒 أُقفل إدخال الغياب لهذا اليوم من قِبل إدارة المدرسة — راجع وكيل المدرسة"); return; }
    if (!approver) { alert(isT ? "سجّل دخولك بالسجل المدني" : "اختر اسم المعتمِد"); return; }
    if (!cur.length) { alert("لا يوجد طلاب في هذا الفصل"); return; }
    const prev = day[ck];
    if (prev && !editing) { alert("التحضير معتمد — اضغط «تعديل الغياب» واذكر السبب"); return; }
    setBusy(true);
    const now = new Date();
    const tm = now.toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" });
    const absList = cur.filter(s => absent[s.id]).map(s => ({ id: s.id, name: s.name }));
    const rec = prev
      ? { ...prev, total: cur.length, absent: absList, savedAt: now.getTime(), lastEditBy: approver, lastEditTime: tm,
          edits: [...(Array.isArray(prev.edits) ? prev.edits : []), { by: approver, role: isT ? "معلم" : "الإدارة", reason: editing.reason, at: now.getTime(), time: tm, before: (prev.absent || []).length, after: absList.length }] }
      : { ck, date: dateK, dayName: maDay(D), hijri: maHijri(D), total: cur.length, absent: absList, teacher: approver, byId: isT && me?.hash ? me.hash.slice(0, 12) : "", savedAt: now.getTime(), time: tm };
    const ok = await maPut(`${MA_ATT}/${dateK}/${ck}`, rec);
    if (ok) {
      sidxAbs(dateK, ck, absList.map(a => a.id), prev ? maArr(prev.absent).map(a => a && a.id) : []).catch(() => {});
      const nd = { ...day, [ck]: rec }; setDay(nd);
      const vals = Object.values(nd);
      await maPut(`${MA_IDX}/${dateK}`, { date: dateK, hijri: maHijri(D), dayName: maDay(D), classes: vals.length, total: vals.reduce((a, r) => a + (r.total || 0), 0), absent: vals.reduce((a, r) => a + (r.absent || []).length, 0), names: vals.flatMap(r => (r.absent || []).map(a => ({ n: a.name, c: r.ck }))) });
      setIdx(null);
      if (!isT) { try { localStorage.setItem("ma-teacher", teacher); } catch {} }
      setEditing(null);
      toast(prev ? `✏️ تم حفظ التعديل (${editing?.reason || ""}) — الغائبون: ${maAr(rec.absent.length)}` : `✅ تم اعتماد تحضير ${maClassName(ck)} — الغائبون: ${maAr(rec.absent.length)}`);
    } else alert("⚠️ تعذّر الحفظ — تحقق من الاتصال وأعد المحاولة");
    setBusy(false);
  };

  // ── دخول المعلم بالسجل المدني (نفس بصمة سجل الرخصة المهنية)
  const loginT = async () => {
    const n = licNormId(nidIn);
    if (n.length !== 10) { setLoginErr("أدخل رقم السجل المدني كاملاً (١٠ أرقام)"); return; }
    setBusy(true); setLoginErr("");
    const h = await licHash(n);
    const lic = await maGet(LIC_NODE);
    const r = lic && typeof lic === "object" ? Object.values(lic).find(x => x && x.idHash === h) : null;
    setBusy(false);
    if (!r) { setLoginErr("رقم السجل المدني غير مسجّل — يرجى مراجعة وكيل شؤون الطلاب"); return; }
    const m = { name: r.name, hash: h, day: maKey(new Date()), exp: Date.now() + 30 * 864e5 };
    setMe(m); setNidIn("");
    try { localStorage.setItem("ma-me", JSON.stringify(m)); } catch {}
  };
  const logoutT = () => { setMe(null); setCk(null); setMyTT(null); setShowAllCls(false); try { localStorage.removeItem("ma-me"); } catch {} };
  // ربط المعلم بفصوله من الجدول المدرسي (حصته الثانية اليوم + فصوله + حصص الاحتياط)
  useEffect(() => { if (!isT || !me) return; let alive = true; (async () => { try {
    const tdk = maKey(new Date()); const [tt, tl, tab] = await Promise.all([maGet(TT_NODE), maGet(`${TT_LOG}/${tdk}`), maGet(`${TT_ABS}/${tdk}`)]); const T = ttFresh(tt); const ti = sttFindMe(T, me.name); if (ti < 0) { if (alive) setMyTT({ ti: -1 }); return; }
    const di = ttDayIdx(T, new Date()); const cks = Object.keys(T.C); const mine = cks.filter(ck => T.C[ck].some(d => d.some(c => c && c[1] === ti)));
    const p2 = di >= 0 ? cks.filter(ck => T.C[ck][di] && T.C[ck][di][1] && T.C[ck][di][1][1] === ti) : [];
    const absL = Object.values(ptObj(tab)).filter(x => x && x.ti != null).sort((x, y) => (x.o || 0) - (y.o || 0)).map(x => +x.ti); const plan = di >= 0 ? sttPlan(T, di, absL, ptObj(tl), ttAbsRng(tab), (await sttWkLoad(T, tdk))) : {};
    const subs = di >= 0 ? cks.filter(ck => { const k = ttK(di, 1, ck); const v = ptObj(tl)[k]; return (v && v.st === "sub" && +v.sub === ti) || (!v && plan[k] && plan[k].sub === ti); }) : [];
    if (alive) setMyTT({ ti, mine, p2, subs });
  } catch { if (alive) setMyTT({ ti: -1 }); } })(); return () => { alive = false; }; }, [isT, me && me.name]);
  // استيراد المعلمين (السجل المدني) من تقرير الحضور — يُحفظ في نفس سجل الرخصة المهنية
  const onStaff = async (e) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    try { const list = (await licParseStaffFile(f)).filter(x => /معلم/.test(x.job) || !x.job); if (!list.length) { alert("لم أجد عمودَي «السجل المدني» و«الإسم»"); return; } setStaffImp(list); }
    catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); }
  };
  const doStaffImport = async () => {
    setBusy(true);
    const lic = await maGet(LIC_NODE);
    const recs = lic && typeof lic === "object" ? Object.values(lic).filter(Boolean) : [];
    let added = 0, linked = 0;
    for (const x of staffImp) {
      const h = await licHash(x.nid);
      let r = recs.find(y => y.idHash === h) || recs.find(y => !y.idHash && y.name === x.name);
      if (r) { if (r.idHash !== h) { r.idHash = h; r.id4 = x.nid.slice(-4); await dbFirebasePut(`${LIC_NODE}/${r.id}`, r); linked++; } }
      else { r = { id: licId(), name: x.name, spec: "", years: "", hasLicense: null, reasons: [], reasonText: "", expected: "", hasImg: false, idHash: h, id4: x.nid.slice(-4) }; recs.push(r); await dbFirebasePut(`${LIC_NODE}/${r.id}`, r); added++; }
    }
    await dbFirebasePut("school-license2-meta", { year: "1448", migrated: true, ...(await maGet("school-license2-meta") || {}) });
    setTeachers(p => [...new Set([...recs.map(r => r.name), ...p])].sort((a, b) => a.localeCompare(b, "ar")));
    setBusy(false); setStaffImp(null);
    toast(`✅ المعلمون المسجّلون بالسجل المدني: ${maAr(recs.filter(r => r.idHash).length)} (${maAr(added)} جديد، ${maAr(linked)} رُبط)`);
  };

  // ── إدارة الفصول
  const saveRoster = async (k, students) => {
    const r = { ck: k, students, updated: Date.now() };
    setRosters(p => ({ ...p, [k]: r }));
    const ok = await maPut(`${MA_ROSTER}/${k}`, r);
    if (!ok) toast("⚠️ تعذّر حفظ الفصل");
    return ok;
  };
  const onFiles = async (e) => {
    const files = [...(e.target.files || [])]; e.target.value = "";
    if (!files.length) return;
    setBusy(true);
    const out = (await ptReadRosters(files)).map(x => ({ ...x, detected: x.auto }));
    setBusy(false); setImp(out);
  };
  const doImport = async () => {
    const bad = imp.filter(x => x.names.length && !x.ck);
    if (bad.length) { alert("حدّد الفصل لكل ملف قبل التثبيت"); return; }
    setBusy(true); const plan = await rosPlan(rosters, rosItems(imp), impDk || maKey(new Date()), { keep: impKeep }); setBusy(false); setImpPlan(plan); // معاينة التغييرات أولاً
  };
  const [impPlan, setImpPlan] = useState(null); const [impDk, setImpDk] = useState(""); const [impKeep, setImpKeep] = useState(true);
  const applyImport = async () => {
    setBusy(true); const { done, ok } = await rosApply(rosters, impPlan, trWho() || teacher || "الإدارة"); setRosters(p => ({ ...p, ...done })); setBusy(false);
    toast(ok ? `✅ تم تحديث السجل — ${rosSum(impPlan.rep)}${impPlan.nq && (impPlan.nq.add || impPlan.nq.upd) ? ` • قائمة الاختبارات: +${maAr(impPlan.nq.add)} وتحديث ${maAr(impPlan.nq.upd)}` : ""}` : "⚠️ تعذّر حفظ بعض الفصول"); setImpPlan(null); setImp(null); loadRosLeft();
  };
  // ── السجل الموحّد: الخارجون من الكشوف + سجل التحديثات
  const [rosLeft, setRosLeft] = useState({}); const [rosHist, setRosHist] = useState(null); const [gq, setGq] = useState(""); const [addF, setAddF] = useState(null);
  const loadRosLeft = async () => setRosLeft(ptObj(await maGet(ROS_LEFT)));
  useEffect(() => { if (tab === "manage") loadRosLeft(); }, [tab]);
  const who = () => trWho() || teacher || "الإدارة";
  const renameStu = async (s, k) => { const v = window.prompt("تعديل اسم الطالب:", s.name); if (!v || !v.trim() || v.trim() === s.name) return; if (await saveRoster(k, studentsOf(k).map(x => x.id === s.id ? { ...x, name: v.trim(), on: [...maArr(x.on), x.name] } : x))) { rosLog(who(), `تعديل اسم: ${s.name} ← ${v.trim()}`, "ren"); toast("✅ تم تعديل الاسم — سجله كما هو"); } };
  const setStuId = async (s, k) => { const v = window.prompt(`رقم السجل المدني للطالب «${s.name}» (١٠ أرقام):`, ""); if (v == null) return; const n = licNormId(v); if (n.length !== 10) { alert("الرقم يجب أن يكون ١٠ أرقام"); return; } const h = await stuHash(n); const dup = rosAllOf(rosters).find(x => x.s.nh === h && x.s.id !== s.id); if (dup) { alert(`هذا الرقم مسجّل للطالب «${dup.s.name}» في ${maClassName(dup.ck)}`); return; } if (await saveRoster(k, studentsOf(k).map(x => x.id === s.id ? { ...x, nh: h, n4: n.slice(-4) } : x))) toast("🪪 رُبط الطالب برقم هويته"); };
  const outStu = async (s, k) => { if (!window.confirm(`إخراج «${s.name}» من ${maClassName(k)}؟\n• يبقى غيابه وتأخره محفوظاً في التقارير\n• يُستعاد سجله تلقائياً إن عاد في كشف نور أو أعدته يدوياً`)) return; await maPut(`${ROS_LEFT}/${s.id}`, { ...s, ck: k, left: maKey(new Date()), by: who(), why: "إخراج يدوي" }); if (await saveRoster(k, studentsOf(k).filter(x => x.id !== s.id))) { rosLog(who(), `إخراج ${s.name} من ${maClassName(k)}`, "out"); loadRosLeft(); toast("📤 أُخرج الطالب — سجله محفوظ"); } };
  const backStu = async (s, to) => { if (!to) return; const { ck: _c, left: _l, by: _b, why: _w, back: _k, ...st } = s; const dk = maKey(new Date()); const n = { ...st, mv: [...maArr(st.mv), { f: s.ck || "", t: to, d: dk, r: 1 }] }; if (await saveRoster(to, [...studentsOf(to), n].sort((a, b) => a.name.localeCompare(b.name, "ar")))) { await maPut(`${ROS_LEFT}/${s.id}/back`, dk); rosLog(who(), `إعادة ${s.name} إلى ${maClassName(to)}`, "back"); loadRosLeft(); toast(`↩️ أُعيد ${s.name} بسجله السابق`); } };
  const addStu = async () => { const nm = String(addF.name || "").trim(); if (!nm || !addF.ck) return; const all = rosAllOf(rosters); const same = all.find(x => rosNN(x.s.name) === rosNN(nm)); if (same && !window.confirm(`يوجد طالب بنفس الاسم في ${maClassName(same.ck)} — هل تريد إضافته طالباً جديداً؟\n(لنقله استخدم «نقل»)`)) return;
    const st = { id: maId(), name: nm, add: addF.dk || maKey(new Date()) }; const n = licNormId(addF.nid || ""); if (n.length === 10) { const h = await stuHash(n); const dup = all.find(x => x.s.nh === h); if (dup) { alert(`رقم الهوية مسجّل للطالب «${dup.s.name}» في ${maClassName(dup.ck)} — استخدم «نقل» بدل الإضافة`); return; } st.nh = h; st.n4 = n.slice(-4); }
    if (await saveRoster(addF.ck, [...studentsOf(addF.ck), st].sort((a, b) => a.name.localeCompare(b.name, "ar")))) { rosLog(who(), `إضافة ${nm} إلى ${maClassName(addF.ck)} (يُحتسب من ${st.add})`, "add"); toast("✅ أُضيف الطالب — يبدأ احتسابه من تاريخ إضافته"); setAddF({ ...addF, name: "", nid: "" }); } };
  const moveStudent = async (s, from, to) => {
    if (!to || to === from) return;
    if (!window.confirm(`نقل «${s.name}» من ${maClassName(from)} إلى ${maClassName(to)}؟\nينتقل معه سجل غيابه وتأخره كاملاً.`)) return;
    const n = { ...s, mv: [...maArr(s.mv), { f: from, t: to, d: maKey(new Date()) }] };
    if (!(await saveRoster(to, [...studentsOf(to).filter(x => x.id !== s.id), n].sort((a, b) => a.name.localeCompare(b.name, "ar"))))) return; // الإضافة أولاً ثم الإزالة: لا يضيع الطالب لو انقطع الاتصال
    await saveRoster(from, studentsOf(from).filter(x => x.id !== s.id));
    rosLog(trWho() || teacher || "الإدارة", `نقل ${s.name}: ${maClassName(from)} ← ${maClassName(to)}`, "move");
    toast(`🔀 نُقل ${s.name} إلى ${maClassName(to)} بسجله كاملاً`);
  };
  const saveCounts = (c) => { setCounts(c); maPut(MA_META, { counts: c, deadline, lateStart }); };
  const saveDeadline = (d) => { setDeadline(d); maPut(MA_META, { counts, deadline: d, lateStart }); };
  const saveLateStart = (t) => { setLateStart(t); maPut(MA_META, { counts, deadline, lateStart: t }); };
  // ── التأخر الصباحي
  const loadLate = async () => { const d = await maGet(`${MA_LATE}/${dateK}`); setLate(d && typeof d === "object" ? Object.values(d).filter(x => x && x.id).sort((a, b) => String(a.time).localeCompare(String(b.time))) : []); };
  const lateMinutes = t => { const [h, m] = String(t || "").split(":").map(Number); const [sh, sm] = String(lateStart).split(":").map(Number); return Math.max(0, (h * 60 + m) - (sh * 60 + sm)); };
  const saveLate = async () => {
    const x = lateAdd; if (!x || !x.time) return;
    setBusy(true);
    // مكان السكن يُحفظ مع الطالب في الفصل
    if ((x.home || "") !== (x.s.home || "")) await saveRoster(x.s.ck, studentsOf(x.s.ck).map(y => y.id === x.s.id ? { ...y, home: x.home } : y));
    const e = { id: x.s.id, name: x.s.name, ck: x.s.ck, time: x.time, mins: lateMinutes(x.time), reason: x.reason || "", home: x.home || "", by: teacher || "الإدارة", at: Date.now() };
    const ok = await maPut(`${MA_LATE}/${dateK}/${x.s.id}`, e);
    if (ok) fbPatch({ [`${SIDX}/${x.s.id}/l/${dateK}`]: { t: e.time || "", m: +e.mins || 0, r: e.reason || "", n: "" } }).catch(() => {});
    setBusy(false);
    if (!ok) { alert("⚠️ تعذّر الحفظ"); return; }
    setLate(p => [...p.filter(y => y.id !== e.id), e].sort((a, b) => String(a.time).localeCompare(String(b.time))));
    setLateAdd(null); setLateQ(""); toast(`🌅 سُجّل تأخر ${e.name} (${maAr(e.mins)} دقيقة)`);
  };
  const delLate = async (e) => { if (!window.confirm(`حذف تأخر ${e.name}؟`)) return; try { await fetch(`${FIREBASE_URL}/school/${MA_LATE}/${dateK}/${e.id}.json`, { method: "DELETE" }); fbPatch({ [`${SIDX}/${e.id}/l/${dateK}`]: null }); } catch {} setLate(p => p.filter(y => y.id !== e.id)); };
  const setHome = async (k, sid, home) => { await saveRoster(k, studentsOf(k).map(y => y.id === sid ? { ...y, home } : y)); };

  // ── الطباعة
  const header = (title) => {
    const logo = typeof SCHOOL_LOGO !== "undefined" ? `<img src="${SCHOOL_LOGO}" class="lg">` : "";
    return `<div class="hd"><div><b>المملكة العربية السعودية</b><br>وزارة التعليم<br>${SP.region}<br><b>${SP.name}</b></div><div class="c">${logo}</div><div class="l">اليوم: <b>${maDay(D)}</b><br>التاريخ: <b>${maHijri(D)}</b><br>الموافق: ${maGreg(D)}</div></div><div class="tt"><span>${title}</span></div>`;
  };
  const css = `@page{size:A4;margin:10mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Cairo,Tahoma,sans-serif;color:#0f172a}
.pg{page-break-after:always;border:2px solid #0f766e;border-radius:16px;padding:14px 16px;position:relative}.pg:last-child{page-break-after:auto}
.pg::before{content:"";position:absolute;inset:0 0 auto 0;height:6px;border-radius:14px 14px 0 0;background:linear-gradient(90deg,#0f766e,#14b8a6,#d4a017)}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-size:12.5px;line-height:1.85;padding:8px 0 10px;border-bottom:2px solid #e2e8f0}.hd .l{text-align:left}.lg{width:70px;height:70px}
.tt{text-align:center;margin:12px 0}.tt span{display:inline-block;background:linear-gradient(135deg,#0f766e,#115e59);color:#fff;font-weight:900;font-size:17px;padding:8px 26px;border-radius:999px}
.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}.kp div{border:1.5px solid var(--c);color:var(--c);border-radius:12px;padding:6px;text-align:center;font-weight:800;font-size:11.5px}.kp b{display:block;font-size:20px}
table{width:100%;border-collapse:collapse;font-size:12.5px}th{background:#0f766e;color:#fff;padding:7px;font-weight:900}td{border-bottom:1px solid #cbd5e1;padding:6px 8px;text-align:center}tr:nth-child(even) td{background:#f8fafc}.nm{text-align:right;font-weight:800}
.ab td{background:#fee2e2!important;color:#991b1b;font-weight:900}.gh td{background:#ecfeff!important;font-weight:900;color:#0f766e;text-align:right}
.sg{display:flex;justify-content:space-around;margin-top:26px;font-weight:800;font-size:13px;text-align:center}.sg span{display:block;margin-top:16px;color:#94a3b8}`;
  const open = (body, title) => printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${title}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet"><style>${css}</style></head><body>${body}<script>setTimeout(()=>print(),800)</script></body></html>`);
  const printClass = (k) => {
    const st = studentsOf(k), rec = day[k];
    const ab = new Set(rec ? (rec.absent || []).map(a => a.id) : (k === ck ? Object.keys(absent).filter(i => absent[i]) : []));
    const nAb = st.filter(s => ab.has(s.id)).length;
    open(`<section class="pg">${header(`كشف تحضير الحصة الثانية — ${maClassName(k)}`)}
      <div class="kp"><div style="--c:#0f766e"><b>${maAr(st.length)}</b>عدد الطلاب</div><div style="--c:#15803d"><b>${maAr(st.length - nAb)}</b>الحاضرون</div><div style="--c:#b91c1c"><b>${maAr(nAb)}</b>الغائبون</div><div style="--c:#a16207"><b>${maAr(st.length ? Math.round((st.length - nAb) / st.length * 100) : 0)}٪</b>نسبة الحضور</div></div>
      <table><thead><tr><th style="width:40px">م</th><th>اسم الطالب</th><th style="width:110px">الحالة</th></tr></thead><tbody>
      ${st.map((s, i) => `<tr class="${ab.has(s.id) ? "ab" : ""}"><td>${maAr(i + 1)}</td><td class="nm">${s.name}</td><td>${ab.has(s.id) ? "✗ غائب" : "✓ حاضر"}</td></tr>`).join("")}</tbody></table>
      ${rec && Array.isArray(rec.edits) && rec.edits.length ? `<div style="margin-top:10px;font-size:11.5px;border:1px dashed #f59e0b;border-radius:10px;padding:6px 10px;background:#fffbeb"><b>سجل التعديلات:</b> ${rec.edits.map(e => `${e.time} — ${e.by} (${e.reason})`).join(" ، ")}</div>` : ""}
      <div class="sg"><div>المعلم المعتمد<br><b>${rec ? "أ. " + rec.teacher : "............"}</b>${rec ? `<span>${rec.time || ""}</span>` : "<span>............</span>"}</div><div>وكيل شؤون الطلاب<br><span>............................</span></div><div>مدير المدرسة<br><span>............................</span></div></div></section>`, "كشف تحضير " + maClassName(k));
  };
  const printDay = () => {
    const vals = classes.filter(c => day[c.ck]);
    const totalAb = vals.reduce((a, c) => a + (day[c.ck].absent || []).length, 0);
    const totalSt = vals.reduce((a, c) => a + (day[c.ck].total || 0), 0);
    let i = 0;
    const rows = vals.filter(c => (day[c.ck].absent || []).length).map(c => `<tr class="gh"><td colspan="3">🚪 ${maClassName(c.ck)} — الغائبون: ${maAr(day[c.ck].absent.length)} من ${maAr(day[c.ck].total)} • المعتمد: أ. ${day[c.ck].teacher}</td></tr>` + day[c.ck].absent.map(a => `<tr><td>${maAr(++i)}</td><td class="nm">${a.name}</td><td>${maClassName(c.ck)}</td></tr>`).join("")).join("");
    const stat = classes.map(c => { const r = day[c.ck]; return `<tr><td class="nm">${maClassName(c.ck)}</td><td>${r ? maAr(r.total) : "—"}</td><td>${r ? maAr(r.total - r.absent.length) : "—"}</td><td style="color:#b91c1c;font-weight:900">${r ? maAr(r.absent.length) : "—"}</td><td>${r ? "أ. " + r.teacher : "<span style='color:#dc2626'>لم يُحضَّر</span>"}</td></tr>`; }).join("");
    open(`<section class="pg">${header(`كشف غياب يوم ${maDay(D)} ${maHijri(D)}`)}
      <div class="kp"><div style="--c:#0f766e"><b>${maAr(vals.length)}/${maAr(classes.length)}</b>فصول مُحضَّرة</div><div style="--c:#334155"><b>${maAr(totalSt)}</b>الطلاب</div><div style="--c:#b91c1c"><b>${maAr(totalAb)}</b>إجمالي الغائبين</div><div style="--c:#15803d"><b>${maAr(totalSt ? Math.round((totalSt - totalAb) / totalSt * 100) : 0)}٪</b>نسبة الحضور</div></div>
      <table><thead><tr><th style="width:40px">م</th><th>اسم الطالب الغائب</th><th style="width:140px">الفصل</th></tr></thead><tbody>${rows || `<tr><td colspan="3">لا يوجد غياب مسجّل</td></tr>`}</tbody></table>
      <div class="sg"><div>وكيل شؤون الطلاب<br><span>............................</span></div><div>مدير المدرسة<br><span>............................</span></div></div></section>
      <section class="pg">${header(`إحصائية الغياب لجميع الفصول — ${maDay(D)} ${maHijri(D)}`)}
      <table><thead><tr><th>الفصل</th><th>الطلاب</th><th>الحاضرون</th><th>الغائبون</th><th>المعلم المعتمد</th></tr></thead><tbody>${stat}</tbody></table></section>`, `كشف غياب ${dateK}`);
  };

  const printLate = () => {
    const byC = {}; late.forEach(e => (byC[e.ck] = byC[e.ck] || []).push(e));
    let i = 0;
    const rows = classes.filter(c => byC[c.ck]).map(c => `<tr class="gh"><td colspan="6">🚪 ${maClassName(c.ck)} — المتأخرون: ${maAr(byC[c.ck].length)}</td></tr>` + byC[c.ck].map(e => `<tr><td>${maAr(++i)}</td><td class="nm">${e.name}</td><td>${maAr(e.time)}</td><td style="color:#b45309;font-weight:900">${maAr(e.mins)} د</td><td>${e.reason || "—"}</td><td>${e.home || "—"}</td></tr>`).join("")).join("");
    open(`<section class="pg">${header(`كشف التأخر الصباحي — ${maDay(D)} ${maHijri(D)}`)}
      <div class="kp"><div style="--c:#b45309"><b>${maAr(late.length)}</b>المتأخرون</div><div style="--c:#334155"><b>${maAr(late.length ? Math.round(late.reduce((a, e) => a + e.mins, 0) / late.length) : 0)} د</b>متوسط التأخر</div><div style="--c:#b91c1c"><b>${maAr(late.filter(e => e.mins >= 30).length)}</b>تأخر ٣٠ د فأكثر</div><div style="--c:#0f766e"><b>${maAr(lateStart)}</b>بداية الدوام</div></div>
      <table><thead><tr><th style="width:36px">م</th><th>اسم الطالب</th><th>وقت الحضور</th><th>مدة التأخر</th><th>السبب</th><th>مكان السكن</th></tr></thead><tbody>${rows || `<tr><td colspan="6">لا يوجد تأخر مسجّل</td></tr>`}</tbody></table>
      <div class="sg"><div>وكيل شؤون الطلاب<br><span>............................</span></div><div>مدير المدرسة<br><span>............................</span></div></div></section>`, "كشف التأخر " + dateK);
  };

  // ── الأرشيف
  const loadIdx = async () => { const d = await maGet(MA_IDX); setIdx(d && typeof d === "object" ? Object.values(d).filter(x => x && x.date).map(x => ({ ...x, names: maArr(x.names), absent: +x.absent || 0, classes: +x.classes || 0 })).sort((a, b) => b.date.localeCompare(a.date)) : []); };
  useEffect(() => { if (tab === "arch" && idx === null) loadIdx(); }, [tab]);
  useEffect(() => { if (isStats) loadLate(); }, [dateK, isStats]);

  useEffect(() => {
    if (isT || loading) return;
    const today = maKey(new Date()); if (maOff(today)) return;
    const nm = new Date(tick); const past = dateK === today && nm.getHours() * 60 + nm.getMinutes() >= dlMin;
    const miss = classes.filter(c => studentsOf(c.ck).length && !day[c.ck]);
    if (past && miss.length && !notified.current[today] && typeof Notification !== "undefined" && Notification.permission === "granted") {
      notified.current[today] = true;
      try { new Notification("⚠️ فصول لم تُحضَّر بعد", { body: `تجاوزت الساعة ${String(deadline)} — ${miss.length} فصل لم يعتمد: ` + miss.map(c => maClassName(c.ck)).join("، "), icon: typeof SCHOOL_LOGO !== "undefined" ? SCHOOL_LOGO : undefined }); } catch {}
    }
  }, [tick, day, loading]);

  // ── الحصر الأسبوعي (الأحد–الخميس)
  const weekOf = (k) => { const d = maDate(k); d.setDate(d.getDate() - d.getDay()); return maKey(d); };
  const wkS = wkStart || weekOf(dateK);
  const wkDays = Array.from({ length: 5 }, (_, i) => { const d = maDate(wkS); d.setDate(d.getDate() + i); return maKey(d); });
  useEffect(() => {
    if (tab !== "weekly" || isT) return;
    let alive = true; setWk(null);
    Promise.all([...wkDays.map(k => maGet(`${MA_ATT}/${k}`)), ...wkDays.map(k => maGet(`${MA_LATE}/${k}`))]).then(res => { if (alive) { setWk(Object.fromEntries(wkDays.map((k, i) => [k, maNormDay(res[i])]))); setWkLate(Object.fromEntries(wkDays.map((k, i) => [k, res[i + 5] && typeof res[i + 5] === "object" ? Object.values(res[i + 5]).filter(x => x && x.id) : []]))); } });
    return () => { alive = false; };
  }, [tab, wkS]);
  const shiftWeek = (n) => { const d = maDate(wkS); d.setDate(d.getDate() + 7 * n); setWkStart(maKey(d)); };

  if (loading) return <div className="ma p-10 text-center font-bold text-gray-400">جاري التحميل…</div>;
  if (isT && !me) return (
    <div className="ma px-3 py-6" dir="rtl" style={{ minHeight: "100vh", background: "radial-gradient(900px 400px at 90% -10%,rgba(45,212,191,.35),transparent 60%),linear-gradient(160deg,#06302b,#0b4f45 50%,#0f766e)" }}>
      <style>{MA_CSS}</style>
      <div style={{ maxWidth: 460, margin: "0 auto" }}>
        <div style={{ textAlign: "center", color: "#fff", marginBottom: 16 }}>
          <img src={SCHOOL_LOGO} alt="" style={{ width: 84, height: 84, borderRadius: "50%", background: "#fff", padding: 4, boxShadow: "0 0 0 3px #d4a017", margin: "0 auto" }} />
          <div style={{ fontSize: 20, fontWeight: 900, marginTop: 8 }}>{SP.name}</div>
          <div style={{ fontSize: 15, fontWeight: 900, color: "#fde68a" }}>📋 التحضير الصباحي — الحصة الثانية</div>
          <div style={{ fontSize: 13, fontWeight: 800, opacity: .9, marginTop: 4 }}>{maDay(new Date())} • {maHijri(new Date())} • {maGreg(new Date())}</div>
        </div>
        <div className="ma-card" style={{ padding: 24, textAlign: "center" }}>
          <div style={{ fontSize: 44 }}>🔐</div>
          <div style={{ fontSize: 18, fontWeight: 900, margin: "4px 0" }}>دخول المعلم</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#64748b", marginBottom: 14 }}>أدخل رقم سجلك المدني — يُعتمد التحضير باسمك تلقائياً</div>
          <input className="ma-inp" inputMode="numeric" maxLength={10} value={nidIn} onChange={e => { setNidIn(licNormId(e.target.value).slice(0, 10)); setLoginErr(""); }} onKeyDown={e => e.key === "Enter" && loginT()} placeholder="رقم السجل المدني (١٠ أرقام)" style={{ textAlign: "center", fontSize: 20, letterSpacing: 3, height: 52 }} />
          {loginErr && <div style={{ color: "#b91c1c", fontWeight: 800, fontSize: 13, marginTop: 10 }}>{loginErr}</div>}
          <button className="ma-btn pri" onClick={loginT} disabled={busy} style={{ marginTop: 16, padding: "12px 34px", fontSize: 15, width: "100%", justifyContent: "center" }}>{busy ? "⏳ جاري التحقق…" : "دخول ←"}</button>
          <div style={{ fontSize: 11.5, color: "#94a3b8", fontWeight: 700, marginTop: 12 }}>🔒 لا يُحفظ رقم السجل المدني ولا يُعرض</div>
        </div>
      </div>
    </div>
  );
  const recNow = ck ? day[ck] : null;
  const locked = !!recNow && !editing;
  const EDIT_REASONS = ["خطأ في الرصد", "أسماء لم تُرصد", "خطأ في اسم طالب", "أخرى"];
  const portalLink = window.location.origin + window.location.pathname + "#attend";

  const savedToday = classes.filter(c => day[c.ck]).length;
  const dayAb = classes.reduce((a, c) => a + (day[c.ck]?.absent?.length || 0), 0);
  const daySt = classes.reduce((a, c) => a + (day[c.ck]?.total || 0), 0);
  const totalStudents = classes.reduce((a, c) => a + studentsOf(c.ck).length, 0);
  const shownCur = q ? cur.filter(s => s.name.includes(q)) : cur;
  const isToday = dateK === maKey(new Date());
  const nowD = new Date(tick);
  const [dlH, dlM] = String(deadline || "08:30").split(":").map(Number);
  const nowMin = nowD.getHours() * 60 + nowD.getMinutes(), dlMin = (dlH || 8) * 60 + (dlM || 0);
  const pastDeadline = isToday && nowMin >= dlMin;
  const missing = classes.filter(c => studentsOf(c.ck).length && !day[c.ck]);
  const dlLabel = maAr(`${dlH}:${maPad(dlM || 0)}`);
  const lkToday = maKey(new Date());
  const lkAtMin = mlToMin(lk.at); const lkTimeClosed = lk.mode === "time" && lkAtMin != null && nowMin >= lkAtMin && lk.open !== lkToday;
  const entryClosed = lk.day === lkToday || lkTimeClosed; const tLocked = isT && entryClosed;
  const saveLk = async (v) => { const n = { ...lk, ...v, by: teacher || "الإدارة", at2: Date.now() }; setLk(n); const ok = await maPut(MA_LOCK, n); toast(ok ? "✅ تم الحفظ" : "⚠️ تعذّر الحفظ"); };

  const allowCls = isT && myTT && myTT.ti >= 0 && !showAllCls ? new Set([...myTT.mine, ...myTT.subs]) : null;
  // الفصل كثير الغياب اليوم: نسبة ١٥٪ فأكثر (و٣ غائبين فأكثر) أو الأعلى غياباً بين الفصول
  const hotOf = (() => { const R = classes.map(c => { const r = day[c.ck]; const t = r ? (+r.total || studentsOf(c.ck).length) : 0; const a = r ? r.absent.length : 0; return { ck: c.ck, a, t, rt: t ? a / t : 0 }; }); const mx = Math.max(0, ...R.filter(x => x.a >= 3).map(x => x.rt)); const o = {}; R.forEach(x => { if (x.a >= 3 && (x.rt >= .15 || x.rt === mx)) o[x.ck] = x; }); return o; })();
  const ClassPicker = ({ onPick, selected, showDay }) => {
    const tile = (c, L) => { const r = day[c.ck]; const n = studentsOf(c.ck).length; const on = selected === c.ck; const isP2 = isT && myTT && myTT.p2 && myTT.p2.includes(c.ck); const isSub = isT && myTT && myTT.subs && myTT.subs.includes(c.ck);
      const hot = showDay && hotOf[c.ck]; const late = showDay && !isT && pastDeadline && !r && n > 0; const tot = r ? (+r.total || n) : n; const ab = r ? r.absent.length : 0; const pct = r && tot ? Math.round((1 - ab / tot) * 100) : 0;
      if (!showDay) return (
        <button key={c.ck} type="button" className={`ma-ct ${on ? "on" : ""}`} onClick={() => onPick(c.ck)} style={{ "--c": L.c, "--soft": L.soft, "--p": 0 }} title={maClassName(c.ck)}>
          <span className="rg"><b>{maAr(c.sec)}</b></span><span className="lb">{L.s} / {maAr(c.sec)}</span><span className="sb">👥 {maAr(n)} طالب</span>
          {(isP2 || isSub) && <span className="tg" style={{ color: isSub ? "#0369a1" : "#0f766e" }}>{isSub ? "🛡️ احتياطك" : "⭐ حصتك الثانية"}</span>}</button>);
      const R = 27, C2 = 2 * Math.PI * R, rc = !r ? "#dc2626" : hot ? "#dc2626" : pct >= 95 ? "#16a34a" : pct >= 85 ? "#ca8a04" : "#ea580c";
      return (
        <button key={c.ck} type="button" className={`mx-t ${r ? "dn" : "pd"} ${on ? "on" : ""} ${hot ? "hot" : ""}`} onClick={() => onPick(c.ck)} style={{ "--c": L.c, "--soft": L.soft, "--rc": rc }} title={r ? `${maClassName(c.ck)} • حضور ${maAr(pct)}٪ • غائب ${maAr(ab)}` : `${maClassName(c.ck)} • لم يُرصد بعد`}>
          <span className="st">{r ? (r.time ? `✓ ${maAr(r.time)}` : "✓ رُصد") : <><i className="dt" />لم يُرصد</>}</span>
          <span className="gg"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r={R} className="bg" /><circle cx="32" cy="32" r={R} className="fg" strokeDasharray={`${r ? C2 * pct / 100 : 0} ${C2}`} /></svg><b>{maAr(c.sec)}</b></span>
          <span className="lb">{L.s} / {maAr(c.sec)}</span>
          <span className="ct"><span className="n">👥 {maAr(tot)}</span>{r ? <span className={"a" + (ab ? "" : " z")}>{ab ? `غ ${maAr(ab)}` : "✓ مكتمل"}</span> : <span className="a w">—</span>}</span>
          {r && <span className="pc">{maAr(pct)}٪ حضور</span>}
          {(isP2 || isSub) && <span className="tg" style={{ color: isSub ? "#0369a1" : "#0f766e" }}>{isSub ? "🛡️ احتياطك" : "⭐ حصتك الثانية"}</span>}
          {hot && <span className="hf">🚨 {maAr(Math.round(hot.rt * 100))}٪</span>}
          {late && <span className="tg" style={{ color: "#dc2626" }}>⚠ تجاوز الموعد</span>}
        </button>); };
    // ── التقرير: غياب كل مرحلة + الإجمالي + أفضل الفصول وأقلها انضباطاً (من الفصول المرصودة)
    const RS = classes.map(c => { const r = day[c.ck]; const n = studentsOf(c.ck).length; const t = r ? (+r.total || n) : n; const a = r ? r.absent.length : 0; return { ...c, r: !!r, n, t, a, rt: r && t ? a / t : 0 }; }).filter(x => x.n > 0);
    const LV = MA_LV.map((L, li) => { const X = RS.filter(x => x.lv === li); const D = X.filter(x => x.r); const tD = D.reduce((s2, x) => s2 + x.t, 0), a = D.reduce((s2, x) => s2 + x.a, 0); return { L, li, cls: X.length, done: D.length, stu: X.reduce((s2, x) => s2 + x.t, 0), tD, a, pct: tD ? Math.round(100 * (tD - a) / tD) : null }; }).filter(x => x.cls);
    const G = LV.reduce((o, x) => ({ cls: o.cls + x.cls, done: o.done + x.done, stu: o.stu + x.stu, tD: o.tD + x.tD, a: o.a + x.a }), { cls: 0, done: 0, stu: 0, tD: 0, a: 0 }); const gp = G.tD ? Math.round(100 * (G.tD - G.a) / G.tD) : null;
    const DN = RS.filter(x => x.r && x.t).sort((x, y) => x.rt - y.rt || y.t - x.t); const best = DN.slice(0, 3); const worst = DN.filter(x => x.a > 0 && !best.includes(x)).slice(-3).reverse();
    const row = (x, i, good) => <div key={x.ck} className="mx-rk"><span className="no" style={{ background: good ? "linear-gradient(135deg,#22c55e,#15803d)" : "linear-gradient(135deg,#f87171,#b91c1c)" }}>{good ? ["🥇", "🥈", "🥉"][i] : maAr(i + 1)}</span><b>{maClassName(x.ck)}</b><span className="br"><i style={{ width: `${Math.max(4, 100 - Math.round(x.rt * 100))}%`, background: good ? "#16a34a" : "#dc2626" }} /></span><span className="v">{maAr(Math.round(100 - x.rt * 100))}٪</span><small>غ {maAr(x.a)}/{maAr(x.t)}</small></div>;
    return (
    <div className="grid gap-4">
      {showDay && <style>{MX_CSS}</style>}
      {MA_LV.map((L, li) => counts[li] > 0 && classes.some(c => c.lv === li && (!allowCls || allowCls.has(c.ck))) && (() => { const cl = classes.filter(c => c.lv === li && (!allowCls || allowCls.has(c.ck))); const dn = cl.filter(c => day[c.ck]), pd = cl.filter(c => !day[c.ck]); const aL = dn.reduce((s2, c) => s2 + day[c.ck].absent.length, 0);
        return <div key={li}>
          <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 13, fontWeight: 900, color: L.c, marginBottom: 10 }}><span style={{ width: 12, height: 12, borderRadius: 4, background: L.c, display: "inline-block" }} />الصف {L.n}
            {showDay && <><span style={{ background: L.soft, borderRadius: 999, padding: "1px 10px", fontSize: 11.5 }}>رُصد {maAr(dn.length)} من {maAr(cl.length)}</span>{aL > 0 && <span style={{ background: "#fee2e2", color: "#b91c1c", borderRadius: 999, padding: "1px 10px", fontSize: 11.5 }}>غياب المرحلة {maAr(aL)}</span>}</>}</div>
          {!showDay ? <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>{cl.map(c => tile(c, L))}</div>
            : <div className="mx-split">
              <div className="mx-z pd"><div className="zh">🔴 لم يُرصد بعد <b>{maAr(pd.length)}</b></div><div className="zt">{pd.length ? pd.map(c => tile(c, L)) : <div className="ze">✅ رُصدت كل فصول المرحلة</div>}</div></div>
              <div className="mx-z dn"><div className="zh">🟢 تم الرصد <b>{maAr(dn.length)}</b></div><div className="zt">{dn.length ? dn.map(c => tile(c, L)) : <div className="ze">لم يُرصد أي فصل بعد</div>}</div></div>
            </div>}
        </div>; })())}
      {showDay && <div className="mx-rep">
        <div className="rh"><span>📊 تقرير غياب اليوم</span><small>{maDay(maDate(dateK))} {maHijri(maDate(dateK))} • رُصد {maAr(G.done)} من {maAr(G.cls)} فصلاً</small></div>
        <div className="mx-kp">
          <div><b>{maAr(G.stu)}</b><span>إجمالي الطلاب</span></div>
          <div className="r"><b>{maAr(G.a)}</b><span>إجمالي الغائبين</span></div>
          <div className="g"><b>{gp == null ? "—" : maAr(gp) + "٪"}</b><span>نسبة الحضور</span></div>
          <div className={G.cls - G.done ? "r" : "g"}><b>{maAr(G.cls - G.done)}</b><span>فصول لم تُرصد</span></div>
        </div>
        <div className="mx-tb"><table><thead><tr><th>المرحلة</th><th>الطلاب</th><th>الفصول المرصودة</th><th>الغائبون</th><th>نسبة الحضور</th></tr></thead><tbody>
          {LV.map(x => <tr key={x.li}><td><i style={{ background: x.L.c }} />الصف {x.L.n}</td><td>{maAr(x.stu)}</td><td>{maAr(x.done)} / {maAr(x.cls)}</td><td className="ab">{maAr(x.a)}</td><td>{x.pct == null ? "—" : <span className="pb"><i style={{ width: Math.round(x.pct * .6), background: x.pct >= 95 ? "#16a34a" : x.pct >= 85 ? "#ca8a04" : "#dc2626" }} /><em>{maAr(x.pct)}٪</em></span>}</td></tr>)}
          <tr className="tt"><td>الإجمالي</td><td>{maAr(G.stu)}</td><td>{maAr(G.done)} / {maAr(G.cls)}</td><td className="ab">{maAr(G.a)}</td><td>{gp == null ? "—" : maAr(gp) + "٪"}</td></tr></tbody></table></div>
        {DN.length > 0 ? <div className="mx-bw">
          <div className="bx g"><div className="bh">🏆 أفضل الفصول انضباطاً</div>{best.map((x, i) => row(x, i, true))}</div>
          <div className="bx r"><div className="bh">⚠️ أقل الفصول انضباطاً</div>{worst.length ? worst.map((x, i) => row(x, i, false)) : <div className="ze">لا غياب في الفصول المرصودة 👏</div>}</div>
        </div> : <div className="ze">يظهر ترتيب الفصول بعد رصد أول فصل</div>}
        {G.cls - G.done > 0 && <small style={{ color: "#94a3b8", fontWeight: 700 }}>الأرقام من الفصول المرصودة فقط، وتكتمل بعد رصد جميع الفصول.</small>}
      </div>}
    </div>); };

  return (
    <div className="ma px-3 md:px-6 py-4" dir="rtl">
      <style>{MA_CSS}</style>
      {absAct && <div style={{ position: "fixed", inset: 0, zIndex: 9990, background: "#f1f5f9", overflow: "auto", padding: 12 }}><React.Suspense fallback={RD_WAIT}><AbsAction me={{ name: "" }} api={absApi()} onClose={() => setAbsAct(false)} /></React.Suspense></div>}

      {!isT && !isStats && (
        <div className="ma-card mb-3" style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", background: "linear-gradient(90deg,#fffbeb,#fff)", borderColor: "#fcd34d", position: "sticky", top: 0, zIndex: 30 }}>
          <span style={{ fontWeight: 900, fontSize: 13.5, color: "#92400e" }}>🔗 رابط التحضير للمعلمين (ثابت — يتجدد تاريخه يومياً):</span>
          <span dir="ltr" style={{ flex: "1 1 220px", minWidth: 0, background: "#fff", border: "1px solid #fde68a", borderRadius: 10, padding: "6px 10px", fontSize: 12.5, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", userSelect: "all" }}>{portalLink}</span>
          <button className="ma-btn" style={{ padding: "6px 12px" }} onClick={() => { try { navigator.clipboard.writeText(portalLink); toast("✅ تم نسخ الرابط"); } catch {} }}>📋 نسخ</button>
          {!maOff(maKey(new Date())) && <a className="ma-btn gold" style={{ padding: "6px 12px" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`🔔 تذكير التحضير — ${maDay(new Date())} ${maHijri(new Date())} الموافق ${maGreg(new Date())}\nنأمل إدخال غياب الحصة الثانية واعتماده قبل الساعة ${deadline} صباحاً (الدخول برقم السجل المدني):\n` + portalLink)}`}>💬 إرسال تذكير اليوم</a>}
        </div>
      )}

      {!isT && !isStats && (
        <div className="ma-card mb-3" style={{ padding: "12px 14px", display: "grid", gap: 10, borderColor: entryClosed ? "#fca5a5" : "#86efac", background: entryClosed ? "linear-gradient(90deg,#fef2f2,#fff)" : "linear-gradient(90deg,#f0fdf4,#fff)" }}>
          <div className="flex items-center gap-2 flex-wrap">
            <b style={{ fontSize: 14.5 }}>🔐 إدخال الغياب للمعلمين:</b>
            <span style={{ fontWeight: 900, fontSize: 13, borderRadius: 999, padding: "4px 12px", color: "#fff", background: entryClosed ? "#dc2626" : "#16a34a" }}>{entryClosed ? "🔒 مقفل الآن" : "🔓 مفتوح الآن"}</span>
            {lk.mode === "time" && <span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>يُقفل تلقائياً يومياً الساعة {mlFmtT(lk.at)}</span>}
            <span style={{ marginRight: "auto" }} className="flex gap-2">{entryClosed
              ? <button className="ma-btn grn" onClick={() => saveLk({ day: "", open: lkTimeClosed ? lkToday : lk.open })}>🔓 فتح الإدخال الآن</button>
              : <button className="ma-btn" style={{ background: "#dc2626", color: "#fff", border: "none" }} onClick={() => { if (window.confirm("إقفال إدخال الغياب للمعلمين الآن لهذا اليوم؟ (يُفتح تلقائياً غداً)")) saveLk({ day: lkToday }); }}>🔒 إقفال الآن</button>}</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12.5, fontWeight: 800 }}>
            <span>طريقة الإقفال:</span>
            <button className={`ma-tab ${lk.mode !== "time" ? "on" : ""}`} style={{ padding: "6px 12px" }} onClick={() => saveLk({ mode: "open" })}>مفتوح — يُقفل يدوياً بيد المدير</button>
            <button className={`ma-tab ${lk.mode === "time" ? "on" : ""}`} style={{ padding: "6px 12px" }} onClick={() => saveLk({ mode: "time" })}>إقفال تلقائي يومي</button>
            {lk.mode === "time" && <label className="flex items-center gap-1">الساعة <input type="time" className="ma-inp" style={{ width: 120, height: 34 }} value={lk.at || "09:00"} onChange={e => e.target.value && saveLk({ at: e.target.value })} /></label>}
          </div>
        </div>
      )}
      {tLocked && (
        <div className="ma-card mb-3" style={{ padding: "14px 16px", textAlign: "center", background: "#fef2f2", borderColor: "#fca5a5" }}>
          <div style={{ fontSize: 30 }}>🔒</div>
          <div style={{ fontWeight: 900, fontSize: 15.5, color: "#991b1b" }}>أُقفل إدخال الغياب لهذا اليوم من قِبل إدارة المدرسة</div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#7f1d1d", marginTop: 4 }}>يمكنك الاطلاع على الفصول فقط — للتعديل راجع وكيل المدرسة</div>
        </div>
      )}

      {/* رأس الصفحة */}
      <div className="ma-card mb-4" style={{ overflow: "hidden" }}>
        <div style={{ position: "relative", color: "#fff", padding: "20px 24px", background: "radial-gradient(700px 260px at 90% -20%,rgba(45,212,191,.45),transparent 60%),linear-gradient(135deg,#06302b,#0b4f45 55%,#0f766e)" }}>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <img src={SCHOOL_LOGO} alt="" style={{ width: 58, height: 58, borderRadius: "50%", background: "#fff", padding: 3, boxShadow: "0 0 0 3px #d4a017" }} />
              <div>
                <div style={{ fontSize: 22, fontWeight: 900 }}>{isStats ? "📊 إحصائيات الغياب والتأخر الصباحي" : "📋 غياب الطلاب — تحضير الحصة الثانية"}</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, opacity: .85 }}>{SP.name}</div>
              </div>
            </div>
            <div style={{ background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.22)", borderRadius: 18, padding: "10px 16px", textAlign: "center", minWidth: 220 }}>
              <div style={{ fontSize: 18, fontWeight: 900 }}>{maDay(D)}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#fde68a" }}>🌙 {maHijri(D)}</div>
              <div style={{ fontSize: 12, fontWeight: 700, opacity: .8 }}>📅 {maGreg(D)}</div>
              {!isT && <input type="date" value={dateK} onChange={e => { if (!e.target.value) return; followToday.current = e.target.value === maKey(new Date()); setDateK(e.target.value); }} style={{ marginTop: 6, borderRadius: 10, border: "none", padding: "4px 8px", fontFamily: "inherit", fontWeight: 800, fontSize: 13, color: "#0f172a", background: "#fff", colorScheme: "light" }} />}
              {!isToday && <div style={{ fontSize: 11, fontWeight: 900, color: "#fca5a5", marginTop: 4 }}>⚠ ليس تاريخ اليوم {!isT && <button onClick={() => { followToday.current = true; setDateK(maKey(new Date())); setCk(null); }} style={{ marginRight: 6, border: "none", borderRadius: 8, padding: "2px 10px", fontFamily: "inherit", fontWeight: 900, fontSize: 11.5, background: "#fde68a", color: "#78350f", cursor: "pointer" }}>↩ اليوم</button>}</div>}
              {isT && me && <div style={{ marginTop: 8, fontSize: 12.5, fontWeight: 900 }}>👤 أ. {me.name} <button onClick={logoutT} style={{ marginRight: 6, background: "rgba(255,255,255,.18)", color: "#fff", border: "1px solid rgba(255,255,255,.35)", borderRadius: 999, padding: "1px 10px", fontFamily: "inherit", fontWeight: 800, fontSize: 11, cursor: "pointer" }}>خروج</button></div>}
            </div>
          </div>
        </div>
        {!isT && (
          <div className="p-3">
            <div className="ma-tabs">
              {(isStats ? [["stats", "📊 إحصائية اليوم"], ["late", "🌅 التأخر الصباحي"], ["weekly", "📈 الحصر الأسبوعي"], ["range", "📆 بين تاريخين"], ["arch", "🗂 الأرشيف"]] : [["take", "📝 التحضير"], ["manage", "👥 الفصول والطلاب"]]).map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}
              <button type="button" className="ma-tab" style={{ background: "linear-gradient(135deg,#0b2545,#13315c)", color: "#f3d77a", borderColor: "#c9a227" }} onClick={() => setAbsAct(true)}>📂 إجراءات معالجة الغياب</button>
            </div>
          </div>
        )}
      </div>

      {!isT && isToday && !maOff(dateK) && tab !== "manage" && tab !== "late" && (
        missing.length === 0 && savedToday > 0 ? (
          <div className="ma-alert mb-4" style={{ background: "#f0fdf4", border: "1.5px solid #86efac", color: "#15803d" }}>✅ تم تحضير واعتماد جميع الفصول لهذا اليوم</div>
        ) : pastDeadline && missing.length ? (
          <div className="ma-alert mb-4" style={{ background: "#fef2f2", border: "1.5px solid #fca5a5", color: "#991b1b", animation: "maPulse 2s infinite" }}>
            <span style={{ fontSize: 26 }}>⚠️</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 900 }}>تجاوزت الساعة {dlLabel} — {maAr(missing.length)} فصل لم يُدخل التحضير ولم يُعتمد</div>
              <div className="flex gap-2 flex-wrap mt-2">{missing.map(c => <button key={c.ck} onClick={() => { if (!isStats) { setTab("take"); setCk(c.ck); } }} style={{ background: "#fff", border: "1.5px solid #f87171", color: "#b91c1c", borderRadius: 999, padding: "4px 12px", fontWeight: 900, fontSize: 12.5, cursor: "pointer", fontFamily: "inherit" }}>{maClassName(c.ck)}</button>)}</div>
            </div>
            {typeof Notification !== "undefined" && Notification.permission !== "granted" && <button className="ma-btn" onClick={() => Notification.requestPermission().then(() => setTick(Date.now()))}>🔔 تنبيه على الجهاز</button>}
          </div>
        ) : missing.length ? (
          <div className="ma-alert mb-4" style={{ background: "#fffbeb", border: "1.5px solid #fcd34d", color: "#92400e" }}>
            <span style={{ fontSize: 22 }}>⏳</span>
            <div style={{ flex: 1 }}>موعد اعتماد التحضير الساعة <b>{dlLabel}</b> صباحاً — متبقٍ <b>{maAr(Math.max(0, dlMin - nowMin))}</b> دقيقة — لم يُعتمد بعد: <b>{maAr(missing.length)}</b> فصل</div>
            {typeof Notification !== "undefined" && Notification.permission === "default" && <button className="ma-btn" onClick={() => Notification.requestPermission().then(() => setTick(Date.now()))}>🔔 نبّهني عند {dlLabel}</button>}
          </div>
        ) : null
      )}

      {/* ═══ التحضير ═══ */}
      {(tab === "take" || isT) && maOff(dateK) && <MaOffCard dk={dateK} what="رصد غياب الحصة الثانية" onLast={isT ? null : k => { followToday.current = false; setDateK(k); setCk(null); }} />}
      {(tab === "take" || isT) && !maOff(dateK) && (
        <div className="grid gap-4">
          <div className="ma-card p-4">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <div style={{ fontWeight: 900, fontSize: 15 }}>🚪 اختر الفصل</div>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>تم تحضير <b style={{ color: "#0f766e" }}>{maAr(savedToday)}</b> من {maAr(classes.length)} فصل</div>
            </div>
            {isT && myTT && myTT.ti >= 0 && <div className="flex items-center gap-2 flex-wrap mb-3" style={{ background: "#f0fdfa", border: "1px solid #99f6e4", borderRadius: 14, padding: "8px 12px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: "#0f766e", flex: "1 1 220px" }}>{showAllCls ? "تُعرض كل فصول المدرسة" : `📚 فصولك حسب الجدول${myTT.p2.length ? ` • حصتك الثانية اليوم: ${myTT.p2.map(maClassName).join("، ")}` : ""}${myTT.subs.length ? ` • احتياطك: ${myTT.subs.map(maClassName).join("، ")}` : ""}`}</span>
              <button className="ma-btn" style={{ background: showAllCls ? "#fff" : "#0369a1", color: showAllCls ? "#0369a1" : "#fff", border: "1.5px solid #0369a1", padding: "6px 12px" }} onClick={() => setShowAllCls(v => !v)} title="إن كنت احتياطاً في فصل آخر">{showAllCls ? "📚 فصولي فقط" : "🛡️ احتياط — إظهار كل الفصول"}</button></div>}
            {isT && myTT && myTT.ti < 0 && <div style={{ fontSize: 12, fontWeight: 800, color: "#b45309", marginBottom: 8 }}>لم يُعثر على اسمك في الجدول المدرسي — تُعرض كل الفصول</div>}
            <ClassPicker onPick={k => { setCk(k); setQ(""); }} selected={ck} showDay />
          </div>

          {ck && (
            <div className="ma-card" style={{ overflow: "hidden" }}>
              <div className="flex items-center justify-between flex-wrap gap-3 p-4" style={{ borderBottom: "1px solid #eef2f6", background: MA_LV[+ck.split("-")[0] - 1].soft + "66" }}>
                <div>
                  <div style={{ fontSize: 19, fontWeight: 900 }}>الصف {maClassName(ck)}</div>
                  <div className="flex gap-2 mt-1 flex-wrap" style={{ fontSize: 12.5, fontWeight: 900 }}>
                    <span style={{ background: "#fff", borderRadius: 999, padding: "3px 10px" }}>👥 {maAr(cur.length)}</span>
                    <span style={{ background: "#dcfce7", color: "#15803d", borderRadius: 999, padding: "3px 10px" }}>✓ حاضر {maAr(cur.length - absCount)}</span>
                    <span style={{ background: "#fee2e2", color: "#b91c1c", borderRadius: 999, padding: "3px 10px" }}>✗ غائب {maAr(absCount)}</span>
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <input className="ma-inp" style={{ width: 180 }} placeholder="🔍 بحث" value={q} onChange={e => setQ(e.target.value)} />
                  <button className="ma-btn grn" disabled={locked} onClick={() => setAbsent({})}>✅ حاضر للجميع</button>
                  <button className="ma-btn" onClick={() => printClass(ck)}>🖨 طباعة الفصل</button>
                </div>
              </div>
              {cur.length ? (
                <div style={{ maxHeight: "58vh", overflowY: "auto" }}>
                  {shownCur.map((s) => { const a = !!absent[s.id]; return (
                    <div key={s.id} className={`ma-st ${a ? "ab" : ""}`} style={locked ? { cursor: "default" } : undefined} onClick={() => { if (locked) { toast("🔒 التحضير معتمد — اضغط «تعديل الغياب» لفتح التعديل"); return; } setAbsent(p => ({ ...p, [s.id]: !a })); }}>
                      <span className="no">{maAr(cur.indexOf(s) + 1)}</span>
                      <span className="nm" style={{ color: a ? "#991b1b" : undefined }}>{s.name}</span>
                      <button className={`ma-pill ${a ? "a" : "p"}`}>{a ? "✗ غائب" : "✓ حاضر"}</button>
                    </div>); })}
                </div>
              ) : <div style={{ padding: 40, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب في هذا الفصل{!isT && " — استورد كشف الفصل من «الفصول والطلاب»"}</div>}

              {/* الاعتماد */}
              <div className="p-4" style={{ background: locked ? "linear-gradient(180deg,#f0fdf4,#fff)" : editing ? "linear-gradient(180deg,#fffbeb,#fff)" : "linear-gradient(180deg,#f8fafc,#f0fdfa)", borderTop: "1px solid #eef2f6" }}>
                {locked ? (<>
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <div style={{ fontWeight: 900, fontSize: 15, color: "#15803d" }}>🔒 معتمد من أ. {recNow.teacher}</div>
                      <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>الساعة {recNow.time} • الغائبون: {maAr(recNow.absent.length)} من {maAr(recNow.total)}</div>
                    </div>
                    <button className="ma-btn" style={{ borderColor: "#fcd34d", color: "#a16207" }} onClick={() => setEditAsk({ r: "", other: "" })}>✏️ تعديل الغياب</button>
                  </div>
                  {Array.isArray(recNow.edits) && recNow.edits.length > 0 && (
                    <div style={{ marginTop: 10, borderTop: "1px dashed #e2e8f0", paddingTop: 8 }}>
                      <div style={{ fontSize: 12, fontWeight: 900, color: "#64748b", marginBottom: 4 }}>📝 سجل التعديلات</div>
                      {recNow.edits.map((e, i) => <div key={i} style={{ fontSize: 12, fontWeight: 700, color: "#475569", padding: "2px 0" }}>• {e.time} — {e.role === "الإدارة" ? "" : "أ. "}{e.by} ({e.role}): <b style={{ color: "#a16207" }}>{e.reason}</b> — الغياب {maAr(e.before)} ← {maAr(e.after)}</div>)}
                    </div>
                  )}
                </>) : (<>
                  {editing && <div style={{ background: "#fef3c7", border: "1px solid #fcd34d", borderRadius: 12, padding: "8px 12px", fontSize: 12.5, fontWeight: 900, color: "#92400e", marginBottom: 10 }}>✏️ وضع التعديل مفتوح — السبب: {editing.reason} <button onClick={() => { setEditing(null); setAbsent(Object.fromEntries((recNow?.absent || []).map(a => [a.id, true]))); }} style={{ marginRight: 8, background: "none", border: "none", color: "#b91c1c", fontWeight: 900, cursor: "pointer", fontFamily: "inherit" }}>إلغاء</button></div>}
                  <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 8 }}>✍️ الاعتماد</div>
                  <div className="flex gap-2 flex-wrap items-center">
                    {isT ? (
                      <div style={{ flex: "1 1 240px", display: "flex", alignItems: "center", gap: 10, background: "#fff", border: "1.5px solid #99f6e4", borderRadius: 14, padding: "8px 14px" }}>
                        <span style={{ width: 36, height: 36, borderRadius: 12, background: "linear-gradient(135deg,#14b8a6,#0f766e)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 900 }}>{me.name.trim().charAt(0)}</span>
                        <div><div style={{ fontSize: 11, fontWeight: 800, color: "#64748b" }}>المعلم المعتمِد (بالسجل المدني)</div><div style={{ fontWeight: 900, fontSize: 15 }}>أ. {me.name}</div></div>
                      </div>
                    ) : (
                      <select className="ma-inp" style={{ flex: "1 1 240px", maxWidth: 380 }} value={teacher} onChange={e => setTeacher(e.target.value)}>
                        <option value="">— اختر المعتمِد —</option>
                        <option value="الإدارة">الإدارة (مدير المدرسة / الوكيل)</option>
                        {teachers.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    )}
                    <button className="ma-btn pri" style={{ padding: "12px 24px", fontSize: 14.5 }} disabled={busy || !cur.length || tLocked} onClick={saveAttendance}>{busy ? "⏳ جاري الحفظ…" : editing ? "💾 حفظ التعديل" : "💾 اعتماد وحفظ"}</button>
                  </div>
                </>)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══ إحصائية اليوم ═══ */}
      {tab === "stats" && !isT && (
        <div className="grid gap-4">
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))" }}>
            <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#14b8a6,#0f766e)" }}><b>{maAr(savedToday)}/{maAr(classes.length)}</b><small>فصول مُحضَّرة</small></div>
            <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#64748b,#334155)" }}><b>{maAr(daySt)}</b><small>طلاب الفصول المحضّرة</small></div>
            <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#f87171,#b91c1c)" }}><b>{maAr(dayAb)}</b><small>إجمالي الغائبين</small></div>
            <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#4ade80,#15803d)" }}><b>{maAr(daySt ? Math.round((daySt - dayAb) / daySt * 100) : 0)}٪</b><small>نسبة الحضور</small></div>
          </div>
          <div className="ma-card p-4">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <div style={{ fontWeight: 900, fontSize: 15 }}>🚪 الغياب حسب الفصل</div>
              <button className="ma-btn gold" onClick={printDay} disabled={!savedToday}>🖨 طباعة كشف غياب اليوم</button>
            </div>
            <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))" }}>
              {classes.map(c => { const r = day[c.ck]; const L = MA_LV[c.lv]; const pct = r && r.total ? r.absent.length / r.total : 0; return (
                <div key={c.ck} style={{ border: `1.5px solid ${r ? L.c + "55" : "#eef2f6"}`, borderRadius: 16, padding: "10px 12px", background: r ? "#fff" : "#f8fafc" }}>
                  <div style={{ fontWeight: 900, color: L.c }}>{L.s} / {maAr(c.sec)}</div>
                  {r ? (<>
                    <div style={{ fontSize: 22, fontWeight: 900, color: r.absent.length ? "#b91c1c" : "#15803d" }}>{maAr(r.absent.length)} <small style={{ fontSize: 11, color: "#64748b" }}>غائب من {maAr(r.total)}</small></div>
                    <div style={{ height: 6, background: "#f1f5f9", borderRadius: 6, overflow: "hidden" }}><div style={{ width: `${Math.min(100, pct * 100 * 3)}%`, height: "100%", background: "#ef4444" }} /></div>
                    <div style={{ fontSize: 10.5, color: "#64748b", fontWeight: 700, marginTop: 4 }}>أ. {r.teacher} • {r.time}</div>
                  </>) : <div style={{ fontSize: 12, color: "#dc2626", fontWeight: 800, marginTop: 6 }}>⏳ لم يُحضَّر</div>}
                </div>); })}
            </div>
          </div>
          <div className="ma-card p-4">
            <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 10 }}>📄 أسماء الغائبين — {maDay(D)} {maHijri(D)}</div>
            {dayAb ? classes.filter(c => day[c.ck]?.absent?.length).map(c => (
              <div key={c.ck} className="mb-3">
                <div style={{ fontWeight: 900, fontSize: 13, color: MA_LV[c.lv].c, marginBottom: 4 }}>● {maClassName(c.ck)} ({maAr(day[c.ck].absent.length)})</div>
                <div className="flex gap-2 flex-wrap">{day[c.ck].absent.map(a => <span key={a.id} style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b", borderRadius: 999, padding: "4px 12px", fontWeight: 800, fontSize: 13 }}>{a.name}</span>)}</div>
              </div>)) : <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 20 }}>لا يوجد غياب مسجّل لهذا اليوم</div>}
          </div>
        </div>
      )}

      {/* ═══ التأخر الصباحي ═══ */}
      {tab === "late" && isStats && (() => {
        const all = classes.flatMap(c => studentsOf(c.ck).map(x => ({ ...x, ck: c.ck })));
        const qq = lateQ.trim();
        const hits = (qq || lateCk) ? all.filter(x => (!lateCk || x.ck === lateCk) && (!qq || x.name.includes(qq))).slice(0, 40) : [];
        const lateIds = new Set(late.map(e => e.id));
        const byHome = {}; late.forEach(e => { const h = e.home || "غير محدد"; byHome[h] = (byHome[h] || 0) + 1; });
        const homes = Object.entries(byHome).sort((a, b) => b[1] - a[1]);
        const byReason = {}; late.forEach(e => { const r = e.reason || "بدون سبب"; byReason[r] = (byReason[r] || 0) + 1; });
        const nowT = `${maPad(new Date().getHours())}:${maPad(new Date().getMinutes())}`;
        const maxH = Math.max(1, ...homes.map(h => h[1]));
        return (
          <div className="grid gap-4">
            <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
              <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#fbbf24,#b45309)" }}><b>{maAr(late.length)}</b><small>المتأخرون اليوم</small></div>
              <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#64748b,#334155)" }}><b>{maAr(late.length ? Math.round(late.reduce((a, e) => a + (e.mins || 0), 0) / late.length) : 0)} د</b><small>متوسط مدة التأخر</small></div>
              <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#f87171,#b91c1c)" }}><b>{maAr(late.filter(e => e.mins >= 30).length)}</b><small>تأخر ٣٠ دقيقة فأكثر</small></div>
              <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#14b8a6,#0f766e)" }}><b>{maAr(homes.length && homes[0][0] !== "غير محدد" ? homes[0][0] : "—")}</b><small>أكثر مكان سكن تأخراً</small></div>
            </div>

            {/* تسجيل تأخر */}
            <div className="ma-card p-4">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                <div style={{ fontWeight: 900, fontSize: 15 }}>🌅 تسجيل تأخر صباحي — {maDay(D)} {maHijri(D)}</div>
                <label className="flex items-center gap-2" style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>⏰ بداية الدوام <input type="time" className="ma-inp" style={{ width: 120, height: 34 }} value={lateStart} onChange={e => e.target.value && saveLateStart(e.target.value)} /></label>
              </div>
              <div className="flex gap-2 flex-wrap">
                <input className="ma-inp" style={{ flex: "2 1 220px" }} placeholder="🔍 اكتب اسم الطالب…" value={lateQ} onChange={e => setLateQ(e.target.value)} />
                <select className="ma-inp" style={{ flex: "1 1 160px" }} value={lateCk} onChange={e => setLateCk(e.target.value)}>
                  <option value="">كل الفصول</option>
                  {classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}
                </select>
              </div>
              {hits.length > 0 && (
                <div style={{ marginTop: 10, border: "1px solid #e2e8f0", borderRadius: 14, maxHeight: 300, overflowY: "auto" }}>
                  {hits.map(x => (
                    <div key={x.id} className="flex items-center gap-3" style={{ padding: "9px 12px", borderBottom: "1px solid #f1f5f9", background: lateIds.has(x.id) ? "#fffbeb" : "#fff" }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 900, fontSize: 14 }}>{x.name}</div>
                        <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>{maClassName(x.ck)}{x.home ? ` • 🏠 ${x.home}` : ""}</div>
                      </div>
                      {lateIds.has(x.id) ? <span style={{ fontSize: 12, fontWeight: 900, color: "#b45309" }}>✓ مسجّل</span>
                        : <button className="ma-btn gold" style={{ padding: "6px 14px" }} onClick={() => setLateAdd({ s: x, time: nowT, reason: "", home: x.home || "" })}>＋ تأخر</button>}
                    </div>))}
                </div>
              )}
              {(lateQ.trim() || lateCk) && !hits.length && <div style={{ marginTop: 10, color: "#94a3b8", fontWeight: 800, textAlign: "center" }}>لا يوجد طالب بهذا الاسم</div>}
            </div>

            {/* قائمة المتأخرين */}
            <div className="ma-card" style={{ overflow: "hidden" }}>
              <div className="flex items-center justify-between flex-wrap gap-2 p-4" style={{ borderBottom: "1px solid #eef2f6" }}>
                <div style={{ fontWeight: 900, fontSize: 15 }}>📄 المتأخرون اليوم ({maAr(late.length)})</div>
                <button className="ma-btn gold" disabled={!late.length} onClick={printLate}>🖨 طباعة كشف التأخر</button>
              </div>
              {late.length ? late.map((e, i) => (
                <div key={e.id} className="flex items-center gap-3 flex-wrap" style={{ padding: "10px 14px", borderBottom: "1px solid #f1f5f9" }}>
                  <span style={{ minWidth: 58, textAlign: "center", borderRadius: 12, padding: "6px 8px", fontWeight: 900, color: "#fff", background: e.mins >= 30 ? "#dc2626" : e.mins >= 15 ? "#f97316" : "#f59e0b" }}>{maAr(e.mins)} د</span>
                  <div style={{ flex: "1 1 200px", minWidth: 0 }}>
                    <div style={{ fontWeight: 900, fontSize: 14 }}>{e.name}</div>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>{maClassName(e.ck)} • حضر {maAr(e.time)}{e.reason ? ` • ${e.reason}` : ""}{e.home ? ` • 🏠 ${e.home}` : ""}</div>
                  </div>
                  <button className="ma-btn red" style={{ padding: "5px 10px" }} onClick={() => delLate(e)}>🗑</button>
                </div>)) : <div style={{ padding: 30, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد تأخر مسجّل لهذا اليوم</div>}
            </div>

            {late.length > 0 && (
              <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
                <div className="ma-card p-4">
                  <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 8 }}>🏠 التأخر حسب مكان السكن</div>
                  {homes.map(([h, n]) => (
                    <div key={h} className="ma-bar" style={{ gridTemplateColumns: "110px 1fr 36px" }}>
                      <div style={{ fontWeight: 800, fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{h}</div>
                      <div className="tr"><div className="fl" style={{ width: `${n / maxH * 100}%`, background: "linear-gradient(90deg,#f59e0b,#fbbf24)" }} /></div>
                      <b style={{ color: "#b45309", textAlign: "left" }}>{maAr(n)}</b>
                    </div>))}
                </div>
                <div className="ma-card p-4">
                  <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 8 }}>📌 أسباب التأخر</div>
                  <div className="flex gap-2 flex-wrap">{Object.entries(byReason).sort((a, b) => b[1] - a[1]).map(([r, n]) => <span key={r} style={{ background: "#fffbeb", border: "1px solid #fcd34d", color: "#92400e", borderRadius: 999, padding: "5px 12px", fontWeight: 800, fontSize: 13 }}>{r} <b>{maAr(n)}</b></span>)}</div>
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* ═══ الحصر الأسبوعي ═══ */}
      {tab === "range" && !isT && <MaRangeStats classes={classes} />}
      {tab === "weekly" && !isT && (() => {
        const dayRecs = k => (wk && wk[k]) || {};
        const byClass = classes.map(c => {
          const recs = wkDays.map(k => dayRecs(k)[c.ck]).filter(Boolean);
          const ab = recs.reduce((a, r) => a + (r.absent || []).length, 0);
          const poss = recs.reduce((a, r) => a + (r.total || 0), 0);
          return { ...c, ab, poss, days: recs.length, rate: poss ? ab / poss : 0 };
        });
        const maxAb = Math.max(1, ...byClass.map(x => x.ab));
        const perDay = wkDays.map(k => { const v = Object.values(dayRecs(k)); return { k, ab: v.reduce((a, r) => a + (r.absent || []).length, 0), cls: v.length, tot: v.reduce((a, r) => a + (r.total || 0), 0) }; });
        const maxDay = Math.max(1, ...perDay.map(d => d.ab));
        const weekAb = perDay.reduce((a, d) => a + d.ab, 0), weekTot = perDay.reduce((a, d) => a + d.tot, 0);
        const lateAll = wkDays.flatMap(k => (wkLate && wkLate[k]) || []);
        const lateByCk = {}; lateAll.forEach(e => lateByCk[e.ck] = (lateByCk[e.ck] || 0) + 1);
        const stu = {}; wkDays.forEach(k => Object.values(dayRecs(k)).forEach(r => (r.absent || []).forEach(a => { const key = a.name + "|" + r.ck; (stu[key] = stu[key] || { n: a.name, ck: r.ck, days: [] }).days.push(k); })));
        const topStu = Object.values(stu).sort((a, b) => b.days.length - a.days.length);
        const sorted = [...byClass].filter(x => x.days).sort((a, b) => b.ab - a.ab);
        const worst = sorted[0], worstDay = [...perDay].sort((a, b) => b.ab - a.ab)[0];
        const wA = maDate(wkDays[0]), wB = maDate(wkDays[4]);
        const heat = (n) => n === 0 ? "#f0fdf4" : n <= 1 ? "#fef9c3" : n <= 3 ? "#fed7aa" : n <= 5 ? "#fca5a5" : "#ef4444";
        const printWeek = () => {
          const rows = classes.map(c => { const b = byClass.find(x => x.ck === c.ck); return `<tr><td class="nm">${maClassName(c.ck)}</td>${wkDays.map(k => { const r = dayRecs(k)[c.ck]; const n = r ? r.absent.length : null; return `<td style="background:${n == null ? "#f8fafc" : heat(n)}">${n == null ? "—" : maAr(n)}</td>`; }).join("")}<td style="font-weight:900;color:#b91c1c">${maAr(b.ab)}</td><td>${b.poss ? maAr(Math.round(b.rate * 1000) / 10) + "٪" : "—"}</td></tr>`; }).join("");
          const top = topStu.filter(x => x.days.length >= 2).slice(0, 30).map((x, i) => `<tr><td>${maAr(i + 1)}</td><td class="nm">${x.n}</td><td>${maClassName(x.ck)}</td><td style="font-weight:900;color:#b91c1c">${maAr(x.days.length)}</td><td style="font-size:11px">${x.days.map(k => maDay(maDate(k))).join("، ")}</td></tr>`).join("");
          open(`<section class="pg">${header(`الحصر الأسبوعي للغياب — من ${maHijri(wA)} إلى ${maHijri(wB)}`)}
            <div class="kp"><div style="--c:#b91c1c"><b>${maAr(weekAb)}</b>إجمالي الغياب</div><div style="--c:#334155"><b>${maAr(Math.round(weekAb / Math.max(1, perDay.filter(d => d.cls).length) * 10) / 10)}</b>متوسط الغياب اليومي</div><div style="--c:#a16207"><b>${worst ? maClassName(worst.ck) : "—"}</b>الأعلى غياباً</div><div style="--c:#15803d"><b>${maAr(weekTot ? Math.round((weekTot - weekAb) / weekTot * 100) : 0)}٪</b>نسبة الحضور</div></div>
            <table><thead><tr><th>الفصل</th>${wkDays.map(k => `<th>${maDay(maDate(k))}</th>`).join("")}<th>المجموع</th><th>نسبة الغياب</th></tr></thead><tbody>${rows}
            <tr style="background:#ecfeff"><td class="nm">المجموع اليومي</td>${perDay.map(d => `<td style="font-weight:900">${maAr(d.ab)}</td>`).join("")}<td style="font-weight:900;color:#b91c1c">${maAr(weekAb)}</td><td></td></tr></tbody></table>
            ${top ? `<div class="tt"><span style="font-size:14px">الطلاب المتكرر غيابهم (يومان فأكثر)</span></div><table><thead><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>أيام الغياب</th><th>الأيام</th></tr></thead><tbody>${top}</tbody></table>` : ""}
            <div class="sg"><div>وكيل شؤون الطلاب<br><span>............................</span></div><div>مدير المدرسة<br><span>............................</span></div></div></section>`, "الحصر الأسبوعي");
        };
        return (
          <div className="grid gap-4">
            <div className="ma-card p-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <button className="ma-btn" onClick={() => shiftWeek(-1)}>→ الأسبوع السابق</button>
                <div style={{ textAlign: "center", flex: "1 1 200px" }}>
                  <div style={{ fontWeight: 900, fontSize: 16 }}>📈 الحصر الأسبوعي</div>
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>من {maHijri(wA)} إلى {maHijri(wB)}</div>
                </div>
                <button className="ma-btn" onClick={() => shiftWeek(1)} disabled={wkDays[0] > maKey(new Date())}>الأسبوع التالي ←</button>
              </div>
            </div>
            {!wk ? <div className="ma-card p-10 text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>جاري تحميل الأسبوع…</div> : (<>
              <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
                <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#f87171,#b91c1c)" }}><b>{maAr(weekAb)}</b><small>إجمالي الغياب في الأسبوع</small></div>
                <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#64748b,#334155)" }}><b>{maAr(Math.round(weekAb / Math.max(1, perDay.filter(d => d.cls).length) * 10) / 10)}</b><small>متوسط الغياب اليومي</small></div>
                <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#fbbf24,#b45309)" }}><b style={{ fontSize: 20 }}>{worst && worst.ab ? maClassName(worst.ck) : "—"}</b><small>الفصل الأعلى غياباً {worst && worst.ab ? `(${maAr(worst.ab)})` : ""}</small></div>
                <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#4ade80,#15803d)" }}><b>{maAr(weekTot ? Math.round((weekTot - weekAb) / weekTot * 100) : 0)}٪</b><small>نسبة الحضور الأسبوعية</small></div>
                <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#fbbf24,#b45309)" }}><b>{maAr(lateAll.length)}</b><small>حالات التأخر الصباحي</small></div>
              </div>

              {/* الأيام */}
              <div className="ma-card p-4">
                <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 10 }}>📅 الغياب حسب اليوم {worstDay && worstDay.ab ? <small style={{ color: "#b91c1c" }}>— الأعلى: {maDay(maDate(worstDay.k))}</small> : null}</div>
                <div className="ma-wk-days" style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: 10 }}>
                  {perDay.map(d => (
                    <button key={d.k} className="ma-wd" style={{ cursor: "pointer", fontFamily: "inherit", borderColor: d.k === maKey(new Date()) ? "#14b8a6" : undefined }} onClick={() => { setDateK(d.k); followToday.current = d.k === maKey(new Date()); setTab("stats"); }}>
                      <div className="dn" style={{ fontSize: 12.5, fontWeight: 900, color: "#475569" }}>{maDay(maDate(d.k))}</div>
                      <div style={{ height: 70, display: "flex", alignItems: "flex-end", justifyContent: "center", margin: "6px 0" }}>
                        <div style={{ width: "46%", minHeight: 4, height: `${d.ab / maxDay * 100}%`, borderRadius: "8px 8px 3px 3px", background: d.cls ? "linear-gradient(180deg,#f87171,#dc2626)" : "#e2e8f0" }} />
                      </div>
                      <div className="dv" style={{ fontSize: 24, fontWeight: 900, color: d.cls ? "#b91c1c" : "#cbd5e1" }}>{d.cls ? maAr(d.ab) : "—"}</div>
                      <div style={{ fontSize: 10.5, fontWeight: 800, color: "#94a3b8" }}>{d.cls ? `${maAr(d.cls)} فصل` : "لا تحضير"}</div>
                    </button>))}
                </div>
              </div>

              {/* مقارنة الفصول */}
              <div className="ma-card p-4">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                  <div style={{ fontWeight: 900, fontSize: 15 }}>🏁 مقارنة الغياب بين الفصول</div>
                  <button className="ma-btn gold" onClick={printWeek}>🖨 طباعة الحصر الأسبوعي</button>
                </div>
                {sorted.length ? sorted.map((x, i) => { const L = MA_LV[x.lv]; return (
                  <div key={x.ck} className="ma-bar">
                    <div style={{ fontWeight: 900, fontSize: 13, color: L.c, whiteSpace: "nowrap" }}>{i < 3 && x.ab ? ["🥇", "🥈", "🥉"][i] : ""} {L.s} / {maAr(x.sec)}</div>
                    <div className="tr"><div className="fl" style={{ width: `${Math.max(2, x.ab / maxAb * 100)}%`, background: `linear-gradient(90deg,${L.c},${L.c}aa)` }} /></div>
                    <div style={{ textAlign: "left", lineHeight: 1.1 }}><b style={{ fontSize: 16, color: "#b91c1c" }}>{maAr(x.ab)}</b><div style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8" }}>{maAr(Math.round(x.rate * 1000) / 10)}٪</div></div>
                  </div>); }) : <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد تحضير في هذا الأسبوع</div>}
                <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, marginTop: 6 }}>النسبة = أيام غياب الفصل ÷ (عدد طلابه × أيام التحضير)</div>
              </div>

              {/* الخريطة الحرارية */}
              <div className="ma-card p-4">
                <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 10 }}>🌡 الفصول × الأيام</div>
                <div style={{ overflowX: "auto", borderRadius: 14, border: "1px solid #eef2f6" }}>
                  <table className="ma-heat" style={{ width: "100%", borderCollapse: "collapse", minWidth: 480 }}>
                    <thead><tr><th style={{ position: "sticky", right: 0 }}>الفصل</th>{wkDays.map(k => <th key={k}>{maDay(maDate(k))}</th>)}<th>المجموع</th><th style={{ background: "#b45309" }}>تأخر</th></tr></thead>
                    <tbody>{classes.map(c => { const b = byClass.find(x => x.ck === c.ck); return (
                      <tr key={c.ck}><td style={{ position: "sticky", right: 0, background: "#fff", color: MA_LV[c.lv].c, textAlign: "right", whiteSpace: "nowrap" }}>{MA_LV[c.lv].s} / {maAr(c.sec)}</td>
                        {wkDays.map(k => { const r = dayRecs(k)[c.ck]; const n = r ? r.absent.length : null; return <td key={k} style={{ background: n == null ? "#f8fafc" : heat(n), color: n == null ? "#cbd5e1" : n > 5 ? "#fff" : "#7f1d1d" }}>{n == null ? "—" : maAr(n)}</td>; })}
                        <td style={{ color: "#b91c1c" }}>{maAr(b.ab)}</td><td style={{ color: "#b45309", background: "#fffbeb" }}>{maAr(lateByCk[c.ck] || 0)}</td></tr>); })}</tbody>
                  </table>
                </div>
                <div className="flex gap-2 flex-wrap mt-2" style={{ fontSize: 11, fontWeight: 800, color: "#64748b" }}>{[[0, "لا غياب"], [1, "١"], [3, "٢–٣"], [5, "٤–٥"], [6, "٦+"]].map(([n, l]) => <span key={l} className="flex items-center gap-1"><i style={{ width: 14, height: 14, borderRadius: 4, background: heat(n), display: "inline-block" }} />{l}</span>)}<span className="flex items-center gap-1"><i style={{ width: 14, height: 14, borderRadius: 4, background: "#f8fafc", border: "1px solid #e2e8f0", display: "inline-block" }} />لم يُحضَّر</span></div>
              </div>

              {/* الطلاب المتكرر غيابهم */}
              <div className="ma-card p-4">
                <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 10 }}>🎯 الطلاب الأكثر غياباً هذا الأسبوع</div>
                {topStu.length ? topStu.slice(0, 40).map((x, i) => (
                  <div key={x.n + x.ck} className="flex items-center gap-3" style={{ padding: "9px 4px", borderBottom: "1px solid #f1f5f9" }}>
                    <span style={{ width: 34, height: 34, borderRadius: 12, display: "grid", placeItems: "center", fontWeight: 900, color: "#fff", background: x.days.length >= 3 ? "#dc2626" : x.days.length === 2 ? "#f97316" : "#94a3b8", flexShrink: 0 }}>{maAr(x.days.length)}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 900, fontSize: 14 }}>{x.n}</div>
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>{maClassName(x.ck)} • {x.days.map(k => maDay(maDate(k))).join("، ")}</div>
                    </div>
                    <div className="flex gap-1">{wkDays.map(k => <i key={k} title={maDay(maDate(k))} style={{ width: 10, height: 10, borderRadius: 3, display: "inline-block", background: x.days.includes(k) ? "#dc2626" : "#e2e8f0" }} />)}</div>
                  </div>)) : <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد غياب هذا الأسبوع 🎉</div>}
              </div>
            </>)}
          </div>
        );
      })()}

      {/* ═══ الأرشيف ═══ */}
      {tab === "arch" && !isT && (
        <div className="ma-card p-4">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <div style={{ fontWeight: 900, fontSize: 15 }}>🗂 أرشيف التحضير اليومي</div>
            <input className="ma-inp" style={{ maxWidth: 280 }} placeholder="🔍 بحث عن طالب في الأرشيف" value={archQ} onChange={e => setArchQ(e.target.value)} />
          </div>
          {idx === null ? <div style={{ padding: 30, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>جاري التحميل…</div> : archQ.trim() ? (() => {
            const hits = idx.flatMap(d => (d.names || []).filter(x => x.n.includes(archQ.trim())).map(x => ({ ...x, d })));
            const by = {}; hits.forEach(h => { (by[h.n] = by[h.n] || []).push(h); });
            return Object.keys(by).length ? Object.entries(by).map(([n, hs]) => (
              <div key={n} style={{ border: "1px solid #fecaca", borderRadius: 14, padding: 10, marginBottom: 8, background: "#fffafa" }}>
                <div style={{ fontWeight: 900 }}>{n} <span style={{ color: "#b91c1c" }}>— غاب {maAr(hs.length)} يوم</span> <small style={{ color: "#64748b" }}>({maClassName(hs[0].c)})</small></div>
                <div className="flex gap-1 flex-wrap mt-1">{hs.map((h, i) => <button key={i} className="ma-btn" style={{ padding: "3px 10px", fontSize: 11.5 }} onClick={() => { followToday.current = h.d.date === maKey(new Date()); setDateK(h.d.date); setTab("stats"); }}>{h.d.dayName} {h.d.hijri}</button>)}</div>
              </div>)) : <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد غياب مسجّل لهذا الاسم</div>;
          })() : idx.length ? (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
                <thead><tr style={{ background: "#0f766e", color: "#fff" }}>{["اليوم", "التاريخ الهجري", "الميلادي", "فصول", "الغائبون", ""].map(h => <th key={h} style={{ padding: 9, fontWeight: 900 }}>{h}</th>)}</tr></thead>
                <tbody>{idx.map((d, i) => (
                  <tr key={d.date} style={{ background: i % 2 ? "#f8fafc" : "#fff", borderBottom: "1px solid #eef2f6" }}>
                    <td style={{ padding: 8, fontWeight: 900 }}>{d.dayName}</td><td style={{ padding: 8 }}>{d.hijri}</td><td style={{ padding: 8, color: "#64748b" }}>{maGreg(maDate(d.date))}</td>
                    <td style={{ padding: 8, textAlign: "center" }}>{maAr(d.classes)}/{maAr(classes.length)}</td>
                    <td style={{ padding: 8, textAlign: "center", fontWeight: 900, color: "#b91c1c" }}>{maAr(d.absent)}</td>
                    <td style={{ padding: 8 }}><button className="ma-btn" style={{ padding: "5px 12px" }} onClick={() => { followToday.current = d.date === maKey(new Date()); setDateK(d.date); setTab("stats"); }}>عرض ←</button></td>
                  </tr>))}</tbody>
              </table>
            </div>) : <div style={{ padding: 30, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا توجد أيام مؤرشفة بعد — تُحفظ تلقائياً عند اعتماد التحضير</div>}
          <div style={{ fontSize: 11.5, color: "#94a3b8", fontWeight: 700, marginTop: 10 }}>💾 يُحفظ كل يوم في سجل مستقل على الخادم ويبقى محفوظاً للأعوام القادمة</div>
        </div>
      )}

      {/* ═══ الفصول والطلاب ═══ */}
      {tab === "manage" && !isT && (
        <div className="grid gap-4">
          <div className="ma-card p-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <div style={{ fontWeight: 900, fontSize: 15 }}>📥 استيراد كشوف الفصول من نور</div>
                <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>اختر ملفاً أو عدة ملفات دفعة واحدة (حتى ١٤ فصلاً) — يُتعرَّف على الصف والفصل تلقائياً من الكشف</div>
              </div>
              <input ref={fileRef} type="file" multiple accept=".xlsx,.xls,.csv" hidden onChange={onFiles} />
              <button className="ma-btn grn" disabled={busy} onClick={() => fileRef.current?.click()}>{busy ? "⏳ جاري القراءة…" : "📥 استيراد ملفات Excel"}</button>
            </div>
            <div className="flex gap-4 flex-wrap mt-4" style={{ fontSize: 12.5, fontWeight: 800 }}>
              {MA_LV.map((L, li) => <label key={li} className="flex items-center gap-2" style={{ color: L.c }}>عدد فصول {L.n}: <input type="number" min="0" max="12" value={counts[li]} onChange={e => { const c = [...counts]; c[li] = Math.max(0, Math.min(12, +e.target.value || 0)); saveCounts(c); }} className="ma-inp" style={{ width: 64, height: 34 }} /></label>)}
              <label className="flex items-center gap-2" style={{ color: "#b91c1c" }}>⏰ موعد تنبيه عدم الاعتماد: <input type="time" value={deadline} onChange={e => e.target.value && saveDeadline(e.target.value)} className="ma-inp" style={{ width: 120, height: 34 }} /></label>
              <span style={{ color: "#64748b" }}>إجمالي الطلاب المثبّتين: {maAr(totalStudents)}</span>
            </div>
          </div>
          {(() => { const all = rosAllOf(rosters); const nNew = all.filter(x => x.s.add).length, nMv = all.filter(x => maArr(x.s.mv).length).length, nLeft = Object.values(rosLeft).filter(x => x && !x.back).length; const t = gq.trim(); const res = t.length >= 2 ? all.filter(x => x.s.name.includes(t) || rosNN(x.s.name).includes(rosNN(t))).slice(0, 12) : [];
            return <div className="ma-card p-4 grid gap-3" style={{ borderTop: "5px solid #0f766e" }}>
              <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 16 }}>🗂️ سجل الطلاب الموحّد</b>
                <span className="ma-pill" style={{ minWidth: 0, background: "#f1f5f9", color: "#334155", cursor: "default" }}>👥 {maAr(all.length)} طالب</span>
                {nNew > 0 && <span className="ma-pill" style={{ minWidth: 0, background: "#ecfeff", color: "#0e7490", cursor: "default" }}>🆕 {maAr(nNew)} مضاف</span>}
                {nMv > 0 && <span className="ma-pill" style={{ minWidth: 0, background: "#f5f3ff", color: "#6d28d9", cursor: "default" }}>🔀 {maAr(nMv)} منقول</span>}
                {nLeft > 0 && <span className="ma-pill" style={{ minWidth: 0, background: "#fff7ed", color: "#9a3412", cursor: "default" }}>📤 {maAr(nLeft)} خارج الكشوف</span>}
                <button className="ma-btn pri" style={{ marginInlineStart: "auto" }} onClick={() => setAddF({ ck: mgCk || "", name: "", nid: "", dk: maKey(new Date()) })}>＋ إضافة طالب يدوياً</button>
                <button className="ma-btn" onClick={async () => setRosHist(rosHist ? null : Object.values(ptObj(await maGet(ROS_LOG))).filter(Boolean).sort((x, y) => (y.at || 0) - (x.at || 0)).slice(0, 40))}>🕘 سجل التحديثات</button></div>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", lineHeight: 1.9, background: "#f0fdfa", border: "1px solid #ccfbf1", borderRadius: 12, padding: "8px 12px" }}>✅ لكل طالب معرّف ثابت: عند رفع كشوف نور الجديدة أو النقل بين الفصول يبقى <b>غيابه وتأخره كاملاً</b> معه. • 🆕 الطالب الجديد يُسجَّل <b>تاريخ إضافته</b> ويبدأ احتسابه منه ولا يُمنح أوسمة «حضور كامل/بلا تأخر» عن فترة لم يكن فيها. • 📤 من يخرج من الكشف يُحفظ سجله ويُستعاد إن عاد.</div>
              <input className="ma-inp" value={gq} onChange={e => setGq(e.target.value)} placeholder="🔍 ابحث عن طالب في كل الفصول…" />
              {res.length > 0 && <div className="grid gap-1">{res.map(({ ck: k, s: x }) => <div key={x.id} className="flex items-center gap-2 flex-wrap" style={{ padding: "6px 10px", border: "1px solid #eef2f6", borderRadius: 12 }}><b style={{ flex: "1 1 180px" }}>{x.name}</b><span style={{ fontSize: 12, fontWeight: 900, color: MA_LV[+k[0] - 1]?.c }}>{maClassName(k)}</span><button className="ma-btn" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => { setMgCk(k); setGq(""); setTimeout(() => { try { document.getElementById("ros-" + x.id)?.scrollIntoView({ block: "center", behavior: "smooth" }); } catch {} }, 150); }}>فتح ←</button></div>)}</div>}
              {t.length >= 2 && !res.length && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#94a3b8" }}>لا نتائج</div>}
              {rosHist && <div className="grid gap-1" style={{ maxHeight: 260, overflow: "auto", border: "1px solid #e2e8f0", borderRadius: 12, padding: 8 }}>{!rosHist.length ? <div style={{ fontSize: 12.5, fontWeight: 800, color: "#94a3b8" }}>لا يوجد سجل بعد</div> : rosHist.map(h => <div key={h.at} style={{ fontSize: 12.5, fontWeight: 800, borderBottom: "1px dashed #eef2f6", padding: "4px 2px" }}><span style={{ color: "#64748b" }}>{new Date(h.at).toLocaleString("ar-SA", { dateStyle: "medium", timeStyle: "short" })} • {h.by} • {h.src}</span><div>{h.txt || [maArr(h.neu).length && `🆕 ${maAr(maArr(h.neu).length)} جديد`, maArr(h.moved).length && `🔀 ${maAr(maArr(h.moved).length)} منقول`, maArr(h.back).length && `↩️ ${maAr(maArr(h.back).length)} عائد`, maArr(h.gone).length && `📤 ${maAr(maArr(h.gone).length)} خرج`, h.ren && `✏️ ${maAr(h.ren)} اسم`].filter(Boolean).join(" • ") || "بدون تغييرات"}</div>{!h.txt && [...maArr(h.moved), ...maArr(h.neu)].length > 0 && <details><summary style={{ cursor: "pointer", color: "#0f766e" }}>التفاصيل</summary><div style={{ fontWeight: 700, color: "#475569" }}>{[...maArr(h.moved).map(x => "🔀 " + x), ...maArr(h.neu).map(x => "🆕 " + x), ...maArr(h.gone).map(x => "📤 " + x), ...maArr(h.back).map(x => "↩️ " + x)].map((x, i) => <div key={i}>{x}</div>)}</div></details>}</div>)}</div>}
            </div>; })()}
          <div className="ma-card p-4">
            <ClassPicker onPick={setMgCk} selected={mgCk} />
          </div>
          {mgCk && (() => { const st = studentsOf(mgCk); return (
            <div className="ma-card" style={{ overflow: "hidden", borderTop: `5px solid ${MA_LV[+mgCk[0] - 1]?.c}` }}>
              <div className="flex items-center justify-between flex-wrap gap-2 p-4" style={{ borderBottom: "1px solid #eef2f6", background: `linear-gradient(90deg,${MA_LV[+mgCk[0] - 1]?.soft},#fff)` }}>
                <div style={{ fontWeight: 900, fontSize: 17 }}>الصف {maClassName(mgCk)} <small style={{ color: "#64748b" }}>({maAr(st.length)} طالب{st.some(x => x.add) ? ` • 🆕 ${maAr(st.filter(x => x.add).length)} مضاف` : ""})</small></div>
                <div className="flex gap-2 flex-wrap">
                  <button className="ma-btn pri" onClick={() => setAddF({ ck: mgCk, name: "", nid: "", dk: maKey(new Date()) })}>＋ إضافة طالب</button>
                </div>
              </div>
              <datalist id="ma-homes2">{[...new Set(classes.flatMap(c => studentsOf(c.ck).map(x => x.home)).filter(Boolean))].map(h => <option key={h} value={h} />)}</datalist>
              <div style={{ maxHeight: "60vh", overflowY: "auto" }}>
                {st.map((s, i) => { const mv = maArr(s.mv); const lm = mv[mv.length - 1]; return (
                  <div key={s.id} id={"ros-" + s.id} className="flex items-center gap-2 flex-wrap" style={{ padding: "9px 14px", borderBottom: "1px solid #f1f5f9", background: s.add ? "linear-gradient(90deg,#ecfeff,#fff 60%)" : lm ? "linear-gradient(90deg,#f5f3ff,#fff 60%)" : "#fff" }}>
                    <span style={{ width: 28, textAlign: "center", fontWeight: 900, color: "#94a3b8" }}>{maAr(i + 1)}</span>
                    <div style={{ flex: "1 1 220px", minWidth: 0 }}>
                      <div style={{ fontWeight: 800 }}>{s.name} {s.nh ? <span title={`مربوط برقم الهوية …${s.n4 || ""}`} style={{ fontSize: 12 }}>🪪</span> : null}</div>
                      <div className="flex gap-1 flex-wrap" style={{ marginTop: 2 }}>
                        {s.add && <span style={{ fontSize: 11, fontWeight: 900, color: "#0e7490", background: "#cffafe", borderRadius: 999, padding: "1px 8px" }}>🆕 مضاف {maHijri(maDate(s.add))} — يُحتسب من تاريخ إضافته</span>}
                        {lm && <span title={mv.map(m => `${m.f ? maClassName(m.f) : "—"} ← ${maClassName(m.t)} (${m.d})`).join("\n")} style={{ fontSize: 11, fontWeight: 900, color: "#6d28d9", background: "#ede9fe", borderRadius: 999, padding: "1px 8px" }}>{lm.r ? "↩️ عاد" : "🔀 منقول"}{lm.f ? ` من ${maClassName(lm.f)}` : ""} {maHijri(maDate(lm.d))} • سجله معه</span>}
                        {maArr(s.on).length > 0 && <span title={maArr(s.on).join("\n")} style={{ fontSize: 11, fontWeight: 900, color: "#92400e", background: "#fef3c7", borderRadius: 999, padding: "1px 8px" }}>✏️ عُدّل اسمه</span>}
                      </div>
                    </div>
                    <input className="ma-inp" list="ma-homes2" style={{ width: 140, height: 34, fontSize: 12.5 }} placeholder="🏠 مكان السكن" defaultValue={s.home || ""} onBlur={e => { if ((e.target.value || "") !== (s.home || "")) setHome(mgCk, s.id, e.target.value.trim()); }} />
                    <button className="ma-btn" style={{ padding: "5px 9px" }} title="تعديل الاسم" onClick={() => renameStu(s, mgCk)}>✏️</button>
                    <button className="ma-btn" style={{ padding: "5px 9px" }} title={s.nh ? "تغيير رقم الهوية" : "ربط برقم الهوية"} onClick={() => setStuId(s, mgCk)}>🪪</button>
                    <select className="ma-inp" style={{ width: 160, height: 34, fontSize: 12.5 }} value="" onChange={e => moveStudent(s, mgCk, e.target.value)}>
                      <option value="">🔀 نقل بسجله إلى…</option>
                      {classes.filter(c => c.ck !== mgCk).map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}
                    </select>
                    <button className="ma-btn red" style={{ padding: "5px 9px" }} title="إخراج من الكشف (يبقى سجله)" onClick={() => outStu(s, mgCk)}>📤</button>
                  </div>); })}
                {!st.length && <div style={{ padding: 30, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>الفصل فارغ — استورد كشفه من نور أو أضف الطلاب</div>}
              </div>
            </div>); })()}
          {Object.values(rosLeft).some(x => x && !x.back) && <details className="ma-card p-4"><summary style={{ cursor: "pointer", fontWeight: 900 }}>📤 طلاب خارج الكشوف ({maAr(Object.values(rosLeft).filter(x => x && !x.back).length)}) — سجلهم محفوظ ويمكن إعادتهم</summary>
            <div className="grid gap-1 mt-2">{Object.values(rosLeft).filter(x => x && !x.back).sort((a, b) => String(b.left).localeCompare(String(a.left))).map(x => <div key={x.id} className="flex items-center gap-2 flex-wrap" style={{ padding: "6px 10px", border: "1px solid #fed7aa", borderRadius: 12, background: "#fffbf5" }}>
              <b style={{ flex: "1 1 180px" }}>{x.name}</b><small style={{ fontWeight: 800, color: "#9a3412" }}>{x.ck ? maClassName(x.ck) : ""} • {x.why || "خرج"} {x.left ? maHijri(maDate(x.left)) : ""}</small>
              <select className="ma-inp" style={{ width: 170, height: 34, fontSize: 12.5 }} value="" onChange={e => backStu(x, e.target.value)}><option value="">↩️ إعادته إلى…</option>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select></div>)}</div></details>}
          {addF && <div style={{ position: "fixed", inset: 0, zIndex: 420, background: "rgba(15,23,42,.5)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => !busy && setAddF(null)}>
            <div className="ma-card grid gap-3" style={{ width: "min(460px,100%)", padding: 20, display: "grid", gap: 12 }} onClick={e => e.stopPropagation()}>
              <b style={{ fontSize: 18 }}>＋ إضافة طالب يدوياً</b>
              <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", display: "grid", gap: 4 }}>اسم الطالب<input className="ma-inp" value={addF.name} onChange={e => setAddF({ ...addF, name: e.target.value })} placeholder="الاسم الرباعي" autoFocus /></label>
              <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", display: "grid", gap: 4 }}>الفصل<select className="ma-inp" value={addF.ck} onChange={e => setAddF({ ...addF, ck: e.target.value })}><option value="">— اختر —</option>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select></label>
              <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", display: "grid", gap: 4 }}>رقم الهوية (اختياري — لدخول ولي الأمر)<input className="ma-inp" inputMode="numeric" value={addF.nid} onChange={e => setAddF({ ...addF, nid: licNormId(e.target.value).slice(0, 10) })} /></label>
              <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", display: "grid", gap: 4 }}>تاريخ الإضافة (يبدأ احتساب غيابه وتأخره منه){addF.dk ? <span style={{ color: "#0f766e" }}> — {maDay(maDate(addF.dk))} {maHijri(maDate(addF.dk))}</span> : null}<input className="ma-inp" type="date" value={addF.dk} max={maKey(new Date())} onChange={e => setAddF({ ...addF, dk: e.target.value })} /></label>
              <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setAddF(null)}>إغلاق</button><button className="ma-btn pri" disabled={busy || !addF.name.trim() || !addF.ck} onClick={addStu}>💾 إضافة</button></div>
            </div></div>}
          <div className="ma-card p-4" style={{ background: "#fffbeb", borderColor: "#fcd34d" }}>
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3" style={{ paddingBottom: 10, borderBottom: "1px dashed #fcd34d" }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: "#78350f" }}>👤 دخول المعلمين بالسجل المدني — استورد تقرير الحضور والانصراف (نفس ملف سجل الرخصة المهنية)</div>
              <input ref={staffRef} type="file" accept=".xlsx,.xls,.csv" hidden onChange={onStaff} />
              <button className="ma-btn grn" onClick={() => staffRef.current?.click()} disabled={busy}>📥 استيراد المعلمين</button>
            </div>
            <div style={{ fontWeight: 900, marginBottom: 6 }}>🔗 رابط التحضير للمعلمين</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#78350f", marginBottom: 8, lineHeight: 1.9 }}>رابط <b>ثابت</b> يُرسل مرة واحدة ويعمل كل يوم — يفتح تلقائياً على <b>تاريخ اليوم</b> (الهجري والميلادي)، يختار المعلم الفصل ويحضّر ويعتمد باسمه. يمكنك أيضاً إرسال رسالة التذكير اليومية بزر «تذكير اليوم».</div>
            <div dir="ltr" style={{ background: "#fff", border: "1px solid #fde68a", borderRadius: 10, padding: "8px 10px", fontSize: 12.5, wordBreak: "break-all", userSelect: "all" }}>{window.location.origin + window.location.pathname}#attend</div>
            <div className="flex gap-2 mt-2">
              <button className="ma-btn" onClick={() => { try { navigator.clipboard.writeText(window.location.origin + window.location.pathname + "#attend"); toast("✅ تم نسخ الرابط"); } catch {} }}>📋 نسخ</button>
              <a className="ma-btn" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent("رابط التحضير الصباحي (الحصة الثانية):\n" + window.location.origin + window.location.pathname + "#attend")}`}>💬 واتساب</a>
              <a className="ma-btn gold" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`🔔 تذكير التحضير — ${maDay(new Date())} ${maHijri(new Date())} الموافق ${maGreg(new Date())}\nنأمل إدخال غياب الحصة الثانية واعتماده قبل الساعة ${deadline} صباحاً:\n` + window.location.origin + window.location.pathname + "#attend")}`}>🔔 تذكير اليوم</a>
            </div>
          </div>
        </div>
      )}

      {/* معاينة الاستيراد */}
      {imp && (
        <div style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(15,23,42,.5)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => !busy && setImp(null)}>
          <div className="ma-card" style={{ width: "min(640px,100%)", maxHeight: "86vh", overflow: "auto", padding: 22 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontWeight: 900, fontSize: 18, marginBottom: 4 }}>📥 تثبيت الفصول ({maAr(imp.length)} ملف)</h3>
            <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginBottom: 12 }}>تأكد من الفصل لكل ملف — يتعرّف النظام على كل طالب سابق (ولو انتقل لفصل آخر) فيبقى غيابه وتأخره معه، ويُظهر لك التغييرات قبل الحفظ</div>
            <label className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12.5, fontWeight: 800, color: "#0e7490", marginBottom: 10 }}>🆕 تاريخ إضافة الطلاب الجدد (يبدأ احتسابهم منه): <input type="date" className="ma-inp" style={{ width: 160, height: 34 }} value={impDk || maKey(new Date())} max={maKey(new Date())} onChange={e => setImpDk(e.target.value)} /></label>
            {imp.map((x, i) => (
              <div key={i} className="flex items-center gap-3 flex-wrap" style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: "10px 12px", marginBottom: 8, background: x.names.length ? "#fff" : "#fef2f2" }}>
                <div style={{ flex: "1 1 220px", minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>📄 {x.file}</div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: x.names.length ? "#15803d" : "#b91c1c" }}>{x.names.length ? `👥 ${maAr(x.names.length)} طالب` : "لم أجد أسماء"}{x.detected ? " • ✓ تم التعرف على الفصل" : ""}</div>
                </div>
                <select className="ma-inp" style={{ width: 180, borderColor: x.names.length && !x.ck ? "#f87171" : undefined }} value={x.ck} onChange={e => setImp(imp.map((y, j) => j === i ? { ...y, ck: e.target.value } : y))} disabled={!x.names.length}>
                  <option value="">— اختر الفصل —</option>
                  {classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}{studentsOf(c.ck).length ? ` (${maAr(studentsOf(c.ck).length)} حالياً)` : ""}</option>)}
                </select>
              </div>))}
            <div className="flex gap-2 justify-end mt-3">
              <button className="ma-btn" onClick={() => setImp(null)} disabled={busy}>إلغاء</button>
              <button className="ma-btn pri" onClick={doImport} disabled={busy || !imp.some(x => x.names.length)}>{busy ? "⏳ جاري المقارنة…" : "🔎 مقارنة بالسجل الحالي ←"}</button>
            </div>
          </div>
        </div>
      )}

      {impPlan && (() => { const R = impPlan.rep; const Sec = ({ ic, t, c, bg, L, f }) => L.length ? <details open={L.length <= 12} style={{ border: `1px solid ${c}33`, background: bg, borderRadius: 14, padding: "8px 12px" }}><summary style={{ cursor: "pointer", fontWeight: 900, color: c }}>{ic} {t} ({maAr(L.length)})</summary><div className="grid gap-1 mt-2" style={{ maxHeight: 200, overflow: "auto" }}>{L.map((x, i) => <div key={i} style={{ fontSize: 13, fontWeight: 800 }}>{f(x)}</div>)}</div></details> : null;
        return <div style={{ position: "fixed", inset: 0, zIndex: 410, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => !busy && setImpPlan(null)}>
          <div className="ma-card grid gap-2" style={{ width: "min(680px,100%)", maxHeight: "88vh", overflow: "auto", padding: 20 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontWeight: 900, fontSize: 18 }}>🔎 التغييرات قبل التحديث</h3>
            <div className="flex gap-2 flex-wrap">{[["✓", "بلا تغيير", R.same, "#15803d", "#dcfce7"], ["🆕", "جديد", R.neu.length, "#0e7490", "#cffafe"], ["🔀", "منقول", R.moved.length, "#6d28d9", "#ede9fe"], ["↩️", "عائد", R.back.length, "#0369a1", "#e0f2fe"], ["✏️", "تعديل اسم", R.ren.length, "#92400e", "#fef3c7"], ["🪪", "تصحيح هوية", R.idfix.length, "#0f766e", "#ccfbf1"], ["📌", "أُبقي (غير وارد بالكشف)", R.kept.length, "#475569", "#f1f5f9"], ["📤", "خرج من الكشف", R.gone.length, "#b91c1c", "#fee2e2"]].map(([ic, l, n, c, bg]) => <span key={l} style={{ background: bg, color: c, borderRadius: 14, padding: "6px 12px", fontWeight: 900, fontSize: 13 }}>{ic} {l}: {maAr(n)}</span>)}</div>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>كل طالب سابق يحتفظ بمعرّفه وسجل غيابه وتأخره كاملاً — حتى المنقول بين الفصول.</div>
            <Sec ic="🆕" t={`طلاب جدد — يُحتسبون من ${maHijri(maDate(impPlan.dk))}`} c="#0e7490" bg="#ecfeff" L={R.neu} f={x => `${x.s.name} ← ${maClassName(x.ck)}`} />
            <Sec ic="🔀" t="منقولون بين الفصول (بسجلهم)" c="#6d28d9" bg="#f5f3ff" L={R.moved} f={x => `${x.s.name}: ${maClassName(x.from)} ← ${maClassName(x.ck)}`} />
            <Sec ic="↩️" t="عائدون (استُعيد سجلهم)" c="#0369a1" bg="#f0f9ff" L={R.back} f={x => `${x.s.name} ← ${maClassName(x.ck)}`} />
            <Sec ic="✏️" t="تعديل أسماء" c="#92400e" bg="#fffbeb" L={R.ren} f={x => `${x.old} ← ${x.s.name}`} />
            <Sec ic="🪪" t="تصحيح رقم الهوية من كشف نور (يحلّ مشكلة عدم قبول الهوية)" c="#0f766e" bg="#f0fdfa" L={R.idfix} f={x => `${x.s.name} (${maClassName(x.ck)})`} />
            <Sec ic="📌" t="لم يرد في الكشف الجديد — أُبقي في فصله دون حذف" c="#475569" bg="#f8fafc" L={R.kept} f={x => `${x.s.name} (${maClassName(x.ck)})`} />
            <label className="flex items-center gap-2" style={{ fontSize: 13, fontWeight: 800, color: "#334155", background: "#f8fafc", borderRadius: 12, padding: "8px 12px" }}><input type="checkbox" checked={!impKeep} onChange={async e => { const k = !e.target.checked; setImpKeep(k); setBusy(true); setImpPlan(await rosPlan(rosters, rosItems(imp), impPlan.dk, { keep: k })); setBusy(false); }} /> نقل من لم يرد في الكشف إلى «خارج الكشوف» (يبقى سجله محفوظاً)</label>
            <Sec ic="📤" t="لم يرد في الكشف الجديد — يُنقل إلى «خارج الكشوف» ويبقى سجله" c="#b91c1c" bg="#fef2f2" L={R.gone} f={x => `${x.s.name} (${maClassName(x.ck)})`} />
            <div className="flex gap-2 justify-end mt-2"><button className="ma-btn" disabled={busy} onClick={() => setImpPlan(null)}>→ رجوع</button><button className="ma-btn pri" disabled={busy} onClick={applyImport}>{busy ? "⏳ جاري الحفظ…" : "✅ اعتماد التحديث"}</button></div>
          </div></div>; })()}

      {lateAdd && (
        <div style={{ position: "fixed", inset: 0, zIndex: 450, background: "rgba(15,23,42,.5)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => !busy && setLateAdd(null)}>
          <div className="ma-card" style={{ width: "min(460px,100%)", padding: 22 }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 18, fontWeight: 900 }}>🌅 تسجيل تأخر</div>
            <div style={{ fontSize: 14, fontWeight: 900, color: "#0f766e", margin: "4px 0 12px" }}>{lateAdd.s.name} — {maClassName(lateAdd.s.ck)}</div>
            <div className="grid gap-3">
              <label style={{ fontSize: 12.5, fontWeight: 900, color: "#475569" }}>⏰ وقت الحضور
                <input type="time" className="ma-inp" value={lateAdd.time} onChange={e => setLateAdd({ ...lateAdd, time: e.target.value })} />
                <span style={{ fontSize: 12, color: "#b45309" }}>مدة التأخر: {maAr(lateMinutes(lateAdd.time))} دقيقة (بداية الدوام {maAr(lateStart)})</span>
              </label>
              <label style={{ fontSize: 12.5, fontWeight: 900, color: "#475569" }}>📌 السبب
                <select className="ma-inp" value={lateAdd.reason} onChange={e => setLateAdd({ ...lateAdd, reason: e.target.value })}><option value="">— اختر —</option>{MA_LATE_REASONS.map(r => <option key={r}>{r}</option>)}</select>
              </label>
              <label style={{ fontSize: 12.5, fontWeight: 900, color: "#475569" }}>🏠 مكان السكن (الحي)
                <input className="ma-inp" list="ma-homes" value={lateAdd.home} placeholder="مثال: حي الصفا" onChange={e => setLateAdd({ ...lateAdd, home: e.target.value })} />
                <datalist id="ma-homes">{[...new Set(classes.flatMap(c => studentsOf(c.ck).map(x => x.home)).filter(Boolean))].map(h => <option key={h} value={h} />)}</datalist>
              </label>
            </div>
            <div className="flex gap-2 justify-end mt-4"><button className="ma-btn" onClick={() => setLateAdd(null)} disabled={busy}>إلغاء</button><button className="ma-btn gold" onClick={saveLate} disabled={busy || !lateAdd.time}>{busy ? "⏳" : "💾 حفظ التأخر"}</button></div>
          </div>
        </div>
      )}
      {editAsk && (
        <div style={{ position: "fixed", inset: 0, zIndex: 450, background: "rgba(15,23,42,.5)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => setEditAsk(null)}>
          <div className="ma-card" style={{ width: "min(440px,100%)", padding: 22 }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 18, fontWeight: 900, marginBottom: 4 }}>✏️ تعديل غياب {ck && maClassName(ck)}</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b", marginBottom: 12 }}>اختر سبب التعديل — يُحفظ في سجل التعديلات باسمك</div>
            <div className="grid gap-2">
              {EDIT_REASONS.map(r => (
                <label key={r} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, border: `1.5px solid ${editAsk.r === r ? "#f59e0b" : "#e2e8f0"}`, background: editAsk.r === r ? "#fffbeb" : "#fff", cursor: "pointer", fontWeight: 800 }}>
                  <input type="radio" checked={editAsk.r === r} onChange={() => setEditAsk({ ...editAsk, r })} style={{ accentColor: "#d97706" }} />{r}
                </label>))}
              {editAsk.r === "أخرى" && <input className="ma-inp" autoFocus placeholder="اكتب السبب…" value={editAsk.other} onChange={e => setEditAsk({ ...editAsk, other: e.target.value })} />}
            </div>
            <div className="flex gap-2 justify-end mt-4">
              <button className="ma-btn" onClick={() => setEditAsk(null)}>إلغاء</button>
              <button className="ma-btn gold" disabled={!editAsk.r || (editAsk.r === "أخرى" && !editAsk.other.trim())} onClick={() => { setEditing({ reason: editAsk.r === "أخرى" ? "أخرى: " + editAsk.other.trim() : editAsk.r }); setEditAsk(null); toast("✏️ تم فتح التعديل — عدّل ثم اضغط «حفظ التعديل»"); }}>فتح التعديل ←</button>
            </div>
          </div>
        </div>
      )}
      {staffImp && (
        <div style={{ position: "fixed", inset: 0, zIndex: 450, background: "rgba(15,23,42,.5)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => !busy && setStaffImp(null)}>
          <div className="ma-card" style={{ width: "min(520px,100%)", maxHeight: "84vh", overflow: "auto", padding: 22 }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 18, fontWeight: 900, marginBottom: 8 }}>📥 تسجيل المعلمين بالسجل المدني ({maAr(staffImp.length)})</div>
            <div style={{ maxHeight: 280, overflow: "auto", border: "1px solid #e2e8f0", borderRadius: 12 }}>
              {staffImp.map((x, i) => <div key={x.nid} style={{ display: "flex", justifyContent: "space-between", padding: "6px 12px", borderBottom: "1px solid #f1f5f9", fontSize: 13, fontWeight: 700 }}><span>{maAr(i + 1)}. {x.name}</span><span dir="ltr" style={{ color: "#94a3b8" }}>••••••{x.nid.slice(-4)}</span></div>)}
            </div>
            <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700, margin: "10px 0" }}>🔒 يُحفظ الرقم مشفّراً ويُستخدم لدخول المعلم فقط — هي نفس قائمة سجل الرخصة المهنية.</div>
            <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setStaffImp(null)} disabled={busy}>إلغاء</button><button className="ma-btn pri" onClick={doStaffImport} disabled={busy}>{busy ? "⏳ جاري التسجيل…" : "✔ تسجيل المعلمين"}</button></div>
          </div>
        </div>
      )}

      {isT && onBack && <div className="text-center mt-4"><button className="ma-btn" onClick={onBack}>← الرئيسية</button></div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, fontSize: 13.5, maxWidth: "92vw", textAlign: "center" }}>{msg}</div>}
    </div>
  );
}


export { InRank, InStudent, InTools, InWarn, InWeekly, LeadDash, LeaderBoard, LessonPrepPage, LessonRecommendPage, LicenseTeacherPortal, LoginPage, LuckyWheelManual, LvReport, MRail, MaRangeStats, MeetingsPage, MessagesPage, MonthlyReportPage, MorningAttendancePage };
