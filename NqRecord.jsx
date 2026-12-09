// ════════════════════════════════════════════════════════════════
// 📘 سجل واقع المدرسة في الاختبارات التدريبية (نافس والمركزية)
//   غلاف يعكس الواقع • واقع المدرسة • صفحة مميزة لكل مرحلة (صف)
//   المهارات غير المتقنة • أضعف المهارات • أضعف الطلاب • أضعف الأسئلة • التوصيات والخطة • التوقيعات
//   يُبنى آلياً من نتائج الطلاب في كل الاختبارات أو المختارة منها
// ════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
const NV = "#0b2545", NV2 = "#13315c", GD = "#c9a227", GDL = "#fdf8e6";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {}); const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const r1 = v => (v == null ? null : Math.round(v * 10) / 10); const avg = L => (L.length ? L.reduce((a, b) => a + b, 0) / L.length : null);
const P = v => (v == null ? "—" : ar(r1(v)) + "٪");
const ST = { 1: { n: "الصف الأول المتوسط", s: "الأول", c: "#0f766e", c2: "#115e59", l: "#ccfbf1", ic: "١" }, 2: { n: "الصف الثاني المتوسط", s: "الثاني", c: "#4338ca", c2: "#3730a3", l: "#e0e7ff", ic: "٢" }, 3: { n: "الصف الثالث المتوسط", s: "الثالث", c: "#9a3412", c2: "#7c2d12", l: "#ffedd5", ic: "٣" } };
const BAND = p => p == null ? { t: "لا توجد بيانات", c: "#64748b", d: "" } : p >= 90 ? { t: "متميز", c: "#15803d", d: "واقع متميز يُستدام بالإثراء ومشاركة الممارسات" } : p >= 75 ? { t: "متقدم", c: "#0d9488", d: "واقع جيد يحتاج تحسيناً موجهاً لمهارات محددة" } : p >= 60 ? { t: "متوسط", c: "#b45309", d: "واقع يحتاج خطة تحسين واضحة ومتابعة أسبوعية" } : { t: "يحتاج تدخلاً عاجلاً", c: "#b91c1c", d: "واقع يستدعي خطة علاجية مكثفة وإعادة قياس قريبة" };
const pC = v => v == null ? "#94a3b8" : v >= 80 ? "#15803d" : v >= 60 ? "#b45309" : "#b91c1c";
const pB = v => v == null ? "#f8fafc" : v >= 80 ? "#dcfce7" : v >= 60 ? "#fef3c7" : "#fee2e2";
const stOf = ck => String(ck || "").split("-")[0];
const clsN = ck => { const [l, c] = String(ck || "").split("-"); return l && c ? `${ar(+c)}/${ar(+l)}` : String(ck || "—"); };
const ACT = v => v < 50 ? "إعادة تدريس المهارة بمثال جديد ونمذجة، ثم تقويم قصير وإعادة قياس خلال أسبوعين" : v < 65 ? "مجموعات علاجية صغيرة وأوراق عمل متدرجة على المهارة، مع تحليل الخطأ الشائع" : "تدريب إضافي قصير ونماذج اختبارات، وتعزيز بالتعلم بالأقران";

// ─ التحليل
function analyze(exams, RES) {
  const recs = []; const Q = {}; const SK = {};
  exams.forEach(ex => { const subs = arr(ex.subjects).map(s => ({ name: s.name || "", qs: arr(s.questions) }));
    arr(RES[ex.id]).forEach(r => { if (!r || !r.res || !r.res.maxTotal) return; const g = stOf(r.ck); const pct = 100 * r.res.total / r.res.maxTotal; const ans = obj(r.ans);
      const rec = { ex: ex.id, exT: ex.title, sid: r.sid || "", name: r.name || "طالب", ck: r.ck || "", g, pct, subj: {}, wrongSk: {} };
      Object.entries(obj(r.res.subjectScores)).forEach(([n, v]) => { if (v && v.maxScore) rec.subj[n] = 100 * v.score / v.maxScore; });
      subs.forEach(sb => sb.qs.forEach((q, i) => { if (!q || q.id == null) return; const ok = ans[q.id] !== undefined && +ans[q.id] === +q.correct; const k = ex.id + "|" + q.id;
        const qq = Q[k] = Q[k] || { k, ex: ex.title, s: sb.name, i, q, n: 0, ok: 0, g: {}, dist: [0, 0, 0, 0] }; qq.n++; if (ok) qq.ok++; if (ans[q.id] !== undefined) qq.dist[+ans[q.id]] = (qq.dist[+ans[q.id]] || 0) + 1; const G = qq.g[g] = qq.g[g] || { n: 0, ok: 0 }; G.n++; if (ok) G.ok++;
        const skn = String(q.skill || "").trim(); if (!skn) return; const sk = sb.name + "|" + skn; const S = SK[sk] = SK[sk] || { k: sk, s: sb.name, t: skn, n: 0, ok: 0, g: {}, ck: {}, qs: new Set(), stu: {} }; S.n++; if (ok) S.ok++; S.qs.add(k);
        const SG = S.g[g] = S.g[g] || { n: 0, ok: 0 }; SG.n++; if (ok) SG.ok++; const SC = S.ck[rec.ck] = S.ck[rec.ck] || { n: 0, ok: 0 }; SC.n++; if (ok) SC.ok++;
        const sk2 = (rec.sid || rec.name) + "|" + rec.ck; const SS = S.stu[sk2] = S.stu[sk2] || { n: 0, ok: 0 }; SS.n++; if (ok) SS.ok++; if (!ok) rec.wrongSk[sk] = (rec.wrongSk[sk] || 0) + 1; }));
      recs.push(rec); }); });
  // الطلاب (تجميع عبر الاختبارات)
  const STU = {}; recs.forEach(r => { const k = (r.sid || r.name) + "|" + r.ck; const s = STU[k] = STU[k] || { k, name: r.name, ck: r.ck, g: r.g, L: [], subj: {}, ex: new Set(), sk: {} }; s.L.push(r.pct); s.ex.add(r.ex); Object.entries(r.subj).forEach(([n, v]) => (s.subj[n] = s.subj[n] || []).push(v)); });
  const skills = Object.values(SK).map(S => { const mp = 100 * S.ok / S.n; const unm = Object.values(S.stu).filter(x => x.n && x.ok / x.n < .5).length; return { ...S, nq: S.qs.size, p: mp, unm, nstu: Object.keys(S.stu).length, gp: Object.fromEntries(Object.entries(S.g).map(([g, v]) => [g, 100 * v.ok / v.n])) }; }).sort((a, b) => a.p - b.p);
  Object.values(STU).forEach(s => { s.p = avg(s.L); s.sa = Object.entries(s.subj).map(([n, L]) => [n, avg(L)]).sort((a, b) => a[1] - b[1]); s.unm = skills.filter(S => { const x = S.stu[s.k]; return x && x.n && x.ok / x.n < .5; }).map(S => S.t); });
  const students = Object.values(STU).sort((a, b) => a.p - b.p);
  const qs = Object.values(Q).map(x => ({ ...x, p: x.n ? 100 * x.ok / x.n : null })).filter(x => x.n).sort((a, b) => a.p - b.p);
  const scope = (L) => { const ps = L.map(s => s.p); const subj = {}; L.forEach(s => s.sa.forEach(([n, v]) => (subj[n] = subj[n] || []).push(v))); const cls = {}; L.forEach(s => (cls[s.ck] = cls[s.ck] || []).push(s.p));
    return { n: L.length, avg: avg(ps), pass: ps.filter(p => p >= 60).length, low: ps.filter(p => p < 50).length, top: ps.filter(p => p >= 90).length, lv: [[90, "ممتاز"], [80, "جيد جداً"], [70, "جيد"], [60, "مقبول"], [0, "ضعيف"]].map(([m, t], i, A) => ({ t, v: ps.filter(p => p >= m && (i === 0 || p < A[i - 1][0])).length })),
      subj: Object.entries(subj).map(([n, L2]) => ({ n, v: avg(L2) })).sort((a, b) => a.v - b.v), cls: Object.entries(cls).map(([k, L2]) => ({ k, n: L2.length, v: avg(L2) })).sort((a, b) => a.k.localeCompare(b.k, "en", { numeric: true })) }; };
  const stages = ["1", "2", "3"].map(g => { const L = students.filter(s => s.g === g); if (!L.length) return null; return { g, ...scope(L), skills: skills.filter(S => S.g[g]).map(S => ({ ...S, p: S.gp[g] })).sort((a, b) => a.p - b.p), weak: L.filter(s => s.p < 60).slice(0, 15), qs: qs.filter(x => x.g[g]).map(x => ({ ...x, p: 100 * x.g[g].ok / x.g[g].n })).sort((a, b) => a.p - b.p).slice(0, 6) }; }).filter(Boolean);
  return { recs, students, skills, qs, all: scope(students), stages, nEx: new Set(recs.map(r => r.ex)).size, nQ: Object.keys(Q).length };
}

// ─ رسوم SVG
const gauge = (v, size = 230, col = GD, track = "rgba(255,255,255,.18)", txt = "#fff") => { const r = size / 2 - 16, c = size / 2, a0 = Math.PI * .8, a1 = Math.PI * 2.2, t = a0 + (a1 - a0) * Math.max(0, Math.min(1, (v || 0) / 100)); const pt = a => [c + r * Math.cos(a), c + r * Math.sin(a)]; const arc = (s, e) => { const [x0, y0] = pt(s), [x1, y1] = pt(e); return `M${x0} ${y0} A${r} ${r} 0 ${e - s > Math.PI ? 1 : 0} 1 ${x1} ${y1}`; };
  return `<svg viewBox="0 0 ${size} ${size * .86}" width="${size}" height="${size * .86}" style="direction:ltr"><path d="${arc(a0, a1)}" stroke="${track}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="${arc(a0, t)}" stroke="${col}" stroke-width="16" fill="none" stroke-linecap="round"/><text x="${c}" y="${c + 4}" text-anchor="middle" font-size="${size * .2}" font-weight="900" fill="${txt}">${v == null ? "—" : ar(r1(v))}<tspan font-size="${size * .1}">٪</tspan></text><text x="${c}" y="${c + size * .15}" text-anchor="middle" font-size="${size * .062}" font-weight="800" fill="${txt}" opacity=".85">متوسط الأداء</text></svg>`; };
const hbars = (items, max = 100, unit = "٪", w = 520) => { const h = 24; return `<svg viewBox="0 0 ${w} ${items.length * h + 6}" width="100%" style="max-width:${w}px;direction:ltr">${items.map((it, i) => { const bw = (w - 190) * Math.max(0, Math.min(1, (it.v || 0) / max)); return `<g transform="translate(0,${i * h + 3})"><text x="${w}" y="15" text-anchor="end" font-size="11.5" font-weight="800" fill="#1e293b">${esc(String(it.l).slice(0, 26))}</text><rect x="54" y="4" width="${w - 190}" height="13" rx="6.5" fill="#eef2f7"/><rect x="${54 + (w - 190) - bw}" y="4" width="${bw}" height="13" rx="6.5" fill="${it.c || pC(it.v)}"/><text x="46" y="15" text-anchor="end" font-size="11.5" font-weight="900" fill="${it.c || pC(it.v)}">${it.v == null ? "—" : ar(r1(it.v)) + unit}</text></g>`; }).join("")}</svg>`; };
const donut = (parts, size = 150) => { const T = parts.reduce((a, p) => a + p.v, 0) || 1; let a = -Math.PI / 2; const c = size / 2, r = size / 2 - 12; return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="direction:ltr">${parts.map(p => { const da = 2 * Math.PI * p.v / T; if (!p.v) return ""; const x0 = c + r * Math.cos(a), y0 = c + r * Math.sin(a); a += da; const x1 = c + r * Math.cos(a - .0001), y1 = c + r * Math.sin(a - .0001); return `<path d="M${x0} ${y0} A${r} ${r} 0 ${da > Math.PI ? 1 : 0} 1 ${x1} ${y1}" stroke="${p.c}" stroke-width="20" fill="none"/>`; }).join("")}<text x="${c}" y="${c + 6}" text-anchor="middle" font-size="22" font-weight="900" fill="${NV}">${ar(T)}</text><text x="${c}" y="${c + 22}" text-anchor="middle" font-size="10" font-weight="800" fill="#64748b">طالباً</text></svg>`; };
const LVC = ["#15803d", "#0d9488", "#2563eb", "#b45309", "#b91c1c"];

// ─ بناء السجل HTML
export function recordHTML(api, A, o) {
  const B = BAND(A.all.avg); const today = api.hijri(new Date()); const sch = esc(api.school);
  let pg = 1; const pages = [];
  const head = (t, c = NV) => { pg++; return `<div class="ph"><span class="phl">${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}<b>${sch}</b></span><span>سجل واقع الاختبارات التدريبية — ${esc(o.year)}هـ</span><span class="pn" style="background:${c}">${ar(pg)}</span></div>`; };
  const foot = t => `<div class="pf"><span>${esc(t)}</span><span>${sch}</span></div>`;
  const kp = (L) => `<div class="kp">${L.map(([v, t, c]) => `<div style="--c:${c || NV}"><b>${v}</b><span>${t}</span></div>`).join("")}</div>`;
  const stCards = A.stages.map(s => { const S = ST[s.g] || ST[1]; const b = BAND(s.avg); return `<div class="cs" style="--c:${S.c}"><i>${S.ic}</i><b>${S.s}</b><em>${P(s.avg)}</em><small>${ar(s.n)} طالباً • ${b.t}</small><span class="cbar"><span style="width:${Math.max(3, s.avg || 0)}%"></span></span></div>`; }).join("");
  const worst = A.skills.slice(0, 3);
  // الغلاف
  pages.push(`<section class="pg cover" style="--b:${B.c}">
    <div class="cv-top">${api.moeLogo ? `<img src="${api.moeLogo}" class="cvl">` : "<span></span>"}<div class="cv-ks">المملكة العربية السعودية<br>وزارة التعليم<br>إدارة التعليم بمحافظة جدة<br>${sch}</div>${api.schoolLogo ? `<img src="${api.schoolLogo}" class="cvl r">` : "<span></span>"}</div>
    <div class="cv-mid"><div class="cv-tag">سجل الواقع والتحليل</div><h1>سجل واقع المدرسة<br><span>في الاختبارات التدريبية</span></h1><p>نافس والاختبارات المركزية — العام الدراسي ${esc(o.year)}هـ</p></div>
    <div class="cv-g"><div class="gw">${gauge(A.all.avg, 250, B.c === "#b91c1c" ? "#f87171" : B.c === "#b45309" ? "#fbbf24" : B.c === "#0d9488" ? "#5eead4" : "#4ade80")}<div class="band" style="background:${B.c}">${B.t}</div><div class="bd">${B.d}</div></div>
      <div class="cv-st">${stCards}</div></div>
    <div class="cv-num">${[[ar(A.nEx), "اختباراً"], [ar(A.all.n), "طالباً مختبراً"], [ar(A.nQ), "سؤالاً محللاً"], [ar(A.skills.length), "مهارة مقيسة"], [ar(A.skills.filter(s => s.p < 80).length), "مهارة غير متقنة"]].map(([v, t]) => `<div><b>${v}</b><span>${t}</span></div>`).join("")}</div>
    ${worst.length ? `<div class="cv-w"><b>🎯 أولويات التحسين:</b> ${worst.map(s => `${esc(s.t)} <small>(${esc(s.s)} • ${P(s.p)})</small>`).join(" ◂ ")}</div>` : ""}
    <div class="cv-ft">إعداد: ${esc(o.by || "")} • تاريخ الإصدار: ${today}</div></section>`);
  // الفهرس + واقع المدرسة
  const idx = [["واقع المدرسة العام", 3], ...A.stages.map((s, i) => [`واقع ${ST[s.g].n}`, 4 + i]), ["المهارات غير المتقنة", 4 + A.stages.length], ["أضعف المهارات وخطة المعالجة", 5 + A.stages.length], ["أضعف الطلاب والدعم المقترح", 6 + A.stages.length], ["أضعف الأسئلة والأخطاء الشائعة", 7 + A.stages.length], ["التوصيات والاعتماد", 8 + A.stages.length]];
  pages.push(`<section class="pg">${head()}<h2><i>◆</i>فهرس السجل</h2><div class="idx">${idx.map(([t, n], i) => `<div><span class="in">${ar(i + 1)}</span><b>${t}</b><em></em><span>${ar(n)}</span></div>`).join("")}</div>
    <h2 style="margin-top:22px"><i>◆</i>منهجية السجل</h2><div class="box">يُبنى هذا السجل آلياً من إجابات الطلاب في الاختبارات التدريبية على منصة المدرسة (${ar(A.nEx)} اختباراً). تُحسب <b>نسبة الإتقان للمهارة</b> = عدد الإجابات الصحيحة على أسئلة المهارة ÷ عدد الإجابات عليها. وتُعد المهارة <b style="color:#b91c1c">غير متقنة</b> إذا قلّت عن ٨٠٪، و<b style="color:#b91c1c">تحتاج إعادة تدريس</b> إذا قلّت عن ٥٠٪. ويُعد الطالب <b>محتاجاً إلى دعم</b> إذا قلّ متوسطه عن ٦٠٪، و<b>لم يتقن المهارة</b> إذا قلّ صوابه فيها عن ٥٠٪.</div>
    <div class="leg"><span style="background:#dcfce7;color:#15803d">٨٠٪ فأعلى: متقنة</span><span style="background:#fef3c7;color:#b45309">٥٠–٧٩٪: تحتاج تدريباً</span><span style="background:#fee2e2;color:#b91c1c">أقل من ٥٠٪: إعادة تدريس</span></div>${foot("الفهرس والمنهجية")}</section>`);
  pages.push(`<section class="pg">${head()}<h2><i>١</i>واقع المدرسة العام</h2>
    ${kp([[ar(A.all.n), "طالباً مختبراً"], [P(A.all.avg), "متوسط الأداء", B.c], [A.all.n ? P(100 * A.all.pass / A.all.n) : "—", "نسبة النجاح (٦٠٪+)"], [ar(A.all.top), "متميزاً (٩٠٪+)", "#15803d"], [ar(A.all.low), "دون ٥٠٪", "#b91c1c"]])}
    <div class="g2"><div class="cb"><h4>متوسط الأداء حسب المرحلة</h4>${hbars(A.stages.map(s => ({ l: ST[s.g].n, v: s.avg, c: ST[s.g].c })), 100, "٪", 460)}</div><div class="cb" style="text-align:center"><h4>توزيع مستويات الطلاب</h4>${donut(A.all.lv.map((x, i) => ({ v: x.v, c: LVC[i] })))}<div class="lg">${A.all.lv.map((x, i) => `<span><i style="background:${LVC[i]}"></i>${x.t} ${ar(x.v)}</span>`).join("")}</div></div></div>
    <div class="cb"><h4>متوسط الأداء في المواد (من الأضعف)</h4>${hbars(A.all.subj.map(x => ({ l: x.n, v: x.v })), 100, "٪", 620)}</div>
    <h3>قراءة الواقع</h3><div class="box">${readOf(A)}</div>${foot("واقع المدرسة العام")}</section>`);
  // المراحل
  A.stages.forEach((s, i) => { const S = ST[s.g]; const b = BAND(s.avg);
    pages.push(`<section class="pg st" style="--c:${S.c};--l:${S.l}">${head("", S.c)}<div class="sth"><i>${S.ic}</i><div><b>واقع ${S.n}</b><span>${ar(s.n)} طالباً مختبراً • ${ar(s.cls.length)} فصول • المستوى: ${b.t}</span></div><em>${P(s.avg)}</em></div>
      ${kp([[P(s.avg), "المتوسط", S.c], [s.n ? P(100 * s.pass / s.n) : "—", "نسبة النجاح"], [ar(s.top), "متميز ٩٠٪+", "#15803d"], [ar(s.low), "دون ٥٠٪", "#b91c1c"], [ar(s.skills.filter(x => x.p < 80).length), "مهارة غير متقنة", "#b45309"]])}
      <div class="g2"><div class="cb"><h4>المواد</h4>${hbars(s.subj.map(x => ({ l: x.n, v: x.v })), 100, "٪", 420)}</div><div class="cb"><h4>الفصول</h4>${hbars(s.cls.map(x => ({ l: "فصل " + clsN(x.k) + ` (${ar(x.n)})`, v: x.v })), 100, "٪", 420)}</div></div>
      <h3>أضعف المهارات في ${S.s}</h3>${s.skills.length ? `<table><tr><th>م</th><th class="r">المهارة</th><th>المادة</th><th>الإتقان</th><th>الإجراء</th></tr>${s.skills.slice(0, 8).map((x, j) => `<tr><td>${ar(j + 1)}</td><td class="r"><b>${esc(x.t)}</b></td><td>${esc(x.s)}</td><td style="background:${pB(x.p)};color:${pC(x.p)};font-weight:900">${P(x.p)}</td><td class="r sm">${x.p < 80 ? ACT(x.p) : "تعزيز وإثراء"}</td></tr>`).join("")}</table>` : `<div class="box">لم تُصنَّف أسئلة هذه المرحلة بمهارات.</div>`}
      <h3>الطلاب المحتاجون إلى دعم (${ar(s.weak.length)})</h3>${s.weak.length ? `<div class="chips">${s.weak.map(x => `<span>${esc(x.name)} <small>${clsN(x.ck)}</small> <b style="color:${pC(x.p)}">${P(x.p)}</b></span>`).join("")}</div>` : `<div class="box ok">لا يوجد طلاب دون ٦٠٪ في هذه المرحلة 🌟</div>`}
      ${foot("واقع " + S.n)}</section>`); });
  // المهارات غير المتقنة
  const UN = A.skills.filter(x => x.p < 80); const gs = A.stages.map(s => s.g);
  pages.push(`<section class="pg">${head()}<h2><i>٢</i>المهارات التي لم يتقنها الطلاب</h2><p class="sub">${ar(UN.length)} مهارة من ${ar(A.skills.length)} دون مستوى الإتقان (٨٠٪)، منها ${ar(UN.filter(x => x.p < 50).length)} تحتاج إعادة تدريس</p>
    ${UN.length ? `<table><tr><th>م</th><th class="r">المهارة</th><th>المادة</th><th>الأسئلة</th><th>الإتقان العام</th>${gs.map(g => `<th style="background:${ST[g].c}">${ST[g].s}</th>`).join("")}<th>طلاب لم يتقنوها</th></tr>${UN.map((x, j) => `<tr><td>${ar(j + 1)}</td><td class="r"><b>${esc(x.t)}</b></td><td>${esc(x.s)}</td><td>${ar(x.nq)}</td><td style="background:${pB(x.p)};color:${pC(x.p)};font-weight:900">${P(x.p)}</td>${gs.map(g => { const v = x.gp[g]; return `<td style="background:${pB(v)};color:${pC(v)}">${v == null ? "—" : P(v)}</td>`; }).join("")}<td><b>${ar(x.unm)}</b> <small>من ${ar(x.nstu)}</small></td></tr>`).join("")}</table>` : `<div class="box ok">جميع المهارات المقيسة متقنة بنسبة ٨٠٪ فأكثر 🌟</div>`}
    ${A.skills.length ? "" : `<div class="box">لم تُحدَّد مهارات للأسئلة في الاختبارات المختارة — أضف المهارة لكل سؤال في محرر الاختبار ليظهر تحليل المهارات.</div>`}${foot("المهارات غير المتقنة")}</section>`);
  // أضعف المهارات + خطة
  const W = A.skills.slice(0, 10);
  pages.push(`<section class="pg">${head()}<h2><i>٣</i>أضعف المهارات وخطة المعالجة</h2>${W.length ? `<div class="cb">${hbars(W.map(x => ({ l: x.t + " — " + x.s, v: x.p })), 100, "٪", 640)}</div>
    <table><tr><th>م</th><th class="r">المهارة</th><th>الإتقان</th><th class="r">الإجراء العلاجي المقترح</th><th>المسؤول</th><th>المدة</th><th>مؤشر النجاح</th></tr>${W.map((x, j) => `<tr><td>${ar(j + 1)}</td><td class="r"><b>${esc(x.t)}</b><br><small>${esc(x.s)}</small></td><td style="background:${pB(x.p)};color:${pC(x.p)};font-weight:900">${P(x.p)}</td><td class="r sm">${ACT(x.p)}</td><td class="sm">معلم ${esc(x.s)}</td><td class="sm">${x.p < 50 ? "أسبوعان" : "٣ أسابيع"}</td><td class="sm">رفع الإتقان إلى ${ar(Math.min(100, Math.round(x.p) + (x.p < 50 ? 25 : 15)))}٪</td></tr>`).join("")}</table>` : `<div class="box">لا توجد مهارات محددة للأسئلة.</div>`}${foot("أضعف المهارات")}</section>`);
  // أضعف الطلاب
  const WS = A.students.filter(s => s.p < 60).slice(0, o.nStu || 30);
  pages.push(`<section class="pg">${head()}<h2><i>٤</i>أضعف الطلاب والدعم المقترح</h2><p class="sub">${ar(A.students.filter(s => s.p < 60).length)} طالباً دون ٦٠٪${WS.length < A.students.filter(s => s.p < 60).length ? ` — يُعرض أضعف ${ar(WS.length)}` : ""}</p>
    ${WS.length ? `<table><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th><th>الاختبارات</th><th>المتوسط</th><th>أضعف مادة</th><th class="r">مهارات لم يتقنها</th><th>الدعم</th></tr>${WS.map((s, j) => `<tr><td>${ar(j + 1)}</td><td class="r"><b>${esc(s.name)}</b></td><td>${clsN(s.ck)}</td><td>${ar(s.ex.size)}</td><td style="background:${pB(s.p)};color:${pC(s.p)};font-weight:900">${P(s.p)}</td><td class="sm">${s.sa[0] ? `${esc(s.sa[0][0])} (${P(s.sa[0][1])})` : "—"}</td><td class="r sm">${s.unm.slice(0, 4).map(esc).join("، ")}${s.unm.length > 4 ? ` +${ar(s.unm.length - 4)}` : ""}</td><td class="sm">${s.p < 40 ? "خطة فردية + ولي الأمر" : s.p < 50 ? "مجموعة علاجية" : "تدريب ومتابعة"}</td></tr>`).join("")}</table>` : `<div class="box ok">لا يوجد طلاب دون ٦٠٪ 🌟</div>`}${foot("أضعف الطلاب")}</section>`);
  // أضعف الأسئلة
  const L4 = ["أ", "ب", "ج", "د"]; const WQ = A.qs.slice(0, 12);
  pages.push(`<section class="pg">${head()}<h2><i>٥</i>أضعف الأسئلة والأخطاء الشائعة</h2>${WQ.length ? `<table><tr><th>م</th><th>المادة</th><th class="r">السؤال</th><th>المهارة</th><th>الصحيحة</th><th>الخطأ الشائع</th><th>الصواب</th></tr>${WQ.map((x, j) => { let bi = -1, bv = 0; x.dist.forEach((d, k) => { if (k !== +x.q.correct && d > bv) { bv = d; bi = k; } }); return `<tr><td>${ar(j + 1)}</td><td class="sm">${esc(x.s)}</td><td class="r sm">${esc(String(x.q.text || "سؤال صورة").replace(/<[^>]+>/g, "").slice(0, 110))}<br><small style="color:#64748b">${esc(x.ex)}</small></td><td class="sm">${esc(x.q.skill || "—")}</td><td class="sm">${L4[+x.q.correct] || ""}</td><td class="sm">${bi >= 0 ? `${L4[bi]} (${ar(Math.round(100 * bv / x.n))}٪)` : "—"}</td><td style="background:${pB(x.p)};color:${pC(x.p)};font-weight:900">${P(x.p)}</td></tr>`; }).join("")}</table>` : ""}${foot("أضعف الأسئلة")}</section>`);
  // التوصيات
  const rec = recsOf(A);
  pages.push(`<section class="pg">${head()}<h2><i>٦</i>التوصيات والاعتماد</h2><div class="recs">${rec.map((t, i) => `<div><span>${ar(i + 1)}</span>${t}</div>`).join("")}</div>
    <h3>اعتماد لجنة التحصيل الدراسي</h3><table><tr><th>م</th><th class="r">الاسم</th><th>الصفة</th><th>التوقيع</th></tr>${["رئيس اللجنة — مدير المدرسة", "وكيل الشؤون التعليمية", "الموجه الطلابي", "منسق نافس / رائد النشاط", "مقرر اللجنة"].map((t, i) => `<tr><td>${ar(i + 1)}</td><td class="r">${i === 0 && api.principal ? esc(api.principal) : "...................................."}</td><td>${t}</td><td style="height:30px"></td></tr>`).join("")}</table>
    <div class="sg"><div>مقرر اللجنة<br><br>.....................</div><div>مدير المدرسة<br><b>${esc(api.principal || "")}</b><br>.....................</div></div>${foot("التوصيات والاعتماد")}</section>`);
  const css = `@page{size:A4;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Tajawal,Cairo,Arial;color:#1e293b;background:#e2e8f0}
.pg{width:210mm;min-height:297mm;margin:10px auto;background:#fff;padding:14mm 13mm 16mm;position:relative;page-break-after:always;box-shadow:0 6px 20px rgba(0,0,0,.12);overflow:hidden}.pg:last-child{page-break-after:auto}@media print{body{background:#fff}.pg{margin:0;box-shadow:none;height:297mm}}
.ph{display:flex;justify-content:space-between;align-items:center;border-bottom:2.5px solid ${NV};padding-bottom:6px;font-size:11px;font-weight:800;color:#475569}.phl{display:flex;align-items:center;gap:8px;color:${NV}}.phl img{height:30px}.pn{color:#fff;border-radius:8px;min-width:26px;height:26px;display:inline-grid;place-items:center;font-weight:900}
.pf{position:absolute;bottom:7mm;left:13mm;right:13mm;display:flex;justify-content:space-between;border-top:1px solid #e2e8f0;padding-top:4px;font-size:10px;color:#94a3b8;font-weight:700}
h2{display:flex;align-items:center;gap:10px;color:${NV};font-size:21px;margin:14px 0 8px}h2 i{font-style:normal;background:linear-gradient(135deg,${NV2},${NV});color:${GD};border-radius:10px;min-width:34px;height:34px;display:grid;place-items:center;font-size:17px;box-shadow:inset 0 -3px 0 ${GD}}
h3{color:${NV};border-right:5px solid ${GD};padding-right:8px;font-size:15px;margin:14px 0 6px}.sub{color:#64748b;font-weight:800;margin:-4px 0 8px;font-size:12.5px}h4{margin:0 0 6px;color:${NV};font-size:12.5px}
.kp{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin:8px 0}.kp div{border:1.3px solid #e2e8f0;border-top:4px solid var(--c);border-radius:12px;padding:8px 4px;text-align:center;background:#fff}.kp b{display:block;font-size:20px;font-weight:900;color:var(--c)}.kp span{font-size:10.5px;font-weight:800;color:#475569}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cb{border:1px solid #e2e8f0;border-radius:12px;padding:8px 10px;margin:6px 0;break-inside:avoid}.lg{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:10.5px;font-weight:800}.lg i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-left:3px}
.box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:9px 12px;line-height:2;font-size:12.5px;font-weight:600}.box.ok{background:#f0fdf4;border-color:#bbf7d0;color:#166534;font-weight:800}
table{width:100%;border-collapse:collapse;font-size:11.5px;margin:4px 0}th{background:${NV};color:#fff;padding:6px 4px;border-bottom:3px solid ${GD};font-weight:800}td{border:1px solid #e2e8f0;padding:5px 4px;text-align:center}tr:nth-child(even) td{background-color:#fafbfd}.r{text-align:right}.sm{font-size:10.5px}tr{break-inside:avoid}
.leg{display:flex;gap:6px;margin-top:8px}.leg span{border-radius:999px;padding:3px 12px;font-weight:900;font-size:12px}
.idx{display:grid;gap:7px}.idx div{display:flex;align-items:center;gap:10px;font-size:14px}.idx .in{background:${GD};color:#fff;border-radius:8px;width:28px;height:28px;display:grid;place-items:center;font-weight:900}.idx em{flex:1;border-bottom:2px dotted #cbd5e1}.idx b{color:${NV}}
.chips{display:flex;flex-wrap:wrap;gap:5px}.chips span{border:1px solid #e2e8f0;border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:800;background:#fff}.chips small{color:#64748b}
.recs{display:grid;gap:7px}.recs div{display:flex;gap:9px;align-items:flex-start;border:1px solid #e2e8f0;border-right:5px solid ${GD};border-radius:10px;padding:8px 10px;font-size:12.5px;font-weight:700;line-height:1.85}.recs span{flex:none;background:${NV};color:#fff;border-radius:8px;width:24px;height:24px;display:grid;place-items:center;font-weight:900}
.sg{display:flex;justify-content:space-around;margin-top:26px;font-weight:800;text-align:center}
.st .sth{display:flex;align-items:center;gap:14px;margin:12px 0 6px;border-radius:18px;padding:14px 18px;color:#fff;background:linear-gradient(120deg,var(--c),#0b2545);border-bottom:5px solid ${GD};position:relative;overflow:hidden}.st .sth:after{content:"";position:absolute;left:-30px;top:-40px;width:180px;height:180px;border-radius:50%;background:rgba(255,255,255,.08)}
.st .sth i{font-style:normal;width:58px;height:58px;border-radius:16px;background:rgba(255,255,255,.15);border:2px solid ${GD};display:grid;place-items:center;font-size:30px;font-weight:900}.st .sth b{display:block;font-size:22px}.st .sth span{font-size:12px;font-weight:700;opacity:.9}.st .sth em{margin-right:auto;font-style:normal;font-size:34px;font-weight:900;color:#fde68a;z-index:1}
.st h3{border-color:var(--c)}.st th{background:var(--c)}
.cover{padding:0;background:radial-gradient(circle at 80% 10%,rgba(201,162,39,.25),transparent 40%),linear-gradient(160deg,#061a33,${NV} 45%,${NV2});color:#fff;display:flex;flex-direction:column}
.cover:before{content:"";position:absolute;inset:9mm;border:1.5px solid rgba(201,162,39,.55);border-radius:18px;pointer-events:none}.cover:after{content:"";position:absolute;left:0;right:0;bottom:0;height:9mm;background:linear-gradient(90deg,${GD},#e9d27f,${GD})}
.cv-top{display:flex;justify-content:space-between;align-items:center;padding:16mm 16mm 0}.cvl{height:62px;background:#fff;border-radius:12px;padding:5px}.cv-ks{text-align:center;font-weight:800;font-size:12px;line-height:1.8;opacity:.92}
.cv-mid{text-align:center;padding:12mm 14mm 4mm}.cv-tag{display:inline-block;border:1.5px solid ${GD};color:${GD};border-radius:999px;padding:3px 16px;font-weight:900;font-size:12px;letter-spacing:1px}.cv-mid h1{font-size:38px;line-height:1.35;margin:10px 0 4px;font-weight:900}.cv-mid h1 span{color:${GD}}.cv-mid p{margin:0;font-weight:700;opacity:.85}
.cv-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;padding:4mm 16mm}.gw{text-align:center}.band{display:inline-block;border-radius:999px;padding:4px 18px;font-weight:900;font-size:15px;margin-top:-6px;border:2px solid rgba(255,255,255,.4)}.bd{font-size:12px;font-weight:700;opacity:.85;margin-top:6px}
.cv-st{display:grid;gap:8px}.cs{display:grid;grid-template-columns:44px 1fr auto;grid-template-rows:auto auto auto;column-gap:10px;align-items:center;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);border-right:5px solid var(--c);border-radius:14px;padding:8px 12px}
.cs i{grid-row:1/4;font-style:normal;width:42px;height:42px;border-radius:12px;background:var(--c);display:grid;place-items:center;font-size:22px;font-weight:900;border:1.5px solid ${GD}}.cs b{font-size:15px}.cs em{font-style:normal;font-size:20px;font-weight:900;color:#fde68a;grid-row:1/3}.cs small{font-size:11px;opacity:.85;font-weight:700}.cbar{grid-column:2/4;height:6px;background:rgba(255,255,255,.15);border-radius:6px;overflow:hidden;margin-top:3px}.cbar span{display:block;height:100%;background:linear-gradient(90deg,${GD},#fde68a);border-radius:6px}
.cv-num{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:6mm 16mm 0}.cv-num div{text-align:center;background:rgba(255,255,255,.06);border:1px solid rgba(201,162,39,.4);border-radius:14px;padding:8px 2px}.cv-num b{display:block;font-size:22px;color:#fde68a}.cv-num span{font-size:10.5px;font-weight:800;opacity:.9}
.cv-w{margin:6mm 16mm 0;background:rgba(185,28,28,.18);border:1px solid rgba(248,113,113,.5);border-radius:12px;padding:8px 12px;font-size:12px;font-weight:700;line-height:1.9}.cv-w small{opacity:.8}.cv-ft{margin-top:auto;padding:0 16mm 14mm;text-align:center;font-size:11.5px;font-weight:700;opacity:.8}`;
  return `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>سجل واقع الاختبارات التدريبية</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet"><style>${css}</style></head><body>${pages.join("")}${o.autoPrint ? "<script>setTimeout(()=>print(),900)<\/script>" : ""}</body></html>`;
}
function readOf(A) { const s = A.all; const b = BAND(s.avg); const L = [];
  L.push(`بلغ متوسط أداء طلاب المدرسة <b>${P(s.avg)}</b> في ${ar(A.nEx)} اختباراً تدريبياً، وهو مستوى <b style="color:${b.c}">«${b.t}»</b>، ونجح ${ar(s.pass)} طالباً من ${ar(s.n)} (${s.n ? P(100 * s.pass / s.n) : "—"}).`);
  if (A.stages.length > 1) { const S = [...A.stages].sort((a, b) => b.avg - a.avg); L.push(`أعلى المراحل أداءً <b>${ST[S[0].g].n}</b> (${P(S[0].avg)})، وأدناها <b>${ST[S[S.length - 1].g].n}</b> (${P(S[S.length - 1].avg)}).`); }
  if (s.subj.length) L.push(`أضعف المواد <b>${esc(s.subj[0].n)}</b> (${P(s.subj[0].v)})${s.subj.length > 1 ? `، وأقواها <b>${esc(s.subj[s.subj.length - 1].n)}</b> (${P(s.subj[s.subj.length - 1].v)})` : ""}.`);
  if (A.skills.length) L.push(`${ar(A.skills.filter(x => x.p < 80).length)} مهارة غير متقنة، أضعفها: ${A.skills.slice(0, 3).map(x => `<b>${esc(x.t)}</b> (${P(x.p)})`).join("، ")}.`);
  L.push(`${ar(s.low)} طالباً دون ٥٠٪ يحتاجون خطة علاجية فردية، و${ar(s.top)} طالباً متميزاً (٩٠٪ فأكثر) يُستثمرون في الإثراء وتعلم الأقران.`); return L.join("<br>"); }
function recsOf(A) { const R = []; const W = A.skills.filter(x => x.p < 50);
  if (W.length) R.push(`إعادة تدريس المهارات دون ٥٠٪ (${W.slice(0, 4).map(x => esc(x.t)).join("، ")}${W.length > 4 ? "…" : ""}) بمواقف جديدة ونمذجة، ثم إعادة القياس خلال أسبوعين.`);
  if (A.all.subj.length) R.push(`تكثيف حصص التقوية في مادة ${esc(A.all.subj[0].n)} وتوزيع أوراق عمل متدرجة مبنية على الأسئلة الأضعف وأخطائها الشائعة.`);
  const low = A.students.filter(s => s.p < 50).length; if (low) R.push(`إعداد خطط علاجية فردية لـ ${ar(low)} طالباً دون ٥٠٪، وإشراك أولياء الأمور ومتابعة أسبوعية من الموجه الطلابي.`);
  R.push("تسليم كل معلم نتائج مادته وتحليل مهاراتها، وتوقيعه على خطة معالجة بمؤشرات قابلة للقياس ومواعيد محددة.");
  R.push("تنفيذ اختبار تدريبي لاحق على المهارات نفسها لقياس أثر المعالجة، ومقارنة النتائج في هذا السجل.");
  R.push("تفعيل مجتمعات التعلم المهنية لتبادل استراتيجيات تدريس المهارات الأضعف، واستثمار المتميزين في تعلم الأقران.");
  return R; }

// ══════════ الواجهة ══════════
export function NqRecord({ api, exams, onBack }) {
  const [RES, setRES] = useState(null); const [sel, setSel] = useState(null); const [stg, setStg] = useState(""); const [nStu, setNStu] = useState(30);
  useEffect(() => { (async () => { const o = {}; await Promise.all(exams.map(async x => { try { o[x.id] = arr(await api.maGet(`${api.RES}/${x.id}`)); } catch { o[x.id] = []; } })); setRES(o); setSel(exams.filter(x => o[x.id].length).map(x => x.id)); })(); }, []);
  const A = useMemo(() => { if (!RES || !sel) return null; const E = exams.filter(x => sel.includes(x.id)); const R2 = stg ? Object.fromEntries(Object.entries(RES).map(([k, L]) => [k, L.filter(r => r && stOf(r.ck) === stg)])) : RES; return analyze(E, R2); }, [RES, sel, stg]);
  const opts = { year: api.year, by: api.by, nStu };
  const html = useMemo(() => (A && A.all.n ? recordHTML(api, A, opts) : ""), [A, nStu]);
  const B = A ? BAND(A.all.avg) : null;
  return <div dir="rtl" style={{ display: "grid", gap: 10, fontFamily: "Tajawal,Cairo,system-ui" }}>
    <div style={{ borderRadius: 22, padding: "16px 18px", color: "#fff", background: `linear-gradient(125deg,#061a33,${NV} 50%,${NV2})`, borderBottom: `5px solid ${GD}`, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontSize: 38 }}>📘</span><div style={{ flex: 1, minWidth: 200 }}><b style={{ fontSize: 20, display: "block" }}>سجل واقع المدرسة في الاختبارات التدريبية</b><small style={{ fontWeight: 700, opacity: .9 }}>غلاف يعكس الواقع • واقع كل مرحلة • المهارات غير المتقنة • أضعف المهارات والطلاب والأسئلة • التوصيات</small></div>
      {A && <div style={{ textAlign: "center", background: "rgba(255,255,255,.08)", border: "1px solid rgba(201,162,39,.5)", borderRadius: 14, padding: "6px 14px" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#fde68a" }}>{P(A.all.avg)}</div><div style={{ fontSize: 11.5, fontWeight: 800 }}>{B.t}</div></div>}
      <button className="nq-b nq-ghost" onClick={onBack}>→ رجوع</button></div>
    {!RES ? <div className="nq-card" style={{ textAlign: "center" }}>⏳ جارٍ تحميل نتائج كل الاختبارات…</div> : <>
      <div className="nq-card" style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: NV }}>📝 الاختبارات المشمولة:</b><button className="nq-b nq-ghost" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => setSel(exams.filter(x => RES[x.id].length).map(x => x.id))}>الكل</button>
          {exams.filter(x => RES[x.id].length).map(x => { const on = sel.includes(x.id); return <button key={x.id} onClick={() => setSel(on ? sel.filter(y => y !== x.id) : [...sel, x.id])} style={{ fontFamily: "inherit", fontWeight: 800, fontSize: 12.5, borderRadius: 999, padding: "4px 11px", cursor: "pointer", border: `1.5px solid ${on ? NV : "#cbd5e1"}`, background: on ? NV : "#fff", color: on ? "#fff" : "#334155" }}>{on ? "✓ " : ""}{x.title} <small style={{ opacity: .75 }}>({ar(RES[x.id].length)})</small></button>; })}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: NV }}>🏫 المرحلة:</b>{[["", "كل المراحل"], ["1", "الأول"], ["2", "الثاني"], ["3", "الثالث"]].map(([k, l]) => <button key={k} className={"nq-b " + (stg === k ? "nq-blue" : "nq-ghost")} style={{ padding: "4px 12px", fontSize: 12.5 }} onClick={() => setStg(k)}>{l}</button>)}
          <span style={{ marginInlineStart: 10, fontWeight: 800, fontSize: 12.5, color: "#475569" }}>عدد الطلاب الأضعف في السجل:</span><select className="nq-inp" style={{ width: "auto", padding: "3px 8px" }} value={nStu} onChange={e => setNStu(+e.target.value)}>{[15, 30, 50, 100].map(n => <option key={n} value={n}>{ar(n)}</option>)}</select>
          <span style={{ flex: 1 }} /><button className="nq-b" disabled={!html} style={{ background: GD, color: "#fff" }} onClick={() => api.print(recordHTML(api, A, { ...opts, autoPrint: true }))}>🖨️ طباعة السجل / حفظ PDF</button></div>
      </div>
      {A && A.all.n ? <>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 8 }}>{[[ar(A.all.n), "طالباً", NV], [P(A.all.avg), "متوسط المدرسة", B.c], [ar(A.skills.filter(s => s.p < 80).length), "مهارة غير متقنة", "#b45309"], [ar(A.skills.filter(s => s.p < 50).length), "تحتاج إعادة تدريس", "#b91c1c"], [ar(A.students.filter(s => s.p < 60).length), "طالباً يحتاج دعماً", "#b91c1c"]].map(([v, t, c]) => <div key={t} className="nq-card" style={{ textAlign: "center", borderTop: `4px solid ${c}`, padding: 10 }}><div style={{ fontSize: 22, fontWeight: 900, color: c }}>{v}</div><div style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>{t}</div></div>)}</div>
        <iframe title="سجل" srcDoc={html} style={{ width: "100%", height: "78vh", border: "1px solid #cbd5e1", borderRadius: 16, background: "#e2e8f0" }} />
      </> : <div className="nq-card" style={{ textAlign: "center", color: "#64748b", fontWeight: 800 }}>لا توجد نتائج في الاختبارات أو المرحلة المختارة.</div>}
    </>}
  </div>;
}
