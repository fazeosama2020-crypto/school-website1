// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { NafsTeam, sigReqSend, CV_CFG, CV_EVAL, CV_VN, CvImgs, CvQuick, CvThread, FIREBASE_URL, GD_CSS, GdThread, HFX_NODE, HdUpReminder, InBar, MA_ATT, MA_CSS, MA_LATE, MA_LV, MA_META, MA_ROSTER, ML_CFG, ML_CLS, ML_CSS, ML_DAY, ML_REP, MOE_LOGO, MaOffCard, NB_PIN, NB_PIN0, NQ_CSS, NQ_EX, NQ_G, NQ_RES, NQ_SCHOOL, NQ_SKC, NQ_STU, NQ_SUBJ, NqKeyBox, NqRecord, NqSkill, NqText, OB_CSS, OB_GC, OB_ITEMS, OB_LV, PT_COMM, PT_CSS, PT_EXC, PT_NOTES, PT_PREP, ROS_LEFT, RetentionAlert, S3_ITEMS, SCHOOL_LOGO, SIDX, SP, STT_CSS, StaffPermsPanel, TT_ABS, TT_NODE, TtNowBoard, absxSyncExc, annLoadAll, asmHij, asmK, cvCls, cvHij, cvLink, cvNorm, cvPatch, cvPendGet, cvTm, drGet, drLive, drOk, drSet, drStore, fbPatch, hubMc, hubShade, inHdr, inOpen, inSig, licNormId, loadXLSX, maAr, maArr, maClassName, maClasses, maDate, maDay, maGet, maGreg, maHijri, maId, maKey, maOff, maOffName, maPad, maPut, maWorkDay, mlDur, mlFmtT, mlToMin, nbPinGet, nbPinHash, nbToEn, nqAI, nqAllow, nqClipImg, nqCls, nqCompress, nqDur, nqFbHas, nqFixAr, nqGrade, nqIsImg, nqIssues, nqJSON, nqKey, nqM, nqPct, nqPdfLib, nqPool, nqQBad, nqRestr, nqSetG, nqSkC, nqSubjOf, nqSubjOk, nqSubs, nqTcls, nqUid, obEvOn, obFormOf, obIsS3, obIt, obItemsOf, obLvHtml, obLvOfAvg, obLvPill, obNo, obOpen, obOverall, obPrintTeacher, obProg, obTouched, printWindow, ptEsc, ptIdxSet, ptIdxSync, ptObj, ptPend, ptReadRosters, ptVals, ptWhen, pushSend, rosApply, rosItems, rosLog, rosNN, rosPlan, rosSum, sttCk, sttFindMe, stuHash, ttFresh, useCvFlush, vsRow } from "../App.jsx";
import { MX_FLAG, Mth, MthHtml, mthHtml, mthScan } from "../mathAr.jsx";

const ML_LIVE = "school-mlate-live";

const ML_DRAFT = "school-mlate-draft";

const ML_REASONS = [["الأسرة", "👨‍👩‍👦"], ["السائق", "🚗"], ["الباص", "🚌"], ["الزحام", "🚦"], ["بُعد المنزل", "🏠"], ["ظروف عائلية", "🤝"], ["أخرى", "✍️"]];

const mlNow = () => { const d = new Date(); return `${maPad(d.getHours())}:${maPad(d.getMinutes())}`; };

function MorningLatePage({ by = "الإدارة", canConfig = true, admin = false }) {
  const [tab, setTab] = useState(() => maOff(maKey(new Date())) ? "rep" : "rec");
  const [cfg, setCfg] = useState({ lineup: "06:45", p1: "07:00" });
  const [cfgEd, setCfgEd] = useState(null);
  const [counts, setCounts] = useState([6, 4, 4]);
  const [rosters, setRosters] = useState({});
  const [dateK, setDateK] = useState(() => maWorkDay());
  const [dayLate, setDayLate] = useState({});   // sid -> rec (كل الفصول)
  const [dayCls, setDayCls] = useState({});     // ck -> اعتماد
  const [ck, setCk] = useState(null);
  const [dw, setDw] = useState({}); const [live, setLive] = useState({}); const liveAt = useRef({}); const skipPush = useRef(false);             // ck -> {sid: {time, reason, note}} — حصر اليوم لكل الفصول
  const [dayAp, setDayAp] = useState(null);     // الاعتماد النهائي لليوم
  const [editing, setEditing] = useState(true);
  const [dirty, setDirty] = useState(false);
  const [review, setReview] = useState(false);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [clock, setClock] = useState(mlNow());
  const [stuEd, setStuEd] = useState(null);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  const isToday = dateK === maKey(new Date());
  const D = maDate(dateK);
  const classes = maClasses(counts);
  const studentsOf = k => maArr(rosters[k] && rosters[k].students).filter(x => x && x.id && x.name);
  const minsOf = t => { const a = mlToMin(t), b = mlToMin(cfg.lineup); return a == null || b == null ? 0 : Math.max(0, a - b); };
  const afterP1 = t => { const a = mlToMin(t), b = mlToMin(cfg.p1); return a != null && b != null && a > b; };
  const work = (ck && dw[ck]) || {};
  const setWork = fn => setDw(p => { const cur = (ck && p[ck]) || {}; const nx = typeof fn === "function" ? fn(cur) : fn; return { ...p, [ck]: nx }; });

  useEffect(() => { const t = setInterval(() => setClock(mlNow()), 15000); return () => clearInterval(t); }, []);
  useEffect(() => { (async () => {
    const [meta, ros, c] = await Promise.all([maGet(MA_META), maGet(MA_ROSTER), maGet(ML_CFG)]);
    if (meta && Array.isArray(meta.counts)) setCounts(meta.counts.map(n => +n || 0));
    setRosters(ros && typeof ros === "object" ? ros : {});
    setCfg({ lineup: (c && c.lineup) || (meta && meta.lateStart) || "06:45", p1: (c && c.p1) || "07:00" });
  })(); }, []);
  const dKey = d => `ml-dday-${d}`;
  const fromLate = l => { const o = {}; Object.values(l || {}).forEach(r => { if (r && r.ck && r.id) { (o[r.ck] = o[r.ck] || {})[r.id] = { time: r.time, reason: r.reason === "بدون سبب" ? "" : (r.reason || ""), note: r.note || "" }; } }); return o; };
  const loadDay = async (k) => {
    const [l, c, ap, sdr, lv] = await Promise.all([maGet(`${MA_LATE}/${k}`), maGet(`${ML_CLS}/${k}`), maGet(`${ML_DAY}/${k}`), maGet(`${ML_DRAFT}/${k}`), maGet(`${ML_LIVE}/${k}`)]);
    const L = l && typeof l === "object" ? l : {}; setDayLate(L); setDayCls(c && typeof c === "object" ? c : {});
    const A = ap && typeof ap === "object" ? ap : null; setDayAp(A); liveAt.current = {}; setLive(ptObj(lv));
    const LV = Object.values(ptObj(lv)).filter(x => x && x.at && (!A || x.at > (A.at || 0)));
    if (LV.length) { skipPush.current = true; const base = fromLate(L); Object.entries(ptObj(lv)).forEach(([sid, x]) => { if (!x || !x.at || (A && x.at <= (A.at || 0))) return; Object.keys(base).forEach(k2 => { if (base[k2][sid]) { delete base[k2][sid]; } }); if (!x.del && x.ck) (base[x.ck] = base[x.ck] || {})[sid] = { time: x.time, reason: x.reason || "", note: x.note || "" }; liveAt.current[sid] = x.at; }); try { localStorage.removeItem(dKey(k)); } catch {} setDw(base); setDirty(true); setEditing(true); return; }
    let dr = null; try { dr = JSON.parse(localStorage.getItem(dKey(k)) || "null"); } catch {}
    const srv = sdr && typeof sdr === "object" && sdr.dw ? sdr : null;
    if (srv && (!dr || (srv.at || 0) > (dr.at || 0))) dr = srv; // مسودة الخادم (من أي جهاز)
    setDraftBak(dr && dr.dw && Object.values(dr.dw).some(x => x && Object.keys(x).length) ? dr : null);
    if (dr && dr.dw && (!A || dr.at > (A.at || 0)) && Object.values(dr.dw).some(x => x && Object.keys(x).length) && window.confirm("📝 توجد مسودة حصر غير معتمدة لهذا اليوم — هل تريد استعادتها؟")) { setDw(dr.dw); setDirty(true); setEditing(true); return; }
    try { localStorage.removeItem(dKey(k)); } catch {}
    setDw(fromLate(L)); setDirty(false); setEditing(!A);
  };
  useEffect(() => { loadDay(dateK); setCk(null); }, [dateK]);
  const [draftBak, setDraftBak] = useState(null); const [draftSt, setDraftSt] = useState("");
  // ── الإدخال المشترك (أكثر من شخص في نفس الوقت)
  const prevDw = useRef(null);
  useEffect(() => {
    const prev = prevDw.current; prevDw.current = dw; if (prev === null || skipPush.current) { skipPush.current = false; return; }
    if (!dirty) return;
    const flat = o => { const m = {}; Object.entries(o || {}).forEach(([k2, M]) => Object.entries(M || {}).forEach(([sid, w]) => { m[sid] = { ...w, ck: k2 }; })); return m; };
    const a = flat(prev), b = flat(dw); const patch = {}; const now = Date.now();
    new Set([...Object.keys(a), ...Object.keys(b)]).forEach(sid => { const x = a[sid], y = b[sid]; if (JSON.stringify(x) === JSON.stringify(y)) return; liveAt.current[sid] = now; patch[`${ML_LIVE}/${dateK}/${sid}`] = y ? { ck: y.ck, time: y.time || "", reason: y.reason || "", note: y.note || "", by: by || "", at: now } : { del: 1, ck: x.ck, by: by || "", at: now }; });
    if (Object.keys(patch).length) fbPatch(patch);
  }, [dw]);
  useEffect(() => { const f = async () => {
    if (document.hidden) return; const k = dateK; const [lv, ap] = await Promise.all([maGet(`${ML_LIVE}/${k}`), maGet(`${ML_DAY}/${k}`)]); if (k !== dateK) return; const LV = ptObj(lv); setLive(LV);
    const A = ap && typeof ap === "object" ? ap : null;
    if (A && (!dayAp || (A.at || 0) > (dayAp.at || 0)) && !Object.values(LV).some(x => x && x.at > (A.at || 0))) { loadDay(k); return; }
    let ch = false; const nd = JSON.parse(JSON.stringify(dw));
    Object.entries(LV).forEach(([sid, x]) => { if (!x || !x.at || (A && x.at <= (A.at || 0)) || x.at <= (liveAt.current[sid] || 0)) return; liveAt.current[sid] = x.at; ch = true; Object.keys(nd).forEach(k2 => { if (nd[k2] && nd[k2][sid]) delete nd[k2][sid]; }); if (!x.del && x.ck) (nd[x.ck] = nd[x.ck] || {})[sid] = { time: x.time, reason: x.reason || "", note: x.note || "" }; });
    if (ch) { skipPush.current = true; setDw(nd); setDirty(true); if (dayAp) setEditing(true); }
  }; const t = setInterval(f, 6000); return () => clearInterval(t); }, [dateK, dw, dayAp]);
  const others = [...new Set(Object.values(live).filter(x => x && x.by && x.by !== by && Date.now() - x.at < 15 * 60000).map(x => x.by))];
  const drTimer = useRef(null);
  useEffect(() => {
    if (!dirty) return; const snap = { dw, at: Date.now(), by: by || "" };
    try { localStorage.setItem(dKey(dateK), JSON.stringify(snap)); localStorage.setItem("ml-dday-bak-" + dateK, JSON.stringify(snap)); } catch {}
    clearTimeout(drTimer.current); setDraftSt("⏳");
    drTimer.current = setTimeout(async () => { const ok = await maPut(`${ML_DRAFT}/${dateK}`, snap); setDraftSt(ok ? "☁️ محفوظ مؤقتاً على الخادم" : "📱 محفوظ على الجهاز فقط (لا اتصال)"); }, 1200);
  }, [dw, dirty, dateK]);
  const restoreBak = () => { let b = draftBak; try { const lb = JSON.parse(localStorage.getItem("ml-dday-bak-" + dateK) || "null"); if (lb && lb.dw && (!b || (lb.at || 0) > (b.at || 0))) b = lb; } catch {} if (!b || !b.dw) { alert("لا توجد مسودة محفوظة لهذا اليوم"); return; } const n = Object.values(b.dw).reduce((a, x) => a + Object.keys(x || {}).length, 0); if (!window.confirm(`استعادة المسودة (${n} متأخر) المحفوظة ${ptWhen(b.at)}؟`)) return; setDw(b.dw); setDirty(true); setEditing(true); };
  const openCls = (k) => { setCk(k); setQ(""); };
  const approved = !!dayAp && !editing;
  const [openDet, setOpenDet] = useState(null); const [gq, setGq] = useState("");
  const [tMode, setTMode] = useState("auto"); const [mTime, setMTime] = useState("");
  useEffect(() => { setTMode(dateK === maKey(new Date()) ? "auto" : "manual"); setMTime(""); }, [dateK]);
  const manT = mTime || cfg.p1 || "07:00";
  const newW = () => ({ time: tMode === "manual" ? manT : (isToday ? mlNow() : cfg.p1), reason: "", note: "" });
  const applyT = () => { const ids = Object.keys(work || {}); if (!ids.length) { alert("لا يوجد متأخرون في هذا الفصل بعد"); return; } if (!window.confirm(`تطبيق الوقت ${mlFmtT(manT)} على ${maAr(ids.length)} متأخر في هذا الفصل؟`)) return; setWork(p => { const o = {}; Object.entries(p).forEach(([k, v]) => { o[k] = { ...v, time: manT }; }); return o; }); setDirty(true); };
  const lateEntry = isToday && tMode === "auto" && mlToMin(mlNow()) - mlToMin(cfg.p1 || "07:00") >= 20;
  const toggle = (s) => {
    if (approved) return;
    const was = !!work[s.id];
    setWork(p => { const o = { ...p }; if (o[s.id]) delete o[s.id]; else o[s.id] = newW(); return o; }); setDirty(true);
    if (was) setOpenDet(null);
  };
  const pickReason = (sid, r, cur) => { const nr = cur === r ? "" : r; upd(sid, { reason: nr }); if (nr && nr !== "أخرى") setTimeout(() => setOpenDet(o => o === sid ? null : o), 180); };
  const markFrom = (k, s) => {
    if (approved) setEditing(true);
    setCk(k); setDw(p => { const c = { ...(p[k] || {}) }; if (!c[s.id]) c[s.id] = newW(); return { ...p, [k]: c }; }); setDirty(true); setGq("");
    setTimeout(() => { const el = document.getElementById(`mls-${s.id}`); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 250);
  };
  const upd = (sid, patch) => { setWork(p => ({ ...p, [sid]: { ...p[sid], ...patch } })); setDirty(true); };
  const allMarked = () => { const out = []; classes.forEach(c => { const m = dw[c.ck] || {}; Object.entries(m).forEach(([sid, w]) => { const st = studentsOf(c.ck).find(x => x.id === sid); if (st) out.push({ ck: c.ck, sid, name: st.name, st, w }); }); }); return out; };
  // ── الحفظ والاعتماد النهائي لكل الفصول
  const saveAll = async () => {
    const all = allMarked();
    if (all.some(x => !x.w.time)) { alert("أدخل وقت الحضور لكل طالب متأخر"); return; }
    const nOld = Object.values(dayLate).filter(r => r && r.id).length;
    if (dayAp && all.length < nOld && !window.confirm(`تنبيه: السجل المعتمد فيه ${nOld} متأخر والحصر الحالي ${all.length} — سيُحذف ${nOld - all.length} من السجل. متابعة؟`)) return;
    setBusy(true); setReview(false);
    try {
      const next = {};
      for (const x of all) {
        const old = dayLate[x.sid];
        const rec = { id: x.sid, name: x.name, ck: x.ck, time: x.w.time, mins: minsOf(x.w.time), afterP1: afterP1(x.w.time), reason: x.w.reason || "بدون سبب", note: String(x.w.note || "").trim(), home: (x.st && x.st.home) || "", by: (old && old.by) || by || "", at: (old && old.at) || Date.now(), ent: (old && old.ent) || (isToday ? mlNow() : "") };
        if (old && old.time === rec.time && old.reason === rec.reason && (old.note || "") === rec.note && old.ck === rec.ck) { next[x.sid] = old; continue; }
        if (old) rec.editedBy = by || "";
        next[x.sid] = rec;
      }
      // حفظ اليوم كاملاً دفعة واحدة (لا حذف متفرق)
      const ok1 = await maPut(`${MA_LATE}/${dateK}`, next);
      if (ok1) sidxLate(dateK, next, Object.keys(dayLate)).catch(() => {});
      if (!ok1) { alert("⚠️ تعذّر الحفظ — تحقق من الاتصال ثم أعد المحاولة.\nالحصر لم يُفقد: محفوظ كمسودة على الجهاز والخادم."); return; }
      const tm = new Date().toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" });
      const byCk = {}; all.forEach(x => byCk[x.ck] = (byCk[x.ck] || 0) + 1);
      const clsNext = {};
      for (const c of classes) { const n = byCk[c.ck] || 0; const prev = dayCls[c.ck]; if (!n && !prev) continue; clsNext[c.ck] = { ck: c.ck, by: by || "", at: Date.now(), time: tm, n, edits: prev ? [...maArr(prev.edits), { by: by || "", time: tm, n }].slice(-20) : [] }; }
      await maPut(`${ML_CLS}/${dateK}`, clsNext);
      const ap = { by: dayAp ? dayAp.by : (by || ""), time: dayAp ? dayAp.time : tm, at: Date.now(), n: all.length, cls: Object.keys(byCk).length, edits: dayAp ? [...maArr(dayAp.edits), { by: by || "", time: tm, n: all.length }].slice(-30) : [] };
      const ok3 = await maPut(`${ML_DAY}/${dateK}`, ap);
      const chk = await maGet(`${MA_LATE}/${dateK}`); const nSrv = Object.values(chk && typeof chk === "object" ? chk : {}).filter(r => r && r.id).length;
      if (nSrv !== all.length || !ok3) { alert(`⚠️ تحقق الحفظ: الخادم يحتوي ${nSrv} من ${all.length}${ok3 ? "" : " ولم يُسجّل الاعتماد"} — أعد الحفظ (الحصر ما زال محفوظاً كمسودة)`); return; }
      setDayLate(next); setDayCls(clsNext); setDayAp(ap); setEditing(false); setDirty(false);
      clearTimeout(drTimer.current);
      try { localStorage.removeItem(dKey(dateK)); } catch {}
      try { await fetch(`${FIREBASE_URL}/school/${ML_DRAFT}/${dateK}.json`, { method: "DELETE" }); } catch {}
      try { await fetch(`${FIREBASE_URL}/school/${ML_LIVE}/${dateK}.json`, { method: "DELETE" }); } catch {} setLive({}); liveAt.current = {};
      setDraftSt("");
      toast(`✅ ${dayAp ? "تم تحديث الاعتماد" : "تم الاعتماد النهائي"} — ${maAr(all.length)} متأخر في ${maAr(Object.keys(byCk).length)} فصل • تم التحقق من الحفظ`);
    } catch (err) {
      alert("⚠️ حدث خطأ أثناء الحفظ: " + (err && err.message || err) + "\nالحصر محفوظ كمسودة — أعد المحاولة");
    } finally { setBusy(false); }
  };
  const cancelEdit = () => { if (dirty && !window.confirm("إلغاء التعديلات والرجوع للسجل المعتمد؟")) return; try { localStorage.removeItem(dKey(dateK)); } catch {} setDw(fromLate(dayLate)); setDirty(false); setEditing(!dayAp); };
  const saveStu = async () => {
    const nm = stuEd.name.trim(); if (!nm) return;
    const list = studentsOf(ck); const nextL = stuEd.id ? list.map(x => x.id === stuEd.id ? { ...x, name: nm } : x) : [...list, { id: maId(), name: nm, add: maKey(new Date()) }];
    const r = { ...(rosters[ck] || {}), ck, students: nextL, updated: Date.now() };
    setBusy(true); const ok = await maPut(`${MA_ROSTER}/${ck}`, r); setBusy(false);
    if (!ok) { alert("⚠️ تعذّر الحفظ"); return; }
    setRosters(p => ({ ...p, [ck]: r })); setStuEd(null); toast(stuEd.id ? "✅ تم تعديل الاسم" : "✅ تمت إضافة الطالب");
  };
  const saveCfg = async () => {
    setBusy(true); await maPut(ML_CFG, cfgEd);
    const meta = await maGet(MA_META); await maPut(MA_META, { ...(meta && typeof meta === "object" ? meta : {}), lateStart: cfgEd.lineup });
    setCfg(cfgEd); setCfgEd(null); setBusy(false); toast("✅ تم حفظ أوقات الدوام");
  };

  // ── الطباعة
  const hdr = (title, sub) => `<div class="hd"><div><b>المملكة العربية السعودية</b><br>وزارة التعليم<br>${SP.region}<br><b>${SP.name}</b></div><div class="c"><img src="${SCHOOL_LOGO}" class="lg"></div><div class="l">${sub}</div></div><div class="tt"><span>${title}</span></div>`;
  const css = `@page{size:A4;margin:9mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Cairo,Tahoma,sans-serif;color:#0f172a}
.pg{page-break-after:always;border:2px solid #c2410c;border-radius:16px;padding:14px 16px;position:relative}.pg:last-child{page-break-after:auto}
.pg::before{content:"";position:absolute;inset:0 0 auto 0;height:6px;border-radius:14px 14px 0 0;background:linear-gradient(90deg,#9a3412,#f97316,#fbbf24)}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-size:12px;line-height:1.85;padding:8px 0 10px;border-bottom:2px solid #fed7aa}.hd .l{text-align:left}.lg{width:66px;height:66px}
.tt{text-align:center;margin:10px 0}.tt span{display:inline-block;background:linear-gradient(135deg,#c2410c,#9a3412);color:#fff;font-weight:900;font-size:16px;padding:8px 24px;border-radius:999px}
.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0 12px}.kp div{border:1.5px solid #fed7aa;border-radius:12px;padding:8px;text-align:center;font-size:11px;font-weight:800;color:#64748b;background:#fff7ed}.kp b{display:block;font-size:20px;color:#c2410c}
table{width:100%;border-collapse:collapse;font-size:11.5px;margin-bottom:10px}th{background:#c2410c;color:#fff;padding:6px;font-weight:900}td{border-bottom:1px solid #fed7aa;padding:5px 6px;text-align:center}tr:nth-child(even) td{background:#fffaf5}.nm{text-align:right;font-weight:800}
.b{display:inline-block;padding:2px 9px;border-radius:999px;font-weight:900;font-size:10.5px;background:#ffedd5;color:#9a3412}.b.r{background:#fee2e2;color:#b91c1c}
h3{font-size:13px;margin:10px 0 6px;color:#9a3412}
.bars div{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:800;margin:3px 0}.bars i{display:block;height:10px;border-radius:5px;background:#f97316}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.ltr{border:1.5px dashed #fdba74;border-radius:12px;padding:10px 14px;font-size:12.5px;line-height:2.1;margin:4px 0 12px;background:#fffaf5}
.sg{display:flex;justify-content:space-around;margin-top:20px;font-weight:800;font-size:12.5px;text-align:center}.sg span{display:block;margin-top:14px;color:#94a3b8}.sg .pn{display:block;margin-top:4px;color:#9a3412}`;
  const open = (body, t) => printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${t}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet"><style>${css}</style></head><body>${body}<script>setTimeout(()=>print(),800)</script></body></html>`);
  const sig = () => `<div class="sg"><div>مسجّل البيانات<br><b class="pn">${ptEsc(by)}</b><span>............</span></div><div>وكيل شؤون الطلاب<br><span>............</span></div><div>مدير المدرسة<br><b class="pn">${SP.principalShort}</b><span>............</span></div></div>`;
  const dsub = k => { const d = maDate(k); return `${maDay(d)}<br>${maHijri(d)}<br>${maGreg(d)}`; };
  const printDay = () => {
    const rows = Object.values(dayLate).filter(Boolean).sort((a, b) => a.ck.localeCompare(b.ck) || mlToMin(a.time) - mlToMin(b.time));
    const byC = classes.map(c => [c, rows.filter(r => r.ck === c.ck)]).filter(([, r]) => r.length);
    open(`<section class="pg">${hdr("سجل التأخر الصباحي اليومي", dsub(dateK))}
      <div class="kp"><div><b>${maAr(rows.length)}</b>متأخر</div><div><b>${maAr(byC.length)}</b>فصل</div><div><b>${rows.length ? mlDur(Math.round(rows.reduce((a, r) => a + (+r.mins || 0), 0) / rows.length)) : "٠"}</b>متوسط التأخر</div><div><b>${maAr(rows.filter(r => r.afterP1).length)}</b>بعد بداية الحصة الأولى</div></div>
      <div style="font-size:11px;font-weight:800;color:#64748b;text-align:center;margin-bottom:6px">بداية الطابور ${mlFmtT(cfg.lineup)} • بداية الحصة الأولى ${mlFmtT(cfg.p1)}</div>
      <table><thead><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>وقت الحضور</th><th>مدة التأخر</th><th>السبب</th><th>ملاحظة</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td class="nm">${ptEsc(r.name)}</td><td>${maClassName(r.ck)}</td><td>${mlFmtT(r.time)}</td><td><span class="b ${r.afterP1 ? "r" : ""}">${mlDur(+r.mins || 0)}</span></td><td>${ptEsc(r.reason || "")}</td><td>${ptEsc(r.note || "")}</td></tr>`).join("") || `<tr><td colspan="7">لا يوجد متأخرون</td></tr>`}</tbody></table>${sig()}</section>`, "التأخر الصباحي");
  };

  // ── التقارير
  const [rp, setRp] = useState({ kind: "week", from: "", to: "", sel: "all", data: null, loading: false, stu: "", nh: "", pick: "" });
  const [saved, setSaved] = useState([]);
  useEffect(() => { if (tab === "rep") (async () => { const d = await maGet(ML_REP); setSaved(ptVals(d).sort((a, b) => b.at - a.at)); })(); }, [tab]);
  useEffect(() => { const n = licNormId(rp.stu); if (n.length === 10) stuHash(n).then(h => setRp(p => ({ ...p, nh: h }))); else if (rp.nh) setRp(p => ({ ...p, nh: "" })); }, [rp.stu]);
  const nhOf = (k, sid) => { const s = studentsOf(k).find(x => x.id === sid); return s && s.nh || ""; };
  const range = () => {
    const t = new Date(); const k = maKey(t);
    if (rp.kind === "day") return [dateK, dateK];
    if (rp.kind === "week") { const s = new Date(t); s.setDate(t.getDate() - t.getDay()); return [maKey(s), k]; }
    if (rp.kind === "month") { const s = new Date(t); s.setDate(t.getDate() - 29); return [maKey(s), k]; }
    if (rp.kind === "year") { const y = t.getMonth() >= 7 ? t.getFullYear() : t.getFullYear() - 1; return [`${y}-08-01`, k]; }
    return [rp.from || k, rp.to || k];
  };
  const runReport = async () => {
    setRp(p => ({ ...p, loading: true }));
    const all = await maGet(MA_LATE); const [f, t] = range(); const out = [];
    Object.entries(all && typeof all === "object" ? all : {}).forEach(([dk, day]) => { if (dk < f || dk > t) return; Object.values(day && typeof day === "object" ? day : {}).forEach(r => { if (r && r.ck) out.push({ ...r, dk, mins: +r.mins || 0 }); }); });
    setRp(p => ({ ...p, loading: false, data: out, f, t }));
  };
  useEffect(() => { if (tab === "rep") runReport(); }, [tab, rp.kind]);
  const selOk = r => rp.sel === "all" || (rp.sel.startsWith("L") ? r.ck.startsWith(rp.sel.slice(1) + "-") : r.ck === rp.sel);
  const stuOk = r => { const t = rp.stu.trim(); if (!t) return true; if (licNormId(t).length === 10) return rp.nh && nhOf(r.ck, r.id) === rp.nh; return String(r.name || "").startsWith(t) || String(r.name || "").includes(t); };
  const R = (rp.data || []).filter(r => selOk(r) && stuOk(r) && (!rp.pick || r.ck + "|" + r.id === rp.pick));
  const aggOf = (RR) => {
    const stu = {}, rs = {}, cl = {}, dy = {};
    RR.forEach(r => { const k = r.ck + "|" + r.id; stu[k] = stu[k] || { name: r.name, ck: r.ck, n: 0, m: 0, reasons: {} }; stu[k].n++; stu[k].m += r.mins; stu[k].reasons[r.reason] = (stu[k].reasons[r.reason] || 0) + 1; rs[r.reason || "بدون سبب"] = (rs[r.reason || "بدون سبب"] || 0) + 1; cl[r.ck] = (cl[r.ck] || 0) + 1; dy[r.dk] = (dy[r.dk] || 0) + 1; });
    return { stu: Object.values(stu).sort((a, b) => b.n - a.n || b.m - a.m), rs: Object.entries(rs).sort((a, b) => b[1] - a[1]), cl: Object.entries(cl).sort((a, b) => b[1] - a[1]), dy: Object.entries(dy).sort() };
  };
  const agg = aggOf(R);
  const selLabel = rp.sel === "all" ? "جميع الفصول" : rp.sel.startsWith("L") ? "الصف " + MA_LV[+rp.sel.slice(1) - 1].n : maClassName(rp.sel);
  const onePick = (() => { const ks = [...new Set(R.map(r => r.ck + "|" + r.id))]; return ks.length === 1 ? ks[0] : ""; })();
  const kindL = { day: "يومي", week: "أسبوعي", month: "شهري (آخر ٣٠ يوماً)", year: "العام الدراسي", custom: "فترة مخصصة" }[rp.kind];
  const groupHTML = (RR, f, t, kL, sL, isDay) => {
    const A = aggOf(RR);
    const mx = Math.max(1, ...A.rs.map(x => x[1])), mc = Math.max(1, ...A.cl.map(x => x[1]));
    return `<section class="pg">${hdr(`تقرير التأخر الصباحي — ${kL}`, `${sL}<br>من ${maHijri(maDate(f))}<br>إلى ${maHijri(maDate(t))}`)}
      <div class="kp"><div><b>${maAr(R.length)}</b>حالة تأخر</div><div><b>${maAr(A.stu.length)}</b>طالب</div><div><b>${RR.length ? mlDur(Math.round(RR.reduce((a, r) => a + r.mins, 0) / R.length)) : "٠"}</b>متوسط التأخر</div><div><b>${maAr(A.stu.filter(s => s.n >= 3).length)}</b>تكرر ٣ مرات فأكثر</div></div>
      <div class="two"><div><h3>🧭 الأسباب</h3><div class="bars">${A.rs.map(([k, v]) => `<div><span style="width:90px">${ptEsc(k)}</span><i style="width:${v / mx * 150}px"></i>${maAr(v)}</div>`).join("")}</div></div>
      <div><h3>🚪 الفصول</h3><div class="bars">${A.cl.slice(0, 14).map(([k, v]) => `<div><span style="width:90px">${maClassName(k)}</span><i style="width:${v / mc * 150}px;background:#9a3412"></i>${maAr(v)}</div>`).join("")}</div></div></div>
      <h3>👤 الطلاب المتأخرون (مرتبون حسب التكرار)</h3>
      <table><thead><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>مرات التأخر</th><th>مجموع الدقائق</th><th>متوسط</th><th>أكثر سبب</th></tr></thead><tbody>${A.stu.map((s, i) => { const top = Object.entries(s.reasons).sort((a, b) => b[1] - a[1])[0]; return `<tr><td>${maAr(i + 1)}</td><td class="nm">${ptEsc(s.name)}</td><td>${maClassName(s.ck)}</td><td><span class="b ${s.n >= 3 ? "r" : ""}">${maAr(s.n)}</span></td><td>${maAr(s.m)}</td><td>${mlDur(Math.round(s.m / s.n))}</td><td>${ptEsc(top ? top[0] : "")}</td></tr>`; }).join("") || `<tr><td colspan="7">لا توجد حالات</td></tr>`}</tbody></table>
      ${sig()}</section>
      ${!isDay && RR.length ? `<section class="pg">${hdr("تفاصيل حالات التأخر", `${sL}<br>${kL}`)}<table><thead><tr><th>م</th><th>التاريخ</th><th>اسم الطالب</th><th>الفصل</th><th>الحضور</th><th>المدة</th><th>السبب</th></tr></thead><tbody>${[...RR].sort((a, b) => a.dk.localeCompare(b.dk) || a.ck.localeCompare(b.ck)).map((r, i) => `<tr><td>${maAr(i + 1)}</td><td>${maDay(maDate(r.dk))} ${maHijri(maDate(r.dk))}</td><td class="nm">${ptEsc(r.name)}</td><td>${maClassName(r.ck)}</td><td>${mlFmtT(r.time)}</td><td>${mlDur(r.mins)}</td><td>${ptEsc(r.reason || "")}</td></tr>`).join("")}</tbody></table></section>` : ""}`;
  };
  const printReport = () => open(groupHTML(R, rp.f, rp.t, kindL, selLabel, rp.kind === "day"), "تقرير التأخر");
  // ── تقرير الطالب
  const stuInfo = (() => { if (!onePick) return null; const [k, sid] = onePick.split("|"); const rows = R.filter(r => r.ck === k && r.id === sid).sort((a, b) => a.dk.localeCompare(b.dk)); return { k, sid, name: rows[0]?.name || "", rows: rows.map(r => ({ dk: r.dk, time: r.time, mins: r.mins, reason: r.reason || "", note: r.note || "" })), n: rows.length, m: rows.reduce((a, r) => a + r.mins, 0), nh: nhOf(k, sid) }; })();
  const stuLetter = (si, f, t) => `المكرم ولي أمر الطالب / ${si.name} — ${maClassName(si.k)}\nالسلام عليكم ورحمة الله وبركاته، وبعد:\nنفيدكم بأن ابنكم تأخر عن الطابور الصباحي (${maAr(si.n)}) ${si.n > 2 && si.n < 11 ? "مرات" : "مرة"} بمجموع (${maAr(si.m)}) دقيقة خلال الفترة من ${maHijri(maDate(f))} إلى ${maHijri(maDate(t))}.\nنأمل منكم الحرص على حضوره قبل بداية الطابور الصباحي الساعة ${mlFmtT(cfg.lineup)} شاكرين تعاونكم.\nمدير المدرسة / ${SP.principalShort} — ${SP.name}`;
  const stuHTML = (si, f, t, kL) => `<section class="pg">${hdr("تقرير التأخر الصباحي للطالب", `${kL}<br>من ${maHijri(maDate(f))}<br>إلى ${maHijri(maDate(t))}`)}
      <div class="kp"><div><b style="font-size:14px">${ptEsc(si.name)}</b>اسم الطالب</div><div><b style="font-size:15px">${maClassName(si.k)}</b>الفصل</div><div><b>${maAr(si.n)}</b>مرات التأخر</div><div><b>${maAr(si.m)}</b>مجموع الدقائق</div></div>
      <div class="ltr">${ptEsc(stuLetter(si, f, t)).split("\n").map((x, i) => i === 0 ? `<b>${x}</b>` : x).join("<br>")}</div>
      <table><thead><tr><th>م</th><th>اليوم</th><th>التاريخ الهجري</th><th>الميلادي</th><th>وقت الحضور</th><th>مدة التأخر</th><th>السبب</th></tr></thead><tbody>${si.rows.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td>${maDay(maDate(r.dk))}</td><td>${maHijri(maDate(r.dk))}</td><td>${maGreg(maDate(r.dk))}</td><td>${mlFmtT(r.time)}</td><td><span class="b">${mlDur(+r.mins || 0)}</span></td><td>${ptEsc(r.reason)}${r.note ? " — " + ptEsc(r.note) : ""}</td></tr>`).join("") || `<tr><td colspan="7">لا توجد حالات تأخر 🌟</td></tr>`}</tbody></table>
      <div class="sg"><div>وكيل شؤون الطلاب<br><span>............</span></div><div>ولي أمر الطالب (اطّلعت)<br><span>............</span></div><div>مدير المدرسة<br><b class="pn">${SP.principalShort}</b><span>............</span></div></div></section>`;
  const printStu = () => stuInfo && open(stuHTML(stuInfo, rp.f, rp.t, kindL), "تقرير " + stuInfo.name);
  const saveRep = async (type) => {
    const id = "r" + Date.now().toString(36); setBusy(true);
    const v = type === "stu" ? { id, type, title: `تقرير الطالب ${stuInfo.name}`, kind: kindL, f: rp.f, t: rp.t, sel: maClassName(stuInfo.k), stu: { name: stuInfo.name, k: stuInfo.k, n: stuInfo.n, m: stuInfo.m, rows: stuInfo.rows }, at: Date.now(), by }
      : { id, type, title: `تقرير ${kindL} — ${selLabel}${rp.stu ? " — " + rp.stu : ""}`, kind: kindL, isDay: rp.kind === "day", f: rp.f, t: rp.t, sel: selLabel, n: R.length, ns: agg.stu.length, rows: R.map(r => ({ dk: r.dk, id: r.id, name: r.name, ck: r.ck, time: r.time, mins: r.mins, reason: r.reason || "" })), at: Date.now(), by };
    const ok = await maPut(`${ML_REP}/${id}`, v); setBusy(false);
    if (!ok) { alert("⚠️ تعذّر حفظ التقرير"); return; }
    setSaved(p => [v, ...p]); toast("💾 تم حفظ التقرير في سجل التقارير");
  };
  const reprint = (v) => v.type === "stu" ? open(stuHTML(v.stu, v.f, v.t, v.kind), v.title) : open(groupHTML(maArr(v.rows), v.f, v.t, v.kind, v.sel, v.isDay), v.title);
  const delRep = async (v) => { if (!window.confirm("حذف التقرير المحفوظ؟")) return; try { await fetch(`${FIREBASE_URL}/school/${ML_REP}/${v.id}.json`, { method: "DELETE" }); } catch {} setSaved(p => p.filter(x => x.id !== v.id)); };
  const sendPortal = async () => {
    if (!stuInfo.nh) { alert("هذا الطالب غير مربوط برقم الهوية — أعد استيراد كشف نور الذي فيه «رقم السجل المدني»"); return; }
    const id = "q" + Date.now().toString(36); setBusy(true);
    const v = { id, nh: stuInfo.nh, sname: stuInfo.name, ck: stuInfo.k, type: "late", title: `تقرير التأخر الصباحي — ${kindL}`, text: stuLetter(stuInfo, rp.f, rp.t), f: rp.f, t: rp.t, n: stuInfo.n, m: stuInfo.m, rows: stuInfo.rows, at: Date.now(), by };
    const ok = await maPut(`${PT_PREP}/${id}`, v); setBusy(false);
    toast(ok ? "📤 وصل التقرير إلى بوابة ولي الأمر" : "⚠️ تعذّر الإرسال");
  };
  const exportXlsx = async () => {
    const XLSX = await loadXLSX();
    const rows = [...R].sort((a, b) => a.dk.localeCompare(b.dk)).map(r => ({ "التاريخ": r.dk, "الهجري": maHijri(maDate(r.dk)), "اليوم": maDay(maDate(r.dk)), "اسم الطالب": r.name, "الفصل": maClassName(r.ck), "وقت الحضور": r.time, "مدة التأخر (د)": r.mins, "السبب": r.reason || "", "ملاحظة": r.note || "", "المسجّل": r.by || "" }));
    const sum = agg.stu.map(s => ({ "اسم الطالب": s.name, "الفصل": maClassName(s.ck), "مرات التأخر": s.n, "مجموع الدقائق": s.m }));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sum), "ملخص الطلاب"); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), "التفاصيل");
    XLSX.writeFile(wb, `تقرير-التأخر-${rp.f}-${rp.t}.xlsx`);
  };

  // ── استيراد كشوف الفصول (ملفات متعددة أو ملف واحد بعدة أوراق)
  const [imp, setImp] = useState(null); const impRef = useRef(null); const [impCk, setImpCk] = useState("");
  const [rEd, setREd] = useState(null); const [rQ, setRQ] = useState(""); const [rAdd, setRAdd] = useState({ name: "", nid: "" });
  const saveRoster = async (k, students) => { const r = { ...(rosters[k] || {}), ck: k, students, updated: Date.now() }; setBusy(true); const ok = await maPut(`${MA_ROSTER}/${k}`, r); setBusy(false); if (!ok) { alert("⚠️ تعذّر الحفظ"); return false; } setRosters(p => ({ ...p, [k]: r })); return true; };
  const rRename = async (st) => { const v = window.prompt("تعديل اسم الطالب:", st.name); if (!v || !v.trim() || v.trim() === st.name) return; if (await saveRoster(rEd, studentsOf(rEd).map(x => x.id === st.id ? { ...x, name: v.trim(), on: [...maArr(x.on), x.name] } : x))) toast("✅ تم تعديل الاسم"); };
  const rSetId = async (st) => { const v = window.prompt(`رقم السجل المدني للطالب «${st.name}» (١٠ أرقام):`, ""); if (v == null) return; const n = licNormId(v); if (n.length !== 10) { alert("الرقم يجب أن يكون ١٠ أرقام"); return; } const h = await stuHash(n); if (await saveRoster(rEd, studentsOf(rEd).map(x => x.id === st.id ? { ...x, nh: h, n4: n.slice(-4) } : x))) toast("🪪 تم ربط الهوية"); };
  const rDel = async (st) => { if (!window.confirm(`إخراج «${st.name}» من ${maClassName(rEd)}؟\nيبقى غيابه وتأخره محفوظاً، ويُستعاد سجله إن عاد.`)) return; await maPut(`${ROS_LEFT}/${st.id}`, { ...st, ck: rEd, left: maKey(new Date()), by, why: "إخراج يدوي" }); if (await saveRoster(rEd, studentsOf(rEd).filter(x => x.id !== st.id))) { rosLog(by, `إخراج ${st.name} من ${maClassName(rEd)}`, "out"); toast("📤 أُخرج الطالب — سجله محفوظ"); } };
  const [rMv, setRMv] = useState(null);
  const rMove = async (st, to) => { if (!to || to === rEd) return; const fr = rEd; const dst = studentsOf(to); if (dst.some(x => x.id === st.id || (st.nh && x.nh === st.nh))) { alert("الطالب موجود في الفصل المختار مسبقاً"); return; } if (!window.confirm(`نقل «${st.name}» من ${maClassName(fr)} إلى ${maClassName(to)}؟\nيبقى غيابه وتأخره السابق محفوظاً.`)) return;
    if (!(await saveRoster(to, [...dst, { ...st, from: fr, mv: maKey(new Date()) }]))) return; if (await saveRoster(fr, studentsOf(fr).filter(x => x.id !== st.id))) { rosLog(by, `نقل ${st.name} من ${maClassName(fr)} إلى ${maClassName(to)}`, "move"); setRMv(null); toast(`🔀 نُقل الطالب إلى ${maClassName(to)}`); } };
  const rDelAll = async () => { if (!window.confirm(`حذف جميع طلاب ${maClassName(rEd)} (${maAr(studentsOf(rEd).length)} طالب)؟\nلن يُحذف التأخر أو الغياب المسجّل سابقاً.`)) return; if (await saveRoster(rEd, [])) toast("🗑 تم إفراغ الفصل"); };
  const rAddOne = async () => { const nm = rAdd.name.trim(); if (!nm) return; const n = licNormId(rAdd.nid); const st = { id: maId(), name: nm, add: maKey(new Date()) }; if (n.length === 10) { st.nh = await stuHash(n); st.n4 = n.slice(-4); } if (await saveRoster(rEd, [...studentsOf(rEd), st])) { setRAdd({ name: "", nid: "" }); toast("✅ تمت إضافة الطالب"); } };
  const onImpFiles = async (e) => {
    const files = [...(e.target.files || [])]; e.target.value = ""; if (!files.length) return;
    setBusy(true); const out = (await ptReadRosters(files)).map(x => impCk ? { ...x, ck: impCk } : x);
    setBusy(false); setImp(out);
  };
  const doImp = async () => {
    const ok = imp.filter(x => x.names.length);
    if (ok.some(x => !x.ck)) { alert("حدّد الفصل لكل كشف"); return; }
    const items = rosItems(ok); setImpCk("");
    setBusy(true);
    const plan = await rosPlan(rosters, items); const R = plan.rep; const ls = (t, L, f) => L.length ? `\n\n${t} (${maAr(L.length)}):\n` + L.slice(0, 12).map(f).join("\n") + (L.length > 12 ? `\n… و${maAr(L.length - 12)} غيرهم` : "") : "";
    if (!window.confirm(`🔎 التغييرات قبل التحديث:\n✓ بلا تغيير: ${maAr(R.same)} • ${rosSum(R)}${ls("🆕 طلاب جدد", R.neu, x => `• ${x.s.name} ← ${maClassName(x.ck)}`)}${ls("🪪 تصحيح رقم الهوية", maArr(R.idfix), x => `• ${x.s.name}`)}${ls("📌 لم يرد في الكشف — يبقى دون حذف", maArr(R.kept), x => `• ${x.s.name} (${maClassName(x.ck)})`)}\n\nكل طالب سابق يحتفظ بنتائجه وغيابه وتأخره ودخوله. اعتماد التحديث؟`)) { setBusy(false); return; }
    const { done } = await rosApply(rosters, plan, by || "الإدارة"); setRosters(p => ({ ...p, ...done }));
    setBusy(false); setImp(null); toast(`📌 تم تثبيت ${maAr(items.length)} فصل — ${rosSum(plan.rep)}`);
  };
  const cur = ck ? studentsOf(ck).filter(s => !q || s.name.includes(q)) : [];
  const nLate = k => Object.keys(dw[k] || {}).length;
  const totalDay = Object.values(dw).reduce((a, m) => a + Object.keys(m || {}).length, 0);
  const nW = Object.keys(work).length;
  return (
    <div className="ma px-3 md:px-6 py-4" dir="rtl">
      <style>{MA_CSS + (typeof PT_CSS !== "undefined" ? PT_CSS : "") + ML_CSS}</style>
      <div className="grid gap-4" style={{ maxWidth: 1150, margin: "0 auto" }}>
        <div className="ml-hero">
          <div className="flex items-center justify-between gap-3 flex-wrap" style={{ position: "relative", zIndex: 1 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, opacity: .85 }}>{SP.name}</div>
              <div style={{ fontSize: 24, fontWeight: 900 }}>🌅 سجل التأخر الصباحي اليومي</div>
              <div style={{ fontSize: 14, fontWeight: 800, marginTop: 2 }}>{maDay(D)} • {maHijri(D)} • {maGreg(D)}</div>
              <div className="ml-cfg" style={{ marginTop: 8 }}><span>🚩 الطابور {mlFmtT(cfg.lineup)}</span><span>🔔 الحصة الأولى {mlFmtT(cfg.p1)}</span><span>👤 {by}</span></div>
            </div>
            <div style={{ textAlign: "left" }}>
              {isToday && <div className="ml-clock">{mlFmtT(clock)}</div>}
              <div className="flex gap-2 mt-2 flex-wrap" style={{ justifyContent: "flex-end" }}>
                <input type="date" className="ma-inp" style={{ width: 170, height: 36, color: "#0f172a", background: "#fff", fontWeight: 800 }} value={dateK} max={maKey(new Date())} onChange={e => e.target.value && setDateK(e.target.value)} />
                {!isToday && <button className="ma-btn" onClick={() => setDateK(maKey(new Date()))}>اليوم</button>}
                {canConfig && <button className="ma-btn" onClick={() => setCfgEd({ ...cfg })}>⚙️ أوقات الدوام</button>}
              </div>
            </div>
          </div>
        </div>
        {cfgEd && <div className="ma-card p-4 flex gap-3 flex-wrap items-end" style={{ borderColor: "#fdba74" }}>
          <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>🚩 بداية الطابور (يُحسب التأخر منه)<input type="time" className="ma-inp" value={cfgEd.lineup} onChange={e => setCfgEd({ ...cfgEd, lineup: e.target.value })} /></label>
          <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>🔔 بداية الحصة الأولى<input type="time" className="ma-inp" value={cfgEd.p1} onChange={e => setCfgEd({ ...cfgEd, p1: e.target.value })} /></label>
          <button className="ma-btn pri" disabled={busy} onClick={saveCfg}>💾 حفظ</button><button className="ma-btn" onClick={() => setCfgEd(null)}>إلغاء</button>
        </div>}
        <div className="ma-tabs">{[["rec", `📝 الرصد اليومي${totalDay ? ` (${maAr(totalDay)})` : ""}`], ["rep", "📊 التقارير"], ...(admin ? [["cls", "📥 الفصول (١٤)"], ["staff", "👥 الإداريون المصرّح لهم"]] : [])].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

        {tab === "rec" && maOff(dateK) && <MaOffCard dk={dateK} what="رصد التأخر الصباحي" onReports={() => setTab("rep")} onLast={k => setDateK(k)} />}
        {tab === "rec" && !maOff(dateK) && <>
          <div className="ml-gs">
            <input className="ma-inp" style={{ height: 50, fontSize: 15, borderColor: "#fdba74", borderWidth: 2, borderRadius: 16 }} value={gq} onChange={e => setGq(e.target.value)} placeholder="⚡ رصد سريع: اكتب اسم الطالب المتأخر من أي فصل…" />
            {gq.trim().length >= 2 && (() => { const t = gq.trim(); const res = []; classes.forEach(c => studentsOf(c.ck).forEach(x => { if (res.length < 10 && x.name.includes(t)) res.push([c.ck, x]); })); return (
              <div className="ml-gr">{res.length ? res.map(([k, x]) => { const already = Object.values(dayLate).some(r => r && r.id === x.id && r.ck === k) || (ck === k && work[x.id]); return (
                <div key={k + x.id}><div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 14 }}>{x.name}</b><div style={{ fontSize: 12, fontWeight: 800, color: MA_LV[+k[0] - 1]?.c }}>{maClassName(k)}</div></div>{already ? <span className="pt-st" style={{ background: "#ffedd5", color: "#9a3412" }}>⏰ مسجّل</span> : <button type="button" className="ml-go" onClick={() => markFrom(k, x)}>⏰ متأخر</button>}</div>); }) : <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا يوجد طالب بهذا الاسم</div>}</div>); })()}
          </div>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
            {MA_LV.map((L, li) => { if (!(counts[li] > 0)) return null; const cl = classes.filter(c => c.lv === li); const n = cl.reduce((a, c) => a + nLate(c.ck), 0); return (
              <div key={li} className="ml-lv" style={{ "--c": L.c, "--soft": L.soft }}>
                <div className="ml-lv-h">الصف {L.n}<span style={{ marginRight: "auto", background: "rgba(255,255,255,.2)", borderRadius: 999, padding: "2px 10px", fontSize: 12 }}>⏰ {maAr(n)}</span></div>
                <div className="ml-tiles">{cl.map(c => { const k = nLate(c.ck); return (
                  <button key={c.ck} type="button" className={`ml-tile ${ck === c.ck ? "on" : ""}`} onClick={() => openCls(c.ck)}>
                    {k > 0 && <span className="bd">{maAr(k)}</span>}{approved && <span className="ok">✓</span>}
                    <span className="n">{maAr(c.sec)}</span><b>{L.s} / {maAr(c.sec)}</b><small>👥 {maAr(studentsOf(c.ck).length)}</small>
                  </button>); })}</div>
              </div>); })}
          </div>
          <div className="flex gap-2 flex-wrap"><button className="ma-btn gold" onClick={printDay}>🖨 طباعة سجل اليوم (كل الفصول)</button><span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b", alignSelf: "center" }}>الرقم البرتقالي = عدد المتأخرين المحصورين • ✓ = اليوم معتمد</span></div>

          {!approved && <div className="ma-card" style={{ padding: "12px 14px", display: "grid", gap: 8, borderColor: tMode === "manual" ? "#a78bfa" : lateEntry ? "#fbbf24" : "#e2e8f0", background: tMode === "manual" ? "linear-gradient(90deg,#f5f3ff,#fff)" : lateEntry ? "linear-gradient(90deg,#fffbeb,#fff)" : "#fff" }}>
            <div className="flex items-center gap-2 flex-wrap">
              <b style={{ fontSize: 14 }}>🕒 وقت حضور المتأخرين:</b>
              <button type="button" className={`ma-tab ${tMode === "auto" ? "on" : ""}`} style={{ padding: "7px 12px" }} onClick={() => setTMode("auto")}>⚡ تلقائي (وقت الإدخال)</button>
              <button type="button" className={`ma-tab ${tMode === "manual" ? "on" : ""}`} style={{ padding: "7px 12px" }} onClick={() => setTMode("manual")}>✍️ أحدّده يدوياً</button>
              {tMode === "manual" && <><input type="time" className="ma-inp" style={{ width: 130, height: 38, fontWeight: 900, fontSize: 15 }} value={manT} onChange={e => e.target.value && setMTime(e.target.value)} />
                {ck && Object.keys(work || {}).length > 0 && <button type="button" className="ma-btn" style={{ padding: "6px 12px", fontSize: 12.5 }} onClick={applyT}>↻ تطبيقه على متأخري هذا الفصل</button>}</>}
            </div>
            <div style={{ fontSize: 12, fontWeight: 800, color: tMode === "manual" ? "#5b21b6" : lateEntry ? "#92400e" : "#64748b" }}>{tMode === "manual" ? `كل طالب تضغط عليه يُسجَّل حضوره الساعة ${mlFmtT(manT)} — ويمكنك تعديل وقت أي طالب منفرداً من خانته. مناسب عند الإدخال بعد انتهاء الحصر في أي وقت من اليوم أو لأيام سابقة.` : lateEntry ? `⚠️ الوقت الآن ${mlFmtT(mlNow())} — إذا كنت تُدخل بعد الحصر فاختر «أحدّده يدوياً» واكتب وقت الحضور الفعلي حتى تُحسب مدة التأخر صحيحة.` : "يُسجَّل وقت الحضور تلقائياً بوقت الضغط على الطالب."}</div>
          </div>}
          {ck && <div className="ma-card" style={{ overflow: "hidden" }}>
            <div style={{ padding: "14px 16px", background: "linear-gradient(90deg,#fff7ed,#fff)", borderBottom: "1px solid #fed7aa" }} className="flex items-center gap-3 flex-wrap">
              <div style={{ flex: "1 1 240px", minWidth: 0 }}><div style={{ fontSize: 19, fontWeight: 900 }}>الصف {maClassName(ck)}</div><div style={{ fontSize: 12.5, fontWeight: 800, color: "#9a3412" }}>{approved ? `✓ ضمن الحصر المعتمد — ${maAr(nW)} متأخر` : "اضغط «⏰ متأخر» أمام الطالب — ثم انتقل للفصل التالي، والاعتماد في النهاية لكل الفصول"}</div></div>
              <input className="ma-inp" style={{ flex: "1 1 140px", maxWidth: 220 }} placeholder="🔍 بحث" value={q} onChange={e => setQ(e.target.value)} />
              <button className="ma-btn" onClick={() => setStuEd({ id: "", name: "" })}>＋ طالب</button>
              {approved && <button className="ma-btn gold" onClick={() => setEditing(true)}>✏️ تعديل الحصر</button>}
            </div>
            <div className="p-3 grid gap-2">
              {cur.map((s, i) => { const w = work[s.id]; const on = !!w; const m = on ? minsOf(w.time) : 0; const p1 = on && afterP1(w.time); return (
                <div key={s.id} id={`mls-${s.id}`} className={`ml-stu ${on ? "on" : ""}`} onClick={() => { if (!on) toggle(s); }} style={approved ? { cursor: "default" } : null}>
                  <div className="ml-lock" onClick={e => { if (on) { e.stopPropagation(); toggle(s); } }} title={on ? "إلغاء" : ""}>{on ? "⏰" : "🔒"}</div>
                  <div style={{ minWidth: 0 }}><div style={{ fontWeight: 900, fontSize: 14.5 }}><span style={{ color: "#94a3b8", marginLeft: 6 }}>{maAr(i + 1)}</span>{s.name}</div>{on && <div style={{ fontSize: 12, fontWeight: 800, color: "#9a3412" }}>حضر {mlFmtT(w.time)} • {w.reason ? `${(ML_REASONS.find(x => x[0] === w.reason) || ["", "📝"])[1]} ${w.reason}` : <span style={{ color: "#94a3b8" }}>بدون سبب</span>}</div>}</div>
                  <div className="ml-mini flex gap-2 items-center" onClick={e => e.stopPropagation()}>
                    {on && <span className="ml-dur" style={{ background: p1 ? "#fee2e2" : "#ffedd5", color: p1 ? "#b91c1c" : "#9a3412" }}>⏱ {mlDur(m)}{p1 ? " • بعد الحصة الأولى" : ""}</span>}
                    {!on && !approved && <button className="ma-btn" style={{ padding: "3px 9px", fontSize: 11.5 }} title="تعديل الاسم" onClick={() => setStuEd({ id: s.id, name: s.name })}>✏️</button>}
                    {!on && !approved && <button type="button" className="ml-go" onClick={() => toggle(s)}>⏰ متأخر</button>}
                    {on && !approved && <button type="button" title="سبب التأخر والوقت" onClick={() => setOpenDet(s.id)} style={{ width: 38, height: 38, borderRadius: "50%", border: w.reason ? "2.5px solid #ea580c" : "2.5px dashed #94a3b8", background: w.reason ? "#fff7ed" : "#fff", fontSize: 17, cursor: "pointer", display: "grid", placeItems: "center", flex: "none" }}>{w.reason ? (ML_REASONS.find(x => x[0] === w.reason) || ["", "📝"])[1] : "◯"}</button>}
                    {on && !approved && <button type="button" className="ml-x" title="إلغاء التأخر" onClick={() => toggle(s)}>✕</button>}
                  </div>
                  {on && !approved && openDet === s.id && <div className="stt-sheet" onClick={e => { e.stopPropagation(); setOpenDet(null); }}><style>{STT_CSS}</style><div className="ml-det" dir="rtl" style={{ padding: 16, display: "grid", gap: 10, margin: 0, borderTop: "none" }} onClick={e => e.stopPropagation()}>
                    <div className="flex items-center gap-2"><b style={{ fontSize: 16, flex: 1 }}>⏰ {s.name}</b><button className="ma-btn" onClick={() => setOpenDet(null)}>✓ تم</button></div>
                    <div className="flex gap-2 items-center flex-wrap"><span style={{ fontSize: 12.5, fontWeight: 900, color: "#475569" }}>🕒 وقت الحضور</span><input type="time" className="ma-inp" style={{ width: 130, height: 36 }} value={w.time} onChange={e => upd(s.id, { time: e.target.value })} />{isToday && <button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => upd(s.id, { time: mlNow() })}>الآن</button>}</div>
                    <div className="ml-rs">{ML_REASONS.map(([r, ic]) => <button key={r} type="button" className={`ml-r ${w.reason === r ? "on" : ""}`} onClick={() => pickReason(s.id, r, w.reason)}>{ic} {r}</button>)}</div>
                    {(w.reason === "أخرى" || w.note) && <input className="ma-inp" value={w.note || ""} onChange={e => upd(s.id, { note: e.target.value })} placeholder="✍️ اكتب السبب أو ملاحظة (اختياري)…" />}
                    {w.reason !== "أخرى" && !w.note && <button type="button" style={{ all: "unset", cursor: "pointer", fontSize: 12, fontWeight: 800, color: "#94a3b8" }} onClick={() => upd(s.id, { note: " " })}>＋ ملاحظة اختيارية</button>}
                  </div></div>}
                </div>); })}
              {!studentsOf(ck).length && <div style={{ padding: 30, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب — استورد كشف نور من «غياب الطلاب ← الفصول والطلاب» أو أضف طالباً</div>}
            </div>
          </div>}
          <div style={{ position: "sticky", bottom: 8, zIndex: 30, borderRadius: 20, padding: "12px 14px", background: approved ? "linear-gradient(135deg,#ecfdf5,#fff)" : "linear-gradient(135deg,#fff7ed,#fff)", border: `2px solid ${approved ? "#6ee7b7" : "#fdba74"}`, boxShadow: "0 18px 30px -20px rgba(15,23,42,.5)", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 240px", minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 900, color: approved ? "#047857" : "#9a3412" }}>{approved ? "✅ الحصر معتمد" : dayAp ? "✏️ تعديل الحصر المعتمد" : "📝 حصر اليوم (غير معتمد بعد)"}{draftSt && !approved ? <span style={{ fontSize: 11, fontWeight: 800, color: "#64748b", marginRight: 6 }}> {draftSt}</span> : null} — ⏰ {maAr(totalDay)} متأخر في {maAr(classes.filter(c => nLate(c.ck)).length)} فصل</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{dayAp ? `اعتمده ${dayAp.by} الساعة ${dayAp.time}${maArr(dayAp.edits).length ? ` • عُدِّل ${maAr(maArr(dayAp.edits).length)} مرة (آخرها ${maArr(dayAp.edits).slice(-1)[0].by})` : ""}` : "تنقّل بين الفصول وسجّل المتأخرين، ثم اعتمد الحصر مرة واحدة في النهاية"}{dirty ? " • ● محفوظ مؤقتاً على الجهاز" : ""}</div>
              <div style={{ fontSize: 12, fontWeight: 900, color: "#0369a1", marginTop: 2 }}>🔄 الإدخال مشترك ومتزامن تلقائياً{others.length ? ` • 👥 يُدخل معك الآن: ${others.join("، ")}` : " — يمكن لأكثر من شخص الحصر في نفس الوقت"}</div>
            </div>
            <button className="ma-btn" onClick={() => setReview(true)}>📋 مراجعة الحصر</button>
            <button className="ma-btn" title="استعادة آخر مسودة حصر محفوظة لهذا اليوم" onClick={restoreBak}>♻️ استعادة المسودة</button>
            {approved ? <button className="ma-btn gold" style={{ padding: "11px 20px" }} onClick={() => setEditing(true)}>✏️ تعديل / إضافة متأخر</button> : <>
              {dayAp && <button className="ma-btn" onClick={cancelEdit}>إلغاء</button>}
              <button className="ma-btn" style={{ padding: "12px 24px", fontSize: 15, background: "linear-gradient(135deg,#ea580c,#9a3412)", color: "#fff", border: "none" }} disabled={busy} onClick={() => setReview(true)}>{busy ? "⏳ جاري الحفظ…" : dayAp ? "💾 حفظ التعديل" : "✅ الحفظ والاعتماد النهائي"}</button>
            </>}
          </div>
        </>}

        {review && (() => { const all = allMarked(); const noR = all.filter(x => !x.w.reason).length; return (
          <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 14 }} onClick={() => setReview(false)}>
            <div className="ma-card" style={{ width: "min(640px,100%)", maxHeight: "88vh", overflow: "auto", padding: 0 }} onClick={e => e.stopPropagation()}>
              <div style={{ padding: "14px 18px", background: "linear-gradient(135deg,#c2410c,#7c2d12)", color: "#fff" }}><div style={{ fontSize: 18, fontWeight: 900 }}>📋 مراجعة حصر التأخر الصباحي</div><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>{maDay(D)} {maHijri(D)} • {maAr(all.length)} متأخر في {maAr(new Set(all.map(x => x.ck)).size)} فصل</div></div>
              <div className="p-4 grid gap-3">
                {classes.filter(c => (dw[c.ck] && Object.keys(dw[c.ck]).length)).map(c => { const L = all.filter(x => x.ck === c.ck); return (
                  <div key={c.ck} style={{ border: "1px solid #fed7aa", borderRadius: 16, overflow: "hidden" }}>
                    <div className="flex items-center gap-2" style={{ padding: "8px 12px", background: "#fff7ed" }}><b style={{ color: MA_LV[c.lv].c }}>{maClassName(c.ck)}</b><span className="pt-st" style={{ background: "#ffedd5", color: "#9a3412" }}>⏰ {maAr(L.length)}</span><button className="ma-btn" style={{ marginRight: "auto", padding: "3px 10px", fontSize: 12 }} onClick={() => { setReview(false); openCls(c.ck); }}>فتح الفصل</button></div>
                    {L.map(x => <div key={x.sid} className="flex items-center gap-2 flex-wrap" style={{ padding: "7px 12px", borderTop: "1px solid #fff1e6", fontSize: 13 }}><b style={{ flex: "1 1 160px" }}>{x.name}</b><span>🕒 {mlFmtT(x.w.time)}</span><span className="pt-st" style={{ background: afterP1(x.w.time) ? "#fee2e2" : "#ffedd5", color: afterP1(x.w.time) ? "#b91c1c" : "#9a3412" }}>⏱ {mlDur(minsOf(x.w.time))}</span>{x.w.reason ? <span style={{ color: "#64748b", fontWeight: 800 }}>{x.w.reason}</span> : <span style={{ color: "#dc2626", fontWeight: 900 }}>⚠️ بدون سبب</span>}</div>)}
                  </div>); })}
                {!all.length && <div style={{ padding: 20, textAlign: "center", color: "#15803d", fontWeight: 900 }}>🌟 لا يوجد متأخرون — يمكنك اعتماد اليوم بدون متأخرين</div>}
                {noR > 0 && !approved && <div style={{ fontSize: 12.5, fontWeight: 900, color: "#b45309", background: "#fffbeb", borderRadius: 12, padding: "8px 12px" }}>⚠️ {maAr(noR)} طالب بدون سبب — سيُسجَّل «بدون سبب»، ويمكنك الرجوع وإضافته</div>}
                <div className="flex gap-2 justify-end flex-wrap"><button className="ma-btn" onClick={() => setReview(false)}>{approved ? "إغلاق" : "رجوع للحصر"}</button>{!approved && <button className="ma-btn" style={{ padding: "11px 22px", background: "linear-gradient(135deg,#ea580c,#9a3412)", color: "#fff", border: "none" }} disabled={busy} onClick={saveAll}>{busy ? "⏳" : dayAp ? "💾 تأكيد حفظ التعديل" : "✅ تأكيد الاعتماد النهائي"}</button>}</div>
              </div>
            </div>
          </div>); })()}

        {tab === "staff" && admin && <StaffPermsPanel focus="late" />}
        {tab === "cls" && admin && <div className="ma-card p-4 grid gap-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div><div style={{ fontWeight: 900, fontSize: 16 }}>📥 رفع كشوف الفصول من نور</div><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>ارفع ١٤ ملفاً دفعة واحدة أو ملفاً واحداً فيه ورقة لكل فصل — يُتعرّف على الصف والفصل من الكشف تلقائياً، ويُربط رقم هوية الطالب</div></div>
            <input ref={impRef} type="file" multiple accept=".xlsx,.xls,.csv" hidden onChange={onImpFiles} />
            <button className="ma-btn grn" style={{ padding: "10px 18px" }} disabled={busy} onClick={() => { setImpCk(""); impRef.current?.click(); }}>{busy ? "⏳ جاري القراءة…" : "📥 اختيار الملفات"}</button>
          </div>
          {(() => { const bad = classes.filter(c => { const st = studentsOf(c.ck); return st.length && st.filter(x => x.nh).length < st.length; }); return bad.length ? <div style={{ background: "#fff7ed", border: "1.5px solid #fdba74", borderRadius: 16, padding: "10px 14px", fontSize: 13, fontWeight: 800, color: "#9a3412" }}>⚠️ فصول طلابها غير مربوطين بالهوية (لن يستطيع أولياء أمورهم الدخول): {bad.map(c => { const st = studentsOf(c.ck); return <span key={c.ck} className="pt-st" style={{ background: "#ffedd5", color: "#9a3412", margin: "2px 4px", display: "inline-block" }}>{maClassName(c.ck)} ({maAr(st.filter(x => x.nh).length)}/{maAr(st.length)})</span>; })}<div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>الحل: اضغط «📥 اختيار الملفات» وأعد رفع كشوف نور لهذه الفصول (التي فيها عمود رقم السجل المدني) — تُربط الهويات ولا يضيع شيء من السجلات</div></div> : null; })()}
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
            {MA_LV.map((L, li) => counts[li] > 0 && <div key={li} className="ml-lv" style={{ "--c": L.c, "--soft": L.soft }}><div className="ml-lv-h">الصف {L.n}</div><div className="ml-tiles">{classes.filter(c => c.lv === li).map(c => { const st = studentsOf(c.ck); const idn = st.filter(x => x.nh).length; return <div key={c.ck} className={`ml-tile ${rEd === c.ck ? "on" : ""}`} role="button" title="إدارة طلاب الفصل" onClick={() => { setREd(rEd === c.ck ? null : c.ck); setRQ(""); }}><span className="n">{maAr(c.sec)}</span><b>{L.s} / {maAr(c.sec)}</b><small style={{ color: st.length ? "#15803d" : "#dc2626" }}>{st.length ? `👥 ${maAr(st.length)}` : "لم يُرفع"}</small>{st.length > 0 && <small style={{ fontSize: 10, color: idn === st.length ? "#15803d" : "#b45309" }}>🪪 {maAr(idn)}/{maAr(st.length)}</small>}</div>; })}</div></div>)}
          </div>
          {rEd && (() => { const st = studentsOf(rEd); const L2 = st.filter(x => !rQ || x.name.includes(rQ)); return (
            <div style={{ border: "2px solid #fdba74", borderRadius: 20, overflow: "hidden" }}>
              <div className="flex items-center gap-2 flex-wrap" style={{ padding: "12px 14px", background: "linear-gradient(90deg,#fff7ed,#fff)" }}>
                <b style={{ fontSize: 16, flex: "1 1 200px" }}>👥 طلاب {maClassName(rEd)} ({maAr(st.length)}) <small style={{ color: "#64748b" }}>• 🪪 {maAr(st.filter(x => x.nh).length)}</small></b>
                <input className="ma-inp" style={{ flex: "1 1 150px", maxWidth: 220 }} placeholder="🔍 بحث" value={rQ} onChange={e => setRQ(e.target.value)} />
                <button className="ma-btn grn" disabled={busy} onClick={() => { setImpCk(rEd); impRef.current?.click(); }}>📥 رفع كشف لهذا الفصل</button>
                <button className="ma-btn" style={{ color: "#b91c1c" }} disabled={busy || !st.length} onClick={rDelAll}>🗑 حذف جميع الطلاب</button>
                <button className="ma-btn" onClick={() => setREd(null)}>✕</button>
              </div>
              <div className="flex gap-2 flex-wrap" style={{ padding: "10px 14px", borderTop: "1px solid #fed7aa", background: "#fffaf5" }}>
                <input className="ma-inp" style={{ flex: "2 1 220px" }} placeholder="＋ اسم طالب جديد" value={rAdd.name} onChange={e => setRAdd({ ...rAdd, name: e.target.value })} onKeyDown={e => e.key === "Enter" && rAddOne()} />
                <input className="ma-inp" style={{ flex: "1 1 150px" }} inputMode="numeric" placeholder="رقم الهوية (اختياري)" value={rAdd.nid} onChange={e => setRAdd({ ...rAdd, nid: licNormId(e.target.value).slice(0, 10) })} />
                <button className="ma-btn pri" disabled={busy || !rAdd.name.trim()} onClick={rAddOne}>＋ إضافة</button>
              </div>
              <div style={{ maxHeight: 420, overflowY: "auto" }}>{L2.map((x, i) => (
                <div key={x.id} className="flex items-center gap-2 flex-wrap" style={{ padding: "8px 14px", borderTop: "1px solid #f1f5f9", background: i % 2 ? "#fff" : "#fcfcfd" }}>
                  <span style={{ width: 28, color: "#94a3b8", fontWeight: 800, fontSize: 12 }}>{maAr(i + 1)}</span>
                  <b style={{ flex: 1, minWidth: 0, fontSize: 14 }}>{x.name}{x.add && Date.now() - maDate(x.add) < 60 * 864e5 && <span title="طالب جديد — لا يُحتسب في قوائم التميز عمّا قبل التحاقه" style={{ marginRight: 6, background: "#dbeafe", color: "#1d4ed8", borderRadius: 99, padding: "1px 8px", fontSize: 11, fontWeight: 900 }}>🆕 جديد {maHijri(maDate(x.add))}</span>}</b>
                  {x.nh ? <span className="pt-st" style={{ background: "#dcfce7", color: "#15803d" }}>🪪 ***{x.n4}</span> : <button className="ma-btn" style={{ padding: "3px 9px", fontSize: 11.5, color: "#b45309" }} onClick={() => rSetId(x)}>🪪 ربط الهوية</button>}
                  <button className="ma-btn" style={{ padding: "3px 9px" }} title="تعديل الاسم" onClick={() => rRename(x)}>✏️</button>
                  <button className="ma-btn" style={{ padding: "3px 9px", color: "#1d4ed8", fontWeight: 800 }} title="نقل إلى فصل آخر" onClick={() => setRMv(rMv === x.id ? null : x.id)}>🔀 نقل</button>
                  <button className="ma-btn" style={{ padding: "3px 9px", color: "#b91c1c" }} title="حذف" onClick={() => rDel(x)}>🗑</button>
                  {rMv === x.id && <div className="flex items-center gap-2 flex-wrap" style={{ flexBasis: "100%", background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 12, padding: "8px 10px", marginTop: 4 }}><b style={{ fontSize: 13, color: "#1d4ed8" }}>🔀 نقل إلى فصل:</b>
                    <select className="ma-inp" style={{ width: "auto", minWidth: 180 }} defaultValue="" disabled={busy} onChange={e => rMove(x, e.target.value)}><option value="" disabled>اختر الفصل…</option>{classes.filter(c => c.ck !== rEd).map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select>
                    <button className="ma-btn" onClick={() => setRMv(null)}>إلغاء</button></div>}
                </div>))}
                {!st.length && <div style={{ padding: 24, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>الفصل فارغ — ارفع كشفه أو أضف الطلاب يدوياً</div>}
              </div>
            </div>); })()}
          <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>💡 اضغط على أي فصل لعرض طلابه وتعديل الأسماء أو حذفها أو ربط الهوية • 🪪 = عدد الطلاب المربوطين برقم الهوية (للبحث بالهوية وبوابة ولي الأمر) • الكشوف مشتركة مع صفحة غياب الحصة الثانية وتصنيف الطلاب، ولا يضيع التأخر المسجّل عند إعادة الرفع</div>
        </div>}
        {imp && <div style={{ position: "fixed", inset: 0, zIndex: 500, background: "rgba(15,23,42,.5)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => !busy && setImp(null)}>
          <div className="ma-card" style={{ width: "min(640px,100%)", maxHeight: "86vh", overflow: "auto", padding: 20 }} onClick={e => e.stopPropagation()}>
            <b style={{ fontSize: 17 }}>📥 تثبيت الكشوف ({maAr(imp.length)})</b>
            <div className="grid gap-2 mt-3">{imp.map((x, i) => <div key={i} className="flex items-center gap-2 flex-wrap" style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: "8px 12px" }}><div style={{ flex: "1 1 220px", minWidth: 0 }}><div style={{ fontWeight: 800, fontSize: 12.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>📄 {x.file}</div><div style={{ fontSize: 12, fontWeight: 800, color: x.names.length ? "#15803d" : "#b91c1c" }}>{x.names.length ? `👥 ${maAr(x.names.length)} طالب • 🪪 ${maAr(x.list.filter(y => y.nh).length)}` : (x.err || "لم أجد أسماء")}{x.auto ? " • ✓ تعرّف تلقائي" : ""}{x.n > 1 ? ` • دُمجت ${maAr(x.n)} أوراق` : ""}{x.dup ? ` • حُذف ${maAr(x.dup)} مكرر` : ""}</div></div><select className="ma-inp" style={{ width: 160 }} value={x.ck} disabled={!x.names.length} onChange={e => setImp(imp.map((y, j) => j === i ? { ...y, ck: e.target.value } : y))}><option value="">— الفصل —</option>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select></div>)}</div>
            <div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setImp(null)} disabled={busy}>إلغاء</button><button className="ma-btn pri" onClick={doImp} disabled={busy}>{busy ? "⏳" : "📌 تثبيت الفصول"}</button></div>
          </div>
        </div>}
        {tab === "rep" && <div className="grid gap-4">
          <div className="ma-card p-4 grid gap-3">
            <div className="ma-tabs">{[["day", "يومي"], ["week", "أسبوعي"], ["month", "شهري"], ["year", "العام الدراسي"], ["custom", "فترة مخصصة"]].map(([k, l]) => <button key={k} className={`ma-tab ${rp.kind === k ? "on" : ""}`} onClick={() => setRp({ ...rp, kind: k })}>{l}</button>)}</div>
            <div className="flex gap-2 flex-wrap items-end">
              {rp.kind === "custom" && <><label style={{ fontSize: 12, fontWeight: 800 }}>من<input type="date" className="ma-inp" value={rp.from} onChange={e => setRp({ ...rp, from: e.target.value })} /></label><label style={{ fontSize: 12, fontWeight: 800 }}>إلى<input type="date" className="ma-inp" value={rp.to} onChange={e => setRp({ ...rp, to: e.target.value })} /></label><button className="ma-btn pri" onClick={runReport}>عرض</button></>}
              <label style={{ fontSize: 12, fontWeight: 800 }}>الفصول<select className="ma-inp" value={rp.sel} onChange={e => setRp({ ...rp, sel: e.target.value })}><option value="all">جميع الفصول</option>{MA_LV.map((L, li) => counts[li] > 0 && <option key={li} value={"L" + (li + 1)}>الصف {L.n} (كل فصوله)</option>)}{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select></label>
              <label style={{ fontSize: 12, fontWeight: 800, flex: "1 1 220px" }}>الطالب (رقم الهوية أو بداية الاسم)<input className="ma-inp" value={rp.stu} onChange={e => setRp({ ...rp, stu: e.target.value, pick: "" })} placeholder="🔍 مثال: 1160… أو أحمد" /></label>
              <div style={{ marginRight: "auto" }} className="flex gap-2 flex-wrap"><button className="ma-btn gold" disabled={!rp.data} onClick={printReport}>🖨 طباعة التقرير</button><button className="ma-btn" disabled={!rp.data || busy} onClick={() => saveRep("grp")}>💾 حفظ</button><button className="ma-btn grn" disabled={!rp.data} onClick={exportXlsx}>📥 Excel</button></div>
            </div>
            {rp.f && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#9a3412" }}>📅 {kindL}: من {maHijri(maDate(rp.f))} إلى {maHijri(maDate(rp.t))} • {selLabel}</div>}
          </div>
          {rp.loading || !rp.data ? <div className="p-8 text-center font-bold text-gray-400">جاري التحميل…</div> : <>
            {rp.stu.trim() && !onePick && agg.stu.length > 1 && <div className="ma-card p-3 flex gap-2 flex-wrap items-center"><b style={{ fontSize: 13 }}>👤 اختر الطالب:</b>{agg.stu.map(x => { const key = R.find(r => r.name === x.name && r.ck === x.ck); return <button key={x.name + x.ck} className="ma-btn" onClick={() => setRp({ ...rp, pick: key.ck + "|" + key.id })}>{x.name} • {maClassName(x.ck)} ({maAr(x.n)})</button>; })}</div>}
            {rp.stu.trim() && !R.length && <div className="ma-card p-4 text-center" style={{ fontWeight: 900, color: "#15803d" }}>🌟 لا توجد حالات تأخر لهذا الطالب في الفترة المحددة</div>}
            {stuInfo && <div className="ma-card" style={{ overflow: "hidden", borderColor: "#fdba74" }}>
              <div style={{ padding: "16px 18px", background: "linear-gradient(135deg,#fff7ed,#fff)" }} className="flex items-center gap-3 flex-wrap">
                <div style={{ width: 54, height: 54, borderRadius: 18, background: "linear-gradient(135deg,#f97316,#9a3412)", color: "#fff", display: "grid", placeItems: "center", fontSize: 26 }}>👦</div>
                <div style={{ flex: "1 1 200px" }}><div style={{ fontSize: 18, fontWeight: 900 }}>{stuInfo.name}</div><div style={{ fontSize: 12.5, fontWeight: 800, color: "#9a3412" }}>{maClassName(stuInfo.k)} • {kindL} {stuInfo.nh ? "• 🪪 مربوط بالهوية" : ""}</div></div>
                <div className="flex gap-2"><div className="pt-kpi" style={{ "--c": "#ea580c", cursor: "default" }}><b>{maAr(stuInfo.n)}</b><small>مرة</small></div><div className="pt-kpi" style={{ "--c": "#9a3412", cursor: "default" }}><b>{maAr(stuInfo.m)}</b><small>دقيقة</small></div></div>
              </div>
              <div className="p-3 grid gap-1">{stuInfo.rows.map((r, i) => <div key={i} className="flex gap-3 flex-wrap items-center" style={{ fontSize: 13, fontWeight: 700, padding: "6px 8px", borderRadius: 10, background: i % 2 ? "#fff" : "#fffaf5" }}><b style={{ minWidth: 150 }}>{maDay(maDate(r.dk))} {maHijri(maDate(r.dk))}</b><span>🕒 {mlFmtT(r.time)}</span><span className="pt-st" style={{ background: "#ffedd5", color: "#9a3412" }}>⏱ {mlDur(+r.mins || 0)}</span><span style={{ color: "#64748b" }}>{r.reason}{r.note ? " — " + r.note : ""}</span></div>)}</div>
              <div className="p-3 flex gap-2 flex-wrap" style={{ borderTop: "1px solid #fed7aa" }}>
                <button className="ma-btn gold" onClick={printStu}>🖨 طباعة تقرير الطالب</button>
                <button className="ma-btn" disabled={busy} onClick={() => saveRep("stu")}>💾 حفظ التقرير</button>
                <button className="ma-btn pri" disabled={busy} onClick={sendPortal}>📤 إرسال لبوابة ولي الأمر</button>
                <a className="ma-btn grn" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(stuLetter(stuInfo, rp.f, rp.t))}`}>💬 واتساب لولي الأمر</a>
              </div>
            </div>}
            <div className="pt-kpis">
              <div className="pt-kpi" style={{ "--c": "#ea580c" }}><b>{maAr(R.length)}</b><small>حالة تأخر</small></div>
              <div className="pt-kpi" style={{ "--c": "#9a3412" }}><b>{maAr(agg.stu.length)}</b><small>طالب متأخر</small></div>
              <div className="pt-kpi" style={{ "--c": "#0f766e" }}><b>{R.length ? mlDur(Math.round(R.reduce((a, r) => a + r.mins, 0) / R.length)) : "٠"}</b><small>متوسط مدة التأخر</small></div>
              <div className="pt-kpi" style={{ "--c": "#dc2626" }}><b>{maAr(agg.stu.filter(s => s.n >= 3).length)}</b><small>تكرر ٣ مرات فأكثر</small></div>
            </div>
            <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
              <div className="ma-card p-4"><b>🧭 الأسباب</b>{agg.rs.map(([k, v]) => <div key={k} className="ml-bar" style={{ "--c": "#ea580c" }}><span style={{ width: 96 }}>{k}</span><i style={{ width: `${v / Math.max(1, agg.rs[0][1]) * 60}%` }} /><span>{maAr(v)}</span></div>)}{!agg.rs.length && <div style={{ color: "#94a3b8", fontWeight: 800 }}>—</div>}</div>
              <div className="ma-card p-4"><b>🚪 الفصول الأكثر تأخراً</b>{agg.cl.slice(0, 8).map(([k, v]) => <div key={k} className="ml-bar" style={{ "--c": MA_LV[+k[0] - 1]?.c || "#9a3412" }}><span style={{ width: 96 }}>{maClassName(k)}</span><i style={{ width: `${v / Math.max(1, agg.cl[0][1]) * 60}%` }} /><span>{maAr(v)}</span></div>)}{!agg.cl.length && <div style={{ color: "#94a3b8", fontWeight: 800 }}>—</div>}</div>
            </div>
            <div className="ma-card p-4"><b>👤 الطلاب حسب تكرار التأخر</b>
              {agg.stu.map((s, i) => <div key={i} className="flex items-center gap-3 flex-wrap" style={{ padding: "8px 4px", borderTop: "1px solid #f1f5f9" }}><span style={{ width: 34, height: 34, borderRadius: 12, display: "grid", placeItems: "center", fontWeight: 900, background: s.n >= 3 ? "#fee2e2" : "#ffedd5", color: s.n >= 3 ? "#b91c1c" : "#9a3412" }}>{maAr(s.n)}</span><div style={{ flex: "1 1 200px" }}><b>{s.name}</b><div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>{maClassName(s.ck)} • مجموع {maAr(s.m)} دقيقة • {Object.entries(s.reasons).map(([k, v]) => `${k} (${maAr(v)})`).join("، ")}</div></div></div>)}
              {!agg.stu.length && <div style={{ padding: 16, textAlign: "center", color: "#15803d", fontWeight: 900 }}>🌟 لا توجد حالات تأخر في هذه الفترة</div>}
            </div>
          </>}
          <div className="ma-card p-4"><b>🗂 سجل التقارير المحفوظة ({maAr(saved.length)})</b>
            {saved.map(v => <div key={v.id} className="flex items-center gap-2 flex-wrap" style={{ padding: "8px 4px", borderTop: "1px solid #f1f5f9" }}><span style={{ fontSize: 18 }}>{v.type === "stu" ? "👦" : "📊"}</span><div style={{ flex: "1 1 220px" }}><b style={{ fontSize: 13.5 }}>{v.title}</b><div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>{v.f ? `${maHijri(maDate(v.f))} — ${maHijri(maDate(v.t))}` : ""} • حفظه {v.by} {ptWhen(v.at)}</div></div><button className="ma-btn" onClick={() => reprint(v)}>🖨 طباعة</button><button className="ma-btn" onClick={() => delRep(v)}>🗑</button></div>)}
            {!saved.length && <div style={{ color: "#94a3b8", fontWeight: 800, padding: 8 }}>لا توجد تقارير محفوظة — اضغط «💾 حفظ» على أي تقرير</div>}
          </div>
        </div>}
      </div>
      {stuEd && <div style={{ position: "fixed", inset: 0, zIndex: 500, background: "rgba(15,23,42,.5)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => setStuEd(null)}>
        <div className="ma-card" style={{ width: "min(420px,100%)", padding: 20 }} onClick={e => e.stopPropagation()}>
          <b style={{ fontSize: 16 }}>{stuEd.id ? "✏️ تعديل اسم الطالب" : "＋ إضافة طالب"} — {maClassName(ck)}</b>
          <input className="ma-inp" style={{ marginTop: 12 }} autoFocus value={stuEd.name} onChange={e => setStuEd({ ...stuEd, name: e.target.value })} placeholder="اسم الطالب رباعياً" onKeyDown={e => e.key === "Enter" && saveStu()} />
          <div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setStuEd(null)}>إلغاء</button><button className="ma-btn pri" disabled={busy} onClick={saveStu}>حفظ</button></div>
        </div>
      </div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 600, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}

async function sidxLate(dk, next, prevIds) {
  const o = {}; const ids = Object.keys(next || {});
  maArr(prevIds).forEach(id => { if (id && !ids.includes(id)) o[`${SIDX}/${id}/l/${dk}`] = null; });
  Object.values(next || {}).forEach(r => { if (r && r.id) o[`${SIDX}/${r.id}/l/${dk}`] = { t: r.time || "", m: +r.mins || 0, r: r.reason || "", n: r.note || "" }; });
  return fbPatch(o);
}


const nqRecApi = by => ({ maGet, maPut, sigReqSend, ROSTER: MA_ROSTER, RES: NQ_RES, print: printWindow, school: SP.name, moeLogo: MOE_LOGO, schoolLogo: SCHOOL_LOGO, principal: SP.principalShort, by, hijri: d => asmHij(d), year: (String(maHijri(new Date())).match(/[١1][٤4][٠-٩0-9]{2}/) || ["١٤٤٨"])[0] });

const nqLink = id => { try { return location.origin + location.pathname + "#nafes" + (id ? "-" + id : ""); } catch { return "#nafes" + (id ? "-" + id : ""); } };

function NafesAdminPage({ by = "الإدارة" }) {
  const [ex, setEx] = useState(null); const [ros, setRos] = useState({}); const [counts, setCounts] = useState([6, 4, 4]); const [ed, setEd] = useState(null); const [scr, setScr] = useState("list"); const [cnt, setCnt] = useState({}); const [nt, setNt] = useState(""); const [msg, setMsg] = useState(""); const [resId, setResId] = useState(""); const [G, setG] = useState([]); const [gOpen, setGOpen] = useState(false);
  const load = async () => { const [e, r, m, g] = await Promise.all([maGet(NQ_EX), maGet(MA_ROSTER), maGet(MA_META), maGet(NQ_STU)]); setG([...nqSetG(g)]); const L = ptVals(e).sort((a, b) => (b.at || 0) - (a.at || 0)); setEx(L); setRos(ptObj(r)); if (m && Array.isArray(m.counts)) setCounts(m.counts.map(n => +n || 0)); const sh = await fetch(`${FIREBASE_URL}/school/${NQ_RES}.json?shallow=true`).then(x => x.json()).catch(() => null); const c = {}; await Promise.all(L.map(async x => { if (sh && sh[x.id]) { const s2 = await fetch(`${FIREBASE_URL}/school/${NQ_RES}/${x.id}.json?shallow=true`).then(y => y.json()).catch(() => null); c[x.id] = s2 ? Object.keys(s2).length : 0; } })); setCnt(c); };
  useEffect(() => { load(); }, []);
  // 🔄 تحديث أعداد المنجزين تلقائياً كل ١٥ ثانية دون إعادة تحميل الصفحة
  useEffect(() => { if (!ex || !ex.length) return; const tick = async () => { if (document.hidden) return; const sh = await fetch(`${FIREBASE_URL}/school/${NQ_RES}.json?shallow=true`).then(x => x.json()).catch(() => null); if (!sh) return; const c = {}; await Promise.all(ex.map(async x => { if (sh[x.id]) { const s2 = await fetch(`${FIREBASE_URL}/school/${NQ_RES}/${x.id}.json?shallow=true`).then(y => y.json()).catch(() => null); c[x.id] = s2 ? Object.keys(s2).length : 0; } else c[x.id] = 0; })); setCnt(o => JSON.stringify(o) === JSON.stringify(c) ? o : c); };
    const iv = setInterval(tick, 15000); return () => clearInterval(iv); }, [ex && ex.map(x => x.id).join()]);
  // اختبار موجّه للأول/الثاني المتوسط لكنه مقصور على «القائمة المعتمدة» (طلاب الثالث) ← يُفتح لطلاب فصوله
  useEffect(() => { (ex || []).forEach(x => { const c = maArr(x.cls); if (x.allowAll && !maArr(x.allow).length && c.length && c.every(k => !String(k).startsWith("3-"))) { const v = { ...x }; delete v.allowAll; maPut(`${NQ_EX}/${x.id}`, v); setEx(L => (L || []).map(y => y.id === x.id ? v : y)); } }); }, [ex && ex.length]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 3000); return () => clearTimeout(t); }, [msg]);
  const classes = maClasses(counts).filter(c => maArr(ros[c.ck] && ros[c.ck].students).length);
  const [ng, setNg] = useState("3");
  const save = async E => { const v = { ...E, subjects: E.subjects.map(s => ({ name: s.name, questions: s.questions, ...(maArr(s.intro).length ? { intro: maArr(s.intro) } : {}) })), at: E.at || Date.now(), upd: Date.now() }; const ok = await maPut(`${NQ_EX}/${E.id}`, v); if (!ok) setMsg("⚠️ تعذّر الحفظ — تحقق من الاتصال"); else setEx(L => [v, ...(L || []).filter(x => x.id !== v.id)].sort((a, b) => (b.at || 0) - (a.at || 0))); };
  const create = async () => { const all = classes.map(c => c.ck); const cl = ng === "all" ? all : all.filter(k => k.startsWith(ng + "-")); const E = { id: "nq" + Date.now().toString(36), title: nt.trim() || "اختبار تدريبي جديد", grade: ng, subjects: NQ_SUBJ.map(n => ({ name: n, questions: [] })), cls: cl.length ? cl : all, open: 1, once: 1, ...(NQ_G.length && ng === "3" ? { allowAll: 1 } : {}), at: Date.now() }; await save(E); setNt(""); setEd(E); setScr("ed"); };
  // 📥 استيراد اختبارات جاهزة من ملف (.json) — كل اختبار بمادته وأسئلته وصوره ومفتاح الإجابة والتغذية الراجعة • تُستورد مغلقة للمراجعة ثم تُفتح للطلاب
  useEffect(() => { const h = async e => { setEd(null); setScr("list"); await impFile(null, e.detail); }; window.addEventListener("nq-exams", h); return () => window.removeEventListener("nq-exams", h); });
  const impFile = async (f, txt0) => { if (!f && !txt0) return; try { const d = JSON.parse(txt0 || await f.text()); const L = maArr(d && d.exams); if (!L.length) { setMsg("⚠️ الملف لا يحتوي على اختبارات نافس"); return; } let n = 0;
    for (const x of L) { const g = String(x.grade || ""); const all = classes.map(c => c.ck); const cl = all.filter(k => !g || k.startsWith(g + "-"));
      const E = { id: "nq" + Date.now().toString(36) + n, title: x.title || "اختبار مستورد", subjects: maArr(x.subjects).map(s => ({ name: s.name || "", questions: maArr(s.questions).map(q => ({ ...q, id: q.id || nqUid(), options: [0, 1, 2, 3].map(i => (q.options && q.options[i]) || ""), correct: +q.correct || 0, grade: +q.grade || 2 })), ...(maArr(s.intro).length ? { intro: maArr(s.intro) } : {}) })), cls: cl.length ? cl : all, ...(g ? { grade: g } : {}), ...(+x.tMin ? { tMin: +x.tMin } : {}), ...(+x.tQ ? { tQ: +x.tQ } : {}), ...(x.kind ? { kind: x.kind } : {}), ...(x.showAns === 0 || x.showAns === 1 ? { showAns: x.showAns } : {}), open: 0, once: 1, ...(g === "3" && NQ_G.length ? { allowAll: 1 } : {}), at: Date.now() + n };
      await save(E); n++; }
    setMsg(`✅ استُورد ${maAr(n)} اختبار (مغلقة) — راجع كل اختبار ثم افتحه للطلاب`); } catch (e) { setMsg("⚠️ تعذّر قراءة الملف — تأكد أنه ملف اختبارات نافس (.json)"); } };
  const del = async x => { if (!window.confirm(`حذف «${x.title}» ونتائجه؟`)) return; await fetch(`${FIREBASE_URL}/school/${NQ_EX}/${x.id}.json`, { method: "DELETE" }).catch(() => {}); await fetch(`${FIREBASE_URL}/school/${NQ_RES}/${x.id}.json`, { method: "DELETE" }).catch(() => {}); setEx(L => L.filter(y => y.id !== x.id)); };
  if (!ex) return <div className="p-10 text-center font-bold text-gray-400">⏳</div>;
  return <div className="nq px-2 md:px-6 py-3" dir="rtl"><style>{NQ_CSS}</style><div style={{ maxWidth: 820, margin: "0 auto" }} className="grid gap-3">
    {scr === "ed" && ed ? <NqEditor exam={ed} classes={classes} ros={ros} onSave={save} onBack={() => { setScr("list"); setEd(null); }} />
      : scr === "res" ? <NqResults exams={ex} ros={ros} by={by} first={resId} onBack={() => setScr("list")} />
      : scr === "track" ? <NqTrack exams={ex} ros={ros} by={by} onBack={() => setScr("list")} />
      : scr === "pp" ? <NqPrePost exams={ex} onBack={() => setScr("list")} />
      : scr === "doc" ? <NqLoginDoctor exams={ex} ros={ros} G={G} onBack={() => setScr("list")} />
      : scr === "rec" ? <React.Suspense fallback={<div className="nq-card">⏳</div>}><NqRecord api={nqRecApi(by)} exams={ex} onBack={() => setScr("list")} /></React.Suspense>
      : scr === "team" ? <React.Suspense fallback={<div className="nq-card">⏳</div>}><NafsTeam api={nqRecApi(by)} exams={ex} onBack={() => setScr("list")} /></React.Suspense>
      : scr === "mx" ? <NqMathAudit exams={ex} onBack={() => setScr("list")} onEdit={x => { setEd(x); setScr("ed"); }} />
        : <>
          <div style={{ background: "linear-gradient(135deg,#1e3a8a,#1d4ed8 60%,#d97706)", borderRadius: 20, padding: "18px 20px", color: "#fff" }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>{NQ_SCHOOL}</div><div style={{ fontSize: 22, fontWeight: 900 }}>🎯 منصة التدريب على اختبارات نافس والمركزية</div><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>اختبارات إلكترونية • طلاب المدرسة من كشوف الفصول • تحليل فوري للنتائج • توليد أسئلة بالذكاء الاصطناعي</div></div>
          <div className="nq-card" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", background: "#fffbeb", border: "2px solid #fde68a" }}><b style={{ fontSize: 13 }}>🔗 رابط الطلاب:</b><span dir="ltr" style={{ flex: "1 1 200px", minWidth: 0, fontSize: 12.5, background: "#fff", borderRadius: 8, padding: "5px 10px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{nqLink()}</span><button className="nq-b nq-ghost" style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => { try { navigator.clipboard.writeText(nqLink()); setMsg("✅ نُسخ الرابط"); } catch {} }}>📋 نسخ</button><a className="nq-b" style={{ background: "#25d366", color: "#fff", padding: "7px 12px", fontSize: 13, textDecoration: "none" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`🎯 أبنائي الطلاب — اختبار تدريبي على نافس\nاختر فصلك ثم اسمك وابدأ:\n${nqLink()}`)}`}>💬 واتساب</a><a className="nq-b nq-ghost" style={{ padding: "6px 12px", fontSize: 13, textDecoration: "none" }} href="#nafes" target="_blank" rel="noreferrer">👁 معاينة</a></div>
          <button disabled={!ex.length} onClick={() => setScr("team")} style={{ fontFamily: "inherit", cursor: "pointer", textAlign: "right", display: "flex", alignItems: "center", gap: 12, borderRadius: 18, padding: "16px", color: "#fff", border: "none", background: "radial-gradient(circle at 12% 20%,rgba(253,230,138,.35),transparent 42%),linear-gradient(125deg,#053b38,#0b5c55 50%,#0b2545)", borderBottom: "4px solid #c9a227", boxShadow: "0 10px 24px -14px rgba(5,59,56,.9)" }}><span style={{ fontSize: 36 }}>🎯</span><span style={{ flex: 1 }}><b style={{ fontSize: 17.5, display: "block" }}>سجل فريق اختبارات نافس</b><small style={{ fontWeight: 700, opacity: .92, lineHeight: 1.7, display: "block" }}>الفريق والتواقيع • الأهداف والآليات • المنجزات • تحسن الطلاب ومشاركتهم • العقبات وخطة العمل</small></span><span style={{ fontSize: 22 }}>‹</span></button>
          <button disabled={!ex.length} onClick={() => setScr("rec")} style={{ fontFamily: "inherit", cursor: "pointer", textAlign: "right", display: "flex", alignItems: "center", gap: 12, borderRadius: 18, padding: "14px 16px", color: "#fff", border: "none", background: "linear-gradient(125deg,#061a33,#0b2545 55%,#13315c)", borderBottom: "4px solid #c9a227", boxShadow: "0 10px 24px -14px rgba(11,37,69,.9)" }}><span style={{ fontSize: 34 }}>📘</span><span style={{ flex: 1 }}><b style={{ fontSize: 16.5, display: "block" }}>سجل واقع المدرسة في الاختبارات التدريبية</b><small style={{ fontWeight: 700, opacity: .9 }}>تقرير مميز بغلاف: واقع المدرسة وكل مرحلة، المهارات غير المتقنة، أضعف المهارات والطلاب والأسئلة، التوصيات</small></span><span style={{ background: "#c9a227", borderRadius: 999, padding: "4px 12px", fontWeight: 900, fontSize: 13 }}>فتح ←</span></button>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="nq-b nq-ghost" style={{ flex: "1 1 200px" }} disabled={!ex.length} onClick={() => { setResId(""); setScr("res"); }}>📊 نتائج الطلاب والتحليل</button><button className="nq-b" style={{ flex: "1 1 200px", background: "#7c3aed", color: "#fff" }} disabled={!ex.length} onClick={() => setScr("doc")}>🩺 فحص دخول الطلاب</button><button className="nq-b" style={{ flex: "1 1 200px", background: "#0f766e", color: "#fff" }} disabled={!ex.length} onClick={() => setScr("track")}>📋 متابعة الإنجاز: من اختبر ومن بقي</button><button className="nq-b" style={{ flex: "1 1 200px", background: "#0b2d4a", color: "#fde68a" }} disabled={!ex.length} onClick={() => setScr("pp")}>📈 التحسن في المهارات: قبلي ↔ بعدي</button><button className="nq-b" style={{ flex: "1 1 200px", background: "#1e3a8a", color: "#fff" }} disabled={!ex.length} onClick={() => setScr("mx")}>🔢 فحص الرموز الرياضية</button></div>
          {ex.some(x => maArr(x.allow).length) && <div className="nq-card" style={{ border: "2px solid #f59e0b", background: "#fffbeb" }}><b style={{ color: "#92400e" }}>🔀 توحيد قوائم الطلاب</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.8, marginTop: 4 }}>يوجد {maAr(ex.filter(x => maArr(x.allow).length).length)} اختبار له قائمة طلاب خاصة قديمة. الأسماء المضافة يدوياً تُحفظ في القائمة المعتمدة، والموقع الآن يقبل القائمتين معاً. للتنظيم: ادمج القوائم القديمة في القائمة المعتمدة مرة واحدة — لا تُحذف أي نتيجة.</div>
            <button className="nq-b" style={{ background: "#d97706", color: "#fff", marginTop: 8 }} onClick={async () => { if (!window.confirm("دمج كل القوائم الخاصة بالاختبارات في القائمة المعتمدة؟\nتبقى النتائج المسجّلة كما هي.")) return; const M = new Map(); ex.forEach(x => maArr(x.allow).forEach(a => { if (a && a.nh && !M.has(a.nh)) M.set(a.nh, a); })); G.forEach(g => { const o = M.get(g.nh); M.set(g.nh, o ? { ...g, sid: o.sid || g.sid, ...(o.ck !== g.ck ? { ck0: g.ck0 || o.ck } : {}) } : g); }); const L = [...M.values()]; const ok = await maPut(NQ_STU, { list: L, at: Date.now() }); if (!ok) { setMsg("⚠️ تعذّر حفظ القائمة — تحقق من الاتصال"); return; } setG([...nqSetG(L)]); for (const x of ex.filter(y => maArr(y.allow).length)) { const v = { ...x, subjects: nqSubs(x), allowAll: 1 }; delete v.allow; await save(v); } setMsg(`✅ وُحّدت القوائم: ${maAr(L.length)} طالب في القائمة المعتمدة`); }}>🔀 دمج القوائم الآن</button></div>}
          {G.length > 0 && !gOpen ? <div className="nq-card" style={{ border: "2px solid #16a34a", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><b style={{ flex: "1 1 220px", color: "#166534" }}>🪪 طلاب نافس المعتمدون: {maAr(G.length)} طالب <small style={{ fontWeight: 700, color: "#475569" }}>({Object.entries(G.reduce((o, a) => (o[a.ck] = (o[a.ck] || 0) + 1, o), {})).sort((x, y) => x[0].localeCompare(y[0], "en", { numeric: true })).map(([k, n]) => `${nqCls(k)}: ${maAr(n)}`).join(" • ")})</small></b><button className="nq-b nq-ghost" onClick={() => setGOpen(true)}>⚙️ إدارة القائمة</button></div>
            : <div>{G.length > 0 && <div style={{ textAlign: "left", marginBottom: 4 }}><button className="nq-b nq-ghost" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setGOpen(false)}>طيّ ▲</button></div>}<NqStuList list={G} ros={ros} cls={classes.map(c => c.ck)} onSave={async L => { const ok = await maPut(NQ_STU, { list: L, at: Date.now() }); if (!ok) { setMsg("⚠️ تعذّر حفظ القائمة — تحقق من الاتصال"); return; } setG([...nqSetG(L)]); setMsg(L.length ? `✅ حُفظت قائمة ${maAr(L.length)} طالب` : "🗑 حُذفت القائمة"); }} /></div>}
          {(() => { const V = ex.filter(x => !nqIssues(x).none); const O = V.filter(x => x.open !== 0); const R0 = V.filter(nqRestr); const W = [];
            if (!V.length) W.push("لا يوجد اختبار فيه أسئلة مكتملة.");
            else if (!O.length) W.push(`كل الاختبارات مغلقة (${maAr(V.length)}) — لن يرى الطلاب اختباراً جديداً، لكنهم يستطيعون الدخول برقم الهوية لرؤية نتائجهم${R0.length ? "" : " (بعد تفعيل «مقصور على الطلاب المعتمدين»)"}.`);
            O.forEach(x => { const t = nqTcls(x).reduce((a, k) => a + nqPool(x, ros, k).length, 0); if (x.allowAll && !maArr(x.allow).length && !G.length) W.push(`«${x.title}» مقصور على الطلاب المعتمدين لكن القائمة فارغة أو لم تُحمَّل — ارفع القائمة أو أعد تحميل الصفحة.`); else if (!nqRestr(x) && !t) W.push(`«${x.title}» غير مقصور، وفصوله المستهدفة بلا طلاب في كشوف الموقع — فعّل «مقصور على طلاب نافس المعتمدين» من صفحة تعديله.`); else if (!nqRestr(x) && G.length) W.push(`«${x.title}» غير مقصور على القائمة المعتمدة — يدخله الطلاب باختيار الاسم لا برقم الهوية.`); });
            const ok = !W.length;
            return <div className="nq-card" style={{ border: `2px solid ${ok ? "#16a34a" : "#f59e0b"}`, background: ok ? "#f0fdf4" : "#fffbeb" }}>
              <b style={{ color: ok ? "#166534" : "#92400e" }}>🩺 ما يراه الطلاب الآن في رابط الاختبارات</b>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", marginTop: 4, lineHeight: 1.9 }}>متاح الآن: <b>{maAr(O.length)}</b> اختبار • مقصور برقم الهوية: <b>{maAr(R0.filter(x => x.open !== 0).length)}</b> • قائمة الطلاب المعتمدة: <b>{maAr(G.length)}</b> طالب • طريقة الدخول: <b>{V.some(nqRestr) ? "رقم الهوية 🪪" : "اختيار الفصل والاسم"}</b></div>
              {O.map(x => <div key={x.id} style={{ fontSize: 12.5, fontWeight: 700, color: "#334155" }}>• {x.title}: {nqRestr(x) ? "🔒 برقم الهوية" : "👥 باختيار الاسم"} — المستهدفون {maAr(nqTcls(x).reduce((a, k) => a + nqPool(x, ros, k).length, 0))} — اختبر {maAr(cnt[x.id] || 0)}</div>)}
              {W.map((w, i) => <div key={i} style={{ fontSize: 12.5, fontWeight: 900, color: "#b45309", marginTop: 3 }}>⚠️ {w}</div>)}
              {ok && <div style={{ fontSize: 12.5, fontWeight: 900, color: "#166534", marginTop: 3 }}>✅ كل شيء سليم: يكتب الطالب رقم هويته فيرى اختباراته ونتائجه.</div>}
            </div>; })()}
          <NqKeyBox compact />
          {ex.map(x => { const S = nqSubs(x); const tq = S.reduce((a, s) => a + s.questions.length, 0); const tg = S.reduce((a, s) => a + s.questions.reduce((b, q) => b + (+q.grade || 0), 0), 0); const tc = nqTcls(x); const tgt = tc.reduce((a, k) => a + nqPool(x, ros, k).length, 0); return <div key={x.id} className="nq-card" style={{ padding: "14px 16px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}><div style={{ minWidth: 0 }}><b style={{ fontSize: 15.5 }}>{x.title}</b> {x.open === 0 ? <span className="nq-badge" style={{ background: "#f1f5f9", color: "#64748b" }}>🔒 مغلق</span> : <span className="nq-badge" style={{ background: "#dcfce7", color: "#166534" }}>● متاح</span>}<div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginTop: 3 }}>{maAr(S.length)} مواد • {maAr(tq)} سؤال • {maAr(tg)} درجة • {maAr(tc.length)} فصل ({maAr(tgt)} طالب) • <b style={{ color: "#2563eb" }}>اختبر {maAr(cnt[x.id] || 0)}</b></div>{(() => { const I = nqIssues(x); return I.none ? <span className="nq-badge" style={{ background: "#fef2f2", color: "#dc2626", marginTop: 6, display: "inline-block" }}>⚠️ لا توجد أسئلة — لن يظهر للطلاب</span> : I.bad.length ? <span className="nq-badge" style={{ background: "#fffbeb", color: "#d97706", marginTop: 6, display: "inline-block" }}>⚠️ {maAr(I.bad.length)} سؤال غير مكتمل</span> : <span className="nq-badge" style={{ background: "#dcfce7", color: "#166534", marginTop: 6, display: "inline-block" }}>✅ مكتمل</span>; })()}</div><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="nq-b nq-blue" style={{ padding: "7px 14px", fontSize: 13 }} onClick={() => { setEd(x); setScr("ed"); }}>✏️ تعديل</button><button className="nq-b" style={{ background: "#ecfdf5", color: "#047857", border: "2px solid #a7f3d0", padding: "7px 10px", fontSize: 13 }} onClick={() => { setResId(x.id); setScr("res"); }}>📊 التقرير</button><button className="nq-b" style={{ background: "#f8fafc", border: "2px solid #e2e8f0", padding: "7px 10px", fontSize: 13 }} onClick={() => save({ ...x, subjects: nqSubs(x), open: x.open === 0 ? 1 : 0 })}>{x.open === 0 ? "🔓 فتح" : "🔒 إغلاق"}</button><button className="nq-b" style={{ background: "#fef2f2", color: "#ef4444", padding: "7px 10px" }} onClick={() => del(x)}>🗑</button></div></div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginTop: 10, padding: "8px 10px", borderRadius: 12, background: "linear-gradient(90deg,#eef2ff,#f8fafc)", border: "1px dashed #a5b4fc" }}><b style={{ fontSize: 12.5, color: "#3730a3" }}>🎯 رابط مباشر لهذا الاختبار:</b><span dir="ltr" style={{ flex: "1 1 160px", minWidth: 0, fontSize: 12, color: "#475569", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{nqLink(x.id)}</span><button className="nq-b nq-ghost" style={{ padding: "5px 10px", fontSize: 12.5 }} onClick={() => { try { navigator.clipboard.writeText(nqLink(x.id)); setMsg("✅ نُسخ رابط الاختبار"); } catch {} }}>📋 نسخ</button><a className="nq-b" style={{ background: "#25d366", color: "#fff", padding: "6px 10px", fontSize: 12.5, textDecoration: "none" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`🎯 ${x.title}\nادخل برقم هويتك وابدأ الاختبار مباشرة:\n${nqLink(x.id)}`)}`}>💬 واتساب</a><a className="nq-b nq-ghost" style={{ padding: "5px 10px", fontSize: 12.5, textDecoration: "none" }} href={"#nafes-" + x.id} target="_blank" rel="noreferrer">👁 معاينة</a>{x.open === 0 && <small style={{ color: "#b45309", fontWeight: 800 }}>⚠️ افتح الاختبار أولاً</small>}</div></div>; })}
          {!ex.length && <div className="nq-card" style={{ textAlign: "center", color: "#94a3b8", padding: 36 }}>📝 لا توجد اختبارات بعد — أنشئ أول اختبار</div>}
          <div className="nq-card" style={{ border: "2px solid #2563eb" }}><b style={{ color: "#1e3a8a" }}>📝 اختبار جديد</b><div style={{ display: "flex", gap: 8, marginTop: 8 }}><input className="nq-inp" value={nt} onChange={e => setNt(e.target.value)} placeholder="عنوان الاختبار — مثال: اختبار نافس التجريبي الأول" onKeyDown={e => e.key === "Enter" && create()} /><button className="nq-b nq-blue" onClick={create}>إنشاء</button></div><div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginTop: 8 }}><b style={{ fontSize: 13, color: "#1e3a8a" }}>الصف المستهدف:</b>{[["1", "الأول المتوسط"], ["2", "الثاني المتوسط"], ["3", "الثالث المتوسط"], ["all", "جميع الصفوف"]].map(([k, l]) => <button key={k} type="button" className={`nq-tab ${ng === k ? "on" : ""}`} onClick={() => setNg(k)}>{l} <small style={{ opacity: .75 }}>({maAr(classes.filter(c => k === "all" || c.ck.startsWith(k + "-")).length)} فصول)</small></button>)}</div><label className="nq-b" style={{ display: "inline-flex", marginTop: 8, cursor: "pointer", background: "#eef2ff", color: "#1e3a8a", border: "1.5px dashed #6366f1" }}>📥 استيراد اختبارات جاهزة (ملف .json)<input type="file" accept=".json,application/json" hidden onChange={e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; impFile(f); }} /></label><small style={{ color: "#94a3b8", fontWeight: 700 }}>يُنشأ بأربع مواد: علوم، رياضيات، لغة عربية، اجتماعيات (يمكن إضافة مواد) ويستهدف جميع الفصول افتراضياً</small></div>
        </>}
    {msg && <div onClick={() => setMsg("")} style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div></div>;
}


const nqCalc = (ex, ans) => { let total = 0, maxTotal = 0; const subjectScores = {}; nqSubs(ex).forEach(sub => { let score = 0, maxScore = 0; sub.questions.forEach(q => { maxScore += +q.grade || 0; if (ans[q.id] !== undefined && +ans[q.id] === +q.correct) score += +q.grade || 0; }); subjectScores[sub.name] = { score, maxScore }; total += score; maxTotal += maxScore; }); return { subjectScores, total, maxTotal }; };


// تحميل قائمة الطلاب المسموح لهم مع إعادة المحاولة — سبب شائع لعدم دخول بعض الطلاب على شبكات الجوال الضعيفة
const nqGetG = async () => { for (let i = 0; i < 3; i++) { const g = await maGet(NQ_STU); if (g) return g; await new Promise(r => setTimeout(r, 700 * (i + 1))); } return null; };
const nqNmK = n => cvNorm(n).replace(/[^\u0621-\u064A ]/g, "").split(" ").filter(Boolean).slice(0, 3).join(" ");
// 🩺 فحص دخول الطلاب: يشرح لماذا لا يستطيع طالب معيّن الدخول، ويحصر طلاب الكشوف غير المضافين لقائمة الاختبارات
function NqLoginDoctor({ exams, ros, G, onBack }) {
  const [idv, setIdv] = useState(""); const [out, setOut] = useState(null); const [busy, setBusy] = useState(false); const [lv, setLv] = useState("3");
  const EX = maArr(exams).filter(x => !nqIssues(x).none);
  const check = async () => { const n = licNormId(idv); if (n.length !== 10) { setOut({ err: `رقم الهوية المُدخل فيه ${maAr(n.length)} رقماً — يجب أن يكون ١٠ أرقام` }); return; } setBusy(true); const h = await stuHash(n);
    const inG = maArr(G).find(a => a.nh === h); let inR = null; Object.entries(ptObj(ros)).forEach(([k, r]) => { const s0 = maArr(r && r.students).find(y => y && y.nh === h); if (s0 && !inR) inR = { ...s0, ck: k }; });
    const st = inG ? { id: inG.sid, name: inG.name, ck: inG.ck, ck0: inG.ck0, nh: h } : inR ? { id: inR.id, name: inR.name, ck: inR.ck, nh: h } : null;
    const rows = []; if (st) for (const x of EX) { const restr = nqRestr(x); const can = restr ? nqAllow(x).some(a => a.nh === h) : maArr(x.cls).includes(st.ck); let r = await maGet(`${NQ_RES}/${x.id}/${asmK(st.ck + "_" + (st.id || st.name))}`); if (!r && st.ck0) r = await maGet(`${NQ_RES}/${x.id}/${asmK(st.ck0 + "_" + (st.id || st.name))}`);
      const why = x.open === 0 ? "الاختبار مغلق — افتحه من قائمة الاختبارات" : !can ? (restr ? "الطالب غير مُدرج في قائمة الطلاب المسموح لهم" : `فصل الطالب (${nqCls(st.ck)}) غير محدد في فصول الاختبار`) : r && r.res && (x.once !== 0 || restr) ? "أنهى الاختبار — تظهر له نتيجته فقط" : "✅ يظهر له ويستطيع الدخول"; rows.push({ t: x.title, ok: why.startsWith("✅"), why }); }
    setOut({ h, inG, inR, st, rows }); setBusy(false); };
  // حصر جماعي: طلاب الكشوف (المرحلة المختارة) غير الموجودين في قائمة الاختبارات
  const gN = new Set(maArr(G).map(a => nqNmK(a.name))), gH = new Set(maArr(G).map(a => a.nh));
  const miss = Object.entries(ptObj(ros)).filter(([k]) => k.startsWith(lv + "-")).flatMap(([k, r]) => maArr(r && r.students).filter(s => s && s.name && !(s.nh && gH.has(s.nh)) && !gN.has(nqNmK(s.name))).map(s => ({ name: s.name, ck: k, nh: !!s.nh }))).sort((a, b) => a.ck.localeCompare(b.ck, "en", { numeric: true }) || a.name.localeCompare(b.name, "ar"));
  const noId = Object.entries(ptObj(ros)).filter(([k]) => k.startsWith(lv + "-")).reduce((t, [, r]) => t + maArr(r && r.students).filter(s => s && s.name && !s.nh).length, 0);
  const box = { background: "#fff", borderRadius: 16, padding: 16, border: "1px solid #e2e8f0" };
  return <div className="grid gap-3">
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><b style={{ fontSize: 18, color: "#1e3a8a" }}>🩺 فحص دخول الطلاب</b><button className="nq-b nq-ghost" onClick={onBack}>→ رجوع</button></div>
    <div style={box}><b>١) فحص طالب لا يستطيع الدخول</b><div style={{ fontSize: 12.5, color: "#64748b", margin: "4px 0 10px" }}>اكتب رقم هوية الطالب كما يكتبه هو، وسيظهر السبب بالتفصيل.</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><input className="nq-inp" inputMode="numeric" value={idv} onChange={e => setIdv(e.target.value)} onKeyDown={e => e.key === "Enter" && check()} placeholder="رقم هوية الطالب" style={{ flex: "1 1 200px", textAlign: "center", fontWeight: 900, letterSpacing: 2 }} /><button className="nq-b nq-blue" disabled={busy} onClick={check}>{busy ? "⏳" : "🔍 فحص"}</button></div>
      {out && (out.err ? <div style={{ marginTop: 10, color: "#dc2626", fontWeight: 800 }}>⚠️ {out.err}</div> : <div style={{ marginTop: 12, display: "grid", gap: 8, fontSize: 14 }}>
        <div style={{ padding: 10, borderRadius: 10, background: out.inG ? "#f0fdf4" : "#fef2f2" }}>{out.inG ? `✅ مُدرج في قائمة الطلاب المسموح لهم: ${out.inG.name} — ${nqCls(out.inG.ck)}` : "❌ غير مُدرج في «قائمة الطلاب المسموح لهم بالاختبارات» — أضفه من «قائمة الطلاب» في صفحة الاختبارات (إضافة طالب واحد برقم هويته)"}</div>
        <div style={{ padding: 10, borderRadius: 10, background: out.inR ? "#f0fdf4" : "#fff7ed" }}>{out.inR ? `✅ موجود في كشوف المدرسة برقم هويته: ${out.inR.name} — ${nqCls(out.inR.ck)}` : "⚠️ لا يوجد في كشوف المدرسة طالب بهذا الرقم (قد يكون الرقم مسجّلاً خطأً في الكشف أو غير مُدخل)"}</div>
        {!out.st ? <div style={{ padding: 10, borderRadius: 10, background: "#fef2f2", fontWeight: 800 }}>⛔ لذلك تظهر للطالب رسالة «رقم الهوية غير مسجّل». تأكد من الرقم مع الطالب ثم أضفه للقائمة.</div>
          : out.rows.map((r, i) => <div key={i} style={{ padding: 10, borderRadius: 10, background: r.ok ? "#f0fdf4" : "#fffbeb", display: "grid", gap: 2 }}><b>{r.t}</b><span style={{ color: r.ok ? "#166534" : "#92400e", fontWeight: 700 }}>{r.why}</span></div>)}
      </div>)}
    </div>
    <div style={box}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}><b>٢) طلاب في كشوف المدرسة غير مُضافين لقائمة الاختبارات</b><div style={{ display: "flex", gap: 4 }}>{["1", "2", "3"].map(l => <button key={l} className={`nq-tab ${lv === l ? "on" : ""}`} onClick={() => setLv(l)}>{["", "الأول", "الثاني", "الثالث"][l]}</button>)}</div></div>
      <div style={{ fontSize: 12.5, color: "#64748b", margin: "6px 0 10px", lineHeight: 1.8 }}>المقارنة بالاسم (الثلاثي الأول) وبرقم الهوية المشفّر. هؤلاء لن يروا الاختبارات المخصصة لقائمة الطلاب حتى تضيفهم.{noId > 0 && <> • {maAr(noId)} طالباً في كشوف هذه المرحلة بلا رقم هوية مسجّل.</>}</div>
      {!maArr(G).length ? <div style={{ color: "#b45309", fontWeight: 800 }}>قائمة الطلاب المسموح لهم فارغة — كل الاختبارات المفتوحة بالفصل تعمل باختيار الفصل والاسم.</div> : !miss.length ? <div style={{ color: "#166534", fontWeight: 800 }}>✅ جميع طلاب الكشوف مُضافون</div> : <div style={{ display: "grid", gap: 4, maxHeight: 420, overflow: "auto" }}><div style={{ fontWeight: 900, color: "#b91c1c" }}>{maAr(miss.length)} طالباً غير مُضافين:</div>{miss.map((m, i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", background: i % 2 ? "#fff" : "#f8fafc", borderRadius: 8, fontSize: 13.5 }}><span>{m.name}</span><span style={{ color: "#64748b" }}>{nqCls(m.ck)}</span></div>)}</div>}
    </div>
  </div>;
}

function NafesPublic({ onBack }) {
  // 🎯 رابط مباشر لاختبار واحد: #nafes-<معرّف الاختبار> — يدخل الطالب رقم هويته فيبدأ الاختبار فوراً دون قائمة الاختبارات
  const [tgt] = useState(() => { try { const m = window.location.hash.match(/^#nafes-([\w-]+)/); return m ? m[1] : null; } catch { return null; } });
  const [ex, setEx] = useState(null); const [ros, setRos] = useState({}); const [scr, setScr] = useState("home"); const [ck, setCk] = useState(""); const [q, setQ] = useState(""); const [stu, setStu] = useState(null); const [done, setDone] = useState({});
  const [exId, setExId] = useState(null); const [ans, setAns] = useState({}); const [rec, setRec] = useState(null); const [busy, setBusy] = useState(false); const [idv, setIdv] = useState(""); const [idErr, setIdErr] = useState(""); const [pickMode, setPickMode] = useState(false); const [exA, setExA] = useState([]);
  useEffect(() => { (async () => { const [e, r, g] = await Promise.all([maGet(NQ_EX), maGet(MA_ROSTER), nqGetG()]); nqSetG(g); const all = ptVals(e).filter(x => !nqIssues(x).none).sort((a, b) => (b.at || 0) - (a.at || 0)); setExA(all); setEx(all.filter(x => x.open !== 0)); setRos(ptObj(r)); })(); }, []);
  const exam = (exA.length ? exA : ex || []).find(x => x.id === exId);
  const tEx = tgt ? (exA.length ? exA : ex || []).find(x => x.id === tgt) : null; const tOk = !!(tEx && tEx.open !== 0); const tMiss = !!(tgt && ex !== null && !tOk);
  const idMode = tOk ? nqRestr(tEx) : !!(ex && (exA.length ? exA : ex).some(nqRestr)); const clsEx = tOk ? (nqRestr(tEx) ? [] : [tEx]) : ex ? ex.filter(x => !nqRestr(x)) : [];
  const cls = [...new Set(clsEx.flatMap(x => maArr(x.cls)))].filter(k => maArr(ros[k] && ros[k].students).length).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const exFor = (st, L) => (L || ex || []).filter(x => nqRestr(x) ? !!(st.v && st.nh && nqAllow(x).some(a => a.nh === st.nh)) : maArr(x.cls).includes(st.ck));
  const stuL = ck ? maArr(ros[ck] && ros[ck].students).filter(s => s && s.name).sort((a, b) => a.name.localeCompare(b.name, "ar")) : [];
  const myEx = ex && stu ? exFor(stu) : [];
  const enter = async st => { setStu(st); setBusy(true); if (!NQ_G.length && (exA.length ? exA : ex || []).some(x => x.allowAll)) nqSetG(await nqGetG()); const o = {}; await Promise.all(exFor(st, exA.length ? exA : ex).map(async x => { let r = await maGet(`${NQ_RES}/${x.id}/${asmK(st.ck + "_" + (st.id || st.name))}`); if (!r && st.ck0) r = await maGet(`${NQ_RES}/${x.id}/${asmK(st.ck0 + "_" + (st.id || st.name))}`); if (r) o[x.id] = r; })); setDone(o); setBusy(false);
    if (tOk) { const can = exFor(st, [tEx]).length > 0; const r = o[tEx.id]; if (can) { window.scrollTo(0, 0); if (r && (tEx.once !== 0 || nqRestr(tEx))) { setRec(r); setExId(tEx.id); setScr("res"); return; } setExId(tEx.id); setAns({}); setScr("quiz"); return; } }
    setScr("exams"); };
  const pickStu = s => enter({ id: s.id, name: s.name, ck });
  const loginId = async () => { setIdErr(""); const n = licNormId(idv); if (n.length !== 10) { setIdErr("رقم الهوية يتكوّن من ١٠ أرقام"); return; } setBusy(true); const h = await stuHash(n); let st = null;
    if (!NQ_G.length && (exA.length ? exA : ex || []).some(x => x.allowAll)) nqSetG(await nqGetG());
    for (const x of (exA.length ? exA : ex || [])) { const a = nqAllow(x).find(y => y.nh === h); if (a) { st = { id: a.sid, name: a.name, ck: a.ck, ck0: a.ck0, nh: h, n4: a.n4, v: 1 }; break; } }
    if (!st) for (const [k, r] of Object.entries(ros)) { const s0 = maArr(r && r.students).find(y => y && y.nh === h); if (s0) { st = { id: s0.id, name: s0.name, ck: k, nh: h, n4: s0.n4, v: 1 }; break; } }
    setBusy(false); if (!st) { setIdErr(!NQ_G.length && (exA.length ? exA : ex || []).some(x => x.allowAll) ? "تعذّر تحميل قائمة الطلاب من الخادم — أعد المحاولة بعد قليل أو أبلغ معلمك" : "رقم الهوية غير مسجّل في اختبارات المدرسة — تأكد من الرقم أو راجع معلمك"); return; } setIdv(""); enter(st); };
  const submit = async (tm, aIn) => { const A = aIn || ans; const key = `${NQ_RES}/${exam.id}/${asmK(stu.ck + "_" + (stu.id || stu.name))}`; if (exam.once !== 0 || nqRestr(exam)) { setBusy(true); const prev = (await maGet(key)) || (stu.ck0 ? await maGet(`${NQ_RES}/${exam.id}/${asmK(stu.ck0 + "_" + (stu.id || stu.name))}`) : null); setBusy(false); if (prev && prev.res) { alert("✋ سبق أن أنهيت هذا الاختبار — لا يمكن إعادته. هذه نتيجتك المسجّلة."); setDone(d => ({ ...d, [exam.id]: prev })); setRec(prev); setScr("res"); return true; } } const res = nqCalc(exam, A); const r = { name: stu.name, ck: stu.ck, sid: stu.id || "", ...(stu.n4 ? { n4: stu.n4 } : {}), ts: Date.now(), res, ans: A, ...(tm ? { tm } : {}) }; setBusy(true); const ok = await maPut(`${NQ_RES}/${exam.id}/${asmK(stu.ck + "_" + (stu.id || stu.name))}`, r); setBusy(false); if (!ok) { alert("⚠️ تعذّر حفظ النتيجة — تحقق من الاتصال وأعد المحاولة"); return false; } setDone(d => ({ ...d, [exam.id]: r })); setRec(r); setScr("res"); window.scrollTo(0, 0); return true; };
  const home = () => { setScr("home"); setStu(null); setCk(""); setExId(null); setAns({}); setRec(null); setIdErr(""); };
  return <div className="nq" style={{ minHeight: "100vh", background: "#f0f4f8" }}><style>{NQ_CSS}</style>
    <div style={{ background: "linear-gradient(135deg,#1e3a8a,#1d4ed8)", padding: "0 16px", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 12px rgba(0,0,0,.25)", position: "sticky", top: 0, zIndex: 50 }}>
      <div onClick={() => scr !== "quiz" && home()} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}><img src={SCHOOL_LOGO} alt="" style={{ width: 40, height: 40, borderRadius: "50%", background: "#fff", padding: 2 }} /><span style={{ color: "#fff", fontWeight: 900, fontSize: 15 }}>{NQ_SCHOOL}</span></div>
      {onBack && scr === "home" && <button className="nq-b" style={{ background: "rgba(255,255,255,.15)", color: "#fff", border: "1px solid rgba(255,255,255,.35)", padding: "7px 14px", fontSize: 13 }} onClick={onBack}>🏠 الموقع</button>}
    </div>
    <div style={{ maxWidth: 720, margin: "0 auto", padding: scr === "home" ? 0 : "24px 14px" }}>
      {scr === "home" && (tgt && ex === null) && <div style={{ padding: 60, textAlign: "center", color: "#64748b", fontWeight: 800 }}>⏳ جارٍ تحميل الاختبار…</div>}
      {scr === "home" && tMiss && <div style={{ padding: "40px 16px" }}><div className="nq-card" style={{ textAlign: "center", padding: 30, lineHeight: 2 }}><div style={{ fontSize: 46 }}>{tEx ? "🔒" : "🔍"}</div><b style={{ fontSize: 18, color: "#1e3a8a" }}>{tEx ? `«${tEx.title}» مغلق حالياً` : "رابط الاختبار غير صحيح أو حُذف الاختبار"}</b><div style={{ color: "#64748b", fontWeight: 700 }}>{tEx ? "سيفتحه معلمك قريباً — أعد فتح الرابط لاحقاً" : "تأكد من الرابط مع معلمك"}</div></div></div>}
      {scr === "home" && tOk && (() => { const S = nqSubs(tEx), tq = S.reduce((a, s) => a + s.questions.length, 0); return <div style={{ padding: "22px 14px" }} className="grid gap-3">
        <div style={{ borderRadius: 22, padding: "22px 18px", color: "#fff", textAlign: "center", background: "radial-gradient(80% 120% at 100% 0%,#3b82f6,#1e3a8a 60%,#172554)", boxShadow: "0 20px 40px -24px #1e3a8a" }}><div style={{ fontSize: 44 }}>🎯</div><div style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.6 }}>{tEx.title}</div>
          <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap", marginTop: 10 }}>{[`📚 ${S.map(s => s.name).join(" • ")}`, `❓ ${maAr(tq)} سؤال`, ...(+tEx.tMin ? [`⏱️ ${maAr(+tEx.tMin)} دقيقة`] : [])].map(t => <span key={t} style={{ background: "#ffffff1f", border: "1px solid #ffffff33", borderRadius: 99, padding: "4px 12px", fontSize: 12.5, fontWeight: 800 }}>{t}</span>)}</div></div>
        <div className="nq-card" style={{ padding: 22 }}><p style={{ textAlign: "center", fontWeight: 900, fontSize: 16, color: "#1e3a8a", margin: "0 0 12px" }}>{idMode ? "🪪 أدخل رقم هويتك ليبدأ الاختبار مباشرة" : "اختر فصلك ثم اسمك ليبدأ الاختبار"}</p>
          {idMode ? <div style={{ display: "grid", gap: 10, maxWidth: 380, margin: "0 auto" }}><input className="nq-inp" type="password" inputMode="numeric" autoComplete="off" maxLength={14} value={idv} onChange={e => { setIdv(e.target.value); setIdErr(""); }} onKeyDown={e => e.key === "Enter" && !busy && loginId()} placeholder="رقم الهوية / الإقامة (١٠ أرقام)" style={{ textAlign: "center", fontSize: 18, letterSpacing: 2, fontWeight: 900 }} autoFocus /><button className="nq-b nq-blue" style={{ fontSize: 16 }} disabled={busy} onClick={loginId}>{busy ? "⏳ جاري التحقق…" : "🚀 ابدأ الاختبار"}</button>{idErr && <div style={{ color: "#dc2626", fontWeight: 800, fontSize: 13, textAlign: "center", background: "#fef2f2", borderRadius: 10, padding: "8px 10px" }}>⚠️ {idErr}</div>}<small style={{ color: "#94a3b8", fontWeight: 700, textAlign: "center" }}>🔒 لا يُحفظ رقم هويتك على هذا الجهاز</small></div>
            : <><div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", marginBottom: 12 }}>{cls.map(k => <button key={k} className={`nq-tab ${ck === k ? "on" : ""}`} style={{ fontSize: 14 }} onClick={() => { setCk(k); setQ(""); }}>{nqCls(k)}</button>)}</div>{ck && <><input className="nq-inp" value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث عن اسمك…" style={{ marginBottom: 8 }} /><div className="grid gap-2" style={{ maxHeight: 360, overflow: "auto" }}>{stuL.filter(s => !q || cvNorm(s.name).includes(cvNorm(q))).map(s => <button key={s.id || s.name} className="nq-stu" disabled={busy} onClick={() => pickStu(s)}><span style={{ fontWeight: 800 }}>{s.name}</span><span style={{ color: "#2563eb" }}>←</span></button>)}</div></>}</>}
        </div></div>; })()}
      {scr === "home" && !tgt && <div>
        <div style={{ background: "#1e293b", padding: "10px 24px", textAlign: "center" }}><p style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 700, letterSpacing: 1, margin: 0 }}>✦ نحو تعليم يُلهم ومستقبل يُبهر ✦</p></div>
        <div style={{ background: "linear-gradient(135deg,#d97706,#f59e0b,#fbbf24)", padding: "30px 24px", textAlign: "center" }}><p style={{ fontSize: 21, fontWeight: 900, color: "#1e293b", lineHeight: 1.8, margin: 0 }}>"العلم نور يضيء العقول، والأخلاق تاج يزين الرجال<br />– فكن طالباً يجمعهما معاً"</p><p style={{ fontSize: 13, color: "#78350f", fontWeight: 800, marginTop: 8 }}>– شعار مدرستنا</p></div>
        <div style={{ padding: "26px 14px", background: "#f8fafc" }} className="grid gap-3">
          <div style={{ textAlign: "center", fontSize: 20, fontWeight: 900, color: "#1e3a8a" }}>هويتنا التعليمية</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 12 }}>
            {[["🔭", "رؤيتنا", "#1e3a8a", "#e0e7ff", "أن نكون مدرسةً رائدةً في تكوين جيل متميز علمياً وأخلاقياً، قادر على مواكبة متطلبات العصر والإسهام في بناء وطنه بثقة واقتدار."], ["📣", "رسالتنا", "#92400e", "#fef3c7", "تقديم بيئة تعليمية آمنة ومحفزة تنمّي عقول الطلاب ومهاراتهم وقيمهم، من خلال كادر تعليمي متخصص وشراكة فاعلة مع الأسرة والمجتمع."]].map(([ic, t, c, b, d]) => <div key={t} style={{ background: "#fff", borderRadius: 16, padding: "22px 18px", border: `2px solid ${c}`, textAlign: "center" }}><div style={{ width: 58, height: 58, borderRadius: "50%", background: b, display: "grid", placeItems: "center", margin: "0 auto 12px", fontSize: 27 }}>{ic}</div><b style={{ fontSize: 18, color: c }}>{t}</b><p style={{ fontSize: 14, color: "#475569", lineHeight: 1.9, marginTop: 8 }}>{d}</p></div>)}
          </div>
          <div style={{ background: "#fff", borderRadius: 16, padding: "20px 16px", border: "2px solid #16a34a" }}><p style={{ fontWeight: 900, fontSize: 18, color: "#166534", textAlign: "center", marginBottom: 12 }}>🏆 أهدافنا</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10 }}>{[["📈", "رفع التحصيل الدراسي لجميع الطلاب"], ["🎯", "التميز في اختبارات نافس والمركزية"], ["💡", "تنمية مهارات التفكير الناقد والإبداعي"], ["🤝", "تعزيز الشراكة بين المدرسة والأسرة"]].map(([i, t]) => <div key={t} style={{ background: "#f0fdf4", borderRadius: 12, padding: 12, textAlign: "center" }}><span style={{ fontSize: 22 }}>{i}</span><p style={{ fontSize: 12.5, color: "#166534", fontWeight: 800, marginTop: 6, lineHeight: 1.6 }}>{t}</p></div>)}
              <div style={{ gridColumn: "1/-1", background: "linear-gradient(135deg,#1e3a8a,#2563eb)", borderRadius: 12, padding: "14px 18px", textAlign: "center", color: "#fff", fontWeight: 900, fontSize: 15.5 }}>🌟 تدريب على اختبارات نافس الوطنية والاختبارات المركزية 🌟</div></div></div>
          <div style={{ background: "#fff", borderRadius: 16, padding: 22, boxShadow: "0 4px 20px rgba(0,0,0,.08)" }}>
            <div style={{ textAlign: "center", marginBottom: 14 }}><span style={{ fontSize: 42 }}>🎓</span><p style={{ fontWeight: 900, fontSize: 16, color: "#1e3a8a", margin: "6px 0 2px" }}>{idMode && !pickMode ? "أدخل رقم هويتك للبدء" : "اختر فصلك ثم اسمك للبدء"}</p><p style={{ fontSize: 12, color: "#94a3b8", margin: 0 }}>للتدريب على اختبارات نافس والاختبارات المركزية ١٤٤٨هـ</p></div>
            {ex === null ? <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳</div> : idMode && !pickMode ? <div style={{ display: "grid", gap: 10, maxWidth: 380, margin: "0 auto" }}>
              <input className="nq-inp" type="password" inputMode="numeric" autoComplete="off" maxLength={14} value={idv} onChange={e => { setIdv(e.target.value); setIdErr(""); }} onKeyDown={e => e.key === "Enter" && !busy && loginId()} placeholder="رقم الهوية / الإقامة (١٠ أرقام)" style={{ textAlign: "center", fontSize: 18, letterSpacing: 2, fontWeight: 900 }} />
              <button className="nq-b nq-blue" style={{ fontSize: 16 }} disabled={busy} onClick={loginId}>{busy ? "⏳ جاري التحقق…" : "🔓 دخول"}</button>
              {idErr && <div style={{ color: "#dc2626", fontWeight: 800, fontSize: 13, textAlign: "center", background: "#fef2f2", borderRadius: 10, padding: "8px 10px" }}>⚠️ {idErr}</div>}
              <small style={{ color: "#94a3b8", fontWeight: 700, textAlign: "center" }}>🔒 لا يُحفظ رقم هويتك على هذا الجهاز</small>
              {cls.length > 0 && <button className="nq-b nq-ghost" style={{ fontSize: 12.5 }} onClick={() => setPickMode(true)}>اختبارات أخرى: الدخول باختيار الفصل والاسم</button>}
            </div> : !cls.length ? <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800, padding: 16 }}>📭 لا توجد اختبارات متاحة حالياً</div> : <>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", marginBottom: 12 }}>{cls.map(k => <button key={k} className={`nq-tab ${ck === k ? "on" : ""}`} style={{ fontSize: 14 }} onClick={() => { setCk(k); setQ(""); }}>{nqCls(k)}</button>)}</div>
              {idMode && <div style={{ textAlign: "center", marginBottom: 8 }}><button className="nq-b nq-ghost" style={{ fontSize: 12.5 }} onClick={() => { setPickMode(false); setCk(""); }}>🪪 الدخول برقم الهوية</button></div>}
              {ck && <><input className="nq-inp" value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث عن اسمك…" style={{ marginBottom: 8 }} /><div className="grid gap-2" style={{ maxHeight: 360, overflow: "auto" }}>{stuL.filter(s => !q || cvNorm(s.name).includes(cvNorm(q))).map((s, i) => <button key={s.id || s.name} className="nq-stu" disabled={busy} onClick={() => pickStu(s)}><span style={{ color: "#94a3b8", fontSize: 12, minWidth: 22 }}>{maAr(i + 1)}</span>{s.name}<span style={{ marginRight: "auto", color: "#2563eb" }}>←</span></button>)}</div></>}
            </>}
          </div>
        </div>
      </div>}
      {scr === "exams" && stu && <div className="grid gap-3">
        <button className="nq-b nq-ghost" style={{ justifySelf: "start" }} onClick={home}>→ رجوع</button>
        <div className="nq-card" style={{ background: "linear-gradient(135deg,#eff6ff,#dbeafe)", display: "flex", alignItems: "center", gap: 14 }}><span style={{ fontSize: 40 }}>👋</span><div><b style={{ fontSize: 18, color: "#1e3a8a" }}>أهلاً {stu.name}</b><div style={{ fontSize: 13, color: "#3b82f6", fontWeight: 700 }}>الفصل {nqCls(stu.ck)}{stu.n4 ? " • هوية ***" + stu.n4 : ""}</div></div></div>
        <b style={{ fontSize: 17 }}>اختر الاختبار</b>
        {myEx.map((x, i) => { const S = nqSubs(x); const tq = S.reduce((a, s) => a + s.questions.length, 0); const tg = S.reduce((a, s) => a + s.questions.reduce((b, q) => b + (+q.grade || 0), 0), 0); const r = done[x.id]; const locked = r && (x.once !== 0 || nqRestr(x)); return <div key={x.id} className="nq-card" style={{ cursor: locked ? "default" : "pointer", background: ["#eff6ff", "#f0fdf4", "#fdf4ff", "#fff7ed"][i % 4], border: "2px solid transparent" }} onClick={() => { if (locked) { setRec(r); setExId(x.id); setScr("res"); return; } if (!tq) return; setExId(x.id); setAns({}); setScr("quiz"); window.scrollTo(0, 0); }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 50, height: 50, borderRadius: 13, background: "#fff", display: "grid", placeItems: "center", fontSize: 24 }}>{["📝", "✏️", "📖", "🔬", "🧮"][i % 5]}</div><div style={{ flex: 1 }}><b style={{ fontSize: 16 }}>{x.title}</b><div style={{ fontSize: 12, color: "#64748b" }}>{maAr(tq)} سؤال • {maAr(tg)} درجة</div></div>{r ? <span className="nq-badge" style={{ background: nqGrade(nqPct(r)).bg, color: nqGrade(nqPct(r)).color }}>✓ {maAr(nqPct(r))}٪ {locked ? "— عرض النتيجة" : "— إعادة"}</span> : <span style={{ fontSize: 22, color: "#2563eb" }}>←</span>}</div></div>; })}
        {!myEx.length && <div className="nq-card" style={{ textAlign: "center", color: "#64748b", padding: 30, lineHeight: 1.9 }}>📭 لا توجد اختبارات متاحة لك حالياً{stu.v && (ex || []).some(x => x.allowAll && maArr(x.cls).includes(stu.ck)) && !NQ_G.some(a => a.nh === stu.nh) ? <div style={{ marginTop: 8, color: "#b45309", fontWeight: 800, fontSize: 13.5 }}>⚠️ اسمك موجود في كشوف المدرسة لكنه غير مُضاف بعد إلى «قائمة الطلاب المسموح لهم بالاختبارات» — أبلغ معلمك أو وكيل المدرسة ليضيفك، ثم ادخل مرة أخرى.</div> : <div style={{ fontSize: 12.5 }}>إن كان لديك اختبار الآن فأعد المحاولة بعد قليل أو راجع معلمك.</div>}<div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6 }}>{stu.name} — {nqCls(stu.ck)}</div></div>}
        {(() => { const P = exFor(stu, exA).filter(x => done[x.id] && !myEx.some(y => y.id === x.id)); return P.length > 0 && <><b style={{ fontSize: 17, marginTop: 6 }}>📊 نتائجي في الاختبارات السابقة</b>{P.map(x => { const r = done[x.id]; const g = nqGrade(nqPct(r)); return <div key={x.id} className="nq-card" style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }} onClick={() => { setRec(r); setExId(x.id); setScr("res"); window.scrollTo(0, 0); }}><span style={{ fontSize: 24 }}>📁</span><div style={{ flex: 1 }}><b>{x.title}</b><div style={{ fontSize: 12, color: "#64748b" }}>{r.ts ? new Date(r.ts).toLocaleDateString("ar-SA") : ""} • {maAr(r.res.total)} من {maAr(r.res.maxTotal)}</div></div><span className="nq-badge" style={{ background: g.bg, color: g.color }}>{maAr(nqPct(r))}٪ — عرض</span></div>; })}</>; })()}
      </div>}
      {scr === "quiz" && exam && <NqQuiz key={exam.id} exam={exam} answers={ans} setAnswers={setAns} onSubmit={submit} skey={stu ? stu.ck + "_" + (stu.id || stu.name) : ""} onBack={() => tOk ? home() : setScr("exams")} />}
      {scr === "res" && rec && <NqResult rec={rec} exam={exam} onBack={() => tOk ? home() : setScr("exams")} />}
    </div>
  </div>;
}


function NbPinSet({ by = "الإدارة" }) {
  const [cur, setCur] = useState(undefined); const [a, setA] = useState(""); const [b, setB] = useState(""); const [msg, setMsg] = useState(""); const [open, setOpen] = useState(false);
  useEffect(() => { nbPinGet().then(setCur); }, []);
  const save = async () => { const x = nbToEn(a), y = nbToEn(b); if (x.length < 4) return setMsg("❌ الرقم السري ٤ أرقام على الأقل"); if (x !== y) return setMsg("❌ الرقمان غير متطابقين");
    const r = { h: await nbPinHash(x), at: new Date().toISOString(), by }; const ok = await maPut(NB_PIN, r); if (ok === false) return setMsg("❌ تعذّر الحفظ"); setCur(r); setA(""); setB(""); setOpen(false); setMsg("✅ تم تغيير الرقم السري — أبلغ المعلمين بالرقم الجديد"); };
  const offPin = async () => { if (!window.confirm("إلغاء الرقم السري؟\n\nسيدخل المعلمون إلى «مراجع نافس» مباشرة دون رقم. يمكنك تفعيله لاحقاً برقم جديد.")) return; const r = { off: 1, at: new Date().toISOString(), by }; const ok = await maPut(NB_PIN, r); if (ok === false) return setMsg("❌ تعذّر الحفظ"); setCur(r); setOpen(false); setMsg("🔓 أُلغي الرقم السري — الدخول مفتوح للمعلمين"); };
  return <div className="ma-card" style={{ padding: 14, margin: "0 0 12px", display: "grid", gap: 8, border: "1.5px solid #c7d2fe", background: "#f8faff" }}>
    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b>🔐 الرقم السري لدخول المعلمين إلى مراجع نافس</b>
      <span style={{ fontSize: 12, fontWeight: 800, color: cur ? "#15803d" : "#b45309" }}>{cur === undefined ? "…" : cur && cur.off ? "🔓 مُلغى — المعلمون يدخلون دون رقم سري" : cur ? `🔒 مفعّل • آخر تغيير ${new Date(cur.at).toLocaleDateString("ar-SA")}${cur.by ? " – " + cur.by : ""}` : `الافتراضي (${maAr(NB_PIN0)}) — يُنصح بتغييره`}</span>
      <button className="ma-btn" style={{ marginRight: "auto" }} onClick={() => { setOpen(!open); setMsg(""); }}>{open ? "إغلاق" : cur && cur.off ? "🔒 تفعيل الرقم السري" : "✏️ تغيير الرقم السري"}</button>
      {!(cur && cur.off) && <button className="ma-btn" style={{ color: "#b91c1c" }} onClick={offPin}>🔓 إلغاء الرقم السري</button>}</div>
    {open && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <input className="ma-inp" type="password" inputMode="numeric" placeholder="الرقم الجديد" value={a} onChange={e => setA(e.target.value)} style={{ width: 150 }} />
      <input className="ma-inp" type="password" inputMode="numeric" placeholder="تأكيد الرقم" value={b} onChange={e => setB(e.target.value)} style={{ width: 150 }} onKeyDown={e => e.key === "Enter" && save()} />
      <button className="ma-btn pri" onClick={save}>💾 حفظ</button></div>}
    {msg && <div style={{ fontSize: 12.5, fontWeight: 800 }}>{msg}</div>}
    <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700 }}>يُطلب من المعلم عند فتح «مراجع نافس» من حسابه، ويبقى مفتوحاً حتى يغلق المتصفح. دخول الطلاب والإدارة لا يتأثر.</div>
  </div>;
}


function NqFb({ html, onChange }) {
  const r = useRef(null), rg = useRef(null), fr = useRef(null);
  useEffect(() => { if (r.current) r.current.innerHTML = html || ""; }, []);
  const keep = () => { const s = window.getSelection(); if (s && s.rangeCount && r.current && r.current.contains(s.anchorNode)) rg.current = s.getRangeAt(0).cloneRange(); };
  const back = () => { if (!r.current) return; r.current.focus(); const s = window.getSelection(); if (rg.current && s) { s.removeAllRanges(); s.addRange(rg.current); } else if (s) { const g = document.createRange(); g.selectNodeContents(r.current); g.collapse(false); s.removeAllRanges(); s.addRange(g); } };
  const ex = (c, v) => { back(); document.execCommand(c, false, v); keep(); onChange(r.current.innerHTML); };
  const addImg = async f => { if (!f) return; const d = await nqCompress(f, 700); if (d) ex("insertHTML", `<img src="${d}" style="max-width:100%;border-radius:8px;margin:4px 0"/>`); };
  const B = { minWidth: 30, height: 30, border: "1px solid #e2e8f0", borderRadius: 7, background: "#fff", cursor: "pointer", fontWeight: 800, fontSize: 13, padding: "0 6px" };
  return <div style={{ marginTop: 12, borderTop: "2px dashed #e2e8f0", paddingTop: 10 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}><b style={{ fontSize: 13.5, color: "#7c3aed" }}>💡 شرح المعلم (تغذية راجعة)</b><small style={{ color: "#94a3b8", fontWeight: 700 }}>اختياري — يظهر للطالب بعد إنهاء الاختبار</small></div>
    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 6, padding: "6px 8px", background: "#f8fafc", borderRadius: 8, border: "1px solid #e2e8f0" }}>
      {[["B", "bold"], ["I", "italic"], ["U", "underline"]].map(([l, c]) => <button key={c} type="button" style={{ ...B, fontStyle: c === "italic" ? "italic" : "normal", textDecoration: c === "underline" ? "underline" : "none" }} onMouseDown={e => { e.preventDefault(); ex(c); }}>{l}</button>)}
      {["#dc2626", "#2563eb", "#166534", "#d97706", "#7c3aed", "#000000"].map(c => <button key={c} type="button" title="لون" onMouseDown={e => { e.preventDefault(); ex("foreColor", c); }} style={{ width: 24, height: 24, borderRadius: "50%", background: c, border: "2px solid #fff", boxShadow: "0 0 0 1px #cbd5e1", cursor: "pointer", alignSelf: "center" }} />)}
      <button type="button" style={B} title="قائمة" onMouseDown={e => { e.preventDefault(); ex("insertUnorderedList"); }}>•</button>
      <button type="button" style={B} title="إضافة صورة" onMouseDown={e => { e.preventDefault(); keep(); fr.current && fr.current.click(); }}>🖼</button>
      <input ref={fr} type="file" accept="image/*" hidden onChange={e => { addImg(e.target.files[0]); e.target.value = ""; }} />
    </div>
    <div ref={r} contentEditable suppressContentEditableWarning dir="rtl" className="nq-inp" style={{ minHeight: 56, lineHeight: 1.8, textAlign: "right", background: "#faf5ff", borderColor: "#ddd6fe", outline: "none" }}
      onInput={e => { keep(); onChange(e.currentTarget.innerHTML); }} onKeyUp={keep} onMouseUp={keep} onBlur={e => onChange(e.currentTarget.innerHTML)}
      onPaste={e => { const it = Array.from(e.clipboardData.items || []).find(i => i.type.startsWith("image/")); if (it) { e.preventDefault(); addImg(it.getAsFile()); } }} />
  </div>;
}

function NqEditor({ exam, onSave, onBack, classes, ros }) {
  const [E, setE] = useState(() => ({ ...exam, subjects: nqSubs(exam).length ? nqSubs(exam) : NQ_SUBJ.map(n => ({ name: n, questions: [] })), cls: maArr(exam.cls) }));
  const [si, setSi] = useState(0); const [dirty, setDirty] = useState(false); const [ai, setAi] = useState(null); const [imp, setImp] = useState(false); const fileRefs = useRef({});
  const upd = fn => { setE(p => fn(JSON.parse(JSON.stringify(p)))); setDirty(true); };
  useEffect(() => { if (!dirty) return; const t = setTimeout(() => { onSave(E); setDirty(false); }, 900); return () => clearTimeout(t); }, [E, dirty]);
  const cur = E.subjects[si] || E.subjects[0];
  const addQ = () => upd(p => { p.subjects[si].questions.push({ id: nqUid(), text: "", image: null, options: ["", "", "", ""], correct: 0, grade: 2 }); return p; });
  const setQ = (qid, f, v) => upd(p => { const q = p.subjects[si].questions.find(x => x.id === qid); q[f] = v; return p; });
  const [pm, setPm] = useState(""); const flash = m => { setPm(m); setTimeout(() => setPm(""), 3500); };
  const pasteImg = async qid => { const b = await nqClipImg(); if (b) img(qid, b); else flash("لم يُعثر على صورة في الحافظة — انسخ الصورة أولاً، أو اضغط في المربع ثم الصق (Ctrl+V)"); };
  const iss = nqIssues(E);
  const img = (qid, file) => { const r = new FileReader(); r.onload = ev => { const im = new Image(); im.onload = () => { const s = Math.min(1, 900 / im.width); const c = document.createElement("canvas"); c.width = im.width * s; c.height = im.height * s; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); setQ(qid, "image", c.toDataURL("image/jpeg", .82)); }; im.src = ev.target.result; }; r.readAsDataURL(file); };
  const tot = k => maArr(ros[k] && ros[k].students).length;
  const genAI = async () => {
    setAi({ ...ai, busy: true, err: "" });
    try {
      const txt = await nqAI(`أنت معلم سعودي خبير في إعداد أسئلة اختبارات نافس الوطنية للمرحلة المتوسطة. أنشئ ${ai.n} سؤالاً اختيار من متعدد في مادة «${cur.name}»${ai.grade ? " للصف " + ai.grade : ""}${ai.topic ? " حول: " + ai.topic : ""}، بمستوى ${ai.lv}، تقيس الفهم والتطبيق والاستدلال بأسلوب نافس.
أعد JSON فقط بدون أي نص آخر بهذا الشكل:
[{"text":"نص السؤال","options":["أ","ب","ج","د"],"correct":0,"explain":"شرح مختصر لسبب صحة الإجابة"}]
حيث correct رقم الخيار الصحيح من 0 إلى 3، ونوّع موضع الإجابة الصحيحة، وexplain شرح مختصر للطالب في سطر أو سطرين.`);
      const m = txt.match(/\[[\s\S]*\]/); const arr = JSON.parse(m ? m[0] : txt);
      const qs = arr.filter(x => x && x.text && Array.isArray(x.options)).map(x => ({ id: nqUid(), text: String(x.text), image: null, options: [0, 1, 2, 3].map(i => String(x.options[i] || "")), correct: Math.max(0, Math.min(3, +x.correct || 0)), grade: +ai.g || 2, feedback: x.explain ? String(x.explain).replace(/[<>&]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c])) : "" }));
      if (!qs.length) throw new Error("لم تُفهم إجابة الذكاء الاصطناعي — أعد المحاولة");
      upd(p => { p.subjects[si].questions.push(...qs); return p; }); setAi(null);
    } catch (e) { setAi(a => ({ ...a, busy: false, err: e.message || String(e) })); }
  };
  return <div className="grid gap-3">
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}><button className="nq-b nq-ghost" onClick={() => { onSave(E); onBack(); }}>→ حفظ ورجوع</button><input className="nq-inp" style={{ flex: 1, minWidth: 200, fontWeight: 900, color: "#1e3a8a" }} value={E.title} onChange={e => upd(p => { p.title = e.target.value; return p; })} placeholder="عنوان الاختبار" /><span style={{ fontSize: 12, fontWeight: 800, color: dirty ? "#d97706" : "#16a34a" }}>{dirty ? "⏳ حفظ…" : "✓ محفوظ"}</span></div>
    <div className="nq-card"><b style={{ fontSize: 14.5 }}>🎯 الفصول المستهدفة بالاختبار</b> <small style={{ color: "#64748b", fontWeight: 700 }}>(من كشوف الطلاب في الموقع)</small>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>{[0, 1, 2].map(l => { const L = classes.filter(c => c.lv === l); if (!L.length) return null; const all = L.every(c => E.cls.includes(c.ck)); return <button key={"l" + l} className={`nq-tab ${all ? "on" : ""}`} style={{ borderStyle: "dashed" }} onClick={() => upd(p => { p.cls = all ? p.cls.filter(k => !L.some(c => c.ck === k)) : [...new Set([...p.cls, ...L.map(c => c.ck)])]; return p; })}>كل {MA_LV[l].n}</button>; })}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>{classes.map(c => <button key={c.ck} className={`nq-tab ${E.cls.includes(c.ck) ? "on" : ""}`} onClick={() => upd(p => { p.cls = p.cls.includes(c.ck) ? p.cls.filter(k => k !== c.ck) : [...p.cls, c.ck]; return p; })}>{nqCls(c.ck)} <small style={{ opacity: .75 }}>({maAr(tot(c.ck))})</small></button>)}</div>
      <div style={{ fontSize: 12.5, fontWeight: 800, color: "#1d4ed8", marginTop: 8 }}>👥 عدد الطلاب المستهدفين: {maAr(E.cls.reduce((a, k) => a + tot(k), 0))} طالب في {maAr(E.cls.length)} فصل</div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 10, fontSize: 13, fontWeight: 800 }}><label style={{ display: "flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={E.open !== 0} onChange={e => upd(p => { p.open = e.target.checked ? 1 : 0; return p; })} /> متاح للطلاب</label><label style={{ display: "flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={E.once !== 0 || !!nqAllow(E).length} disabled={!!nqAllow(E).length} onChange={e => upd(p => { p.once = e.target.checked ? 1 : 0; return p; })} /> محاولة واحدة لكل طالب</label><label style={{ display: "flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={E.showAns !== 0} onChange={e => upd(p => { p.showAns = e.target.checked ? 1 : 0; return p; })} /> إظهار الإجابات الصحيحة والشرح للطالب بعد الإنهاء</label></div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginTop: 10, padding: "10px 12px", borderRadius: 12, background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff", fontSize: 13, fontWeight: 800 }}>
        <span style={{ fontSize: 18 }}>⏱️</span><span>ضبط الوقت:</span>
        <label style={{ display: "flex", gap: 6, alignItems: "center" }}>وقت الاختبار كاملاً <input type="number" min="0" max="300" value={E.tMin || ""} placeholder="—" onChange={e => upd(p => { p.tMin = Math.max(0, Math.min(300, +e.target.value || 0)); return p; })} style={{ width: 72, padding: "5px 6px", borderRadius: 8, border: "none", textAlign: "center", fontWeight: 900, fontSize: 16, fontFamily: "inherit", color: "#0f172a", background: "#fff" }} /> دقيقة</label>
        <label style={{ display: "flex", gap: 6, alignItems: "center" }}>وقت كل سؤال <input type="number" min="0" max="600" step="5" value={E.tQ || ""} placeholder="—" onChange={e => upd(p => { p.tQ = Math.max(0, Math.min(600, +e.target.value || 0)); return p; })} style={{ width: 72, padding: "5px 6px", borderRadius: 8, border: "none", textAlign: "center", fontWeight: 900, fontSize: 16, fontFamily: "inherit", color: "#0f172a", background: "#fff" }} /> ثانية</label>
        <small style={{ flexBasis: "100%", opacity: .85, fontWeight: 700, lineHeight: 1.7 }}>اتركهما فارغين لاختبار بلا وقت. وقت كل سؤال يعرض سؤالاً واحداً بلا رجوع. يبدأ الوقت من أول دخول ولا يتوقف، ويُسلَّم الاختبار تلقائياً، ويُسجَّل زمن الطالب ومرات مغادرته للصفحة في النتائج.{(+E.tQ > 0 || +E.tMin > 0) && (() => { const n = nqSubs(E).reduce((a, s2) => a + s2.questions.length, 0); return n ? ` — ${maAr(n)} سؤالاً${+E.tQ ? ` × ${maAr(E.tQ)} ث = ${nqDur(n * E.tQ)} كحد أقصى` : ""}` : ""; })()}</small></div>
    </div>
    <div className="nq-card" style={{ border: `2px solid ${nqAllow(E).length ? "#16a34a" : "#e2e8f0"}` }}>
      <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 900, fontSize: 14.5, cursor: NQ_G.length ? "pointer" : "default" }}><input type="checkbox" disabled={!NQ_G.length && !E.allowAll} checked={!!E.allowAll || !!maArr(E.allow).length} onChange={e => upd(p => { if (e.target.checked) p.allowAll = 1; else { delete p.allowAll; delete p.allow; } return p; })} /> 🔒 مقصور على طلاب نافس المعتمدين (الدخول برقم الهوية — محاولة واحدة)</label>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", marginTop: 6, lineHeight: 1.8 }}>{NQ_G.length ? <>القائمة المعتمدة: <b>{maAr(NQ_G.length)}</b> طالب — {Object.entries(NQ_G.reduce((o, a) => (o[a.ck] = (o[a.ck] || 0) + 1, o), {})).sort((x, y) => x[0].localeCompare(y[0], "en", { numeric: true })).map(([k, n]) => `${nqCls(k)} (${maAr(n)})`).join("، ")}</> : "لم تُرفع قائمة الطلاب بعد — ارفعها من الصفحة الرئيسية لمنصة نافس (بطاقة «طلاب نافس المعتمدون»)."}{maArr(E.allow).length > 0 && <div style={{ color: "#b45309" }}>⚠️ لهذا الاختبار قائمة خاصة قديمة ({maAr(maArr(E.allow).length)} طالب) — <button className="nq-b nq-ghost" style={{ padding: "2px 8px", fontSize: 12 }} onClick={() => upd(p => { delete p.allow; p.allowAll = 1; return p; })}>استبدالها بالقائمة المعتمدة</button></div>}</div>
    </div>
    <div style={{ display: "flex", gap: 7, flexWrap: "wrap", alignItems: "center" }}>{E.subjects.map((s, i) => <button key={i} className={`nq-tab ${i === si ? "on" : ""}`} onClick={() => setSi(i)}>{s.name} <small style={{ opacity: .7 }}>({maAr(s.questions.length)})</small></button>)}<button className="nq-tab" onClick={() => { const n = window.prompt("اسم المادة الجديدة:"); if (n && n.trim()) upd(p => { p.subjects.push({ name: n.trim(), questions: [] }); return p; }); }}>＋ مادة</button></div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", fontSize: 12.5 }}><b style={{ color: "#1e3a8a" }}>📚 {cur.name}</b><button className="nq-b nq-ghost" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => { const n = window.prompt("اسم المادة:", cur.name); if (n && n.trim()) upd(p => { p.subjects[si].name = n.trim(); return p; }); }}>✏️ تسمية</button><button className="nq-b nq-ghost" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => upd(p => { p.subjects[si].intro = [...maArr(p.subjects[si].intro), "# عنوان النص\nاكتب النص هنا…"]; return p; })}>📖 نص قراءة مكتوب</button>{E.subjects.length > 1 && <button className="nq-b" style={{ padding: "4px 10px", fontSize: 12, background: "#fef2f2", color: "#dc2626" }} onClick={() => { if (window.confirm(`حذف مادة «${cur.name}» بكل أسئلتها (${maAr(cur.questions.length)})؟`)) { upd(p => { p.subjects.splice(si, 1); return p; }); setSi(0); } }}>🗑 حذف المادة</button>}</div>
    {maArr(cur.intro).length > 0 && <div className="nq-card" style={{ border: "2px solid #c4b5fd" }}><b style={{ color: "#6d28d9" }}>📖 نص القراءة / المقدمة ({maAr(maArr(cur.intro).length)}) — يظهر للطالب أعلى أسئلة {cur.name}</b><div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>{maArr(cur.intro).map((im, k) => <div key={k} style={{ position: "relative", width: nqIsImg(im) ? 140 : "100%" }}>{nqIsImg(im) ? <img src={im} alt="" style={{ width: "100%", height: 180, objectFit: "cover", objectPosition: "top", borderRadius: 8, border: "1px solid #e9d5ff" }} /> : <><textarea className="nq-inp" dir="rtl" value={im} onChange={e => { const v = e.target.value; upd(p => { const a = maArr(p.subjects[si].intro).slice(); a[k] = v; p.subjects[si].intro = a; return p; }); }} style={{ width: "100%", minHeight: 160, boxSizing: "border-box", lineHeight: 1.9, fontSize: 14 }} /><small style={{ color: "#64748b", fontWeight: 700 }}>سطر يبدأ بـ «# » عنوان • «## » عنوان صغير • «§ » فقرة مرقّمة • كل سطر فقرة</small><NqText t={im} small /></>}<button className="nq-b" style={{ position: "absolute", top: 4, left: 4, padding: "2px 8px", fontSize: 12, background: "rgba(220,38,38,.9)", color: "#fff" }} onClick={() => upd(p => { p.subjects[si].intro = maArr(p.subjects[si].intro).filter((_, j) => j !== k); return p; })}>✕</button></div>)}</div></div>}
    {cur.questions.length === 0 && <div className="nq-card" style={{ textAlign: "center", color: "#94a3b8", padding: 30 }}>❓ لا توجد أسئلة في {cur.name} بعد</div>}
    {(iss.bad.length > 0) && <div className="nq-card" style={{ background: "#fffbeb", border: "2px solid #fbbf24", padding: "10px 14px", fontSize: 13, fontWeight: 800, color: "#92400e" }}>⚠️ {maAr(iss.bad.length)} سؤال غير مكتمل: {iss.bad.slice(0, 6).map(b => `${b.s} ${maAr(b.i + 1)}`).join("، ")}{iss.bad.length > 6 ? "…" : ""} — أكملها قبل إتاحة الاختبار</div>}
    {pm && <div style={{ position: "fixed", bottom: 18, left: "50%", transform: "translateX(-50%)", background: "#1e293b", color: "#fff", padding: "10px 16px", borderRadius: 10, fontWeight: 800, fontSize: 13, zIndex: 99, maxWidth: "92vw" }}>{pm}</div>}
    {cur.questions.map((q, qi) => { const qb = nqQBad(q); return <div key={q.id} className="nq-card" style={qb ? { border: "2px solid #fbbf24" } : undefined} onPaste={e => { if (e.target.closest && e.target.closest("[contenteditable]")) return; const it = Array.from(e.clipboardData.items || []).find(i => i.type.startsWith("image/")); if (it) { e.preventDefault(); img(q.id, it.getAsFile()); } }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}><b style={{ color: "#1d4ed8" }}>سؤال {maAr(qi + 1)} — {cur.name}{qb && <span style={{ color: "#d97706", fontSize: 12, marginRight: 8 }}>⚠️ {qb}</span>}{q.aiAns ? <span style={{ color: "#7c3aed", fontSize: 12, marginRight: 8 }}>🤖 إجابة مقترحة — راجعها</span> : null}<NqSkill s={q.skill} /></b><button className="nq-b" style={{ background: "#fef2f2", color: "#ef4444", padding: "5px 11px", fontSize: 13 }} onClick={() => { if (window.confirm(`حذف السؤال ${maAr(qi + 1)}؟`)) upd(p => { p.subjects[si].questions = p.subjects[si].questions.filter(x => x.id !== q.id); return p; }); }}>حذف</button></div>
      <textarea className="nq-inp" style={{ minHeight: 60, marginBottom: 10 }} placeholder="نص السؤال (اختياري إذا كان السؤال صورة)" value={q.text || ""} onChange={e => setQ(q.id, "text", e.target.value)} />{q.text && mthScan(q.text, nqM(cur.name)).length > 0 && <div className="nq-mxp"><small>👁️ كما يظهر للطالب بالرموز المعتمدة في المنهج:</small><div><Mth t={q.text} math={nqM(cur.name)} /></div></div>}
      {q.image ? <div style={{ position: "relative", marginBottom: 10 }}><img src={q.image} alt="" style={{ width: "100%", maxHeight: 220, objectFit: "contain", borderRadius: 10, border: "2px solid #e2e8f0" }} /><button className="nq-b" style={{ position: "absolute", top: 8, left: 8, background: "rgba(0,0,0,.7)", color: "#fff", padding: "5px 12px", fontSize: 13 }} onClick={() => setQ(q.id, "image", null)}>✕ حذف الصورة</button></div>
        : <div style={{ marginBottom: 10 }}><input type="file" accept="image/*" hidden ref={el => fileRefs.current[q.id] = el} onChange={e => e.target.files[0] && img(q.id, e.target.files[0])} /><div onClick={() => fileRefs.current[q.id] && fileRefs.current[q.id].click()} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f && f.type.startsWith("image/")) img(q.id, f); }} style={{ padding: "16px 12px", border: "2px dashed #cbd5e1", borderRadius: 12, background: "#f8fafc", textAlign: "center", cursor: "pointer", fontSize: 13.5, fontWeight: 800, color: "#475569" }}>📷 إضافة صورة للسؤال (اضغط أو اسحب الصورة هنا)</div><button type="button" className="nq-b" style={{ marginTop: 6, width: "100%", background: "#e0e7ff", color: "#3730a3", fontSize: 13 }} onClick={() => pasteImg(q.id)}>📋 لصق صورة من الحافظة (أداة القص)</button></div>}
      <p style={{ fontSize: 13, fontWeight: 800, color: "#475569", marginBottom: 8 }}>الخيارات — اضغط الدائرة لتحديد الإجابة الصحيحة ✓</p>
      <div className="grid gap-2" style={{ marginBottom: 10 }}>{q.options.map((o, oi) => <div key={oi} style={{ display: "flex", alignItems: "center", gap: 9 }}><button onClick={() => upd(p => { const z = p.subjects[si].questions.find(x => x.id === q.id); z.correct = oi; delete z.aiAns; return p; })} style={{ width: 30, height: 30, borderRadius: "50%", border: `2.5px solid ${+q.correct === oi ? "#166534" : "#e2e8f0"}`, background: +q.correct === oi ? "#166534" : "#fff", color: "#fff", fontWeight: 900, cursor: "pointer", flexShrink: 0 }}>{+q.correct === oi ? "✓" : ""}</button><b style={{ minWidth: 18, color: +q.correct === oi ? "#166534" : "#94a3b8" }}>{["أ", "ب", "ج", "د"][oi]}</b><input className="nq-inp" style={{ flex: 1, padding: "9px 12px", borderColor: +q.correct === oi ? "#86efac" : "#e2e8f0" }} value={o} placeholder={`الخيار ${["أ", "ب", "ج", "د"][oi]}`} onChange={e => upd(p => { p.subjects[si].questions.find(x => x.id === q.id).options[oi] = e.target.value; return p; })} />{o && mthScan(o, nqM(cur.name)).length > 0 && <span className="nq-mxo" title="كما يظهر للطالب"><Mth t={o} math={nqM(cur.name)} /></span>}</div>)}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}><label style={{ fontSize: 13, fontWeight: 800 }}>درجة السؤال:</label><input className="nq-inp" type="number" min={1} max={20} style={{ width: 70, padding: "7px 10px" }} value={q.grade} onChange={e => setQ(q.id, "grade", +e.target.value)} />{q.options[+q.correct] && <span style={{ fontSize: 13, color: "#166534", fontWeight: 800 }}>✓ الصحيحة: <Mth t={q.options[+q.correct]} math={nqM(cur.name)} /></span>}</div>
      <NqFb html={q.feedback} onChange={h => setQ(q.id, "feedback", h)} />
    </div>; })}
    <button className="nq-b" style={{ background: "linear-gradient(135deg,#0f766e,#2563eb)", color: "#fff", fontSize: 15 }} onClick={() => setImp(true)}>📥 استيراد أسئلة من PDF / صورة / نص — أو تحليل صفحة وتوليد أسئلة منها</button>
    {imp && <NqImport subjects={E.subjects.map(x => x.name)} si={si} onClose={() => setImp(false)} onAdd={(groups, meta) => { let first = -1; upd(p => { if (meta && meta.title && (!p.title || /^اختبار تدريبي جديد/.test(p.title))) p.title = meta.title; groups.forEach(g => { const nn = z => String(z || "").replace(/^ال|\s/g, ""); let ix = p.subjects.findIndex(x => nn(x.name) === nn(g.name) || nn(x.name).includes(nn(g.name)) || nn(g.name).includes(nn(x.name))); if (ix < 0) { p.subjects.push({ name: g.name, questions: [] }); ix = p.subjects.length - 1; } p.subjects[ix].questions.push(...g.qs); if (g.intro.length) p.subjects[ix].intro = [...maArr(p.subjects[ix].intro), ...g.intro]; if (first < 0 && g.qs.length) first = ix; }); return p; }); if (first >= 0) setSi(first); setImp(false); }} />}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><button className="nq-b nq-blue" onClick={addQ}>＋ سؤال في {cur.name}</button><button className="nq-b" style={{ background: "linear-gradient(135deg,#7c3aed,#db2777)", color: "#fff" }} onClick={() => setAi({ n: 5, topic: "", grade: "", lv: "متوسط", g: 2 })}>✨ توليد أسئلة بالذكاء الاصطناعي</button></div>
    {ai && <div className="nq-modal" onClick={() => !ai.busy && setAi(null)}><div className="nq-card" style={{ maxWidth: 460, width: "100%" }} onClick={e => e.stopPropagation()}>
      <b style={{ fontSize: 17 }}>✨ توليد أسئلة {cur.name} بأسلوب نافس</b>
      <div className="grid gap-2" style={{ marginTop: 10 }}>
        <input className="nq-inp" value={ai.topic} onChange={e => setAi({ ...ai, topic: e.target.value })} placeholder="الموضوع أو الدرس أو المهارة (مثال: الكسور العشرية)" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}><select className="nq-inp" value={ai.grade} onChange={e => setAi({ ...ai, grade: e.target.value })}><option value="">كل الصفوف</option>{MA_LV.map(l => <option key={l.n} value={l.n}>{l.n}</option>)}</select><select className="nq-inp" value={ai.lv} onChange={e => setAi({ ...ai, lv: e.target.value })}>{["سهل", "متوسط", "متقدم"].map(x => <option key={x}>{x}</option>)}</select></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}><label style={{ fontSize: 13, fontWeight: 800 }}>عدد الأسئلة<input className="nq-inp" type="number" min={1} max={20} value={ai.n} onChange={e => setAi({ ...ai, n: Math.max(1, Math.min(20, +e.target.value || 1)) })} /></label><label style={{ fontSize: 13, fontWeight: 800 }}>درجة كل سؤال<input className="nq-inp" type="number" min={1} value={ai.g} onChange={e => setAi({ ...ai, g: +e.target.value || 1 })} /></label></div>
        {ai.err && <div style={{ color: "#dc2626", fontWeight: 800, fontSize: 13 }}>⚠️ {ai.err}</div>}
        <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 700 }}>تُضاف الأسئلة إلى المادة الحالية — راجعها وعدّلها قبل إتاحة الاختبار للطلاب</div>
        <div style={{ display: "flex", gap: 8 }}><button className="nq-b nq-blue" style={{ flex: 1 }} disabled={ai.busy} onClick={genAI}>{ai.busy ? "⏳ جاري التوليد…" : "✨ توليد"}</button><button className="nq-b nq-ghost" disabled={ai.busy} onClick={() => setAi(null)}>إلغاء</button></div>
      </div>
    </div></div>}
  </div>;
}


const NQ_MX_RULE = "طريقة كتابة الرموز الرياضية (مهم): اكتب الأرقام عربية (٠١٢٣٤٥٦٧٨٩) والفاصلة العشرية ٫ — والأس بعلامة ^ بعد الأساس مثل ١٠^٤ و س^٢ و (س + ٣)^٢ — والكسر بخط مائل مثل ٣/٤ — والجذر √٢٥ أو √(س + ١) — والمتغيرات بالحروف العربية س ، ص ، ع — والضرب × والقسمة ÷ — ولا تستعمل LaTeX ولا علامات $ ولا * إطلاقًا. الموقع يعرضها تلقائيًا بصيغة المنهج السعودي (الأس يسار الأساس والكسر رأسي).";

async function nqPdfPages(file, onP) {
  const L = await nqPdfLib(); const pdf = await L.getDocument({ data: await file.arrayBuffer() }).promise; const out = []; let dq = null; try { const md = await pdf.getMetadata(); const raw = md && md.info && md.info.Custom && md.info.Custom.DaftarData; if (raw) dq = nqDaftarParse(raw); } catch {} const N = Math.min(pdf.numPages, 40);
  for (let i = 1; i <= N; i++) {
    const pg = await pdf.getPage(i); const v0 = pg.getViewport({ scale: 1 }); const v = pg.getViewport({ scale: Math.min(3, 1400 / v0.width) }); const c = document.createElement("canvas"); c.width = Math.round(v.width); c.height = Math.round(v.height); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: g, viewport: v }).promise;
    let tx = []; try { const tc = await pg.getTextContent(); tx = tc.items.filter(it => it.str && it.str.trim()).map(it => { const [x, y] = v.convertToViewportPoint(it.transform[4], it.transform[5]); const w = (it.width || 0) * v.scale; return { s: it.str, x: x / c.width, y: y / c.height, w: w / c.width }; }); } catch {}
    out.push({ src: c.toDataURL("image/jpeg", .85), w: c.width, h: c.height, name: `${file.name} — ص${maAr(i)}`, tx }); onP && onP(i, N);
  }
  if (dq && out[0]) out[0].dq = dq;
  return out;
}

async function nqSplit(page, how = "auto") {
  const im = await nqLoadImg(page.src); const W = 1000, H = Math.round(im.height * W / im.width); const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.drawImage(im, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data; const dark = new Uint8Array(W * H), lit = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) { const l = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11; dark[i] = l < 165 ? 1 : 0; lit[i] = l < 215 ? 1 : 0; }
  const rowF = new Float32Array(H), longRun = new Float32Array(H);
  for (let y = 0; y < H; y++) { let s = 0, run = 0, best = 0; for (let x = 0; x < W; x++) { s += lit[y * W + x]; run = lit[y * W + x] ? run + 1 : 0; if (run > best) best = run; } rowF[y] = s / W; longRun[y] = best / W; }
  let top = 0, bot = H - 1; while (top < H && rowF[top] < .002) top++; while (bot > top && rowF[bot] < .002) bot--;
  const isLine = y => longRun[y] > .35; const lines = []; for (let y = top; y <= bot; y++) if (isLine(y)) { if (lines.length && y - lines[lines.length - 1][1] <= 3) lines[lines.length - 1][1] = y; else lines.push([y, y]); }
  let cuts = [];
  const useLines = how === "lines" || (how === "auto" && lines.length >= 4);
  if (useLines) cuts = lines.map(([a, b]) => (a + b) / 2);
  else { const minGap = Math.max(8, Math.round(H * .012)); let st = -1; for (let y = top; y <= bot + 1; y++) { const blank = y > bot || rowF[y] < .002; if (blank && st < 0) st = y; if (!blank && st >= 0) { if (y - st >= minGap) cuts.push((st + y) / 2); st = -1; } } }
  cuts = [top, ...cuts.filter(y => y > top + 4 && y < bot - 4), bot];
  const ink = (a, b) => { let n = 0; for (let y = a; y < b; y++) { if (isLine(y)) continue; for (let x = 0; x < W; x++) n += dark[y * W + x]; } return n / W; };
  let segs = []; for (let i = 0; i < cuts.length - 1; i++) { const a = Math.round(cuts[i]) + 2, b = Math.round(cuts[i + 1]) - 1; if (b - a >= H * .012 && ink(a, b) > .25) segs.push([a, b]); }
  const vcount = ([a, b]) => { let n = 0, prev = false; const h = b - a; for (let x = 0; x < W; x++) { let s = 0; for (let y = a; y < b; y++) s += lit[y * W + x]; const on = s / h > .85; if (on && !prev) n++; prev = on; } return n; };
  const m = []; const minH = H * (useLines ? .02 : .04);
  segs.forEach(s => { const last = m[m.length - 1]; if (last && (last[1] - last[0] < minH) && s[0] - last[1] < H * .02) last[1] = s[1]; else m.push([...s]); });
  // سؤال في صف وخياراته في الصف التالي (خلايا أكثر) → دمجهما تلقائياً
  if (useLines && m.length >= 4) { const v = m.map(vcount); const lo = Math.min(...v); const hi = v.map(n => n >= lo + 2); let pairs = 0; for (let i = 0; i + 1 < m.length; i++) if (!hi[i] && hi[i + 1]) { pairs++; i++; } const nHi = hi.filter(Boolean).length; if (pairs >= 2 && pairs >= nHi * .7) { const out = []; for (let i = 0; i < m.length; i++) { if (!hi[i] && hi[i + 1] && m[i + 1][0] - m[i][1] < H * .02) { out.push([m[i][0], m[i + 1][1]]); i++; } else out.push(m[i]); } m.length = 0; m.push(...out); } }
  return m.map(([a, b]) => { let x1 = W, x2 = 0; for (let y = a; y < b; y++) for (let x = 0; x < W; x++) if (lit[y * W + x]) { if (x < x1) x1 = x; if (x > x2) x2 = x; } if (x2 <= x1) { x1 = 0; x2 = W - 1; } return [Math.max(0, x1 / W - .006), Math.max(0, a / H - .006), Math.min(1, x2 / W + .006), Math.min(1, b / H + .006)]; });
}

const nqRegionText = (page, b) => { const T = (page && page.tx || []).filter(t => { const cx = t.x + t.w / 2; return cx >= b[0] && cx <= b[2] && t.y >= b[1] && t.y <= b[3] + .01; }); if (!T.length) return ""; T.sort((p, q) => p.y - q.y); const lines = []; T.forEach(t => { const l = lines[lines.length - 1]; if (l && Math.abs(l.y - t.y) <= .006) l.a.push(t); else lines.push({ y: t.y, a: [t] }); }); return lines.map(l => { l.a.sort((p, q) => q.x - p.x); let out = "", prev = null; l.a.forEach(t => { if (prev && prev.x - (t.x + t.w) > .004) out += " "; out += t.s; prev = t; }); let r = out.normalize("NFKC").replace(/\s+/g, " ").trim(); if (/[\u0600-\u06FF]/.test(r)) r = r.replace(/[()\[\]{}<>]/g, c => ({ "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<" }[c])); return r; }).filter(l => l && !/^[\d٠-٩]+[\s.\-)(]*$/.test(l)).join("\n").trim(); };

const nqSplitOpts = t => { const re = /(?:^|\s)([أابجد])\s*[)(\-.:]\s*/g; const ms = [...t.matchAll(re)]; const want = ["أ", "ب", "ج", "د"]; const idx = []; let k = 0; for (const mm of ms) { const L = mm[1] === "ا" ? "أ" : mm[1]; if (L === want[k]) { idx.push(mm); k++; if (k === 4) break; } } if (idx.length < 2) return null; const q = t.slice(0, idx[0].index).replace(/^\s*[\d٠-٩]+\s*[-.)(]\s*/, "").trim(); const opts = idx.map((mm, i) => t.slice(mm.index + mm[0].length, i + 1 < idx.length ? idx[i + 1].index : undefined).trim()); while (opts.length < 4) opts.push(""); return { q, opts }; };

const nqLoadImg = src => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });

async function nqImgPage(blob, name) { const d = await nqCompress(blob, 1400); if (!d) return null; const im = await nqLoadImg(d); return { src: d, w: im.width, h: im.height, name: name || "صورة" }; }

const nqBox = b => { if (!Array.isArray(b) || b.length < 4) return null; let v = b.slice(0, 4).map(Number); if (v.some(x => !isFinite(x))) return null; if (v.some(x => x > 1.5)) v = v.map(x => x / (v.some(y => y > 100) ? 1000 : 100)); let [x1, y1, x2, y2] = v; if (x2 < x1) [x1, x2] = [x2, x1]; if (y2 < y1) [y1, y2] = [y2, y1]; x1 = Math.max(0, x1 - .012); y1 = Math.max(0, y1 - .012); x2 = Math.min(1, x2 + .012); y2 = Math.min(1, y2 + .012); return x2 - x1 > .02 && y2 - y1 > .01 ? [x1, y1, x2, y2] : null; };

async function nqCrop(page, box, max = 820) { if (!page || !box) return null; try { const im = await nqLoadImg(page.src); const [x1, y1, x2, y2] = box; const sw = (x2 - x1) * im.width, sh = (y2 - y1) * im.height; const k = Math.min(1, max / sw); const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(sw * k)); c.height = Math.max(1, Math.round(sh * k)); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, x1 * im.width, y1 * im.height, sw, sh, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", .8); } catch { return null; } }

const nqEscT = t => String(t || "").replace(/[<>&]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c])).replace(/\n/g, "<br>");

function NqCropper({ page, init, onDone, onClose }) {
  const ref = useRef(null); const [b, setB] = useState(init || null); const st = useRef(null);
  const pt = e => { const r = ref.current.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; };
  return <div className="nq-modal" style={{ zIndex: 900, alignItems: "flex-start", overflowY: "auto" }}><div className="nq-card" style={{ maxWidth: 760, width: "100%" }}>
    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 8 }}><b style={{ flex: 1 }}>✂️ اسحب بإصبعك أو بالفأرة مستطيلاً حول السؤال أو الشكل</b><button className="nq-b nq-green" disabled={!b} onClick={() => onDone(b)}>✓ اعتماد القص</button><button className="nq-b nq-ghost" onClick={onClose}>إلغاء</button></div>
    <div ref={ref} style={{ position: "relative", touchAction: "none", userSelect: "none", cursor: "crosshair" }}
      onPointerDown={e => { e.preventDefault(); ref.current.setPointerCapture && ref.current.setPointerCapture(e.pointerId); const p = pt(e); st.current = p; setB([p[0], p[1], p[0], p[1]]); }}
      onPointerMove={e => { if (!st.current) return; const p = pt(e); const s = st.current; setB([Math.min(s[0], p[0]), Math.min(s[1], p[1]), Math.max(s[0], p[0]), Math.max(s[1], p[1])]); }}
      onPointerUp={() => { st.current = null; setB(x => x && x[2] - x[0] > .01 && x[3] - x[1] > .005 ? x : null); }}>
      <img src={page.src} alt="" draggable={false} style={{ width: "100%", display: "block", borderRadius: 8, border: "1px solid #e2e8f0" }} />
      {b && <div style={{ position: "absolute", left: `${b[0] * 100}%`, top: `${b[1] * 100}%`, width: `${(b[2] - b[0]) * 100}%`, height: `${(b[3] - b[1]) * 100}%`, border: "3px solid #2563eb", background: "rgba(37,99,235,.12)", borderRadius: 4, pointerEvents: "none" }} />}
    </div>
  </div></div>;
}

const NQ_HDR_RE = /المملكة|وزارة التعليم|إدارة التعليم|ادارة التعليم|اسم الطالب|الدرجة الكلية|اسم المدرسة|نواتج التعلم|Public|FDC|رقم الجلوس|الفصل الدراسي|العام الدراسي|اختر الإجابة|السؤال الأول|السؤال الثاني|السؤال الثالث|درجة السؤال|درجات فقط|عشر درجات|أجب عن|اقرأ النص|تعليمات/;

async function nqLayout(page) {
  const im = await nqLoadImg(page.src); const W = 1000, H = Math.round(im.height * W / im.width); const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.drawImage(im, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data; const lit = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) lit[i] = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) < 215 ? 1 : 0;
  const rowF = new Float32Array(H), longRun = new Float32Array(H); let xL = W, xR = 0;
  for (let y = 0; y < H; y++) { let s = 0, run = 0, best = 0; for (let x = 0; x < W; x++) { const v = lit[y * W + x]; s += v; run = v ? run + 1 : 0; if (run > best) best = run; } rowF[y] = s / W; longRun[y] = best / W; }
  let top = 0, bot = H - 1; while (top < H && rowF[top] < .002) top++; while (bot > top && rowF[bot] < .002) bot--;
  const lines = []; for (let y = top; y <= bot; y++) if (longRun[y] > .35) { if (lines.length && y - lines[lines.length - 1][1] <= 3) lines[lines.length - 1][1] = y; else lines.push([y, y]); }
  for (let y = top; y <= bot; y++) { if (rowF[y] < .002) continue; for (let x = 0; x < W; x++) if (lit[y * W + x]) { if (x < xL) xL = x; break; } for (let x = W - 1; x >= 0; x--) if (lit[y * W + x]) { if (x > xR) xR = x; break; } }
  return { lines: lines.map(([a, b]) => (a + b) / 2 / H), top: top / H, bot: bot / H, xL: Math.max(0, xL / W - .006), xR: Math.min(1, xR / W + .006) };
}

const nqJoin = T => { if (!T.length) return ""; const S = [...T].sort((p, q) => p.y - q.y); const lines = []; S.forEach(t => { const l = lines[lines.length - 1]; if (l && Math.abs(l.y - t.y) <= .006) l.a.push(t); else lines.push({ y: t.y, a: [t] }); }); return lines.map(l => { l.a.sort((p, q) => q.x - p.x); let out = "", prev = null; l.a.forEach(t => { if (prev && prev.x - (t.x + t.w) > .0022) out += " "; out += t.s; prev = t; }); let r = nqFixAr(out).replace(/\s+/g, " ").trim(); if (/[؀-ۿ]/.test(r)) r = r.replace(/[()\[\]{}<>]/g, c => ({ "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<" }[c])); return r; }).filter(Boolean).join("\n").trim(); };

async function nqStruct(pages, onP) {
  const out = []; let subj = "", last = 0;
  for (let j = 0; j < pages.length; j++) {
    const { p, i: pi } = pages[j]; onP && onP(j + 1, pages.length);
    const T = (p.tx || []).map(t => ({ ...t, n: nqFixAr(t.s).trim() })).filter(t => t.n);
    if (!T.length) continue;
    const L = await nqLayout(p); const ln = L.lines;
    const above = y => { let r = null; ln.forEach(v => { if (v < y - .002) r = v; }); return r; };
    const below = y => ln.find(v => v > y + .002) ?? null;
    // أسطر النص
    const rows = []; [...T].sort((a, b) => a.y - b.y).forEach(t => { const r = rows[rows.length - 1]; if (r && Math.abs(r.y - t.y) <= .006) r.a.push(t); else rows.push({ y: t.y, a: [t] }); });
    rows.forEach(r => { r.txt = nqJoin(r.a); });
    // عمود الترقيم (يمين الجدول)
    const cand = T.filter(t => t.x > .8 && /^[\d٠-٩]{1,2}$/.test(t.n));
    const anc0 = T.filter(t => t.x > .8 && /^[أا]$/.test(t.n));
    const colX = (() => { const xs = [...cand, ...anc0].map(t => t.x).sort((a, b) => a - b); return xs.length ? xs[xs.length >> 1] : .92; })();
    const anc = anc0.filter(t => Math.abs(t.x - colX) < .012);
    const fy = (() => { const c = cand.filter(t => Math.abs(t.x - colX) < .02 && !anc.some(a => Math.abs(a.y - t.y) < .008)); return c.length ? Math.min(...c.map(t => t.y)) : .35; })();
    const ps = nqSubjOf(rows.filter(r => r.y < fy - .004 && (NQ_HDR_RE.test(r.txt) || /مادة|المادة/.test(r.txt) || r.y < .3)).map(r => r.txt).join(" ")); if (ps && ps !== subj) { subj = ps; last = 0; }
    const nums = []; cand.filter(t => Math.abs(t.x - colX) < .02 && !anc.some(a => Math.abs(a.y - t.y) < .008)).sort((a, b) => a.y - b.y).forEach(t => { const v = +String(t.n).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)); if ((v > last && v <= last + 3) || (v === 1 && last > 0)) { if (v === 1 && last > 0 && !ps) { /* ترقيم جديد في نفس المادة */ } nums.push({ ...t, v }); last = v; } });
    const hdrRows = rows.filter(r => NQ_HDR_RE.test(r.txt) && (!nums.length || r.y < nums[0].y));
    const hb = hdrRows.length ? Math.max(...hdrRows.map(r => r.y)) : 0;
    let firstTop = (() => { const b = hb ? below(hb) : null; if (b != null && (!nums.length || b < nums[0].y)) return b; if (hb) return hb + .006; const f = ln.find(v => v > L.top + .01); return f != null && (!nums.length || f < nums[0].y) ? f : L.top; })();
    if (!nums.length) { // صفحة بلا أسئلة مرقمة → نص قراءة/مقدمة
      if (L.bot - firstTop > .12) out.push({ kind: "intro", subj, pi, box: [L.xL, Math.max(0, firstTop - .004), L.xR, Math.min(1, L.bot + .006)], text: rows.filter(r => r.y > firstTop).map(r => r.txt).join("\n").slice(0, 2000) });
      continue;
    }
    let start = firstTop;
    nums.forEach((nm, k) => {
      const nextY = k + 1 < nums.length ? nums[k + 1].y : 2;
      const As = anc.filter(a => a.y > nm.y + .004 && a.y < nextY - .004).sort((a, b) => a.y - b.y);
      let end; if (As.length) end = below(As[As.length - 1].y) ?? Math.min(L.bot + .006, As[As.length - 1].y + .03); else end = k + 1 < nums.length ? (above(nums[k + 1].y) ?? nums[k + 1].y - .02) : L.bot + .006;
      if (end <= start) end = Math.min(1, start + .05);
      const optTop = As.length ? (above(As[0].y + .001) ?? As[0].y - .02) : end;
      const qT = T.filter(t => t.y > start && t.y < Math.max(start + .005, optTop) + .003 && t !== nm && !(Math.abs(t.x - colX) < .02 && /^[\d٠-٩]{1,2}$/.test(t.n)));
      let opts = null;
      if (As.length) {
        const oT = T.filter(t => t.y > optTop && t.y <= end + .003);
        const lets = oT.filter(t => /^[أابجد]$/.test(t.n)).map(t => ({ ...t, L: t.n === "ا" ? "أ" : t.n })).sort((a, b) => b.x - a.x);
        const seq = []; ["أ", "ب", "ج", "د"].forEach(Lt => { const f = lets.find(t => t.L === Lt && (!seq.length || t.x < seq[seq.length - 1].x)); if (f) seq.push(f); });
        if (seq.length >= 2) opts = seq.map((a, q) => nqJoin(oT.filter(t => { const cx = t.x + t.w / 2; return t !== a && !seq.includes(t) && !lets.includes(t) && cx < a.x + .002 && cx > (seq[q + 1] ? seq[q + 1].x + seq[q + 1].w : 0); })).replace(/\n/g, " "));
      }
      out.push({ kind: "q", subj, num: nm.v, pi, box: [L.xL, Math.max(0, start - .003), L.xR, Math.min(1, end + .004)], text: nqJoin(qT), opts });
      start = end;
    });
  }
  return out;
}

const nqParseKey = txt => {
  const m = {}; const seq = []; let subj = "*";
  String(txt || "").split(/\n+/).forEach(line => { const l = nqFixAr(line); const s = nqSubjOf(l.split(/[:：]/)[0]); if (s && /[:：]/.test(l)) subj = s; const body = /[:：]/.test(l) && s ? l.slice(l.search(/[:：]/) + 1) : l; let any = false;
    for (const mm of body.matchAll(/([\d٠-٩]{1,2})\s*[-–.)(:]?\s*([أابجد]|صح|خطأ)/g)) { const n = +mm[1].replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)); const v = mm[2] === "صح" ? 0 : mm[2] === "خطأ" ? 1 : ["أ", "ب", "ج", "د"].indexOf(mm[2] === "ا" ? "أ" : mm[2]); (m[subj] = m[subj] || {})[n] = v; any = true; }
    if (!any) body.split(/[\s,،\-]+/).forEach(w => { if (/^[أابجد]$/.test(w)) seq.push({ subj, v: ["أ", "ب", "ج", "د"].indexOf(w === "ا" ? "أ" : w) }); });
  });
  return { m, seq };
};

const nqDaftarParse = raw => { try { let t = String(raw || "").trim(); if (!t.startsWith("{")) { const b = atob(t.replace(/\s/g, "")); t = new TextDecoder().decode(Uint8Array.from(b, c => c.charCodeAt(0))); } const d = JSON.parse(t); if (!d || !d.daftar) return null;
  // قالب متعدد المواد: { daftar:1, title, sections:[{ subject, passage, questions }] } — كل قسم يُضاف لمادته تلقائياً
  if (Array.isArray(d.sections) && d.sections.some(x => x && Array.isArray(x.questions))) return { ...d, sections: d.sections.filter(x => x && Array.isArray(x.questions)), questions: d.sections.flatMap(x => (x && x.questions) || []) };
  return Array.isArray(d.questions) ? d : null; } catch { return null; } };

async function nqTextImg(ps) {
  const W = 1100, PAD = 56, ff = (() => { try { return getComputedStyle(document.body).fontFamily || "sans-serif"; } catch { return "sans-serif"; } })();
  const c = document.createElement("canvas"); const g = c.getContext("2d"); g.direction = "rtl";
  const wrap = (t, font, maxW) => { g.font = font; const L = []; let line = ""; String(t).split(/\s+/).forEach(w => { const tt = line ? line + " " + w : w; if (g.measureText(tt).width > maxW && line) { L.push(line); line = w; } else line = tt; }); if (line) L.push(line); return L; };
  const fT = `900 36px ${ff}`, fB = `500 27px ${ff}`, lhT = 60, lhB = 52, mw = W - PAD * 2 - 14;
  const T = wrap(ps.title || "", fT, mw), Ps = (ps.paras || []).map(x => wrap(x, fB, mw));
  const H = PAD + T.length * lhT + 18 + Ps.reduce((a, l) => a + l.length * lhB + 18, 0) + PAD;
  c.width = W; c.height = H; g.direction = "rtl"; g.fillStyle = "#FDFDFB"; g.fillRect(0, 0, W, H); g.strokeStyle = "#B7D3CF"; g.lineWidth = 3; g.strokeRect(1.5, 1.5, W - 3, H - 3); g.fillStyle = "#0B4F4A"; g.fillRect(W - 14, 0, 14, H);
  let y = PAD; g.textAlign = "right"; g.textBaseline = "top"; g.font = fT; g.fillStyle = "#0B4F4A"; T.forEach(l => { g.fillText(l, W - PAD - 14, y); y += lhT; }); y += 18;
  g.font = fB; g.fillStyle = "#1F2A30"; Ps.forEach(L => { L.forEach(l => { g.fillText(l, W - PAD - 14, y); y += lhB; }); y += 18; });
  return c.toDataURL("image/png");
}

function NqImport({ subjects, si, onAdd, onClose }) {
  const [pages, setPages] = useState([]); const [sel, setSel] = useState({}); const [txt, setTxt] = useState(""); const [mode, setMode] = useState("split");
  const [o, setO] = useState({ solve: 1, img: "auto", n: 10, lv: "متوسط", grade: "", focus: "", g: 2, how: "auto", ptxt: 0, nopt: 4 }); const [tgt, setTgt] = useState(-1); const [akey, setAkey] = useState(""); const [akMsg, setAkMsg] = useState("");
  const [busy, setBusy] = useState(""); const [err, setErr] = useState(""); const [items, setItems] = useState(null); const [sum, setSum] = useState(null); const [crop, setCrop] = useState(null); const fr = useRef(null); const [hasKey, setHasKey] = useState(() => !!nqKey()); const [tplTitle, setTplTitle] = useState("");
  const selPages = pages.map((p, i) => ({ p, i })).filter(x => sel[x.i] !== false);
  const addFiles = async files => {
    setErr(""); const out = [];
    for (const f of Array.from(files || [])) {
      try {
        if (/\.json$/i.test(f.name) || f.type === "application/json") { const t = await f.text();
          // ملف «اختبارات كاملة» (kind: nq-exams): يُستورد كل اختبار منفصلاً في قائمة الاختبارات
          { let d0 = null; try { d0 = JSON.parse(t); } catch {} if (d0 && Array.isArray(d0.exams) && d0.exams.length) { window.dispatchEvent(new CustomEvent("nq-exams", { detail: t })); setErr(""); setBusy(""); onClose(); return; } }
          if (!nqDaftarParse(t)) throw new Error(`الملف ${f.name} ليس قالب أسئلة صالحاً`); setTxt(t); setMode("daftar"); continue; }
        if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) out.push(...await nqPdfPages(f, (i, n) => setBusy(`📄 قراءة ${f.name}: صفحة ${maAr(i)} من ${maAr(n)}`)));
        else if (f.type.startsWith("image/")) { const p = await nqImgPage(f, f.name); if (p) out.push(p); }
      } catch (e) { setErr(e.message || String(e)); }
    }
    setBusy(""); if (out.length) setPages(P => [...P, ...out]); if (out.some(p => p.dq)) { setMode("daftar"); setErr(""); }
  };
  const pasteClip = async () => { const b = await nqClipImg(); if (b) addFiles([new File([b], "لقطة ملصقة", { type: b.type })]); else setErr("لا توجد صورة في الحافظة — انسخ صورة أو لقطة شاشة أولاً، أو اضغط داخل النافذة ثم Ctrl+V"); };
  const letters = n => ["أ", "ب", "ج", "د"].map((l, i) => i < n ? (n === 2 ? ["صح", "خطأ"][i] : `الخيار ${l}`) : "");
  const splitItem = async (page, pi, box) => { const image = await nqCrop(page, box, 900); let text = "", options = letters(o.nopt); if (o.ptxt) { const t = nqRegionText(page, box); if (t) { const sp = nqSplitOpts(t); if (sp) { text = sp.q; options = sp.opts; } else text = t; } } const raw = nqRegionText(page, box); const hdr = raw && /وزارة التعليم|اسم الطالب|المملكة العربية|الإدارة العامة|رقم الجلوس|الدرجة الكلية/.test(raw) && !nqSplitOpts(raw); return { k: nqUid(), on: !hdr, kind: "q", subj: "", text, options, correct: -1, ai: false, explain: "", skill: "", pi, box, imFull: image, imFig: null, image, split: 1 }; };
  const mkItem = async (q, page, pi) => {
    const box = nqBox(q.box), fig = nqBox(q.fig);
    const [imFull, imFig] = await Promise.all([box && page ? nqCrop(page, box) : null, fig && page ? nqCrop(page, fig) : null]);
    const opts = [0, 1, 2, 3].map(i => String((q.options || [])[i] == null ? "" : (q.options || [])[i]).trim());
    const c = Number.isInteger(+q.correct) && +q.correct >= 0 && +q.correct < 4 && opts[+q.correct] ? +q.correct : -1;
    const im = o.img === "none" ? null : o.img === "full" ? (imFull || imFig) : imFig;
    return { k: nqUid(), on: true, kind: "q", subj: q.subject ? (nqSubjOf(q.subject) || String(q.subject).trim()) : "", num: +q.num || undefined, text: String(q.text || "").trim(), options: opts, correct: c, ai: q.src === "ai" || mode === "gen", explain: String(q.explain || "").trim(), skill: q.skill || "", pi, box, fig, imFull, imFig, image: im };
  };
  const applyKey = (L, kt) => { if (!kt || !kt.trim() || !L) return L; const { m, seq } = nqParseKey(kt); let n = 0, si2 = 0; const qs = L.filter(x => x.kind !== "intro"); const res = L.map(x => { if (x.kind === "intro") return x; let v; const num = x.num || (qs.indexOf(x) + 1); const sm = x.subj && m[x.subj]; if (sm && sm[num] != null) v = sm[num]; else if (m["*"] && m["*"][num] != null && (!x.subj || !Object.keys(m).some(k => k !== "*"))) v = m["*"][num]; else if (seq.length && si2 < seq.length) v = seq[si2++].v; if (v != null && v >= 0 && x.options[v] !== undefined) { n++; return { ...x, correct: v, ai: false }; } return x; }); setAkMsg(n ? `✅ طُبّق مفتاح الإجابة على ${maAr(n)} سؤال` : "⚠️ لم يُطابق المفتاح أي سؤال — اكتبه مثل: 1-ب 2-ج 3-أ"); return res; };
  const run = async () => {
    setErr(""); setItems(null); setSum(null);
    if (mode === "daftar") {
      let d = null, pi = -1;
      pages.forEach((p, i) => { if (!d && p.dq) { d = p.dq; pi = i; } });
      if (!d && txt.trim()) d = nqDaftarParse(txt);
      if (!d) { setErr("لم أجد بيانات نموذج «دفتر لغتي» — ارفع ملف PDF الأصلي للنموذج كما هو، أو الصق محتوى ملف JSON في الخانة"); return; }
      setBusy("📗 قراءة النموذج بتنسيقه…");
      try {
        if (d.skills) Object.assign(NQ_SKC, d.skills);
        const all = []; const SECS = d.sections ? d.sections : [{ subject: d.subject, passage: d.passage, questions: d.questions }];
        for (const sc of SECS) { const sj = sc.subject ? (nqSubjOf(sc.subject) || String(sc.subject).trim()) : (d.subject || ""); const ps = sc.passage;
          if (ps) { const P0 = !d.sections && pi >= 0 ? pages[pi + (+ps.page || 0)] : null; let image = P0 && Array.isArray(ps.box) ? await nqCrop(P0, ps.box, 1400) : null; if (!image && ps.paras) image = await nqTextImg(ps); if (image) all.push({ k: nqUid(), on: true, kind: "intro", subj: sj, text: "", options: [], correct: -1, ai: false, explain: "", skill: "", pi: -1, image, imFull: image }); }
          sc.questions.forEach(q => { const opts = [0, 1, 2, 3].map(i => String((q.options || [])[i] == null ? "" : q.options[i]).trim()); const c = Number.isInteger(+q.correct) && +q.correct >= 0 && opts[+q.correct] ? +q.correct : -1; all.push({ k: nqUid(), on: true, kind: "q", subj: sj, num: +q.num || undefined, text: String(q.text || "").trim(), options: opts, correct: c, ai: false, explain: String(q.explain || "").trim(), skill: q.skill || "", pi: -1, box: null, imFull: null, imFig: null, image: typeof q.image === "string" && /^data:image\//.test(q.image) ? q.image : null, ...(+q.grade > 0 ? { grade: +q.grade } : {}) }); }); }
        if (d.title) setTplTitle(String(d.title)); if (d.sections) setTgt(-1);
        setItems(all);
      } catch (e) { setErr(e.message || String(e)); }
      setBusy(""); return;
    }
    if (mode === "split") {
      if (!selPages.length) { setErr("أضف ملف PDF أو صورة أولاً — التقسيم يعمل على الصفحات"); return; }
      if (selPages.some(x => x.p.tx && x.p.tx.length > 5)) {
        try {
          const st = await nqStruct(selPages, (a, n) => setBusy(`🧭 قراءة النموذج: صفحة ${maAr(a)} من ${maAr(n)}…`));
          if (st.some(x => x.kind === "q")) {
            const all = [];
            for (const x of st) { const pg = pages[x.pi]; const image = await nqCrop(pg, x.box, 1000); all.push({ k: nqUid(), on: true, kind: x.kind, subj: x.subj || "", num: x.num, text: x.kind === "q" ? (o.ptxt ? x.text : "") : "", options: x.kind === "q" ? (x.opts && x.opts.filter(Boolean).length >= 2 ? [0, 1, 2, 3].map(q => x.opts[q] || "") : letters(o.nopt)) : [], correct: -1, ai: false, explain: "", skill: "", pi: x.pi, box: x.box, imFull: image, imFig: null, image, split: 1 }); }
            setItems(applyKey(all, akey)); setBusy(""); return;
          }
        } catch (e) { setErr(e.message || String(e)); }
      }
      const all = []; for (let j = 0; j < selPages.length; j++) { const { p, i } = selPages[j]; setBusy(`✂️ تقسيم الصفحة ${maAr(j + 1)} من ${maAr(selPages.length)}…`); try { const boxes = await nqSplit(p, o.how); for (const b of boxes) all.push(await splitItem(p, i, b)); } catch (e) { setErr(e.message || String(e)); } }
      setItems(applyKey(all, akey)); setBusy(""); if (!all.length) setErr("لم تُكتشف أسئلة — جرّب طريقة تقسيم أخرى أو أضف الأسئلة يدوياً بالقص"); return;
    }
    if (!nqKey()) { setHasKey(false); setErr("أدخل مفتاح الذكاء الاصطناعي أعلاه أولاً، أو استخدم «تقسيم بدون ذكاء اصطناعي»"); return; }
    if (!selPages.length && !txt.trim()) { setErr("أضف ملف PDF أو صورة أو الصق نصاً أولاً"); return; }
    try {
      if (mode === "extract") {
        const P = `استخرج كل أسئلة الاختيار من متعدد (وأسئلة صح وخطأ) الموجودة ${selPages.length ? "في صورة الصفحة المرفقة" : "في النص التالي"} كما هي بدقة دون تغيير صياغتها.
${NQ_MX_RULE}
أعد JSON فقط بدون أي نص آخر بهذا الشكل:
[{"num":1,"subject":"اسم المادة كما في الصفحة","text":"نص السؤال كاملاً","options":["","","",""],"correct":0,"src":"page","explain":""${selPages.length ? ',"box":[0.05,0.1,0.95,0.3],"fig":null' : ""}}]
القواعد:
- options: الخيارات بالترتيب بدون الحروف أو الأرقام (أ، ب، ج، د). لسؤال صح وخطأ ضع ["صح","خطأ","",""].
- correct: رقم الخيار الصحيح (0-3) إذا كان محدداً في المصدر (مظلل أو عليه علامة أو في مفتاح الإجابة) مع "src":"page". ${o.solve ? 'إذا لم يكن محدداً فحلّ السؤال بنفسك بدقة وضع رقم إجابتك مع "src":"ai" واكتب في explain شرحاً مختصراً للحل.' : "إذا لم يكن محدداً ضع -1."}
${selPages.length ? `- box: مستطيل يحيط بالسؤال كاملاً مع خياراته ورسومه، كنسب من عرض وارتفاع الصورة [x1,y1,x2,y2] بين 0 و1، x من يسار الصورة وy من أعلاها.
- fig: مستطيل الرسم أو الشكل أو الجدول أو الصورة التابعة للسؤال بنفس الطريقة إن وُجد، وإلا null.
` : ""}- اكتب الرموز والمعادلات الرياضية بنص واضح (س²، √، ½، ×، ÷).
- تجاهل الترويسة (المملكة، الوزارة، الإدارة، المدرسة) وخانات اسم الطالب والفصل والدرجة والتعليمات وأرقام الصفحات — لا تعتبرها أسئلة.
- num رقم السؤال كما في الورقة، وsubject المادة التي ينتمي إليها السؤال إن ظهرت (رياضيات/علوم/لغة عربية...).
- إذا لم توجد أسئلة أعد [].${selPages.length ? "" : "\n\nالنص:\n" + txt.slice(0, 30000)}`;
        const all = [];
        if (selPages.length) { for (let j = 0; j < selPages.length; j++) { const { p, i } = selPages[j]; setBusy(`🔍 قراءة أسئلة الصفحة ${maAr(j + 1)} من ${maAr(selPages.length)} بالذكاء الاصطناعي…`); const arr = nqJSON(await nqAI(P, { images: [p.src], max: 8000 })); for (const q of (Array.isArray(arr) ? arr : arr.questions || [])) if (q && (q.text || q.box)) all.push(await mkItem(q, p, i)); setItems([...all]); } }
        else { setBusy("🔍 استخراج الأسئلة من النص…"); const arr = nqJSON(await nqAI(P, { max: 8000 })); for (const q of (Array.isArray(arr) ? arr : arr.questions || [])) if (q && q.text) all.push(await mkItem(q, null, -1)); }
        setItems(applyKey(all, akey)); if (!all.length) setErr("لم يُعثر على أسئلة — جرّب «توليد أسئلة من المحتوى» أو صورة أوضح");
      } else {
        const imgs = selPages.slice(0, 6);
        setBusy(`✨ تحليل ${imgs.length ? maAr(imgs.length) + " صفحة" : "النص"} وتوليد ${maAr(o.n)} سؤالاً…`);
        const P = `أنت معلم سعودي خبير في إعداد أسئلة اختبارات نافس الوطنية للمرحلة المتوسطة. حلّل محتوى ${imgs.length ? "الصفحات المرفقة" : "النص التالي"} بعناية، ثم أنشئ ${o.n} سؤالاً اختيار من متعدد في مادة «${subjects[tgt] || ""}»${o.grade ? " للصف " + o.grade : ""} بمستوى ${o.lv}${o.focus ? "، مع التركيز على: " + o.focus : ""}، تقيس الفهم والتطبيق والاستدلال وتعتمد على هذا المحتوى فقط.
${NQ_MX_RULE}
أعد JSON فقط بدون أي نص آخر بهذا الشكل:
{"summary":"تحليل مختصر للمحتوى: الموضوع والأفكار الرئيسية في سطرين أو ثلاثة","skills":["مهارة 1","مهارة 2"],"questions":[{"text":"","options":["","","",""],"correct":0,"explain":"شرح مختصر للإجابة","skill":"المهارة المقيسة"${imgs.length ? ',"page":1,"fig":null' : ""}}]}
- نوّع موضع الإجابة الصحيحة، وخيارات خاطئة معقولة (مشتتات جيدة).${imgs.length ? "\n- page: رقم الصفحة المرفقة التي يعتمد عليها السؤال (1 للأولى). fig: إذا احتاج السؤال إلى رؤية شكل أو رسم أو جدول من الصفحة فضع مستطيله [x1,y1,x2,y2] كنسب بين 0 و1 من عرض وارتفاع الصورة (x من اليسار وy من الأعلى)، وإلا null." : ""}${txt.trim() ? "\n\n" + (imgs.length ? "ملاحظات/نص إضافي:\n" : "النص:\n") + txt.slice(0, 30000) : ""}`;
        const d = nqJSON(await nqAI(P, { images: imgs.map(x => x.p.src), max: 8000 }));
        const qs = Array.isArray(d) ? d : d.questions || []; const all = [];
        for (const q of qs) { if (!q || !q.text) continue; const ix = imgs[Math.max(0, Math.min(imgs.length - 1, (+q.page || 1) - 1))]; all.push(await mkItem({ ...q, box: null }, ix ? ix.p : null, ix ? ix.i : -1)); }
        setSum(Array.isArray(d) ? null : { s: d.summary || "", k: Array.isArray(d.skills) ? d.skills : [] }); setItems(all); if (!all.length) setErr("لم يُنشأ أي سؤال — أعد المحاولة");
      }
    } catch (e) { setErr(e.message || String(e)); }
    setBusy("");
  };
  const set = (k, f, v) => setItems(L => L.map(x => x.k === k ? { ...x, [f]: v } : x));
  const merge = async n => { const a = items[n], b = items[n + 1]; if (!a || !b || a.pi !== b.pi || !a.box || !b.box) return; const box = [Math.min(a.box[0], b.box[0]), Math.min(a.box[1], b.box[1]), Math.max(a.box[2], b.box[2]), Math.max(a.box[3], b.box[3])]; const im = await nqCrop(pages[a.pi], box, 900); const t = [a.text, b.text].filter(Boolean).join("\n"); setItems(L => { const c = [...L]; c.splice(n, 2, { ...a, box, image: im, imFull: im, text: t }); return c; }); };
  const addManual = pi => setCrop({ k: null, pg: pages[pi], pi, init: null });
  const ok = (items || []).filter(x => x.on); const okQ = ok.filter(x => x.kind !== "intro");
  const subjOf = x => tgt >= 0 ? subjects[tgt] : (x.subj || subjects[si] || subjects[0] || "عام");
  const allSubj = [...new Set([...subjects, ...(items || []).map(x => x.subj).filter(Boolean)])];
  const add = () => { const G = new Map(); ok.forEach(x => { const n = subjOf(x); if (!G.has(n)) G.set(n, { name: n, qs: [], intro: [] }); const g = G.get(n); if (x.kind === "intro") { if (x.image) g.intro.push(x.image); return; } g.qs.push({ id: nqUid(), text: x.text, image: x.image || null, options: x.options, correct: x.correct, grade: x.grade || +o.g || 2, feedback: x.explain ? nqEscT(x.explain) : "", ...(x.ai ? { aiAns: 1 } : {}), ...(x.skill ? { skill: x.skill } : {}) }); }); onAdd([...G.values()], { title: tplTitle }); };
  const B = (on, c = "#1d4ed8") => ({ padding: "5px 10px", borderRadius: 8, border: `2px solid ${on ? c : "#e2e8f0"}`, background: on ? c : "#fff", color: on ? "#fff" : "#475569", fontWeight: 800, fontSize: 12, cursor: "pointer" });
  const SEL = { width: "auto", maxWidth: "100%", padding: "5px 8px" };
  const MODES = [["daftar", "📗 نموذج جاهز / قالب أسئلة (JSON)", "يقرأ نماذج «دفتر لغتي» وقوالب الأسئلة الجاهزة (ملف .json) كما هي: الأسئلة بصورها ورسوماتها ومهاراتها وإجاباتها وشرحها — بدون ذكاء اصطناعي"], ["split", "🧭 قراءة النموذج الجاهز", "بدون ذكاء اصطناعي — يتجاوز الترويسة وخانات الاسم والفصل، ويتعرّف على المواد وأرقام الأسئلة والخيارات"], ["extract", "🔍 قراءة الأسئلة بالذكاء الاصطناعي", "يقرأ نص كل سؤال وخياراته وصورته ويقترح الإجابة"], ["gen", "✨ تحليل الصفحة وتوليد أسئلة", "يحلل الدرس/الصفحة وينشئ أسئلة جديدة بأسلوب نافس"]];
  return <div className="nq-modal" style={{ alignItems: "flex-start", overflowY: "auto", overflowX: "hidden" }} onPaste={e => { const it = Array.from(e.clipboardData.items || []).filter(i => i.type.startsWith("image/")); if (it.length) { e.preventDefault(); addFiles(it.map(i => i.getAsFile())); } }}>
    <div className="nq-card" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr)", gap: 12, maxWidth: 880, width: "100%", margin: "10px auto", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><b style={{ fontSize: 18, color: "#1e3a8a", flex: "1 1 220px" }}>📥 استيراد الأسئلة وتحليل الصفحات</b><button className="nq-b nq-ghost" onClick={onClose} disabled={!!busy}>✕ إغلاق</button></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 8 }}>
        <button className="nq-b nq-blue" onClick={() => fr.current && fr.current.click()} disabled={!!busy}>📄 اختيار ملف PDF أو صور</button>
        <button className="nq-b" style={{ background: "#e0e7ff", color: "#3730a3" }} onClick={pasteClip} disabled={!!busy}>📋 لصق صورة / لقطة شاشة</button>
        <input ref={fr} type="file" accept="application/pdf,image/*,.json,application/json" multiple hidden onChange={e => { addFiles(e.target.files); e.target.value = ""; }} />
      </div>
      {pages.length > 0 && <div style={{ minWidth: 0 }}><div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6, flexWrap: "wrap" }}><b style={{ fontSize: 13.5 }}>الصفحات ({maAr(selPages.length)} محددة من {maAr(pages.length)})</b><button style={B(false)} onClick={() => setSel({})}>تحديد الكل</button><button style={B(false)} onClick={() => setSel(Object.fromEntries(pages.map((_, i) => [i, false])))}>إلغاء الكل</button><button style={B(false, "#dc2626")} onClick={() => { setPages([]); setSel({}); setItems(null); }}>🗑 مسح</button></div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, maxWidth: "100%" }}>{pages.map((p, i) => { const on = sel[i] !== false; return <div key={i} onClick={() => setSel(S => ({ ...S, [i]: !on ? undefined : false }))} style={{ flex: "0 0 104px", width: 104, maxWidth: 104, boxSizing: "border-box", cursor: "pointer", border: `3px solid ${on ? "#2563eb" : "#e2e8f0"}`, borderRadius: 10, padding: 3, background: on ? "#eff6ff" : "#fff", opacity: on ? 1 : .55 }}><img src={p.src} alt="" style={{ width: "100%", height: 120, objectFit: "contain", background: "#fff", borderRadius: 7, display: "block" }} /><div style={{ fontSize: 10.5, fontWeight: 800, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{on ? "✓ " : ""}ص{maAr(i + 1)}</div></div>; })}</div></div>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 8 }}>{MODES.map(([k, l, d]) => <button key={k} onClick={() => { setMode(k); setErr(""); }} style={{ textAlign: "right", padding: "10px 12px", borderRadius: 12, border: `2.5px solid ${mode === k ? "#2563eb" : "#e2e8f0"}`, background: mode === k ? "#eff6ff" : "#fff", cursor: "pointer", minWidth: 0 }}><b style={{ fontSize: 14, color: mode === k ? "#1d4ed8" : "#334155" }}>{l}</b><div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700, lineHeight: 1.6 }}>{d}</div></button>)}</div>
      {mode !== "split" && mode !== "daftar" && <NqKeyBox compact onChange={setHasKey} />}
      {mode !== "split" && <textarea className="nq-inp" style={{ minHeight: 64, boxSizing: "border-box", width: "100%" }} value={txt} onChange={e => setTxt(e.target.value)} placeholder={mode === "daftar" ? "اختياري: الصق هنا محتوى ملف JSON للنموذج إن لم ترفع ملف PDF الأصلي" : mode === "gen" ? "اختياري: الصق نص الدرس هنا لتوليد أسئلة منه (أو اعتمد على الصفحات المختارة)" : "اختياري: الصق نص الأسئلة المنسوخ من PDF / Word بدلاً من الصفحات"} />}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", fontSize: 13, fontWeight: 800, background: "#f8fafc", borderRadius: 12, padding: "10px 12px", minWidth: 0 }}>
        <label>المادة: <select className="nq-inp" style={SEL} value={tgt} onChange={e => setTgt(+e.target.value)}><option value={-1}>🧭 تلقائي من الملف (لكل صفحة مادتها)</option>{subjects.map((s, i) => <option key={i} value={i}>{s}</option>)}</select></label>
        <label>درجة السؤال: <input className="nq-inp" type="number" min={1} style={{ width: 60, padding: "5px 8px" }} value={o.g} onChange={e => setO({ ...o, g: +e.target.value || 1 })} /></label>
        {mode === "split" && <>
          <label>طريقة التقسيم: <select className="nq-inp" style={SEL} value={o.how} onChange={e => setO({ ...o, how: e.target.value })}><option value="auto">تلقائي</option><option value="lines">حسب خطوط الجدول</option><option value="gaps">حسب المسافات الفارغة</option></select></label>
          <label>عدد الخيارات: <select className="nq-inp" style={SEL} value={o.nopt} onChange={e => setO({ ...o, nopt: +e.target.value })}><option value={4}>٤ (أ ب ج د)</option><option value={3}>٣</option><option value={2}>صح / خطأ</option></select></label>
          {pages.some(p => p.tx && p.tx.length) && <label style={{ display: "flex", gap: 5, alignItems: "center" }}><input type="checkbox" checked={!!o.ptxt} onChange={e => setO({ ...o, ptxt: e.target.checked ? 1 : 0 })} /> نسخ نص السؤال من الملف (الصورة تبقى)</label>}
        </>}
        {mode === "extract" && <>
          <label style={{ display: "flex", gap: 5, alignItems: "center" }}><input type="checkbox" checked={!!o.solve} onChange={e => setO({ ...o, solve: e.target.checked ? 1 : 0 })} /> حلّ الأسئلة التي لا تظهر إجابتها</label>
          {selPages.length > 0 && <label>صورة السؤال: <select className="nq-inp" style={SEL} value={o.img} onChange={e => setO({ ...o, img: e.target.value })}><option value="auto">الشكل/الرسم فقط</option><option value="full">السؤال كاملاً كما في الملف</option><option value="none">بدون صور</option></select></label>}
        </>}
        {mode === "gen" && <>
          <label>العدد: <input className="nq-inp" type="number" min={1} max={30} style={{ width: 60, padding: "5px 8px" }} value={o.n} onChange={e => setO({ ...o, n: Math.max(1, Math.min(30, +e.target.value || 1)) })} /></label>
          <select className="nq-inp" style={SEL} value={o.lv} onChange={e => setO({ ...o, lv: e.target.value })}>{["سهل", "متوسط", "متقدم", "متنوع"].map(x => <option key={x}>{x}</option>)}</select>
          <select className="nq-inp" style={SEL} value={o.grade} onChange={e => setO({ ...o, grade: e.target.value })}><option value="">كل الصفوف</option>{MA_LV.map(l => <option key={l.n} value={l.n}>{l.n}</option>)}</select>
          <input className="nq-inp" style={{ flex: "1 1 160px", minWidth: 0, padding: "5px 8px" }} value={o.focus} onChange={e => setO({ ...o, focus: e.target.value })} placeholder="تركيز اختياري (مهارة/فكرة)" />
        </>}
      </div>
      {mode !== "gen" && mode !== "daftar" && <details style={{ background: "#fefce8", border: "1.5px solid #fde68a", borderRadius: 12, padding: "8px 12px" }} open={!!akey}>
        <summary style={{ cursor: "pointer", fontWeight: 900, color: "#854d0e", fontSize: 13.5 }}>🔑 مفتاح الإجابة (اختياري — يبقى مخفياً عن الطلاب ويُصحَّح به تلقائياً)</summary>
        <textarea className="nq-inp" style={{ minHeight: 60, marginTop: 8, width: "100%", boxSizing: "border-box" }} value={akey} onChange={e => setAkey(e.target.value)} placeholder={"مثال: 1-ب 2-ج 3-أ 4-د …\nأو لكل مادة سطر:\nرياضيات: 1-ب 2-ج 3-أ\nعلوم: 1-د 2-أ\nأو الحروف فقط بالترتيب: ب ج أ د ب …"} />
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 6 }}><button className="nq-b" style={{ background: "#ca8a04", color: "#fff", padding: "6px 14px", fontSize: 13 }} disabled={!items || !akey.trim()} onClick={() => setItems(L => applyKey(L, akey))}>تطبيق المفتاح على الأسئلة</button>{akMsg && <span style={{ fontSize: 12.5, fontWeight: 800, color: akMsg.startsWith("✅") ? "#166534" : "#b45309" }}>{akMsg}</span>}</div>
      </details>}
      <button className="nq-b" style={{ background: mode === "split" ? "linear-gradient(135deg,#0f766e,#2563eb)" : "linear-gradient(135deg,#7c3aed,#2563eb)", color: "#fff", fontSize: 15 }} disabled={!!busy} onClick={run}>{busy || (mode === "daftar" ? "📗 استورد النموذج بتنسيقه ومهاراته" : mode === "split" ? "🧭 اقرأ النموذج واستخرج الأسئلة" : mode === "extract" ? "🔍 اقرأ الأسئلة بالذكاء الاصطناعي" : "✨ حلّل وولّد الأسئلة")}</button>
      {busy && <div className="nq-pbar"><div className="nq-pfill" style={{ width: "100%", background: "linear-gradient(90deg,#7c3aed,#2563eb,#7c3aed)", backgroundSize: "200% 100%", animation: "nqSh 1.2s linear infinite" }} /></div>}
      {err && <div style={{ color: "#dc2626", fontWeight: 800, fontSize: 13, background: "#fef2f2", borderRadius: 10, padding: "8px 12px" }}>⚠️ {err}</div>}
      {sum && (sum.s || sum.k.length > 0) && <div style={{ background: "linear-gradient(135deg,#f5f3ff,#eff6ff)", border: "2px solid #c4b5fd", borderRadius: 12, padding: "10px 14px" }}><b style={{ color: "#6d28d9" }}>🧠 تحليل المحتوى</b><div style={{ fontSize: 13.5, lineHeight: 1.8, marginTop: 4 }}>{sum.s}</div>{sum.k.length > 0 && <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 6 }}>{sum.k.map((k, i) => <span key={i} className="nq-badge" style={{ background: "#ede9fe", color: "#5b21b6" }}>{k}</span>)}</div>}</div>}
      {items && <>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><b style={{ flex: "1 1 200px", color: "#1e3a8a" }}>📝 راجع الأسئلة قبل الإضافة ({maAr(okQ.length)} سؤال{ok.length > okQ.length ? ` + ${maAr(ok.length - okQ.length)} نص` : ""})</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>⚠️ {maAr(okQ.filter(x => x.correct < 0).length)} بلا إجابة{items.some(x => x.ai) ? ` • 🤖 ${maAr(items.filter(x => x.on && x.ai && x.correct >= 0).length)} مقترحة` : ""}</span>
          {selPages.length > 0 && <select className="nq-inp" style={{ ...SEL, fontSize: 12.5 }} value="" onChange={e => e.target.value !== "" && addManual(+e.target.value)}><option value="">➕ إضافة سؤال بالقص من صفحة…</option>{pages.map((p, i) => <option key={i} value={i}>الصفحة {maAr(i + 1)}</option>)}</select>}</div>
        {tgt < 0 && items.some(x => x.subj) && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{[...new Set(items.map(x => x.subj || "—"))].map(n => <span key={n} className="nq-badge" style={{ background: "#eff6ff", color: "#1d4ed8", fontSize: 12.5 }}>📚 {n}: {maAr(items.filter(x => (x.subj || "—") === n && x.on && x.kind !== "intro").length)} سؤال{items.some(x => (x.subj || "—") === n && x.kind === "intro") ? " + نص قراءة" : ""}</span>)}</div>}
        {mode === "split" && items.length > 0 && <div style={{ fontSize: 12.5, color: "#0f766e", fontWeight: 800, background: "#f0fdfa", border: "1.5px solid #99f6e4", borderRadius: 10, padding: "7px 12px", lineHeight: 1.8 }}>💡 راجع الأسئلة: ألغِ تحديد أي جزء ليس سؤالاً، واستخدم «⬇ دمج مع التالي» إذا انقسم السؤال وخياراته إلى جزأين، و«✂️ قص يدوي» لتعديل حدود أي سؤال. ثم اضغط الدائرة أمام الإجابة الصحيحة.</div>}
        {items.map((x, n) => { const pg = pages[x.pi]; const nx = items[n + 1]; return <div key={x.k} style={{ border: `2px solid ${!x.on ? "#e2e8f0" : x.correct < 0 ? "#fbbf24" : "#bfdbfe"}`, borderRadius: 14, padding: 12, opacity: x.on ? 1 : .5, background: "#fff", minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}><label style={{ display: "flex", gap: 6, alignItems: "center", fontWeight: 900, color: x.kind === "intro" ? "#7c3aed" : "#1d4ed8" }}><input type="checkbox" checked={x.on} onChange={e => set(x.k, "on", e.target.checked)} /> {x.kind === "intro" ? "📖 نص قراءة / مقدمة تُعرض للطالب أعلى أسئلة المادة" : `سؤال ${maAr(x.num || n + 1)}`}</label>{x.skill && x.kind !== "intro" && <NqSkill s={x.skill} />}{tgt < 0 && <select className="nq-inp" style={{ width: "auto", padding: "2px 6px", fontSize: 12 }} value={x.subj || ""} onChange={e => { const v = e.target.value === "__n" ? (window.prompt("اسم المادة:") || "").trim() : e.target.value; if (v || e.target.value === "") set(x.k, "subj", v); }}><option value="">— المادة —</option>{allSubj.map(z => <option key={z} value={z}>{z}</option>)}<option value="__n">＋ مادة أخرى…</option></select>}{pg && <small style={{ color: "#94a3b8", fontWeight: 700 }}>ص{maAr(x.pi + 1)}</small>}{x.skill && <span className="nq-badge" style={{ background: "#f0fdf4", color: "#166534" }}>{x.skill}</span>}{x.kind === "intro" ? null : x.correct < 0 ? <span className="nq-badge" style={{ background: "#fffbeb", color: "#b45309" }}>⚠️ حدّد الإجابة الصحيحة</span> : x.ai ? <span className="nq-badge" style={{ background: "#f5f3ff", color: "#6d28d9" }}>🤖 إجابة مقترحة — راجعها</span> : <span className="nq-badge" style={{ background: "#dcfce7", color: "#166534" }}>✓ محددة</span>}</div>
          {pg && <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 6 }}>{x.imFig && <button style={B(x.image === x.imFig)} onClick={() => set(x.k, "image", x.imFig)}>🖼 الشكل</button>}{x.imFull && !x.split && <button style={B(x.image === x.imFull)} onClick={() => set(x.k, "image", x.imFull)}>📄 السؤال كاملاً</button>}<button style={B(false, "#7c3aed")} onClick={() => setCrop({ k: x.k, pg, init: x.box || x.fig })}>✂️ قص يدوي</button>{nx && nx.pi === x.pi && x.box && nx.box && <button style={B(false, "#0f766e")} onClick={() => merge(n)}>⬇ دمج مع التالي</button>}{x.image && <button style={B(false, "#dc2626")} onClick={() => set(x.k, "image", null)}>✕ بدون صورة</button>}</div>}
          {x.image && <img src={x.image} alt="" style={{ maxWidth: "100%", maxHeight: 260, objectFit: "contain", borderRadius: 8, border: "1px solid #e2e8f0", marginBottom: 6, display: "block" }} />}
          {x.kind !== "intro" && <><textarea className="nq-inp" style={{ minHeight: 42, marginBottom: 6, width: "100%", boxSizing: "border-box" }} value={x.text} onChange={e => set(x.k, "text", e.target.value)} placeholder={x.image ? "نص السؤال (اختياري — السؤال ظاهر في الصورة)" : "نص السؤال"} />
          <div style={{ display: "grid", gap: 4 }}>{x.options.map((op, oi) => <div key={oi} style={{ display: "flex", gap: 7, alignItems: "center", minWidth: 0 }}><button onClick={() => set(x.k, "correct", oi)} title="الإجابة الصحيحة" style={{ width: 28, height: 28, borderRadius: "50%", border: `2.5px solid ${x.correct === oi ? "#166534" : "#cbd5e1"}`, background: x.correct === oi ? "#166534" : "#fff", color: "#fff", fontWeight: 900, cursor: "pointer", flexShrink: 0, fontSize: 12 }}>{x.correct === oi ? "✓" : ""}</button><b style={{ minWidth: 16, color: "#94a3b8" }}>{["أ", "ب", "ج", "د"][oi]}</b><input className="nq-inp" style={{ flex: 1, minWidth: 0, padding: "6px 10px", borderColor: x.correct === oi ? "#86efac" : "#e2e8f0" }} value={op} onChange={e => set(x.k, "options", x.options.map((v, j) => j === oi ? e.target.value : v))} placeholder="(فارغ = غير مستخدم)" /></div>)}</div>
          <textarea className="nq-inp" style={{ minHeight: 34, marginTop: 6, width: "100%", boxSizing: "border-box", background: "#faf5ff", borderColor: "#e9d5ff", fontSize: 13 }} value={x.explain} onChange={e => set(x.k, "explain", e.target.value)} placeholder="💡 تغذية راجعة للطالب (اختياري) — تظهر له بعد إنهاء الاختبار" /></>}
        </div>; })}
        <div style={{ position: "sticky", bottom: 0, background: "#fff", paddingTop: 8, display: "flex", gap: 8 }}><button className="nq-b nq-green" style={{ flex: 1, fontSize: 15 }} disabled={!okQ.length && !ok.length} onClick={add}>✓ إضافة {maAr(okQ.length)} سؤال{tgt >= 0 ? ` إلى «${subjects[tgt]}»` : ` في ${maAr(new Set(ok.map(subjOf)).size)} مادة`}</button></div>
      </>}
    </div>
    {crop && <NqCropper page={crop.pg} init={crop.init} onClose={() => setCrop(null)} onDone={async b => { if (crop.k) { const d = await nqCrop(crop.pg, b, 900); if (d) setItems(L => L.map(x => x.k === crop.k ? { ...x, image: d, imFull: x.split ? d : x.imFull, box: b } : x)); } else { const it = await splitItem(crop.pg, crop.pi, b); setItems(L => [...(L || []), it]); } setCrop(null); }} />}
  </div>;
}


function NqMathAudit({ exams, onBack, onEdit }) {
  const [fl, setFl] = useState(""); const [sub, setSub] = useState(""); const [n, setN] = useState(40);
  const R = React.useMemo(() => { const rows = []; maArr(exams).forEach(e => nqSubs(e).forEach(s => s.questions.forEach((q, i) => {
    const m = nqM(s.name); const T = [q.text, ...q.options].map(t => String(t || ""));
    const f = [...new Set(T.flatMap(t => mthScan(t, m)))]; const opts = q.options.filter(o => String(o || "").trim());
    const dup = new Set(opts.map(o => mthHtml(o, { math: m }).replace(/\s/g, ""))).size < opts.length;
    rows.push({ e, s: s.name, i, q, m, f, dup, bad: nqQBad(q), img: !!q.image && !String(q.text || "").trim() }); }))); return rows; }, [exams]);
  const subs = [...new Set(R.map(r => r.s))];
  const base = R.filter(r => !sub || r.s === sub);
  const cnt = k => base.filter(r => r.f.includes(k)).length;
  const flagged = base.filter(r => r.f.length), list = base.filter(r => fl === "dup" ? r.dup : fl === "bad" ? r.bad : fl === "img" ? r.img : fl ? r.f.includes(fl) : (r.f.length || r.dup || r.bad));
  const box = (ic, v, t, c) => <div style={{ background: "#fff", border: `2px solid ${c}33`, borderRadius: 14, padding: "10px 12px", textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: c }}>{maAr(v)}</div><div style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>{ic} {t}</div></div>;
  const chip = (k, t, v, c = "#1d4ed8") => <button key={k} className="nq-b" onClick={() => { setFl(fl === k ? "" : k); setN(40); }} style={{ padding: "6px 12px", fontSize: 12.5, background: fl === k ? c : "#fff", color: fl === k ? "#fff" : c, border: `1.5px solid ${c}` }}>{t} <b>({maAr(v)})</b></button>;
  return <div className="grid gap-3">
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}><button className="nq-b nq-ghost" onClick={onBack}>→ رجوع</button><b style={{ fontSize: 18, color: "#1e3a8a" }}>🔢 فحص الرموز الرياضية وتقييم النماذج</b></div>
    <div className="nq-card" style={{ background: "linear-gradient(180deg,#eff6ff,#fff)", border: "2px solid #bfdbfe", fontSize: 13.5, fontWeight: 700, lineHeight: 1.9, color: "#1e293b" }}>
      يعرض الموقع الآن كل الأسئلة بصيغة المنهج السعودي تلقائيًا: <b>الأرقام عربية</b>، و<b>الأس يسار الأساس</b>، والكسر رأسي، والجذر بخط علوي، والمتغيرات س ، ص في الرياضيات. هنا ترى ما كان مكتوبًا بخلاف ذلك وكيف يظهر الآن.
      <div style={{ color: "#166534", marginTop: 4 }}>✓ التنسيق عند العرض فقط: لا تتغير الأسئلة المحفوظة، ولا إجابات الطلاب، ولا درجاتهم أو نتائجهم السابقة.</div></div>
    {subs.length > 1 && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{["", ...subs].map(x => <button key={x || "all"} className={`nq-tab ${sub === x ? "on" : ""}`} onClick={() => { setSub(x); setN(40); }}>{x || "كل المواد"}</button>)}</div>}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 8 }}>
      {box("📝", base.length, "سؤالاً في النماذج", "#1e3a8a")}{box("🔢", flagged.length, "سؤالاً صُحّحت رموزه تلقائيًا", "#2563eb")}{box("🖼️", base.filter(r => r.img).length, "سؤالاً مصوّرًا (لا يُعدَّل)", "#7c3aed")}{box("⚠️", base.filter(r => r.bad || r.dup).length, "سؤالاً يحتاج مراجعة المعلم", "#d97706")}
    </div>
    <div className="nq-card" style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ fontSize: 13, marginLeft: 4 }}>تصفية:</b>
      {Object.keys(MX_FLAG).map(k => cnt(k) ? chip(k, MX_FLAG[k], cnt(k)) : null)}
      {chip("dup", "خيارات متكررة", base.filter(r => r.dup).length, "#d97706")}{chip("bad", "سؤال غير مكتمل", base.filter(r => r.bad).length, "#dc2626")}{chip("img", "أسئلة مصوّرة", base.filter(r => r.img).length, "#7c3aed")}
    </div>
    {!list.length && <div className="nq-card" style={{ textAlign: "center", color: "#166534", fontWeight: 900, padding: 26 }}>✅ لا توجد أسئلة في هذا التصنيف</div>}
    {list.slice(0, n).map((r, k) => <div key={k} className="nq-card" style={{ padding: "12px 14px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 8, fontSize: 12.5, fontWeight: 800, color: "#475569" }}>
        <span>📄 {r.e.title}</span><span>•</span><span>{r.s}</span><span>•</span><span>سؤال {maAr(r.i + 1)}</span><span className="nb-sp" style={{ flex: 1 }} />
        {r.f.map(x => <span key={x} style={{ background: "#dbeafe", color: "#1e40af", borderRadius: 99, padding: "2px 9px", fontSize: 11.5 }}>{MX_FLAG[x]}</span>)}
        {r.dup && <span style={{ background: "#fef3c7", color: "#92400e", borderRadius: 99, padding: "2px 9px", fontSize: 11.5 }}>خياران متطابقان</span>}
        {r.bad && <span style={{ background: "#fee2e2", color: "#991b1b", borderRadius: 99, padding: "2px 9px", fontSize: 11.5 }}>{r.bad}</span>}
        {r.img && <span style={{ background: "#ede9fe", color: "#5b21b6", borderRadius: 99, padding: "2px 9px", fontSize: 11.5 }}>صورة: راجع رموزها بالنظر</span>}
        <button className="nq-b nq-ghost" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => onEdit(r.e)}>✏️ فتح النموذج</button></div>
      {r.img && <img src={r.q.image} alt="" style={{ width: "100%", maxHeight: 200, objectFit: "contain", borderRadius: 8, marginBottom: 8, background: "#fff" }} />}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 10 }}>
        <div style={{ background: "#fef2f2", borderRadius: 10, padding: "8px 12px" }}><small style={{ color: "#991b1b", fontWeight: 800 }}>كما كُتب في النموذج</small><div style={{ fontWeight: 700, lineHeight: 1.9, color: "#7f1d1d" }}>{r.q.text || "—"}</div><div style={{ fontSize: 13, color: "#7f1d1d", lineHeight: 1.9 }}>{r.q.options.map((o, j) => o ? <span key={j} style={{ marginLeft: 12, fontWeight: +r.q.correct === j ? 900 : 600 }}>{["أ", "ب", "ج", "د"][j]}) {o}{+r.q.correct === j ? " ✓" : ""}</span> : null)}</div></div>
        <div style={{ background: "#eff6ff", borderRadius: 10, padding: "8px 12px" }}><small style={{ color: "#1d4ed8", fontWeight: 800 }}>كما يظهر الآن للطالب</small><div style={{ fontWeight: 800, lineHeight: 2, color: "#1e3a8a", fontSize: 15.5 }}>{r.q.text ? <Mth t={r.q.text} math={r.m} /> : "—"}</div><div style={{ fontSize: 14, color: "#1e3a8a", lineHeight: 2.1 }}>{r.q.options.map((o, j) => o ? <span key={j} style={{ marginLeft: 14, fontWeight: +r.q.correct === j ? 900 : 700 }}>{["أ", "ب", "ج", "د"][j]}) <Mth t={o} math={r.m} />{+r.q.correct === j ? " ✓" : ""}</span> : null)}</div></div>
      </div></div>)}
    {list.length > n && <button className="nq-b nq-ghost" onClick={() => setN(n + 60)}>عرض المزيد ({maAr(list.length - n)})</button>}
  </div>;
}


const NQ_LIVE = "school-nq-live";

const nqClock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : String(m)) + ":" + String(x).padStart(2, "0"); };

function NqTimerBar({ left, total, label, small }) { const p = total ? Math.max(0, Math.min(100, left / total * 100)) : 0; const c = p > 50 ? "#16a34a" : p > 20 ? "#d97706" : "#dc2626"; const hot = p <= 20;
  return <div style={{ position: "sticky", top: small ? 120 : 66, zIndex: 40, borderRadius: 14, padding: small ? "8px 12px" : "10px 14px", background: hot ? "linear-gradient(135deg,#7f1d1d,#dc2626)" : "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff", boxShadow: "0 10px 24px -14px #0f172a", animation: hot ? "nqPulse 1s infinite" : undefined }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ fontSize: small ? 18 : 22 }}>{hot ? "⏰" : "⏱️"}</span><span style={{ flex: 1, fontSize: 12.5, fontWeight: 800, opacity: .9 }}>{label}</span><b dir="ltr" style={{ fontSize: small ? 20 : 26, fontVariantNumeric: "tabular-nums", letterSpacing: 1 }}>{nqClock(left)}</b></div>
    <div style={{ height: 6, borderRadius: 9, background: "rgba(255,255,255,.2)", marginTop: 6, overflow: "hidden" }}><div style={{ height: "100%", width: p + "%", background: hot ? "#fde68a" : c, borderRadius: 9, transition: "width .25s linear" }} /></div></div>; }

function NqQuiz({ exam, answers, setAnswers, onSubmit, onBack, skey }) {
  const tMin = +exam.tMin || 0, tQ = +exam.tQ || 0, timed = tMin > 0 || tQ > 0;
  const subs = nqSubs(exam).filter(s => s.questions.length); const flat = React.useMemo(() => subs.flatMap((s, si) => s.questions.map((q, qi) => ({ q, s, si, qi }))), [exam]);
  const LK = "nq-run-" + exam.id + "-" + (skey || ""); const SK = `${NQ_LIVE}/${exam.id}/${asmK(skey || "x")}`;
  const R = useRef(null); const [st, setSt] = useState(timed ? "load" : "run"); const [now, setNow] = useState(Date.now()); const [bl, setBl] = useState(0); const [warn, setWarn] = useState(""); const [busy, setBusy] = useState(false);
  const subRef = useRef(onSubmit); subRef.current = onSubmit; const ansRef = useRef(answers); ansRef.current = answers;
  const save = () => { try { localStorage.setItem(LK, JSON.stringify({ ...R.current, ans: ansRef.current })); } catch {} };
  useEffect(() => { if (!timed) return; let o = null; try { o = JSON.parse(localStorage.getItem(LK) || "null"); } catch {}
    if (o && o.t0) { R.current = o; if (o.ans && !Object.keys(answers).length) setAnswers(o.ans); setBl((o.bl || []).length); setWarn("↻ استُؤنف الاختبار — الوقت لم يتوقف أثناء خروجك"); setSt("run"); return; }
    maGet(SK).then(v => { if (v && v.t0) { R.current = { t0: v.t0, qi: v.qi || 0, qs: Date.now(), qt: {}, to: [], bl: [] }; setWarn("↻ سبق أن بدأت هذا الاختبار — الوقت محسوب من بدايتك الأولى"); setSt("run"); } else setSt("intro"); }).catch(() => setSt("intro")); }, []);
  const start = () => { const t = Date.now(); R.current = { t0: t, qi: 0, qs: t, qt: {}, to: [], bl: [] }; save(); fbPatch({ [SK]: { t0: t, qi: 0 } }).catch(() => {}); setSt("run"); setNow(t); window.scrollTo(0, 0); };
  useEffect(() => { if (st === "run" && timed) save(); }, [answers]);
  useEffect(() => { if (st !== "run" || !timed) return; const t = setInterval(() => setNow(Date.now()), 250); return () => clearInterval(t); }, [st]);
  useEffect(() => { if (st !== "run" || !timed) return; const h = () => { if (document.hidden && R.current) { R.current.bl = [...(R.current.bl || []), Date.now()]; setBl(R.current.bl.length); save(); fbPatch({ [`${SK}/bl`]: R.current.bl.length }).catch(() => {}); } else if (!document.hidden && R.current) setWarn(`⚠️ سُجّل خروجك من صفحة الاختبار (${maAr((R.current.bl || []).length)} مرة) — يظهر ذلك للمعلم`); };
    document.addEventListener("visibilitychange", h); return () => document.removeEventListener("visibilitychange", h); }, [st]);
  const finish = async why => { const r = R.current; if (!r || r.done || busy) return; r.done = 1;
    if (tQ) { const c = flat[r.qi]; if (c) r.qt[c.q.id] = (r.qt[c.q.id] || 0) + Math.round((Date.now() - r.qs) / 1000); }
    const meta = { t0: r.t0, dur: Math.round((Date.now() - r.t0) / 1000), why: why || "user", bl: (r.bl || []).length, ...(tMin ? { lim: tMin * 60 } : {}), ...(tQ ? { qlim: tQ, qt: r.qt, to: r.to } : {}) };
    setBusy(true); const ok = await subRef.current(meta, ansRef.current); setBusy(false);
    if (ok === false) { r.done = 0; return; } try { localStorage.removeItem(LK); } catch {} fbPatch({ [SK]: null }).catch(() => {}); };
  const next = timeout => { const r = R.current; const c = flat[r.qi]; if (!c) return; r.qt[c.q.id] = (r.qt[c.q.id] || 0) + Math.round((Date.now() - r.qs) / 1000);
    if (timeout && ansRef.current[c.q.id] === undefined) r.to = [...(r.to || []), c.q.id];
    r.qi += 1; r.qs = Date.now(); save(); fbPatch({ [`${SK}/qi`]: r.qi }).catch(() => {}); setNow(Date.now()); window.scrollTo(0, 0); if (r.qi >= flat.length) finish(timeout ? "time" : "user"); };
  const totLeft = tMin ? tMin * 60 - (now - (R.current ? R.current.t0 : now)) / 1000 : Infinity;
  const qLeft = tQ && R.current ? tQ - (now - R.current.qs) / 1000 : Infinity;
  useEffect(() => { if (st !== "run" || !timed || !R.current || R.current.done) return; if (totLeft <= 0) { setWarn("⏰ انتهى وقت الاختبار — جارٍ التسليم التلقائي"); finish("time"); } else if (tQ && qLeft <= 0) next(true); }, [now]);
  if (!timed) return <NqQuizBody exam={exam} answers={answers} setAnswers={setAnswers} onSubmit={() => subRef.current(null, ansRef.current)} onBack={onBack} />;
  const css = <style>{`@keyframes nqPulse{50%{box-shadow:0 0 0 6px rgba(220,38,38,.25)}}`}</style>;
  if (st === "load") return <div className="nq-card" style={{ textAlign: "center", padding: 40, fontWeight: 800, color: "#94a3b8" }}>⏳ جارٍ تجهيز الاختبار…</div>;
  if (st === "intro") return <div className="grid gap-3">{css}
    <div style={{ background: "linear-gradient(135deg,#0f172a,#1e3a8a)", borderRadius: 20, padding: "22px 20px", color: "#fff", textAlign: "center" }}><div style={{ fontSize: 48 }}>⏱️</div><b style={{ fontSize: 20 }}>{exam.title}</b><div style={{ color: "#fbbf24", fontWeight: 800, marginTop: 4 }}>اختبار موقوت</div></div>
    <div className="nq-card" style={{ display: "grid", gap: 10, fontSize: 14.5, fontWeight: 700, lineHeight: 1.8, color: "#334155" }}>
      {tMin > 0 && <div>⏳ مدة الاختبار: <b style={{ color: "#1e3a8a" }}>{maAr(tMin)} دقيقة</b> لجميع الأسئلة ({maAr(flat.length)} سؤالاً).</div>}
      {tQ > 0 && <div>⏱️ لكل سؤال <b style={{ color: "#1e3a8a" }}>{nqDur(tQ)}</b> — يظهر سؤال واحد في كل مرة، <b style={{ color: "#dc2626" }}>ولا يمكن الرجوع</b> للسؤال السابق، وينتقل تلقائياً عند انتهاء وقته.</div>}
      <div>🔒 يبدأ الوقت بالضغط على «ابدأ» <b>ولا يتوقف</b> إذا خرجت أو أغلقت الصفحة، ويُسلَّم الاختبار تلقائياً عند انتهاء الوقت.</div>
      <div>👁️ يُسجَّل خروجك من صفحة الاختبار وزمن إجابتك، ويظهران لمعلمك.</div></div>
    <button className="nq-b nq-green" style={{ fontSize: 18, padding: "14px" }} onClick={start}>▶ ابدأ الاختبار الآن</button>
    {onBack && <button className="nq-b nq-ghost" onClick={onBack}>→ رجوع</button>}</div>;
  const r = R.current; const top = <>{css}
    {tMin > 0 && <NqTimerBar left={totLeft} total={tMin * 60} label="الوقت المتبقي للاختبار" />}
    {warn && <div style={{ borderRadius: 12, padding: "8px 12px", background: "#fffbeb", border: "1px solid #fcd34d", color: "#92400e", fontWeight: 800, fontSize: 13 }} onClick={() => setWarn("")}>{warn}</div>}
    {bl > 0 && !warn && <div style={{ fontSize: 12, fontWeight: 800, color: "#b91c1c" }}>👁️ مرات مغادرة صفحة الاختبار: {maAr(bl)}</div>}</>;
  if (!tQ) return <NqQuizBody exam={exam} answers={answers} setAnswers={setAnswers} top={top} onSubmit={() => finish("user")} onBack={null} />;
  // ── وضع «سؤال واحد بوقت محدد»
  const c = flat[r.qi]; if (!c) return <div className="nq-card" style={{ textAlign: "center", padding: 40, fontWeight: 800 }}>{busy ? "⏳ جارٍ تسليم الاختبار…" : "✓ انتهت الأسئلة"}</div>;
  const { q, s } = c; const a = answers[q.id]; const last = r.qi === flat.length - 1;
  return <div className="grid gap-3">{top}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, fontWeight: 900, color: "#1e3a8a" }}><span>📚 {s.name}</span><span>السؤال {maAr(r.qi + 1)} من {maAr(flat.length)}</span></div>
    <div style={{ display: "flex", gap: 3 }}>{flat.map((x, i) => <div key={i} style={{ flex: 1, height: 6, borderRadius: 4, background: i < r.qi ? ((r.to || []).includes(x.q.id) ? "#dc2626" : answers[x.q.id] !== undefined ? "#16a34a" : "#94a3b8") : i === r.qi ? "#2563eb" : "#e2e8f0" }} />)}</div>
    <NqTimerBar small={tMin > 0} left={qLeft} total={tQ} label="وقت هذا السؤال" />
    {c.qi === 0 && s.intro.length > 0 && <div className="nq-card" style={{ border: "2px solid #c4b5fd" }}><b style={{ color: "#6d28d9" }}>📖 اقرأ النص ثم أجب</b>{s.intro.map((im, k) => nqIsImg(im) ? <img key={k} src={im} alt="" style={{ width: "100%", borderRadius: 10, marginTop: 8 }} /> : <NqText key={k} t={im} />)}</div>}
    <div className="nq-card">
      {q.text && <p style={{ fontSize: 16.5, fontWeight: 700, lineHeight: 1.9, margin: "0 0 4px" }}><Mth t={q.text} math={nqM(s.name)} /></p>}<span style={{ fontSize: 12, color: "#94a3b8" }}>({maAr(q.grade)} درجة)</span>
      {q.image && <img src={q.image} alt="" style={{ width: "100%", maxHeight: 380, objectFit: "contain", borderRadius: 10, border: "1px solid #e2e8f0", margin: "10px 0", background: "#fff" }} />}
      <div className="grid gap-2" style={{ marginTop: 8 }}>{q.options.map((o, oi) => o ? <button key={oi} className={`nq-opt ${a !== undefined && +a === oi ? "sel" : ""}`} onClick={() => setAnswers({ ...answers, [q.id]: oi })}><span style={{ minWidth: 28, height: 28, borderRadius: 7, background: a !== undefined && +a === oi ? "#1d4ed8" : "#f1f5f9", color: a !== undefined && +a === oi ? "#fff" : "#64748b", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 900 }}>{["أ", "ب", "ج", "د"][oi]}</span><Mth t={o} math={nqM(s.name)} /></button> : null)}</div></div>
    <button className={`nq-b ${last ? "nq-green" : "nq-blue"}`} disabled={busy} style={{ fontSize: 16 }} onClick={() => { if (a === undefined && !window.confirm("لم تُجب على هذا السؤال — لن تستطيع الرجوع إليه. متابعة؟")) return; next(false); }}>{busy ? "⏳" : last ? "إنهاء الاختبار ✓" : "التالي ← (لا رجوع)"}</button>
  </div>; }


// اللغة الإنجليزية: النص والخيارات من اليسار إلى اليمين
const nqLtr = n => /إنجليز|english/i.test(String(n || ""));
const NQ_LTR = { direction: "ltr", textAlign: "left", unicodeBidi: "isolate", fontFamily: "'Segoe UI',Tahoma,Arial,sans-serif" };
// 📐 اختبارات قياس المستوى: المستوى حسب دليل المعلم + الدروس التي يركّز عليها الطالب
const nqPlace = ex => !!ex && (ex.kind === "place" || nqSubs(ex).some(s => s.questions.some(q => q.ls)));
const NQ_PLV = p => p >= 90 ? { label: "متقدم", color: "#166534", bg: "#dcfce7", ic: "🏆", tip: "أداء متميز! تحدَّ نفسك بأسئلة إثرائية، وساعد زملاءك في الدروس التي أتقنتها." }
  : p >= 70 ? { label: "متمكن", color: "#1e40af", bg: "#dbeafe", ic: "⭐", tip: "مستوى جيد. راجع الدروس التي أخطأت فيها أدناه لتصل إلى مستوى المتقدم." }
  : p >= 50 ? { label: "أساسي", color: "#92400e", bg: "#fef3c7", ic: "📘", tip: "تحتاج خطة مراجعة قصيرة للدروس المحددة أدناه بالتنسيق مع معلمك، ثم أعد التدريب." }
  : { label: "يحتاج إلى دعم", color: "#991b1b", bg: "#fee2e2", ic: "🤝", tip: "ابدأ مع معلمك بمراجعة المهارات الأساسية في الدروس أدناه خطوة خطوة، ثم أعد القياس." };
function NqPlaceCard({ exam, ans }) {
  const Q = nqSubs(exam).flatMap(s => s.questions.map(q => ({ q, s: s.name }))); const L = new Map(), K = {};
  Q.forEach(({ q, s }) => { const ok = ans[q.id] !== undefined && +ans[q.id] === +q.correct; const k = q.ls || s; const o = L.get(k) || { ls: k, pg: q.pg, n: 0, ok: 0, lv: new Set() }; o.n++; if (ok) o.ok++; else o.lv.add(q.skill || ""); L.set(k, o); if (q.skill) { const t = K[q.skill] = K[q.skill] || { n: 0, ok: 0 }; t.n++; if (ok) t.ok++; } });
  const weak = [...L.values()].filter(x => x.ok < x.n).sort((a, b) => (b.n - b.ok) - (a.n - a.ok) || a.ok / a.n - b.ok / b.n); const good = [...L.values()].filter(x => x.ok === x.n);
  const kp = k => K[k] ? Math.round(K[k].ok / K[k].n * 100) : null; const kn = kp("معرفة"), kt = kp("تطبيق"), ks = kp("استدلال");
  const adv = []; if (ks != null && ((kn != null && kn - ks >= 20) || (kt != null && kt - ks >= 20))) adv.push("أخطاؤك تتركز في أسئلة «الاستدلال»: تدرّب على حل المسائل وقراءة السؤال جيداً وتبرير الإجابة قبل اختيارها.");
  if (kn != null && kn < 60) adv.push("راجع المفاهيم والتعريفات الأساسية في الدروس المحددة، فهي أساس بقية الأسئلة.");
  if (kt != null && kt < 60 && (kn == null || kn >= 60)) adv.push("تفهم المفاهيم لكنك تحتاج تدريباً على تطبيقها: حلّ أمثلة الكتاب وتمارينه في الدروس أدناه.");
  return <>
    {weak.length > 0 && <div className="nq-card" style={{ padding: "13px 17px", border: "2px solid #fca5a5" }}><b style={{ fontSize: 16, color: "#991b1b" }}>📌 ركّز على هذه الدروس</b><div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, margin: "2px 0 8px" }}>مرتبة من الأكثر أخطاءً — ارجع إليها في كتابك بالصفحات المذكورة</div>
      <div className="grid gap-2">{weak.map(x => <div key={x.ls} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 11px", borderRadius: 11, background: "#fff7f7", border: "1px solid #fee2e2" }}><span style={{ minWidth: 46, textAlign: "center", fontWeight: 900, color: "#dc2626", fontSize: 13 }}>{maAr(x.n - x.ok)} / {maAr(x.n)}<small style={{ display: "block", fontSize: 10.5, color: "#94a3b8" }}>خطأ</small></span><span style={{ flex: 1 }}><b style={{ fontSize: 14 }}>{x.ls}</b>{x.pg && x.pg !== "—" && <small style={{ display: "block", color: "#64748b", fontWeight: 700 }}>📖 الصفحات: {x.pg}</small>}</span>{[...x.lv].filter(Boolean).map(l => <span key={l} style={{ fontSize: 11, fontWeight: 900, background: "#f1f5f9", color: "#475569", borderRadius: 6, padding: "1px 7px" }}>{l}</span>)}</div>)}</div></div>}
    {Object.keys(K).length > 0 && <div className="nq-card" style={{ padding: "13px 17px" }}><b style={{ fontSize: 16 }}>🧠 نتيجتك حسب المستوى المعرفي</b>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 8, marginTop: 8 }}>{["معرفة", "تطبيق", "استدلال"].filter(k => K[k]).map(k => { const p = kp(k); const c = p >= 80 ? "#166534" : p >= 60 ? "#92400e" : "#991b1b"; return <div key={k} style={{ border: "2px solid #e2e8f0", borderRadius: 12, padding: "8px 6px", textAlign: "center" }}><div style={{ fontWeight: 900, fontSize: 13 }}>{k}</div><div style={{ fontSize: 22, fontWeight: 900, color: c }}>{maAr(p)}٪</div><small style={{ color: "#64748b", fontWeight: 800 }}>{maAr(K[k].ok)} من {maAr(K[k].n)}</small></div>; })}</div>
      {adv.map((a, i) => <div key={i} style={{ marginTop: 8, fontSize: 13, fontWeight: 800, color: "#7c2d12", background: "#fff7ed", borderRadius: 10, padding: "7px 11px" }}>💡 {a}</div>)}</div>}
    {good.length > 0 && <div className="nq-card" style={{ padding: "13px 17px", border: "2px solid #bbf7d0" }}><b style={{ fontSize: 15, color: "#166534" }}>💪 دروس أتقنتها</b><div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>{good.map(x => <span key={x.ls} style={{ fontSize: 12.5, fontWeight: 800, background: "#f0fdf4", color: "#166534", border: "1px solid #bbf7d0", borderRadius: 99, padding: "3px 10px" }}>✓ {x.ls}</span>)}</div></div>}
  </>;
}
function NqQuizBody({ exam, answers, setAnswers, onSubmit, onBack, top }) {
  const subs = nqSubs(exam).filter(s => s.questions.length); const [si, setSi] = useState(0); const [cm, setCm] = useState(false); const [zoom, setZoom] = useState(null);
  const cur = subs[si]; if (!cur) return <div className="nq-card" style={{ textAlign: "center", padding: 40 }}>لا توجد أسئلة في هذا الاختبار</div>;
  const totalQ = subs.reduce((a, s) => a + s.questions.length, 0); const done = Object.keys(answers).filter(k => subs.some(s => s.questions.some(q => q.id === k))).length; const last = si === subs.length - 1;
  return <div className="grid gap-3">
    <div style={{ background: "linear-gradient(135deg,#1e3a8a,#2563eb)", borderRadius: 14, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
      <div><p style={{ color: "#fbbf24", fontSize: 13, fontWeight: 900, margin: 0 }}>{NQ_SCHOOL}</p><p style={{ color: "#fff", fontSize: 16, fontWeight: 900, margin: 0 }}>{exam.title}</p></div>
      <div style={{ textAlign: "center", color: "#fff" }}><p style={{ color: "#93c5fd", fontSize: 11, margin: 0 }}>التاريخ</p><p style={{ fontSize: 13, fontWeight: 800, margin: 0 }}>{maDay(new Date())} {asmHij(new Date())}</p></div>
    </div>
    {top}<div className="nq-card" style={{ padding: "11px 16px" }}><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7, fontSize: 13, fontWeight: 800, color: "#475569" }}><span>تقدمك في الاختبار</span><span>{maAr(done)} / {maAr(totalQ)} أُجيب</span></div><div className="nq-pbar"><div className="nq-pfill" style={{ width: `${totalQ ? done / totalQ * 100 : 0}%` }} /></div></div>
    <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>{subs.map((s, i) => { const a = s.questions.filter(q => answers[q.id] !== undefined).length; const d = a === s.questions.length; return <button key={i} className={`nq-tab ${i === si ? "on" : d ? "done" : ""}`} onClick={() => setSi(i)}>{d && i !== si ? "✓ " : ""}{s.name} <span style={{ opacity: .7, fontSize: 11 }}>({maAr(a)}/{maAr(s.questions.length)})</span></button>; })}</div>
    {cur.intro.length > 0 && <div className="nq-card" style={{ border: "2px solid #c4b5fd", background: "linear-gradient(180deg,#faf5ff,#fff)" }}><b style={{ color: "#6d28d9", fontSize: 15 }}>📖 اقرأ النص التالي ثم أجب عن أسئلة {cur.name}</b>{cur.intro.some(nqIsImg) && <small style={{ display: "block", color: "#94a3b8", fontWeight: 700, marginBottom: 8 }}>اضغط على الصورة لتكبيرها</small>}{cur.intro.map((im, k) => nqIsImg(im) ? <img key={k} src={im} alt="" onClick={() => setZoom(im)} style={{ width: "100%", borderRadius: 10, border: "1px solid #e9d5ff", marginBottom: 8, cursor: "zoom-in" }} /> : nqLtr(cur.name) ? <div key={k} style={{ ...NQ_LTR, background: "linear-gradient(180deg,#fffdf6,#fff)", border: "2px solid #0f2847", borderRadius: 16, padding: "16px 20px", margin: "8px 0" }}>{String(im).split(/\n+/).filter(Boolean).map((x, i) => x.startsWith("# ") ? <div key={i} style={{ textAlign: "center", fontSize: 21, fontWeight: 900, color: "#0f2847", marginBottom: 8 }}>{x.slice(2)}</div> : <p key={i} style={{ fontSize: 17, lineHeight: 1.9, margin: "0 0 8px" }}>{x.replace(/^§ /, "")}</p>)}</div> : <NqText key={k} t={im} />)}</div>}
    {zoom && <div className="nq-modal" style={{ alignItems: "flex-start", overflow: "auto", zIndex: 950 }} onClick={() => setZoom(null)}><div style={{ position: "relative", width: "100%", maxWidth: 1000, margin: "10px auto" }}><button className="nq-b" style={{ position: "sticky", top: 6, float: "left", background: "#0f172a", color: "#fff", zIndex: 2 }}>✕ إغلاق</button><img src={zoom} alt="" style={{ width: "100%", background: "#fff", borderRadius: 10 }} /></div></div>}
    {cur.questions.map((q, qi) => <div key={q.id} className="nq-card">
      <div style={{ display: "flex", gap: 11, marginBottom: 10 }}><div style={{ minWidth: 30, height: 30, borderRadius: 8, background: answers[q.id] !== undefined ? "#166534" : "#1d4ed8", color: "#fff", display: "grid", placeItems: "center", fontSize: 14, fontWeight: 900 }}>{maAr(qi + 1)}</div><div style={{ flex: 1 }}>{q.text && <p style={{ fontSize: 15.5, fontWeight: 700, lineHeight: 1.8, margin: 0, ...(nqLtr(cur.name) ? NQ_LTR : {}) }}><Mth t={q.text} math={nqM(cur.name)} /></p>}<span style={{ fontSize: 12, color: "#94a3b8" }}>({maAr(q.grade)} درجة)</span><NqSkill s={q.skill} /></div></div>
      {q.image && <img src={q.image} alt="" onClick={() => setZoom(q.image)} style={{ width: "100%", maxHeight: 380, objectFit: "contain", borderRadius: 10, border: "1px solid #e2e8f0", marginBottom: 12, cursor: "zoom-in", background: "#fff" }} />}
      <div className="grid gap-2">{q.options.map((o, oi) => o ? <button key={oi} className={`nq-opt ${+answers[q.id] === oi && answers[q.id] !== undefined ? "sel" : ""}`} onClick={() => setAnswers({ ...answers, [q.id]: oi })}><span style={{ minWidth: 28, height: 28, borderRadius: 7, background: +answers[q.id] === oi && answers[q.id] !== undefined ? "#1d4ed8" : "#f1f5f9", color: +answers[q.id] === oi && answers[q.id] !== undefined ? "#fff" : "#64748b", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 900 }}>{nqLtr(cur.name) ? ["a", "b", "c", "d"][oi] : ["أ", "ب", "ج", "د"][oi]}</span><span style={nqLtr(cur.name) ? { ...NQ_LTR, flex: 1 } : undefined}><Mth t={o} math={nqM(cur.name)} /></span></button> : null)}</div>
    </div>)}
    <div style={{ display: "flex", gap: 10 }}>{si > 0 && <button className="nq-b nq-ghost" style={{ flex: 1 }} onClick={() => setSi(si - 1)}>→ السابق</button>}{!last ? <button className="nq-b nq-blue" style={{ flex: 2 }} onClick={() => { setSi(si + 1); window.scrollTo(0, 0); }}>التالي ←</button> : <button className="nq-b nq-green" style={{ flex: 2 }} onClick={() => done < totalQ ? setCm(true) : onSubmit()}>إنهاء الاختبار ✓</button>}</div>
    {onBack && <button className="nq-b nq-ghost" onClick={() => { if (window.confirm("الخروج من الاختبار؟ لن تُحفظ إجاباتك")) onBack(); }}>✕ خروج</button>}
    {cm && <div className="nq-modal"><div className="nq-card" style={{ maxWidth: 360, width: "100%", padding: 24 }}><p style={{ fontSize: 18, fontWeight: 900, marginBottom: 10 }}>⚠️ تنبيه</p><p style={{ color: "#64748b", marginBottom: 18, lineHeight: 1.8 }}>لم تُجب على <strong style={{ color: "#ef4444" }}>{maAr(totalQ - done)} سؤال</strong> بعد. هل تريد الإنهاء؟</p><div style={{ display: "flex", gap: 8 }}><button className="nq-b nq-green" style={{ flex: 1 }} onClick={() => { setCm(false); onSubmit(); }}>تأكيد وإنهاء</button><button className="nq-b nq-ghost" style={{ flex: 1 }} onClick={() => setCm(false)}>متابعة الإجابة</button></div></div></div>}
  </div>;
}


function NqResult({ rec, exam, onBack }) {
  const [fb0, setFb] = useState(false); const fb = fb0 && exam && exam.showAns !== 0; const { subjectScores, total, maxTotal } = rec.res; const pct = maxTotal ? Math.round(total / maxTotal * 100) : 0; const PL = nqPlace(exam); const g = PL ? NQ_PLV(pct) : nqGrade(pct); const ans = rec.ans || {};
  if (fb && exam) return <div className="grid gap-3">
    <div className="flex items-center gap-2"><button className="nq-b nq-ghost" onClick={() => setFb(false)}>→ رجوع للنتيجة</button><b style={{ fontSize: 18, color: "#1e3a8a" }}>📖 التغذية الراجعة</b></div>
    {nqSubs(exam).filter(s => s.questions.length).map((sub, si) => <div key={si} className="grid gap-2"><div style={{ background: "linear-gradient(135deg,#1e3a8a,#2563eb)", borderRadius: 12, padding: "10px 16px", color: "#fff", fontWeight: 900 }}>📚 {sub.name}</div>
      {sub.questions.map((q, qi) => { const sa = ans[q.id]; const na = sa === undefined; const ok = !na && +sa === +q.correct; return <div key={q.id} className="nq-card" style={{ border: `2px solid ${na ? "#e2e8f0" : ok ? "#86efac" : "#fca5a5"}`, padding: "14px 16px" }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 10 }}><div style={{ minWidth: 28, height: 28, borderRadius: 8, background: na ? "#94a3b8" : ok ? "#166534" : "#dc2626", color: "#fff", display: "grid", placeItems: "center", fontWeight: 900 }}>{maAr(qi + 1)}</div><div style={{ flex: 1, fontWeight: 700, lineHeight: 1.7 }}><div style={nqLtr(sub.name) ? NQ_LTR : undefined}><Mth t={q.text} math={nqM(sub.name)} /></div><NqSkill s={q.skill} />{q.ls && <small style={{ display: "block", color: "#64748b", fontWeight: 700 }}>📘 {q.ls}{q.pg && q.pg !== "—" ? ` • ص ${q.pg}` : ""}</small>}</div><span style={{ fontSize: 18 }}>{na ? "⬜" : ok ? "✅" : "❌"}</span></div>
        {q.image && <img src={q.image} alt="" style={{ width: "100%", maxHeight: 190, objectFit: "contain", borderRadius: 8, marginBottom: 10 }} />}
        <div className="grid gap-1">{q.options.map((o, oi) => { if (!o) return null; const mine = !na && +sa === oi, corr = +q.correct === oi; return <div key={oi} style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 12px", borderRadius: 9, background: corr ? "#dcfce7" : mine ? "#fee2e2" : "#fff", border: `2px solid ${corr ? "#86efac" : mine ? "#fca5a5" : "#e2e8f0"}`, fontSize: 13.5, fontWeight: corr || mine ? 800 : 500 }}><span style={{ minWidth: 24, height: 24, borderRadius: 6, background: corr ? "#166534" : mine ? "#dc2626" : "#f1f5f9", color: corr || mine ? "#fff" : "#94a3b8", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 900 }}>{nqLtr(sub.name) ? ["a", "b", "c", "d"][oi] : ["أ", "ب", "ج", "د"][oi]}</span><span style={nqLtr(sub.name) ? NQ_LTR : undefined}><Mth t={o} math={nqM(sub.name)} /></span>{corr && <span style={{ marginRight: "auto", color: "#166534", fontSize: 12 }}>✓ الصحيحة</span>}{mine && !corr && <span style={{ marginRight: "auto", color: "#dc2626", fontSize: 12 }}>✗ اخترتها</span>}</div>; })}</div>
      {nqFbHas(q.feedback) && <div style={{ marginTop: 10, padding: "11px 14px", background: "linear-gradient(135deg,#f5f3ff,#ede9fe)", borderRadius: 10, border: "2px solid #c4b5fd" }}><b style={{ fontSize: 12.5, color: "#7c3aed" }}>💡 شرح المعلم:</b>{nqPlace(exam) ? <MthHtml as="div" className="nq-fbv" style={{ fontSize: 13.5, color: "#4c1d95", lineHeight: 1.9, marginTop: 4 }} h={q.feedback} math={nqM(sub.name)} /> : <div className="nq-fbv" style={{ fontSize: 13.5, color: "#4c1d95", lineHeight: 1.8, marginTop: 4 }} dangerouslySetInnerHTML={{ __html: q.feedback }} />}</div>}
      </div>; })}</div>)}
    <button className="nq-b nq-blue" onClick={onBack}>العودة للرئيسية 🏠</button>
  </div>;
  return <div className="grid gap-3">
    <div style={{ background: "linear-gradient(135deg,#1e3a8a,#1d4ed8)", borderRadius: 18, padding: "24px 20px", textAlign: "center", boxShadow: "0 8px 28px rgba(30,58,138,.3)", color: "#fff" }}>
      <p style={{ color: "#93c5fd", fontSize: 13, margin: 0 }}>{exam ? exam.title : ""}</p><p style={{ fontSize: 18, fontWeight: 900, margin: "4px 0 16px" }}>{rec.name} • {nqCls(rec.ck)}</p>
      <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", background: "rgba(255,255,255,.12)", borderRadius: 16, padding: "16px 32px", marginBottom: 14 }}><span style={{ color: "#93c5fd", fontSize: 13 }}>مجموع درجاتك</span><b style={{ fontSize: 64, lineHeight: 1.1 }}>{maAr(total)}</b><span style={{ color: "#93c5fd", fontSize: 14 }}>من {maAr(maxTotal)} درجة</span></div>
      <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}><div style={{ background: g.bg, borderRadius: 12, padding: "10px 20px", color: g.color }}><small style={{ fontWeight: 800 }}>مستواك</small><div style={{ fontSize: 22, fontWeight: 900 }}>{PL ? `${g.ic} ` : ""}{g.label}</div></div><div style={{ background: "rgba(255,255,255,.15)", borderRadius: 12, padding: "10px 20px" }}><small style={{ color: "#93c5fd", fontWeight: 800 }}>النسبة</small><div style={{ fontSize: 22, fontWeight: 900, color: "#fbbf24" }}>{maAr(pct)}٪</div></div></div>
    </div>
    {PL && <div className="nq-card" style={{ padding: "12px 16px", background: g.bg, border: `2px solid ${g.color}33`, color: g.color, fontWeight: 800, lineHeight: 1.9 }}><b style={{ fontSize: 15 }}>{g.ic} مستواك في قياس المستوى: {g.label}</b><div style={{ fontSize: 13.5 }}>{g.tip}</div></div>}
    {PL && <NqPlaceCard exam={exam} ans={ans} />}
    {exam && !PL && (() => { const sk = {}; nqSubs(exam).forEach(s => s.questions.forEach(q => { if (!q.skill) return; const t = sk[q.skill] = sk[q.skill] || { n: 0, ok: 0 }; t.n++; if (ans[q.id] !== undefined && +ans[q.id] === +q.correct) t.ok++; })); const E = Object.entries(sk); if (!E.length) return null; return <div className="nq-card" style={{ padding: "13px 17px" }}><b style={{ fontSize: 16 }}>🎯 نتيجتك حسب مهارات نافس</b>{E.map(([s, v]) => { const p = Math.round(v.ok / v.n * 100); const lv = p >= 80 ? ["متقن", "#166534", "#dcfce7"] : p >= 60 ? ["متقدّم", "#92400e", "#fef3c7"] : ["بحاجة إلى دعم", "#991b1b", "#fee2e2"]; return <div key={s} style={{ marginTop: 10 }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}><NqSkill s={s} /><span><b style={{ color: nqSkC(s) }}>{maAr(v.ok)} / {maAr(v.n)}</b> <span className="nq-badge" style={{ background: lv[2], color: lv[1] }}>{lv[0]}</span></span></div><div className="nq-pbar"><div className="nq-pfill" style={{ width: `${p}%`, background: nqSkC(s) }} /></div></div>; })}</div>; })()}
    {exam && (() => { const Q = nqSubs(exam).flatMap(s => s.questions.map((q, i) => ({ s: s.name, i, q }))); if (!Q.length) return null; const st = Q.map(x => ans[x.q.id] === undefined ? 0 : +ans[x.q.id] === +x.q.correct ? 1 : -1); const n1 = st.filter(v => v === 1).length, n2 = st.filter(v => v === -1).length, n0 = st.filter(v => v === 0).length; const multi = new Set(Q.map(x => x.s)).size > 1; return <div className="nq-card" style={{ padding: "13px 17px" }}><b style={{ fontSize: 16 }}>🧾 تفصيل إجاباتك</b>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginTop: 8 }}>{[["✅ صحيحة", n1, "#166534", "#dcfce7"], ["❌ خاطئة", n2, "#dc2626", "#fee2e2"], ["⬜ متروكة", n0, "#64748b", "#f1f5f9"]].map(([t, v, c, b]) => <div key={t} style={{ background: b, borderRadius: 12, padding: "8px 6px", textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: c }}>{maAr(v)}</div><div style={{ fontSize: 12.5, fontWeight: 900, color: c }}>{t}</div></div>)}</div>
      {exam.showAns !== 0 && <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 10 }}>{Q.map((x, k) => <span key={x.q.id} title={x.q.text || ""} style={{ minWidth: 34, padding: "4px 6px", borderRadius: 8, textAlign: "center", fontSize: 12, fontWeight: 900, background: st[k] === 1 ? "#dcfce7" : st[k] === -1 ? "#fee2e2" : "#f1f5f9", color: st[k] === 1 ? "#166534" : st[k] === -1 ? "#dc2626" : "#64748b" }}>{multi ? x.s.slice(0, 4) + " " : "س"}{maAr(x.i + 1)} {st[k] === 1 ? "✓" : st[k] === -1 ? "✗" : "—"}</span>)}</div>}
    </div>; })()}
    <b style={{ fontSize: 16 }}>النتائج حسب المادة</b>
    {Object.entries(subjectScores).map(([n, { score, maxScore }]) => { if (!maxScore) return null; const sp = Math.round(score / maxScore * 100); const sg = nqGrade(sp); return <div key={n} className="nq-card" style={{ padding: "13px 17px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}><b style={{ fontSize: 15 }}>{n}</b><span><b style={{ color: sg.color, fontSize: 17 }}>{maAr(score)} / {maAr(maxScore)}</b> <span className="nq-badge" style={{ background: sg.bg, color: sg.color }}>{sg.label}</span></span></div><div className="nq-pbar"><div className="nq-pfill" style={{ width: `${sp}%`, background: sg.color }} /></div></div>; })}
    {exam && exam.showAns === 0 && <div className="nq-card" style={{ textAlign: "center", color: "#64748b", fontWeight: 800 }}>🔒 ستُعلَن الإجابات الصحيحة لاحقاً من المعلم</div>}
    {exam && exam.showAns !== 0 && <div className="nq-card" style={{ background: "linear-gradient(135deg,#fef3c7,#fffbeb)", border: "2px solid #fbbf24", textAlign: "center" }}><p style={{ fontSize: 14, color: "#92400e", fontWeight: 800, marginBottom: 10 }}>💡 هل تريد معرفة الإجابات الصحيحة؟</p><button className="nq-b" style={{ background: "#d97706", color: "#fff" }} onClick={() => setFb(true)}>📖 عرض التغذية الراجعة</button></div>}
    <button className="nq-b nq-blue" onClick={onBack}>العودة للرئيسية 🏠</button>
  </div>;
}


const NQ_LV = ["ممتاز", "جيد جداً", "جيد", "مقبول", "ضعيف"];

function NqCols({ items, max, unit = "", h = 150 }) {
  const M = max || Math.max(1, ...items.map(x => x.v));
  return <div style={{ display: "flex", alignItems: "stretch", gap: 6, padding: "10px 2px 0", overflowX: "auto" }}>{items.map((x, i) => <div key={i} title={x.t || x.l} style={{ flex: "1 0 40px", display: "flex", flexDirection: "column", alignItems: "center" }}><div style={{ height: h + 20, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", width: "100%", borderBottom: "2px solid #e2e8f0" }}><b style={{ fontSize: 11.5, color: x.c, whiteSpace: "nowrap" }}>{maAr(x.v)}{unit}</b><div style={{ width: "72%", maxWidth: 48, height: Math.max(3, x.v / M * h), background: x.c, borderRadius: "7px 7px 0 0", transition: "height .5s" }} /></div><small style={{ fontSize: 10.5, fontWeight: 800, color: "#475569", textAlign: "center", lineHeight: 1.3, marginTop: 4, maxHeight: 28, overflow: "hidden" }}>{x.l}</small></div>)}</div>;
}

const nqSvgCols = (items, max, unit = "") => {
  if (!items.length) return "";
  const W = Math.max(340, items.length * 54), H = 170, M = max || Math.max(1, ...items.map(x => x.v)), bw = W / items.length;
  return `<svg viewBox="0 0 ${W} ${H + 34}" width="100%" style="max-height:210px" xmlns="http://www.w3.org/2000/svg"><line x1="0" y1="${H}" x2="${W}" y2="${H}" stroke="#94a3b8"/>${items.map((x, i) => { const h = Math.max(2, x.v / M * (H - 22)); const cx = W - (i + .5) * bw; return `<rect x="${cx - bw * .3}" y="${H - h}" width="${bw * .6}" height="${h}" rx="4" fill="${x.c}"/><text x="${cx}" y="${H - h - 5}" text-anchor="middle" font-size="12" font-weight="700" fill="${x.c}">${maAr(x.v)}${unit}</text><text x="${cx}" y="${H + 15}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">${ptEsc(String(x.l)).slice(0, 16)}</text>`; }).join("")}</svg>`;
};

const NQ_PAL = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#84cc16"];

const NQ_REP = "school-nq-rep";

const nqLimEx = (x, lim) => !x || !lim ? x : { ...x, subjects: nqSubs(x).filter(s => nqSubjOk(s.name, lim.subj)) };

const nqLimRec = (r, lim) => { if (!lim || !r || !r.res) return r; const ss = Object.fromEntries(Object.entries(r.res.subjectScores || {}).filter(([n]) => nqSubjOk(n, lim.subj))); const t = Object.values(ss).reduce((a, v) => a + (+v.score || 0), 0), m = Object.values(ss).reduce((a, v) => a + (+v.maxScore || 0), 0); return { ...r, res: { ...r.res, subjectScores: ss, total: t, maxTotal: m } }; };

const NQ_PSEC = [["kp", "📊 المؤشرات العامة"], ["charts", "📈 الرسوم البيانية"], ["cls", "🏫 مقارنة الفصول"], ["ai", "🧠 التقرير التحليلي والتوصيات"], ["sk", "🎯 إتقان المهارات"], ["plan", "📌 خطة المعالجة (ماذا أعيد شرحه؟)"], ["hard", "🔻 الأسئلة الأصعب والمشتتات"], ["qs", "📝 الأسئلة كاملة مع نتيجة كل سؤال"], ["stu", "👥 نتائج الطلاب"], ["miss", "⏳ من لم يختبر"], ["sig", "✍️ التوقيعات"], ["hand", "📨 نموذج تسليم المعلم والتعهد بالمعالجة"]];

const NQ_PDEF = { mode: "all", cks: null, secs: ["kp", "charts", "cls", "ai", "plan", "qs", "stu", "miss", "sig"], fs: 1.25, brk: "flow", clsPage: true, stuBy: "rank", qImg: true, intro: false, tn: {}, due: 14 };

function nqRepSec(ex, F, Rall, ros, cks, rep, S, by, ttl, o) {
  const L = ["أ", "ب", "ج", "د"]; const has = k => S.includes(k);
  const pcs = F.map(nqPct); const avg = F.length ? pcs.reduce((a, b) => a + b, 0) / F.length : 0;
  const med = (() => { if (!pcs.length) return 0; const z = [...pcs].sort((a, b) => a - b); const m = z.length >> 1; return z.length % 2 ? z[m] : (z[m - 1] + z[m]) / 2; })();
  const passN = pcs.filter(p => p >= 60).length; const target = cks.reduce((a, k) => a + nqPool(ex, ros, k).length, 0);
  const subj = {}; F.forEach(r => Object.entries(r.res.subjectScores || {}).forEach(([n, { score, maxScore }]) => { if (!maxScore) return; const q = subj[n] = subj[n] || { t: 0, m: 0 }; q.t += score; q.m += maxScore; })); const subjN = Object.keys(subj);
  const lv = {}; F.forEach(r => { const l = nqGrade(nqPct(r)).label; lv[l] = (lv[l] || 0) + 1; });
  const sorted = [...F].sort((a, b) => nqPct(b) - nqPct(a) || (b.res.total - a.res.total)); const rank = new Map(); sorted.forEach((r, i) => { const pv = sorted[i - 1]; rank.set(r, pv && nqPct(pv) === nqPct(r) ? rank.get(pv) : i + 1); });
  const byCls = cks.map(k => { const Lr = F.filter(r => r.ck === k); const n = nqPool(ex, ros, k).length; return { k, n, d: Lr.length, a: Lr.length ? Lr.reduce((x, r) => x + nqPct(r), 0) / Lr.length : 0, top: Lr.length ? Math.max(...Lr.map(nqPct)) : 0, low: Lr.length ? Math.min(...Lr.map(nqPct)) : 0, pass: Lr.filter(r => nqPct(r) >= 60).length }; });
  const missing = cks.flatMap(k => nqPool(ex, ros, k).filter(st => st && st.name && !Rall.some(r => (r.sid && st.id ? r.sid === st.id : r.ck === k && r.name === st.name))).map(st => ({ ...st, ck: k })));
  const subs = nqSubs(ex); const qAll = []; subs.forEach(sb => sb.questions.forEach((q, i) => { const A = F.filter(r => r.ans && r.ans[q.id] !== undefined); const dist = [0, 1, 2, 3].map(x => A.filter(r => +r.ans[q.id] === x).length); const ok = dist[+q.correct] || 0; qAll.push({ s: sb.name, i, q, n: A.length, skip: F.length - A.length, dist, p: A.length ? Math.round(ok / A.length * 100) : 0 }); }));
  const qStats = [...qAll].sort((a, b) => a.p - b.p); const multiS = new Set(qAll.map(x => x.s)).size > 1; const qLbl = x => (multiS ? x.s + " " : "") + "س" + maAr(x.i + 1);
  const skQ = {}; qAll.forEach(x => { if (x.q.skill) (skQ[x.q.skill] = skQ[x.q.skill] || []).push(x); }); const SKL = Object.keys(skQ);
  const skP = (sk, rs) => { let ok = 0, n = 0; rs.forEach(r => skQ[sk].forEach(x => { n++; if (r.ans && r.ans[x.q.id] !== undefined && +r.ans[x.q.id] === +x.q.correct) ok++; })); return n ? Math.round(ok / n * 100) : null; };
  const topWrong = x => { let bi = -1, bv = 0; x.dist.forEach((dd, k) => { if (k !== +x.q.correct && x.q.options[k] && dd > bv) { bv = dd; bi = k; } }); return bi < 0 ? null : { o: bi, p: x.n ? Math.round(bv / x.n * 100) : 0 }; };
  const pC = v => v == null ? "#94a3b8" : v >= 80 ? "#166534" : v >= 60 ? "#b45309" : "#dc2626"; const pB = v => v == null ? "#f8fafc" : v >= 80 ? "#dcfce7" : v >= 60 ? "#fef3c7" : "#fee2e2";
  const hist = Array.from({ length: 10 }, (_, i) => ({ l: i === 9 ? "٩٠-١٠٠" : `${maAr(i * 10)}-${maAr(i * 10 + 9)}`, v: pcs.filter(p => i === 9 ? p >= 90 : p >= i * 10 && p < i * 10 + 10).length, c: nqGrade(i * 10 + 5).color }));
  const lvItems = NQ_LV.map(l => ({ l, v: lv[l] || 0, c: nqGrade({ "ممتاز": 95, "جيد جداً": 85, "جيد": 75, "مقبول": 65, "ضعيف": 10 }[l]).color }));
  const subjItems = subjN.map((n, i) => ({ l: n, v: Math.round(subj[n].t / subj[n].m * 100), c: NQ_PAL[i % NQ_PAL.length] }));
  const clsItems = byCls.filter(x => x.d).map(x => ({ l: nqCls(x.k), v: Math.round(x.a), c: nqGrade(x.a).color }));
  const qItems = qAll.filter(x => x.n).map(x => ({ l: `${x.s.slice(0, 6)} ${maAr(x.i + 1)}`, v: x.p, c: nqGrade(x.p).color }));
  const box = (t, svg) => svg ? `<div class="cb"><h4>${t}</h4>${svg}</div>` : "";
  const B = []; const blk = (h, body) => { if (body) B.push(`<div class="blk">${h ? `<h3>${h}</h3>` : ""}${body}</div>`); };
  if (has("kp")) blk("", `<div class="kp"><div><b>${maAr(F.length)}</b>المختبرون من ${maAr(target)}</div><div><b>${maAr(avg.toFixed(1))}٪</b>المتوسط</div><div><b>${maAr(Math.round(med))}٪</b>الوسيط</div><div><b>${F.length ? maAr(Math.round(passN / F.length * 100)) : "٠"}٪</b>نسبة النجاح (${maAr(passN)})</div><div><b>${F.length ? nqGrade(avg).label : "—"}</b>المستوى العام</div></div>`);
  if (has("charts") && F.length) blk("الرسوم البيانية", `<div class="cg">${box("متوسط المواد (٪)", nqSvgCols(subjItems, 100, "٪"))}${cks.length > 1 ? box("متوسط الفصول (٪)", nqSvgCols(clsItems, 100, "٪")) : ""}${box("توزيع المستويات (عدد الطلاب)", nqSvgCols(lvItems))}${box("توزيع الدرجات (عدد الطلاب)", nqSvgCols(hist))}</div>${qItems.length ? box("نسبة الإجابة الصحيحة لكل سؤال (٪)", nqSvgCols(qItems, 100)) : ""}`);
  if (has("cls") && cks.length > 1) blk("مقارنة الفصول", `<table><thead><tr><th class="r">الفصل</th><th>المستهدفون</th><th>اختبر</th><th>التغطية</th><th>المتوسط</th><th>الأعلى</th><th>الأدنى</th><th>الناجحون</th><th>المستوى</th></tr></thead><tbody>${byCls.map(b => `<tr><td class="r"><b>${nqCls(b.k)}</b></td><td>${maAr(b.n)}</td><td>${maAr(b.d)}</td><td>${b.n ? maAr(Math.round(b.d / b.n * 100)) : "٠"}٪</td><td><b style="color:${nqGrade(b.a).color}">${b.d ? maAr(b.a.toFixed(1)) + "٪" : "—"}</b></td><td>${b.d ? maAr(b.top) + "٪" : "—"}</td><td>${b.d ? maAr(b.low) + "٪" : "—"}</td><td>${maAr(b.pass)}</td><td>${b.d ? `<span class="lv" style="background:${nqGrade(b.a).bg};color:${nqGrade(b.a).color}">${nqGrade(b.a).label}</span>` : "—"}</td></tr>`).join("")}</tbody></table>`);
  if (has("ai") && rep && rep.text) blk("التحليل والتوصيات", `<div class="ai">${ptEsc(rep.text)}</div>`);
  if (has("sk") && SKL.length && F.length) { const cs = byCls.filter(b => b.d && cks.length > 1); blk("نسبة الإتقان في المهارات", `<table><thead><tr><th class="r">المهارة</th><th>عدد الأسئلة</th><th>الإتقان</th>${cs.map(b => `<th>${nqCls(b.k)}</th>`).join("")}</tr></thead><tbody>${SKL.map(k => { const v = skP(k, F); return `<tr><td class="r"><b>${ptEsc(k)}</b></td><td>${maAr(skQ[k].length)}</td><td style="background:${pB(v)}"><b style="color:${pC(v)}">${v == null ? "—" : maAr(v) + "٪"}</b></td>${cs.map(b => { const w = skP(k, F.filter(r => r.ck === b.k)); return `<td style="background:${pB(w)};color:${pC(w)}">${w == null ? "—" : maAr(w) + "٪"}</td>`; }).join("")}</tr>`; }).join("")}</tbody></table>`); }
  if (has("plan") && F.length) { const PL = qStats.filter(x => x.n && x.p < 80); if (PL.length) blk("خطة المعالجة: تحتاج إعادة شرح (أقل من ٥٠٪) ومتابعة (٥٠–٧٩٪)", `<table><thead><tr><th>السؤال</th><th>المهارة</th><th class="r">النص</th><th>الصحيحة</th><th>المشتت الأقوى</th><th>النسبة</th><th>الإجراء</th></tr></thead><tbody>${PL.map(x => { const tw = topWrong(x); return `<tr><td>${qLbl(x)}</td><td>${ptEsc(x.q.skill || "")}</td><td class="r">${(x.q.text ? mthHtml(x.q.text.slice(0, 140), { math: nqM(x.s), inline: true }) : "سؤال صورة")}</td><td>${L[+x.q.correct]}</td><td>${tw ? L[tw.o] + " (" + maAr(tw.p) + "٪)" : "—"}</td><td style="background:${pB(x.p)}"><b style="color:${pC(x.p)}">${maAr(x.p)}٪</b></td><td>${x.p < 50 ? "🔴 إعادة شرح" : "🟡 تدريب ومتابعة"}</td></tr>`; }).join("")}</tbody></table>`); }
  if (has("hard") && F.length) { const H = qStats.filter(x => x.n).slice(0, 8); if (H.length) blk("الأسئلة الأصعب وتحليل المشتتات", `<table><thead><tr><th>السؤال</th><th class="r">النص</th><th>توزيع الإجابات</th><th>الصحيحة</th></tr></thead><tbody>${H.map(x => `<tr><td>${qLbl(x)}</td><td class="r">${(x.q.text ? mthHtml(x.q.text.slice(0, 130), { math: nqM(x.s), inline: true }) : "سؤال صورة")}</td><td>${x.dist.map((dd, k) => x.q.options[k] ? `<span style="${k === +x.q.correct ? "color:#166534;font-weight:900" : ""}">${L[k]}: ${maAr(x.n ? Math.round(dd / x.n * 100) : 0)}٪</span>` : "").filter(Boolean).join(" • ")}</td><td><b style="color:${pC(x.p)}">${maAr(x.p)}٪</b></td></tr>`).join("")}</tbody></table>`); }
  if (has("qs")) { const out = subs.filter(sb => sb.questions.length).map(sb => { const X = qAll.filter(x => x.s === sb.name);
      return `<div class="qsub">📚 ${ptEsc(sb.name)} <small>(${maAr(X.length)} سؤالاً)</small></div>${o.intro && sb.intro.length ? sb.intro.map(im => nqIsImg(im) ? `<img class="qin" src="${im}">` : `<div style="border:1.5px solid #0f2847;border-radius:10px;padding:8px 12px;margin:6px 0;line-height:1.9;text-align:justify">${String(im).split(/\n+/).filter(Boolean).map(x => x.startsWith("# ") ? `<div style="text-align:center;font-weight:900">${ptEsc(x.slice(2))}</div>` : x.startsWith("## ") ? `<div style="text-align:center;font-size:.85em;color:#8a6d0b">${ptEsc(x.slice(3))}</div>` : `<p style="margin:0 0 4px">${ptEsc(x.replace(/^§ /, ""))}</p>`).join("")}</div>`).join("") : ""}${X.map(x => `<div class="qq"><div class="qh"><span class="qn">${maAr(x.i + 1)}</span>${x.q.skill ? `<span class="qsk" style="background:${nqSkC(x.q.skill)}">${ptEsc(x.q.skill)}</span>` : ""}<span class="qg">${maAr(+x.q.grade || 0)} درجة</span><span class="qr" style="background:${pB(x.n ? x.p : null)};color:${pC(x.n ? x.p : null)}">${x.n ? `✓ ${maAr(x.p)}٪ أجابوا صحيحاً` : "لم يُجب عنه أحد"}</span><small class="qc">${maAr(x.n)} أجاب${x.skip ? ` • ${maAr(x.skip)} لم يُجب` : ""}</small></div>${x.q.text ? `<div class="qt">${mthHtml(x.q.text, { math: nqM(sb.name), inline: true })}</div>` : ""}${o.qImg && x.q.image ? `<img class="qi" src="${x.q.image}">` : ""}<div class="op">${x.q.options.map((op, k) => { if (!op) return ""; const pc = x.n ? Math.round(x.dist[k] / x.n * 100) : 0; const ok = k === +x.q.correct; return `<div class="o${ok ? " ok" : ""}"><span class="ol">${L[k]}</span><span class="ot">${mthHtml(op, { math: nqM(sb.name), inline: true })}${ok ? ` <b class="okb">✓ الإجابة الصحيحة</b>` : ""}</span><span class="ob"><i style="width:${pc}%;background:${ok ? "#16a34a" : pc >= 25 ? "#ef4444" : "#94a3b8"}"></i></span><b class="opc">${maAr(pc)}٪ <small>(${maAr(x.dist[k])})</small></b></div>`; }).join("")}</div></div>`).join("")}`; }).join("");
    blk("الأسئلة مع نتيجة كل سؤال وتوزيع الإجابات", out); }
  if (has("stu") && F.length) { const row = (r, i) => { const p = nqPct(r); const g = nqGrade(p); return `<tr><td>${maAr(i)}</td><td class="r"><b>${ptEsc(r.name)}</b></td><td>${nqCls(r.ck)}</td>${subjN.map(n => { const v = (r.res.subjectScores || {})[n]; return `<td>${v ? maAr(v.score) + "/" + maAr(v.maxScore) : "—"}</td>`; }).join("")}<td><b>${maAr(r.res.total)}/${maAr(r.res.maxTotal)}</b></td><td><b>${maAr(p)}٪</b></td><td><span class="lv" style="background:${g.bg};color:${g.color}">${g.label}</span></td></tr>`; };
    const head = `<thead><tr><th>${o.stuBy === "cls" ? "م" : "الترتيب"}</th><th class="r">الطالب</th><th>الفصل</th>${subjN.map(n => `<th>${ptEsc(n)}</th>`).join("")}<th>المجموع</th><th>النسبة</th><th>المستوى</th></tr></thead>`;
    const body = o.stuBy === "cls" && cks.length > 1 ? cks.filter(k => F.some(r => r.ck === k)).map(k => `<tr class="cl"><td colspan="${6 + subjN.length}">🏫 ${nqCls(k)}</td></tr>` + sorted.filter(r => r.ck === k).map((r, i) => row(r, i + 1)).join("")).join("") : sorted.map(r => row(r, rank.get(r))).join("");
    blk(o.stuBy === "cls" && cks.length > 1 ? "نتائج الطلاب حسب الفصل" : "نتائج الطلاب مرتبة حسب الدرجة", `<table>${head}<tbody>${body}</tbody></table>`); }
  if (has("miss") && missing.length) blk(`لم يختبروا بعد (${maAr(missing.length)})`, `<div class="ms">${missing.map(st => ptEsc(st.name) + (cks.length > 1 ? " <small>(" + sttCk(st.ck) + ")</small>" : "")).join(" • ")}</div>`);
  // ── نموذج تسليم المعلم: لكل مادة صفحة مستقلة
  const hands = !has("hand") ? "" : subs.filter(sb => sb.questions.length).map(sb => {
    const X = qAll.filter(x => x.s === sb.name && x.n); const sp = r => { const v = (r.res.subjectScores || {})[sb.name]; return v && v.maxScore ? Math.round(v.score / v.maxScore * 100) : null; };
    const P = F.map(sp).filter(v => v != null); const av = P.length ? P.reduce((a, b) => a + b, 0) / P.length : null; const pass = P.filter(v => v >= 60).length;
    const weakAll = [...X].sort((a, b) => a.p - b.p).filter(x => x.p < 80); const weak = weakAll.slice(0, 10); const low = F.filter(r => sp(r) != null && sp(r) < 60).sort((a, b) => sp(a) - sp(b));
    const sks = [...new Set(X.map(x => x.q.skill).filter(Boolean))].map(k => { const Q = X.filter(x => x.q.skill === k); let ok = 0, n = 0; F.forEach(r => Q.forEach(x => { n++; if (r.ans && +r.ans[x.q.id] === +x.q.correct && r.ans[x.q.id] !== undefined) ok++; })); return { k, v: n ? Math.round(ok / n * 100) : null }; }).sort((a, b) => (a.v ?? 101) - (b.v ?? 101));
    const plan = [...sks.filter(x => x.v != null && x.v < 80).map(x => `مهارة «${ptEsc(x.k)}» (${maAr(x.v)}٪)`), ...weak.filter(x => !x.q.skill).slice(0, 6).map(x => `${qLbl(x)}: ${ptEsc((x.q.text || "سؤال صورة").slice(0, 60))} (${maAr(x.p)}٪)`)].slice(0, 8);
    while (plan.length < 4) plan.push("");
    const tn = (o.tn || {})[sb.name] || ""; const due = +o.due || 14; const dd = new Date(Date.now() + due * 864e5);
    return `<section class="pg hand">${inHdr(`نموذج تسليم نتائج اختبار نافس التدريبي للمعلم`, `${maDay(new Date())}<br>${asmHij(new Date())}`)}
      <table class="hi"><tr><td class="r"><b>المعلم:</b> ${tn ? `<b class="nm">${ptEsc(tn)}</b>` : "......................................"}</td><td class="r"><b>المادة:</b> ${ptEsc(sb.name)}</td><td class="r"><b>الفصل:</b> ${cks.length === 1 ? nqCls(cks[0]) : cks.map(nqCls).join("، ")}</td></tr><tr><td class="r" colspan="2"><b>الاختبار:</b> ${ptEsc(ex.title)}</td><td class="r"><b>تاريخ التسليم:</b> ${asmHij(new Date())}</td></tr></table>
      <div class="kp"><div><b>${maAr(P.length)}</b>المختبرون من ${maAr(target)}</div><div><b style="color:${av == null ? "#64748b" : nqGrade(av).color}">${av == null ? "—" : maAr(av.toFixed(1)) + "٪"}</b>متوسط المادة</div><div><b>${P.length ? maAr(Math.round(pass / P.length * 100)) : "٠"}٪</b>نسبة النجاح</div><div><b style="color:#dc2626">${maAr(low.length)}</b>طالب دون ٦٠٪</div><div><b style="color:#b45309">${maAr(weakAll.length)}</b>سؤال دون ٨٠٪</div></div>
      <div class="msg">المكرّم الأستاذ / ${tn ? ptEsc(tn) : "................................"} &nbsp;&nbsp;&nbsp;&nbsp;وفقه الله<br>السلام عليكم ورحمة الله وبركاته، وبعد:<br>نرفق لكم نتائج طلابكم في مادة <b>${ptEsc(sb.name)}</b> في اختبار نافس التدريبي، وقد أظهر التحليل جوانب تحتاج إلى معالجة عاجلة موضحة أدناه. نأمل منكم الاطلاع عليها، ووضع خطة علاجية للمهارات والأسئلة الضعيفة، ومتابعة الطلاب المحتاجين للدعم، ثم إعادة قياسها خلال <b>${maAr(due)} يوماً</b> (حتى ${asmHij(dd)}) ورفع ما تم إلى إدارة المدرسة. شاكرين لكم جهودكم المباركة وحرصكم على رفع مستوى أبنائنا.</div>
      ${sks.length ? `<h3>إتقان المهارات في المادة</h3><table><thead><tr><th class="r">المهارة</th><th>نسبة الإتقان</th><th>الحالة</th></tr></thead><tbody>${sks.map(x => `<tr><td class="r"><b>${ptEsc(x.k)}</b></td><td style="background:${pB(x.v)}"><b style="color:${pC(x.v)}">${x.v == null ? "—" : maAr(x.v) + "٪"}</b></td><td>${x.v == null ? "—" : x.v < 50 ? "🔴 تحتاج إعادة شرح" : x.v < 80 ? "🟡 تحتاج تدريباً ومتابعة" : "✅ متقنة"}</td></tr>`).join("")}</tbody></table>` : ""}
      ${weak.length ? `<h3>الأسئلة التي تحتاج معالجة${weakAll.length > weak.length ? ` (أضعف ${maAr(weak.length)} من ${maAr(weakAll.length)})` : ""}</h3><table><thead><tr><th>السؤال</th><th>المهارة</th><th class="r">النص</th><th>الصحيحة</th><th>الخطأ الشائع</th><th>نسبة الصواب</th></tr></thead><tbody>${weak.map(x => { const tw = topWrong(x); return `<tr><td>${maAr(x.i + 1)}</td><td>${ptEsc(x.q.skill || "")}</td><td class="r">${ptEsc((x.q.text || "سؤال صورة").slice(0, 120))}</td><td>${L[+x.q.correct]}) ${ptEsc(String(x.q.options[+x.q.correct] || "").slice(0, 30))}</td><td>${tw ? `${L[tw.o]}) ${ptEsc(String(x.q.options[tw.o] || "").slice(0, 30))} <small>(${maAr(tw.p)}٪)</small>` : "—"}</td><td style="background:${pB(x.p)}"><b style="color:${pC(x.p)}">${maAr(x.p)}٪</b></td></tr>`; }).join("")}</tbody></table>` : `<div class="ok">✅ لا توجد أسئلة دون ٨٠٪ — نشكر لكم هذا الإتقان ونأمل استثماره في الإثراء.</div>`}
      ${low.length ? `<h3>الطلاب المحتاجون إلى دعم دون ٦٠٪ (${maAr(low.length)} طالب)</h3><div class="ms">${low.map(r => `${ptEsc(r.name)} <b style="color:#dc2626">(${maAr(sp(r))}٪)</b>${cks.length > 1 ? ` <small>${nqCls(r.ck)}</small>` : ""}`).join(" • ")}</div>` : ""}
      <h3>الخطة العلاجية (يعبئها المعلم)</h3><table class="pl"><thead><tr><th style="width:26%">المهارة / السؤال</th><th>الإجراء العلاجي والاستراتيجية</th><th style="width:13%">الطلاب المستهدفون</th><th style="width:12%">موعد التنفيذ</th><th style="width:12%">نتيجة إعادة القياس</th></tr></thead><tbody>${plan.map(t => `<tr><td class="r">${t}</td><td></td><td></td><td></td><td></td></tr>`).join("")}</tbody></table>
      <div class="pledge"><b>✍️ إقرار وتعهّد المعلم:</b> أقرّ بأنني استلمت نتائج طلابي في الاختبار التدريبي واطلعت على تحليلها، وأتعهّد بمعالجة جوانب الضعف الموضحة وفق الخطة أعلاه، ومتابعة الطلاب المحتاجين إلى دعم، وإعادة القياس ورفع النتيجة إلى إدارة المدرسة في الموعد المحدد.</div>
      <div class="sg3"><div>المعلم المستلم<br><b class="pn">${tn ? ptEsc(tn) : ""}</b><span>الاسم: ............................</span><span>التوقيع: ..........................</span><span>التاريخ: ...... / ...... / ١٤٤٨هـ</span></div><div>رائد النشاط / المُسلِّم<br><b class="pn">${ptEsc(by || "")}</b><span>التوقيع: ..........................</span></div><div>وكيل الشؤون التعليمية<br><b class="pn"> </b><span>التوقيع: ..........................</span></div><div>مدير المدرسة<br><b class="pn">${SP.principalShort}</b><span>التوقيع: ..........................</span></div></div>
    </section>`; }).join("");
  const main = B.length || has("sig") ? `<section class="pg">${inHdr(`تقرير نتائج ${ptEsc(ttl)}`, `${maDay(new Date())}<br>${asmHij(new Date())}`)}${B.join("")}${has("sig") ? inSig(by, "رائد النشاط") : ""}</section>` : "";
  return main + hands;
}

function nqPrintReport(ex, Fall, Rall, ros, tcls, rep, by, o) {
  const cks = (o.cks && o.cks.length ? tcls.filter(k => o.cks.includes(k)) : tcls); const f = +o.fs || 1;
  const parts = o.mode === "each" ? cks.map(k => nqRepSec(ex, Fall.filter(r => r.ck === k), Rall, ros, [k], rep && rep.ck === k ? rep : null, o.secs, by, `${ex.title} — ${nqCls(k)}`, o))
    : [nqRepSec(ex, Fall.filter(r => cks.length === tcls.length || cks.includes(r.ck)), Rall, ros, cks, rep && (!rep.ck || cks.length === 1 && rep.ck === cks[0]) ? rep : null, o.secs, by, `${ex.title}${cks.length === 1 ? " — " + nqCls(cks[0]) : cks.length < tcls.length ? " — " + cks.map(nqCls).join("، ") : ""}`, o)];
  const z = n => `${(n * f).toFixed(1)}px`;
  const css = `.pg{border-color:#1d4ed8;${o.mode === "each" && !o.clsPage ? "page-break-after:auto;margin-bottom:14px" : ""}}th{background:#1e3a8a}.tt span{background:linear-gradient(135deg,#1d4ed8,#1e3a8a);font-size:${z(15)}}
body{font-size:${z(12)}}table{font-size:${z(11)}}th,td{padding:${z(4)} ${z(5)}}th{font-size:${z(11)}}h3{font-size:${z(14.5)};margin:${z(12)} 0 ${z(5)};color:#1e3a8a;border-right:4px solid #1d4ed8;padding-right:8px;break-after:avoid;page-break-after:avoid}
.blk{${o.brk === "page" ? "break-before:page;page-break-before:always" : "break-before:auto"}}.blk:first-of-type{break-before:auto;page-break-before:auto}
.kp{grid-template-columns:repeat(5,1fr)}.kp div{font-size:${z(11)}}.kp b{font-size:${z(20)};color:#1d4ed8}.lv{font-size:${z(10.5)}}
.cg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.cb{border:1px solid #e2e8f0;border-radius:8px;padding:6px 8px;break-inside:avoid;margin-bottom:6px}.cb h4{margin:0 0 4px;font-size:${z(11.5)};color:#1e3a8a}
.ai{white-space:pre-wrap;line-height:1.9;font-size:${z(11.5)};background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px}tr{break-inside:avoid}tr.cl td{background:#e0e7ff;color:#1e3a8a;font-weight:900;text-align:right;font-size:${z(11.5)}}.ms{font-size:${z(11)};line-height:2}
.qsub{background:linear-gradient(90deg,#1e3a8a,#2563eb);color:#fff;font-weight:900;font-size:${z(13)};border-radius:8px;padding:${z(5)} 12px;margin:10px 0 6px;break-after:avoid;page-break-after:avoid}.qsub small{opacity:.85}.qin{display:block;max-width:100%;max-height:120mm;margin:4px auto 8px;border:1px solid #e2e8f0;border-radius:8px}
.qq{border:1.5px solid #dbe3ef;border-radius:10px;padding:${z(7)} ${z(10)};margin-bottom:${z(7)};break-inside:avoid;page-break-inside:avoid}.qh{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px}
.qn{display:inline-grid;place-items:center;min-width:${z(24)};height:${z(24)};border-radius:7px;background:#1d4ed8;color:#fff;font-weight:900;font-size:${z(12)}}.qsk{color:#fff;border-radius:6px;padding:1px 8px;font-weight:900;font-size:${z(10)}}.qg{font-size:${z(10)};color:#64748b;font-weight:800}
.qr{margin-right:auto;border-radius:999px;padding:2px 10px;font-weight:900;font-size:${z(11)}}.qc{font-size:${z(9.5)};color:#64748b;font-weight:700}.qt{font-size:${z(12.5)};font-weight:700;line-height:1.85;margin:2px 0 6px;color:#0f172a}.qi{display:block;max-width:100%;max-height:70mm;margin:4px auto 6px;border-radius:6px}
.op{display:grid;gap:${z(3)}}.o{display:grid;grid-template-columns:${z(22)} minmax(0,1fr) 28% ${z(64)};gap:8px;align-items:center;border:1px solid #eef2f7;border-radius:7px;padding:${z(3)} ${z(6)};font-size:${z(11.5)}}.o.ok{background:#f0fdf4;border-color:#86efac}
.ol{display:inline-grid;place-items:center;width:${z(20)};height:${z(20)};border-radius:6px;background:#f1f5f9;font-weight:900}.o.ok .ol{background:#16a34a;color:#fff}.ot{font-weight:700}.okb{color:#15803d;font-size:${z(10)}}.ob{height:${z(9)};background:#eef2f7;border-radius:9px;overflow:hidden}.ob i{display:block;height:100%;border-radius:9px}.opc{text-align:left;font-size:${z(11)}}.opc small{color:#64748b;font-weight:700}
.sg{font-size:${z(11.5)}}
.hand{break-before:page;page-break-before:always}.hand:first-child{break-before:auto;page-break-before:auto}.hi{margin:6px 0}.hi td{font-size:${z(12)};padding:${z(6)} 8px;background:#f8fafc}.hi .nm{color:#1d4ed8}
.msg{border:1.5px solid #bfdbfe;background:#eff6ff;border-radius:10px;padding:${z(8)} ${z(12)};font-size:${z(12)};line-height:2.05;margin:8px 0}.ok{border:1.5px solid #86efac;background:#f0fdf4;border-radius:10px;padding:8px 12px;font-weight:800;font-size:${z(12)};margin:8px 0}
.pl td{height:${z(30)}}.pledge{border:2px dashed #1d4ed8;border-radius:10px;padding:${z(8)} ${z(12)};font-size:${z(11.5)};line-height:2;margin:10px 0;background:#fff}
.hand h3{font-size:12.5px;margin:7px 0 3px}.hand table{font-size:10.5px}.hand th,.hand td{padding:3px 5px}.hand th{font-size:10.5px}.hand .kp{margin:5px 0}.hand .kp div{font-size:10px;padding:4px}.hand .kp b{font-size:16px}.hand .msg{font-size:11.5px;line-height:1.85;padding:6px 10px;margin:5px 0}.hand .hi td{font-size:11.5px;padding:4px 8px}.hand .pl td{height:24px}.hand .pledge{font-size:11px;line-height:1.8;padding:6px 10px;margin:7px 0}.hand .ms{font-size:10.5px;line-height:1.8}.hand .sg3{font-size:10.5px;margin-top:8px}.hand .sg3 span{margin-top:7px}.hand .hd{padding:2px 0 4px}.hand .tt{margin:4px 0}
.sg3{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:8px;margin-top:12px;font-weight:800;font-size:${z(11)};text-align:center}.sg3 span{display:block;margin-top:${z(9)};color:#64748b;font-weight:700}.sg3 .pn{display:block;margin-top:3px;color:#1d4ed8;min-height:1em}`;
  inOpen(parts.join(""), "تقرير نافس", css);
}

function NqTimeCell({ tm, n }) { if (!tm) return <span style={{ color: "#cbd5e1" }}>—</span>; const fast = n > 2 && tm.dur / n < 5; const tos = maArr(tm.to).length;
  return <div style={{ display: "grid", gap: 2, fontSize: 11.5, fontWeight: 800, justifyItems: "center" }} title={`بدأ: ${new Date(tm.t0).toLocaleTimeString("ar-SA")}${tm.lim ? ` • المسموح ${nqDur(tm.lim)}` : ""}`}>
    <b style={{ fontSize: 12.5, color: "#1e3a8a" }}>{nqDur(tm.dur)}{tm.lim ? <small style={{ color: "#94a3b8" }}> / {nqDur(tm.lim)}</small> : null}</b>
    <div style={{ display: "flex", gap: 3, flexWrap: "wrap", justifyContent: "center" }}>
      {tm.why === "time" && <span style={{ background: "#fef3c7", color: "#92400e", borderRadius: 6, padding: "0 5px" }}>⏰ سُلّم بانتهاء الوقت</span>}
      {tm.bl > 0 && <span style={{ background: "#fee2e2", color: "#b91c1c", borderRadius: 6, padding: "0 5px" }}>👁️ غادر {maAr(tm.bl)}</span>}
      {tos > 0 && <span style={{ background: "#f1f5f9", color: "#475569", borderRadius: 6, padding: "0 5px" }}>⌛ {maAr(tos)} بلا إجابة</span>}
      {fast && <span style={{ background: "#ede9fe", color: "#6d28d9", borderRadius: 6, padding: "0 5px" }}>⚡ سريع جداً</span>}</div></div>; }


// 📊 لوحة النتائج الاحترافية (تبويب الرسوم البيانية) — تصميم إحصائي متكامل يناسب الجوال والكمبيوتر
const ND_CSS = `
.nd{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;direction:rtl}
.nd *{box-sizing:border-box}
.nd-hero{background:radial-gradient(120% 140% at 100% 0%,#1d4ed8 0%,#1e3a8a 45%,#0b1f4d 100%);border-radius:22px;padding:18px;color:#fff;display:grid;grid-template-columns:auto minmax(0,1fr);gap:18px;align-items:center;position:relative;overflow:hidden;box-shadow:0 18px 40px -22px #1e3a8a}
.nd-hero:after{content:"";position:absolute;width:280px;height:280px;border-radius:50%;left:-90px;bottom:-140px;background:radial-gradient(circle,#fbbf2433,transparent 65%)}
.nd-hero h2{margin:0;font-size:17px;font-weight:900;line-height:1.5}
.nd-ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.nd-ch span{background:#ffffff1a;border-radius:99px;padding:4px 10px;font-size:12px;color:#e2e8f0;font-weight:700}.nd-ch b{color:#fff}
@media(max-width:720px){.nd-ch{justify-content:center}}.nd-hero p{margin:4px 0 0;color:#cbd5e1;font-size:13px;line-height:1.8}
.nd-kp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:12px;position:relative;z-index:1}
.nd-kp>div{background:#ffffff14;border:1px solid #ffffff26;border-radius:14px;padding:9px 8px;text-align:center}
.nd-kp b{display:block;font-size:20px;font-weight:900}.nd-kp small{font-size:11px;color:#cbd5e1;font-weight:700}
.nd-c{background:#fff;border-radius:20px;padding:16px;border:1px solid #e8edf5;box-shadow:0 6px 24px -18px #0f172a;min-width:0}
.nd-h{display:flex;align-items:center;gap:8px;margin-bottom:12px}.nd-h b{font-size:15.5px;color:#0f172a;font-weight:900;flex:1}.nd-h small{color:#94a3b8;font-weight:700;font-size:11.5px}
.nd-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.nd-sb{display:grid;gap:12px}
.nd-s{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:10px;align-items:center}
.nd-s .ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:21px}
.nd-s .nm{font-weight:900;font-size:14px;color:#0f172a;display:flex;justify-content:space-between;gap:6px}
.nd-s .nm em{font-style:normal;color:#94a3b8;font-size:11.5px;font-weight:700}
.nd-trk{position:relative;height:14px;border-radius:99px;background:#eef2f7;margin-top:6px;overflow:hidden}
.nd-trk i{position:absolute;inset:0 0 0 auto;border-radius:99px;transition:width .8s}
.nd-trk u{position:absolute;top:-2px;bottom:-2px;width:2px;background:#0f172a55}
.nd-s .v{font-size:22px;font-weight:900;min-width:58px;text-align:center}
.nd-lg{display:grid;gap:7px;align-content:center}
.nd-lg div{display:grid;grid-template-columns:12px minmax(0,1fr) auto auto;gap:8px;align-items:center;font-size:13px;font-weight:800}
.nd-lg span{width:12px;height:12px;border-radius:4px}.nd-lg em{font-style:normal;color:#94a3b8;font-size:11.5px}
.nd-cl{display:grid;gap:10px}
.nd-cr{display:grid;grid-template-columns:30px 62px minmax(0,1fr) 52px;gap:8px;align-items:center}
.nd-cr .rk{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-weight:900;font-size:13px;background:#f1f5f9;color:#475569}
.nd-cr .cn{font-weight:900;font-size:14px}
.nd-cr .bx{display:grid;gap:4px}
.nd-cr .cov{height:5px;border-radius:9px;background:#eef2f7;overflow:hidden}.nd-cr .cov i{display:block;height:100%;background:#38bdf8;border-radius:9px;margin-inline-start:auto}
.nd-cr .pv{font-weight:900;font-size:16px;text-align:center}
.nd-hm{display:grid;gap:12px}
.nd-hm .row b{font-size:13px;color:#334155;display:block;margin-bottom:6px}
.nd-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px}
.nd-t{border-radius:11px;padding:6px 2px;text-align:center;color:#fff;font-weight:900;font-size:13px;line-height:1.2;cursor:default;position:relative}
.nd-t small{display:block;font-size:10px;opacity:.85;font-weight:700}
.nd-key{display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;font-weight:800;color:#64748b}.nd-key span{display:inline-flex;gap:5px;align-items:center}.nd-key i{width:11px;height:11px;border-radius:3px;display:inline-block}
.nd-sk{display:grid;gap:9px}
.nd-skr{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,2fr) 46px;gap:10px;align-items:center;font-size:13px;font-weight:800}
.nd-skr .bar{height:12px;border-radius:99px;background:#eef2f7;overflow:hidden}.nd-skr .bar i{display:block;height:100%;border-radius:99px;margin-inline-start:auto}
.nd-pp{display:grid;gap:6px}
.nd-p{display:grid;grid-template-columns:26px minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 10px;border-radius:12px;font-size:13.5px}
.nd-p .n{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;font-weight:900;font-size:12px}
.nd-p b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nd-p em{font-style:normal;color:#64748b;font-size:11.5px;font-weight:700;margin-inline-start:6px}
@media(max-width:720px){.nd-g2{grid-template-columns:minmax(0,1fr)}.nd-hero{grid-template-columns:minmax(0,1fr);text-align:center}.nd-hero svg{justify-self:center}.nd-kp{grid-template-columns:repeat(2,minmax(0,1fr))}.nd-cr{grid-template-columns:28px 52px minmax(0,1fr) 46px}}
`;
const ndCol = p => p >= 90 ? "#15803d" : p >= 80 ? "#2563eb" : p >= 70 ? "#7c3aed" : p >= 60 ? "#ea580c" : p >= 50 ? "#dc2626" : "#991b1b";
const ND_SUBJ_IC = n => /رياض/.test(n) ? ["🧮", "#eef2ff", "#4f46e5"] : /علوم/.test(n) ? ["🔬", "#ecfdf5", "#059669"] : /إنجليز|انجليز|English/i.test(n) ? ["🔤", "#fff7ed", "#ea580c"] : /عرب|لغتي|قراءة/.test(n) ? ["📖", "#fdf2f8", "#db2777"] : ["📘", "#f0f9ff", "#0284c7"];
function NdRing({ v, size = 132, sw = 13, label, sub, col }) {
  const R = (size - sw) / 2, C = 2 * Math.PI * R, p = Math.max(0, Math.min(100, v || 0)), c = col || ndCol(p);
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: "relative", zIndex: 1, flex: "none" }}><defs><linearGradient id={"ndg" + size} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor={c} /></linearGradient></defs>
    <circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="#ffffff22" strokeWidth={sw} /><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={`url(#ndg${size})`} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${C * p / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
    <text x="50%" y="47%" textAnchor="middle" fill="#fff" fontSize={size * .24} fontWeight="900">{maAr(Math.round(p))}٪</text><text x="50%" y="66%" textAnchor="middle" fill="#cbd5e1" fontSize={size * .09} fontWeight="700">{label}</text>{sub && <text x="50%" y="78%" textAnchor="middle" fill="#fbbf24" fontSize={size * .085} fontWeight="900">{sub}</text>}</svg>;
}
function NdDonut({ items, total }) {
  const S = 150, R = 56, sw = 22, C = 2 * Math.PI * R; let acc = 0; const T = total || items.reduce((a, x) => a + x.v, 0) || 1;
  return <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ flex: "none" }}><circle cx={S / 2} cy={S / 2} r={R} fill="none" stroke="#f1f5f9" strokeWidth={sw} />
    {items.filter(x => x.v).map((x, i) => { const L = C * x.v / T; const el = <circle key={i} cx={S / 2} cy={S / 2} r={R} fill="none" stroke={x.c} strokeWidth={sw} strokeDasharray={`${Math.max(0, L - 2)} ${C}`} strokeDashoffset={-acc} transform={`rotate(-90 ${S / 2} ${S / 2})`} />; acc += L; return el; })}
    <text x="50%" y="48%" textAnchor="middle" fontSize="28" fontWeight="900" fill="#0f172a">{maAr(T)}</text><text x="50%" y="63%" textAnchor="middle" fontSize="11" fontWeight="800" fill="#94a3b8">طالباً</text></svg>;
}
function NdHist({ pcs, avg, med }) {
  const W = 420, H = 230, pl = 6, pr = 6, pt = 26, pb = 30, B = 10, cnt = Array.from({ length: B }, (_, i) => pcs.filter(p => i === 9 ? p >= 90 : p >= i * 10 && p < i * 10 + 10).length), M = Math.max(1, ...cnt), bw = (W - pl - pr) / B;
  const x = v => W - pr - (v / 100) * (W - pl - pr); const y = v => H - pb - v / M * (H - pt - pb);
  const pts = cnt.map((c, i) => [x(i * 10 + 5), y(c)]); const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  return <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }}>
    <defs><linearGradient id="ndhg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6366f1" stopOpacity=".9" /><stop offset="1" stopColor="#6366f1" stopOpacity=".25" /></linearGradient></defs>
    <rect x={x(60)} y={pt - 6} width={x(0) - x(60)} height={H - pt - pb + 6} fill="#fef2f2" rx="8" /><text x={(x(60) + x(0)) / 2} y={pt + 8} textAnchor="middle" fontSize="12" fontWeight="800" fill="#ef4444">منطقة الإخفاق (&lt;٦٠٪)</text>
    {cnt.map((c, i) => { const X = x(i * 10 + 10) + 3, w = bw - 6; return <g key={i}><rect x={X} y={y(c)} width={w} height={Math.max(0, H - pb - y(c))} rx="7" fill={c ? "url(#ndhg)" : "#eef2f7"} />{c > 0 && <text x={X + w / 2} y={y(c) - 5} textAnchor="middle" fontSize="12" fontWeight="900" fill="#312e81">{maAr(c)}</text>}<text x={X + w / 2} y={H - 10} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">{maAr(i * 10)}+</text></g>; })}
    <path d={path} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round" opacity=".8" />
    {[[avg, "المتوسط", "#0f172a"], [med, "الوسيط", "#059669"]].map(([v, l, c], i) => <g key={l}><line x1={x(v)} x2={x(v)} y1={pt - 4} y2={H - pb} stroke={c} strokeWidth="2" strokeDasharray="5 4" /><rect x={x(v) - 40} y={i ? 36 : 4} width="80" height="22" rx="11" fill={c} /><text x={x(v)} y={i ? 51 : 19} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#fff">{l} {maAr(Math.round(v))}٪</text></g>)}
    <line x1={pl} x2={W - pr} y1={H - pb} y2={H - pb} stroke="#cbd5e1" /></svg>;
}
function NqDash({ D }) {
  const { F, pcs, avg, med, sd, passN, target, miss, subj, lvItems, byCls, qAll, SKL, skP, sorted, ck, ttl } = D;
  const passP = F.length ? Math.round(passN / F.length * 100) : 0, covP = target ? Math.min(100, Math.round(F.length / target * 100)) : 0, g = nqGrade(avg);
  const best = sorted.slice(0, 5), weak = [...sorted].reverse().slice(0, 5).filter(r => !best.includes(r));
  const cls = [...byCls].filter(x => x.d).sort((a, b) => b.a - a.a);
  const bySub = {}; qAll.filter(x => x.n).forEach(x => (bySub[x.s] = bySub[x.s] || []).push(x));
  const hard = qAll.filter(x => x.n && x.p < 50).length, mid = qAll.filter(x => x.n && x.p >= 50 && x.p < 80).length, easy = qAll.filter(x => x.n && x.p >= 80).length;
  const skl = SKL.map(k => ({ k, v: skP(k, F) })).filter(x => x.v != null).sort((a, b) => a.v - b.v);
  return <div className="nd"><style>{ND_CSS}</style>
    <div className="nd-hero"><NdRing v={avg} label="متوسط الأداء" sub={g.label} />
      <div style={{ minWidth: 0, position: "relative", zIndex: 1 }}><h2>{ttl}</h2><div className="nd-ch"><span>👥 اختبر <b>{maAr(F.length)}</b> من {maAr(Math.max(target, F.length))}</span><span>📍 الوسيط <b>{maAr(Math.round(med))}٪</b></span><span>↔️ التشتت <b>±{maAr(sd.toFixed(1))}</b> {sd < 10 ? "متقارب" : sd < 18 ? "معتدل" : "كبير"}</span></div>
        <div className="nd-kp"><div><b style={{ color: "#86efac" }}>{maAr(passP)}٪</b><small>نسبة النجاح</small></div><div><b style={{ color: "#7dd3fc" }}>{maAr(covP)}٪</b><small>نسبة التغطية</small></div><div><b style={{ color: "#fde68a" }}>{maAr(sorted.length ? nqPct(sorted[0]) : 0)}٪</b><small>أعلى درجة</small></div><div><b style={{ color: "#fca5a5" }}>{maAr(miss)}</b><small>لم يختبروا</small></div></div></div></div>

    {Object.keys(subj).length > 0 && <div className="nd-c"><div className="nd-h"><b>📚 الأداء في كل مادة</b><small>الخط الرأسي = حد النجاح ٦٠٪</small></div><div className="nd-sb">{Object.entries(subj).map(([n, o]) => { const v = Math.round(o.t / o.m * 100), [ic, bg, c] = ND_SUBJ_IC(n); return <div key={n} className="nd-s"><div className="ic" style={{ background: bg }}>{ic}</div><div style={{ minWidth: 0 }}><div className="nm"><span>{n}</span><em>{nqGrade(v).label} • {maAr(o.c)} طالباً</em></div><div className="nd-trk"><i style={{ width: `${v}%`, background: `linear-gradient(270deg,${c},${c}99)` }} /><u style={{ right: "60%" }} /></div></div><div className="v" style={{ color: ndCol(v) }}>{maAr(v)}٪</div></div>; })}</div></div>}

    <div className="nd-g2">
      <div className="nd-c"><div className="nd-h"><b>🏅 توزيع المستويات</b></div><div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}><NdDonut items={lvItems} total={F.length} /><div className="nd-lg" style={{ flex: "1 1 150px" }}>{lvItems.map(x => <div key={x.l}><span style={{ background: x.c }} /><b>{x.l}</b><b style={{ color: x.c }}>{maAr(x.v)}</b><em>{maAr(F.length ? Math.round(x.v / F.length * 100) : 0)}٪</em></div>)}</div></div></div>
      <div className="nd-c"><div className="nd-h"><b>📈 توزيع الدرجات</b><small>عدد الطلاب في كل فئة</small></div><NdHist pcs={pcs} avg={avg} med={med} /></div>
    </div>

    {!ck && cls.length > 0 && <div className="nd-c"><div className="nd-h"><b>🏫 ترتيب الفصول</b><small>الشريط الأزرق الرفيع = نسبة من اختبر</small></div><div className="nd-cl">{cls.map((x, i) => <div key={x.k} className="nd-cr"><div className="rk" style={i < 3 ? { background: ["#fbbf24", "#cbd5e1", "#fdba74"][i], color: "#0f172a" } : {}}>{i < 3 ? ["🥇", "🥈", "🥉"][i] : maAr(i + 1)}</div><div className="cn">{nqCls(x.k)}<div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700 }}>{maAr(x.d)}/{maAr(x.n)}</div></div><div className="bx"><div className="nd-trk" style={{ marginTop: 0 }}><i style={{ width: `${x.a}%`, background: `linear-gradient(270deg,${ndCol(x.a)},${ndCol(x.a)}aa)` }} /><u style={{ right: "60%" }} /></div><div className="cov"><i style={{ width: `${x.n ? Math.min(100, x.d / x.n * 100) : 0}%` }} /></div></div><div className="pv" style={{ color: ndCol(x.a) }}>{maAr(Math.round(x.a))}٪</div></div>)}</div></div>}

    {Object.keys(bySub).length > 0 && <div className="nd-c"><div className="nd-h"><b>🧩 خريطة الأسئلة</b><small>{maAr(hard)} صعب • {maAr(mid)} متوسط • {maAr(easy)} متقن</small></div>
      <div className="nd-key" style={{ marginBottom: 10 }}>{[["#15803d", "٨٠٪ فأكثر"], ["#2563eb", "٧٠–٧٩"], ["#ea580c", "٥٠–٦٩"], ["#dc2626", "أقل من ٥٠ — أعد شرحه"]].map(([c, l]) => <span key={l}><i style={{ background: c }} />{l}</span>)}</div>
      <div className="nd-hm">{Object.entries(bySub).map(([s, L]) => <div key={s} className="row"><b>{ND_SUBJ_IC(s)[0]} {s}</b><div className="nd-tiles">{L.map(x => { const c = x.p >= 80 ? "#15803d" : x.p >= 70 ? "#2563eb" : x.p >= 50 ? "#ea580c" : "#dc2626"; return <div key={x.q.id} className="nd-t" title={`${s} — سؤال ${x.i + 1}: ${String(x.q.text || "سؤال صورة").replace(/[\u202A-\u202E]/g, "").slice(0, 120)}\nأجاب صحيحاً ${x.p}٪ من ${x.n}`} style={{ background: `linear-gradient(160deg,${c},${c}cc)` }}><small>س{maAr(x.i + 1)}</small>{maAr(x.p)}</div>; })}</div></div>)}</div></div>}

    {skl.length > 0 && <div className="nd-c"><div className="nd-h"><b>🎯 المهارات من الأضعف إلى الأقوى</b></div><div className="nd-sk">{skl.map(x => <div key={x.k} className="nd-skr"><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={x.k}>{x.k}</span><div className="bar"><i style={{ width: `${x.v}%`, background: ndCol(x.v) }} /></div><b style={{ color: ndCol(x.v), textAlign: "center" }}>{maAr(x.v)}٪</b></div>)}</div></div>}

    {sorted.length > 1 && <div className="nd-g2">{[[best, "🌟 الأعلى أداءً", "#15803d", "#f0fdf4"], [weak, "🤝 يحتاجون دعماً", "#dc2626", "#fef2f2"]].map(([L, t, c, b]) => <div key={t} className="nd-c"><div className="nd-h"><b style={{ color: c }}>{t}</b></div><div className="nd-pp">{L.map((r, i) => <div key={i} className="nd-p" style={{ background: b }}><div className="n" style={{ background: c, color: "#fff" }}>{maAr(i + 1)}</div><b>{r.name}<em>{nqCls(r.ck)}</em></b><b style={{ color: c }}>{maAr(nqPct(r))}٪</b></div>)}</div></div>)}</div>}
  </div>;
}

// 📈 مقارنة المهارات: اختبار قبلي ↔ بعدي (رياضيات • علوم • لغتي) — مهارتان لكل مادة، النسبة قبل/بعد ومقدار التحسن
const PP_SUB = [["math", "الرياضيات", /رياض/], ["sci", "العلوم", /علوم/], ["arb", "لغتي", /لغتي|عربي/]];
const ppN = t => String(t || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[ًٌٍَُِّْـ]/g, "").replace(/\s+/g, " ").trim();
const ppSk = q => String(q.ls || q.skill || "").trim();
const ppRx = { pre: /قبل|تشخيص|قياس المستوى|قياس مستوى/, post: /بعد|ختام|نهائ/ };
export function NqPrePost({ exams, onBack }) {
  const subOf = (ex, re) => nqSubs(ex).filter(s => re.test(ppN(s.name)) || re.test(ppN(ex.title)));
  const pick = (re, kind) => { const L = exams.filter(x => subOf(x, re).some(s => s.questions.some(ppSk))); return (L.find(x => ppRx[kind].test(ppN(x.title)) || (kind === "pre" && x.kind === "place")) || {}).id || ""; };
  const [S, setS] = useState(() => Object.fromEntries(PP_SUB.map(([k, , re]) => [k, { pre: pick(re, "pre"), post: pick(re, "post"), sk: [] }])));
  const [R, setR] = useState({}); const [busy, setBusy] = useState(false);
  const ids = [...new Set(Object.values(S).flatMap(x => [x.pre, x.post]).filter(Boolean))];
  useEffect(() => { let on = true; (async () => { const need = ids.filter(id => !R[id]); if (!need.length) return; setBusy(true); const o = {}; await Promise.all(need.map(async id => { o[id] = ptVals(await maGet(`${NQ_RES}/${id}`)).filter(r => r && r.ans); })); if (on) { setR(p => ({ ...p, ...o })); setBusy(false); } })(); return () => { on = false; }; }, [ids.join("|")]);
  const exOf = id => exams.find(x => x.id === id);
  const skills = (id, re) => { const ex = exOf(id); const m = {}; if (ex) subOf(ex, re).forEach(s => s.questions.forEach(q => { const k = ppSk(q); if (k) (m[ppN(k)] = m[ppN(k)] || { t: k, q: [] }).q.push(q); })); return m; };
  const stat = (id, Q, only) => { const L = (R[id] || []).filter(r => !only || only.has(r.ck + "|" + (r.sid || r.name))); let ok = 0, tot = 0, mas = 0, n = 0; L.forEach(r => { let a = 0, c = 0; Q.forEach(q => { if (r.ans[q.id] !== undefined) a++; if (r.ans[q.id] !== undefined && +r.ans[q.id] === +q.correct) c++; }); if (!a) return; n++; ok += c; tot += Q.length; if (c / Q.length >= .8) mas++; }); return { n, pct: tot ? Math.round(ok / tot * 100) : null, mas: n ? Math.round(mas / n * 100) : null }; };
  const calc = PP_SUB.map(([k, nm, re]) => { const x = S[k]; const A = skills(x.pre, re), B = skills(x.post, re); const common = Object.keys(A).filter(key => B[key]).sort((a, b) => (B[b].q.length + A[b].q.length) - (B[a].q.length + A[a].q.length));
    const sk = (x.sk.length ? x.sk : common.slice(0, 2)).filter(key => A[key] && B[key]);
    const both = new Set((R[x.pre] || []).map(r => r.ck + "|" + (r.sid || r.name)).filter(id => (R[x.post] || []).some(r => r.ck + "|" + (r.sid || r.name) === id)));
    const useM = both.size >= 5; const rows = sk.map(key => { const a = stat(x.pre, A[key].q, useM ? both : null), b = stat(x.post, B[key].q, useM ? both : null); return { t: A[key].t, nq: [A[key].q.length, B[key].q.length], a, b, d: a.pct != null && b.pct != null ? b.pct - a.pct : null }; });
    return { k, nm, x, common: common.map(key => ({ key, t: A[key].t })), rows, both: both.size, useM }; });
  const set = (k, v) => setS(o => ({ ...o, [k]: { ...o[k], ...v } }));
  const dTxt = d => (d == null ? "—" : d > 0 ? `▲ ${maAr(d)} نقطة` : d < 0 ? `▼ ${maAr(-d)} نقطة` : "ثابت");
  const dCol = d => (d == null ? "#64748b" : d >= 10 ? "#15803d" : d > 0 ? "#65a30d" : d < 0 ? "#b91c1c" : "#64748b");
  const verdict = d => (d == null ? "" : d >= 20 ? "تحسّن كبير" : d >= 10 ? "تحسّن جيد" : d > 0 ? "تحسّن طفيف" : d === 0 ? "دون تغيير" : "تراجع يحتاج معالجة");
  const printIt = () => { const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const sec = calc.filter(c => c.rows.length).map(c => `<h3>📘 ${esc(c.nm)}</h3><p class="mt">القبلي: ${esc((exOf(c.x.pre) || {}).title || "—")} • البعدي: ${esc((exOf(c.x.post) || {}).title || "—")} • ${c.useM ? `المقارنة على ${maAr(c.both)} طالباً أدّوا الاختبارين` : "المقارنة على جميع من أدّى كل اختبار"}</p>
      <table><tr><th>المهارة</th><th>القبلي<br><small>نسبة الإجابة الصحيحة</small></th><th>البعدي<br><small>نسبة الإجابة الصحيحة</small></th><th>مقدار التحسن</th><th>المتقنون (٨٠٪ فأكثر)<br><small>قبلي ← بعدي</small></th><th>الحكم</th></tr>
      ${c.rows.map(r => `<tr><td class="n">${esc(r.t)}<br><small>${maAr(r.nq[0])} / ${maAr(r.nq[1])} سؤال</small></td><td><b>${r.a.pct == null ? "—" : maAr(r.a.pct) + "٪"}</b><div class="br"><i style="width:${r.a.pct || 0}%;background:#94a3b8"></i></div><small>${maAr(r.a.n)} طالب</small></td><td><b>${r.b.pct == null ? "—" : maAr(r.b.pct) + "٪"}</b><div class="br"><i style="width:${r.b.pct || 0}%;background:#0b2d4a"></i></div><small>${maAr(r.b.n)} طالب</small></td><td style="color:${dCol(r.d)};font-weight:700">${dTxt(r.d)}</td><td>${r.a.mas == null ? "—" : maAr(r.a.mas) + "٪"} ← ${r.b.mas == null ? "—" : maAr(r.b.mas) + "٪"}</td><td style="color:${dCol(r.d)};font-weight:700">${verdict(r.d)}</td></tr>`).join("")}</table>`).join("");
    const h = `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير التحسن في المهارات</title><style>@page{size:A4;margin:12mm}body{font-family:'Noto Naskh Arabic','Sakkal Majalla','Traditional Arabic',serif;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid #0b2d4a;box-shadow:0 3px 0 -1px #c9a227;padding-bottom:6px;margin-bottom:10px}.hd img{height:56px}.hd div{font-weight:700;font-size:12.5px;line-height:1.8}h1{text-align:center;color:#0b2d4a;font-size:20px;margin:8px 0}h3{color:#0b2d4a;border-right:5px solid #c9a227;padding-right:8px;margin:16px 0 4px}.mt{font-size:12px;color:#475569;font-weight:700;margin:2px 0 6px}table{width:100%;border-collapse:collapse;font-size:12.5px}th{background:#0b2d4a;color:#fff;padding:6px;border:1px solid #0b2d4a}td{border:1px solid #cbd5e1;padding:6px;text-align:center}td.n{text-align:right;font-weight:700}.br{height:6px;background:#e2e8f0;border-radius:9px;overflow:hidden;margin:3px 0}.br i{display:block;height:100%}small{color:#64748b}.ft{margin-top:22px;display:grid;grid-template-columns:1fr 1fr;font-weight:700}</style></head><body>
<div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>${esc(SP.name || "متوسطة الأمير عبدالمجيد الأولى")}</div><img src="${MOE_LOGO}"><div style="text-align:left">الاختبارات التدريبية<br>${esc(maHijri(new Date()))}</div></div>
<h1>📈 تقرير التحسن في المهارات بين الاختبار القبلي والبعدي</h1>${sec || "<p>لا توجد بيانات كافية.</p>"}
<p style="font-size:12px;color:#475569;font-weight:700;margin-top:10px">طريقة الحساب: نسبة الإجابة الصحيحة = مجموع الإجابات الصحيحة في أسئلة المهارة ÷ عدد أسئلتها لكل الطلاب. مقدار التحسن = نسبة البعدي − نسبة القبلي (بالنقاط المئوية).</p>
<div class="ft"><div>معلم المادة: ........................</div><div style="text-align:left">مدير المدرسة: ${esc(SP.principalShort || "")}<br>التوقيع: ........................</div></div></body></html>`; printWindow(h); };
  const box = { background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 16, padding: 14, marginBottom: 12 };
  return <div style={{ maxWidth: 980, margin: "0 auto", padding: 12 }}>
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10, flexWrap: "wrap" }}><button className="nq-b" onClick={onBack}>→ رجوع</button><b style={{ fontSize: 19, color: "#1e3a8a", flex: 1 }}>📈 التحسن في المهارات: القبلي ↔ البعدي</b>{busy && <b>⏳</b>}<button className="nq-b" style={{ background: "#0b2d4a", color: "#fde68a" }} onClick={printIt}>🖨️ طباعة التقرير الرسمي</button></div>
    <div style={{ ...box, background: "#eff6ff", borderColor: "#bfdbfe", fontSize: 13.5, fontWeight: 700, color: "#1e3a8a", lineHeight: 1.9 }}>اختر لكل مادة الاختبار القبلي والبعدي، ثم مهارتين مشتركتين بينهما (تُختار تلقائياً الأكثر أسئلة). المهارة = «الدرس/المهارة» المسجّلة في أسئلة الاختبار. إن أدّى ٥ طلاب فأكثر الاختبارين فالمقارنة على هؤلاء فقط (مقارنة عادلة لنفس الطلاب).</div>
    {calc.map(c => { const L = exams.filter(x => subOf(x, PP_SUB.find(p => p[0] === c.k)[2]).length); return <div key={c.k} style={box}>
      <b style={{ fontSize: 17, color: "#0b2d4a" }}>📘 {c.nm}</b>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 8, margin: "8px 0" }}>{[["pre", "🅰️ الاختبار القبلي"], ["post", "🅱️ الاختبار البعدي"]].map(([w, t]) => <label key={w} style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>{t}<select className="nq-in" value={c.x[w]} onChange={e => set(c.k, { [w]: e.target.value, sk: [] })} style={{ width: "100%" }}><option value="">— اختر —</option>{L.map(x => <option key={x.id} value={x.id}>{x.title}</option>)}</select></label>)}</div>
      {c.x.pre && c.x.post && !c.common.length && <div style={{ color: "#b45309", fontWeight: 800, fontSize: 13 }}>⚠️ لا توجد مهارات مشتركة مسجّلة في أسئلة الاختبارين — أضف «الدرس/المهارة» للأسئلة في محرر الاختبار، أو اختر اختبارين بنفس المهارات.</div>}
      {c.common.length > 0 && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>{[0, 1].map(j => <select key={j} className="nq-in" style={{ flex: "1 1 240px" }} value={(c.rows[j] && ppN(c.rows[j].t)) || ""} onChange={e => { const cur = c.rows.map(r => ppN(r.t)); cur[j] = e.target.value; set(c.k, { sk: cur.filter(Boolean) }); }}>{c.common.map(o => <option key={o.key} value={o.key}>المهارة {maAr(j + 1)}: {o.t}</option>)}</select>)}</div>}
      {c.rows.length > 0 && <div style={{ overflowX: "auto" }}><table className="nq-tbl"><thead><tr><th style={{ textAlign: "right" }}>المهارة</th><th>القبلي</th><th>البعدي</th><th>مقدار التحسن</th><th>المتقنون ≥٨٠٪</th></tr></thead><tbody>{c.rows.map((r, j) => <tr key={j}><td style={{ textAlign: "right", fontWeight: 800 }}>{r.t}<div style={{ fontSize: 11.5, color: "#64748b" }}>{maAr(r.nq[0])} / {maAr(r.nq[1])} سؤال</div></td>
        <td><b style={{ fontSize: 17 }}>{r.a.pct == null ? "—" : maAr(r.a.pct) + "٪"}</b><div style={{ fontSize: 11.5, color: "#64748b" }}>{maAr(r.a.n)} طالب</div></td><td><b style={{ fontSize: 17, color: "#0b2d4a" }}>{r.b.pct == null ? "—" : maAr(r.b.pct) + "٪"}</b><div style={{ fontSize: 11.5, color: "#64748b" }}>{maAr(r.b.n)} طالب</div></td>
        <td style={{ color: dCol(r.d), fontWeight: 900, fontSize: 15 }}>{dTxt(r.d)}<div style={{ fontSize: 11.5 }}>{verdict(r.d)}</div></td><td>{r.a.mas == null ? "—" : maAr(r.a.mas) + "٪"} ← {r.b.mas == null ? "—" : maAr(r.b.mas) + "٪"}</td></tr>)}</tbody></table>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginTop: 4 }}>{c.useM ? `✔ المقارنة على ${maAr(c.both)} طالباً أدّوا الاختبارين` : "المقارنة على جميع من أدّى كل اختبار (أقل من ٥ طلاب أدّوا الاختبارين معاً)"}</div></div>}
    </div>; })}
  </div>;
}

function NqResults({ exams, ros, onBack, by, first, lim }) {
  const [eid, setEid] = useState(first || (exams[0] ? exams[0].id : "")); const [R, setR] = useState(null); const [tab, setTab] = useState("charts"); const [ck, setCk] = useState("");
  const [srt, setSrt] = useState("p"); const [q2, setQ2] = useState(""); const [pp, setPp] = useState(null); const [rep, setRep] = useState(null); const [repBusy, setRepBusy] = useState(false); const [repErr, setRepErr] = useState("");
  useEffect(() => { if (!eid) return; setR(null); setRep(null); setRepErr(""); (async () => { const [r, p] = await Promise.all([maGet(`${NQ_RES}/${eid}`), maGet(`${NQ_REP}/${eid}`)]); setR(ptVals(r).map(x => nqLimRec(x, lim))); setRep(p && p.text ? p : null); })(); }, [eid]);
  // 🔄 النتائج تتحدث تلقائياً كل ١٥ ثانية
  useEffect(() => { if (!eid) return; const iv = setInterval(async () => { if (document.hidden) return; const r = await maGet(`${NQ_RES}/${eid}`).catch(() => null); if (!r) return; const N = ptVals(r).map(x => nqLimRec(x, lim)); setR(o => (o && o.length === N.length && JSON.stringify(o) === JSON.stringify(N)) ? o : N); }, 15000); return () => clearInterval(iv); }, [eid]);
  const ex = nqLimEx(exams.find(x => x.id === eid), lim);
  if (!ex) return <div className="nq-card">لا توجد اختبارات <button className="nq-b nq-ghost" onClick={onBack}>→ رجوع</button></div>;
  const tcls = nqTcls(ex).filter(k => !lim || lim.cks.includes(k)); const F = (R || []).filter(r => (!ck || r.ck === ck) && (!lim || lim.cks.includes(r.ck)));
  const target = (ck ? [ck] : tcls).reduce((a, k) => a + nqPool(ex, ros, k).length, 0);
  const pcs = F.map(nqPct); const avg = F.length ? pcs.reduce((a, b) => a + b, 0) / F.length : 0;
  const med = (() => { if (!pcs.length) return 0; const s = [...pcs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; })();
  const sd = F.length ? Math.sqrt(pcs.reduce((a, p) => a + (p - avg) ** 2, 0) / F.length) : 0;
  const passN = pcs.filter(p => p >= 60).length;
  const subj = {}; F.forEach(r => Object.entries(r.res.subjectScores || {}).forEach(([n, { score, maxScore }]) => { if (!maxScore) return; const o = subj[n] = subj[n] || { t: 0, m: 0, c: 0 }; o.t += score; o.m += maxScore; o.c++; }));
  const subjN = Object.keys(subj);
  const lv = {}; F.forEach(r => { const l = nqGrade(nqPct(r)).label; lv[l] = (lv[l] || 0) + 1; });
  const sorted = [...F].sort((a, b) => nqPct(b) - nqPct(a) || (b.res.total - a.res.total));
  const rank = new Map(); sorted.forEach((r, i) => { const prev = sorted[i - 1]; rank.set(r, prev && nqPct(prev) === nqPct(r) ? rank.get(prev) : i + 1); });
  const tbl = [...sorted].filter(r => !q2 || String(r.name).includes(q2)).sort((a, b) => srt === "name" ? String(a.name).localeCompare(String(b.name), "ar") : srt === "ck" ? (String(a.ck).localeCompare(String(b.ck)) || nqPct(b) - nqPct(a)) : srt === "t" ? (b.ts || 0) - (a.ts || 0) : 0);
  const missing = (ck ? [ck] : tcls).flatMap(k => nqPool(ex, ros, k).filter(s => s && s.name && !(R || []).some(r => (r.sid && s.id ? r.sid === s.id : r.ck === k && r.name === s.name))).map(s => ({ ...s, ck: k })));
  const byCls = tcls.map(k => { const L = (R || []).filter(r => r.ck === k); const n = nqPool(ex, ros, k).length; return { k, n, d: L.length, a: L.length ? L.reduce((x, r) => x + nqPct(r), 0) / L.length : 0, top: L.length ? Math.max(...L.map(nqPct)) : 0 }; });
  const qAll = (() => { const out = []; nqSubs(ex).forEach(s => s.questions.forEach((q, i) => { const A = F.filter(r => r.ans && r.ans[q.id] !== undefined); const dist = [0, 1, 2, 3].map(o => A.filter(r => +r.ans[q.id] === o).length); const ok = dist[+q.correct] || 0; out.push({ s: s.name, i, q, n: A.length, skip: F.length - A.length, dist, p: A.length ? Math.round(ok / A.length * 100) : 0 }); })); return out; })();
  const qStats = [...qAll].sort((a, b) => a.p - b.p);
  const multiS = new Set(qAll.map(x => x.s)).size > 1; const qLbl = x => (multiS ? x.s + " " : "") + "س" + maAr(x.i + 1);
  const qCls = x => Object.fromEntries((ck ? [ck] : tcls).map(k => { const A = F.filter(r => r.ck === k && r.ans && r.ans[x.q.id] !== undefined); return [k, A.length ? Math.round(A.filter(r => +r.ans[x.q.id] === +x.q.correct).length / A.length * 100) : null]; }));
  const skQ = {}; qAll.forEach(x => { if (x.q.skill) (skQ[x.q.skill] = skQ[x.q.skill] || []).push(x); }); const SKL = Object.keys(skQ);
  const skP = (sk, rs) => { let ok = 0, n = 0; rs.forEach(r => skQ[sk].forEach(x => { n++; if (r.ans && r.ans[x.q.id] !== undefined && +r.ans[x.q.id] === +x.q.correct) ok++; })); return n ? Math.round(ok / n * 100) : null; };
  const pC = v => v == null ? "#94a3b8" : v >= 80 ? "#166534" : v >= 60 ? "#b45309" : "#dc2626"; const pB = v => v == null ? "#f8fafc" : v >= 80 ? "#dcfce7" : v >= 60 ? "#fef3c7" : "#fee2e2";
  const wrongOf = r => qAll.filter(x => !(r.ans && r.ans[x.q.id] !== undefined && +r.ans[x.q.id] === +x.q.correct));
  const topWrong = x => { let bi = -1, bv = 0; x.dist.forEach((d, o) => { if (o !== +x.q.correct && x.q.options[o] && d > bv) { bv = d; bi = o; } }); return bi < 0 ? null : { o: bi, p: x.n ? Math.round(bv / x.n * 100) : 0 }; };
  const bucket = [["🔴 تحتاج إعادة شرح", "أقل من ٥٠٪ أجابوا صحيحاً — أعد شرح المهارة بمثال جديد ثم أعد القياس", "#dc2626", "#fef2f2", x => x.p < 50], ["🟡 تحتاج متابعة وتدريب", "٥٠–٧٩٪ — تدريب إضافي قصير ومراجعة المشتت الأقوى", "#b45309", "#fffbeb", x => x.p >= 50 && x.p < 80], ["✅ متقنة", "٨٠٪ فأعلى — تُعزَّز وتُستثمر في الإثراء", "#166534", "#f0fdf4", x => x.p >= 80]].map(([t, d, c, b, f]) => ({ t, d, c, b, L: qStats.filter(x => x.n && f(x)) }));
  const hist = Array.from({ length: 10 }, (_, i) => ({ l: i === 9 ? "٩٠-١٠٠" : `${maAr(i * 10)}-${maAr(i * 10 + 9)}`, v: pcs.filter(p => i === 9 ? p >= 90 : p >= i * 10 && p < i * 10 + 10).length, c: nqGrade(i * 10 + 5).color }));
  const lvItems = NQ_LV.map(l => { const g = nqGrade({ "ممتاز": 95, "جيد جداً": 85, "جيد": 75, "مقبول": 65, "ضعيف": 10 }[l]); return { l, v: lv[l] || 0, c: g.color, bg: g.bg }; });
  const subjItems = subjN.map((n, i) => ({ l: n, v: Math.round(subj[n].t / subj[n].m * 100), c: NQ_PAL[i % NQ_PAL.length] }));
  const clsItems = byCls.filter(x => x.d).map(x => ({ l: nqCls(x.k), v: Math.round(x.a), c: nqGrade(x.a).color }));
  const covItems = byCls.map(x => ({ l: nqCls(x.k), v: x.n ? Math.round(x.d / x.n * 100) : 0, c: "#0ea5e9" }));
  const qItems = qAll.filter(x => x.n).map(x => ({ l: `${x.s.slice(0, 6)} ${maAr(x.i + 1)}`, v: x.p, c: nqGrade(x.p).color, t: x.q.text }));
  const ttl = `${ex.title}${ck ? " — " + nqCls(ck) : ""}`;
  const csv = () => {
    const H = ["الترتيب", "الطالب", "الفصل", ...subjN, "المجموع", "من", "النسبة", "المستوى", ...SKL.map(k => "مهارة: " + k), "أسئلة أخطأ فيها"]; const rows = sorted.map(r => [rank.get(r), r.name, nqCls(r.ck), ...subjN.map(n => { const v = (r.res.subjectScores || {})[n]; return v ? `${v.score}/${v.maxScore}` : ""; }), r.res.total, r.res.maxTotal, nqPct(r), nqGrade(nqPct(r)).label, ...SKL.map(k => { const v = skP(k, [r]); return v == null ? "" : v + "%"; }), wrongOf(r).map(x => (multiS ? x.s + " " : "") + "س" + (x.i + 1)).join("، ")]);
    const t = "﻿" + [H, ...rows].map(a => a.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/csv;charset=utf-8" })); a.download = `نتائج ${ttl}.csv`; document.body.appendChild(a); a.click(); a.remove();
  };
  const aiReport = async () => {
    setRepBusy(true); setRepErr("");
    try {
      const data = { الاختبار: ex.title, النطاق: ck ? nqCls(ck) : "كل الفصول المستهدفة", المختبرون: F.length, المستهدفون: target, المتوسط: +avg.toFixed(1), الوسيط: med, الانحراف_المعياري: +sd.toFixed(1), نسبة_النجاح_60: F.length ? Math.round(passN / F.length * 100) : 0, المستويات: lv, المواد: Object.fromEntries(subjItems.map(x => [x.l, x.v + "%"])), الفصول: byCls.map(x => ({ فصل: nqCls(x.k), اختبر: `${x.d}/${x.n}`, متوسط: Math.round(x.a) })), أصعب_الأسئلة: qStats.filter(x => x.n).slice(0, 8).map(x => ({ مادة: x.s, رقم: x.i + 1, سؤال: (x.q.text || "سؤال صورة").slice(0, 160), الخيارات: x.q.options, الصحيحة: x.q.options[+x.q.correct], نسبة_الإجابة_الصحيحة: x.p, توزيع_الإجابات: x.dist })), أسهل_الأسئلة: qStats.filter(x => x.n).slice(-3).map(x => ({ مادة: x.s, سؤال: (x.q.text || "").slice(0, 120), نسبة: x.p })) };
      const t = await nqAI(`أنت خبير قياس وتقويم تربوي في مدرسة متوسطة سعودية. هذه بيانات نتائج اختبار تدريبي على نمط نافس:
${JSON.stringify(data)}
اكتب تقريراً تحليلياً احترافياً موجزاً باللغة العربية لمدير المدرسة والمعلمين، بعناوين قصيرة ونقاط، بدون مقدمات أو رموز Markdown مثل # أو **، يشمل:
١) قراءة عامة للنتائج ومستوى التحصيل.
٢) نقاط القوة.
٣) نقاط الضعف والمهارات التي تحتاج إلى معالجة مع تفسير الأخطاء الشائعة من توزيع الإجابات (المشتتات).
٤) مقارنة الفصول.
٥) توصيات علاجية وإثرائية محددة وقابلة للتنفيذ.`, { max: 3000 });
      const v = { text: t.replace(/\*\*|^#+\s*/gm, "").trim(), at: Date.now(), ck }; setRep(v); maPut(`${NQ_REP}/${eid}`, v);
    } catch (e) { setRepErr(e.message || String(e)); }
    setRepBusy(false);
  };
  const print = () => { let sv = {}; try { sv = JSON.parse(localStorage.getItem("nq-print") || "{}"); } catch {} setPp({ ...NQ_PDEF, ...sv, cks: ck ? [ck] : null, mode: ck ? "all" : (sv.mode || "all") }); };
  const doPrint = () => { try { const { cks, ...keep } = pp; localStorage.setItem("nq-print", JSON.stringify(keep)); } catch {} nqPrintReport(ex, (R || []).filter(r => !lim || lim.cks.includes(r.ck)), R || [], ros, tcls, rep, by, pp); };
  const Card = ({ t, children, x }) => <div className="nq-card">{<div style={{ display: "flex", alignItems: "center", gap: 8 }}><b style={{ color: "#1e3a8a", flex: 1 }}>{t}</b>{x}</div>}{children}</div>;
  return <div className="grid gap-3" style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
    <div style={{ background: "linear-gradient(135deg,#1e3a8a,#2563eb)", borderRadius: 14, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, color: "#fff" }}><div><p style={{ color: "#fbbf24", fontSize: 13, fontWeight: 900, margin: 0 }}>{NQ_SCHOOL}</p><b style={{ fontSize: 17 }}>📊 تقرير وتحليل النتائج</b></div><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="nq-b nq-ghost" onClick={onBack}>→ رجوع</button><button className="nq-b" style={{ background: "#0ea5e9", color: "#fff" }} onClick={csv} disabled={!F.length}>⬇️ Excel</button><button className="nq-b" style={{ background: "#16a34a", color: "#fff" }} onClick={print} disabled={!R}>🖨️ طباعة التقرير</button></div></div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}><select className="nq-inp" value={eid} onChange={e => { setEid(e.target.value); setCk(""); }}>{exams.map(x => <option key={x.id} value={x.id}>{x.title}</option>)}</select><select className="nq-inp" value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول المستهدفة</option>{tcls.map(k => <option key={k} value={k}>{nqCls(k)}</option>)}</select></div>
    {pp && <div className="nq-modal" onClick={() => setPp(null)}><div className="nq-card" style={{ maxWidth: 620, width: "100%", maxHeight: "92vh", overflow: "auto", display: "grid", gap: 12 }} onClick={e => e.stopPropagation()}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><b style={{ fontSize: 18, color: "#1e3a8a", flex: 1 }}>🖨️ طباعة تقرير النتائج</b><button className="nq-b nq-ghost" style={{ padding: "6px 12px" }} onClick={() => setPp(null)}>✕</button></div>
      <div><b style={{ fontSize: 14 }}>١) ماذا أطبع؟</b><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 6 }}>{[["all", "📚 الجميع في تقرير واحد", "كل الفصول المختارة معاً بإحصاء موحّد"], ["each", "🏫 كل فصل بتقرير مستقل", "تقرير كامل لكل فصل في ملف واحد"]].map(([k, l, d]) => <button key={k} type="button" onClick={() => setPp({ ...pp, mode: k })} style={{ textAlign: "right", padding: 10, borderRadius: 12, border: `2px solid ${pp.mode === k ? "#1d4ed8" : "#e2e8f0"}`, background: pp.mode === k ? "#eff6ff" : "#fff", fontFamily: "inherit", cursor: "pointer" }}><b style={{ display: "block", color: "#1e3a8a" }}>{l}</b><small style={{ color: "#64748b", fontWeight: 700 }}>{d}</small></button>)}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8, alignItems: "center" }}><small style={{ fontWeight: 900, color: "#475569" }}>الفصول:</small><button type="button" className={`nq-tab ${!pp.cks ? "on" : ""}`} onClick={() => setPp({ ...pp, cks: null })}>الكل ({maAr(tcls.length)})</button>{tcls.map(k => { const on = !pp.cks || pp.cks.includes(k); return <button key={k} type="button" className={`nq-tab ${pp.cks && on ? "on" : ""}`} onClick={() => { const cur = pp.cks || []; const nx = pp.cks && cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k]; setPp({ ...pp, cks: nx.length && nx.length < tcls.length ? nx : null }); }}>{pp.cks && on ? "✓ " : ""}{nqCls(k)}</button>; })}</div>
        {pp.mode === "each" && <label style={{ display: "block", marginTop: 6, fontSize: 13, fontWeight: 800 }}><input type="checkbox" checked={pp.clsPage} onChange={e => setPp({ ...pp, clsPage: e.target.checked })} /> كل فصل يبدأ في صفحة جديدة</label>}</div>
      <div><div style={{ display: "flex", alignItems: "center", gap: 8 }}><b style={{ fontSize: 14, flex: 1 }}>٢) أقسام التقرير</b><button type="button" className="nq-b nq-ghost" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setPp({ ...pp, secs: NQ_PSEC.map(x => x[0]) })}>تحديد الكل</button><button type="button" className="nq-b nq-ghost" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setPp({ ...pp, secs: [] })}>إلغاء الكل</button></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 6, marginTop: 6 }}>{NQ_PSEC.map(([k, l]) => { const on = pp.secs.includes(k); return <label key={k} style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 10px", borderRadius: 10, border: `1.5px solid ${on ? "#1d4ed8" : "#e2e8f0"}`, background: on ? "#eff6ff" : "#fff", fontWeight: 800, fontSize: 13, cursor: "pointer" }}><input type="checkbox" checked={on} onChange={() => setPp({ ...pp, secs: on ? pp.secs.filter(x => x !== k) : NQ_PSEC.map(x => x[0]).filter(x => x === k || pp.secs.includes(x)) })} />{l}{k === "ai" && !rep ? <small style={{ color: "#94a3b8" }}> (لم يُنشأ بعد)</small> : null}</label>; })}</div>
        {pp.secs.includes("qs") && <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 6, fontSize: 12.5, fontWeight: 800, color: "#475569" }}><label><input type="checkbox" checked={pp.qImg} onChange={e => setPp({ ...pp, qImg: e.target.checked })} /> صور الأسئلة</label><label><input type="checkbox" checked={pp.intro} onChange={e => setPp({ ...pp, intro: e.target.checked })} /> نصوص القراءة (الصور)</label></div>}
        {pp.secs.includes("hand") && <div style={{ marginTop: 8, padding: 10, borderRadius: 12, background: "#eff6ff", border: "1.5px solid #bfdbfe", display: "grid", gap: 6 }}><b style={{ fontSize: 13, color: "#1e3a8a" }}>📨 نموذج تسليم المعلم — صفحة لكل مادة{pp.mode === "each" ? " في كل فصل" : ""}، فيها النتائج ومواطن الخلل وخطة علاجية وإقرار وتوقيع</b>{nqSubs(ex).filter(x => x.questions.length).map(sb => <label key={sb.name} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800 }}><span style={{ minWidth: 110 }}>معلم {sb.name}:</span><input className="nq-inp" style={{ padding: "6px 10px" }} value={(pp.tn || {})[sb.name] || ""} onChange={e => setPp({ ...pp, tn: { ...(pp.tn || {}), [sb.name]: e.target.value } })} placeholder="اتركه فارغاً ليُكتب باليد" /></label>)}<label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800 }}><span style={{ minWidth: 110 }}>مدة المعالجة:</span><input className="nq-inp" type="number" min={3} max={60} style={{ width: 90, padding: "6px 10px" }} value={pp.due || 14} onChange={e => setPp({ ...pp, due: +e.target.value || 14 })} /> يوماً</label><small style={{ color: "#64748b", fontWeight: 700 }}>💡 لطباعة نماذج التسليم وحدها: اختر «كل فصل بتقرير مستقل» واضغط «إلغاء الكل» ثم فعّل هذا القسم فقط.</small></div>}
        {pp.secs.includes("stu") && <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6, alignItems: "center" }}><small style={{ fontWeight: 900, color: "#475569" }}>ترتيب الطلاب:</small>{[["rank", "حسب الدرجة"], ["cls", "حسب الفصل"]].map(([k, l]) => <button key={k} type="button" className={`nq-tab ${pp.stuBy === k ? "on" : ""}`} onClick={() => setPp({ ...pp, stuBy: k })}>{l}</button>)}</div>}</div>
      <div><b style={{ fontSize: 14 }}>٣) التنسيق</b><div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6, alignItems: "center" }}><small style={{ fontWeight: 900, color: "#475569", minWidth: 70 }}>حجم الخط:</small>{[[1, "عادي"], [1.25, "كبير"], [1.5, "كبير جداً"], [1.75, "ضخم"]].map(([k, l]) => <button key={k} type="button" className={`nq-tab ${+pp.fs === k ? "on" : ""}`} style={{ fontSize: 11 + k * 3 }} onClick={() => setPp({ ...pp, fs: k })}>{l}</button>)}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6, alignItems: "center" }}><small style={{ fontWeight: 900, color: "#475569", minWidth: 70 }}>الأقسام:</small>{[["flow", "متتابعة دون فصل الصفحات"], ["page", "كل قسم في صفحة"]].map(([k, l]) => <button key={k} type="button" className={`nq-tab ${pp.brk === k ? "on" : ""}`} onClick={() => setPp({ ...pp, brk: k })}>{l}</button>)}</div></div>
      <button className="nq-b" style={{ background: "#16a34a", color: "#fff", fontSize: 16 }} disabled={!pp.secs.length} onClick={doPrint}>🖨️ طباعة {pp.mode === "each" ? `(${maAr((pp.cks || tcls).length)} تقارير)` : ""}</button>
    </div></div>}
    <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>{[["charts", "📊 الرسوم البيانية"], ["table", "📋 جدول النتائج"], ["ai", "🧠 التقرير التحليلي"], ["cls", "🏫 الفصول"], ["q", "❓ تحليل الأسئلة"], ["plan", "📌 ماذا أعيد شرحه؟"], ["stu", "👤 تحليل الطلاب"], ...(SKL.length ? [["sk", "🎯 المهارات"]] : []), ["miss", `⏳ لم يختبروا (${maAr(missing.length)})`]].map(([k, l]) => <button key={k} className={`nq-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>
    {R === null ? <div className="nq-card" style={{ textAlign: "center", color: "#94a3b8" }}>⏳ جاري تحميل النتائج…</div> : <>
      {tab !== "charts" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(118px,1fr))", gap: 8 }}>{[["👥", "المختبرون", maAr(F.length), `من ${maAr(target)}`, "#1d4ed8", "#dbeafe"], ["📊", "المتوسط", maAr(avg.toFixed(1)) + "٪", `الوسيط ${maAr(Math.round(med))}٪`, "#166534", "#dcfce7"], ["✅", "نسبة النجاح", (F.length ? maAr(Math.round(passN / F.length * 100)) : "٠") + "٪", `${maAr(passN)} طالب ≥ ٦٠٪`, "#0f766e", "#ccfbf1"], ["🎯", "التغطية", (target ? maAr(Math.round(F.length / target * 100)) : "٠") + "٪", `متبقٍ ${maAr(missing.length)}`, "#d97706", "#fef3c7"], ["🏅", "المستوى العام", F.length ? nqGrade(avg).label : "—", `تشتت ±${maAr(sd.toFixed(1))}`, "#6b21a8", "#f3e8ff"]].map(([i, l, v, s, c, b]) => <div key={l} style={{ background: b, borderRadius: 12, padding: "10px 8px", textAlign: "center" }}><div style={{ fontSize: 18 }}>{i}</div><small style={{ color: "#64748b", fontWeight: 800 }}>{l}</small><div style={{ fontSize: 19, fontWeight: 900, color: c }}>{v}</div>{s && <small style={{ color: "#94a3b8", fontWeight: 700 }}>{s}</small>}</div>)}</div>}
      {!F.length && tab !== "miss" && <div className="nq-card" style={{ textAlign: "center", color: "#94a3b8", padding: 30 }}>📭 لا توجد نتائج بعد لهذا الاختبار</div>}
      {F.length > 0 && tab === "charts" && <NqDash D={{ F, pcs, avg, med, sd, passN, target, miss: missing.length, subj, lvItems, byCls, qAll, SKL, skP, sorted, ck, ttl }} />}
      {F.length > 0 && tab === "table" && <div className="nq-card" style={{ padding: 10 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}><input className="nq-inp" style={{ flex: "1 1 160px", padding: "7px 10px" }} value={q2} onChange={e => setQ2(e.target.value)} placeholder="🔍 بحث باسم الطالب" /><select className="nq-inp" style={{ width: "auto", padding: "7px 10px" }} value={srt} onChange={e => setSrt(e.target.value)}><option value="p">ترتيب: الأعلى درجة</option><option value="ck">ترتيب: حسب الفصل</option><option value="name">ترتيب: أبجدي</option><option value="t">ترتيب: الأحدث</option></select></div>
        <div style={{ overflowX: "auto" }}><table className="nq-tbl"><thead><tr><th>الترتيب</th><th style={{ textAlign: "right" }}>الطالب</th><th>الفصل</th>{subjN.map(n => <th key={n}>{n}</th>)}<th>المجموع</th><th>النسبة</th><th>المستوى</th><th>⏱️ الزمن</th><th></th></tr></thead><tbody>{tbl.map((r, i) => { const p = nqPct(r); const g = nqGrade(p); const rk = rank.get(r); return <tr key={i}><td><span style={{ display: "inline-grid", placeItems: "center", minWidth: 26, height: 26, borderRadius: 8, background: rk <= 3 ? ["#fbbf24", "#cbd5e1", "#fdba74"][rk - 1] : "#f1f5f9", fontWeight: 900 }}>{maAr(rk)}</span></td><td style={{ textAlign: "right", fontWeight: 800, whiteSpace: "nowrap" }}>{r.name}</td><td style={{ whiteSpace: "nowrap" }}>{nqCls(r.ck)}</td>{subjN.map(n => { const v = (r.res.subjectScores || {})[n]; return <td key={n}>{v ? `${maAr(v.score)}/${maAr(v.maxScore)}` : "—"}</td>; })}<td><b>{maAr(r.res.total)}/{maAr(r.res.maxTotal)}</b></td><td><div style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 80 }}><div className="nq-pbar" style={{ flex: 1, height: 7 }}><div className="nq-pfill" style={{ width: `${p}%`, background: g.color }} /></div><b style={{ color: g.color }}>{maAr(p)}٪</b></div></td><td><span className="nq-badge" style={{ background: g.bg, color: g.color, whiteSpace: "nowrap" }}>{g.label}</span></td><td style={{ whiteSpace: "nowrap" }}><NqTimeCell tm={r.tm} n={Object.keys(r.ans || {}).length} /></td><td><button title="حذف النتيجة للسماح بإعادة الاختبار" style={{ border: "none", background: "#fef2f2", color: "#dc2626", borderRadius: 7, padding: "3px 8px", cursor: "pointer", fontWeight: 800, fontSize: 12 }} onClick={async () => { if (!window.confirm(`حذف نتيجة ${r.name} للسماح بإعادة الاختبار؟`)) return; await fetch(`${FIREBASE_URL}/school/${NQ_RES}/${eid}/${asmK(r.ck + "_" + (r.sid || r.name))}.json`, { method: "DELETE" }).catch(() => {}); setR(x => x.filter(y => y !== r)); }}>↺</button></td></tr>; })}</tbody></table></div>
      </div>}
      {F.length > 0 && tab === "ai" && <div className="nq-card">
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}><b style={{ color: "#6d28d9", flex: 1 }}>🧠 التقرير التحليلي بالذكاء الاصطناعي</b><button className="nq-b" style={{ background: "linear-gradient(135deg,#7c3aed,#2563eb)", color: "#fff" }} disabled={repBusy} onClick={aiReport}>{repBusy ? "⏳ جاري التحليل…" : rep ? "↻ تحديث التقرير" : "✨ إنشاء التقرير"}</button></div>
        {repErr && <div style={{ color: "#dc2626", fontWeight: 800, fontSize: 13 }}>⚠️ {repErr}</div>}
        {rep ? <><div style={{ whiteSpace: "pre-wrap", lineHeight: 2, fontSize: 14, background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: 12, padding: "12px 16px" }}>{rep.text}</div><small style={{ color: "#94a3b8", fontWeight: 700 }}>آخر تحديث: {ptWhen(rep.at)} — يُضاف تلقائياً إلى التقرير المطبوع</small></> : !repBusy && <div style={{ color: "#64748b", fontSize: 13.5, lineHeight: 1.9 }}>يقرأ الذكاء الاصطناعي نتائج هذا الاختبار (المتوسطات، المستويات، الفصول، الأسئلة الأصعب وتوزيع الإجابات) ويكتب تقريراً بنقاط القوة والضعف والتوصيات العلاجية — ويُحفظ ويُطبع مع التقرير.</div>}
      </div>}
      {tab === "cls" && <div className="nq-card grid gap-2">{byCls.map(x => { const g = nqGrade(x.a); return <div key={x.k} style={{ display: "grid", gridTemplateColumns: "110px minmax(0,1fr) auto", gap: 10, alignItems: "center" }}><b>{nqCls(x.k)}</b><div className="nq-pbar" style={{ height: 12 }}><div className="nq-pfill" style={{ width: `${x.a}%`, background: g.color }} /></div><span style={{ fontSize: 12.5, fontWeight: 800 }}><b style={{ color: g.color }}>{x.d ? maAr(Math.round(x.a)) + "٪" : "—"}</b> • اختبر {maAr(x.d)} من {maAr(x.n)}{x.d ? ` • أعلى ${maAr(x.top)}٪` : ""}</span></div>; })}</div>}
      {F.length > 0 && tab === "q" && <div className="grid gap-2"><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>مرتبة من الأصعب إلى الأسهل — مع توزيع إجابات الطلاب على كل خيار (تحليل المشتتات)</div>{qStats.map(x => { const g = nqGrade(x.p); return <div key={x.q.id} className="nq-card" style={{ padding: "10px 14px" }}><div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><span className="nq-badge" style={{ background: "#eff6ff", color: "#1d4ed8" }}>{x.s} • س{maAr(x.i + 1)}</span><span style={{ flex: "1 1 200px", fontWeight: 700, fontSize: 13.5 }}>{x.q.text ? <Mth t={x.q.text} math={nqM(x.s)} /> : "(سؤال صورة)"}</span><b style={{ color: g.color }}>{maAr(x.p)}٪</b><small style={{ color: "#94a3b8" }}>({maAr(x.n)} إجابة{x.skip ? ` • ${maAr(x.skip)} تركوه` : ""})</small></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 5, marginTop: 7 }}>{x.q.options.map((o, oi) => o ? (() => { const pp = x.n ? Math.round(x.dist[oi] / x.n * 100) : 0; const cr = oi === +x.q.correct; return <div key={oi} style={{ fontSize: 12, fontWeight: 800, border: `1.5px solid ${cr ? "#86efac" : "#e2e8f0"}`, background: cr ? "#f0fdf4" : "#fff", borderRadius: 8, padding: "4px 8px" }}><div style={{ display: "flex", justifyContent: "space-between", gap: 4 }}><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{["أ", "ب", "ج", "د"][oi]}) <Mth t={o} math={nqM(x.s)} /></span><b style={{ color: cr ? "#166534" : pp >= 30 ? "#dc2626" : "#64748b" }}>{maAr(pp)}٪</b></div><div className="nq-pbar" style={{ height: 5, marginTop: 3 }}><div className="nq-pfill" style={{ width: `${pp}%`, background: cr ? "#16a34a" : "#f87171" }} /></div></div>; })() : null)}</div></div>; })}</div>}

      {F.length > 0 && tab === "plan" && <div className="grid gap-3">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>{bucket.map(B => <div key={B.t} style={{ background: B.b, border: `2px solid ${B.c}`, borderRadius: 12, padding: "10px 8px", textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 900, color: B.c }}>{maAr(B.L.length)}</div><div style={{ fontSize: 12.5, fontWeight: 900, color: B.c }}>{B.t}</div></div>)}</div>
        {bucket.map(B => B.L.length > 0 && <div key={B.t} className="nq-card" style={{ border: `2px solid ${B.c}`, background: B.b }}><b style={{ color: B.c, fontSize: 15 }}>{B.t} ({maAr(B.L.length)})</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginBottom: 8 }}>{B.d}</div>
          {B.L.map(x => { const tw = topWrong(x); const pc = qCls(x); const miss = x.n - (x.dist[+x.q.correct] || 0) + x.skip; return <div key={x.q.id} style={{ background: "#fff", borderRadius: 10, padding: "9px 12px", marginBottom: 7, border: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", gap: 7, alignItems: "center", flexWrap: "wrap" }}><span className="nq-badge" style={{ background: "#eff6ff", color: "#1d4ed8" }}>{qLbl(x)}</span><NqSkill s={x.q.skill} /><span style={{ flex: "1 1 220px", fontWeight: 800, fontSize: 13.5 }}>{x.q.text || "(سؤال صورة)"}</span><b style={{ color: B.c, fontSize: 16 }}>{maAr(x.p)}٪</b></div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", marginTop: 5, lineHeight: 1.8 }}>✓ الصحيحة: <b style={{ color: "#166534" }}>{["أ", "ب", "ج", "د"][+x.q.correct]}) {x.q.options[+x.q.correct]}</b>{tw && tw.p > 0 && <> • المشتت الأقوى: <b style={{ color: "#dc2626" }}>{["أ", "ب", "ج", "د"][tw.o]}) {x.q.options[tw.o]} ({maAr(tw.p)}٪)</b></>} • أخطأ أو ترك: <b>{maAr(miss)}</b> طالب</div>
            {Object.keys(pc).length > 1 && <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 5 }}>{Object.entries(pc).map(([k, v]) => <span key={k} className="nq-badge" style={{ background: pB(v), color: pC(v) }}>{nqCls(k)}: {v == null ? "—" : maAr(v) + "٪"}</span>)}</div>}
            {nqFbHas(x.q.feedback) && B.c !== "#166534" && <div style={{ marginTop: 6, fontSize: 12.5, background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: 8, padding: "6px 10px", color: "#4c1d95" }}><b>💡 للشرح: </b><span dangerouslySetInnerHTML={{ __html: x.q.feedback }} /></div>}
          </div>; })}</div>)}
      </div>}
      {F.length > 0 && tab === "stu" && (() => { const L = [...sorted].filter(r => !q2 || String(r.name).includes(q2)); const G3 = [["متقن (٨٠٪ فأعلى)", "#166534", "#dcfce7", r => nqPct(r) >= 80], ["متقدّم (٦٠–٧٩٪)", "#b45309", "#fef3c7", r => nqPct(r) >= 60 && nqPct(r) < 80], ["بحاجة إلى دعم (أقل من ٦٠٪)", "#dc2626", "#fee2e2", r => nqPct(r) < 60]]; return <div className="grid gap-3">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>{G3.map(([t, c, b, f]) => <div key={t} style={{ background: b, borderRadius: 12, padding: "10px 8px", textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: c }}>{maAr(F.filter(f).length)}</div><div style={{ fontSize: 12, fontWeight: 900, color: c }}>{t}</div></div>)}</div>
        <div className="nq-card" style={{ padding: 10 }}><input className="nq-inp" style={{ padding: "7px 10px", marginBottom: 8 }} value={q2} onChange={e => setQ2(e.target.value)} placeholder="🔍 بحث باسم الطالب" />
          <div style={{ overflowX: "auto" }}><table className="nq-tbl"><thead><tr><th style={{ textAlign: "right" }}>الطالب</th><th>الفصل</th><th>النسبة</th>{SKL.map(k => <th key={k}><NqSkill s={k} /></th>)}<th style={{ textAlign: "right" }}>أسئلة أخطأ فيها أو تركها</th><th>يركّز على</th></tr></thead><tbody>
            {L.map((r, i) => { const p = nqPct(r); const sp = SKL.map(k => [k, skP(k, [r])]); const weak = sp.filter(x => x[1] != null && x[1] < 60).sort((a, b) => a[1] - b[1]).slice(0, 2).map(x => x[0]); const W = wrongOf(r); return <tr key={i}><td style={{ textAlign: "right", fontWeight: 800, whiteSpace: "nowrap" }}>{r.name}</td><td>{nqCls(r.ck)}</td><td><b style={{ color: pC(p) }}>{maAr(p)}٪</b></td>{sp.map(([k, v]) => <td key={k} style={{ background: pB(v), color: pC(v), fontWeight: 900 }}>{v == null ? "—" : maAr(v) + "٪"}</td>)}<td style={{ textAlign: "right", fontSize: 12, color: "#475569", minWidth: 160 }}>{W.length ? W.map(qLbl).join("، ") : <span style={{ color: "#166534", fontWeight: 900 }}>لا أخطاء 🌟</span>}</td><td style={{ fontSize: 12 }}>{weak.length ? weak.map(k => <NqSkill key={k} s={k} />) : p < 60 ? "مراجعة شاملة" : "إثراء"}</td></tr>; })}
          </tbody></table></div></div>
      </div>; })()}
      {F.length > 0 && tab === "sk" && <div className="nq-card" style={{ padding: 10 }}><b style={{ color: "#1e3a8a" }}>🎯 نسبة الإتقان في كل مهارة (٪) — الكل وكل فصل</b><div style={{ overflowX: "auto", marginTop: 8 }}><table className="nq-tbl"><thead><tr><th style={{ textAlign: "right" }}>المهارة</th><th>الأسئلة</th><th>الكل</th>{byCls.filter(b => b.d && (!ck || b.k === ck)).map(b => <th key={b.k}>{nqCls(b.k)}</th>)}<th>المستوى</th></tr></thead><tbody>
        {[...SKL].sort((a, b) => (skP(a, F) || 0) - (skP(b, F) || 0)).map(k => { const v = skP(k, F); return <tr key={k}><td style={{ textAlign: "right" }}><NqSkill s={k} /></td><td style={{ fontSize: 12 }}>{skQ[k].map(qLbl).join("، ")}</td><td style={{ background: pB(v), color: pC(v), fontWeight: 900 }}>{v == null ? "—" : maAr(v) + "٪"}</td>{byCls.filter(b => b.d && (!ck || b.k === ck)).map(b => { const w = skP(k, F.filter(r => r.ck === b.k)); return <td key={b.k} style={{ background: pB(w), color: pC(w), fontWeight: 800 }}>{w == null ? "—" : maAr(w) + "٪"}</td>; })}<td style={{ fontWeight: 900, color: pC(v) }}>{v == null ? "—" : v >= 80 ? "متقن" : v >= 60 ? "متقدّم" : "بحاجة إلى دعم"}</td></tr>; })}
      </tbody></table></div><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginTop: 6 }}>مرتبة من الأضعف إلى الأقوى. الأسئلة المتروكة تُحسب خطأ.</div></div>}
      {tab === "miss" && <div className="nq-card">{missing.length ? (ck ? [ck] : tcls).map(k => { const L = missing.filter(s => s.ck === k); return L.length ? <div key={k} style={{ marginBottom: 10 }}><b style={{ color: "#1d4ed8" }}>🚪 {nqCls(k)} ({maAr(L.length)})</b><div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 4 }}>{L.sort((a, b) => a.name.localeCompare(b.name, "ar")).map(s => <span key={s.id || s.name} className="nq-badge" style={{ background: "#f1f5f9", color: "#334155" }}>{s.name}</span>)}</div></div> : null; }) : <div style={{ textAlign: "center", color: "#16a34a", fontWeight: 900 }}>✅ اختبر جميع الطلاب المستهدفين</div>}</div>}
    </>}
  </div>;
}


const nqPair = (a, b, lv0) => b === lv0 && a !== lv0 ? `${b}-${a}` : a === lv0 ? `${a}-${b}` : a > 3 && b <= 3 ? `${b}-${a}` : b > 3 && a <= 3 ? `${a}-${b}` : `${b}-${a}`;

const nqClassKey = (v, fb) => { const t = cvNorm(String(v || "")).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)); if (!t) return fb; const lv0 = +(String(fb || "3-1").split("-")[0]) || 3; const lv = /اول/.test(t) ? 1 : /ثاني/.test(t) ? 2 : /ثالث/.test(t) ? 3 : 0; const nums = (t.match(/\d+/g) || []).map(Number); if (lv) { const o = nums.filter(n => n !== lv); return o.length ? `${lv}-${o[o.length - 1]}` : nums.length ? `${lv}-${nums[nums.length - 1]}` : fb; } if (nums.length >= 2) return nqPair(nums[0], nums[1], lv0); if (nums.length === 1) return `${lv0}-${nums[0]}`; return fb; };

const nqDig = t => String(t || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));

const nqGuessCk = (texts, lv0) => {
  for (const raw of texts) {
    const t = cvNorm(nqDig(raw)).replace(/\.(xlsx|xls|csv)$/i, " "); if (!t) continue;
    const lv = /اول/.test(t) ? 1 : /ثاني/.test(t) ? 2 : /ثالث/.test(t) ? 3 : 0;
    let m = t.match(/(?:الفصل|فصل|الشعبه|شعبه)\s*[:：\-]?\s*(\d{1,2})(?!\d)/); if (m) return `${lv || lv0}-${+m[1]}`;
    m = t.match(/(?:اول|ثاني|ثالث)\s*(?:المتوسط|متوسط|م)?\s*[\/\-_ ]+\s*(\d{1,2})(?!\d)/); if (m) return `${lv}-${+m[1]}`;
    m = t.match(/(?:^|\D)(\d{1,2})\s*[\/\-_]\s*(\d{1,2})(?!\d)/); if (m) return nqPair(+m[1], +m[2], lv0);
    m = t.match(/^\s*(\d{1,2})\s*$/); if (m) return `${lv0}-${+m[1]}`;
  }
  return "";
};

async function nqParseAllowFile(file, lv0) {
  const X = await loadXLSX(); const wb = X.read(await file.arrayBuffer(), { type: "array" }); const sn = wb.SheetNames[0];
  const rows = X.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: false, defval: "" }).map(r => r.map(c => String(c == null ? "" : c).trim()));
  const ID_RE = /هوي|سجل|اقام|إقام|ID/i; let cN = -1, cI = -1, cC = -1;
  let hi = rows.findIndex(r => r.some(c => /اسم/.test(c)) && r.some(c => ID_RE.test(c)));
  if (hi >= 0) rows[hi].forEach((c, i) => { if (cI < 0 && ID_RE.test(c)) cI = i; else if (cN < 0 && /اسم/.test(c)) cN = i; else if (cC < 0 && /فصل|الصف|شعب/.test(c)) cC = i; });
  else {
    const S = rows.slice(0, 40), W = rows.reduce((a, r) => Math.max(a, r.length), 0);
    for (let i = 0; i < W && cI < 0; i++) { const col = S.map(r => r[i] || "").filter(Boolean); if (col.length && col.filter(v => licNormId(v).length === 10).length >= col.length * .6) cI = i; }
    for (let i = 0; i < W && cN < 0; i++) { if (i === cI) continue; const col = S.map(r => r[i] || "").filter(Boolean); if (col.length && col.filter(v => /[ء-ي]{2,}\s+[ء-ي]{2,}/.test(v)).length >= col.length * .5) cN = i; }
  }
  if (cN < 0 || cI < 0) throw new Error("لم أتعرّف على عمودي الاسم ورقم الهوية");
  const head = rows.slice(0, Math.max(0, hi)).map(r => r.filter(Boolean).join(" ")).filter(Boolean);
  const data = []; let bad = 0;
  for (const r of rows.slice(hi + 1)) { const name = String(r[cN] || "").replace(/\s+/g, " ").trim(), id = licNormId(r[cI]); if (!name && !id) continue; if (!name || id.length !== 10 || /اسم|هوي/.test(name)) { bad++; continue; } data.push({ name, id, cls: cC >= 0 ? r[cC] : "" }); }
  const rowCls = cC >= 0 && data.some(x => x.cls);
  return { name: file.name, data, bad, rowCls, ck: nqGuessCk([head.join(" "), sn, file.name], lv0) };
}

async function nqBuildAllow(files, ros, cls) {
  const byNh = {}, byNm = {}; Object.entries(ptObj(ros)).forEach(([k, r]) => maArr(r && r.students).forEach(st => { if (!st || !st.name) return; if (st.nh) byNh[st.nh] = { ck: k, st }; const n = rosNN(st.name); (byNm[n] = byNm[n] || []).push({ ck: k, st }); }));
  const fb = maArr(cls)[0] || "3-1"; const list = [], seen = new Set(); let dup = 0, matched = 0;
  for (const f of files) for (const x of f.data) {
    const nh = await stuHash(x.id); if (seen.has(nh)) { dup++; continue; } seen.add(nh);
    const want = (f.rowCls && x.cls ? nqClassKey(x.cls, f.ck || fb) : "") || f.ck || "";
    const C = byNm[rosNN(x.name)] || []; const m = byNh[nh] || (want ? C.find(y => y.ck === want) : null) || (C.length === 1 ? C[0] : null); if (m) matched++;
    list.push({ name: x.name, nh, n4: x.id.slice(-4), ck: want || (m ? m.ck : fb), sid: m ? m.st.id : "h" + nh.slice(0, 16) });
  }
  return { list, dup, matched };
}

function NqStuList({ list, onSave, ros, cls }) {
  const E = { allow: list, cls }; const upd = fn => { const p = fn({ allow: maArr(list).map(x => ({ ...x })) }); onSave(maArr(p.allow)); };
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(""); const [show, setShow] = useState(false); const [pend, setPend] = useState(null); const [mode, setMode] = useState("merge"); const fr = useRef(null); const AL = maArr(list);
  const lv0 = +(String(maArr(E.cls)[0] || "3-1").split("-")[0]) || 3;
  const ckOpts = [...new Set([...Object.keys(ptObj(ros)), ...maArr(E.cls), ...AL.map(a => a.ck), ...Array.from({ length: 10 }, (_, i) => `${lv0}-${i + 1}`), ...((pend || []).map(f => f.ck).filter(Boolean))])].filter(k => /^\d-\d+$/.test(k)).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const [mN, setMN] = useState(""); const [mC, setMC] = useState(""); const [mI, setMI] = useState(""); const [mMsg, setMMsg] = useState("");
  const addOne = async () => { setMMsg(""); const name = mN.replace(/\s+/g, " ").trim(), id = licNormId(mI); if (name.split(" ").length < 2) { setMMsg("⚠️ اكتب اسم الطالب ثنائياً على الأقل"); return; } if (!mC) { setMMsg("⚠️ اختر الفصل"); return; } if (id.length !== 10) { setMMsg("⚠️ رقم الهوية ١٠ أرقام"); return; }
    setBusy("⏳ إضافة الطالب…"); try { const nh = await stuHash(id); const old = AL.find(a => a.nh === nh);
      if (old) { if (!window.confirm(`رقم الهوية مسجّل مسبقاً للطالب «${old.name}» في ${nqCls(old.ck)}.\nتحديث بياناته إلى «${name}» في ${nqCls(mC)}؟\n(نتائجه السابقة تبقى محفوظة)`)) { setBusy(""); return; } upd(p => { p.allow = maArr(p.allow).map(x => x.nh === nh ? { ...x, name, ...(x.ck !== mC ? { ck: mC, ck0: x.ck0 || x.ck } : {}) } : x); return p; }); setMMsg(`✅ حُدّثت بيانات ${name}`); }
      else { const r = await nqBuildAllow([{ data: [{ name, id, cls: "" }], ck: mC, rowCls: false }], ros, maArr(E.cls)); const a = r.list[0]; upd(p => { p.allow = [...maArr(p.allow), { ...a, ck: mC }]; return p; }); setMMsg(`✅ أُضيف ${name} — ${nqCls(mC)}${r.matched ? " (رُبط بكشوف الموقع)" : ""}. يستطيع الآن الدخول برقم هويته`); }
      setMN(""); setMI(""); } catch (e) { setMMsg("⚠️ " + (e.message || e)); } setBusy(""); };
  const pick = async fl => { const F = Array.from(fl || []).slice(0, 10); if (!F.length) return; setMsg(""); const out = []; for (let i = 0; i < F.length; i++) { setBusy(`⏳ قراءة الملف ${maAr(i + 1)} من ${maAr(F.length)}…`); try { out.push(await nqParseAllowFile(F[i], lv0)); } catch (e) { out.push({ name: F[i].name, err: e.message || String(e), data: [], bad: 0 }); } } setBusy(""); setPend(out); if ((fl || []).length > 10) setMsg("⚠️ يُقبل ١٠ ملفات كحد أقصى في المرة الواحدة — قُرئت أول ١٠ ملفات"); };
  const commit = async () => { const ok = pend.filter(f => !f.err && f.data.length); if (!ok.length) return; if (ok.some(f => !f.ck && !f.rowCls)) { setMsg("⚠️ حدّد الفصل لكل ملف قبل الاعتماد"); return; } setBusy("🔐 تشفير أرقام الهوية وتقسيم الطلاب على الفصول…"); try { const r = await nqBuildAllow(ok, ros, maArr(E.cls)); let added = 0, updated = 0; upd(p => { const cur = mode === "replace" ? [] : maArr(p.allow); const map = new Map(cur.map(a => [a.nh, a])); r.list.forEach(a => { if (map.has(a.nh)) updated++; else added++; map.set(a.nh, a); }); p.allow = [...map.values()]; return p; }); const byC = {}; r.list.forEach(a => { byC[a.ck] = (byC[a.ck] || 0) + 1; }); setMsg(`✅ ${mode === "replace" ? "استُبدلت القائمة بـ" : "أُضيف/حُدّث "}${maAr(r.list.length)} طالب من ${maAr(ok.length)} ملف: ${Object.entries(byC).sort((a, b) => a[0].localeCompare(b[0], "en", { numeric: true })).map(([k, n]) => `${nqCls(k)} (${maAr(n)})`).join("، ")}${r.matched ? ` • رُبط ${maAr(r.matched)} بكشوف الموقع` : ""}${r.dup ? ` • ${maAr(r.dup)} مكرر` : ""}`); setPend(null); } catch (e) { setMsg("⚠️ " + (e.message || e)); } setBusy(""); };
  const tpl = async () => { const X = await loadXLSX(); const wb = X.utils.book_new(); const ws = X.utils.aoa_to_sheet([["الاسم", "رقم الهوية", "الفصل"], ["محمد أحمد علي", "1012345678", "ثالث متوسط / 1"]]); ws["!cols"] = [{ wch: 32 }, { wch: 16 }, { wch: 18 }]; X.utils.book_append_sheet(wb, ws, "الطلاب"); X.writeFile(wb, "قالب_طلاب_الاختبار.xlsx"); };
  const byC = {}; AL.forEach(a => { byC[a.ck] = (byC[a.ck] || 0) + 1; });
  const B = (on, c) => ({ padding: "4px 10px", borderRadius: 8, border: `2px solid ${on ? c : "#e2e8f0"}`, background: on ? c : "#fff", color: on ? "#fff" : "#475569", fontWeight: 800, fontSize: 12, cursor: "pointer" });
  return <div className="nq-card" style={{ border: `2px solid ${AL.length ? "#16a34a" : "#e2e8f0"}` }}>
    <b style={{ fontSize: 15 }}>🪪 طلاب نافس المعتمدون — الدخول برقم الهوية</b> <small style={{ color: "#64748b", fontWeight: 700 }}>(قائمة واحدة تُستخدم في كل الاختبارات)</small>
    <div style={{ fontSize: 12.5, color: "#475569", fontWeight: 700, lineHeight: 1.8, marginTop: 6 }}>اختر حتى <b>١٠ ملفات Excel</b> دفعة واحدة (ملف لكل فصل أو ملف واحد لكل الفصول). في كل ملف: <b>الاسم</b> و<b>رقم الهوية</b>، ويُعرف الفصل من عمود «الفصل» أو من ترويسة الملف أو من اسمه (مثل «ثالث 2.xlsx» أو «3-2.xlsx»)، ويمكنك تعديله قبل الاعتماد. تُحفظ أرقام الهوية مشفّرة، ولا يظهر منها إلا آخر ٤ أرقام.</div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
      <button className="nq-b nq-blue" disabled={!!busy} onClick={() => fr.current && fr.current.click()}>{busy || "📥 اختيار ملفات Excel (حتى ١٠)"}</button>
      <button className="nq-b nq-ghost" onClick={tpl}>⬇ تنزيل قالب Excel</button>
      {AL.length > 0 && <button className="nq-b nq-ghost" onClick={() => setShow(!show)}>{show ? "إخفاء الأسماء" : `👁 عرض الأسماء (${maAr(AL.length)})`}</button>}
      {AL.length > 0 && <button className="nq-b" style={{ background: "#fef2f2", color: "#dc2626" }} onClick={() => { if (window.confirm("حذف قائمة الطلاب كلها والعودة إلى الدخول باختيار الفصل والاسم؟")) { upd(p => { delete p.allow; return p; }); setMsg(""); setShow(false); } }}>🗑 حذف القائمة</button>}
      <input ref={fr} type="file" hidden multiple accept=".xlsx,.xls,.csv" onChange={e => { pick(e.target.files); e.target.value = ""; }} />
    </div>
    <div style={{ marginTop: 10, background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: 12, padding: "10px 12px" }}>
      <b style={{ fontSize: 13.5, color: "#166534" }}>➕ إضافة طالب يدوياً</b> <small style={{ color: "#64748b", fontWeight: 700 }}>(لمن لم يرد اسمه في الملف — يُضاف إلى القائمة دون حذف أي طالب أو نتيجة)</small>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr) minmax(0,1.3fr) auto", gap: 6, marginTop: 8 }}>
        <input className="nq-inp" style={{ padding: "6px 10px" }} value={mN} onChange={e => setMN(e.target.value)} placeholder="اسم الطالب" />
        <select className="nq-inp" style={{ padding: "6px 8px" }} value={mC} onChange={e => setMC(e.target.value)}><option value="">الفصل…</option>{ckOpts.map(k => <option key={k} value={k}>{nqCls(k)}</option>)}</select>
        <input className="nq-inp" style={{ padding: "6px 10px", direction: "ltr", textAlign: "center" }} inputMode="numeric" maxLength={14} value={mI} onChange={e => setMI(e.target.value)} onKeyDown={e => e.key === "Enter" && !busy && addOne()} placeholder="رقم الهوية" />
        <button className="nq-b nq-green" style={{ padding: "6px 14px" }} disabled={!!busy} onClick={addOne}>إضافة</button>
      </div>
      {mMsg && <div style={{ fontSize: 12.5, fontWeight: 800, marginTop: 6, color: mMsg.startsWith("✅") ? "#166534" : "#b45309" }}>{mMsg}</div>}
    </div>
    {pend && <div style={{ marginTop: 10, border: "2px solid #bfdbfe", borderRadius: 12, padding: 10, background: "#f8fbff" }}>
      <b style={{ color: "#1e3a8a", fontSize: 13.5 }}>📋 راجع الملفات وفصل كل منها ({maAr(pend.length)} ملف • {maAr(pend.reduce((a, f) => a + f.data.length, 0))} طالب)</b>
      <div style={{ overflowX: "auto", marginTop: 8 }}><table style={{ width: "100%", fontSize: 12.5, borderCollapse: "collapse" }}><thead><tr style={{ background: "#eff6ff", color: "#1e3a8a" }}><th style={{ padding: 6, textAlign: "right" }}>الملف</th><th style={{ padding: 6 }}>الطلاب</th><th style={{ padding: 6 }}>الفصل</th><th style={{ padding: 6, textAlign: "right" }}>ملاحظات</th></tr></thead><tbody>
        {pend.map((f, i) => <tr key={i} style={{ borderBottom: "1px solid #e2e8f0" }}><td style={{ padding: 6, fontWeight: 800, maxWidth: 220, overflowWrap: "anywhere" }}>📄 {f.name}</td><td style={{ padding: 6, textAlign: "center", fontWeight: 900, color: f.data.length ? "#166534" : "#dc2626" }}>{maAr(f.data.length)}</td>
          <td style={{ padding: 6, textAlign: "center" }}>{f.err ? "—" : f.rowCls && !f.ck ? <span style={{ color: "#0f766e", fontWeight: 800 }}>من عمود الفصل</span> : <select className="nq-inp" style={{ width: "auto", padding: "3px 6px", fontSize: 12.5, borderColor: f.ck ? "#86efac" : "#fbbf24", background: f.ck ? "#fff" : "#fffbeb" }} value={f.ck || ""} onChange={e => setPend(P => P.map((x, j) => j === i ? { ...x, ck: e.target.value } : x))}><option value="">⚠️ اختر الفصل</option>{ckOpts.map(k => <option key={k} value={k}>{nqCls(k)}</option>)}</select>}</td>
          <td style={{ padding: 6, color: f.err ? "#dc2626" : "#64748b", fontWeight: 700 }}>{f.err ? "⚠️ " + f.err : [f.ck ? "✓ تعرّف على الفصل" : f.rowCls ? "✓ الفصل لكل طالب من الملف" : "حدّد الفصل يدوياً", f.bad ? `تُجوهل ${maAr(f.bad)} صف ناقص` : ""].filter(Boolean).join(" • ")}</td></tr>)}
      </tbody></table></div>
      {AL.length > 0 && <div style={{ display: "flex", gap: 6, marginTop: 8, alignItems: "center", flexWrap: "wrap", fontSize: 12.5, fontWeight: 800 }}>القائمة الحالية ({maAr(AL.length)} طالب): <button style={B(mode === "merge", "#2563eb")} onClick={() => setMode("merge")}>➕ إضافة إليها وتحديثها</button><button style={B(mode === "replace", "#dc2626")} onClick={() => setMode("replace")}>🔄 استبدالها بالكامل</button></div>}
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}><button className="nq-b nq-green" style={{ flex: 1 }} disabled={!!busy || !pend.some(f => f.data.length)} onClick={commit}>{busy || `✓ اعتماد وتقسيم ${maAr(pend.reduce((a, f) => a + f.data.length, 0))} طالب على الفصول`}</button><button className="nq-b nq-ghost" disabled={!!busy} onClick={() => setPend(null)}>إلغاء</button></div>
    </div>}
    {msg && <div style={{ fontSize: 12.5, fontWeight: 800, marginTop: 8, lineHeight: 1.8, color: msg.startsWith("✅") ? "#166534" : "#b45309" }}>{msg}</div>}
    {AL.length > 0 && <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8, alignItems: "center" }}><b style={{ fontSize: 12.5, color: "#166534" }}>🔒 مقصور على {maAr(AL.length)} طالب:</b>{Object.entries(byC).sort((a, b) => a[0].localeCompare(b[0], "en", { numeric: true })).map(([k, n]) => <span key={k} className="nq-badge" style={{ background: "#dcfce7", color: "#166534" }}>{nqCls(k)}: {maAr(n)}</span>)}</div>}
    {show && <div style={{ maxHeight: 300, overflow: "auto", marginTop: 8, border: "1px solid #e2e8f0", borderRadius: 10 }}><table style={{ width: "100%", fontSize: 12.5, borderCollapse: "collapse" }}><tbody>{[...AL].sort((a, b) => a.ck.localeCompare(b.ck, "en", { numeric: true }) || a.name.localeCompare(b.name, "ar")).map((a, i) => <tr key={a.nh} style={{ borderBottom: "1px solid #f1f5f9" }}><td style={{ padding: "5px 8px", color: "#94a3b8" }}>{maAr(i + 1)}</td><td style={{ padding: "5px 8px", fontWeight: 800 }}>{a.name}</td><td style={{ padding: "5px 8px" }}><select className="nq-inp" style={{ width: "auto", padding: "2px 4px", fontSize: 12 }} value={a.ck} onChange={e => upd(p => { p.allow = maArr(p.allow).map(x => x.nh === a.nh ? { ...x, ck: e.target.value, ...(x.ck !== e.target.value ? { ck0: x.ck0 || x.ck } : {}) } : x); return p; })}>{[...new Set([a.ck, ...ckOpts])].map(k => <option key={k} value={k}>{nqCls(k)}</option>)}</select></td><td style={{ padding: "5px 8px", color: "#64748b", direction: "ltr", textAlign: "right" }}>***{a.n4}</td><td><button title="حذف" style={{ border: 0, background: "none", color: "#dc2626", cursor: "pointer", fontWeight: 900 }} onClick={() => upd(p => { p.allow = maArr(p.allow).filter(x => x.nh !== a.nh); if (!p.allow.length) delete p.allow; return p; })}>✕</button></td></tr>)}</tbody></table></div>}
  </div>;
}


const nqMyTT = (T, name) => { const ti = T && T.T ? sttFindMe(T, name) : -1; const P = {}; if (ti >= 0) Object.entries(T.C || {}).forEach(([ck, days]) => maArr(days).forEach(day => maArr(day).forEach(c => { if (Array.isArray(c) && +c[1] === ti && +c[0] >= 0) { const sn = T.S[+c[0]]; if (sn) (P[ck] = P[ck] || new Set()).add(sn); } }))); return { ti, P: Object.fromEntries(Object.entries(P).map(([k, v]) => [k, [...v]])) }; };

function NqTeacherView({ me }) {
  const [D, setD] = useState(null); const [scr, setScr] = useState("home"); const [man, setMan] = useState(null);
  useEffect(() => { (async () => { const [e, r, g, tt] = await Promise.all([maGet(NQ_EX), maGet(MA_ROSTER), maGet(NQ_STU), maGet(TT_NODE)]); nqSetG(g); const T = ttFresh(tt); const my = nqMyTT(T, me.name); setD({ ex: ptVals(e).filter(x => !nqIssues(x).none).sort((a, b) => (b.at || 0) - (a.at || 0)), ros: ptObj(r), my }); })(); }, [me.name]);
  if (!D) return <div className="ma-card p-6 text-center" style={{ color: "#94a3b8" }}>⏳</div>;
  const P = man || D.my.P; const cks = Object.keys(P).sort((a, b) => a.localeCompare(b, "en", { numeric: true })); const subj = [...new Set(Object.values(P).flat())];
  const lim = { cks, subj };
  const EX = D.ex.filter(x => nqSubs(x).some(s => s.questions.length && nqSubjOk(s.name, subj)) && nqTcls(x).some(k => cks.includes(k)));
  const allCk = [...new Set(D.ex.flatMap(x => nqTcls(x)))].sort((a, b) => a.localeCompare(b, "en", { numeric: true })); const allS = [...new Set(D.ex.flatMap(x => nqSubs(x).filter(s => s.questions.length).map(s => s.name)))];
  const wrap = n => <div className="nq" dir="rtl"><style>{NQ_CSS}</style><div style={{ maxWidth: 980, margin: "0 auto" }} className="grid gap-3">{n}</div></div>;
  if (scr === "res" && EX.length) return wrap(<NqResults exams={EX} ros={D.ros} by={me.name} lim={lim} onBack={() => setScr("home")} />);
  if (scr === "track" && EX.length) return wrap(<NqTrack exams={EX} ros={D.ros} by={me.name} lim={lim} onBack={() => setScr("home")} />);
  return wrap(<>
    <div style={{ background: "linear-gradient(135deg,#1e3a8a,#0f766e)", borderRadius: 16, padding: "16px 18px", color: "#fff" }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>{NQ_SCHOOL}</div><div style={{ fontSize: 19, fontWeight: 900 }}>🎯 نتائج الاختبارات التدريبية لطلابي</div><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9 }}>تظهر لك فصولك ومادتك من الجدول المدرسي فقط: الأسماء، الدرجات، تحليل الإجابات والمهارات، ومن بقي</div></div>
    <div className="nq-card">{cks.length ? <><b style={{ fontSize: 14 }}>📚 فصولي ومادتي {man ? "(اختيار يدوي)" : "حسب الجدول"}:</b><div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>{cks.map(k => <span key={k} className="nq-badge" style={{ background: "#eff6ff", color: "#1d4ed8", fontSize: 13 }}>{nqCls(k)} — {P[k].join("، ")}</span>)}</div></> : <div style={{ color: "#b45309", fontWeight: 800, fontSize: 13.5, lineHeight: 1.8 }}>⚠️ {D.my.ti < 0 ? "لم يُعثر على اسمك في الجدول المدرسي" : "لا توجد لك حصص في الجدول"} — اختر فصولك ومادتك يدوياً أدناه، أو راجع الإدارة لتحديث الجدول.</div>}
      {(!cks.length || man) && <div style={{ marginTop: 10, display: "grid", gap: 8 }}><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{allCk.map(k => <button key={k} className={`nq-tab ${man && man[k] ? "on" : ""}`} onClick={() => setMan(M => { const o = { ...(M || {}) }; if (o[k]) delete o[k]; else o[k] = allS.slice(0, 1); return Object.keys(o).length ? o : null; })}>{nqCls(k)}</button>)}</div>{man && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{allS.map(n => { const on = Object.values(man)[0] && Object.values(man)[0].includes(n); return <button key={n} className={`nq-tab ${on ? "on" : ""}`} onClick={() => setMan(M => Object.fromEntries(Object.keys(M).map(k => [k, on ? M[k].filter(x => x !== n) : [...new Set([...M[k], n])]])))}>{n}</button>; })}</div>}</div>}
      {D.my.ti >= 0 && cks.length > 0 && !man && <button className="nq-b nq-ghost" style={{ marginTop: 8, padding: "4px 10px", fontSize: 12 }} onClick={() => setMan({ ...P })}>✏️ تعديل يدوي</button>}
    </div>
    {cks.length > 0 && (EX.length ? <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}><button className="nq-b nq-blue" onClick={() => setScr("res")}>📊 النتائج وتحليل الإجابات</button><button className="nq-b" style={{ background: "#0f766e", color: "#fff" }} onClick={() => setScr("track")}>📋 من اختبر ومن بقي</button></div>
      <div className="nq-card"><b>📝 الاختبارات ({maAr(EX.length)})</b>{EX.map(x => <div key={x.id} style={{ display: "flex", gap: 8, alignItems: "center", padding: "6px 0", borderBottom: "1px solid #f1f5f9", fontSize: 13.5, fontWeight: 800 }}><span style={{ flex: 1 }}>{x.title}</span>{x.open === 0 ? <span className="nq-badge" style={{ background: "#f1f5f9", color: "#64748b" }}>مغلق</span> : <span className="nq-badge" style={{ background: "#dcfce7", color: "#166534" }}>متاح</span>}</div>)}</div>
    </> : <div className="nq-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800, padding: 24 }}>📭 لا توجد اختبارات في مادتك تستهدف فصولك بعد</div>)}
  </>);
}


function NqTrack({ exams, ros, by, onBack, lim }) {
  const [R, setR] = useState(null); const [ck, setCk] = useState(""); const [only, setOnly] = useState("all"); const [q, setQ] = useState(""); const [openOnly, setOpenOnly] = useState(true);
  const EX = [...exams].filter(x => !openOnly || x.open !== 0).sort((a, b) => (a.at || 0) - (b.at || 0));
  useEffect(() => { const run = async () => { const o = {}; await Promise.all(exams.map(async x => { o[x.id] = ptVals(await maGet(`${NQ_RES}/${x.id}`)); })); setR(p => p && JSON.stringify(p) === JSON.stringify(o) ? p : o); }; run(); const iv = setInterval(() => { if (!document.hidden) run(); }, 20000); return () => clearInterval(iv); }, []);
  const stuMap = new Map(); EX.forEach(x => nqTcls(x).filter(k => !lim || lim.cks.includes(k)).forEach(k => nqPool(x, ros, k).forEach(s => { if (!s || !s.name) return; const id = k + "_" + (s.id || s.name); if (!stuMap.has(id)) stuMap.set(id, { id: s.id, name: s.name, ck: k }); })));
  const ALL = [...stuMap.values()]; const CK = [...new Set(ALL.map(s => s.ck))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const inEx = (x, st) => nqPool(x, ros, st.ck).some(s => (s.id || s.name) === (st.id || st.name));
  const resOf = (x, st) => (R && R[x.id] || []).find(r => r.sid && st.id ? r.sid === st.id : r.ck === st.ck && r.name === st.name);
  const rowsAll = ALL.filter(st => !ck || st.ck === ck).filter(st => !q || cvNorm(st.name).includes(cvNorm(q))).map(st => { const c = EX.map(x => inEx(x, st) ? (resOf(x, st) || 0) : null); const due = c.filter(v => v !== null).length, done = c.filter(v => v).length; return { st, c, due, done }; });
  const rows = rowsAll.filter(r => only === "all" || (only === "left" ? r.done < r.due : r.done === r.due && r.due > 0)).sort((a, b) => a.st.ck.localeCompare(b.st.ck, "en", { numeric: true }) || a.st.name.localeCompare(b.st.name, "ar"));
  const sumEx = EX.map(x => { const T = rowsAll.filter(r => inEx(x, r.st)); const d = T.filter(r => resOf(x, r.st)).length; return { x, t: T.length, d }; });
  const csv = () => { const H = ["الطالب", "الفصل", ...EX.map(x => x.title), "أنجز", "من"]; const L = rows.map(r => [r.st.name, nqCls(r.st.ck), ...r.c.map(v => v === null ? "—" : v ? nqPct(v) + "%" : "لم يختبر"), r.done, r.due]); const t = "﻿" + [H, ...L].map(a => a.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/csv;charset=utf-8" })); a.download = "متابعة إنجاز اختبارات نافس.csv"; document.body.appendChild(a); a.click(); a.remove(); };
  const print = () => { const th = EX.map(x => `<th>${ptEsc(x.title)}</th>`).join(""); const tr = rows.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(r.st.name)}</b></td><td>${nqCls(r.st.ck)}</td>${r.c.map(v => `<td style="${v === null ? "color:#94a3b8" : v ? "color:#166534;font-weight:900" : "color:#dc2626;font-weight:900"}">${v === null ? "—" : v ? "✓ " + maAr(nqPct(v)) + "٪" : "✗"}</td>`).join("")}<td><b>${maAr(r.done)}/${maAr(r.due)}</b></td></tr>`).join(""); const sm = sumEx.map(z => `<td><b>${maAr(z.d)}/${maAr(z.t)}</b></td>`).join("");
    inOpen(`<section class="pg">${inHdr(`متابعة إنجاز اختبارات نافس${ck ? " — " + nqCls(ck) : ""}`, `${maDay(new Date())}<br>${asmHij(new Date())}`)}<table><thead><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th>${th}<th>أنجز</th></tr></thead><tbody>${tr}<tr style="background:#f1f5f9"><td colspan="3"><b>المختبرون / المستهدفون</b></td>${sm}<td></td></tr></tbody></table>${inSig(by, "رائد النشاط")}</section>`, "متابعة الإنجاز", `.pg{border-color:#0f766e}th{background:#0f766e;font-size:10px}td{font-size:10.5px}tr{break-inside:avoid}`); };
  const left = rowsAll.filter(r => r.done < r.due).length;
  return <div className="grid gap-3">
    <div style={{ background: "linear-gradient(135deg,#0f766e,#14b8a6)", borderRadius: 14, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, color: "#fff" }}><div><p style={{ color: "#fef08a", fontSize: 13, fontWeight: 900, margin: 0 }}>{NQ_SCHOOL}</p><b style={{ fontSize: 17 }}>📋 متابعة الإنجاز — من اختبر ومن بقي</b></div><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="nq-b nq-ghost" onClick={onBack}>→ رجوع</button><button className="nq-b" style={{ background: "#0ea5e9", color: "#fff" }} disabled={!R} onClick={csv}>⬇️ Excel</button><button className="nq-b" style={{ background: "#16a34a", color: "#fff" }} disabled={!R} onClick={print}>🖨️ طباعة</button></div></div>
    {R === null ? <div className="nq-card" style={{ textAlign: "center", color: "#94a3b8" }}>⏳ جاري تحميل نتائج كل الاختبارات…</div> : <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 8 }}>{sumEx.map(z => { const p = z.t ? Math.round(z.d / z.t * 100) : 0; return <div key={z.x.id} className="nq-card" style={{ padding: "10px 12px" }}><div style={{ fontSize: 12.5, fontWeight: 900, color: "#0f766e", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{z.x.title}</div><div style={{ fontSize: 22, fontWeight: 900 }}>{maAr(z.d)} <small style={{ fontSize: 13, color: "#64748b" }}>/ {maAr(z.t)}</small></div><div className="nq-pbar"><div className="nq-pfill" style={{ width: `${p}%`, background: p >= 90 ? "#16a34a" : p >= 50 ? "#f59e0b" : "#ef4444" }} /></div><small style={{ color: "#64748b", fontWeight: 800 }}>بقي {maAr(z.t - z.d)}</small></div>; })}</div>
      <div className="nq-card" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", padding: 10 }}>
        <select className="nq-inp" style={{ width: "auto", padding: "6px 10px" }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{CK.map(k => <option key={k} value={k}>{nqCls(k)}</option>)}</select>
        {[["all", "الكل"], ["left", `⏳ لم يُكمل (${maAr(left)})`], ["done", "✅ أنجز الكل"]].map(([k, l]) => <button key={k} className={`nq-tab ${only === k ? "on" : ""}`} onClick={() => setOnly(k)}>{l}</button>)}
        <label style={{ display: "flex", gap: 5, alignItems: "center", fontSize: 12.5, fontWeight: 800 }}><input type="checkbox" checked={openOnly} onChange={e => setOpenOnly(e.target.checked)} /> الاختبارات المتاحة فقط</label>
        <input className="nq-inp" style={{ flex: "1 1 150px", padding: "6px 10px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 بحث باسم الطالب" />
      </div>
      <div className="nq-card" style={{ padding: 8 }}><div style={{ overflowX: "auto" }}><table className="nq-tbl"><thead><tr><th>م</th><th style={{ textAlign: "right" }}>الطالب</th><th>الفصل</th>{EX.map(x => <th key={x.id} style={{ fontSize: 11.5, maxWidth: 110 }}>{x.title}</th>)}<th>أنجز</th></tr></thead><tbody>
        {rows.map((r, i) => <tr key={r.st.ck + (r.st.id || r.st.name)}><td style={{ color: "#94a3b8" }}>{maAr(i + 1)}</td><td style={{ textAlign: "right", fontWeight: 800, whiteSpace: "nowrap" }}>{r.st.name}</td><td>{nqCls(r.st.ck)}</td>{r.c.map((v, j) => <td key={j} style={{ background: v === null ? "#f8fafc" : v ? nqGrade(nqPct(v)).bg : "#fee2e2", color: v === null ? "#cbd5e1" : v ? nqGrade(nqPct(v)).color : "#dc2626", fontWeight: 900, fontSize: 12.5 }}>{v === null ? "—" : v ? `✓ ${maAr(nqPct(v))}٪` : "⏳"}</td>)}<td><b style={{ color: r.done === r.due ? "#166534" : "#b45309" }}>{maAr(r.done)}/{maAr(r.due)}</b></td></tr>)}
        {!rows.length && <tr><td colSpan={EX.length + 4} style={{ textAlign: "center", color: "#94a3b8", padding: 20 }}>لا توجد بيانات مطابقة</td></tr>}
      </tbody></table></div><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginTop: 6 }}>✓ اختبر (مع النسبة) • ⏳ لم يختبر بعد • — الاختبار لا يستهدفه</div></div>
    </>}
  </div>;
}


const cvGrade = t => t == null ? null : t >= 90 ? ["ممتاز", "#15803d", "#dcfce7"] : t >= 80 ? ["جيد جداً", "#0d9488", "#ccfbf1"] : t >= 70 ? ["جيد", "#2563eb", "#dbeafe"] : t >= 60 ? ["مقبول", "#b45309", "#fef3c7"] : ["يحتاج إلى دعم", "#b91c1c", "#fee2e2"];

function CvRing({ v, size = 96, c, txt }) {
  const r = size / 2 - 8, L = 2 * Math.PI * r, p = v == null ? 0 : Math.max(0, Math.min(100, v)) / 100; const g = cvGrade(v);
  return <div className="cv-ring" style={{ width: size, height: size }}><svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef2f6" strokeWidth="9" /><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c || (g ? g[1] : "#cbd5e1")} strokeWidth="9" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} style={{ transition: "stroke-dashoffset .8s" }} /></svg><b style={{ color: c || (g ? g[1] : "#94a3b8"), fontSize: txt ? size / 5.2 : size / 4.3 }}>{txt || (v == null ? "—" : maAr(v))}</b></div>;
}

const CV_QS = { str: ["تمكن علمي واضح", "تنويع في الاستراتيجيات", "إدارة صفية مميزة", "توظيف متميز للتقنية", "تفاعل عالٍ من الطلاب", "بيئة صفية محفزة", "لغة فصحى سليمة"], imp: ["إدارة وقت الحصة", "تفعيل مشاركة جميع الطلاب", "تنظيم السبورة", "تحديث سجل التقويم", "مراعاة الفروق الفردية", "غلق الدرس"], rec: ["حضور برنامج في التعلم النشط", "تبادل الزيارات مع زميل متميز", "توظيف أدوات التقويم البنائي", "الاستفادة من المنصات الرقمية", "إعداد خطة علاجية للطلاب المتعثرين"] };

const S3_KIND = [["sched", "دعم مجدول"], ["req", "طلب دعم من مدير المدرسة"]];

function S3Hd({ hd, setHd }) {
  const F = (k, l, extra) => <label>{l}<input className="ma-inp" value={hd[k] || ""} onChange={ev => setHd(k, ev.target.value)} {...ptObj(extra)} /></label>;
  return <div className="grid gap-2"><div className="ob-hd">
    {F("topic", "عنوان الدرس")}{F("grades", "الصفوف المستهدفة")}{F("n", "عدد الطلاب", { inputMode: "numeric" })}{F("att", "عدد الحاضرين", { inputMode: "numeric" })}{F("cls", "التصنيف العام للمدرسة")}{F("lo", "تصنيفها في نواتج التعلّم")}</div>
    <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 12.5 }}>نوع الزيارة:</b>{S3_KIND.map(([k, l]) => <button key={k} className="cv-chip" style={(hd.kind || "sched") === k ? { background: "#4b4a94", color: "#fff" } : null} onClick={() => setHd("kind", k)}>{l}</button>)}
      {hd.kind === "req" && <><input className="ma-inp" style={{ width: 130 }} placeholder="رقم الطلب" value={hd.reqNo || ""} onChange={ev => setHd("reqNo", ev.target.value)} /><input className="ma-inp" style={{ width: 150 }} placeholder="تاريخه" value={hd.reqDate || ""} onChange={ev => setHd("reqDate", ev.target.value)} /></>}</div></div>;
}

const OB_RANK = ["ممارس", "متقدم", "خبير"];

function ObsEval({ D, setD, TS, T, setTk, vn, setVn, by, toast }) {
  const [e, setE] = useState(null); const [st, setSt] = useState(""); const tm = useRef(null); const [pn, setPn] = useCvFlush(); const [nt, setNt] = useState({}); const [hdO, setHdO] = useState(true);
  useEffect(() => { if (!T) return; const x = ptObj(ptObj(D.ev[T.tk])[vn]); let n = { f: x.f || (!x.fin && !OB_ITEMS.some(it => obTouched(x, it.n)) ? 3 : 0), hd: ptObj(x.hd), obs: ptObj(x.obs), str: x.str || "", imp: x.imp || "", rec: x.rec || "", vnote: x.vnote || "", pub: !!x.pub, fin: x.fin || null, by: x.by || "" };
    let dr = null; try { dr = JSON.parse(localStorage.getItem(`cv-draft-${T.tk}-${vn}`) || "null"); } catch {}
    if (dr && dr.e && dr.e.obs !== undefined && dr.at > (x.at || 0)) { n = { ...n, ...dr.e }; setE(n); setSt("♻️ استُعيد عملك المحفوظ على الجهاز"); saveNow(n).then(ok => setSt(ok ? "♻️ استُعيد عملك المحفوظ ورُفع للخادم" : "♻️ استُعيد عملك — محفوظ على الجهاز وسيُرفع عند عودة الاتصال")); } else { setE(n); setSt(""); } }, [T && T.tk, vn]);
  const saveNow = async (n) => {
    const b = `${CV_EVAL}/${T.tk}/${vn}`; const at = Date.now();
    const o = { [`${b}/hd`]: n.hd || {}, [`${b}/obs`]: n.obs || {}, [`${b}/f`]: n.f || null, [`${b}/str`]: n.str, [`${b}/imp`]: n.imp, [`${b}/rec`]: n.rec, [`${b}/vnote`]: n.vnote || "", [`${b}/pub`]: n.pub ? 1 : 0, [`${b}/fin`]: n.fin || null, [`${b}/by`]: n.by || by, [`${b}/at`]: at, [`${b}/date`]: maKey(new Date()) };
    const ok = await cvPatch(o); setPn(Object.keys(cvPendGet()).length);
    setD(d => ({ ...d, ev: { ...d.ev, [T.tk]: { ...ptObj(d.ev[T.tk]), [vn]: { ...ptObj(ptObj(d.ev[T.tk])[vn]), f: n.f || null, hd: n.hd, obs: n.obs, str: n.str, imp: n.imp, rec: n.rec, vnote: n.vnote, pub: n.pub ? 1 : 0, fin: n.fin || null, by: n.by || by, at } } } }));
    if (ok) { try { localStorage.removeItem(`cv-draft-${T.tk}-${vn}`); } catch {} }
    setSt(ok ? "☁️ حُفظ تلقائياً" : "📱 انقطع الاتصال — العمل محفوظ على الجهاز وسيُرفع تلقائياً");
    return ok;
  };
  if (!T) return (
    <div className="ma-card p-4"><b style={{ fontSize: 15 }}>👨‍🏫 اختر المعلم لبدء الرصد</b><div className="in-grid mt-3">{TS.map(x => <button key={x.tk} className="in-cell" style={{ cursor: "pointer", fontFamily: "inherit", textAlign: "right" }} onClick={() => { setTk(x.tk); const nx = x.vis.find(r => !ptObj(ptObj(D.ev[x.tk])[r.v]).fin); setVn(nx ? nx.v : 1); }}><b style={{ fontSize: 13.5 }}>{x.name}</b><div style={{ fontSize: 11, color: "#64748b" }}>{x.s}</div><div className="flex gap-1 mt-1">{[1, 2, 3].map(v => { const ev = ptObj(ptObj(D.ev[x.tk])[v]); const o = obOverall(ev); return <span key={v} className="in-fl" style={{ background: ev.fin ? (o ? o[2] : "#dcfce7") : obProg(ev) ? "#ede9fe" : "#f1f5f9", color: ev.fin ? (o ? o[1] : "#15803d") : obProg(ev) ? "#6d28d9" : "#94a3b8", padding: "1px 7px" }}>{ev.fin ? "✓" : obProg(ev) ? `${maAr(obProg(ev))}/١٧` : "—"}</span>; })}</div></button>)}</div></div>
  );
  if (!e) return null;
  const r = T.vis.find(x => x.v === vn);
  const put = (patch) => { const n = { ...e, ...patch }; setE(n); try { localStorage.setItem(`cv-draft-${T.tk}-${vn}`, JSON.stringify({ at: Date.now(), e: n })); } catch {} setSt("⏳ جاري الحفظ…"); clearTimeout(tm.current); tm.current = setTimeout(() => saveNow(n), 700); };
  const setIt = (n, patch) => put({ obs: { ...e.obs, ["i" + n]: { ...ptObj(e.obs["i" + n]), ...patch } } });
  const togEv = (it, j) => { const x = ptObj(ptObj(e.obs["i" + it.n]).e); const ne = it.one ? { ["e" + j]: x["e" + j] ? null : 1 } : { ...x, ["e" + j]: x["e" + j] ? null : 1 }; Object.keys(ne).forEach(k => { if (!ne[k]) delete ne[k]; }); const patch = { e: ne }; if (it.one && ne["e" + j]) patch.lv = j + 1; setIt(it.n, patch); };
  const prog = obProg(e); const ov = obOverall(e); const s3 = obIsS3(e); const FORM = obFormOf(e); const tot = obItemsOf(e).length;
  const finish = async () => { if (prog < tot && !window.confirm(`رُصد ${prog} من ${tot} عنصراً — اعتماد الزيارة ونشرها للمعلم رغم ذلك؟`)) return; clearTimeout(tm.current); const n = { ...e, pub: true, fin: Date.now() }; setE(n); try { localStorage.setItem(`cv-draft-${T.tk}-${vn}`, JSON.stringify({ at: Date.now(), e: n })); } catch {} const ok = await saveNow(n); toast(ok ? "✅ اعتُمدت الزيارة ونُشر الرصد للمعلم" : "📱 حُفظ على الجهاز — سيُنشر تلقائياً عند عودة الاتصال"); };
  const hd = e.hd || {}; const setHd = (k, v) => put({ hd: { ...hd, [k]: v } });
  const idx = TS.findIndex(x => x.tk === T.tk);
  const addQ = (fld, q) => put({ [fld]: e[fld] ? (e[fld].includes(q) ? e[fld] : e[fld] + "، " + q) : q });
  return (
    <div className="grid gap-3">
      <style>{OB_CSS}</style>
      <div className="ma-card p-4 flex items-center gap-3 flex-wrap" style={{ borderTop: "5px solid #7c3aed" }}>
        <CvRing v={Math.round(prog / tot * 100)} size={84} c="#7c3aed" txt={`${maAr(prog)}/${maAr(tot)}`} />
        <div style={{ flex: "1 1 220px", minWidth: 0 }}><div style={{ fontSize: 19, fontWeight: 900 }}>{T.name}</div><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{T.s}{r ? ` • ${maDay(maDate(r.date))} ${cvHij(r.hij)} • الحصة ${r.p}${r.tm ? ` (${cvTm(r.tm)})` : ""} • ${cvCls(r.c)}` : ""}</div>
          <div className="flex gap-1 flex-wrap mt-1"><span className="ob-pill" style={{ background: "#ede9fe", color: "#6d28d9" }}>رُصد {maAr(prog)} من {maAr(tot)}</span>{s3 && <span className="ob-pill" style={{ background: "#dfe0f3", color: "#3b3a7a" }}>EA-PS-S-003</span>}{ov && obLvPill(ov[4])}{e.fin && <span className="ob-pill" style={{ background: "#dcfce7", color: "#15803d" }}>✓ معتمدة</span>}</div>
          {r && r.tn && <div style={{ fontSize: 12.5, fontWeight: 800, background: "#f0fdfa", borderRadius: 10, padding: "5px 9px", marginTop: 6 }}>🗒️ ملاحظة المعلم: {r.tn}</div>}</div>
        <div className="flex gap-1 flex-wrap">{[1, 2, 3].map(v => <button key={v} className={`in-chip ${vn === v ? "on" : ""}`} onClick={() => setVn(v)}>الزيارة {CV_VN[v - 1]}</button>)}</div>
        <div className="flex gap-1 flex-wrap"><button className="ma-btn" onClick={() => setTk(null)}>👥 معلم آخر</button><button className="ma-btn pri" onClick={() => obPrintTeacher(T, D, idx, { only: vn })}>🖨️ استمارة الزيارة {CV_VN[vn - 1]}</button><button className="ma-btn" onClick={() => obPrintTeacher(T, D, idx)}>🖨️ تقرير المعلم</button></div>
      </div>
      <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12.5, fontWeight: 800 }}><span style={{ color: st.startsWith("📱") ? "#b45309" : "#0f766e" }}>{st}</span>{pn > 0 && <span className="in-fl" style={{ background: "#fef3c7", color: "#92400e" }}>📱 {maAr(pn)} تغيير بانتظار الرفع</span>}</div>
      <div className="ma-card p-3 flex gap-2 flex-wrap items-center"><b style={{ fontSize: 13 }}>نموذج الرصد:</b><button className={`in-chip ${s3 ? "on" : ""}`} disabled={!!e.fin} onClick={() => put({ f: 3 })}>📄 استمارة الزيارة الصفية (EA-PS-S-003)</button><button className={`in-chip ${!s3 ? "on" : ""}`} disabled={!!e.fin} onClick={() => put({ f: 0 })}>بطاقة الملاحظة السابقة (١٧ عنصراً)</button><span style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>كل زيارة قادمة تُرصد بالاستمارة المعتمدة تلقائياً • الزيارات المنفّذة سابقاً تبقى بنموذجها</span></div>
      <CvQuick e={e} onChange={qc => put({ qc })} />
      <details className="ma-card p-3" open={hdO} onToggle={ev => setHdO(ev.currentTarget.open)}><summary style={{ fontWeight: 900, cursor: "pointer", fontSize: 14 }}>📋 بيانات الحصة (رصد بطاقة الملاحظة الصفية)</summary>
        <div className="grid gap-2 mt-3">
          {s3 ? <S3Hd hd={hd} setHd={setHd} /> : <><div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 12.5 }}>رتبة المعلم:</b>{OB_RANK.map(x => <button key={x} className="cv-chip" style={hd.rank === x ? { background: "#7c3aed", color: "#fff" } : null} onClick={() => setHd("rank", hd.rank === x ? "" : x)}>{x}</button>)}</div>
          <div className="ob-hd">
            <label>موضوع الدرس<input className="ma-inp" value={hd.topic || ""} onChange={ev => setHd("topic", ev.target.value)} /></label>
            <label>عدد الطلاب<input className="ma-inp" inputMode="numeric" value={hd.n || ""} onChange={ev => setHd("n", ev.target.value)} /></label>
            <label>الغياب<input className="ma-inp" inputMode="numeric" value={hd.abs || ""} onChange={ev => setHd("abs", ev.target.value)} /></label>
            <label>عدد الموهوبين<input className="ma-inp" inputMode="numeric" value={hd.gift || ""} onChange={ev => setHd("gift", ev.target.value)} /></label>
            <label>عدد ذوي الإعاقة<input className="ma-inp" inputMode="numeric" value={hd.dis || ""} onChange={ev => setHd("dis", ev.target.value)} /></label>
            <label>أسماء الأخصائيين<input className="ma-inp" value={hd.spec || ""} onChange={ev => setHd("spec", ev.target.value)} /></label>
            <label style={{ gridColumn: "1/-1" }}>فريق المعايشة<input className="ma-inp" value={hd.team || ""} onChange={ev => setHd("team", ev.target.value)} /></label>
          </div></>}
        </div>
      </details>
      <div className="ob-nav">{FORM.map((g, gi) => { const done = g.items.every(it => obTouched(e, it.n)); return <button key={gi} style={{ background: done ? "#10b981" : OB_GC[gi] }} onClick={() => { const el = document.getElementById(`obg-${gi}`); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }}>{g.ic} {maAr(gi + 1)}{done ? " ✓" : ""}</button>; })}</div>
      {FORM.map((g, gi) => (
        <div key={gi} id={`obg-${gi}`} className="grid gap-2" style={{ scrollMarginTop: 70 }}>
          <div className="ob-band" style={{ background: `linear-gradient(135deg,${OB_GC[gi]},#4c1d95)` }}><span style={{ fontSize: 20 }}>{g.ic}</span><span>{s3 ? "المجال" : "المؤشر"} {maAr(gi + 1)}: {g.t}</span></div>
          {g.items.map(it => { const x = ptObj(e.obs["i" + it.n]); const on = obEvOn(e, it.n); return (
            <div key={it.n} className="ob-item ed" style={obTouched(e, it.n) ? { borderColor: "#c4b5fd" } : null}>
              <div className="hd"><span className="no">{maAr(obNo(it))}</span><span style={{ flex: 1 }}>{it.t}</span>{!it.one && it.ev.length > 0 && <span className="ob-pill" style={{ background: on.length ? "#dcfce7" : "#f1f5f9", color: on.length ? "#15803d" : "#94a3b8" }}>{maAr(on.length)}/{maAr(it.ev.length)}</span>}</div>
              <div className="ob-lv">{[1, 2, 3, 4].map(l => { const L = OB_LV[l]; const sel = +x.lv === l; return <button key={l} style={sel ? { background: L[1], color: "#fff", borderColor: L[1] } : { color: L[1] }} onClick={() => setIt(it.n, { lv: sel ? null : l })}>{L[3]} {L[0]}</button>; })}</div>
              <div style={{ fontSize: 11.5, fontWeight: 900, color: "#7c3aed", padding: "0 12px 6px", display: it.ev.length ? undefined : "none" }}>👁 المشاهدات الدالة {it.one ? "(اختر واحدة)" : "(اضغط ما تحقق)"}</div>
              <div className="ob-ev">{it.ev.map((t, j) => <button key={j} className={on.includes(j) ? "on" : ""} onClick={() => togEv(it, j)}><i>{on.includes(j) ? "✓" : ""}</i><span>{t}</span></button>)}</div>
              <div style={{ padding: "0 12px 12px" }}>{s3 || nt[it.n] || x.nt ? <input className="ma-inp" placeholder={s3 ? "الملاحظات" : "ملاحظة على هذا العنصر"} value={x.nt || ""} onChange={ev => setIt(it.n, { nt: ev.target.value })} /> : <button className="cv-chip" onClick={() => setNt({ ...nt, [it.n]: 1 })}>＋ ملاحظة على العنصر</button>}</div>
            </div>); })}
        </div>))}
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
        {(s3 ? [["str", "💪 مواطن القوة والتميّز", "#15803d"], ["rec", "🧭 التوصيات والدعم", "#1d4ed8"]] : [["str", "💪 أبرز نقاط القوة", "#15803d"], ["imp", "🛠️ جوانب تحتاج إلى تطوير", "#b45309"], ["rec", "🧭 التوصيات والتوجيهات", "#1d4ed8"]]).map(([fl, l, c]) => <div key={fl} className="ma-card p-3 grid gap-2" style={{ borderTop: `4px solid ${c}` }}><b style={{ color: c }}>{l}</b><textarea className="ma-inp" style={{ minHeight: 80, height: "auto", padding: 10, lineHeight: 1.9 }} value={e[fl]} onChange={ev => put({ [fl]: ev.target.value })} /><div className="flex gap-1 flex-wrap">{CV_QS[fl].map(q => <button key={q} className="cv-chip" onClick={() => addQ(fl, q)}>＋ {q}</button>)}</div></div>)}
      </div>
      <div className="ma-card p-3 grid gap-3" style={{ borderTop: "4px solid #0f766e" }}>
        <b style={{ color: "#0f766e" }}>💬 ملاحظة الزائر للمعلم وردوده</b>
        <textarea className="ma-inp" style={{ minHeight: 60, height: "auto", padding: 10 }} placeholder="ملاحظة عامة للمعلم تظهر له مع الرصد (اختياري)" value={e.vnote} onChange={ev => put({ vnote: ev.target.value })} />
        <CvThread tk={T.tk} v={vn} who="v" name={e.by || by} ev={ptObj(D.ev[T.tk])[vn]} onAdd={m => setD(d => { const x = ptObj(ptObj(d.ev[T.tk])[vn]); return { ...d, ev: { ...d.ev, [T.tk]: { ...ptObj(d.ev[T.tk]), [vn]: { ...x, thr: { ...ptObj(x.thr), [m.id]: m } } } } }; })} />
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}><CvImgs tk={T.tk} v={vn} who="a" canEdit title="صور الزائر" /><CvImgs tk={T.tk} v={vn} who="t" canEdit={false} title="صور المعلم" /></div>
      </div>
      <div className="ma-card p-3 flex items-center gap-3 flex-wrap" style={{ background: e.fin ? "linear-gradient(135deg,#ecfdf5,#fff)" : "#fff", border: "2px solid #7c3aed" }}>
        <input className="ma-inp" style={{ width: 200 }} placeholder="اسم الزائر" value={e.by || by} onChange={ev => put({ by: ev.target.value })} />
        <button className="ma-btn" style={{ padding: "12px 22px", fontSize: 15, background: "linear-gradient(135deg,#7c3aed,#4c1d95)", color: "#fff", border: "none" }} onClick={finish}>{e.fin ? "💾 حفظ التعديل ونشره" : "✅ إنهاء الزيارة واعتماد الرصد ونشره للمعلم"}</button>
        {e.fin && <span className="in-fl" style={{ background: "#dcfce7", color: "#15803d" }}>✓ اعتُمدت {ptWhen(e.fin)}</span>}
        {e.fin && <a className="ma-btn" style={{ textDecoration: "none", background: "#25d366", color: "#fff", border: "none" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`أ. ${T.name}\nتم اعتماد رصد زيارتك الصفية ${CV_VN[vn - 1]}، يمكنك الاطلاع عليه والرد على ملاحظات الزائر وإرفاق شواهدك عبر الرابط برقم هويتك:\n${cvLink()}`)}`}>💬 إشعار المعلم</a>}
        {!e.fin && <label style={{ fontWeight: 800, fontSize: 12.5, display: "flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={e.pub} onChange={ev => put({ pub: ev.target.checked })} />👁 إظهاره للمعلم قبل الاعتماد</label>}
      </div>
    </div>
  );
}


function obSchool(D, TS) {
  const E = []; TS.forEach(T => [1, 2, 3].forEach(v => { const e = ptObj(ptObj(D.ev[T.tk])[v]); if (e.fin) E.push({ T, v, e }); }));
  const items = OB_ITEMS.concat(S3_ITEMS).map(it => { const ls = E.map(x => +obIt(x.e, it.n).lv || 0).filter(Boolean); const avg = ls.length ? ls.reduce((a, b) => a + b, 0) / ls.length : null; const evc = it.ev.map((t, j) => ({ t, j, c: E.filter(x => obEvOn(x.e, it.n).includes(j)).length })); return { it, avg, n: ls.length, evc }; }).filter(x => x.it.n < 100 || x.n);
  const allEv = items.flatMap(x => x.it.one ? [] : x.evc.map(y => ({ ...y, it: x.it })));
  const topEv = [...allEv].sort((a, b) => b.c - a.c).slice(0, 8), lowEv = [...allEv].filter(x => E.length).sort((a, b) => a.c - b.c).slice(0, 8);
  const rated = items.filter(x => x.avg != null); const best = [...rated].sort((a, b) => b.avg - a.avg).slice(0, 4), need = [...rated].sort((a, b) => a.avg - b.avg).slice(0, 4);
  return { E, items, topEv, lowEv, best, need };
}

function ObsInd({ D, setD, TS, by, openT, toast }) {
  const S = obSchool(D, TS); const [gen, setGen] = useState(ptObj(D.cfg.gen)); const [ft, setFt] = useState(null);
  const saveGen = async (g) => { setGen(g); const ok = await cvPatch({ [`${CV_CFG}/gen`]: { ...g, at: Date.now() } }); setD(d => ({ ...d, cfg: { ...d.cfg, gen: g } })); toast(ok ? "✅ حُفظت الملاحظات العامة" : "📱 حُفظت على الجهاز"); };
  const auto = [...S.best.map(x => `🌟 تميز واضح في: ${x.it.t}`), ...S.need.map(x => `🎯 يحتاج تركيزاً: ${x.it.t}`), ...S.lowEv.slice(0, 3).map(x => `▫️ مشاهدة قليلة الظهور: ${x.t}`)].join("\n");
  const printSchool = () => obOpen(`<section class="pg"><div class="cv"><div class="row"><img src="${SCHOOL_LOGO}"><div><small>${SP.name} • ١٤٤٨هـ</small><h1>أبرز ملاحظات رصد الملاحظة الصفية — للجميع</h1><small>${maAr(S.E.length)} زيارة معتمدة • ${maAr(TS.length)} معلماً</small></div></div></div>
    ${gen.txt ? `<div class="fin"><b style="color:#6d28d9">📢 ملاحظات عامة للزملاء</b><div style="font-weight:700;line-height:2;white-space:pre-wrap">${ptEsc(gen.txt)}</div></div>` : ""}
    <div class="sec"><div class="band" style="background:#6d28d9">📊 مستوى تحقق العناصر على مستوى المدرسة</div><table>${S.items.map(x => { const l = obLvOfAvg(x.avg); return `<tr><td>${maAr(obNo(x.it))}. ${ptEsc(x.it.t)}</td><td style="width:26%"><div class="bar"><i style="width:${x.avg ? x.avg / 4 * 100 : 0}%;background:${l ? OB_LV[l][1] : "#cbd5e1"}"></i></div></td><td style="width:18%">${l ? obLvHtml(l) : "—"}</td></tr>`; }).join("")}</table></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="box" style="background:#f0fdf4;border-right:5px solid #15803d"><b style="color:#15803d">✅ الأكثر رصداً</b>${S.topEv.map(x => `• ${ptEsc(x.t)} <b>(${maAr(x.c)})</b>`).join("<br>")}</div><div class="box" style="background:#fffbeb;border-right:5px solid #b45309"><b style="color:#b45309">▫️ الأقل رصداً (فرص تطوير)</b>${S.lowEv.map(x => `• ${ptEsc(x.t)} <b>(${maAr(x.c)})</b>`).join("<br>")}</div></div>
    ${vsRow()}</section>`, "أبرز الملاحظات");
  const printAll = async () => { for (let i = 0; i < TS.length; i++) { const E = ptObj(D.ev[TS[i].tk]); if ([1, 2, 3].some(v => ptObj(E[v]).fin)) { await obPrintTeacher(TS[i], D, i); break; } } };
  return (
    <div className="grid gap-3">
      <style>{OB_CSS}</style>
      <div className="ma-card p-3 flex gap-2 flex-wrap"><button className="ma-btn pri" onClick={printSchool}>🖨️ طباعة أبرز الملاحظات (للجميع)</button></div>
      <div className="pt-kpis"><div className="pt-kpi" style={{ "--c": "#7c3aed" }}><b>{maAr(S.E.length)}</b><small>زيارة معتمدة</small></div>{[4, 3, 2, 1].map(l => <div key={l} className="pt-kpi" style={{ "--c": OB_LV[l][1] }}><b>{maAr(S.E.filter(x => { const o = obOverall(x.e); return o && o[4] === l; }).length)}</b><small>{OB_LV[l][3]} {OB_LV[l][0]}</small></div>)}</div>
      <div className="ma-card p-4 grid gap-2"><b style={{ fontSize: 15 }}>📢 ملاحظات عامة لجميع الزملاء</b><div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>تظهر لكل معلم في صفحة زياراته عند النشر</div>
        <textarea className="ma-inp" style={{ minHeight: 110, height: "auto", padding: 10, lineHeight: 1.9 }} value={gen.txt || ""} onChange={e => setGen({ ...gen, txt: e.target.value })} placeholder="مثال: نشكر الزملاء على تفعيل التعلم النشط، ونأمل التركيز على التقويم الذاتي وتقويم الأقران…" />
        <div className="flex gap-2 flex-wrap"><button className="cv-chip" onClick={() => setGen({ ...gen, txt: (gen.txt ? gen.txt + "\n" : "") + auto })}>⚡ إدراج أبرز الملاحظات تلقائياً</button><label style={{ fontWeight: 800, fontSize: 12.5, display: "flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={!!gen.pub} onChange={e => setGen({ ...gen, pub: e.target.checked })} />👁 نشرها للمعلمين</label><button className="ma-btn pri" onClick={() => saveGen(gen)}>💾 حفظ</button></div></div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
        <div className="ma-card p-4"><b>📊 مستوى تحقق العناصر</b><div className="grid gap-2 mt-3">{S.items.map(x => { const l = obLvOfAvg(x.avg); return <div key={x.it.n}><div className="flex justify-between gap-2" style={{ fontSize: 12, fontWeight: 800 }}><span>{maAr(x.it.n)}. {x.it.t}</span>{l ? obLvPill(l) : <span style={{ color: "#94a3b8" }}>—</span>}</div><InBar v={x.avg || 0} max={4} c={l ? OB_LV[l][1] : "#cbd5e1"} /></div>; })}</div></div>
        <div className="ma-card p-4 grid gap-3" style={{ alignContent: "start" }}><b>✅ المشاهدات الأكثر رصداً</b>{S.topEv.map((x, i) => <div key={i} style={{ fontSize: 12.5, fontWeight: 700, background: "#f0fdf4", borderRadius: 10, padding: "6px 9px" }}>✓ {x.t} <b style={{ color: "#15803d" }}>({maAr(x.c)})</b></div>)}<b>▫️ المشاهدات الأقل رصداً — فرص تطوير</b>{S.lowEv.map((x, i) => <div key={i} style={{ fontSize: 12.5, fontWeight: 700, background: "#fffbeb", borderRadius: 10, padding: "6px 9px" }}>• {x.t} <b style={{ color: "#b45309" }}>({maAr(x.c)})</b></div>)}</div>
      </div>
      <div className="ma-card p-4"><b style={{ fontSize: 15 }}>🏁 التقييم النهائي لكل معلم</b><div className="grid gap-2 mt-3">{TS.map((T, i) => { const E = ptObj(D.ev[T.tk]); const f = ptObj(E.final); const ovs = [1, 2, 3].map(v => obOverall(ptObj(E[v]))); return (
        <div key={T.tk} className="in-row"><div style={{ flex: "1 1 180px", minWidth: 0 }}><b>{T.name}</b><div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700 }}>{T.s}</div></div>
          <div className="flex gap-1">{ovs.map((o, k) => <span key={k} title={`الزيارة ${CV_VN[k]}`} className="ob-pill" style={{ background: o ? o[2] : "#f1f5f9", color: o ? o[1] : "#94a3b8" }}>{o ? o[3] : "—"}</span>)}</div>
          {f.lv ? obLvPill(+f.lv) : null}{f.pub ? <span className="in-fl" style={{ background: "#dbeafe", color: "#1d4ed8" }}>👁 منشور</span> : null}
          <div className="flex gap-1"><button className="ma-btn" onClick={() => setFt({ T, txt: f.txt || "", lv: f.lv || "", pub: !!f.pub })}>🏁 التقييم النهائي</button><button className="ma-btn" onClick={() => obPrintTeacher(T, D, i)}>🖨️ التقرير</button><button className="ma-btn" onClick={() => openT(T.tk)}>🔭 الرصد</button></div>
        </div>); })}</div></div>
      {ft && <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }} onClick={() => setFt(null)}><div className="ma-card p-4 grid gap-3" style={{ width: "min(600px,100%)", maxHeight: "90vh", overflow: "auto" }} onClick={ev => ev.stopPropagation()}>
        <b style={{ fontSize: 16 }}>🏁 التقييم النهائي — {ft.T.name}</b>
        <div className="flex gap-1 flex-wrap">{[4, 3, 2, 1].map(l => <button key={l} className="cv-chip" style={+ft.lv === l ? { background: OB_LV[l][1], color: "#fff" } : { color: OB_LV[l][1] }} onClick={() => setFt({ ...ft, lv: +ft.lv === l ? "" : l })}>{OB_LV[l][3]} {OB_LV[l][0]}</button>)}</div>
        <textarea className="ma-inp" style={{ minHeight: 140, height: "auto", padding: 10, lineHeight: 1.9 }} value={ft.txt} onChange={ev => setFt({ ...ft, txt: ev.target.value })} placeholder="خلاصة أداء المعلم في الزيارات الثلاث، أبرز ما تميز به، وما يوصى بتطويره…" />
        <button className="cv-chip" style={{ justifySelf: "start" }} onClick={() => { const E = ptObj(D.ev[ft.T.tk]); const ib = OB_ITEMS.concat(S3_ITEMS).map(it => ({ it, l: [3, 2, 1].map(v => +obIt(ptObj(E[v]), it.n).lv || 0).find(Boolean) || 0 })); const s = ib.filter(x => x.l >= 3).slice(0, 4).map(x => `• ${x.it.t}`), w = ib.filter(x => x.l && x.l <= 2).slice(0, 4).map(x => `• ${x.it.t}`); setFt({ ...ft, txt: (ft.txt ? ft.txt + "\n" : "") + (s.length ? `تميز الزميل في:\n${s.join("\n")}\n` : "") + (w.length ? `ويوصى بالتركيز على:\n${w.join("\n")}` : "") }); }}>⚡ صياغة تلقائية من الرصد</button>
        <label style={{ fontWeight: 800, display: "flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={ft.pub} onChange={ev => setFt({ ...ft, pub: ev.target.checked })} />👁 نشره للمعلم</label>
        <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setFt(null)}>إلغاء</button><button className="ma-btn pri" onClick={async () => { const v = { txt: ft.txt.trim(), lv: ft.lv || null, pub: ft.pub ? 1 : 0, at: Date.now(), by }; const ok = await cvPatch({ [`${CV_EVAL}/${ft.T.tk}/final`]: v }); setD(d => ({ ...d, ev: { ...d.ev, [ft.T.tk]: { ...ptObj(d.ev[ft.T.tk]), final: v } } })); setFt(null); toast(ok ? "✅ حُفظ التقييم النهائي" : "📱 حُفظ على الجهاز"); }}>💾 حفظ</button></div>
      </div></div>}
    </div>
  );
}


const OPS_CFG = "school-ops-cfg";

const OPS_DEF = { attBy: "08:30", hfxH: 48, absRun: 3 };

function useFbLive(path, pollMs = 60000) {
  const [v, setV] = useState(undefined); const [live, setLive] = useState(false);
  useEffect(() => { if (!path) return; let alive = true, es = null, poll = null, got = false; let cur = null;
    const setAt = (obj, p, val) => { const ks = String(p || "/").split("/").filter(Boolean); if (!ks.length) return val; const root = obj && typeof obj === "object" ? { ...obj } : {}; let o = root; ks.slice(0, -1).forEach(k => { o[k] = o[k] && typeof o[k] === "object" ? { ...o[k] } : {}; o = o[k]; }); if (val === null) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = val; return root; };
    const startPoll = () => { if (poll) return; const f = () => maGet(path).then(d => alive && setV(d || {})).catch(() => {}); f(); poll = setInterval(f, pollMs); };
    try { es = new EventSource(`${FIREBASE_URL}/school/${path}.json`);
      es.addEventListener("put", e => { try { const m = JSON.parse(e.data); cur = setAt(cur, m.path, m.data); got = true; if (poll) { clearInterval(poll); poll = null; } if (alive) { setV(cur || {}); setLive(true); } } catch {} });
      es.addEventListener("patch", e => { try { const m = JSON.parse(e.data); Object.entries(m.data || {}).forEach(([k, val]) => { cur = setAt(cur, `${m.path}/${k}`, val); }); if (alive) setV(cur || {}); } catch {} });
      es.onerror = () => { if (alive) setLive(false); if (es && es.readyState === 2) startPoll(); };
    } catch { startPoll(); }
    const fb = setTimeout(() => { if (!got) startPoll(); }, 8000); // لم يصل البث خلال ٨ ثوانٍ ← تحديث دوري
    return () => { alive = false; clearTimeout(fb); try { es && es.close(); } catch {} if (poll) clearInterval(poll); }; }, [path]);
  return [v, live];
}

async function pamNotify(title, body, tag) {
  try { if (!("Notification" in window) || Notification.permission !== "granted") return; const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    const o = { body, tag, icon: "/icon-192.png", badge: "/icon-192.png", dir: "rtl", lang: "ar", data: { url: location.href } }; if (reg) reg.showNotification(title, o); else new Notification(title, o); } catch {}
}

function OpsRoom({ navigate }) {
  const dk = maKey(new Date()); const off = maOffName(dk);
  const [att, liveA] = useFbLive(off ? null : `${MA_ATT}/${dk}`); const [late] = useFbLive(off ? null : `${MA_LATE}/${dk}`); const [tabs] = useFbLive(off ? null : `${TT_ABS}/${dk}`);
  const [S, setS] = useState(null); const [cfg, setCfg] = useState(OPS_DEF); const [now, setNow] = useState(new Date()); const [perm, setPerm] = useState(() => { try { return Notification.permission; } catch { return "unsupported"; } });
  const [inst, setInst] = useState(() => !!window.__pamInstall); const seen = useRef(null);
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 20000); const f = () => setInst(!!window.__pamInstall); window.addEventListener("pam-install", f); return () => { clearInterval(t); window.removeEventListener("pam-install", f); }; }, []);
  const loadStatic = async () => {
    const prev = []; { const d = maDate(dk); for (let i = 0; i < 12 && prev.length < 4; i++) { d.setDate(d.getDate() - 1); const k = maKey(d); if (!maOff(k)) prev.push(k); } }
    const [ros, c, tt, hf, ...pa] = await Promise.all([maGet(MA_ROSTER), maGet(OPS_CFG), maGet(TT_NODE), maGet(HFX_NODE), ...prev.map(k => maGet(`${MA_ATT}/${k}`))]);
    setCfg({ ...OPS_DEF, ...ptObj(c) }); setS({ ros: ptObj(ros), T: ttFresh(tt), hf: ptObj(hf), prev, pa: pa.map(ptObj), at: Date.now() });
  };
  useEffect(() => { loadStatic(); const t = setInterval(loadStatic, 180000); return () => clearInterval(t); }, []);
  const saveCfg = async p => { const n = { ...cfg, ...p }; setCfg(n); await maPut(OPS_CFG, n); };

  const classes = S ? Object.keys(S.ros).filter(ck => maArr(S.ros[ck] && S.ros[ck].students).length).sort((a, b) => a.localeCompare(b, "en", { numeric: true })) : [];
  const A = ptObj(att), Lt = ptVals(late), TA = ptVals(tabs);
  const stuTotal = classes.reduce((n, ck) => n + maArr(S.ros[ck].students).length, 0);
  const done = classes.filter(ck => A[ck]); const pend = classes.filter(ck => !A[ck]);
  const absN = done.reduce((n, ck) => n + maArr(A[ck].absent).length, 0); const doneTot = done.reduce((n, ck) => n + (+A[ck].total || maArr(S.ros[ck].students).length), 0);
  const nowM = now.getHours() * 60 + now.getMinutes(); const byM = mlToMin(cfg.attBy || "08:30"); const overdue = !off && nowM >= byM && pend.length > 0;
  const tName = ti => (S && S.T && S.T.T && S.T.T[ti]) || "معلم";
  const tAbs = TA.filter(x => x && x.ti != null).sort((a, b) => (a.o || 0) - (b.o || 0));
  // غياب متصل: طلاب غائبون اليوم وفي الأيام السابقة المتتالية
  const runs = (() => { if (!S || !done.length) return []; const need = Math.max(2, +cfg.absRun || 3); const days = [A, ...S.pa].slice(0, need); if (days.length < need) return [];
    const out = []; done.forEach(ck => maArr(A[ck].absent).forEach(st => { if (days.every(D => maArr(ptObj(D)[ck] && ptObj(D)[ck].absent).some(x => x && x.id === st.id))) out.push({ ...st, ck }); })); return out; })();
  const hfxWait = S ? Object.values(S.hf).filter(c => c && c.id && ["sent"].includes(c.st) && c.at && Date.now() - c.at > (+cfg.hfxH || 48) * 3600000) : [];
  const lateL = Lt.filter(x => x && x.name).sort((a, b) => (b.at || 0) - (a.at || 0));
  // التغذية الحية
  const feed = [...done.map(ck => ({ at: +A[ck].savedAt || 0, ic: "📋", c: "#0f766e", t: `رصد ${maClassName(ck)}: ${maAr(maArr(A[ck].absent).length)} غائب`, s: A[ck].teacher || A[ck].lastEditBy || "" })),
    ...lateL.map(x => ({ at: +x.at || 0, ic: "⏰", c: "#c2410c", t: `تأخر: ${x.name} — ${maClassName(x.ck)}${x.mins ? ` (${maAr(x.mins)} د)` : ""}`, s: x.by || "" })),
    ...tAbs.map(x => ({ at: +x.at || 0, ic: "🚫", c: "#b91c1c", t: `غياب معلم: ${tName(x.ti)}`, s: x.by || "" }))].filter(x => x.at).sort((a, b) => b.at - a.at).slice(0, 30);
  const base = (() => { try { return location.origin + location.pathname; } catch { return ""; } })();
  const waPend = `https://wa.me/?text=${encodeURIComponent(`🔔 زملائي المعلمين: لم يُرصد غياب الطلاب حتى الآن في:\n${pend.map(maClassName).join("، ")}\nنأمل الرصد عبر الرابط:\n${base}#attend`)}`;
  const alerts = [];
  if (off) alerts.push({ k: "off", lv: "info", ic: "🌙", t: `اليوم ${off}`, s: "لا يوجد دوام اليوم" });
  if (overdue) alerts.push({ k: "att-" + pend.length, lv: "bad", ic: "📋", t: `${maAr(pend.length)} فصل لم يُرصد غيابه بعد الساعة ${maAr(cfg.attBy)}`, s: pend.map(maClassName).join(" • "), act: [["💬 تذكير المعلمين بالواتساب", () => window.open(waPend, "_blank")], ["📋 رصد الغياب", () => navigate && navigate("morningattend")]] });
  if (tAbs.length) alerts.push({ k: "tabs-" + tAbs.length, lv: "bad", ic: "🚫", t: `${maAr(tAbs.length)} معلم غائب اليوم`, s: tAbs.map(x => tName(x.ti)).join(" • "), act: [["🗓️ خطة الاحتياط", () => navigate && navigate("ttnow")]] });
  if (runs.length) alerts.push({ k: "runs-" + runs.length, lv: "warn", ic: "📅", t: `${maAr(runs.length)} طالب غائب ${maAr(Math.max(2, +cfg.absRun || 3))} أيام متتالية`, s: runs.slice(0, 12).map(x => `${x.name} (${maClassName(x.ck)})`).join(" • "), act: [["👤 سجل غياب الطلاب", () => navigate && navigate("student-absence")], ["🚨 الإنذار المبكر", () => navigate && navigate("insights")]] });
  if (hfxWait.length) alerts.push({ k: "hfx-" + hfxWait.length, lv: "warn", ic: "📑", t: `${maAr(hfxWait.length)} مساءلة لم يفتحها المعلم منذ أكثر من ${maAr(cfg.hfxH)} ساعة`, s: hfxWait.map(c => c.n).join(" • "), act: [["📑 فتح المساءلات", () => navigate && navigate("hfx")]] });
  // إشعار الجهاز عند ظهور تنبيه جديد
  useEffect(() => { if (!S) return; const ks = alerts.filter(a => a.lv !== "info").map(a => a.k); if (seen.current == null) { seen.current = new Set(ks); return; } ks.forEach(k => { if (!seen.current.has(k)) { const a = alerts.find(x => x.k === k); pamNotify("🛰️ " + a.t, a.s || "", k); seen.current.add(k); } }); }, [alerts.map(a => a.k).join("|"), !!S]);
  const askPerm = async () => { try { const r = await Notification.requestPermission(); setPerm(r); if (r === "granted") pamNotify("✅ تم تفعيل التنبيهات", "ستصلك تنبيهات غرفة العمليات على هذا الجهاز", "ok"); } catch {} };
  const doInstall = async () => { const e = window.__pamInstall; if (!e) return; e.prompt(); try { await e.userChoice; } catch {} window.__pamInstall = null; setInst(false); };
  const isIOS = (() => { try { return /iPhone|iPad|iPod/.test(navigator.userAgent) && !window.navigator.standalone; } catch { return false; } })();
  const pct = (a, b) => b ? Math.round(a / b * 1000) / 10 : 0;
  const LV = { bad: ["#b91c1c", "#fef2f2", "#fecaca"], warn: ["#b45309", "#fffbeb", "#fde68a"], info: ["#334155", "#f8fafc", "#e2e8f0"] };
  return <div dir="rtl" className="px-2 md:px-5 py-3"><style>{OPS_CSS}</style><div className="ops">
    <div className="ops-hero">
      <div style={{ flex: "1 1 260px" }}><h2>🛰️ غرفة العمليات</h2><p>{maDay(now)} • {maHijri(now)} — متابعة اليوم الدراسي لحظة بلحظة</p></div>
      <div className="ops-clock">{now.toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" })}</div>
      <span className={"ops-live" + (liveA ? " on" : "")}>{liveA ? "● بث مباشر" : "○ تحديث دوري"}</span>
    </div>
    <div className="ops-tools">
      {perm !== "granted" && perm !== "unsupported" && <button className="ops-b gold" onClick={askPerm}>🔔 تفعيل تنبيهات هذا الجهاز</button>}
      {perm === "granted" && <span className="ops-tag">🔔 التنبيهات مفعّلة على هذا الجهاز</span>}
      {inst && <button className="ops-b" onClick={doInstall}>📲 تثبيت الموقع كتطبيق</button>}
      {isIOS && <span className="ops-tag">📲 للآيفون: زر المشاركة ← «إضافة إلى الشاشة الرئيسية»</span>}
      <label className="ops-tag">⏰ موعد اكتمال رصد الغياب <input type="time" value={cfg.attBy} onChange={e => saveCfg({ attBy: e.target.value })} /></label>
    </div>
    {!S ? <div className="ops-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ تجهيز غرفة العمليات…</div> : <>
      <HdUpReminder onGo={() => { try { localStorage.setItem("hd-tab", "up"); } catch {} navigate && navigate("hdisc"); }} />
      <RetentionAlert />
      {alerts.length > 0 ? <div className="ops-alerts">{alerts.map(a => { const [c, bg, bd] = LV[a.lv]; return <div key={a.k} className="ops-al" style={{ "--c": c, background: bg, borderColor: bd }}>
        <span className="ops-al-ic">{a.ic}</span><div style={{ flex: "1 1 220px", minWidth: 0 }}><b>{a.t}</b>{a.s && <small>{a.s}</small>}</div>
        {a.act && <div className="ops-al-act">{a.act.map(([l, f]) => <button key={l} className="ops-b" onClick={f}>{l}</button>)}</div>}</div>; })}</div>
        : <div className="ops-card ops-ok">✅ لا توجد تنبيهات الآن — كل شيء يسير كما يجب</div>}
      <div className="ops-kp">
        <div style={{ "--c": "#0f766e" }}><b>{maAr(done.length)}<small> من {maAr(classes.length)}</small></b><span>فصول رُصد غيابها</span><i style={{ width: pct(done.length, classes.length) + "%" }} /></div>
        <div style={{ "--c": "#b91c1c" }}><b>{maAr(absN)}</b><span>طالب غائب ({maAr(pct(absN, doneTot))}٪ من المرصودين)</span></div>
        <div style={{ "--c": "#c2410c" }}><b>{maAr(lateL.length)}</b><span>طالب متأخر صباحاً</span></div>
        <div style={{ "--c": "#7f1d1d" }}><b>{maAr(tAbs.length)}</b><span>معلم غائب</span></div>
        <div style={{ "--c": "#1e3a8a" }}><b>{maAr(stuTotal)}</b><span>طلاب المدرسة</span></div>
      </div>
      <div className="ops-2">
        <div className="ops-card"><b className="ops-h">🏫 رصد الغياب حسب الفصل</b>
          <div className="ops-grid">{classes.map(ck => { const r = A[ck]; const n = r ? maArr(r.absent).length : 0; return <div key={ck} className={"ops-cls" + (r ? " ok" : overdue ? " late" : "")} title={r ? `${r.teacher || ""} ${r.time || ""}` : "لم يُرصد"}><b>{maClassName(ck).replace(" متوسط", "")}</b><small>{r ? (n ? `${maAr(n)} غائب` : "لا غياب ✓") : "لم يُرصد"}</small></div>; })}</div>
          <div className="ops-leg"><span><i style={{ background: "#dcfce7" }} />رُصد</span><span><i style={{ background: "#f1f5f9" }} />لم يُرصد</span><span><i style={{ background: "#fee2e2" }} />متأخر عن الموعد</span></div>
        </div>
        <div className="ops-card"><b className="ops-h">⚡ ما يحدث الآن</b>
          {!feed.length ? <div style={{ color: "#94a3b8", fontWeight: 800, padding: 12 }}>لا أحداث بعد اليوم</div> : <div className="ops-feed">{feed.map((x, i) => <div key={i} style={{ "--c": x.c }}><span>{x.ic}</span><div><b>{x.t}</b><small>{new Date(x.at).toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" })}{x.s ? ` • ${x.s}` : ""}</small></div></div>)}</div>}
        </div>
      </div>
      {lateL.length > 0 && <div className="ops-card"><b className="ops-h">⏰ المتأخرون صباحاً ({maAr(lateL.length)})</b><div className="ops-chips">{lateL.map(x => <span key={x.id}>{x.name} <small>{maClassName(x.ck)}{x.time ? ` • ${x.time}` : ""}</small></span>)}</div></div>}
      <TtNowBoard navigate={navigate} />
    </>}
  </div></div>;
}

const OPS_CSS = `
.ops{max-width:1250px;margin:0 auto;display:grid;gap:12px;font-family:inherit}
.ops-hero{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:radial-gradient(circle at 12% 20%,#134e4a,#0f172a 70%);color:#fff;border-radius:22px;padding:16px 20px;box-shadow:0 14px 30px -18px rgba(15,23,42,.8)}
.ops-hero h2{margin:0;font-size:26px;font-weight:900}.ops-hero p{margin:2px 0 0;opacity:.85;font-weight:700;font-size:13.5px}
.ops-clock{font-size:34px;font-weight:900;letter-spacing:1px;color:#5eead4}
.ops-live{border-radius:99px;padding:6px 14px;font-weight:900;font-size:13px;background:rgba(255,255,255,.12);color:#cbd5e1}
.ops-live.on{color:#4ade80;animation:opsPulse 2s ease-in-out infinite}
@keyframes opsPulse{50%{opacity:.55}}
.ops-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.ops-b{border:1.5px solid #e2e8f0;background:#fff;border-radius:12px;padding:7px 12px;font-weight:900;font-size:13px;cursor:pointer;font-family:inherit;color:#0f172a}
.ops-b:hover{background:#f8fafc}.ops-b.gold{background:linear-gradient(180deg,#fbbf24,#f59e0b);border-color:#d97706;color:#451a03}
.ops-tag{display:inline-flex;gap:6px;align-items:center;background:#f1f5f9;border-radius:99px;padding:6px 12px;font-weight:800;font-size:12.5px;color:#334155}
.ops-tag input{border:1px solid #cbd5e1;border-radius:8px;padding:2px 6px;font-family:inherit}
.ops-alerts{display:grid;gap:8px}
.ops-al{display:flex;gap:12px;align-items:center;flex-wrap:wrap;border:2px solid;border-radius:16px;padding:10px 14px;border-inline-start:6px solid var(--c)}
.ops-al b{display:block;color:var(--c);font-size:15px}.ops-al small{display:block;color:#475569;font-weight:700;font-size:12.5px;line-height:1.8;margin-top:2px}
.ops-al-ic{font-size:28px}.ops-al-act{display:flex;gap:6px;flex-wrap:wrap}
.ops-card{background:#fff;border-radius:18px;padding:14px;box-shadow:0 4px 16px rgba(0,0,0,.05);border:1px solid #f1f5f9}
.ops-ok{text-align:center;font-weight:900;color:#15803d;background:#f0fdf4;border-color:#bbf7d0}
.ops-h{display:block;font-size:15.5px;margin-bottom:10px;color:#0f172a}
.ops-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px}
.ops-kp>div{position:relative;overflow:hidden;background:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 4px 14px rgba(0,0,0,.05);display:grid;gap:2px}
.ops-kp b{font-size:30px;font-weight:900;color:var(--c)}.ops-kp b small{font-size:15px;color:#94a3b8}.ops-kp span{font-size:12.5px;font-weight:800;color:#64748b}
.ops-kp i{position:absolute;bottom:0;right:0;height:5px;background:var(--c);transition:width .6s}
.ops-2{display:grid;grid-template-columns:1.3fr 1fr;gap:12px}
@media(max-width:900px){.ops-2{grid-template-columns:1fr}}
.ops-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px}
.ops-cls{border-radius:12px;padding:8px 6px;text-align:center;background:#f1f5f9;border:1.5px solid #e2e8f0;transition:.3s}
.ops-cls b{display:block;font-size:13px}.ops-cls small{font-size:11.5px;font-weight:800;color:#64748b}
.ops-cls.ok{background:#dcfce7;border-color:#86efac}.ops-cls.ok small{color:#166534}
.ops-cls.late{background:#fee2e2;border-color:#fca5a5;animation:opsPulse 2.4s ease-in-out infinite}.ops-cls.late small{color:#b91c1c}
.ops-leg{display:flex;gap:12px;margin-top:8px;font-size:11.5px;font-weight:800;color:#64748b}.ops-leg i{display:inline-block;width:12px;height:12px;border-radius:4px;margin-inline-end:4px;vertical-align:middle;border:1px solid #cbd5e1}
.ops-feed{display:grid;gap:6px;max-height:380px;overflow-y:auto}
.ops-feed>div{display:flex;gap:8px;align-items:flex-start;padding:6px 8px;border-radius:12px;background:#f8fafc;border-inline-start:4px solid var(--c);animation:opsIn .4s}
.ops-feed span{font-size:18px}.ops-feed b{display:block;font-size:13px}.ops-feed small{font-size:11.5px;color:#64748b;font-weight:700}
@keyframes opsIn{from{opacity:0;transform:translateY(-6px)}}
.ops-chips{display:flex;flex-wrap:wrap;gap:6px}.ops-chips span{background:#fff7ed;border:1px solid #fed7aa;border-radius:99px;padding:4px 10px;font-weight:800;font-size:12.5px}.ops-chips small{color:#9a3412}
`;


function PamGuard() {
  const [on, setOn] = useState(() => typeof navigator === "undefined" || navigator.onLine !== false);
  const [n, setN] = useState(0); const [open, setOpen] = useState(false); const [rt, setRt] = useState(null); const [cp, setCp] = useState(""); const [, force] = useState(0);
  const last = useRef(null);
  useEffect(() => {
    const cnt = () => { setN(Object.keys(drGet()).length); force(x => x + 1); };
    const up = () => setOn(true), dn = () => setOn(false);
    let tm; const rs = e => { setRt(e.detail); clearTimeout(tm); tm = setTimeout(() => setRt(null), 10000); };
    const fi = e => { if (drOk(e.target)) last.current = e.target; };
    cnt(); window.addEventListener("pam-drafts", cnt); window.addEventListener("online", up); window.addEventListener("offline", dn); window.addEventListener("pam-draft-restored", rs); document.addEventListener("focusin", fi);
    return () => { window.removeEventListener("pam-drafts", cnt); window.removeEventListener("online", up); window.removeEventListener("offline", dn); window.removeEventListener("pam-draft-restored", rs); document.removeEventListener("focusin", fi); clearTimeout(tm); };
  }, []);
  const say = t => { setCp(t); clearTimeout(say.t); say.t = setTimeout(() => setCp(""), 3500); };
  const ignore = () => { const el = drLive.get(rt.key); if (el && el.isConnected) drSet(el, ""); const o = drGet(); if (o[rt.key]) { o[rt.key] = { ...o[rt.key], s: 1 }; drStore(); } setRt(null); };
  const esc = s => String(s || "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const insert = d => { const el = last.current; if (!el || !el.isConnected) { say("👆 اضغط داخل الحقل الذي تريد الإدراج فيه، ثم افتح «مسوداتي» واضغط إدراج"); return; } const v = el.isContentEditable ? (d.ce ? d.v : esc(d.v).replace(/\n/g, "<br>")) : (d.ce ? (d.p || d.t) : d.v); drSet(el, v); setOpen(false); say("✅ أُدرج النص"); };
  const copy = async d => { const t = d.ce ? (d.p || d.t) : d.v; try { await navigator.clipboard.writeText(t); say("📋 نُسخ النص"); } catch { window.prompt("انسخ النص:", t); } };
  const L = Object.entries(drGet()).sort((a, b) => b[1].at - a[1].at);
  const box = { position: "fixed", zIndex: 690, fontFamily: "Cairo,Tahoma,sans-serif", direction: "rtl" };
  return (
    <div data-nodraft="1">
      {!on && <div style={{ ...box, top: 0, left: 0, right: 0, zIndex: 900, background: "#7c2d12", color: "#fff", textAlign: "center", padding: "6px 10px", fontSize: 13, fontWeight: 800 }}>📡 لا يوجد اتصال — استمر في الكتابة، كل ما تكتبه محفوظ على جهازك ويعود كما هو</div>}
      {rt && <div style={{ ...box, bottom: 70, left: "50%", transform: "translateX(-50%)", zIndex: 860, background: "#0f172a", color: "#fff", borderRadius: 16, padding: "10px 14px", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", maxWidth: "94vw", boxShadow: "0 18px 40px -20px rgba(0,0,0,.6)" }}><span style={{ fontWeight: 800, fontSize: 13 }}>↩️ أعدنا ما كتبته سابقاً في «{rt.lbl}» ({ptWhen(rt.at)})</span><button onClick={() => setRt(null)} style={{ border: "none", borderRadius: 10, padding: "4px 12px", fontWeight: 900, fontFamily: "inherit", cursor: "pointer", background: "#14b8a6", color: "#fff" }}>تمام</button><button onClick={ignore} style={{ border: "1px solid #475569", borderRadius: 10, padding: "4px 12px", fontWeight: 800, fontFamily: "inherit", cursor: "pointer", background: "transparent", color: "#e2e8f0" }}>ابدأ من جديد</button></div>}
      {n > 0 && !open && <button title="مسوداتي — كل ما كتبته محفوظ هنا" onClick={() => setOpen(true)} style={{ ...box, bottom: 14, left: 14, width: 44, height: 44, borderRadius: 14, border: "1px solid #e2e8f0", background: "#fff", boxShadow: "0 10px 24px -14px rgba(15,23,42,.6)", fontSize: 20, cursor: "pointer" }}>📝<span style={{ position: "absolute", top: -6, right: -6, background: "#0f766e", color: "#fff", borderRadius: 999, fontSize: 10.5, fontWeight: 900, padding: "1px 6px" }}>{maAr(n)}</span></button>}
      {open && <div style={{ ...box, bottom: 12, left: 12, width: "min(420px,94vw)", maxHeight: "70vh", overflow: "auto", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 20, boxShadow: "0 24px 50px -24px rgba(15,23,42,.6)", padding: 12, zIndex: 870 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}><b style={{ fontSize: 15 }}>📝 مسوداتي</b><span style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700 }}>آخر ما كتبته في الموقع (٣٠ يوماً)</span><button onClick={() => setOpen(false)} style={{ marginRight: "auto", border: "none", background: "#f1f5f9", borderRadius: 10, width: 30, height: 30, cursor: "pointer", fontWeight: 900 }}>✕</button></div>
        {cp && <div style={{ background: "#f0fdfa", color: "#0f766e", borderRadius: 10, padding: "6px 10px", fontSize: 12.5, fontWeight: 800, marginBottom: 8 }}>{cp}</div>}
        <div style={{ display: "grid", gap: 8 }}>{L.map(([k, d]) => <div key={k} style={{ border: "1px solid #eef2f6", borderRight: `4px solid ${d.s ? "#94a3b8" : "#d97706"}`, borderRadius: 14, padding: "8px 10px" }}>
          <div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>{d.pg}{d.lbl ? ` • ${d.lbl}` : ""} • {ptWhen(d.at)}{!d.s ? " • لم يُرسل" : ""}</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", margin: "4px 0", whiteSpace: "pre-wrap", maxHeight: 84, overflow: "hidden" }}>{d.t}</div>
          <div style={{ display: "flex", gap: 6 }}><button onClick={() => copy(d)} style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: 10, padding: "3px 10px", fontWeight: 800, fontFamily: "inherit", cursor: "pointer", fontSize: 12 }}>📋 نسخ</button><button onClick={() => insert(d)} style={{ border: "none", background: "#0f766e", color: "#fff", borderRadius: 10, padding: "3px 10px", fontWeight: 800, fontFamily: "inherit", cursor: "pointer", fontSize: 12 }}>⤵️ إدراج في الحقل</button></div>
        </div>)}</div>
      </div>}
      {cp && !open && <div style={{ ...box, bottom: 66, left: 14, background: "#0f172a", color: "#fff", borderRadius: 12, padding: "8px 12px", fontSize: 12.5, fontWeight: 800, maxWidth: "80vw" }}>{cp}</div>}
    </div>
  );
}


const PS2_COL = [["#0d9488", "#5eead4"], ["#2563eb", "#93c5fd"], ["#7c3aed", "#c4b5fd"], ["#db2777", "#f9a8d4"], ["#ea580c", "#fdba74"], ["#ca8a04", "#fde047"], ["#16a34a", "#86efac"], ["#0891b2", "#67e8f9"]];

function PamSide({ groups, pageById, page, navigate, onLogout, favs = [], isFav, onFav, onCustomize, cmdOff }) {
  const [mini, setMini] = useState(() => { try { return localStorage.getItem("pside-mini") === "1"; } catch { return false; } });
  const cur = groups.findIndex(g => g.ids.includes(page));
  const [open, setOpen] = useState(cur);
  const [q, setQ] = useState("");
  useEffect(() => { if (cur >= 0) setOpen(cur); }, [page]);
  const tgl = () => { const v = !mini; setMini(v); try { localStorage.setItem("pside-mini", v ? "1" : "0"); } catch {} };
  const ql = q.trim() ? groups.flatMap((g, gi) => g.ids.map(id => ({ id, gi, p: pageById[id] }))).filter(x => x.p && (cvNorm(x.p.label).includes(cvNorm(q)))).filter((x, i, A) => A.findIndex(y => y.id === x.id) === i) : null;
  const col = gi => { const g = groups[gi]; const c = g.color || PS2_COL[gi % PS2_COL.length][0]; const c2 = PS2_COL[gi % PS2_COL.length][1]; return { "--a": c, "--b": c2, "--d": hubShade(c, -0.35) }; };
  const tool = (id, gi, k) => { const p = pageById[id]; if (!p) return null; const [mc, mc2] = hubMc(id); return <button key={id} className={`pside-tl ${page === id ? "on" : ""}`} style={{ "--a": mc, "--b": mc2, animationDelay: `${Math.min(k, 14) * 22}ms` }} onClick={() => navigate(id)} title={p.label}><span className="e">{p.icon}</span><span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.label}</span>{onFav && <span role="button" tabIndex={0} className={"pside-star" + (isFav && isFav(id) ? " on" : "")} title={isFav && isFav(id) ? "إزالة من المفضلة" : "إضافة إلى المفضلة"} onClick={e => { e.stopPropagation(); onFav(id); }} onKeyDown={e => { if (e.key === "Enter") { e.stopPropagation(); onFav(id); } }}>{isFav && isFav(id) ? "★" : "☆"}</span>}</button>; };
  return <aside className={`pside ${mini ? "mini" : ""}`} dir="rtl" aria-label="أقسام الموقع"><style>{`@keyframes psEe{0%{background-position:0% 50%}100%{background-position:200% 50%}}@keyframes psEeG{0%,100%{box-shadow:0 0 0 0 rgba(201,162,39,.55)}50%{box-shadow:0 0 0 6px rgba(201,162,39,0)}}.pside-ee{position:relative;overflow:hidden;background:linear-gradient(110deg,rgba(201,162,39,.22),rgba(253,230,138,.38),rgba(201,162,39,.22));background-size:200% 100%;animation:psEe 4s linear infinite,psEeG 2.4s infinite;border:1.5px solid rgba(201,162,39,.7)!important}.pside-ee .ee-new{background:#c9a227;color:#0b2545;border-radius:999px;padding:0 7px;font-weight:900}`}</style>
    <div className="pside-h"><div className="lg"><img src={SCHOOL_LOGO} alt="" /></div><b>إدارة المدرسة</b><small>{SP.name}</small></div>
    <label className="pside-q"><span>🔎</span><input value={q} onChange={e => setQ(e.target.value)} placeholder="ابحث عن أداة…" /></label>
    <div className="pside-b">
      <button className={`pside-it ${page === "home" ? "on" : ""}`} onClick={() => navigate("home")} title="لوحة القيادة"><span className="pside-eg" style={{ "--a": "#d97706", "--b": "#fde68a", "--d": "#92400e" }}><i>🏠</i></span><b>لوحة القيادة</b></button>
      {!cmdOff && <button className={`pside-it pside-cmd ${page === "command" ? "on" : ""}`} onClick={() => navigate("command")} title="مركز القيادة والإنذار المبكر"><span className="pside-eg" style={{ "--a": "#c9a227", "--b": "#fde68a", "--d": "#0b2545" }}><i>🧭</i></span><b>مركز القيادة والإنذار المبكر</b><small className="pside-new">جديد</small></button>}
      {favs.length === 0 && !mini && !q.trim() && onFav && <div className="pside-fav" style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.7, color: "rgba(255,255,255,.85)", padding: "8px 10px" }}><div className="pside-fav-h">⭐ المفضلة</div>افتح أي مجلد واضغط ☆ بجانب الصفحة لتظهر هنا مباشرة.</div>}
      {favs.length > 0 && !mini && !q.trim() && <div className="pside-fav"><div className="pside-fav-h">⭐ المفضلة</div>{favs.map(f => <button key={f.id} className={`pside-tl ${page === f.id ? "on" : ""}`} style={{ "--a": f.c, "--b": "#fde68a" }} onClick={() => navigate(f.id)} title={f.label}><span className="e">{f.ic}</span><span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.label}</span></button>)}</div>}
      {ql ? <div className="pside-sub" style={{ marginInlineStart: 6 }}>{ql.length ? ql.map((x, k) => tool(x.id, x.gi, k)) : <div style={{ fontSize: 13, opacity: .75, padding: 8 }}>لا نتائج</div>}</div>
        : groups.map((g, gi) => { if (g.feat) return g.ids.includes("eesup") && pageById.eesup ? <button key={gi} className={`pside-it pside-ee ${page === "eesup" ? "on" : ""}`} onClick={() => navigate("eesup")} title="الإشراف التربوي — جاهزية التقويم الخارجي"><span className="pside-eg" style={{ "--a": "#c9a227", "--b": "#fde68a", "--d": "#7a5c12" }}><i>🎓</i></span><b>الإشراف التربوي</b><small className="ee-new">جاهزية التقويم</small></button> : null; const on = open === gi; const has = g.ids.includes(page); return <div key={gi}>
          <button className={`pside-it ${on ? "open" : ""}`} style={has && !on ? { boxShadow: "inset 0 0 0 1.5px rgba(253,230,138,.6)" } : null} onClick={() => { if (mini) { setMini(false); try { localStorage.setItem("pside-mini", "0"); } catch {} setOpen(gi); return; } setOpen(on ? -1 : gi); }} aria-expanded={on} title={g.title}>
            <span className="pside-eg" style={col(gi)}><i>{g.icon}</i></span><b>{g.title}</b><small>{maAr(g.ids.filter(id => pageById[id]).length)}</small><span className="cv">‹</span></button>
          {on && !mini && <div className="pside-sub">{g.ids.map((id, k) => tool(id, gi, k))}</div>}
        </div>; })}
    </div>
    <div className="pside-f">{onCustomize && <button onClick={onCustomize} title="تخصيص القائمة: إخفاء وإظهار الأدوات">✏️<span className="lbl"> تخصيص</span></button>}<button onClick={tgl} title={mini ? "توسيع القائمة" : "تصغير القائمة"}>{mini ? "⟨⟨" : "⟩⟩"}<span className="lbl">{mini ? "" : " تصغير"}</span></button>{onLogout && <button onClick={onLogout} title="تسجيل الخروج">🚪<span className="lbl"> خروج</span></button>}</div>
  </aside>;
}


function ParentInbox({ by = "الإدارة" }) {
  const [tab, setTab] = useState("exc");
  const [d, setD] = useState(null);
  const [rep, setRep] = useState({});
  const [img, setImg] = useState(null);
  const load = async () => {
    const [ex, nt, cm, ann] = await Promise.all([maGet(PT_EXC), maGet(PT_NOTES), maGet(PT_COMM), annLoadAll().then(a => Object.fromEntries(a.filter(x => x && x.id != null).map(x => [String(x.id), x])))]);
    const titles = {}; ptVals(ann).forEach(a => { if (a.id) titles[a.id] = a.title; });
    const comms = []; Object.entries(ptObj(cm)).forEach(([aid, o]) => ptVals(o).forEach(c => comms.push({ ...c, aid, atitle: titles[aid] || "إعلان" })));
    const E = ptVals(ex), N = ptVals(nt); const six = ptObj(await maGet(SIDX));
    const ord = k => (a, b) => (ptPend(b, k) - ptPend(a, k)) || ((b.pAt || b.at) - (a.pAt || a.at));
    setD({ exc: E.sort(ord("exc")), notes: N.sort(ord("note")), comms: comms.sort((a, b) => b.at - a.at), six });
    // مزامنة فهرس «بانتظار الرد» مع الحالة الفعلية (يشمل الأعذار القديمة قبل التحديث)
    ptIdxSync();
  };
  useEffect(() => { load(); }, []);
  const upd = async (path, patch, key, id) => {
    const cur = d[key].find(x => x.id === id); const now = Date.now(); const v = { ...cur, ...patch, ...(key !== "comms" ? { sAt: now } : {}) }; delete v.aid; delete v.atitle;
    if (key !== "comms" && patch.reply) { const mid = "m" + now.toString(36); v.msgs = { ...ptObj(cur.msgs), [mid]: { who: "s", by: patch.replyBy || by, t: patch.reply, at: now } }; }
    const ok = await maPut(path, v); if (!ok) { alert("⚠️ تعذّر الحفظ"); return; }
    if (key === "exc") ptIdxSet("exc", v); if (key === "notes") ptIdxSet("note", v);
    setD(p => ({ ...p, [key]: p[key].map(x => x.id === id ? { ...x, ...v } : x) })); setRep(r => ({ ...r, [id]: "" }));
  };
  const del = async (path, key, id) => { if (!window.confirm("حذف نهائياً؟")) return; try { await fetch(`${FIREBASE_URL}/school/${path}.json`, { method: "DELETE" }); } catch {} setD(p => ({ ...p, [key]: p[key].filter(x => x.id !== id) })); };
  if (!d) return <div className="p-10 text-center font-bold text-gray-400">جاري التحميل…</div>;
  const nNew = d.exc.filter(x => ptPend(x, "exc")).length, nN = d.notes.filter(x => ptPend(x, "note")).length;
  const updL = key => nx => setD(p => ({ ...p, [key]: p[key].map(y => y.id === nx.id ? { ...y, ...nx } : y) }));
  const who = x => <span style={{ fontSize: 12.5, fontWeight: 800, color: "#2563eb" }}>👦 {x.sname} • {x.ck ? maClassName(x.ck) : ""}</span>;
  const repBox = (id, onSend, label = "رد") => <div className="flex gap-2 mt-2"><input className="ma-inp" value={rep[id] || ""} onChange={e => setRep({ ...rep, [id]: e.target.value })} placeholder="✍️ اكتب الرد…" /><button className="ma-btn pri" disabled={!(rep[id] || "").trim()} onClick={onSend}>{label}</button></div>;
  return (
    <div className="ma pt" dir="rtl">
      <style>{MA_CSS + PT_CSS + GD_CSS}</style>
      <div className="ma-tabs mb-3">{[["exc", `📝 الأعذار (${maAr(nNew)} بانتظار الرد)`], ["notes", `💬 الملاحظات (${maAr(nN)} بانتظار الرد)`], ["comms", `📣 تعليقات الإعلانات (${maAr(d.comms.length)})`]].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}<button className="ma-tab" onClick={load}>🔄 تحديث</button>{tab === "exc" && d.exc.length > 0 && <button className="ma-tab" style={{ color: "#b91c1c" }} onClick={async () => { if (!window.confirm(`مسح جميع الأعذار (${d.exc.length})؟`) || !window.confirm("تأكيد أخير: لا يمكن التراجع")) return; try { await fetch(`${FIREBASE_URL}/school/${PT_EXC}.json`, { method: "DELETE" }); } catch {} setD(p => ({ ...p, exc: [] })); }}>🗑 مسح جميع الأعذار</button>}</div>
      <div className="grid gap-3">
        {tab === "exc" && (d.exc.length ? d.exc.map(x => { const st = x.status || "new"; return (
          <div key={x.id} className="pt-item" style={{ borderRight: `4px solid ${st === "ok" ? "#16a34a" : st === "no" ? "#dc2626" : "#f59e0b"}` }}>
            <div className="flex items-center gap-2 flex-wrap">{who(x)}<b>📝 {x.type}</b><span style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>{maHijri(maDate(x.from))}{x.to !== x.from ? " — " + maHijri(maDate(x.to)) : ""}</span><span style={{ marginRight: "auto", fontSize: 11.5, color: "#94a3b8", fontWeight: 700 }}>{ptWhen(x.at)}</span></div>
            <div className="flex gap-2 flex-wrap mt-2">{ptPend(x, "exc") && <span className="pt-st" style={{ background: "#ef4444", color: "#fff" }}>بانتظار الرد</span>}{x.src === "day" && <span className="pt-st" style={{ background: "#eff6ff", color: "#1d4ed8" }}>رُفع من قائمة الغياب أمام اليوم</span>}{x.sid && (() => { const A = ptObj(ptObj(d.six[x.sid]).a); let n = 0, m = 0; let dd = maDate(x.from); for (let i = 0; i < 40; i++) { const k = maKey(dd); if (k > (x.to || x.from)) break; if (!maOff(k)) { n++; if (A[k]) m++; } dd.setDate(dd.getDate() + 1); } return n ? <span className="pt-st" style={{ background: m === n ? "#dcfce7" : m ? "#fef3c7" : "#f1f5f9", color: m === n ? "#15803d" : m ? "#92400e" : "#64748b" }}>{m === n ? "✓ مسجّل غائبًا في كشف الحضور" : m ? `مسجّل غائبًا ${maAr(m)} من ${maAr(n)} أيام` : "غير مسجّل غائبًا في الكشف"}</span> : null; })()}</div>
            {x.text && <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 6 }}>{x.text}</div>}
            {x.img && <img src={x.img} alt="" onClick={() => setImg(x.img)} style={{ height: 80, borderRadius: 10, marginTop: 8, cursor: "zoom-in", border: "1px solid #e2e8f0" }} />}
            <GdThread x={x} path={`${PT_EXC}/${x.id}`} who="s" by={by} k="exc" onUpd={updL("exc")} />
            <div className="flex gap-2 flex-wrap mt-2">
              <button className="ma-btn grn" onClick={() => { upd(`${PT_EXC}/${x.id}`, { status: "ok", by, reply: (rep[x.id] || "").trim() || x.reply || "تم قبول العذر", replyBy: by }, "exc", x.id); absxSyncExc({ ...x, status: "ok" }, by); ptExcPush(x, "ok", (rep[x.id] || "").trim() || x.reply); }}>✅ قبول</button>
              <button className="ma-btn" style={{ color: "#b91c1c" }} onClick={() => { upd(`${PT_EXC}/${x.id}`, { status: "no", by, reply: (rep[x.id] || "").trim() || x.reply || "لم يُقبل العذر", replyBy: by }, "exc", x.id); absxSyncExc({ ...x, status: "no" }, by); ptExcPush(x, "no", (rep[x.id] || "").trim() || x.reply); }}>❌ رفض</button>
              <input className="ma-inp" style={{ flex: "1 1 200px" }} value={rep[x.id] || ""} onChange={e => setRep({ ...rep, [x.id]: e.target.value })} placeholder="✍️ رد لولي الأمر (اختياري)…" />
              <button className="ma-btn" onClick={() => del(`${PT_EXC}/${x.id}`, "exc", x.id)}>🗑</button>
            </div>
          </div>); }) : <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد أعذار</div>)}
        {tab === "notes" && (d.notes.length ? d.notes.map(x => (
          <div key={x.id} className="pt-item" style={{ borderRight: `4px solid ${x.reply ? "#16a34a" : "#2563eb"}` }}>
            <div className="flex items-center gap-2 flex-wrap">{who(x)}<span style={{ marginRight: "auto", fontSize: 11.5, color: "#94a3b8", fontWeight: 700 }}>{ptWhen(x.at)}</span><button className="ma-btn" style={{ padding: "3px 10px" }} onClick={() => del(`${PT_NOTES}/${x.id}`, "notes", x.id)}>🗑</button></div>
            <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 6 }}>{x.text}</div>
            {ptPend(x, "note") && <span className="pt-st" style={{ background: "#ef4444", color: "#fff", marginTop: 6, display: "inline-block" }}>بانتظار الرد</span>}
            <GdThread x={x} path={`${PT_NOTES}/${x.id}`} who="s" by={by} k="note" onUpd={updL("notes")} />
          </div>)) : <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد ملاحظات</div>)}
        {tab === "comms" && (d.comms.length ? d.comms.map(x => (
          <div key={x.aid + x.id} className="pt-item">
            <div className="flex items-center gap-2 flex-wrap"><span style={{ fontSize: 12.5, fontWeight: 900, color: "#db2777" }}>📣 {x.atitle}</span>{who(x)}<span style={{ marginRight: "auto", fontSize: 11.5, color: "#94a3b8", fontWeight: 700 }}>{ptWhen(x.at)}</span><button className="ma-btn" style={{ padding: "3px 10px" }} onClick={() => del(`${PT_COMM}/${x.aid}/${x.id}`, "comms", x.id)}>🗑</button></div>
            <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 6 }}>{x.text}</div>
            {x.reply && <div style={{ fontSize: 13, fontWeight: 800, color: "#0f766e", marginTop: 6 }}>↩ {x.replyBy}: {x.reply}</div>}
            {repBox(x.id, () => upd(`${PT_COMM}/${x.aid}/${x.id}`, { reply: rep[x.id].trim(), replyBy: by }, "comms", x.id))}
          </div>)) : <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد تعليقات</div>)}
      </div>
      {img && <div onClick={() => setImg(null)} style={{ position: "fixed", inset: 0, zIndex: 600, background: "rgba(15,23,42,.8)", display: "grid", placeItems: "center", padding: 20 }}><img src={img} alt="" style={{ maxWidth: "100%", maxHeight: "90vh", borderRadius: 14 }} /></div>}
    </div>
  );
}

const ptExcPush = (x, st, reply) => { if (!x || !x.sid) return; pushSend({ to: { uids: ["s_" + x.sid] }, title: st === "ok" ? "✅ قُبل عذر الغياب" : "❌ لم يُقبل عذر الغياب", body: `${x.type || "عذر"} — ${maHijri(maDate(x.from))}${reply ? ` • ${reply}` : ""}${st === "ok" ? " • احتُسب الغياب بعذر" : ""}`, url: "/#parent", urlS: "/#parent", tag: "exc-" + x.id, by: "الإدارة" }); };


export { MorningLatePage, NafesAdminPage, NafesPublic, NbPinSet, NqEditor, NqImport, NqMathAudit, NqQuiz, NqQuizBody, NqResult, NqResults, NqStuList, NqTeacherView, NqTrack, ObsEval, ObsInd, OpsRoom, PamGuard, PamSide, ParentInbox };
