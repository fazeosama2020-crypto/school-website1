// ═══════════════════════════════════════════════════════════════════════
// 📑 شواهد الموقع الاحترافية — تولّد صفحات شواهد رسمية من بيانات الموقع الفعلية
//   تُستخدم في «ملف شواهد التقويم الخارجي» و«متابعة الخطة التشغيلية»
//   كل شاهد: ترويسة رسمية • مؤشرات رقمية • رسم بياني • جدول تفصيلي • قراءة وتحليل • توقيع المدير والختم
//   التخزين: school-ext/gen/{key} = {key, t, ic, f, t2, at, by, body, lv, sum}  (نسخة مجمّدة بتاريخها)
//   التواقيع والختم لا تُخزَّن في الشاهد؛ تُدرج وقت العرض من «التواقيع والترويسة»
// ═══════════════════════════════════════════════════════════════════════
import React, { useEffect, useState } from "react";
import { mkOpEv, OP_XP } from "./OpEvid.js";

const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = v => (Array.isArray(v) ? v.filter(Boolean) : v && typeof v === "object" ? Object.values(v).filter(Boolean) : []);
const pct = (a, b) => (b ? Math.round(a / b * 1000) / 10 : null);
const fx = v => v == null ? "—" : ar(String(v).replace(".", "٫"));
const hij = k => { if (!k) return ""; try { const [y, m, d] = String(k).split("-").map(Number); return new Date(y, m - 1, d, 12).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }); } catch { return k; } };
const hijS = k => { if (!k) return ""; try { const [y, m, d] = String(k).split("-").map(Number); return new Date(y, m - 1, d, 12).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "numeric" }); } catch { return k; } };
const kOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const today = () => kOf(new Date());
const yearStart = () => { const d = new Date(); return `${d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1}-08-01`; };
const ckSort = (a, b) => String(a).localeCompare(String(b), "en", { numeric: true });
export const EV_NODE = "school-ext/gen";

// ── عناصر العرض ──
const LV = { ok: ["✅", "#15803d", "#dcfce7"], mid: ["🟡", "#a16207", "#fef9c3"], low: ["❌", "#b91c1c", "#fee2e2"], info: ["ℹ️", "#0b2545", "#e0e7ff"] };
const kpis = K => `<div class="eg-k">${K.map(([v, l, c]) => `<div style="--c:${c || "#0b2545"}"><b>${v}</b><span>${esc(l)}</span></div>`).join("")}</div>`;
const bars = (t, items, o = {}) => { const mx = o.max || Math.max(1, ...items.map(x => +x[1] || 0)); return `<div class="eg-ch"><h4>${esc(t)}</h4>${items.map(([l, v, c, s]) => `<div class="eg-br"><span>${esc(l)}</span><div><i style="width:${Math.max(1.5, Math.min(100, (+v || 0) / mx * 100))}%;background:${c || "linear-gradient(90deg,#c9a227,#0b2545)"}"></i></div><b>${s != null ? s : fx(v) + (o.u || "")}</b></div>`).join("")}</div>`; };
const cols = (t, items, o = {}) => { const mx = o.max || Math.max(1, ...items.map(x => +x[1] || 0)); return `<div class="eg-ch"><h4>${esc(t)}</h4><div class="eg-cl">${items.map(([l, v, c]) => `<div><b>${fx(v)}${o.u || ""}</b><i style="height:${Math.max(2, (+v || 0) / mx * 100)}%;background:${c || "#0b2545"}"></i><span>${esc(l)}</span></div>`).join("")}</div></div>`; };
const table = (t, head, rows, o = {}) => !rows.length ? "" : `<div class="eg-tb">${t ? `<h4>${esc(t)}</h4>` : ""}<table><thead><tr>${head.map((h, i) => `<th${o.w && o.w[i] ? ` style="width:${o.w[i]}"` : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 && o.r ? ' class="r"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const chip = (t, k) => { const L = LV[k] || LV.info; return `<span class="eg-chip" style="background:${L[2]};color:${L[1]}">${L[0]} ${esc(t)}</span>`; };

// ═════════════ مولّدات الشواهد ═════════════
// كل مولّد: async (A, f, t, ctx) => { t, ic, sub, body, lv, sum, empty }
async function attData(A, f, t) {
  const [R, Aa, Ll] = await Promise.all([A.maGet(A.MA_ROSTER), A.fbRange(A.MA_ATT, f, t), A.fbRange(A.MA_LATE, f, t)]);
  const ros = A.ptObj(R); const cks = Object.keys(ros).filter(k => A.maArr(ros[k] && ros[k].students).length).sort(ckSort);
  const days = Object.keys(A.ptObj(Aa)).filter(k => k >= f && k <= t && !A.maOff(k)).sort();
  const D = Object.fromEntries(days.map(k => [k, A.maNormDay(Aa[k])]));
  const LT = {}; Object.entries(A.ptObj(Ll)).forEach(([k, v]) => { if (k >= f && k <= t && !A.maOff(k)) LT[k] = A.ptVals(v).filter(x => x && x.id); });
  return { ros, cks, days, D, LT };
}
const B_ATT = {
  ic: "✅", t: "انتظام الطلاب وحضورهم اليومي والتأخر الصباحي",
  async run(A, f, t) {
    const { ros, cks, days, D, LT } = await attData(A, f, t); if (!days.length) return { empty: 1 };
    const abS = {}, ltS = {}; let ab = 0, tot = 0, lt = 0;
    const byC = cks.map(ck => { let a = 0, tt = 0, l = 0; days.forEach(k => { const r = D[k][ck]; if (r) { a += r.absent.length; tt += r.total; r.absent.forEach(x => { const id = x.id || x.name; abS[id] = (abS[id] || 0) + 1; }); } }); Object.values(LT).forEach(L => L.forEach(e => { if (e.ck === ck) { l++; ltS[e.id] = (ltS[e.id] || 0) + 1; } })); ab += a; tot += tt; lt += l; return { ck, n: A.maArr(ros[ck].students).length, a, tt, l, r: tt ? 100 - pct(a, tt) : null }; });
    const nStu = byC.reduce((s, x) => s + x.n, 0); const rate = tot ? Math.round((100 - ab / tot * 100) * 10) / 10 : null;
    const wk = {}; days.forEach(k => { const d = new Date(k + "T12:00"); d.setDate(d.getDate() - d.getDay()); const w = kOf(d); const v = Object.values(D[k]); const o = wk[w] = wk[w] || { a: 0, t: 0 }; v.forEach(r => { o.a += r.absent.length; o.t += r.total; }); });
    const W = Object.keys(wk).sort().slice(-12).map(w => [hijS(w), wk[w].t ? Math.round((100 - wk[w].a / wk[w].t * 100) * 10) / 10 : 0]);
    const cnt = v => Object.values(abS).filter(v).length; const zero = nStu - Object.keys(abS).length;
    const dist = [["بلا غياب", Math.max(0, zero), "#15803d"], ["يوم أو يومان", cnt(x => x <= 2), "#0f766e"], ["٣ – ٤ أيام", cnt(x => x >= 3 && x <= 4), "#a16207"], ["٥ – ٩ أيام", cnt(x => x >= 5 && x <= 9), "#ea580c"], ["١٠ أيام فأكثر", cnt(x => x >= 10), "#b91c1c"]];
    const lv = rate == null ? "info" : rate >= 95 ? "ok" : rate >= 90 ? "mid" : "low";
    const body = kpis([[ar(days.length), "يوم دراسي مرصود"], [`${fx(rate)}٪`, "نسبة الحضور العامة", LV[lv][1]], [ar(ab), "حالة غياب"], [ar(lt), "حالة تأخر صباحي"], [ar(Math.max(0, zero)), "طالب بلا أي غياب", "#15803d"]])
      + `<div class="eg-2">${bars("نسبة الحضور حسب الفصل", byC.map(x => [A.maClassName(x.ck), x.r || 0, x.r >= 95 ? "#15803d" : x.r >= 90 ? "#c9a227" : "#dc2626"]), { max: 100, u: "٪" })}${bars("توزيع الطلاب حسب أيام الغياب", dist.map(([l, v, c]) => [l, v, c]), { u: " طالب" })}</div>`
      + (W.length > 1 ? cols("تطور نسبة الحضور أسبوعياً", W.map(([l, v]) => [l, v, v >= 95 ? "#15803d" : v >= 90 ? "#c9a227" : "#dc2626"]), { max: 100, u: "٪" }) : "")
      + table("جدول الانتظام التفصيلي حسب الفصل", ["الفصل", "عدد الطلاب", "حالات الغياب", "نسبة الحضور", "حالات التأخر"], byC.map(x => [esc(A.maClassName(x.ck)), ar(x.n), ar(x.a), `<b>${fx(x.r)}٪</b>`, ar(x.l)]), { r: 1 })
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> بلغت نسبة الحضور العامة <b>${fx(rate)}٪</b> خلال ${ar(days.length)} يوماً دراسياً، ${rate >= 95 ? "وهي تحقق مستهدف الخطة التشغيلية (٩٥٪ فأكثر)" : "وهي دون مستهدف الخطة (٩٥٪)؛ وتستمر إجراءات المتابعة والمعالجة"}. سُجّلت ${ar(lt)} حالة تأخر صباحي، وبلغ عدد الطلاب المنتظمين دون أي غياب ${ar(Math.max(0, zero))} طالباً من ${ar(nStu)} (${fx(pct(Math.max(0, zero), nStu))}٪)${dist[4][1] ? `، ويوجد ${ar(dist[4][1])} طالباً بغياب متكرر (١٠ أيام فأكثر) تُطبق عليهم إجراءات لائحة السلوك والمواظبة` : ""}.</div>`;
    return { body, lv, val: rate, sum: `حضور ${fx(rate)}٪ • ${ar(ab)} غياب • ${ar(lt)} تأخر • ${ar(days.length)} يوماً` };
  } };

const B_PERFECT = {
  ic: "💎", t: "الطلاب المنتظمون بلا غياب ولا تأخر (لوحة الانضباط)",
  async run(A, f, t) {
    const { ros, cks, days, D, LT } = await attData(A, f, t); if (!days.length) return { empty: 1 };
    const bad = new Set(); days.forEach(k => Object.values(D[k]).forEach(r => r.absent.forEach(x => bad.add(x.id || x.name)))); Object.values(LT).forEach(L => L.forEach(e => bad.add(e.id)));
    let n = 0, p = 0; const rows = cks.map(ck => { const S = A.maArr(ros[ck].students).filter(s => s && s.id && !(s.add && s.add > f)); const P = S.filter(s => !bad.has(s.id) && !bad.has(s.name)); n += S.length; p += P.length; return { ck, n: S.length, P }; });
    const r = pct(p, n); const lv = r >= 50 ? "ok" : r >= 30 ? "mid" : "low";
    const body = kpis([[ar(p), "طالب منتظم تماماً", "#15803d"], [`${fx(r)}٪`, "من إجمالي الطلاب"], [ar(days.length), "يوماً دراسياً"], [ar(n), "طالباً مستحقاً للاحتساب"]])
      + bars("نسبة المنتظمين تماماً في كل فصل", rows.map(x => [A.maClassName(x.ck), pct(x.P.length, x.n) || 0, "#15803d"]), { max: 100, u: "٪" })
      + table("بيان الطلاب المنتظمين بلا غياب ولا تأخر", ["الفصل", "العدد", "أسماء الطلاب"], rows.filter(x => x.P.length).map(x => [esc(A.maClassName(x.ck)), ar(x.P.length), `<span class="eg-nm">${x.P.map(s => esc(s.name)).join(" • ")}</span>`]), { r: 1, w: ["14%", "7%", "79%"] })
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> ${ar(p)} طالباً (${fx(r)}٪) لم يُسجّل عليهم أي غياب أو تأخر صباحي خلال الفترة، ويُستثنى الطلاب الملتحقون حديثاً حتى لا يُحتسب لهم تميز عن أيام لم يحضروها. يُكرّم هؤلاء في لوحة الشرف والإذاعة تعزيزاً للانضباط والسلوك الإيجابي.</div>`;
    return { body, lv, sum: `${ar(p)} طالباً منتظماً تماماً (${fx(r)}٪)` };
  } };

const B_STAFF = {
  ic: "📈", t: "انضباط المعلمين والإداريين وأداؤهم الشامل (حضوري)",
  async run(A, f, t) {
    const S = await A.evStaff(f, t); const T = S.T, M = S.A; if (!T.length && !M.length) return { empty: 1 };
    const avg = L => { const v = L.map(x => x.score).filter(x => x != null); return v.length ? Math.round(v.reduce((s, x) => s + x, 0) / v.length * 10) / 10 : null; };
    const all = [...T, ...M]; const clean = all.filter(x => !x.abs && !x.late && !x.early).length; const sAbs = all.reduce((s, x) => s + (x.abs || 0), 0), sLate = all.reduce((s, x) => s + (x.late || 0), 0);
    const bk = [["٩٥ فأكثر", x => x >= 95, "#15803d"], ["٩٠ – ٩٤٫٩", x => x >= 90 && x < 95, "#0f766e"], ["٨٠ – ٨٩٫٩", x => x >= 80 && x < 90, "#a16207"], ["أقل من ٨٠", x => x < 80, "#b91c1c"]].map(([l, fn, c]) => [l, all.filter(x => x.score != null && fn(x.score)).length, c]);
    const a1 = avg(T), a2 = avg(M); const lv = (a1 || 0) >= 90 ? "ok" : (a1 || 0) >= 80 ? "mid" : "low"; const top = [...T].sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 10);
    const body = kpis([[ar(T.length), "معلماً"], [`${fx(a1)}٪`, "متوسط الأداء الشامل للمعلمين", LV[lv][1]], [`${fx(a2)}٪`, "متوسط انضباط الإداريين"], [ar(clean), "منضبط تماماً (بلا غياب ولا تأخر)", "#15803d"], [ar(sAbs), "يوم غياب"], [ar(sLate), "دقيقة تأخر"]])
      + `<div class="eg-2">${bars("توزيع المنسوبين حسب درجة الانضباط", bk, { u: " منسوب" })}${M.length ? bars("انضباط الإداريين", [...M].sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 8).map(x => [x.n, x.score || 0]), { max: 100, u: "٪" }) : ""}</div>`
      + table("المعلمون الأعلى أداءً في الفترة", ["م", "المعلم", "الدرجة الشاملة", "أيام الغياب", "دقائق التأخر", "دقائق الخروج المبكر"], top.map((x, i) => [ar(i + 1), `<span style="text-align:right;display:block">${esc(x.n)}</span>`, `<b>${fx(x.score)}٪</b>`, ar(x.abs || 0), ar(x.late || 0), ar(x.early || 0)]))
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> يُحتسب الأداء الشامل من نظام «حضوري» (٣٠٪) وتنفيذ الحصص (٣٠٪) وحضور الطابور (٢٠٪) والمتابعة الإدارية (٢٠٪). بلغ متوسط المعلمين <b>${fx(a1)}٪</b>${a2 != null ? ` والإداريين <b>${fx(a2)}٪</b>` : ""}، وكان ${ar(clean)} من ${ar(all.length)} منسوباً منضبطين تماماً، مما يعكس التزام المدرسة بقيم مهنة التعليم وأخلاقياتها ومتابعتها اليومية.</div>`;
    return { body, lv, sum: `المعلمون ${fx(a1)}٪ • الإداريون ${fx(a2)}٪ • ${ar(clean)} منضبط تماماً` };
  } };

const B_EXCEL = {
  ic: "🏆", t: "التميز والتكريم الأسبوعي للمعلمين والإداريين", per: "w",
  async run(A) {
    const d = await A.excCompute("w"); if (!d || (!d.T.length && !d.A.length)) return { empty: 1 };
    const lv = (d.school || 0) >= 90 ? "ok" : (d.school || 0) >= 80 ? "mid" : "low"; const pod = L => L.slice(0, 3).map((x, i) => `<div class="eg-pd"><span>${["🥇", "🥈", "🥉"][i]}</span><b>${esc(x.n)}</b><small>${fx(x.score)}٪</small></div>`).join("");
    const body = kpis([[`${fx(d.school)}٪`, "معدل إنجاز المدرسة الأسبوعي", LV[lv][1]], [ar(d.T.length), "معلماً في المفاضلة"], [ar(d.A.length), "إدارياً في المفاضلة"], [ar(d.T.filter(x => x.score >= 90 && !x.abs).length), "مستحقاً لشهادة الشكر", "#c9a227"]])
      + bars(`مكونات معدل الإنجاز — ${d.lbl || ""}`, (d.parts || []).map(([ic, l, v]) => [`${ic} ${l}`, v]), { max: 100, u: "٪" })
      + `<div class="eg-2"><div class="eg-ch"><h4>🏅 المعلمون الأفضل</h4><div class="eg-pds">${pod(d.T)}</div></div><div class="eg-ch"><h4>🏅 الإداريون الأفضل</h4><div class="eg-pds">${pod(d.A)}</div></div></div>`
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> تُصدر المدرسة شهادة شكر رقمية تلقائية للمعلمين الثلاثة الأوائل أسبوعياً متى بلغت درجتهم ٩٠٪ فأكثر دون غياب، وتظهر لهم فور دخول حساباتهم؛ تعزيزاً للدافعية وتكريماً للتميز. معيار المفاضلة: الدرجة ثم الأقل غياباً ثم تأخراً ثم خروجاً مبكراً.</div>`;
    return { body, lv, sum: `إنجاز المدرسة ${fx(d.school)}٪ (${d.lbl || "الأسبوع"})` };
  } };

const B_OPP = {
  ic: "🎯", t: "متابعة تنفيذ الخطة التشغيلية ونسب الإنجاز", all: 1,
  async run(A) {
    const L = arr(await A.maGet("school-opp")); if (!L.length) return { empty: 1 };
    const { opCalc, OP_ST } = await import("./OpPlan.jsx"); const t = today(); const CL = L.map(p => ({ p, C: opCalc(p) })).sort((a, b) => (a.p.ord || 0) - (b.p.ord || 0));
    const avg = Math.round(CL.reduce((s, x) => s + x.C.prog, 0) / CL.length); const c = k => CL.filter(x => x.C.st === k).length; const doms = [...new Set(CL.map(x => x.p.dom || "—"))];
    const lv = avg >= 75 ? "ok" : avg >= 50 ? "mid" : "low";
    const body = kpis([[ar(CL.length), "برنامجاً"], [`${ar(avg)}٪`, "نسبة الإنجاز العامة", LV[lv][1]], [ar(c("done")), "مكتمل", "#15803d"], [ar(c("run")), "جارٍ التنفيذ", "#1d4ed8"], [ar(c("late")), "متأخر", "#dc2626"], [ar(c("wait")), "لم يحن موعده", "#64748b"]])
      + bars("الإنجاز حسب المجال", doms.map(d => { const X = CL.filter(x => (x.p.dom || "—") === d); return [d, Math.round(X.reduce((s, x) => s + x.C.prog, 0) / X.length)]; }), { max: 100, u: "٪" })
      + table("برامج الخطة وحالة تنفيذها", ["البرنامج", "المجال", "الفترة", "المستهدف ← المتحقق", "الإنجاز", "الحالة"], CL.map(({ p, C }) => [`<b>${esc(p.t)}</b>`, esc(p.dom || "—"), p.from ? `${hijS(p.from)} – ${hijS(p.to)}` : "—", p.tg ? `${esc(p.tg)}${p.act ? ` ← <b>${esc(p.act)}</b>` : ""}` : "—", `<b>${ar(C.prog)}٪</b>`, `<span style="color:${OP_ST[C.st].c};font-weight:900">${OP_ST[C.st].ic} ${OP_ST[C.st].t}</span>`]), { r: 1, w: ["26%", "16%", "14%", "18%", "9%", "17%"] })
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> تتابع المدرسة ${ar(CL.length)} برنامجاً في خطتها التشغيلية بنسبة إنجاز عامة <b>${ar(avg)}٪</b>؛ اكتمل ${ar(c("done"))} وجارٍ تنفيذ ${ar(c("run"))}${c("late") ? `، ويتطلب ${ar(c("late"))} برنامجاً متأخراً معالجة الفجوة بين المستهدف والمنجز` : ""}، ولم يُحتسب على البرامج التي لم يحن موعدها بعد (${ar(c("wait"))}). تاريخ الرصد: ${esc(hij(t))}.</div>`;
    return { body, lv, sum: `${ar(CL.length)} برنامجاً • الإنجاز ${ar(avg)}٪ • مكتمل ${ar(c("done"))}` };
  } };

const B_SUPEVAL = {
  ic: "🧭", t: "تقييم المشرفين التربويين الزائرين لواقع المدرسة",
  async run(A, f, t) {
    const { SE_CRIT } = await import("./SupEval.jsx"); const L = arr(await A.maGet("school-supeval")).filter(x => { const k = x.at ? kOf(new Date(x.at)) : ""; return !k || (k >= f && k <= t); }).sort((a, b) => (b.at || 0) - (a.at || 0));
    if (!L.length) return { empty: 1 };
    const cr = SE_CRIT.map(c => { const v = L.map(x => +obj(x.r)[c.k]).filter(x => x > 0); return [c, v.length ? Math.round(v.reduce((s, x) => s + x, 0) / v.length * 100) / 100 : null]; });
    const all = L.map(x => +x.av).filter(x => x > 0); const av = all.length ? Math.round(all.reduce((s, x) => s + x, 0) / all.length * 100) / 100 : null; const p = av ? Math.round(av / 5 * 100) : null;
    const best = cr.filter(x => x[1] != null).sort((a, b) => b[1] - a[1])[0]; const W = {}; L.forEach(x => arr(x.w).forEach(w => { W[w] = (W[w] || 0) + 1; }));
    const lv = (p || 0) >= 85 ? "ok" : (p || 0) >= 70 ? "mid" : "low";
    const body = kpis([[ar(L.length), "زيارة تقييم"], [`${fx(av)} / ٥`, "المتوسط العام", LV[lv][1]], [`${fx(p)}٪`, "نسبة الرضا"], [best ? `${best[0].ic}` : "—", best ? `الأعلى: ${best[0].t}` : ""]])
      + bars("متوسط التقييم لكل معيار (من ٥)", cr.filter(x => x[1] != null).map(([c, v]) => [`${c.ic} ${c.t}`, v, v >= 4.5 ? "#15803d" : v >= 4 ? "#0f766e" : v >= 3 ? "#c9a227" : "#dc2626"]), { max: 5 })
      + (Object.keys(W).length ? `<div class="eg-ch"><h4>المدرسة في كلمة — كما وصفها المشرفون</h4><div class="eg-wd">${Object.entries(W).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([w, n]) => `<span style="font-size:${9 + Math.min(6, n * 1.5)}pt">${esc(w)}</span>`).join("")}</div></div>` : "")
      + table("سجل زيارات التقييم", ["التاريخ", "المشرف / الصفة", "المتوسط"], L.slice(0, 15).map(x => [esc(x.at ? hij(kOf(new Date(x.at))) : ""), esc([x.n, x.job || x.sp].filter(Boolean).join(" — ")), `<b>${fx(x.av)}</b>`]))
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> شاهد خارجي محايد: قيّم ${ar(L.length)} من المشرفين التربويين الزائرين واقع المدرسة بمتوسط <b>${fx(av)} من ٥</b> (${fx(p)}٪)${best ? `، وكان أعلى المعايير «${esc(best[0].t)}»` : ""}. تُدرس الملاحظات وتُضمَّن في خطة التحسين.</div>`;
    return { body, lv, sum: `${ar(L.length)} زيارة • ${fx(av)}/٥ (${fx(p)}٪)` };
  } };

const B_REM = {
  ic: "🩹", t: "البرامج والخطط العلاجية للطلاب ومتابعة أثرها", all: 1,
  async run(A) {
    const [P, S] = await Promise.all([A.maGet("school-rem/plans"), A.maGet("school-rem/ans")]); const plans = Object.entries(obj(P)).map(([id, p]) => ({ id, ...obj(p) })).filter(p => p.title || p.ck);
    if (!plans.length) return { empty: 1 };
    let nS = 0, sub = 0, rev = 0, m = 0, mt = 0; const rows = plans.map(p => { const st = Object.keys(obj(p.stu)); const an = obj(obj(S)[p.id]); let s1 = 0, r1 = 0, mm = 0, mtt = 0;
      st.forEach(k => { const a = obj(an[k]); if (a.st === "sub" || a.st === "rev") s1++; if (a.st === "rev") r1++; Object.values(obj(a.fb)).forEach(q => { const x = obj(q).m; if (x) { mtt++; mm += x === "ok" ? 1 : x === "half" ? .5 : 0; } }); });
      nS += st.length; sub += s1; rev += r1; m += mm; mt += mtt; return [esc(p.title || "خطة علاجية"), esc(p.ck ? A.maClassName(p.ck) : ""), esc(p.subj || ""), ar(st.length), ar(s1), ar(r1), mtt ? `<b>${ar(Math.round(mm / mtt * 100))}٪</b>` : "—"]; });
    const mast = mt ? Math.round(m / mt * 100) : null; const lv = (mast || 0) >= 70 ? "ok" : (mast || 0) >= 50 ? "mid" : mast == null ? "info" : "low";
    const body = kpis([[ar(plans.length), "خطة علاجية"], [ar(nS), "طالباً مستهدفاً"], [`${fx(pct(sub, nS))}٪`, "نسبة التسليم"], [ar(rev), "ورقة مصححة"], [`${fx(mast)}٪`, "متوسط الإتقان بعد العلاج", LV[lv][1]]])
      + table("الخطط العلاجية وإنجاز الطلاب", ["الخطة", "الفصل", "المادة", "المستهدفون", "سلّموا", "صُحّح", "الإتقان"], rows, { r: 1 })
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> تقدم المدرسة أسئلة علاجية فردية لكل طالب بحسب الدروس التي يحتاج تقويتها، يحلها إلكترونياً ويطّلع على الحل النموذجي بعد إجابته ليفهم الفكرة، ثم يصححها المعلم ويقدم التغذية الراجعة. استفاد ${ar(nS)} طالباً، وبلغ متوسط الإتقان في الأسئلة المصححة ${fx(mast)}٪.</div>`;
    return { body, lv, sum: `${ar(plans.length)} خطة • ${ar(nS)} طالباً • إتقان ${fx(mast)}٪` };
  } };

const B_CIRC = {
  ic: "📜", t: "التعاميم الإلكترونية واطلاع المنسوبين وتوقيعهم",
  async run(A, f, t) {
    const L = A.ptVals(await A.maGet(A.CR_NODE)).filter(c => c && c.id && c.at && kOf(new Date(c.at)) >= f && kOf(new Date(c.at)) <= t).sort((a, b) => b.at - a.at); if (!L.length) return { empty: 1 };
    const [lic, st] = await Promise.all([A.maGet(A.LIC_NODE), A.maGet(A.PT_STAFF)]); const nSt = new Set([...A.ptVals(lic), ...A.ptVals(st)].map(x => x && x.name).filter(Boolean)).size || 1;
    const sg = await Promise.all(L.slice(0, 40).map(c => fetch(`${A.fb}/school/${A.CR_SIG}/${c.id}.json?shallow=true`).then(r => r.json()).then(j => j && typeof j === "object" ? Object.keys(j).length : 0).catch(() => 0)));
    const R = L.slice(0, 40).map((c, i) => ({ c, n: sg[i], p: Math.min(100, Math.round(sg[i] / nSt * 100)) })); const av = Math.round(R.reduce((s, x) => s + x.p, 0) / R.length); const full = R.filter(x => x.p >= 90).length;
    const lv = av >= 85 ? "ok" : av >= 60 ? "mid" : "low";
    const body = kpis([[ar(L.length), "تعميماً إلكترونياً"], [ar(nSt), "منسوباً"], [`${ar(av)}٪`, "متوسط نسبة التوقيع", LV[lv][1]], [ar(full), "تعميماً بتوقيع ٩٠٪ فأكثر", "#15803d"]])
      + table("سجل التعاميم ونسب التوقيع", ["التعميم", "تاريخ النشر", "الموقّعون", "النسبة"], R.map(x => [esc(x.c.title || ""), esc(hij(kOf(new Date(x.c.at)))), ar(x.n), `<b style="color:${x.p >= 90 ? "#15803d" : x.p >= 60 ? "#a16207" : "#b91c1c"}">${ar(x.p)}٪</b>`]), { r: 1, w: ["52%", "20%", "14%", "14%"] })
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> تُبلّغ المدرسة منسوبيها بالتعاميم إلكترونياً ويوقّع كل منسوب بالاطلاع رقمياً؛ بلغ متوسط التوقيع <b>${ar(av)}٪</b> في ${ar(L.length)} تعميماً، مما يوثّق نشر الأنظمة وقيم المهنة والمرجعيات الوزارية ومتابعة الالتزام بها.</div>`;
    return { body, lv, sum: `${ar(L.length)} تعميماً • توقيع ${ar(av)}٪` };
  } };

const B_ACT = {
  ic: "🎨", t: "برامج النشاط الطلابي وخططه وسجلاته", all: 1,
  async run(A) {
    const [{ AD_DOCS }, { AD_SEED }, D] = await Promise.all([import("./ActDocs.jsx"), import("./ActDocsSeed.js"), A.maGet("school-actdocs")]);
    const shal = p => fetch(`${A.fb}/school/${p}.json?shallow=true`).then(r => r.json()).then(j => j && typeof j === "object" ? Object.keys(j).length : 0).catch(() => 0);
    const rowsOf = (id, v) => { v = obj(v); if (id === "sched") return arr(v.cls).reduce((n, c) => n + arr(c.rows).length, 0); if (id === "plan") return arr(v.progs).reduce((n, p) => n + arr(p.L).length, 0) || arr(v.asg).length; if (id === "adamni") return arr(v.steps).length; return arr(v.rows).length; };
    const R = await Promise.all(AD_DOCS.map(async d => { const v = obj(D)[d.id] || AD_SEED[d.id]; const [ev, sg] = await Promise.all([shal(`school-actdocs-ev/${d.id}`), shal(`school-actdocs-sig/${d.id}`)]); return { d, n: v ? rowsOf(d.id, v) : 0, ev, sg }; }));
    const sn = k => R.reduce((s, x) => s + x[k], 0); if (!sn("n")) return { empty: 1 };
    const body = kpis([[ar(AD_DOCS.length), "ملفاً رسمياً للنشاط"], [ar(sn("n")), "برنامجاً وبنداً موثقاً"], [ar(sn("ev")), "شاهداً مصوراً", "#0f766e"], [ar(sn("sg")), "توقيعاً للمعلمين المعنيين", "#c9a227"]])
      + bars("بنود كل ملف", R.map(x => [`${x.d.ic} ${x.d.t}`, x.n, x.d.c]))
      + table("ملفات النشاط الطلابي", ["الملف", "البنود", "الشواهد المصورة", "التواقيع"], R.map(x => [`${x.d.ic} <b>${esc(x.d.t)}</b>`, ar(x.n), ar(x.ev), ar(x.sg)]), { r: 1, w: ["58%", "14%", "14%", "14%"] })
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> توثق المدرسة نشاطها الطلابي في ${ar(AD_DOCS.length)} ملفات رسمية: الخطة والمجالات، جدول حصص النشاط، المواءمة مع المهارات، خطة نافس، مبادرة ادعمني، وسجلي الطلاب والمعلمين المميزين؛ بتواقيع المعلمين المكلفين ورائد النشاط والمدير، مع شواهد مصورة لكل برنامج نُفذ في موعده.</div>`;
    return { body, lv: "ok", sum: `${ar(sn("n"))} بنداً • ${ar(sn("ev"))} شاهداً مصوراً` };
  } };

// مولّد عام لسجلات الموقع (عدّ سطحي لا يحمّل البيانات)
const genB = (k, ic, t, node, unit) => ({ ic, t: `${t} — سجل الأعمال الموثقة`, gen: 1,
  async run(A, f, tt) {
    let j = null; try { j = await (await fetch(`${A.fb}/school/${node}.json?shallow=true`)).json(); } catch {} const K = j && typeof j === "object" ? Object.keys(j) : []; if (!K.length) return { empty: 1 };
    const dk = K.filter(x => /^\d{4}-\d{2}(-\d{2})?$/.test(x)); let body, sum;
    if (dk.length >= K.length * .6) { const In = dk.filter(x => x.slice(0, 10) >= f.slice(0, x.length) && x.slice(0, 10) <= tt.slice(0, x.length)); const M = {}; In.forEach(x => { const m = x.slice(0, 7); M[m] = (M[m] || 0) + 1; });
      const MS = Object.keys(M).sort(); const mName = m => { try { return new Date(m + "-15T12:00").toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { month: "long" }); } catch { return m; } };
      body = kpis([[ar(In.length), `${unit} موثق في الفترة`], [ar(K.length), `${unit} في السجل منذ إنشائه`], [ar(MS.length), "شهراً"]]) + (MS.length ? cols("توزيع الأعمال الموثقة شهرياً", MS.map(m => [mName(m), M[m]])) : "");
      sum = `${ar(In.length)} ${unit} في الفترة`; if (!In.length) return { empty: 1 }; }
    else { body = kpis([[ar(K.length), `${unit} موثق في السجل`]]); sum = `${ar(K.length)} ${unit}`; }
    body += `<div class="eg-rd"><b>📌 القراءة:</b> يحفظ الموقع ${esc(t)} سجلاً إلكترونياً مؤرخاً، ويمكن للمقيّم الاطلاع على تفاصيله مباشرة من قسم «${esc(t)}» في منصة المدرسة.</div>`;
    return { body, lv: "info", sum };
  } });


// ── 🗣️ صوتك مسموع: آراء أولياء الأمور والطلاب وتقييمهم ومعالجة المدرسة لها
const V_TY = { req: ["متطلب", "#0e7490"], cmp: ["شكوى", "#b91c1c"], sug: ["اقتراح", "#a16207"], thx: ["شكر وتقدير", "#15803d"] };
const V_AX = { learn: "التعليم والتعلّم", comm: "التواصل مع الأسرة", safe: "الأمن والسلامة", env: "النظافة والبيئة", beh: "الانضباط والسلوك", act: "الأنشطة والبرامج", svc: "الخدمات", oth: "أخرى" };
const B_VOICE = {
  ic: "🗣️", t: "صوتك مسموع — آراء أولياء الأمور والطلاب ومعالجتها",
  async run(A, f, t) {
    const all = Object.values(obj(await A.maGet("school-voice"))).filter(x => x && x.id && x.at); const L = all.filter(x => { const k = kOf(new Date(x.at)); return k >= f && k <= t; });
    if (!L.length) return { empty: 1 };
    const rep = x => !!(x.rep || (Array.isArray(x.reps) && x.reps.length) || x.st === "done"); const nRep = L.filter(rep).length; const done = L.filter(x => x.st === "done").length;
    const par = L.filter(x => x.role !== "stu").length; const rr = pct(nRep, L.length);
    const byT = Object.entries(V_TY).map(([k, [n, c]]) => [n, L.filter(x => x.t === k).length, c]);
    const ax = {}; L.forEach(x => { const a = x.ax || "oth"; ax[a] = (ax[a] || 0) + 1; });
    const rx = {}; L.forEach(x => Object.entries(obj(x.rx)).forEach(([k, v]) => { if (+v) { const o = rx[k] = rx[k] || [0, 0]; o[0] += +v; o[1]++; } }));
    const rxL = Object.entries(rx).map(([k, [s2, n]]) => [V_AX[k] || k, Math.round(s2 / n * 20), "#0e7490"]);
    const avg = rxL.length ? Math.round(rxL.reduce((s2, x) => s2 + x[1], 0) / rxL.length) : null;
    const lv = rr == null ? "info" : rr >= 80 ? "ok" : rr >= 50 ? "mid" : "low";
    const rows = L.sort((a, b) => b.at - a.at).slice(0, 12).map(x => [esc(hijS(kOf(new Date(x.at)))), `<b style="color:${(V_TY[x.t] || ["", "#334155"])[1]}">${esc((V_TY[x.t] || ["مشاركة"])[0])}</b>`, esc(V_AX[x.ax] || "—"), esc(x.role === "stu" ? "طالب" : "ولي أمر"), rep(x) ? "✅ تم الرد والمعالجة" : "⏳ قيد المتابعة"]);
    const body = kpis([[ar(L.length), "مشاركة في الفترة"], [ar(par), "من أولياء الأمور"], [`${fx(rr)}٪`, "نسبة الرد والمعالجة", LV[lv][1]], [ar(done), "مشاركة أُغلقت بحل"], [avg == null ? "—" : `${ar(avg)}٪`, "متوسط تقييم جودة العمل", "#0e7490"]])
      + `<div class="eg-2">${bars("المشاركات حسب النوع", byT, { u: "" })}${bars("المشاركات حسب المجال", Object.entries(ax).map(([k, v]) => [V_AX[k] || k, v, "#0b2545"]), { u: "" })}</div>`
      + (rxL.length ? bars("تقييم أولياء الأمور لجودة عمل المدرسة (من ١٠٠)", rxL, { max: 100, u: "٪" }) : "")
      + table("آخر المشاركات ومعالجتها (دون أسماء)", ["التاريخ", "النوع", "المجال", "المرسل", "الإجراء"], rows)
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> تتيح المدرسة لأولياء الأمور والطلاب قناة «صوتك مسموع» للمقترحات والشكاوى والشكر وتقييم جودة العمل، ووصلت ${ar(L.length)} مشاركة في الفترة، عولج منها ${ar(nRep)} بنسبة ${fx(rr)}٪${avg != null ? `، وبلغ متوسط رضا المشاركين عن جودة العمل ${ar(avg)}٪` : ""}. ويُستفاد منها في التخطيط وتحسين الخدمات.</div>`;
    return { body, lv, val: rr, sum: `${ar(L.length)} مشاركة • رد ${fx(rr)}٪` };
  } };

// ── ✍️ تفاعل أولياء الأمور مع إعلانات المدرسة (الإقرار الإلكتروني بالاطلاع)
const B_ACK = {
  ic: "✍️", t: "تفاعل أولياء الأمور — الإقرار الإلكتروني بالاطلاع على الإعلانات", all: 1,
  async run(A) {
    const K = obj(await A.maGet("school-ann-ack")); const ids = Object.keys(K); if (!ids.length) return { empty: 1 };
    const R = A.ptObj(await A.maGet(A.MA_ROSTER)); const nStu = Object.values(R).reduce((s2, r) => s2 + A.maArr(r && r.students).length, 0);
    const items = await Promise.all(ids.map(async id => { const sg = Object.values(obj(K[id])).filter(x => x && x.at); let tt = ""; try { const a = obj(await A.maGet(`school-ann-items/${id}`)); tt = a.title || a.t || a.h || ""; } catch {} return { id, tt: String(tt).slice(0, 70) || "إعلان", n: sg.length, last: Math.max(0, ...sg.map(x => x.at)) }; }));
    items.sort((a, b) => b.last - a.last); const tot = items.reduce((s2, x) => s2 + x.n, 0); const avgR = nStu ? pct(tot / items.length, nStu) : null;
    const lv = avgR == null ? "info" : avgR >= 70 ? "ok" : avgR >= 40 ? "mid" : "low";
    const body = kpis([[ar(items.length), "إعلان يتطلب إقرار ولي الأمر"], [ar(tot), "إقرار إلكتروني موقّع"], [avgR == null ? "—" : `${fx(avgR)}٪`, "متوسط نسبة التفاعل", LV[lv][1]], [ar(nStu), "طالباً في المدرسة"]])
      + bars("عدد إقرارات أولياء الأمور لكل إعلان", items.slice(0, 10).map(x => [x.tt, x.n, "#0e7490"]), { max: nStu || undefined, u: "" })
      + table("سجل الإعلانات وتفاعل أولياء الأمور", ["الإعلان", "عدد الإقرارات", "نسبة التفاعل", "آخر إقرار"], items.slice(0, 15).map(x => [esc(x.tt), ar(x.n), nStu ? `${fx(pct(x.n, nStu))}٪` : "—", x.last ? esc(hijS(kOf(new Date(x.last)))) : "—"]))
      + `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> تنشر المدرسة إعلاناتها لأولياء الأمور عبر منصتها، ويوقّع ولي الأمر إلكترونياً بالاطلاع والالتزام بعد إدخال هوية ابنه، وبلغ مجموع الإقرارات ${ar(tot)} إقراراً على ${ar(items.length)} إعلاناً؛ مما يثبت وصول المعلومة للأسرة وتفاعلها.</div>`;
    return { body, lv, val: avgR, sum: `${ar(tot)} إقرار على ${ar(items.length)} إعلان` };
  } };

export const EV_B = {
  ...mkOpEv({ kpis, bars, cols, table, chip, ar, esc, obj, arr, pct, fx, hij, hijS, kOf, LV }),
  voice: B_VOICE, ack: B_ACK,
  att: B_ATT, perfect: B_PERFECT, staff: B_STAFF, excel: B_EXCEL, opp: B_OPP, supeval: B_SUPEVAL, rem: B_REM, circ: B_CIRC, act: B_ACT,
  "g:ip": genB("ip", "🎯", "خطة التحسين المدرسي", "school-ip/w", "أسبوع"), "g:trep": genB("trep", "📑", "التقارير الدورية للمعلمين", "school-trep/idx", "تقرير"),
  "g:weekly": genB("weekly", "📅", "الخطط الأسبوعية", "school-wplan", "خطة"), "g:ann": genB("ann", "📣", "الإعلانات والأخبار", "school-ann-items", "إعلان"),
  "g:lv": genB("lv", "📶", "سجل مستويات الطلاب", "school-stlv", "سجل"), "g:prep": genB("prep", "📘", "تحليل تحضير المعلمين", "school-prep", "أسبوع"),
  "g:tt": genB("tt", "🗓️", "متابعة الحصص وحصص الانتظار", "school-ttlog", "يوم"), "g:stlog": genB("stlog", "🔐", "دخول الطلاب للمنصات التعليمية", "school-stlog", "يوم"),
  "g:duty": genB("duty", "🛡️", "تقارير الإشراف اليومي والمناوبة", "school-duty-rep", "تقرير"), "g:hfx": genB("hfx", "📨", "نماذج متابعة الدوام والمساءلة", "school-hfx", "نموذج"),
};
// ربط أقسام الموقع (مفاتيح أداة التقويم) بالمولّدات
const KB = { att: ["att"], mlate: ["att"], alrep: ["att"], absx: ["att"], dplan: ["att"], conduct: ["perfect"], honor: ["perfect", "excel"], certs: ["excel"], hd: ["staff"], staffdisc: ["staff"], hfx: ["staff", "g:hfx"], remedial: ["rem"], circ: ["circ"], activities: ["act"], gallery: ["act"], ip: ["g:ip"], trep: ["g:trep"], weekly: ["g:weekly"], ann: ["g:ann"], lv: ["g:lv"], prep: ["g:prep"], tt: ["g:tt"], stlog: ["g:stlog"], duty: ["g:duty"], voice: ["voice"], parents: ["voice", "ack"] };
const XI = { i01: ["opp"], i02: ["opp"], i17: ["opp"], i16: ["opp", "supeval"], i19: ["supeval"], i43: ["supeval"], i47: ["supeval"], i49: ["supeval"], i05: ["perfect"], i40: ["perfect"], i04: ["excel"], i15: ["staff"], i20: ["rem"], i25: ["rem"], i30: ["rem"], i31: ["rem"], i28: ["perfect"], i06: ["excel"], i37: ["perfect"], i21: ["staff"] };
// الدلالات التي يثبتها كل شاهد (مطابقة نص دلالة التحقق)
const KW = { att: /غياب|الحضور|انضباط|تأخر|المواظبة|لائحة السلوك|الانتظام/, perfect: /السلوك الإيجابي|تعزيز|تحفيز|الانضباط|المواظبة|قواعد السلوك/, staff: /المعلم|منسوب|أخلاقيات|قيم مهنة|الالتزام|الأداء الوظيفي|تقويم الأداء|الدوام/, excel: /تكريم|تحفيز|حوافز|المتميز|التميز|شهادات|الدافعية/,
  opp: /الخطة التشغيلية|خطتها|متابعة تنفيذ|الفجوة|المستهدف|التحسين|البرامج والأنشطة/, supeval: /رأي|رضا|استطلاع|نظافة|الأمن والسلامة|المبنى|المرافق|التقويم الذاتي|آمن/, rem: /علاج|المتعثر|الفروق|ضعف|التقوية|احتياجات المتعلمين|تقدم|ذوي|القرائية|العددية|نتائج التقويم/,
  circ: /تعاميم|الأنظمة|اللوائح|المرجعيات|نشر|قيم مهنة|إجراءات/, act: /نشاط|أنشطة|برامج|فعاليات|المناسبات|المواهب|إثرائية|غير الصفية|التطوع|الشراكة/,
  "g:duty": /الإشراف|المناوبة|الأمن|السلامة|نظافة|الصيانة/, "g:stlog": /التقنية|الرقمية|المنصات|منصة|التعلم الذاتي/, "g:prep": /التحضير|المناهج|التخطيط للدروس|الاستراتيجيات/, "g:ip": /التحسين|التقويم الذاتي/, "g:trep": /تقارير|الأداء|متابعة/,
  "g:weekly": /الخطة|خطط|زمنية/, "g:ann": /الأسرة|أولياء|المجتمع|نشر|التواصل/, "g:lv": /مستويات|تشخيص|نتائج|تصنيف/, "g:tt": /الحصص|الجدول|الانتظار|زمن التعلم/, "g:hfx": /الدوام|الالتزام|المساءلة/,
  voice: /رأي|رضا|أولياء|الأسرة|المجتمع|الشكاوى|المقترحات|استطلاع|التواصل|الشراكة/, ack: /الأسرة|أولياء|التواصل|المجتمع|إشعار|الشراكة/ };
export const evMatch = (key, I) => (I.e || []).map((x, i) => (KW[key] && KW[key].test(x) ? i : -1)).filter(i => i >= 0);
export const evForInd = I => [...new Set([...(XI[I.id] || []), ...(I.w || []).flatMap(k => KB[k] || []), ...["voice", "ack"].filter(k => evMatch(k, I).length)])].filter(k => EV_B[k]);
// برامج الخطة التشغيلية ← المولّدات
const XP = { k1_1: ["att", "perfect"], k1_2: ["rem"], k2_1: ["act", "excel"], k3_3: ["supeval", "g:duty"], k3_4: ["supeval"], k4_1: ["act", "perfect"], k4_2: ["act"], k4_3: ["act"], k5_1: ["supeval", "perfect"], k6_1: ["rem"], k6_2: ["rem"], k7_1: ["circ", "opp"], k7_3: ["act"], k8_2: ["g:prep"], k9_1: ["g:stlog"], k9_2: ["g:stlog"], k10_1: ["circ", "opp", "staff"], k10_2: ["opp"] };
export const evForProg = p => { const s = OP_XP[p.id] || XP[p.id] || []; if (OP_XP[p.id]) return s.filter(k => EV_B[k]); if (s.length) return s; const t = String((p.t || "") + (p.ind || "") + (p.goal || "")); const o = []; if (/غياب|حضور|انضباط|تأخر/.test(t)) o.push("att"); if (/علاج|متعثر|ضعف/.test(t)) o.push("rem"); if (/نشاط|فعالي|موهب|تطوع/.test(t)) o.push("act"); if (/معلم|تدريب|مهني/.test(t)) o.push("staff"); return o; };

// ═════════════ القالب والطباعة ═════════════
export const EG_CSS = `.eg-pg{box-sizing:border-box;width:210mm;min-height:297mm;margin:0 auto 6mm;background:#fff;position:relative;padding:10mm 11mm 18mm;page-break-after:always;font-family:Cairo,Tahoma,sans-serif;direction:rtl;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.eg-pg *{box-sizing:border-box}.eg-hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:4mm;border-bottom:1mm solid #0b2545;padding-bottom:2.5mm;position:relative}
.eg-hd::after{content:"";position:absolute;inset:auto 0 -1.6mm 0;height:.6mm;background:linear-gradient(90deg,#c9a227,#f3d77a,#c9a227)}
.eg-hd .t{font-size:8.6pt;font-weight:800;line-height:1.6;color:#0b2545}.eg-hd .c{text-align:center}.eg-hd img{height:15mm;object-fit:contain}
.eg-tt{margin:5mm 0 3mm;background:linear-gradient(135deg,#0b2545,#1e3a8a);color:#fff;border-radius:3.5mm;padding:3.5mm 5mm;display:flex;gap:4mm;align-items:center;justify-content:space-between}
.eg-tt b{font-size:13.5pt;font-weight:900;line-height:1.5}.eg-tt small{display:block;font-size:8.6pt;font-weight:700;color:#f3d77a;margin-top:.8mm}.eg-tt .i{font-size:22pt}
.eg-ind{font-size:8.6pt;font-weight:800;color:#334155;background:#fffbeb;border:.3mm solid #fde68a;border-radius:2.5mm;padding:2mm 3mm;margin-bottom:3mm;line-height:1.75}
.eg-chip{display:inline-block;border-radius:99px;padding:.6mm 3mm;font-size:8.6pt;font-weight:900}
.eg-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(28mm,1fr));gap:2.4mm;margin:2mm 0 3.5mm}.eg-k>div{border:.35mm solid #e2e8f0;border-top:1.2mm solid var(--c);border-radius:2.6mm;padding:2.2mm 2.5mm;text-align:center;background:#f8fafc}
.eg-k b{display:block;font-size:15pt;font-weight:900;color:var(--c);line-height:1.25}.eg-k span{font-size:7.8pt;font-weight:800;color:#475569;line-height:1.5;display:block}
.eg-2{display:grid;grid-template-columns:1fr 1fr;gap:3mm}.eg-ch{border:.3mm solid #e2e8f0;border-radius:3mm;padding:2.6mm 3mm;margin-bottom:3mm;break-inside:avoid}.eg-ch h4,.eg-tb h4{margin:0 0 2mm;font-size:9.6pt;font-weight:900;color:#0b2545}
.eg-br{display:grid;grid-template-columns:minmax(0,38%) 1fr 15mm;gap:2mm;align-items:center;font-size:8pt;font-weight:800;margin:1.1mm 0}.eg-br>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.eg-br>div{height:3.4mm;background:#eef2f7;border-radius:2mm;overflow:hidden}.eg-br i{display:block;height:100%;border-radius:2mm}.eg-br b{text-align:left;font-size:8pt}
.eg-cl{display:flex;align-items:flex-end;gap:1.6mm;height:34mm;padding-top:4mm}.eg-cl>div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;min-width:0}.eg-cl i{width:72%;border-radius:1.4mm 1.4mm 0 0;display:block}.eg-cl b{font-size:7pt;font-weight:900;margin-bottom:.6mm}.eg-cl span{font-size:6.8pt;font-weight:800;color:#475569;margin-top:.8mm;white-space:nowrap}
.eg-tb{margin-bottom:3mm}.eg-tb table{width:100%;border-collapse:collapse;font-size:8.2pt}.eg-tb th{background:#0b2545;color:#fff;padding:1.6mm 1.2mm;font-weight:800}.eg-tb td{border:.25mm solid #dbe2ea;padding:1.3mm 1.4mm;text-align:center;font-weight:700;line-height:1.55}.eg-tb td.r{text-align:right}.eg-tb tr:nth-child(even) td{background:#f8fafc}.eg-tb tr{break-inside:avoid}
.eg-nm{font-size:7.4pt;line-height:1.75;display:block;text-align:right}
.eg-pds{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm}.eg-pd{text-align:center;border:.3mm solid #fde68a;background:#fffbeb;border-radius:2.5mm;padding:2mm}.eg-pd span{font-size:16pt;display:block}.eg-pd b{font-size:8.6pt;display:block;line-height:1.5}.eg-pd small{font-weight:900;color:#a16207}
.eg-wd{display:flex;flex-wrap:wrap;gap:2mm 4mm;justify-content:center;font-weight:900;color:#0b2545}
.eg-rd{background:#f0f9ff;border:.3mm solid #bae6fd;border-inline-start:1.3mm solid #0369a1;border-radius:2.5mm;padding:2.6mm 3.4mm;font-size:8.8pt;font-weight:700;line-height:1.95;margin:1mm 0 3mm;break-inside:avoid}
.eg-sg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm;margin-top:5mm;text-align:center;font-size:9pt;font-weight:900;color:#0b2545;break-inside:avoid}.eg-sg div{display:grid;gap:1mm;justify-items:center;min-height:24mm;align-content:start}.eg-sg img{max-height:15mm;max-width:40mm;object-fit:contain}.eg-sg .st img{max-height:24mm}
.eg-ft{position:absolute;bottom:6mm;inset-inline:11mm;display:flex;justify-content:space-between;font-size:7.6pt;font-weight:800;color:#64748b;border-top:.3mm solid #e2e8f0;padding-top:1.6mm}
@media print{.eg-pg{margin:0;box-shadow:none}}@page{size:A4;margin:0}`;

// صفحة الشاهد الكاملة (الترويسة + المحتوى + الاعتماد)
export function evPage(g, ctx = {}, sign = {}) {
  const per = g.all ? `حتى ${hij(g.t2)}` : g.per === "w" ? "الأسبوع الدراسي الحالي" : `من ${hij(g.f)} إلى ${hij(g.t2)}`;
  const inds = (ctx.inds || []).length ? `<div class="eg-ind">🔗 <b>يخدم:</b> ${ctx.inds.map(esc).join(" • ")}</div>` : "";
  return `<section class="eg-pg"><div class="eg-hd"><div class="t">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(ctx.edu || "الإدارة العامة للتعليم بمحافظة جدة")}</div><div class="c">${ctx.logo ? `<img src="${ctx.logo}">` : ""}</div><div class="t" style="text-align:left">${esc(ctx.school || "")}<br>${esc(ctx.year ? `العام الدراسي ${ctx.year}` : "")}${ctx.moe ? `<br><img src="${ctx.moe}" style="height:9mm">` : ""}</div></div>
  <div class="eg-tt"><div><b>${esc(g.t)}</b><small>📅 الفترة: ${esc(per)} • مصدر البيانات: منصة المدرسة الإلكترونية • ${chip(g.lv === "ok" ? "محقق" : g.lv === "mid" ? "قريب من المستهدف" : g.lv === "low" ? "دون المستهدف" : "موثق", g.lv)}</small></div><span class="i">${g.ic || "📑"}</span></div>
  ${inds}${g.body}
  <div class="eg-sg"><div>المختص / المسؤول<br><span style="margin-top:8mm">..........................</span></div><div class="st">ختم المدرسة${sign.stamp ? `<img src="${sign.stamp}">` : ""}</div><div>مدير المدرسة<br><b>${esc(ctx.principal ? "أ. " + ctx.principal : "")}</b>${sign.mgr ? `<img src="${sign.mgr}">` : `<span style="margin-top:6mm">..........................</span>`}</div></div>
  <div class="eg-ft"><span>${esc(ctx.school || "")} — شاهد مولّد من بيانات المنصة الفعلية</span><span>تاريخ الإصدار: ${esc(hij(kOf(new Date(g.at || Date.now()))))}</span></div></section>`;
}

// شريط أدوات صفحة الشواهد: طباعة/PDF + حفظ كل صفحة صورة PNG (مكتبة html-to-image تُحمَّل عند الطلب)
export const EV_TOOL = (sel = ".eg-pg") => `<div class="noprint" style="position:sticky;top:0;z-index:9;display:flex;gap:8px;justify-content:center;padding:8px;background:#0b2545;font-family:Tahoma,sans-serif">
<button onclick="window.print()" style="border:0;border-radius:10px;padding:8px 14px;font-weight:800;cursor:pointer;background:#fff">🖨️ طباعة / حفظ PDF</button>
<button id="evImgBtn" style="border:0;border-radius:10px;padding:8px 14px;font-weight:800;cursor:pointer;background:#f5d77a">🖼️ حفظ كل صفحة صورة</button></div>
<style>@media print{.noprint{display:none!important}}</style>
<script type="module">document.getElementById("evImgBtn").onclick=async()=>{const b=document.getElementById("evImgBtn");b.textContent="⏳ جارٍ التحويل…";try{const m=await import("https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/+esm");const P=[...document.querySelectorAll("${sel}")];for(let i=0;i<P.length;i++){const u=await m.toPng(P[i],{pixelRatio:2,backgroundColor:"#ffffff",cacheBust:true});const a=document.createElement("a");a.href=u;a.download="شاهد-"+(i+1)+".png";document.body.appendChild(a);a.click();a.remove();await new Promise(r=>setTimeout(r,400));}b.textContent="✅ تم حفظ "+P.length+" صورة";}catch(e){b.textContent="⚠️ تعذّر التحويل — استخدم الطباعة";}};</script>`;
export const evDoc = (pages, title) => `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${esc(title || "شواهد الموقع")}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;800;900&display=swap" rel="stylesheet"><style>body{margin:0;background:#e5e7eb}${EG_CSS}</style></head><body>${EV_TOOL()}${pages}</body></html>`;


// «لقطة من الموقع»: صفحة الشاهد مصغّرة داخل إطار متصفح — تُدرج في تقارير المؤشرات كصورة من القسم
export const evShot = (g, ctx = {}, sign = {}) => `<figure class="eg-shot"><div class="eg-sb"><i></i><i></i><i></i><span>🔒 منصة المدرسة • ${esc(g.t)}</span></div><div class="eg-sv"><div class="eg-sz">${evPage(g, ctx, sign)}</div></div><figcaption>📸 لقطة من الموقع: ${esc(g.t)}${g.sum ? ` — ${esc(g.sum)}` : ""}</figcaption></figure>`;
export const EG_SHOT_CSS = `.eg-shot{margin:0;border:1.5px solid #cbd5e1;border-radius:3mm;overflow:hidden;background:#fff;break-inside:avoid}.eg-sb{display:flex;align-items:center;gap:1.2mm;padding:1.5mm 2.5mm;background:#e2e8f0;font-size:7pt;font-weight:800;color:#334155}.eg-sb i{width:2.2mm;height:2.2mm;border-radius:50%;background:#f87171}.eg-sb i:nth-child(2){background:#fbbf24}.eg-sb i:nth-child(3){background:#34d399}.eg-sb span{margin-inline-start:2mm;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.eg-sv{height:128mm;overflow:hidden;position:relative;background:#f1f5f9}.eg-sz{width:210mm;transform:scale(.44);transform-origin:top right;position:absolute;top:0;right:0}.eg-sz .eg-pg{margin:0;box-shadow:none;page-break-after:auto!important;break-after:auto!important}.eg-shot figcaption{font-size:8pt;font-weight:800;color:#0b2545;padding:1.5mm 2.5mm;border-top:1px solid #e2e8f0;background:#f8fafc}`;
// تشغيل مولّد وحفظ نسخته المجمّدة
export async function evRunSave(A, key, f, t, by) {
  const B = EV_B[key]; if (!B) return null; const r = await B.run(A, f, t); if (!r || r.empty) return { key, empty: 1, t: B.t };
  const g = { key, t: B.t, ic: B.ic, f: B.all ? "" : f, t2: t, per: B.per || "", all: B.all ? 1 : 0, at: Date.now(), by: by || "", body: r.body, lv: r.lv || "info", sum: r.sum || "", ...(r.val != null ? { val: r.val } : {}) };
  const ok = await A.maPut(`${EV_NODE}/${key}`, g); if (ok === false) throw new Error("save"); return g;
}
export async function evOpen(A, keys, ctx, title) {
  const w = window.open("", "_blank"); if (w) w.document.write(`<p style="font-family:Tahoma;text-align:center;margin-top:40vh">⏳ جارٍ تجهيز الشواهد…</p>`);
  const [G, sign] = await Promise.all([Promise.all(keys.map(k => A.maGet(`${EV_NODE}/${k}`))), A.evSign ? A.evSign().catch(() => ({})) : {}]);
  const pages = G.map((g, i) => g && g.body ? evPage(g, typeof ctx === "function" ? ctx(keys[i]) : ctx, sign) : "").join("");
  if (!w) return; w.document.open(); w.document.write(evDoc(pages || `<p style="text-align:center;font-family:Tahoma">لا توجد شواهد</p>`, title)); w.document.close();
}

// ═════════════ لوحة التوليد ═════════════
const PER = () => { const t = today(); const d = new Date(); const m1 = kOf(new Date(d.getFullYear(), d.getMonth(), 1)); const d30 = new Date(); d30.setDate(d30.getDate() - 30); return [["year", "منذ بداية العام الدراسي", yearStart(), t], ["m", "هذا الشهر", m1, t], ["30", "آخر ٣٠ يوماً", kOf(d30), t]]; };
export function EvPanel({ api, keys, title, sub, ctx, by, onClose, onSaved }) {
  const A = api; const P = PER(); const [f, setF] = useState(P[0][2]); const [t, setT] = useState(P[0][3]); const [G, setG] = useState({}); const [busy, setBusy] = useState(""); const [more, setMore] = useState(false);
  const all = Object.keys(EV_B); const list = more ? [...keys, ...all.filter(k => !keys.includes(k))] : keys;
  useEffect(() => { (async () => { const o = {}; await Promise.all(all.map(async k => { const g = await A.maGet(`${EV_NODE}/${k}`).catch(() => null); if (g && g.at) o[k] = { ...g, body: undefined, has: 1 }; })); setG(o); })(); }, []);
  const run = async ks => { const out = []; for (const k of ks) { setBusy(k); try { const g = await evRunSave(A, k, f, t, by); if (g) { setG(o => ({ ...o, [k]: g.empty ? { ...o[k], empty: 1 } : { ...g, body: undefined, has: 1 } })); if (!g.empty) out.push(g); } } catch { setG(o => ({ ...o, [k]: { ...o[k], err: 1 } })); } } setBusy(""); if (out.length && onSaved) onSaved(out); };
  const S = { ov: { position: "fixed", inset: 0, background: "rgba(2,6,23,.62)", zIndex: 960, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "14px 8px", overflow: "auto" }, md: { background: "#f8fafc", borderRadius: 22, width: "min(720px,100%)", padding: 16, display: "grid", gap: 10, fontFamily: "Cairo,Tahoma,sans-serif", direction: "rtl" }, b: { fontFamily: "inherit", fontWeight: 800, fontSize: 13, border: "1.5px solid #cbd5e1", background: "#fff", borderRadius: 12, padding: "7px 12px", cursor: "pointer" } };
  return <div style={S.ov} onClick={onClose}><div style={S.md} onClick={e => e.stopPropagation()}>
    <div style={{ background: "linear-gradient(135deg,#0b2545,#1e3a8a)", color: "#fff", borderRadius: 16, padding: "12px 14px" }}><b style={{ fontSize: 16 }}>📑 شواهد الموقع الاحترافية</b><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .9, lineHeight: 1.8 }}>{title}</div>{sub && <div style={{ fontSize: 12, color: "#f3d77a", fontWeight: 800 }}>{sub}</div>}</div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ fontSize: 13 }}>الفترة:</b>{P.map(([k, l, a, b]) => <button key={k} style={{ ...S.b, ...(f === a && t === b ? { background: "#0b2545", color: "#fde68a", borderColor: "#0b2545" } : {}) }} onClick={() => { setF(a); setT(b); }}>{l}</button>)}
      <input type="date" value={f} max={t} onChange={e => setF(e.target.value)} style={{ ...S.b, padding: "5px 8px" }} /><span>–</span><input type="date" value={t} min={f} max={today()} onChange={e => setT(e.target.value)} style={{ ...S.b, padding: "5px 8px" }} /></div>
    {!list.length && <div style={{ background: "#fff7ed", border: "1.5px solid #fed7aa", borderRadius: 14, padding: 12, fontWeight: 800, fontSize: 13, color: "#9a3412" }}>لا يوجد في الموقع قسم مرتبط مباشرة — ارفع الشواهد المصورة والوثائق يدوياً، أو اختر من «شواهد أخرى».</div>}
    {list.map(k => { const B = EV_B[k]; const g = G[k] || {}; const sug = keys.includes(k); return <div key={k} style={{ background: "#fff", border: `1.5px solid ${sug ? "#c7d2fe" : "#e2e8f0"}`, borderRadius: 14, padding: "10px 12px", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontSize: 22 }}>{B.ic}</span><div style={{ flex: "1 1 220px", minWidth: 0 }}><b style={{ fontSize: 13.5, lineHeight: 1.6, display: "block" }}>{B.t}</b>
        <small style={{ fontWeight: 800, color: g.empty ? "#b45309" : g.err ? "#b91c1c" : g.has ? "#15803d" : "#64748b" }}>{busy === k ? "⏳ جارٍ التوليد من بيانات الموقع…" : g.err ? "⚠️ تعذّر التوليد" : g.empty ? "لا توجد بيانات في الفترة المختارة" : g.has ? `✔ ${g.sum || "مولّد"} • ${hij(kOf(new Date(g.at)))}` : "لم يُولَّد بعد"}{B.all ? " • يشمل كل البيانات حتى اليوم" : B.per === "w" ? " • الأسبوع الحالي" : ""}</small></div>
      <button style={S.b} disabled={!!busy} onClick={() => run([k])}>{g.has ? "🔄 تحديث" : "⚡ توليد"}</button>{g.has && !g.empty && <button style={S.b} onClick={() => evOpen(A, [k], ctx, B.t)}>👁 عرض</button>}</div>; })}
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{list.length > 0 && <button style={{ ...S.b, background: "linear-gradient(135deg,#c9a227,#e6c65a)", borderColor: "#c9a227", color: "#0b2545" }} disabled={!!busy} onClick={() => run(list.filter(k => keys.includes(k)))}>⚡ توليد واعتماد كل الشواهد المقترحة</button>}
      <button style={S.b} onClick={() => setMore(!more)}>{more ? "إخفاء الشواهد الأخرى" : "➕ شواهد أخرى من الموقع"}</button><button style={{ ...S.b, marginInlineStart: "auto" }} onClick={onClose}>إغلاق</button></div>
    <small style={{ fontWeight: 700, color: "#64748b", lineHeight: 1.8 }}>💡 يُحفظ كل شاهد نسخةً مجمّدة بتاريخه ويُعتمد تلقائياً، ويظهر بتوقيع المدير وختم المدرسة من «التواقيع والترويسة». لا تُدرج البرامج التي لم يحن موعدها.</small>
  </div></div>;
}
