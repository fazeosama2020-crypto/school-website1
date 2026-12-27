// 📲 متابعة رصد الحضور في «مدرستي» — تنبيه الإدارة بعد نهاية كل حصة + التقرير اليومي بعد آخر حصة
// يُستدعى من api/cron.js كل ٥ دقائق. البيانات من إضافة «راصد مدرستي»: school/school-rasd-mdr/{يوم} = {at, P:[{p,tm,l}], rows:[{ck, c:{p:{st,t,s}}}]}
// الإعدادات: school-rasd-cfg = {grace, apush (تنبيه الإدارة، افتراضي نعم), tpush (تذكير المعلم الذي لم يرصد، افتراضي نعم)}
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const ORD = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
const cls = ck => { const [g, c] = String(ck || "").split("-"); return g && c ? `${["", "أول", "ثاني", "ثالث"][+g] || g} م/${ar(c)}` : String(ck || ""); };
const arr = v => Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : [];
const startOf = tm => { const m = String(tm || "").match(/(\d{1,2}):(\d{2})\s*[–-]/); if (!m) return null; let h = +m[1]; if (h < 6) h += 12; return h * 60 + +m[2]; };
const endOf = (tm, fb) => { const m = String(tm || "").match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/); if (!m) return fb; let h = +m[3]; if (h < 6) h += 12; return h * 60 + +m[4]; };
const hm = m => { const h = Math.floor(m / 60), x = m % 60; return ar(`${((h + 11) % 12) + 1}:${String(x).padStart(2, "0")}`); };
// ── قراءة تقرير مدرستي مباشرة من آخر ما أرسلته الإضافة (لا ننتظر فتح لوحة الموقع) — منقول من MdrRasd.jsx
const nn = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const enD = s => String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const ORDN = { "الاولى": 1, "الثانيه": 2, "الثالثه": 3, "الرابعه": 4, "الخامسه": 5, "السادسه": 6, "السابعه": 7, "الثامنه": 8 };
const perOf = v => { const t = nn(enD(v)); const m = t.match(/(?:^|حصه|الحصه|ح)\s*(\d)(?!\d)/) || t.match(/^(\d)$/); if (m) return +m[1] - 1; for (const k in ORDN) if (t.includes(nn(k))) return ORDN[k] - 1; return null; };
const GR = { "الاول": 1, "الثاني": 2, "الثالث": 3, "اول": 1, "ثاني": 2, "ثالث": 3 };
const ckOf = v => { const t = nn(enD(v)); let m = t.match(/(\d)\s*[\/\-–]\s*(\d{1,2})/); if (m) return `${m[1]}-${+m[2]}`; for (const k in GR) if (t.includes(nn(k)) && /متوسط/.test(t)) { const n = t.replace(/.*متوسط\S*/, "").match(/(\d{1,2})/) || t.match(/(\d{1,2})\s*$/); if (n) return `${GR[k]}-${+n[1]}`; } return null; };
const SUBJ = ["التربية البدنية والدفاع عن النفس", "القرآن الكريم والدراسات الإسلامية", "المهارات الحياتية والأسرية", "الدراسات الاجتماعية", "اللغة الإنجليزية", "اللغة العربية", "المهارات الرقمية", "التفكير الناقد", "التربية الفنية", "الرياضيات", "العلوم", "نشاط"];
const ACT = /لم\s*يتم\s*الرصد|تم\s*الرصد|عرض\s*الحضور|رصد\s*الحضور|رسائل\s*تع\S*\s*إرسالها\s*\(?[\d٠-٩]*\)?|[✓✗…●]/g;
const stCell = t => /لم\s*يتم|لم\s*ير?صد|غير\s*مرصود|✗/.test(t) ? 0 : /تم\s*الرصد|مرصود|✓|عرض\s*الحضور|تعذ/.test(t) ? 1 : /رصد\s*الحضور/.test(t) ? 0 : null;
function cellOf(v) { const t = String(v || "").trim(); if (!t) return null; const st = stCell(t);
  let parts = t.split("|").map(x => x.replace(ACT, " ").replace(/\s+/g, " ").trim()).filter(Boolean); let tn = "", sub = "";
  if (parts.length >= 2) { tn = parts[0]; sub = parts.slice(1).join(" "); } else { const s = parts[0] || ""; const k = SUBJ.find(x => nn(s).endsWith(nn(x))); if (k) { sub = k; tn = s.slice(0, s.length - k.length).trim(); } else tn = s; }
  if (st == null && !tn) return null; return { st, t: tn, s: sub }; }
const hdrP = x => perOf(String(x || "").split("|")[0].replace(/\d{1,2}:\d{2}.*/, ""));
const hdrTm = x => { const m = enD(x).match(/(\d{1,2}:\d{2})\s*([صم])?\s*-\s*(\d{1,2}:\d{2})\s*([صم])?/); return m ? `${m[1]} – ${m[3]}` : ""; };
function mxOf(rows) { for (let h = 0; h < Math.min(3, rows.length - 1); h++) { const H = rows[h] || []; if (H.some(x => /اسم الطالب|^\s*الطالب\s*$/.test(String(x || "")))) return null; const pc = H.map((x, c) => ({ c, p: String(x || "").length < 70 ? hdrP(x) : null })).filter(x => x.p != null); if (pc.length < 2) continue; pc.sort((a, b) => a.p - b.p).forEach((x, i) => { x.l = String(H[x.c] || "").split("|")[0].replace(/\d{1,2}:\d{2}.*/, "").replace(/^\s*الحص[ةه]\s*/, "").trim(); x.p = i; });
    const body = rows.slice(h + 1); const n = Math.max(...body.map(r => r.length)); let cc = -1, best = 0; for (let c = 0; c < n; c++) { if (pc.some(x => x.c === c)) continue; const k = body.filter(r => ckOf(r[c])).length; if (k > best) { best = k; cc = c; } }
    if (cc >= 0 && best >= 1) return { h, cc, pc }; } return null; }
function mdrOf(rows, mx, at) { const P = mx.pc.map(({ c, p, l }) => ({ p, c, l, tm: hdrTm(rows[mx.h][c]) })).sort((a, b) => a.p - b.p); const out = [];
  rows.slice(mx.h + 1).forEach(r => { const ck = ckOf(r[mx.cc]); if (!ck) return; const c = {}; P.forEach(({ c: ci, p }) => { const x = cellOf(r[ci]); if (x) c[p] = x; }); out.push({ ck, c }); });
  return { at, P: P.map(({ p, tm, l }) => ({ p, tm, l: l || "" })), rows: out }; }
// أحدث لقطة: إمّا المحفوظة أو آخر تقرير مصفوفة وصل من الإضافة إن كان أحدث منها (at = وقت التقاط الصفحة في مدرستي)
function latest(M, imp) { let best = M && arr(M.rows).length ? M : null;
  Object.values(imp || {}).forEach(x => { if (!x || !x.at || (best && x.at <= (best.at || 0))) return; const rows = arr(x.tables).flatMap(t => arr(t && t.rows).map(r => arr(r))); if (rows.length < 2) return; const mx = mxOf(rows); if (!mx) return; const m = mdrOf(rows, mx, x.at); if (m.rows.length) best = m; });
  return best; }
async function rasdTick({ day, nowM, once, sendTo, fbGet, times }) {
  const [M0, cfg0, imp, cn] = await Promise.all([fbGet(`school-rasd-mdr/${day}`), fbGet("school-rasd-cfg"), fbGet(`school-rasd-imp/${day}`), fbGet(`school-rasd-cnt/${day}`)]);
  const C = { apush: true, tpush: true, ...(cfg0 || {}) }; const out = []; const M = latest(M0, imp);
  const TM = (arr(times).length ? arr(times) : []).map(x => { const m = String((x || [])[1] || "").match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; });
  if (!M || !arr(M.rows).length) { if (nowM >= 9 * 60 + 15 && nowM < 9 * 60 + 25 && C.apush) await once("rasd-nodata", () => sendTo({ roles: ["a"] }, { title: "📲 لم تصل بيانات «مدرستي» اليوم", body: "افتح تقرير متابعة رصد الحضور في منصة مدرستي على الحاسوب (والإضافة مثبتة) لتصل حالة الرصد إلى موقع المدرسة.", url: "/#rasd", tag: "rasd-nodata" })); return out; }
  const P = arr(M.P).map((x, i) => ({ p: x.p ?? i, l: x.l || ORD[x.p ?? i] || "", s: startOf(x.tm), e: endOf(x.tm, TM[x.p ?? i]) })).filter(x => x.e != null).sort((a, b) => a.p - b.p);
  const cells = []; arr(M.rows).forEach(r => Object.entries(r.c || {}).forEach(([p, x]) => { if (x) cells.push({ ck: r.ck, p: +p, st: x.st, t: x.t || "", s: x.s || "" }); }));
  const upd = M.at ? Math.round((M.at + 3 * 3600e3) % 864e5 / 6e4) : -1; // وقت التقاط آخر صفحة من مدرستي بتوقيت الرياض (دقائق)
  // ⚠️ لا نقول «لم يرصد» إلا من صفحة التُقطت بعد موعد الفحص؛ البيانات القديمة تُظهر الحصة غير مرصودة وهي مرصودة
  const stale = async (when) => { if (C.apush) await once("rasd-stale", () => sendTo({ roles: ["a"] }, { title: "📲 لم تُرسل تنبيهات رصد الحضور", body: `آخر بيانات وصلت من «مدرستي» ${upd >= 0 ? `الساعة ${hm(upd)}` : "غير معروفة الوقت"} — أقدم من ${when}، فلم يُرسل للمعلمين «لم يتم الرصد» حتى لا تصلهم تنبيهات خاطئة. اترك تقرير متابعة الرصد مفتوحاً في مدرستي على الحاسوب مع الإضافة لتصل الحالة أولاً بأول.`, url: "/#rasd", tag: "rasd-stale" })); };
  // ⏱️ بعد ربع ساعة من بداية الحصة: من رصد ومن لم يرصد + تذكير المعلم
  for (const x of P) { if (x.s == null || !(nowM >= x.s + 17 && nowM < x.s + 35)) continue; const fresh = upd >= x.s + 15; if (!fresh) { if (nowM >= x.s + 30) await stale(`ربع ساعة من بداية الحصة ${x.l}`); continue; }
    const L = cells.filter(c => c.p === x.p && c.st != null); const no = L.filter(c => c.st === 0); if (!L.length) continue;
    if (C.apush) await once(`rasd-m${x.p}`, () => sendTo({ roles: ["a"] }, { title: `⏱️ الحصة ${x.l} بعد ربع ساعة: رصد ${ar(L.length - no.length)}/${ar(L.length)}`, body: no.length ? `لم يرصد بعد: ${no.slice(0, 8).map(c => `${c.t || "؟"} (${cls(c.ck)})`).join("، ")}${no.length > 8 ? "…" : ""}` : "رصد جميع المعلمين حضور هذه الحصة ✅", url: "/#rasd", tag: "rasd-m" + x.p }));
    if (C.tpush) for (const c of no) if (c.t) await once(`rasd-t${x.p}-${c.ck}`, () => sendTo({ names: [c.t] }, { title: "📲 لم يتم رصد الحضور في مدرستي", body: `الحصة ${x.l} — ${cls(c.ck)}${c.s ? ` (${c.s})` : ""}: مضت ربع ساعة من الحصة، نأمل رصد حضور الطلاب وغيابهم في منصة مدرستي الآن.`, url: "/#teacher:rasd", tag: `rasd-t${x.p}` }));
    out.push(`m${x.p}`); }
  for (const x of P) { if (!(nowM >= x.e + 8 && nowM < x.e + 55)) continue; const fresh = upd >= x.e + 2; if (!fresh) { if (nowM >= x.e + 40) await stale(`نهاية الحصة ${x.l}`); continue; } // لا تنبيه إلا بعد تحديث يلي نهاية الحصة
    const L = cells.filter(c => c.p === x.p && c.st != null); const no = L.filter(c => c.st === 0); const done = cells.filter(c => c.p <= x.p && c.st != null); const dOk = done.filter(c => c.st === 1).length;
    if (C.apush) await once(`rasd-p${x.p}`, () => sendTo({ roles: ["a"] }, { title: `📲 رصد الحصة ${x.l}: ${ar(L.length - no.length)}/${ar(L.length)}${no.length ? ` — لم يرصد ${ar(no.length)}` : " ✅"}`, body: `${no.length ? `لم يرصد: ${no.slice(0, 6).map(c => `${c.t || "؟"} (${cls(c.ck)})`).join("، ")}${no.length > 6 ? "…" : ""}. ` : "اكتمل رصد الحصة. "}الإجمالي حتى الآن ${ar(dOk)}/${ar(done.length)} (${ar(done.length ? Math.round(dOk / done.length * 100) : 0)}٪)${cn && cn.byP && cn.byP[x.p] != null ? ` • غائبون في الحصة: ${ar(cn.byP[x.p])}` : ""}`, url: "/#rasd", tag: "rasd-p" + x.p }));
    if (C.tpush) for (const c of no) if (c.t) await once(`rasd-t${x.p}-${c.ck}`, () => sendTo({ names: [c.t] }, { title: "📲 لم يتم رصد الحضور في مدرستي", body: `الحصة ${x.l} — ${cls(c.ck)}${c.s ? ` (${c.s})` : ""}: نأمل رصد حضور الطلاب وغيابهم في منصة مدرستي الآن.`, url: "/#teacher:rasd", tag: `rasd-t${x.p}` }));
    out.push(`p${x.p}`); }
  const last = P.length ? P[P.length - 1].e : null;
  if (last != null && nowM >= last + 12 && nowM < last + 90 && C.apush && (upd >= last || nowM >= last + 60)) { const fresh = upd >= last;
    const ok = cells.filter(c => c.st === 1).length, n = cells.filter(c => c.st != null).length; const miss = {}; cells.filter(c => c.st === 0).forEach(c => { miss[c.t || "؟"] = (miss[c.t || "؟"] || 0) + 1; });
    let kp = null; Object.values(imp || {}).sort((a, b) => (b && b.at || 0) - (a && a.at || 0)).some(v => { const k = arr(v && v.kpi).find(q => /الغائبون|غياب/.test(q.l || "")); if (k) { kp = k; return true; } return false; });
    const mt = fresh ? Object.entries(miss).sort((a, b) => b[1] - a[1]) : [];
    await once("rasd-day", () => sendTo({ roles: ["a"] }, { title: `📊 التقرير اليومي لرصد الحضور: ${ar(n ? Math.round(ok / n * 100) : 0)}٪`, body: `${fresh ? "" : `⚠️ آخر بيانات من مدرستي الساعة ${hm(upd)} قبل نهاية اليوم، فالأرقام غير نهائية • `}رُصدت ${ar(ok)} حصة من ${ar(n)}${!fresh ? "" : mt.length ? ` • لم يكتمل رصد ${ar(mt.length)} معلماً: ${mt.slice(0, 5).map(([t, k]) => `${t} (${ar(k)})`).join("، ")}${mt.length > 5 ? "…" : ""}` : " • اكتمل رصد جميع المعلمين ✅"}${cn && cn.at ? ` • غياب الطلاب: يوم كامل ${ar(cn.full)}، جزئي ${ar(cn.part)}، متأخر ${ar(cn.late)}` : kp ? ` • ${kp.l}: ${ar(kp.v)}${kp.of ? ` من ${ar(kp.of)}` : ""}` : ""}`, url: "/#rasd", tag: "rasd-day" }));
    out.push("day"); }
  return out;
}
module.exports = { rasdTick };
