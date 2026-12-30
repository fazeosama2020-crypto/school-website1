// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { ASM_CFG, ASM_NODE, ASM_ST, BK2_LBL, CR_NODE, CR_SIG, CV_ALERT_CSS, CV_CSS, CV_EVAL, CV_MSG, CV_MT, CV_PLAN, CV_SIG, CV_VN, CvImgs, CvQuick, CvThread, DB, DU_AT, EXR_CSS, FIREBASE_URL, HD_T, HFX_CFG, HFX_NODE, HFX_SCHOOL, HfxSigPad, IN_CSS, LIC_NODE, MA_CSS, MA_LV, MDR_KEY, MDR_NODE, MOE_LOGO, OB_CSS, OB_FORM, OB_GC, PNX_EV, PT_CSS, PX_NODE, SCHOOL_LOGO, SDX_DEF_CFG, SDX_NODE, SP, ST2, STT_CSS, STT_WK, TP_CSS, TP_NODE, TP_PG, TP_THEMES, TREP, TR_NODE, TTR_K, TT_ABS, TT_ACK, TT_CFG, TT_LOG, TT_LVC, TT_NODE, TT_OLD, TT_ORD, TT_PDF, TT_SO, TT_ST, TT_SUBC, TpPlanView, TrepView, UAL_COL, UAL_NODE, UalDefyAdmin, UalShow, WP_COV, WP_CSS, WP_NODE, WP_ORD, WP_PG, WP_THEMES, WpWeekPage, asmHij, asmK, cvAt, cvChime, cvCls, cvDayMap, cvDays, cvHij, cvLoad, cvMatch, cvMineT, cvMt, cvNorm, cvPatch, cvStatus, cvTeacherHtml, cvTeachers, cvTm, cvTotal, cx, dbFirebasePut, fbPatch, fbRange, hdK, hdRemDay, inPeriod, licCompressImage, maAr, maArr, maClassName, maDate, maDay, maGet, maHijri, maKey, maOff, maPut, maWorkDay, mdrVec, mlDur, mlFmtT, mlToMin, nqPdfLib, obEvOn, obFormOf, obIsS3, obIt, obItemsOf, obLvPill, obNo, obOverall, obPrintTeacher, obProg, pnxCompute, pnxLoad, printWindow, ptEsc, ptObj, ptVals, ptWhen, pushSend, pxOpen, pxRes, rrRange, sdx12, sdxClean, sdxCompute, sdxDate, sdxDayName, sdxDur, sdxGreg, sdxHij, sdxKey, sdxShort, spxRange, sttFindMe, sttPlan, sttWkLoad, tchScores, tpLink, tpPdfToImages, tpShare, tpTheme, tpWhen, trArrLike, trAuto, trHij, trHtml, trLv, trNorm, trOpen, trWho, ttAbsAt, ttAbsRng, ttAutoNote, ttBreak, ttClean, ttDayIdx, ttDetail, ttFixCfg, ttFixTimes, ttFresh, ttK, ttKindOf, ttLoadRows, ttNeedAck, ttPrintTeachers, ttRk, ttShort, ttSoTxt, ttStOf, ttStats, ttTKey, ttTimesOn, ualDay, ualLocal, ualNext, useCvFlush, wpDates, wpDrive, wpMode, wpPdfToImages, wpSort, wpTheme , PlanViews, planHit} from "../App.jsx";

const TRP_SRC = { asm: { l: "الطابور الصباحي", c: "#0e7490" }, cls: { l: "متابعة الحصص", c: "#7c3aed" }, fp: { l: "الحضور والانصراف", c: "#1e3a8a" }, abs: { l: "غياب جدول الحصص", c: "#b91c1c" } };

const TRP_MON = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

const trpCat = v => v === null ? { l: "لا تتوفر بيانات", c: "#64748b", bg: "#f1f5f9" } : v >= 95 ? { l: "متميز", c: "#15803d", bg: "#dcfce7" } : v >= 90 ? { l: "متقدم", c: "#0e7490", bg: "#cffafe" } : v >= 80 ? { l: "جيد", c: "#a16207", bg: "#fef9c3" } : v >= 70 ? { l: "يحتاج متابعة", c: "#c2410c", bg: "#ffedd5" } : { l: "يحتاج خطة تحسين", c: "#b91c1c", bg: "#fee2e2" };

async function trpLoad(f, t) {
  const [D, A, AB, SD, SP0, SS, SC, AC] = await Promise.all([pnxLoad(f, t, { noRos: true, ack: false }), fbRange(ASM_NODE, f, t), fbRange(TT_ABS, f, t), maGet(`${SDX_NODE}/days`), maGet(`${SDX_NODE}/perm`), maGet(`${SDX_NODE}/staff`), maGet(`${SDX_NODE}/cfg`), maGet(ASM_CFG)]);
  let P = null; try { P = pnxCompute(D); } catch (e) { P = { tch: [] }; }
  let S = null; try { const days = ptObj(SD); if (Object.keys(days).length) S = sdxCompute({ days, perm: ptObj(SP0), staff: ptObj(SS), cfg: { ...SDX_DEF_CFG, ...ptObj(SC) }, from: f, to: t, role: "all" }); } catch (e) { S = null; }
  return { f, t, T: D.T, P, A: ptObj(A), AB: ptObj(AB), S, AC: ptObj(AC) };
}

// مطابقة الأسماء بين الجدول المدرسي وكشف الطابور والبصمة (قد يُكتب الاسم ثلاثياً في مكان ورباعياً في آخر)
const trpTok = n => cvNorm(String(n || "").replace(/\(.*?\)/g, "")).replace(/عبد\s+/g, "عبد").split(" ").filter(w => w && w !== "بن" && w !== "ابن").map(w => w.replace(/^ال(?=..)/, ""));
const trpSim = (a, b) => { const A = trpTok(a), B = trpTok(b); if (!A.length || !B.length) return 0; const J = x => x.join("").replace(/ال/g, ""); if (J(A) === J(B)) return 3; if (A[0] !== B[0]) return 0; const sb = new Set(B); const sh = A.filter(w => sb.has(w)).length; const mn = Math.min(A.length, B.length); return sh >= 2 || (mn === 1 && sh === 1) ? sh / Math.max(A.length, B.length) + (sh === mn ? 1 : 0) : 0; };
const trpMatch = (names, cands) => { const out = {}; const used = new Set(); const P = []; names.forEach((n, i) => cands.forEach((c, j) => { const v = asmK(n) === asmK(c.n) ? 9 : trpSim(n, c.n); if (v > 0) P.push([v, i, j]); })); P.sort((a, b) => b[0] - a[0]).forEach(([v, i, j]) => { if (out[i] != null || used.has(j)) return; out[i] = cands[j]; used.add(j); }); return out; };
// عدد حصص المعلم الفعلية حسب الجدول في أيام الدوام ضمن الفترة (حتى اليوم)
const trpSched = (T, f, t) => { const per = {}; const today = maKey(new Date()); const end = t < today ? t : today; const cnt = {}; (T.D || []).forEach((_, di) => { const m = {}; Object.keys(T.C || {}).forEach(ck => maArr(T.C[ck][di]).forEach(c => { if (c && c[1] >= 0) m[c[1]] = (m[c[1]] || 0) + 1; })); per[di] = m; });
  for (let d = sdxDate(f); sdxKey(d) <= end; d.setDate(d.getDate() + 1)) { const k = sdxKey(d); if (maOff(k)) continue; const di = ttDayIdx(T, d); if (di < 0) continue; Object.entries(per[di] || {}).forEach(([ti, n]) => { cnt[ti] = (cnt[ti] || 0) + n; }); } return cnt; };
function trpBuild(X) {
  const T = X.T || { T: [] }; const names = maArr(T.T).map(n => ttClean(n));
  const fpL = ((X.S && X.S.list) || []).map(s => ({ ...s, n0: s.n, n: sdxClean(String(s.n).replace(/\s*\(\d{4}\)$/, "")) }));
  const fpM = trpMatch(names, fpL);
  const asmL = Object.values(ptObj(X.AC && X.AC.T)).filter(x => x && x.k && x.n); const seenK = new Set(asmL.map(x => x.k)); Object.values(X.A).forEach(day => Object.entries(ptObj(day)).forEach(([kk, r]) => { if (kk[0] !== "_" && r && r.n && !seenK.has(kk)) { seenK.add(kk); asmL.push({ k: kk, n: r.n }); } }));
  const asmM = trpMatch(names, asmL); const SCH = trpSched(T, X.f, X.t);
  const clBy = {}; ((X.P && X.P.tch) || []).forEach(t => { clBy[t.key || ttTKey(T, t.ti)] = t; });
  const out = names.map((n0, ti) => {
    const n = ttClean(n0); if (!n) return null; const k = asmK(n); const ev = []; const ak = asmM[ti] ? asmM[ti].k : k;
    const asm = { n: 0, c: {} }; Object.keys(X.A).sort().forEach(dk => { if (maOff(dk)) return; const r = ptObj(X.A[dk])[ak]; if (!r || !r.st || !ASM_ST[r.st]) return; asm.n++; asm.c[r.st] = (asm.c[r.st] || 0) + 1; if (r.st !== "p") { const s = ASM_ST[r.st]; ev.push({ dk, src: "asm", ic: s.ic, c: s.c, k: r.st, t: s.l + (r.t ? ` — الساعة ${r.t}` : "") + (r.out ? ` • خرج ${r.out}` : "") + (r.ret ? ` • عاد ${r.ret}` : ""), note: r.note || "" }); } });
    asm.pct = asm.n ? Math.round(100 * ((asm.c.p || 0) + (asm.c.lx || 0) + (asm.c.x || 0)) / asm.n) : null; // الحضور + التأخر لظرف + الاستئذان لا تُحتسب مخالفة
    const cl = clBy[k] || clBy[ttTKey(T, ti)] || null; if (cl) cl.ev.forEach(e => { const x = PNX_EV[e.k] || PNX_EV.note; ev.push({ dk: e.dk, src: "cls", ic: x.ic, c: x.c, k: e.k, t: `${x.l}${e.p !== undefined && e.p !== "" ? ` — الحصة ${TT_ORD[+e.p] || maAr(+e.p + 1)}` : ""}${e.subj ? ` • ${e.subj}` : ""}${e.ck ? ` • ${(() => { try { return maClassName(e.ck); } catch { return e.ck; } })()}` : ""}`, note: e.txt || "", by: e.by || "" }); });
    const issues = cl ? cl.ev.filter(e => ["late", "early", "absent", "neg", "so"].includes(e.k)).length : 0; const sched = SCH[ti] || 0;
    const clsPct = sched ? Math.max(0, Math.round(100 * (1 - issues / sched))) : (cl && (cl.ok + issues) ? Math.round(100 * cl.ok / (cl.ok + issues)) : null);
    const fp = fpM[ti] || null; if (fp) fp.recs.forEach(r => { if (r.exc) ev.push({ dk: r.dk, src: "fp", ic: "📋", c: "#6b5b95", k: "exc", t: "غياب بعذر / إجازة", note: (r.p && r.p.note) || (r.r && r.r.st) || "" }); else if (r.abs) ev.push({ dk: r.dk, src: "fp", ic: "🚫", c: "#b91c1c", k: "fabs", t: "غياب عن الدوام (بصمة)", note: "" }); else { if (r.late > 0) ev.push({ dk: r.dk, src: "fp", ic: "⏰", c: "#c2410c", k: "flate", t: `تأخر صباحي ${sdxDur(r.late)} — الدخول ${sdx12(r.a)}`, note: "" }); if (r.early > 0) ev.push({ dk: r.dk, src: "fp", ic: "🚪", c: "#7c3aed", k: "fearly", t: `خروج مبكر ${sdxDur(r.early)} — الخروج ${sdx12(r.d)}`, note: "" }); if (r.miss) ev.push({ dk: r.dk, src: "fp", ic: "❔", c: "#64748b", k: "fmiss", t: "لم تُسجّل بصمة انصراف", note: "" }); } });
    let absN = 0; Object.keys(X.AB).forEach(dk => Object.values(ptObj(X.AB[dk])).forEach(r => { if (r && +r.ti === ti) { absN++; ev.push({ dk, src: "abs", ic: "🗓️", c: "#b91c1c", k: "tabs", t: r.fromP != null ? `غياب جزئي من الحصة ${TT_ORD[+r.fromP] || maAr(+r.fromP + 1)}${r.ret ? ` • عاد ${r.ret}` : ""}` : "غياب — أُدرج في جدول الاحتياط", note: r.src === "asm" ? "من الطابور" : r.src === "hd" ? "من نظام حضوري" : "" }); } }));
    ev.sort((a, b) => String(b.dk).localeCompare(String(a.dk)));
    const parts = [asm.pct, clsPct, fp ? fp.pct : null].filter(v => v !== null && v !== undefined);
    const score = parts.length ? Math.round(10 * parts.reduce((a, b) => a + b, 0) / parts.length) / 10 : null;
    const pos = ev.filter(e => e.k === "pos").length; const neg = ev.filter(e => !["pos", "exc"].includes(e.k)).length;
    const late = (asm.c.l || 0) + (asm.c.lx || 0) + (fp ? fp.lateDays || 0 : 0) + (cl ? cl.late : 0);
    const absD = new Set([...ev.filter(e => e.k === "g" || e.k === "fabs" || e.k === "tabs").map(e => e.dk)]).size;
    return { ti, n, k, asm, cl, clsPct, fp, absN, absD, late, sched, issues, ev, score, pos, neg, cat: trpCat(score) };
  }).filter(Boolean).filter((v, i, a) => a.findIndex(x => x.k === v.k) === i);
  const ranked = out.filter(x => x.score !== null).sort((a, b) => b.score - a.score || a.neg - b.neg); ranked.forEach((x, i) => { x.rank = i + 1; });
  const avg = ranked.length ? Math.round(10 * ranked.reduce((a, x) => a + x.score, 0) / ranked.length) / 10 : null;
  return { list: out.sort((a, b) => (a.rank || 999) - (b.rank || 999) || a.n.localeCompare(b.n, "ar")), ranked: ranked.length, avg };
}

const trpMonth = dk => { const [y, m] = String(dk).split("-"); return `${y}-${m}`; };

function trpBarsSVG(R, X) {
  const wkly = X && (sdxDate(X.t) - sdxDate(X.f)) / 864e5 <= 70; const bk = dk => { if (!wkly) return trpMonth(dk); const d = sdxDate(dk); d.setDate(d.getDate() - d.getDay()); return "w" + sdxKey(d); };
  const ms = {}; R.ev.forEach(e => { if (e.k === "pos" || e.k === "exc") return; const m = bk(e.dk); ms[m] = ms[m] || { asm: 0, cls: 0, fp: 0, abs: 0 }; ms[m][e.src]++; });
  const ks = Object.keys(ms).sort().slice(wkly ? -10 : -8); if (!ks.length) return `<div style="text-align:center;color:#15803d;font-weight:900;padding:30px 0">🌟 لا توجد ملاحظات مسجّلة في الفترة</div>`;
  const W = 620, H = 230, L = 34, B = 34, top = 14, mx = Math.max(1, ...ks.map(m => Object.values(ms[m]).reduce((a, b) => a + b, 0))); const st = Math.ceil(mx / 4) || 1; const ymax = st * 4;
  const bw = Math.min(54, (W - L - 20) / ks.length * .55), gap = (W - L - 20) / ks.length; let g = "";
  for (let i = 0; i <= 4; i++) { const y = top + (H - top - B) * (1 - i / 4); g += `<line x1="${L}" x2="${W - 8}" y1="${y}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="${i ? "3 3" : ""}"/><text x="${L - 6}" y="${y + 4}" font-size="10" fill="#64748b" text-anchor="end">${st * i}</text>`; }
  ks.forEach((m, i) => { const x = L + 10 + gap * i + (gap - bw) / 2; let y0 = H - B; let tot = 0; ["fp", "asm", "cls", "abs"].forEach(s => { const v = ms[m][s]; if (!v) return; tot += v; const h = (H - top - B) * v / ymax; y0 -= h; g += `<rect x="${x}" y="${y0}" width="${bw}" height="${Math.max(h - 1.5, 1)}" rx="3" fill="${TRP_SRC[s].c}"><title>${TRP_SRC[s].l}: ${v}</title></rect>`; }); const [l1, l2] = m[0] === "w" ? ["أسبوع", sdxShort(m.slice(1))] : (([yy, mm]) => [TRP_MON[+mm - 1], yy])(m.split("-")); g += `<text x="${x + bw / 2}" y="${y0 - 5}" font-size="11" font-weight="900" fill="#0f172a" text-anchor="middle">${tot}</text><text x="${x + bw / 2}" y="${H - B + 15}" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">${l1}</text><text x="${x + bw / 2}" y="${H - B + 27}" font-size="9" fill="#94a3b8" text-anchor="middle">${l2}</text>`; });
  const lg = ["fp", "asm", "cls", "abs"].map((s, i) => `<g transform="translate(${W - 8 - i * 130},${H + 16})"><rect x="-12" y="-9" width="10" height="10" rx="2" fill="${TRP_SRC[s].c}"/><text x="-16" y="0" font-size="10" fill="#334155" text-anchor="end">${TRP_SRC[s].l}</text></g>`).join("");
  return `<svg viewBox="0 0 ${W} ${H + 24}" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">${g}${lg}</svg>`;
}

function trpDonutSVG(R) {
  const c = R.asm.c; const ks = Object.keys(ASM_ST).filter(k => c[k]); const tot = R.asm.n; if (!tot) return `<div style="text-align:center;color:#64748b;font-weight:800;padding:30px 0">لا توجد سجلات للطابور في الفترة</div>`;
  let a0 = -Math.PI / 2, g = ""; const cx = 80, cy = 80, r = 62, rw = 20;
  ks.forEach(k => { const f = c[k] / tot; const a1 = a0 + f * Math.PI * 2; const big = a1 - a0 > Math.PI ? 1 : 0; const p = f >= .999 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${ASM_ST[k].c}" stroke-width="${rw}"/>` : `<path d="M${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 ${big} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}" fill="none" stroke="${ASM_ST[k].c}" stroke-width="${rw}"/>`; g += p; a0 = a1; });
  const y0 = 85 - ks.length * 11; const lg = ks.map((k, i) => `<g transform="translate(0,${y0 + i * 22})"><rect x="322" y="-10" width="12" height="12" rx="3" fill="${ASM_ST[k].c}"/><text x="316" y="0" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="end">${ASM_ST[k].l}</text><text x="170" y="0" font-size="11.5" font-weight="900" fill="${ASM_ST[k].c}" text-anchor="start" direction="ltr">${c[k]} • ${Math.round(100 * c[k] / tot)}%</text></g>`).join("");
  return `<svg viewBox="0 0 340 170" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">${g}<text x="${cx}" y="${cy - 2}" font-size="24" font-weight="900" fill="#0f2557" text-anchor="middle">${R.asm.pct ?? "—"}%</text><text x="${cx}" y="${cy + 16}" font-size="10" fill="#64748b" text-anchor="middle">انضباط الطابور</text>${lg}</svg>`;
}

function trpTrendSVG(R) {
  const tr = (R.fp && R.fp.trend) || []; if (tr.length < 2) return "";
  const W = 620, H = 150, L = 34, B = 26, top = 12; const mn = Math.max(0, Math.floor(Math.min(...tr.map(x => x.pct)) / 10) * 10 - 10); const sx = i => L + 10 + (W - L - 30) * i / (tr.length - 1), sy = v => top + (H - top - B) * (1 - (v - mn) / (100 - mn));
  let g = ""; [mn, (mn + 100) / 2, 100].forEach(v => { g += `<line x1="${L}" x2="${W - 8}" y1="${sy(v)}" y2="${sy(v)}" stroke="#e2e8f0" stroke-dasharray="3 3"/><text x="${L - 6}" y="${sy(v) + 4}" font-size="10" fill="#64748b" text-anchor="end">${Math.round(v)}%</text>`; });
  const pts = tr.map((x, i) => `${sx(i)},${sy(x.pct)}`).join(" ");
  g += `<polygon points="${sx(0)},${H - B} ${pts} ${sx(tr.length - 1)},${H - B}" fill="#c9a227" opacity=".14"/><polyline points="${pts}" fill="none" stroke="#c9a227" stroke-width="2.6" stroke-linejoin="round"/>`;
  tr.forEach((x, i) => { g += `<circle cx="${sx(i)}" cy="${sy(x.pct)}" r="4" fill="#fff" stroke="#0f2557" stroke-width="2"><title>${x.pct}%</title></circle>${tr.length <= 12 ? `<text x="${sx(i)}" y="${sy(x.pct) - 8}" font-size="9.5" font-weight="800" fill="#0f2557" text-anchor="middle">${x.pct}</text>` : ""}<text x="${sx(i)}" y="${H - B + 15}" font-size="9" fill="#64748b" text-anchor="middle">${sdxShort(x.w)}</text>`; });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">${g}</svg>`;
}

function trpGaugeSVG(v, c) {
  const p = v === null ? 0 : Math.max(0, Math.min(100, v)); const a = Math.PI * (1 - p / 100); const r = 70, cx = 90, cy = 88;
  return `<svg viewBox="0 0 180 104" width="100%"><path d="M20 88 A70 70 0 0 1 160 88" fill="none" stroke="#e2e8f0" stroke-width="16" stroke-linecap="round"/>${p ? `<path d="M20 88 A70 70 0 0 1 ${cx + r * Math.cos(a)} ${cy - r * Math.sin(a)}" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"/>` : ""}<text x="90" y="80" font-size="27" font-weight="900" fill="#0f2557" text-anchor="middle" font-family="Tajawal,Cairo,sans-serif">${v === null ? "—" : v + "%"}</text></svg>`;
}

const trpKpis = R => [
  { ic: "🏁", l: "انضباط الطابور", v: R.asm.pct === null ? "—" : R.asm.pct + "%", s: `${maAr(R.asm.n)} يوم رصد`, c: "#0e7490" },
  { ic: "⏰", l: "تأخر عن الطابور", v: maAr((R.asm.c.l || 0) + (R.asm.c.lx || 0)), s: `منها لظرف ${maAr(R.asm.c.lx || 0)}`, c: "#c2410c" },
  { ic: "📚", l: "الالتزام بالحصص", v: R.clsPct === null ? "—" : R.clsPct + "%", s: `${maAr(R.issues)} ملاحظة من ${maAr(R.sched)} حصة`, c: "#7c3aed" },
  { ic: "🖐️", l: "نسبة الانضباط (البصمة)", v: R.fp && R.fp.pct !== null ? R.fp.pct + "%" : "—", s: R.fp ? `تأخر ${sdxDur(R.fp.lateMins)} • غياب ${maAr(R.fp.abs)}` : "لا توجد بيانات", c: "#1e3a8a" },
  { ic: "🚫", l: "أيام الغياب", v: maAr(R.absD), s: R.fp && R.fp.exc ? `بعذر ${maAr(R.fp.exc)}` : "—", c: "#b91c1c" },
  { ic: "⭐", l: "إشادات", v: maAr(R.pos), s: "من متابعة الحصص", c: "#15803d" },
];

function trpAuto(R, avg) {
  const a = [], s = [];
  if (R.asm.pct !== null) (R.asm.pct >= 95 ? s : R.asm.pct < 85 ? a : []).push(R.asm.pct >= 95 ? `انضباط عالٍ في حضور الطابور الصباحي (${R.asm.pct}%).` : `انخفاض نسبة حضور الطابور الصباحي إلى ${R.asm.pct}% — يُوصى بالتنبيه على أهمية الحضور قبل وقت الحصر.`);
  const lt = (R.asm.c.l || 0); if (lt >= 3) a.push(`تكرار التأخر عن الطابور (${maAr(lt)} مرات) دون ظرف مسجّل.`);
  if (R.cl) { if (R.cl.late >= 2) a.push(`تأخر عن دخول الحصص ${maAr(R.cl.late)} مرات بمجموع ${maAr(R.cl.lateMin)} دقيقة.`); if (R.cl.early >= 1) a.push(`خروج قبل نهاية الحصة ${maAr(R.cl.early)} مرة.`); if (R.cl.absent >= 1) a.push(`عدم دخول الحصة ${maAr(R.cl.absent)} مرة.`); if (R.cl.cov >= 3) s.push(`تعاون في تغطية حصص الانتظار (${maAr(R.cl.cov)} حصة).`); if (!R.cl.issues && R.cl.ok) s.push("التزام تام بمواعيد الحصص خلال الفترة."); }
  if (R.fp) { if (R.fp.pct !== null && R.fp.pct >= 97) s.push(`نسبة انضباط مرتفعة في الحضور والانصراف (${R.fp.pct}%).`); if (R.fp.lateDays >= 3) a.push(`تأخر صباحي في ${maAr(R.fp.lateDays)} أيام (${sdxDur(R.fp.lateMins)}).`); if (R.fp.earlyDays >= 2) a.push(`خروج مبكر في ${maAr(R.fp.earlyDays)} أيام.`); if (R.fp.abs >= 2) a.push(`غياب ${maAr(R.fp.abs)} أيام بدون عذر مسجّل.`); if (R.fp.improved) s.push(`تحسّن ملحوظ عن الفترة السابقة (+${R.fp.delta}%).`); if (R.fp.declined) a.push(`تراجع عن الفترة السابقة (${R.fp.delta}%).`); }
  if (R.pos) s.push(`حصل على ${maAr(R.pos)} إشادة في متابعة الحصص.`);
  if (R.score !== null && avg !== null) (R.score >= avg ? s : a).push(`المؤشر العام ${R.score}% ${R.score >= avg ? "أعلى من" : "أقل من"} متوسط المدرسة (${avg}%).`);
  const rec = R.score === null ? "استكمال الرصد لتكوين صورة دقيقة." : R.score >= 95 ? "تقديم شكر وتقدير، وإبرازه نموذجاً للانضباط في مجتمع المدرسة." : R.score >= 85 ? "الاستمرار في المتابعة وتعزيز جوانب القوة، ومعالجة الملاحظات المحددة أعلاه بلقاء ودي." : R.score >= 75 ? "عقد لقاء فردي لمناقشة الملاحظات، والاتفاق على مؤشرات تحسين ومتابعتها أسبوعياً." : "إعداد خطة تحسين فردية مكتوبة بإطار زمني، مع توثيق التنبيهات وفق اللائحة ومتابعة أسبوعية.";
  return { a, s, rec };
}

function trpHTML(R, X, B, extra) {
  const e = ptEsc; const au = trpAuto(R, B.avg); const kp = trpKpis(R);
  const evs = R.ev.filter(x => x.k !== "exc" || true);
  const rows = evs.slice(0, 120).map((x, i) => `<tr><td>${i + 1}</td><td style="white-space:nowrap">${sdxDayName(x.dk)}<br><small>${sdxShort(x.dk)} • ${e(sdxHij(x.dk))}</small></td><td><span class="src" style="background:${TRP_SRC[x.src].c}">${TRP_SRC[x.src].l}</span></td><td style="color:${x.c};font-weight:800">${x.ic} ${e(x.t)}</td><td>${e(x.note || "")}</td></tr>`).join("");
  const today = maKey(new Date());
  return `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير المعلم — ${e(R.n)}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:10mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Cairo,sans-serif;color:#0f172a;margin:0;font-size:12px}
.hd{display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid #0f2557;padding-bottom:8px}.hd img{height:58px}.hd .c{text-align:center;font-weight:800;line-height:1.6}.hd .c b{font-size:15px;color:#0f2557}
.ttl{margin:10px 0;background:linear-gradient(135deg,#0f2557,#1e3a8a);color:#fff;border-radius:14px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid #c9a227}.ttl h1{margin:0;font-size:19px}.ttl .m{font-size:11px;opacity:.9;line-height:1.7}
.tag{display:inline-block;padding:3px 12px;border-radius:999px;font-weight:900;font-size:12px}
.kp{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:8px 0}.kp div{border:1px solid #e2e8f0;border-radius:10px;padding:7px 4px;text-align:center;border-top:3px solid}.kp b{display:block;font-size:17px}.kp small{color:#64748b;font-size:9.5px}.kp i{font-style:normal;font-size:10.5px;font-weight:800;display:block}
.g2{display:grid;grid-template-columns:1.6fr 1fr;gap:8px}.box{border:1px solid #e2e8f0;border-radius:12px;padding:8px 10px;margin:8px 0;break-inside:avoid}.box h3{margin:0 0 6px;font-size:13px;color:#0f2557;border-right:4px solid #c9a227;padding-right:8px}
table{width:100%;border-collapse:collapse;font-size:10.5px}th{background:#0f2557;color:#fff;padding:5px}td{border:1px solid #e2e8f0;padding:4px 5px;vertical-align:top}tr:nth-child(even) td{background:#f8fafc}.src{color:#fff;border-radius:6px;padding:1px 6px;font-size:9.5px;font-weight:800;white-space:nowrap}
ul{margin:0;padding-right:18px;line-height:1.9}.sg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;margin-top:22px;text-align:center;font-weight:800}.sg div{border-top:1.5px dashed #94a3b8;padding-top:6px}.ft{margin-top:10px;text-align:center;color:#94a3b8;font-size:9.5px}
</style></head><body>
<div class="hd"><img src="${MOE_LOGO}"><div class="c">المملكة العربية السعودية • وزارة التعليم<br>${e(SP.region || "الإدارة العامة للتعليم بمحافظة جدة")}<br><b>${e(SP.name)}</b></div><img src="${SCHOOL_LOGO}"></div>
<div class="ttl"><div><h1>📋 تقرير الأداء الانضباطي للمعلم</h1><div class="m">الفترة: ${e(sdxGreg(X.f))} — ${e(sdxGreg(X.t))}<br>${e(sdxHij(X.f))} — ${e(sdxHij(X.t))}</div></div><div style="text-align:left"><div style="font-size:18px;font-weight:900">${e(R.n)}</div><span class="tag" style="background:${R.cat.bg};color:${R.cat.c}">${R.cat.l}${R.rank ? ` • الترتيب ${R.rank} من ${B.ranked}` : ""}</span></div></div>
<div class="g2"><div class="box" style="margin:0"><h3>📊 توزيع الملاحظات حسب الفترة والمصدر</h3>${trpBarsSVG(R, X)}</div><div class="box" style="margin:0;text-align:center"><h3 style="text-align:right">🎯 المؤشر العام للانضباط</h3>${trpGaugeSVG(R.score, R.cat.c)}<div style="font-size:11px;color:#475569;font-weight:700">متوسط المدرسة: <b>${B.avg ?? "—"}%</b></div><div style="font-size:9.5px;color:#94a3b8;margin-top:4px">متوسط نسب: الطابور • الحصص • البصمة</div></div></div>
<div class="kp">${kp.map(k => `<div style="border-top-color:${k.c}"><i>${k.ic} ${k.l}</i><b style="color:${k.c}">${k.v}</b><small>${e(k.s)}</small></div>`).join("")}</div>
<div class="g2"><div class="box"><h3>🏁 حالات الطابور الصباحي</h3>${trpDonutSVG(R)}</div><div class="box"><h3>📚 متابعة الحصص</h3>${R.cl ? `<table><tr><td>تأخر عن الحصة</td><td><b>${maAr(R.cl.late)}</b> (${maAr(R.cl.lateMin)} د)</td></tr><tr><td>خروج قبل النهاية</td><td><b>${maAr(R.cl.early)}</b> (${maAr(R.cl.earlyMin)} د)</td></tr><tr><td>عدم دخول الحصة</td><td><b>${maAr(R.cl.absent)}</b></td></tr><tr><td>ملاحظات على الأداء</td><td><b>${maAr(R.cl.neg)}</b></td></tr><tr><td>حصص انتظار غطّاها</td><td><b>${maAr(R.cl.cov)}</b></td></tr><tr><td>إشادات</td><td><b style="color:#15803d">${maAr(R.pos)}</b></td></tr></table>` : `<div style="color:#64748b;font-weight:800;padding:20px 0;text-align:center">لا توجد ملاحظات حصص مسجّلة</div>`}</div></div>
${trpTrendSVG(R) ? `<div class="box"><h3>📈 منحنى نسبة الانضباط الأسبوعي (الحضور والانصراف)</h3>${trpTrendSVG(R)}</div>` : ""}
<div class="g2" style="grid-template-columns:1fr 1fr"><div class="box"><h3>🌟 جوانب التميز</h3>${au.s.length ? `<ul>${au.s.map(x => `<li>${e(x)}</li>`).join("")}</ul>` : `<div style="color:#64748b">—</div>`}</div><div class="box"><h3>⚠️ جوانب تحتاج إلى متابعة</h3>${au.a.length ? `<ul>${au.a.map(x => `<li>${e(x)}</li>`).join("")}</ul>` : `<div style="color:#15803d;font-weight:800">لا توجد ملاحظات جوهرية ✅</div>`}</div></div>
<div class="box" style="background:#fffbeb;border-color:#fde68a"><h3>🧭 التوصية</h3><div style="font-weight:800;line-height:1.9">${e(au.rec)}</div>${extra && extra.note ? `<div style="margin-top:6px;line-height:1.9"><b>ملاحظة مدير المدرسة:</b> ${e(extra.note)}</div>` : ""}</div>
<div class="box"><h3>🗓️ سجل الوقائع المؤرّخ (${maAr(evs.length)} واقعة)</h3>${evs.length ? `<table><thead><tr><th>م</th><th>اليوم والتاريخ</th><th>المصدر</th><th>الواقعة</th><th>الملاحظة / السبب</th></tr></thead><tbody>${rows}</tbody></table>${evs.length > 120 ? `<div style="font-size:10px;color:#64748b;margin-top:4px">عُرضت أحدث ١٢٠ واقعة.</div>` : ""}` : `<div style="color:#15803d;font-weight:900;text-align:center;padding:10px">🌟 لا توجد وقائع مسجّلة في الفترة</div>`}</div>
<div class="sg"><div>المعلم<br><br>${e(R.n)}</div><div>وكيل شؤون المعلمين<br><br>&nbsp;</div><div>مدير المدرسة<br><br>${e((extra && extra.mgr) || "")}</div></div>
<div class="ft">صدر آلياً من منصة المدرسة بتاريخ ${e(sdxGreg(today))} الموافق ${e(sdxHij(today))} • البيانات من: الطابور الصباحي، متابعة الحصص، الحضور والانصراف، جدول الاحتياط</div>
<script>setTimeout(()=>print(),700)</script></body></html>`;
}

function trpAllHTML(B, X) {
  const e = ptEsc; const rows = B.list.map((R, i) => `<tr><td>${R.rank || "—"}</td><td style="text-align:right;font-weight:800">${e(R.n)}</td><td>${R.asm.pct ?? "—"}${R.asm.pct !== null ? "%" : ""}</td><td>${maAr((R.asm.c.l || 0) + (R.asm.c.lx || 0))}</td><td>${R.clsPct ?? "—"}${R.clsPct !== null ? "%" : ""}</td><td>${maAr(R.issues)}</td><td>${R.fp && R.fp.pct !== null ? R.fp.pct + "%" : "—"}</td><td>${maAr(R.absD)}</td><td>${maAr(R.pos)}</td><td><b style="color:${R.cat.c}">${R.score ?? "—"}${R.score !== null ? "%" : ""}</b></td><td><span style="background:${R.cat.bg};color:${R.cat.c};padding:1px 8px;border-radius:99px;font-weight:800">${R.cat.l}</span></td></tr>`).join("");
  return `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><title>التقرير المجمّع للمعلمين</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4 landscape;margin:9mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,sans-serif;margin:0;font-size:11.5px}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #0f2557;padding-bottom:6px}.hd img{height:52px}h1{margin:8px 0;text-align:center;color:#0f2557;font-size:18px}table{width:100%;border-collapse:collapse}th{background:#0f2557;color:#fff;padding:6px;border-bottom:3px solid #c9a227}td{border:1px solid #e2e8f0;padding:4px;text-align:center}tr:nth-child(even) td{background:#f8fafc}</style></head><body><div class="hd"><img src="${MOE_LOGO}"><div style="text-align:center;font-weight:800;line-height:1.6">وزارة التعليم<br><b style="color:#0f2557">${e(SP.name)}</b></div><img src="${SCHOOL_LOGO}"></div><h1>📊 التقرير المجمّع لانضباط المعلمين — ${e(sdxGreg(X.f))} إلى ${e(sdxGreg(X.t))}</h1><div style="text-align:center;margin-bottom:6px;font-weight:700">متوسط المدرسة: <b>${B.avg ?? "—"}%</b> • عدد المعلمين: ${maAr(B.list.length)}</div><table><thead><tr><th>الترتيب</th><th>المعلم</th><th>انضباط الطابور</th><th>تأخر طابور</th><th>الالتزام بالحصص</th><th>ملاحظات حصص</th><th>البصمة</th><th>غياب</th><th>إشادات</th><th>المؤشر العام</th><th>التصنيف</th></tr></thead><tbody>${rows}</tbody></table><div style="display:flex;justify-content:space-around;margin-top:26px;font-weight:800"><span>وكيل شؤون المعلمين: ..................</span><span>مدير المدرسة: ..................</span></div><script>setTimeout(()=>print(),700)</script></body></html>`;
}

function TeacherReportPage({ by = "الإدارة" }) {
  const today = maKey(new Date());
  const [per, setPer] = useState("month"); const [d1, setD1] = useState(today); const [d2, setD2] = useState(today);
  const [X, setX] = useState(null); const [busy, setBusy] = useState(false); const [sel, setSel] = useState(null); const [q, setQ] = useState(""); const [src, setSrc] = useState("all"); const [note, setNote] = useState(""); const [sort, setSort] = useState("rank"); const [view, setView] = useState("cards");
  const [f, t] = per === "year" ? inPeriod("year") : spxRange(per, d1, d2);
  useEffect(() => { let on = true; setBusy(true); trpLoad(f, t).then(r => { if (on) { setX(r); setBusy(false); } }).catch(() => on && setBusy(false)); return () => { on = false; }; }, [f, t]);
  const B = React.useMemo(() => X ? trpBuild(X) : null, [X]);
  const R = B && sel ? B.list.find(x => x.k === sel) : null;
  const navy = "#0f2557", gold = "#c9a227";
  const chip = (on, c = navy) => ({ fontFamily: "inherit", fontWeight: 800, fontSize: 12.5, padding: "6px 12px", borderRadius: 999, border: `1.5px solid ${on ? c : "#e2e8f0"}`, background: on ? c : "#fff", color: on ? "#fff" : "#334155", cursor: "pointer" });
  const card = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 14, boxShadow: "0 4px 18px rgba(15,37,87,.06)" };
  const Svg = ({ h }) => <div dangerouslySetInnerHTML={{ __html: h }} />;
  const head = <div style={{ background: `linear-gradient(135deg,${navy},#1e3a8a)`, borderRadius: 22, padding: "18px 20px", color: "#fff", borderBottom: `5px solid ${gold}`, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
    <div style={{ width: 56, height: 56, borderRadius: 16, background: "rgba(255,255,255,.12)", display: "grid", placeItems: "center", fontSize: 30 }}>👨‍🏫</div>
    <div style={{ flex: 1, minWidth: 200 }}><div style={{ fontSize: 21, fontWeight: 900 }}>تقرير المعلم الشامل</div><div style={{ fontSize: 12.5, opacity: .85, marginTop: 3 }}>الطابور الصباحي • متابعة الحصص • الحضور والانصراف • الغياب — بتواريخ دقيقة ورسوم بيانية وطباعة رسمية</div></div>
    {B && <div style={{ display: "flex", gap: 8 }}>{[["المعلمون", maAr(B.list.length)], ["متوسط المدرسة", B.avg === null ? "—" : B.avg + "%"]].map(([l, v]) => <div key={l} style={{ background: "rgba(255,255,255,.1)", borderRadius: 14, padding: "6px 14px", textAlign: "center" }}><div style={{ fontSize: 20, fontWeight: 900, color: "#fde68a" }}>{v}</div><div style={{ fontSize: 11 }}>{l}</div></div>)}</div>}
  </div>;
  const filt = <div style={{ ...card, marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
    <b style={{ color: navy, fontSize: 13 }}>📅 الفترة:</b>{[["week", "هذا الأسبوع"], ["month", "هذا الشهر"], ["30", "آخر ٣٠ يوماً"], ["year", "العام الدراسي"], ["custom", "بين تاريخين"]].map(([k, l]) => <button key={k} style={chip(per === k)} onClick={() => setPer(k)}>{l}</button>)}
    {per === "custom" && <><input type="date" className="ma-inp" style={{ width: 150 }} value={d1} onChange={e => setD1(e.target.value)} /><span>إلى</span><input type="date" className="ma-inp" style={{ width: 150 }} value={d2} onChange={e => setD2(e.target.value)} /></>}
    <span style={{ marginInlineStart: "auto", fontSize: 12, color: "#64748b", fontWeight: 700 }}>{busy ? "⏳ جارٍ التحميل…" : `${sdxGreg(f)} — ${sdxGreg(t)}`}</span>
  </div>;
  if (!B) return <div className="px-2 md:px-5 py-4" style={{ maxWidth: 1150, margin: "0 auto" }}>{head}{filt}<div style={{ ...card, marginTop: 12, textAlign: "center", padding: 40, fontWeight: 800, color: "#64748b" }}>{busy ? "⏳ جارٍ جمع بيانات المعلمين…" : "تعذّر التحميل"}</div></div>;
  if (R) { const au = trpAuto(R, B.avg); const kp = trpKpis(R); const evs = R.ev.filter(e => src === "all" || e.src === src);
    return <div className="px-2 md:px-5 py-4" style={{ maxWidth: 1150, margin: "0 auto" }}>{head}{filt}
      <div style={{ ...card, marginTop: 12, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", borderRight: `6px solid ${R.cat.c}` }}>
        <button style={chip(false)} onClick={() => setSel(null)}>→ كل المعلمين</button>
        <div style={{ flex: 1, minWidth: 180 }}><div style={{ fontSize: 20, fontWeight: 900, color: navy }}>{R.n}</div><span style={{ background: R.cat.bg, color: R.cat.c, borderRadius: 999, padding: "2px 12px", fontWeight: 900, fontSize: 12.5 }}>{R.cat.l}{R.rank ? ` • الترتيب ${maAr(R.rank)} من ${maAr(B.ranked)}` : ""}</span></div>
        <button className="ma-btn" style={{ background: navy, color: "#fff", borderColor: navy }} onClick={() => printWindow(trpHTML(R, X, B, { note, mgr: "" }))}>🖨️ طباعة التقرير الرسمي</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginTop: 12 }}>{kp.map(k => <div key={k.l} style={{ ...card, padding: 12, borderTop: `4px solid ${k.c}` }}><div style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>{k.ic} {k.l}</div><div style={{ fontSize: 26, fontWeight: 900, color: k.c, marginTop: 2 }}>{k.v}</div><div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700 }}>{k.s}</div></div>)}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 12, marginTop: 12 }}>
        <div style={{ ...card, gridColumn: "span 2" }}><div style={{ fontWeight: 900, color: navy, marginBottom: 6 }}>📊 الملاحظات حسب الفترة والمصدر</div><Svg h={trpBarsSVG(R, X)} /></div>
        <div style={{ ...card, textAlign: "center" }}><div style={{ fontWeight: 900, color: navy, marginBottom: 6, textAlign: "right" }}>🎯 المؤشر العام</div><Svg h={trpGaugeSVG(R.score, R.cat.c)} /><div style={{ fontSize: 12, color: "#475569", fontWeight: 700 }}>متوسط المدرسة {B.avg ?? "—"}%</div></div>
        <div style={card}><div style={{ fontWeight: 900, color: navy, marginBottom: 6 }}>🏁 حالات الطابور</div><Svg h={trpDonutSVG(R)} /></div>
        {trpTrendSVG(R) && <div style={{ ...card, gridColumn: "span 2" }}><div style={{ fontWeight: 900, color: navy, marginBottom: 6 }}>📈 منحنى الانضباط الأسبوعي (البصمة)</div><Svg h={trpTrendSVG(R)} /></div>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 12, marginTop: 12 }}>
        <div style={{ ...card, background: "#f0fdf4", borderColor: "#bbf7d0" }}><div style={{ fontWeight: 900, color: "#15803d", marginBottom: 6 }}>🌟 جوانب التميز</div>{au.s.length ? au.s.map((x, i) => <div key={i} style={{ fontSize: 13, lineHeight: 1.9 }}>• {x}</div>) : <div style={{ color: "#64748b" }}>—</div>}</div>
        <div style={{ ...card, background: "#fff7ed", borderColor: "#fed7aa" }}><div style={{ fontWeight: 900, color: "#c2410c", marginBottom: 6 }}>⚠️ تحتاج إلى متابعة</div>{au.a.length ? au.a.map((x, i) => <div key={i} style={{ fontSize: 13, lineHeight: 1.9 }}>• {x}</div>) : <div style={{ color: "#15803d", fontWeight: 800 }}>لا توجد ملاحظات جوهرية ✅</div>}</div>
      </div>
      <div style={{ ...card, marginTop: 12, background: "#fffbeb", borderColor: "#fde68a" }}><div style={{ fontWeight: 900, color: "#92400e" }}>🧭 التوصية: <span style={{ fontWeight: 700, color: "#0f172a" }}>{au.rec}</span></div>
        <textarea className="ma-inp" rows={2} style={{ marginTop: 8, width: "100%" }} value={note} onChange={e => setNote(e.target.value)} placeholder="✍️ ملاحظة مدير المدرسة (تظهر في التقرير المطبوع)…" /></div>
      <div style={{ ...card, marginTop: 12 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}><b style={{ color: navy }}>🗓️ سجل الوقائع ({maAr(evs.length)})</b><span style={{ flex: 1 }} />{[["all", "الكل", navy], ...Object.entries(TRP_SRC).map(([k, v]) => [k, v.l, v.c])].map(([k, l, c]) => <button key={k} style={chip(src === k, c)} onClick={() => setSrc(k)}>{l} ({maAr(k === "all" ? R.ev.length : R.ev.filter(e => e.src === k).length)})</button>)}</div>
        {evs.length ? <div style={{ position: "relative", paddingRight: 18 }}><div style={{ position: "absolute", right: 6, top: 4, bottom: 4, width: 2, background: "#e2e8f0" }} />
          {evs.slice(0, 300).map((e, i) => <div key={i} style={{ position: "relative", padding: "7px 10px", marginBottom: 6, background: "#f8fafc", borderRadius: 12, border: "1px solid #eef2f7" }}><span style={{ position: "absolute", right: -17, top: 12, width: 10, height: 10, borderRadius: 99, background: e.c, boxShadow: "0 0 0 3px #fff" }} />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: e.c, fontSize: 13 }}>{e.ic} {e.t}</b><span style={{ background: TRP_SRC[e.src].c, color: "#fff", borderRadius: 6, padding: "0 7px", fontSize: 10.5, fontWeight: 800 }}>{TRP_SRC[e.src].l}</span><span style={{ marginInlineStart: "auto", fontSize: 11.5, color: "#475569", fontWeight: 700 }}>{sdxDayName(e.dk)} {sdxShort(e.dk)} • {sdxHij(e.dk)}</span></div>
            {e.note ? <div style={{ fontSize: 12, color: "#334155", marginTop: 3 }}>💬 {e.note}</div> : null}</div>)}</div> : <div style={{ textAlign: "center", color: "#15803d", fontWeight: 900, padding: 20 }}>🌟 لا توجد وقائع مسجّلة</div>}
      </div>
    </div>; }
  const L = B.list.filter(x => !q || x.n.includes(q)).sort((a, b) => sort === "late" ? b.late - a.late : sort === "abs" ? b.absD - a.absD : sort === "cls" ? b.issues - a.issues : sort === "name" ? a.n.localeCompare(b.n, "ar") : (a.rank || 999) - (b.rank || 999));
  const tot = B.list.reduce((o, R) => { o.asmL += (R.asm.c.l || 0); o.asmLx += (R.asm.c.lx || 0); o.asmA += (R.asm.c.a || 0) + (R.asm.c.o || 0); o.abs += R.absD; o.cls += R.issues; o.pos += R.pos; o.asmDays = Math.max(o.asmDays, R.asm.n); return o; }, { asmL: 0, asmLx: 0, asmA: 0, abs: 0, cls: 0, pos: 0, asmDays: 0 });
  const Meter = ({ l, v, sub }) => { const c = v === null || v === undefined ? "#94a3b8" : v >= 95 ? "#15803d" : v >= 85 ? "#a16207" : "#b91c1c"; return <div style={{ display: "grid", gridTemplateColumns: "92px 1fr 44px", alignItems: "center", gap: 6, fontSize: 12 }}><span style={{ fontWeight: 800, color: "#334155" }}>{l}</span><div style={{ height: 8, background: "#eef2f7", borderRadius: 9, overflow: "hidden" }}><div style={{ width: `${v || 0}%`, height: "100%", background: c, borderRadius: 9 }} /></div><b style={{ color: c, textAlign: "left", direction: "ltr" }}>{v === null || v === undefined ? "—" : v + "%"}</b>{sub ? <span style={{ gridColumn: "2 / 4", fontSize: 10.5, color: "#94a3b8", fontWeight: 700, marginTop: -3 }}>{sub}</span> : null}</div>; };
  const Pill = ({ ic, l, v, c }) => <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 999, fontSize: 11.5, fontWeight: 800, background: v ? c + "18" : "#f1f5f9", color: v ? c : "#94a3b8", border: `1px solid ${v ? c + "55" : "#e2e8f0"}` }}>{ic} {l} <b>{maAr(v)}</b></span>;
  const stat = (ic, l, v, c, sub) => <div style={{ ...card, padding: "10px 12px", borderTop: `4px solid ${c}` }}><div style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>{ic} {l}</div><div style={{ fontSize: 26, fontWeight: 900, color: c }}>{v}</div>{sub ? <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700 }}>{sub}</div> : null}</div>;
  return <div className="px-2 md:px-5 py-4" style={{ maxWidth: 1150, margin: "0 auto" }}>{head}{filt}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginTop: 12 }}>
      {stat("⏰", "تأخر عن الطابور", maAr(tot.asmL), "#c2410c", `ولظرف ${maAr(tot.asmLx)} • أيام رصد ${maAr(tot.asmDays)}`)}
      {stat("🚶", "لم يحضر الطابور / خرج", maAr(tot.asmA), "#9d174d", "من كشف الطابور")}
      {stat("🚫", "أيام غياب المعلمين", maAr(tot.abs), "#b91c1c", "طابور + بصمة + احتياط")}
      {stat("📚", "ملاحظات الحصص", maAr(tot.cls), "#7c3aed", "تأخر • خروج • عدم دخول")}
      {stat("⭐", "إشادات", maAr(tot.pos), "#15803d", "من متابعة الحصص")}
    </div>
    <div style={{ ...card, marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><input className="ma-inp" style={{ flex: 1, minWidth: 180 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 ابحث عن معلم…" />
      <b style={{ fontSize: 12.5, color: navy }}>ترتيب:</b>{[["rank", "المؤشر"], ["late", "الأكثر تأخراً"], ["abs", "الأكثر غياباً"], ["cls", "ملاحظات الحصص"], ["name", "الاسم"]].map(([k, l]) => <button key={k} style={chip(sort === k)} onClick={() => setSort(k)}>{l}</button>)}
      <button style={chip(view === "tbl")} onClick={() => setView(view === "tbl" ? "cards" : "tbl")}>{view === "tbl" ? "🗂️ بطاقات" : "📋 جدول"}</button>
      <button className="ma-btn" style={{ background: navy, color: "#fff", borderColor: navy }} onClick={() => printWindow(trpAllHTML(B, X))}>🖨️ التقرير المجمّع</button></div>
    <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700, margin: "8px 4px 0" }}>ℹ️ المؤشر العام = متوسط المتوفر من: نسبة حضور الطابور (الحضور والتأخر لظرف والاستئذان لا تُحسب مخالفة) • الالتزام بالحصص (الحصص السليمة من مجموع حصصه في الجدول خلال الفترة) • انضباط البصمة. اضغط على أي معلم لعرض سجل الوقائع بالتواريخ.</div>
    {view === "tbl" ? <div style={{ ...card, marginTop: 10, overflowX: "auto", padding: 6 }}><table className="nq-tbl" style={{ minWidth: 860, width: "100%" }}><thead><tr><th>#</th><th style={{ textAlign: "right" }}>المعلم</th><th>حضور الطابور</th><th>تأخر طابور</th><th>لم يحضر</th><th>غياب (أيام)</th><th>حصصه</th><th>ملاحظات حصص</th><th>الالتزام بالحصص</th><th>البصمة</th><th>المؤشر</th></tr></thead><tbody>{L.map(R => <tr key={R.k} onClick={() => { setSel(R.k); setSrc("all"); setNote(""); window.scrollTo(0, 0); }} style={{ cursor: "pointer" }}><td>{R.rank ? maAr(R.rank) : "—"}</td><td style={{ textAlign: "right", fontWeight: 800, color: navy }}>{R.n}</td><td>{R.asm.pct ?? "—"}{R.asm.pct !== null ? "%" : ""}<div style={{ fontSize: 10, color: "#94a3b8" }}>{maAr(R.asm.n)} يوم</div></td><td style={{ color: "#c2410c", fontWeight: 800 }}>{maAr(R.asm.c.l || 0)}{R.asm.c.lx ? <small style={{ color: "#0e7490" }}> +{maAr(R.asm.c.lx)} لظرف</small> : null}</td><td>{maAr((R.asm.c.a || 0) + (R.asm.c.o || 0))}</td><td style={{ color: "#b91c1c", fontWeight: 800 }}>{maAr(R.absD)}</td><td>{maAr(R.sched)}</td><td style={{ color: "#7c3aed", fontWeight: 800 }}>{maAr(R.issues)}</td><td>{R.clsPct ?? "—"}{R.clsPct !== null ? "%" : ""}</td><td>{R.fp && R.fp.pct !== null ? R.fp.pct + "%" : "—"}</td><td><b style={{ color: R.cat.c }}>{R.score ?? "—"}{R.score !== null ? "%" : ""}</b></td></tr>)}</tbody></table></div>
    : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 10, marginTop: 10 }}>{L.map(R => <button key={R.k} onClick={() => { setSel(R.k); setSrc("all"); setNote(""); window.scrollTo(0, 0); }} style={{ ...card, padding: 12, textAlign: "right", cursor: "pointer", fontFamily: "inherit", borderRight: `5px solid ${R.cat.c}`, display: "grid", gap: 7 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 30, height: 30, borderRadius: 10, background: R.rank && R.rank <= 3 ? gold : "#eef2f7", color: R.rank && R.rank <= 3 ? "#fff" : navy, display: "grid", placeItems: "center", fontWeight: 900, fontSize: 13 }}>{R.rank ? maAr(R.rank) : "—"}</span><b style={{ flex: 1, color: navy, fontSize: 14.5 }}>{R.n}</b><div style={{ textAlign: "left" }}><b style={{ color: R.cat.c, fontSize: 19, display: "block", direction: "ltr" }}>{R.score === null ? "—" : R.score + "%"}</b><span style={{ fontSize: 10.5, fontWeight: 800, color: R.cat.c }}>{R.cat.l}</span></div></div>
      <Meter l="🏁 الطابور" v={R.asm.pct} sub={R.asm.n ? `${maAr(R.asm.n)} يوم رصد` : "لا رصد في الفترة"} />
      <Meter l="📚 الحصص" v={R.clsPct} sub={R.sched ? `${maAr(R.issues)} ملاحظة من ${maAr(R.sched)} حصة` : "لا حصص في الجدول"} />
      {R.fp ? <Meter l="🖐️ البصمة" v={R.fp.pct} /> : null}
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}><Pill ic="⏰" l="تأخر طابور" v={(R.asm.c.l || 0) + (R.asm.c.lx || 0)} c="#c2410c" /><Pill ic="🚫" l="غياب" v={R.absD} c="#b91c1c" /><Pill ic="🚶" l="لم يحضر الطابور" v={(R.asm.c.a || 0) + (R.asm.c.o || 0)} c="#9d174d" /><Pill ic="⭐" l="إشادة" v={R.pos} c="#15803d" /></div>
    </button>)}</div>}
  </div>;
}

function TeacherReportsAdminPage({ teachers, week }) {
  const [reports, setReports]   = useState({});
  const [loading, setLoading]   = useState(true);
  const [selTeacher, setSel]    = useState(null);
  const [search, setSearch]     = useState("");
  const [saving, setSaving]     = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [draft, setDraft]       = useState({madrasati:"",preparation:"",note:"",files:[]});
  const [fName, setFName]       = useState("");
  const [fUrl, setFUrl]         = useState("");
  const [fNote, setFNote]       = useState("");

  const weekKey = week?.days?.[0]?.dateH || "unknown";

  useEffect(() => {
    DB.get("school-teacher-weekly-reports",{}).then(d=>{ setReports(d||{}); setLoading(false); });
  },[]);

  const openTeacher = (t) => {
    setSel(t);
    const ex = reports?.[weekKey]?.[t.id]||{};
    setDraft({madrasati:ex.madrasati||"",preparation:ex.preparation||"",note:ex.note||"",files:ex.files||[]});
  };

  const saveRep = async () => {
    if(!selTeacher) return;
    setSaving(true);
    const upd = {...reports,[weekKey]:{...(reports[weekKey]||{}),[selTeacher.id]:{...draft}}};
    await DB.set("school-teacher-weekly-reports",upd);
    setReports(upd); setSaving(false); setSavedMsg("✅ تم الحفظ");
    setTimeout(()=>setSavedMsg(""),2500);
  };

  const addFile = () => {
    if(!fUrl.trim()&&!fName.trim()) return;
    setDraft(d=>({...d,files:[...d.files,{name:fName||fUrl,url:fUrl,note:fNote,type:"file"}]}));
    setFName(""); setFUrl(""); setFNote("");
  };

  const filtered = (Array.isArray(teachers)?teachers:[]).filter(t=>!search||(t.name||"").includes(search));

  if (loading) return (
    <div className="flex items-center justify-center py-20 text-gray-400">
      <div className="text-center"><div className="text-4xl animate-bounce mb-3">📁</div><p>جاري التحميل…</p></div>
    </div>
  );

  if (selTeacher) return (
    <div dir="rtl" className="max-w-xl mx-auto px-3 py-4 space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={()=>setSel(null)} className="text-sm font-bold text-blue-600 hover:underline">← قائمة المعلمين</button>
        {savedMsg && <span className="text-sm font-black text-green-600">{savedMsg}</span>}
      </div>
      <div className="rounded-2xl p-4 text-white shadow-lg" style={{background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)"}}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center font-black text-xl">{selTeacher.name?.charAt(0)}</div>
          <div><div className="font-black">{selTeacher.name}</div><div className="text-xs opacity-70">أسبوع: {weekKey}</div></div>
        </div>
      </div>
      {[
        {key:"madrasati",   label:"💻 منصة مدرستي",     c:"teal",   border:"border-teal-100",   focus:"focus:border-teal-400"},
        {key:"preparation", label:"📋 تقرير التحضير",    c:"purple", border:"border-purple-100", focus:"focus:border-purple-400"},
        {key:"note",        label:"📝 ملاحظات المدير",   c:"amber",  border:"border-amber-100",  focus:"focus:border-amber-400"},
      ].map(f=>(
        <div key={f.key} className={`bg-white rounded-2xl p-4 shadow-sm border-2 ${f.border}`}>
          <label className={`text-sm font-black text-${f.c}-700 block mb-2`}>{f.label}</label>
          <textarea value={draft[f.key]} onChange={e=>setDraft(d=>({...d,[f.key]:e.target.value}))}
            placeholder={`أدخل ${f.label.replace(/[^\u0600-\u06FF\s]/g,"").trim()}…`}
            rows={2} className={`w-full text-sm px-3 py-2 rounded-xl border border-gray-200 ${f.focus} focus:outline-none resize-none`}/>
        </div>
      ))}
      <div className="bg-white rounded-2xl p-4 shadow-sm border-2 border-blue-100">
        <label className="text-sm font-black text-blue-700 block mb-3">📎 ملفات وروابط</label>
        <div className="space-y-2 mb-3">
          <input value={fName} onChange={e=>setFName(e.target.value)} placeholder="اسم الملف"
            className="w-full text-sm px-3 py-2 rounded-xl border border-gray-200 focus:outline-none"/>
          <input value={fUrl} onChange={e=>setFUrl(e.target.value)} placeholder="رابط URL (اختياري)"
            className="w-full text-sm px-3 py-2 rounded-xl border border-gray-200 focus:outline-none" dir="ltr"/>
          <input value={fNote} onChange={e=>setFNote(e.target.value)} placeholder="ملاحظة (اختياري)"
            className="w-full text-sm px-3 py-2 rounded-xl border border-gray-200 focus:outline-none"/>
          <button onClick={addFile} className="w-full py-2 rounded-xl text-sm font-black text-white" style={{background:"#1d4ed8"}}>➕ إضافة</button>
        </div>
        {draft.files.map((f,i)=>(
          <div key={i} className="flex items-center gap-2 bg-blue-50 rounded-xl px-3 py-2 text-xs mb-1.5">
            <span>📎</span>
            <span className="flex-1 font-bold text-gray-700 truncate">{f.name}</span>
            <button onClick={()=>setDraft(d=>({...d,files:d.files.filter((_,j)=>j!==i)}))} className="text-red-400 font-bold">✕</button>
          </div>
        ))}
      </div>
      <button onClick={saveRep} disabled={saving}
        className="w-full py-3.5 rounded-2xl font-black text-white shadow-lg"
        style={{background:"linear-gradient(135deg,#059669,#0d9488)",opacity:saving?0.7:1}}>
        {saving?"⏳ جاري الحفظ…":"💾 حفظ التقرير"}
      </button>
    </div>
  );

  const submitted = Object.keys(reports?.[weekKey]||{}).length;
  return (
    <div dir="rtl" className="max-w-2xl mx-auto px-3 py-4 space-y-4">
      <div className="rounded-2xl p-5 text-white shadow-lg" style={{background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)"}}>
        <div className="flex items-center gap-4 mb-3">
          <div className="text-4xl">📁</div>
          <div><h2 className="font-black text-xl">تقارير المعلمين الأسبوعية</h2><p className="opacity-70 text-sm">أسبوع: {weekKey}</p></div>
        </div>
        <div className="flex gap-3">
          {[{v:submitted,l:"مكتمل"},{v:filtered.length-submitted,l:"لم يُكمل"},{v:filtered.length,l:"إجمالي"}].map(s=>(
            <div key={s.l} className="bg-white/15 rounded-xl px-4 py-2 text-center">
              <div className="text-2xl font-black">{s.v}</div>
              <div className="text-xs opacity-80">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <input type="text" value={search} onChange={e=>setSearch(e.target.value)}
        placeholder="🔍 بحث باسم المعلم…"
        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm"/>
      <div className="space-y-2">
        {filtered.map((t,i)=>{
          const hasRep = !!reports?.[weekKey]?.[t.id];
          const rep = reports?.[weekKey]?.[t.id]||{};
          const filled=[rep.madrasati,rep.preparation,rep.note].filter(Boolean).length+(rep.files?.length>0?1:0);
          return (
            <button key={i} onClick={()=>openTeacher(t)}
              className="w-full text-right bg-white rounded-2xl p-4 shadow-sm border-2 hover:shadow-md transition-all"
              style={{borderColor:hasRep?"#10b98130":"#e5e7eb"}}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black flex-shrink-0"
                  style={{background:hasRep?"#d1fae5":"#f3f4f6",color:hasRep?"#065f46":"#9ca3af"}}>
                  {t.name?.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-black text-sm text-gray-800 truncate">{t.name}</div>
                  <div className="text-xs text-gray-400">{hasRep?`${filled}/4 حقول`:"لم يُضَف تقرير"}</div>
                </div>
                <span className={`text-xs font-black px-2.5 py-1 rounded-xl ${hasRep?"bg-green-100 text-green-700":"bg-gray-100 text-gray-400"}`}>
                  {hasRep?"✅ مكتمل":"⬜ فارغ"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}


function TeacherSelfEval({ teacherInfo, onDone }) {
  const LS_KEY = "teacher_eval_records_v2";
  const loadLS = () => { try { const v = localStorage.getItem(LS_KEY); return v ? JSON.parse(v) : []; } catch { return []; } };
  const saveLS = (d) => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(d)); } catch {}
    DB.set("school-teacher-eval", d); // Firebase backup
  };

  const OPT4    = ["دائماً","غالباً","أحياناً","لا"];
  const OPT_YN  = ["نعم","لا"];
  const OPT4_VAL= { "دائماً":4,"غالباً":3,"أحياناً":2,"لا":1 };
  const DEGREES = ["دبلوم","بكالوريوس","ماجستير","دكتوراه","أخرى"];
  const SPEC_YEARS = ["أقل من سنة","1-3 سنوات","4-7 سنوات","8-15 سنة","أكثر من 15 سنة"];
  const SUBJECTS_LIST = ["رياضيات","علوم","عربي","إنجليزي","تربية إسلامية","اجتماعيات","حاسب","تربية بدنية","فنون","أخرى"];
  const SCHOOL_LEVELS = ["ابتدائي","متوسط","ثانوي"];

  const SECTIONS = [
    { id:"identity", icon:"👤", title:"الهوية المهنية", color:"#0d9488", bg:"#f0fdfa", fields:[
      { id:"subject",    label:"المادة الدراسية",               type:"select", options:SUBJECTS_LIST },
      { id:"schoolLevel",label:"المرحلة",                       type:"select", options:SCHOOL_LEVELS },
      { id:"degree",     label:"آخر مؤهل علمي",                type:"select", options:DEGREES },
      { id:"degreeSpec", label:"تخصص المؤهل",                   type:"text",   placeholder:"مثال: رياضيات تطبيقية" },
      { id:"totalExp",   label:"سنوات الخبرة الكلية",           type:"select", options:SPEC_YEARS },
      { id:"schoolExp",  label:"سنوات الخدمة بالمدرسة الحالية",type:"select", options:SPEC_YEARS },
      { id:"pdCourses",  label:"الدورات التدريبية (آخر 3 سنوات)",type:"select",options:["لم أحضر أي دورة","1-2 دورة","3-5 دورات","أكثر من 5 دورات"] },
    ]},
    { id:"motivation", icon:"🔥", title:"الدافعية والطموح", color:"#d97706", bg:"#fffbeb", fields:[
      { id:"m1", label:"أشعر بالحماس عند الذهاب إلى المدرسة",               type:"opt4" },
      { id:"m2", label:"لديّ رغبة في إحداث فرق إيجابي في حياة طلابي",       type:"opt4" },
      { id:"m3", label:"أسعى إلى تطوير نفسي مهنياً بشكل مستمر",             type:"opt4" },
      { id:"m4", label:"أشعر بالرضا الوظيفي عن مهنة التدريس",               type:"opt4" },
      { id:"m5", label:"أرى التدريس مهنة مقدسة وليست مجرد وظيفة",           type:"opt4" },
      { id:"m6", label:"لديّ أهداف مهنية واضحة أسعى لتحقيقها",              type:"opt4" },
      { id:"m7", label:"أفكر في التقاعد المبكر أو تغيير المهنة",             type:"opt4" },
      { id:"m8", label:"لديّ طموح لتولي مناصب قيادية مستقبلاً",              type:"opt4" },
      { id:"m9", label:"هل سبق وتقدّمت لفرص قيادية أو تدريبية؟",            type:"opyn" },
      { id:"m10",label:"أسعى لنشر تجاربي التعليمية مع زملائي",               type:"opt4" },
    ]},
    { id:"frustration", icon:"😔", title:"الإحباط الوظيفي وأسبابه", color:"#dc2626", bg:"#fef2f2", fields:[
      { id:"f1",  label:"أشعر بإحباط وظيفي بشكل عام",                        type:"opt4" },
      { id:"f2",  label:"ضعف مستوى الطلاب وسلوكهم يؤثر سلباً عليّ",         type:"opt4", cause:true },
      { id:"f3",  label:"البيئة المدرسية (المرافق، التجهيزات) غير ملائمة",   type:"opt4", cause:true },
      { id:"f4",  label:"الأنظمة والتعليمات الجديدة تشكّل ضغطاً عليّ",      type:"opt4", cause:true },
      { id:"f5",  label:"العلاقة مع إدارة المدرسة تؤثر على أدائي",           type:"opt4", cause:true },
      { id:"f6",  label:"أعباء العمل الإداري والأوراق تستنزفني",              type:"opt4", cause:true },
      { id:"f7",  label:"ظروف اجتماعية وأسرية خاصة تؤثر على أدائي",         type:"opt4", cause:true },
      { id:"f8",  label:"وضع صحي يؤثر على قدرتي على العطاء",                 type:"opt4", cause:true },
      { id:"f9",  label:"غياب التقدير والحوافز الكافية",                      type:"opt4", cause:true },
      { id:"f10", label:"علاقات العمل مع الزملاء غير داعمة",                 type:"opt4", cause:true },
      { id:"f11", label:"هل سبق وطلبت الدعم أو التوجيه من المشرف أو المدير؟",type:"opyn" },
    ]},
    { id:"innovation", icon:"💡", title:"الابتكار في التدريس", color:"#7c3aed", bg:"#faf5ff", fields:[
      { id:"i1",  label:"أستخدم استراتيجيات تدريس متنوعة في حصصي",           type:"opt4" },
      { id:"i2",  label:"أُدخل التقنية والأدوات الرقمية في شرح المادة",       type:"opt4" },
      { id:"i3",  label:"أُصمّم نشاطات وألعاب تعليمية تناسب طلابي",          type:"opt4" },
      { id:"i4",  label:"أبتكر مواد ووسائل تعليمية من إعدادي الخاص",         type:"opt4" },
      { id:"i5",  label:"أُعدّ دروساً تفاعلية تجعل الطالب محور التعلم",      type:"opt4" },
      { id:"i6",  label:"أُخصّص التدريس بحسب مستويات الطلاب المختلفة",       type:"opt4" },
      { id:"i7",  label:"أُصمّم خططاً تعليمية لطلاب صعوبات التعلم",          type:"opt4" },
      { id:"i8",  label:"أستثمر نتائج التقييمات لتعديل طريقة تدريسي",         type:"opt4" },
      { id:"i9",  label:"أُنوّع في أدوات التقييم (مشاريع، عروض، تقييم الأقران)", type:"opt4" },
      { id:"i10", label:"أُدمج مهارات القرن الحادي والعشرين في حصصي",         type:"opt4" },
    ]},
    { id:"development", icon:"📈", title:"التطوير المهني", color:"#0284c7", bg:"#eff6ff", fields:[
      { id:"d1",  label:"أحضر ورش عمل ودورات تدريبية بشكل منتظم",           type:"opt4" },
      { id:"d2",  label:"أطّلع على الأبحاث والمستجدات التربوية",              type:"opt4" },
      { id:"d3",  label:"أُشارك في مجتمعات التعلم المهني مع الزملاء",        type:"opt4" },
      { id:"d4",  label:"لديّ ملف إنجاز مهني أُحدّثه باستمرار",             type:"opt4" },
      { id:"d5",  label:"أُطبّق ما أتعلمه من الدورات في حصصي الفعلية",      type:"opt4" },
      { id:"d6",  label:"لديّ خطة تطوير مهنية شخصية مكتوبة",                type:"opt4" },
      { id:"d7",  label:"أُقيّم نفسي وأطلب تغذية راجعة من زملائي",          type:"opt4" },
      { id:"d8",  label:"أطمح لاستكمال دراسات عليا مستقبلاً",               type:"opyn" },
      { id:"d9",  label:"هل تودّ المشاركة في برنامج تطوير مهني مخصص لك؟",   type:"opyn" },
    ]},
    { id:"relations", icon:"🤝", title:"بيئة العمل والعلاقات", color:"#059669", bg:"#f0fdf4", fields:[
      { id:"r1",  label:"علاقتي مع إدارة المدرسة إيجابية وداعمة",            type:"opt4" },
      { id:"r2",  label:"أتلقى دعماً ومساندة من زملائي المعلمين",            type:"opt4" },
      { id:"r3",  label:"أجد التغذية الراجعة من المشرف مفيدة وبنّاءة",       type:"opt4" },
      { id:"r4",  label:"أُشارك في اجتماعات المدرسة بفاعلية وأُسهم برأيي",  type:"opt4" },
      { id:"r5",  label:"علاقتي مع أولياء الأمور إيجابية وتعاونية",         type:"opt4" },
      { id:"r6",  label:"أشعر بأن جهودي معترف بها من الإدارة",              type:"opt4" },
      { id:"r7",  label:"أُساعد الزملاء الجدد وأتشارك معهم الخبرات",        type:"opt4" },
    ]},
  ];

  const ALL_OPT4 = SECTIONS.flatMap(s => s.fields.filter(f => f.type === "opt4"));
  const globalPct = (data) => {
    const total = ALL_OPT4.reduce((s,f) => s + (OPT4_VAL[data[f.id]] || 0), 0);
    const max   = ALL_OPT4.length * 4;
    return max > 0 ? Math.round((total/max)*100) : 0;
  };
  const levelInfo = (pct) => {
    if (pct >= 85) return { label:"ممتاز",     emoji:"🌟", color:"#059669", bg:"#d1fae5" };
    if (pct >= 70) return { label:"جيد جداً",  emoji:"👍", color:"#0d9488", bg:"#ccfbf1" };
    if (pct >= 55) return { label:"جيد",        emoji:"👌", color:"#d97706", bg:"#fef3c7" };
    if (pct >= 40) return { label:"مقبول",      emoji:"📌", color:"#f97316", bg:"#ffedd5" };
    return              { label:"يحتاج دعماً", emoji:"🆘", color:"#dc2626", bg:"#fee2e2" };
  };

  // تحقق إذا كان المعلم أرسل مسبقاً
  const existing = loadLS().find(r => r.teacherId === teacherInfo.id);

  const [step,     setStep]     = useState(0);
  const [formData, setFormData] = useState(existing?.data || {});
  const [done,     setDone]     = useState(false);
  const [savedRec, setSavedRec] = useState(null);

  const sec    = SECTIONS[step];
  const isLast = step === SECTIONS.length - 1;

  const submitEval = () => {
    const pct = globalPct(formData);
    const rec = {
      id: teacherInfo.id + "_" + Date.now(),
      teacherId:   teacherInfo.id,
      teacherName: teacherInfo.name,
      subject:     formData.subject || "—",
      date: new Date().toLocaleDateString("ar-SA-u-nu-latn",{year:"numeric",month:"2-digit",day:"2-digit"}),
      pct, data: formData,
    };
    const all = loadLS().filter(r => r.teacherId !== teacherInfo.id);
    saveLS([rec, ...all]);
    setSavedRec(rec);
    setDone(true);
  };

  /* ── شاشة شكر ── */
  if (done && savedRec) {
    const pct = savedRec.pct;
    const lvl = levelInfo(pct);
    return (
      <div dir="rtl" style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif", padding:16 }}>
        <div style={{ background:`linear-gradient(135deg,${lvl.color},${lvl.color}99)`,
          borderRadius:24, padding:28, textAlign:"center", color:"#fff", marginBottom:16 }}>
          <div style={{ fontSize:60, marginBottom:12 }}>✅</div>
          <div style={{ fontWeight:900, fontSize:20, marginBottom:6 }}>تم إرسال تقييمك بنجاح!</div>
          <div style={{ opacity:.8, fontSize:13 }}>سيطّلع عليه المدير ويتواصل معك</div>
          <div style={{ fontSize:52, fontWeight:900, margin:"16px 0 4px" }}>{pct}%</div>
          <div style={{ background:"rgba(255,255,255,0.2)", borderRadius:20, padding:"4px 16px",
                        display:"inline-block", fontWeight:800, fontSize:14 }}>{lvl.emoji} {lvl.label}</div>
        </div>
        <div style={{ background:"#fff", borderRadius:16, padding:16,
          boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9" }}>
          <div style={{ fontWeight:800, fontSize:13, color:"#374151", marginBottom:10 }}>نتائجك في المحاور</div>
          {SECTIONS.map(s => {
            const scored = s.fields.filter(f=>f.type==="opt4");
            const total  = scored.reduce((x,f)=>x+(OPT4_VAL[formData[f.id]]||0),0);
            const spct   = scored.length>0?Math.round((total/(scored.length*4))*100):0;
            return (
              <div key={s.id} style={{ marginBottom:8 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12,
                              fontWeight:700, color:s.color, marginBottom:3 }}>
                  <span>{s.icon} {s.title}</span><span>{spct}%</span>
                </div>
                <div style={{ background:"#f1f5f9", borderRadius:99, height:8, overflow:"hidden" }}>
                  <div style={{ width:spct+"%", height:"100%", borderRadius:99, background:s.color }} />
                </div>
              </div>
            );
          })}
        </div>
        <button onClick={onDone}
          style={{ width:"100%", marginTop:14, padding:"13px", borderRadius:14, border:"none",
                   background:"linear-gradient(135deg,#1e3a5f,#2563eb)",
                   color:"#fff", fontWeight:900, fontSize:14, cursor:"pointer",
                   fontFamily:"'Cairo',sans-serif" }}>
          ← العودة للبوابة
        </button>
      </div>
    );
  }

  /* ── النموذج ── */
  const BtnOpt = ({ fId, opt }) => {
    const clrs = {"دائماً":"#059669","غالباً":"#0d9488","أحياناً":"#d97706","لا":"#dc2626","نعم":"#059669"};
    const active = formData[fId] === opt;
    const c = clrs[opt] || "#7c3aed";
    return (
      <button onClick={() => setFormData(p=>({...p,[fId]:opt}))} style={{
        flex:1, padding:"9px 4px", borderRadius:10, border:`2px solid ${active?c:"#e2e8f0"}`,
        background:active?c:"#f9fafb", color:active?"#fff":"#6b7280",
        fontWeight:800, fontSize:11, cursor:"pointer", fontFamily:"'Cairo',sans-serif",
        boxShadow:active?`0 3px 10px ${c}44`:"none", transition:"all .15s",
      }}>{opt}</button>
    );
  };

  return (
    <div dir="rtl" style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif" }}>
      {/* رأس */}
      <div style={{ background:`linear-gradient(135deg,${sec.color},${sec.color}cc)`,
        borderRadius:20, padding:"16px 18px 12px", marginBottom:14, color:"#fff" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:12, background:"rgba(255,255,255,0.2)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>{sec.icon}</div>
            <div>
              <div style={{ fontWeight:900, fontSize:14 }}>{sec.title}</div>
              <div style={{ opacity:.75, fontSize:10 }}>المحور {step+1} من {SECTIONS.length}</div>
            </div>
          </div>
          <div style={{ fontWeight:900, fontSize:16 }}>{Math.round(((step+1)/SECTIONS.length)*100)}%</div>
        </div>
        <div style={{ display:"flex", gap:3 }}>
          {SECTIONS.map((_,i) => (
            <div key={i} style={{ flex:1, height:5, borderRadius:99,
              background:i<=step?"rgba(255,255,255,0.9)":"rgba(255,255,255,0.25)" }} />
          ))}
        </div>
      </div>

      {/* إشعار إذا أرسل مسبقاً */}
      {existing && (
        <div style={{ background:"#fef3c7", border:"1.5px solid #fde68a", borderRadius:12,
          padding:"8px 14px", marginBottom:12, fontSize:11, fontWeight:700, color:"#92400e" }}>
          ⚠️ سبق وأرسلت تقييماً بتاريخ {existing.date} — يمكنك التعديل وإعادة الإرسال
        </div>
      )}

      {/* الأسئلة */}
      <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:80 }}>
        {sec.fields.map(f => (
          <div key={f.id} style={{ background:"#fff", borderRadius:14, padding:"14px 14px",
            boxShadow:"0 2px 10px rgba(0,0,0,0.05)", border:"1px solid #f1f5f9" }}>
            <div style={{ fontSize:13, fontWeight:700, color:"#374151", marginBottom:10, lineHeight:1.5 }}>
              {f.cause && <span style={{ background:"#fee2e2", color:"#dc2626", fontSize:9.5,
                borderRadius:6, padding:"1px 6px", marginLeft:5, fontWeight:800 }}>سبب</span>}
              {f.label}
            </div>
            {f.type === "text" ? (
              <input type="text" value={formData[f.id]||""} placeholder={f.placeholder||""}
                onChange={e=>setFormData(p=>({...p,[f.id]:e.target.value}))}
                style={{ width:"100%", padding:"9px 12px", borderRadius:10, border:"2px solid #e2e8f0",
                         fontSize:13, fontFamily:"'Cairo',sans-serif", outline:"none", boxSizing:"border-box" }} />
            ) : f.type === "select" ? (
              <select value={formData[f.id]||""} onChange={e=>setFormData(p=>({...p,[f.id]:e.target.value}))}
                style={{ width:"100%", padding:"9px 12px", borderRadius:10, border:"2px solid #e2e8f0",
                         fontSize:13, fontFamily:"'Cairo',sans-serif", outline:"none", background:"#fff",
                         color:formData[f.id]?"#1f2937":"#9ca3af" }}>
                <option value="">— اختر —</option>
                {(f.options||[]).map(o=><option key={o} value={o}>{o}</option>)}
              </select>
            ) : f.type === "opyn" ? (
              <div style={{ display:"flex", gap:8 }}>
                {OPT_YN.map(o=><BtnOpt key={o} fId={f.id} opt={o} />)}
              </div>
            ) : (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:6 }}>
                {OPT4.map(o=><BtnOpt key={o} fId={f.id} opt={o} />)}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* أزرار ثابتة أسفل */}
      <div style={{ position:"sticky", bottom:0, background:"#fff", borderTop:"1px solid #e2e8f0",
        padding:"10px 12px", display:"flex", gap:8, boxShadow:"0 -4px 16px rgba(0,0,0,0.08)",
        zIndex:50, fontFamily:"'Cairo',sans-serif" }}>
        {step > 0 && (
          <button onClick={() => setStep(s=>s-1)} style={{
            padding:"11px 18px", borderRadius:12, border:"1.5px solid #e2e8f0",
            background:"#f8fafc", color:"#64748b", fontWeight:700, fontSize:13, cursor:"pointer" }}>
            ← السابق
          </button>
        )}
        {!isLast ? (
          <button onClick={() => setStep(s=>s+1)} style={{
            flex:1, padding:"11px", borderRadius:12, border:"none",
            background:`linear-gradient(135deg,${sec.color},${sec.color}cc)`,
            color:"#fff", fontWeight:900, fontSize:14, cursor:"pointer",
            boxShadow:`0 4px 14px ${sec.color}44` }}>
            التالي ← {SECTIONS[step+1]?.icon}
          </button>
        ) : (
          <button onClick={submitEval} style={{
            flex:1, padding:"11px", borderRadius:12, border:"none",
            background:"linear-gradient(135deg,#7c3aed,#5b21b6)",
            color:"#fff", fontWeight:900, fontSize:14, cursor:"pointer",
            boxShadow:"0 4px 14px rgba(124,58,237,0.4)" }}>
            🎯 إرسال التقييم
          </button>
        )}
      </div>
    </div>
  );
}


const ttBounds = (rng, f, t) => { const today = maKey(new Date()); const d0 = new Date(); if (rng === "day") return [today, today]; if (rng === "week") { const s = new Date(d0); s.setDate(d0.getDate() - d0.getDay()); return [maKey(s), today]; } if (rng === "month") { const s = new Date(d0); s.setDate(d0.getDate() - 29); return [maKey(s), today]; } if (rng === "term") { const y = d0.getMonth() >= 7 ? d0.getFullYear() : d0.getFullYear() - 1; return [`${y}-08-01`, today]; } return [f <= t ? f : t, f <= t ? t : f]; };

function TeacherTtNotes({ me }) {
  const [T, setT] = useState(null); const [rng, setRng] = useState("month"); const [rows, setRows] = useState(null); const [ack, setAck] = useState({}); const [pick, setPick] = useState(-1);
  useEffect(() => { (async () => { const a = ttFresh(await maGet(TT_NODE)); setT(a); setPick(sttFindMe(a, me.name)); })(); }, []);
  const ti = pick; const [F0, T0] = ttBounds(rng);
  useEffect(() => { if (!T || ti < 0) return; setRows(null); (async () => { const [R, A] = await Promise.all([ttLoadRows(F0, T0), maGet(`${TT_ACK}/${ttTKey(T, ti)}`)]); setRows(R.filter(r => +r.ti === ti || (r.st === "sub" && +r.sub === ti))); setAck(ptObj(A)); })(); }, [T, ti, F0, T0]);
  if (!T) return <div className="ma-card p-8 text-center font-bold text-gray-400">⏳</div>;
  const subName = si => si >= 0 ? (T.SA && T.SA[si]) || T.S[si] : "—";
  if (ti < 0) return <div className="ma-card p-4 grid gap-2"><b style={{ color: "#b45309" }}>🔎 لم أجد اسمك في الجدول تلقائياً — اختر اسمك:</b><select className="ma-inp" value="" onChange={e => setPick(+e.target.value)}><option value="">— اختر —</option>{T.T.map((n, i) => ({ i, n: ttClean(n) })).sort((a, b) => a.n.localeCompare(b.n, "ar")).map(x => <option key={x.i} value={x.i}>{x.n}</option>)}</select></div>;
  const S = rows ? ttStats(rows, ti) : null;
  const doAck = async r => { const k = ttRk(r); const v = Date.now(); setAck(a => ({ ...a, [k]: v })); await maPut(`${TT_ACK}/${ttTKey(T, ti)}/${k}`, v); };
  const ackAll = async () => { const L = [...S.own, ...S.cov].filter(r => ttNeedAck(r, ti) && !ack[ttRk(r)]); if (!L.length) return; const v = Date.now(); const o = {}; L.forEach(r => { o[`${TT_ACK}/${ttTKey(T, ti)}/${ttRk(r)}`] = v; }); setAck(a => ({ ...a, ...Object.fromEntries(L.map(r => [ttRk(r), v])) })); await fbPatch(o); };
  const L = S ? [...S.own, ...S.cov.map(r => ({ ...r, _cov: 1 }))].sort((a, b) => b.dk.localeCompare(a.dk) || a.p - b.p) : [];
  const unread = S ? [...S.own, ...S.cov].filter(r => ttNeedAck(r, ti) && !ack[ttRk(r)]).length : 0;
  return <div className="grid gap-3"><style>{STT_CSS}</style>
    <div style={{ borderRadius: 24, padding: 16, color: "#fff", background: "linear-gradient(135deg,#1e1b4b,#4f46e5 60%,#c2410c)" }}>
      <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>متابعة سير الحصص الدراسية</div>
      <div style={{ fontSize: 20, fontWeight: 900 }}>📒 ملاحظات حصصي — أ. {ttClean(T.T[ti])}</div>
      <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>📅 {maDay(maDate(F0))} {asmHij(maDate(F0))} ← {maDay(maDate(T0))} {asmHij(maDate(T0))}</div>
    </div>
    <div className="stt-seg">{[["week", "الأسبوع"], ["month", "٣٠ يوماً"], ["term", "العام"]].map(([k, l]) => <button key={k} className={rng === k ? "on" : ""} onClick={() => setRng(k)}>{l}</button>)}</div>
    {!S ? <div className="ma-card p-8 text-center font-bold text-gray-400">⏳</div> : <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(105px,1fr))", gap: 8 }}>{TTR_K.map(x => <div key={x.k} style={{ background: x.bg, color: x.c, borderRadius: 16, padding: "10px 6px", textAlign: "center", border: `1.5px solid ${x.c}33` }}><div style={{ fontSize: 12, fontWeight: 900 }}>{x.ic} {x.l}</div><div style={{ fontSize: 24, fontWeight: 900 }}>{maAr(S.c[x.k])}</div>{x.k === "late" && S.lateMin > 0 && <small style={{ fontWeight: 800 }}>{maAr(S.lateMin)} دقيقة</small>}</div>)}</div>
      <div className="flex gap-2 flex-wrap items-center">
        {unread > 0 ? <button className="ma-btn" style={{ background: "#4f46e5", color: "#fff", border: "none" }} onClick={ackAll}>✍️ اطّلعت على الكل ({maAr(unread)})</button> : [...S.own, ...S.cov].some(r => ttNeedAck(r, ti)) ? <span className="stt-lv" style={{ background: "#dcfce7", color: "#15803d" }}>✓ اطّلعت على جميع الملاحظات</span> : null}
        <button className="ma-btn gold" style={{ marginRight: "auto" }} onClick={() => ttPrintTeachers(T, rows, [ti], F0, T0, subName, me.name, { [ttTKey(T, ti)]: ack })}>🖨 تقريري الملون</button>
      </div>
      {!L.length ? <div className="ma-card p-8 text-center"><div style={{ fontSize: 40 }}>🌟</div><b style={{ color: "#15803d" }}>لا توجد ملاحظات مسجلة عليك في هذه الفترة</b></div> :
        <div className="grid gap-2">{L.map((r, i) => { const x = r._cov ? TTR_K[5] : (TTR_K.find(y => y.k === ttKindOf(r)) || TTR_K[3]); const a = ack[ttRk(r)]; return <div key={i} style={{ display: "grid", gridTemplateColumns: "auto minmax(0,1fr) auto", gap: 10, alignItems: "center", padding: "10px 12px", borderRadius: 16, background: x.bg + "66", border: `1px solid ${x.c}33`, borderRight: `6px solid ${x.c}` }}>
          <div style={{ textAlign: "center", minWidth: 64 }}><div style={{ fontSize: 11.5, fontWeight: 900, color: "#334155" }}>{maDay(maDate(r.dk))}</div><div style={{ fontSize: 11, fontWeight: 800, color: "#64748b" }}>{asmHij(maDate(r.dk))}</div><div style={{ fontSize: 12, fontWeight: 900, color: x.c }}>ح {maAr(r.p + 1)}</div></div>
          <div style={{ minWidth: 0 }}><div className="flex gap-2 items-center flex-wrap"><span className="stt-lv" style={{ background: x.c, color: "#fff" }}>{x.ic} {r._cov ? `غطّيت بدلاً عن أ. ${ttClean(T.T[r.ti] || "")}` : r.st === "sub" ? "غياب — عُيّن بديل" : x.l}</span><b style={{ fontSize: 13.5 }}>{maClassName(r.ck)} • {subName(r.si)}</b></div>
            {!r._cov && ttDetail(T, r) && <div style={{ fontSize: 12.5, fontWeight: 700, color: "#334155", marginTop: 3 }}>{ttDetail(T, r)}</div>}
            {r._cov && r.so && TT_SO[r.so] && <div style={{ fontSize: 12.5, fontWeight: 900, color: TT_SO[r.so].c, marginTop: 3 }}>🛡️ {TT_SO[r.so].ic} {ttSoTxt(r)}</div>}
            {(r.note || r.cn) && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#0369a1", marginTop: 2 }}>📝 {[r.note, r.cn ? `على الفصل: ${[r.cn.c, r.cn.t].filter(Boolean).join(" — ")}` : ""].filter(Boolean).join(" • ")}</div>}</div>
          <div>{ttNeedAck(r, ti) && (a ? <span className="stt-lv" style={{ background: "#dcfce7", color: "#15803d" }}>✓ اطّلعت</span> : <button className="ma-btn" style={{ padding: "4px 10px" }} onClick={() => doAck(r)}>✍️ اطّلعت</button>)}</div>
        </div>; })}</div>}
    </>}
  </div>;
}


function CvSignBox({ T, E, me }) {
  const [sg, setSg] = useState(null); const [pad, setPad] = useState(false); const [cf, setCf] = useState({});
  useEffect(() => { Promise.all([maGet(`${CV_SIG}/${T.tk}`), maGet(HFX_CFG)]).then(([a, c]) => { setSg(ptObj(a)); setCf(ptObj(c)); }); }, [T.tk]);
  if (!sg || !sg.req) return null;
  const signed = !!sg.sig;
  const save = async sig => { const v = { ...sg, sig, at: Date.now(), n: me.name }; delete v.seenA; const ok = await maPut(`${CV_SIG}/${T.tk}`, v); if (ok) { setSg(v); alert("✅ تم توقيعك على خلاصة الزيارات وأُبلغت الإدارة"); } else alert("تعذّر الحفظ — تحقق من الاتصال"); };
  return <div className="ma-card p-4 grid gap-2" style={{ border: `2px solid ${signed ? "#86efac" : "#fca5a5"}`, background: signed ? "#f0fdf4" : "linear-gradient(135deg,#fef2f2,#fff)" }}>
    <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 16, color: signed ? "#15803d" : "#b91c1c" }}>{signed ? "✍️ وقّعت على خلاصة زياراتك الصفية" : "🔴 مطلوب توقيعك على خلاصة الزيارات الصفية"}</b>{signed && <img src={sg.sig} alt="" style={{ height: 34, background: "#fff", borderRadius: 6 }} />}</div>
    <div style={{ fontSize: 13, fontWeight: 700, color: "#475569" }}>{signed ? `بتاريخ ${maHijri(new Date(sg.at))} — يظهر توقيعك في النسخة المطبوعة لدى الإدارة.` : "اطّلع على الخلاصة ثم وقّع بإصبعك — تُبلَّغ الإدارة فور توقيعك."}</div>
    <div className="flex gap-2 flex-wrap"><button className="ma-btn" onClick={() => pxOpen(cvTeacherHtml(T, E, sg, cf), "خلاصة زياراتي الصفية")}>👁 عرض الخلاصة وطباعتها</button>{!signed && <button className="ma-btn pri" onClick={() => setPad(true)}>✍️ التوقيع الآن</button>}</div>
    {pad && <HfxSigPad title="توقيعك على خلاصة الزيارات الصفية" onCancel={() => setPad(false)} onDone={sig => { setPad(false); save(sig); }} />}
  </div>;
}

function ObsSheet({ e, prev }) {
  const [all, setAll] = useState(false);
  return (
    <div className="grid gap-2">
      <style>{OB_CSS}</style>
      <CvQuick e={e} ro />
      <label style={{ fontSize: 12, fontWeight: 800, display: obIsS3(e) ? "none" : "flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={all} onChange={ev => setAll(ev.target.checked)} />إظهار المشاهدات غير المرصودة أيضاً</label>
      {obFormOf(e).map((g, gi) => (
        <div key={gi} className="grid gap-2">
          <div className="ob-band" style={{ background: `linear-gradient(135deg,${OB_GC[gi]},#4c1d95)`, fontSize: 12.5 }}><span>{g.ic}</span><span>{obIsS3(e) ? "المجال" : "المؤشر"} {maAr(gi + 1)}: {g.t}</span></div>
          {g.items.map(it => { const x = obIt(e, it.n); const on = obEvOn(e, it.n); const pl = prev ? +obIt(prev, it.n).lv || 0 : 0; const l = +x.lv || 0; return (
            <div key={it.n} className="ob-item">
              <div className="hd"><span className="no">{maAr(obNo(it))}</span><span style={{ flex: 1 }}>{it.t}</span>{obLvPill(l)}{pl && l && pl !== l ? <b style={{ color: l > pl ? "#15803d" : "#b91c1c" }}>{l > pl ? "▲" : "▼"}</b> : null}</div>
              <div className="ob-ev">{it.ev.map((t, j) => on.includes(j) || all ? <div key={j} style={{ display: "flex", gap: 8, fontSize: 12.5, fontWeight: 700, padding: "5px 10px", borderRadius: 10, background: on.includes(j) ? "#ecfdf5" : "#f8fafc", color: on.includes(j) ? "#065f46" : "#94a3b8" }}><span>{on.includes(j) ? "✅" : "▫️"}</span><span>{t}</span></div> : null)}{it.ev.length > 0 && !on.length && !all && <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 700, padding: "0 10px" }}>لم تُرصد مشاهدات</div>}</div>
              {x.nt && <div style={{ margin: "0 12px 12px", fontSize: 12.5, fontWeight: 800, background: "#fff7ed", borderRadius: 10, padding: "6px 10px" }}>📝 {x.nt}</div>}
            </div>); })}
        </div>))}
    </div>
  );
}

function CvAlert({ T, E }) {
  const [now, setNow] = useState(new Date()); const [on, setOn] = useState(() => { try { return localStorage.getItem("cv-alarm") === "1"; } catch { return false; } });
  const [lead, setLead] = useState(() => { try { return +localStorage.getItem("cv-lead") || 15; } catch { return 15; } });
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  const k = maKey(now); const tm = new Date(now); tm.setDate(tm.getDate() + 1); const kT = maKey(tm);
  const up = T.vis.filter(r => cvTotal(ptObj(E[r.v])) == null && !maOff(r.date) && (r.date === k || r.date === kT)).sort((a, b) => a.date.localeCompare(b.date))[0];
  const at = up ? cvAt(up) : null; const left = at ? Math.round((at - now) / 1000) : null;
  useEffect(() => {
    if (!on || !up || left == null) return;
    const key = `cv-rang-${up.id}-${up.date}`; let rang = null; try { rang = localStorage.getItem(key); } catch {}
    const fire = (tag, msg) => { if (rang && rang.includes(tag)) return; cvChime(3); try { if ("Notification" in window && Notification.permission === "granted") new Notification("🎯 زيارة صفية", { body: msg, tag: key + tag }); } catch {} try { localStorage.setItem(key, (rang || "") + tag); } catch {} rang = (rang || "") + tag; };
    if (left <= lead * 60 && left > 0) fire("L", `استعد — زيارتك بعد ${Math.ceil(left / 60)} دقيقة: الحصة ${up.p} • ${cvCls(up.c)}`);
    if (left <= 0 && left > -300) fire("N", `بدأت الآن حصة الزيارة: الحصة ${up.p} • ${cvCls(up.c)}`);
  }, [left, on, lead, up && up.id]);
  if (!up) return null;
  const enable = () => { cvChime(1); setOn(true); try { localStorage.setItem("cv-alarm", "1"); } catch {} try { if ("Notification" in window && Notification.permission === "default") Notification.requestPermission().catch(() => {}); } catch {} };
  const off = () => { setOn(false); try { localStorage.setItem("cv-alarm", "0"); } catch {} };
  const isToday = up.date === k; const soon = left != null && left <= lead * 60 && left > -45 * 60;
  const fmt = s => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? `${h}:` : "") + `${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}`; };
  const bg = !isToday ? "linear-gradient(135deg,#0369a1,#0891b2)" : soon ? "linear-gradient(135deg,#c2410c,#ea580c 55%,#f59e0b)" : "linear-gradient(135deg,#7c2d12,#c2410c 60%,#f59e0b)";
  return (
    <div className="cv-alert" style={{ background: bg, animation: isToday ? undefined : "none" }}>
      <style>{CV_ALERT_CSS}</style>
      <div className="flex items-center gap-3 flex-wrap" style={{ position: "relative", zIndex: 1 }}>
        <span className="bell">{isToday ? (soon ? "⏰" : "🔔") : "📣"}</span>
        <div style={{ flex: "1 1 220px", minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 900, opacity: .9 }}>{isToday ? (left != null && left <= 0 ? "🎯 حصة الزيارة الآن" : "⚡ استعد — زيارة صفية قادمة اليوم") : "📌 تذكير: زيارة صفية غداً"}</div>
          <div style={{ fontSize: 19, fontWeight: 900 }}>الزيارة {CV_VN[up.v - 1]} • الحصة {up.p}</div>
          <div style={{ fontSize: 13, fontWeight: 800 }}>{maDay(maDate(up.date))} {cvHij(up.hij)}{up.tm ? ` • ${cvTm(up.tm)}` : ""} • {cvCls(up.c)}</div>
          <div style={{ fontSize: 12, fontWeight: 700, opacity: .9, marginTop: 4 }}>💡 جهّز: عنوان الدرس والتاريخ على السبورة • الوسيلة • سجل التقويم وكشف المتابعة</div>
        </div>
        {isToday && left != null && left > 0 && <div style={{ textAlign: "center", background: "rgba(0,0,0,.18)", borderRadius: 18, padding: "8px 14px" }}><div style={{ fontSize: 11.5, fontWeight: 800 }}>يبدأ بعد</div><div className="clk">{fmt(left)}</div></div>}
      </div>
      <div className="flex gap-2 items-center flex-wrap mt-3" style={{ position: "relative", zIndex: 1 }}>
        {on ? <button className="ma-btn" style={{ background: "rgba(255,255,255,.2)", color: "#fff", borderColor: "rgba(255,255,255,.4)" }} onClick={off}>🔔 التنبيه مفعّل — إيقاف</button> : <button className="ma-btn" style={{ background: "#fff", color: "#c2410c", border: "none", fontWeight: 900 }} onClick={enable}>🔔 فعّل التنبيه بالنغمة</button>}
        <label style={{ fontSize: 12.5, fontWeight: 800 }}>نبّهني قبل <select value={lead} onChange={e => { setLead(+e.target.value); try { localStorage.setItem("cv-lead", e.target.value); } catch {} }} style={{ borderRadius: 8, border: "none", fontFamily: "inherit", fontWeight: 900, padding: "2px 6px" }}>{[5, 10, 15, 30, 60].map(n => <option key={n} value={n}>{maAr(n)} دقيقة</option>)}</select></label>
        <button className="ma-btn" style={{ background: "rgba(255,255,255,.15)", color: "#fff", borderColor: "rgba(255,255,255,.35)" }} onClick={() => cvChime(1)}>🎵 تجربة النغمة</button>
        {on && <span style={{ fontSize: 11, fontWeight: 700, opacity: .9 }}>أبقِ هذه الصفحة مفتوحة ليعمل التنبيه</span>}
      </div>
    </div>
  );
}

function TeacherVisitsView({ me }) {
  const [D, setD] = useState(null); const [open, setOpen] = useState(null); const [rep, setRep] = useState({}); const [msg, setMsg] = useState(""); const [pp, setPp] = useState(null); useCvFlush(); const [tn, setTn] = useState(null); const [nm, setNm] = useState({ type: "note", text: "", vid: "" });
  useEffect(() => { (async () => setD(await cvLoad()))(); }, []);
  if (!D) return <div className="ma-card p-10 text-center font-bold text-gray-400">⏳</div>;
  const TS = cvTeachers(D.plan);
  const T = cvMineT(TS, D.cfg.links, me);
  if (!T) return <div className="ma-card p-8 text-center"><div style={{ fontSize: 40 }}>🔎</div><b>لا توجد زيارات صفية مجدولة باسمك</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700, marginTop: 6 }}>إذا كان اسمك في جدول الزيارات فيرجى مراجعة الإدارة لربط حسابك</div></div>;
  const E = ptObj(D.ev[T.tk]); const k = maKey(new Date());
  const next = T.vis.find(r => r.date >= k && !ptObj(E[r.v]).fin);
  const ack = async (v) => { const e = ptObj(E[v]); const nv = { ...e, ack: Date.now(), reply: rep[v] != null ? rep[v] : e.reply || "" }; const ok = await cvPatch({ [`${CV_EVAL}/${T.tk}/${v}/ack`]: nv.ack, [`${CV_EVAL}/${T.tk}/${v}/reply`]: nv.reply }); setD(d => ({ ...d, ev: { ...d.ev, [T.tk]: { ...E, [v]: nv } } })); setMsg(ok ? "✍️ تم تسجيل اطلاعك — شكراً لك" : "📱 حُفظ على جهازك وسيُرسل عند عودة الاتصال"); setTimeout(() => setMsg(""), 3000); };
  const dd = next ? cvDays(next.date) : null;
  const pubE = { 1: E[1] && E[1].pub ? E[1] : {}, 2: E[2] && E[2].pub ? E[2] : {}, 3: E[3] && E[3].pub ? E[3] : {} };
  const ovs = [1, 2, 3].map(v => pubE[v].pub ? obOverall(pubE[v]) : null);
  const fin = ptObj(E.final); const gen = ptObj(D.cfg.gen);
  return (
    <div className="grid gap-3" dir="rtl">
      <style>{IN_CSS + CV_CSS + OB_CSS}</style>
      <div className="in-hero" style={{ background: "linear-gradient(135deg,#4c1d95,#7c3aed 50%,#db2777)" }}>
        <div style={{ position: "relative", zIndex: 1 }} className="flex items-center gap-4 flex-wrap">
          <div style={{ flex: "1 1 240px", minWidth: 0 }}><div style={{ fontSize: 13, fontWeight: 800, opacity: .85 }}>🔭 رصد الملاحظات الصفية — ١٤٤٨هـ</div><div style={{ fontSize: 22, fontWeight: 900 }}>أ. {T.name}</div><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{T.s}</div>
            <div className="flex gap-1 flex-wrap mt-2">{T.vis.map((r, i) => <span key={i} className="ob-pill" style={{ background: "rgba(255,255,255,.18)", color: "#fff" }}>الزيارة {CV_VN[i]}: {ovs[i] ? `${ovs[i][3]} ${ovs[i][0]}` : ptObj(E[r.v]).fin ? "منفذة" : "⏳"}</span>)}</div></div>
          {next && <div style={{ background: "rgba(255,255,255,.14)", borderRadius: 20, padding: "12px 18px", textAlign: "center", minWidth: 190 }}><div style={{ fontSize: 12, fontWeight: 800, opacity: .9 }}>الزيارة {CV_VN[next.v - 1]} {dd === 0 ? "اليوم" : "بعد"}</div>{dd > 0 && <div className="cv-cd">{maAr(dd)}<small style={{ fontSize: 16 }}> {dd === 1 ? "يوم" : dd === 2 ? "يومين" : dd <= 10 ? "أيام" : "يوماً"}</small></div>}{dd === 0 && <div className="cv-cd">📌</div>}<div style={{ fontSize: 12.5, fontWeight: 800 }}>{maDay(maDate(next.date))} {cvHij(next.hij)}</div><div style={{ fontSize: 12, fontWeight: 700, opacity: .9 }}>الحصة {next.p}{next.tm ? ` (${cvTm(next.tm)})` : ""} • {cvCls(next.c)}</div></div>}
        </div>
      </div>
      <CvSignBox T={T} E={E} me={me} />
      <CvAlert T={T} E={E} />
      {fin.pub ? <div className="ma-card p-4" style={{ background: "linear-gradient(135deg,#fdf4ff,#ecfdf5)", border: "2px solid #c4b5fd" }}><div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 16, color: "#6d28d9" }}>🏁 التقييم النهائي</b>{fin.lv ? obLvPill(+fin.lv, true) : null}</div><div style={{ fontSize: 14, fontWeight: 700, lineHeight: 2.1, whiteSpace: "pre-wrap", marginTop: 6 }}>{fin.txt}</div></div> : null}
      {gen.pub && gen.txt ? <div className="ma-card p-4" style={{ borderRight: "5px solid #7c3aed" }}><b style={{ color: "#6d28d9" }}>📢 ملاحظات عامة للزملاء</b><div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 2, whiteSpace: "pre-wrap", marginTop: 4 }}>{gen.txt}</div></div> : null}
      <div className="cv-tl">{T.vis.map(r => { const raw = ptObj(E[r.v]); const g = raw.pub ? obOverall(raw) : null; const st = raw.fin && !raw.pub ? ["wait", "🕓 نُفذت — بانتظار الاعتماد", "#b45309", "#fef3c7"] : cvStatus(r, raw); return (
        <div key={r.v} className="cv-vis" style={{ "--c": g ? g[1] : st[2], borderColor: open === r.v ? "#7c3aed" : "#eef2f6" }}>
          <div className="flex items-center justify-between gap-2"><b style={{ fontSize: 15 }}>الزيارة {CV_VN[r.v - 1]}</b><span className="in-fl" style={{ background: st[3], color: st[2] }}>{st[1]}</span></div>
          <div style={{ fontSize: 13, fontWeight: 800, marginTop: 8 }}>📅 {maDay(maDate(r.date))} {cvHij(r.hij)}</div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>⏰ الحصة {r.p}{r.tm ? ` (${cvTm(r.tm)})` : ""} • 🏫 {cvCls(r.c)}</div>
          {r.date > k && !raw.fin && cvDays(r.date) <= 60 && <div style={{ fontSize: 12, fontWeight: 900, color: "#0369a1", marginTop: 4 }}>⏳ بعد {maAr(cvDays(r.date))} يوم</div>}
          {r.moved && <div style={{ fontSize: 11.5, fontWeight: 800, color: "#7c3aed", marginTop: 4 }}>🔁 مؤجلة من {maDay(maDate(r.moved))}</div>}
          {r.req && r.req.st === "new" && <div className="in-fl" style={{ background: "#fef3c7", color: "#92400e", marginTop: 6 }}>⏳ طلب التأجيل قيد المراجعة</div>}
          {r.req && r.req.st === "ok" && <div className="in-fl" style={{ background: "#dcfce7", color: "#15803d", marginTop: 6 }}>✅ قُبل التأجيل</div>}
          {r.req && r.req.st === "no" && <div className="in-fl" style={{ background: "#fee2e2", color: "#b91c1c", marginTop: 6 }}>❌ لم يُقبل التأجيل{r.req.note ? ` — ${r.req.note}` : ""}</div>}
          {r.tn && <div style={{ fontSize: 12, fontWeight: 700, background: "#f0fdfa", borderRadius: 10, padding: "5px 8px", marginTop: 6 }}>🗒️ ملاحظتك للزائر: {r.tn}</div>}
          {!raw.fin && r.date >= k && <div className="flex gap-1 flex-wrap" style={{ marginTop: 8 }}>{!(r.req && r.req.st === "new") && <button className="ma-btn" style={{ padding: "4px 12px", fontSize: 12 }} onClick={() => setPp({ r, reason: "", pref: "" })}>⏸️ طلب تأجيل</button>}<button className="ma-btn" style={{ padding: "4px 12px", fontSize: 12 }} onClick={() => setTn({ r, text: r.tn || "" })}>🗒️ {r.tn ? "تعديل الملاحظة" : "ملاحظة للزائر"}</button></div>}
          {raw.pub ? <div className="flex items-center gap-2 mt-3 flex-wrap">{g ? obLvPill(g[4], true) : <span className="ob-pill" style={{ background: "#ede9fe", color: "#6d28d9" }}>رُصد {maAr(obProg(raw))}/{maAr(obItemsOf(raw).length)}</span>}<button className="ma-btn" style={{ padding: "4px 12px" }} onClick={() => setOpen(open === r.v ? null : r.v)}>{open === r.v ? "▲ إخفاء" : "👁 عرض الرصد"}</button>{raw.ack ? <span className="in-fl" style={{ background: "#dcfce7", color: "#15803d" }}>✓ اطّلعت</span> : <span className="in-fl" style={{ background: "#fee2e2", color: "#b91c1c" }}>● جديد</span>}</div> : null}
        </div>); })}</div>
      {tn && <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }} onClick={() => setTn(null)}><div className="ma-card p-4 grid gap-3" style={{ width: "min(520px,100%)" }} onClick={ev => ev.stopPropagation()}>
        <b style={{ fontSize: 16 }}>🗒️ ملاحظة للزائر — الزيارة {CV_VN[tn.r.v - 1]}</b>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>مثال: عنوان الدرس، الاستراتيجية التي ستطبقها، أو أي ظرف في الفصل تود أن يعرفه الزائر</div>
        <div className="flex gap-1 flex-wrap">{["عنوان الدرس: ", "سأطبق استراتيجية: ", "الحصة تطبيقية / عملية", "لدي اختبار قصير في الحصة", "الفصل في معمل / مصادر التعلم"].map(x => <button key={x} className="cv-chip" onClick={() => setTn({ ...tn, text: (tn.text ? tn.text + " • " : "") + x })}>＋ {x}</button>)}</div>
        <textarea className="ma-inp" style={{ minHeight: 80, height: "auto", padding: 10 }} value={tn.text} onChange={ev => setTn({ ...tn, text: ev.target.value })} />
        <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setTn(null)}>إلغاء</button><button className="ma-btn pri" onClick={async () => { const t = tn.text.trim().slice(0, 500); const ok = await maPut(`${CV_PLAN}/${tn.r.id}/tn`, t || null); if (ok) setD(d => ({ ...d, plan: { ...d.plan, [tn.r.id]: { ...d.plan[tn.r.id], tn: t } } })); setTn(null); setMsg(ok ? "✅ وصلت ملاحظتك للزائر" : "⚠️ تعذّر الحفظ"); setTimeout(() => setMsg(""), 3000); }}>💾 حفظ</button></div>
      </div></div>}
      {pp && <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }} onClick={() => setPp(null)}><div className="ma-card p-4 grid gap-3" style={{ width: "min(520px,100%)", maxHeight: "90vh", overflow: "auto" }} onClick={ev => ev.stopPropagation()}>
        <b style={{ fontSize: 16 }}>⏸️ طلب تأجيل الزيارة {CV_VN[pp.r.v - 1]}</b>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>الموعد الحالي: {maDay(maDate(pp.r.date))} {cvHij(pp.r.hij)} • الحصة {pp.r.p}</div>
        <div className="flex gap-1 flex-wrap">{["ظرف صحي", "ظرف عائلي", "مهمة رسمية / تكليف", "اختبار أو نشاط للفصل", "دورة تدريبية"].map(x => <button key={x} className="cv-chip" style={pp.reason === x ? { background: "#0f766e", color: "#fff" } : null} onClick={() => setPp({ ...pp, reason: x })}>{x}</button>)}</div>
        <textarea className="ma-inp" style={{ minHeight: 60, height: "auto", padding: 10 }} placeholder="اكتب السبب أو تفاصيل الظرف" value={pp.reason} onChange={ev => setPp({ ...pp, reason: ev.target.value })} />
        <div style={{ fontSize: 12.5, fontWeight: 900 }}>📅 اليوم المقترح من أيام التعويض (اختياري):</div>
        <div className="flex gap-1 flex-wrap">{D.cfg.comp.filter(c => c[0] > k).slice(0, 12).map(c => <button key={c[0]} className="cv-chip" style={pp.pref === c[0] ? { background: "#0f766e", color: "#fff" } : null} onClick={() => setPp({ ...pp, pref: pp.pref === c[0] ? "" : c[0] })}>{maDay(maDate(c[0]))} {cvHij(c[1])}</button>)}</div>
        <div className="flex gap-2 justify-end"><button className="ma-btn" onClick={() => setPp(null)}>إلغاء</button><button className="ma-btn pri" onClick={async () => { if (!pp.reason.trim()) { alert("اذكر سبب التأجيل"); return; } const c = D.cfg.comp.find(x => x[0] === pp.pref); const req = { at: Date.now(), reason: pp.reason.trim().slice(0, 400), pref: c ? c : null, st: "new", by: me.name }; const ok = await maPut(`${CV_PLAN}/${pp.r.id}/req`, req); if (ok) setD(d => ({ ...d, plan: { ...d.plan, [pp.r.id]: { ...d.plan[pp.r.id], req } } })); setPp(null); setMsg(ok ? "📨 أُرسل طلب التأجيل للإدارة" : "⚠️ تعذّر الإرسال"); setTimeout(() => setMsg(""), 3000); }}>📨 إرسال الطلب</button></div>
      </div></div>}
      {open && pubE[open] && pubE[open].pub && (() => { const e = pubE[open]; const prev = open > 1 && pubE[open - 1].pub ? pubE[open - 1] : null; const hd = ptObj(e.hd); return (
        <div className="ma-card p-4 grid gap-3" style={{ borderTop: "5px solid #7c3aed" }}>
          <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 16 }}>🔭 رصد الزيارة {CV_VN[open - 1]}</b>{e.by ? <small style={{ color: "#64748b", fontWeight: 800 }}>— الزائر: {e.by}</small> : null}{obOverall(e) ? obLvPill(obOverall(e)[4], true) : null}</div>
          {(hd.topic || hd.rank) && <div className="flex gap-2 flex-wrap" style={{ fontSize: 12.5, fontWeight: 800 }}>{hd.topic && <span className="ob-pill" style={{ background: "#faf5ff", color: "#6d28d9" }}>📖 {hd.topic}</span>}{hd.rank && <span className="ob-pill" style={{ background: "#faf5ff", color: "#6d28d9" }}>🎖️ {hd.rank}</span>}{hd.n && <span className="ob-pill" style={{ background: "#f1f5f9", color: "#334155" }}>👥 {hd.n} طالب{hd.abs ? ` • غياب ${hd.abs}` : ""}</span>}</div>}
          <ObsSheet e={e} prev={prev} />
          {[["str", "💪 أبرز نقاط القوة", "#15803d"], ["imp", "🛠️ جوانب تحتاج إلى تطوير", "#b45309"], ["rec", "🧭 التوصيات والتوجيهات", "#1d4ed8"]].map(([f, l, c]) => e[f] ? <div key={f} style={{ borderRight: `4px solid ${c}`, background: c + "0f", borderRadius: 12, padding: "8px 12px" }}><b style={{ color: c }}>{l}</b><div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 2 }}>{e[f]}</div></div> : null)}
          {e.vnote && <div style={{ borderRight: "4px solid #0f766e", background: "#ecfdf5", borderRadius: 12, padding: "8px 12px" }}><b style={{ color: "#0f766e" }}>👔 ملاحظة الزائر</b><div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 2, whiteSpace: "pre-wrap" }}>{e.vnote}</div></div>}
          <div className="grid gap-2" style={{ background: "#f8fafc", borderRadius: 14, padding: 12 }}><b style={{ fontSize: 13.5 }}>💬 المحادثة مع الزائر</b><CvThread tk={T.tk} v={open} who="t" name={T.name} ev={e} onAdd={m => setD(d => { const x = ptObj(ptObj(d.ev[T.tk])[open]); return { ...d, ev: { ...d.ev, [T.tk]: { ...ptObj(d.ev[T.tk]), [open]: { ...x, thr: { ...ptObj(x.thr), [m.id]: m } } } } }; })} /></div>
          <button className="ma-btn" style={{ justifySelf: "start" }} onClick={() => obPrintTeacher(T, { ...D, ev: { ...D.ev, [T.tk]: { ...pubE } } }, TS.indexOf(T), { pubOnly: true, only: open })}>🖨️ طباعة استمارة هذه الزيارة</button>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}><CvImgs tk={T.tk} v={open} who="a" canEdit={false} title="صور الزائر" /><CvImgs tk={T.tk} v={open} who="t" canEdit title="صوري (شواهد الحصة)" /></div>
          <div className="grid gap-2" style={{ background: "#f8fafc", borderRadius: 14, padding: 12 }}><b style={{ fontSize: 13.5 }}>✍️ تأملك في الزيارة (اختياري) وتأكيد الاطلاع</b><textarea className="ma-inp" style={{ minHeight: 70, height: "auto", padding: 10 }} value={rep[open] != null ? rep[open] : e.reply || ""} onChange={ev => setRep({ ...rep, [open]: ev.target.value })} placeholder="مثال: سأعمل على تفعيل التقويم الذاتي وتقويم الأقران في الدروس القادمة…" />
            <div className="flex gap-2 items-center flex-wrap"><button className="ma-btn pri" onClick={() => ack(open)}>{e.ack ? "💾 تحديث" : "✍️ اطّلعت على الرصد"}</button>{e.ack && <span className="in-fl" style={{ background: "#dcfce7", color: "#15803d" }}>✓ اطّلعت {ptWhen(e.ack)}</span>}</div></div>
        </div>); })()}
      {(() => { const my = ptVals(D.msgs).filter(m => m.tk === T.tk).sort((a, b) => b.at - a.at); const send = async () => { const t = nm.text.trim(); if (!t) { alert("اكتب الملاحظة أو الطلب"); return; } const id = "m" + Date.now().toString(36); const v = { id, tk: T.tk, name: T.name, type: nm.type, text: t.slice(0, 800), vid: nm.vid || "", at: Date.now(), st: "new" }; const ok = await maPut(`${CV_MSG}/${id}`, v); if (ok) { setD(d => ({ ...d, msgs: { ...d.msgs, [id]: v } })); setNm({ type: "note", text: "", vid: "" }); } setMsg(ok ? "📨 وصلت رسالتك للإدارة" : "⚠️ تعذّر الإرسال"); setTimeout(() => setMsg(""), 3000); }; return (
        <div className="ma-card p-4 grid gap-3"><b style={{ fontSize: 15 }}>💬 ملاحظة أو طلب للإدارة</b>
          <div className="flex gap-1 flex-wrap">{CV_MT.map(([k2, ic, l]) => <button key={k2} className="cv-chip" style={nm.type === k2 ? { background: "#0f766e", color: "#fff" } : null} onClick={() => setNm({ ...nm, type: k2 })}>{ic} {l}</button>)}</div>
          <select className="ma-inp" style={{ maxWidth: 320 }} value={nm.vid} onChange={e => setNm({ ...nm, vid: e.target.value })}><option value="">بخصوص: عام</option>{T.vis.map(r => <option key={r.id} value={r.id}>الزيارة {CV_VN[r.v - 1]} — {maDay(maDate(r.date))} {cvHij(r.hij)}</option>)}</select>
          <textarea className="ma-inp" style={{ minHeight: 80, height: "auto", padding: 10 }} placeholder="اكتب ملاحظتك أو طلبك…" value={nm.text} onChange={e => setNm({ ...nm, text: e.target.value })} />
          <button className="ma-btn pri" style={{ justifySelf: "start" }} onClick={send}>📨 إرسال</button>
          {my.map(m => <div key={m.id} style={{ borderRight: `4px solid ${m.st === "done" ? "#15803d" : "#f59e0b"}`, background: "#f8fafc", borderRadius: 12, padding: "8px 12px" }}><div className="flex gap-2 flex-wrap items-center" style={{ fontSize: 12, fontWeight: 800 }}><span>{cvMt(m.type)[1]} {cvMt(m.type)[2]}</span><span className="in-fl" style={{ background: m.st === "done" ? "#dcfce7" : "#fef3c7", color: m.st === "done" ? "#15803d" : "#92400e" }}>{m.st === "done" ? "✅ تم الرد" : "⏳ قيد المراجعة"}</span><span style={{ marginRight: "auto", color: "#94a3b8" }}>{ptWhen(m.at)}</span></div><div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 4, whiteSpace: "pre-wrap" }}>{m.text}</div>{m.reply && <div style={{ fontSize: 13, fontWeight: 800, color: "#0f766e", marginTop: 6, background: "#ecfdf5", borderRadius: 10, padding: "6px 10px" }}>↩️ رد الإدارة: {m.reply}</div>}</div>)}
        </div>); })()}
      <div className="ma-card p-4"><b style={{ fontSize: 15 }}>📚 بطاقة الملاحظة الصفية — اطّلع على المؤشرات والمشاهدات قبل الزيارة</b><div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>١٢ مؤشراً • ١٧ عنصراً • يرصد الزائر المشاهدات الدالة ومستوى التحقق لكل عنصر (بدون درجات)</div>
        <div className="grid gap-2 mt-3">{OB_FORM.map((g, gi) => <details key={gi} style={{ borderRadius: 14, border: "1.5px solid #ede9fe", overflow: "hidden" }}><summary className="ob-band" style={{ background: `linear-gradient(135deg,${OB_GC[gi]},#4c1d95)`, cursor: "pointer", listStyle: "none", borderRadius: 0 }}><span>{g.ic}</span><span>المؤشر {maAr(gi + 1)}: {g.t}</span></summary><div className="grid gap-2 p-3">{g.items.map(it => <div key={it.n}><b style={{ fontSize: 13 }}>{maAr(it.n)}. {it.t}</b><ul style={{ margin: "4px 18px 0 0", fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>{it.ev.map((x, j) => <li key={j}>☐ {x}</li>)}</ul></div>)}</div></details>)}</div>
        <div className="flex gap-1 flex-wrap mt-3">{[4, 3, 2, 1].map(l => <span key={l}>{obLvPill(l)}</span>)}</div></div>
      <button className="ma-btn" style={{ justifySelf: "start" }} onClick={() => obPrintTeacher(T, { ...D, ev: { ...D.ev, [T.tk]: { ...pubE, final: fin.pub ? fin : {} } } }, TS.indexOf(T), { pubOnly: true })}>🖨️ طباعة تقريري</button>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}


async function tpDownloadPdf(p, pages, onProg) { await new Promise((ok, no) => { if (window.jspdf && window.jspdf.jsPDF) return ok(); const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"; s.onload = ok; s.onerror = () => no(new Error("تعذّر تحميل مكتبة PDF")); document.head.appendChild(s); });
  const J = window.jspdf.jsPDF; const L = (pages || []).filter(Boolean); if (!L.length) throw new Error("لا توجد صفحات");
  const dim = src => new Promise(r => { const im = new Image(); im.onload = () => r([im.naturalWidth || 1, im.naturalHeight || 1]); im.onerror = () => r([210, 297]); im.src = src; });
  let pdf = null; for (let i = 0; i < L.length; i++) { onProg && onProg(i + 1, L.length); const [w, h] = await dim(L[i]); const pw = 210, ph = Math.round(210 * h / w * 100) / 100; const o = pw > ph ? "landscape" : "portrait";
    if (!pdf) pdf = new J({ unit: "mm", format: [pw, ph], orientation: o, compress: true }); else pdf.addPage([pw, ph], o);
    pdf.addImage(L[i], /^data:image\/png/.test(L[i]) ? "PNG" : "JPEG", 0, 0, pw, ph, undefined, "FAST"); }
  const nm = String(p.title || "الخطة الفصلية").replace(/[\\/:*?"<>|]+/g, " ").trim().slice(0, 90) + ".pdf";
  const a = document.createElement("a"); a.href = URL.createObjectURL(pdf.output("blob")); a.download = nm; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); return nm; }

function TermPlanPage() {
  const [L, setL] = useState(null); const [ed, setEd] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [view, setView] = useState(null); const fileRef = useRef(null);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  const load = async () => setL(ptVals(await maGet(TP_NODE)).sort((a, b) => (b.pubAt || b.at) - (a.pubAt || a.at)));
  useEffect(() => { load(); }, []);
  const toLocal = t => { const d = new Date(t || Date.now()); const z = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`; };
  const newPlan = () => setEd({ id: "tp" + Date.now().toString(36), title: "الخطة الفصلية — الفصل الدراسي الأول ١٤٤٨هـ", term: "الفصل الدراسي الأول", desc: "", goals: "", theme: "teal", pubAt: Date.now(), show: 1, pages: 0, _imgs: null, isNew: true });
  const edit = async (p) => { setBusy("تحميل…"); const imgs = maArr(await maGet(`${TP_PG}/${p.id}`)).filter(Boolean); setBusy(""); setEd({ ...p, _imgs: imgs, _dirty: false }); };
  const onPdf = async e => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; try { setBusy("تحميل قارئ PDF…"); const r = await tpPdfToImages(f, (i, n) => setBusy(`تحويل الصفحة ${maAr(i)} من ${maAr(n)}…`)); setEd(x => ({ ...x, _imgs: r.imgs, _dirty: true, src: f.name })); setBusy(""); toast(`✅ تحوّل الملف إلى ${maAr(r.imgs.length)} صفحة${r.total > r.imgs.length ? ` (أول ${maAr(r.imgs.length)} من ${maAr(r.total)})` : ""}`); } catch (err) { setBusy(""); alert("تعذّر قراءة ملف PDF: " + (err?.message || err)); } };
  const save = async () => {
    if (!ed.title.trim()) { alert("اكتب عنوان الخطة"); return; }
    if (!(ed._imgs && ed._imgs.length) && !ed.pages) { alert("ارفع ملف PDF للخطة"); return; }
    const meta = { id: ed.id, title: ed.title.trim(), term: ed.term || "", desc: ed.desc || "", goals: ed.goals || "", theme: ed.theme || "teal", pubAt: ed.pubAt || Date.now(), show: ed.show ? 1 : 0, at: ed.at || Date.now(), upd: Date.now(), pages: ed._imgs ? ed._imgs.length : ed.pages, src: ed.src || "" };
    if (ed._dirty && ed._imgs) {
      try { await fetch(`${FIREBASE_URL}/school/${TP_PG}/${ed.id}.json`, { method: "DELETE" }); } catch {}
      for (let k = 0; k < ed._imgs.length; k++) { setBusy(`رفع الصفحة ${maAr(k + 1)} من ${maAr(ed._imgs.length)}…`); const ok = await maPut(`${TP_PG}/${ed.id}/${k}`, ed._imgs[k]); if (!ok) { setBusy(""); alert(`⚠️ تعذّر رفع الصفحة ${k + 1} — تحقق من الاتصال وأعد الحفظ`); return; } }
    }
    setBusy("حفظ…"); const ok = await maPut(`${TP_NODE}/${ed.id}`, meta); setBusy("");
    if (!ok) { alert("⚠️ تعذّر الحفظ"); return; }
    toast("✅ نُشرت الخطة — أرسل الرابط لأولياء الأمور"); setEd(null); load();
  };
  const del = async (p) => { if (!window.confirm(`حذف «${p.title}»؟`)) return; try { await fetch(`${FIREBASE_URL}/school/${TP_NODE}/${p.id}.json`, { method: "DELETE" }); await fetch(`${FIREBASE_URL}/school/${TP_PG}/${p.id}.json`, { method: "DELETE" }); } catch {} load(); };
  if (view) return <div className="tp grid gap-3" dir="rtl"><style>{TP_CSS}</style><button className="tp-btn" style={{ justifySelf: "start", background: "#fff", border: "1px solid #e2e8f0" }} onClick={() => setView(null)}>→ رجوع للخطط</button><div className="flex gap-2 flex-wrap items-center"><button className="tp-btn" style={{ background: "#1e293b", color: "#fff" }} disabled={!!busy} onClick={async () => { try { const nm = await tpDownloadPdf(view.p, view.pages, (i, n) => setBusy(`⏳ تجهيز PDF — صفحة ${maAr(i)} من ${maAr(n)}`)); setBusy(""); toast("⬇️ حُفظ الملف: " + nm); } catch (e) { setBusy(""); toast("⚠️ " + (e.message || "تعذّر التحميل")); } }}>⬇️ تحميل الخطة PDF</button>{busy && <b style={{ color: "#475569" }}>{busy}</b>}</div><TpPlanView p={view.p} pages={view.pages} share={tpShare(view.p)} />{msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}</div>;
  if (ed) { const th = tpTheme(ed.theme); return (
    <div className="tp grid gap-3" dir="rtl" style={{ maxWidth: 1000, margin: "0 auto" }}>
      <style>{TP_CSS}</style>
      <div className="tp-desc grid gap-3" style={{ borderTop: `5px solid ${th[0]}` }}>
        <div className="flex items-center justify-between flex-wrap gap-2"><b style={{ fontSize: 17 }}>{ed.isNew ? "➕ خطة فصلية جديدة" : "✏️ تعديل الخطة"}</b><button className="tp-btn" style={{ background: "#f1f5f9", color: "#334155" }} onClick={() => setEd(null)}>إلغاء</button></div>
        <label style={{ fontSize: 12.5, fontWeight: 800 }}>عنوان الخطة<input className="ma-inp" value={ed.title} onChange={e => setEd({ ...ed, title: e.target.value })} /></label>
        <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
          <label style={{ fontSize: 12.5, fontWeight: 800 }}>الفصل / الفترة<input className="ma-inp" value={ed.term} onChange={e => setEd({ ...ed, term: e.target.value })} /></label>
          <label style={{ fontSize: 12.5, fontWeight: 800 }}>تاريخ ووقت النشر (يمكن أن يكون سابقاً)<input type="datetime-local" className="ma-inp" value={toLocal(ed.pubAt)} onChange={e => setEd({ ...ed, pubAt: e.target.value ? new Date(e.target.value).getTime() : Date.now() })} /></label>
        </div>
        <div style={{ fontSize: 12, fontWeight: 800, color: th[0] }}>🕒 سيظهر: {tpWhen(ed.pubAt)}</div>
        <label style={{ fontSize: 12.5, fontWeight: 800 }}>📝 نص تعريفي يشرح الخطة (يظهر أعلى الصفحة)<textarea className="ma-inp" style={{ minHeight: 110, height: "auto", padding: 10, lineHeight: 1.9 }} value={ed.desc} onChange={e => setEd({ ...ed, desc: e.target.value })} placeholder="مثال: تتضمن الخطة الفصلية توزيع الدروس والاختبارات والأنشطة خلال الفصل الدراسي، ونأمل من أولياء الأمور الاطلاع عليها ومتابعة أبنائهم…" /></label>
        <label style={{ fontSize: 12.5, fontWeight: 800 }}>🎯 أهداف الخطة (هدف في كل سطر)<textarea className="ma-inp" style={{ minHeight: 90, height: "auto", padding: 10, lineHeight: 1.9 }} value={ed.goals} onChange={e => setEd({ ...ed, goals: e.target.value })} placeholder={"تنظيم تعلم الطالب خلال الفصل\nتعريف ولي الأمر بمواعيد الاختبارات\nتعزيز الشراكة بين المدرسة والأسرة"} /></label>
        <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 12.5 }}>🎨 لون الصفحة:</b>{Object.entries(TP_THEMES).map(([k, t]) => <button key={k} onClick={() => setEd({ ...ed, theme: k })} style={{ width: 34, height: 34, borderRadius: 12, border: ed.theme === k ? "3px solid #0f172a" : "2px solid #fff", boxShadow: "0 0 0 1px #e2e8f0", background: `linear-gradient(135deg,${t[0]},${t[1]})`, cursor: "pointer" }} />)}</div>
        <div className="flex gap-2 items-center flex-wrap" style={{ background: th[2], borderRadius: 16, padding: 12 }}><input ref={fileRef} type="file" accept="application/pdf" hidden onChange={onPdf} /><button className="tp-btn" style={{ background: th[0], color: "#fff" }} disabled={!!busy} onClick={() => fileRef.current?.click()}>📄 {ed._imgs && ed._imgs.length ? "استبدال ملف PDF" : "رفع ملف PDF"}</button><span style={{ fontWeight: 800, fontSize: 13 }}>{ed._imgs && ed._imgs.length ? `✅ ${maAr(ed._imgs.length)} صفحة${ed.src ? ` — ${ed.src}` : ""}` : "لم يُرفع ملف بعد"}</span></div>
        <label style={{ fontWeight: 800, display: "flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={!!ed.show} onChange={e => setEd({ ...ed, show: e.target.checked })} />👁 ظاهرة لأولياء الأمور</label>
        <div className="flex gap-2 flex-wrap"><button className="tp-btn" style={{ background: `linear-gradient(135deg,${th[0]},${th[1]})`, color: "#fff", padding: "12px 22px" }} disabled={!!busy} onClick={save}>{busy || "💾 حفظ ونشر الخطة"}</button></div>
      </div>
      {ed._imgs && ed._imgs.length > 0 && <><b style={{ fontSize: 15 }}>👁 معاينة كما يراها ولي الأمر</b><TpPlanView p={{ ...ed, at: ed.pubAt }} pages={ed._imgs} share={null} /></>}
    </div>
  ); }
  return (
    <div className="tp grid gap-4" dir="rtl" style={{ maxWidth: 1100, margin: "0 auto", padding: "12px 6px" }}>
      <style>{TP_CSS}</style>
      <PlanViews k="t" />
      <div className="tp-hero" style={{ "--a": "#0f766e", "--b": "#0891b2" }}><div className="flex items-center gap-3 flex-wrap"><div style={{ fontSize: 40 }}>📚</div><div style={{ flex: "1 1 220px" }}><div style={{ fontSize: 23, fontWeight: 900 }}>الخطة الفصلية</div><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>ارفع ملف PDF، واكتب شرحاً وأهدافاً، ثم أرسل الرابط لأولياء الأمور — تُعرض الصفحات بحجم كبير صفحة تلو الأخرى</div></div><button className="tp-btn" style={{ background: "#fff", color: "#0f766e" }} onClick={newPlan}>➕ خطة جديدة</button></div></div>
      {busy && <div className="tp-desc text-center font-bold">{busy}</div>}
      {L === null ? <div className="tp-desc text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>⏳</div> : !L.length ? <div className="tp-desc text-center" style={{ padding: 40 }}><div style={{ fontSize: 44 }}>📄</div><b>لا توجد خطط بعد — اضغط «خطة جديدة»</b></div> :
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))" }}>{L.map(p => { const th = tpTheme(p.theme); return (
          <div key={p.id} className="tp-desc grid gap-2" style={{ borderTop: `6px solid ${th[0]}` }}>
            <div className="flex items-center gap-2"><span style={{ fontSize: 30 }}>📚</span><div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 15 }}>{p.title}</b><div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>🕒 {tpWhen(p.pubAt || p.at)}</div></div></div>
            <div className="flex gap-1 flex-wrap"><span className="pt-st" style={{ background: th[2], color: th[0] }}>📄 {maAr(p.pages || 0)} صفحة</span><span className="pt-st" style={{ background: p.show ? "#dcfce7" : "#f1f5f9", color: p.show ? "#15803d" : "#64748b" }}>{p.show ? "👁 منشورة" : "🔒 مخفية"}</span></div>
            <div className="flex gap-1 flex-wrap"><button className="tp-btn" style={{ background: th[0], color: "#fff", padding: "7px 12px" }} onClick={async () => { setBusy("تحميل…"); const pages = maArr(await maGet(`${TP_PG}/${p.id}`)).filter(Boolean); setBusy(""); setView({ p, pages }); }}>👁 عرض</button><button className="tp-btn" style={{ background: "#1e293b", color: "#fff", padding: "7px 12px" }} disabled={!!busy || !p.pages} onClick={async () => { try { setBusy("⏳ تجهيز ملف PDF…"); const pages = maArr(await maGet(`${TP_PG}/${p.id}`)).filter(Boolean); const nm = await tpDownloadPdf(p, pages, (i, n) => setBusy(`⏳ تجهيز PDF — صفحة ${maAr(i)} من ${maAr(n)}`)); setBusy(""); toast("⬇️ حُفظ الملف: " + nm); } catch (e) { setBusy(""); toast("⚠️ " + (e.message || "تعذّر التحميل")); } }}>⬇️ تحميل PDF</button><button className="tp-btn" style={{ background: "#f1f5f9", color: "#334155", padding: "7px 12px" }} onClick={() => edit(p)}>✏️ تعديل</button><a className="tp-btn" style={{ background: "#25d366", color: "#fff", padding: "7px 12px" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`📚 ${p.title} — ${SP.name}\nأولياء الأمور الكرام: يسعدنا مشاركتكم الخطة الفصلية، للاطلاع عليها:\n${tpLink(p.id)}`)}`}>💬 واتساب</a><button className="tp-btn" style={{ background: "#f1f5f9", color: "#334155", padding: "7px 12px" }} onClick={() => { try { navigator.clipboard.writeText(tpLink(p.id)); toast("📋 نُسخ الرابط"); } catch { window.prompt("انسخ الرابط:", tpLink(p.id)); } }}>🔗</button><button className="tp-btn" style={{ background: "#fff1f2", color: "#be123c", padding: "7px 12px" }} onClick={() => del(p)}>🗑</button></div>
          </div>); })}</div>}
      <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>🔗 الرابط العام لأحدث خطة: <b dir="ltr">{tpLink()}</b></div>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}


function TimetablePage({ teachers }) {
  const days = ["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس"];
  const periods = [1,2,3,4,5,6,7,8];
  const [timetable, setTimetable] = useState({});
  const [selectedTeacher, setSelectedTeacher] = useState("الكل");

  useEffect(() => {
    DB.get("school-timetable", {}).then(d => setTimetable(d||{}));
  }, []);

  const save = (t) => { setTimetable(t); DB.set("school-timetable", t); };

  const update = (day, period, value) => {
    const t = { ...timetable, [`${day}-${period}`]: value };
    save(t);
  };

  const print = () => {
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"/><title>جدول الحصص</title>
    <style>body{font-family:sans-serif;direction:rtl;padding:20px;font-size:12px;} h1{color:#0d9488;text-align:center;} table{width:100%;border-collapse:collapse;margin-top:16px;} th,td{border:1px solid #ccc;padding:8px 6px;text-align:center;} th{background:#0d9488;color:white;font-size:11px;} td{font-size:11px;} .period{background:#f0fdfa;font-weight:bold;}</style>
    </head><body><h1>🏫 جدول الحصص الأسبوعي — ${SP.name}</h1>
    <table><tr><th>الحصة</th>${days.map(d=>`<th>${d}</th>`).join("")}</tr>
    ${periods.map(p=>`<tr><td class="period">الحصة ${p}</td>${days.map(d=>`<td>${timetable[d+"-"+p]||""}</td>`).join("")}</tr>`).join("")}
    </table></body></html>`);
  };

  return (
    <div>
      <div className="page-header-bar mb-6" style={{background:"linear-gradient(135deg,#0369a1,#1e3a5f)"}}>
        <h2 className="text-2xl font-black">🗓️ جدول الحصص الأسبوعي</h2>
        <p className="opacity-80 text-sm mt-1">جدول أسبوعي قابل للتعديل والطباعة</p>
      </div>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <p className="text-sm text-gray-500 font-bold">اضغط على أي خانة لتعديلها</p>
        <button onClick={print} className={cx.btn}>🖨️ طباعة الجدول</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden shadow-sm">
          <thead>
            <tr>
              <th className="px-3 py-3 text-white text-xs font-black" style={{background:"#0d9488"}}>الحصة</th>
              {days.map(d => <th key={d} className="px-3 py-3 text-white text-xs font-black" style={{background:"#0d9488"}}>{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {periods.map(p => (
              <tr key={p} className={p%2===0?"bg-gray-50":""}>
                <td className="px-3 py-2 text-center font-black text-teal-700 text-xs border border-gray-100">{p}</td>
                {days.map(d => (
                  <td key={d} className="border border-gray-100 p-1">
                    <input value={timetable[`${d}-${p}`]||""} onChange={e => update(d,p,e.target.value)}
                      placeholder="المادة / المعلم"
                      className="w-full px-2 py-1.5 rounded-lg text-xs focus:outline-none focus:bg-teal-50 bg-transparent hover:bg-gray-50 transition-all text-center" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


const TR_LBL = (p) => { const n = String(p || "").split("/")[0]; const M = { ...(typeof BK2_LBL !== "undefined" ? BK2_LBL : {}), "school-ann-items": "الإعلانات", "school-act-items": "الأنشطة", "school-teachers": "المعلمون", "school-messages": "رسائل الأهالي", "school-surveys": "الاستبيانات", "school-attendance": "حضور المعلمين", "school-class-list": "قائمة الفصول", "school-dconduct": "متابعة السلوك اليومي", "school-dconduct-img": "صور متابعة السلوك", "school-wplan": "الخطة الأسبوعية", "school-tplan": "الخطة الفصلية", "school-pexcuses": "أعذار أولياء الأمور", "school-pnotes": "ملاحظات أولياء الأمور", "school-staff2": "الإداريون", "school-nq-ex": "اختبارات نافس", "school-nq-res": "نتائج نافس", "school-duty": "الإشراف والمناوبة", "school-license2": "الرخصة المهنية" }; return M[n] || (n.startsWith("school-cls-") ? "بيانات فصل" : n); };

const trSum = v => { if (v == null) return ""; if (typeof v !== "object") return String(v).slice(0, 140); const x = v; const t = x.title || x.name || x.t || x.sname || x.text || x.note || x.content || x.description || ""; if (t) return String(t).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 140); const n = Object.keys(x).length; return `${maAr(n)} عنصر`; };

function TrashPage() {
  const [months, setMonths] = useState(null); const [mon, setMon] = useState(""); const [L, setL] = useState(null); const [q, setQ] = useState(""); const [view, setView] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState("");
  const toast = t => { setMsg(t); clearTimeout(toast.t); toast.t = setTimeout(() => setMsg(""), 4000); };
  useEffect(() => { (async () => { let ks = []; try { const r = await fetch(`${FIREBASE_URL}/school/${TR_NODE}.json?shallow=true`); const j = await r.json(); ks = Object.keys(ptObj(j)).sort().reverse(); } catch {} setMonths(ks); if (ks[0]) setMon(ks[0]); })(); }, []);
  useEffect(() => { if (!mon) { setL([]); return; } setL(null); (async () => { const d = await maGet(`${TR_NODE}/${mon}`); setL(ptVals(d).sort((a, b) => (b.at || 0) - (a.at || 0))); })(); }, [mon]);
  const restore = async (e) => {
    if (!window.confirm(`استرجاع ${e.items.length > 1 ? maAr(e.items.length) + " عناصر" : "العنصر"} إلى «${TR_LBL(e.path)}»؟`)) return;
    setBusy(e.id); let ok = true;
    try {
      for (const it of e.items) {
        if (it.big || it.v === undefined) continue;
        if (it.k === null) {
          const cur = await maGet(e.path);
          if (cur == null) ok = (await maPut(e.path, it.v)) && ok;
          else if (trArrLike(cur) || trArrLike(it.v)) { const C = maArr(cur); const idOf = x => x && x.id != null ? String(x.id) : JSON.stringify(x); const has = new Set(C.map(idOf)); const add = maArr(it.v).filter(x => !has.has(idOf(x))); if (add.length) ok = (await maPut(e.path, [...C, ...add])) && ok; }
          else if (typeof cur === "object" && typeof it.v === "object") { const o = {}; Object.keys(it.v).forEach(k => { if (cur[k] == null) o[`${e.path}/${k}`] = it.v[k]; }); if (Object.keys(o).length) ok = (await fbPatch(o)) && ok; }
          else if (window.confirm("يوجد محتوى حالي في نفس المكان — استبداله بالنسخة المسترجعة؟ (سيُحفظ الحالي في السلة)")) ok = (await maPut(e.path, it.v)) && ok;
        } else if (it.k === "[]") {
          const C = maArr(await maGet(e.path)); const id = it.v && it.v.id != null ? String(it.v.id) : null;
          if (!(id ? C.some(x => x && String(x.id) === id) : C.some(x => JSON.stringify(x) === JSON.stringify(it.v)))) ok = (await maPut(e.path, [...C, it.v])) && ok;
        } else {
          const sub = `${e.path}/${it.k}`; const cur = await maGet(sub);
          if (cur == null || window.confirm(`يوجد محتوى حالي في «${it.k}» — استبداله؟`)) ok = (await maPut(sub, it.v)) && ok;
        }
      }
      // الإعلانات تحتاج فهرسها حتى تظهر
      const seg = e.path.split("/");
      if (seg[0] === "school-ann-items") { const ids = seg[1] ? [seg[1]] : e.items.filter(i => i.k && i.k !== "[]").map(i => i.k); for (const id of ids) await dbFirebasePut(`school-ann-meta/${id}`, { at: Date.now() }); }
      if (ok) { await maPut(`${TR_NODE}/${mon}/${e.id}/rs`, { at: Date.now(), by: trWho() || "الإدارة" }); setL(l => l.map(x => x.id === e.id ? { ...x, rs: { at: Date.now() } } : x)); }
    } catch { ok = false; }
    setBusy(""); toast(ok ? "✅ تم الاسترجاع — حدّث الصفحة لرؤيته في مكانه" : "⚠️ تعذّر الاسترجاع — تحقق من الاتصال وأعد المحاولة");
  };
  const LL = (L || []).filter(e => !q || TR_LBL(e.path).includes(q) || JSON.stringify(e.items || []).includes(q) || String(e.who || "").includes(q));
  return (
    <div className="ma pt px-2 md:px-4 py-4" dir="rtl">
      <style>{MA_CSS + PT_CSS + IN_CSS}</style>
      <div className="grid gap-4" style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="in-hero" style={{ background: "linear-gradient(135deg,#1e293b,#334155 55%,#0f766e)" }}>
          <div style={{ position: "relative", zIndex: 1 }} className="flex items-center gap-3 flex-wrap">
            <div style={{ width: 58, height: 58, borderRadius: 18, background: "rgba(255,255,255,.16)", display: "grid", placeItems: "center", fontSize: 30 }}>🗃️</div>
            <div style={{ flex: "1 1 240px", minWidth: 0 }}><div style={{ fontSize: 20, fontWeight: 900 }}>سلة المحذوفات والاسترجاع</div><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9 }}>أي شيء يُحذف أو يُستبدل في الموقع تُحفظ نسخته هنا تلقائياً قبل حذفه، ويمكن استرجاعه في أي وقت</div></div>
          </div>
        </div>
        <div className="ma-card p-3 flex gap-2 flex-wrap items-center">
          <b>📅 الشهر:</b>
          {months === null ? <span style={{ color: "#94a3b8", fontWeight: 800 }}>⏳</span> : months.length ? months.map(m => <button key={m} className={`in-chip ${mon === m ? "on" : ""}`} onClick={() => setMon(m)}>{m}</button>) : <span style={{ color: "#64748b", fontWeight: 800 }}>لا توجد محذوفات بعد</span>}
          <input className="ma-inp" style={{ width: 220, height: 36, marginRight: "auto" }} placeholder="🔍 بحث بالاسم أو العنوان" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        {L === null && <div className="ma-card p-8 text-center font-bold text-gray-400">⏳ جاري التحميل…</div>}
        {L && <div className="grid gap-2">{LL.map(e => (
          <div key={e.id} className="in-row" style={{ borderRight: `5px solid ${e.rs ? "#15803d" : e.why === "حذف" ? "#dc2626" : "#d97706"}` }}>
            <div style={{ flex: "1 1 260px", minWidth: 0 }}>
              <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 14 }}>{TR_LBL(e.path)}</b><span className="in-fl" style={{ background: e.why === "حذف" ? "#fee2e2" : "#fef3c7", color: e.why === "حذف" ? "#b91c1c" : "#92400e" }}>{e.why === "حذف" ? "🗑 حذف" : "✏️ أُزيل أثناء تعديل"}</span>{e.items && e.items.length > 1 && <span className="in-fl" style={{ background: "#f1f5f9", color: "#334155" }}>{maAr(e.items.length)} عناصر</span>}{e.rs && <span className="in-fl" style={{ background: "#dcfce7", color: "#15803d" }}>✅ مُسترجع</span>}</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "#334155", marginTop: 2 }}>{(e.items || []).slice(0, 3).map(i => trSum(i.v)).filter(Boolean).join(" • ") || "—"}</div>
              <div style={{ fontSize: 11.5, color: "#94a3b8", fontWeight: 700 }}>{ptWhen(e.at)}{e.who ? ` • ${e.who}` : ""} • {e.path}</div>
            </div>
            <div className="flex gap-1"><button className="ma-btn" onClick={() => setView(e)}>👁 عرض</button><button className="ma-btn pri" disabled={busy === e.id || e.big} onClick={() => restore(e)}>{busy === e.id ? "⏳" : "↩️ استرجاع"}</button></div>
          </div>))}
          {!LL.length && <div className="ma-card p-8 text-center" style={{ color: "#15803d", fontWeight: 900 }}>لا توجد عناصر في هذا الشهر</div>}
        </div>}
      </div>
      {view && <div style={{ position: "fixed", inset: 0, zIndex: 650, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }} onClick={() => setView(null)}><div className="ma-card p-4 grid gap-2" style={{ width: "min(760px,100%)", maxHeight: "88vh", overflow: "auto" }} onClick={e => e.stopPropagation()}>
        <b style={{ fontSize: 15 }}>{TR_LBL(view.path)} — {ptWhen(view.at)}</b>
        {(view.items || []).map((it, i) => { const imgs = JSON.stringify(it.v || "").match(/data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+/g) || []; return <div key={i} className="grid gap-2" style={{ border: "1px solid #eef2f6", borderRadius: 14, padding: 10 }}>
          {imgs.length > 0 && <div className="flex gap-2 flex-wrap">{imgs.slice(0, 6).map((s, j) => <img key={j} src={s} alt="" style={{ width: 90, height: 90, objectFit: "cover", borderRadius: 12 }} />)}</div>}
          <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", fontSize: 11.5, background: "#f8fafc", borderRadius: 10, padding: 8, maxHeight: 260, overflow: "auto", direction: "rtl", fontFamily: "inherit" }}>{JSON.stringify(it.v, (k, v) => typeof v === "string" && v.startsWith("data:") ? "[صورة]" : v, 2).slice(0, 6000)}</pre></div>; })}
        <div className="flex justify-end"><button className="ma-btn" onClick={() => setView(null)}>إغلاق</button></div>
      </div></div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, maxWidth: "92vw" }}>{msg}</div>}
    </div>
  );
}


const MDR_COLS = ["الطلاب", "الإثراءات", "الأسئلة", "المسارات المنشأة", "المسارات المنشورة", "المسارات المعتمدة", "الفصول", "الدروس المتزامنة", "الدروس غير المتزامنة", "إثراءات الدروس الافتراضية", "مواضيع النقاش", "الواجبات", "الواجبات المنشورة", "واجبات الحصص", "الاختبارات", "الاختبارات المنشورة", "الاختبارات القصيرة", "التقييمات", "الحضور", "الملفات"];

const MDR_SUBJ = ["اللغة العربية", "اللغة الإنجليزية", "الرياضيات", "العلوم", "الدراسات الاجتماعية", "القرآن الكريم والدراسات الإسلامية", "المهارات الرقمية", "التربية الفنية", "التربية البدنية والدفاع عن النفس", "المهارات الحياتية والأسرية", "التفكير الناقد", "الدراسات الإسلامية", "القرآن الكريم"];

const mdrTxt = s => String(s || "").normalize("NFKC").replace(/\u0000/g, "").replace(/[ً-ٰٟ]/g, "").replace(/ی/g, "ي").replace(/ٮ/g, "ب").replace(/ە/g, "ه").replace(/ک/g, "ك");

const mdrSk = s => mdrTxt(s).replace(/[إأآٱا]/g, "ا").replace(/[بتثنيىئ]/g, "ب").replace(/[جحخ]/g, "ح").replace(/[دذ]/g, "د").replace(/[رز]/g, "ر").replace(/[سش]/g, "س").replace(/[صض]/g, "ص").replace(/[طظ]/g, "ط").replace(/[عغ]/g, "ع").replace(/[فق]/g, "ف").replace(/[هةۀ]/g, "ه").replace(/ؤ/g, "و").replace(/[^ء-ي]/g, "");

const mdrSim = (a, b) => { a = mdrSk(a); b = mdrSk(b); if (!a || !b) return 0; if (a === b) return 1; const c = {}; for (const ch of a) c[ch] = (c[ch] || 0) + 1; let m = 0; for (const ch of b) if (c[ch] > 0) { c[ch]--; m++; } const bag = 2 * m / (a.length + b.length);
  let lcs = 0; const P = Array(b.length + 1).fill(0); for (let i = 1; i <= a.length; i++) { let prev = 0; for (let j = 1; j <= b.length; j++) { const tmp = P[j]; P[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(P[j], P[j - 1]); prev = tmp; } } lcs = P[b.length]; return (bag + 2 * lcs / (a.length + b.length)) / 2; };

const mdrBest = (s, L, min = .7) => { let b = null, bs = 0; L.forEach(x => { const v = mdrSim(s, x); if (v > bs) { bs = v; b = x; } }); return bs >= min ? b : null; };

const mdrGrade = g => { const k = mdrSk(g); return /اول/.test(k) ? "الأول المتوسط" : /^الاب|^الابا|ابال/.test(k) && !/الال/.test(k.slice(0, 4)) ? "الثاني المتوسط" : /الال|بالب/.test(k) ? "الثالث المتوسط" : mdrTxt(g); };

const mdrMul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];

const mdrPt = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];

const mdrClu = (v, tol) => { const s = [...v].sort((a, b) => a - b); const o = []; s.forEach(x => { if (o.length && x - o[o.length - 1][o[o.length - 1].length - 1] <= tol) o[o.length - 1].push(x); else o.push([x]); }); return o.map(g => g.reduce((a, b) => a + b, 0) / g.length); };

const mdrJoin = (G, rot) => { if (!G.length) return ""; if (rot) return mdrTxt([...G].sort((a, b) => a.y - b.y).map(g => g.s).join(""));
  const lines = []; [...G].sort((a, b) => b.y - a.y).forEach(g => { const l = lines.find(l => Math.abs(l.y - g.y) < 4); if (l) l.g.push(g); else lines.push({ y: g.y, g: [g] }); });
  return lines.map(l => mdrTxt(l.g.sort((a, b) => b.x - a.x).map(g => g.s).join(""))).join(" ").replace(/\s+/g, " ").trim(); };

async function mdrPage(L, pg) {
  const tc = await pg.getTextContent(); const ops = await pg.getOperatorList(); const O = L.OPS;
  let M = [1, 0, 0, 1, 0, 0]; const st = []; const H = [], V = [];
  ops.fnArray.forEach((f, k) => { const a = ops.argsArray[k];
    if (f === O.save) st.push(M); else if (f === O.restore) M = st.pop() || M; else if (f === O.transform) M = mdrMul(M, a);
    else if (f === O.constructPath) { const [os, c] = a; let j = 0; os.forEach(op => { if (op === O.rectangle) { const [x, y, w, h] = c.slice(j, j + 4); j += 4; const P = [mdrPt(M, x, y), mdrPt(M, x + w, y + h)]; const x0 = Math.min(P[0][0], P[1][0]), x1 = Math.max(P[0][0], P[1][0]), y0 = Math.min(P[0][1], P[1][1]), y1 = Math.max(P[0][1], P[1][1]);
          if (y1 - y0 <= 2 && x1 - x0 > 6) H.push({ y: (y0 + y1) / 2, x0, x1 }); else if (x1 - x0 <= 2 && y1 - y0 > 6) V.push({ x: (x0 + x1) / 2, y0, y1 }); } else if (op === O.moveTo || op === O.lineTo) j += 2; else if (op === O.curveTo) j += 6; else if (op === O.curveTo2 || op === O.curveTo3) j += 4; }); } });
  const T = tc.items.filter(i => i.str && i.str.replace(/\u0000/g, "").trim()).map(i => { const t = i.transform; const rot = Math.abs(t[1]) > .1; const w = i.width || 0; return { s: i.str, rot, x: rot ? t[4] : t[4] + w / 2, y: rot ? t[5] : t[5] + Math.abs(t[3]) * .35 }; });
  return { T, H, V };
}

async function mdrParse(L, data, onP) {
  const pdf = await L.getDocument({ data }).promise; const rows = []; let cols = null, date = "", last = null;
  for (let pi = 1; pi <= pdf.numPages; pi++) { onP && onP(pi, pdf.numPages);
    const pg = await pdf.getPage(pi); const { T, H, V } = await mdrPage(L, pg);
    if (!date) { const d = T.find(t => /\d{2}-\d{2}-\d{4}/.test(t.s)); if (d) { const m = d.s.match(/(\d{2})-(\d{2})-(\d{4})/); date = `${m[3]}-${m[2]}-${m[1]}`; } }
    const xs = mdrClu(V.map(v => v.x), 2.5); if (xs.length < 6) continue;
    const cells = []; for (let i = xs.length - 1; i > 0; i--) cells.push([xs[i - 1], xs[i]]);
    const ci = x => cells.findIndex(([a, b]) => x >= a - .5 && x <= b + .5);
    const hy = (T.find(t => t.s.trim() === "#") || {}).y;
    if (!cols) { const rot = T.filter(t => t.rot); cols = cells.slice(4).map(([a, b], i) => { const l = mdrJoin(rot.filter(t => t.x >= a && t.x <= b), true); return mdrBest(l, MDR_COLS, .72) || (l ? l : `عمود ${i + 1}`); }); }
    const bodyTop = hy != null ? hy - 6 : 1e9;
    const Hs = mdrClu(H.filter(h => h.y < bodyTop).map(h => h.y), 1.5).sort((a, b) => b - a);
    const span = (y, [a, b]) => H.some(h => Math.abs(h.y - y) < 1.6 && h.x0 <= a + 2 && h.x1 >= b - 2);
    const rB = Hs.filter(y => span(y, cells[3])); const tB = Hs.filter(y => span(y, cells[1]));
    const bandT = y => { let top = null, bot = null; for (const b of tB) { if (b > y) top = b; else { bot = b; break; } } return [bot, top]; };
    for (let i = 0; i + 1 < rB.length; i++) { const top = rB[i], bot = rB[i + 1]; if (top - bot < 5) continue; const inR = t => t.y < top && t.y > bot && !t.rot;
      const g = mdrJoin(T.filter(t => inR(t) && ci(t.x) === 2)); const s = mdrJoin(T.filter(t => inR(t) && ci(t.x) === 3)); if (!g && !s) continue;
      if (mdrSim(s, "مجموع بيانات التقرير") > .7 || /محموع|مجموع/.test(s)) continue;
      const v = cols.map((_, k) => { const it = T.filter(t => inR(t) && ci(t.x) === 4 + k && /^\d+$/.test(t.s.trim())); return it.length ? +it.sort((a, b) => a.x - b.x).map(x => x.s.trim()).join("") : null; });
      const [tb, tt] = bandT((top + bot) / 2); let raw = "";
      if (tb != null && tt != null) raw = mdrJoin(T.filter(t => !t.rot && t.y < tt && t.y > tb && ci(t.x) === 1));
      if (!raw && last) raw = last; last = raw || last;
      rows.push({ raw, g: mdrGrade(g), s: mdrBest(s, MDR_SUBJ, .6) || mdrTxt(s), v }); }
  }
  return { date, cols: cols || [], rows };
}

async function mdrRead(file, onP) { const L = await nqPdfLib(); return mdrParse(L, new Uint8Array(await file.arrayBuffer()), onP); }

const mdrSkW = s => mdrTxt(s).replace(/[إأآٱا]/g, "ا").replace(/[بتثنيىئںٯ]/g, "ب").replace(/[جحخ]/g, "ح").replace(/[دذ]/g, "د").replace(/[رز]/g, "ر").replace(/[سش]/g, "س").replace(/[صض]/g, "ص").replace(/[طظ]/g, "ط").replace(/[عغ]/g, "ع").replace(/[فق]/g, "ف").replace(/[هةۀ]/g, "ه").replace(/ؤ/g, "و").replace(/[^\u0621-\u064A ]/g, "");

const mdrLcs = (a, b) => { const P = Array(b.length + 1).fill(0); for (let i = 1; i <= a.length; i++) { let prev = 0; for (let j = 1; j <= b.length; j++) { const t = P[j]; P[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(P[j], P[j - 1]); prev = t; } } return P[b.length]; };

const mdrNm = (raw, name) => { const R = mdrSkW(raw).replace(/ /g, ""); const toks = mdrSkW(String(name).replace(/\(.*?\)/g, "")).split(" ").filter(w => w.length >= 2 && w !== "بن").map(w => w.replace(/^ال(?=..)/, "")); if (!toks.length || !R) return 0;
  const W = i => i === 0 || i === toks.length - 1 ? 1.3 : 1; let pos = 0, s = 0;
  toks.forEach((w, ti) => { let best = 0, bi = -1; for (let i = pos; i < R.length; i++) { const win = R.slice(i, i + w.length); const v = mdrLcs(w, win) / w.length - (win[0] === w[0] ? 0 : .15); if (v > best + 1e-9) { best = v; bi = i; } } s += Math.max(0, best) * W(ti); if (bi >= 0) pos = bi + Math.max(1, w.length - 1); });
  return s / toks.reduce((acc, _, i) => acc + W(i), 0); };

const MDR_SK = [[/لغتي|عرب|اللعهالعر/, "ar"], [/انجليز|إنجليز|احلر|انحل/, "en"], [/رياض|راصاب/, "ma"], [/علوم/, "sc"], [/اجتماع|احماع/, "so"], [/اسلام|قرآن|قران|الرںال/, "is"], [/رقمي|رمه/, "dg"], [/فني|الرهاله/, "fa"], [/بدني|بده|الداع/, "pe"], [/حيات|حاه|أسري|اسره/, "lf"], [/ناقد|الاد|تفكير|الكر/, "ct"]];

const mdrGN = g => /الأول/.test(g) ? 1 : /الثاني/.test(g) ? 2 : /الثالث/.test(g) ? 3 : 0;

const mdrSubK = s => { const x = MDR_SK.find(([r]) => r.test(String(s || ""))); return x ? x[1] : mdrSk(s); };

function mdrAutoMatch(blocks, cands) {
  const P = []; blocks.forEach((b, bi) => cands.forEach((c, ci) => { const nm = Math.max(mdrNm(b.raw, c.n), c.full ? mdrNm(b.raw, c.full) : 0);
    const ov = b.it.length && c.it.length ? b.it.filter(x => c.it.some(y => (!mdrGN(x.g) || y.g === mdrGN(x.g)) && mdrSubK(y.s) === mdrSubK(x.s))).length / b.it.length : 0;
    P.push({ bi, ci, sc: nm * .7 + ov * .3, nm }); }));
  P.sort((a, b) => b.sc - a.sc); const uB = {}, uC = {}, out = {}; P.forEach(p => { if (p.sc < .55 || p.nm < .6 || uB[p.bi] || uC[p.ci]) return; uB[p.bi] = uC[p.ci] = 1; out[blocks[p.bi].raw] = cands[p.ci].n; }); return out;
}

const mdrSum = (rows, cols) => { const o = {}; cols.forEach((c, k) => { const vs = rows.map(r => r.v[k]).filter(x => x != null); o[c] = vs.length ? vs.reduce((a, b) => a + b, 0) : null; }); return o; };

const trPk = (f, t) => `${f}_${t}`;

const trKey = (hk, n) => hk || ("n" + asmK(n));

async function trBuild(f, t, onP) {
  onP && onP("⏳ حساب الانضباط والحصص والطابور وتحضير الدروس…");
  const S = await tchScores([f, t]);
  onP && onP("⏳ قراءة الزيارات والتعاميم والإشراف ومنصة مدرستي…");
  const [cv, px, cr, crs, hfx, du, mdrAll, hdN, tt, lic] = await Promise.all([cvLoad().catch(() => null), maGet(PX_NODE), maGet(CR_NODE), maGet(CR_SIG), maGet(HFX_NODE), fbRange(DU_AT, f, t), maGet(MDR_NODE), maGet(HD_T), maGet(TT_NODE), maGet(LIC_NODE)].map(p => p.catch ? p.catch(() => null) : p));
  const T = ttFresh(tt); const HN = ptObj(hdN);
  // مدرستي: آخر رفع حتى نهاية الفترة، ورفعٌ قبل بدايتها للمقارنة
  const MD = Object.values(ptObj(mdrAll)).filter(x => x && x.date && Array.isArray(x.rows)).map(x => ({ ...x, cols: maArr(x.cols), rows: (Array.isArray(x.rows) ? x.rows : Object.values(ptObj(x.rows))).filter(Boolean).map(r => ({ ...r, v: mdrVec(r.v, maArr(x.cols).length).map(z => z == null || z < 0 ? null : z) })) })).sort((a, b) => a.date.localeCompare(b.date));
  const tMax = (() => { const x = maDate(t); x.setDate(x.getDate() + 10); return maKey(x); })(); const mCur = [...MD].reverse().find(x => x.date <= tMax) || null; const mPrev = mCur ? [...MD].reverse().find(x => x.date < mCur.date && x.date <= f) || null : null;
  const mdrOf = (M, n) => M ? M.rows.filter(r => r.n && cvNorm(r.n) === cvNorm(n)) : [];
  // متوسط المدرسة لكل مؤشر مدرستي (لكل فصل)
  const schoolAvg = {}; if (mCur) MDR_KEY.forEach(c => { const k = mCur.cols.indexOf(c); if (k < 0) return; const byT = {}; mCur.rows.forEach(r => { if (!r.n || r.v[k] == null) return; const o = byT[r.n] = byT[r.n] || { v: 0, c: 0 }; o.v += r.v[k]; const ck = mCur.cols.indexOf("الفصول"); o.c += ck >= 0 && r.v[ck] ? r.v[ck] : 1; }); const L = Object.values(byT).filter(o => o.c); schoolAvg[c] = L.length ? L.reduce((s, o) => s + o.v / o.c, 0) / L.length : null; });
  // الزيارات الصفية
  const cvN = {}; if (cv) Object.values(cv.plan).forEach(r => { if (r && r.tk && r.t) cvN[r.tk] = { name: r.t }; });
  const P = ptObj(px); const pxPlan = Object.values(ptObj(P.plan)).filter(v => v && v.id && v.date >= f && v.date <= t); const pxEv = ptObj(P.ev);
  const circ = Object.values(ptObj(cr)).filter(c => c && c.id && !c.hid && c.need && (c.at || 0) >= maDate(f).getTime() && (c.at || 0) <= maDate(t).getTime() + 864e5);
  const lic2 = Object.values(ptObj(lic)).filter(x => x && x.name && x.idHash);
  const out = [];
  for (const o of S.L) {
    const n = o.n; const hk = (o.hd && o.hd.hk) || (() => { const l = lic2.find(x => cvNorm(x.name) === cvNorm(n)); return l ? hdK(l.idHash) : ""; })() || cvMatch(n, Object.fromEntries(Object.entries(HN).map(([k, v]) => [k, { name: ptObj(v).n || "" }]))) || "";
    // الجدول
    const cls = new Set(), subj = new Set(); let wk = 0; Object.entries(T.C || {}).forEach(([ck, D]) => maArr(D).forEach(day => maArr(day).forEach(c => { if (c && c[1] === o.ti) { wk++; cls.add(ck); subj.add(ttClean(T.S[c[0]] || "")); } })));
    // الزيارات
    const ctk = cv ? cvMatch(n, cvN) : null; const cvV = ctk ? Object.entries(ptObj(cv.ev[ctk])).map(([vn, e]) => ({ vn, ...ptObj(e) })).filter(e => e.fin && (e.date || "") >= f && (e.date || "") <= t).map(e => ({ d: e.date, vn: e.vn, str: String(e.str || "").slice(0, 600), imp: String(e.imp || "").slice(0, 600), rec: String(e.rec || "").slice(0, 600), by: e.by || "" })) : [];
    const pxH = pxPlan.filter(v => v.host && v.host.ti === o.ti).map(v => { const R = maArr(v.vis).map(x => pxRes(ptObj(ptObj(pxEv[v.id])[x.ti]))).filter(r => r.pct != null); return { d: v.date, ck: v.ck, n: R.length, pct: R.length ? Math.round(R.reduce((s, r) => s + r.pct, 0) / R.length) : null }; });
    const pxVis = pxPlan.filter(v => maArr(v.vis).some(x => x.ti === o.ti)); const pxVisDone = pxVis.filter(v => ptObj(ptObj(pxEv[v.id])[o.ti]).fin).length;
    // التعاميم والمساءلات
    const myC = circ.filter(c => c.to === "all" || (Array.isArray(c.to) && hk && c.to.includes(hk))); const signed = myC.filter(c => hk && ptObj(ptObj(crs)[c.id])[hk] && ptObj(ptObj(crs)[c.id])[hk].at).length;
    const hf = Object.values(ptObj(hfx)).filter(x => x && x.id && !x.hid && (x.n && cvNorm(x.n) === cvNorm(n) || (hk && x.h && hdK(x.h) === hk)) && ((x.sentAt || x.at || 0) >= maDate(f).getTime()) && ((x.sentAt || x.at || 0) <= maDate(t).getTime() + 864e5) && x.st !== "draft");
    const hfRep = hf.filter(x => !["sent", "opened"].includes(x.st)).length;
    // الإشراف والمناوبة
    const duL = []; Object.entries(ptObj(du)).forEach(([dk, D]) => Object.values(ptObj(D)).forEach(r => { if (r && r.n && cvNorm(r.n) === cvNorm(n)) duL.push({ dk, st: r.st, note: r.note || "" }); }));
    // مدرستي
    const mc = mdrOf(mCur, n), mp = mdrOf(mPrev, n);
    const mdr = mCur && mc.length ? { date: mCur.date, prev: mPrev ? mPrev.date : "", cols: mCur.cols, rows: mc.map(r => ({ g: r.g, s: r.s, v: r.v.map(z => z == null ? -1 : z) })), sum: mdrSum(mc, mCur.cols), psum: mp.length ? mdrSum(mp, mPrev.cols) : null, avg: schoolAvg } : null;
    out.push({ key: trKey(hk, n), hk, n, ti: o.ti, f, t, cls: [...cls].sort(), subj: [...subj].filter(Boolean), wk,
      score: o.score, rank: o.rank, C: o.C, sch: o.sch, late: o.late, lm: o.lm, early: o.early, em: o.em, ab: o.ab, abD: o.abD, sub: o.sub, pos: o.pos, neg: o.neg, notes: maArr(o.notes).slice(0, 14).map(x => ({ k: x.k, p: x.p, ck: x.ck, st: x.st, kd: x.kd || "", nt: x.nt || "" })),
      hd: o.hd ? { days: o.hd.days, avg: o.hd.avg, late: o.hd.late, lateDays: o.hd.lateDays, early: o.hd.early, abs: o.hd.abs, perm: o.hd.perm, ip: o.hd.ip || null, rmt: o.hd.rmt || null } : null,
      asm: o.asm ? { pct: o.asm.pct, base: o.asm.base, p: o.asm.p, l: (o.asm.l || 0) + (o.asm.lx || 0), lm: o.asm.lm, a: (o.asm.a || 0) + (o.asm.o || 0), x: o.asm.x } : null,
      pr: o.pr ? { mean: o.pr.mean != null ? Math.round(o.pr.mean) : null, N: o.pr.N, comp: o.pr.comp } : null,
      cv: cvV, pxH, pxVis: pxVis.length, pxVisDone, circ: { n: myC.length, s: signed }, hfx: { n: hf.length, r: hfRep }, du: duL.slice(0, 20), mdr });
  }
  return { f, t, list: out.sort((a, b) => (b.score ?? -1) - (a.score ?? -1)), mdrDate: mCur ? mCur.date : "", mdrPrev: mPrev ? mPrev.date : "" };
}

function MdrUpload({ by, names, cands, onSaved }) {
  const [st, setSt] = useState(""); const [D, setD] = useState(null); const [busy, setBusy] = useState(false); const [ups, setUps] = useState(null);
  const loadUps = () => maGet(MDR_NODE).then(v => setUps(Object.values(ptObj(v)).filter(x => x && x.date).sort((a, b) => b.date.localeCompare(a.date)))).catch(() => setUps([]));
  useEffect(() => { loadUps(); }, []);
  const pick = async e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return; setSt("⏳ قراءة الملف…"); setD(null);
    try { const R = await mdrRead(f, (i, n) => setSt(`⏳ قراءة الصفحة ${maAr(i)} من ${maAr(n)}…`)); if (!R.rows.length) { setSt("⚠️ لم يُتعرّف على جدول «تقارير البيانات التراكمية» في الملف"); return; }
      const B = []; R.rows.forEach(r => { let b = B.find(x => x.raw === r.raw); if (!b) B.push(b = { raw: r.raw, it: [] }); b.it.push({ g: r.g, s: r.s }); });
      const nm = mdrAutoMatch(B, cands && cands.length ? cands : names.map(n => ({ n, full: "", it: [] }))); B.forEach(b => { if (!nm[b.raw]) nm[b.raw] = ""; });
      setD({ ...R, nm, date: R.date || maKey(new Date()) }); setSt(""); } catch (er) { setSt("⚠️ تعذّرت القراءة: " + (er && er.message || er)); } };
  const save = async () => { setBusy(true); const rows = D.rows.map(r => ({ raw: r.raw, n: D.nm[r.raw] || "", g: r.g, s: r.s, v: r.v.map(x => x == null ? -1 : x) }));
    const ok = await maPut(`${MDR_NODE}/${D.date}`, { date: D.date, at: Date.now(), by, cols: D.cols, rows }); setBusy(false); if (ok) { setD(null); setSt(`✅ حُفظ تقرير مدرستي بتاريخ ${trHij(D.date)}`); loadUps(); onSaved && onSaved(); } else setSt("⚠️ تعذّر الحفظ"); };
  const T = D ? [...new Set(D.rows.map(r => r.raw))] : [];
  return <div className="ma-card p-3 grid gap-2">
    <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 15 }}>💻 بيانات منصة مدرستي (تقارير البيانات التراكمية)</b>
      <label className="ma-btn" style={{ marginRight: "auto", background: "#0f3b5f", color: "#fff", borderColor: "#0f3b5f", cursor: "pointer" }}>📥 رفع ملف PDF<input type="file" accept="application/pdf,.pdf" hidden onChange={pick} /></label></div>
    <small style={{ color: "#64748b", fontWeight: 700, lineHeight: 1.8 }}>ارفع ملف «تقارير البيانات التراكمية» كما يُصدَّر من نقار — يُقرأ آلياً ويُطابَق كل معلم باسمه. يُفضّل رفعه نهاية كل شهر؛ التقرير يعرض الإجمالي التراكمي والزيادة منذ الرفع السابق. للحصول على كل الأعمدة اطبع الملف بوضع أفقي/ملاءمة الصفحة.</small>
    {st && <div style={{ fontWeight: 900, fontSize: 13, color: /⚠️/.test(st) ? "#b91c1c" : "#0f3b5f" }}>{st}</div>}
    {D && <div className="grid gap-2" style={{ border: "1.5px solid #c7d2fe", borderRadius: 14, padding: 10, background: "#f8faff" }}>
      <div className="flex gap-2 items-center flex-wrap"><b>معاينة: {maAr(D.rows.length)} صفاً • {maAr(T.length)} معلماً • {maAr(D.cols.length)} عموداً</b><span style={{ fontSize: 12.5, fontWeight: 800 }}>تاريخ البيانات: <input type="date" className="ma-inp" style={{ width: 150, display: "inline-block", padding: "2px 6px" }} value={D.date} onChange={e => setD({ ...D, date: e.target.value })} /></span>
        <span style={{ fontSize: 12.5, fontWeight: 900, color: T.some(x => !D.nm[x]) ? "#b45309" : "#15803d" }}>{T.some(x => !D.nm[x]) ? `⚠️ ${maAr(T.filter(x => !D.nm[x]).length)} بلا مطابقة — اخترهم يدوياً` : "✅ طوبق جميع المعلمين"}</span>
        <button className="ma-btn" disabled={busy} style={{ marginRight: "auto", background: "#15803d", color: "#fff", borderColor: "#15803d" }} onClick={save}>{busy ? "⏳" : "💾 اعتماد وحفظ"}</button><button className="ma-btn" onClick={() => setD(null)}>إلغاء</button></div>
      <div className="exr-tw" style={{ maxHeight: "55vh" }}><table className="exr-t" style={{ minWidth: 900 }}><thead><tr><th>المعلم (كما في الملف ← في الموقع)</th><th>الصف</th><th>المادة</th>{D.cols.map(c => <th key={c} style={{ fontSize: 11 }}>{c}</th>)}</tr></thead><tbody>
        {D.rows.map((r, i) => { const first = i === 0 || D.rows[i - 1].raw !== r.raw; return <tr key={i}><td className="r" style={{ minWidth: 210 }}>{first ? <select className="ma-inp" style={{ padding: "2px 6px", fontSize: 12.5, borderColor: D.nm[r.raw] ? "#86efac" : "#fca5a5" }} value={D.nm[r.raw] || ""} onChange={e => setD({ ...D, nm: { ...D.nm, [r.raw]: e.target.value } })}><option value="">— اختر المعلم —</option>{names.map(n => <option key={n} value={n}>{n}</option>)}</select> : <small style={{ color: "#94a3b8" }}>〃</small>}</td><td style={{ whiteSpace: "nowrap" }}>{r.g}</td><td style={{ fontSize: 12 }}>{r.s}</td>{r.v.map((v, k) => <td key={k}>{v == null ? "—" : maAr(v)}</td>)}</tr>; })}
      </tbody></table></div></div>}
    {ups && ups.length > 0 && <div className="flex gap-1 flex-wrap items-center" style={{ fontSize: 12.5, fontWeight: 800 }}><span style={{ color: "#64748b" }}>الملفات المرفوعة:</span>{ups.slice(0, 12).map(u => <span key={u.date} className="exr-p" style={{ background: "#eef2ff", color: "#3730a3" }}>{trHij(u.date)} • {maAr(new Set(u.rows.map(r => r.n).filter(Boolean)).size)} معلماً<button title="حذف" onClick={async () => { if (!window.confirm("حذف هذا الرفع؟")) return; await maPut(`${MDR_NODE}/${u.date}`, null); loadUps(); }} style={{ border: 0, background: "none", color: "#b91c1c", cursor: "pointer", fontWeight: 900 }}>×</button></span>)}</div>}
  </div>;
}

function TrepAdmin({ me }) {
  const by = me.name; const t0 = maWorkDay(); const d0 = maDate(t0);
  const pres = [["هذا الشهر", maKey(new Date(d0.getFullYear(), d0.getMonth(), 1)), t0], ["الشهر الماضي", maKey(new Date(d0.getFullYear(), d0.getMonth() - 1, 1)), maKey(new Date(d0.getFullYear(), d0.getMonth(), 0))], ["آخر أسبوعين", (() => { const x = maDate(t0); x.setDate(x.getDate() - 13); return maKey(x); })(), t0]];
  const [f, setF] = useState(pres[0][1]); const [t, setT] = useState(pres[0][2]); const [idx, setIdx] = useState({}); const [pk, setPk] = useState(""); const [R, setR] = useState(null); const [st, setSt] = useState(""); const [names, setNames] = useState([]); const [ed, setEd] = useState(null); const [vw, setVw] = useState(null);
  const loadIdx = () => maGet(`${TREP}/idx`).then(v => setIdx(ptObj(v))).catch(() => {});
  const [cands, setCands] = useState([]);
  useEffect(() => { loadIdx(); Promise.all([maGet(TT_NODE), maGet(LIC_NODE), maGet(HD_T)]).then(([tt, lic, hn]) => { const T = ttFresh(tt); const nm = T.T.map(ttClean).filter(Boolean); setNames([...nm].sort((a, b) => a.localeCompare(b, "ar")));
    const full = {}; Object.values(ptObj(lic)).forEach(x => { if (x && x.name) full["l" + asmK(x.name)] = { name: x.name }; }); Object.values(ptObj(hn)).forEach(x => { if (x && x.n) full["h" + asmK(x.n)] = { name: x.n }; });
    setCands(T.T.map((n0, ti) => { const n = ttClean(n0); if (!n) return null; const it = []; Object.entries(T.C || {}).forEach(([ck, D]) => maArr(D).forEach(day => maArr(day).forEach(c => { if (c && c[1] === ti) { const g = +String(ck).split("-")[0] || 0; const s = ttClean(T.S[c[0]] || ""); if (!it.some(x => x.g === g && x.s === s)) it.push({ g, s }); } })));
      const fk = cvMatch(n, full); return { n, full: fk ? full[fk].name : "", it }; }).filter(Boolean)); }).catch(() => {}); }, []);
  const open = async k => { setPk(k); setR(null); const v = ptObj(await maGet(`${TREP}/r/${k}`)); setR(Object.values(v).filter(x => x && x.n).map(trNorm).sort((a, b) => (b.score ?? -1) - (a.score ?? -1))); };
  const gen = async () => { if (f > t) return; const k = trPk(f, t); if (idx[k] && !window.confirm("يوجد تقرير لهذه الفترة — إعادة التوليد تُحدّث الأرقام وتحتفظ بملاحظاتك وحالة النشر. متابعة؟")) return;
    try { const B = await trBuild(f, t, setSt); setSt("⏳ حفظ التقارير…"); const old = ptObj(await maGet(`${TREP}/r/${k}`)); const P = {};
      B.list.forEach(r => { const o = ptObj(old[r.key]); P[`${TREP}/r/${k}/${r.key}`] = { ...r, note: o.note || "", pub: o.pub || 0, at: Date.now(), by }; });
      P[`${TREP}/idx/${k}`] = { f, t, at: Date.now(), by, n: B.list.length, pub: ptObj(idx[k]).pub || 0, mdr: B.mdrDate || "" }; const ok = await fbPatch(P); setSt(ok ? `✅ أُعدّت ${maAr(B.list.length)} تقريراً${B.mdrDate ? ` • بيانات مدرستي حتى ${trHij(B.mdrDate)}` : " • لا توجد بيانات مدرستي مرفوعة للفترة"}` : "⚠️ تعذّر الحفظ"); await loadIdx(); open(k); } catch (e) { setSt("⚠️ " + (e && e.message || e)); } };
  const setOne = async (r, o) => { const n = { ...r, ...o }; await maPut(`${TREP}/r/${pk}/${r.key}`, n); setR(L => L.map(x => x.key === r.key ? n : x)); };
  const pubAll = async v => { if (!R) return; if (v && !window.confirm(`نشر ${maAr(R.length)} تقريراً للمعلمين؟ سيصل كل معلم إشعار بتقريره.`)) return; const P = {}; R.forEach(r => { P[`${TREP}/r/${pk}/${r.key}/pub`] = v ? Date.now() : 0; }); P[`${TREP}/idx/${pk}/pub`] = v ? Date.now() : 0; await fbPatch(P); setR(L => L.map(x => ({ ...x, pub: v ? Date.now() : 0 }))); loadIdx();
    if (v) pushSend({ to: { names: R.map(r => r.n) }, title: "📑 تقريرك الدوري جاهز", body: `تقرير الأداء والإنجاز ${trHij(R[0].f)} – ${trHij(R[0].t)} — اطّلع عليه ونزّله PDF`, url: "/#teacher:trep", tag: "trep-" + pk, by }); };
  const printAll = (L, rk) => trOpen(L.map(r => trHtml(r, { rank: rk, at: r.at })).join(""), "التقارير الدورية للمعلمين");
  const keys = Object.entries(idx).sort((a, b) => b[0].localeCompare(a[0]));
  return <div className="grid gap-3" dir="rtl"><style>{EXR_CSS}</style>
    <MdrUpload by={by} names={names} cands={cands} />
    <div className="ma-card p-3 grid gap-2" style={{ borderTop: "5px solid #0f3b5f" }}>
      <b style={{ fontSize: 15 }}>📑 إعداد التقارير الدورية</b>
      <div className="flex gap-2 items-center flex-wrap">{pres.map(([l, a, b]) => <button key={l} className="exr-b" style={f === a && t === b ? { background: "#0f3b5f", color: "#fff", borderColor: "#0f3b5f" } : null} onClick={() => { setF(a); setT(b); }}>{l}</button>)}
        <input type="date" className="ma-inp" style={{ width: 150 }} value={f} onChange={e => setF(e.target.value)} /><span>←</span><input type="date" className="ma-inp" style={{ width: 150 }} value={t} onChange={e => setT(e.target.value)} />
        <button className="ma-btn" style={{ background: "#c9a227", color: "#1e293b", borderColor: "#c9a227", fontWeight: 900 }} onClick={gen}>⚙️ توليد التقارير للفترة</button></div>
      {st && <div style={{ fontWeight: 900, fontSize: 13, color: /⚠️/.test(st) ? "#b91c1c" : "#0f3b5f" }}>{st}</div>}
      {keys.length > 0 && <div className="flex gap-1 flex-wrap items-center" style={{ fontSize: 12.5, fontWeight: 800 }}><span style={{ color: "#64748b" }}>التقارير المُعدّة:</span>{keys.map(([k, x]) => <button key={k} className="exr-b" style={pk === k ? { background: "#1e1b4b", color: "#fff", borderColor: "#1e1b4b" } : null} onClick={() => open(k)}>{trHij(x.f)} – {trHij(x.t)} {x.pub ? "• 📤 منشور" : "• مسودة"}</button>)}</div>}
    </div>
    {pk && !R && <div className="ma-card p-8 text-center font-bold" style={{ color: "#94a3b8" }}>⏳</div>}
    {R && <div className="ma-card p-3 grid gap-2">
      <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 15 }}>👥 تقارير المعلمين ({maAr(R.length)})</b><small style={{ fontWeight: 800, color: "#64748b" }}>{trHij(R[0] && R[0].f)} – {trHij(R[0] && R[0].t)}</small>
        <span style={{ marginRight: "auto" }} className="flex gap-1 flex-wrap"><button className="exr-b" onClick={() => printAll(R, true)}>🖨 طباعة الكل PDF</button>{R.every(r => r.pub) ? <button className="exr-b" onClick={() => pubAll(false)}>↩️ إلغاء النشر</button> : <button className="exr-b red" style={{ background: "#15803d", borderColor: "#15803d" }} onClick={() => pubAll(true)}>📤 نشر للمعلمين + إشعار</button>}</span></div>
      <div className="exr-tw"><table className="exr-t" style={{ minWidth: 980 }}><thead><tr><th>الترتيب</th><th>المعلم</th><th>المؤشر العام</th><th>الانضباط</th><th>الحصص</th><th>الطابور</th><th>التحضير</th><th>مدرستي (واجبات/دروس)</th><th>زيارات</th><th>التعاميم</th><th>ملاحظة المدير</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody>
        {R.map(r => { const L = trLv(r.score); const c = v => v == null ? "—" : <b style={{ color: trLv(v)[1] }}>{maAr(v)}٪</b>; const M = r.mdr && r.mdr.sum; return <tr key={r.key}><td>{r.rank ? maAr(r.rank) : "—"}</td><td className="r"><b>{r.n}</b></td><td><span className="exr-p" style={{ background: L[2], color: L[1] }}>{r.score == null ? "—" : maAr(r.score)} • {L[0]}</span></td><td>{c(r.C && r.C.hd)}</td><td>{c(r.C && r.C.tt)}</td><td>{c(r.C && r.C.asm)}</td><td>{c(r.C && r.C.pr)}</td>
          <td style={{ fontSize: 12 }}>{M ? `${maAr(M["الواجبات"] || 0)} / ${maAr((M["الدروس المتزامنة"] || 0) + (M["الدروس غير المتزامنة"] || 0))}` : <span style={{ color: "#94a3b8" }}>—</span>}</td><td>{maAr(r.cv.length + r.pxH.length)}</td><td>{r.circ.n ? `${maAr(r.circ.s)}/${maAr(r.circ.n)}` : "—"}</td>
          <td style={{ maxWidth: 180, fontSize: 12 }} className="r">{r.note ? r.note.slice(0, 50) + (r.note.length > 50 ? "…" : "") : <span style={{ color: "#94a3b8" }}>—</span>}</td><td>{r.pub ? <span className="exr-p" style={{ background: "#dcfce7", color: "#15803d" }}>📤 منشور</span> : <span className="exr-p" style={{ background: "#f1f5f9", color: "#64748b" }}>مسودة</span>}</td>
          <td style={{ whiteSpace: "nowrap" }}><button className="exr-b" onClick={() => setVw(r)}>👁 عرض</button> <button className="exr-b" onClick={() => setEd({ r, note: r.note || "" })}>✍️ ملاحظة</button> <button className="exr-b" onClick={() => setOne(r, { pub: r.pub ? 0 : Date.now() })}>{r.pub ? "↩️" : "📤"}</button></td></tr>; })}
      </tbody></table></div></div>}
    {ed && <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }} onClick={() => setEd(null)}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ background: "#fff", borderRadius: 20, width: "min(640px,100%)", padding: 16, display: "grid", gap: 8 }}>
      <b>📝 ملاحظات وتوصيات مدير المدرسة — {ed.r.n}</b>
      <div className="flex gap-1 flex-wrap">{(() => { const A = trAuto(ed.r); return [...A.S.slice(0, 2).map(x => "نشكر لكم " + x), ...A.I.slice(0, 3).map(x => "نأمل " + x)].map(x => <button key={x} className="exr-b" style={{ fontSize: 11.5 }} onClick={() => setEd({ ...ed, note: (ed.note ? ed.note + "\n" : "") + "• " + x })}>+ {x.slice(0, 48)}</button>); })()}</div>
      <textarea className="ma-inp" rows={6} value={ed.note} onChange={e => setEd({ ...ed, note: e.target.value })} placeholder="اكتب ملاحظاتك وتوصياتك للمعلم…" />
      <div className="flex gap-2"><button className="ma-btn" style={{ background: "#0f3b5f", color: "#fff", borderColor: "#0f3b5f" }} onClick={async () => { await setOne(ed.r, { note: ed.note.trim() }); setEd(null); }}>💾 حفظ</button><button className="ma-btn" onClick={() => setEd(null)}>إلغاء</button></div></div></div>}
    {vw && <TrepView r={vw} rank onClose={() => setVw(null)} />}
  </div>;
}


function TrepMine({ me }) {
  const [L, setL] = useState(null); const [vw, setVw] = useState(null);
  useEffect(() => { (async () => { const idx = ptObj(await maGet(`${TREP}/idx`)); const keys = [hdK(me.hash), "n" + asmK(me.name)].filter(Boolean); const out = [];
    for (const [pk, x] of Object.entries(idx).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 18)) { if (!x) continue; for (const k of keys) { const r = ptObj(await maGet(`${TREP}/r/${pk}/${k}`).catch(() => null)); if (r.n && r.pub) { out.push(trNorm(r)); break; } } }
    if (!out.length) { for (const [pk] of Object.entries(idx)) { const all = ptObj(await maGet(`${TREP}/r/${pk}`).catch(() => null)); const r = Object.values(all).find(x => x && x.pub && cvNorm(x.n) === cvNorm(me.name)); if (r) out.push(trNorm(r)); } }
    setL(out); })().catch(() => setL([])); }, [me && me.name]);
  if (!L) return <div className="ma-card p-8 text-center font-bold" style={{ color: "#94a3b8" }}>⏳</div>;
  if (!L.length) return <div className="ma-card p-6 text-center font-bold" style={{ color: "#64748b" }}>لا توجد تقارير منشورة لك بعد — ستصلك عند اعتمادها من مدير المدرسة 🔔</div>;
  return <div className="grid gap-3" dir="rtl">{L.map(r => { const Lv = trLv(r.score); return <div key={r.f + r.t} className="ma-card p-4 grid gap-2" style={{ borderRight: `6px solid ${Lv[1]}` }}>
    <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 16 }}>📑 تقرير الأداء والإنجاز</b><span style={{ fontWeight: 800, color: "#475569" }}>{trHij(r.f)} – {trHij(r.t)}</span><span className="exr-p" style={{ marginRight: "auto", background: Lv[2], color: Lv[1], fontSize: 14 }}>{r.score == null ? "—" : maAr(r.score)} • {Lv[0]}</span></div>
    <div className="flex gap-1 flex-wrap">{[["الانضباط", r.C && r.C.hd], ["الحصص", r.C && r.C.tt], ["الطابور", r.C && r.C.asm], ["التحضير", r.C && r.C.pr]].map(([l, v]) => <span key={l} className="exr-p" style={{ background: "#f8fafc", color: trLv(v)[1], border: "1px solid #e2e8f0" }}>{l}: {v == null ? "—" : maAr(v) + "٪"}</span>)}</div>
    {r.note && <div style={{ background: "#eff6ff", border: "1px dashed #93c5fd", borderRadius: 12, padding: "6px 10px", fontSize: 13, fontWeight: 700, whiteSpace: "pre-wrap" }}>📝 {r.note}</div>}
    <div className="flex gap-2"><button className="ma-btn" style={{ background: "#0f3b5f", color: "#fff", borderColor: "#0f3b5f" }} onClick={() => setVw(r)}>👁 عرض التقرير</button><button className="ma-btn" onClick={() => trOpen(trHtml(r, { at: r.at }), `تقرير ${r.n}`)}>⬇ تنزيل PDF</button></div>
  </div>; })}{vw && <TrepView r={vw} onClose={() => setVw(null)} />}</div>;
}


const TT_NOTES = ["⭐ حصة متميزة", "👍 ضبط صفي ممتاز", "💻 توظيف التقنية", "🎯 تفاعل الطلاب", "⚠️ يحتاج ضبطاً صفياً", "📘 لم يُكمل الدرس", "🔇 إزعاج في الفصل", "📝 بدون تحضير"];

function TtCellModal({ T, cell, cur, times, res, fr, subCount, busy, setBusy, putLog, setCell, toast, sc, subName, ro, roMsg }) {
    const { d, p, ck } = cell; const [si, ti] = T.C[ck][d][p];
    const [f, setF] = useState({ st: cur.st || "ok", mins: cur.mins || 5, sub: cur.sub ?? "", out: cur.out || 10, notes: maArr(cur.notes), note: cur.note || "" });
    const save = async () => { const v = { st: f.st, ti, si, notes: f.notes, note: f.note.trim() }; if (f.st === "late") v.mins = +f.mins || 0; if (f.st === "early") v.out = +f.out || 0; if (f.st === "sub") { if (f.sub === "") { alert("اختر معلم الاحتياط"); return; } v.sub = +f.sub; } setBusy(true); const ok = await putLog(d, p, ck, v); setBusy(false); if (ok) { setCell(null); toast("✅ تم الرصد"); } };
    const Opt = ({ i, tag }) => <button type="button" className={`tt-chip ${+f.sub === i && f.sub !== "" ? "on" : ""}`} onClick={() => setF({ ...f, sub: i })}>{tag} {ttClean(T.T[i])}{subCount[i] ? ` (${maAr(subCount[i])})` : ""}</button>;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 600, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }} onClick={() => setCell(null)}>
        <div className="ma-card" style={{ width: "min(560px,100%)", maxHeight: "92vh", overflow: "auto", padding: 0 }} onClick={e => e.stopPropagation()}>
          <div style={{ padding: "14px 18px", background: `linear-gradient(135deg,${sc(si)},#0f172a)`, color: "#fff" }}>
            <div style={{ fontSize: 12, fontWeight: 800, opacity: .85 }}>{T.D[d]} • الحصة {TT_ORD[p]} ({mlFmtT(times[p]?.[0])} – {mlFmtT(times[p]?.[1])})</div>
            <div style={{ fontSize: 19, fontWeight: 900 }}>{maClassName(ck)} — {subName(si)}</div>
            <div style={{ fontSize: 13, fontWeight: 800 }}>👤 {ttClean(T.T[ti]) || "—"}</div>
          </div>
          {ro ? <div className="p-4 grid gap-3">
            {(() => { const s = cur.st && ttStOf(cur.st); return s ? <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 16, background: s.bg, border: `1.5px solid ${s.c}55` }}><span style={{ fontSize: 30 }}>{s.ic}</span><div><div style={{ fontSize: 17, fontWeight: 900, color: s.c }}>{s.l}{cur.st === "late" ? ` — ${maAr(cur.mins)} دقيقة` : cur.st === "early" ? ` — قبل النهاية بـ ${maAr(cur.out)} دقيقة` : ""}</div>{cur.st === "sub" && <div style={{ fontSize: 13.5, fontWeight: 800, color: "#1e3a8a" }}>🔄 معلم الاحتياط: {ttClean(T.T[cur.sub]) || "—"}</div>}</div></div> : <div style={{ padding: "12px 14px", borderRadius: 16, background: "#f1f5f9", fontWeight: 900, color: "#64748b", textAlign: "center" }}>⚪ لم تُرصد هذه الحصة</div>; })()}
            <div className="grid gap-2" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div style={{ background: "#f8fafc", borderRadius: 14, padding: "8px 12px" }}><div style={{ fontSize: 11.5, fontWeight: 800, color: "#94a3b8" }}>🕒 وقت الحصة</div><b style={{ fontSize: 13.5 }}>{mlFmtT(times[p]?.[0])} – {mlFmtT(times[p]?.[1])}</b></div>
              <div style={{ background: "#f8fafc", borderRadius: 14, padding: "8px 12px" }}><div style={{ fontSize: 11.5, fontWeight: 800, color: "#94a3b8" }}>🛡️ مناوبو الاحتياط</div><b style={{ fontSize: 12.5 }}>{res.length ? res.map(i => ttClean(T.T[i])).join("، ") : "—"}</b></div>
            </div>
            {(maArr(cur.notes).length > 0 || cur.note) && <div style={{ background: "#fffbeb", borderRadius: 14, padding: "10px 12px", border: "1px solid #fde68a" }}><div style={{ fontSize: 12, fontWeight: 900, color: "#92400e", marginBottom: 4 }}>📝 الملاحظات</div><div className="flex gap-1 flex-wrap">{maArr(cur.notes).map(n => <span key={n} className="tt-chip" style={{ cursor: "default" }}>{n}</span>)}</div>{cur.note && <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 6 }}>{cur.note}</div>}</div>}
            {cur.by && <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>👤 رصدها: {cur.by}{cur.at ? " • " + ptWhen(cur.at) : ""}</div>}
            <div style={{ fontSize: 12.5, fontWeight: 900, color: "#b45309", background: "#fff7ed", borderRadius: 12, padding: "8px 12px" }}>🔒 {roMsg}</div>
            <div className="flex justify-end"><button className="ma-btn" onClick={() => setCell(null)}>إغلاق</button></div>
          </div> : <div className="p-4 grid gap-3">
            <div className="tt-st">{Object.entries(TT_ST).map(([k, s]) => <button key={k} type="button" onClick={() => setF({ ...f, st: k })} style={f.st === k ? { background: s.bg, borderColor: s.c, color: s.c } : null}><span>{s.ic}</span>{s.l}</button>)}</div>
            {f.st === "late" && <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 13 }}>⏰ مدة التأخر:</b>{[5, 10, 15, 20, 30].map(m => <button key={m} className={`tt-chip ${+f.mins === m ? "on" : ""}`} onClick={() => setF({ ...f, mins: m })}>{maAr(m)} د</button>)}<input type="number" min="1" className="ma-inp" style={{ width: 80, height: 34 }} value={f.mins} onChange={e => setF({ ...f, mins: e.target.value })} /></div>}
            {f.st === "early" && <div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 13 }}>🚪 خرج قبل النهاية بـ:</b>{[5, 10, 15, 20].map(m => <button key={m} className={`tt-chip ${+f.out === m ? "on" : ""}`} onClick={() => setF({ ...f, out: m })}>{maAr(m)} د</button>)}<input type="number" min="1" className="ma-inp" style={{ width: 80, height: 34 }} value={f.out} onChange={e => setF({ ...f, out: e.target.value })} /></div>}
            {f.st === "sub" && <div className="grid gap-2">
              {res.length > 0 && <div><div style={{ fontSize: 12, fontWeight: 900, color: "#1d4ed8", marginBottom: 4 }}>🛡️ مناوبو الاحتياط في هذه الحصة (حسب الجدول)</div><div className="flex gap-1 flex-wrap">{res.map(i => <Opt key={i} i={i} tag="🛡️" />)}</div></div>}
              <div><div style={{ fontSize: 12, fontWeight: 900, color: "#0f766e", marginBottom: 4 }}>🟢 معلمون متفرغون في هذه الحصة</div><div className="flex gap-1 flex-wrap">{fr.map(i => <Opt key={i} i={i} tag="🟢" />)}{!fr.length && <span style={{ fontSize: 12, color: "#94a3b8" }}>لا يوجد</span>}</div></div>
              <select className="ma-inp" value={f.sub} onChange={e => setF({ ...f, sub: e.target.value === "" ? "" : +e.target.value })}><option value="">— أو اختر أي معلم —</option>{T.T.map((t, i) => <option key={i} value={i}>{ttClean(t)}</option>)}</select>
              <div style={{ fontSize: 11.5, color: "#94a3b8", fontWeight: 700 }}>الرقم بين القوسين = عدد حصص الاحتياط التي غطاها اليوم</div>
            </div>}
            <div><div style={{ fontSize: 12.5, fontWeight: 900, color: "#475569", marginBottom: 6 }}>📝 ملاحظات على الحصة</div><div className="flex gap-1 flex-wrap">{TT_NOTES.map(n => <button key={n} type="button" className={`tt-chip ${f.notes.includes(n) ? "on" : ""}`} onClick={() => setF({ ...f, notes: f.notes.includes(n) ? f.notes.filter(x => x !== n) : [...f.notes, n] })}>{n}</button>)}</div>
              <input className="ma-inp" style={{ marginTop: 8 }} value={f.note} onChange={e => setF({ ...f, note: e.target.value })} placeholder="✍️ ملاحظة إضافية (اختياري)…" /></div>
            <div className="flex gap-2 justify-between flex-wrap">
              {cur.st ? <button className="ma-btn" style={{ color: "#b91c1c" }} onClick={async () => { await putLog(d, p, ck, null); setCell(null); }}>🗑 مسح الرصد</button> : <span />}
              <div className="flex gap-2"><button className="ma-btn" onClick={() => setCell(null)}>إلغاء</button><button className="ma-btn pri" style={{ padding: "10px 22px" }} disabled={busy} onClick={save}>💾 حفظ</button></div>
            </div>
          </div>}
        </div>
      </div>);
  }


function TtCountModal({ T, by, onClose }) {
  const [k, setK] = useState("w"); const [f, setF] = useState(() => rrRange("w")[0]); const [t, setT] = useState(() => rrRange("w")[1]); const [D, setD] = useState(null); const [busy, setBusy] = useState(false); const [tab, setTab] = useState("day");
  const run = async (a = f, b = t) => { if (!a || !b || a > b) return; setBusy(true); const [L, A] = await Promise.all([fbRange(TT_LOG, a, b), fbRange(TT_ABS, a, b)]); setD({ L: ptObj(L), A: ptObj(A), f: a, t: b }); setBusy(false); };
  useEffect(() => { run(); }, []);
  const pick = kk => { setK(kk); if (kk !== "c") { const [a, b] = rrRange(kk); setF(a); setT(b); run(a, b); } };
  const nm = ti => ttClean(T.T[+ti] || "") || "—";
  let X = null;
  if (D) { const days = []; const per = {}; const P = ti => per[ti] || (per[ti] = { ti: +ti, abs: 0, part: 0, sub: 0, cov: 0, unc: 0 });
    const ks = [...new Set([...Object.keys(D.L), ...Object.keys(D.A)])].filter(dk => dk >= D.f && dk <= D.t).sort();
    ks.forEach(dk => { const ab = Object.values(ptObj(D.A[dk])).filter(x => x && x.ti != null); const lg = Object.values(ptObj(D.L[dk])).filter(Boolean);
      const sub = lg.filter(x => x.st === "sub"); const unc = lg.filter(x => x.st === "absent");
      ab.forEach(x => { const r = P(x.ti); r.abs++; if (x.fromP != null || x.toP != null) r.part++; });
      sub.forEach(x => { if (x.sub != null) P(x.sub).sub++; if (x.ti != null) P(x.ti).cov++; }); unc.forEach(x => { if (x.ti != null) P(x.ti).unc++; });
      if (ab.length || sub.length || unc.length) days.push({ dk, ab, sub: sub.length, unc: unc.length, subT: new Set(sub.map(x => x.sub)).size }); });
    const R = Object.values(per).sort((a, b) => b.abs - a.abs || b.sub - a.sub);
    X = { days, R, sub: days.reduce((a, d) => a + d.sub, 0), unc: days.reduce((a, d) => a + d.unc, 0), absD: days.reduce((a, d) => a + d.ab.length, 0), absT: R.filter(r => r.abs).length, subT: R.filter(r => r.sub).length }; }
  const lbl = D ? `${asmHij(maDate(D.f))} — ${asmHij(maDate(D.t))}` : "";
  const print = () => { if (!X) return; const w = window.open("", "_blank"); if (!w) return;
    w.document.write(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><title>حصر الاحتياط والغياب</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Cairo,Tahoma,sans-serif;margin:0;color:#0f172a}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px double #3730a3;padding-bottom:6px;font-size:12px;font-weight:800}.hd img{width:60px}h1{text-align:center;font-size:17px;margin:10px 0 2px}.sub{text-align:center;font-weight:800;color:#475569;font-size:12px;margin-bottom:10px}.k{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:10px}.k div{border:1.5px solid #c7d2fe;border-radius:10px;text-align:center;padding:6px;font-size:10.5px;font-weight:800;background:#eef2ff}.k b{display:block;font-size:20px;color:#3730a3}h2{font-size:13.5px;color:#3730a3;margin:12px 0 4px}table{width:100%;border-collapse:collapse;font-size:11px}th{background:#3730a3;color:#fff;padding:5px}td{border:1px solid #cbd5e1;padding:4px 6px;text-align:center}td.r{text-align:right}.sg{display:flex;justify-content:space-around;margin-top:26px;font-weight:800;font-size:12px}</style></head><body>
    <div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>${HFX_SCHOOL}</div><img src="${SCHOOL_LOGO}"><div style="text-align:left">${maHijri(new Date())}</div></div>
    <h1>حصر الاحتياط وغياب المعلمين</h1><div class="sub">الفترة: ${lbl}</div>
    <div class="k"><div><b>${maAr(X.sub)}</b>حصة احتياط مغطّاة</div><div><b>${maAr(X.unc)}</b>حصة دون تغطية</div><div><b>${maAr(X.absD)}</b>يوم غياب (معلم × يوم)</div><div><b>${maAr(X.absT)}</b>معلماً غاب</div><div><b>${maAr(X.subT)}</b>معلماً غطّى احتياطاً</div></div>
    <h2>📅 حسب اليوم</h2><table><tr><th>اليوم</th><th>التاريخ</th><th>الغائبون</th><th>عددهم</th><th>حصص الاحتياط</th><th>دون تغطية</th></tr>${X.days.map(d => `<tr><td>${maDay(maDate(d.dk))}</td><td>${asmHij(maDate(d.dk))}</td><td class="r">${d.ab.map(x => nm(x.ti) + (x.fromP != null || x.toP != null ? " (جزئي)" : "")).join("، ") || "—"}</td><td>${maAr(d.ab.length)}</td><td><b>${maAr(d.sub)}</b></td><td>${maAr(d.unc)}</td></tr>`).join("")}<tr><th colspan="3">المجموع</th><th>${maAr(X.absD)}</th><th>${maAr(X.sub)}</th><th>${maAr(X.unc)}</th></tr></table>
    <h2>👥 حسب المعلم</h2><table><tr><th>م</th><th>المعلم</th><th>أيام الغياب</th><th>منها جزئي</th><th>حصصه التي غُطّيت</th><th>حصص احتياط قام بها</th></tr>${X.R.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${nm(r.ti)}</td><td>${r.abs ? maAr(r.abs) : "—"}</td><td>${r.part ? maAr(r.part) : "—"}</td><td>${r.cov ? maAr(r.cov) : "—"}</td><td><b>${r.sub ? maAr(r.sub) : "—"}</b></td></tr>`).join("")}</table>
    <div class="sg"><span>وكيل الشؤون التعليمية<br>${by || ""}</span><span>مدير المدرسة<br>............</span></div><script>setTimeout(()=>print(),700)<\/script></body></html>`); w.document.close(); };
  const csv = () => { if (!X) return; const rows = [["المعلم", "أيام الغياب", "منها جزئي", "حصصه التي غُطّيت", "حصص احتياط قام بها"], ...X.R.map(r => [nm(r.ti), r.abs, r.part, r.cov, r.sub]), [], ["التاريخ", "الغائبون", "عددهم", "حصص الاحتياط", "دون تغطية"], ...X.days.map(d => [d.dk, d.ab.map(x => nm(x.ti)).join(" ، "), d.ab.length, d.sub, d.unc])];
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + rows.map(r => r.map(x => `"${String(x ?? "").replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv;charset=utf-8" })); a.download = `حصر_الاحتياط_${D.f}_${D.t}.csv`; a.click(); };
  const K = ({ v, l, c }) => <div style={{ background: "#fff", borderRadius: 14, padding: "10px 12px", borderTop: `4px solid ${c}`, boxShadow: "0 2px 8px rgba(0,0,0,.06)" }}><b style={{ display: "block", fontSize: 24, fontWeight: 900, color: c }}>{maAr(v)}</b><small style={{ fontWeight: 800, color: "#475569" }}>{l}</small></div>;
  return <div style={{ position: "fixed", inset: 0, zIndex: 2000, background: "rgba(15,23,42,.6)", display: "grid", placeItems: "center", padding: 12 }} onClick={onClose}><div className="ma-card" dir="rtl" style={{ width: "min(860px,100%)", maxHeight: "92vh", overflow: "auto", padding: 16, color: "#0f172a", display: "grid", gap: 12 }} onClick={e => e.stopPropagation()}>
    <div className="flex items-center gap-2"><b style={{ fontSize: 17, color: "#1e1b4b", flex: 1 }}>🧮 حصر الاحتياط وغياب المعلمين</b><button className="ma-btn" onClick={onClose}>✕</button></div>
    <div className="flex gap-1 flex-wrap">{[["w", "هذا الأسبوع"], ["pw", "الأسبوع الماضي"], ["m", "هذا الشهر"], ["pm", "الشهر الماضي"], ["c", "بين تاريخين"]].map(([kk, l]) => <button key={kk} className="ma-btn" style={k === kk ? { background: "#3730a3", color: "#fff", borderColor: "#3730a3" } : null} onClick={() => pick(kk)}>{l}</button>)}</div>
    <div className="flex gap-2 flex-wrap items-center" style={{ fontSize: 13, fontWeight: 800 }}><label>من <input type="date" className="ma-inp" style={{ width: 160 }} value={f} onChange={e => { setK("c"); setF(e.target.value); }} /></label><label>إلى <input type="date" className="ma-inp" style={{ width: 160 }} value={t} onChange={e => { setK("c"); setT(e.target.value); }} /></label>
      <button className="ma-btn pri" disabled={busy || !f || !t || f > t} onClick={() => run()}>{busy ? "⏳" : "🔎 احسب"}</button><span style={{ color: "#64748b" }}>{lbl}</span></div>
    {!X ? <div style={{ textAlign: "center", padding: 30, color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ الحساب…</div> : <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 8 }}>
        <K v={X.sub} l="🛡️ حصة احتياط مغطّاة" c="#3730a3" /><K v={X.unc} l="⚠️ حصة دون تغطية" c="#dc2626" /><K v={X.absD} l="🚫 يوم غياب (معلم × يوم)" c="#b45309" /><K v={X.absT} l="👤 معلماً غاب" c="#be185d" /><K v={X.subT} l="🤝 معلماً قام بالاحتياط" c="#0f766e" /></div>
      <div className="flex gap-1">{[["day", "📅 حسب اليوم"], ["tch", "👥 حسب المعلم"]].map(([kk, l]) => <button key={kk} className="ma-btn" style={tab === kk ? { background: "#1e1b4b", color: "#fff", borderColor: "#1e1b4b" } : null} onClick={() => setTab(kk)}>{l}</button>)}<span style={{ flex: 1 }} /><button className="ma-btn" onClick={csv}>📥 Excel</button><button className="ma-btn gold" onClick={print}>🖨 طباعة</button></div>
      <div style={{ overflowX: "auto" }}>{tab === "day" ? <table className="w-full" style={{ borderCollapse: "collapse", fontSize: 13 }}><thead><tr style={{ background: "#eef2ff" }}>{["اليوم", "الغائبون", "عددهم", "🛡️ احتياط", "⚠️ دون تغطية"].map(h => <th key={h} style={{ padding: 7, fontWeight: 900, color: "#3730a3" }}>{h}</th>)}</tr></thead>
        <tbody>{X.days.map(d => <tr key={d.dk} style={{ borderBottom: "1px solid #eef2f6" }}><td style={{ padding: 6, fontWeight: 900, whiteSpace: "nowrap" }}>{maDay(maDate(d.dk))}<br /><small style={{ color: "#64748b" }}>{asmHij(maDate(d.dk))}</small></td>
          <td style={{ padding: 6, fontWeight: 700 }}>{d.ab.map(x => <span key={x.ti} style={{ display: "inline-block", background: "#fee2e2", color: "#b91c1c", borderRadius: 99, padding: "1px 8px", margin: 2, fontSize: 12, fontWeight: 800 }}>{nm(x.ti)}{x.fromP != null || x.toP != null ? " (جزئي)" : ""}</span>)}{!d.ab.length && "—"}</td>
          <td style={{ textAlign: "center", fontWeight: 900 }}>{maAr(d.ab.length)}</td><td style={{ textAlign: "center", fontWeight: 900, color: "#3730a3" }}>{maAr(d.sub)}</td><td style={{ textAlign: "center", fontWeight: 900, color: d.unc ? "#dc2626" : "#94a3b8" }}>{maAr(d.unc)}</td></tr>)}
          {!X.days.length && <tr><td colSpan={5} style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد غياب أو احتياط مسجّل في هذه الفترة</td></tr>}
          {X.days.length > 0 && <tr style={{ background: "#1e1b4b", color: "#fff", fontWeight: 900 }}><td style={{ padding: 6 }} colSpan={2}>المجموع ({maAr(X.days.length)} يوماً)</td><td style={{ textAlign: "center" }}>{maAr(X.absD)}</td><td style={{ textAlign: "center" }}>{maAr(X.sub)}</td><td style={{ textAlign: "center" }}>{maAr(X.unc)}</td></tr>}</tbody></table>
        : <table className="w-full" style={{ borderCollapse: "collapse", fontSize: 13 }}><thead><tr style={{ background: "#eef2ff" }}>{["المعلم", "🚫 أيام الغياب", "منها جزئي", "حصصه التي غُطّيت", "🛡️ احتياط قام به"].map(h => <th key={h} style={{ padding: 7, fontWeight: 900, color: "#3730a3" }}>{h}</th>)}</tr></thead>
        <tbody>{X.R.map(r => <tr key={r.ti} style={{ borderBottom: "1px solid #eef2f6" }}><td style={{ padding: 6, fontWeight: 900 }}>{nm(r.ti)}</td><td style={{ textAlign: "center", fontWeight: 900, color: r.abs ? "#b91c1c" : "#cbd5e1" }}>{r.abs ? maAr(r.abs) : "—"}</td><td style={{ textAlign: "center" }}>{r.part ? maAr(r.part) : "—"}</td><td style={{ textAlign: "center" }}>{r.cov ? maAr(r.cov) : "—"}</td>
          <td style={{ textAlign: "center" }}>{r.sub ? <span style={{ background: "#e0e7ff", color: "#3730a3", borderRadius: 99, padding: "2px 10px", fontWeight: 900 }}>{maAr(r.sub)}</span> : "—"}</td></tr>)}
          {!X.R.length && <tr><td colSpan={5} style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا توجد بيانات</td></tr>}</tbody></table>}</div>
      <small style={{ color: "#64748b", fontWeight: 700, lineHeight: 1.8 }}>«حصة احتياط مغطّاة» = حصة لمعلم غائب أُسندت لبديل • «دون تغطية» = حصة معلم غائب لم يُسند لها بديل • «يوم غياب» يُحسب لكل معلم في كل يوم سُجّل غائباً فيه • لا تدخل الإجازات في الحساب.</small>
    </>}
  </div></div>;
}


const TT_EDLOG = "school-tt-edits";

const ttCp = T => JSON.parse(JSON.stringify(T));

const ttBusyAt = (T, d, p, ti, exceptCk) => ti == null || ti < 0 ? null : Object.keys(T.C).find(ck => ck !== exceptCk && T.C[ck][d] && T.C[ck][d][p] && T.C[ck][d][p][1] === ti) || null;

const ttResArr = (T, d, p) => { const day = T.D[d]; const r = T.RS && T.RS[day] ? T.RS[day][p] : null; const a = Array.isArray(r) ? r : (r && typeof r === "object" ? Object.values(r) : []); return [0, 1, 2].map(i => a[i] != null && a[i] !== "" ? +a[i] : null); };

function ttConflicts(T) {
  const out = [];
  T.D.forEach((dn, d) => { for (let p = 0; p < T.P; p++) { const by = {}; Object.keys(T.C).forEach(ck => { const c = T.C[ck][d] && T.C[ck][d][p]; if (c && c[1] >= 0) (by[c[1]] = by[c[1]] || []).push(ck); });
    Object.entries(by).forEach(([ti, L]) => { if (L.length > 1) out.push({ d, p, ti: +ti, t: "dbl", L }); });
    ttResArr(T, d, p).forEach((ti, i) => { if (ti != null && by[ti]) out.push({ d, p, ti, t: "res", lv: i + 1, L: by[ti] }); }); } });
  return out;
}

function TtEditor({ T0, times, by, onClose, onSaved }) {
  const [D, setD] = useState(() => { const x = ttCp(T0); if (!x.RS) x.RS = {}; x.D.forEach(dn => { if (!x.RS[dn]) x.RS[dn] = Array.from({ length: x.P }, () => []); }); return x; });
  const [hist, setHist] = useState([]); const [tab, setTab] = useState("cls"); const [ck, setCk] = useState(() => Object.keys(T0.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true }))[0]);
  const [pick, setPick] = useState(null); const [cell, setCell] = useState(null); const [resEd, setResEd] = useState(null); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [nCh, setNCh] = useState(0); const [tq, setTq] = useState("");
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  const cks = Object.keys(D.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const subN = si => si >= 0 ? (D.SA && D.SA[si]) || D.S[si] : "";
  const scC = si => TT_SUBC[si % TT_SUBC.length] || "#64748b";
  const tList = D.T.map((n, i) => ({ i, n: ttClean(n) })).sort((a, b) => a.n.localeCompare(b.n, "ar"));
  const apply = (fn, note) => { setHist(h => [...h.slice(-40), ttCp(D)]); const x = ttCp(D); fn(x); setD(x); setNCh(n => n + 1); if (note) toast(note); };
  const undo = () => { if (!hist.length) return; setD(hist[hist.length - 1]); setHist(h => h.slice(0, -1)); setNCh(n => Math.max(0, n - 1)); toast("↩️ تم التراجع"); };
  const lbl = (d, p) => `${D.D[d]} — الحصة ${TT_ORD[p]}`;
  // تبديل حصتين في نفس الفصل (أو نقل حصة إلى خانة فارغة)
  const swap = (a, b) => {
    const A = D.C[ck][a.d][a.p] || [-1, -1], B = D.C[ck][b.d][b.p] || [-1, -1];
    const w = []; const c1 = ttBusyAt(D, b.d, b.p, A[1], ck); if (c1) w.push(`أ. ${ttClean(D.T[A[1]])} لديه حصة في ${maClassName(c1)} يوم ${lbl(b.d, b.p)}`);
    const c2 = ttBusyAt(D, a.d, a.p, B[1], ck); if (c2) w.push(`أ. ${ttClean(D.T[B[1]])} لديه حصة في ${maClassName(c2)} يوم ${lbl(a.d, a.p)}`);
    const r1 = A[1] >= 0 && ttResArr(D, b.d, b.p).indexOf(A[1]); if (r1 >= 0 && r1 !== false) w.push(`أ. ${ttClean(D.T[A[1]])} احتياط ${maAr(r1 + 1)} في ${lbl(b.d, b.p)} — سيُزال من الاحتياط`);
    const r2 = B[1] >= 0 && ttResArr(D, a.d, a.p).indexOf(B[1]); if (r2 >= 0 && r2 !== false) w.push(`أ. ${ttClean(D.T[B[1]])} احتياط ${maAr(r2 + 1)} في ${lbl(a.d, a.p)} — سيُزال من الاحتياط`);
    if (w.length && !window.confirm("⚠️ تنبيه تعارض:\n• " + w.join("\n• ") + "\n\nهل تريد المتابعة؟")) return;
    apply(x => { x.C[ck][a.d][a.p] = [...B]; x.C[ck][b.d][b.p] = [...A];
      const unres = (d, p, ti) => { if (ti < 0) return; const dn = x.D[d]; const r = ttResArr(x, d, p).map(v => v === ti ? null : v); x.RS[dn][p] = r.filter(v => v != null); };
      unres(b.d, b.p, A[1]); unres(a.d, a.p, B[1]);
    }, `🔀 ${A[0] >= 0 ? subN(A[0]) : "فراغ"} ⇄ ${B[0] >= 0 ? subN(B[0]) : "فراغ"}`);
    setPick(null);
  };
  const onCell = (d, p) => { if (!pick) { setPick({ d, p }); return; } if (pick.d === d && pick.p === p) { setPick(null); setCell({ d, p }); return; } swap(pick, { d, p }); };
  const conf = ttConflicts(D);
  const save = async () => {
    if (conf.some(c => c.t === "dbl") && !window.confirm(`يوجد ${maAr(conf.filter(c => c.t === "dbl").length)} تعارض (معلم في فصلين بنفس الوقت) — حفظ رغم ذلك؟`)) return;
    setBusy(true); const now = Date.now();
    await maPut(TT_OLD, { tt: T0, at: now, why: "قبل تعديل الجدول يدوياً", by });
    const n = { ...D, at: now, by, edited: now };
    const ok = await maPut(TT_NODE, n);
    if (ok) { try { await maPut(`${TT_EDLOG}/${now}`, { at: now, by, n: nCh }); } catch {} }
    setBusy(false); if (ok) { onSaved(n); } else toast("⚠️ تعذّر الحفظ — تحقق من الاتصال");
  };
  const Cell = ({ d, p }) => { const c = D.C[ck][d][p] || [-1, -1]; const on = pick && pick.d === d && pick.p === p; const empty = c[0] < 0;
    const cf = !empty && ttBusyAt(D, d, p, c[1], ck);
    return <button type="button" onClick={() => onCell(d, p)} style={{ width: "100%", minHeight: 58, borderRadius: 12, border: on ? "3px solid #f59e0b" : cf ? "2px solid #dc2626" : "1.5px solid #e2e8f0", background: on ? "#fffbeb" : empty ? "repeating-linear-gradient(135deg,#f8fafc,#f8fafc 6px,#fff 6px,#fff 11px)" : `linear-gradient(180deg,${scC(c[0])}1a,#fff)`, borderTop: empty ? undefined : `4px solid ${scC(c[0])}`, cursor: "pointer", fontFamily: "inherit", padding: "4px 3px", display: "grid", gap: 1, alignContent: "center", boxShadow: on ? "0 0 0 4px #fde68a" : "none" }}>
      {empty ? <span style={{ fontSize: 11, fontWeight: 800, color: "#94a3b8" }}>فراغ</span> : <><b style={{ fontSize: 12, color: scC(c[0]) }}>{subN(c[0])}</b><span style={{ fontSize: 11, fontWeight: 800, color: "#334155", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ttShort(D, c[1])}</span></>}
      {cf && <span style={{ fontSize: 9.5, fontWeight: 900, color: "#dc2626" }}>⚠ تعارض</span>}
    </button>; };
  const cellNow = cell ? (D.C[ck][cell.d][cell.p] || [-1, -1]) : null;
  return <div className="stt-sheet" style={{ zIndex: 950, alignItems: "stretch" }} dir="rtl"><style>{MA_CSS + STT_CSS}</style>
    <div style={{ background: "#f8fafc", width: "min(1200px,100%)", margin: "0 auto", minHeight: "100%", overflow: "auto", padding: 12, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ borderRadius: 20, padding: "14px 16px", color: "#fff", background: "linear-gradient(135deg,#1e1b4b,#3730a3 55%,#0e7490)", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 260px" }}><b style={{ fontSize: 19 }}>✏️ تعديل الجدول والاحتياط</b><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>التعديل دائم لكل الأسابيع • {nCh ? `${maAr(nCh)} تعديل غير محفوظ` : "لا تعديلات بعد"}</div></div>
        <button className="ma-btn" disabled={!hist.length} onClick={undo}>↩️ تراجع</button>
        <button className="ma-btn gold" disabled={busy || !nCh} onClick={save}>{busy ? "⏳ جاري الحفظ…" : "💾 حفظ التعديلات"}</button>
        <button className="ma-btn" onClick={() => { if (!nCh || window.confirm("إغلاق بدون حفظ؟ ستضيع التعديلات.")) onClose(); }}>✕ إغلاق</button>
      </div>
      <div className="ma-tabs">{[["cls", "📚 نقل وتبديل الحصص"], ["res", "🛡️ الاحتياط"], ["chk", `⚠️ التعارضات (${maAr(conf.length)})`]].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => { setTab(k); setPick(null); }}>{l}</button>)}</div>
      {tab === "cls" && <>
        <div className="ma-card p-3" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{cks.map(k => { const L = MA_LV[+k[0] - 1] || {}; return <button key={k} className="ma-btn" style={{ padding: "5px 12px", background: ck === k ? L.c : "#fff", color: ck === k ? "#fff" : L.c, borderColor: L.c + "55" }} onClick={() => { setCk(k); setPick(null); }}>{maClassName(k)}</button>; })}</div>
        <div style={{ fontSize: 13, fontWeight: 800, color: pick ? "#92400e" : "#475569", background: pick ? "#fffbeb" : "#fff", border: `1.5px solid ${pick ? "#fcd34d" : "#e2e8f0"}`, borderRadius: 14, padding: "8px 12px" }}>{pick ? `① اخترت: ${lbl(pick.d, pick.p)} — اضغط الخانة التي تريد نقلها إليها (تتبادلان) • أو اضغطها مرة أخرى لتعديل المادة والمعلم` : "اضغط حصة ثم اضغط خانة أخرى في نفس الفصل لتبديلهما (أو نقلها إلى فراغ) • الضغط مرتين على نفس الخانة = تعديل المادة/المعلم"}</div>
        <div className="ma-card" style={{ overflowX: "auto", padding: 8 }}><table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 4, minWidth: 640, tableLayout: "fixed" }}>
          <thead><tr><th style={{ width: 70, fontSize: 12 }}>اليوم</th>{times.map((t, p) => <th key={p} style={{ fontSize: 12, background: "#1e1b4b", color: "#fff", borderRadius: 10, padding: 4 }}>{TT_ORD[p]}<div style={{ fontSize: 10, opacity: .8 }}>{mlFmtT(t[0])}</div></th>)}</tr></thead>
          <tbody>{D.D.map((dn, d) => <tr key={d}><td style={{ fontSize: 12.5, fontWeight: 900, textAlign: "center", background: "#eef2ff", borderRadius: 10 }}>{dn}</td>{times.map((_, p) => <td key={p}><Cell d={d} p={p} /></td>)}</tr>)}</tbody></table></div>
      </>}
      {tab === "res" && <>
        <div style={{ fontSize: 13, fontWeight: 800, color: "#475569", background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 14, padding: "8px 12px" }}>اضغط أي خانة لتعديل احتياط ١ و٢ و٣ لتلك الحصة — يظهر المعلمون المتفرغون في ذلك الوقت أولاً</div>
        <input className="ma-inp" placeholder="🔍 إبراز معلم في جدول الاحتياط…" value={tq} onChange={e => setTq(e.target.value)} />
        <div className="ma-card" style={{ overflowX: "auto", padding: 8 }}><table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 4, minWidth: 700, tableLayout: "fixed" }}>
          <thead><tr><th style={{ width: 70, fontSize: 12 }}>اليوم</th>{times.map((t, p) => <th key={p} style={{ fontSize: 12, background: "#0c4a6e", color: "#fff", borderRadius: 10, padding: 4 }}>{TT_ORD[p]}</th>)}</tr></thead>
          <tbody>{D.D.map((dn, d) => <tr key={d}><td style={{ fontSize: 12.5, fontWeight: 900, textAlign: "center", background: "#e0f2fe", borderRadius: 10 }}>{dn}</td>{times.map((_, p) => { const R = ttResArr(D, d, p); return <td key={p}><button type="button" onClick={() => setResEd({ d, p, R })} style={{ width: "100%", minHeight: 66, borderRadius: 12, border: "1.5px solid #e2e8f0", background: "#fff", cursor: "pointer", fontFamily: "inherit", padding: 3, display: "grid", gap: 2 }}>
            {R.map((ti, i) => { const L = TT_LVC[i + 1]; const hit = tq.trim() && ti != null && ttClean(D.T[ti]).includes(tq.trim()); const bad = ti != null && ttBusyAt(D, d, p, ti); return <span key={i} style={{ fontSize: 10.5, fontWeight: 900, borderRadius: 8, padding: "1px 4px", background: hit ? "#fde047" : bad ? "#fee2e2" : L.bg, color: bad ? "#b91c1c" : L.c, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{maAr(i + 1)}: {ti != null ? ttShort(D, ti) : "—"}</span>; })}
          </button></td>; })}</tr>)}</tbody></table></div>
      </>}
      {tab === "chk" && <div className="ma-card p-3 grid gap-1">{!conf.length ? <b style={{ color: "#15803d" }}>✅ لا توجد تعارضات في الجدول</b> : conf.map((c, i) => <div key={i} style={{ fontSize: 13, fontWeight: 800, padding: "6px 10px", borderRadius: 10, background: c.t === "dbl" ? "#fef2f2" : "#fffbeb", color: c.t === "dbl" ? "#991b1b" : "#92400e" }}>{c.t === "dbl" ? "⛔" : "⚠️"} {lbl(c.d, c.p)}: أ. {ttClean(D.T[c.ti])} {c.t === "dbl" ? `في فصلين: ${c.L.map(maClassName).join(" و ")}` : `احتياط ${maAr(c.lv)} وهو يدرّس ${maClassName(c.L[0])}`}
        {c.t === "dbl" && <button className="ma-btn" style={{ padding: "2px 10px", fontSize: 12, marginInlineStart: 8 }} onClick={() => { setTab("cls"); setCk(c.L[0]); }}>فتح</button>}</div>)}</div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 990, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
    {cell && <div style={{ position: "fixed", inset: 0, zIndex: 980, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12, width: "100%", maxHeight: "none", borderRadius: 0, animation: "none", boxShadow: "none" }} onClick={() => setCell(null)}><div className="ma-card grid gap-2" style={{ width: "min(460px,100%)", padding: 18, margin: "auto", display: "grid", gap: 10 }} onClick={e => e.stopPropagation()}>
      <b style={{ fontSize: 16 }}>✏️ {maClassName(ck)} • {lbl(cell.d, cell.p)}</b>
      <label style={{ fontSize: 12.5, fontWeight: 800, display: "grid", gap: 4 }}>المادة<select className="ma-inp" value={cellNow[0]} onChange={e => apply(x => { const c = x.C[ck][cell.d][cell.p] || [-1, -1]; x.C[ck][cell.d][cell.p] = [+e.target.value, +e.target.value < 0 ? -1 : c[1]]; })}><option value={-1}>— فراغ —</option>{D.S.map((n, i) => /احتياط/.test(n) ? null : <option key={i} value={i}>{subN(i)}</option>)}</select></label>
      <label style={{ fontSize: 12.5, fontWeight: 800, display: "grid", gap: 4 }}>المعلم<select className="ma-inp" value={cellNow[1]} disabled={cellNow[0] < 0} onChange={e => apply(x => { x.C[ck][cell.d][cell.p] = [x.C[ck][cell.d][cell.p][0], +e.target.value]; const dn = x.D[cell.d]; x.RS[dn][cell.p] = ttResArr(x, cell.d, cell.p).filter(v => v != null && v !== +e.target.value); })}><option value={-1}>—</option>{tList.map(t => { const b = ttBusyAt(D, cell.d, cell.p, t.i, ck); return <option key={t.i} value={t.i}>{t.n}{b ? ` (مشغول: ${maClassName(b)})` : ""}</option>; })}</select></label>
      <div className="flex gap-2 justify-end" style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}><button className="ma-btn red" onClick={() => { apply(x => { x.C[ck][cell.d][cell.p] = [-1, -1]; }, "🗑 أصبحت فراغاً"); setCell(null); }}>جعلها فراغ</button><button className="ma-btn pri" onClick={() => setCell(null)}>✓ تم</button></div>
    </div></div>}
    {resEd && (() => { const R = ttResArr(D, resEd.d, resEd.p); const setR = (i, v) => apply(x => { const r = ttResArr(x, resEd.d, resEd.p); r[i] = v === "" ? null : +v; const dn = x.D[resEd.d]; const o = []; r.forEach((t, j) => { o[j] = t == null ? "" : t; }); while (o.length && o[o.length - 1] === "") o.pop(); x.RS[dn][resEd.p] = o; });
      const free = tList.filter(t => !ttBusyAt(D, resEd.d, resEd.p, t.i)), busyL = tList.filter(t => ttBusyAt(D, resEd.d, resEd.p, t.i));
      return <div style={{ position: "fixed", inset: 0, zIndex: 980, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12, width: "100%", maxHeight: "none", borderRadius: 0, animation: "none", boxShadow: "none" }} onClick={() => setResEd(null)}><div className="ma-card" style={{ width: "min(460px,100%)", padding: 18, margin: "auto", display: "grid", gap: 10 }} onClick={e => e.stopPropagation()}>
        <b style={{ fontSize: 16 }}>🛡️ احتياط {lbl(resEd.d, resEd.p)}</b>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>المتفرغون في هذا الوقت: {maAr(free.length)} معلم</div>
        {[0, 1, 2].map(i => { const L = TT_LVC[i + 1]; return <label key={i} style={{ fontSize: 12.5, fontWeight: 900, color: L.c, display: "grid", gap: 4 }}>{L.l}<select className="ma-inp" value={R[i] == null ? "" : R[i]} onChange={e => setR(i, e.target.value)}><option value="">— لا أحد —</option><optgroup label="✅ متفرغون">{free.map(t => <option key={t.i} value={t.i} disabled={R.includes(t.i) && R[i] !== t.i}>{t.n}</option>)}</optgroup><optgroup label="⛔ لديهم حصة">{busyL.map(t => <option key={t.i} value={t.i} disabled>{t.n}</option>)}</optgroup></select></label>; })}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", fontSize: 12, fontWeight: 900, color: "#475569" }}>⇄ تبديل الترتيب:{[[0, 1], [1, 2], [0, 2]].map(([a, b]) => <button key={a + "" + b} className="ma-btn" style={{ padding: "4px 10px", fontSize: 12 }} disabled={R[a] == null && R[b] == null} onClick={() => apply(x => { const r = ttResArr(x, resEd.d, resEd.p); const t = r[a]; r[a] = r[b]; r[b] = t; const dn = x.D[resEd.d]; const o = []; r.forEach((v, j) => { o[j] = v == null ? "" : v; }); while (o.length && o[o.length - 1] === "") o.pop(); x.RS[dn][resEd.p] = o; })}>احتياط {maAr(a + 1)} ⇄ {maAr(b + 1)}</button>)}</div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}><button className="ma-btn pri" onClick={() => setResEd(null)}>✓ تم</button></div>
      </div></div>; })()}
  </div>;
}


function TtNowBoard({ navigate, big = false }) {
  const [S, setS] = useState(null); const [now, setNow] = useState(new Date()); const [sel, setSel] = useState(null);
  const load = async () => { const t = maKey(new Date()); const [a, c, l, ab, cvp] = await Promise.all([maGet(TT_NODE), maGet(TT_CFG), maGet(`${TT_LOG}/${t}`), maGet(`${TT_ABS}/${t}`), maGet(CV_PLAN)]); const T = ttFresh(a); await sttWkLoad(T, t).catch(() => null); const tm = ttFixTimes(c && Array.isArray(c.times) && c.times.length ? c.times : (T.times || TT_PDF.times)); ttFixCfg(c); setS({ T, times: ttTimesOn(t, tm.slice(0, T.P), T.P), log: ptObj(l), cv: hdRemDay(t) ? {} : cvDayMap(cvp, T, t), absR: ttAbsRng(ptObj(ab)), abs: hdRemDay(t) ? [] : Object.values(ptObj(ab)).filter(x => x && x.ti != null).sort((x, y) => (x.o || 0) - (y.o || 0)).map(x => +x.ti) }); };
  useEffect(() => { load(); const a = setInterval(() => setNow(new Date()), 15000); const b = setInterval(load, 60000); return () => { clearInterval(a); clearInterval(b); }; }, []);
  // الرجوع تلقائياً للحصة الحالية بعد ٣ دقائق من التصفح
  useEffect(() => { if (sel == null) return; const t = setTimeout(() => setSel(null), 180000); return () => clearTimeout(t); }, [sel]);
  if (!S) return null;
  const { T, times, log, abs } = S; const di = ttDayIdx(T, now);
  if (di < 0 || !times.length) return big ? <div className="ma-card p-10 text-center" style={{ fontSize: 22, fontWeight: 900 }}>🌙 لا يوجد دوام اليوم</div> : null;
  const nowM = now.getHours() * 60 + now.getMinutes();
  const curP = times.findIndex(([a, b]) => nowM >= mlToMin(a) && nowM < mlToMin(b));
  const nextP = curP < 0 ? times.findIndex(([a]) => mlToMin(a) > nowM) : -1;
  const ended = curP < 0 && nextP < 0;
  const autoP = curP >= 0 ? curP : nextP >= 0 ? nextP : times.length - 1;
  const p = sel != null && sel >= 0 && sel < times.length ? sel : autoP;
  const manual = p !== autoP;
  const [s0, e0] = [mlToMin(times[p][0]), mlToMin(times[p][1])];
  const prog = p === curP ? Math.min(100, Math.max(0, (nowM - s0) / Math.max(1, e0 - s0) * 100)) : e0 <= nowM ? 100 : 0;
  const plan = sttPlan(T, di, abs, log, S.absR, STT_WK[maKey(new Date())] || null);
  const cks = Object.keys(T.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const subName = si => si >= 0 ? (T.SA && T.SA[si]) || T.S[si] : "";
  const sc = si => TT_SUBC[si % TT_SUBC.length] || "#64748b";
  const before = curP < 0 && nowM < mlToMin(times[0][0]);
  const title = p === curP ? `🔴 الآن: الحصة ${TT_ORD[p]}`
    : !manual && before ? `⏭ قبل بداية الدوام — الحصة ${TT_ORD[p]}`
    : !manual && ended ? `🏁 انتهت حصص اليوم — آخر حصة: ${TT_ORD[p]}`
    : !manual && p === nextP ? (ttBreak(times) && ttBreak(times).after === p - 1 ? `🥪 الفسحة (${maAr(ttBreak(times).f)}–${maAr(ttBreak(times).t)}) — التالية: الحصة ${TT_ORD[p]}` : `☕ استراحة — التالية: الحصة ${TT_ORD[p]}`)
    : e0 <= nowM ? `⏮ الحصة ${TT_ORD[p]} (انتهت)` : `⏭ الحصة ${TT_ORD[p]} (قادمة)`;
  const pill2 = p === curP ? `تنتهي بعد ${mlDur(e0 - nowM)}` : s0 > nowM ? `تبدأ بعد ${mlDur(s0 - nowM)}` : `انتهت منذ ${mlDur(nowM - e0)}`;
  const card = ck => { const c = T.C[ck] && T.C[ck][di] && T.C[ck][di][p]; const lv = MA_LV[+ck[0] - 1] || { c: "#475569", soft: "#f1f5f9" };
    if (!c || c[0] < 0) return { ck, lv, empty: true };
    const [si, ti] = c; const v = log[ttK(di, p, ck)]; const pk = plan[ttK(di, p, ck)]; let bd = null, who = ttClean(T.T[ti]);
    if (v && v.st === "sub" && v.sub != null) { bd = v.pm ? { t: "🙋 استأذن • تأمين", c: "#0e7490", bg: "#cffafe" } : { t: "🔄 حصة انتظار", c: "#0369a1", bg: "#e0f2fe" }; who = ttClean(T.T[v.sub]); }
    else if (v && ST2[v.st]) { const x = ST2[v.st]; bd = { t: `${x.ic} ${v.st === "late" ? `تأخر ${maAr(v.mins)} د` : v.st === "early" ? "خرج قبل النهاية" : x.l}`, c: x.c, bg: x.bg }; }
    else if (abs.includes(ti) && ttAbsAt(S.absR, ti, p) && pk && pk.sub != null) { bd = { t: `🚫 غائب • البديل المقترح`, c: "#b45309", bg: "#fef3c7" }; who = ttClean(T.T[pk.sub]); }
    else if (abs.includes(ti) && ttAbsAt(S.absR, ti, p)) bd = { t: "🚫 المعلم غائب", c: "#b91c1c", bg: "#fee2e2" };
    return { ck, lv, si, ti, who, orig: ttClean(T.T[ti]), bd, nt: v && v.st !== "note" && (v.cn || (v.note && !ttAutoNote(v.note))), vis: !!(S.cv && S.cv[`${ti}_${p}`]) };
  };
  const L = cks.map(card); const F = big ? 1.35 : 1;
  const nb = (dis, on) => ({ fontFamily: "inherit", cursor: dis ? "default" : "pointer", border: "1px solid rgba(255,255,255,.35)", borderRadius: 12, padding: `${4 * F}px ${12 * F}px`, fontWeight: 900, fontSize: 13 * F, background: on ? "#fbbf24" : "rgba(255,255,255,.12)", color: on ? "#1e1b4b" : "#fff", opacity: dis ? .35 : 1 });
  return <div className="ma" dir="rtl" style={{ margin: big ? 0 : "0 0 18px" }}><style>{MA_CSS}</style>
    <div style={{ borderRadius: 24, overflow: "hidden", background: "#fff", border: "1px solid #e0e7ff", boxShadow: "0 18px 36px -28px rgba(30,27,75,.6)" }}>
      <div style={{ background: manual ? "linear-gradient(135deg,#1e293b,#334155 55%,#0e7490)" : "linear-gradient(135deg,#1e1b4b,#3730a3 55%,#0e7490)", color: "#fff", padding: big ? "18px 22px" : "12px 16px" }}>
        <div className="flex items-center gap-2 flex-wrap">
          <b style={{ fontSize: 17 * F }}>{title}</b>
          <span style={{ background: "rgba(255,255,255,.16)", borderRadius: 999, padding: "3px 12px", fontWeight: 900, fontSize: 13 * F }}>🕒 {mlFmtT(times[p][0])} – {mlFmtT(times[p][1])}</span>
          <span style={{ background: "#fbbf24", color: "#1e1b4b", borderRadius: 999, padding: "3px 12px", fontWeight: 900, fontSize: 13 * F }}>{pill2}</span>
          <span style={{ marginRight: "auto", fontSize: 12.5 * F, fontWeight: 800, opacity: .9 }}>{maDay(now)} {asmHij(now)}</span>
          {!big && navigate && <button className="ma-btn" style={{ padding: "4px 12px" }} onClick={() => navigate("ttnow")}>📺 شاشة العرض</button>}
        </div>
        {(p === curP || e0 <= nowM) && <div style={{ height: 6, borderRadius: 999, background: "rgba(255,255,255,.2)", marginTop: 8, overflow: "hidden" }}><div style={{ width: `${prog}%`, height: "100%", background: p === curP ? "linear-gradient(90deg,#fbbf24,#f97316)" : "rgba(255,255,255,.45)" }} /></div>}
        <div className="flex gap-1 flex-wrap items-center" style={{ marginTop: 8 }}>
          <button type="button" style={nb(p <= 0)} disabled={p <= 0} onClick={() => setSel(p - 1)} aria-label="الحصة السابقة">→ السابقة</button>
          <button type="button" style={nb(!manual, !manual)} onClick={() => setSel(null)}>● {curP >= 0 ? "الآن" : ended ? "آخر حصة" : "التالية"}</button>
          <button type="button" style={nb(p >= times.length - 1)} disabled={p >= times.length - 1} onClick={() => setSel(p + 1)} aria-label="الحصة التالية">التالية ←</button>
          <span style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,.25)", margin: "0 4px" }} />
          {times.map((t, i) => { const done = mlToMin(t[1]) <= nowM; return <button type="button" key={i} onClick={() => setSel(i === autoP ? null : i)} title={`${TT_ORD[i]}: ${mlFmtT(t[0])} – ${mlFmtT(t[1])}`} style={{ fontFamily: "inherit", cursor: "pointer", border: i === curP ? "2px solid #f97316" : "1px solid transparent", borderRadius: 10, padding: "2px 8px", fontSize: 11.5 * F, fontWeight: 900, background: i === p ? "#fbbf24" : done ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.18)", color: i === p ? "#1e1b4b" : "#fff", opacity: done && i !== p ? .6 : 1 }}>{maAr(i + 1)} • {mlFmtT(t[0]).replace(/ [صم]$/, "")}</button>; })}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill,minmax(${big ? 230 : 172}px,1fr))`, gap: big ? 12 : 8, padding: big ? 16 : 12 }}>
        {L.map(x => x.empty ? <div key={x.ck} style={{ borderRadius: 18, padding: 10, background: "#f8fafc", border: "1.5px dashed #e2e8f0", textAlign: "center" }}><b style={{ color: x.lv.c, fontSize: 15 * F }}>{maClassName(x.ck)}</b><div style={{ fontSize: 12.5 * F, fontWeight: 800, color: "#94a3b8" }}>☕ لا حصة</div></div> :
          <button key={x.ck} type="button" onClick={() => navigate && navigate("timetable")} style={{ textAlign: "right", fontFamily: "inherit", cursor: navigate ? "pointer" : "default", borderRadius: 18, padding: big ? "12px 14px" : "9px 11px", background: `linear-gradient(180deg,${sc(x.si)}14,#fff)`, border: `1.5px solid ${x.bd ? x.bd.c + "77" : sc(x.si) + "40"}`, borderTop: `5px solid ${sc(x.si)}`, display: "grid", gap: 3 }}>
            <div className="flex items-center justify-between gap-1"><b style={{ fontSize: 16 * F, color: x.lv.c }}>{maClassName(x.ck)}</b><span style={{ fontSize: 12.5 * F, fontWeight: 900, color: sc(x.si) }}>{subName(x.si)}</span></div>
            <div style={{ fontSize: 14 * F, fontWeight: 900, color: "#0f172a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>👤 {x.who}</div>
            {x.who !== x.orig && <div style={{ fontSize: 11.5 * F, fontWeight: 800, color: "#64748b", textDecoration: "line-through" }}>{x.orig}</div>}
            {x.bd && <span style={{ justifySelf: "start", borderRadius: 999, padding: "2px 9px", fontSize: 11.5 * F, fontWeight: 900, background: x.bd.bg, color: x.bd.c }}>{x.bd.t}</span>}
            {x.nt && <span style={{ fontSize: 11 * F, fontWeight: 800, color: "#0369a1" }}>📝 عليها ملاحظة</span>}
            {x.vis && <span style={{ justifySelf: "start", borderRadius: 999, padding: "2px 9px", fontSize: 11.5 * F, fontWeight: 900, background: "#7c3aed", color: "#fff" }}>🎯 زيارة صفية</span>}
          </button>)}
      </div>
    </div>
  </div>;
}


const UAL_AUD = [["parent", "👪 أولياء الأمور والطلاب (بوابة الطالب)"], ["home", "🏠 زوار الصفحة الرئيسية"], ["staff", "🧑‍🏫 المعلمون والإداريون"]];

const UAL_TPL = { title: "تنبيه مهم لأولياء الأمور", text: `غدًا الخميس نستكمل الخطة الدراسية لهذا الأسبوع، ويستمتع أبناؤنا بعده بأسبوع من الراحة؛ فلنحرص على أن يُتمّوا أسبوعهم بجدٍّ وانضباط.\nولهذا نشدّد ونؤكد أهمية الحضور غدًا، كما عهدناكم شركاء وداعمين لنا؛ فلا نرضى أن تضيع ثمرة جهودنا وجهودكم بغياب غير مقبول ولا مبرر، والإجازة على الأبواب.\nننتظر طلابنا غدًا الخميس، وتقديرًا للمنضبطين، نعدهم بالتجاوز عن غياب يوم واحد من مجموع غياباتهم السابقة، وفق ما تسمح به الأنظمة.\n⚠️ سيُحتسب غياب غدٍ الخميس ويُرصد، ويمكنكم مراجعة سجل الطالب عبر موقع المدرسة.\n\nإدارة ${SP.name}` };

const UalF = ({ l, children, w }) => <label style={{ display: "grid", gap: 4, fontSize: 12.5, fontWeight: 800, color: "#475569", flex: w ? `0 1 ${w}` : "1 1 180px" }}>{l}{children}</label>;

function UrgentAlertAdmin({ by = "الإدارة" }) { const [L, setL] = useState(null); const [ed, setEd] = useState(null); const [dfy, setDfy] = useState(null); const [pv, setPv] = useState(null); const [msg, setMsg] = useState("");
  const toast = m => { setMsg(m); setTimeout(() => setMsg(""), 2800); };
  const load = async () => setL(maArr(await maGet(UAL_NODE)).filter(x => x && x.id).sort((a, b) => (b.at || 0) - (a.at || 0)));
  useEffect(() => { load(); }, []);
  const tmr = () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(10, 0, 0, 0); return ualLocal(d); };
  const blank = () => ({ id: "al" + Date.now().toString(36), title: "تنبيه", text: "", on: true, aud: { parent: true, home: true }, from: ualLocal(new Date()), to: tmr(), dur: 30, style: "modal", snd: "siren", sndS: 6, rep: "visit", col: "red" });
  const save = async (a) => { if (!String(a.text || "").trim()) { toast("⚠️ اكتب نص التنبيه"); return; } if (!maArr(UAL_AUD.map(([k]) => a.aud && a.aud[k])).some(Boolean)) { toast("⚠️ اختر من يظهر له التنبيه"); return; } if (a.to && a.from && a.to < a.from) { toast("⚠️ وقت الانتهاء قبل وقت البدء"); return; }
    const v = { ...a, ver: (a.ver || 0) + 1, at: a.at || Date.now(), upd: Date.now(), by }; const ok = await maPut(`${UAL_NODE}/${v.id}`, v); if (!ok) { toast("⚠️ تعذّر الحفظ"); return; } setEd(null); toast(v.on ? "✅ حُفظ التنبيه — سيظهر للفئات المحددة عند دخولهم في الوقت المحدد" : "💾 حُفظ (موقوف)"); load(); };
  const del = async a => { if (!window.confirm("حذف هذا التنبيه؟")) return; await fbPatch({ [`${UAL_NODE}/${a.id}`]: null }); load(); };
  const tog = async a => { await fbPatch({ [`${UAL_NODE}/${a.id}/on`]: !a.on }); load(); };
  // 📲 إشعار جوال (Web Push): يرنّ بصوت إشعارات الجوال فوراً حتى لو كان الموقع مغلقاً — لمن فعّل الإشعارات من الموقع
  const pushIt = async a => { const roles = [...(a.aud && a.aud.parent ? ["s"] : []), ...(a.aud && a.aud.staff ? ["t", "a"] : [])]; if (!roles.length) { toast("⚠️ إشعار الجوال يصل لأولياء الأمور أو المنسوبين فقط — فعّل إحدى الفئتين"); return; }
    if (!window.confirm(`إرسال «${a.title}» إشعاراً فورياً لجوالات ${roles.includes("s") ? "أولياء الأمور والطلاب" : ""}${roles.length > 1 && roles.includes("s") ? " و" : ""}${roles.includes("t") ? "المنسوبين" : ""} المشتركين في الإشعارات؟`)) return;
    const body = String(a.text || "").replace(/\s+/g, " ").trim().slice(0, 170); const r = await pushSend({ to: { roles }, title: `🚨 ${a.title}`, body, url: a.aud.parent ? "/#parent" : "/#staff", urlS: "/#parent", tag: "ual-" + a.id, urgent: true, by });
    if (r && r.ok) { await fbPatch({ [`${UAL_NODE}/${a.id}/push`]: { at: Date.now(), sent: r.sent || 0, by } }); toast(`📲 أُرسل الإشعار إلى ${maAr(r.sent || 0)} جهازاً`); load(); } else toast("⚠️ " + ((r && r.msg) || "تعذّر الإرسال")); };
  const st = a => { const now = ualLocal(new Date()); return !a.on ? ["⏸️ موقوف", "#64748b", "#f1f5f9"] : a.to && a.to < now ? ["⌛ منتهٍ", "#64748b", "#f1f5f9"] : a.from && a.from > now ? ["🕒 مجدول", "#1d4ed8", "#eff6ff"] : ["🔴 يظهر الآن", "#b91c1c", "#fee2e2"]; };
  const fmt = v => { if (!v) return "—"; try { const d = new Date(v); return d.toLocaleDateString("ar-SA", { weekday: "long", day: "numeric", month: "long" }) + " " + d.toLocaleTimeString("ar-SA", { hour: "numeric", minute: "2-digit" }); } catch { return v; } };
  return <div className="grid gap-3" dir="rtl">
    <div style={{ borderRadius: 24, padding: "18px 20px", color: "#fff", background: "radial-gradient(600px 200px at 110% -30%,rgba(255,255,255,.18),transparent 60%),linear-gradient(135deg,#7f1d1d,#b91c1c 55%,#ef4444)", boxShadow: "0 20px 40px -24px #7f1d1d", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontSize: 44 }}>🚨</span><div style={{ flex: 1, minWidth: 220 }}><b style={{ fontSize: 21 }}>التنبيهات العاجلة المنبثقة</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>رسالة تظهر فور دخول الموقع لأولياء الأمور أو الزوار أو المنسوبين — بوقت محدد ومدة عرض وصوت صفارة</div></div>
      <button className="ma-btn" style={{ background: "#fff", color: "#b91c1c", fontWeight: 900 }} onClick={() => setEd(blank())}>➕ تنبيه جديد</button><button className="ma-btn" style={{ background: "#fff3", color: "#fff", border: "1.5px solid #fff8" }} onClick={() => setEd({ ...blank(), ...UAL_TPL, day: ualNext(maKey(new Date())), trk: true })}>📋 قالب: الحضور غداً الخميس</button></div>
    {ed && <div className="ma-card p-4 grid gap-3" style={{ border: "2px solid #fca5a5" }}>
      <b style={{ fontSize: 16 }}>{L && L.some(x => x.id === ed.id) ? "✏️ تعديل التنبيه" : "➕ تنبيه جديد"}</b>
      <UalF l="عنوان التنبيه"><input className="ma-inp" value={ed.title} onChange={e => setEd({ ...ed, title: e.target.value })} /></UalF>
      <UalF l="نص الرسالة (السطر الذي يبدأ بـ ⚠️ يظهر مميزاً)"><textarea className="ma-inp" rows={8} style={{ lineHeight: 1.9 }} value={ed.text} onChange={e => setEd({ ...ed, text: e.target.value })} /></UalF>
      <div><div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", marginBottom: 4 }}>يظهر لـ</div><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{UAL_AUD.map(([k, l]) => <label key={k} className="ma-btn" style={{ background: ed.aud[k] ? "#fee2e2" : "#fff", border: `1.5px solid ${ed.aud[k] ? "#ef4444" : "#e2e8f0"}`, cursor: "pointer" }}><input type="checkbox" checked={!!ed.aud[k]} onChange={e => setEd({ ...ed, aud: { ...ed.aud, [k]: e.target.checked } })} /> {l}</label>)}</div></div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><UalF l="🕒 يبدأ الظهور"><input type="datetime-local" className="ma-inp" value={ed.from || ""} onChange={e => setEd({ ...ed, from: e.target.value })} /></UalF><UalF l="⌛ يتوقف الظهور"><input type="datetime-local" className="ma-inp" value={ed.to || ""} onChange={e => setEd({ ...ed, to: e.target.value })} /></UalF>
        <UalF l="⏱️ مدة العرض ثم يختفي" w="170px"><select className="ma-inp" value={ed.dur} onChange={e => setEd({ ...ed, dur: +e.target.value })}>{[10, 15, 20, 30, 45, 60, 90, 0].map(s => <option key={s} value={s}>{s ? `${maAr(s)} ثانية` : "حتى يغلقه القارئ"}</option>)}</select></UalF></div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <UalF l="🖼️ طريقة العرض"><select className="ma-inp" value={ed.style} onChange={e => setEd({ ...ed, style: e.target.value })}><option value="modal">نافذة منبثقة وسط الشاشة</option><option value="flash">نافذة مع وميض الشاشة (إنذار)</option><option value="banner">شريط في أعلى الصفحة</option></select></UalF>
        <UalF l="🔊 الصوت"><select className="ma-inp" value={ed.snd} onChange={e => setEd({ ...ed, snd: e.target.value })}><option value="siren">صفارة إنذار</option><option value="bell">جرس تنبيه</option><option value="none">بدون صوت</option></select></UalF>
        {ed.snd !== "none" && <UalF l="مدة الصوت" w="130px"><select className="ma-inp" value={ed.sndS} onChange={e => setEd({ ...ed, sndS: +e.target.value })}>{[3, 6, 10, 15, 30].map(s => <option key={s} value={s}>{maAr(s)} ث</option>)}</select></UalF>}
        <UalF l="🎨 اللون"><select className="ma-inp" value={ed.col} onChange={e => setEd({ ...ed, col: e.target.value })}>{Object.entries(UAL_COL).map(([k, v]) => <option key={k} value={k}>{v[3]}</option>)}</select></UalF>
        <UalF l="🔁 التكرار"><select className="ma-inp" value={ed.rep} onChange={e => setEd({ ...ed, rep: e.target.value })}><option value="visit">مرة في كل زيارة للموقع</option><option value="every">عند كل فتح للصفحة</option><option value="once">مرة واحدة فقط لكل جهاز</option></select></UalF></div>
      {ed.aud && ed.aud.parent && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "flex-end", padding: "10px 12px", borderRadius: 14, background: "#111827", color: "#fff" }}>
        <UalF l={<span style={{ color: "#fde68a" }}>⛔ يوم الحضور المستهدف — لرصد «الغياب رغم التنبيه»</span>}><input type="date" className="ma-inp" value={ed.day || ""} onChange={e => setEd({ ...ed, day: e.target.value, trk: true })} /></UalF>
        <label style={{ fontWeight: 800, fontSize: 12.5 }}><input type="checkbox" checked={ed.trk !== false} onChange={e => setEd({ ...ed, trk: e.target.checked })} /> رصد الغائبين في هذا اليوم وتمييزهم لدى أولياء أمورهم</label>
        <small style={{ flexBasis: "100%", fontWeight: 700, opacity: .85 }}>{ed.trk === false ? "الرصد موقوف لهذا التنبيه" : ualDay(ed) ? `سيُرصد غياب يوم ${maDay(maDate(ualDay(ed)))} ${maHijri(maDate(ualDay(ed)))}${ed.day ? "" : " (استُنتج من كلمة «غداً»)"}` : "اختر اليوم الذي يحثّ التنبيه على حضوره"}</small></div>}
      <label style={{ fontWeight: 800, fontSize: 13.5 }}><input type="checkbox" checked={!!ed.on} onChange={e => setEd({ ...ed, on: e.target.checked })} /> مفعّل</label>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="ma-btn pri" onClick={() => save(ed)}>💾 حفظ ونشر</button><button className="ma-btn" onClick={() => setPv(ed)}>👁️ معاينة مع الصوت</button><button className="ma-btn" onClick={() => setEd(null)}>إلغاء</button></div>
      <small style={{ color: "#64748b", fontWeight: 700, lineHeight: 1.8 }}>ℹ️ المتصفحات تمنع تشغيل الصوت تلقائياً قبل أن يلمس الزائر الشاشة — يبدأ الصوت مع أول لمسة، ويظهر زر «🔊 اضغط لتشغيل الصوت».</small></div>}
    {L === null ? <div className="ma-card p-4" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳</div> : !L.length ? <div className="ma-card p-5" style={{ textAlign: "center", color: "#64748b", fontWeight: 800 }}>لا توجد تنبيهات — أنشئ تنبيهاً جديداً أو استخدم القالب</div>
      : L.map(a => { const s = st(a), C = UAL_COL[a.col] || UAL_COL.red; return <div key={a.id} className="ma-card p-3 grid gap-2" style={{ borderRight: `6px solid ${C[0]}` }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ fontSize: 15.5 }}>🚨 {a.title}</b><span style={{ background: s[2], color: s[1], borderRadius: 999, padding: "2px 10px", fontSize: 12, fontWeight: 900 }}>{s[0]}</span><span style={{ flex: 1 }} />
          <button className="ma-btn" onClick={() => setPv(a)}>👁️</button><button className="ma-btn" style={{ background: "#fef2f2", color: "#b91c1c", fontWeight: 900 }} onClick={() => pushIt(a)}>📲 إشعار للجوالات الآن</button>{ualDay(a) && ualDay(a) <= maKey(new Date()) && <button className="ma-btn" style={{ background: "#111827", color: "#fde68a", fontWeight: 900 }} onClick={() => setDfy(dfy === a.id ? null : a.id)}>⛔ الغائبون رغم التنبيه</button>}<button className="ma-btn" onClick={() => setEd({ ...a, aud: { ...a.aud } })}>✏️ تعديل</button><button className="ma-btn" onClick={() => tog(a)}>{a.on ? "⏸️ إيقاف" : "▶️ تفعيل"}</button><button className="ma-btn" style={{ color: "#b91c1c" }} onClick={() => del(a)}>🗑</button></div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#334155", whiteSpace: "pre-wrap", maxHeight: 66, overflow: "hidden" }}>{a.text}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", fontSize: 11.5, fontWeight: 800, color: "#475569" }}><span>🕒 {fmt(a.from)} ← {fmt(a.to)}</span><span>• ⏱️ {a.dur ? `${maAr(a.dur)} ث` : "حتى الإغلاق"}</span><span>• {UAL_AUD.filter(([k]) => a.aud && a.aud[k]).map(([, l]) => l.split(" (")[0]).join("، ")}</span><span>• {a.snd === "none" ? "🔇" : a.snd === "bell" ? "🔔 جرس" : "🚨 صفارة"}</span>{a.push && <span style={{ color: "#b91c1c" }}>• 📲 أُرسل إشعار جوال لـ {maAr(a.push.sent || 0)} جهاز</span>}{ualDay(a) && <span style={{ color: "#111827" }}>• ⛔ يرصد غياب {maDay(maDate(ualDay(a)))} {maHijri(maDate(ualDay(a)))}</span>}</div>
        {dfy === a.id && <UalDefyAdmin a={a} by={by} onClose={() => setDfy(null)} />}</div>; })}
    {pv && <UalShow a={pv} preview onClose={() => setPv(null)} />}
    {msg && <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", background: "#0f172a", color: "#fff", borderRadius: 14, padding: "10px 16px", fontWeight: 800, zIndex: 999 }}>{msg}</div>}
  </div>; }


const WP_DAYS = ["", "الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

const wpId = () => "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

function WeeklyPlanPage() {
  const [list, setList] = useState([]); const [ed, setEd] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [prev, setPrev] = useState(false);
  const [meta, setMeta] = useState({ title: "الخطة الأسبوعية", sub: "" }); const [metaEd, setMetaEd] = useState(false);
  const fileRef = useRef(null); const covRef = useRef(null);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3200); };
  const load = async () => { const [d, m] = await Promise.all([maGet(WP_NODE), maGet(WP_NODE + "-meta")]); setList(wpSort(maArr(d).filter(x => x && x.id))); if (m) setMeta(p => ({ ...p, ...m })); };
  useEffect(() => { load(); }, []);
  const link = window.location.origin + window.location.pathname + "#weekly";
  const blank = () => { const nx = (Math.max(0, ...list.map(x => +x.num || 0)) || list.length) + 1; return { id: wpId(), num: nx, title: `الخطة الأسبوعية — الأسبوع ${WP_ORD[nx - 1] || maAr(nx)}`, date: maKey(new Date()), day: "", sub: "", theme: WP_THEMES[nx % WP_THEMES.length].k, pdfUrl: "", pages: 0, blocks: [], mode: "book", desc: "", _new: true }; };
  const edit = async (w) => { setBusy("load"); let imgs = null; if (w.pages > 0) imgs = maArr(await maGet(`${WP_PG}/${w.id}`)); let cov = ""; if (w.hasCover) { const c = await maGet(`${WP_COV}/${w.id}`); if (typeof c === "string") cov = c; } setEd({ ...JSON.parse(JSON.stringify(w)), mode: wpMode(w), desc: w.desc || "", _cover: cov, blocks: maArr(w.blocks).map(b => ({ ...b, opts: b.t === "q" ? maArr(b.opts) : undefined })), _imgs: imgs }); setBusy(""); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50); };
  const setB = (k, patch) => setEd(e => ({ ...e, blocks: e.blocks.map((b, j) => j === k ? { ...b, ...patch } : b) }));
  const addB = t => setEd(e => ({ ...e, blocks: [...e.blocks, t === "q" ? { t, v: "", opts: ["", "", ""], ok: 0 } : { t, v: "", url: "" }] }));
  const mvB = (k, d) => setEd(e => { const b = [...e.blocks]; const j = k + d; if (j < 0 || j >= b.length) return e; [b[k], b[j]] = [b[j], b[k]]; return { ...e, blocks: b }; });
  const onPdf = async (e) => {
    const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
    try {
      if (f.type.startsWith("image/")) { const u = await licCompressImage(f); setEd(x => ({ ...x, _imgs: [...(x._imgs || []), u], _imgDirty: true })); return; }
      setBusy("تحويل PDF…"); const imgs = await wpPdfToImages(f, (i, n) => setBusy(`تحويل الصفحة ${maAr(i)} من ${maAr(n)}…`));
      setEd(x => ({ ...x, _imgs: imgs, _imgDirty: true })); toast(`✅ تحوّل الملف إلى ${maAr(imgs.length)} صفحة`);
    } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); }
    setBusy("");
  };
  const fromLink = async () => {
    if (!ed.pdfUrl) return; if (wpDrive(ed.pdfUrl)) { alert("روابط Google Drive تُعرض مباشرة داخل الصفحة. لتحويلها إلى كتاب متحرك: نزّل الملف ثم ارفعه بزر «رفع ملف PDF»."); return; }
    setBusy("تحويل الرابط…");
    try { const imgs = await wpPdfToImages(ed.pdfUrl, (i, n) => setBusy(`تحويل الصفحة ${maAr(i)} من ${maAr(n)}…`)); setEd(x => ({ ...x, _imgs: imgs, _imgDirty: true })); toast(`✅ تحوّل الرابط إلى ${maAr(imgs.length)} صفحة`); }
    catch { alert("لا يسمح هذا الموقع بقراءة الملف مباشرة. سيُعرض الرابط داخل الصفحة كما هو، أو نزّل الملف وارفعه لتحويله إلى كتاب متحرك."); }
    setBusy("");
  };
  const save = async () => {
    if (!ed.title.trim()) { alert("اكتب عنوان الأسبوع"); return; }
    setBusy("حفظ…");
    if (ed.mode === "drive" && !String(ed.pdfUrl || "").trim()) { alert("ضع رابط Google Drive للخطة"); return; }
    const imgs = ed.mode === "drive" ? [] : (ed._imgs || []);
    if (ed._coverDirty) { if (ed._cover) { setBusy("رفع الصورة…"); const ok = await maPut(`${WP_COV}/${ed.id}`, ed._cover); if (!ok) { setBusy(""); alert("⚠️ تعذّر رفع الصورة"); return; } } else { try { await fetch(`${FIREBASE_URL}/school/${WP_COV}/${ed.id}.json`, { method: "DELETE" }); } catch {} } }
    if (ed.mode === "drive" && (ed.pages > 0)) { try { await fetch(`${FIREBASE_URL}/school/${WP_PG}/${ed.id}.json`, { method: "DELETE" }); } catch {} }
    if (ed._imgDirty && ed.mode !== "drive") {
      try { await fetch(`${FIREBASE_URL}/school/${WP_PG}/${ed.id}.json`, { method: "DELETE" }); } catch {}
      for (let k = 0; k < imgs.length; k++) { setBusy(`رفع الصفحة ${maAr(k + 1)} من ${maAr(imgs.length)}…`); const ok = await maPut(`${WP_PG}/${ed.id}/${k}`, imgs[k]); if (!ok) { setBusy(""); alert("⚠️ تعذّر رفع صفحة — تحقق من الاتصال وأعد الحفظ"); return; } }
    }
    const rec = { id: ed.id, num: +ed.num || 0, title: ed.title.trim(), date: ed.date || "", day: ed.day || "", sub: (ed.sub || "").trim(), theme: ed.theme, pdfUrl: (ed.pdfUrl || "").trim(), pages: imgs.length, mode: ed.mode || "book", desc: (ed.desc || "").trim(), hasCover: !!ed._cover, hidden: !!ed.hidden, at: ed.at || Date.now(), upd: Date.now(),
      blocks: ed.blocks.filter(b => (b.v && String(b.v).trim()) || b.url).map(b => b.t === "q" ? { t: "q", v: b.v, opts: maArr(b.opts).filter(o => String(o).trim()), ok: +b.ok || 0 } : b.t === "l" ? { t: "l", v: b.v || "", url: b.url || "" } : { t: b.t, v: b.v }) };
    const ok = await maPut(`${WP_NODE}/${ed.id}`, rec); setBusy("");
    if (!ok) { alert("⚠️ تعذّر الحفظ"); return; }
    setList(p => wpSort([...p.filter(x => x.id !== rec.id), rec])); setEd(null); setPrev(false); toast("✅ تم نشر الأسبوع — يظهر فوراً على نفس الرابط");
  };
  const del = async (w) => { if (!window.confirm(`حذف «${w.title}»؟`)) return; try { await fetch(`${FIREBASE_URL}/school/${WP_NODE}/${w.id}.json`, { method: "DELETE" }); await fetch(`${FIREBASE_URL}/school/${WP_PG}/${w.id}.json`, { method: "DELETE" }); await fetch(`${FIREBASE_URL}/school/${WP_COV}/${w.id}.json`, { method: "DELETE" }); } catch {} setList(p => p.filter(x => x.id !== w.id)); toast("🗑 تم الحذف"); };
  const toggleHide = async (w) => { const v = { ...w, hidden: !w.hidden }; await maPut(`${WP_NODE}/${w.id}`, v); setList(p => p.map(x => x.id === w.id ? v : x)); };
  const saveMeta = async () => { await maPut(WP_NODE + "-meta", meta); setMetaEd(false); toast("✅ تم"); };
  const BT = { h: "🔠 عنوان", p: "📝 نص", ul: "📋 قائمة نقاط", l: "🔗 رابط", q: "❓ سؤال اختيار من متعدد" };
  const inp = { className: "ma-inp" };
  if (prev && ed) return <div style={{ position: "fixed", inset: 0, zIndex: 700, overflow: "auto", background: "#f1f5f9" }}><WeeklyPreview ed={ed} onClose={() => setPrev(false)} /></div>;
  return (
    <div className="ma wp px-3 md:px-6 py-4" dir="rtl">
      <style>{MA_CSS + WP_CSS}</style>
      <div className="grid gap-4" style={{ maxWidth: 1000, margin: "0 auto" }}>
        <PlanViews k="w" />
        <div className="wp-top" style={{ borderRadius: 26, padding: "22px 22px" }}><div className="wp-in">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div><div style={{ fontSize: 24, fontWeight: 900 }}>🗓️ الخطة الأسبوعية</div><div style={{ fontSize: 13, fontWeight: 700, opacity: .85 }}>صفحة واحدة متسلسلة — كل أسبوع صفحة مستقلة، والرابط ثابت لا يتغير</div></div>
            {!ed && <button className="ma-btn gold" style={{ padding: "12px 20px", fontSize: 15 }} onClick={() => setEd(blank())}>＋ أسبوع جديد</button>}
          </div>
        </div></div>

        <div className="ma-card" style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", background: "linear-gradient(90deg,#f0fdfa,#fff)", borderColor: "#99f6e4" }}>
          <span style={{ fontWeight: 900, fontSize: 13.5, color: "#0f766e" }}>🔗 الرابط الثابت لأولياء الأمور:</span>
          <span dir="ltr" style={{ flex: "1 1 220px", minWidth: 0, background: "#fff", border: "1px solid #ccfbf1", borderRadius: 10, padding: "6px 10px", fontSize: 12.5, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", userSelect: "all" }}>{link}</span>
          <button className="ma-btn" onClick={() => { try { navigator.clipboard.writeText(link); toast("✅ تم نسخ الرابط"); } catch {} }}>📋 نسخ</button>
          <a className="ma-btn pri" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent("🗓️ " + (meta.title || "الخطة الأسبوعية") + ` — ${SP.name}\nرابط ثابت يُحدَّث كل أسبوع:\n` + link)}`}>💬 واتساب</a>
          <a className="ma-btn" href={link} target="_blank" rel="noreferrer">↗ فتح الصفحة</a>
          <button className="ma-btn" onClick={() => setMetaEd(!metaEd)}>⚙️ عنوان الصفحة</button>
          {metaEd && <div className="flex gap-2 flex-wrap" style={{ width: "100%" }}><input {...inp} style={{ flex: "1 1 200px" }} value={meta.title} onChange={e => setMeta({ ...meta, title: e.target.value })} placeholder="عنوان الصفحة" /><input {...inp} style={{ flex: "2 1 260px" }} value={meta.sub || ""} onChange={e => setMeta({ ...meta, sub: e.target.value })} placeholder="وصف قصير (مثال: الصف الأول المتوسط)" /><button className="ma-btn pri" onClick={saveMeta}>حفظ</button></div>}
        </div>

        {ed && (() => { const th = wpTheme(ed.theme); const dt = wpDates(ed.date); return (
          <div className="ma-card" style={{ overflow: "hidden", borderColor: th.b }}>
            <div style={{ padding: "14px 18px", background: `linear-gradient(135deg,${th.s},#fff)`, borderBottom: "1px solid #eef2f6", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <b style={{ fontSize: 17, color: th.a, flex: 1 }}>{ed._new ? "＋ إضافة أسبوع" : "✏️ تعديل الأسبوع"}</b>
              <button className="ma-btn" onClick={() => setPrev(true)}>👁 معاينة</button>
              <button className="ma-btn" onClick={() => { if (window.confirm("إلغاء التعديلات؟")) setEd(null); }}>إلغاء</button>
              <button className="ma-btn pri" style={{ padding: "10px 22px" }} disabled={!!busy} onClick={save}>{busy || "🚀 حفظ ونشر"}</button>
            </div>
            <div className="p-4 grid gap-4">
              <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
                {[["book", "📖", "كتاب يُتصفَّح", "ارفع ملف PDF فيتحول إلى كتاب تُقلَّب صفحاته"], ["drive", "📂", "رابط Google Drive", "صورة توضيحية وشرح في الأعلى وزر يفتح الخطة من درايف"]].map(([k, ic, t, d]) => { const on = (ed.mode || "book") === k; return (
                  <button key={k} type="button" onClick={() => setEd({ ...ed, mode: k })} style={{ display: "flex", gap: 12, alignItems: "center", textAlign: "right", padding: 14, borderRadius: 18, border: `2px solid ${on ? th.a : "#e2e8f0"}`, background: on ? `linear-gradient(135deg,${th.s},#fff)` : "#fff", cursor: "pointer", fontFamily: "inherit", boxShadow: on ? `0 14px 24px -18px ${th.a}` : "none" }}>
                    <span style={{ width: 52, height: 52, borderRadius: 16, display: "grid", placeItems: "center", fontSize: 26, background: on ? `linear-gradient(135deg,${th.a},${th.b})` : "#f1f5f9", flex: "none" }}>{ic}</span>
                    <span><b style={{ display: "block", fontSize: 15.5, color: on ? th.a : "#0f172a" }}>{on ? "✓ " : ""}{t}</b><small style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>{d}</small></span>
                  </button>); })}
              </div>
              <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))" }}>
                <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", gridColumn: "1/-1" }}>عنوان الأسبوع<input {...inp} value={ed.title} onChange={e => setEd({ ...ed, title: e.target.value })} /></label>
                <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>رقم الأسبوع<select {...inp} value={ed.num || ""} style={{ fontWeight: 900, fontSize: 15 }} onChange={e => { const n = +e.target.value; const auto = !ed.title || /^الخطة الأسبوعية — الأسبوع/.test(ed.title); setEd({ ...ed, num: n, title: auto && n ? `الخطة الأسبوعية — الأسبوع ${WP_ORD[n - 1] || maAr(n)}` : ed.title }); }}><option value="">—</option>{WP_ORD.map((o, k) => <option key={k} value={k + 1}>{maAr(k + 1)} — {o}</option>)}</select></label>
                <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>التاريخ (اختياري — ولو قديماً)<div className="flex gap-1"><input type="date" {...inp} value={ed.date || ""} onChange={e => setEd({ ...ed, date: e.target.value })} />{ed.date && <button type="button" className="ma-btn" style={{ padding: "4px 10px" }} title="بدون تاريخ" onClick={() => setEd({ ...ed, date: "" })}>✕</button>}</div><small style={{ color: th.a }}>{dt ? `${dt.h} • ${dt.g}` : "بدون تاريخ"}</small></label>
                <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>اليوم (اختياري)<select {...inp} value={ed.day || ""} onChange={e => setEd({ ...ed, day: e.target.value })}>{WP_DAYS.map(d => <option key={d} value={d}>{d || "— بدون —"}</option>)}{dt && !WP_DAYS.includes(dt.dn) ? null : null}</select>{dt && <small style={{ color: "#94a3b8", cursor: "pointer" }} onClick={() => setEd({ ...ed, day: dt.dn })}>اضغط لاستخدام «{dt.dn}»</small>}</label>
                <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>وسم (اختياري)<input {...inp} value={ed.sub || ""} onChange={e => setEd({ ...ed, sub: e.target.value })} placeholder="مثال: الصف الأول" /></label>
              </div>
              <div><div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", marginBottom: 6 }}>🎨 لون الصفحة</div><div className="flex gap-2 flex-wrap">{WP_THEMES.map(t => <button key={t.k} type="button" onClick={() => setEd({ ...ed, theme: t.k })} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 999, border: `2px solid ${ed.theme === t.k ? t.a : "#e2e8f0"}`, background: ed.theme === t.k ? t.s : "#fff", fontFamily: "inherit", fontWeight: 800, fontSize: 12.5, cursor: "pointer", color: t.a }}><span style={{ width: 18, height: 18, borderRadius: "50%", background: `linear-gradient(135deg,${t.a},${t.b})` }} />{t.n}</button>)}</div></div>

              <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>📝 شرح / توضيح يظهر أعلى الخطة (اختياري)<textarea className="ma-inp" rows={3} style={{ height: "auto", padding: 10, marginTop: 4 }} value={ed.desc || ""} onChange={e => setEd({ ...ed, desc: e.target.value })} placeholder="مثال: خطة الأسبوع الخامس لجميع المواد — نأمل متابعة الواجبات والاختبارات القصيرة…" /></label>
              {ed.mode === "drive" && <div style={{ border: `2px dashed ${th.b}`, borderRadius: 18, padding: 14, background: th.s }} className="grid gap-3">
                <b style={{ fontSize: 14.5, color: th.a }}>📂 رابط Google Drive + صورة توضيحية</b>
                <div className="flex gap-2 flex-wrap items-center">
                  <input {...inp} dir="ltr" style={{ flex: "1 1 300px" }} value={ed.pdfUrl || ""} onChange={e => setEd({ ...ed, pdfUrl: e.target.value })} placeholder="https://drive.google.com/file/d/…" />
                  {ed.pdfUrl && <span className="pt-st" style={{ background: wpDrive(ed.pdfUrl) ? "#dcfce7" : "#fef3c7", color: wpDrive(ed.pdfUrl) ? "#15803d" : "#b45309" }}>{wpDrive(ed.pdfUrl) ? "✓ رابط درايف صحيح" : "رابط عادي (سيفتح كما هو)"}</span>}
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>💡 في درايف: مشاركة ← «أي شخص لديه الرابط» ← نسخ الرابط</div>
                <div className="flex gap-3 items-center flex-wrap">
                  <input ref={covRef} type="file" accept="image/*,application/pdf" hidden onChange={async e => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; setBusy("ضغط الصورة…"); try { let u; if (f.type === "application/pdf") { u = (await wpPdfToImages(f))[0]; } else u = await licCompressImage(f); setEd(x => ({ ...x, _cover: u, _coverDirty: true })); } catch { alert("تعذّر قراءة الصورة"); } setBusy(""); }} />
                  {ed._cover ? <img src={ed._cover} alt="" style={{ height: 120, borderRadius: 14, border: "1px solid #e2e8f0", boxShadow: "0 10px 20px -14px rgba(0,0,0,.4)" }} /> : <div onClick={() => covRef.current?.click()} style={{ width: 170, height: 120, borderRadius: 14, border: `2px dashed ${th.b}`, display: "grid", placeItems: "center", color: th.a, fontWeight: 900, cursor: "pointer", background: "#fff", textAlign: "center", fontSize: 12.5 }}>🖼️<br />صورة من الخطة</div>}
                  <div className="grid gap-2"><button className="ma-btn grn" disabled={!!busy} onClick={() => covRef.current?.click()}>{ed._cover ? "🔄 تغيير الصورة" : "🖼️ إضافة صورة توضيحية"}</button>{ed._cover && <button className="ma-btn" onClick={() => setEd(x => ({ ...x, _cover: "", _coverDirty: true }))}>🗑 إزالة الصورة</button>}</div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b", flex: "1 1 200px" }}>لقطة شاشة من الخطة (صورة أو أول صفحة من PDF) — تظهر كبيرة أعلى الأسبوع، ويكبّرها ولي الأمر بالضغط عليها</div>
                </div>
                {busy && busy !== "load" && <div style={{ fontWeight: 900, color: "#0f766e" }}>⏳ {busy}</div>}
              </div>}
              {ed.mode !== "drive" && <div style={{ border: "1.5px dashed #cbd5e1", borderRadius: 18, padding: 14, background: "#f8fafc" }} className="grid gap-3">
                <b style={{ fontSize: 14.5 }}>📄 ملف الخطة (PDF) — يتحول إلى كتاب متحرك تُقلَّب صفحاته</b>
                <div className="flex gap-2 flex-wrap items-center">
                  <input ref={fileRef} type="file" accept="application/pdf,image/*" hidden onChange={onPdf} />
                  <button className="ma-btn grn" disabled={!!busy} onClick={() => fileRef.current?.click()}>📤 رفع ملف PDF أو صورة</button>
                  <span style={{ fontSize: 12, fontWeight: 800, color: "#94a3b8" }}>أو</span>
                  <input {...inp} dir="ltr" style={{ flex: "1 1 260px" }} value={ed.pdfUrl || ""} onChange={e => setEd({ ...ed, pdfUrl: e.target.value })} placeholder="https://… رابط PDF أو Google Drive أو أي رابط" />
                  {ed.pdfUrl && <button className="ma-btn" disabled={!!busy} onClick={fromLink}>🔄 تحويل الرابط لكتاب</button>}
                </div>
                {busy && busy !== "load" && <div style={{ fontWeight: 900, color: "#0f766e" }}>⏳ {busy}</div>}
                {ed._imgs && ed._imgs.length > 0 && <div className="flex gap-2 flex-wrap items-center">{ed._imgs.map((u, k) => <div key={k} style={{ position: "relative" }}><img src={u} alt="" style={{ height: 90, borderRadius: 8, border: "1px solid #e2e8f0", background: "#fff" }} /><button type="button" onClick={() => setEd(x => ({ ...x, _imgs: x._imgs.filter((_, j) => j !== k), _imgDirty: true }))} style={{ position: "absolute", top: -6, left: -6, width: 22, height: 22, borderRadius: "50%", border: "none", background: "#ef4444", color: "#fff", cursor: "pointer", fontSize: 12 }}>✕</button><div style={{ textAlign: "center", fontSize: 11, fontWeight: 800, color: "#64748b" }}>{maAr(k + 1)}</div></div>)}<button className="ma-btn" onClick={() => { if (window.confirm("إزالة كل الصفحات؟")) setEd(x => ({ ...x, _imgs: [], _imgDirty: true })); }}>🗑 إزالة الكل</button></div>}
              </div>}

              <div className="grid gap-3">
                <b style={{ fontSize: 14.5 }}>🧩 محتوى إضافي</b>
                {ed.blocks.map((b, k) => (
                  <div key={k} style={{ border: "1px solid #e2e8f0", borderRadius: 16, padding: 12, background: "#fff" }} className="grid gap-2">
                    <div className="flex items-center gap-2"><b style={{ fontSize: 13, color: th.a, flex: 1 }}>{BT[b.t]}</b><button className="ma-btn" style={{ padding: "3px 9px" }} onClick={() => mvB(k, -1)}>▲</button><button className="ma-btn" style={{ padding: "3px 9px" }} onClick={() => mvB(k, 1)}>▼</button><button className="ma-btn" style={{ padding: "3px 9px", color: "#b91c1c" }} onClick={() => setEd(e => ({ ...e, blocks: e.blocks.filter((_, j) => j !== k) }))}>🗑</button></div>
                    {b.t === "h" && <input {...inp} value={b.v} onChange={e => setB(k, { v: e.target.value })} placeholder="العنوان…" style={{ fontWeight: 900 }} />}
                    {(b.t === "p" || b.t === "ul") && <textarea className="ma-inp" rows={b.t === "ul" ? 4 : 3} style={{ height: "auto", padding: 10 }} value={b.v} onChange={e => setB(k, { v: e.target.value })} placeholder={b.t === "ul" ? "كل سطر نقطة…" : "النص…"} />}
                    {b.t === "l" && <div className="flex gap-2 flex-wrap"><input {...inp} style={{ flex: "1 1 180px" }} value={b.v} onChange={e => setB(k, { v: e.target.value })} placeholder="اسم الرابط (مثال: واجب الرياضيات)" /><input {...inp} dir="ltr" style={{ flex: "2 1 240px" }} value={b.url} onChange={e => setB(k, { url: e.target.value })} placeholder="https://…" /></div>}
                    {b.t === "q" && <>
                      <input {...inp} value={b.v} onChange={e => setB(k, { v: e.target.value })} placeholder="نص السؤال…" />
                      {(Array.isArray(b.opts) ? b.opts : maArr(b.opts)).map((o, j) => <div key={j} className="flex gap-2 items-center"><label style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 800, color: +b.ok === j ? "#15803d" : "#94a3b8", cursor: "pointer", whiteSpace: "nowrap" }}><input type="radio" checked={+b.ok === j} onChange={() => setB(k, { ok: j })} />الصحيح</label><input {...inp} value={o} onChange={e => setB(k, { opts: b.opts.map((x, i) => i === j ? e.target.value : x) })} placeholder={`الخيار ${maAr(j + 1)}`} /><button className="ma-btn" style={{ padding: "3px 9px" }} onClick={() => setB(k, { opts: b.opts.filter((_, i) => i !== j), ok: +b.ok >= j && +b.ok > 0 ? +b.ok - 1 : +b.ok })}>✕</button></div>)}
                      <button className="ma-btn" style={{ justifySelf: "start" }} onClick={() => setB(k, { opts: [...b.opts, ""] })}>＋ خيار</button>
                    </>}
                  </div>))}
                <div className="flex gap-2 flex-wrap">{Object.entries(BT).map(([t, l]) => <button key={t} className="ma-btn" onClick={() => addB(t)}>＋ {l}</button>)}</div>
              </div>
            </div>
          </div>); })()}

        <div className="grid gap-3">
          <b style={{ fontSize: 15 }}>📚 الأسابيع المنشورة ({maAr(list.length)})</b>
          {list.map((w, k) => { const th = wpTheme(w.theme); const dt = wpDates(w.date); return (
            <div key={w.id} className="flex items-center gap-3 flex-wrap" style={{ background: "#fff", border: "1px solid #eef2f6", borderRight: `6px solid ${th.a}`, borderRadius: 18, padding: "12px 14px", opacity: w.hidden ? .55 : 1 }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, display: "grid", placeItems: "center", background: `linear-gradient(135deg,${th.a},${th.b})`, color: "#fff", fontWeight: 900, fontSize: 20 }}>{w.num ? maAr(w.num) : "•"}</div>
              <div style={{ flex: "1 1 220px", minWidth: 0 }}><div style={{ fontWeight: 900, fontSize: 15 }}>{w.title} {k === 0 && !w.hidden && <span className="pt-st" style={{ background: "#fef3c7", color: "#b45309", fontSize: 11 }}>الأحدث</span>} {w.hidden && <span style={{ fontSize: 11, color: "#94a3b8" }}>(مخفي)</span>}</div><div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>{w.day ? w.day + " • " : ""}{dt ? `${dt.h} • ${dt.g}` : ""} • {wpMode(w) === "drive" ? `📂 درايف${w.hasCover ? " + صورة" : ""}` : w.pages ? `📖 ${maAr(w.pages)} صفحة` : w.pdfUrl ? "🔗 رابط" : "بدون ملف"} • {maAr(maArr(w.blocks).length)} عنصر</div></div>
              <button className="ma-btn" onClick={() => edit(w)}>✏️ تعديل</button>
              <button className="ma-btn" onClick={() => toggleHide(w)}>{w.hidden ? "👁 إظهار" : "🙈 إخفاء"}</button>
              <button className="ma-btn" style={{ color: "#b91c1c" }} onClick={() => del(w)}>🗑</button>
            </div>); })}
          {!list.length && <div className="ma-card p-8 text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد أسابيع بعد — اضغط «＋ أسبوع جديد»</div>}
        </div>
      </div>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}

function WeeklyPreview({ ed, onClose }) {
  return (
    <div className="wp" dir="rtl" style={{ minHeight: "100vh", background: "#f1f5f9", paddingBottom: 40 }}>
      <style>{WP_CSS}</style>
      <div style={{ position: "sticky", top: 0, zIndex: 40, background: "#0f172a", color: "#fff", padding: "10px 16px", display: "flex", alignItems: "center", gap: 10 }}><b style={{ flex: 1 }}>👁 معاينة الأسبوع قبل النشر</b><button onClick={onClose} style={{ background: "#fff", color: "#0f172a", border: "none", borderRadius: 999, padding: "6px 16px", fontFamily: "inherit", fontWeight: 900, cursor: "pointer" }}>✕ رجوع للتحرير</button></div>
      <div className="wp-list"><WpWeekPage w={{ ...ed, pages: (ed._imgs || []).length }} idx={0} isNew preview /></div>
    </div>
  );
}


function WeeklyPlanPublic({ onBack, embedded, who }) {
  useEffect(() => { if (!embedded || who) planHit("w", who); }, []);
  const [list, setList] = useState(null); const [cur, setCur] = useState(null); const [meta, setMeta] = useState({});
  useEffect(() => { (async () => { const [d, m] = await Promise.all([maGet(WP_NODE), maGet(WP_NODE + "-meta")]); setMeta(m || {}); setList(wpSort(maArr(d).filter(x => x && x.id && !x.hidden))); })(); }, []);
  useEffect(() => {
    if (!list || !list.length) return;
    const io = new IntersectionObserver(es => { const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setCur(v.target.id.slice(3)); }, { rootMargin: "-40% 0px -55% 0px" });
    list.forEach(w => { const el = document.getElementById(`wk-${w.id}`); if (el) io.observe(el); }); return () => io.disconnect();
  }, [list]);
  const jump = id => { const el = document.getElementById(`wk-${id}`); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };
  return (
    <div className="wp" dir="rtl" style={{ minHeight: "100vh", background: "linear-gradient(180deg,#f1f5f9,#f8fafc)" }}>
      <style>{WP_CSS}</style>
      <div className="wp-top"><div className="wp-in">
        <div className="flex items-center gap-3 flex-wrap">
          <img src={SCHOOL_LOGO} alt="" style={{ width: 64, height: 64, borderRadius: "50%", background: "#fff", padding: 3, boxShadow: "0 0 0 3px #fde68a" }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>{SP.name}</div>
            <div style={{ fontSize: 26, fontWeight: 900 }}>🗓️ {meta.title || "الخطة الأسبوعية"}</div>
            <div style={{ fontSize: 13, fontWeight: 700, opacity: .85 }}>{meta.sub || "تُحدَّث كل أسبوع على نفس الرابط — احفظه في المفضلة"}</div>
          </div>
          <PlanViews k="w" light />
          {onBack && <button onClick={onBack} style={{ background: "rgba(255,255,255,.16)", color: "#fff", border: "1px solid rgba(255,255,255,.3)", borderRadius: 999, padding: "8px 16px", fontFamily: "inherit", fontWeight: 800, cursor: "pointer" }}>{embedded ? "✕ إغلاق المعاينة" : "🏠 الرئيسية"}</button>}
        </div>
      </div></div>
      {list && list.length > 1 && <div className="wp-nav"><div className="wp-nav-in">{list.map((w, k) => { const th = wpTheme(w.theme); const dt = wpDates(w.date); return <button key={w.id} className={`wp-chip ${cur === w.id || (!cur && k === 0) ? "on" : ""}`} style={{ "--a": th.a, "--b": th.b }} onClick={() => jump(w.id)}><b>الأسبوع {w.num ? maAr(w.num) : maAr(list.length - k)}</b><small>{dt ? dt.h.replace(/\s*هـ$/, "") : w.title}</small></button>; })}</div></div>}
      <div className="wp-list" style={{ marginTop: list && list.length > 1 ? 22 : -40 }}>
        {!list ? <div className="wp-page" style={{ padding: 40, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>جاري التحميل…</div>
          : !list.length ? <div className="wp-page" style={{ padding: 40, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لم تُنشر خطط بعد</div>
          : list.map((w, k) => <React.Fragment key={w.id}>
              {k > 0 && <div className="wp-sep"><span>✦ الأسبوع السابق ✦</span></div>}
              <WpWeekPage w={w} idx={list.length - 1 - k} isNew={k === 0} />
            </React.Fragment>)}
      </div>
    </div>
  );
}


function WpFlipBook({ pages }) {
  const wrapRef = useRef(null);
  const [w, setW] = useState(0); const [ratio, setRatio] = useState(1.414);
  const [i, setI] = useState(0); const [anim, setAnim] = useState(null); const [full, setFull] = useState(false);
  const touch = useRef(null);
  useEffect(() => { const el = wrapRef.current; if (!el) return; const f = () => setW(el.clientWidth); f(); const ro = new ResizeObserver(f); ro.observe(el); return () => ro.disconnect(); }, []);
  useEffect(() => { if (!pages[0]) return; const im = new Image(); im.onload = () => setRatio(im.naturalHeight / im.naturalWidth || 1.414); im.src = pages[0]; }, [pages]);
  const spread = w >= 760 && pages.length > 1; const step = spread ? 2 : 1;
  const pw = Math.min(spread ? (w - 20) / 2 : w - 20, spread ? 470 : 620); const ph = pw * ratio;
  const n = pages.length; const last = spread ? Math.max(0, n - (n % 2 === 0 ? 2 : 1)) : n - 1;
  const go = (dir) => {
    if (anim) return; const to = Math.max(0, Math.min(last, i + dir * step)); if (to === i) return;
    setAnim({ dir, to }); setTimeout(() => { setI(to); setAnim(null); }, 700);
  };
  useEffect(() => { if (i > last) setI(Math.max(0, last - (spread && last % 2 ? 1 : 0))); }, [spread]);
  const img = k => pages[k] ? <img src={pages[k]} alt="" draggable={false} /> : <div style={{ width: "100%", height: "100%", background: "#fff" }} />;
  return (
    <div className="fb" ref={wrapRef} onTouchStart={e => { touch.current = e.touches[0].clientX; }} onTouchEnd={e => { if (touch.current == null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 40) go(dx > 0 ? 1 : -1); touch.current = null; }}>
      {w > 0 && <div className="fb-stage" style={{ height: ph }}>
        <div className="fb-book" style={{ width: spread ? pw * 2 : pw, height: ph, flexDirection: "row", direction: "rtl" }}>
          {spread ? <>
            <div className="fb-pg r" style={{ width: pw, height: ph }}>{img(anim ? (anim.dir > 0 ? anim.to : i) : i)}</div>
            <div className="fb-pg l" style={{ width: pw, height: ph }}>{img(anim ? (anim.dir > 0 ? i + 1 : anim.to + 1) : i + 1)}</div>
            {anim && (anim.dir > 0
              ? <div className="fb-flip" style={{ width: pw, right: 0, transformOrigin: "left center", transform: "rotateY(0deg)" }} ref={el => el && requestAnimationFrame(() => { el.style.transform = "rotateY(180deg)"; })}><div>{img(i)}</div><div className="bk">{img(anim.to + 1)}</div></div>
              : <div className="fb-flip" style={{ width: pw, left: 0, transformOrigin: "right center", transform: "rotateY(0deg)" }} ref={el => el && requestAnimationFrame(() => { el.style.transform = "rotateY(-180deg)"; })}><div>{img(i + 1)}</div><div className="bk">{img(anim.to)}</div></div>)}
          </> : <>
            <div className="fb-pg r" style={{ width: pw, height: ph, borderRadius: 6 }}>{img(anim ? anim.to : i)}</div>
            {anim && <div className="fb-flip" style={{ width: pw, right: 0, transformOrigin: anim.dir > 0 ? "left center" : "right center", transform: "rotateY(0deg)" }} ref={el => el && requestAnimationFrame(() => { el.style.transform = `rotateY(${anim.dir > 0 ? 180 : -180}deg)`; })}><div>{img(i)}</div><div className="bk" style={{ background: "#f8fafc" }} /></div>}
          </>}
        </div>
      </div>}
      <div className="fb-ctl">
        <button onClick={() => go(-1)} disabled={i === 0} aria-label="السابق">→</button>
        <span>صفحة {maAr(i + 1)}{spread && i + 1 < n ? `–${maAr(i + 2)}` : ""} من {maAr(n)}</span>
        <button onClick={() => go(1)} disabled={i >= last} aria-label="التالي">←</button>
        <button className="z" onClick={() => setFull(true)}>⛶ تكبير</button>
      </div>
      {n > 2 && <div className="fb-thumbs">{pages.map((p, k) => <img key={k} src={p} alt="" className={k === i || (spread && k === i + 1) ? "on" : ""} onClick={() => setI(spread ? k - (k % 2) : k)} />)}</div>}
      {full && <div className="fb-full" onClick={() => setFull(false)}>
        <img src={pages[i]} alt="" onClick={e => e.stopPropagation()} />
        <div className="fb-ctl" onClick={e => e.stopPropagation()}><button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>→</button><span style={{ color: "#fff" }}>{maAr(i + 1)} / {maAr(n)}</span><button onClick={() => setI(Math.min(n - 1, i + 1))} disabled={i >= n - 1}>←</button><button className="z" onClick={() => setFull(false)}>✕ إغلاق</button></div>
      </div>}
    </div>
  );
}


export async function trpYear() { const [f, t] = inPeriod("year"); return trpBuild(await trpLoad(f, t)).list; }
export { TeacherReportPage, TeacherReportsAdminPage, TeacherSelfEval, TeacherTtNotes, TeacherVisitsView, TermPlanPage, TimetablePage, TrashPage, TrepAdmin, TrepMine, TtCellModal, TtCountModal, TtEditor, TtNowBoard, UrgentAlertAdmin, WeeklyPlanPage, WeeklyPlanPublic, WpFlipBook };
