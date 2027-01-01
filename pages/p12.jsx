// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { AL_CSS, AbsLateReportPage, ClassTable, DB, EVAL_CATEGORIES, EVAL_LEVELS, ExwBanner, FIREBASE_URL, IN_CSS, ImageLightbox, InPer, InsightsPage, LEVELS, LOGO_URL, LV_DEF, LV_NODE, LV_TERMS, LvReport, MA_ATT, MA_CSS, MA_LATE, MA_LV, MA_META, MA_ROSTER, ML_CSS, MOE_LOGO, MorningAttendancePage, NoticeBanner, PRELOADED_CLASS, PT_CSS, PeriodPicker, PushBell, RichEditor, SCHOOL_LOGO, SC_DIMS, SC_NK, SC_SUBJECTS, SDX_SCHOOL, SD_COL, SD_CR, SD_NODE, SD_PC, SECTIONS, SP, SPX_CSS, SPX_LB, SPX_SEC, SPX_WD, STLOG, SUBJECTS, SURVEY_TARGETS, SdxCount, TR_CSS, absxSyncExc, asmHij, asmK, bnCat, cvNorm, cx, dcCat, dcLbl, excDupCheck, fbRange, gregorianToHijri, hdSvgBars, inHdr, inOpen, inPeriod, inSig, lgIso, licNormId, loadXLSX, maAr, maArr, maClassName, maClasses, maDate, maDay, maGet, maGreg, maHijri, maKey, maNormDay, maOff, maPut, maWorkDay, mlFmtT, pnxPer, printWindow, ptEsc, ptObj, ptVals, ptWhen, pushSend, rosNewIn, sdDate, sdPL, sdRange, sdxDate, sdxDur, sdxGreg, sdxHij, sdxKey, sdxShort, spxCN, spxCkSort, spxCompute, spxDoc, spxE, spxEvLv, spxHB, spxHM, spxLoad, spxMsg, spxPage, spxRange, spxRangeTxt, spxSh, spxStudentHTML, spxW, spxWdBars, sttCk, stuHash, trPrintCss, trUseRoster, trUseSaver, waUrl, wkStart } from "../App.jsx";

const SD_EMO = ["⭐", "👍", "👏", "✅", "🎯", "💡", "📌", "⚠️", "❗", "😊", "😐", "😟"];

const sdHasNotes = v => v && (v.n || SD_CR.some(c => v[c.k + "n"]));

const sdPeriod = (kind, from, to) => { const t = new Date(); const k = maKey(t); if (kind === "day") return [k, k]; if (kind === "week") { const s = new Date(t); s.setDate(t.getDate() - t.getDay()); return [maKey(s), k]; } if (kind === "month") { const s = new Date(t); s.setDate(t.getDate() - 29); return [maKey(s), k]; } if (kind === "year") { const y = t.getMonth() >= 7 ? t.getFullYear() : t.getFullYear() - 1; return [`${y}-08-01`, k]; } return [from || k, to || k]; };

const SD_CSS = `
.sc-badge{display:inline-block;padding:3px 10px;border-radius:999px;font-weight:900;font-size:11.5px;white-space:nowrap}
.sd-card{border:1px solid #e9edf3;border-radius:22px;background:#fff;overflow:hidden;box-shadow:0 12px 26px -24px rgba(15,23,42,.45)}
.sd-card.nt{border-color:#fcd34d}
.sd-top{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid #f1f5f9;flex-wrap:wrap}
.sd-av{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;font-weight:900;color:#fff;background:linear-gradient(135deg,#14b8a6,#0f766e);flex:none}
.sd-dims{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding:12px}
.sd-dim{border-radius:16px;padding:10px;background:var(--soft);border:1px solid color-mix(in srgb,var(--ac) 20%,transparent);position:relative;display:flex;flex-direction:column;gap:8px;min-width:0}
.sd-dim::before{content:"";position:absolute;top:0;right:14px;left:14px;height:3px;border-radius:0 0 4px 4px;background:linear-gradient(90deg,var(--ac),var(--ac2))}
.sd-dt{font-weight:900;font-size:12.5px;color:var(--ac);display:flex;align-items:center;gap:6px}
.sd-ch{display:flex;gap:4px;flex-wrap:wrap}
.sd-b{display:inline-flex;align-items:center;gap:4px;border:1.5px solid #fff;background:#fff;border-radius:11px;padding:5px 8px;font-family:inherit;font-weight:800;font-size:11.5px;cursor:pointer;color:#475569;white-space:nowrap;box-shadow:0 1px 2px rgba(15,23,42,.06);transition:transform .1s}
.sd-b:active{transform:scale(.95)}
.sd-b.on{color:#fff;box-shadow:0 8px 14px -8px var(--c)}
.sd-nt{width:100%;min-width:0;border:1.5px solid transparent;border-radius:11px;padding:6px 9px;font-family:inherit;font-size:12.5px;font-weight:800;background:rgba(255,255,255,.75);outline:none}
.sd-nt:focus{background:#fff;border-color:var(--ac)}
.sd-nt.has{background:#fff;border-color:color-mix(in srgb,var(--ac) 35%,transparent)}
.sd-tb{display:flex;gap:3px;flex-wrap:wrap;align-items:center;background:#fff;border-radius:10px;padding:4px;border:1px solid #eef2f6}
.sd-tb button{border:none;background:none;cursor:pointer;font-size:15px;padding:2px 3px;border-radius:6px}
.sd-tb button:hover{background:#f1f5f9}
.sd-tb i{display:inline-block;width:16px;height:16px;border-radius:50%;cursor:pointer;border:2px solid #fff;box-shadow:0 0 0 1px #cbd5e1}
.sd-tb i.on{box-shadow:0 0 0 2px #0f172a}
@media (max-width:1100px){.sd-dims{grid-template-columns:1fr 1fr}}
@media (max-width:600px){.sd-dims{grid-template-columns:1fr;padding:10px}}
`;

function StudentDailyPage({ by = "الإدارة", legacy = null }) {
  const [tab, setTab] = useState("rec");
  const [counts, setCounts] = useState([6, 4, 4]); const [rosters, setRosters] = useState({});
  const [ck, setCk] = useState(""); const [dateK, setDateK] = useState(maKey(new Date())); const [subject, setSubject] = useState("");
  const [dayRecs, setDayRecs] = useState({}); const [draft, setDraft] = useState({}); const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  const [rp, setRp] = useState({ ck: "", kind: "week", from: "", to: "", q: "", nh: "", data: null });
  const [pcs, setPcs] = useState(null); const [rep, setRep] = useState({});
  const [fx, setFx] = useState(""); const [np, setNp] = useState(null); const [pm, setPm] = useState("day");
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  const classes = maClasses(counts);
  const studentsOf = k => maArr(rosters[k] && rosters[k].students).filter(x => x && x.id && x.name);
  const byKey = String(by).replace(/[.#$/\[\]\s]/g, "").slice(0, 30) || "x";
  const sIdx = SC_SUBJECTS.indexOf(subject);
  const tkey = sIdx >= 0 ? `${sIdx}_${byKey}` : "";
  const dk = pm === "week" ? wkStart(dateK) + "_W" : dateK;
  useEffect(() => { (async () => { const [meta, ros] = await Promise.all([maGet(MA_META), maGet(MA_ROSTER)]); if (meta && Array.isArray(meta.counts)) setCounts(meta.counts.map(n => +n || 0)); setRosters(ros && typeof ros === "object" ? ros : {}); })(); }, []);
  useEffect(() => { if (!ck) return; (async () => { const d = await maGet(`${SD_NODE}/${ck}/${dk}`); setDayRecs(d && typeof d === "object" ? d : {}); })(); }, [ck, dk]);
  useEffect(() => { const r = dayRecs[tkey]; setDraft(r && r.items ? JSON.parse(JSON.stringify(r.items)) : {}); setDirty(false); }, [dayRecs, tkey]);
  useEffect(() => { if (tab === "pc") (async () => { const d = await maGet(SD_PC); setPcs(ptVals(d).sort((a, b) => b.at - a.at)); })(); }, [tab]);
  const setV = (sid, k, i) => { setDraft(p => { const c = { ...(p[sid] || {}) }; if (c[k] === i) delete c[k]; else c[k] = i; return { ...p, [sid]: c }; }); setDirty(true); };
  const setN = (sid, n, key = "n") => { setDraft(p => ({ ...p, [sid]: { ...(p[sid] || {}), [key]: n } })); setDirty(true); };
  const allBest = () => { const o = { ...draft }; studentsOf(ck).forEach(s => { o[s.id] = { p: 0, h: 0, t: 0, b: 0, ...(o[s.id] || {}) }; }); setDraft(o); setDirty(true); };
  const save = async () => {
    if (!tkey) { alert("اختر المادة"); return; }
    const items = {}; studentsOf(ck).forEach(s => { const v = draft[s.id]; if (v) { const o = {}; ["p", "h", "t", "b"].forEach(k => { if (v[k] != null) o[k] = v[k]; const t = String(v[k + "n"] || "").trim(); if (t) { o[k + "n"] = t.slice(0, 200); if (v[k + "c"]) o[k + "c"] = +v[k + "c"]; } }); const n = String(v.n || "").trim(); if (n) o.n = n.slice(0, 300); if (Object.keys(o).length) items[s.id] = o; } });
    setBusy(true); const rec = { by, subject, at: Date.now(), items, pm }; const ok = await maPut(`${SD_NODE}/${ck}/${dk}/${tkey}`, rec); setBusy(false);
    if (!ok) { alert("⚠️ تعذّر الحفظ"); return; }
    setDayRecs(p => ({ ...p, [tkey]: rec })); setDirty(false); toast(`✅ حُفظت متابعة ${maClassName(ck)} — ${subject}`);
  };
  // ── الأرشيف
  useEffect(() => { const n = licNormId(rp.q); if (n.length === 10) stuHash(n).then(h => setRp(p => ({ ...p, nh: h }))); else if (rp.nh) setRp(p => ({ ...p, nh: "" })); }, [rp.q]);
  const runRep = async () => {
    const [f, t] = sdPeriod(rp.kind, rp.from, rp.to); const cks = rp.ck ? [rp.ck] : classes.map(c => c.ck).filter(k => studentsOf(k).length);
    setRp(p => ({ ...p, data: null, loading: true }));
    const rows = [];
    for (const k of cks) { const d = await sdRange(k, f, t); Object.entries(d || {}).forEach(([dk, recs]) => Object.values(recs || {}).forEach(r => { if (r && r.items) Object.entries(r.items).forEach(([sid, v]) => rows.push({ ck: k, dk, sid, subject: r.subject, by: r.by, ...v })); })); }
    setRp(p => ({ ...p, data: rows, f, t, loading: false }));
  };
  useEffect(() => { if (tab === "arc") runRep(); }, [tab, rp.kind, rp.ck]);
  const stuName = (k, sid) => (studentsOf(k).find(x => x.id === sid) || {}).name || "—";
  const stuNh = (k, sid) => (studentsOf(k).find(x => x.id === sid) || {}).nh || "";
  const rowsF = (rp.data || []).filter(r => { const t = rp.q.trim(); if (!t) return true; if (licNormId(t).length === 10) return rp.nh && stuNh(r.ck, r.sid) === rp.nh; return stuName(r.ck, r.sid).startsWith(t) || stuName(r.ck, r.sid).includes(t); });
  const agg = (() => { const o = {}; rowsF.forEach(r => { const key = r.ck + "|" + r.sid; const x = o[key] = o[key] || { ck: r.ck, sid: r.sid, name: stuName(r.ck, r.sid), n: 0, c: { p: [0, 0, 0], h: [0, 0, 0], t: [0, 0], b: [0, 0, 0] }, notes: [] }; x.n++; SD_CR.forEach(c => { if (r[c.k] != null && x.c[c.k][r[c.k]] != null) x.c[c.k][r[c.k]]++; }); if (sdHasNotes(r)) x.notes.push({ dk: r.dk, subject: r.subject, by: r.by, n: r.n || "", r }); }); return Object.values(o).map(x => { const hw = x.c.h[0] + x.c.h[1] + x.c.h[2]; const bad = x.c.h[2] + x.c.b[2] + x.c.p[2] + x.c.t[1]; return { ...x, hwPct: hw ? Math.round(x.c.h[0] / hw * 100) : null, bad }; }).sort((a, b) => b.bad - a.bad || a.name.localeCompare(b.name, "ar")); })();
  const pb = (k, i) => { const c = SD_CR.find(x => x.k === k); const l = c && c.lv[i]; return l ? `<span class="b" style="background:${l[2]};color:${l[1]}">${l[3]} ${l[0]}</span>` : "—"; };
  const pcss = `@page{size:A4;margin:9mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Cairo,Tahoma,sans-serif;color:#0f172a}.pg{page-break-after:always;border:2px solid #0d9488;border-radius:16px;padding:14px 16px;position:relative}.pg:last-child{page-break-after:auto}.pg::before{content:"";position:absolute;inset:0 0 auto 0;height:6px;border-radius:14px 14px 0 0;background:linear-gradient(90deg,#0f766e,#14b8a6,#d4a017)}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-size:12px;line-height:1.85;padding:8px 0 10px;border-bottom:2px solid #ccfbf1}.hd .l{text-align:left}.lg{width:64px;height:64px}.tt{text-align:center;margin:10px 0}.tt span{display:inline-block;background:linear-gradient(135deg,#0f766e,#115e59);color:#fff;font-weight:900;font-size:16px;padding:8px 24px;border-radius:999px}
table{width:100%;border-collapse:collapse;font-size:11px}th{background:#0f766e;color:#fff;padding:6px;font-weight:900}td{border-bottom:1px solid #e2e8f0;padding:5px;text-align:center}tr:nth-child(even) td{background:#f8fafc}.nm{text-align:right;font-weight:800}.b{display:inline-block;padding:2px 8px;border-radius:999px;font-weight:900;font-size:10px}
.sg{display:flex;justify-content:space-around;margin-top:20px;font-weight:800;font-size:12.5px;text-align:center}.sg span{display:block;margin-top:14px;color:#94a3b8}.sg .pn{display:block;margin-top:4px;color:#0f766e}`;
  const hdr = (title, sub) => `<div class="hd"><div><b>المملكة العربية السعودية</b><br>وزارة التعليم<br>${SP.region}<br><b>${SP.name}</b></div><div><img src="${SCHOOL_LOGO}" class="lg"></div><div class="l">${sub}</div></div><div class="tt"><span>${title}</span></div>`;
  const sig = `<div class="sg"><div>المعلم / المسجّل<br><b class="pn">${ptEsc(by)}</b><span>............</span></div><div>الموجه الطلابي<br><span>............</span></div><div>مدير المدرسة<br><b class="pn">${SP.principalShort}</b><span>............</span></div></div>`;
  const openP = (b, t) => printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${t}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet"><style>${pcss}</style></head><body>${b}<script>setTimeout(()=>print(),800)</script></body></html>`);
  const printDay = () => { const st = studentsOf(ck); openP(`<section class="pg">${hdr("المتابعة اليومية للطلاب", `${maClassName(ck)} • ${ptEsc(subject)}<br>${pm === "week" ? sdPL(dk) : maDay(maDate(dateK)) + " " + maHijri(maDate(dateK)) + "<br>" + maGreg(maDate(dateK))}`)}<table><thead><tr><th>م</th><th>اسم الطالب</th>${SD_CR.map(c => `<th>${c.ic} ${c.t}</th>`).join("")}<th>ملاحظة</th></tr></thead><tbody>${st.map((s, i) => { const v = draft[s.id] || {}; return `<tr><td>${maAr(i + 1)}</td><td class="nm">${ptEsc(s.name)}</td>${SD_CR.map(c => `<td>${pb(c.k, v[c.k])}</td>`).join("")}<td style="text-align:right;font-size:10px">${[...SD_CR.filter(c => v[c.k + "n"]).map(c => `<span style="color:${SD_COL[+v[c.k + "c"] || 0]}">${c.ic} ${ptEsc(v[c.k + "n"])}</span>`), v.n ? "📝 " + ptEsc(v.n) : ""].filter(Boolean).join("<br>")}</td></tr>`; }).join("")}</tbody></table>${sig}</section>`, "المتابعة اليومية"); };
  const printArc = () => { const kl = { day: "اليوم", week: "الأسبوع", month: "آخر ٣٠ يوماً", year: "العام الدراسي", custom: "فترة مخصصة" }[rp.kind];
    const one = agg.length === 1 ? agg[0] : null;
    openP(`<section class="pg">${hdr(one ? "تقرير المتابعة اليومية للطالب" : "تقرير المتابعة اليومية", `${one ? ptEsc(one.name) + " • " + maClassName(one.ck) : rp.ck ? maClassName(rp.ck) : "جميع الفصول"}<br>${kl}: من ${maHijri(maDate(rp.f))}<br>إلى ${maHijri(maDate(rp.t))}`)}
      <table><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>مرات المتابعة</th><th>🙋 مشاركة ممتازة/جيدة/ضعيفة</th><th>📚 الواجب منجز</th><th>🎒 أدوات ناقصة</th><th>🤝 يحتاج متابعة</th></tr></thead><tbody>${agg.map((x, i) => `<tr><td>${maAr(i + 1)}</td><td class="nm">${ptEsc(x.name)}</td><td>${maClassName(x.ck)}</td><td>${maAr(x.n)}</td><td>${maAr(x.c.p[0])} / ${maAr(x.c.p[1])} / <b style="color:#c2410c">${maAr(x.c.p[2])}</b></td><td>${x.hwPct == null ? "—" : maAr(x.hwPct) + "٪"}</td><td style="color:#c2410c;font-weight:900">${maAr(x.c.t[1])}</td><td style="color:#b91c1c;font-weight:900">${maAr(x.c.b[2])}</td></tr>`).join("") || `<tr><td colspan="8">لا توجد بيانات</td></tr>`}</tbody></table>
      ${one && one.notes.length ? `<h3 style="font-size:13px;color:#0f766e">📝 ملاحظات المعلمين</h3><table><thead><tr><th>التاريخ</th><th>المادة</th><th>الملاحظة</th></tr></thead><tbody>${one.notes.map(n => `<tr><td>${maHijri(sdDate(n.dk))}</td><td>${ptEsc(n.subject)}</td><td class="nm">${[...SD_CR.filter(c => n.r[c.k + "n"]).map(c => c.ic + " " + ptEsc(n.r[c.k + "n"])), n.n ? "📝 " + ptEsc(n.n) : ""].filter(Boolean).join(" • ")}</td></tr>`).join("")}</tbody></table>` : ""}${sig}</section>`, "تقرير المتابعة"); };
  // ── طباعة الملاحظات (فردي / مجمّع)
  const noteCard = (name, ck2, entries, solo) => `<div class="nc${solo ? " solo" : ""}"><div class="nch"><div class="nav">${ptEsc((name || "؟")[0])}</div><div><b>${ptEsc(name)}</b><small>${maClassName(ck2)}</small></div><span class="ncn">${maAr(entries.length)} ${entries.length > 2 && entries.length < 11 ? "ملاحظات" : "ملاحظة"}</span></div>${entries.map(e => `<div class="ne"><div class="ned">📅 ${sdPL(e.dk)} • 📚 ${ptEsc(e.subject || "")}${e.by ? " • 👤 " + ptEsc(e.by) : ""}</div><div class="neg">${SD_CR.map(c => { const lv = e.r[c.k] != null ? c.lv[e.r[c.k]] : null; const t = e.r[c.k + "n"]; if (!lv && !t) return ""; return `<div class="nb" style="--ac:${c.ac};--soft:${c.soft}"><div class="nbt">${c.ic} ${c.t}${lv ? `<span style="background:${lv[2]};color:${lv[1]}">${lv[3]} ${lv[0]}</span>` : ""}</div>${t ? `<div class="nbx" style="color:${SD_COL[+e.r[c.k + "c"] || 0]}">${ptEsc(t)}</div>` : ""}</div>`; }).join("")}</div>${e.r.n ? `<div class="nge">📝 ${ptEsc(e.r.n)}</div>` : ""}</div>`).join("")}${solo ? `<div class="sg"><div>المعلم<br><b class="pn">${ptEsc(entries[0]?.by || by)}</b><span>............</span></div><div>ولي أمر الطالب (اطّلعت)<br><span>............</span></div><div>مدير المدرسة<br><b class="pn">${SP.principalShort}</b><span>............</span></div></div>` : ""}</div>`;
  const ncss = `.nc{border:1.5px solid #e2e8f0;border-radius:16px;overflow:hidden;margin-bottom:10px;page-break-inside:avoid}.nch{display:flex;align-items:center;gap:10px;padding:8px 12px;background:linear-gradient(90deg,#f0fdfa,#fff);border-bottom:1px solid #e2e8f0}.nch b{display:block;font-size:14px}.nch small{font-size:11px;color:#0f766e;font-weight:800}.nav{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#14b8a6,#0f766e);color:#fff;display:grid;place-items:center;font-weight:900}.ncn{margin-right:auto;background:#fef3c7;color:#92400e;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900}.ne{padding:8px 12px;border-bottom:1px dashed #e2e8f0}.ne:last-child{border-bottom:0}.ned{font-size:10.5px;font-weight:800;color:#64748b;margin-bottom:6px}.neg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.nb{border-radius:10px;padding:6px 8px;background:var(--soft);border-top:3px solid var(--ac)}.nbt{font-size:10.5px;font-weight:900;color:var(--ac);display:flex;flex-wrap:wrap;gap:4px;align-items:center}.nbt span{border-radius:999px;padding:1px 7px;font-size:9.5px}.nbx{font-size:11.5px;font-weight:800;margin-top:4px;line-height:1.6}.nge{margin-top:6px;font-size:11.5px;font-weight:800;background:#fffbeb;border-radius:8px;padding:5px 8px}.nc.solo{border:0}`;
  const printNotes = (list, mode, sub) => {
    if (!list.length) { alert("لا توجد ملاحظات للطباعة"); return; }
    const css0 = pcss + ncss;
    const body = mode === "solo" ? list.map(x => `<section class="pg">${hdr("ملاحظات المتابعة اليومية للطالب", sub)}${noteCard(x.name, x.ck, x.entries, true)}</section>`).join("") : `<section class="pg">${hdr("ملاحظات المتابعة اليومية", sub + `<br>عدد الطلاب: ${maAr(list.length)}`)}${list.map(x => noteCard(x.name, x.ck, x.entries, false)).join("")}${sig}</section>`;
    printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>ملاحظات الطلاب</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet"><style>${css0}</style></head><body>${body}<script>setTimeout(()=>print(),800)</script></body></html>`);
  };
  const openNpDay = () => { const L = studentsOf(ck).filter(s => sdHasNotes(draft[s.id])).map(s => ({ key: s.id, name: s.name, ck, entries: [{ dk, subject, by, r: draft[s.id] }] })); setNp({ list: L, sel: Object.fromEntries(L.map(x => [x.key, true])), mode: "group", sub: `${maClassName(ck)} • ${ptEsc(subject)}<br>${sdPL(dk)}` }); };
  const openNpArc = () => { const L = agg.filter(x => x.notes.length).map(x => ({ key: x.ck + x.sid, name: x.name, ck: x.ck, entries: x.notes })); setNp({ list: L, sel: Object.fromEntries(L.map(x => [x.key, true])), mode: "group", sub: `${rp.ck ? maClassName(rp.ck) : "جميع الفصول"}<br>من ${maHijri(maDate(rp.f))} إلى ${maHijri(maDate(rp.t))}` }); };
  const pcUpd = async (x, patch) => { const v = { ...x, ...patch }; const ok = await maPut(`${SD_PC}/${x.id}`, v); if (!ok) { alert("⚠️ تعذّر الحفظ"); return; } setPcs(p => p.map(y => y.id === x.id ? v : y)); setRep(r => ({ ...r, [x.id]: "" })); };
  const pcDel = async (x) => { if (!window.confirm("حذف ملاحظة ولي الأمر؟")) return; try { await fetch(`${FIREBASE_URL}/school/${SD_PC}/${x.id}.json`, { method: "DELETE" }); } catch {} setPcs(p => p.filter(y => y.id !== x.id)); };

  const st = ck ? studentsOf(ck) : [];
  const nPc = (pcs || []).filter(x => x.status !== "ok").length;
  return (
    <div className="ma px-3 md:px-6 py-4" dir="rtl">
      <style>{MA_CSS + (typeof PT_CSS !== "undefined" ? PT_CSS : "") + (typeof ML_CSS !== "undefined" ? ML_CSS : "") + SD_CSS}</style>
      <div className="grid gap-4" style={{ maxWidth: 1250, margin: "0 auto" }}>
        <div className="pt-hero" style={{ background: "linear-gradient(135deg,#134e4a,#0f766e 55%,#0d9488)" }}><div style={{ position: "relative", zIndex: 1 }} className="flex items-center justify-between gap-3 flex-wrap">
          <div><div style={{ fontSize: 13, fontWeight: 800, opacity: .85 }}>{SP.name}</div><div style={{ fontSize: 24, fontWeight: 900 }}>📒 المتابعة اليومية للطلاب</div><div style={{ fontSize: 13.5, fontWeight: 800 }}>{pm === "week" ? sdPL(dk) : `${maDay(maDate(dateK))} • ${maHijri(maDate(dateK))} • ${maGreg(maDate(dateK))}`}</div></div>
          <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>👤 {by}</div>
        </div></div>
        <div className="ma-tabs">{[["rec", "📝 الرصد اليومي"], ["arc", "🗂️ الأرشيف والتقارير"], ["pc", `💬 ملاحظات أولياء الأمور${nPc ? ` (${maAr(nPc)})` : ""}`], ...(legacy ? [["old", "📁 التقييم السابق"]] : [])].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

        {tab === "rec" && <>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
            {MA_LV.map((L, li) => counts[li] > 0 && <div key={li} className="ml-lv" style={{ "--c": L.c, "--soft": L.soft }}><div className="ml-lv-h">الصف {L.n}</div><div className="ml-tiles">{classes.filter(c => c.lv === li).map(c => <button key={c.ck} type="button" className={`ml-tile ${ck === c.ck ? "on" : ""}`} onClick={() => { if (dirty && !window.confirm("لديك تغييرات غير محفوظة، هل تريد تركها؟")) return; setCk(c.ck); }}><span className="n">{maAr(c.sec)}</span><b>{L.s} / {maAr(c.sec)}</b><small>👥 {maAr(studentsOf(c.ck).length)}</small></button>)}</div></div>)}
          </div>
          {ck && <div className="ma-card" style={{ overflow: "hidden" }}>
            <div className="flex items-center gap-2 flex-wrap" style={{ padding: "12px 14px", background: "linear-gradient(90deg,#f0fdfa,#fff)", borderBottom: "1px solid #ccfbf1" }}>
              <b style={{ fontSize: 18, flex: "1 1 180px" }}>{maClassName(ck)}</b>
              <select className="ma-inp" style={{ width: 210, fontWeight: 800, borderColor: subject ? undefined : "#f59e0b" }} value={subject} onChange={e => { if (dirty && !window.confirm("لديك تغييرات غير محفوظة")) return; setSubject(e.target.value); }}><option value="">📚 اختر المادة…</option>{SC_SUBJECTS.map((x, i) => <option key={x} value={x}>{x}{dayRecs[`${i}_${byKey}`] ? " ✓" : ""}</option>)}</select>
              <PeriodPicker pm={pm} setPm={v => { if (dirty && !window.confirm("لديك تغييرات غير محفوظة")) return; setPm(v); }} dateK={dateK} setDateK={v => { if (dirty && !window.confirm("لديك تغييرات غير محفوظة")) return; setDateK(v); }} allowTerm={false} ac="#0f766e" />
              {tkey && <button className="ma-btn" onClick={allBest}>⚡ الأفضل للجميع</button>}
              {tkey && <button className="ma-btn gold" onClick={printDay}>🖨 الكشف</button>}
              {tkey && <button className="ma-btn" style={{ borderColor: "#fcd34d", color: "#92400e" }} onClick={openNpDay}>📝 طباعة الملاحظات</button>}
            </div>
            {Object.keys(dayRecs).length > 0 && <div style={{ padding: "6px 14px", fontSize: 12, fontWeight: 800, color: "#0f766e", background: "#f0fdfa" }}>📌 مرصود {pm === "week" ? "هذا الأسبوع" : "اليوم"}: {Object.values(dayRecs).map(r => `${r.subject} (${r.by})`).join("، ")}</div>}
            {!tkey ? <div style={{ padding: 30, textAlign: "center", color: "#b45309", fontWeight: 900 }}>📚 اختر المادة لبدء المتابعة</div> : <div className="p-3 grid gap-2">
              {st.map((s, i) => { const v = draft[s.id] || {}; const has = sdHasNotes(v); return (
                <div key={s.id} className={`sd-card ${has ? "nt" : ""}`}>
                  <div className="sd-top"><div className="sd-av">{maAr(i + 1)}</div><b style={{ fontSize: 15, flex: "1 1 160px" }}>{s.name}</b>
                    <div className="flex gap-1 flex-wrap">{SD_CR.map(c => v[c.k] != null ? <span key={c.k} className="sc-badge" style={{ background: c.lv[v[c.k]][2], color: c.lv[v[c.k]][1] }}>{c.lv[v[c.k]][3]} {c.lv[v[c.k]][0]}</span> : null)}{has && <span className="sc-badge" style={{ background: "#fef3c7", color: "#92400e" }}>📝</span>}</div>
                    <input className="ma-inp" style={{ flex: "1 1 200px", height: 34, fontSize: 12.5 }} value={v.n || ""} onChange={e => setN(s.id, e.target.value)} placeholder="📝 ملاحظة عامة (اختياري)…" />
                  </div>
                  <div className="sd-dims">{SD_CR.map(c => { const fk = s.id + "|" + c.k; const nt = v[c.k + "n"] || ""; const col = SD_COL[+v[c.k + "c"] || 0]; return (
                    <div key={c.k} className="sd-dim" style={{ "--ac": c.ac, "--ac2": c.ac2, "--soft": c.soft }}>
                      <div className="sd-dt">{c.ic} {c.t}</div>
                      <div className="sd-ch">{c.lv.map(([l, cl, bg, fc], j) => <button key={l} type="button" className={`sd-b ${v[c.k] === j ? "on" : ""}`} onClick={() => setV(s.id, c.k, j)} style={v[c.k] === j ? { background: cl, borderColor: cl, "--c": cl } : { color: cl }}>{fc} {l}</button>)}</div>
                      <input className={`sd-nt ${nt ? "has" : ""}`} style={{ color: col }} value={nt} onFocus={() => setFx(fk)} onChange={e => setN(s.id, e.target.value, c.k + "n")} placeholder={`✍️ ملاحظة ${c.t}…`} />
                      {fx === fk && <div className="sd-tb" onMouseDown={e => e.preventDefault()}>{SD_EMO.map(em => <button key={em} type="button" onClick={() => setN(s.id, (nt ? nt + " " : "") + em, c.k + "n")}>{em}</button>)}<span style={{ width: 6 }} />{SD_COL.map((cc, ci) => <i key={cc} className={(+v[c.k + "c"] || 0) === ci ? "on" : ""} style={{ background: cc }} onClick={() => setN(s.id, ci, c.k + "c")} />)}</div>}
                    </div>); })}</div>
                </div>); })}
              {!st.length && <div style={{ padding: 24, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب — ارفع كشف الفصل من «سجل التأخر الصباحي ← الفصول»</div>}
            </div>}
            {tkey && st.length > 0 && <div style={{ position: "sticky", bottom: 0, padding: 12, background: "rgba(255,255,255,.96)", borderTop: "1px solid #ccfbf1", display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ flex: 1, fontSize: 12.5, fontWeight: 800, color: dirty ? "#b45309" : "#15803d" }}>{dirty ? "● تغييرات غير محفوظة" : dayRecs[tkey] ? `✅ محفوظ ${ptWhen(dayRecs[tkey].at)}` : ""}</span>
              <button className="ma-btn pri" style={{ padding: "12px 26px", fontSize: 15 }} disabled={busy} onClick={save}>{busy ? "⏳" : "💾 حفظ المتابعة"}</button>
            </div>}
          </div>}
        </>}

        {tab === "arc" && <div className="grid gap-3">
          <div className="ma-card p-3 flex gap-2 flex-wrap items-end">
            <div className="ma-tabs" style={{ padding: 4 }}>{[["day", "اليوم"], ["week", "الأسبوع"], ["month", "الشهر"], ["year", "العام"], ["custom", "فترة"]].map(([k, l]) => <button key={k} className={`ma-tab ${rp.kind === k ? "on" : ""}`} onClick={() => setRp({ ...rp, kind: k })}>{l}</button>)}</div>
            {rp.kind === "custom" && <><input type="date" className="ma-inp" style={{ width: 150 }} value={rp.from} onChange={e => setRp({ ...rp, from: e.target.value })} /><input type="date" className="ma-inp" style={{ width: 150 }} value={rp.to} onChange={e => setRp({ ...rp, to: e.target.value })} /><button className="ma-btn pri" onClick={runRep}>عرض</button></>}
            <select className="ma-inp" style={{ width: 170 }} value={rp.ck} onChange={e => setRp({ ...rp, ck: e.target.value })}><option value="">جميع الفصول</option>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select>
            <input className="ma-inp" style={{ flex: "1 1 200px" }} value={rp.q} onChange={e => setRp({ ...rp, q: e.target.value })} placeholder="🔍 الطالب: رقم الهوية أو الاسم" />
            <button className="ma-btn gold" disabled={!rp.data} onClick={printArc}>🖨 التقرير</button>
            <button className="ma-btn" style={{ borderColor: "#fcd34d", color: "#92400e" }} disabled={!rp.data} onClick={openNpArc}>📝 ملاحظات الفترة</button>
          </div>
          {!rp.data ? <div className="p-8 text-center font-bold text-gray-400">جاري التحميل…</div> : <div className="ma-card p-3" style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 760 }}><thead><tr style={{ background: "#0f766e", color: "#fff" }}>{["الطالب", "الفصل", "مرات المتابعة", "🙋 المشاركة", "📚 الواجب منجز", "🎒 أدوات ناقصة", "🤝 يحتاج متابعة", "📝 ملاحظات"].map(h => <th key={h} style={{ padding: 8, fontWeight: 900 }}>{h}</th>)}</tr></thead>
              <tbody>{agg.map(x => <tr key={x.ck + x.sid} style={{ borderBottom: "1px solid #f1f5f9", background: x.bad >= 3 ? "#fff7ed" : undefined }}><td style={{ padding: 8, fontWeight: 900 }}>{x.name}</td><td style={{ textAlign: "center" }}>{maClassName(x.ck)}</td><td style={{ textAlign: "center" }}>{maAr(x.n)}</td><td style={{ textAlign: "center", fontWeight: 800 }}><span style={{ color: "#15803d" }}>{maAr(x.c.p[0])}</span> / <span style={{ color: "#2563eb" }}>{maAr(x.c.p[1])}</span> / <span style={{ color: "#c2410c" }}>{maAr(x.c.p[2])}</span></td><td style={{ textAlign: "center", fontWeight: 900, color: x.hwPct != null && x.hwPct < 70 ? "#b91c1c" : "#15803d" }}>{x.hwPct == null ? "—" : maAr(x.hwPct) + "٪"}</td><td style={{ textAlign: "center", color: "#c2410c", fontWeight: 900 }}>{maAr(x.c.t[1])}</td><td style={{ textAlign: "center", color: "#b91c1c", fontWeight: 900 }}>{maAr(x.c.b[2])}</td><td style={{ fontSize: 12, color: "#475569" }}>{x.notes.length ? <span className="sc-badge" style={{ background: "#fef3c7", color: "#92400e" }}>📝 {maAr(x.notes.length)}</span> : ""}</td></tr>)}</tbody></table>
            {!agg.length && <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا توجد متابعات في هذه الفترة</div>}
          </div>}
        </div>}

        {tab === "pc" && <div className="grid gap-3">
          {!pcs ? <div className="p-8 text-center font-bold text-gray-400">جاري التحميل…</div> : pcs.length ? pcs.map(x => (
            <div key={x.id} className="pt-item" style={{ borderRight: `4px solid ${x.status === "ok" ? "#16a34a" : "#2563eb"}` }}>
              <div className="flex items-center gap-2 flex-wrap"><b>👦 {x.sname}</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#0f766e" }}>{maClassName(x.ck)} • {x.subject} • {x.date ? maHijri(sdDate(x.date)) : ""}</span><span className="pt-st" style={{ background: x.status === "ok" ? "#dcfce7" : "#dbeafe", color: x.status === "ok" ? "#15803d" : "#1d4ed8", marginRight: "auto" }}>{x.status === "ok" ? "✅ مقبولة" : "🆕 جديدة"}</span><span style={{ fontSize: 11.5, color: "#94a3b8", fontWeight: 700 }}>{ptWhen(x.at)}</span></div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 6 }}>💬 {x.text}</div>
              {x.reply && <div style={{ fontSize: 13, fontWeight: 800, color: "#0f766e", marginTop: 6 }}>↩ {x.replyBy}: {x.reply}</div>}
              <div className="flex gap-2 flex-wrap mt-2"><input className="ma-inp" style={{ flex: "1 1 220px" }} value={rep[x.id] || ""} onChange={e => setRep({ ...rep, [x.id]: e.target.value })} placeholder="✍️ رد على ولي الأمر (اختياري)…" /><button className="ma-btn grn" onClick={() => pcUpd(x, { status: "ok", reply: (rep[x.id] || "").trim() || x.reply || "تم الاطلاع وقبول الملاحظة، شاكرين تعاونكم", replyBy: by, replyAt: Date.now() })}>✅ قبول الملاحظة</button><button className="ma-btn" onClick={() => pcDel(x)}>🗑</button></div>
            </div>)) : <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد ملاحظات من أولياء الأمور</div>}
        </div>}
        {tab === "old" && legacy}
      </div>
      {np && <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 14 }} onClick={() => setNp(null)}>
        <div className="ma-card" style={{ width: "min(560px,100%)", maxHeight: "88vh", overflow: "auto", padding: 20 }} onClick={e => e.stopPropagation()}>
          <b style={{ fontSize: 17 }}>📝 طباعة ملاحظات الطلاب</b>
          {!np.list.length ? <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب عليهم ملاحظات</div> : <>
            <div className="ma-tabs" style={{ margin: "12px 0" }}>{[["group", "📄 مجمّعة في كشف واحد"], ["solo", "👤 فردية — صفحة لكل طالب"]].map(([k, l]) => <button key={k} className={`ma-tab ${np.mode === k ? "on" : ""}`} onClick={() => setNp({ ...np, mode: k })}>{l}</button>)}</div>
            <div className="flex gap-2 mb-2"><button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setNp({ ...np, sel: Object.fromEntries(np.list.map(x => [x.key, true])) })}>تحديد الكل</button><button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setNp({ ...np, sel: {} })}>إلغاء التحديد</button></div>
            <div className="grid gap-1">{np.list.map(x => <label key={x.key} className="flex items-center gap-2" style={{ padding: "7px 10px", borderRadius: 12, background: np.sel[x.key] ? "#f0fdfa" : "#f8fafc", cursor: "pointer", fontWeight: 800, fontSize: 13.5 }}><input type="checkbox" checked={!!np.sel[x.key]} onChange={e => setNp({ ...np, sel: { ...np.sel, [x.key]: e.target.checked } })} />{x.name}<span style={{ marginRight: "auto", fontSize: 11.5, color: "#64748b" }}>{maClassName(x.ck)} • 📝 {maAr(x.entries.length)}</span></label>)}</div>
          </>}
          <div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setNp(null)}>إغلاق</button><button className="ma-btn gold" disabled={!np.list.some(x => np.sel[x.key])} onClick={() => printNotes(np.list.filter(x => np.sel[x.key]), np.mode, np.sub)}>🖨 طباعة ({maAr(np.list.filter(x => np.sel[x.key]).length)})</button></div>
        </div>
      </div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}


const SW_LV = [["#0f766e", "#14b8a6"], ["#1d4ed8", "#3b82f6"], ["#6d28d9", "#8b5cf6"]];

const SW_C = 260, SW_R = 228;

const swShort = n => { const p = String(n || "").trim().split(/\s+/); const s = p.length > 2 ? `${p[0]} ${p[p.length - 1]}` : p.join(" "); return s.length > 16 ? s.slice(0, 15) + "…" : s; };

const swRand = n => { try { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; } catch { return Math.floor(Math.random() * n); } };

const swShuffle = A => { const a = [...A]; for (let i = a.length - 1; i > 0; i--) { const j = swRand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const swPt = (deg, r) => { const t = deg * Math.PI / 180; return [SW_C + r * Math.sin(t), SW_C - r * Math.cos(t)]; };

const swSlice = (s, e) => { const [x1, y1] = swPt(s, SW_R), [x2, y2] = swPt(e, SW_R); return `M${SW_C} ${SW_C}L${x1.toFixed(2)} ${y1.toFixed(2)}A${SW_R} ${SW_R} 0 ${e - s > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}Z`; };

let swAC = null;

const swAudio = () => { try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; swAC = swAC || new C(); if (swAC.state === "suspended") swAC.resume(); return swAC; } catch { return null; } };

const swTone = (f, d, len, vol, type = "sine") => { const a = swAudio(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + d; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + len + .02); };

const swTick = () => swTone(1400, 0, .03, .06, "square");

const swFanfare = () => { [[523, 0], [659, .12], [784, .24], [1047, .38]].forEach(([f, d]) => swTone(f, d, .5, .2)); };

const swWeekDays = dk => { const d = maDate(dk); const out = []; for (let i = d.getDay(); i >= 0; i--) { const x = new Date(d); x.setDate(d.getDate() - i); if (x.getDay() <= 4) out.push(maKey(x)); } return out; };

async function swLoad(days) {
  const res = await Promise.all(days.flatMap(k => [maGet(`${MA_ATT}/${k}`), maGet(`${MA_LATE}/${k}`)]));
  const M = {};
  days.forEach((k, i) => {
    Object.entries(maNormDay(res[i * 2])).forEach(([ck, r]) => r.absent.forEach(x => {
      if (!x || !x.name) return; const id = String(x.id || x.name); const key = "a|" + id;
      const e = M[key] || (M[key] = { key, id, name: x.name, ck, src: "abs", n: 0 }); e.n++;
    }));
    ptVals(res[i * 2 + 1]).forEach(x => {
      if (!x.name) return; const id = String(x.id || x.name); const key = "l|" + id;
      const e = M[key] || (M[key] = { key, id, name: x.name, ck: x.ck || "", src: "late", n: 0, time: x.time, mins: +x.mins || 0 }); e.n++;
    });
  });
  return Object.values(M);
}

const swLv = x => { const l = +String(x.ck || "")[0] - 1; return l >= 0 && l < 3 ? l : -1; };

const SW_CSS = `
.sw{font-family:'Cairo','Noto Naskh Arabic',sans-serif;container-type:inline-size}
.sw *{box-sizing:border-box}
.sw-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:12px 14px;margin-bottom:14px}
.sw-grp{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.sw-grp>span{font-size:12px;font-weight:900;color:#64748b;margin-inline-end:2px}
.sw-chip{font-family:inherit;cursor:pointer;border-radius:999px;border:1.5px solid #e2e8f0;background:#fff;padding:6px 13px;font-size:13px;font-weight:900;color:#475569;display:inline-flex;gap:6px;align-items:center}
.sw-chip i{font-style:normal;background:#f1f5f9;color:#475569;border-radius:999px;padding:0 8px;font-size:12px}
.sw-chip.on{background:#06302b;border-color:#06302b;color:#fff}
.sw-chip.on i{background:#d4a017;color:#2a1d00}
.sw-chip:focus-visible,.sw-wheel:focus-visible,.sw-go:focus-visible{outline:3px solid #fbbf24;outline-offset:3px}
.sw-in{font-family:inherit;font-weight:800;font-size:13px;border:1.5px solid #e2e8f0;border-radius:12px;padding:5px 10px;color:#0f172a}
.sw-sep{width:1px;align-self:stretch;background:#e2e8f0}
.sw-main{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:14px}
.sw-stage{position:relative;border-radius:30px;padding:22px 16px 20px;overflow:hidden;color:#fff;background:radial-gradient(600px 380px at 50% 38%,#0f5c50 0%,#06302b 55%,#031c19 100%);display:flex;flex-direction:column;align-items:center;gap:16px}
.sw-wheel{position:relative;width:min(100%,540px);aspect-ratio:1;border:none;background:none;padding:0;cursor:pointer;border-radius:50%}
.sw-wheel:disabled{cursor:default}
.sw-wheel .sw-disc{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 30px 40px rgba(0,0,0,.45))}
.sw-wheel .sw-ptr{position:absolute;top:-4px;left:50%;width:9%;height:auto;aspect-ratio:46/58;transform:translateX(-50%);transform-origin:50% 18%;z-index:2;filter:drop-shadow(0 6px 8px rgba(0,0,0,.5))}
.sw-wheel .sw-ptr.k{animation:swK .12s ease-out}
@keyframes swK{0%{transform:translateX(-50%) rotate(0)}40%{transform:translateX(-50%) rotate(-14deg)}100%{transform:translateX(-50%) rotate(0)}}
.sw-bulb{fill:#fde68a;opacity:.45}
.sw-run .sw-bulb{animation:swB .5s steps(1) infinite}
.sw-run .sw-bulb.b{animation-delay:.25s}
@keyframes swB{0%{opacity:1;fill:#fff7cc}50%{opacity:.3;fill:#d4a017}}
.sw-go{font-family:inherit;cursor:pointer;border:none;border-radius:18px;padding:13px 34px;font-size:18px;font-weight:900;background:linear-gradient(180deg,#fcd34d,#d4a017);color:#2a1d00;box-shadow:0 14px 26px -12px rgba(212,160,23,.9),inset 0 -3px 0 rgba(0,0,0,.15)}
.sw-go:disabled{opacity:.5;cursor:default}
.sw-leg{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;font-size:12.5px;font-weight:800;opacity:.9}
.sw-leg b{display:inline-block;width:11px;height:11px;border-radius:4px;margin-inline-end:5px;vertical-align:-1px}
.sw-tools{position:absolute;top:12px;inset-inline-start:12px;display:flex;gap:6px}
.sw-t{font-family:inherit;cursor:pointer;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;border-radius:12px;padding:5px 10px;font-size:12.5px;font-weight:900}
.sw-side{display:grid;gap:12px;align-content:start}
.sw-win{border-radius:26px;padding:20px;text-align:center;background:#fff;border:2px solid #fcd34d;box-shadow:0 20px 40px -28px rgba(180,120,0,.8);animation:swPop .55s cubic-bezier(.2,1.5,.4,1)}
@keyframes swPop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
.sw-win small{font-size:13px;font-weight:900;color:#b45309}
.sw-win h2{margin:6px 0 8px;font-size:clamp(24px,4.6cqi,40px);font-weight:900;color:#06302b;line-height:1.3}
.sw-tag{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:3px 12px;font-size:13px;font-weight:900;margin:2px}
.sw-wait{border-radius:26px;padding:22px;text-align:center;background:#f8fafc;border:2px dashed #e2e8f0;color:#64748b;font-weight:800}
.sw-hist{background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:12px 14px}
.sw-hr{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid #f1f5f9;font-size:13.5px;font-weight:800}
.sw-hr:last-child{border-bottom:none}
.sw-hr em{font-style:normal;width:26px;height:26px;border-radius:9px;display:grid;place-items:center;background:#fef3c7;color:#92400e;font-size:12px;font-weight:900}
.sw-conf{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.sw-conf i{position:absolute;top:-14px;width:9px;height:14px;border-radius:2px;animation:swF 2.4s ease-in forwards}
@keyframes swF{to{transform:translateY(720px) rotate(720deg);opacity:0}}
.sw:fullscreen{background:#031c19;padding:16px;overflow:auto}
.sw:fullscreen .sw-main{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);min-height:calc(100vh - 32px)}
.sw:fullscreen .sw-wheel{width:min(100%,78vh)}
.sw:fullscreen .sw-bar{display:none}
@container (max-width:760px){.sw-main{grid-template-columns:1fr}.sw-sep{display:none}.sw-tools{position:static;align-self:flex-end;margin-bottom:-8px}}
@media (prefers-reduced-motion:reduce){.sw-run .sw-bulb,.sw-win,.sw-conf i,.sw-wheel .sw-ptr.k{animation:none}}
`;

const swGRange = r => { const t = maWorkDay(); const d = maDate(t); if (r === "week") { const s = new Date(d); s.setDate(d.getDate() - d.getDay()); return [maKey(s), t]; } if (r === "month") { const s = new Date(d); s.setDate(d.getDate() - 29); return [maKey(s), t]; } const y = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; return [`${y}-08-01`, t]; };

async function swLoadGood(rng) {
  const [f, t] = swGRange(rng); const [ros, att, late] = await Promise.all([maGet(MA_ROSTER), fbRange(MA_ATT, f, t), fbRange(MA_LATE, f, t)]); const A = {}, L = {};
  Object.entries(ptObj(att)).forEach(([dk, day]) => { if (maOff(dk)) return; Object.values(ptObj(day)).forEach(r => maArr(r && r.absent).forEach(x => { if (x && x.id) A[x.id] = (A[x.id] || 0) + 1; })); });
  Object.entries(ptObj(late)).forEach(([dk, day]) => { if (maOff(dk)) return; ptVals(day).forEach(x => { if (x && x.id) L[x.id] = (L[x.id] || 0) + 1; }); });
  const out = []; Object.entries(ptObj(ros)).forEach(([ck, r]) => maArr(r && r.students).forEach(s => { if (s && s.id && s.name && !rosNewIn(s, f)) out.push({ key: "g|" + s.id, id: String(s.id), name: s.name, ck, src: "good", a: A[s.id] || 0, l: L[s.id] || 0 }); }));
  return out;
}

// ═══ 💎 الطلاب المميزون في الانضباط — بلا غياب ولا تأخر (تحديث تلقائي) ═══
const PF_CSS = `.pf{font-family:'Cairo','Tajawal',sans-serif;color:#0f172a}.pf-hero{border-radius:24px;padding:20px 22px;color:#fff;background:radial-gradient(circle at 15% 20%,rgba(230,198,90,.35),transparent 45%),linear-gradient(135deg,#0b2545,#13315c 55%,#1d4e89);box-shadow:0 22px 40px -26px #0b2545;position:relative;overflow:hidden}
.pf-hero h2{margin:0;font-size:22px;font-weight:900}.pf-hero p{margin:4px 0 0;opacity:.85;font-weight:700;font-size:13px}.pf-live{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.14);border-radius:999px;padding:4px 12px;font-size:12px;font-weight:800;margin-top:10px}.pf-live i{width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 0 0 #4ade80;animation:pfp 1.6s infinite}@keyframes pfp{70%{box-shadow:0 0 0 8px rgba(74,222,128,0)}100%{box-shadow:0 0 0 0 rgba(74,222,128,0)}}
.pf-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:14px 0}.pf-k div{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px 14px;box-shadow:0 10px 24px -22px #0b2545}.pf-k b{display:block;font-size:26px;font-weight:900;color:#0b2545}.pf-k small{font-weight:800;color:#64748b;font-size:12px}.pf-k .g b{color:#b08d1a}
.pf-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:10px 12px;margin-bottom:12px}.pf-c{font-family:inherit;font-weight:800;font-size:13px;border:1.5px solid #cbd5e1;background:#fff;color:#334155;border-radius:999px;padding:6px 14px;cursor:pointer}.pf-c.on{background:#0b2545;border-color:#0b2545;color:#fde68a}.pf-in{font-family:inherit;font-weight:700;border:1.5px solid #cbd5e1;border-radius:12px;padding:7px 12px;min-width:180px}.pf-sep{width:1px;height:24px;background:#e2e8f0}
.pf-cls{background:#fff;border:1px solid #e2e8f0;border-radius:20px;margin-bottom:12px;overflow:hidden;box-shadow:0 14px 30px -28px #0b2545}.pf-ch{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(90deg,#f8fafc,#fff);border-bottom:1px solid #eef2f7}.pf-ch b{font-size:15px;font-weight:900;color:#0b2545}.pf-ch .pc{margin-inline-start:auto;font-weight:900;font-size:12.5px;color:#0b2545;background:#fef3c7;border-radius:999px;padding:3px 12px}.pf-pr{height:6px;background:#f1f5f9}.pf-pr i{display:block;height:100%;background:linear-gradient(90deg,#c9a227,#e6c65a)}
.pf-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:8px;padding:12px}.pf-s{display:flex;align-items:center;gap:9px;border:1px solid #f1e6c0;background:linear-gradient(135deg,#fffdf5,#fff);border-radius:14px;padding:8px 10px}.pf-s span.av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#c9a227,#e6c65a);color:#0b2545;font-weight:900;font-size:14px;flex-shrink:0}.pf-s b{font-size:13.5px;font-weight:800;line-height:1.5}
.pf-btn{font-family:inherit;font-weight:900;font-size:13px;border:0;border-radius:12px;padding:8px 14px;cursor:pointer;background:linear-gradient(135deg,#c9a227,#e6c65a);color:#0b2545}.pf-btn.sec{background:#fff;border:1.5px solid #cbd5e1;color:#0b2545}.pf-empty{background:#fff;border:2px dashed #e2e8f0;border-radius:20px;padding:30px;text-align:center;font-weight:800;color:#64748b}`;
function PerfectStu() {
  const [rng, setRng] = useState(() => { try { return localStorage.getItem("pf_rng") || "term"; } catch { return "term"; } });
  const [D, setD] = useState(null); const [lv, setLv] = useState(-1); const [q, setQ] = useState(""); const [at, setAt] = useState(0); const [near, setNear] = useState(false);
  useEffect(() => { let alive = true; setD(null); const go = () => swLoadGood(rng).then(r => { if (alive) { setD(r); setAt(Date.now()); } }).catch(() => alive && setD(d => d || [])); go(); const t = setInterval(() => { if (!document.hidden) go(); }, 60000); return () => { alive = false; clearInterval(t); }; }, [rng]);
  const goR = r => { setRng(r); try { localStorage.setItem("pf_rng", r); } catch {} };
  const lbl = { week: "هذا الأسبوع", month: "آخر ٣٠ يوماً", term: "منذ بداية العام الدراسي" }[rng];
  const A = (D || []).filter(x => lv < 0 || swLv(x) === lv);
  const isP = x => !x.a && !x.l, isN = x => x.a + x.l === 1;
  const P = A.filter(near ? isN : isP).filter(x => !q.trim() || x.name.includes(q.trim())).sort((a, b) => a.name.localeCompare(b.name, "ar"));
  const byC = {}; A.forEach(x => { const c = byC[x.ck] || (byC[x.ck] = { n: 0, p: 0 }); c.n++; if (isP(x)) c.p++; });
  const G = {}; P.forEach(x => (G[x.ck] = G[x.ck] || []).push(x)); const cks = Object.keys(G).sort();
  const totP = A.filter(isP).length, pct = A.length ? Math.round(totP * 100 / A.length) : 0;
  const best = Object.entries(byC).filter(([, c]) => c.n).sort((a, b) => b[1].p / b[1].n - a[1].p / a[1].n)[0];
  const ini = n => String(n || "").trim().charAt(0);
  const print = () => { const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const body = cks.map(ck => `<div class="c"><div class="h"><b>${esc(maClassName(ck))}</b><span>${G[ck].length} طالب${byC[ck] ? ` من ${byC[ck].n}` : ""}</span></div><div class="l">${G[ck].map((x, i) => `<div><i>${i + 1}</i>${esc(x.name)}</div>`).join("")}</div></div>`).join("");
    printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${near ? "الطلاب القريبون من التميز" : "الطلاب المميزون في الانضباط"} — ${lbl}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}*{box-sizing:border-box}body{font-family:Cairo,sans-serif;margin:0;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}.top{display:flex;align-items:center;gap:14px;border-bottom:3px solid #c9a227;padding-bottom:8px;margin-bottom:10px}.top img{height:58px}.top h1{margin:0;font-size:20px;color:#0b2545}.top p{margin:2px 0 0;font-weight:700;color:#475569;font-size:12px}.k{display:flex;gap:8px;margin:8px 0 12px}.k div{flex:1;border:1px solid #e2e8f0;border-radius:10px;padding:6px 10px;font-weight:800;font-size:12px;color:#475569}.k b{display:block;font-size:18px;color:#0b2545}.c{border:1px solid #e2e8f0;border-radius:10px;margin-bottom:8px;break-inside:avoid}.h{display:flex;justify-content:space-between;background:#0b2545;color:#fde68a;padding:5px 10px;border-radius:10px 10px 0 0;font-size:13px;font-weight:800}.l{display:grid;grid-template-columns:repeat(3,1fr);gap:3px 10px;padding:6px 10px;font-size:12px;font-weight:700}.l i{display:inline-block;min-width:18px;color:#b08d1a;font-style:normal;font-weight:900}.f{margin-top:18px;display:flex;justify-content:space-between;font-weight:800;font-size:13px}</style></head><body>
<div class="top"><img src="${MOE_LOGO}" onerror="this.style.display='none'"><div><h1>💎 ${near ? "الطلاب القريبون من التميز (غياب أو تأخر واحد)" : "الطلاب المميزون — بلا غياب ولا تأخر"}</h1><p>الفترة: ${lbl} • ${lv < 0 ? "كل الصفوف" : MA_LV[lv].n} • ${maHijri ? maHijri(maWorkDay()) : ""}</p></div></div>
<div class="k"><div><b>${P.length}</b>طالباً</div><div><b>${pct}%</b>نسبة المميزين من الطلاب</div><div><b>${cks.length}</b>فصلاً</div></div>${body || "<p>لا يوجد طلاب</p>"}
<div class="f"><span>وكيل شؤون الطلاب: ....................</span><span>مدير المدرسة: ....................</span></div></body></html>`); };
  return <div className="pf" dir="rtl"><style>{PF_CSS}</style>
    <div className="pf-hero"><h2>💎 الطلاب المميزون في الانضباط</h2><p>الطلاب الذين لم يُسجَّل لهم أي غياب ولا تأخر صباحي في برنامج الانضباط — {lbl}</p>
      <span className="pf-live"><i />يتحدث تلقائياً كل دقيقة{at ? ` • آخر تحديث ${new Date(at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}` : ""}</span></div>
    <div className="pf-k"><div className="g"><b>{D ? maAr(totP) : "…"}</b><small>طالب مميز بلا غياب ولا تأخر</small></div><div><b>{D ? `${maAr(pct)}٪` : "…"}</b><small>من إجمالي {D ? maAr(A.length) : "…"} طالب</small></div><div><b>{D ? maAr(A.filter(isN).length) : "…"}</b><small>قريبون من التميز (مخالفة واحدة)</small></div><div><b style={{ fontSize: 17 }}>{best ? maClassName(best[0]) : "—"}</b><small>الفصل الأعلى نسبة {best ? `(${maAr(Math.round(best[1].p * 100 / best[1].n))}٪)` : ""}</small></div></div>
    <div className="pf-bar">
      {[["week", "هذا الأسبوع"], ["month", "آخر ٣٠ يوماً"], ["term", "منذ بداية العام"]].map(([k, l]) => <button key={k} className={`pf-c ${rng === k ? "on" : ""}`} onClick={() => goR(k)}>{l}</button>)}
      <span className="pf-sep" />
      <button className={`pf-c ${lv < 0 ? "on" : ""}`} onClick={() => setLv(-1)}>كل الصفوف</button>{MA_LV.map((L, k) => <button key={k} className={`pf-c ${lv === k ? "on" : ""}`} onClick={() => setLv(k)}>{L.s} متوسط</button>)}
      <span className="pf-sep" />
      <button className={`pf-c ${!near ? "on" : ""}`} onClick={() => setNear(false)}>💎 المميزون</button><button className={`pf-c ${near ? "on" : ""}`} onClick={() => setNear(true)}>⭐ القريبون من التميز</button>
      <input className="pf-in" placeholder="🔍 ابحث باسم الطالب" value={q} onChange={e => setQ(e.target.value)} />
      <button className="pf-btn" style={{ marginInlineStart: "auto" }} onClick={print} disabled={!D}>🖨️ طباعة القائمة</button></div>
    {!D ? <div className="pf-empty">⏳ جارٍ قراءة سجلات الغياب والتأخر…</div> : !cks.length ? <div className="pf-empty">لا يوجد طلاب مطابقون في هذه الفترة</div> :
      cks.map(ck => { const c = byC[ck] || { n: 0, p: 0 }, cp = c.n ? Math.round(c.p * 100 / c.n) : 0; return <div key={ck} className="pf-cls">
        <div className="pf-ch"><b>🏫 {maClassName(ck)}</b><small style={{ fontWeight: 800, color: "#64748b" }}>{maAr(G[ck].length)} طالب</small><span className="pc">{maAr(c.p)} / {maAr(c.n)} • {maAr(cp)}٪ مميزون</span></div>
        <div className="pf-pr"><i style={{ width: cp + "%" }} /></div>
        <div className="pf-g">{G[ck].map(x => <div key={x.id} className="pf-s"><span className="av">{ini(x.name)}</span><div><b>{x.name}</b>{near && <div style={{ fontSize: 11.5, fontWeight: 800, color: "#b45309" }}>{x.a ? "غياب يوم واحد" : "تأخر مرة واحدة"}</div>}</div></div>)}</div></div>; })}
  </div>;
}

function StudentDrawWheel() {
  const today = maKey(new Date());
  const [dk, setDk] = useState(today);
  const [week, setWeek] = useState(false);
  const [src, setSrc] = useState("good");
  const [gRng, setGRng] = useState("month"); const [gAbs, setGAbs] = useState(0); const [gLate, setGLate] = useState(0); const [good, setGood] = useState(null);
  const [lv, setLv] = useState(-1);
  const [all, setAll] = useState(null);
  const [noRep, setNoRep] = useState(true);
  const [snd, setSnd] = useState(() => { try { return localStorage.getItem("sw_snd") !== "off"; } catch { return true; } });
  const [order, setOrder] = useState([]);
  const [win, setWin] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [conf, setConf] = useState(0);
  const histKey = src === "good" ? `sw_hist_g_${gRng}_${maWorkDay()}` : `sw_hist_${week ? "w" : "d"}_${dk}`;
  const [hist, setHist] = useState([]);
  const rot = useRef(0), gRef = useRef(null), ptrRef = useRef(null), boxRef = useRef(null), histRef = useRef([]);
  histRef.current = hist;

  useEffect(() => { let alive = true; setAll(null); setWin(null); swLoad(week ? swWeekDays(dk) : [dk]).then(r => { if (alive) setAll(r); }); return () => { alive = false; }; }, [dk, week]);
  useEffect(() => { let alive = true; setGood(null); swLoadGood(gRng).then(r => { if (alive) setGood(r); }).catch(() => alive && setGood([])); return () => { alive = false; }; }, [gRng]);
  useEffect(() => { try { setHist(JSON.parse(localStorage.getItem(histKey) || "[]")); } catch { setHist([]); } }, [histKey]);
  const saveHist = h => { setHist(h); try { localStorage.setItem(histKey, JSON.stringify(h.slice(0, 200))); } catch {} };

  // المصدر + الصف (الغائب والمتأخر نفسه يظهر مرة واحدة في «الكل»)
  const goodF = (good || []).filter(x => x.a <= gAbs && x.l <= gLate && (lv < 0 || swLv(x) === lv));
  const filtered = src === "good" ? goodF : (all || []).filter(x => (src === "all" || x.src === src) && (lv < 0 || swLv(x) === lv))
    .filter((x, i, A) => src !== "all" || A.findIndex(y => y.id === x.id) === i);
  const cnt = s => s === "good" ? goodF.length : (all || []).filter(x => (s === "all" || x.src === s) && (lv < 0 || swLv(x) === lv)).filter((x, i, A) => s !== "all" || A.findIndex(y => y.id === x.id) === i).length;
  const sig = filtered.map(x => x.key).join(",") + "|" + noRep;
  useEffect(() => {
    if (spinning) return;
    let H = []; try { H = JSON.parse(localStorage.getItem(histKey) || "[]"); } catch {}
    const drawn = new Set(H.map(h => h.id));
    setOrder(swShuffle(noRep ? filtered.filter(x => !drawn.has(x.id)) : filtered)); setWin(null);
  }, [sig, histKey]);

  const spin = () => {
    if (spinning) return;
    let L = order; if (noRep && win) L = order.filter(x => x.key !== win.key);
    if (!L.length) return;
    if (L !== order) setOrder(L);
    setWin(null); setSpinning(true); swAudio();
    const n = L.length, a = 360 / n, i = swRand(n);
    const jit = (Math.random() - .5) * a * .6;
    const cur = rot.current;
    const want = ((360 - ((i + .5) * a + jit)) % 360 + 360) % 360;
    let target = cur - (cur % 360) + 360 * 7 + want; if (target - cur < 360 * 6) target += 360;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduced ? 1200 : 6000 + Math.random() * 900;
    const t0 = performance.now(); let last = -1;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      const R = cur + (target - cur) * e; rot.current = R;
      if (gRef.current) gRef.current.setAttribute("transform", `rotate(${R.toFixed(3)} ${SW_C} ${SW_C})`);
      const idx = Math.floor((((360 - R % 360) % 360) + 360) % 360 / a) % n;
      if (idx !== last) { last = idx; if (snd && n > 1) swTick(); const el = ptrRef.current; if (el) { el.classList.remove("k"); void el.getBoundingClientRect(); el.classList.add("k"); } }
      if (p < 1) { requestAnimationFrame(step); return; }
      const w = L[i];
      setWin(w); setSpinning(false); setConf(c => c + 1);
      saveHist([{ id: w.id, key: w.key, name: w.name, ck: w.ck, src: w.src, time: w.time || "", at: Date.now() }, ...histRef.current]);
      if (snd) swFanfare();
    };
    requestAnimationFrame(step);
  };
  const reset = () => { if (hist.length && !window.confirm("مسح سجل السحب لهذا اليوم وإرجاع كل الأسماء للعجلة؟")) return; saveHist([]); setOrder(swShuffle(filtered)); setWin(null); };
  const full = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else boxRef.current && boxRef.current.requestFullscreen(); } catch {} };
  const toggleSnd = () => { const v = !snd; setSnd(v); try { localStorage.setItem("sw_snd", v ? "on" : "off"); } catch {} };

  const n = order.length, a = n ? 360 / n : 360;
  const showTxt = n <= 48, fs = n <= 8 ? 19 : n <= 14 ? 16 : n <= 24 ? 13 : n <= 36 ? 10.5 : 8.5;
  const bulbs = Array.from({ length: 28 }, (_, k) => swPt(k * 360 / 28, SW_R + 14));
  const ready = src === "good" ? !!good : !!all;
  const empty = ready && !filtered.length;
  const srcL = { good: "الطلاب المنضبطين", late: "المتأخرين صباحاً", abs: "الغائبين", all: "المتأخرين والغائبين" }[src];
  const gLbl = { week: "هذا الأسبوع", month: "آخر ٣٠ يوماً", term: "منذ بداية العام" }[gRng];

  return <div className="sw" dir="rtl" ref={boxRef}><style>{SW_CSS}</style>
    <div className="sw-bar">
      <div className="sw-grp"><span>الأسماء من</span>
        <button className={`sw-chip ${src === "good" && !gAbs && !gLate ? "on" : ""}`} onClick={() => { setSrc("good"); setGAbs(0); setGLate(0); }} title="الطلاب الذين لم يُسجَّل لهم غياب ولا تأخر في برنامج الانضباط">💎 بلا غياب ولا تأخر<i>{good ? maAr(good.filter(x => !x.a && !x.l && (lv < 0 || swLv(x) === lv)).length) : "…"}</i></button>
        {[["good", "🌟 المنضبطون"], ["late", "🌅 المتأخرون صباحاً"], ["abs", "🚫 الغائبون"], ["all", "الاثنان معاً"]].map(([k, l]) => <button key={k} className={`sw-chip ${src === k ? "on" : ""}`} onClick={() => setSrc(k)} aria-pressed={src === k}>{l}<i>{(k === "good" ? good : all) ? maAr(cnt(k)) : "…"}</i></button>)}
      </div>
      <div className="sw-sep" />
      <div className="sw-grp"><span>الصف</span>
        <button className={`sw-chip ${lv < 0 ? "on" : ""}`} onClick={() => setLv(-1)}>كل الفصول</button>
        {MA_LV.map((L, k) => <button key={k} className={`sw-chip ${lv === k ? "on" : ""}`} onClick={() => setLv(k)}>{L.s} متوسط</button>)}
      </div>
      <div className="sw-sep" />
      {src === "good" ? <div className="sw-grp"><span>الفترة</span>{[["week", "هذا الأسبوع"], ["month", "آخر ٣٠ يوماً"], ["term", "منذ بداية العام"]].map(([k, l]) => <button key={k} className={`sw-chip ${gRng === k ? "on" : ""}`} onClick={() => setGRng(k)}>{l}</button>)}
        <span style={{ marginInlineStart: 6 }}>غياب ≤</span>{[0, 1, 2, 3].map(n => <button key={"a" + n} className={`sw-chip ${gAbs === n ? "on" : ""}`} style={{ padding: "4px 10px" }} onClick={() => setGAbs(n)}>{maAr(n)}</button>)}
        <span style={{ marginInlineStart: 6 }}>تأخر ≤</span>{[0, 1, 2, 3].map(n => <button key={"l" + n} className={`sw-chip ${gLate === n ? "on" : ""}`} style={{ padding: "4px 10px" }} onClick={() => setGLate(n)}>{maAr(n)}</button>)}</div> : <>
      <div className="sw-grp"><span>اليوم</span>
        <input type="date" className="sw-in" value={dk} max={today} onChange={e => e.target.value && setDk(e.target.value)} />
        {dk !== today && <button className="sw-chip" onClick={() => setDk(today)}>اليوم</button>}
        <button className={`sw-chip ${week ? "on" : ""}`} onClick={() => setWeek(!week)} aria-pressed={week}>📅 الأسبوع كامل</button>
      </div></>}
      <div className="sw-grp" style={{ marginInlineStart: "auto" }}>
        <button className={`sw-chip ${noRep ? "on" : ""}`} onClick={() => setNoRep(!noRep)} aria-pressed={noRep}>{noRep ? "✓ لا يتكرر الاسم" : "يمكن تكرار الاسم"}</button>
      </div>
    </div>

    <div className="sw-main">
      <div className={`sw-stage ${spinning ? "sw-run" : ""}`}>
        <div className="sw-tools">
          <button className="sw-t" onClick={toggleSnd} aria-pressed={snd}>{snd ? "🔊" : "🔇"}</button>
          <button className="sw-t" onClick={full}>⛶ ملء الشاشة</button>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 900 }}>🎡 عجلة السحب</div>
          <div style={{ fontSize: 13, fontWeight: 800, opacity: .8 }}>{srcL} • {src === "good" ? `${gLbl} • غياب ≤ ${maAr(gAbs)} • تأخر ≤ ${maAr(gLate)}` : <>{week ? `الأسبوع حتى ${maDay(maDate(dk))}` : dk === today ? "اليوم" : maDay(maDate(dk))} {asmHij(maDate(dk))}</>} • في العجلة {maAr(n)} اسم</div>
        </div>
        <button className="sw-wheel" onClick={spin} disabled={spinning || !n} aria-label="أدر العجلة">
          <svg ref={ptrRef} className="sw-ptr" viewBox="0 0 46 58" aria-hidden="true"><path d="M23 56 L4 14 A20 20 0 1 1 42 14 Z" fill="#d4a017" stroke="#fff7cc" strokeWidth="3" /><circle cx="23" cy="18" r="7" fill="#fff7cc" /></svg>
          <svg className="sw-disc" viewBox="0 0 520 520" aria-hidden="true">
            <circle cx={SW_C} cy={SW_C} r={SW_R + 24} fill="#d4a017" />
            <circle cx={SW_C} cy={SW_C} r={SW_R + 6} fill="#7a5a06" />
            {bulbs.map(([x, y], k) => <circle key={k} cx={x} cy={y} r="5" className={`sw-bulb ${k % 2 ? "b" : ""}`} />)}
            <g ref={gRef} transform={`rotate(${rot.current} ${SW_C} ${SW_C})`}>
              {!n ? <circle cx={SW_C} cy={SW_C} r={SW_R} fill="#0b3d36" /> : n === 1 ? <circle cx={SW_C} cy={SW_C} r={SW_R} fill={SW_LV[Math.max(0, swLv(order[0]))][1]} /> :
                order.map((x, k) => { const l = swLv(x); const pal = l < 0 ? ["#475569", "#64748b"] : SW_LV[l]; return <path key={x.key} d={swSlice(k * a, (k + 1) * a)} fill={pal[k % 2]} stroke="rgba(255,255,255,.55)" strokeWidth={n > 60 ? .5 : 1.5} />; })}
              {showTxt && order.map((x, k) => <g key={"t" + x.key} transform={`rotate(${(k + .5) * a} ${SW_C} ${SW_C})`}>
                <text x={SW_C} y={SW_C - SW_R * .6} transform={`rotate(-90 ${SW_C} ${SW_C - SW_R * .6})`} textAnchor="middle" dominantBaseline="central" fill="#fff" fontFamily="Cairo, sans-serif" fontWeight="800" fontSize={fs}>{swShort(x.name)}</text>
              </g>)}
            </g>
            <circle cx={SW_C} cy={SW_C} r="58" fill="#fff" stroke="#d4a017" strokeWidth="6" />
            <image href={SCHOOL_LOGO} x={SW_C - 50} y={SW_C - 50} width="100" height="100" />
          </svg>
        </button>
        <button className="sw-go" onClick={spin} disabled={spinning || !n}>{spinning ? "تدور…" : win ? "🎡 اسحب مرة أخرى" : "🎡 أدِر العجلة"}</button>
        <div className="sw-leg">{MA_LV.map((L, k) => <span key={k}><b style={{ background: SW_LV[k][1] }} />{L.n}</span>)}</div>
        {conf > 0 && win && <div className="sw-conf" key={conf}>{Array.from({ length: 36 }, (_, k) => <i key={k} style={{ left: `${(k * 37) % 100}%`, background: ["#fcd34d", "#14b8a6", "#3b82f6", "#8b5cf6", "#f472b6", "#fff"][k % 6], animationDelay: `${(k % 9) * .08}s` }} />)}</div>}
      </div>

      <div className="sw-side">
        {win ? <div className="sw-win" key={win.key + conf}>
          <small>🎉 وقعت العجلة على</small>
          <h2>{win.name}</h2>
          <div>
            {win.ck && <span className="sw-tag" style={{ background: "#ecfdf5", color: "#065f46" }}>🚪 {maClassName(win.ck)}</span>}
            {win.src === "good" ? <span className="sw-tag" style={{ background: "#dcfce7", color: "#15803d" }}>🌟 منضبط • غياب {maAr(win.a)} • تأخر {maAr(win.l)} ({gLbl})</span> : win.src === "late" ? <span className="sw-tag" style={{ background: "#ffedd5", color: "#9a3412" }}>🌅 متأخر{win.time ? ` — ${mlFmtT(win.time)}` : ""}{win.n > 1 ? ` • ${maAr(win.n)} مرات` : ""}</span>
              : <span className="sw-tag" style={{ background: "#fee2e2", color: "#b91c1c" }}>🚫 غائب{win.n > 1 ? ` • ${maAr(win.n)} أيام` : ""}</span>}
          </div>
        </div> : <div className="sw-wait">
          {!ready ? "جارٍ تحميل الأسماء…" : empty ? <>لا يوجد {srcL} {src === "good" ? gLbl : week ? "هذا الأسبوع" : "في هذا اليوم"}{lv >= 0 ? ` في ${MA_LV[lv].n}` : ""}.<div style={{ fontSize: 13, marginTop: 6 }}>غيّر المصدر أو التاريخ، أو فعّل «الأسبوع كامل».</div></>
            : !n ? <>سُحبت كل الأسماء ({maAr(filtered.length)}).<div style={{ marginTop: 10 }}><button className="sw-chip on" onClick={reset}>↺ أرجع كل الأسماء</button></div></>
              : spinning ? "العجلة تدور…" : <>اضغط على العجلة أو زر «أدِر العجلة».<div style={{ fontSize: 13, marginTop: 6 }}>السحب عشوائي من كل الفصول.</div></>}
        </div>}

        <div className="sw-hist">
          <div className="flex items-center gap-2" style={{ marginBottom: 6 }}>
            <b style={{ fontSize: 14.5 }}>📜 سجل السحب</b>
            <span className="sw-tag" style={{ background: "#f1f5f9", color: "#475569" }}>{maAr(hist.length)}</span>
            {hist.length > 0 && <button className="sw-chip" style={{ marginInlineStart: "auto", padding: "3px 10px", fontSize: 12 }} onClick={reset}>↺ مسح السجل</button>}
          </div>
          {hist.length ? hist.slice(0, 30).map((h, k) => <div key={h.at} className="sw-hr">
            <em>{maAr(hist.length - k)}</em>
            <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{h.name} <small style={{ color: "#94a3b8" }}>{h.ck ? `• ${sttCk(h.ck)}` : ""} • {h.src === "good" ? "منضبط" : h.src === "late" ? "متأخر" : "غائب"}</small></span>
            <small style={{ color: "#94a3b8", fontWeight: 800 }}>{new Date(h.at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}</small>
          </div>) : <div style={{ fontSize: 13, fontWeight: 800, color: "#94a3b8", padding: "8px 0" }}>لم يُسحب أي اسم بعد.</div>}
        </div>
      </div>
    </div>
  </div>;
}


const EVAL_FACES = ["","😊","😁","😐","😟","😞","⭐","👍","👎","💪","📚","⚠️","🌟","🔥","💯"];

const EVAL_COLORS = [
  { label: "بدون", value: "" },
  { label: "أخضر", value: "#d1fae5" },
  { label: "أصفر", value: "#fef9c3" },
  { label: "أحمر", value: "#fee2e2" },
  { label: "أزرق", value: "#dbeafe" },
  { label: "بنفسجي", value: "#ede9fe" },
  { label: "برتقالي", value: "#ffedd5" },
];

const HIJRI_DAYS = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];

function newEval() {
  return {
    id: Date.now() + Math.random() * 1000 | 0,
    dateH: "",
    day: "الأحد",
    subject: "",
    level: "",
    categories: {},
    attachments: [], // صور أو PDF مرفقة
  };
}

async function compressImageToBase64(file, maxW = 900) {
  return new Promise((resolve) => {
    if (file.type === "application/pdf") {
      const reader = new FileReader();
      reader.onload = (e) => resolve({ type: file.type, name: file.name, data: e.target.result });
      reader.readAsDataURL(file);
      return;
    }
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxW / img.width);
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve({ type: file.type, name: file.name, data: canvas.toDataURL("image/jpeg", 0.75) });
    };
    img.src = url;
  });
}

async function readImageFullRes(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve({
      type: file.type,
      name: file.name,
      data: e.target.result,            // base64 كامل بدون ضغط
      originalSize: file.size,
    });
    reader.readAsDataURL(file);
  });
}

function StudentEvalCard({ student, onUpdate, onDelete, onSendNote, messages }) {
  const [expanded, setExpanded] = useState(false);
  const [addingEval, setAddingEval] = useState(false);
  const [draft, setDraft] = useState(newEval());
  const [openCats, setOpenCats] = useState({});
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [noteSent, setNoteSent] = useState(false);
  const [showShareLink, setShowShareLink] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [noteAttachments, setNoteAttachments] = useState([]);
  const [lightbox, setLightbox] = useState(null); // {src, name}

  const siteUrl = (typeof window !== "undefined" ? window.location.origin : "https://school-website1-sigma.vercel.app");
  const shareUrl = student.nationalId ? `${siteUrl}/#parent-${student.nationalId}` : "";

  const copyShareLink = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    });
  };

  const sendShareViaWhatsApp = () => {
    if (!student.parentPhone) { alert("أضف رقم جوال ولي الأمر أولاً"); return; }
    const phone = student.parentPhone.trim().replace(/^0/, "966");
    const msg = encodeURIComponent(
      `السلام عليكم ورحمة الله وبركاته
ولي أمر الطالب / ${student.name}

يمكنك متابعة مستوى ابنك والاطلاع على ملاحظات المعلم ومراسلته مباشرةً عبر الرابط التالي:
${shareUrl}

مع تحيات إدارة ${SP.name}`
    );
    window.open("https://wa.me/" + phone + "?text=" + msg, "_blank");
  };

  const sendShareViaSMS = () => {
    if (!student.parentPhone) { alert("أضف رقم جوال ولي الأمر أولاً"); return; }
    const phone = student.parentPhone.trim();
    const msg = encodeURIComponent(
      `${SP.short} - رابط متابعة الطالب ${student.name}: ${shareUrl}`
    );
    window.open("sms:" + phone + "?body=" + msg);
  };

  const handleNoteAttachment = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { alert("حجم الملف كبير جداً (الحد الأقصى 5 ميجا)"); return; }
    const att = await compressImageToBase64(file);
    setNoteAttachments(p => [...p, att]);
    e.target.value = "";
  };

  const handleEvalAttachment = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { alert("حجم الملف كبير جداً (الحد الأقصى 5 ميجا)"); return; }
    const att = await compressImageToBase64(file);
    setDraft(p => ({ ...p, attachments: [...(p.attachments || []), att] }));
    e.target.value = "";
  };

  const handleSendNote = async (sendMethod) => {
    if (!noteText.trim()) { alert("اكتب الملاحظة أولاً"); return; }
    if (onSendNote) await onSendNote(student, noteText.trim(), noteAttachments);
    setNoteText(""); setNoteAttachments([]); setShowNoteForm(false);
    setNoteSent(true); setTimeout(() => setNoteSent(false), 4000);
    const parentLink = shareUrl || (typeof window !== "undefined" ? window.location.origin : "https://school-website1-sigma.vercel.app");
    const waMsg = encodeURIComponent(
      `السلام عليكم ورحمة الله وبركاته
ولي أمر الطالب / ${student.name}

نُفيدكم بوجود ملاحظة من معلم ابنكم.
يمكن الاطلاع عليها والرد مباشرةً عبر الرابط:
${parentLink}

مع تحيات إدارة ${SP.name}`
    );
    if (sendMethod === "sms") {
      if (student.parentPhone) {
        window.open("sms:" + student.parentPhone.trim() + "?body=" + encodeURIComponent(
          `${SP.short} - يوجد ملاحظة من المعلم للطالب ${student.name}. الرابط: ${parentLink}`
        ));
      }
    } else if (student.parentPhone && student.parentPhone.trim()) {
      const phone = student.parentPhone.trim().replace(/^0/, "966");
      window.open("https://wa.me/" + phone + "?text=" + waMsg, "_blank");
    }
  };

  const openWhatsApp = () => {
    if (!student.parentPhone || !student.parentPhone.trim()) {
      alert("أضف رقم جوال ولي الأمر أولاً في بيانات الطالب");
      return;
    }
    const phone = student.parentPhone.trim().replace(/^0/, "966");
    const link = shareUrl || (typeof window !== "undefined" ? window.location.origin : "https://school-website1-sigma.vercel.app");
    const msg = encodeURIComponent(
      `السلام عليكم ورحمة الله وبركاته
ولي أمر الطالب / ${student.name}

يمكنك متابعة مستوى ابنك والتواصل مع المعلم من خلال الرابط المباشر:
${link}

مع تحيات إدارة ${SP.name}`
    );
    window.open("https://wa.me/" + phone + "?text=" + msg, "_blank");
  };

  const evals = student.evals || [];
  const lastEval = evals[evals.length - 1];
  const lastLevel = lastEval ? EVAL_LEVELS.find(l => l.value === lastEval.level) : null;

  // طباعة ملف الطالب الكامل
  const handleStudentPrint = (stu, notes) => {
    const evs = stu.evals || [];
    const photos = stu.photos || [];
    const pdfs = stu.pdfs || [];

    // ملخص آخر مستوى لكل مادة
    const subjRows = SUBJECTS.map(subj => {
      const last = [...evs].reverse().find(e=>e.subject===subj.key);
      if(!last) return "";
      const lv = EVAL_LEVELS.find(l=>l.value===last.level)||EVAL_LEVELS[0];
      return `<div class="subj-cell" style="border-color:${subj.color}44">
        <div class="subj-head" style="background:${subj.bg};color:${subj.color}">${subj.icon} ${subj.label}</div>
        <div class="subj-lv" style="background:${lv.bg||'#f5f5f5'};color:${lv.color||'#333'}">${lv.label||"—"}</div>
        <div class="subj-cnt">${evs.filter(e=>e.subject===subj.key).length} تقييم</div>
      </div>`;
    }).join("");

    // سجل التقييمات
    const evalRows = [...evs].reverse().map(ev=>{
      const lv = EVAL_LEVELS.find(l=>l.value===ev.level)||EVAL_LEVELS[0];
      const subj = SUBJECTS.find(s=>s.key===ev.subject);
      const cats = EVAL_CATEGORIES.map(cat=>{
        const d=ev.categories?.[cat.key];
        if(!d?.text&&!d?.face) return "";
        return `<div class="cat-row" style="background:${d.color||'#f9fafb'}">
          <span class="cat-icon">${cat.icon}</span>
          <span class="cat-label">${cat.label}:</span>
          <span class="cat-text">${d.text||""}</span>
          ${d.face?`<span class="cat-face">${d.face}</span>`:""}
        </div>`;
      }).join("");
      const attHtml = (ev.attachments||[]).map(att=>
        att.type&&att.type.startsWith("image")
          ? `<img src="${att.data}" class="ev-img"/>`
          : `<div class="pdf-link">📄 ${att.name}</div>`
      ).join("");
      return `<div class="eval-card" style="border-right:5px solid ${lv.bg||'#e5e7eb'}">
        <div class="eval-head" style="background:${lv.bg||'#f5f5f5'};color:${lv.color||'#333'}">
          ${subj?`<span class="subj-badge" style="background:${subj.bg};color:${subj.color};border:1px solid ${subj.color}44">${subj.icon} ${subj.label}</span>`:""}
          <strong>${lv.label||"—"}</strong>
          <span class="ev-date">${ev.day||""} ${ev.dateH||""}</span>
        </div>
        ${cats}${attHtml}
      </div>`;
    }).join("");

    // ملاحظات المعلم وردود ولي الأمر
    const notesHtml = notes.length===0
      ? `<div class="no-notes">لا توجد ملاحظات</div>`
      : [...notes].reverse().map(note=>{
          const atts = (note.attachments||[]).map(att=>
            att.type&&att.type.startsWith("image")
              ? `<img src="${att.data}" class="note-img"/>`
              : `<div class="pdf-link">📄 ${att.name}</div>`
          ).join("");
          const replyHtml = note.reply
            ? `<div class="parent-reply">
                <div class="reply-label">💬 ردّ ولي الأمر — ${note.repliedAt}</div>
                <div class="reply-text">${note.reply}</div>
              </div>`
            : `<div class="no-reply">⏳ لم يردّ ولي الأمر بعد</div>`;
          return `<div class="note-card ${note.reply?'replied':''}">
            <div class="note-meta">
              <span class="note-sender">👨‍🏫 المعلم</span>
              <span class="note-date">${note.date} · ${note.time||""}</span>
            </div>
            <div class="note-text">${note.text}</div>
            ${atts}
            ${replyHtml}
          </div>`;
        }).join("");

    // الصور
    const photosHtml = photos.length===0 ? ""
      : `<div class="section-title">🖼️ صور الطالب</div>
         <div class="photos-grid">${photos.map(p=>`<img src="${p.data}" class="student-photo" alt="${p.name}"/>`).join("")}</div>`;

    // ملفات PDF
    const pdfsHtml = pdfs.length===0 ? ""
      : `<div class="section-title">📄 المستندات</div>
         <div class="pdfs-list">${pdfs.map(p=>`<div class="pdf-item">📄 ${p.name}</div>`).join("")}</div>`;

    const lastLv = lastLevel ? lastLevel : {label:"—",bg:"#f5f5f5",color:"#333"};

    const w = window.open("","_blank");
    w.document.write(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8">
    <title>ملف الطالب — ${stu.name}</title>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap');
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Tajawal',Arial,sans-serif;direction:rtl;background:#fff;color:#1e293b;font-size:14px;padding:24px}
      /* ─── رأس الصفحة ─── */
      .header{background:linear-gradient(135deg,#1B3A6B,#2E6DA4);color:#fff;border-radius:16px;padding:20px 24px;margin-bottom:20px;display:flex;align-items:center;gap:16px}
      .header-icon{font-size:48px}
      .header-school{font-size:14px;opacity:.85;margin-bottom:4px}
      .header-name{font-size:24px;font-weight:900;margin-bottom:4px}
      .header-meta{font-size:13px;opacity:.8}
      .level-badge{display:inline-block;padding:6px 18px;border-radius:999px;font-weight:900;font-size:16px;margin-top:8px}
      /* ─── بطاقة المعلومات ─── */
      .info-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px}
      .info-box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px;text-align:center}
      .info-label{font-size:11px;color:#64748b;font-weight:700;margin-bottom:4px}
      .info-val{font-size:15px;font-weight:900;color:#1e293b}
      /* ─── عنوان قسم ─── */
      .section-title{font-size:16px;font-weight:900;color:#1B3A6B;margin:20px 0 10px;padding:8px 14px;background:#f0f7ff;border-radius:10px;border-right:4px solid #1B3A6B}
      /* ─── شبكة المواد ─── */
      .subj-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:4px}
      .subj-cell{border-radius:12px;overflow:hidden;border:2px solid #e5e7eb}
      .subj-head{padding:6px 8px;font-size:12px;font-weight:900}
      .subj-lv{padding:8px;text-align:center;font-weight:900;font-size:13px}
      .subj-cnt{text-align:center;font-size:11px;color:#6b7280;padding:4px}
      /* ─── التقييمات ─── */
      .eval-card{margin-bottom:14px;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0}
      .eval-head{padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;flex-wrap:wrap}
      .subj-badge{padding:3px 10px;border-radius:999px;font-size:12px;font-weight:900}
      .ev-date{font-size:12px;margin-right:auto;opacity:.75}
      .cat-row{display:flex;align-items:center;gap:6px;padding:8px 14px;border-top:1px solid rgba(0,0,0,.05);font-size:13px}
      .cat-icon{font-size:16px;flex-shrink:0}
      .cat-label{font-weight:900;color:#374151}
      .cat-text{color:#4b5563;flex:1}
      .cat-face{font-size:18px}
      .ev-img{max-width:100%;max-height:320px;object-fit:contain;display:block;margin:10px 14px;border-radius:10px;border:2px solid #e5e7eb;box-shadow:0 2px 8px rgba(0,0,0,.08)}
      /* ─── ملاحظات المعلم ─── */
      .note-card{margin-bottom:16px;border-radius:14px;overflow:hidden;border:2px solid #fde68a}
      .note-card.replied{border-color:#93c5fd}
      .note-meta{background:#fef3c7;padding:10px 14px;display:flex;align-items:center;justify-content:space-between}
      .note-sender{font-weight:900;font-size:14px;color:#92400e}
      .note-date{font-size:12px;color:#a16207}
      .note-text{padding:14px;font-size:15px;line-height:1.7;color:#1e293b;background:#fffbeb}
      .note-img{max-width:100%;max-height:360px;object-fit:contain;display:block;margin:12px 14px;border-radius:12px;border:2px solid #fde68a;box-shadow:0 2px 10px rgba(0,0,0,.08)}
      .parent-reply{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-top:2px solid #93c5fd;padding:14px}
      .reply-label{font-size:13px;font-weight:900;color:#1d4ed8;margin-bottom:6px}
      .reply-text{font-size:15px;color:#1e3a8a;line-height:1.7;font-weight:700}
      .no-reply{background:#f9fafb;border-top:1px dashed #d1d5db;padding:10px 14px;font-size:12px;color:#9ca3af;font-style:italic}
      .no-notes{color:#9ca3af;font-size:14px;padding:16px;text-align:center}
      /* ─── الصور ─── */
      .photos-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;margin-bottom:12px}
      .student-photo{width:100%;max-height:340px;object-fit:contain;border-radius:14px;border:3px solid #e2e8f0;box-shadow:0 4px 16px rgba(0,0,0,.12);background:#f8fafc}
      /* ─── PDF ─── */
      .pdfs-list{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}
      .pdf-item,.pdf-link{background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:10px 14px;font-size:13px;font-weight:700;color:#991b1b}
      /* ─── توقيعات ─── */
      .sigs{display:flex;gap:40px;margin-top:28px;padding-top:20px;border-top:2px dashed #e5e7eb;font-size:13px}
      .sig{text-align:center;flex:1}
      .sig-label{color:#6b7280;font-weight:700;margin-bottom:24px}
      .sig-line{border-top:1px solid #374151;padding-top:6px;font-weight:900}
      .footer{text-align:center;margin-top:20px;font-size:11px;color:#9ca3af}
      @page{size:A4;margin:1.5cm}
      @media print{body{padding:0}}
    </style>
    </head><body>

    <!-- رأس الصفحة -->
    <div class="header">
      <div class="header-icon">👨‍🎓</div>
      <div>
        <div class="header-school">${SP.name} — إدارة تعليم ${SP.city}</div>
        <div class="header-name">${stu.name || "—"}</div>
        <div class="header-meta">رقم الهوية: ${stu.nationalId||"—"} · جوال ولي الأمر: ${stu.parentPhone||"—"}</div>
        ${lastLv&&lastLv.value?`<span class="level-badge" style="background:${lastLv.bg};color:${lastLv.color}">آخر مستوى: ${lastLv.label}</span>`:""}
      </div>
    </div>

    ${photosHtml}
    ${pdfsHtml}

    <!-- ملخص المواد -->
    ${subjRows?`<div class="section-title">📊 آخر مستوى لكل مادة</div><div class="subj-grid">${subjRows}</div>`:""}

    <!-- التقييمات -->
    ${evs.length?`<div class="section-title">📋 سجل التقييمات الأسبوعية (${evs.length} تقييم)</div>${evalRows}`:""}

    <!-- ملاحظات المعلم وردود ولي الأمر -->
    <div class="section-title">📨 ملاحظات المعلم وردود ولي الأمر (${notes.length})</div>
    ${notesHtml}

    <!-- التوقيعات -->
    <div class="sigs">
      <div class="sig"><div class="sig-label">توقيع المعلم</div><div class="sig-line">__________________</div></div>
      <div class="sig"><div class="sig-label">توقيع مدير المدرسة</div><div class="sig-line">${SP.principalShort}</div></div>
      <div class="sig"><div class="sig-label">توقيع ولي الأمر</div><div class="sig-line">__________________</div></div>
      <div class="sig"><div class="sig-label">التاريخ</div><div class="sig-line">__________________</div></div>
    </div>
    <div class="footer">بوابة ${SP.short} الإلكترونية © ١٤٤٨هـ</div>

    <script>window.onload=()=>{ window.print(); }</script>
    </body></html>`);
    w.document.close();
  };

  const toggleCat = (key) => setOpenCats(p => ({ ...p, [key]: !p[key] }));

  const updateDraftCat = (key, field, val) => {
    setDraft(p => ({ ...p, categories: { ...p.categories, [key]: { ...(p.categories[key] || {}), [field]: val } } }));
  };

  const saveEval = () => {
    if (!draft.subject) { alert("اختر المادة الدراسية أولاً"); return; }
    if (!draft.level) { alert("اختر المستوى أولاً"); return; }
    const updated = { ...student, evals: [...evals, { ...draft, id: Date.now() }] };
    onUpdate(updated);
    setAddingEval(false);
    setDraft(newEval());
    setOpenCats({});
  };

  const deleteEval = (eid) => {
    if (!confirm("حذف هذا التقييم؟")) return;
    onUpdate({ ...student, evals: evals.filter(e => e.id !== eid) });
  };

  return (
    <>
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-3">
      {/* رأس الطالب */}
      <div className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-50 transition-all"
        style={{ borderRight: `4px solid ${lastLevel ? lastLevel.bg : "#e5e7eb"}` }}
        onClick={() => setExpanded(p => !p)}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm"
            style={{ background: "#1B3A6B", color: "#fff" }}>{student.num}</div>
          <div>
            <div className="font-black text-gray-800">{student.name || <span className="text-gray-300 font-normal">اسم الطالب</span>}</div>
            {student.nationalId && <div className="text-xs text-gray-400">{student.nationalId}</div>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {lastLevel && lastLevel.value && (
            <span className="px-3 py-1 rounded-full text-xs font-black" style={{ background: lastLevel.bg, color: lastLevel.color }}>
              {lastLevel.label}
            </span>
          )}
          {/* مؤشر المواد — عدد المواد المقيّمة */}
          {(() => {
            const subjSet = new Set(evals.filter(e=>e.subject).map(e=>e.subject));
            if (subjSet.size === 0) return null;
            return (
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-bold">
                📚 {subjSet.size} مادة
              </span>
            );
          })()}
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full font-bold">{evals.length} تقييم</span>
          {/* أيقونة جوال ولي الأمر */}
          <span
            onClick={e => { e.stopPropagation(); onUpdate({ ...student, _showPhone: !student._showPhone }); }}
            title={student.parentPhone ? "جوال ولي الأمر: " + student.parentPhone : "أضف جوال ولي الأمر"}
            className="cursor-pointer text-base select-none"
            style={{ filter: student.parentPhone ? "none" : "grayscale(1) opacity(0.4)" }}>
            📱
          </span>
          {/* زر الرابط المباشر */}
          {student.nationalId && (
            <button onClick={e => { e.stopPropagation(); setShowShareLink(p => !p); setExpanded(true); }}
              title="رابط مخصص لولي الأمر"
              className={"text-sm px-2 py-1 rounded-lg font-black transition-all " + (showShareLink ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600 hover:bg-blue-100")}>
              🔗
            </button>
          )}
          <button onClick={e => { e.stopPropagation(); onDelete(student.id); }}
            className="text-red-300 hover:text-red-500 text-sm px-1 font-bold">✕</button>
          <span className="text-gray-400 text-lg">{expanded ? "▲" : "▼"}</span>
        </div>
      </div>

      {/* لوحة الرابط المباشر */}
      {showShareLink && student.nationalId && (
        <div className="border-t border-blue-100 bg-gradient-to-l from-blue-50 to-indigo-50 px-4 py-3 space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">🔗</span>
            <span className="font-black text-blue-800 text-sm">رابط ولي الأمر المخصص — {student.name}</span>
          </div>
          {/* عرض الرابط */}
          <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-xl px-3 py-2">
            <span className="flex-1 text-xs text-blue-700 font-mono truncate">{shareUrl}</span>
            <button onClick={copyShareLink}
              className={"text-xs font-black px-3 py-1.5 rounded-lg transition-all " + (linkCopied ? "bg-green-500 text-white" : "bg-blue-600 text-white hover:bg-blue-700")}>
              {linkCopied ? "✅ تم النسخ" : "📋 نسخ"}
            </button>
          </div>
          <p className="text-xs text-blue-600 opacity-75">📌 يفتح هذا الرابط مباشرةً على بيانات الطالب بدون الحاجة لإدخال رقم الهوية</p>
          {/* أزرار الإرسال */}
          <div className="flex gap-2 flex-wrap">
            <button onClick={sendShareViaWhatsApp}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 text-white text-xs font-black transition-all">
              📲 إرسال عبر واتساب
            </button>
            <button onClick={sendShareViaSMS}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-black transition-all">
              📱 إرسال رسالة نصية
            </button>
          </div>
          {!student.parentPhone && (
            <p className="text-xs text-amber-600 font-bold text-center">⚠️ أضف رقم جوال ولي الأمر أدناه لتفعيل الإرسال</p>
          )}
        </div>
      )}

      {/* تفاصيل الطالب */}
      {expanded && (
        <div className="border-t border-gray-100">
          {/* تعديل الاسم والهوية */}
          <div className="flex gap-2 px-4 pt-3">
            <input type="text" value={student.name} placeholder="اسم الطالب"
              onChange={e => onUpdate({ ...student, name: e.target.value })}
              className="flex-1 px-3 py-2 rounded-xl border-2 border-gray-200 text-sm font-medium focus:border-blue-400 focus:outline-none"
              style={{ fontFamily: "inherit", color: "#1B3A6B" }} />
            <input type="text" value={student.nationalId || ""} placeholder="رقم الهوية"
              onChange={e => onUpdate({ ...student, nationalId: e.target.value })}
              className="w-36 px-3 py-2 rounded-xl border-2 border-gray-200 text-sm text-center focus:border-blue-400 focus:outline-none"
              style={{ fontFamily: "inherit" }} />
          </div>
          {/* جوال ولي الأمر — يظهر دائماً */}
          <div className="flex items-center gap-2 px-4 pt-2 pb-1">
            <span className="text-base">📱</span>
            <input type="tel" value={student.parentPhone || ""}
              placeholder="جوال ولي الأمر (05xxxxxxxx)"
              onChange={e => onUpdate({ ...student, parentPhone: e.target.value })}
              className="flex-1 px-3 py-2 rounded-xl border-2 text-sm text-center focus:outline-none"
              style={{ fontFamily: "inherit",
                borderColor: student.parentPhone ? "#22c55e" : "#e5e7eb",
                background: student.parentPhone ? "#f0fdf4" : "#fff",
                color: student.parentPhone ? "#166534" : "#374151",
                fontWeight: student.parentPhone ? "700" : "400"
              }} />
            {student.parentPhone && (
              <button onClick={() => openWhatsApp()}
                className="shrink-0 bg-green-500 hover:bg-green-600 text-white text-xs font-black px-3 py-2 rounded-xl flex items-center gap-1 transition-all">
                📲 واتساب
              </button>
            )}
          </div>
          {/* ملخص مستوى كل مادة */}
          {evals.some(e=>e.subject) && (
            <div className="px-4 pt-3 pb-2">
              <div className="text-xs font-black text-gray-500 mb-2">📊 آخر مستوى لكل مادة</div>
              <div className="grid grid-cols-3 gap-1.5">
                {SUBJECTS.map(subj => {
                  const subjEvals = [...evals].reverse().filter(e=>e.subject===subj.key);
                  const last = subjEvals[0];
                  if (!last) return null;
                  const lv = EVAL_LEVELS.find(l=>l.value===last.level) || EVAL_LEVELS[0];
                  return (
                    <div key={subj.key} className="rounded-xl overflow-hidden border"
                      style={{borderColor:subj.color+"44"}}>
                      <div className="flex items-center gap-1 px-2 py-1" style={{background:subj.bg}}>
                        <span className="text-xs">{subj.icon}</span>
                        <span className="text-xs font-black truncate" style={{color:subj.color}}>{subj.label}</span>
                      </div>
                      <div className="px-2 py-1 text-center font-black text-xs" style={{background:lv.bg||"#f5f5f5",color:lv.color||"#333"}}>
                        {lv.label || "—"}
                      </div>
                      <div className="text-center text-xs text-gray-400 pb-1">{subjEvals.length} تقييم</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* قائمة التقييمات السابقة */}
          {evals.length > 0 && (
            <div className="px-4 pt-3 space-y-3">
              {evals.map(ev => {
                const lv = EVAL_LEVELS.find(l => l.value === ev.level) || EVAL_LEVELS[0];
                return (
                  <div key={ev.id} className="rounded-xl border border-gray-100 overflow-hidden">
                    {/* رأس التقييم */}
                    <div className="flex items-center justify-between px-3 py-2" style={{ background: lv.bg || "#f5f5f5" }}>
                      <div className="flex items-center gap-2 flex-wrap">
                        {ev.subject && (() => {
                          const subj = SUBJECTS.find(s=>s.key===ev.subject);
                          return subj ? (
                            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-black"
                              style={{background:subj.bg, color:subj.color, border:`1px solid ${subj.color}44`}}>
                              {subj.icon} {subj.label}
                            </span>
                          ) : null;
                        })()}
                        <span className="font-black text-sm" style={{ color: lv.color }}>{lv.label}</span>
                        {ev.dateH && <span className="text-xs opacity-70" style={{ color: lv.color }}>📅 {ev.day} {ev.dateH}</span>}
                      </div>
                      <button onClick={() => deleteEval(ev.id)} className="text-xs opacity-50 hover:opacity-100 px-2 py-0.5 rounded-lg hover:bg-red-100 hover:text-red-600 transition-all">🗑️</button>
                    </div>
                    {/* ملاحظات الفئات */}
                    {EVAL_CATEGORIES.map(cat => {
                      const catData = ev.categories?.[cat.key];
                      if (!catData?.text && !catData?.face) return null;
                      return (
                        <div key={cat.key} className="flex items-start gap-2 px-3 py-2 border-t border-gray-50"
                          style={{ background: catData.color || "#fff" }}>
                          <span className="text-base flex-shrink-0">{cat.icon}</span>
                          <div className="flex-1">
                            <span className="text-xs font-black text-gray-600">{cat.label}:</span>
                            <span className="text-xs text-gray-700 mr-1">{catData.text}</span>
                          </div>
                          {catData.face && <span className="text-base">{catData.face}</span>}
                        </div>
                      );
                    })}
                    {/* مرفقات التقييم */}
                    {ev.attachments && ev.attachments.length > 0 && (
                      <div className="px-3 py-2 border-t border-gray-50 space-y-2">
                        <div className="text-xs font-black text-gray-500 mb-1">📎 مرفقات</div>
                        {ev.attachments.map((att, i) => (
                          att.type && att.type.startsWith("image") ? (
                            <img key={i} src={att.data} alt={att.name} className="max-w-full rounded-xl border border-gray-200" style={{maxHeight:180,objectFit:"contain"}} />
                          ) : (
                            <a key={i} href={att.data} download={att.name} target="_blank" rel="noreferrer"
                              className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100 transition-all">
                              📄 {att.name}
                            </a>
                          )
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* نموذج تقييم جديد */}
          {addingEval ? (
            <div className="m-4 bg-blue-50 rounded-2xl p-4 border-2 border-blue-200">
              <div className="font-black text-blue-800 mb-3 text-sm">➕ تقييم أسبوعي جديد</div>

              {/* اختيار المادة */}
              <div className="mb-3">
                <label className={cx.label}>📚 المادة الدراسية *</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {SUBJECTS.map(subj => (
                    <button key={subj.key} onClick={() => setDraft(p => ({ ...p, subject: subj.key }))}
                      className={"flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black border-2 transition-all " +
                        (draft.subject === subj.key ? "border-current shadow-sm" : "border-gray-200 bg-white hover:border-gray-300")}
                      style={draft.subject === subj.key ? {background:subj.bg, color:subj.color, borderColor:subj.color} : {color:"#6b7280"}}>
                      <span className="text-sm">{subj.icon}</span>
                      <span className="truncate">{subj.label}</span>
                    </button>
                  ))}
                </div>
                {!draft.subject && <div className="text-xs text-red-500 font-bold mt-1">اختر المادة أولاً</div>}
              </div>

              {/* التاريخ واليوم والمستوى */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div>
                  <label className={cx.label}>اليوم</label>
                  <select value={draft.day} onChange={e => setDraft(p => ({ ...p, day: e.target.value }))}
                    className="w-full px-2 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-blue-400">
                    {HIJRI_DAYS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className={cx.label}>التاريخ الهجري</label>
                  <input type="text" placeholder="مثال: 15/09/1448" value={draft.dateH}
                    onChange={e => setDraft(p => ({ ...p, dateH: e.target.value }))}
                    className="w-full px-2 py-2 rounded-xl border-2 border-gray-200 text-sm text-center focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className={cx.label}>المستوى *</label>
                  <select value={draft.level} onChange={e => setDraft(p => ({ ...p, level: e.target.value }))}
                    className="w-full px-2 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold focus:outline-none focus:border-blue-400"
                    style={draft.level ? { background: EVAL_LEVELS.find(l=>l.value===draft.level)?.bg, color: EVAL_LEVELS.find(l=>l.value===draft.level)?.color } : {}}>
                    {EVAL_LEVELS.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
                  </select>
                </div>
              </div>

              {/* فئات الملاحظات */}
              <div className="space-y-2 mb-3">
                {EVAL_CATEGORIES.map(cat => {
                  const catData = draft.categories[cat.key] || {};
                  const isOpen = openCats[cat.key];
                  return (
                    <div key={cat.key} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                      <button className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-gray-50 transition-all"
                        onClick={() => toggleCat(cat.key)}>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{cat.icon}</span>
                          <span className="font-black text-gray-700 text-sm">{cat.label}</span>
                          {catData.face && <span className="text-base">{catData.face}</span>}
                          {catData.text && <span className="text-xs text-gray-400 truncate max-w-32">{catData.text}</span>}
                        </div>
                        <span className="text-gray-400 text-xs">{isOpen ? "▲" : "▼"}</span>
                      </button>
                      {isOpen && (
                        <div className="px-3 pb-3 space-y-2 border-t border-gray-100"
                          style={{ background: catData.color || "#fff" }}>
                          {/* الوجه التعبيري */}
                          <div className="pt-2">
                            <div className="text-xs font-bold text-gray-500 mb-1.5">الوجه التعبيري:</div>
                            <div className="flex gap-1.5 flex-wrap">
                              {EVAL_FACES.map(f => (
                                <button key={f} onClick={() => updateDraftCat(cat.key, "face", f === catData.face ? "" : f)}
                                  className="w-8 h-8 rounded-lg text-base flex items-center justify-center transition-all"
                                  style={{ background: catData.face === f ? "#dbeafe" : "#f3f4f6", border: catData.face === f ? "2px solid #3b82f6" : "2px solid transparent" }}>
                                  {f || "✕"}
                                </button>
                              ))}
                            </div>
                          </div>
                          {/* لون الخلفية */}
                          <div>
                            <div className="text-xs font-bold text-gray-500 mb-1.5">لون الخلفية:</div>
                            <div className="flex gap-1.5 flex-wrap">
                              {EVAL_COLORS.map(c => (
                                <button key={c.value} onClick={() => updateDraftCat(cat.key, "color", c.value)}
                                  className="px-2.5 py-1 rounded-lg text-xs font-bold border-2 transition-all"
                                  style={{ background: c.value || "#f3f4f6", borderColor: catData.color === c.value ? "#3b82f6" : "transparent" }}>
                                  {c.label}
                                </button>
                              ))}
                            </div>
                          </div>
                          {/* الملاحظة */}
                          <div>
                            <div className="text-xs font-bold text-gray-500 mb-1.5">الملاحظة:</div>
                            <textarea value={catData.text || ""} rows={2}
                              onChange={e => updateDraftCat(cat.key, "text", e.target.value)}
                              placeholder={`اكتب ملاحظة عن ${cat.label}...`}
                              className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-blue-400 resize-none"
                              style={{ fontFamily: "inherit" }} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* المرفقات */}
              <div className="mb-3">
                <label className={cx.label}>📎 إضافة صورة أو ملف PDF (اختياري)</label>
                <label className="flex items-center gap-2 w-full py-2.5 px-4 rounded-xl border-2 border-dashed border-purple-300 text-purple-700 text-xs font-black cursor-pointer hover:bg-purple-50 transition-all">
                  <span>📁 اختر صورة أو PDF</span>
                  <input type="file" accept="image/*,.pdf" className="hidden" onChange={handleEvalAttachment} />
                </label>
                {(draft.attachments || []).length > 0 && (
                  <div className="mt-2 space-y-2">
                    {draft.attachments.map((att, i) => (
                      <div key={i} className="flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-xl px-3 py-2">
                        {att.type && att.type.startsWith("image") ? (
                          <img src={att.data} alt={att.name} className="h-12 w-16 object-cover rounded-lg" />
                        ) : (
                          <span className="text-2xl">📄</span>
                        )}
                        <span className="flex-1 text-xs text-purple-800 font-bold truncate">{att.name}</span>
                        <button onClick={() => setDraft(p => ({ ...p, attachments: p.attachments.filter((_, j) => j !== i) }))}
                          className="text-red-400 hover:text-red-600 text-xs font-black px-1">✕</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button onClick={saveEval} className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-black hover:bg-blue-700">💾 حفظ التقييم</button>
                <button onClick={() => { setAddingEval(false); setDraft(newEval()); setOpenCats({}); }}
                  className="px-4 py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm font-bold hover:bg-gray-200">إلغاء</button>
              </div>
            </div>
          ) : (
            <div className="px-4 py-3">
              <button onClick={() => setAddingEval(true)}
                className="w-full py-2.5 rounded-xl border-2 border-dashed border-blue-300 text-blue-600 text-sm font-black hover:border-blue-500 hover:bg-blue-50 transition-all">
                ➕ إضافة تقييم أسبوعي
              </button>
            </div>
          )}

          {/* ===== ملف الطالب: 3 صور + 2 PDF ===== */}
          <div className="px-4 pt-3 pb-2">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-black text-gray-600">🖼️ ملف الطالب — الصور والمستندات</div>
              <button onClick={() => handleStudentPrint(student, (messages||[]).filter(m=>m.type==="teacher_note"&&m.studentId===student.nationalId))}
                className="flex items-center gap-1 text-xs font-black px-3 py-1.5 rounded-xl bg-gray-800 text-white hover:bg-gray-900 transition-all">
                🖨️ طباعة ملف الطالب
              </button>
            </div>

            {/* الصور — حد أقصى 3 */}
            <div className="mb-2">
              <div className="text-xs font-bold text-gray-500 mb-1.5">📷 الصور (حد أقصى 3)</div>
              <div className="flex gap-2 flex-wrap">
                {(student.photos||[]).map((ph,i)=>(
                  <div key={i} className="relative group">
                    <img src={ph.data} alt={ph.name}
                      onClick={()=>setLightbox({src:ph.data,name:ph.name})}
                      className="w-24 h-24 object-cover rounded-xl border-2 border-gray-200 shadow-sm cursor-zoom-in hover:border-blue-400 hover:shadow-md transition-all" />
                    <button onClick={()=>onUpdate({...student,photos:(student.photos||[]).filter((_,j)=>j!==i)})}
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white text-xs font-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow">✕</button>
                    <div className="text-xs text-gray-400 text-center mt-0.5 truncate max-w-24">{ph.name}</div>
                  </div>
                ))}
                {(student.photos||[]).length < 3 && (
                  <label className="w-24 h-24 rounded-xl border-2 border-dashed border-purple-300 flex flex-col items-center justify-center cursor-pointer hover:bg-purple-50 transition-all text-purple-500">
                    <span className="text-2xl">+</span>
                    <span className="text-xs font-bold mt-0.5">صورة</span>
                    <input type="file" accept="image/*" className="hidden" onChange={async e=>{
                      const f=e.target.files[0]; if(!f) return;
                      if(f.size>6*1024*1024){alert("الصورة كبيرة جداً، الحد 6 ميجا");return;}
                      const att=await readImageFullRes(f); // الحجم الأصلي كاملاً
                      onUpdate({...student,photos:[...(student.photos||[]),att]});
                      e.target.value="";
                    }}/>
                  </label>
                )}
              </div>
            </div>

            {/* ملفات PDF — حد أقصى 2 */}
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1.5">📄 ملفات PDF (حد أقصى 2)</div>
              <div className="space-y-1.5">
                {(student.pdfs||[]).map((pdf,i)=>(
                  <div key={i} className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                    <span className="text-xl">📄</span>
                    <span className="flex-1 text-xs font-bold text-red-800 truncate">{pdf.name}</span>
                    <a href={pdf.data} download={pdf.name} target="_blank" rel="noreferrer"
                      className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-2 py-1 rounded-lg font-bold transition-all">⬇️</a>
                    <button onClick={()=>onUpdate({...student,pdfs:(student.pdfs||[]).filter((_,j)=>j!==i)})}
                      className="text-red-400 hover:text-red-600 text-xs font-black px-1">✕</button>
                  </div>
                ))}
                {(student.pdfs||[]).length < 2 && (
                  <label className="flex items-center gap-2 py-2 px-3 rounded-xl border-2 border-dashed border-red-300 text-red-600 text-xs font-black cursor-pointer hover:bg-red-50 transition-all">
                    <span>📎 إضافة PDF</span>
                    <input type="file" accept=".pdf,application/pdf" className="hidden" onChange={async e=>{
                      const f=e.target.files[0]; if(!f) return;
                      if(f.size>8*1024*1024){alert("الملف كبير جداً، الحد 8 ميجا");return;}
                      const att=await compressImageToBase64(f);
                      onUpdate({...student,pdfs:[...(student.pdfs||[]),att]});
                      e.target.value="";
                    }}/>
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* ===== ملاحظات ولي الأمر ===== */}
          {onSendNote && (() => {
            const sentNotes = (messages || []).filter(m => m.type === "teacher_note" && m.studentId === student.nationalId);
            const unread = sentNotes.filter(m => !m.reply).length;
            return (
              <div className="px-4 pb-4 space-y-2">
                {/* سجل الملاحظات السابقة */}
                {sentNotes.length > 0 && (
                  <div className="bg-white border border-amber-200 rounded-2xl overflow-hidden mb-2">
                    <div className="flex items-center justify-between px-3 py-2 bg-amber-50 border-b border-amber-100">
                      <span className="text-xs font-black text-amber-800">📨 ملاحظات مُرسلة ({sentNotes.length})</span>
                      {unread > 0 && (
                        <span className="text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full font-bold animate-pulse">
                          {unread} بدون رد
                        </span>
                      )}
                    </div>
                    <div className="divide-y divide-amber-50 max-h-56 overflow-y-auto">
                      {[...sentNotes].reverse().map(note => (
                        <div key={note.id} className="px-3 py-2">
                          {/* نص الملاحظة */}
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <p className="text-xs text-gray-700 flex-1">{note.text}</p>
                            <span className="text-xs text-gray-400 whitespace-nowrap">{note.date}</span>
                          </div>
                          {/* حالة القراءة والرد */}
                          {note.reply ? (
                            <div className="mt-1 bg-blue-50 border border-blue-200 rounded-xl px-2 py-1.5">
                              <div className="text-xs font-black text-blue-600 mb-0.5">💬 رد ولي الأمر — {note.repliedAt}</div>
                              <p className="text-xs text-blue-800">{note.reply}</p>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">⏳ لم يرد بعد</span>
                              {student.parentPhone && (
                                <button onClick={openWhatsApp}
                                  className="text-xs bg-green-500 hover:bg-green-600 text-white px-2 py-0.5 rounded-full font-bold flex items-center gap-1 transition-all">
                                  <span>📲</span> تذكير واتساب
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {/* تنبيه إرسال */}
                {noteSent && (
                  <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-bold px-3 py-2 rounded-xl animate-pulse">
                    ✅ تم إرسال الملاحظة لولي الأمر بنجاح
                  </div>
                )}
                {/* نموذج إرسال */}
                {!showNoteForm ? (
                  <div className="flex gap-2">
                    <button onClick={() => setShowNoteForm(true)}
                      className="flex-1 py-2.5 rounded-xl border-2 border-dashed border-amber-400 text-amber-700 text-sm font-black hover:border-amber-500 hover:bg-amber-50 transition-all flex items-center justify-center gap-2">
                      📨 إرسال ملاحظة جديدة
                    </button>
                    <button onClick={openWhatsApp} title="إشعار واتساب مباشر"
                      className="py-2.5 px-3 rounded-xl border-2 border-dashed border-green-400 text-green-700 text-sm font-black hover:border-green-500 hover:bg-green-50 transition-all flex items-center justify-center gap-1">
                      📲 واتساب
                    </button>
                  </div>
                ) : (
                  <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📨</span>
                      <span className="font-black text-amber-800 text-sm">ملاحظة لولي أمر: {student.name}</span>
                    </div>
                    {lastLevel && lastLevel.value && (
                      <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-amber-200">
                        <span className="text-xs text-gray-500">آخر مستوى:</span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-black" style={{background:lastLevel.bg,color:lastLevel.color}}>{lastLevel.label}</span>
                      </div>
                    )}
                    <textarea
                      value={noteText}
                      onChange={e => setNoteText(e.target.value)}
                      rows={3}
                      placeholder="اكتب ملاحظتك لولي الأمر..."
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-amber-200 focus:border-amber-400 focus:outline-none text-sm resize-none bg-white"
                      style={{fontFamily:"inherit"}}
                    />
                    {/* إضافة مرفق للملاحظة */}
                    <div>
                      <label className="flex items-center gap-2 py-2 px-3 rounded-xl border-2 border-dashed border-amber-300 text-amber-700 text-xs font-black cursor-pointer hover:bg-amber-100 transition-all">
                        <span>📎 إرفاق صورة أو PDF</span>
                        <input type="file" accept="image/*,.pdf" className="hidden" onChange={handleNoteAttachment} />
                      </label>
                      {noteAttachments.length > 0 && (
                        <div className="mt-2 space-y-1.5">
                          {noteAttachments.map((att, i) => (
                            <div key={i} className="flex items-center gap-2 bg-white border border-amber-200 rounded-xl px-3 py-1.5">
                              {att.type && att.type.startsWith("image") ? (
                                <img src={att.data} alt={att.name} className="h-10 w-14 object-cover rounded-lg" />
                              ) : <span className="text-xl">📄</span>}
                              <span className="flex-1 text-xs font-bold text-amber-800 truncate">{att.name}</span>
                              <button onClick={() => setNoteAttachments(p => p.filter((_, j) => j !== i))}
                                className="text-red-400 hover:text-red-600 font-black text-xs">✕</button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {/* أزرار الإرسال */}
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={() => handleSendNote("whatsapp")}
                        className="py-2.5 rounded-xl bg-green-500 hover:bg-green-600 text-white text-xs font-black transition-all flex items-center justify-center gap-1">
                        📲 واتساب
                      </button>
                      <button onClick={() => handleSendNote("sms")}
                        className="py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-black transition-all flex items-center justify-center gap-1">
                        📱 رسالة نصية
                      </button>
                    </div>
                    <button onClick={() => { setShowNoteForm(false); setNoteText(""); setNoteAttachments([]); }}
                      className="w-full py-2 rounded-xl bg-gray-100 text-gray-600 text-sm font-bold hover:bg-gray-200">
                      إلغاء
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}
    </div>
    {/* Lightbox مكبّر الصور */}
    {lightbox && <ImageLightbox src={lightbox.src} name={lightbox.name} onClose={()=>setLightbox(null)} />}
    </>
  );
}


async function compressImage(dataUrl, maxKB = 200) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let { width, height } = img;
      // تقليل الأبعاد إذا كانت كبيرة
      const maxDim = 1200;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width  = Math.round(width  * ratio);
        height = Math.round(height * ratio);
      }
      canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      // ضغط تدريجي حتى نصل للحجم المطلوب
      let quality = 0.8;
      let result = canvas.toDataURL("image/jpeg", quality);
      while (result.length > maxKB * 1024 * 1.37 && quality > 0.2) {
        quality -= 0.1;
        result = canvas.toDataURL("image/jpeg", quality);
      }
      resolve(result);
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function printAllExcuses(excusesList) {
  if (!excusesList || excusesList.length === 0) { alert("لا توجد أعذار للطباعة"); return; }
  const STATUS_COLORS = {"مقبول":"#059669","مرفوض":"#dc2626","قيد المراجعة":"#d97706"};
  const REASON_ICONS  = {"مرض":"🏥","ظرف عائلي":"👨‍👩‍👦","سفر":"✈️","حادث أو إصابة":"🚑","موعد طبي":"🩺","وفاة في العائلة":"🕊️","أخرى":"📋"};

  const counts = {
    total: excusesList.length,
    pending: excusesList.filter(e=>e.status==="قيد المراجعة").length,
    accepted: excusesList.filter(e=>e.status==="مقبول").length,
    rejected: excusesList.filter(e=>e.status==="مرفوض").length,
  };

  const rows = excusesList.map((ex, i) => {
    const sc = STATUS_COLORS[ex.status] || "#64748b";
    return `<tr>
      <td style="text-align:center;font-weight:900;color:#64748b">${i+1}</td>
      <td style="font-weight:700">${ex.studentName||"—"}</td>
      <td style="text-align:center;font-size:11px">${ex.className||"—"}</td>
      <td style="font-size:10px">${REASON_ICONS[ex.reasonCat]||"📋"} ${ex.reasonCat||"—"}</td>
      <td style="font-size:10px">${ex.absenceDay||""} ${ex.absenceDateH||""}هـ</td>
      <td style="font-weight:700;font-size:11px">${ex.parentName||"—"} (${ex.parentRelation||"ولي الأمر"})</td>
      <td style="font-size:10px">${ex.parentPhone||"—"}</td>
      <td style="text-align:center">
        <span style="display:inline-block;padding:2px 10px;border-radius:12px;font-size:10px;font-weight:900;background:${sc}20;color:${sc};border:1px solid ${sc}">
          ${ex.status}
        </span>
      </td>
      <td style="font-size:10px;text-align:center">${ex.submittedAt||"—"}</td>
    </tr>`;
  }).join("");

  const reasonDist = {};
  excusesList.forEach(e => { reasonDist[e.reasonCat] = (reasonDist[e.reasonCat]||0)+1; });

  const win = window.open("","_blank","width=1100,height=800");
  if (!win) { alert("يرجى السماح بالنوافذ المنبثقة"); return; }
  win.document.write(`<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="UTF-8"/>
<title>تقرير أعذار الطلاب</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Cairo',sans-serif;background:#fff;color:#1e293b;padding:18px;font-size:12px;}

  /* رأس الصفحة */
  .page-header{display:flex;align-items:center;gap:14px;margin-bottom:16px;padding-bottom:12px;border-bottom:3px double #0d3b6e;}
  .logo-box{width:60px;height:60px;border-radius:12px;background:linear-gradient(135deg,#0d3b6e,#0d9488);display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0;}
  .school-info{flex:1;text-align:center;}
  .school-name{font-size:16px;font-weight:900;color:#0d3b6e;}
  .report-title{font-size:13px;font-weight:700;color:#0d9488;margin-top:2px;}
  .report-date{font-size:11px;color:#64748b;margin-top:2px;}

  /* إحصائيات */
  .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px;}
  .stat{text-align:center;padding:10px;border-radius:10px;border:2px solid;}

  /* الجدول */
  table{width:100%;border-collapse:collapse;margin-bottom:12px;font-size:11px;}
  th{background:#0d3b6e;color:#fff;padding:7px 8px;text-align:right;font-weight:700;border:1px solid #0d3b6e;}
  td{padding:6px 8px;border:1px solid #cbd5e1;vertical-align:middle;}
  tr:nth-child(even) td{background:#f8fafc;}
  tr:hover td{background:#f0fdfa;}

  /* توزيع الأسباب */
  .dist{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;}
  .dist-item{padding:6px 12px;border-radius:20px;background:#f0fdfa;border:1px solid #86efac;font-size:11px;font-weight:700;color:#0d9488;}

  /* توقيعات */
  .sigs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;margin-top:28px;}
  .sig{text-align:center;border-top:2px solid #1e293b;padding-top:8px;}

  .footer{text-align:center;margin-top:16px;font-size:10px;color:#94a3b8;border-top:1px dashed #e2e8f0;padding-top:8px;}
  @media print{body{padding:0;}@page{size:A4 landscape;margin:10mm;}th{-webkit-print-color-adjust:exact;print-color-adjust:exact;}}
</style>
</head>
<body>

<div class="page-header">
  <div class="logo-box">🏫</div>
  <div class="school-info">
    <div class="school-name">${SP.name}</div>
    <div class="report-title">تقرير أعذار غياب الطلاب</div>
    <div class="report-date">تاريخ الطباعة: ${new Date().toLocaleDateString("ar-SA")} | إجمالي السجلات: ${excusesList.length}</div>
  </div>
</div>

<div class="stats">
  <div class="stat" style="border-color:#7c3aed;background:#faf5ff">
    <div style="font-size:24px;font-weight:900;color:#7c3aed">${counts.total}</div>
    <div style="font-size:11px;color:#64748b">إجمالي الأعذار</div>
  </div>
  <div class="stat" style="border-color:#d97706;background:#fffbeb">
    <div style="font-size:24px;font-weight:900;color:#d97706">${counts.pending}</div>
    <div style="font-size:11px;color:#64748b">قيد المراجعة</div>
  </div>
  <div class="stat" style="border-color:#059669;background:#f0fdf4">
    <div style="font-size:24px;font-weight:900;color:#059669">${counts.accepted}</div>
    <div style="font-size:11px;color:#64748b">مقبول</div>
  </div>
  <div class="stat" style="border-color:#dc2626;background:#fef2f2">
    <div style="font-size:24px;font-weight:900;color:#dc2626">${counts.rejected}</div>
    <div style="font-size:11px;color:#64748b">مرفوض</div>
  </div>
</div>

<div style="margin-bottom:10px">
  <div style="font-size:12px;font-weight:900;color:#0d3b6e;margin-bottom:6px">📊 توزيع أسباب الغياب:</div>
  <div class="dist">
    ${Object.entries(reasonDist).sort((a,b)=>b[1]-a[1]).map(([r,c])=>
      `<span class="dist-item">${r}: ${c} عذر</span>`
    ).join("")}
  </div>
</div>

<table>
  <thead>
    <tr>
      <th style="width:28px;text-align:center">م</th>
      <th>اسم الطالب</th>
      <th style="width:70px;text-align:center">الصف</th>
      <th style="width:110px">سبب الغياب</th>
      <th style="width:120px">يوم / التاريخ</th>
      <th>ولي الأمر</th>
      <th style="width:90px">الجوال</th>
      <th style="width:90px;text-align:center">الحالة</th>
      <th style="width:80px;text-align:center">تاريخ الإرسال</th>
    </tr>
  </thead>
  <tbody>${rows}</tbody>
</table>

<div class="sigs">
  <div class="sig">
    <div style="font-size:11px;color:#64748b;margin-bottom:4px">المشرف التربوي</div>
    <div style="height:30px"></div>
    <div style="font-size:10px;color:#94a3b8">الاسم والتوقيع</div>
  </div>
  <div class="sig">
    <div style="font-size:11px;color:#64748b;margin-bottom:4px">مدير المدرسة</div>
    <div style="font-size:13px;font-weight:900;color:#0d3b6e;margin:6px 0">${SP.principalShort}</div>
    <div style="font-size:10px;color:#94a3b8">الاسم والتوقيع</div>
  </div>
  <div class="sig">
    <div style="font-size:11px;color:#64748b;margin-bottom:4px">التاريخ</div>
    <div style="font-size:13px;font-weight:900;color:#0d3b6e;margin:6px 0">${new Date().toLocaleDateString("ar-SA")}</div>
    <div style="font-size:10px;color:#94a3b8">هـ / م</div>
  </div>
</div>

<div class="footer">${SP.name} — تقرير أعذار الطلاب</div>
<script>window.onload=()=>{window.print();}<\/script>
</body></html>`);
  win.document.close();
}

async function lgExcDecide(x, quiet) { if (!x || !x.studentId) return; const dk = lgIso(x.absenceDateM); const ok = x.status === "مقبول", no = x.status === "مرفوض"; if (!ok && !no) return;
  if (dk) await absxSyncExc({ sid: x.studentId, from: dk, to: dk, status: ok ? "ok" : "no", id: "L" + x.id }, "الإدارة");
  if (quiet) return; pushSend({ to: { uids: ["s_" + x.studentId] }, title: ok ? "✅ قُبل عذر الغياب" : "❌ لم يُقبل عذر الغياب", body: `${x.studentName} — غياب ${x.absenceDay || ""} ${x.absenceDateH || x.absenceDateM || ""}${x.adminReply ? ` • ${x.adminReply}` : ""}${ok ? " • احتُسب الغياب بعذر" : ""}`, url: "/#excuses", urlS: "/#excuses", tag: "exc-" + x.id, by: "الإدارة" }); }

function LgExcHistory({ student, year }) {
  const [L, setL] = useState(null);
  useEffect(() => { (async () => { const [a, b] = await Promise.all([maGet(`school-excuses-${year}`), maGet(`school-excuses-${year - 1}`)]); const all = [...Object.values(ptObj(a)), ...Object.values(ptObj(b))].filter(x => x && (String(x.studentId) === String(student.id) || (x.studentName === student.name && x.className === student.className))); setL(all.sort((p, q) => q.id - p.id).slice(0, 20)); })().catch(() => setL([])); }, [student && student.id]);
  const C = { "مقبول": ["✅ مقبول — احتُسب الغياب بعذر", "#d1fae5", "#065f46"], "مرفوض": ["❌ لم يُقبل — يبقى الغياب بدون عذر", "#fee2e2", "#991b1b"] };
  return <div style={{ background: "#fff", borderRadius: 16, border: "1.5px solid #e2e8f0", padding: "12px 14px", marginBottom: 12, display: "grid", gap: 8 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><b style={{ fontSize: 14, color: "#1e293b", flex: 1 }}>📋 أعذاري السابقة وقرار الإدارة</b></div>
    <ExwBanner sid={student.id} />
    <PushBell who={{ uid: "s_" + student.id, n: student.name, r: "s", ck: student.ck }} />
    {L == null ? <div style={{ fontSize: 12.5, color: "#94a3b8", fontWeight: 700 }}>⏳</div> : !L.length ? <div style={{ fontSize: 12.5, color: "#94a3b8", fontWeight: 700 }}>لا توجد أعذار سابقة</div> : L.map(x => { const c = C[x.status] || ["⏳ قيد المراجعة", "#fef3c7", "#92400e"];
      return <div key={x.id} style={{ border: `1.5px solid ${c[1]}`, borderRight: `5px solid ${c[2]}`, borderRadius: 12, padding: "8px 10px", display: "grid", gap: 4 }}>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><b style={{ fontSize: 13 }}>📅 {x.absenceDay} {x.absenceDateH ? `${x.absenceDateH} هـ` : x.absenceDateM}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{x.reasonCat}</span><span style={{ marginRight: "auto", background: c[1], color: c[2], borderRadius: 999, padding: "2px 10px", fontSize: 12, fontWeight: 900 }}>{c[0]}</span></div>
        {x.adminReply ? <div style={{ background: "#f0fdf4", border: "1px dashed #86efac", borderRadius: 10, padding: "6px 10px", fontSize: 13, fontWeight: 800, color: "#14532d" }}>💬 رد الإدارة: {x.adminReply}{x.adminReplyAt ? <small style={{ color: "#64748b", fontWeight: 700 }}> — {x.adminReplyAt}</small> : null}</div> : x.status && x.status !== "قيد المراجعة" ? null : <div style={{ fontSize: 12, color: "#92400e", fontWeight: 700 }}>سيظهر قرار الإدارة وردّها هنا، ويصلك إشعار عند تفعيله</div>}
      </div>; })}
  </div>;
}

function StudentExcusePortal({ onBack, siteFont, isAdmin = false }) {
  // مفتاح العام الدراسي (سنة بدايته) حتى لا تنقسم أعذار العام الواحد عند دخول يناير
  const YEAR_KEY = new Date().getFullYear() - (new Date().getMonth() < 6 ? 1 : 0);
  const SITE_URL = window.location.origin + window.location.pathname;
  const EXCUSE_URL = SITE_URL + "#excuses";

  const [view,        setView]        = useState("login");
  const [student,     setStudent]     = useState(null);
  const [nationalId,  setNationalId]  = useState("");
  const [idError,     setIdError]     = useState("");
  const [excuses,     setExcuses]     = useState([]);
  const [students,    setStudents]    = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [saving,      setSaving]      = useState(false);
  const [adminFilter, setAdminFilter] = useState("all");
  const [adminSearch, setAdminSearch] = useState("");
  const [page,        setPage]        = useState(1);
  const [archiveYear, setArchiveYear] = useState(null);
  const [archiveData, setArchiveData] = useState([]);
  const [copied,      setCopied]      = useState(false);
  const PER_PAGE = 20;
  const xlsRef = useRef();
  // ── إدارة الطلاب ──
  const [showStudentsPanel, setShowStudentsPanel] = useState(false);
  const [showAddStudent,    setShowAddStudent]    = useState(false);
  const [newStudentName,    setNewStudentName]    = useState("");
  const [newStudentId,      setNewStudentId]      = useState("");
  const [newStudentClass,   setNewStudentClass]   = useState("");
  const [studentSearch,     setStudentSearch]     = useState("");
  const [studentClassFilter,setStudentClassFilter]= useState("all");

  // ── نموذج العذر ──
  const [excuseType,    setExcuseType]    = useState("text");
  const [absenceDay,    setAbsenceDay]    = useState("");  // اليوم
  const [absenceDateH,  setAbsenceDateH]  = useState("");  // هجري
  const [absenceDateM,  setAbsenceDateM]  = useState("");  // ميلادي
  const [reason,        setReason]        = useState("");
  const [reasonCat,     setReasonCat]     = useState("مرض");
  const [fileData,      setFileData]      = useState(null);
  const [fileName,      setFileName]      = useState("");
  const [fileSize,      setFileSize]      = useState(0);
  const [parentName,    setParentName]    = useState("");
  const [parentPhone,   setParentPhone]   = useState("");
  const [parentRelation,setParentRelation]= useState("ولي الأمر");

  const REASON_CATS   = ["مرض","ظرف عائلي","سفر","حادث أو إصابة","موعد طبي","وفاة في العائلة","أخرى"];
  const RELATIONS     = ["ولي الأمر","الأب","الأم","الأخ","الأخت","العم","الخال","جهة رسمية","أخرى"];
  const WEEK_DAYS_AR  = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
  const YEAR_KEYS     = [YEAR_KEY, YEAR_KEY - 1, YEAR_KEY - 2];

  // ── إعداد اليوم الحالي ──
  useEffect(() => {
    const today = new Date();
    const dayName = WEEK_DAYS_AR[today.getDay()];
    setAbsenceDay(dayName);
    // تاريخ ميلادي
    const dd = String(today.getDate()).padStart(2,"0");
    const mm = String(today.getMonth()+1).padStart(2,"0");
    const yyyy = today.getFullYear();
    setAbsenceDateM(`${dd}/${mm}/${yyyy}`);
    // تاريخ هجري تقريبي
    try {
      const h = gregorianToHijri(today.getFullYear(), today.getMonth()+1, today.getDate());
      setAbsenceDateH(`${String(h.d).padStart(2,"0")}/${String(h.m).padStart(2,"0")}/${h.y}`);
    } catch {}
  }, []);

  // ── تحميل البيانات ──
  useEffect(() => {
    // الأسماء من الكشوف المشتركة (غياب الحصة الثانية / التأخر الصباحي) — تتحدث تلقائياً
    maGet(MA_ROSTER).then(ros => {
      const arr = [];
      Object.entries(ros && typeof ros === "object" ? ros : {}).forEach(([ck, r]) => maArr(r && r.students).forEach(st => { if (st && st.name) arr.push({ id: st.id, name: st.name, className: maClassName(ck), ck, nh: st.nh || "", nationalId: st.n4 ? "***" + st.n4 : "" }); }));
      if (arr.length) setStudents(arr);
      else DB.get("school-excuse-students", []).then(d => { if (Array.isArray(d)) setStudents(d); });
    });
    if (isAdmin) {
      loadExcuses(YEAR_KEY);
      setView("admin");
    }
  }, []);

  const loadExcuses = async (year) => {
    setLoading(true);
    const data = await DB.get(`school-excuses-${year}`, {});
    const arr = Object.values(data || {}).sort((a, b) => b.id - a.id);
    if (year === YEAR_KEY) { setExcuses(arr); setArchiveYear(null); if (isAdmin) (async () => { for (const x of arr) if (x && (x.status === "مقبول" || x.status === "مرفوض")) await lgExcDecide(x, true); })(); }
    else { setArchiveData(arr); setArchiveYear(year); }
    setLoading(false);
  };

  // ── البحث بالهوية ──
  const handleLogin = async () => {
    setIdError("");
    if (!nationalId.trim()) { setIdError("أدخل رقم هوية الطالب"); return; }
    const nn = licNormId(nationalId);
    if (nn.length >= 9) { const h = await stuHash(nn); const f = students.find(s => s.nh && s.nh === h); if (f) { setStudent({ ...f, nationalId: "***" + nn.slice(-4) }); setView("form"); return; } }
    const query = nationalId.trim().toLowerCase();
    const found = students.find(s =>
      (s.nationalId?.toString().trim().toLowerCase() === query) ||
      (s.id?.toString().trim().toLowerCase() === query)
    );
    if (!found) { setIdError("رقم الهوية غير موجود — تواصل مع إدارة المدرسة"); return; }
    setStudent(found);
    setView("form");
  };

  // ── رفع وضغط الصورة ──
  const handleFile = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    if (file.size > 5 * 1024 * 1024) { alert("الحد الأقصى 5 ميجابايت"); e.target.value=""; return; }
    const reader = new FileReader();
    reader.onload = async (ev) => {
      let data = ev.target.result;
      if (file.type.startsWith("image/")) {
        data = await compressImage(data, 200);
        setFileSize(Math.round(data.length * 0.75 / 1024));
      } else {
        setFileSize(Math.round(file.size / 1024));
      }
      setFileData(data);
      setFileName(file.name);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // ── حفظ العذر ──
  const handleSubmit = async () => {
    if (!absenceDay) { alert("اختر يوم الغياب"); return; }
    if (!absenceDateM) { alert("أدخل تاريخ الغياب"); return; }
    if (!parentName.trim()) { alert("أدخل اسم المُرسِل"); return; }
    if (excuseType === "text" && !reason.trim()) { alert("أدخل نص العذر"); return; }
    if (excuseType !== "text" && !fileData) { alert("يرجى إرفاق الملف"); return; }
    setSaving(true);
    { const dk0 = lgIso(absenceDateM); const dupM = await excDupCheck(student.id || student.nationalId, student.name, dk0 ? [dk0] : []).catch(() => ""); if (dupM) { setSaving(false); alert("⚠️ " + dupM); return; } }
    const id = Date.now();
    const rec = {
      id,
      studentId:     student.id || student.nationalId,
      studentName:   student.name,
      nationalId:    student.nationalId || student.id,
      className:     student.className || "",
      absenceDay,
      absenceDateH,
      absenceDateM,
      reasonCat,
      reason:        excuseType === "text" ? reason : "",
      excuseType,
      fileName:      excuseType !== "text" ? fileName : "",
      fileData:      excuseType !== "text" ? fileData : "",
      fileSizeKB:    fileSize,
      parentName,
      parentPhone,
      parentRelation,
      status:        "قيد المراجعة",
      submittedAt:   new Date().toLocaleDateString("ar-SA"),
      year:          YEAR_KEY,
    };
    const key = `school-excuses-${YEAR_KEY}`;
    const existing = await DB.get(key, {});
    await DB.set(key, { ...existing, [id]: rec });
    setExcuses(prev => [rec, ...prev]);
    setSaving(false);
    setView("success");
  };

  const [adminReplyDraft, setAdminReplyDraft] = useState({}); // { [excuseId]: "نص الرد" }
  const [replyOpen,       setReplyOpen]       = useState({}); // { [excuseId]: bool }

  // ── طباعة عذر فردي ──
  const printExcuse = (ex) => {
    const sc = statusColor(ex.status);
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8">
    <title>عذر ${ex.studentName}</title>
    <style>
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Noto Sans Arabic',Arial,sans-serif;direction:rtl;background:#fff;color:#111;padding:32px}
      .school{text-align:center;font-size:12px;color:#555;margin-bottom:4px}
      h1{text-align:center;font-size:20px;font-weight:900;color:#1e3a5f;margin-bottom:18px;border-bottom:3px solid #1d4ed8;padding-bottom:10px}
      .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px}
      .field{background:#f8fafc;border-radius:8px;padding:10px 14px;border:1px solid #e2e8f0}
      .label{font-size:10px;font-weight:700;color:#64748b;margin-bottom:4px}
      .val{font-size:14px;font-weight:800;color:#1e293b}
      .reason-box{background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:14px;margin-bottom:16px}
      .status{display:inline-block;padding:4px 14px;border-radius:20px;font-size:13px;font-weight:800;
              background:${sc.bg};color:${sc.color};border:1px solid ${sc.border}}
      .admin-reply{background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:14px;margin-bottom:16px}
      .sig{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:40px;text-align:center;font-size:12px;color:#374151}
      .sig-line{border-top:1.5px solid #374151;padding-top:8px;margin-top:28px;font-weight:700}
      @media print{@page{size:A4;margin:2cm}body{padding:0}}
    </style></head><body>
    <div class="school">إدارة تعليم ${SP.city} — ${SP.name}</div>
    <h1>📋 نموذج عذر طالب</h1>
    <div class="grid">
      <div class="field"><div class="label">👤 اسم الطالب</div><div class="val">${ex.studentName}</div></div>
      <div class="field"><div class="label">🪪 رقم الهوية</div><div class="val" style="font-family:monospace">${ex.nationalId}</div></div>
      <div class="field"><div class="label">🏫 الفصل</div><div class="val">${ex.className||"—"}</div></div>
      <div class="field"><div class="label">📅 يوم الغياب</div><div class="val">${ex.absenceDay}</div></div>
      <div class="field"><div class="label">🌙 التاريخ الهجري</div><div class="val">${ex.absenceDateH} هـ</div></div>
      <div class="field"><div class="label">☀️ التاريخ الميلادي</div><div class="val">${ex.absenceDateM} م</div></div>
      <div class="field"><div class="label">👤 مقدّم العذر</div><div class="val">${ex.parentRelation||"ولي الأمر"}: ${ex.parentName}</div></div>
      <div class="field"><div class="label">📱 الجوال</div><div class="val">${ex.parentPhone||"—"}</div></div>
    </div>
    <div class="reason-box">
      <div class="label" style="margin-bottom:8px">📝 سبب الغياب — ${ex.reasonCat}</div>
      <div style="font-size:14px;line-height:1.9;color:#1e3a5f">${ex.reason || "(مرفق ملف)"}</div>
    </div>
    <div style="margin-bottom:16px">
      <span class="label" style="margin-left:8px">الحالة:</span>
      <span class="status">${ex.status}</span>
      <span style="font-size:11px;color:#94a3b8;margin-right:12px">تقديم: ${ex.submittedAt}</span>
    </div>
    ${ex.adminReply ? `<div class="admin-reply">
      <div class="label" style="margin-bottom:6px;color:#065f46">📌 رد الإدارة — ${ex.adminReplyAt||""}</div>
      <div style="font-size:14px;line-height:1.9;color:#065f46;font-weight:700">${ex.adminReply}</div>
    </div>` : ""}
    <div class="sig">
      <div><div class="sig-line">توقيع ولي الأمر</div></div>
      <div><div class="sig-line">مدير المدرسة<br>${SP.principal}</div></div>
    </div>
    <script>window.onload=()=>window.print()</script>
    </body></html>`);
  };

  // ── أرشفة أعذار الأسبوع ──
  const archiveWeekExcuses = async () => {
    const list = archiveYear ? archiveData : excuses;
    if (list.length === 0) { alert("لا توجد أعذار للأرشفة"); return; }
    const weekNums = [...new Set(list.map(ex => {
      const d = ex.absenceDateM?.split("/")||[];
      return d.length===3 ? `${d[2]}-W${Math.ceil(parseInt(d[0])/7)}` : "غير محدد";
    }))].join(", ");
    if (!window.confirm(`أرشفة الأعذار الحالية (${list.length} عذر) كأسبوع مؤرشف؟\nنطاق التواريخ: ${weekNums}\n\n⚠️ الأعذار لن تُحذف — ستظل موجودة.`)) return;
    const archKey = `school-excuses-archive-${Date.now()}`;
    await DB.set(archKey, { archivedAt: new Date().toLocaleDateString("ar-SA"), excuses: list });
    alert("✅ تمت أرشفة الأعذار بنجاح! يمكن استردادها من Firebase بالمفتاح:\n" + archKey);
  };

  // ── حفظ رد الإدارة ──
  const saveAdminReply = async (excuseId) => {
    const txt = (adminReplyDraft[excuseId]||"").trim();
    if (!txt) { alert("أدخل نص الرد أولاً"); return; }
    const key = `school-excuses-${archiveYear || YEAR_KEY}`;
    const existing = await DB.get(key, {});
    if (existing[excuseId]) {
      existing[excuseId].adminReply   = txt;
      existing[excuseId].adminReplyAt = new Date().toLocaleDateString("ar-SA");
      await DB.set(key, existing);
      const x = existing[excuseId]; if (x.studentId) pushSend({ to: { uids: ["s_" + x.studentId] }, title: "💬 رد الإدارة على عذر الغياب", body: `${x.studentName}: ${txt}`, url: "/#excuses", urlS: "/#excuses", tag: "exc-" + x.id, by: "الإدارة" });
    }
    const upd = ex => ex.id === excuseId ? { ...ex, adminReply: txt, adminReplyAt: new Date().toLocaleDateString("ar-SA") } : ex;
    if (archiveYear) setArchiveData(prev => prev.map(upd));
    else setExcuses(prev => prev.map(upd));
    setReplyOpen(p => ({ ...p, [excuseId]: false }));
    setAdminReplyDraft(p => ({ ...p, [excuseId]: "" }));
    alert("✅ تم حفظ رد الإدارة");
  };

  // ── نسخ الرابط ──
  const copyLink = () => {
    navigator.clipboard.writeText(EXCUSE_URL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  // ── تحديث حالة ──
  const updateStatus = async (excuseId, newStatus) => {
    const key = `school-excuses-${archiveYear || YEAR_KEY}`;
    const existing = await DB.get(key, {});
    if (existing[excuseId]) { existing[excuseId].status = newStatus; existing[excuseId].decidedAt = Date.now(); await DB.set(key, existing); lgExcDecide(existing[excuseId]); }
    const update = ex => ex.id === excuseId ? { ...ex, status: newStatus, decidedAt: Date.now() } : ex;
    if (archiveYear) setArchiveData(prev => prev.map(update));
    else setExcuses(prev => prev.map(update));
  };

  const deleteAllExcuses = async () => {
    const key = `school-excuses-${archiveYear || YEAR_KEY}`;
    const n = (archiveYear ? archiveData : excuses).length;
    if (!n) { alert("لا توجد أعذار للمسح"); return; }
    if (!window.confirm(`⚠️ مسح جميع الأعذار (${n} عذر) لعام ${archiveYear || YEAR_KEY} نهائياً؟`)) return;
    if (!window.confirm("تأكيد أخير: لا يمكن التراجع عن المسح. متابعة؟")) return;
    await DB.set(key, {});
    if (archiveYear) setArchiveData([]); else setExcuses([]);
    alert("🗑 تم مسح جميع الأعذار");
  };
  const deleteExcuse = async (excuseId) => {
    const ex0 = (archiveYear ? archiveData : excuses).find(x => x.id === excuseId);
    if (!window.confirm(`حذف عذر الطالب «${ex0?.studentName || ""}» نهائياً؟`)) return;
    const key = `school-excuses-${archiveYear || YEAR_KEY}`;
    const existing = await DB.get(key, {});
    delete existing[excuseId];
    await DB.set(key, existing);
    const filter = ex => ex.id !== excuseId;
    if (archiveYear) setArchiveData(prev => prev.filter(filter));
    else setExcuses(prev => prev.filter(filter));
  };

  const handleXLS = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try {
      await loadXLSX();
      const buf = await file.arrayBuffer();
      const wb = window.XLSX.read(buf);
      const imported = [];

      wb.SheetNames.forEach((sheetName, sheetIdx) => {
        const ws = wb.Sheets[sheetName];
        const rows = window.XLSX.utils.sheet_to_json(ws, { header:1, defval:"" });

        // ── اكتشاف تلقائي لصف الهيدر ──
        // نبحث عن صف يحتوي على "الاسم" أو "اسم" أو "name" أو نصف بيانات رقمية
        let dataStartRow = 1; // افتراضي: بداية من الصف الثاني
        let nameCol = 0, idCol = 1, classCol = 2;

        for (let i = 0; i < Math.min(rows.length, 25); i++) {
          const row = rows[i];
          const vals = row.map(v => String(v||"").trim());
          // البحث عن صف الهيدر
          const nameIdx = vals.findIndex(v => v === "الاسم" || v.toLowerCase() === "name");
          const idIdx   = vals.findIndex(v => v.includes("هوية") || v.includes("سجل") || v.includes("id") || v.toLowerCase().includes("national"));
          if (nameIdx !== -1) {
            nameCol = nameIdx;
            if (idIdx !== -1) idCol = idIdx;
            // البحث عن عمود الفصل
            const clsIdx = vals.findIndex(v => v.includes("فصل") || v.includes("class") || v.includes("شعبة"));
            if (clsIdx !== -1) classCol = clsIdx;
            dataStartRow = i + 1;
            break;
          }
        }

        // ── استخراج اسم الفصل من رأس الكشف الرسمي ──
        // في كشوف وزارة التعليم: الصف الدراسي في الصف الثاني عمود B (index 1,1)
        // رقم الفصل في الصف الثامن عمود B (index 7,1)
        const gradeLevel  = String((rows[1]||[])[1]||"").trim().replace(/nan/g,"");
        const classNumber = String((rows[7]||[])[1]||"").trim().replace(/nan/g,"");
        let detectedClass;
        if (gradeLevel && classNumber && classNumber !== "الكل") {
          detectedClass = `${gradeLevel} - ${classNumber}`;
        } else if (gradeLevel) {
          // إذا كان "الكل" نعطي رقم تسلسلي للفصل
          const sheetNum = wb.SheetNames.indexOf(sheetName) + 1;
          detectedClass = `${gradeLevel} - فصل ${sheetNum}`;
        } else {
          detectedClass = sheetName;
        }

        rows.forEach((row, i) => {
          if (i < dataStartRow) return;
          const name  = String(row[nameCol]||"").trim();
          const natId = String(row[idCol]||"").trim().replace(/[^0-9a-zA-Z]/g,"");
          // محاولة قراءة الفصل من العمود أو استخدام المكتشف
          const cls   = classCol < row.length ? String(row[classCol]||"").trim() : "";
          const finalClass = (cls && cls !== name && cls !== natId && cls.length > 0) ? cls : detectedClass;

          // تجاهل الصفوف الفارغة أو التي تحتوي على نصوص هيدر
          if (!name || name === "الاسم" || name.length < 2) return;
          // تجاهل الصفوف التي ليس فيها هوية صالحة
          if (!natId || natId.length < 4) return;

          imported.push({
            id: natId,
            name,
            nationalId: natId,
            className: finalClass
          });
        });
      });

      if (imported.length) {
        const merged = [...students];
        let added = 0;
        imported.forEach(ns => {
          if (!merged.find(s => s.nationalId === ns.nationalId)) {
            merged.push(ns);
            added++;
          }
        });
        setStudents(merged);
        await DB.set("school-excuse-students", merged);
        alert(`✅ تم استيراد ${added} طالب جديد من ${wb.SheetNames.length} شيت\nإجمالي الطلاب: ${merged.length}`);
      } else {
        alert("⚠️ لم يتم العثور على بيانات طلاب في الملف");
      }
    } catch(err) { alert("خطأ في قراءة الملف: " + err.message); }
    e.target.value = "";
  };

  // ── إضافة طالب يدوياً ──
  const addStudentManually = async () => {
    if (!newStudentName.trim()) { alert("أدخل اسم الطالب"); return; }
    if (!newStudentId.trim())   { alert("أدخل رقم الهوية"); return; }
    if (students.find(s => s.nationalId?.toString().trim() === newStudentId.trim())) {
      alert("رقم الهوية موجود مسبقاً"); return;
    }
    const ns = { id: newStudentId.trim(), name: newStudentName.trim(),
                  nationalId: newStudentId.trim(), className: newStudentClass.trim() };
    const merged = [...students, ns];
    setStudents(merged);
    await DB.set("school-excuse-students", merged);
    setNewStudentName(""); setNewStudentId(""); setNewStudentClass("");
    setShowAddStudent(false);
    alert("✅ تمت إضافة الطالب بنجاح");
  };

  // ── حذف طالب ──
  const deleteStudent = async (sid) => {
    if (students.some(s => s.ck)) { alert("الأسماء تُدار من كشوف الفصول المشتركة: «سجل التأخر الصباحي ← الفصول» — اضغط على الفصل لتعديل الطالب أو حذفه"); return; }
    if (!window.confirm("حذف هذا الطالب؟")) return;
    const merged = students.filter(s => s.id !== sid && s.nationalId !== sid);
    setStudents(merged);
    await DB.set("school-excuse-students", merged);
  };

  // ── تصدير الطلاب Excel مصنّف حسب الفصل ──
  const exportStudentsExcel = async () => {
    await loadXLSX();
    const wb = window.XLSX.utils.book_new();
    // فصل الطلاب حسب الفصل
    const classes = {};
    students.forEach(s => {
      const cls = s.className?.trim() || "غير محدد";
      if (!classes[cls]) classes[cls] = [];
      classes[cls].push(s);
    });
    // ورقة كاملة
    const allRows = [["الاسم","رقم الهوية","الفصل"]];
    students.forEach(s => allRows.push([s.name||"", s.nationalId||s.id||"", s.className||""]));
    window.XLSX.utils.book_append_sheet(wb, window.XLSX.utils.aoa_to_sheet(allRows), "كل الطلاب");
    // ورقة لكل فصل
    Object.entries(classes).forEach(([cls, arr]) => {
      const rows = [["الاسم","رقم الهوية","الفصل"]];
      arr.forEach(s => rows.push([s.name||"", s.nationalId||s.id||"", s.className||""]));
      const safeName = cls.replace(/[\/\\?*\[\]]/g,"").slice(0,31);
      window.XLSX.utils.book_append_sheet(wb, window.XLSX.utils.aoa_to_sheet(rows), safeName);
    });
    window.XLSX.writeFile(wb, `طلاب_الأعذار_${new Date().getFullYear()}.xlsx`);
  };

  const statusColor = (s) => ({
    "قيد المراجعة": { bg:"#fef3c7", color:"#92400e", border:"#fde68a" },
    "مقبول":        { bg:"#d1fae5", color:"#065f46",  border:"#6ee7b7" },
    "مرفوض":        { bg:"#fee2e2", color:"#991b1b",  border:"#fca5a5" },
  }[s] || { bg:"#f3f4f6", color:"#374151", border:"#e5e7eb" });

  const currentList = archiveYear ? archiveData : excuses;
  const filteredExcuses = currentList.filter(ex => {
    if (adminFilter === "pending")  return ex.status === "قيد المراجعة";
    if (adminFilter === "accepted") return ex.status === "مقبول";
    if (adminFilter === "rejected") return ex.status === "مرفوض";
    return true;
  }).filter(ex =>
    !adminSearch || ex.studentName?.includes(adminSearch) || ex.nationalId?.includes(adminSearch)
  );

  const totalPages = Math.ceil(filteredExcuses.length / PER_PAGE);
  const pageData   = filteredExcuses.slice((page-1)*PER_PAGE, page*PER_PAGE);
  const counts = {
    all:      currentList.length,
    pending:  currentList.filter(ex=>ex.status==="قيد المراجعة").length,
    accepted: currentList.filter(ex=>ex.status==="مقبول").length,
    rejected: currentList.filter(ex=>ex.status==="مرفوض").length,
  };
  const totalSizeKB = Math.round(currentList.reduce((s,ex)=>s+(ex.fileSizeKB||0)+1,0));

  const S = {
    page:  { minHeight:"100vh", background:"#f0f4f8", fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif", direction:"rtl" },
    card:  { background:"#fff", borderRadius:16, boxShadow:"0 4px 20px rgba(0,0,0,0.07)", border:"1px solid #e2e8f0" },
    hdr:   { background:"linear-gradient(135deg,#1e3a5f 0%,#1d4ed8 60%,#0e7c7b 100%)", color:"#fff",
              padding:"14px 18px", display:"flex", alignItems:"center", gap:10, flexWrap:"wrap",
              position:"sticky", top:0, zIndex:50, boxShadow:"0 2px 12px rgba(0,0,0,0.2)" },
    btn:   { padding:"10px 20px", borderRadius:12, border:"none", fontWeight:900, fontSize:13,
              cursor:"pointer", fontFamily:"'Cairo',sans-serif", transition:"all .15s" },
    input: { width:"100%", padding:"11px 14px", border:"1.5px solid #e2e8f0", borderRadius:10,
              fontFamily:"'Cairo',sans-serif", fontSize:14, color:"#1e293b", outline:"none",
              background:"#f8fafc", direction:"rtl", boxSizing:"border-box" },
    select:{ width:"100%", padding:"11px 14px", border:"1.5px solid #e2e8f0", borderRadius:10,
              fontFamily:"'Cairo',sans-serif", fontSize:14, color:"#1e293b", outline:"none",
              background:"#f8fafc", direction:"rtl", cursor:"pointer" },
  };

  // ═══ لوحة الإدارة ═══
  if (view === "admin") {
    return (
      <div style={S.page}>
        <div style={S.hdr}>
          {onBack && <button onClick={onBack} style={{ background:"rgba(255,255,255,0.15)", border:"none",
            borderRadius:10, color:"#fff", fontWeight:800, fontSize:12, padding:"6px 12px",
            cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>← رجوع</button>}
          <span style={{ fontSize:22 }}>📋</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:900, fontSize:15 }}>إدارة أعذار الطلاب</div>
            <div style={{ opacity:.7, fontSize:11 }}>
              {archiveYear ? `أرشيف ${archiveYear}-${archiveYear + 1}` : `العام الدراسي ${YEAR_KEY}-${YEAR_KEY + 1}`} · {totalSizeKB}KB
            </div>
          </div>
          <button onClick={()=>printAllExcuses(filteredExcuses)}
            style={{ ...S.btn, background:"rgba(255,255,255,0.2)", color:"#fff", fontSize:11, padding:"7px 12px",
                     border:"1px solid rgba(255,255,255,0.3)" }}>
            🖨️ طباعة الكل
          </button>
          <button onClick={archiveWeekExcuses}
            style={{ ...S.btn, background:"rgba(255,255,255,0.2)", color:"#fff", fontSize:11, padding:"7px 12px",
                     border:"1px solid rgba(255,255,255,0.3)" }}>
            🗂️ أرشفة الأسبوع
          </button>
          {/* زر نسخ الرابط */}
          <button onClick={copyLink}
            style={{ ...S.btn, background: copied ? "rgba(110,231,183,0.3)" : "rgba(255,255,255,0.15)",
                     color:"#fff", fontSize:11, padding:"7px 12px",
                     border:"1px solid rgba(255,255,255,0.3)" }}>
            {copied ? "✅ تم النسخ" : "🔗 نسخ رابط الأعذار"}
          </button>
          <select value={archiveYear || YEAR_KEY} onChange={e => loadExcuses(Number(e.target.value))}
            style={{ padding:"6px 10px", borderRadius:8, border:"1px solid rgba(255,255,255,0.3)",
                     background:"rgba(255,255,255,0.15)", color:"#fff",
                     fontFamily:"'Cairo',sans-serif", fontSize:12, cursor:"pointer" }}>
            {YEAR_KEYS.map(y => <option key={y} value={y} style={{ background:"#1e3a5f" }}>
              {y === YEAR_KEY ? `${y}-${y + 1} (الحالي)` : `${y}-${y + 1} (أرشيف)`}
            </option>)}
          </select>
          <span style={{ ...S.btn, background:"rgba(16,185,129,0.25)", color:"#fff", fontSize:11, padding:"7px 12px", cursor:"default" }} title="الأسماء تُحدَّث تلقائياً من كشوف الفصول المشتركة">
            🔄 الأسماء من كشوف الفصول
          </span>
          <button onClick={deleteAllExcuses}
            style={{ ...S.btn, background:"rgba(239,68,68,0.3)", color:"#fff", fontSize:11, padding:"7px 12px", border:"1px solid rgba(254,202,202,0.6)" }}>
            🗑 مسح جميع الأعذار
          </button>
          {/* أيقونة عرض الطلاب */}
          <button onClick={()=>{ setShowStudentsPanel(v=>!v); setShowAddStudent(false); }}
            style={{ ...S.btn, background: showStudentsPanel ? "rgba(110,231,183,0.35)" : "rgba(255,255,255,0.2)",
                     color:"#fff", fontSize:11, padding:"7px 12px",
                     border: showStudentsPanel ? "1.5px solid #6ee7b7" : "1px solid rgba(255,255,255,0.3)" }}>
            👥 الطلاب ({students.length})
          </button>
          {/* أيقونة إضافة طالب */}
          <button onClick={()=>{ if (students.some(s => s.ck)) { alert("لإضافة طالب: «سجل التأخر الصباحي ← الفصول» ← اضغط على الفصل ← إضافة — يظهر هنا تلقائياً"); return; } setShowAddStudent(v=>!v); setShowStudentsPanel(false); }}
            style={{ ...S.btn, background: showAddStudent ? "rgba(253,224,71,0.35)" : "rgba(255,255,255,0.2)",
                     color:"#fff", fontSize:11, padding:"7px 12px",
                     border: showAddStudent ? "1.5px solid #fde047" : "1px solid rgba(255,255,255,0.3)" }}>
            ➕ إضافة طالب
          </button>
          <input ref={xlsRef} type="file" accept=".xlsx,.xls,.csv" style={{ display:"none" }} onChange={handleXLS} />
        </div>

        <div style={{ maxWidth:1000, margin:"0 auto", padding:"14px 12px 60px" }}>

          {/* ─── لوحة عرض الطلاب ─── */}
          {showStudentsPanel && (() => {
            const classes = [...new Set(students.map(s => s.className?.trim()||"غير محدد"))].sort();
            const filtered = students.filter(s => {
              const matchClass = studentClassFilter === "all" || (s.className?.trim()||"غير محدد") === studentClassFilter;
              const matchSearch = !studentSearch || s.name?.includes(studentSearch) || (s.nationalId||s.id)?.includes(studentSearch);
              return matchClass && matchSearch;
            });
            return (
              <div style={{ ...S.card, marginBottom:14, overflow:"hidden" }}>
                <div style={{ background:"linear-gradient(135deg,#1e3a5f,#0e7c7b)", padding:"12px 16px",
                  display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
                  <span style={{ fontSize:20 }}>👥</span>
                  <div style={{ flex:1, color:"#fff", fontWeight:900, fontSize:14 }}>
                    قائمة الطلاب — {students.length} طالب
                  </div>
                  <button onClick={exportStudentsExcel}
                    style={{ ...S.btn, background:"rgba(255,255,255,0.2)", color:"#fff", fontSize:11, padding:"6px 12px" }}>
                    📊 تصدير Excel مصنّف
                  </button>
                  <button onClick={()=>setShowStudentsPanel(false)}
                    style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:8,
                             color:"#fff", fontSize:16, width:28, height:28, cursor:"pointer",
                             display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
                </div>
                <div style={{ padding:"12px 14px" }}>
                  <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:10 }}>
                    <input value={studentSearch} onChange={e=>setStudentSearch(e.target.value)}
                      placeholder="🔍 بحث بالاسم أو الهوية"
                      style={{ ...S.input, flex:"1 1 160px", fontSize:12 }} />
                    <select value={studentClassFilter} onChange={e=>setStudentClassFilter(e.target.value)}
                      style={{ ...S.select, flex:"0 0 120px", fontSize:12 }}>
                      <option value="all">كل الفصول ({students.length})</option>
                      {classes.map(c => <option key={c} value={c}>{c} ({students.filter(s=>(s.className?.trim()||"غير محدد")===c).length})</option>)}
                    </select>
                  </div>
                  {filtered.length === 0 ? (
                    <div style={{ textAlign:"center", padding:"24px", color:"#94a3b8", fontSize:13 }}>لا يوجد طلاب</div>
                  ) : (
                    <div style={{ maxHeight:320, overflowY:"auto" }}>
                      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12.5 }}>
                        <thead>
                          <tr style={{ background:"#f1f5f9", borderBottom:"2px solid #e2e8f0" }}>
                            <th style={{ padding:"8px 10px", textAlign:"right", fontWeight:800, color:"#475569" }}>#</th>
                            <th style={{ padding:"8px 10px", textAlign:"right", fontWeight:800, color:"#475569" }}>الاسم</th>
                            <th style={{ padding:"8px 10px", textAlign:"right", fontWeight:800, color:"#475569" }}>🪪 رقم الهوية</th>
                            <th style={{ padding:"8px 10px", textAlign:"right", fontWeight:800, color:"#475569" }}>🏫 الفصل</th>
                            <th style={{ padding:"8px 10px", textAlign:"center", fontWeight:800, color:"#475569" }}>حذف</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filtered.map((s,i) => (
                            <tr key={s.id||s.nationalId} style={{ borderBottom:"1px solid #f1f5f9",
                              background: i%2===0 ? "#fff" : "#f8fafc" }}>
                              <td style={{ padding:"7px 10px", color:"#94a3b8", fontWeight:700 }}>{i+1}</td>
                              <td style={{ padding:"7px 10px", fontWeight:700, color:"#1e293b" }}>{s.name}</td>
                              <td style={{ padding:"7px 10px", fontFamily:"monospace", color:"#1d4ed8",
                                fontWeight:700, letterSpacing:1 }}>{s.nationalId||s.id}</td>
                              <td style={{ padding:"7px 10px" }}>
                                <span style={{ background:"#eff6ff", color:"#1d4ed8", padding:"2px 10px",
                                  borderRadius:20, fontWeight:700, fontSize:11 }}>
                                  {s.className||"—"}
                                </span>
                              </td>
                              <td style={{ padding:"7px 10px", textAlign:"center" }}>
                                <button onClick={()=>deleteStudent(s.nationalId||s.id)}
                                  style={{ background:"#fee2e2", border:"none", borderRadius:6, color:"#991b1b",
                                    fontSize:12, padding:"3px 8px", cursor:"pointer" }}>🗑️</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {/* ─── فورم إضافة طالب ─── */}
          {showAddStudent && (
            <div style={{ ...S.card, marginBottom:14, overflow:"hidden" }}>
              <div style={{ background:"linear-gradient(135deg,#065f46,#0d9488)", padding:"12px 16px",
                display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:20 }}>➕</span>
                <div style={{ flex:1, color:"#fff", fontWeight:900, fontSize:14 }}>إضافة طالب جديد</div>
                <button onClick={()=>setShowAddStudent(false)}
                  style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:8,
                           color:"#fff", fontSize:16, width:28, height:28, cursor:"pointer",
                           display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
              </div>
              <div style={{ padding:"16px 14px" }}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:12 }}>
                  <div>
                    <label style={{ fontSize:11.5, fontWeight:700, color:"#64748b", display:"block", marginBottom:5 }}>
                      👤 اسم الطالب *
                    </label>
                    <input value={newStudentName} onChange={e=>setNewStudentName(e.target.value)}
                      placeholder="اسم الطالب الكامل"
                      style={{ ...S.input, fontSize:13 }} />
                  </div>
                  <div>
                    <label style={{ fontSize:11.5, fontWeight:700, color:"#64748b", display:"block", marginBottom:5 }}>
                      🪪 رقم الهوية *
                    </label>
                    <input value={newStudentId} onChange={e=>setNewStudentId(e.target.value)}
                      placeholder="رقم الهوية الوطنية"
                      style={{ ...S.input, fontSize:13, fontFamily:"monospace", letterSpacing:1 }} />
                  </div>
                  <div>
                    <label style={{ fontSize:11.5, fontWeight:700, color:"#64748b", display:"block", marginBottom:5 }}>
                      🏫 الفصل
                    </label>
                    <input value={newStudentClass} onChange={e=>setNewStudentClass(e.target.value)}
                      placeholder="مثال: 1أ / 2ب"
                      style={{ ...S.input, fontSize:13 }} />
                  </div>
                </div>
                <button onClick={addStudentManually}
                  style={{ ...S.btn, background:"linear-gradient(135deg,#065f46,#0d9488)",
                           color:"#fff", fontSize:13, padding:"10px 24px" }}>
                  ✅ إضافة الطالب
                </button>
              </div>
            </div>
          )}

          {/* رابط مستمر */}
          <div style={{ ...S.card, padding:"12px 16px", marginBottom:14,
            background:"linear-gradient(135deg,#eff6ff,#f0fdf4)",
            border:"1.5px solid #93c5fd", display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
            <span style={{ fontSize:18 }}>🔗</span>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:900, fontSize:12.5, color:"#1e3a5f", marginBottom:3 }}>
                الرابط المباشر لبوابة الأعذار — أرسله لأولياء الأمور
              </div>
              <code style={{ fontSize:11.5, color:"#1d4ed8", background:"#dbeafe",
                padding:"3px 8px", borderRadius:6, userSelect:"all" }}>{EXCUSE_URL}</code>
            </div>
            <button onClick={copyLink}
              style={{ ...S.btn, background: copied ? "#d1fae5" : "#1d4ed8",
                       color: copied ? "#065f46" : "#fff", fontSize:12, padding:"8px 16px" }}>
              {copied ? "✅ تم النسخ" : "نسخ الرابط 📋"}
            </button>
          </div>

          {/* إحصائيات */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginBottom:14 }}>
            {[
              { label:"الكل",         n:counts.all,      color:"#1d4ed8", bg:"#eff6ff" },
              { label:"قيد المراجعة", n:counts.pending,  color:"#92400e", bg:"#fef3c7" },
              { label:"مقبول",        n:counts.accepted, color:"#065f46", bg:"#d1fae5" },
              { label:"مرفوض",        n:counts.rejected, color:"#991b1b", bg:"#fee2e2" },
            ].map(s=>(
              <div key={s.label} style={{ ...S.card, padding:"12px 10px", textAlign:"center",
                background:s.bg, border:`1.5px solid ${s.color}33` }}>
                <div style={{ fontSize:26, fontWeight:900, color:s.color }}>{s.n}</div>
                <div style={{ fontSize:10.5, fontWeight:700, color:s.color, marginTop:2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* شريط البحث */}
          <div style={{ ...S.card, padding:"10px 12px", marginBottom:12,
            display:"flex", gap:8, flexWrap:"wrap", alignItems:"center" }}>
            <input value={adminSearch} onChange={e=>{setAdminSearch(e.target.value);setPage(1);}}
              placeholder="🔍 بحث باسم الطالب أو الهوية..."
              style={{ ...S.input, flex:"1 1 180px", fontSize:13 }} />
            <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
              {[["all","الكل"],["pending","مراجعة"],["accepted","مقبول"],["rejected","مرفوض"]].map(([v,l])=>(
                <button key={v} onClick={()=>{setAdminFilter(v);setPage(1);}}
                  style={{ padding:"6px 12px", borderRadius:20, fontSize:11.5, fontWeight:700,
                           cursor:"pointer", border:"1.5px solid",
                           borderColor: adminFilter===v?"#1d4ed8":"#e2e8f0",
                           background:  adminFilter===v?"#1d4ed8":"#f8fafc",
                           color:       adminFilter===v?"#fff":"#64748b",
                           fontFamily:"'Cairo',sans-serif" }}>{l}</button>
              ))}
            </div>
          </div>

          {/* تنسيق Excel */}
          <div style={{ background:"#eff6ff", border:"1px solid #bfdbfe", borderRadius:10,
            padding:"8px 14px", marginBottom:12, fontSize:11.5, color:"#1e40af", fontWeight:600 }}>
            📌 يدعم ملفات كشوف الأسماء الرسمية (متعددة الشيتات) · أو تنسيق بسيط: <strong>عمود أ</strong> الاسم | <strong>عمود ب</strong> رقم الهوية | <strong>عمود ج</strong> الفصل
          </div>

          {/* القائمة */}
          {loading ? (
            <div style={{ textAlign:"center", padding:"40px", color:"#64748b" }}>
              <div style={{ fontSize:30, marginBottom:8 }}>⏳</div><div style={{ fontWeight:700 }}>جارٍ التحميل...</div>
            </div>
          ) : filteredExcuses.length === 0 ? (
            <div style={{ textAlign:"center", padding:"40px", color:"#94a3b8" }}>
              <div style={{ fontSize:38, marginBottom:8 }}>📭</div>
              <div style={{ fontWeight:700, fontSize:13 }}>لا توجد أعذار</div>
            </div>
          ) : (
            <>
              <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:14 }}>
                {pageData.map(ex => {
                  const sc = statusColor(ex.status);
                  return (
                    <div key={ex.id} style={{ ...S.card, padding:"14px", borderRight:`4px solid ${sc.border}` }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:8 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          <div style={{ width:42, height:42, borderRadius:12, flexShrink:0,
                            background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)",
                            display:"flex", alignItems:"center", justifyContent:"center",
                            color:"#fff", fontWeight:900, fontSize:18 }}>
                            {ex.studentName?.charAt(0)||"؟"}
                          </div>
                          <div>
                            <div style={{ fontWeight:900, fontSize:13.5, color:"#1e293b" }}>{ex.studentName}</div>
                            <div style={{ fontSize:11, color:"#64748b", marginTop:1 }}>
                              🪪 {ex.nationalId} · 🏫 {ex.className||"—"} · 📅 {ex.submittedAt}
                            </div>
                          </div>
                        </div>
                        <div style={{ display:"flex", gap:5, flexWrap:"wrap", alignItems:"center" }}>
                          <span style={{ padding:"3px 10px", borderRadius:20, fontSize:11.5, fontWeight:700,
                            background:sc.bg, color:sc.color, border:`1px solid ${sc.border}` }}>
                            {ex.status}
                          </span>
                          {(<>
                            {ex.status !== "مقبول" && <button onClick={()=>updateStatus(ex.id,"مقبول")}
                              style={{ padding:"4px 10px", borderRadius:8, border:"none",
                                       background:"#d1fae5", color:"#065f46", fontWeight:800,
                                       fontSize:11.5, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>✅ قبول</button>}
                            {ex.status !== "مرفوض" && <button onClick={()=>updateStatus(ex.id,"مرفوض")}
                              style={{ padding:"4px 10px", borderRadius:8, border:"none",
                                       background:"#fee2e2", color:"#991b1b", fontWeight:800,
                                       fontSize:11.5, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>❌ رفض</button>}
                          </>)}
                          <button onClick={()=>printExcuse(ex)}
                            style={{ padding:"4px 10px", borderRadius:8, border:"1px solid #e2e8f0",
                                     background:"#f8fafc", color:"#7c3aed", fontWeight:800,
                                     fontSize:11.5, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>🖨️ طباعة</button>
                          <button onClick={()=>setReplyOpen(p=>({...p,[ex.id]:!p[ex.id]}))}
                            style={{ padding:"4px 10px", borderRadius:8, border:"1px solid #bfdbfe",
                                     background: replyOpen[ex.id]?"#dbeafe":"#eff6ff", color:"#1d4ed8",
                                     fontWeight:800, fontSize:11.5, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
                            {ex.adminReply ? "✏️ تعديل الرد" : "💬 رد الإدارة"}
                          </button>
                          <button onClick={()=>deleteExcuse(ex.id)}
                            style={{ padding:"4px 8px", borderRadius:8, border:"1px solid #e2e8f0",
                                     background:"#f8fafc", color:"#94a3b8", fontSize:11.5, cursor:"pointer" }}>🗑️</button>
                        </div>
                      </div>
                      <div style={{ marginTop:10, padding:"10px 12px", background:"#f8fafc",
                        borderRadius:10, border:"1px solid #e2e8f0", fontSize:12 }}>
                        {/* معلومات اليوم والتاريخ */}
                        <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:6,
                          background:"#eff6ff", padding:"6px 10px", borderRadius:8 }}>
                          {ex.absenceDay && <span>📅 <strong>اليوم:</strong> {ex.absenceDay}</span>}
                          {ex.absenceDateH && <span>🌙 {ex.absenceDateH} هـ</span>}
                          {ex.absenceDateM && <span>☀️ {ex.absenceDateM} م</span>}
                        </div>
                        <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:6 }}>
                          <span><strong>السبب:</strong> {ex.reasonCat}</span>
                          {ex.parentName && <span>👤 <strong>{ex.parentRelation||"ولي الأمر"}:</strong> {ex.parentName}</span>}
                          {ex.parentPhone && <span>📱 {ex.parentPhone}</span>}
                          {ex.fileSizeKB > 0 && <span style={{ color:"#94a3b8" }}>({ex.fileSizeKB}KB)</span>}
                        </div>
                        {ex.excuseType === "text" && ex.reason && (
                          <div style={{ color:"#374151", lineHeight:1.8 }}>{ex.reason}</div>
                        )}
                        {ex.excuseType === "image" && ex.fileData && (
                          <img src={ex.fileData} alt="عذر"
                            style={{ maxWidth:"100%", maxHeight:180, borderRadius:8,
                                     border:"1px solid #e2e8f0", cursor:"pointer", marginTop:6 }}
                            onClick={()=>window.open(ex.fileData)} />
                        )}
                        {ex.excuseType === "pdf" && ex.fileData && (
                          <a href={ex.fileData} download={ex.fileName}
                            style={{ display:"inline-flex", alignItems:"center", gap:6, marginTop:6,
                                     padding:"6px 14px", borderRadius:8, background:"#fee2e2",
                                     color:"#991b1b", fontWeight:700, fontSize:12, textDecoration:"none" }}>
                            📄 تنزيل {ex.fileName}
                          </a>
                        )}
                        {/* رد الإدارة الموجود */}
                        {ex.adminReply && (
                          <div style={{ marginTop:10, background:"#f0fdf4", border:"1px solid #86efac",
                            borderRadius:8, padding:"10px 12px" }}>
                            <div style={{ fontSize:11, fontWeight:800, color:"#065f46", marginBottom:4 }}>
                              📌 رد الإدارة — {ex.adminReplyAt}
                            </div>
                            <div style={{ fontSize:13, color:"#065f46", lineHeight:1.8, fontWeight:700 }}>
                              {ex.adminReply}
                            </div>
                          </div>
                        )}
                        {/* نموذج الرد */}
                        {replyOpen[ex.id] && (
                          <div style={{ marginTop:10, background:"#eff6ff", border:"1.5px solid #93c5fd",
                            borderRadius:10, padding:"12px" }}>
                            <div style={{ fontSize:11.5, fontWeight:800, color:"#1d4ed8", marginBottom:8 }}>
                              💬 رد الإدارة على هذا العذر
                            </div>
                            <textarea
                              value={adminReplyDraft[ex.id]||ex.adminReply||""}
                              onChange={e=>setAdminReplyDraft(p=>({...p,[ex.id]:e.target.value}))}
                              placeholder="اكتب رد الإدارة هنا (سيظهر للطالب عند الطباعة)..."
                              rows={3}
                              style={{ width:"100%", padding:"9px 12px", borderRadius:8, border:"1.5px solid #bfdbfe",
                                fontFamily:"'Cairo',sans-serif", fontSize:13, resize:"vertical",
                                outline:"none", boxSizing:"border-box", marginBottom:8 }}
                            />
                            <div style={{ display:"flex", gap:8 }}>
                              <button onClick={()=>saveAdminReply(ex.id)}
                                style={{ padding:"7px 18px", borderRadius:8, border:"none",
                                  background:"#1d4ed8", color:"#fff", fontWeight:800,
                                  fontSize:12, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
                                💾 حفظ الرد
                              </button>
                              <button onClick={()=>setReplyOpen(p=>({...p,[ex.id]:false}))}
                                style={{ padding:"7px 14px", borderRadius:8, border:"1px solid #e2e8f0",
                                  background:"#fff", color:"#64748b", fontWeight:700,
                                  fontSize:12, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
                                إلغاء
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {totalPages > 1 && (
                <div style={{ display:"flex", justifyContent:"center", gap:8, alignItems:"center" }}>
                  <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}
                    style={{ ...S.btn, background:page===1?"#f1f5f9":"#1d4ed8",
                             color:page===1?"#94a3b8":"#fff", padding:"8px 16px", fontSize:12 }}>
                    ← السابق
                  </button>
                  <span style={{ fontSize:12, fontWeight:700, color:"#64748b" }}>
                    {page} / {totalPages} · {filteredExcuses.length} عذر
                  </span>
                  <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}
                    style={{ ...S.btn, background:page===totalPages?"#f1f5f9":"#1d4ed8",
                             color:page===totalPages?"#94a3b8":"#fff", padding:"8px 16px", fontSize:12 }}>
                    التالي →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  // ═══ شاشة النجاح ═══
  if (view === "success") {
    return (
      <div style={{ ...S.page, display:"flex", alignItems:"center", justifyContent:"center", padding:"20px" }}>
        <div style={{ ...S.card, padding:"36px 28px", maxWidth:420, width:"100%", textAlign:"center" }}>
          <div style={{ fontSize:54, marginBottom:12 }}>✅</div>
          <div style={{ fontWeight:900, fontSize:19, color:"#065f46", marginBottom:8 }}>تم تقديم العذر بنجاح</div>
          <div style={{ fontSize:13, color:"#64748b", lineHeight:1.8, marginBottom:20 }}>
            سيتم مراجعته من قِبَل الإدارة في أقرب وقت
          </div>
          {/* ملخص العذر */}
          <div style={{ background:"#f0fdf4", borderRadius:12, padding:"14px",
            border:"1px solid #6ee7b7", textAlign:"right", marginBottom:20 }}>
            <div style={{ fontWeight:900, color:"#1e293b", marginBottom:8 }}>{student?.name}</div>
            <div style={{ fontSize:12, color:"#64748b", lineHeight:2 }}>
              <div>📅 {absenceDay} — {absenceDateH} هـ / {absenceDateM} م</div>
              <div>📌 {reasonCat}</div>
              <div>👤 {parentRelation}: {parentName}</div>
              {parentPhone && <div>📱 {parentPhone}</div>}
            </div>
          </div>
          <button onClick={()=>{ setView("login"); setNationalId(""); setStudent(null);
            setReason(""); setFileData(null); setFileName(""); }}
            style={{ ...S.btn, background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)", color:"#fff", width:"100%" }}>
            ← تقديم عذر آخر
          </button>
          {onBack && <button onClick={onBack}
            style={{ ...S.btn, background:"#f1f5f9", color:"#64748b", width:"100%", marginTop:8, fontSize:12 }}>
            العودة للرئيسية
          </button>}
        </div>
      </div>
    );
  }

  // ═══ نموذج العذر ═══
  if (view === "form" && student) {
    return (
      <div style={S.page}>
        <div style={S.hdr}>
          <button onClick={()=>setView("login")}
            style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:10,
                     color:"#fff", fontWeight:800, fontSize:12, padding:"6px 12px",
                     cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>← رجوع</button>
          <span style={{ fontSize:22 }}>📋</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:900, fontSize:14 }}>نموذج تقديم العذر</div>
            <div style={{ opacity:.7, fontSize:11 }}>{SP.name}</div>
          </div>
        </div>
        <div style={{ maxWidth:600, margin:"0 auto", padding:"14px 12px 60px" }}>

          {/* بيانات الطالب */}
          <div style={{ ...S.card, padding:"13px 16px", marginBottom:12,
            background:"linear-gradient(135deg,#eff6ff,#f0fdf4)", border:"1.5px solid #bfdbfe" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:46, height:46, borderRadius:14, flexShrink:0,
                background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)",
                display:"flex", alignItems:"center", justifyContent:"center",
                color:"#fff", fontWeight:900, fontSize:20 }}>{student.name.charAt(0)}</div>
              <div>
                <div style={{ fontWeight:900, fontSize:14.5, color:"#1e293b" }}>{student.name}</div>
                <div style={{ fontSize:11.5, color:"#64748b" }}>
                  🪪 {student.nationalId||student.id}
                  {student.className ? ` | 🏫 ${student.className}` : ""}
                </div>
              </div>
            </div>
          </div>

          <NoticeBanner k="exc" compact />
          <LgExcHistory student={student} year={YEAR_KEY} />
          {/* ── اليوم والتاريخ ── */}
          <div style={{ ...S.card, padding:"16px", marginBottom:12 }}>
            <div style={{ fontWeight:900, color:"#1e3a5f", fontSize:13.5, marginBottom:12,
              display:"flex", alignItems:"center", gap:8 }}>📅 يوم وتاريخ الغياب</div>

            {/* اليوم */}
            <div style={{ marginBottom:12 }}>
              <label style={{ fontSize:12, fontWeight:700, color:"#64748b", display:"block", marginBottom:5 }}>
                يوم الغياب *
              </label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {WEEK_DAYS_AR.filter(d=>!["الجمعة","السبت"].includes(d)).map(d=>(
                  <button key={d} onClick={()=>setAbsenceDay(d)}
                    style={{ padding:"7px 14px", borderRadius:20, fontSize:12.5, fontWeight:700,
                             cursor:"pointer", border:"1.5px solid",
                             borderColor: absenceDay===d?"#1d4ed8":"#e2e8f0",
                             background:  absenceDay===d?"#1d4ed8":"#f8fafc",
                             color:       absenceDay===d?"#fff":"#374151",
                             fontFamily:"'Cairo',sans-serif" }}>{d}</button>
                ))}
              </div>
            </div>

            {/* التاريخ */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              <div>
                <label style={{ fontSize:12, fontWeight:700, color:"#64748b", display:"block", marginBottom:5 }}>
                  🌙 التاريخ الهجري
                </label>
                <input value={absenceDateH} onChange={e=>setAbsenceDateH(e.target.value)}
                  placeholder="مثال: 14/10/1448"
                  style={{ ...S.input, fontSize:13 }} />
              </div>
              <div>
                <label style={{ fontSize:12, fontWeight:700, color:"#64748b", display:"block", marginBottom:5 }}>
                  ☀️ التاريخ الميلادي
                </label>
                <input value={absenceDateM} onChange={e=>setAbsenceDateM(e.target.value)}
                  placeholder="مثال: 13/04/2026"
                  style={{ ...S.input, fontSize:13 }} />
              </div>
            </div>
          </div>

          {/* ── سبب الغياب ── */}
          <div style={{ ...S.card, padding:"16px", marginBottom:12 }}>
            <div style={{ fontWeight:900, color:"#1e3a5f", fontSize:13.5, marginBottom:12,
              display:"flex", alignItems:"center", gap:8 }}>📌 سبب الغياب</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:14 }}>
              {REASON_CATS.map(r => (
                <button key={r} onClick={()=>setReasonCat(r)}
                  style={{ padding:"6px 13px", borderRadius:20, fontSize:12, fontWeight:700,
                           cursor:"pointer", border:"1.5px solid",
                           borderColor: reasonCat===r?"#1d4ed8":"#e2e8f0",
                           background:  reasonCat===r?"#1d4ed8":"#f8fafc",
                           color:       reasonCat===r?"#fff":"#374151",
                           fontFamily:"'Cairo',sans-serif" }}>{r}</button>
              ))}
            </div>
          </div>

          {/* ── إرفاق العذر ── */}
          <div style={{ ...S.card, padding:"16px", marginBottom:12 }}>
            <div style={{ fontWeight:900, color:"#1e3a5f", fontSize:13.5, marginBottom:12,
              display:"flex", alignItems:"center", gap:8 }}>📎 إرفاق العذر</div>
            <div style={{ display:"flex", gap:7, marginBottom:12 }}>
              {[["text","📝 نص"],["image","🖼️ صورة"],["pdf","📄 PDF"]].map(([v,l])=>(
                <button key={v} onClick={()=>{setExcuseType(v);setFileData(null);setFileName("");}}
                  style={{ flex:1, padding:"9px 6px", borderRadius:11, fontSize:12, fontWeight:700,
                           cursor:"pointer", border:"1.5px solid",
                           borderColor: excuseType===v?"#1d4ed8":"#e2e8f0",
                           background:  excuseType===v?"#eff6ff":"#f8fafc",
                           color:       excuseType===v?"#1d4ed8":"#64748b",
                           fontFamily:"'Cairo',sans-serif" }}>{l}</button>
              ))}
            </div>
            {excuseType === "text" && (
              <textarea value={reason} onChange={e=>setReason(e.target.value)}
                placeholder="اكتب تفاصيل سبب الغياب..." rows={4}
                style={{ ...S.input, resize:"vertical", minHeight:95 }} />
            )}
            {(excuseType === "image" || excuseType === "pdf") && (
              !fileData ? (
                <label style={{ display:"flex", flexDirection:"column", alignItems:"center",
                  gap:7, padding:"22px 14px", border:"2px dashed #93c5fd",
                  borderRadius:12, background:"#eff6ff", cursor:"pointer", textAlign:"center" }}>
                  <span style={{ fontSize:34 }}>{excuseType==="image"?"🖼️":"📄"}</span>
                  <span style={{ fontWeight:700, color:"#1d4ed8", fontSize:13 }}>
                    اضغط لاختيار {excuseType==="image"?"صورة":"ملف PDF"}
                  </span>
                  <span style={{ fontSize:11, color:"#94a3b8" }}>الحد الأقصى 5MB · الصور تُضغط تلقائياً</span>
                  <input type="file" accept={excuseType==="image"?"image/*":".pdf"}
                    onChange={handleFile} style={{ display:"none" }} />
                </label>
              ) : (
                <div style={{ border:"1.5px solid #6ee7b7", borderRadius:12, padding:12, background:"#f0fdf4" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                    <span style={{ fontSize:12.5, fontWeight:700, color:"#065f46" }}>
                      {excuseType==="image"?"🖼️":"📄"} {fileName} ({fileSize}KB)
                    </span>
                    <button onClick={()=>{setFileData(null);setFileName("");}}
                      style={{ background:"#fee2e2", border:"none", borderRadius:8, color:"#991b1b",
                               fontWeight:700, fontSize:11.5, padding:"3px 9px", cursor:"pointer" }}>✕</button>
                  </div>
                  {excuseType==="image" && (
                    <img src={fileData} alt="معاينة"
                      style={{ maxWidth:"100%", maxHeight:150, borderRadius:8, border:"1px solid #e2e8f0" }} />
                  )}
                </div>
              )
            )}
          </div>

          {/* ── بيانات المُرسِل ── */}
          <div style={{ ...S.card, padding:"16px", marginBottom:16 }}>
            <div style={{ fontWeight:900, color:"#1e3a5f", fontSize:13.5, marginBottom:12,
              display:"flex", alignItems:"center", gap:8 }}>👤 بيانات المُرسِل</div>

            {/* العلاقة بالطالب */}
            <div style={{ marginBottom:12 }}>
              <label style={{ fontSize:12, fontWeight:700, color:"#64748b", display:"block", marginBottom:5 }}>
                صفة المُرسِل وعلاقته بالطالب *
              </label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:10 }}>
                {RELATIONS.map(r => (
                  <button key={r} onClick={()=>setParentRelation(r)}
                    style={{ padding:"6px 12px", borderRadius:20, fontSize:11.5, fontWeight:700,
                             cursor:"pointer", border:"1.5px solid",
                             borderColor: parentRelation===r?"#0e7c7b":"#e2e8f0",
                             background:  parentRelation===r?"#0e7c7b":"#f8fafc",
                             color:       parentRelation===r?"#fff":"#374151",
                             fontFamily:"'Cairo',sans-serif" }}>{r}</button>
                ))}
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              <div>
                <label style={{ fontSize:11.5, fontWeight:700, color:"#64748b", display:"block", marginBottom:4 }}>
                  اسم {parentRelation} *
                </label>
                <input value={parentName} onChange={e=>setParentName(e.target.value)}
                  placeholder={`اسم ${parentRelation}`} style={S.input} />
              </div>
              <div>
                <label style={{ fontSize:11.5, fontWeight:700, color:"#64748b", display:"block", marginBottom:4 }}>
                  رقم الجوال
                </label>
                <input value={parentPhone} onChange={e=>setParentPhone(e.target.value)}
                  placeholder="05xxxxxxxx" style={{ ...S.input, direction:"ltr", textAlign:"right" }} />
              </div>
            </div>
          </div>

          <button onClick={handleSubmit} disabled={saving}
            style={{ ...S.btn, width:"100%", fontSize:15, padding:"13px",
                     background: saving ? "#e2e8f0" : "linear-gradient(135deg,#1e3a5f,#1d4ed8)",
                     color: saving ? "#94a3b8" : "#fff",
                     boxShadow: saving ? "none" : "0 4px 16px rgba(29,78,216,0.3)" }}>
            {saving ? "⏳ جارٍ الإرسال..." : "📤 تقديم العذر"}
          </button>
        </div>
      </div>
    );
  }

  // ═══ شاشة الدخول بالهوية ═══
  return (
    <div style={{ ...S.page, display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center", padding:"20px", minHeight:"100vh" }}>
      <div style={{ ...S.card, padding:"34px 26px", maxWidth:420, width:"100%", textAlign:"center" }}>
        {/* شعار وعنوان */}
        <div style={{ background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)", borderRadius:"50%",
          width:72, height:72, display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:32, margin:"0 auto 14px" }}>📋</div>
        <h1 style={{ fontSize:19, fontWeight:900, color:"#1e293b", marginBottom:4 }}>بوابة أعذار الطلاب</h1>
        <p style={{ fontSize:12.5, color:"#64748b", marginBottom:6, lineHeight:1.8 }}>
          {SP.name}
        </p>
        <p style={{ fontSize:11.5, color:"#94a3b8", marginBottom:22 }}>
          أدخل رقم هوية الطالب لتقديم عذر الغياب
        </p>
        <NoticeBanner k="exc" compact />

        {students.length === 0 && (
          <div style={{ background:"#fef3c7", border:"1px solid #fde68a", borderRadius:10,
            padding:"9px 14px", marginBottom:14, fontSize:12, color:"#92400e", fontWeight:600 }}>
            ⚠️ لم تُضَف قائمة الطلاب بعد — تواصل مع إدارة المدرسة
          </div>
        )}

        <div style={{ marginBottom:16, textAlign:"right" }}>
          <label style={{ fontSize:12, fontWeight:700, color:"#64748b", display:"block", marginBottom:6 }}>
            🪪 رقم هوية الطالب
          </label>
          <input value={nationalId} onChange={e=>{setNationalId(e.target.value);setIdError("");}}
            onKeyDown={e=>e.key==="Enter"&&handleLogin()}
            placeholder="أدخل رقم الهوية"
            style={{ ...S.input, fontSize:18, textAlign:"center", letterSpacing:3,
                     fontWeight:700, color:"#1e3a5f", padding:"13px 14px" }} />
          {idError && <div style={{ color:"#dc2626", fontSize:12, fontWeight:700, marginTop:6,
            background:"#fee2e2", padding:"6px 10px", borderRadius:8 }}>{idError}</div>}
        </div>

        <button onClick={handleLogin}
          style={{ ...S.btn, width:"100%", background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)",
                   color:"#fff", fontSize:15, padding:"13px",
                   boxShadow:"0 4px 16px rgba(29,78,216,0.28)", marginBottom:10 }}>
          دخول ← تقديم عذر
        </button>

        {onBack && <button onClick={onBack}
          style={{ ...S.btn, width:"100%", background:"#f1f5f9", color:"#64748b", fontSize:12 }}>
          ← العودة للرئيسية
        </button>}

        {/* شريط الرابط */}
        <div style={{ marginTop:20, padding:"10px 12px", background:"#f8fafc",
          borderRadius:10, border:"1px solid #e2e8f0" }}>
          <div style={{ fontSize:10.5, color:"#94a3b8", marginBottom:5 }}>
            رابط هذه الصفحة — يمكن مشاركته مع أولياء الأمور
          </div>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            <code style={{ fontSize:10, color:"#1d4ed8", flex:1, wordBreak:"break-all",
              textAlign:"right", background:"#eff6ff", padding:"4px 8px", borderRadius:6 }}>
              {EXCUSE_URL}
            </code>
            <button onClick={copyLink}
              style={{ ...S.btn, padding:"5px 10px", fontSize:11,
                       background: copied ? "#d1fae5" : "#1d4ed8",
                       color: copied ? "#065f46" : "#fff", flexShrink:0 }}>
              {copied ? "✅" : "📋"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


const LV_TAGS = ["مشاركة فاعلة", "ينجز واجباته", "سريع الفهم", "مبدع ومبادر", "يحتاج تأسيساً", "ضعف في القراءة", "ضعف في الكتابة", "قلة التركيز", "لا ينجز الواجبات", "غياب متكرر", "يحتاج تحفيزاً", "يحتاج تواصلاً مع ولي الأمر"];

const lvOfPct = p => { const v = +String(p).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)); if (!isFinite(v) || String(p).trim() === "") return null; return LV_DEF.findIndex(L => v >= L.min); };

function LvLegend({ open: o0 = false }) { const [o, setO] = useState(o0);
  return <div className="tr-card" style={{ padding: 12 }}><button type="button" onClick={() => setO(!o)} style={{ background: "none", border: 0, font: "inherit", cursor: "pointer", width: "100%", textAlign: "start", display: "flex", gap: 8, alignItems: "center" }}><b style={{ fontSize: 15, flex: 1 }}>📏 معايير التصنيف — متى يكون الطالب مميزاً أو جيداً أو متوسطاً أو متدنياً؟</b><span style={{ fontWeight: 900, color: "#7c3aed" }}>{o ? "▲ إخفاء" : "▼ عرض"}</span></button>
    {o && <><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 8, marginTop: 10 }}>{LV_DEF.map((L, i) => <div key={i} style={{ background: L.bg, border: `2px solid ${L.c}`, borderRadius: 14, padding: 10 }}><b style={{ color: L.c, fontSize: 15 }}>{L.ic} {L.t}</b><div style={{ fontWeight: 900, fontSize: 13, margin: "3px 0", color: "#0f172a" }}>نسبة الإتقان: {L.rg}</div><div style={{ fontSize: 12.5, fontWeight: 700, color: "#334155", lineHeight: 1.8 }}>{L.d}</div><div style={{ fontSize: 12, fontWeight: 800, color: L.c, marginTop: 4 }}>🎯 الإجراء: {L.act}</div></div>)}</div>
      <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b", marginTop: 8, lineHeight: 1.9 }}>نسبة الإتقان = درجة الطالب ÷ الدرجة الكاملة في أداة التقويم المعتمدة (الاختبار التشخيصي أو التقويم التكويني أو اختبار الفترة). اكتب النسبة في خانة «٪» عند الطالب فيُحدَّد المستوى تلقائياً، أو اختره يدوياً بالحكم المهني وفق الوصف أعلاه.</div></>}
  </div>; }

function StudentLevelsPage({ by = "", admin = false }) {
  const { classes, studentsOf, ready } = trUseRoster(); const { put, st } = trUseSaver();
  const [ck, setCk] = useState(""); const [teacher, setTeacher] = useState(by || ""); const [subject, setSubject] = useState(""); const [term, setTerm] = useState(LV_TERMS[0]);
  const [rec, setRec] = useState(null); const [others, setOthers] = useState([]); const [flt, setFlt] = useState("all"); const [q, setQ] = useState(""); const [ptab, setPtab] = useState("cls");
  useEffect(() => { if (!ck && classes.length) setCk(classes[0].ck); }, [classes.length]);
  const skey = asmK(`${teacher.trim()}|${subject.trim()}|${term}`);
  useEffect(() => { if (!ck) return; let on = true; setRec(null); (async () => { const all = ptObj(await maGet(`${LV_NODE}/${ck}`)); if (!on) return; setOthers(Object.entries(all).map(([k, v]) => ({ k, ...v })).filter(v => v.teacher)); setRec(all[skey] || { teacher: teacher.trim(), subject: subject.trim(), term, ck, r: {} }); })(); return () => { on = false; }; }, [ck, skey]);
  const S = studentsOf(ck); const R = (rec && rec.r) || {};
  const ready2 = teacher.trim() && subject.trim();
  const setR = (sid, patch) => { if (!ready2) { alert("اكتب اسم المعلم والمادة أولاً"); return; } setRec(p => { const r = { ...(p.r || {}) }; const cur = { ...(r[sid] || {}), ...patch }; r[sid] = cur; return { ...p, r }; }); const base = `${LV_NODE}/${ck}/${skey}`; put(`${base}/teacher`, teacher.trim()); put(`${base}/subject`, subject.trim()); put(`${base}/term`, term); put(`${base}/ck`, ck); put(`${base}/at`, Date.now()); Object.entries(patch).forEach(([k, v]) => put(`${base}/r/${sid}/${k}`, v === "" || (Array.isArray(v) && !v.length) ? null : v)); };
  const cnt = LV_DEF.map((_, i) => S.filter(s => R[s.id] && R[s.id].l === i).length); const un = S.length - cnt.reduce((a, b) => a + b, 0);
  const shown = S.filter(s => (flt === "all" || (flt === "u" ? !(R[s.id] && R[s.id].l != null) : R[s.id] && R[s.id].l === +flt)) && (!q || s.name.includes(q)));
  const print = (grouped) => {
    const pct = n => S.length ? Math.round(n / S.length * 100) : 0;
    const row = (s, i) => { const x = R[s.id] || {}; const L = LV_DEF[x.l]; return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(s.name)}</b></td><td>${L ? `<span class="lvb" style="background:${L.bg};color:${L.c}">${L.ic} ${L.t}</span>${x.p ? `<br><small>${ptEsc(x.p)}٪</small>` : ""}` : "—"}</td><td class="note">${maArr(x.tg).map(ptEsc).join("، ")}${x.n ? `${maArr(x.tg).length ? "<br>" : ""}${ptEsc(x.n)}` : ""}</td><td class="note">${ptEsc(x.a || (L ? L.act : ""))}</td></tr>`; };
    const thead = `<thead><tr><th style="width:28px">م</th><th class="r" style="width:26%">اسم الطالب</th><th style="width:15%">المستوى</th><th>الملاحظات والاحتياجات</th><th style="width:24%">الإجراء / الخطة</th></tr></thead>`;
    const body = grouped ? LV_DEF.map((L, li) => { const G = S.filter(s => R[s.id] && R[s.id].l === li); return G.length ? `<h3 style="color:${L.c}">${L.ic} ${L.t} (${maAr(G.length)})</h3><table>${thead}<tbody>${G.map(row).join("")}</tbody></table>` : ""; }).join("") : `<table>${thead}<tbody>${S.map(row).join("")}</tbody></table>`;
    inOpen(`<section class="pg">${inHdr("سجل تصنيف مستويات الطلاب", `${term}<br>${maDay(new Date())}<br>${asmHij(new Date())}`)}
      <div class="info"><span>👤 المعلم: ${ptEsc(teacher)}</span><span>📚 المادة: ${ptEsc(subject)}</span><span>🏫 الفصل: ${maClassName(ck)}</span><span>👥 عدد الطلاب: ${maAr(S.length)}</span></div>
      <div class="kp4">${LV_DEF.map((L, i) => `<div style="background:${L.bg};border-color:${L.c};color:${L.c}"><b>${maAr(cnt[i])}</b>${L.ic} ${L.t}<br><small>${maAr(pct(cnt[i]))}٪</small></div>`).join("")}</div>
      <div class="stk">${LV_DEF.map((L, i) => `<i style="width:${pct(cnt[i])}%;background:${L.c}"></i>`).join("")}</div>
      ${body}
      <div class="note" style="margin:4px 0">معايير التصنيف: ${LV_DEF.map(L => `${L.ic} ${L.t}: ${L.rg}`).join(" • ")}</div>
      ${cnt[3] ? `<h3 style="color:#dc2626">⚠️ خطة متابعة الطلاب المتدنين</h3><div style="font-size:10.5px;line-height:1.9;border:1.5px dashed #fca5a5;border-radius:10px;padding:6px 10px;background:#fff7f7">${S.filter(s => R[s.id] && R[s.id].l === 3).map(s => `• <b>${ptEsc(s.name)}</b>: ${ptEsc(R[s.id].a || LV_DEF[3].act)}`).join("<br>")}</div>` : ""}
      ${inSig(teacher, "وكيل الشؤون التعليمية")}</section>`, "سجل تصنيف مستويات الطلاب", trPrintCss("#6d28d9"));
  };
  return <div className="tr grid gap-3" dir="rtl"><style>{TR_CSS}</style>
    <div className="tr-hero" style={{ background: "linear-gradient(135deg,#4c1d95,#7c3aed 55%,#db2777)" }}><h2>📊 سجل تصنيف مستويات الطلاب</h2><p>تصنيف الطالب في مادتك وفق نسبة الإتقان: مميز (٩٠٪ فأكثر) • جيد (٧٥–٨٩٪) • متوسط (٥٠–٧٤٪) • متدنٍ (أقل من ٥٠٪) — مع الملاحظات والإجراء، والحصر الشامل والطباعة</p></div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{[["cls", "✏️ تصنيف الطلاب"], ["rep", admin ? "📑 الحصر والتقرير (كل الفصول)" : "📑 حصر تصنيفاتي"]].map(([k, l]) => <button key={k} className={`tr-chip ${ptab === k ? "on" : ""}`} style={{ padding: "8px 16px", fontSize: 13 }} onClick={() => setPtab(k)}>{l}</button>)}</div>
    <LvLegend open={ptab === "cls" && !Object.keys(R).length} />
    {ptab === "rep" ? <LvReport by={by} admin={admin} classes={classes} studentsOf={studentsOf} /> : <>
    <div className="tr-card"><div className="tr-f">
      <label>👤 المعلم<input className="tr-inp" value={teacher} readOnly={!!by && !admin} onChange={e => setTeacher(e.target.value)} placeholder="اسم المعلم" list="lv-teachers" /></label>
      <datalist id="lv-teachers">{[...new Set(others.map(o => o.teacher))].map(t => <option key={t} value={t} />)}</datalist>
      <label>📚 المادة<input className="tr-inp" value={subject} onChange={e => setSubject(e.target.value)} placeholder="مثال: الرياضيات" list="lv-subj" /></label>
      <datalist id="lv-subj">{[...new Set([...SC_SUBJECTS, ...others.map(o => o.subject)])].map(t => <option key={t} value={t} />)}</datalist>
      <label>🏫 الفصل<select className="tr-inp" value={ck} onChange={e => setCk(e.target.value)}>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)} ({maAr(studentsOf(c.ck).length)})</option>)}</select></label>
      <label>🗓️ الفترة<select className="tr-inp" value={term} onChange={e => setTerm(e.target.value)}>{LV_TERMS.map(t => <option key={t}>{t}</option>)}</select></label>
    </div>
      {others.length > 0 && <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10, alignItems: "center" }}><small style={{ fontWeight: 900, color: "#64748b" }}>سجلات هذا الفصل:</small>{others.map(o => <button key={o.k} className={`tr-chip ${o.k === skey ? "on" : ""}`} onClick={() => { setTeacher(o.teacher); setSubject(o.subject || ""); setTerm(o.term || LV_TERMS[0]); }} disabled={!!by && !admin && o.teacher !== by}>{o.subject} — {o.teacher} <small style={{ opacity: .7 }}>({maAr(Object.keys(ptObj(o.r)).length)})</small></button>)}</div>}
    </div>
    {!ready ? <div className="tr-card" style={{ textAlign: "center", color: "#94a3b8" }}>⏳</div> : !S.length ? <div className="tr-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب في هذا الفصل — تُستورد الأسماء من «غياب الطلاب ← الفصول والطلاب»</div> : <>
      <div className="tr-stats">
        {LV_DEF.map((L, i) => <div key={i} className={`tr-stat ${flt === String(i) ? "on" : ""}`} style={{ background: L.bg, color: L.c }} onClick={() => setFlt(flt === String(i) ? "all" : String(i))}><small>{L.ic} {L.t}</small><b>{maAr(cnt[i])}</b><small style={{ opacity: .8 }}>{maAr(S.length ? Math.round(cnt[i] / S.length * 100) : 0)}٪</small></div>)}
        <div className={`tr-stat ${flt === "u" ? "on" : ""}`} style={{ background: "#f1f5f9", color: "#475569" }} onClick={() => setFlt(flt === "u" ? "all" : "u")}><small>⬜ لم يُصنَّف</small><b>{maAr(un)}</b><small>من {maAr(S.length)}</small></div>
      </div>
      <div className="tr-card" style={{ padding: 10 }}><div className="tr-stack">{LV_DEF.map((L, i) => <i key={i} style={{ width: `${S.length ? cnt[i] / S.length * 100 : 0}%`, background: L.c, display: "block" }} />)}</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginTop: 10 }}><input className="tr-inp" style={{ flex: "1 1 180px", height: 36 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 بحث عن طالب" /><span className="tr-save" style={{ color: st.startsWith("⚠") ? "#dc2626" : st.startsWith("✓") ? "#16a34a" : "#64748b" }}>{st}</span><button className="tr-btn p" onClick={() => print(false)} disabled={!ready2}>🖨️ طباعة السجل</button><button className="tr-btn" onClick={() => print(true)} disabled={!ready2}>🖨️ طباعة حسب المستويات</button></div>
        {!ready2 && <div style={{ marginTop: 8, fontSize: 12.5, fontWeight: 900, color: "#b45309" }}>✍️ اكتب اسم المعلم والمادة لبدء التصنيف</div>}
      </div>
      <div className="tr-grid">{shown.map(s => { const x = R[s.id] || {}; const L = LV_DEF[x.l]; return <div key={s.id} className={`tr-stu ${L ? "set" : ""}`} style={{ "--c": L ? L.c : "#e2e8f0" }}>
        <div className="tr-nm"><i>{maAr(S.indexOf(s) + 1)}</i><span style={{ flex: 1 }}>{s.name}</span>{L && <span style={{ fontSize: 18 }}>{L.ic}</span>}</div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}><small style={{ fontWeight: 900, color: "#64748b" }}>نسبة الإتقان</small><input className="tr-inp" inputMode="decimal" style={{ width: 74, height: 32, textAlign: "center", fontSize: 13 }} value={x.p ?? ""} onChange={e => { const v = e.target.value.slice(0, 5); const l = lvOfPct(v); setR(s.id, l == null ? { p: v } : { p: v, l }); }} placeholder="٪" /><small style={{ fontWeight: 800, color: L ? L.c : "#94a3b8", flex: 1 }}>{L ? `${L.ic} ${L.t} (${L.rg})` : "اكتب النسبة أو اختر المستوى"}</small></div>
        <div className="tr-lvs">{LV_DEF.map((D, i) => <button key={i} title={`${D.t}: ${D.rg} — ${D.d}`} className={`tr-lv ${x.l === i ? "on" : ""}`} style={x.l === i ? { background: D.c } : { borderColor: D.bg }} onClick={() => setR(s.id, { l: x.l === i ? null : i })}>{D.ic}<br />{i === 3 ? "متدنٍ" : D.t}<br /><small style={{ fontSize: 9.5, opacity: .85 }}>{D.rg}</small></button>)}</div>
        <div className="tr-tags">{LV_TAGS.map(t => { const on = maArr(x.tg).includes(t); return <button key={t} className={`tr-tag ${on ? "on" : ""}`} onClick={() => setR(s.id, { tg: on ? maArr(x.tg).filter(z => z !== t) : [...maArr(x.tg), t] })}>{t}</button>; })}</div>
        <textarea className="tr-ta" value={x.n || ""} onChange={e => setR(s.id, { n: e.target.value })} placeholder="📝 ملاحظات المعلم بعد التقييم…" />
        {L && <input className="tr-inp" style={{ height: 34, marginTop: 6, fontSize: 12.5 }} value={x.a || ""} onChange={e => setR(s.id, { a: e.target.value })} placeholder={`🎯 الإجراء: ${L.act}`} />}
      </div>; })}</div>
    </>}
    </>}
  </div>;
}


const STLOG_SRC = { parent: ["👪", "بوابة ولي الأمر"], treasure: ["🗺️", "رحلة الكنز"], marji: ["📚", "مراجع نافس"] };

function StudentLoginsPage({ by = "الإدارة" }) {
  const [per, setPer] = useState({ kind: "week", from: maKey(new Date()), to: maKey(new Date()) }); const [f, t] = inPeriod(per.kind, per.from, per.to);
  const [D, setD] = useState(null); const [tab, setTab] = useState("in"); const [ck, setCk] = useState(""); const [q, setQ] = useState("");
  useEffect(() => { setD(null); (async () => { const [ros, lg] = await Promise.all([maGet(MA_ROSTER), fbRange(STLOG, f, t)]); setD({ ros: ptObj(ros), lg: ptObj(lg) }); })(); }, [f, t]);
  if (!D) return <div className="p-10 text-center font-bold text-gray-400">⏳ جاري تحميل سجل الدخول…</div>;
  const roster = []; Object.entries(D.ros).forEach(([c, r]) => maArr(r && r.students).forEach(st => { if (st && st.id && st.name) roster.push({ sid: st.id, name: st.name, ck: c, n4: st.n4 || "" }); }));
  const classes = [...new Set(roster.map(x => x.ck))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const U = {}; const perDay = {};
  Object.entries(D.lg).forEach(([dk, day]) => Object.entries(ptObj(day)).forEach(([sid, r]) => { if (!r) return; perDay[dk] = (perDay[dk] || 0) + 1; const u = U[sid] = U[sid] || { sid, name: r.name, ck: r.ck, n4: r.n4, n: 0, days: 0, first: 0, last: 0, src: {} }; u.n += +r.n || 1; u.days++; const fi = +r.first || +r.last || 0; if (fi && (!u.first || fi < u.first)) u.first = fi; if (+r.last > u.last) u.last = +r.last; Object.keys(ptObj(r.src)).forEach(k => { u.src[k] = 1; }); }));
  roster.forEach(x => { if (U[x.sid]) U[x.sid] = { ...U[x.sid], name: x.name, ck: x.ck, n4: U[x.sid].n4 || x.n4 }; });
  const inL = Object.values(U).filter(x => (!ck || x.ck === ck) && (!q || String(x.name).includes(q) || String(x.n4).includes(q))).sort((a, b) => b.last - a.last);
  const outL = roster.filter(x => !U[x.sid] && (!ck || x.ck === ck) && (!q || x.name.includes(q)));
  const totN = Object.values(U).reduce((a, x) => a + x.n, 0); const uN = Object.keys(U).length; const pct = roster.length ? Math.round(uN / roster.length * 1000) / 10 : 0;
  const bySrc = k => Object.values(U).filter(x => x.src[k]).length; const lastAll = Math.max(0, ...Object.values(U).map(x => x.last));
  const cls = classes.map(c => { const n = roster.filter(x => x.ck === c).length, u = roster.filter(x => x.ck === c && U[x.sid]).length; return { c, n, u, p: n ? Math.round(u / n * 100) : 0 }; }).sort((a, b) => b.p - a.p || b.u - a.u);
  const svgCls = hdSvgBars(cls.map(x => ({ l: maClassName(x.ck || x.c), v: x.p, t: `${maAr(x.p)}٪ (${maAr(x.u)} من ${maAr(x.n)})`, c: x.p >= 60 ? "#0f766e" : x.p >= 30 ? "#2563eb" : "#94a3b8", tip: `${maClassName(x.c)}: ${x.u} من ${x.n} طالب` })), 100);
  const days = Object.keys(perDay).sort(); const svgDay = hdSvgBars(days.map(k => ({ l: `${maDay(maDate(k))} ${asmHij(maDate(k), false).split("/").reverse().join("/")}`, v: perDay[k], t: `${maAr(perDay[k])} طالب`, c: "#2563eb" })));
  const tm = ms => ms ? `${maDay(new Date(ms))} ${new Date(ms).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "short" })} • ${new Date(ms).toLocaleTimeString("ar-SA-u-nu-arab", { hour: "numeric", minute: "2-digit" })}` : "—";
  const srcTxt = x => Object.keys(x.src).map(k => (STLOG_SRC[k] || ["", k]).join(" ")).join(" • ") || "—";
  const sub = `من ${maHijri(maDate(f))}<br>إلى ${maHijri(maDate(t))}`;
  const print = () => inOpen(`<section class="pg">${inHdr("سجل دخول الطلاب للموقع بهوياتهم", sub)}<div class="kp"><div><b>${maAr(uN)} / ${maAr(roster.length)}</b>طالب دخلوا (${maAr(pct)}٪)</div><div><b>${maAr(totN)}</b>مرة دخول</div><div><b>${maAr(bySrc("parent"))}</b>عبر بوابة ولي الأمر</div><div><b>${maAr(bySrc("treasure"))}</b>عبر رحلة الكنز</div></div>
    <div style="border:1px solid #e2e8f0;border-radius:10px;padding:6px;margin:6px 0"><h4 style="margin:0 0 4px;font-size:11.5px">🏫 نسبة الطلاب الذين دخلوا في كل فصل</h4>${svgCls}</div>
    <h3>🪪 الطلاب الذين دخلوا (${maAr(inL.length)})</h3><table><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>الهوية</th><th>مرات الدخول</th><th>أيام الدخول</th><th>أول دخول</th><th>آخر دخول</th><th>البوابة</th></tr></thead><tbody>${[...inL].sort((a, b) => a.ck.localeCompare(b.ck, "en", { numeric: true }) || a.name.localeCompare(b.name, "ar")).map((x, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(x.name)}</b></td><td>${maClassName(x.ck)}</td><td>${x.n4 ? "***" + maAr(x.n4) : "—"}</td><td>${maAr(x.n)}</td><td>${maAr(x.days)}</td><td style="font-size:9px">${tm(x.first)}</td><td style="font-size:9px">${tm(x.last)}</td><td style="font-size:9px">${srcTxt(x)}</td></tr>`).join("") || `<tr><td colspan="9">لا يوجد</td></tr>`}</tbody></table>
    ${outL.length ? `<h3>⏳ لم يدخلوا (${maAr(outL.length)})</h3><div style="font-size:10.5px;line-height:2">${classes.filter(c => !ck || c === ck).map(c => { const L = outL.filter(x => x.ck === c); return L.length ? `<b>${maClassName(c)} (${maAr(L.length)}):</b> ${L.map(x => ptEsc(x.name)).join("، ")}<br>` : ""; }).join("")}</div>` : ""}${inSig(by, "وكيل شؤون الطلاب")}</section>`, "سجل دخول الطلاب");
  return <div className="ma pt px-2 md:px-4 py-4" dir="rtl"><style>{MA_CSS + PT_CSS + IN_CSS + AL_CSS}</style>
    <div className="grid gap-4" style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div className="in-hero" style={{ background: "linear-gradient(135deg,#1e3a8a,#2563eb 55%,#0ea5e9)" }}><div style={{ position: "relative", zIndex: 1 }} className="flex items-center gap-3 flex-wrap">
        <div style={{ width: 58, height: 58, borderRadius: 18, background: "rgba(255,255,255,.16)", display: "grid", placeItems: "center", fontSize: 30 }}>🪪</div>
        <div style={{ flex: "1 1 220px", minWidth: 0 }}><div style={{ fontSize: 20, fontWeight: 900 }}>سجل دخول الطلاب للموقع</div><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9 }}>إثبات دخول الطلاب بهوياتهم عبر بوابة ولي الأمر ورحلة الكنز • من {maHijri(maDate(f))} إلى {maHijri(maDate(t))}</div></div>
        <button className="ma-btn" onClick={print}>🖨️ طباعة</button></div></div>
      <div className="ma-card p-3"><InPer per={per} setPer={setPer} /></div>
      <div className="pt-kpis">
        <div className="pt-kpi" style={{ "--c": "#1d4ed8" }}><b>{maAr(uN)} <small style={{ fontSize: 14, color: "#94a3b8" }}>من {maAr(roster.length)}</small></b><small>طالب دخلوا ({maAr(pct)}٪)</small></div>
        <div className="pt-kpi" style={{ "--c": "#0f766e" }}><b>{maAr(totN)}</b><small>مرة دخول في الفترة</small></div>
        <div className="pt-kpi" style={{ "--c": "#7c3aed" }}><b>{maAr(bySrc("parent"))}</b><small>👪 عبر بوابة ولي الأمر</small></div>
        <div className="pt-kpi" style={{ "--c": "#b45309" }}><b>{maAr(bySrc("treasure"))}</b><small>🗺️ عبر رحلة الكنز</small></div>
        <div className="pt-kpi" style={{ "--c": "#5b21b6" }}><b>{maAr(bySrc("marji"))}</b><small>📚 عبر مراجع نافس</small></div>
        <div className="pt-kpi" style={{ "--c": "#334155" }}><b style={{ fontSize: 15 }}>{tm(lastAll)}</b><small>آخر دخول</small></div>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))" }}>
        <div className="ma-card p-4"><b>🏫 نسبة الطلاب الذين دخلوا في كل فصل</b><div style={{ marginTop: 10 }} dangerouslySetInnerHTML={{ __html: svgCls }} /></div>
        <div className="ma-card p-4"><b>📅 عدد الطلاب الداخلين في كل يوم</b>{svgDay ? <div style={{ marginTop: 10 }} dangerouslySetInnerHTML={{ __html: svgDay }} /> : <div style={{ color: "#64748b", fontWeight: 800, marginTop: 10 }}>لا يوجد دخول في هذه الفترة</div>}</div>
      </div>
      <div className="ma-card p-4">
        <div className="flex items-center gap-2 flex-wrap">{[["in", `🪪 دخلوا (${maAr(inL.length)})`], ["out", `⏳ لم يدخلوا (${maAr(outL.length)})`]].map(([k, l]) => <button key={k} className={`in-chip ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}
          <select className="ma-inp" style={{ width: 160, height: 36 }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{classes.map(c => <option key={c} value={c}>{maClassName(c)}</option>)}</select>
          <input className="ma-inp" style={{ width: 190, height: 36, marginRight: "auto" }} placeholder="🔍 بحث بالاسم أو آخر الهوية" value={q} onChange={e => setQ(e.target.value)} /></div>
        {tab === "in" ? (!inL.length ? <div style={{ color: "#64748b", fontWeight: 800, marginTop: 12 }}>لا يوجد</div> : <div style={{ overflowX: "auto", marginTop: 10 }}><table className="al-tbl"><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>الهوية</th><th>مرات الدخول</th><th>أول دخول</th><th>آخر دخول</th><th>البوابة</th></tr></thead>
          <tbody>{inL.map((x, i) => <tr key={x.sid}><td className="n">{maAr(i + 1)}</td><td className="nm">{x.name}</td><td>{maClassName(x.ck)}</td><td dir="ltr">{x.n4 ? "***" + maAr(x.n4) : "—"}</td><td><b style={{ fontSize: 16, color: "#1d4ed8" }}>{maAr(x.n)}</b></td><td style={{ fontSize: 12 }}>{tm(x.first)}</td><td style={{ fontSize: 12 }}>{tm(x.last)}</td><td style={{ fontSize: 12 }}>{srcTxt(x)}</td></tr>)}</tbody></table></div>)
          : (!outL.length ? <div style={{ color: "#15803d", fontWeight: 900, marginTop: 12 }}>جميع الطلاب دخلوا 🌟</div> : <div className="grid gap-2 mt-3">{classes.filter(c => outL.some(x => x.ck === c)).map(c => <div key={c}><b style={{ color: "#1e3a8a" }}>{maClassName(c)} <small>({maAr(outL.filter(x => x.ck === c).length)})</small></b><div className="flex gap-1 flex-wrap mt-1">{outL.filter(x => x.ck === c).map(x => <span key={x.sid} className="in-fl" style={{ background: "#f1f5f9", color: "#334155" }}>{x.name}</span>)}</div></div>)}</div>)}
      </div>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>يُسجَّل الدخول تلقائياً عندما يدخل الطالب أو وليّ أمره برقم هوية الطالب. لا تُحفظ الهوية كاملة، بل آخر ٤ أرقام فقط. بدأ التسجيل من تاريخ رفع هذا التحديث.</div>
    </div></div>;
}


const SNR_T = { beh: { l: "سلوكية", ic: "🤝", c: "#be185d", bg: "#fce7f3" }, acad: { l: "دراسية", ic: "📚", c: "#4338ca", bg: "#e0e7ff" }, pos: { l: "إيجابية", ic: "🌟", c: "#15803d", bg: "#dcfce7" } };

const SNR_SRC = { bn: "الملاحظات السلوكية اليومية", dc: "متابعة الحصص", sd: "المتابعة اليومية (تقييم الطلاب)", sc: "تقييم المعلمين الفصلي" };

const SNR_NEG = { p: 2, h: 1, t: 1, b: 2 };

function snrBuild(D) {
  let X = null; try { X = spxCompute(D); } catch (e) { X = { list: [] }; }
  const S = {}; const nm = {};
  Object.entries(D.ros).forEach(([ck, r]) => maArr(r && r.students).forEach(s => { if (s && s.id && s.name) { S[String(s.id)] = { sid: String(s.id), name: s.name, ck, ev: [] }; nm[cvNorm(s.name) + "|" + ck] = String(s.id); } }));
  const get = (sid, name, ck) => { if (sid && S[sid]) return S[sid]; const k0 = name && nm[cvNorm(name) + "|" + (ck || "")]; if (k0) return S[k0]; if (!name) return null; const k = "n:" + cvNorm(name) + "|" + (ck || ""); if (!S[k]) { S[k] = { sid: k, name, ck: ck || "", ev: [] }; nm[cvNorm(name) + "|" + (ck || "")] = k; } return S[k]; };
  Object.entries(D.bn).forEach(([dk, day]) => Object.values(ptObj(day)).forEach(r => { if (!r || typeof r !== "object") return; const s = get(r.sid, r.name, r.ck); if (!s) return; const c = bnCat(D.bcats, r.cat); s.ev.push({ dk: r.dk || dk, ty: c.pos ? "pos" : "beh", src: "bn", cat: c.t, ic: c.ic, c: c.c, note: r.note || "", by: r.by || "", time: r.time || "" }); }));
  Object.entries(D.dc).forEach(([dk, day]) => Object.values(ptObj(day)).forEach(r => { if (!r || typeof r !== "object" || r.x || r.k === "c") return; const s = get(r.sid, r.name, r.ck); if (!s) return; const c = dcCat(r.cat, "s"); s.ev.push({ dk: r.dk || dk, ty: r.cat === "books" ? "acad" : "beh", src: "dc", cat: dcLbl(r), ic: c.ic, c: c.c, note: r.note || "", by: r.by || "", per: pnxPer(r) }); }));
  Object.entries(D.sd).forEach(([ck, byD]) => Object.entries(ptObj(byD)).forEach(([dk0, recs]) => Object.values(ptObj(recs)).forEach(rec => Object.entries(ptObj(rec && rec.items)).forEach(([sid, it]) => {
    const s = S[sid]; if (!s || !it) return; const dk = String(dk0).slice(0, 10); const wk = String(dk0).endsWith("_W");
    SD_CR.forEach(cr => { const v = it[cr.k]; const n = v == null || v === "" ? null : +v; const lv = n != null ? cr.lv[n] : null; const t = String(it[cr.k + "n"] || "").trim(); const ty = cr.k === "b" ? "beh" : "acad";
      if (n != null && n >= SNR_NEG[cr.k]) s.ev.push({ dk, ty, src: "sd", cat: `${cr.t}: ${lv ? lv[0] : ""}`, ic: cr.ic, c: lv ? lv[1] : "#b91c1c", note: t, by: rec.by || "", subj: rec.subject || "", wk });
      else if (n === 0 && cr.k === "b") s.ev.push({ dk, ty: "pos", src: "sd", cat: `${cr.t}: ${lv[0]}`, ic: "🌟", c: "#15803d", note: t, by: rec.by || "", subj: rec.subject || "", wk });
      else if (t) s.ev.push({ dk, ty, src: "sd", cat: `ملاحظة ${cr.t}`, ic: cr.ic, c: cr.ac, note: t, by: rec.by || "", subj: rec.subject || "", wk }); });
    const n = String(it.n || "").trim(); if (n) s.ev.push({ dk, ty: "acad", src: "sd", cat: "ملاحظة المعلم", ic: "📝", c: "#0f766e", note: n, by: rec.by || "", subj: rec.subject || "", wk });
  }))));
  Object.entries(D.sc).forEach(([ck, recs]) => Object.values(ptObj(recs)).forEach(r => Object.entries(ptObj(r && r.items)).forEach(([sid, it]) => { const s = S[sid]; if (!s || !it) return; const dk = r.at ? maKey(new Date(r.at)) : "";
    SC_DIMS.forEach(dm => { const v = it[dm.k]; const n = v == null || v === "" ? null : +v; const t = String(it[SC_NK[dm.k]] || "").trim(); const lv = n != null ? dm.lv[n] : null; const bad = n != null && (dm.k === "t" ? n >= 1 : n >= 2); const ty = dm.k === "a" ? "acad" : dm.k === "b" ? "beh" : "acad";
      if (dm.k === "t" && !bad && !t) return;
      if (bad) s.ev.push({ dk, ty, src: "sc", cat: `${dm.t}: ${lv[0]}`, ic: dm.ic, c: lv[1], note: t, by: r.teacher || "", subj: r.subject || "", urg: n === dm.lv.length - 1 && dm.k !== "t" });
      else if (t) s.ev.push({ dk, ty, src: "sc", cat: `ملاحظة — ${dm.t}`, ic: dm.ic, c: dm.ac, note: t, by: r.teacher || "", subj: r.subject || "" }); });
    const cm = String(it.cm || "").trim(); if (cm) s.ev.push({ dk, ty: "acad", src: "sc", cat: "تعليق المعلم", ic: "💬", c: "#0369a1", note: cm, by: r.teacher || "", subj: r.subject || "" });
  })));
  const att = {}; (X.list || []).forEach(s => { att[s.sid] = s; });
  const list = Object.values(S).map(s => { s.ev.sort((a, b) => String(b.dk).localeCompare(String(a.dk)));
    const beh = s.ev.filter(e => e.ty === "beh"), acad = s.ev.filter(e => e.ty === "acad"), pos = s.ev.filter(e => e.ty === "pos"); const urg = s.ev.filter(e => e.urg).length;
    const top = Object.values([...beh, ...acad].reduce((o, e) => { const k = e.cat.replace(/^ملاحظة.*/, "ملاحظات مكتوبة"); o[k] = o[k] || { t: k, ic: e.ic, c: e.c, n: 0, ty: e.ty }; o[k].n++; return o; }, {})).sort((a, b) => b.n - a.n);
    const subj = Object.values(acad.concat(beh).filter(e => e.subj).reduce((o, e) => { o[e.subj] = o[e.subj] || { t: e.subj, b: 0, a: 0 }; o[e.subj][e.ty === "beh" ? "b" : "a"]++; return o; }, {})).sort((a, b) => (b.a + b.b) - (a.a + a.b));
    const tch = [...new Set([...beh, ...acad].map(e => e.by).filter(Boolean))];
    const pts = beh.length + acad.length + urg * 2; const A = att[s.sid] || {};
    const lvl = pts >= 12 || urg >= 2 ? { k: 3, l: "تدخل عاجل", c: "#b91c1c", bg: "#fee2e2" } : pts >= 6 ? { k: 2, l: "متابعة مكثفة", c: "#c2410c", bg: "#ffedd5" } : pts >= 3 ? { k: 1, l: "متابعة", c: "#a16207", bg: "#fef9c3" } : { k: 0, l: "تنبيه", c: "#0e7490", bg: "#cffafe" };
    return { ...s, cn: spxCN(s.ck), beh, acad, pos, urg, top, subj, tch, pts, lvl, last: [...beh, ...acad][0] ? [...beh, ...acad][0].dk : "", abs: A.abs || 0, absU: A.absU ?? A.abs ?? 0, late: A.late || 0, attPct: A.attPct ?? null };
  });
  const flagged = list.filter(s => s.beh.length + s.acad.length > 0).sort((a, b) => b.pts - a.pts || b.beh.length - a.beh.length || String(a.name).localeCompare(String(b.name), "ar"));
  flagged.forEach((s, i) => { s.rank = i + 1; });
  const cks = [...new Set(flagged.map(s => s.ck))].filter(Boolean).sort(spxCkSort);
  const total = list.filter(s => !String(s.sid).startsWith("n:")).length;
  const cat = Object.values(flagged.flatMap(s => s.top).reduce((o, x) => { o[x.t] = o[x.t] || { ...x, n: 0 }; o[x.t].n += x.n; return o; }, {})).sort((a, b) => b.n - a.n);
  return { list, flagged, cks, total, cat, D };
}

function snrHBars(items, max, W = 560) {
  if (!items.length) return `<div style="text-align:center;color:#15803d;font-weight:900;padding:18px">🌟 لا توجد بيانات</div>`;
  const h = 26, m = Math.max(1, max || Math.max(...items.map(x => x.n)));
  return `<svg viewBox="0 0 ${W} ${items.length * h + 6}" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">${items.map((x, i) => { const bw = (W - 260) * x.n / m; const y = i * h + 4; return `<text x="${W - 4}" y="${y + 15}" font-size="12" font-weight="700" fill="#1e293b" text-anchor="end">${ptEsc(String(x.t).slice(0, 30))} ${x.ic || ""}</text><rect x="${W - 210 - bw}" y="${y + 3}" width="${Math.max(bw, 3)}" height="16" rx="5" fill="${x.c || "#4338ca"}"/><text x="${W - 216 - bw}" y="${y + 15}" font-size="11.5" font-weight="900" fill="${x.c || "#4338ca"}" text-anchor="end">${x.n}</text>`; }).join("")}</svg>`;
}

function snrDonut(a, b, p) {
  const tot = a + b + p; if (!tot) return ""; const segs = [[b, SNR_T.beh.c, "سلوكية"], [a, SNR_T.acad.c, "دراسية"], [p, SNR_T.pos.c, "إيجابية"]].filter(x => x[0]); let a0 = -Math.PI / 2, g = ""; const cx = 75, cy = 75, r = 56;
  segs.forEach(([v, c]) => { const f = v / tot, a1 = a0 + f * Math.PI * 2; g += f >= .999 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="20"/>` : `<path d="M${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}" fill="none" stroke="${c}" stroke-width="20"/>`; a0 = a1; });
  const lg = segs.map(([v, c, l], i) => `<g transform="translate(0,${75 - segs.length * 12 + i * 24})"><rect x="300" y="-11" width="13" height="13" rx="3" fill="${c}"/><text x="294" y="0" font-size="12.5" font-weight="800" fill="#1e293b" text-anchor="end">${l}</text><text x="170" y="0" font-size="12.5" font-weight="900" fill="${c}">${v} • ${Math.round(100 * v / tot)}%</text></g>`).join("");
  return `<svg viewBox="0 0 320 150" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">${g}<text x="${cx}" y="${cy + 2}" font-size="24" font-weight="900" fill="#0f2557" text-anchor="middle">${tot}</text><text x="${cx}" y="${cy + 18}" font-size="10" fill="#64748b" text-anchor="middle">ملاحظة</text>${lg}</svg>`;
}

function snrWeeks(s) {
  const ev = [...s.beh, ...s.acad].filter(e => e.dk); if (!ev.length) return ""; const wk = {}; ev.forEach(e => { const d = sdxDate(e.dk); d.setDate(d.getDate() - d.getDay()); const k = sdxKey(d); wk[k] = wk[k] || { b: 0, a: 0 }; wk[k][e.ty === "beh" ? "b" : "a"]++; });
  const ks = Object.keys(wk).sort().slice(-12); const W = 600, H = 170, L = 26, B = 30, mx = Math.max(1, ...ks.map(k => wk[k].a + wk[k].b)); const gap = (W - L - 10) / ks.length, bw = Math.min(40, gap * .6); let g = "";
  [0, .5, 1].forEach(f => { const y = 10 + (H - 10 - B) * (1 - f); g += `<line x1="${L}" x2="${W}" y1="${y}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="3 3"/><text x="${L - 5}" y="${y + 4}" font-size="10" fill="#64748b" text-anchor="end">${Math.round(mx * f)}</text>`; });
  ks.forEach((k, i) => { const x = L + 5 + gap * i + (gap - bw) / 2; let y0 = H - B; [["b", SNR_T.beh.c], ["a", SNR_T.acad.c]].forEach(([q, c]) => { const v = wk[k][q]; if (!v) return; const hh = (H - 10 - B) * v / mx; y0 -= hh; g += `<rect x="${x}" y="${y0}" width="${bw}" height="${Math.max(hh - 1.5, 1)}" rx="3" fill="${c}"/>`; }); g += `<text x="${x + bw / 2}" y="${y0 - 4}" font-size="10.5" font-weight="900" fill="#0f172a" text-anchor="middle">${wk[k].a + wk[k].b}</text><text x="${x + bw / 2}" y="${H - B + 14}" font-size="9.5" fill="#475569" text-anchor="middle">${sdxShort(k)}</text>`; });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">${g}</svg>`;
}

function snrRec(s) {
  const r = [];
  if (s.lvl.k >= 3) r.push("عقد لقاء عاجل مع ولي الأمر والمرشد الطلابي، وإعداد خطة علاجية فردية موثّقة بإطار زمني.");
  if (s.beh.length >= 3) r.push("إحالة الطالب للموجّه الطلابي لدراسة الحالة السلوكية وتطبيق إجراءات قواعد السلوك والمواظبة حسب الدرجة.");
  if (s.acad.length >= 3) r.push(`تنسيق خطة دعم دراسي مع معلمي ${s.subj.filter(x => x.a).slice(0, 3).map(x => x.t).join("، ") || "المواد"} (حصص علاجية، متابعة الواجبات، تواصل أسبوعي مع ولي الأمر).`);
  if (s.top[0] && s.top[0].n >= 3) r.push(`التركيز على معالجة السلوك الأكثر تكراراً: «${s.top[0].t}» (${maAr(s.top[0].n)} مرات).`);
  if (s.absU >= 3) r.push(`متابعة الغياب (${maAr(s.absU)} أيام بدون عذر) لارتباطه المباشر بالمستوى الدراسي.`);
  if (s.pos.length) r.push(`تعزيز الجوانب الإيجابية المرصودة (${maAr(s.pos.length)}) بالتحفيز والإشادة أمام زملائه.`);
  if (!r.length) r.push("متابعة اعتيادية وتواصل ودي مع الطالب وولي أمره، وتحفيزه على الاستمرار.");
  return r;
}

const SNR_CSS = `@page{size:A4;margin:10mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Cairo,sans-serif;color:#0f172a;margin:0;font-size:12px}
.hd{display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid #0f2557;padding-bottom:8px}.hd img{height:56px}.hd .c{text-align:center;font-weight:800;line-height:1.6}.hd .c b{font-size:15px;color:#0f2557}
.ttl{margin:10px 0;background:linear-gradient(135deg,#0f2557,#1e3a8a);color:#fff;border-radius:14px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid #c9a227}.ttl h1{margin:0;font-size:18px}.ttl .m{font-size:11px;opacity:.9;line-height:1.7}
.tag{display:inline-block;padding:3px 12px;border-radius:999px;font-weight:900;font-size:12px}.kp{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:8px 0}.kp div{border:1px solid #e2e8f0;border-radius:10px;padding:7px 4px;text-align:center;border-top:3px solid}.kp b{display:block;font-size:18px}.kp i{font-style:normal;font-size:10.5px;font-weight:800;display:block}.kp small{color:#64748b;font-size:9.5px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.box{border:1px solid #e2e8f0;border-radius:12px;padding:8px 10px;margin:8px 0;break-inside:avoid}.box h3{margin:0 0 6px;font-size:13px;color:#0f2557;border-right:4px solid #c9a227;padding-right:8px}
table{width:100%;border-collapse:collapse;font-size:10.5px}th{background:#0f2557;color:#fff;padding:5px;border-bottom:2px solid #c9a227}td{border:1px solid #e2e8f0;padding:4px 5px;vertical-align:top}tr:nth-child(even) td{background:#f8fafc}tr{break-inside:avoid}
.ty{color:#fff;border-radius:6px;padding:1px 6px;font-size:9.5px;font-weight:800;white-space:nowrap}ul{margin:0;padding-right:18px;line-height:1.9}.sg{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:22px;text-align:center;font-weight:800}.sg div{border-top:1.5px dashed #94a3b8;padding-top:6px}.ft{margin-top:10px;text-align:center;color:#94a3b8;font-size:9.5px}.pb{page-break-before:always}`;

const snrHead = (title, sub, right) => `<div class="hd"><img src="${MOE_LOGO}"><div class="c">المملكة العربية السعودية • وزارة التعليم<br>${ptEsc(SP.region || "الإدارة العامة للتعليم بمحافظة جدة")}<br><b>${ptEsc(SP.name)}</b></div><img src="${SCHOOL_LOGO}"></div><div class="ttl"><div><h1>${title}</h1><div class="m">${sub}</div></div><div style="text-align:left">${right || ""}</div></div>`;

const snrPer = (f, t) => f === "2000-01-01" ? "منذ بداية الرصد حتى " + sdxGreg(t) : `${sdxGreg(f)} — ${sdxGreg(t)}<br>${sdxHij(f)} — ${sdxHij(t)}`;

const snrDT = dk => dk ? `${spxW(dk)} ${sdxShort(dk)}<br><small>${ptEsc(sdxHij(dk))}</small>` : "—";

function snrStuBody(s, B, full = true) {
  const e = ptEsc; const R = snrRec(s); const ev = [...s.beh, ...s.acad, ...s.pos].sort((a, b) => String(b.dk).localeCompare(String(a.dk)));
  const kp = [["🤝 ملاحظات سلوكية", maAr(s.beh.length), SNR_T.beh.c, ""], ["📚 ملاحظات دراسية", maAr(s.acad.length), SNR_T.acad.c, ""], ["🌟 إيجابية", maAr(s.pos.length), SNR_T.pos.c, ""], ["👨‍🏫 معلمون رصدوا", maAr(s.tch.length), "#0f766e", ""], ["🚫 غياب", maAr(s.abs), "#b91c1c", s.attPct != null ? `حضور ${s.attPct}%` : ""], ["⏰ تأخر صباحي", maAr(s.late), "#c2410c", ""]];
  return `${snrHead("🎓 التقرير السلوكي والدراسي للطالب", snrPer(B.D.f, B.D.t), `<div style="font-size:17px;font-weight:900">${e(s.name)}</div><div style="font-size:12px;margin:2px 0 4px">${e(s.cn)}</div><span class="tag" style="background:${s.lvl.bg};color:${s.lvl.c}">${s.lvl.l}</span>`)}
<div class="kp">${kp.map(([l, v, c, sm]) => `<div style="border-top-color:${c}"><i>${l}</i><b style="color:${c}">${v}</b><small>${e(sm)}</small></div>`).join("")}</div>
<div class="g2"><div class="box" style="margin:0"><h3>🧭 توزيع الملاحظات</h3>${snrDonut(s.acad.length, s.beh.length, s.pos.length)}</div><div class="box" style="margin:0"><h3>🔁 الأكثر تكراراً</h3>${snrHBars(s.top.slice(0, 6), 0, 440)}</div></div>
${full && snrWeeks(s) ? `<div class="box"><h3>📈 الملاحظات أسبوعياً (سلوكية ▪ دراسية)</h3>${snrWeeks(s)}</div>` : ""}
${s.subj.length ? `<div class="box"><h3>📘 الملاحظات حسب المادة</h3><table><thead><tr><th>المادة</th><th>دراسية</th><th>سلوكية</th></tr></thead><tbody>${s.subj.map(x => `<tr><td>${e(x.t)}</td><td style="text-align:center">${maAr(x.a)}</td><td style="text-align:center">${maAr(x.b)}</td></tr>`).join("")}</tbody></table></div>` : ""}
<div class="box"><h3>🗓️ سجل الملاحظات المؤرّخ (${maAr(ev.length)})</h3><table><thead><tr><th>م</th><th>التاريخ</th><th>النوع</th><th>الملاحظة</th><th>التفاصيل</th><th>المادة / المعلم</th></tr></thead><tbody>${ev.slice(0, full ? 150 : 25).map((x, i) => `<tr><td>${i + 1}</td><td style="white-space:nowrap">${snrDT(x.dk)}</td><td><span class="ty" style="background:${SNR_T[x.ty].c}">${SNR_T[x.ty].l}</span></td><td style="color:${x.c};font-weight:800">${x.ic} ${e(x.cat)}${x.urg ? " ‼️" : ""}</td><td>${e(x.note)}</td><td>${e([x.subj, x.by].filter(Boolean).join(" • "))}<br><small style="color:#94a3b8">${e(SNR_SRC[x.src])}${x.per ? " • " + e(x.per) : ""}</small></td></tr>`).join("")}</tbody></table></div>
<div class="box" style="background:#fffbeb;border-color:#fde68a"><h3>🧭 التوصيات والإجراءات المقترحة</h3><ul>${R.map(x => `<li>${e(x)}</li>`).join("")}</ul></div>
<div class="sg"><div>ولي الأمر<br><br>&nbsp;</div><div>الموجّه الطلابي<br><br>&nbsp;</div><div>وكيل شؤون الطلاب<br><br>&nbsp;</div><div>مدير المدرسة<br><br>&nbsp;</div></div>`;
}

const snrDoc = (title, body, land) => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${ptEsc(title)}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet"><style>${SNR_CSS}${land ? "@page{size:A4 landscape}" : ""}</style></head><body>${body}<div class="ft">صدر آلياً من منصة المدرسة بتاريخ ${ptEsc(sdxGreg(maKey(new Date())))} الموافق ${ptEsc(sdxHij(maKey(new Date())))} • المصادر: ${Object.values(SNR_SRC).join("، ")}</div><script>setTimeout(()=>print(),800)</script></body></html>`;

function snrTableHTML(L, B, title) {
  const e = ptEsc;
  return snrDoc(title, `${snrHead("📋 " + e(title), snrPer(B.D.f, B.D.t), `<div style="font-size:22px;font-weight:900;color:#fde68a">${maAr(L.length)}</div><div style="font-size:11px">طالباً</div>`)}
<table><thead><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>سلوكية</th><th>دراسية</th><th>إيجابية</th><th>الأكثر تكراراً</th><th>المواد</th><th>غياب</th><th>آخر ملاحظة</th><th>المستوى</th></tr></thead><tbody>${L.map((s, i) => `<tr><td>${i + 1}</td><td style="font-weight:800">${e(s.name)}</td><td style="white-space:nowrap">${e(s.cn)}</td><td style="text-align:center;color:${SNR_T.beh.c};font-weight:900">${maAr(s.beh.length)}</td><td style="text-align:center;color:${SNR_T.acad.c};font-weight:900">${maAr(s.acad.length)}</td><td style="text-align:center;color:#15803d">${maAr(s.pos.length)}</td><td>${s.top.slice(0, 2).map(x => `${x.ic} ${e(x.t)} (${maAr(x.n)})`).join("<br>")}</td><td>${e(s.subj.slice(0, 3).map(x => x.t).join("، "))}</td><td style="text-align:center">${maAr(s.abs)}</td><td style="white-space:nowrap">${s.last ? sdxShort(s.last) : "—"}</td><td><span class="tag" style="background:${s.lvl.bg};color:${s.lvl.c};font-size:10px;padding:1px 8px">${s.lvl.l}</span></td></tr>`).join("")}</tbody></table>
<div class="sg" style="grid-template-columns:repeat(3,1fr)"><div>الموجّه الطلابي</div><div>وكيل شؤون الطلاب</div><div>مدير المدرسة</div></div>`, true);
}

function snrClassHTML(ck, B, withEach) {
  const e = ptEsc; const L = B.flagged.filter(s => s.ck === ck); const all = B.list.filter(s => s.ck === ck && !String(s.sid).startsWith("n:")).length; const cn = spxCN(ck);
  const cat = Object.values(L.flatMap(s => s.top).reduce((o, x) => { o[x.t] = o[x.t] || { ...x, n: 0 }; o[x.t].n += x.n; return o; }, {})).sort((a, b) => b.n - a.n).slice(0, 8);
  const b = L.reduce((a, s) => a + s.beh.length, 0), a = L.reduce((a, s) => a + s.acad.length, 0), p = L.reduce((a, s) => a + s.pos.length, 0);
  const body = `${snrHead(`🏫 تقرير الملاحظات السلوكية والدراسية — ${e(cn)}`, snrPer(B.D.f, B.D.t), `<div style="font-size:22px;font-weight:900;color:#fde68a">${maAr(L.length)} / ${maAr(all)}</div><div style="font-size:11px">طالب عليهم ملاحظات</div>`)}
<div class="kp" style="grid-template-columns:repeat(5,1fr)">${[["👥 طلاب الفصل", maAr(all), "#0f2557"], ["⚠️ عليهم ملاحظات", maAr(L.length), "#c2410c"], ["🤝 سلوكية", maAr(b), SNR_T.beh.c], ["📚 دراسية", maAr(a), SNR_T.acad.c], ["🚨 تدخل عاجل", maAr(L.filter(s => s.lvl.k === 3).length), "#b91c1c"]].map(([l, v, c]) => `<div style="border-top-color:${c}"><i>${l}</i><b style="color:${c}">${v}</b></div>`).join("")}</div>
<div class="g2"><div class="box" style="margin:0"><h3>🧭 توزيع الملاحظات</h3>${snrDonut(a, b, p)}</div><div class="box" style="margin:0"><h3>🔁 أكثر الملاحظات في الفصل</h3>${snrHBars(cat, 0, 440)}</div></div>
<div class="box"><h3>👥 الطلاب حسب عدد الملاحظات</h3>${snrHBars(L.slice(0, 15).map(s => ({ t: s.name.split(" ").slice(0, 3).join(" "), n: s.beh.length + s.acad.length, c: s.lvl.c })), 0)}</div>
<div class="box"><h3>📋 جدول الطلاب</h3><table><thead><tr><th>م</th><th>الطالب</th><th>سلوكية</th><th>دراسية</th><th>إيجابية</th><th>الأكثر تكراراً</th><th>غياب</th><th>المستوى</th></tr></thead><tbody>${L.map((s, i) => `<tr><td>${i + 1}</td><td style="font-weight:800">${e(s.name)}</td><td style="text-align:center">${maAr(s.beh.length)}</td><td style="text-align:center">${maAr(s.acad.length)}</td><td style="text-align:center">${maAr(s.pos.length)}</td><td>${s.top.slice(0, 2).map(x => `${x.ic} ${e(x.t)} (${maAr(x.n)})`).join(" • ")}</td><td style="text-align:center">${maAr(s.abs)}</td><td><span class="tag" style="background:${s.lvl.bg};color:${s.lvl.c};font-size:10px;padding:1px 8px">${s.lvl.l}</span></td></tr>`).join("")}</tbody></table></div>
<div class="sg" style="grid-template-columns:repeat(3,1fr)"><div>الموجّه الطلابي</div><div>وكيل شؤون الطلاب</div><div>مدير المدرسة</div></div>
${withEach ? L.map(s => `<div class="pb"></div>${snrStuBody(s, B, false)}`).join("") : ""}`;
  return snrDoc(`تقرير ${cn}`, body);
}

function StudentNotesPage() {
  const today = maKey(new Date());
  const [per, setPer] = useState("all"); const [d1, setD1] = useState(today); const [d2, setD2] = useState(today);
  const [B, setB] = useState(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const [ck, setCk] = useState(""); const [ty, setTy] = useState("all"); const [lv, setLv] = useState(-1); const [q, setQ] = useState(""); const [sort, setSort] = useState("pts"); const [sel, setSel] = useState(null); const [view, setView] = useState("table"); const [fty, setFty] = useState("all");
  const [f, t] = per === "year" ? inPeriod("year") : spxRange(per, d1, d2);
  useEffect(() => { let on = true; setBusy(true); setErr(""); spxLoad(f, t).then(D => { if (on) { setB(snrBuild(D)); setBusy(false); } }).catch(e => { if (on) { setBusy(false); setErr("تعذّر التحميل"); } }); return () => { on = false; }; }, [f, t]);
  const navy = "#0f2557", gold = "#c9a227";
  const chip = (on, c = navy) => ({ fontFamily: "inherit", fontWeight: 800, fontSize: 12.5, padding: "6px 12px", borderRadius: 999, border: `1.5px solid ${on ? c : "#e2e8f0"}`, background: on ? c : "#fff", color: on ? "#fff" : "#334155", cursor: "pointer", whiteSpace: "nowrap" });
  const card = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 14, boxShadow: "0 4px 18px rgba(15,37,87,.06)" };
  const Svg = ({ h }) => <div dangerouslySetInnerHTML={{ __html: h }} />;
  const pBtn = { background: navy, color: "#fff", borderColor: navy };
  const L = React.useMemo(() => { if (!B) return []; let a = B.flagged.filter(s => (!ck || s.ck === ck) && (lv < 0 || s.lvl.k === lv) && (!q || s.name.includes(q)) && (ty === "all" || (ty === "beh" ? s.beh.length : ty === "acad" ? s.acad.length : s.beh.length && s.acad.length)));
    const so = { pts: (x, y) => y.pts - x.pts, beh: (x, y) => y.beh.length - x.beh.length, acad: (x, y) => y.acad.length - x.acad.length, name: (x, y) => x.name.localeCompare(y.name, "ar"), ck: (x, y) => spxCkSort(x.ck, y.ck) || y.pts - x.pts, last: (x, y) => String(y.last).localeCompare(String(x.last)) }[sort]; return a.slice().sort(so); }, [B, ck, lv, q, ty, sort]);
  const S = B && sel ? B.list.find(s => s.sid === sel) : null;
  const head = <div style={{ background: `linear-gradient(135deg,${navy},#1e3a8a 60%,#312e81)`, borderRadius: 22, padding: "18px 20px", color: "#fff", borderBottom: `5px solid ${gold}`, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -30, top: -40, width: 160, height: 160, borderRadius: 999, background: "rgba(201,162,39,.12)" }} />
    <div style={{ width: 58, height: 58, borderRadius: 18, background: "rgba(255,255,255,.12)", display: "grid", placeItems: "center", fontSize: 30 }}>🎓</div>
    <div style={{ flex: 1, minWidth: 220 }}><div style={{ fontSize: 21, fontWeight: 900 }}>حصر الطلاب ذوي الملاحظات</div><div style={{ fontSize: 12.5, opacity: .85, marginTop: 3 }}>كل ما رصده المعلمون من ملاحظات سلوكية ودراسية — جدول، وتقرير لطالب أو فصل، وطباعة رسمية</div></div>
    {B && <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{[["طلاب عليهم ملاحظات", maAr(B.flagged.length)], ["سلوكية", maAr(B.flagged.reduce((a, s) => a + s.beh.length, 0))], ["دراسية", maAr(B.flagged.reduce((a, s) => a + s.acad.length, 0))], ["تدخل عاجل", maAr(B.flagged.filter(s => s.lvl.k === 3).length)]].map(([l, v]) => <div key={l} style={{ background: "rgba(255,255,255,.1)", borderRadius: 14, padding: "6px 12px", textAlign: "center", minWidth: 74 }}><div style={{ fontSize: 20, fontWeight: 900, color: "#fde68a" }}>{v}</div><div style={{ fontSize: 10.5 }}>{l}</div></div>)}</div>}
  </div>;
  const filt = <div style={{ ...card, marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
    <b style={{ color: navy, fontSize: 13 }}>📅 الفترة:</b>{[["all", "كل الرصد"], ["week", "هذا الأسبوع"], ["month", "هذا الشهر"], ["30", "آخر ٣٠ يوماً"], ["year", "العام الدراسي"], ["custom", "بين تاريخين"]].map(([k, l]) => <button key={k} style={chip(per === k)} onClick={() => setPer(k)}>{l}</button>)}
    {per === "custom" && <><input type="date" className="ma-inp" style={{ width: 150 }} value={d1} onChange={e => setD1(e.target.value)} /><span>إلى</span><input type="date" className="ma-inp" style={{ width: 150 }} value={d2} onChange={e => setD2(e.target.value)} /></>}
    <span style={{ marginInlineStart: "auto", fontSize: 12, color: "#64748b", fontWeight: 700 }}>{busy ? "⏳ جارٍ التحميل…" : err || (f === "2000-01-01" ? "كل البيانات المسجلة" : `${sdxGreg(f)} — ${sdxGreg(t)}`)}</span>
  </div>;
  const wrap = ch => <div className="px-2 md:px-5 py-4" style={{ maxWidth: 1200, margin: "0 auto" }}>{head}{filt}{ch}</div>;
  if (!B) return wrap(<div style={{ ...card, marginTop: 12, textAlign: "center", padding: 40, fontWeight: 800, color: "#64748b" }}>{busy ? "⏳ جارٍ حصر ملاحظات الطلاب من كل الأقسام…" : err}</div>);
  // ── تقرير طالب ──
  if (S) { const R = snrRec(S); const ev = [...S.beh, ...S.acad, ...S.pos].filter(e => fty === "all" || e.ty === fty).sort((a, b) => String(b.dk).localeCompare(String(a.dk)));
    return wrap(<>
      <div style={{ ...card, marginTop: 12, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", borderRight: `6px solid ${S.lvl.c}` }}>
        <button style={chip(false)} onClick={() => setSel(null)}>→ رجوع للجدول</button>
        <div style={{ width: 46, height: 46, borderRadius: 14, background: `linear-gradient(135deg,${S.lvl.c},${navy})`, color: "#fff", display: "grid", placeItems: "center", fontWeight: 900, fontSize: 18 }}>{String(S.name).trim()[0]}</div>
        <div style={{ flex: 1, minWidth: 180 }}><div style={{ fontSize: 19, fontWeight: 900, color: navy }}>{S.name}</div><div style={{ fontSize: 12.5, color: "#475569", fontWeight: 700 }}>{S.cn} • <span style={{ background: S.lvl.bg, color: S.lvl.c, borderRadius: 999, padding: "1px 10px", fontWeight: 900 }}>{S.lvl.l}</span>{S.rank ? ` • الترتيب ${maAr(S.rank)} من ${maAr(B.flagged.length)}` : ""}</div></div>
        <button className="ma-btn" style={pBtn} onClick={() => printWindow(snrDoc(`تقرير ${S.name}`, snrStuBody(S, B, true)))}>🖨️ طباعة تقرير الطالب</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 10, marginTop: 12 }}>{[["🤝", "ملاحظات سلوكية", S.beh.length, SNR_T.beh.c], ["📚", "ملاحظات دراسية", S.acad.length, SNR_T.acad.c], ["🌟", "إيجابية", S.pos.length, SNR_T.pos.c], ["👨‍🏫", "معلمون رصدوا", S.tch.length, "#0f766e"], ["🚫", "أيام الغياب", S.abs, "#b91c1c"], ["⏰", "تأخر صباحي", S.late, "#c2410c"]].map(([ic, l, v, c]) => <div key={l} style={{ ...card, padding: 12, borderTop: `4px solid ${c}` }}><div style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>{ic} {l}</div><div style={{ fontSize: 28, fontWeight: 900, color: c }}>{maAr(v)}</div></div>)}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 12, marginTop: 12 }}>
        <div style={card}><div style={{ fontWeight: 900, color: navy, marginBottom: 6 }}>🧭 توزيع الملاحظات</div><Svg h={snrDonut(S.acad.length, S.beh.length, S.pos.length)} /></div>
        <div style={card}><div style={{ fontWeight: 900, color: navy, marginBottom: 6 }}>🔁 الأكثر تكراراً</div><Svg h={snrHBars(S.top.slice(0, 7), 0, 460)} /></div>
        {snrWeeks(S) && <div style={{ ...card, gridColumn: "1/-1" }}><div style={{ fontWeight: 900, color: navy, marginBottom: 6 }}>📈 الملاحظات أسبوعياً <span style={{ color: SNR_T.beh.c }}>■ سلوكية</span> <span style={{ color: SNR_T.acad.c }}>■ دراسية</span></div><Svg h={snrWeeks(S)} /></div>}
        {S.subj.length > 0 && <div style={card}><div style={{ fontWeight: 900, color: navy, marginBottom: 6 }}>📘 حسب المادة</div><Svg h={snrHBars(S.subj.map(x => ({ t: x.t, n: x.a + x.b, c: x.a >= x.b ? SNR_T.acad.c : SNR_T.beh.c })), 0, 460)} /></div>}
        <div style={{ ...card, background: "#fffbeb", borderColor: "#fde68a" }}><div style={{ fontWeight: 900, color: "#92400e", marginBottom: 6 }}>🧭 التوصيات المقترحة</div>{R.map((x, i) => <div key={i} style={{ fontSize: 13, lineHeight: 1.9 }}>• {x}</div>)}</div>
      </div>
      <div style={{ ...card, marginTop: 12 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}><b style={{ color: navy }}>🗓️ سجل الملاحظات ({maAr(ev.length)})</b><span style={{ flex: 1 }} />{[["all", "الكل", navy], ...Object.entries(SNR_T).map(([k, v]) => [k, v.l, v.c])].map(([k, l, c]) => <button key={k} style={chip(fty === k, c)} onClick={() => setFty(k)}>{l}</button>)}</div>
        {ev.length ? <div style={{ position: "relative", paddingRight: 18 }}><div style={{ position: "absolute", right: 6, top: 4, bottom: 4, width: 2, background: "#e2e8f0" }} />
          {ev.slice(0, 300).map((e, i) => <div key={i} style={{ position: "relative", padding: "8px 11px", marginBottom: 6, background: "#f8fafc", borderRadius: 12, border: "1px solid #eef2f7" }}><span style={{ position: "absolute", right: -17, top: 13, width: 10, height: 10, borderRadius: 99, background: SNR_T[e.ty].c, boxShadow: "0 0 0 3px #fff" }} />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: e.c, fontSize: 13 }}>{e.ic} {e.cat}{e.urg ? " ‼️" : ""}</b><span style={{ background: SNR_T[e.ty].bg, color: SNR_T[e.ty].c, borderRadius: 6, padding: "0 7px", fontSize: 10.5, fontWeight: 900 }}>{SNR_T[e.ty].l}</span>{e.subj && <span style={{ fontSize: 11, fontWeight: 800, color: "#334155", background: "#eef2f7", borderRadius: 6, padding: "0 6px" }}>📘 {e.subj}</span>}<span style={{ marginInlineStart: "auto", fontSize: 11.5, color: "#475569", fontWeight: 700 }}>{e.dk ? `${spxW(e.dk)} ${sdxShort(e.dk)} • ${sdxHij(e.dk)}` : ""}</span></div>
            {e.note ? <div style={{ fontSize: 12.5, color: "#1e293b", marginTop: 3 }}>💬 {e.note}</div> : null}
            <div style={{ fontSize: 10.5, color: "#94a3b8", marginTop: 2, fontWeight: 700 }}>{e.by ? `👤 ${e.by} • ` : ""}{SNR_SRC[e.src]}{e.per ? ` • ${e.per}` : ""}</div></div>)}</div> : <div style={{ textAlign: "center", color: "#15803d", fontWeight: 900, padding: 20 }}>🌟 لا توجد ملاحظات</div>}
      </div></>); }
  // ── الجدول ──
  const clsList = B.cks.map(k => ({ ck: k, n: B.flagged.filter(s => s.ck === k).length, all: B.list.filter(s => s.ck === k && !String(s.sid).startsWith("n:")).length }));
  const th = (k, l) => <th onClick={() => k && setSort(k)} style={{ cursor: k ? "pointer" : "default", background: navy, color: "#fff", padding: "9px 6px", fontSize: 12, borderBottom: `3px solid ${gold}`, whiteSpace: "nowrap" }}>{l}{sort === k ? " ▾" : ""}</th>;
  return wrap(<>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 12, marginTop: 12 }}>
      <div style={card}><div style={{ fontWeight: 900, color: navy, marginBottom: 6 }}>🔁 أكثر الملاحظات تكراراً في المدرسة</div><Svg h={snrHBars(B.cat.slice(0, 7), 0, 480)} /></div>
      <div style={card}><div style={{ fontWeight: 900, color: navy, marginBottom: 6 }}>🏫 الفصول — اضغط لتقرير الفصل</div><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: 6 }}>{clsList.map(c => <button key={c.ck} onClick={() => setCk(ck === c.ck ? "" : c.ck)} style={{ fontFamily: "inherit", textAlign: "right", border: `1.5px solid ${ck === c.ck ? navy : "#e2e8f0"}`, background: ck === c.ck ? "#eef2ff" : "#fff", borderRadius: 12, padding: "7px 9px", cursor: "pointer" }}><div style={{ fontWeight: 900, fontSize: 12.5, color: navy }}>{spxCN(c.ck)}</div><div style={{ height: 5, background: "#eef2f7", borderRadius: 9, margin: "5px 0" }}><div style={{ width: `${c.all ? Math.min(100, 100 * c.n / c.all) : 0}%`, height: "100%", background: c.n / Math.max(1, c.all) > .3 ? "#b91c1c" : "#c2410c", borderRadius: 9 }} /></div><div style={{ fontSize: 11, color: "#64748b", fontWeight: 700 }}>{maAr(c.n)} من {maAr(c.all)} طالب</div></button>)}</div></div>
    </div>
    {ck && <div style={{ ...card, marginTop: 12, background: "#eef2ff", borderColor: "#c7d2fe", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: navy, fontSize: 15 }}>🏫 {spxCN(ck)}</b><span style={{ fontSize: 12.5, color: "#475569", fontWeight: 700 }}>{maAr(B.flagged.filter(s => s.ck === ck).length)} طالباً عليهم ملاحظات</span><span style={{ flex: 1 }} /><button className="ma-btn" style={pBtn} onClick={() => printWindow(snrClassHTML(ck, B, false))}>🖨️ تقرير الفصل</button><button className="ma-btn" onClick={() => printWindow(snrClassHTML(ck, B, true))}>🖨️ تقرير الفصل + تقرير لكل طالب</button><button className="ma-btn" onClick={() => setCk("")}>✕</button></div>}
    <div style={{ ...card, marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
      <input className="ma-inp" style={{ flex: 1, minWidth: 170 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 ابحث باسم الطالب…" />
      <select className="ma-inp" style={{ width: 170 }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{B.cks.map(k => <option key={k} value={k}>{spxCN(k)}</option>)}</select>
      {[["all", "الكل"], ["beh", "🤝 سلوكية"], ["acad", "📚 دراسية"], ["both", "كلاهما"]].map(([k, l]) => <button key={k} style={chip(ty === k)} onClick={() => setTy(k)}>{l}</button>)}
      <select className="ma-inp" style={{ width: 140 }} value={lv} onChange={e => setLv(+e.target.value)}><option value={-1}>كل المستويات</option><option value={3}>🚨 تدخل عاجل</option><option value={2}>متابعة مكثفة</option><option value={1}>متابعة</option><option value={0}>تنبيه</option></select>
      <button className="ma-btn" style={pBtn} onClick={() => printWindow(snrTableHTML(L, B, ck ? `حصر الطلاب ذوي الملاحظات — ${spxCN(ck)}` : "حصر الطلاب ذوي الملاحظات السلوكية والدراسية"))}>🖨️ طباعة الجدول ({maAr(L.length)})</button>
    </div>
    <div style={{ ...card, marginTop: 12, padding: 0, overflow: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, minWidth: 860 }}><thead><tr>{th(null, "م")}{th("name", "اسم الطالب")}{th("ck", "الفصل")}{th("beh", "🤝 سلوكية")}{th("acad", "📚 دراسية")}{th(null, "🌟")}{th(null, "الأكثر تكراراً")}{th(null, "المواد")}{th(null, "🚫 غياب")}{th("last", "آخر ملاحظة")}{th("pts", "المستوى")}{th(null, "")}</tr></thead>
        <tbody>{L.map((s, i) => <tr key={s.sid} style={{ background: i % 2 ? "#f8fafc" : "#fff", cursor: "pointer" }} onClick={() => { setSel(s.sid); setFty("all"); window.scrollTo(0, 0); }}>
          <td style={{ padding: "8px 6px", textAlign: "center", fontWeight: 800, color: "#94a3b8" }}>{maAr(i + 1)}</td>
          <td style={{ padding: "8px 6px", fontWeight: 900, color: navy }}>{s.name}{s.urg ? <span title="تقييم عاجل" style={{ marginInlineStart: 4 }}>‼️</span> : null}</td>
          <td style={{ padding: "8px 6px", whiteSpace: "nowrap", color: "#475569", fontWeight: 700 }}>{s.cn}</td>
          <td style={{ textAlign: "center" }}>{s.beh.length ? <span style={{ background: SNR_T.beh.bg, color: SNR_T.beh.c, borderRadius: 8, padding: "2px 10px", fontWeight: 900 }}>{maAr(s.beh.length)}</span> : "—"}</td>
          <td style={{ textAlign: "center" }}>{s.acad.length ? <span style={{ background: SNR_T.acad.bg, color: SNR_T.acad.c, borderRadius: 8, padding: "2px 10px", fontWeight: 900 }}>{maAr(s.acad.length)}</span> : "—"}</td>
          <td style={{ textAlign: "center", color: "#15803d", fontWeight: 800 }}>{s.pos.length ? maAr(s.pos.length) : "—"}</td>
          <td style={{ padding: "6px", fontSize: 11.5 }}>{s.top.slice(0, 2).map(x => <div key={x.t} style={{ color: x.c, fontWeight: 800 }}>{x.ic} {x.t} <span style={{ color: "#64748b" }}>×{maAr(x.n)}</span></div>)}</td>
          <td style={{ padding: "6px", fontSize: 11.5, color: "#475569" }}>{s.subj.slice(0, 3).map(x => x.t).join("، ") || "—"}</td>
          <td style={{ textAlign: "center", fontWeight: 800, color: s.absU >= 3 ? "#b91c1c" : "#475569" }}>{maAr(s.abs)}</td>
          <td style={{ textAlign: "center", fontSize: 11.5, color: "#475569", whiteSpace: "nowrap" }}>{s.last ? `${spxW(s.last)} ${sdxShort(s.last)}` : "—"}</td>
          <td style={{ textAlign: "center" }}><span style={{ background: s.lvl.bg, color: s.lvl.c, borderRadius: 999, padding: "2px 10px", fontWeight: 900, fontSize: 11.5, whiteSpace: "nowrap" }}>{s.lvl.l}</span></td>
          <td style={{ textAlign: "center" }}><button title="طباعة تقرير الطالب" onClick={ev => { ev.stopPropagation(); printWindow(snrDoc(`تقرير ${s.name}`, snrStuBody(s, B, true))); }} style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: 8, cursor: "pointer", padding: "2px 7px" }}>🖨️</button></td>
        </tr>)}{!L.length && <tr><td colSpan={12} style={{ textAlign: "center", padding: 30, color: "#15803d", fontWeight: 900 }}>🌟 لا يوجد طلاب بهذه المعايير</td></tr>}</tbody></table>
    </div>
    <div style={{ fontSize: 11.5, color: "#64748b", marginTop: 8, fontWeight: 700, lineHeight: 1.8 }}>المصادر: {Object.values(SNR_SRC).join(" • ")}. المستوى يُحسب من مجموع الملاحظات السلوكية والدراسية مع مضاعفة التقييمات العاجلة.</div>
  </>);
}


const SPX_PERS = [["all", "منذ بداية الإدخال"], ["day", "يوم محدد"], ["week", "هذا الأسبوع"], ["month", "هذا الشهر"], ["30", "آخر ٣٠ يوماً"], ["custom", "بين تاريخين"]];

const spxTop = arr => Object.values(arr.reduce((o, x) => { o[x.c.t] = o[x.c.t] || { ...x.c, n: 0 }; o[x.c.t].n++; return o; }, {})).sort((a, b) => b.n - a.n);

function StudentPerformancePage({ by = "الإدارة" }) {
  const today = maKey(new Date());
  const [per, setPer] = useState("all"); const [d1, setD1] = useState(today); const [d2, setD2] = useState(today);
  const [raw, setRaw] = useState(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [rk, setRk] = useState(0); const [stamp, setStamp] = useState(0);
  const [sec, setSec] = useState("att"); const [ck, setCk] = useState(""); const [q, setQ] = useState(""); const [sid, setSid] = useState(null); const [legacy, setLegacy] = useState(""); const [sortA, setSortA] = useState("abs");
  const [f, t] = spxRange(per, d1, d2);
  useEffect(() => { let on = true; setBusy(true); setErr(""); spxLoad(f, t).then(r => { if (on) { setRaw(r); setStamp(Date.now()); setBusy(false); } }).catch(e => { console.error(e); if (on) { setErr("تعذّر تحميل البيانات"); setBusy(false); } }); return () => { on = false; }; }, [f, t, rk]);
  useEffect(() => { const iv = setInterval(() => { if (document.visibilityState !== "hidden") setRk(x => x + 1); }, 180000); return () => clearInterval(iv); }, []);
  const X = React.useMemo(() => raw ? spxCompute(raw) : null, [raw]);
  const S = SPX_SEC[sec] || SPX_SEC.att; const rt = X ? spxRangeTxt(X) : "";
  const cls = X && ck ? X.classes.find(c => c.ck === ck) : null;
  const openS = id => { setSid(id); setSec("stu"); };
  const pdf = k => X && printWindow(spxReportHTML(k, X, { ck }));

  const KPIs = () => { if (!X) return null; const T = X.T;
    const A = sec === "att" ? [["✅", "نسبة الحضور", T.attPct === null ? "—" : T.attPct, "٪", `${T.days} يوم دراسي مسجّل`], ["❌", "أيام الغياب", T.abs, "", `${T.absStu} طالباً غابوا يوماً على الأقل`], ["⏰", "حالات التأخر", T.late, "", `${T.lateStu} طالباً`], ["⏱️", "دقائق التأخر", T.lateMins, "", sdxDur(T.lateMins)], ["🏆", "حضور كامل", T.perfect.length, "", "بلا غياب ولا تأخر"], ["👥", "الطلاب", T.n, "", T.extra ? `+${T.extra} في السجلات خارج الكشف` : "حسب الكشوف"]]
      : sec === "late" ? [["⏰", "حالات التأخر", T.late, "", `${T.lateStu} طالباً تأخروا`], ["⏱️", "مجموع الدقائق", T.lateMins, "", sdxDur(T.lateMins)], ["📏", "متوسط التأخر", T.lateAvg, " د", "لكل حالة"], ["🔔", "بعد بدء الحصة الأولى", T.lateP1, "", `بعد ${T.lcfg.p1 || "—"}`], ["🔁", "متكرر (٣ مرات فأكثر)", T.lateRep, "", "طالباً"], ["✅", "الالتزام بالموعد", T.punct === null ? "—" : T.punct, T.punct === null ? "" : "٪", `${T.onTime.length} طالباً بلا تأخر`]]
      : sec === "beh" ? [["📝", "ملاحظات سلبية", T.neg, "", `${T.negStu} طالباً`], ["🗒️", "الملاحظات السلوكية", T.bnN, "", "من سجل الملاحظات"], ["🚸", "مخالفات السلوك اليومي", T.dcN, "", "رصد المعلمين"], ["🏫", "مخالفات الفصول", T.dcClsN, "", "نظافة وترتيب"], ["🌟", "سلوك إيجابي", T.pos, "", `${T.byPos.length} طالباً`], ["✨", "بلا ملاحظات", Math.max(0, T.n - T.negStu), "", "طالباً"]]
      : sec === "ev" ? [["📘", "متوسط التقييم", T.ev === null ? "—" : T.ev, T.ev === null ? "" : "٪", "من المتابعة اليومية"], ["🧾", "عدد التقييمات", T.evN, "", "رصد في الحصص"], ...T.sdDist.map(({ cr, v, tot }) => [cr.ic, cr.t, tot ? Math.round(100 * v[0].n / tot) : "—", tot ? "٪" : "", `«${v[0].l}» من ${tot}`])]
      : [];
    if (!A.length) return null;
    return <div className="spx-kpis">{A.map(([ic, l, v, suf, em]) => <div key={l} className="spx-kpi"><small>{ic} {l}</small><b>{typeof v === "number" ? <SdxCount v={v} dec={String(v).includes(".") ? 1 : 0} suf={suf} /> : v}</b><em>{em}</em></div>)}</div>; };

  const Hero = () => <div className="spx-hero" style={sec in SPX_SEC ? { background: `radial-gradient(120% 140% at 85% 0%,${S.c} 0%,${S.c2} 55%,${S.dk} 100%)` } : {}}>
    <div className="flex items-start justify-between gap-3 flex-wrap">
      <div><div style={{ fontSize: 12, fontWeight: 800, color: "#fde68a" }}>حساب مباشر من جميع السجلات المدخلة دون استثناء</div>
        <h2 style={{ fontSize: 26, fontWeight: 900, margin: "2px 0 0" }}>🎓 متابعة أداء الطلاب{sec in SPX_SEC ? ` — ${S.t}` : ""}</h2>
        <div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{X ? `${rt} • ${X.T.n} طالباً في ${X.classes.length} فصلاً` : busy ? "⏳ جارٍ التحميل…" : ""}{stamp ? ` • 🔄 آخر تحديث ${new Date(stamp).toLocaleTimeString("ar-SA-u-nu-latn", { hour: "2-digit", minute: "2-digit" })}` : ""}</div></div>
      <div className="flex gap-2 flex-wrap spx-noprint"><button className="spx-btn ghost" disabled={busy} onClick={() => setRk(x => x + 1)}>{busy ? "⏳" : "🔄"} تحديث</button>{sec in SPX_SEC && <button className="spx-btn gold spx-noprint" disabled={!X} onClick={() => pdf(sec)}>🖨️ تقرير {S.t} PDF{cls ? ` — ${cls.name}` : ""}</button>}</div>
    </div>
    {KPIs()}
  </div>;

  const Bar = ({ v, max, c }) => <div className="spx-bar"><div style={{ width: `${max ? Math.min(100, 100 * v / max) : 0}%`, background: c }} /></div>;
  const Bars = ({ items, empty = "لا يوجد" }) => items.length ? <div>{items.slice(0, 9).map(x => <div key={x.t} className="spx-hbar"><span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.ic} {x.t}</span><Bar v={x.n} max={items[0].n} c={x.c} /><b style={{ textAlign: "left" }}>{x.n}</b></div>)}</div> : <div style={{ color: "#94a3b8", fontWeight: 800 }}>{empty}</div>;
  const ClassPick = () => <select className="spx-inp" value={ck} onChange={e => setCk(e.target.value)}><option value="">🏫 كل الفصول (المدرسة)</option>{X.classes.map(c => <option key={c.ck} value={c.ck}>{c.name} ({c.n})</option>)}</select>;
  const filt = L => L.filter(s => !q || cvNorm(s.name).includes(cvNorm(q)));
  const Cls = ({ s }) => <span className="spx-tag">{spxCN(s.ck)}</span>;
  const ClsRow = ({ c, i, bar, max, cells }) => <div className="spx-li" style={{ gridTemplateColumns: `34px minmax(120px,1fr) minmax(140px,2fr) repeat(${cells.length},minmax(64px,.6fr))`, ...(ck === c.ck ? { borderColor: S.c, boxShadow: `0 0 0 3px ${S.c}22` } : {}) }} onClick={() => setCk(ck === c.ck ? "" : c.ck)}>
    <div className="spx-rank" style={{ background: S.c }}>{i + 1}</div><div className="nm">{c.name} <small style={{ color: "#64748b" }}>({c.n})</small></div><Bar v={bar} max={max} c={S.c} />
    {cells.map(([v, l, col]) => <div key={l} className="spx-cnt"><b style={{ color: col }}>{v}</b><small>{l}</small></div>)}</div>;

  // ── ١) الغياب والتأخر
  const Att = () => { const T = X.T; const base = cls ? cls.L : X.list;
    const L = filt(base.slice().sort(sortA === "late" ? (a, b) => b.late - a.late || b.lateMins - a.lateMins || b.abs - a.abs : sortA === "mins" ? (a, b) => b.lateMins - a.lateMins || b.late - a.late : (a, b) => b.abs - a.abs || b.late - a.late || b.lateMins - a.lateMins)).filter(s => cls || s.abs || s.late);
    const mxA = Math.max(1, ...base.map(s => s.abs)), mxD = Math.max(1, ...T.daily.map(d => d.n)), mxW = Math.max(1, ...T.wd); const CL = X.classes.slice().sort((a, b) => b.abs - a.abs || b.late - a.late);
    return <div className="grid gap-3">
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>📈 الغياب يوماً بيوم <small style={{ color: "#64748b", fontWeight: 700 }}>({T.days} يوم)</small></div>
          <div className="spx-hm">{T.daily.map(d => <div key={d.dk} title={`${spxW(d.dk)} ${d.dk}: ${d.n} غائب • ${d.l} متأخر`} style={{ height: `${6 + 84 * d.n / mxD}%`, background: `linear-gradient(180deg,${S.c},${S.c2})`, opacity: .35 + .65 * d.n / mxD }} />)}</div>
          <div className="flex justify-between" style={{ fontSize: 11, fontWeight: 800, color: "#64748b" }}><span>{T.daily[0] ? spxSh(T.daily[0].dk) : ""}</span><span>{T.daily.length ? (() => { const m = T.daily.reduce((a, b) => b.n > a.n ? b : a); return `أعلى يوم: ${spxW(m.dk)} ${spxSh(m.dk)} (${m.n})`; })() : ""}</span><span>{T.daily.length ? spxSh(T.daily[T.daily.length - 1].dk) : ""}</span></div></div>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>📅 الغياب حسب أيام الأسبوع</div>
          <div className="flex items-end gap-3" style={{ height: 120 }}>{T.wd.map((n, i) => <div key={i} style={{ flex: 1, textAlign: "center" }}><div style={{ fontSize: 12, fontWeight: 900, color: S.c2 }}>{n}</div><div style={{ height: 6 + 84 * n / mxW, background: n === mxW ? `linear-gradient(180deg,${S.c},${S.c2})` : "#fecdd3", borderRadius: "10px 10px 4px 4px" }} /><div style={{ fontSize: 12, fontWeight: 800, marginTop: 4 }}>{SPX_WD[i]}</div></div>)}</div></div>
      </div>
      <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>🏫 الفصول — من الأعلى غياباً <small style={{ color: "#64748b", fontWeight: 700 }}>اضغط على الفصل لعرض طلابه</small></div>
        <div className="spx-lst">{CL.map((c, i) => <ClsRow key={c.ck} c={c} i={i} bar={c.abs} max={Math.max(1, ...CL.map(x => x.abs))} cells={[[c.abs, "غياب", S.c], [c.late, "تأخر", "#d97706"], [(c.attPct ?? "—") + "٪", "حضور", "#0f7b5f"], [c.perfect, "حضور كامل", "#0f7b5f"]]} />)}</div></div>
      <div className="spx-card">
        <div className="flex gap-2 flex-wrap items-center mb-2"><div className="spx-h" style={{ margin: 0, color: S.c2 }}>{cls ? `🏫 ${cls.name} — طلاب الفصل من الأعلى غياباً` : "🎓 الأعلى غياباً على مستوى المدرسة"} ({L.length})</div>
          <div className="flex gap-2 flex-wrap" style={{ marginRight: "auto" }}><ClassPick /><select className="spx-inp" value={sortA} onChange={e => setSortA(e.target.value)}><option value="abs">الترتيب: الغياب</option><option value="late">الترتيب: مرات التأخر</option><option value="mins">الترتيب: دقائق التأخر</option></select><input className="spx-inp" style={{ width: 180 }} placeholder="🔎 بحث…" value={q} onChange={e => setQ(e.target.value)} /></div></div>
        <div className="spx-lst">{L.map((s, i) => <div key={s.sid} className="spx-li" onClick={() => openS(s.sid)}>
          <div className="spx-rank" style={{ background: s.abs ? S.c : "#94a3b8" }}>{i + 1}</div><div className="nm">{s.name}{!s.inRos && <small style={{ color: "#b45309" }}> • خارج الكشف</small>}</div><div className="spx-hide"><Cls s={s} /></div>
          <div className="spx-hide"><Bar v={s.abs} max={mxA} c={`linear-gradient(90deg,${S.c}99,${S.c})`} /></div>
          <div className="spx-cnt"><b style={{ color: s.abs ? S.c : "#94a3b8" }}>{s.abs}</b><small>غياب</small></div><div className="spx-cnt spx-hide"><b style={{ color: s.late ? "#d97706" : "#94a3b8" }}>{s.late}</b><small>تأخر</small></div><div className="spx-cnt spx-hide"><b style={{ color: s.lateMins ? "#b45309" : "#94a3b8" }}>{s.lateMins}</b><small>دقيقة</small></div>
        </div>)}{!L.length && <div style={{ textAlign: "center", color: "#15803d", fontWeight: 900, padding: 16 }}>🎉 لا يوجد غياب ولا تأخر</div>}</div>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>⏰ أسباب التأخر</div><Bars items={T.lateReasons} /></div>
        <div className="spx-card"><div className="spx-h" style={{ color: "#0f7b5f" }}>🏆 حضور كامل بلا غياب ولا تأخر ({T.perfect.length})</div><div className="flex flex-wrap gap-1" style={{ maxHeight: 260, overflow: "auto" }}>{T.perfect.map(s => <span key={s.sid} className="spx-chip" style={{ background: "#ecfdf5", color: "#065f46", fontSize: 12 }}>{s.name} <small style={{ opacity: .7 }}>• {spxCN(s.ck)}</small></span>)}</div></div>
      </div>
    </div>; };

  // ── ⏰ التأخر الصباحي
  const Late = () => { const T = X.T; const base = cls ? cls.byLate : T.byLate; const L = filt(base).filter(s => cls || s.late); const CL = X.classes.slice().sort((a, b) => b.late - a.late || b.lateMins - a.lateMins);
    const mxD = Math.max(1, ...T.lateDaily.map(d => d.n)), mxW = Math.max(1, ...T.lateWd), mxB = Math.max(1, ...T.lateBk.map(b => b.n)), mxK = Math.max(1, ...T.lateClock.map(b => b.n)), mxL = Math.max(1, ...base.map(s => s.lateMins));
    return <div className="grid gap-3">
      <div className="spx-card" style={{ background: "linear-gradient(90deg,#fff7ed,#fff)", padding: 10, fontSize: 12.5, fontWeight: 800, color: "#9a3412" }}>⏱️ بداية الطابور {T.lcfg.lineup || "—"} • بداية الحصة الأولى {T.lcfg.p1 || "—"} — الدقائق من سجل التأخر نفسه، وتُحسب من وقت الحضور عند غيابها، ولا يُحتسب للطالب أكثر من سجل واحد في اليوم.</div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>📈 التأخر يوماً بيوم</div>
          <div className="spx-hm">{T.lateDaily.map(d => <div key={d.dk} title={`${spxW(d.dk)} ${d.dk}: ${d.n} متأخر • ${d.m} دقيقة`} style={{ height: `${6 + 84 * d.n / mxD}%`, background: `linear-gradient(180deg,#fb923c,${S.c2})`, opacity: .35 + .65 * d.n / mxD }} />)}</div>
          <div className="flex justify-between" style={{ fontSize: 11, fontWeight: 800, color: "#64748b" }}><span>{T.lateDaily[0] ? spxSh(T.lateDaily[0].dk) : ""}</span><span>{T.lateDaily.length ? (() => { const m = T.lateDaily.reduce((a, b) => b.n > a.n ? b : a); return `الذروة: ${spxW(m.dk)} ${spxSh(m.dk)} (${m.n})`; })() : ""}</span><span>{T.lateDaily.length ? spxSh(T.lateDaily[T.lateDaily.length - 1].dk) : ""}</span></div></div>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>⏳ مدة التأخر</div>{T.lateBk.map(b => <div key={b.l} className="spx-hbar" style={{ gridTemplateColumns: "120px 1fr 42px" }}><span>{b.l}</span><Bar v={b.n} max={mxB} c={b.c} /><b style={{ textAlign: "left" }}>{b.n}</b></div>)}{T.late0 > 0 && <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 800 }}>+ {T.late0} حالة بلا دقائق مسجّلة</div>}</div>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>🕖 أوقات الوصول</div><div className="flex items-end gap-1" style={{ height: 110 }}>{T.lateClock.map(b => <div key={b.l} style={{ flex: 1, textAlign: "center" }} title={`${b.l}: ${b.n}`}><div style={{ fontSize: 10, fontWeight: 900, color: S.c2 }}>{b.n || ""}</div><div style={{ height: 4 + 70 * b.n / mxK, background: S.c, borderRadius: "6px 6px 2px 2px", opacity: .4 + .6 * b.n / mxK }} /><div style={{ fontSize: 9.5, fontWeight: 800, color: "#64748b", direction: "ltr" }}>{b.l}</div></div>)}</div></div>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>📅 حسب أيام الأسبوع</div><div className="flex items-end gap-3" style={{ height: 110 }}>{T.lateWd.map((n, i) => <div key={i} style={{ flex: 1, textAlign: "center" }}><div style={{ fontSize: 12, fontWeight: 900, color: S.c2 }}>{n}</div><div style={{ height: 6 + 74 * n / mxW, background: n === mxW ? `linear-gradient(180deg,${S.c},${S.c2})` : "#fed7aa", borderRadius: "10px 10px 4px 4px" }} /><div style={{ fontSize: 12, fontWeight: 800, marginTop: 4 }}>{SPX_WD[i]}</div></div>)}</div></div>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>💬 أسباب التأخر</div><Bars items={T.lateReasons} /></div>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>🏠 أماكن السكن الأكثر تأخراً</div><Bars items={T.homes} empty="لم يُسجَّل مكان السكن" /></div>
      </div>
      <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>🏫 الفصول — من الأكثر تأخراً <small style={{ color: "#64748b", fontWeight: 700 }}>اضغط على الفصل لعرض طلابه</small></div>
        <div className="spx-lst">{CL.map((c, i) => <ClsRow key={c.ck} c={c} i={i} bar={c.lateMins} max={Math.max(1, ...CL.map(x => x.lateMins))} cells={[[c.late, "حالة", S.c], [c.lateMins, "دقيقة", S.c2], [c.lateStu, "طالباً", "#334155"], [c.lateP1, "بعد الحصة ١", "#b91c1c"], [(c.punct ?? "—") + "٪", "التزام", "#0f7b5f"]]} />)}</div></div>
      <div className="spx-card">
        <div className="flex gap-2 flex-wrap items-center mb-2"><div className="spx-h" style={{ margin: 0, color: S.c2 }}>{cls ? `🏫 ${cls.name} — من الأكثر تأخراً` : "🎓 الأكثر تأخراً على مستوى المدرسة"} ({L.length})</div><div className="flex gap-2" style={{ marginRight: "auto" }}><ClassPick /><input className="spx-inp" style={{ width: 180 }} placeholder="🔎 بحث…" value={q} onChange={e => setQ(e.target.value)} /></div></div>
        <div className="spx-lst">{L.map((s, i) => { const rs = spxTop(s.lateL.map(x => ({ c: { t: x.reason, ic: "", c: "#c2410c" } }))).slice(0, 2); return <div key={s.sid} className="spx-li" style={{ gridTemplateColumns: "34px minmax(150px,1.2fr) 100px minmax(110px,1.2fr) repeat(4,minmax(58px,.5fr)) minmax(120px,1fr)" }} onClick={() => openS(s.sid)}>
          <div className="spx-rank" style={{ background: s.late ? (s.late >= 3 ? S.c2 : S.c) : "#94a3b8" }}>{i + 1}</div><div className="nm">{s.name}{s.late >= 3 && <small style={{ color: S.c2 }}> • متكرر</small>}</div><div className="spx-hide"><Cls s={s} /></div>
          <div className="spx-hide"><Bar v={s.lateMins} max={mxL} c={`linear-gradient(90deg,#fdba74,${S.c})`} /></div>
          <div className="spx-cnt"><b style={{ color: s.late ? S.c : "#94a3b8" }}>{s.late}</b><small>مرة</small></div><div className="spx-cnt spx-hide"><b style={{ color: s.lateMins ? S.c2 : "#94a3b8" }}>{s.lateMins}</b><small>دقيقة</small></div><div className="spx-cnt spx-hide"><b>{s.lateAvg || "—"}</b><small>متوسط</small></div><div className="spx-cnt spx-hide"><b style={{ color: s.lateP1 ? "#b91c1c" : "#94a3b8" }}>{s.lateP1}</b><small>بعد الحصة ١</small></div>
          <div className="spx-hide flex gap-1 flex-wrap">{rs.map(x => <span key={x.t} className="spx-chip" style={{ background: "#ffedd5", color: "#9a3412" }}>{x.t}{x.n > 1 ? " ×" + x.n : ""}</span>)}</div>
        </div>; })}{!L.length && <div style={{ textAlign: "center", color: "#15803d", fontWeight: 900, padding: 16 }}>🎉 لا يوجد تأخر صباحي</div>}</div>
      </div>
      <div className="spx-card"><div className="spx-h" style={{ color: "#0f7b5f" }}>✅ ملتزمون بالموعد طوال الفترة ({(cls ? cls.L.filter(s => s.inRos && s.onTime) : T.onTime).length})</div><div className="flex flex-wrap gap-1" style={{ maxHeight: 240, overflow: "auto" }}>{(cls ? cls.L.filter(s => s.inRos && s.onTime) : T.onTime).map(s => <span key={s.sid} className="spx-chip" style={{ background: "#ecfdf5", color: "#065f46", fontSize: 12 }}>{s.name} <small style={{ opacity: .7 }}>• {spxCN(s.ck)}</small></span>)}</div></div>
    </div>; };

  // ── ٢) السلوك
  const Beh = () => { const T = X.T; const base = cls ? cls.byBeh : T.byBeh; const L = filt(base).filter(s => cls || s.neg); const CL = X.classes.slice().sort((a, b) => b.neg - a.neg);
    return <div className="grid gap-3">
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>📝 أكثر المخالفات تكراراً</div><Bars items={T.behTop} /></div>
        <div className="spx-card"><div className="spx-h" style={{ color: "#15803d" }}>🌟 السلوك الإيجابي</div><Bars items={T.posTop} empty="لم يُسجَّل سلوك إيجابي" /></div>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>🏫 مخالفات الفصول (نظافة وترتيب)</div><Bars items={T.dcClsTop} empty="لا توجد مخالفات فصول" /></div>
      </div>
      <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>🏫 الفصول — من الأكثر ملاحظات</div>
        <div className="spx-lst">{CL.map((c, i) => <ClsRow key={c.ck} c={c} i={i} bar={c.neg} max={Math.max(1, ...CL.map(x => x.neg))} cells={[[c.neg, "ملاحظة", S.c], [c.negStu, "طالباً", "#334155"], [c.pos, "إيجابي", "#15803d"], [c.dcCls.length, "مخالفة فصل", "#a16207"]]} />)}</div></div>
      <div className="spx-card">
        <div className="flex gap-2 flex-wrap items-center mb-2"><div className="spx-h" style={{ margin: 0, color: S.c2 }}>{cls ? `🏫 ${cls.name}` : "🎓 الأكثر ملاحظات سلوكية على مستوى المدرسة"} ({L.length})</div><div className="flex gap-2" style={{ marginRight: "auto" }}><ClassPick /><input className="spx-inp" style={{ width: 180 }} placeholder="🔎 بحث…" value={q} onChange={e => setQ(e.target.value)} /></div></div>
        <div className="spx-lst">{L.map((s, i) => { const top = spxTop([...s.bnNeg, ...s.dc]).slice(0, 3); return <div key={s.sid} className="spx-li" style={{ gridTemplateColumns: "34px minmax(150px,1.2fr) 110px minmax(160px,2fr) repeat(2,minmax(62px,.5fr))" }} onClick={() => openS(s.sid)}>
          <div className="spx-rank" style={{ background: s.neg ? S.c : "#94a3b8" }}>{i + 1}</div><div className="nm">{s.name}</div><div className="spx-hide"><Cls s={s} /></div>
          <div className="spx-hide flex gap-1 flex-wrap">{top.map(x => <span key={x.t} className="spx-chip" style={{ background: x.c + "18", color: x.c }}>{x.ic} {x.t} {x.n > 1 ? "×" + x.n : ""}</span>)}</div>
          <div className="spx-cnt"><b style={{ color: s.neg ? S.c : "#94a3b8" }}>{s.neg}</b><small>سلبية</small></div><div className="spx-cnt spx-hide"><b style={{ color: s.pos ? "#15803d" : "#94a3b8" }}>{s.pos}</b><small>إيجابية</small></div>
        </div>; })}{!L.length && <div style={{ textAlign: "center", color: "#15803d", fontWeight: 900, padding: 16 }}>🌟 لا توجد ملاحظات سلوكية</div>}</div>
      </div>
    </div>; };

  // ── ٣) تقييم الطلاب
  const Ev = () => { const T = X.T; const base = cls ? cls.byEv : T.byEv; const L = filt(base); const CL = X.classes.slice().sort((a, b) => (b.ev ?? -1) - (a.ev ?? -1));
    const Dist = ({ items }) => items.map(({ k, t, v, tot, lbl }) => <div key={k} style={{ marginBottom: 10 }}><div style={{ fontSize: 13, fontWeight: 900 }}>{t} <small style={{ color: "#64748b" }}>({tot})</small></div>{tot ? <div className="flex" style={{ height: 22, borderRadius: 8, overflow: "hidden", gap: 1 }}>{v.filter(x => x.n).map(x => <div key={x.l} title={`${x.l}: ${x.n}`} style={{ flex: x.n, background: x.c, color: "#fff", fontSize: 11, fontWeight: 900, display: "grid", placeItems: "center" }}>{lbl ? Math.round(100 * x.n / tot) + "٪" : x.n}</div>)}</div> : <div style={{ color: "#94a3b8", fontSize: 12, fontWeight: 800 }}>لا توجد بيانات</div>}<div className="flex gap-2 flex-wrap" style={{ fontSize: 11, fontWeight: 800, color: "#475569", marginTop: 2 }}>{v.map(x => <span key={x.l}><i style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: x.c }} /> {x.l} {x.n}</span>)}</div></div>);
    return <div className="grid gap-3">
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>📘 المتابعة اليومية في الحصص</div><Dist items={T.sdDist.map(({ cr, v, tot }) => ({ k: cr.k, t: `${cr.ic} ${cr.t}`, v, tot, lbl: 1 }))} /></div>
        <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>🏷️ تصنيف المعلمين</div><Dist items={T.scDist.map(({ dm, v }) => ({ k: dm.k, t: `${dm.ic} ${dm.t}`, v, tot: v.reduce((a, x) => a + x.n, 0) }))} /></div>
      </div>
      <div className="spx-card"><div className="spx-h" style={{ color: S.c2 }}>🏫 الفصول — من الأعلى تقييماً</div>
        <div className="spx-lst">{CL.map((c, i) => <ClsRow key={c.ck} c={c} i={i} bar={c.ev || 0} max={100} cells={[[(c.ev ?? "—") + "٪", "متوسط", S.c2], [c.evN, "تقييم", "#334155"], [c.L.filter(s => s.ev !== null && s.ev >= 90).length, "متميز", "#047857"], [c.L.filter(s => s.ev !== null && s.ev < 60).length, "يحتاج دعماً", "#dc2626"]]} />)}</div></div>
      <div className="spx-card">
        <div className="flex gap-2 flex-wrap items-center mb-2"><div className="spx-h" style={{ margin: 0, color: S.c2 }}>{cls ? `🏫 ${cls.name}` : "🎓 ترتيب الطلاب حسب التقييم"} ({L.length})</div><div className="flex gap-2" style={{ marginRight: "auto" }}><ClassPick /><input className="spx-inp" style={{ width: 180 }} placeholder="🔎 بحث…" value={q} onChange={e => setQ(e.target.value)} /></div></div>
        <div className="spx-lst">{L.map((s, i) => { const lv = spxEvLv(s.ev); return <div key={s.sid} className="spx-li" style={{ gridTemplateColumns: "34px minmax(150px,1.2fr) 110px repeat(4,minmax(70px,.6fr)) 70px 90px" }} onClick={() => openS(s.sid)}>
          <div className="spx-rank" style={{ background: i < 3 && s.ev !== null ? ["#c8a24a", "#94a3b8", "#b7774a"][i] : lv.c }}>{i + 1}</div><div className="nm">{s.name}</div><div className="spx-hide"><Cls s={s} /></div>
          {SD_CR.map(cr => <div key={cr.k} className="spx-cnt spx-hide"><b style={{ color: s.evPer[cr.k] === null ? "#94a3b8" : s.evPer[cr.k] >= 75 ? "#047857" : s.evPer[cr.k] >= 50 ? "#d97706" : "#dc2626" }}>{s.evPer[cr.k] ?? "—"}</b><small>{cr.t}</small></div>)}
          <div style={{ fontWeight: 900, fontSize: 17, color: lv.c, textAlign: "center" }}>{s.ev ?? "—"}<small style={{ fontSize: 11 }}>٪</small></div><span className="spx-chip spx-hide" style={{ background: lv.bg, color: lv.c }}>{lv.l}</span>
        </div>; })}{!L.length && <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 900, padding: 16 }}>لا توجد تقييمات في الفترة</div>}</div>
      </div>
    </div>; };

  // ── ملف الطالب
  const Stu = () => { const s = X.list.find(x => x.sid === sid) || X.T.byAtt[0]; if (!s) return null; const ev = spxEvLv(s.ev);
    return <div className="grid gap-3">
      <div className="spx-card spx-noprint flex gap-2 items-center flex-wrap" style={{ padding: 10 }}>
        <select className="spx-inp" style={{ minWidth: 300 }} value={s.sid} onChange={e => setSid(e.target.value)}>{X.classes.map(c => <optgroup key={c.ck} label={c.name}>{c.L.slice().sort((a, b) => String(a.name).localeCompare(String(b.name), "ar")).map(x => <option key={x.sid} value={x.sid}>{x.name}</option>)}</optgroup>)}</select>
        <button className="spx-btn pri" style={{ marginRight: "auto" }} onClick={() => printWindow(spxStudentHTML([s], X))}>🖨️ تقرير الطالب PDF</button>
        {cls && <button className="spx-btn gold" onClick={() => printWindow(spxStudentHTML(cls.L.filter(x => x.inRos).sort((a, b) => String(a.name).localeCompare(String(b.name), "ar")), X))}>🖨️ تقارير جميع طلاب {cls.name}</button>}
        <a className="spx-btn wa" target="_blank" rel="noreferrer" href={waUrl("", `السلام عليكم ورحمة الله\nولي أمر الطالب / ${s.name} (${spxCN(s.ck)})\n\n📊 ملخص ${rt}:\n❌ الغياب: ${s.abs} يوم\n⏰ التأخر الصباحي: ${s.late} مرة (${s.lateMins} دقيقة)\n📝 الملاحظات السلوكية: ${s.neg}${s.pos ? ` • 🌟 إيجابية: ${s.pos}` : ""}\n📘 التقييم في الحصص: ${s.ev ?? "—"}٪\n\n${spxMsg(s)}\n\nمع تحيات إدارة ${SDX_SCHOOL}`)}>💬 رسالة لولي الأمر</a>
      </div>
      <div className="spx-card"><div className="flex items-center gap-3 flex-wrap"><div style={{ width: 64, height: 64, borderRadius: 20, background: "linear-gradient(135deg,#0f172a,#334155)", color: "#fde68a", display: "grid", placeItems: "center", fontSize: 28 }}>🎓</div><div style={{ flex: 1 }}><div style={{ fontSize: 22, fontWeight: 900 }}>{s.name}</div><div className="flex gap-1 flex-wrap mt-1"><span className="spx-chip" style={{ background: "#e0e7ff", color: "#3730a3" }}>{spxCN(s.ck)}</span><span className="spx-chip" style={{ background: "#f1f5f9", color: "#334155" }}>{rt}</span>{s.rD && <span className="spx-chip" style={{ background: "#ecfdf5", color: "#047857" }}>ترتيب الانضباط في الفصل {s.rD} من {s.cn}</span>}{!s.inRos && <span className="spx-chip" style={{ background: "#fef3c7", color: "#92400e" }}>غير موجود في الكشف الحالي</span>}</div></div></div></div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        {[["att", [["أيام الدراسة", s.days], ["الغياب", s.abs], ["التأخر", s.late], ["دقائق", s.lateMins]], `نسبة الحضور ${s.attPct ?? "—"}٪`], ["beh", [["سلبية", s.neg], ["الملاحظات", s.bnNeg.length], ["السلوك اليومي", s.dc.length], ["إيجابية", s.pos]], s.neg ? `${s.neg} ملاحظة` : "🌟 بلا ملاحظات"], ["ev", SD_CR.map(cr => [cr.t, s.evPer[cr.k] ?? "—"]), `التقييم ${s.ev ?? "—"}٪ • ${ev.l}`]].map(([k, items, sub]) => { const Z = SPX_SEC[k]; return <div key={k} className="spx-card" style={{ borderTop: `5px solid ${Z.c}`, background: `linear-gradient(180deg,${Z.soft},#fff)` }}><div className="spx-h" style={{ color: Z.c2 }}>{Z.ic} {Z.t}</div><div style={{ fontWeight: 900, color: Z.c, marginBottom: 6 }}>{sub}</div><div className="grid gap-2" style={{ gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}>{items.map(([l, v]) => <div key={l} style={{ background: "#fff", border: "1px solid #eef2f6", borderRadius: 12, textAlign: "center", padding: "6px 2px" }}><div style={{ fontSize: 10.5, fontWeight: 800, color: "#64748b" }}>{l}</div><div style={{ fontSize: 19, fontWeight: 900, color: Z.c2 }}>{v}</div></div>)}</div></div>; })}
      </div>
      <div className="spx-card"><div className="spx-h">📅 سجل الحضور اليومي ({s.calDays.length} يوم)</div><div className="spx-cal">{s.calDays.map(dk => { const a = s.absD.includes(dk), l = s.lateM[dk]; return <div key={dk} title={`${spxW(dk)} ${dk}${l ? ` — تأخر ${l.mins} د` : ""}`} style={{ background: a ? "#e11d48" : l ? "#f59e0b" : "#10b981" }}>{sdxDate(dk).getDate()}<br /><span style={{ fontSize: 8.5, fontWeight: 700 }}>{a ? "غائب" : l ? l.mins + "د" : (sdxDate(dk).getMonth() + 1) + "/"}</span></div>; })}</div></div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
        <div className="spx-card"><div className="spx-h">❌ أيام الغياب ({s.abs})</div>{s.abs ? <div className="spx-dl">{s.absD.map(dk => <span key={dk}>{spxW(dk)} {spxSh(dk)}</span>)}</div> : <div style={{ color: "#15803d", fontWeight: 900 }}>🎉 لا غياب</div>}
          <div className="spx-h mt-3">⏰ التأخر الصباحي ({s.late}) {s.late > 0 && <small style={{ color: "#64748b", fontWeight: 700 }}>• {s.lateMins} دقيقة • متوسط {s.lateAvg} • بعد الحصة الأولى {s.lateP1}</small>}</div>{s.late ? <table className="spx-tbl"><thead><tr><th>اليوم</th><th>وقت الوصول</th><th>المدة</th><th>السبب</th></tr></thead><tbody>{s.lateL.map(x => <tr key={x.dk}><td>{spxW(x.dk)} {spxSh(x.dk)}</td><td>{x.time || "—"}{x.p1 ? " 🔔" : ""}</td><td>{x.mins} د</td><td>{x.reason}</td></tr>)}</tbody></table> : <div style={{ color: "#15803d", fontWeight: 900 }}>🎉 لا تأخر</div>}</div>
        <div className="spx-card"><div className="spx-h">📝 الملاحظات السلوكية</div>{[...s.bnPos.map(x => ({ ...x, pos: 1 })), ...s.bnNeg, ...s.dc].sort((a, b) => String(b.dk).localeCompare(String(a.dk))).map((x, i) => <div key={i} className="flex items-center gap-2" style={{ padding: "6px 8px", borderRadius: 10, background: x.pos ? "#f0fdf4" : "#faf5ff", fontSize: 13, fontWeight: 700, marginBottom: 4 }}><span>{x.c.ic}</span><b style={{ color: x.c.c }}>{x.c.t}</b><span style={{ color: "#475569", flex: 1 }}>{x.note}</span><small style={{ color: "#94a3b8" }}>{spxSh(x.dk)}</small></div>)}{!s.neg && !s.pos && <div style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا ملاحظات</div>}
          <div className="spx-h mt-3">🏷️ تصنيف المعلمين</div>{s.scN ? SC_DIMS.map(dm => { const v = s.sc[dm.k]; const lv = v == null ? null : dm.lv[v]; return <div key={dm.k} className="flex items-center gap-2" style={{ fontSize: 13, fontWeight: 800, margin: "3px 0" }}><span style={{ width: 130 }}>{dm.ic} {dm.t}</span>{lv ? <span className="spx-chip" style={{ background: lv[2], color: lv[1] }}>{lv[0]}</span> : "—"}</div>; }) : <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا يوجد تصنيف</div>}</div>
      </div>
    </div>; };

  const Legacy = () => { const lg = legacy || "stats"; return <div className="grid gap-3">
    <div className="spx-tabs">{[["stats", "📊 إحصائيات الغياب والتأخر"], ["alrep", "🔁 الغياب والتأخر المتكرر"], ["ins", "🧠 مركز المؤشرات والإنذار المبكر"]].map(([k, l]) => <button key={k} className={"spx-tab" + (lg === k ? " on" : "")} onClick={() => setLegacy(k)}>{l}</button>)}</div>
    {lg === "stats" && <MorningAttendancePage key="spx-stats" section="stats" />}{lg === "alrep" && <AbsLateReportPage by={by} />}{lg === "ins" && <InsightsPage by={by} initTab="warn" />}
  </div>; };

  return <div className="spx grid gap-3" dir="rtl"><style>{SPX_CSS}</style>
    {Hero()}
    <div className="spx-sec spx-noprint">{[...Object.entries(SPX_SEC).map(([k, z]) => [k, z.ic + " " + z.t, k === "att" ? "الأعلى غياباً — مدرسة وفصول" : k === "late" ? "الأكثر تأخراً والدقائق والأسباب" : k === "beh" ? "الملاحظات والمخالفات والإيجابيات" : "المتابعة اليومية وتصنيف المعلمين", z.c]), ["stu", "👤 ملف الطالب", "كل ما يخص الطالب في صفحة", "#0f172a"], ["legacy", "🧰 تقارير سابقة", "الصفحات القديمة المدمجة", "#475569"]].map(([k, l, d, c]) => <button key={k} className={"spx-secb" + (sec === k ? " on" : "")} style={sec === k ? { background: `linear-gradient(135deg,${c},#0f172a)`, borderColor: c } : { borderColor: c + "33" }} onClick={() => setSec(k)}><b>{l}</b><small>{d}</small></button>)}</div>
    {sec !== "legacy" && <div className="spx-card spx-noprint flex items-end gap-2 flex-wrap" style={{ padding: 12 }}>
      <div className="flex gap-1 flex-wrap">{SPX_PERS.map(([k, l]) => <button key={k} className="spx-btn sm" style={per === k ? { background: "#0f172a", color: "#fff", borderColor: "#0f172a" } : {}} onClick={() => setPer(k)}>{l}</button>)}</div>
      {per === "day" && <label style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>اليوم<br /><input type="date" className="spx-inp" value={d1} max={today} onChange={e => e.target.value && setD1(e.target.value)} /></label>}
      {per === "custom" && <><label style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>من<br /><input type="date" className="spx-inp" value={d1} max={today} onChange={e => e.target.value && setD1(e.target.value)} /></label><label style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>إلى<br /><input type="date" className="spx-inp" value={d2} max={today} onChange={e => e.target.value && setD2(e.target.value)} /></label></>}
      {X && X.T.first && <span style={{ marginRight: "auto", fontSize: 12, fontWeight: 800, color: "#0f766e", background: "#f0fdfa", border: "1px solid #ccfbf1", borderRadius: 10, padding: "6px 10px" }}>📌 أول إدخال: {spxW(X.T.first)} {sdxGreg(X.T.first)} • آخر إدخال: {sdxGreg(X.T.last)}</span>}
      {busy && <span style={{ fontWeight: 900, color: "#0f172a" }}>⏳ جارٍ التحليل…</span>}
    </div>}
    {sec === "legacy" ? Legacy() : err ? <div className="spx-card" style={{ color: "#b91c1c", fontWeight: 900, textAlign: "center" }}>{err}</div> : !X ? <div className="spx-card" style={{ textAlign: "center", padding: 40, fontWeight: 900 }}>⏳ جارٍ تحميل جميع السجلات وتحليلها…</div> : !X.list.length ? <div className="spx-card" style={{ textAlign: "center", padding: 30, fontWeight: 900, color: "#94a3b8" }}>لا توجد بيانات في هذه الفترة</div> : <>
      {sec === "att" && Att()}{sec === "late" && Late()}{sec === "beh" && Beh()}{sec === "ev" && Ev()}{sec === "stu" && Stu()}
    </>}
  </div>;
}

const spxStk = (v, tot, lbl) => tot ? `<div class="stk">${v.filter(x => x.n).map(x => `<div style="flex:${x.n};background:${x.c}">${lbl ? lbl(x) : x.n}</div>`).join("")}</div><div class="lg">${v.map(x => `<span><i style="background:${x.c}"></i>${x.l} ${x.n}</span>`).join("")}</div>` : `<div class="muted" style="font-size:8pt">لا توجد بيانات</div>`;

function spxReportHTML(kind, X, { ck = "" } = {}) {
  const Z = SPX_SEC[kind]; const T = X.T; const rt = spxRangeTxt(X); let logo = ""; try { logo = LOGO_URL; } catch {}
  const C = ck ? X.classes.filter(c => c.ck === ck) : X.classes; const one = ck && C[0];
  const pages = []; const P = (title, body) => pages.push([title, body]);
  const V = (v, l, c) => `<div class="v" style="${c ? `color:${c}` : ""}">${v}<small>${l}</small></div>`;
  const L0 = one ? one.L : X.list; const R0 = L0.filter(s => s.inRos);
  const sum = (arr, f) => arr.reduce((a, s) => a + f(s), 0);
  const big = kind === "att" ? [sum(L0, s => s.abs), "يوم غياب مسجّل في الفترة"] : kind === "late" ? [sum(L0, s => s.lateMins), "دقيقة تأخر صباحي في الفترة"] : kind === "beh" ? [sum(L0, s => s.neg), "ملاحظة سلوكية مرصودة"] : [(() => { const e = L0.filter(s => s.ev !== null); return e.length ? (Math.round(10 * sum(e, s => s.ev) / e.length) / 10) + "٪" : "—"; })(), "متوسط تقييم الطلاب في الحصص"];
  const tk = kind === "att" ? [[R0.length, "طالباً"], [one ? one.days : T.days, "يوماً دراسياً"], [sum(L0, s => s.late), "حالة تأخر"], [R0.filter(s => s.perfect).length, "حضور كامل"]]
    : kind === "late" ? [[sum(L0, s => s.late), "حالة تأخر"], [L0.filter(s => s.late).length, "طالباً تأخروا"], [L0.filter(s => s.late >= 3).length, "تأخر متكرر"], [R0.filter(s => s.onTime).length, "ملتزماً بالموعد"]]
    : kind === "beh" ? [[L0.filter(s => s.neg).length, "طالباً عليهم ملاحظات"], [sum(L0, s => s.dc.length), "مخالفة سلوك يومي"], [sum(L0, s => s.pos), "سلوك إيجابي"], [R0.filter(s => !s.neg).length, "بلا ملاحظات"]]
    : [[sum(L0, s => s.evN), "تقييماً في الحصص"], [L0.filter(s => s.ev !== null && s.ev >= 90).length, "متميزاً"], [L0.filter(s => s.ev !== null && s.ev < 60).length, "يحتاجون دعماً"], [L0.filter(s => s.scN).length, "مصنَّفاً من المعلمين"]];
  const fmtN = v => typeof v === "number" ? v.toLocaleString("en") : v;
  const cover = `<section class="page cv"><div class="bl b1"></div><div class="bl b2"></div><div class="grid"></div>
    <div class="top"><div>المملكة العربية السعودية • وزارة التعليم<br><b style="font-family:'Readex Pro'">${SDX_SCHOOL}</b></div>${logo ? `<img src="${spxE(logo)}">` : ""}</div>
    <div class="mid"><span class="sec">${Z.ic} القسم ${Z.n} • ${one ? spxE(one.name) : "تقرير المدرسة"}</span><h1>تقرير<br>${Z.t}</h1><div class="rng">${spxE(rt)}</div></div>
    <div class="big"><b>${fmtN(big[0])}</b><span>${big[1]}</span></div>
    <div class="tk">${tk.map(([v, l]) => `<div><b>${fmtN(v)}</b><small>${l}</small></div>`).join("")}</div></section>`;
  const head = (n, h, p) => `<div class="sh"><span class="num">${n}</span><div><h2>${h}</h2><p>${p}</p></div></div>`;
  const clsBand = (c, items) => `<div class="cb"><h2>${spxE(c.name)}</h2><div class="s">${items.map(([ic, v, l]) => `<span>${ic} <b>${v}</b> ${l}</span>`).join("")}</div></div>`;
  if (kind === "att") {
    const mxD = Math.max(1, ...T.daily.map(d => d.n));
    const wd = one ? (() => { const w = [0, 0, 0, 0, 0]; L0.forEach(s => s.absD.forEach(dk => { const d = sdxDate(dk).getDay(); if (d < 5) w[d]++; })); return w; })() : T.wd;
    const reasons = spxTop(L0.flatMap(s => s.lateL.map(x => ({ c: { t: x.reason, ic: "⏰", c: "#ea580c" } }))));
    const cls = (one ? [one] : X.classes).slice().sort((a, b) => b.abs - a.abs || b.late - a.late); const mxC = Math.max(1, ...cls.map(c => c.abs));
    P("نظرة عامة", `${head(Z.n, "نظرة عامة على الغياب والتأخر", `${spxE(rt)} • حساب مباشر من كل سجلات الغياب والتأخر المدخلة دون استثناء`)}
      <div class="kp"><div><small>نسبة الحضور</small><b>${(one ? one.attPct : T.attPct) ?? "—"}٪</b><em>${one ? one.days : T.days} يوم مسجّل</em></div><div><small>أيام الغياب</small><b style="color:${Z.c}">${sum(L0, s => s.abs)}</b><em>${L0.filter(s => s.abs).length} طالباً غابوا</em></div><div><small>حالات التأخر</small><b style="color:#d97706">${sum(L0, s => s.late)}</b><em>${L0.filter(s => s.late).length} طالباً</em></div><div><small>دقائق التأخر</small><b style="color:#b45309">${fmtN(sum(L0, s => s.lateMins))}</b><em>${sdxDur(sum(L0, s => s.lateMins))}</em></div></div>
      ${!one && T.daily.length ? `<h3>📈 الغياب يوماً بيوم</h3><div class="card"><div class="spark">${T.daily.map(d => `<div style="height:${4 + 96 * d.n / mxD}%;opacity:${.35 + .65 * d.n / mxD}"></div>`).join("")}</div><div class="lg" style="justify-content:space-between"><span>${spxW(T.daily[0].dk)} ${spxSh(T.daily[0].dk)}</span><span>${(() => { const m = T.daily.reduce((a, b) => b.n > a.n ? b : a); return `الذروة: ${spxW(m.dk)} ${spxSh(m.dk)} — ${m.n} غائب`; })()}</span><span>${spxSh(T.daily[T.daily.length - 1].dk)}</span></div></div>` : ""}
      <div class="two" style="margin-top:3mm"><div class="card"><h3 style="margin-top:0">📅 حسب أيام الأسبوع</h3>${spxWdBars(wd)}</div><div class="card"><h3 style="margin-top:0">⏰ أسباب التأخر</h3>${spxHB(reasons)}</div></div>
      ${!one ? `<h3>🏫 الفصول من الأعلى غياباً</h3><div class="rl">${cls.map((c, i) => `<div class="ri"><div class="r">${i + 1}</div><div class="n">${spxE(c.name)}</div><div class="k">${c.n} طالباً</div><div class="bar"><i style="width:${100 * c.abs / mxC}%"></i></div>${V(c.abs, "غياب", Z.c)}${V(c.late, "تأخر", "#d97706")}${V((c.attPct ?? "—") + "٪", "حضور", "#047857")}</div>`).join("")}</div>` : ""}`);
    if (!one) { const A = T.byAtt.filter(s => s.abs || s.late); const per = 64;
      for (let i = 0; i < A.length; i += per) { const ch = A.slice(i, i + per); const half = Math.ceil(ch.length / 2);
        const col = (arr, off) => `<div class="rl">${arr.map((s, j) => `<div class="ri c2"><div class="r">${off + j + 1}</div><div class="n">${spxE(s.name)}</div><div class="k">${spxE(spxCN(s.ck))}</div>${V(s.abs, "غياب", s.abs ? Z.c : "#d6d3cc")}${V(s.late, "تأخر", s.late ? "#d97706" : "#d6d3cc")}</div>`).join("")}</div>`;
        P("الأعلى غياباً — كل الفصول", `${i === 0 ? head("A", "الأعلى غياباً — كل الفصول", `${A.length} طالباً لديهم غياب أو تأخر، مرتبون من الأعلى غياباً إلى الأدنى ثم حسب التأخر`) : ""}<div class="cols">${col(ch.slice(0, half), i)}${col(ch.slice(half), i + half)}</div>`); } }
    C.forEach(c => { const L = c.byAtt; const mx = Math.max(1, ...L.map(s => s.abs)); const per = 34;
      for (let i = 0; i < L.length; i += per) P(c.name, `${i === 0 ? clsBand(c, [["👥", c.n, "طالباً"], ["❌", c.abs, "غياب"], ["⏰", c.late, "تأخر"], ["✅", (c.attPct ?? "—") + "٪", "حضور"], ["🏆", c.perfect, "كامل"]]) : ""}<div class="rl">${L.slice(i, i + per).map((s, j) => `<div class="ri"><div class="r" style="${s.abs ? "" : "background:#d6d3cc"}">${i + j + 1}</div><div class="n">${spxE(s.name)}${s.inRos ? "" : ' <span class="muted">• خارج الكشف</span>'}</div><div class="k">${s.days} يوم • ${s.attPct ?? "—"}٪</div><div class="bar"><i style="width:${100 * s.abs / mx}%"></i></div>${V(s.abs, "غياب", s.abs ? Z.c : "#d6d3cc")}${V(s.late, "تأخر", s.late ? "#d97706" : "#d6d3cc")}${V(s.lateMins, "دقيقة", s.lateMins ? "#b45309" : "#d6d3cc")}</div>`).join("")}</div>`); });
    const pf = R0.filter(s => s.perfect).sort((a, b) => spxCkSort(a.ck, b.ck) || String(a.name).localeCompare(String(b.name), "ar"));
    for (let i = 0; i < pf.length; i += 80) P("لوحة الحضور الكامل", `${i === 0 ? head("★", `لوحة الحضور الكامل (${pf.length})`, "بلا غياب ولا تأخر طوال الفترة — شكراً لهم ولأولياء أمورهم") : ""}<div class="chips">${pf.slice(i, i + 80).map(s => `<span>🏆 ${spxE(s.name)} <small>${spxE(spxCN(s.ck))}</small></span>`).join("")}</div>`);
  }
  if (kind === "late") {
    const LL = L0.flatMap(s => s.lateL); const n = LL.length, mins = sum(L0, s => s.lateMins);
    const bk = SPX_LB.map(([a, b, l, c]) => ({ t: l, ic: "⏳", c, n: LL.filter(x => x.mins >= a && x.mins <= b).length })).filter(x => x.n);
    const wd = [0, 0, 0, 0, 0]; LL.forEach(x => { const d = sdxDate(x.dk).getDay(); if (d < 5) wd[d]++; });
    const reasons = spxTop(LL.map(x => ({ c: { t: x.reason, ic: "💬", c: "#ea580c" } }))), homes = spxTop(LL.filter(x => x.home).map(x => ({ c: { t: x.home, ic: "🏠", c: "#c2410c" } })));
    const days = [...new Set(LL.map(x => x.dk))].sort(); const dl = (one ? days : T.lateDaily.map(d => d.dk)).map(dk => ({ dk, n: LL.filter(x => x.dk === dk).length })); const mxD = Math.max(1, ...dl.map(d => d.n));
    const tms = LL.map(x => x.tm).filter(v => v != null); const clk = (() => { if (!tms.length) return []; const lo = Math.floor(Math.min(...tms) / 5) * 5, hi = Math.floor(Math.max(...tms) / 5) * 5; const o = []; for (let m = lo; m <= hi; m += 5) o.push({ l: spxHM(m), n: tms.filter(v => v >= m && v < m + 5).length }); return o; })(); const mxK = Math.max(1, ...clk.map(x => x.n));
    const cls = (one ? [one] : X.classes).slice().sort((a, b) => b.late - a.late || b.lateMins - a.lateMins); const mxC = Math.max(1, ...cls.map(c => c.lateMins));
    const pr = R0.reduce((a, s) => a + s.pres, 0), pu = pr ? Math.round(1000 * (pr - sum(R0, s => s.late)) / pr) / 10 : null;
    P("نظرة عامة", `${head(Z.n, "نظرة عامة على التأخر الصباحي", `${spxE(rt)} • بداية الطابور ${spxE(T.lcfg.lineup || "—")} • الحصة الأولى ${spxE(T.lcfg.p1 || "—")}`)}
      <div class="kp"><div><small>حالات التأخر</small><b style="color:${Z.c}">${n}</b><em>${L0.filter(s => s.late).length} طالباً</em></div><div><small>مجموع الدقائق</small><b style="color:${Z.c2}">${fmtN(mins)}</b><em>${sdxDur(mins)}</em></div><div><small>متوسط التأخر</small><b>${n ? Math.round(10 * mins / n) / 10 : 0} د</b><em>لكل حالة • بعد الحصة ١: ${LL.filter(x => x.p1).length}</em></div><div><small>الالتزام بالموعد</small><b style="color:#047857">${pu ?? "—"}٪</b><em>${R0.filter(s => s.onTime).length} بلا أي تأخر</em></div></div>
      ${dl.length ? `<h3>📈 التأخر يوماً بيوم</h3><div class="card"><div class="spark">${dl.map(d => `<div style="height:${4 + 96 * d.n / mxD}%;opacity:${.35 + .65 * d.n / mxD}"></div>`).join("")}</div><div class="lg" style="justify-content:space-between"><span>${spxW(dl[0].dk)} ${spxSh(dl[0].dk)}</span><span>${(() => { const m = dl.reduce((a, b) => b.n > a.n ? b : a); return `الذروة: ${spxW(m.dk)} ${spxSh(m.dk)} — ${m.n} متأخر`; })()}</span><span>${spxSh(dl[dl.length - 1].dk)}</span></div></div>` : ""}
      <div class="two" style="margin-top:3mm"><div class="card"><h3 style="margin-top:0">⏳ مدة التأخر</h3>${spxHB(bk)}</div><div class="card"><h3 style="margin-top:0">🕖 أوقات الوصول</h3>${clk.length ? `<div class="wd" style="gap:1mm">${clk.map(x => `<div style="font-size:6.8pt"><b style="font-family:'Readex Pro';font-size:7.5pt">${x.n || ""}</b><i style="height:${1 + 19 * x.n / mxK}mm;opacity:${.4 + .6 * x.n / mxK}"></i><span style="direction:ltr;display:block">${x.l}</span></div>`).join("")}</div>` : `<div class="muted">لا يوجد</div>`}</div></div>
      <div class="two" style="margin-top:3mm"><div class="card"><h3 style="margin-top:0">📅 حسب أيام الأسبوع</h3>${spxWdBars(wd)}</div><div class="card"><h3 style="margin-top:0">💬 أسباب التأخر</h3>${spxHB(reasons)}${homes.length ? `<h3>🏠 أماكن السكن</h3>${spxHB(homes.slice(0, 4))}` : ""}</div></div>`);
    if (!one) P("الفصول من الأكثر تأخراً", `${head("C", "الفصول من الأكثر تأخراً", "مرتبة حسب عدد الحالات ثم الدقائق")}<div class="rl">${cls.map((c, i) => `<div class="ri" style="grid-template-columns:7mm minmax(0,1fr) 20mm minmax(0,30mm) 11mm 12mm 11mm 12mm"><div class="r">${i + 1}</div><div class="n">${spxE(c.name)}</div><div class="k">${c.lateStu} من ${c.n} طالباً</div><div class="bar"><i style="width:${100 * c.lateMins / mxC}%"></i></div>${V(c.late, "حالة", Z.c)}${V(c.lateMins, "دقيقة", Z.c2)}${V(c.lateP1, "بعد ح١", "#b91c1c")}${V((c.punct ?? "—") + "٪", "التزام", "#047857")}</div>`).join("")}</div>
      <div class="note" style="margin-top:4mm">الالتزام بالموعد = (أيام حضور الطالب − مرات تأخره) ÷ أيام حضوره. الدقائق من سجل التأخر نفسه، وتُحسب من وقت الوصول مقارنة ببداية الطابور إذا لم تُسجَّل.</div>`);
    const lRow = (i, s, withCls, mx) => { const rs = spxTop(s.lateL.map(x => ({ c: { t: x.reason, ic: "", c: "#c2410c" } }))).slice(0, 2); return `<div class="ri" style="grid-template-columns:7mm minmax(0,34mm) ${withCls ? "21mm " : ""}minmax(0,22mm) 9mm 11mm 10mm 10mm minmax(0,1fr)"><div class="r" style="${s.late ? (s.late >= 3 ? `background:${Z.c2}` : "") : "background:#d6d3cc"}">${i + 1}</div><div class="n">${spxE(s.name)}</div>${withCls ? `<div class="k">${spxE(spxCN(s.ck))}</div>` : ""}<div class="bar"><i style="width:${mx ? 100 * s.lateMins / mx : 0}%"></i></div>${V(s.late, "مرة", s.late ? Z.c : "#d6d3cc")}${V(s.lateMins, "دقيقة", s.lateMins ? Z.c2 : "#d6d3cc")}${V(s.lateAvg || "—", "متوسط", s.late ? "#57534e" : "#d6d3cc")}${V(s.lateP1, "بعد ح١", s.lateP1 ? "#b91c1c" : "#d6d3cc")}<div class="k">${rs.map(x => `<span class="pill" style="background:#ffedd5;color:#9a3412">${spxE(x.t)}${x.n > 1 ? " ×" + x.n : ""}</span>`).join(" ")}</div></div>`; };
    if (!one) { const A = T.byLate; const mx = Math.max(1, ...A.map(s => s.lateMins)); for (let i = 0; i < A.length; i += 34) P("الأكثر تأخراً — كل الفصول", `${i === 0 ? head("L", "الأكثر تأخراً — كل الفصول", `${A.length} طالباً مرتبون حسب مرات التأخر ثم الدقائق • 🔁 الداكن = متكرر (٣ مرات فأكثر)`) : ""}<div class="rl">${A.slice(i, i + 34).map((s, j) => lRow(i + j, s, true, mx)).join("")}</div>`); }
    C.forEach(c => { const L = c.byLate; const mx = Math.max(1, ...L.map(s => s.lateMins)); for (let i = 0; i < L.length; i += 34) P(c.name, `${i === 0 ? clsBand(c, [["⏰", c.late, "حالة"], ["⏱️", c.lateMins, "دقيقة"], ["👤", c.lateStu, "طالباً"], ["🔔", c.lateP1, "بعد ح١"], ["✅", (c.punct ?? "—") + "٪", "التزام"]]) : ""}<div class="rl">${L.slice(i, i + 34).map((s, j) => lRow(i + j, s, false, mx)).join("")}</div>`); });
    const ot = R0.filter(s => s.onTime).sort((a, b) => spxCkSort(a.ck, b.ck) || String(a.name).localeCompare(String(b.name), "ar"));
    for (let i = 0; i < ot.length; i += 80) P("لوحة الالتزام بالموعد", `${i === 0 ? head("★", `لوحة الالتزام بالموعد (${ot.length})`, "لم يتأخروا صباحاً ولو مرة واحدة طوال الفترة") : ""}<div class="chips">${ot.slice(i, i + 80).map(s => `<span>⏰ ${spxE(s.name)} <small>${spxE(spxCN(s.ck))}</small></span>`).join("")}</div>`);
  }
  if (kind === "beh") {
    const top = spxTop(L0.flatMap(s => [...s.bnNeg, ...s.dc])), pos = spxTop(L0.flatMap(s => s.bnPos));
    const cls = (one ? [one] : X.classes).slice().sort((a, b) => b.neg - a.neg); const mxC = Math.max(1, ...cls.map(c => c.neg));
    const dcc = spxTop((one ? one.dcCls : X.classes.flatMap(c => c.dcCls)).map(x => ({ c: { ...x.c, t: x.t } })));
    const wd = [0, 0, 0, 0, 0]; L0.forEach(s => [...s.bnNeg, ...s.dc].forEach(x => { const d = sdxDate(String(x.dk).slice(0, 10)).getDay(); if (d < 5) wd[d]++; }));
    P("نظرة عامة", `${head(Z.n, "نظرة عامة على السلوك", `${spxE(rt)} • من سجل الملاحظات السلوكية ورصد السلوك اليومي`)}
      <div class="kp"><div><small>ملاحظات سلبية</small><b style="color:${Z.c}">${sum(L0, s => s.neg)}</b><em>${L0.filter(s => s.neg).length} طالباً</em></div><div><small>سجل الملاحظات</small><b>${sum(L0, s => s.bnNeg.length)}</b><em>الملاحظات السلوكية</em></div><div><small>السلوك اليومي</small><b>${sum(L0, s => s.dc.length)}</b><em>رصد المعلمين</em></div><div><small>سلوك إيجابي</small><b style="color:#047857">${sum(L0, s => s.pos)}</b><em>${L0.filter(s => s.pos).length} طالباً</em></div></div>
      <div class="two"><div class="card"><h3 style="margin-top:0">📝 أكثر المخالفات</h3>${spxHB(top)}</div><div class="card"><h3 style="margin-top:0">🌟 السلوك الإيجابي</h3>${spxHB(pos, "لم يُسجَّل سلوك إيجابي")}</div></div>
      <div class="two" style="margin-top:3mm"><div class="card"><h3 style="margin-top:0">📅 حسب أيام الأسبوع</h3>${spxWdBars(wd)}</div><div class="card"><h3 style="margin-top:0">🏫 مخالفات الفصول</h3>${spxHB(dcc, "لا توجد مخالفات فصول")}</div></div>
      ${!one ? `<h3>🏫 الفصول من الأكثر ملاحظات</h3><div class="rl">${cls.map((c, i) => `<div class="ri"><div class="r">${i + 1}</div><div class="n">${spxE(c.name)}</div><div class="k">${c.negStu} طالباً</div><div class="bar"><i style="width:${100 * c.neg / mxC}%"></i></div>${V(c.neg, "سلبية", Z.c)}${V(c.pos, "إيجابية", "#047857")}${V(c.dcCls.length, "فصل", "#a16207")}</div>`).join("")}</div>` : ""}`);
    const bRow = (i, s, withCls) => { const tp = spxTop([...s.bnNeg, ...s.dc]).slice(0, 3); return `<div class="ri" style="grid-template-columns:7mm minmax(0,36mm) ${withCls ? "22mm " : ""}minmax(0,1fr) 11mm 11mm"><div class="r" style="${s.neg ? "" : "background:#d6d3cc"}">${i + 1}</div><div class="n">${spxE(s.name)}</div>${withCls ? `<div class="k">${spxE(spxCN(s.ck))}</div>` : ""}<div class="k">${tp.map(x => `<span class="pill" style="background:${x.c}18;color:${x.c}">${x.ic} ${spxE(x.t)}${x.n > 1 ? " ×" + x.n : ""}</span>`).join(" ") || '<span class="muted">—</span>'}</div>${V(s.neg, "سلبية", s.neg ? Z.c : "#d6d3cc")}${V(s.pos, "إيجابية", s.pos ? "#047857" : "#d6d3cc")}</div>`; };
    if (!one) { const A = T.byBeh; for (let i = 0; i < A.length; i += 34) P("الأكثر ملاحظات — كل الفصول", `${i === 0 ? head("B", "الأكثر ملاحظات سلوكية — كل الفصول", `${A.length} طالباً مرتبون من الأكثر إلى الأقل مع أبرز مخالفاتهم`) : ""}<div class="rl">${A.slice(i, i + 34).map((s, j) => bRow(i + j, s, true)).join("")}</div>`); }
    C.forEach(c => { const L = c.byBeh; for (let i = 0; i < L.length; i += 34) P(c.name, `${i === 0 ? clsBand(c, [["📝", c.neg, "ملاحظة"], ["👤", c.negStu, "طالباً"], ["🌟", c.pos, "إيجابي"], ["🏫", c.dcCls.length, "مخالفة فصل"]]) : ""}<div class="rl">${L.slice(i, i + 34).map((s, j) => bRow(i + j, s, false)).join("")}</div>`); });
    const pp = L0.filter(s => s.pos).sort((a, b) => b.pos - a.pos);
    for (let i = 0; i < pp.length; i += 80) P("لوحة السلوك الإيجابي", `${i === 0 ? head("★", `لوحة السلوك الإيجابي (${pp.length})`, "طلاب رُصد لهم سلوك إيجابي — قدوة لزملائهم") : ""}<div class="chips">${pp.slice(i, i + 80).map(s => `<span>🌟 ${spxE(s.name)} <small>${spxE(spxCN(s.ck))} • ${s.pos}</small></span>`).join("")}</div>`);
  }
  if (kind === "ev") {
    const dist = SD_CR.map(cr => { const v = cr.lv.map(lv => ({ l: lv[0], c: lv[1], n: 0 })); L0.forEach(s => s.sdv[cr.k].forEach(x => { if (v[x]) v[x].n++; })); return { cr, v, tot: v.reduce((a, x) => a + x.n, 0) }; });
    const scd = SC_DIMS.map(dm => ({ dm, v: dm.lv.map((lv, i) => ({ l: lv[0], c: lv[1], n: L0.filter(s => s.sc[dm.k] === i).length })) }));
    const cls = (one ? [one] : X.classes).slice().sort((a, b) => (b.ev ?? -1) - (a.ev ?? -1)); const e = L0.filter(s => s.ev !== null);
    P("نظرة عامة", `${head(Z.n, "نظرة عامة على تقييم الطلاب", `${spxE(rt)} • من المتابعة اليومية في الحصص وتصنيف المعلمين`)}
      <div class="kp"><div><small>متوسط التقييم</small><b style="color:${Z.c}">${e.length ? Math.round(10 * sum(e, s => s.ev) / e.length) / 10 + "٪" : "—"}</b><em>${e.length} طالباً مقيَّماً</em></div><div><small>عدد التقييمات</small><b>${fmtN(sum(L0, s => s.evN))}</b><em>رصد في الحصص</em></div><div><small>متميزون ≥٩٠٪</small><b style="color:#047857">${e.filter(s => s.ev >= 90).length}</b><em>طالباً</em></div><div><small>يحتاجون دعماً &lt;٦٠٪</small><b style="color:#dc2626">${e.filter(s => s.ev < 60).length}</b><em>طالباً</em></div></div>
      <div class="two"><div class="card"><h3 style="margin-top:0">📘 المتابعة اليومية</h3>${dist.map(({ cr, v, tot }) => `<div style="font-size:8.6pt;font-weight:700;margin-top:1.5mm">${cr.ic} ${cr.t} <span class="muted">(${tot})</span></div>${spxStk(v, tot, x => Math.round(100 * x.n / tot) + "٪")}`).join("")}</div>
      <div class="card"><h3 style="margin-top:0">🏷️ تصنيف المعلمين</h3>${scd.map(({ dm, v }) => `<div style="font-size:8.6pt;font-weight:700;margin-top:1.5mm">${dm.ic} ${dm.t}</div>${spxStk(v, v.reduce((a, x) => a + x.n, 0))}`).join("")}</div></div>
      ${!one ? `<h3>🏫 الفصول من الأعلى تقييماً</h3><div class="rl">${cls.map((c, i) => `<div class="ri"><div class="r" style="${i < 3 ? `background:${["#c8a24a", "#94a3b8", "#b7774a"][i]}` : ""}">${i + 1}</div><div class="n">${spxE(c.name)}</div><div class="k">${c.evN} تقييم</div><div class="bar"><i style="width:${c.ev || 0}%"></i></div>${V((c.ev ?? "—") + "٪", "متوسط", Z.c)}${V(c.L.filter(s => s.ev !== null && s.ev >= 90).length, "متميز", "#047857")}${V(c.L.filter(s => s.ev !== null && s.ev < 60).length, "دعم", "#dc2626")}</div>`).join("")}</div>` : ""}`);
    const evRow = (i, s, withCls) => { const lv = spxEvLv(s.ev); return `<div class="ri" style="grid-template-columns:7mm minmax(0,1fr) ${withCls ? "22mm " : ""}repeat(4,12mm) 13mm 17mm"><div class="r" style="background:${i < 3 && s.ev !== null ? ["#c8a24a", "#94a3b8", "#b7774a"][i] : lv.c}">${i + 1}</div><div class="n">${spxE(s.name)}</div>${withCls ? `<div class="k">${spxE(spxCN(s.ck))}</div>` : ""}${SD_CR.map(cr => V(s.evPer[cr.k] ?? "—", cr.t.split(" ")[0], s.evPer[cr.k] === null ? "#d6d3cc" : s.evPer[cr.k] >= 75 ? "#047857" : s.evPer[cr.k] >= 50 ? "#d97706" : "#dc2626")).join("")}${V(s.ev === null ? "—" : s.ev + "٪", "الإجمالي", lv.c)}<span class="pill" style="background:${lv.bg};color:${lv.c};text-align:center">${lv.l}</span></div>`; };
    if (!one) { const A = T.byEv; for (let i = 0; i < A.length; i += 34) P("ترتيب الطلاب — كل الفصول", `${i === 0 ? head("E", "ترتيب الطلاب حسب التقييم — كل الفصول", "من الأعلى إلى الأدنى • المشاركة والواجبات والأدوات والسلوك في الحصص (من ١٠٠)") : ""}<div class="rl">${A.slice(i, i + 34).map((s, j) => evRow(i + j, s, true)).join("")}</div>`); }
    C.forEach(c => { const L = c.byEv; for (let i = 0; i < L.length; i += 34) P(c.name, `${i === 0 ? clsBand(c, [["📘", (c.ev ?? "—") + "٪", "متوسط"], ["🧾", c.evN, "تقييم"], ["⭐", c.L.filter(s => s.ev !== null && s.ev >= 90).length, "متميز"], ["🤝", c.L.filter(s => s.ev !== null && s.ev < 60).length, "يحتاج دعماً"]]) : ""}<div class="rl">${L.slice(i, i + 34).map((s, j) => evRow(i + j, s, false)).join("")}</div>`); });
  }
  P("الاعتماد", `${head("✓", "الاعتماد", `تقرير ${Z.t} • ${spxE(rt)}`)}<div class="card" style="font-size:9.5pt;line-height:2">${kind === "late" ? `• يُحتسب كل تأخر صباحي مُدخل دون استثناء، وسجل واحد للطالب في اليوم (الأطول إن تكرر).<br>• الدقائق من السجل نفسه، وإن لم تُسجَّل تُحسب من وقت الوصول مقارنة ببداية الطابور (${spxE(T.lcfg.lineup || "—")}).<br>• «بعد الحصة الأولى» = الوصول بعد ${spxE(T.lcfg.p1 || "—")}.<br>• الترتيب: الأكثر مرات تأخر، ثم الأكثر دقائق، ثم الأكثر وصولاً بعد الحصة الأولى.` : kind === "att" ? `• يُحتسب كل غياب وتأخر مُدخل في الموقع دون استثناء، بما فيه سجلات طلاب لم يعودوا في الكشف الحالي.<br>• نسبة الحضور = (أيام الدراسة المسجّلة لفصل الطالب − أيام غيابه) ÷ أيام الدراسة.<br>• الترتيب: الأعلى غياباً أولاً، ثم الأكثر تأخراً، ثم الأكثر دقائق.` : kind === "beh" ? `• يجمع التقرير سجل الملاحظات السلوكية ورصد السلوك اليومي (عدا الرصد الملغى).<br>• الترتيب: الأكثر ملاحظات سلبية أولاً، ومخالفات الفصول تُعرض منفصلة.` : `• التقييم = متوسط درجات الطالب في المتابعة اليومية (المشاركة، الواجبات، الأدوات، السلوك) محوّلة إلى ١٠٠.<br>• تصنيف المعلمين يُعرض بخلاصة أكثر تقدير تكراراً بين المعلمين.`}</div><div class="sign"><div>وكيل شؤون الطلاب</div><div>الموجه الطلابي</div><div>مدير المدرسة</div></div>`);
  const tot = pages.length + 1;
  const out = [cover, ...pages.map(([title, body], i) => spxPage(Z, title, (one ? one.name + " • " : "") + rt, body, i + 2, tot))];
  return spxDoc(`تقرير ${Z.t}${one ? " — " + one.name : ""} — ${rt}`, Z.c, Z.dk, out);
}


function StudentRafflePortal({ siteFont, onBack }) {
  const CARRIERS = ["STC","موبايلي","زين"];
  const [form, setForm] = useState({ name:"", class:"", carrier:"STC" });
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    DB.get("school-raffle-entries", []).then(d => {
      const list = Array.isArray(d) ? d : [];
      setEntries(list);
      setTotalCount(list.length);
      setLoading(false);
    });
  }, []);

  const handleRegister = async () => {
    if (!form.name.trim()) { alert("أدخل اسمك الكامل"); return; }
    if (!form.class.trim()) { alert("أدخل فصلك الدراسي"); return; }
    const dup = entries.find(e => e.name.trim() === form.name.trim() && e.class.trim() === form.class.trim());
    if (dup) { alert("تم تسجيلك مسبقاً في هذا السحب!"); return; }
    setSaving(true);
    const newEntry = { id: Date.now(), ...form, registeredAt: new Date().toLocaleString("ar-SA") };
    const updated = [...entries, newEntry];
    setEntries(updated);
    setTotalCount(updated.length);
    await DB.set("school-raffle-entries", updated);
    setSaving(false);
    setDone(true);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{fontFamily:siteFont, background:"linear-gradient(135deg,#7c3aed,#db2777,#f59e0b)"}}>
      <div className="text-white text-center"><div className="text-6xl animate-bounce mb-4">🎰</div><p className="font-black">جاري التحميل…</p></div>
    </div>
  );

  return (
    <div dir="rtl" className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{ fontFamily: siteFont, background: "linear-gradient(135deg,#7c3aed 0%,#db2777 50%,#f59e0b 100%)" }}>
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        .float-ico { animation: float 2.5s ease-in-out infinite; }
        @keyframes prize-in { 0%{transform:scale(0);opacity:0} 70%{transform:scale(1.1)} 100%{transform:scale(1);opacity:1} }
        .prize-in { animation: prize-in .5s cubic-bezier(.34,1.56,.64,1) forwards; }
      `}</style>

      <div className="w-full max-w-md">
        <div className="text-center text-white mb-6">
          <div className="text-7xl float-ico mb-3">🎰</div>
          <h1 className="text-2xl font-black mb-1">سحب الجوائز</h1>
          <p className="opacity-80 text-sm">{SP.name}</p>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-5">
          {[{emoji:"🥇",val:"50 ريال"},{emoji:"🥈",val:"30 ريال"},{emoji:"🥉",val:"20 ريال"}].map((p,i) => (
            <div key={i} className="prize-in bg-white bg-opacity-20 rounded-2xl p-3 text-center text-white border border-white border-opacity-30" style={{animationDelay:(i*0.15)+"s"}}>
              <div className="text-2xl">{p.emoji}</div>
              <div className="font-black text-sm mt-1">{p.val}</div>
              <div className="text-xs opacity-70">بطاقة شحن</div>
            </div>
          ))}
        </div>

        {done ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-2xl">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-black text-gray-800 mb-2">تم تسجيلك!</h2>
            <p className="text-gray-500 mb-1">بالتوفيق يا <span className="font-black text-purple-700">{form.name}</span> 🍀</p>
            <p className="text-gray-400 text-sm mb-4">أنت المشترك رقم <span className="font-black text-pink-600 text-xl">{totalCount}</span></p>
            <div className="flex gap-2 justify-center mb-5 flex-wrap">
              <span className={`px-3 py-1.5 rounded-full text-sm font-bold ${form.carrier==="STC"?"bg-purple-100 text-purple-700":form.carrier==="موبايلي"?"bg-green-100 text-green-700":"bg-yellow-100 text-yellow-700"}`}>
                {form.carrier==="STC"?"🟣":form.carrier==="موبايلي"?"🟢":"🟡"} {form.carrier}
              </span>
              <span className="px-3 py-1.5 rounded-full text-sm font-bold bg-blue-100 text-blue-700">📚 {form.class}</span>
            </div>
            <p className="text-xs text-gray-400 mb-5">سيُعلَن عن الفائزين من قِبل الإدارة</p>
            <button onClick={() => { setDone(false); setForm({ name:"", class:"", carrier:"STC" }); }}
              className="w-full py-3 rounded-2xl font-black text-white mb-2" style={{background:"linear-gradient(135deg,#7c3aed,#db2777)"}}>
              🎟 تسجيل طالب آخر
            </button>
            <button onClick={onBack} className="w-full py-2.5 rounded-2xl text-gray-500 font-bold text-sm bg-gray-50 hover:bg-gray-100">
              ← العودة للرئيسية
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="text-center mb-1">
              <h2 className="text-xl font-black text-gray-800">🎟 اشترك في السحب</h2>
              <p className="text-xs text-gray-400 mt-1">{totalCount} مشترك حتى الآن</p>
            </div>
            <div>
              <label className={cx.labelX}>👤 اسمك الكامل</label>
              <input value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))}
                placeholder="أدخل اسمك الثلاثي"
                className="w-full px-4 py-3.5 rounded-2xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm font-bold" />
            </div>
            <div>
              <label className={cx.labelX}>📚 الفصل الدراسي</label>
              <input value={form.class} onChange={e => setForm(f=>({...f,class:e.target.value}))}
                placeholder="مثال: أول أ — ثاني ب — ثالث ج"
                className="w-full px-4 py-3.5 rounded-2xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm font-bold" />
            </div>
            <div>
              <label className={cx.labelX}>📱 نوع الشريحة</label>
              <div className="grid grid-cols-3 gap-2">
                {CARRIERS.map(c => (
                  <button key={c} onClick={() => setForm(f=>({...f,carrier:c}))}
                    className={`py-3.5 rounded-2xl font-black text-sm border-2 transition-all ${form.carrier===c
                      ? c==="STC"?"bg-purple-600 text-white border-purple-600 shadow-md"
                        : c==="موبايلي"?"bg-green-600 text-white border-green-600 shadow-md"
                        : "bg-yellow-500 text-white border-yellow-500 shadow-md"
                      : "bg-gray-50 text-gray-600 border-gray-200"}`}>
                    {c==="STC"?"🟣 STC":c==="موبايلي"?"🟢 موبايلي":"🟡 زين"}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={handleRegister} disabled={saving}
              className="w-full py-4 rounded-2xl font-black text-white text-base disabled:opacity-60"
              style={{background:"linear-gradient(135deg,#7c3aed,#db2777)"}}>
              {saving ? "⏳ جاري التسجيل…" : "🎰 اشترك الآن"}
            </button>
            <button onClick={onBack} className="w-full py-2.5 rounded-2xl text-sm text-gray-400 font-bold">← العودة</button>
          </div>
        )}
      </div>
    </div>
  );
}


async function downloadStudentsTemplate() {
  await loadXLSX();
  const wb = window.XLSX.utils.book_new();
  const levels = [
    { name:"أول متوسط", sections:["أ","ب","ج","د","هـ"] },
    { name:"ثاني متوسط", sections:["أ","ب","ج","د","هـ"] },
    { name:"ثالث متوسط", sections:["أ","ب","ج","د","هـ"] },
  ];
  levels.forEach(lvl => {
    const header = [["اسم الطالب","رقم الهوية الوطنية","الفصل","ملاحظات"]];
    const examples = lvl.sections.slice(0,3).flatMap(s =>
      [1,2,3].map(n => [`اسم طالب ${n}`,`10XXXXXXXXX`,`الصف ${lvl.name} / ${s}`,``])
    );
    const ws = window.XLSX.utils.aoa_to_sheet([...header, ...examples]);
    ws["!cols"] = [{wch:30},{wch:18},{wch:22},{wch:20}];
    window.XLSX.utils.book_append_sheet(wb, ws, lvl.name);
  });
  window.XLSX.writeFile(wb, "نموذج_استيراد_الطلاب.xlsx");
}

function newClass(id) {
  return { id, name: "", level: "الصف الأول", section: "أ", teacher: "", semester: "الثالث", students: [] };
}

function StudentsPage({ classList, setClassList, saveClass, deleteClass, teacherMode, teacherName, onSendNote, messages }) {
  const [activeId, setActiveId] = useState(null);
  const [showAddClass, setShowAddClass] = useState(false);
  const [newLevel, setNewLevel] = useState("الصف الأول");
  const [newSection, setNewSection] = useState("أ");
  const [searchQuery, setSearchQuery] = useState("");

  const activeClass = classList.find(c => c.id === activeId) || null;

  // تحميل الفصل الجاهز من ملف الإكسل
  const loadPreloadedClass = async () => {
    const already = classList.find(c => c.id === PRELOADED_CLASS.id);
    if (already) { setActiveId(PRELOADED_CLASS.id); return; }
    const updated = [...classList, PRELOADED_CLASS];
    setClassList(updated);
    await saveClass(PRELOADED_CLASS);
    await DB.set("school-class-list", updated.map(c => ({ id: c.id, name: c.name, level: c.level, section: c.section, teacher: c.teacher, semester: c.semester })));
    setActiveId(PRELOADED_CLASS.id);
  };

  const addNewClass = () => {
    const exists = classList.find(c => c.level === newLevel && c.section === newSection);
    if (exists) { alert("هذا الفصل موجود بالفعل!"); return; }
    const id = `cls-${Date.now()}`;
    const cls = { ...newClass(id), level: newLevel, section: newSection, name: `${newLevel} / ${newSection}` };
    const updated = [...classList, cls];
    setClassList(updated);
    saveClass(cls);
    DB.set("school-class-list", updated.map(c => ({ id: c.id, name: c.name, level: c.level, section: c.section, teacher: c.teacher, semester: c.semester })));
    setActiveId(id);
    setShowAddClass(false);
  };

  const handleUpdateClass = (updated) => {
    setClassList(prev => prev.map(c => c.id === updated.id ? updated : c));
  };

  const handleSaveClass = (cls) => {
    saveClass(cls);
    DB.set("school-class-list", classList.map(c =>
      c.id === cls.id
        ? { id: cls.id, name: cls.name, level: cls.level, section: cls.section, teacher: cls.teacher, semester: cls.semester }
        : { id: c.id, name: c.name, level: c.level, section: c.section, teacher: c.teacher, semester: c.semester }
    ));
  };

  const handleDeleteClass = (id) => {
    if (!confirm("هل تريد حذف هذا الفصل وجميع بياناته؟")) return;
    const updated = classList.filter(c => c.id !== id);
    setClassList(updated);
    deleteClass(id);
    DB.set("school-class-list", updated.map(c => ({ id: c.id, name: c.name, level: c.level, section: c.section, teacher: c.teacher, semester: c.semester })));
    if (activeId === id) setActiveId(updated[0]?.id || null);
  };

  // إحصائيات إجمالية
  const totalStudents = classList.reduce((acc, c) => acc + c.students.filter(s => s.name).length, 0);
  const levelGroups = LEVELS.map(l => ({
    label: l, count: classList.filter(c => c.level === l).reduce((a, c) => a + c.students.filter(s => s.name).length, 0)
  }));

  const filteredClasses = searchQuery ? classList.filter(c =>
    c.level.includes(searchQuery) || c.section.includes(searchQuery) || c.teacher?.includes(searchQuery)
  ) : classList;

  return (
    <div>
      {/* العنوان */}
      <div className="rounded-b-2xl p-6 mb-5 text-white text-center shadow-xl"
        style={{ background: "linear-gradient(135deg, #1B3A6B 0%, #2E6DA4 60%, #1a8fe3 100%)" }}>
        <div className="text-4xl mb-2">👨‍🎓</div>
        <h2 className="text-2xl font-black mb-1">سجل تقييم الطلاب</h2>
        <p className="opacity-80 text-sm">للعام الدراسي ١٤٤٨هـ — {SP.name}</p>
        <div className="flex justify-center gap-4 mt-3 text-sm opacity-90">
          <span>📚 {classList.length} فصل</span>
          <span>👨‍🎓 {totalStudents} طالب</span>
        </div>
        {!teacherMode && classList.length > 0 && (
          <div className="flex justify-center mt-3">
            <button onClick={() => {
              if (!window.confirm("⚠️ سيتم مسح جميع الفصول والطلاب والمستويات بشكل نهائي. هل أنت متأكد؟")) return;
              setClassList([]);
              if (saveClass) saveClass(null);
              if (deleteClass) classList.forEach(c => deleteClass(c.id));
              alert("✅ تم مسح جميع بيانات الطلاب");
            }}
              className="bg-red-700 bg-opacity-60 hover:bg-opacity-80 text-white rounded-xl px-4 py-2 text-sm font-bold border border-red-400 border-opacity-50">
              🗑️ مسح جميع البيانات
            </button>
          </div>
        )}
      </div>

      {/* زر تحميل الفصل الجاهز */}
      {!classList.find(c => c.id === PRELOADED_CLASS.id) && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 mb-5 text-center">
          <div className="text-3xl mb-2">📥</div>
          <div className="font-black text-amber-800 text-lg mb-1">لديك فصل جاهز من ملف الإكسل!</div>
          <div className="text-amber-700 text-sm mb-4">الصف الأول / أ — 25 طالباً بأسمائهم وأرقام هوياتهم</div>
          <button onClick={loadPreloadedClass}
            className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-black text-base shadow-md hover:shadow-lg transition-all">
            📥 تحميل الفصل الأول / أ (25 طالب)
          </button>
        </div>
      )}

      {/* إحصائيات المستويات */}
      {classList.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-5">
          {levelGroups.map((l, i) => (
            <div key={i} className="bg-white rounded-2xl p-3 text-center shadow-sm border border-blue-100">
              <div className="text-lg font-black text-blue-800">{l.count}</div>
              <div className="text-xs text-gray-500 font-bold">{l.label}</div>
              <div className="text-xs text-gray-400">{classList.filter(c => c.level === l.label).length} فصول</div>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-4">
        {/* القائمة الجانبية للفصول */}
        <div className="w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-20">
            <div className="px-3 py-3 font-bold text-white text-sm flex items-center justify-between" style={{ background: "#1B3A6B" }}>
              <span>📚 الفصول ({classList.length})</span>
            </div>
            {/* بحث */}
            <div className="p-2 border-b border-gray-100">
              <input type="text" placeholder="بحث..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-blue-400" />
            </div>
            <div className="max-h-96 overflow-y-auto">
              {filteredClasses.length === 0 && (
                <div className="text-center text-xs text-gray-400 py-6">لا توجد فصول</div>
              )}
              {LEVELS.map(level => {
                const levelCls = filteredClasses.filter(c => c.level === level);
                if (levelCls.length === 0) return null;
                return (
                  <div key={level}>
                    <div className="px-3 py-1.5 text-xs font-black text-blue-700 bg-blue-50 border-b border-blue-100">{level}</div>
                    {levelCls.map(cls => (
                      <div key={cls.id}
                        className={`flex items-center justify-between px-3 py-2.5 cursor-pointer border-b border-gray-50 group transition-colors ${activeId === cls.id ? "bg-blue-600 text-white" : "hover:bg-blue-50"}`}
                        onClick={() => setActiveId(cls.id)}>
                        <div>
                          <div className={`text-xs font-bold ${activeId === cls.id ? "text-white" : "text-gray-800"}`}>
                            شعبة {cls.section}
                          </div>
                          <div className={`text-xs ${activeId === cls.id ? "text-blue-200" : "text-gray-400"}`}>
                            {cls.students.filter(s => s.name).length} طالب
                          </div>
                        </div>
                        <button onClick={e => { e.stopPropagation(); handleDeleteClass(cls.id); }}
                          className={`text-xs w-6 h-6 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${activeId === cls.id ? "bg-blue-500 text-white hover:bg-red-400" : "bg-red-50 text-red-400 hover:bg-red-100"}`}>
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
            {/* إضافة فصل */}
            <div className="p-2 border-t border-gray-100">
              {!showAddClass ? (
                <div className="flex gap-1.5 mb-1.5">
                  <button onClick={() => setShowAddClass(true)}
                    className="flex-1 bg-blue-600 text-white py-2 rounded-xl text-xs font-bold hover:bg-blue-700">
                    + إضافة فصل
                  </button>
                  <button onClick={downloadStudentsTemplate}
                    className="flex-1 bg-green-600 text-white py-2 rounded-xl text-xs font-bold hover:bg-green-700"
                    title="تحميل ملف Excel نموذجي بالمراحل الثلاث">
                    📥 نموذج Excel
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <select value={newLevel} onChange={e => setNewLevel(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none">
                    {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                  <select value={newSection} onChange={e => setNewSection(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none">
                    {SECTIONS.map(s => <option key={s} value={s}>شعبة {s}</option>)}
                  </select>
                  <div className="flex gap-1">
                    <button onClick={addNewClass} className="flex-1 bg-blue-600 text-white py-1.5 rounded-lg text-xs font-bold">إضافة</button>
                    <button onClick={() => setShowAddClass(false)} className="flex-1 bg-gray-100 text-gray-600 py-1.5 rounded-lg text-xs font-bold">إلغاء</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* محتوى الفصل المختار */}
        <div className="flex-1 min-w-0">
          {!activeClass ? (
            <div className="bg-white rounded-2xl p-16 text-center border-2 border-dashed border-blue-200">
              <div className="text-6xl mb-4">📚</div>
              <div className="font-black text-gray-500 text-lg mb-2">اختر فصلاً أو أضف فصلاً جديداً</div>
              <p className="text-gray-400 text-sm mb-5">يمكنك إضافة فصول لكل مستوى بشكل منفصل وحفظ بيانات كل فصل مستقلاً</p>
              <button onClick={() => setShowAddClass(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700">
                + إضافة أول فصل
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="text-2xl font-black text-blue-900">{activeClass.level} / {activeClass.section}</div>
                {activeClass.teacher && <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">👨‍🏫 {activeClass.teacher}</span>}
                {activeClass.semester && <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">📅 الفصل {activeClass.semester}</span>}
              </div>
              <ClassTable
                cls={activeClass}
                onUpdateClass={handleUpdateClass}
                onSave={handleSaveClass}
                onSendNote={onSendNote}
                messages={messages}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


function printSingleSuggestion(item) {
  const STATUS_COLORS = {"جديد":"#dc2626","قيد المراجعة":"#d97706","تمت المعالجة":"#059669"};
  const TYPE_ICONS = {"اقتراح":"💡","شكوى":"📢","ملاحظة":"📝","أخرى":"💬"};
  const sc = STATUS_COLORS[item.status] || "#64748b";
  const win = window.open("","_blank","width=800,height=650");
  if (!win) return;
  win.document.write(`<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="UTF-8"/>
<title>رأي ومقترح — ${item.parentName}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Cairo',sans-serif;background:#fff;color:#1e293b;padding:24px;font-size:13px;}
  .header{text-align:center;padding-bottom:14px;margin-bottom:18px;border-bottom:3px double #0d3b6e;}
  .school{font-size:18px;font-weight:900;color:#0d3b6e;margin-bottom:3px;}
  .sub{font-size:13px;color:#0d9488;font-weight:700;}
  .card{border:2px solid #e2e8f0;border-radius:14px;padding:18px;margin-bottom:14px;}
  .badge{display:inline-block;padding:4px 14px;border-radius:20px;font-weight:900;font-size:12px;}
  .info-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;}
  .info-box{background:#f8fafc;border-radius:10px;padding:10px 12px;}
  .info-lbl{font-size:10px;color:#64748b;font-weight:700;margin-bottom:3px;}
  .info-val{font-size:13px;font-weight:800;color:#0f172a;}
  .msg-box{background:#f8fafc;border-radius:12px;padding:14px;margin-bottom:14px;border-right:4px solid #0d9488;}
  .msg-text{font-size:14px;line-height:2;color:#1e293b;}
  .footer{text-align:center;margin-top:28px;padding-top:10px;border-top:1px dashed #e2e8f0;font-size:11px;color:#94a3b8;}
  @media print{body{padding:0;}@page{size:A4;margin:15mm;}}
</style>
</head>
<body>
<div class="header">
  <div class="school">${SP.name}</div>
  <div class="sub">آراء ومقترحات أولياء الأمور</div>
</div>
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
  <span style="font-size:24px">${TYPE_ICONS[item.type]||"💬"}</span>
  <div>
    <span style="font-size:18px;font-weight:900;color:#0f172a">${item.type}</span>
  </div>
  <span class="badge" style="background:${sc}20;color:${sc};border:1.5px solid ${sc}">${item.status}</span>
</div>
<div class="info-grid">
  <div class="info-box"><div class="info-lbl">ولي الأمر</div><div class="info-val">${item.parentName}</div></div>
  <div class="info-box"><div class="info-lbl">رقم التواصل</div><div class="info-val">${item.phone||"—"}</div></div>
  <div class="info-box"><div class="info-lbl">اسم الطالب</div><div class="info-val">${item.studentName||"—"}</div></div>
  <div class="info-box"><div class="info-lbl">الصف</div><div class="info-val">${item.studentClass||"—"}</div></div>
  <div class="info-box"><div class="info-lbl">التاريخ</div><div class="info-val">${item.date}</div></div>
  <div class="info-box"><div class="info-lbl">الوقت</div><div class="info-val">${item.time}</div></div>
</div>
<div class="msg-box">
  <div style="font-size:11px;font-weight:700;color:#0d9488;margin-bottom:8px">💬 نص الرسالة</div>
  <div class="msg-text">${(item.message||"").replace(/<[^>]*>/g," ")}</div>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:36px">
  <div style="text-align:center;border-top:2px solid #1e293b;padding-top:8px">
    <div style="font-size:11px;color:#64748b">توقيع مدير المدرسة</div>
    <div style="font-size:13px;font-weight:900;color:#0d3b6e;margin:6px 0">${SP.principalShort}</div>
  </div>
  <div style="text-align:center;border-top:2px solid #1e293b;padding-top:8px">
    <div style="font-size:11px;color:#64748b">التاريخ</div>
    <div style="font-size:13px;font-weight:900;color:#0d3b6e;margin:6px 0">${item.date}</div>
  </div>
</div>
<div class="footer">${SP.name} — إدارة الآراء والمقترحات</div>
<script>window.onload=()=>{window.print();}<\/script>
</body></html>`);
  win.document.close();
}

function printAllSuggestions(items) {
  if (!items || items.length === 0) { alert("لا توجد بيانات للطباعة"); return; }
  const STATUS_COLORS = {"جديد":"#dc2626","قيد المراجعة":"#d97706","تمت المعالجة":"#059669"};
  const TYPE_ICONS    = {"اقتراح":"💡","شكوى":"📢","ملاحظة":"📝","أخرى":"💬"};

  const rows = items.map((item, i) => {
    const sc = STATUS_COLORS[item.status] || "#64748b";
    const msg = (item.message||"").replace(/<[^>]*>/g," ").substring(0, 120) + ((item.message||"").length > 120 ? "…" : "");
    return `<tr>
      <td style="text-align:center;font-weight:900;color:#64748b">${i+1}</td>
      <td><span style="font-size:16px">${TYPE_ICONS[item.type]||"💬"}</span> ${item.type}</td>
      <td style="font-weight:700">${item.parentName}</td>
      <td>${item.studentName||"—"}</td>
      <td style="font-size:11px;max-width:200px">${msg}</td>
      <td style="text-align:center"><span style="display:inline-block;padding:2px 10px;border-radius:12px;font-size:10px;font-weight:900;background:${sc}20;color:${sc};border:1px solid ${sc}">${item.status}</span></td>
      <td style="font-size:10px;text-align:center">${item.date}</td>
    </tr>`;
  }).join("");

  const counts = {
    total: items.length,
    new: items.filter(i=>i.status==="جديد").length,
    review: items.filter(i=>i.status==="قيد المراجعة").length,
    done: items.filter(i=>i.status==="تمت المعالجة").length,
    sugg: items.filter(i=>i.type==="اقتراح").length,
    comp: items.filter(i=>i.type==="شكوى").length,
    note: items.filter(i=>i.type==="ملاحظة").length,
  };

  const win = window.open("","_blank","width=1000,height=750");
  if (!win) return;
  win.document.write(`<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="UTF-8"/>
<title>تقرير الآراء والمقترحات</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Cairo',sans-serif;background:#fff;color:#1e293b;padding:20px;font-size:12px;}
  .header{text-align:center;padding-bottom:14px;margin-bottom:16px;border-bottom:3px double #0d3b6e;}
  h1{font-size:18px;font-weight:900;color:#0d3b6e;margin-bottom:3px;}
  .sub{font-size:12px;color:#0d9488;font-weight:700;}
  .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px;}
  .stat{text-align:center;padding:10px;border-radius:10px;border:2px solid;}
  table{width:100%;border-collapse:collapse;margin-bottom:16px;}
  th{background:#0d3b6e;color:#fff;padding:8px 10px;text-align:right;font-weight:700;}
  td{padding:7px 10px;border:1px solid #e2e8f0;}
  tr:nth-child(even) td{background:#f8fafc;}
  .footer{text-align:center;margin-top:20px;font-size:10px;color:#94a3b8;}
  @media print{body{padding:0;}@page{size:A4 landscape;margin:10mm;}}
</style>
</head>
<body>
<div class="header">
  <h1>📊 تقرير الآراء والمقترحات</h1>
  <div class="sub">${SP.name} | طُبع بتاريخ: ${new Date().toLocaleDateString("ar-SA")}</div>
</div>
<div class="stats">
  <div class="stat" style="border-color:#7c3aed;background:#faf5ff">
    <div style="font-size:26px;font-weight:900;color:#7c3aed">${counts.total}</div>
    <div style="font-size:11px;color:#64748b">إجمالي الرسائل</div>
  </div>
  <div class="stat" style="border-color:#dc2626;background:#fef2f2">
    <div style="font-size:26px;font-weight:900;color:#dc2626">${counts.new}</div>
    <div style="font-size:11px;color:#64748b">جديدة</div>
  </div>
  <div class="stat" style="border-color:#d97706;background:#fffbeb">
    <div style="font-size:26px;font-weight:900;color:#d97706">${counts.review}</div>
    <div style="font-size:11px;color:#64748b">قيد المراجعة</div>
  </div>
  <div class="stat" style="border-color:#059669;background:#f0fdf4">
    <div style="font-size:26px;font-weight:900;color:#059669">${counts.done}</div>
    <div style="font-size:11px;color:#64748b">تمت المعالجة</div>
  </div>
</div>
<table>
  <thead><tr>
    <th style="width:30px;text-align:center">م</th>
    <th style="width:80px">النوع</th>
    <th>ولي الأمر</th>
    <th>الطالب</th>
    <th>الرسالة</th>
    <th style="width:100px;text-align:center">الحالة</th>
    <th style="width:90px;text-align:center">التاريخ</th>
  </tr></thead>
  <tbody>${rows}</tbody>
</table>
<div class="footer">${SP.name} — تقرير الآراء والمقترحات</div>
<script>window.onload=()=>{window.print();}<\/script>
</body></html>`);
  win.document.close();
}

function SuggestionsAdminPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("الكل");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const refresh = () => {
    setLoading(true);
    DB.get("school-suggestions", []).then(d => {
      setItems(Array.isArray(d) ? d : []);
      setLoading(false);
    });
  };
  useEffect(() => { refresh(); }, []);

  const markStatus = async (id, status) => {
    const updated = items.map(i => i.id === id ? {...i, status} : i);
    setItems(updated);
    await DB.set("school-suggestions", updated);
    if (selected?.id === id) setSelected(prev => ({...prev, status}));
  };

  const deleteItem = async (id) => {
    if (!confirm("هل تريد حذف هذا الاقتراح؟")) return;
    const updated = items.filter(i => i.id !== id);
    setItems(updated);
    await DB.set("school-suggestions", updated);
    setSelected(null);
  };

  const TYPES = ["الكل","اقتراح","شكوى","ملاحظة","أخرى"];
  const STATUS_COLORS = { "جديد":"#dc2626", "قيد المراجعة":"#d97706", "تمت المعالجة":"#059669" };
  const TYPE_ICONS = { "اقتراح":"💡","شكوى":"📢","ملاحظة":"📝","أخرى":"💬" };

  const filtered = items.filter(i =>
    (filter === "الكل" || i.type === filter) &&
    (!search || i.parentName?.includes(search) || i.message?.includes(search) || i.studentName?.includes(search))
  );
  const counts = { total:items.length, new:items.filter(i=>i.status==="جديد").length };

  if (loading) return <div className="flex items-center justify-center py-20"><div className="text-4xl animate-bounce">💬</div></div>;

  if (selected) return (
    <div dir="rtl" className="max-w-2xl mx-auto px-3 py-4 space-y-4">
      <button onClick={() => setSelected(null)} className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-1">← قائمة الرسائل</button>
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{TYPE_ICONS[selected.type]||"💬"}</span>
            <div>
              <div className="font-black text-gray-800 text-lg">{selected.type}</div>
              <div className="text-xs text-gray-500">{selected.date} — {selected.time}</div>
            </div>
          </div>
          <span className="text-xs font-black px-3 py-1 rounded-full" style={{background: STATUS_COLORS[selected.status]+"20", color: STATUS_COLORS[selected.status]}}>
            {selected.status}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-50 rounded-xl p-3"><div className="text-xs text-gray-500">ولي الأمر</div><div className="font-black text-sm">{selected.parentName}</div></div>
          <div className="bg-gray-50 rounded-xl p-3"><div className="text-xs text-gray-500">رقم التواصل</div><div className="font-black text-sm">{selected.phone}</div></div>
          {selected.studentName !== "—" && <>
            <div className="bg-blue-50 rounded-xl p-3"><div className="text-xs text-gray-500">الطالب</div><div className="font-black text-sm text-blue-700">{selected.studentName}</div></div>
            <div className="bg-blue-50 rounded-xl p-3"><div className="text-xs text-gray-500">الصف</div><div className="font-black text-sm text-blue-700">{selected.studentClass}</div></div>
          </>}
        </div>
        <div className="bg-gray-50 rounded-xl p-4 mb-4"><p className="text-sm text-gray-700 leading-relaxed">{selected.message}</p></div>
        <div className="flex gap-2 flex-wrap">
          {["جديد","قيد المراجعة","تمت المعالجة"].map(s => (
            <button key={s} onClick={() => markStatus(selected.id, s)}
              className="flex-1 py-2 rounded-xl text-xs font-black border-2 transition-all"
              style={{background: selected.status===s ? STATUS_COLORS[s] : "white", color: selected.status===s ? "white" : STATUS_COLORS[s], borderColor: STATUS_COLORS[s]}}>
              {s}
            </button>
          ))}
          <button onClick={() => printSingleSuggestion(selected)}
            className="px-4 py-2 rounded-xl text-xs font-black bg-blue-50 text-blue-600 border-2 border-blue-200 hover:bg-blue-100">
            🖨️ طباعة
          </button>
          <button onClick={() => deleteItem(selected.id)} className="px-4 py-2 rounded-xl text-xs font-black bg-red-50 text-red-600 border-2 border-red-200 hover:bg-red-100">🗑️ حذف</button>
        </div>
      </div>
    </div>
  );

  return (
    <div dir="rtl" className="max-w-3xl mx-auto px-3 py-4 space-y-4">
      <div className="rounded-2xl p-5 text-white shadow-lg" style={{background:"linear-gradient(135deg,#064e3b,#0d9488)"}}>
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">💬</span>
            <div>
              <h2 className="font-black text-xl">الآراء والمقترحات</h2>
              <p className="opacity-70 text-xs">رسائل أولياء الأمور والطلاب</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={()=>printAllSuggestions(filtered)}
              className="px-3 py-2 rounded-xl text-xs font-black bg-white/20 hover:bg-white/30 border border-white/30">
              🖨️ طباعة الكل
            </button>
            <button onClick={refresh} className="px-3 py-2 rounded-xl text-xs font-black bg-white/20 hover:bg-white/30 border border-white/30">🔄 تحديث</button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[{v:counts.total,l:"إجمالي",c:"#93c5fd"},{v:counts.new,l:"جديدة",c:"#fca5a5"},{v:items.filter(i=>i.status==="تمت المعالجة").length,l:"معالجة",c:"#86efac"}].map(s=>(
            <div key={s.l} className="bg-white/15 rounded-xl py-2 text-center">
              <div className="text-xl font-black" style={{color:s.c}}>{s.v}</div>
              <div className="text-xs opacity-75">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <input type="text" value={search} onChange={e=>setSearch(e.target.value)}
        placeholder="🔍 بحث بالاسم أو الرسالة…"
        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm" />
      <div className="flex gap-2 flex-wrap">
        {TYPES.map(t=>(
          <button key={t} onClick={()=>setFilter(t)}
            className={"px-3 py-1.5 rounded-xl text-xs font-black border-2 " + (filter===t?"bg-teal-600 text-white border-teal-600":"bg-white text-gray-600 border-gray-200")}>
            {t==="الكل"?"📋 الكل":TYPE_ICONS[t]+" "+t}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400"><div className="text-5xl mb-3">💬</div><p className="font-bold">لا توجد رسائل</p></div>
      ) : (
        <div className="space-y-2">
          {filtered.map(item => (
            <button key={item.id} onClick={() => setSelected(item)}
              className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all text-right">
              <div className="flex items-center gap-3">
                <span className="text-2xl flex-shrink-0">{TYPE_ICONS[item.type]||"💬"}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-black text-sm text-gray-800 truncate">{item.parentName}</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0" style={{background:STATUS_COLORS[item.status]+"20",color:STATUS_COLORS[item.status]}}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{item.message}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                    <span>{item.type}</span>
                    {item.studentName !== "—" && <span>• {item.studentName}</span>}
                    <span>• {item.date}</span>
                  </div>
                </div>
                <span className="text-gray-300 flex-shrink-0">◄</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


function SuggestionsPortal({ siteFont, onBack, classList }) {
  const [step, setStep] = useState("choice"); // choice | byId | direct
  const [studentId, setStudentId] = useState("");
  const [studentFound, setStudentFound] = useState(null);
  const [idError, setIdError] = useState("");

  // نموذج الاقتراح
  const [form, setForm] = useState({
    parentName: "", phone: "", type: "اقتراح", message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const TYPES = ["اقتراح","شكوى","ملاحظة","أخرى"];

  const searchStudent = () => {
    if (!studentId.trim()) { setIdError("أدخل رقم هوية الطالب"); return; }
    setIdError("");
    for (const cls of (classList||[])) {
      const st = cls.students?.find(s => s.nationalId?.trim() === studentId.trim());
      if (st) { setStudentFound({ student: st, cls }); setStep("form"); return; }
    }
    setIdError("لم يُعثر على الطالب — تأكد من الرقم");
  };

  const openDirect = () => { setStudentFound(null); setStep("form"); };

  const handleSubmit = async () => {
    const msgText = form.message.replace(/<[^>]*>/g,"").trim();
    if (!msgText) { setSubmitError("الرجاء كتابة رسالتك"); return; }
    setSubmitError("");
    setSubmitting(true);
    try {
      const rec = {
        id: Date.now(),
        date: new Date().toLocaleDateString("ar-SA"),
        time: new Date().toLocaleTimeString("ar-SA-u-nu-latn", {hour:"2-digit",minute:"2-digit"}),
        parentName: form.parentName || "مجهول",
        phone: form.phone || "—",
        type: form.type,
        message: form.message,
        studentName: studentFound?.student?.name || "—",
        studentClass: studentFound ? `${studentFound.cls.level} / ${studentFound.cls.section}` : "—",
        status: "جديد",
      };
      const existing = await DB.get("school-suggestions", []);
      const updated = [rec, ...(Array.isArray(existing) ? existing : [])];
      await DB.set("school-suggestions", updated);
      setSubmitted(true);
    } catch {
      setSubmitError("حدث خطأ أثناء الإرسال، حاول مجدداً");
    }
    setSubmitting(false);
  };

  // ── شاشة النجاح ──
  if (submitted) return (
    <div dir="rtl" className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ fontFamily: siteFont, background:"linear-gradient(135deg,#064e3b,#065f46,#0d9488)" }}>
      <div className="bg-white rounded-3xl p-10 shadow-2xl text-center max-w-sm w-full">
        <div className="text-7xl mb-4">✅</div>
        <h2 className="font-black text-2xl text-gray-800 mb-2">تم الإرسال بنجاح</h2>
        <p className="text-gray-500 text-sm mb-6">شكراً لمشاركتك — سيتم مراجعة رسالتك من قِبل إدارة المدرسة</p>
        <button onClick={() => { setSubmitted(false); setStep("choice"); setForm({parentName:"",phone:"",type:"اقتراح",message:""}); setStudentFound(null); setStudentId(""); }}
          className="w-full py-3 rounded-2xl font-black text-white"
          style={{background:"linear-gradient(135deg,#0d9488,#059669)"}}>
          إرسال رسالة أخرى
        </button>
        <button onClick={onBack} className="w-full mt-2 py-2.5 rounded-2xl font-bold text-gray-500 text-sm bg-gray-100 hover:bg-gray-200">
          ← العودة
        </button>
      </div>
    </div>
  );

  return (
    <div dir="rtl" className="min-h-screen" style={{ fontFamily: siteFont, background:"linear-gradient(135deg,#064e3b,#065f46,#0d9488)" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;800;900&display=swap');`}</style>

      {/* Header */}
      <div className="text-center text-white pt-10 pb-6 px-4 relative">
        <button onClick={onBack} className="absolute right-4 top-4 bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-xl text-xs font-bold">← رجوع</button>
        <div className="w-20 h-20 rounded-3xl mx-auto mb-4 flex items-center justify-center text-4xl shadow-xl"
          style={{background:"rgba(255,255,255,0.15)",backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,0.25)"}}>
          💬
        </div>
        <h1 className="text-2xl font-black mb-1">آراء ومقترحات</h1>
        <p className="opacity-70 text-sm">{SP.name}</p>
      </div>

      <div className="px-4 pb-10 max-w-md mx-auto w-full">

        {/* خطوة الاختيار */}
        {step === "choice" && (
          <div className="space-y-3">
            <div className="bg-white/10 rounded-2xl p-4 text-white text-center mb-2">
              <p className="text-sm opacity-80">يمكنك تقديم رأيك أو اقتراحك أو شكواك مباشرةً لإدارة المدرسة</p>
            </div>
            <button onClick={() => setStep("byId")}
              className="w-full bg-white rounded-2xl p-5 shadow-lg flex items-center gap-4 hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{background:"#e0f2fe"}}>🎓</div>
              <div className="text-right">
                <div className="font-black text-gray-800">الدخول برقم هوية الطالب</div>
                <div className="text-xs text-gray-500 mt-0.5">يُضيف اسم الطالب والصف تلقائياً</div>
              </div>
              <span className="mr-auto text-gray-400">◄</span>
            </button>
            <button onClick={openDirect}
              className="w-full bg-white rounded-2xl p-5 shadow-lg flex items-center gap-4 hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{background:"#f0fdf4"}}>✍️</div>
              <div className="text-right">
                <div className="font-black text-gray-800">الإرسال المباشر</div>
                <div className="text-xs text-gray-500 mt-0.5">بدون إدخال رقم الهوية — اختياري</div>
              </div>
              <span className="mr-auto text-gray-400">◄</span>
            </button>
          </div>
        )}

        {/* خطوة البحث برقم الهوية */}
        {step === "byId" && (
          <div className="bg-white rounded-3xl p-6 shadow-2xl">
            <h2 className="font-black text-gray-800 text-center text-lg mb-5">🔍 أدخل رقم هوية الطالب</h2>
            <input type="text" inputMode="numeric" value={studentId}
              onChange={e => { setStudentId(e.target.value); setIdError(""); }}
              onKeyDown={e => e.key==="Enter" && searchStudent()}
              placeholder="رقم الهوية الوطنية"
              className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-center font-black text-xl tracking-widest mb-3" />
            {idError && <div className="bg-red-50 text-red-600 text-sm font-bold p-3 rounded-xl text-center mb-3">{idError}</div>}
            <button onClick={searchStudent}
              className="w-full py-4 rounded-2xl font-black text-white mb-3"
              style={{background:"linear-gradient(135deg,#0d9488,#059669)"}}>
              بحث ◄
            </button>
            <button onClick={() => setStep("choice")} className="w-full py-2.5 rounded-xl text-gray-500 font-bold text-sm bg-gray-100">← رجوع</button>
          </div>
        )}

        {/* نموذج الإرسال */}
        {step === "form" && (
          <div className="bg-white rounded-3xl p-5 shadow-2xl space-y-4">
            {studentFound && (
              <div className="bg-teal-50 rounded-2xl p-3 flex items-center gap-3 border border-teal-200">
                <span className="text-2xl">🎓</span>
                <div>
                  <div className="font-black text-teal-800 text-sm">{studentFound.student.name}</div>
                  <div className="text-xs text-teal-600">{studentFound.cls.level} / شعبة {studentFound.cls.section}</div>
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-black text-gray-600 mb-1.5 block">👤 اسم ولي الأمر <span className="font-normal opacity-60">(اختياري)</span></label>
              <input type="text" value={form.parentName} onChange={e => setForm(p=>({...p,parentName:e.target.value}))}
                placeholder="أدخل اسمك"
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm" />
            </div>

            <div>
              <label className="text-xs font-black text-gray-600 mb-1.5 block">📱 رقم التواصل <span className="font-normal opacity-60">(اختياري)</span></label>
              <input type="tel" inputMode="numeric" value={form.phone} onChange={e => setForm(p=>({...p,phone:e.target.value}))}
                placeholder="05XXXXXXXX"
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm" />
            </div>

            <div>
              <label className="text-xs font-black text-gray-600 mb-1.5 block">📋 نوع الرسالة</label>
              <select value={form.type} onChange={e => setForm(p=>({...p,type:e.target.value}))}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm font-bold bg-white">
                {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-black text-gray-600 mb-1.5 block">✍️ الرسالة <span className="text-red-500">*</span></label>
              <div className="border-2 border-gray-200 rounded-2xl overflow-hidden focus-within:border-teal-400 transition-colors">
                <RichEditor value={form.message} onChange={v => setForm(p=>({...p,message:v}))} />
              </div>
            </div>

            {submitError && <div className="bg-red-50 text-red-600 text-sm font-bold p-3 rounded-xl text-center">{submitError}</div>}

            <button onClick={handleSubmit} disabled={submitting}
              className="w-full py-4 rounded-2xl font-black text-white text-base shadow-lg"
              style={{background: submitting ? "#9ca3af" : "linear-gradient(135deg,#0d9488,#059669)"}}>
              {submitting ? "⏳ جاري الإرسال..." : "إرسال الرسالة 📤"}
            </button>
            <button onClick={() => setStep("choice")} className="w-full py-2.5 rounded-xl text-gray-500 font-bold text-sm bg-gray-100">← رجوع</button>
          </div>
        )}
      </div>
    </div>
  );
}


function mkQuestion() {
  return { id: Date.now() + Math.random() * 999 | 0, text: "" };
}

function SurveyBuilder({ survey, onSave, onCancel }) {
  const [s, setS] = useState({ ...survey, questions: survey.questions.map(q=>({...q})) });
  const colors = ["#1e3a5f","#065f46","#5b21b6","#991b1b","#92400e","#1d4ed8","#134e4a","#4c0519"];

  const addQ = () => setS(p => ({ ...p, questions: [...p.questions, mkQuestion()] }));
  const delQ = (id) => setS(p => ({ ...p, questions: p.questions.filter(q=>q.id!==id) }));
  const updQ = (id, text) => setS(p => ({ ...p, questions: p.questions.map(q=>q.id===id?{...q,text}:q) }));
  const moveQ = (idx, dir) => {
    const qs = [...s.questions];
    const to = idx + dir;
    if (to < 0 || to >= qs.length) return;
    [qs[idx], qs[to]] = [qs[to], qs[idx]];
    setS(p => ({ ...p, questions: qs }));
  };

  return (
    <div dir="rtl" style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif", background:"#f8fafc", minHeight:"100vh", padding:"16px" }}>
      {/* رأس */}
      <div style={{ background:`linear-gradient(135deg, ${s.color} 0%, ${s.color}cc 100%)`, borderRadius:16, padding:"16px 20px", marginBottom:16, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div>
          <div style={{ color:"#fff", fontWeight:900, fontSize:16 }}>📋 {s.id === survey.id && s.title ? "تعديل الاستبيان" : "استبيان جديد"}</div>
          <div style={{ color:"rgba(255,255,255,.7)", fontSize:11, marginTop:2 }}>{SP.name}</div>
        </div>
        <button onClick={onCancel} style={{ background:"rgba(255,255,255,.15)", border:"none", borderRadius:8, color:"#fff", fontWeight:800, fontSize:12, padding:"6px 14px", cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>✕ إلغاء</button>
      </div>

      <div style={{ background:"#fff", borderRadius:14, padding:16, marginBottom:12, boxShadow:"0 2px 8px rgba(0,0,0,.06)" }}>
        {/* عنوان الاستبيان */}
        <label style={{ fontSize:12, fontWeight:700, color:"#475569", display:"block", marginBottom:5 }}>📌 عنوان الاستبيان *</label>
        <input value={s.title} onChange={e=>setS(p=>({...p,title:e.target.value}))}
          placeholder="مثال: استبانة قياس رضا المعلمين"
          style={{ width:"100%", padding:"10px 14px", borderRadius:10, border:"2px solid #e2e8f0", fontFamily:"'Cairo',sans-serif", fontSize:14, outline:"none", boxSizing:"border-box", marginBottom:12 }} />

        {/* التاريخ */}
        <label style={{ fontSize:12, fontWeight:700, color:"#475569", display:"block", marginBottom:5 }}>📅 التاريخ الهجري</label>
        <input value={s.dateH} onChange={e=>setS(p=>({...p,dateH:e.target.value}))}
          placeholder="مثال: 15 / 10 / 1448"
          style={{ width:"100%", padding:"10px 14px", borderRadius:10, border:"2px solid #e2e8f0", fontFamily:"'Cairo',sans-serif", fontSize:14, outline:"none", boxSizing:"border-box", marginBottom:12 }} />

        {/* الفئة المستهدفة */}
        <label style={{ fontSize:12, fontWeight:700, color:"#475569", display:"block", marginBottom:8 }}>👥 الفئة المستهدفة</label>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:12 }}>
          {SURVEY_TARGETS.map(t => (
            <label key={t} style={{ display:"flex", alignItems:"center", gap:6, cursor:"pointer", fontSize:13, fontWeight:700 }}>
              <input type="checkbox" checked={s.targets.includes(t)}
                onChange={e => setS(p => ({ ...p, targets: e.target.checked ? [...p.targets,t] : p.targets.filter(x=>x!==t) }))}
                style={{ width:16, height:16, cursor:"pointer" }} />
              {t}
            </label>
          ))}
        </div>

        {/* اللون */}
        <label style={{ fontSize:12, fontWeight:700, color:"#475569", display:"block", marginBottom:6 }}>🎨 لون الاستبيان</label>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {colors.map(c => (
            <button key={c} onClick={()=>setS(p=>({...p,color:c}))}
              style={{ width:30, height:30, borderRadius:"50%", background:c, border: s.color===c?"3px solid #1e293b":"2px solid #e2e8f0", cursor:"pointer" }} />
          ))}
        </div>
      </div>

      {/* الأسئلة */}
      <div style={{ background:"#fff", borderRadius:14, padding:16, marginBottom:12, boxShadow:"0 2px 8px rgba(0,0,0,.06)" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
          <span style={{ fontWeight:900, fontSize:14, color:"#1e293b" }}>❓ الأسئلة ({s.questions.length})</span>
          <button onClick={addQ}
            style={{ background:s.color, color:"#fff", border:"none", borderRadius:10, padding:"7px 14px", fontSize:12, fontWeight:800, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
            ➕ إضافة سؤال
          </button>
        </div>
        {s.questions.length === 0 && (
          <div style={{ textAlign:"center", padding:"24px 0", color:"#94a3b8", fontSize:13 }}>لا توجد أسئلة بعد — اضغط «إضافة سؤال»</div>
        )}
        {s.questions.map((q, idx) => (
          <div key={q.id} style={{ background:"#f8fafc", borderRadius:10, padding:"12px", marginBottom:8, border:"1.5px solid #e2e8f0" }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
              <span style={{ background:s.color, color:"#fff", borderRadius:"50%", width:22, height:22, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:900, flexShrink:0 }}>{idx+1}</span>
              <input value={q.text} onChange={e=>updQ(q.id, e.target.value)}
                placeholder={`نص السؤال ${idx+1}...`}
                style={{ flex:1, padding:"7px 10px", borderRadius:8, border:"1.5px solid #e2e8f0", fontFamily:"'Cairo',sans-serif", fontSize:13, outline:"none" }} />
              <button onClick={()=>moveQ(idx,-1)} disabled={idx===0} style={{ background:"none", border:"none", fontSize:14, cursor:idx===0?"default":"pointer", opacity:idx===0?.3:1 }}>▲</button>
              <button onClick={()=>moveQ(idx,1)} disabled={idx===s.questions.length-1} style={{ background:"none", border:"none", fontSize:14, cursor:idx===s.questions.length-1?"default":"pointer", opacity:idx===s.questions.length-1?.3:1 }}>▼</button>
              <button onClick={()=>delQ(q.id)} style={{ background:"#fee2e2", border:"none", borderRadius:6, color:"#dc2626", fontSize:12, padding:"3px 8px", cursor:"pointer" }}>🗑️</button>
            </div>
            <div style={{ fontSize:11, color:"#94a3b8", paddingRight:30 }}>مقياس: أوافق بشدة • أوافق • محايد • غير موافق • غير موافق بشدة</div>
          </div>
        ))}
      </div>

      <button onClick={()=>{ if(!s.title.trim()){alert("أدخل عنوان الاستبيان أولاً");return;} if(s.questions.length===0){alert("أضف سؤالاً واحداً على الأقل");return;} onSave(s); }}
        style={{ width:"100%", padding:"13px", borderRadius:12, border:"none", background:s.color, color:"#fff", fontWeight:900, fontSize:15, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
        💾 حفظ الاستبيان
      </button>
    </div>
  );
}


const LIKERT_OPTIONS = ["أوافق بشدة","أوافق","محايد","غير موافق","غير موافق بشدة"];

const LIKERT_COLORS  = ["#16a34a","#4ade80","#f59e0b","#f97316","#dc2626"];

const LIKERT_ICONS   = ["✅✅","✅","➖","❌","❌❌"];

function SurveyRespond({ survey, onClose }) {
  const [answers, setAnswers] = useState({});
  const [participantName, setParticipantName] = useState("");
  const [participantPhone, setParticipantPhone] = useState("");

  const handlePrint = () => {
    const html = `<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>${survey.title}</title>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap');
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Cairo',sans-serif;direction:rtl;background:#fff;color:#1e293b;padding:0}
      .page{max-width:700px;margin:0 auto;padding:20px;border:3px solid ${survey.color};border-radius:12px;min-height:297mm}
      .header{text-align:center;padding:20px 0 16px;border-bottom:3px solid ${survey.color};margin-bottom:20px}
      .school-name{font-size:22px;font-weight:900;color:${survey.color};margin-bottom:4px}
      .survey-title{font-size:18px;font-weight:900;color:#1e293b;margin:10px 0 4px}
      .quote{font-size:12px;color:#64748b;font-style:italic;margin-bottom:12px;line-height:1.8}
      .meta-row{display:flex;justify-content:center;gap:20px;flex-wrap:wrap;margin-bottom:8px}
      .meta-item{font-size:12px;color:#475569}
      .target-row{display:flex;justify-content:center;gap:20px;margin:10px 0}
      .target-item{display:flex;align-items:center;gap:6px;font-size:12px}
      .checkbox-sq{width:14px;height:14px;border:1.5px solid #475569;display:inline-block;border-radius:2px}
      .checked-sq{background:${survey.color};border-color:${survey.color}}
      .participant{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:12px}
      .q-block{margin-bottom:18px;page-break-inside:avoid}
      .q-num{display:inline-block;background:${survey.color};color:#fff;border-radius:50%;width:22px;height:22px;text-align:center;line-height:22px;font-size:11px;font-weight:900;margin-left:6px}
      .q-text{font-size:13px;font-weight:700;margin-bottom:8px;display:flex;align-items:center}
      .likert-table{width:100%;border-collapse:collapse;font-size:11.5px}
      .likert-table th,.likert-table td{border:1px solid #e2e8f0;padding:6px 8px;text-align:center}
      .likert-table th{background:#f0f4f8;font-weight:800;color:#1e293b}
      .likert-table td:first-child{text-align:right;font-weight:700;color:#374151;padding-right:10px}
      .circle{width:14px;height:14px;border:1.5px solid #94a3b8;border-radius:50%;display:inline-block}
      .secret{text-align:center;font-size:11px;color:#94a3b8;margin-top:20px;padding-top:12px;border-top:1px dashed #e2e8f0}
      .footer{text-align:center;font-size:10px;color:#94a3b8;margin-top:12px}
      @media print{@page{size:A4;margin:1.5cm}body{padding:0}.page{border:2px solid ${survey.color};padding:16px}}
    </style></head><body>
    <div class="page">
      <div class="header">
        <div class="school-name">🏫 ${SP.name}</div>
        <div class="survey-title">📋 ${survey.title}</div>
        <div class="quote">« رأيك يُسهم في تحسين بيئة التعلم وتجويد العمل المدرسي — شكراً لمشاركتك »</div>
        <div class="meta-row">
          <span class="meta-item">📅 التاريخ: ${survey.dateH} هـ</span>
        </div>
        <div class="target-row">
          ${SURVEY_TARGETS.map(t=>`<div class="target-item"><div class="checkbox-sq ${survey.targets.includes(t)?"checked-sq":""}"></div><span>${t}</span></div>`).join("")}
        </div>
      </div>
      <div class="participant">
        <div style="font-weight:700;margin-bottom:6px">معلومات المشارك <span style="font-weight:400;color:#94a3b8">(اختياري — سرية تامة)</span></div>
        <div style="display:flex;gap:20px;flex-wrap:wrap">
          <span>الاسم: _______________________</span>
          <span>رقم الجوال: ___________________</span>
        </div>
      </div>
      ${survey.questions.map((q,i)=>`
        <div class="q-block">
          <div class="q-text"><span class="q-num">${i+1}</span>${q.text}</div>
          <table class="likert-table">
            <tr>
              <th>العبارة</th>
              ${LIKERT_OPTIONS.map(o=>`<th>${o}</th>`).join("")}
            </tr>
            <tr>
              <td>${q.text}</td>
              ${LIKERT_OPTIONS.map(()=>`<td><div class="circle"></div></td>`).join("")}
            </tr>
          </table>
        </div>`).join("")}
      <div class="secret">🔒 هذه الاستبانة سرية ولا يطلع عليها إلا المعنيون في إدارة المدرسة</div>
      <div class="footer">${SP.name} — إدارة تعليم ${SP.city} — ${new Date().getFullYear()} م</div>
    </div>
    <script>window.onload=()=>window.print()</script>
    </body></html>`;
    printWindow(html);
  };

  return (
    <div dir="rtl" style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif", background:"#f8fafc", minHeight:"100vh" }}>
      {/* رأس الاستبيان */}
      <div style={{ background:`linear-gradient(135deg,${survey.color},${survey.color}bb)`, padding:"20px 16px", textAlign:"center" }}>
        <div style={{ fontSize:13, color:"rgba(255,255,255,.8)", marginBottom:4 }}>🏫 {SP.name}</div>
        <div style={{ fontSize:20, fontWeight:900, color:"#fff", marginBottom:6 }}>{survey.title}</div>
        <div style={{ fontSize:11.5, color:"rgba(255,255,255,.75)", lineHeight:1.7 }}>
          « رأيك يُسهم في تحسين بيئة التعلم وتجويد العمل المدرسي »
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:16, marginTop:10, flexWrap:"wrap" }}>
          {SURVEY_TARGETS.map(t=>(
            <label key={t} style={{ display:"flex", alignItems:"center", gap:5, color:"#fff", fontSize:12, cursor:"pointer" }}>
              <div style={{ width:14, height:14, border:"2px solid rgba(255,255,255,.8)", borderRadius:3, background:survey.targets.includes(t)?"rgba(255,255,255,.9)":"transparent", flexShrink:0 }}></div>
              {t}
            </label>
          ))}
        </div>
        <div style={{ color:"rgba(255,255,255,.75)", fontSize:11.5, marginTop:8 }}>📅 {survey.dateH} هـ</div>
      </div>

      <div style={{ maxWidth:640, margin:"0 auto", padding:"14px 12px 60px" }}>

        {/* معلومات المشارك */}
        <div style={{ background:"#fff", borderRadius:12, padding:14, marginBottom:14, boxShadow:"0 2px 8px rgba(0,0,0,.06)" }}>
          <div style={{ fontWeight:800, fontSize:13, color:"#1e293b", marginBottom:10 }}>
            👤 معلومات المشارك <span style={{ fontWeight:400, color:"#94a3b8", fontSize:11 }}>(اختياري)</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <div>
              <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>الاسم</label>
              <input value={participantName} onChange={e=>setParticipantName(e.target.value)}
                placeholder="اكتب اسمك..."
                style={{ width:"100%", padding:"8px 10px", borderRadius:8, border:"1.5px solid #e2e8f0", fontFamily:"'Cairo',sans-serif", fontSize:13, outline:"none", boxSizing:"border-box" }} />
            </div>
            <div>
              <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>رقم الجوال</label>
              <input value={participantPhone} onChange={e=>setParticipantPhone(e.target.value)}
                placeholder="05xxxxxxxx"
                style={{ width:"100%", padding:"8px 10px", borderRadius:8, border:"1.5px solid #e2e8f0", fontFamily:"'Cairo',sans-serif", fontSize:13, outline:"none", boxSizing:"border-box", direction:"ltr", textAlign:"right" }} />
            </div>
          </div>
          <div style={{ marginTop:10, background:"#f8fafc", borderRadius:8, padding:"7px 12px", fontSize:11, color:"#94a3b8", display:"flex", alignItems:"center", gap:6 }}>
            🔒 هذه الاستبانة سرية ولا يطلع عليها إلا المعنيون في إدارة المدرسة
          </div>
        </div>

        {/* الأسئلة */}
        {survey.questions.map((q, idx) => (
          <div key={q.id} style={{ background:"#fff", borderRadius:12, padding:14, marginBottom:12, boxShadow:"0 2px 8px rgba(0,0,0,.06)" }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:8, marginBottom:12 }}>
              <div style={{ background:survey.color, color:"#fff", borderRadius:"50%", width:24, height:24, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:900, flexShrink:0 }}>{idx+1}</div>
              <div style={{ fontSize:14, fontWeight:800, color:"#1e293b", lineHeight:1.6 }}>{q.text}</div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:4 }}>
              {LIKERT_OPTIONS.map((opt, oi) => {
                const selected = answers[q.id] === opt;
                return (
                  <button key={opt} onClick={()=>setAnswers(p=>({...p,[q.id]:opt}))}
                    style={{ padding:"8px 4px", borderRadius:8, border:`2px solid ${selected ? LIKERT_COLORS[oi] : "#e2e8f0"}`, background:selected ? LIKERT_COLORS[oi]+"22" : "#f8fafc", cursor:"pointer", fontFamily:"'Cairo',sans-serif", display:"flex", flexDirection:"column", alignItems:"center", gap:3, transition:"all .15s" }}>
                    <div style={{ fontSize:14 }}>{LIKERT_ICONS[oi]}</div>
                    <div style={{ fontSize:9.5, fontWeight:800, color:selected ? LIKERT_COLORS[oi] : "#64748b", textAlign:"center", lineHeight:1.3 }}>{opt}</div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* أزرار */}
        <div style={{ display:"flex", gap:10, marginTop:4 }}>
          <button onClick={handlePrint}
            style={{ flex:1, padding:"12px", borderRadius:12, border:"none", background:"#7c3aed", color:"#fff", fontWeight:900, fontSize:14, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
            🖨️ طباعة الاستبيان
          </button>
          <button onClick={onClose}
            style={{ padding:"12px 20px", borderRadius:12, border:"1.5px solid #e2e8f0", background:"#fff", color:"#64748b", fontWeight:700, fontSize:13, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
            ← رجوع
          </button>
        </div>
      </div>
    </div>
  );
}


export { PerfectStu, StudentDailyPage, StudentDrawWheel, StudentEvalCard, StudentExcusePortal, StudentLevelsPage, StudentLoginsPage, StudentNotesPage, StudentPerformancePage, StudentRafflePortal, StudentsPage, SuggestionsAdminPage, SuggestionsPortal, SurveyBuilder, SurveyRespond };
