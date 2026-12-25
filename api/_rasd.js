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
async function rasdTick({ day, nowM, once, sendTo, fbGet, times }) {
  const [M, cfg0, imp, cn] = await Promise.all([fbGet(`school-rasd-mdr/${day}`), fbGet("school-rasd-cfg"), fbGet(`school-rasd-imp/${day}`), fbGet(`school-rasd-cnt/${day}`)]);
  const C = { apush: true, tpush: true, ...(cfg0 || {}) }; const out = [];
  const TM = (arr(times).length ? arr(times) : []).map(x => { const m = String((x || [])[1] || "").match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; });
  if (!M || !arr(M.rows).length) { if (nowM >= 9 * 60 + 15 && nowM < 9 * 60 + 25 && C.apush) await once("rasd-nodata", () => sendTo({ roles: ["a"] }, { title: "📲 لم تصل بيانات «مدرستي» اليوم", body: "افتح تقرير متابعة رصد الحضور في منصة مدرستي على الحاسوب (والإضافة مثبتة) لتصل حالة الرصد إلى موقع المدرسة.", url: "/#rasd", tag: "rasd-nodata" })); return out; }
  const P = arr(M.P).map((x, i) => ({ p: x.p ?? i, l: x.l || ORD[x.p ?? i] || "", s: startOf(x.tm), e: endOf(x.tm, TM[x.p ?? i]) })).filter(x => x.e != null).sort((a, b) => a.p - b.p);
  const cells = []; arr(M.rows).forEach(r => Object.entries(r.c || {}).forEach(([p, x]) => { if (x) cells.push({ ck: r.ck, p: +p, st: x.st, t: x.t || "", s: x.s || "" }); }));
  const upd = Math.round(((M.at || 0) + 3 * 3600e3) % 864e5 / 6e4); // وقت آخر تحديث بتوقيت الرياض (دقائق)
  // ⏱️ بعد ربع ساعة من بداية الحصة: من رصد ومن لم يرصد + تذكير المعلم
  for (const x of P) { if (x.s == null || !(nowM >= x.s + 17 && nowM < x.s + 35)) continue; const fresh = upd >= x.s + 15; if (!fresh && nowM < x.s + 25) continue;
    const L = cells.filter(c => c.p === x.p && c.st != null); const no = L.filter(c => c.st === 0); if (!L.length) continue;
    if (C.apush) await once(`rasd-m${x.p}`, () => sendTo({ roles: ["a"] }, { title: `⏱️ الحصة ${x.l} بعد ربع ساعة: رصد ${ar(L.length - no.length)}/${ar(L.length)}`, body: no.length ? `لم يرصد بعد: ${no.slice(0, 8).map(c => `${c.t || "؟"} (${cls(c.ck)})`).join("، ")}${no.length > 8 ? "…" : ""}` : "رصد جميع المعلمين حضور هذه الحصة ✅", url: "/#rasd", tag: "rasd-m" + x.p }));
    if (C.tpush) for (const c of no) if (c.t) await once(`rasd-t${x.p}-${c.ck}`, () => sendTo({ names: [c.t] }, { title: "📲 لم يتم رصد الحضور في مدرستي", body: `الحصة ${x.l} — ${cls(c.ck)}${c.s ? ` (${c.s})` : ""}: مضت ربع ساعة من الحصة، نأمل رصد حضور الطلاب وغيابهم في منصة مدرستي الآن.`, url: "/#teacher:rasd", tag: `rasd-t${x.p}` }));
    out.push(`m${x.p}`); }
  for (const x of P) { if (!(nowM >= x.e + 8 && nowM < x.e + 55)) continue; const fresh = upd >= x.e + 2; if (!fresh && nowM < x.e + 35) continue; // ننتظر تحديثاً بعد نهاية الحصة
    const L = cells.filter(c => c.p === x.p && c.st != null); const no = L.filter(c => c.st === 0); const done = cells.filter(c => c.p <= x.p && c.st != null); const dOk = done.filter(c => c.st === 1).length;
    if (C.apush) await once(`rasd-p${x.p}`, () => sendTo({ roles: ["a"] }, { title: `📲 رصد الحصة ${x.l}: ${ar(L.length - no.length)}/${ar(L.length)}${no.length ? ` — لم يرصد ${ar(no.length)}` : " ✅"}`, body: `${no.length ? `لم يرصد: ${no.slice(0, 6).map(c => `${c.t || "؟"} (${cls(c.ck)})`).join("، ")}${no.length > 6 ? "…" : ""}. ` : "اكتمل رصد الحصة. "}الإجمالي حتى الآن ${ar(dOk)}/${ar(done.length)} (${ar(done.length ? Math.round(dOk / done.length * 100) : 0)}٪)${cn && cn.byP && cn.byP[x.p] != null ? ` • غائبون في الحصة: ${ar(cn.byP[x.p])}` : ""}${fresh ? "" : ` • آخر تحديث من مدرستي ${hm(upd)}`}`, url: "/#rasd", tag: "rasd-p" + x.p }));
    if (C.tpush) for (const c of no) if (c.t) await once(`rasd-t${x.p}-${c.ck}`, () => sendTo({ names: [c.t] }, { title: "📲 لم يتم رصد الحضور في مدرستي", body: `الحصة ${x.l} — ${cls(c.ck)}${c.s ? ` (${c.s})` : ""}: نأمل رصد حضور الطلاب وغيابهم في منصة مدرستي الآن.`, url: "/#teacher:rasd", tag: `rasd-t${x.p}` }));
    out.push(`p${x.p}`); }
  const last = P.length ? P[P.length - 1].e : null;
  if (last != null && nowM >= last + 12 && nowM < last + 90 && C.apush) {
    const ok = cells.filter(c => c.st === 1).length, n = cells.filter(c => c.st != null).length; const miss = {}; cells.filter(c => c.st === 0).forEach(c => { miss[c.t || "؟"] = (miss[c.t || "؟"] || 0) + 1; });
    let kp = null; Object.values(imp || {}).sort((a, b) => (b && b.at || 0) - (a && a.at || 0)).some(v => { const k = arr(v && v.kpi).find(q => /الغائبون|غياب/.test(q.l || "")); if (k) { kp = k; return true; } return false; });
    const mt = Object.entries(miss).sort((a, b) => b[1] - a[1]);
    await once("rasd-day", () => sendTo({ roles: ["a"] }, { title: `📊 التقرير اليومي لرصد الحضور: ${ar(n ? Math.round(ok / n * 100) : 0)}٪`, body: `رُصدت ${ar(ok)} حصة من ${ar(n)}${mt.length ? ` • لم يكتمل رصد ${ar(mt.length)} معلماً: ${mt.slice(0, 5).map(([t, k]) => `${t} (${ar(k)})`).join("، ")}${mt.length > 5 ? "…" : ""}` : " • اكتمل رصد جميع المعلمين ✅"}${cn && cn.at ? ` • غياب الطلاب: يوم كامل ${ar(cn.full)}، جزئي ${ar(cn.part)}، متأخر ${ar(cn.late)}` : kp ? ` • ${kp.l}: ${ar(kp.v)}${kp.of ? ` من ${ar(kp.of)}` : ""}` : ""}`, url: "/#rasd", tag: "rasd-day" }));
    out.push("day"); }
  return out;
}
module.exports = { rasdTick };
