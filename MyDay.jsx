// ═══════════════════════════════════════════════════════════════════════════
//  ☀️ «يومي» — صفحة أولى ذكية تجمع ما يحتاجه المستخدم اليوم فقط
//  • المعلم: خط حصصه اليوم (الآن/القادمة/الاحتياط) + كل ما ينتظر منه في قائمة واحدة مرتبة بالأولوية
//  • القائد: نبض المدرسة الآن + ما يحتاج قراره
//  كل مصدر بيانات مستقل (لو تعذّر أحدها تظهر البقية)
// ═══════════════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";

const Ask = React.lazy(() => import("./Ask.jsx").then(m => ({ default: m.Ask })));
const NAVY = "#0f2847", GOLD = "#c9a227";
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const toMin = t => { const m = String(t || "").match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
const fmt = t => { const m = toMin(t); if (m == null) return ""; const h = Math.floor(m / 60), mm = m % 60; return ar(`${((h + 11) % 12) + 1}:${String(mm).padStart(2, "0")}`); };
const ORD = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
const dk0 = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const hijri = d => { try { return d.toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } };
const clean = n => String(n || "").replace(/\s*\(.*?\)\s*/g, "").replace(/\s+/g, " ").trim();
const same = (a, b) => { a = clean(a); b = clean(b); if (!a || !b) return false; if (a === b) return true; const A = a.split(" "), B = b.split(" "); return A.length > 1 && B.length > 1 && A[0] === B[0] && A[A.length - 1] === B[B.length - 1]; };
// العدد مع المعدود: ١ مفرد • ٣–١٠ جمع • ١١+ مفرد منصوب
const pl = (n, one, few, many) => `${ar(n)} ${n === 1 || n === 2 ? one : n <= 10 ? few : many}`;
const safe = async (f, d = null) => { try { return await f(); } catch { return d; } };
const greet = () => { const h = new Date().getHours(); return h < 12 ? "صباح الخير" : h < 17 ? "طاب يومك" : "مساء الخير"; };
const first = n => { const p = clean(n).replace(/^(أ\.|ا\.|الأستاذ|الاستاذ)\s*/, "").split(" "); return p[0] || ""; };

// ═════ جدول اليوم من الجدول المدرسي
async function loadSchedule(api, name) {
  const dk = dk0(); if (api.hdRemDay && api.hdRemDay(dk)) return { off: "rem" };
  const [tt, c, lg] = await Promise.all([api.maGet(api.TT_NODE), api.maGet(api.TT_CFG), api.maGet(`${api.TT_LOG}/${dk}`)]);
  const T = api.ttFresh(tt); const di = api.ttDayIdx(T, new Date()); if (di < 0) return { off: "day" };
  const times = api.ttTimesOn(dk, api.ttFixTimes(c && Array.isArray(c.times) ? c.times : api.TT_PDF.times));
  const P = Math.max(...Object.values(obj(T.C)).map(G => arr(arr(G)[di]).length), 0) || times.length || 7;
  const ti = name ? api.sttFindMe(T, name) : -1; const L = obj(lg);
  const slots = [];
  for (let p = 0; p < P; p++) { const t = times[p] || ["", ""]; let mine = null;
    if (ti >= 0) { for (const [ck, G] of Object.entries(obj(T.C))) { const x = arr(arr(G)[di])[p]; if (Array.isArray(x) && +x[1] === ti) { const lgv = L[`${di}_${p}_${ck}`]; mine = { ck, sub: api.ttClean((T.SA && T.SA[x[0]]) || T.S[x[0]] || ""), cov: lgv && lgv.st === "sub" && +lgv.sub !== ti }; break; } }
      for (const [k, v] of Object.entries(L)) { if (!v || v.st !== "sub" || v.pm || +v.sub !== ti) continue; const [d, pp, ck] = k.split("_"); if (+d === di && +pp === p) { const G = arr(obj(T.C)[ck])[di]; const x = arr(G)[p]; mine = { ck, sub: api.ttClean((T.SA && x && T.SA[x[0]]) || (x && T.S[x[0]]) || ""), sb: true, for: api.ttClean(T.T[v.ti] || "") }; } } }
    slots.push({ p, st: toMin(t[0]), en: toMin(t[1]), t, mine }); }
  return { T, di, ti, slots, dk };
}

// ═════ ما ينتظر المعلم
async function teacherActions(api, me) {
  const A = []; const name = me.name;
  const [cr, sr, tk, act] = await Promise.all([
    safe(() => api.crMine(me), []),
    safe(() => api.maGet(`${api.SIGREQ}/${api.sigTk(name)}`), {}),
    safe(() => api.maGet("school-tasks"), {}),
    safe(async () => { const m = await import("./ActTeach.jsx"); return m.myActStatus ? await m.myActStatus(api.actApi(), name) : null; }, null)]);
  const cU = arr(cr).filter(c => !(c.my && c.my.at)); if (cU.length) A.push({ lv: 3, ic: "📜", t: `${pl(cU.length, "تعميم ينتظر", "تعاميم تنتظر", "تعميماً تنتظر")} توقيعك بالاطلاع`, d: cU.slice(0, 2).map(c => c.title || c.t || "").filter(Boolean).join(" • "), go: "circ" });
  const S = Object.values(obj(sr)).filter(x => x && x.st === "pend" && x.title); if (S.length) A.push({ lv: 3, ic: "✍️", t: `${ar(S.length)} ${S.length === 1 ? "طلب توقيع" : "طلبات توقيع"}`, d: S.slice(0, 2).map(x => x.title).join(" • "), go: "sigreq" });
  const T = Object.values(obj(tk)).filter(t => t && t.id && same(t.to, name) && t.st !== "done" && t.st !== "sub"); const late = T.filter(t => t.due && new Date(t.due + "T23:59:00") < new Date());
  if (T.length) A.push({ lv: late.length ? 3 : 2, ic: "📌", t: `${pl(T.length, "مهمة مفتوحة", "مهام مفتوحة", "مهمة مفتوحة")}${late.length ? ` (${ar(late.length)} متأخرة)` : ""}`, d: T.slice(0, 2).map(t => t.title || t.t || "").filter(Boolean).join(" • "), go: "plantasks" });
  if (act) { if (act.unsigned) A.push({ lv: 2, ic: "🏅", t: "قرار تكليفك في النشاط ينتظر توقيعك بالعلم", d: "من «مهامي في النشاط الطلابي»", go: "actmy" });
    if (act.late) A.push({ lv: 3, ic: "📤", t: `${ar(act.late)} ${act.late === 1 ? "تقرير نشاط متأخر" : "تقارير نشاط متأخرة"}`, d: "ارفع التقرير والصور", go: "actmy" });
    else if (act.open) A.push({ lv: 1, ic: "📤", t: `${ar(act.open)} ${act.open === 1 ? "تقرير نشاط مطلوب" : "تقارير نشاط مطلوبة"} هذا الأسبوع`, d: "", go: "actmy" });
    if (act.progNeed) A.push({ lv: 1, ic: "📷", t: `${pl(act.progNeed, "برنامج", "برامج", "برنامجاً")} في الخطة بانتظار شواهدك`, d: "", go: "actmy" }); }
  return A;
}
// ═════ ما يحتاج قرار القائد
async function leaderActions(api, name) {
  const A = []; const t = api.maWorkDay();
  const [idx, meta, late, exc, notes, sr, act, sbx] = await Promise.all([
    safe(() => api.maGet(`${api.MA_IDX}/${t}`), {}), safe(() => api.maGet(api.MA_META), {}), safe(() => api.maGet(`${api.MA_LATE}/${t}`), {}),
    safe(() => api.maGet(api.PT_EXC), {}), safe(() => api.maGet(api.PT_NOTES), {}), safe(() => name ? api.maGet(`${api.SIGREQ}/${api.sigTk(name)}`) : {}, {}),
    safe(async () => { const m = await import("./ActTeach.jsx"); return m.actAlertsCount ? await m.actAlertsCount(api.actApi()) : null; }, null),
    safe(() => api.maGet(`${api.TT_LOG}/${dk0()}`), {})]);
  const cnt = meta && Array.isArray(meta.counts) ? meta.counts.reduce((a, b) => a + (+b || 0), 0) : 0; const done = +(idx && idx.classes) || 0;
  const K = { abs: +(idx && idx.absent) || 0, tot: +(idx && idx.total) || 0, cls: done, allCls: cnt, late: arr(late).length };
  if (cnt && done < cnt && new Date().getHours() >= 8) A.push({ lv: 3, ic: "📋", t: `${pl(cnt - done, "فصل", "فصول", "فصلاً")} لم ${cnt - done === 1 ? "يُرصد غيابه" : "يُرصد غيابها"} اليوم`, d: `رُصد ${ar(done)} من ${ar(cnt)}`, go: "morningattend" });
  const E = arr(exc).filter(x => x && (!x.status || x.status === "new")); if (E.length) A.push({ lv: 2, ic: "📨", t: `${pl(E.length, "عذر غياب جديد", "أعذار غياب جديدة", "عذراً جديداً")} من أولياء الأمور`, d: "قبول أو رفض", go: "studentexcuses" });
  const N = arr(notes).filter(x => x && !x.reply); if (N.length) A.push({ lv: 2, ic: "💬", t: `${ar(N.length)} ${N.length === 1 ? "ملاحظة ولي أمر" : "ملاحظات أولياء أمور"} بلا رد`, d: "", go: "studentexcuses" });
  const S = Object.values(obj(sr)).filter(x => x && x.st === "pend" && x.title); if (S.length) A.push({ lv: 3, ic: "✍️", t: `${ar(S.length)} ${S.length === 1 ? "طلب توقيع ينتظرك" : "طلبات توقيع تنتظرك"}`, d: S.slice(0, 2).map(x => x.title).join(" • "), go: "sigreq" });
  const sbN = Object.values(obj(sbx)).filter(v => v && v.st === "sub" && !v.pm).length; if (sbN) A.push({ lv: 1, ic: "🛡️", t: `${ar(sbN)} حصة احتياط مسندة اليوم`, d: "متابعة توقيع الاستلام", go: "sbsign" });
  if (act && act.red) A.push({ lv: 2, ic: "🏅", t: `${ar(act.red)} ${act.red === 1 ? "تنبيه عاجل" : "تنبيهات عاجلة"} في النشاط الطلابي`, d: act.top || "", go: "activities" });
  const [cpc, tvn] = await Promise.all([safe(() => api.maGet("school-forms/candc"), null), safe(async () => { const m = await import("./TVoice.jsx"); return m.tvNewCount(api.maGet); }, 0)]);
  if (cpc && +cpc.n > 0) A.push({ lv: 3, ic: "🛡️", t: `${pl(+cpc.n, "طالب بلغ", "طلاب بلغوا", "طالباً بلغوا")} ${ar(cpc.th || 10)} أيام غياب بدون عذر`, d: "بانتظار اعتماد الإدارة والإرشاد لنموذج حماية الطفل", go: "forms" });
  if (tvn) A.push({ lv: 2, ic: "📣", t: `${pl(tvn, "رسالة جديدة", "رسائل جديدة", "رسالة جديدة")} في منبر المعلم`, d: "ملاحظات واقتراحات ومطالب المعلمين", go: "tvoice" });
  if (K.late) A.push({ lv: 1, ic: "🌅", t: `${pl(K.late, "طالب متأخر", "طلاب متأخرون", "طالباً متأخراً")} صباح اليوم`, d: "", go: "morninglate" });
  return { A, K };
}

const CSS = `.md{direction:rtl;font-family:Tajawal,inherit;display:grid;gap:12px;margin-bottom:6px}
.md-hero{position:relative;overflow:hidden;border-radius:26px;padding:18px 18px 16px;color:#fff;background:radial-gradient(120% 140% at 100% 0%,#1e4b8f 0%,${NAVY} 55%,#081a33 100%);box-shadow:0 24px 50px -28px rgba(8,26,51,.95)}
.md-hero:before{content:"";position:absolute;inset:auto -60px -90px auto;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(201,162,39,.32),transparent 65%)}
.md-hero:after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,${GOLD},#ffe7a3,${GOLD})}
.md-g{font-size:13px;font-weight:800;opacity:.85}.md-n{font-size:25px;font-weight:900;line-height:1.3}.md-n b{color:#f5d77a}
.md-now{margin-top:12px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:10px 12px;position:relative;z-index:1}
.md-now .dot{width:12px;height:12px;border-radius:50%;background:#4ade80;box-shadow:0 0 0 0 rgba(74,222,128,.7);animation:mdp 1.8s infinite}@keyframes mdp{70%{box-shadow:0 0 0 10px rgba(74,222,128,0)}100%{box-shadow:0 0 0 0 rgba(74,222,128,0)}}
.md-tl{display:flex;gap:6px;overflow-x:auto;padding:12px 2px 4px;position:relative;z-index:1;scrollbar-width:none}.md-tl::-webkit-scrollbar{display:none}
.md-p{flex:1 0 88px;min-width:88px;border-radius:16px;padding:8px 8px 9px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.12);text-align:center;transition:.2s}
.md-p small{display:block;font-size:11px;font-weight:800;opacity:.75}.md-p b{display:block;font-size:13.5px;font-weight:900;margin-top:2px}.md-p i{display:block;font-style:normal;font-size:11.5px;font-weight:700;opacity:.85;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.md-p.free{opacity:.5}.md-p.past{opacity:.45}.md-p.now{background:linear-gradient(160deg,#f5d77a,${GOLD});color:${NAVY};border-color:#fff3c4;box-shadow:0 10px 24px -10px rgba(201,162,39,.9);transform:translateY(-3px)}
.md-p.sb{border-color:#a5b4fc;background:rgba(99,102,241,.22)}.md-p.now.sb{background:linear-gradient(160deg,#c7d2fe,#818cf8);color:#1e1b4b}
.md-k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px;position:relative;z-index:1}.md-k div{background:rgba(255,255,255,.08);border-radius:14px;padding:8px;text-align:center}.md-k b{display:block;font-size:21px;font-weight:900;color:#f5d77a}.md-k small{font-size:11.5px;font-weight:800;opacity:.85}
@media(max-width:560px){.md-k{grid-template-columns:repeat(2,1fr)}.md-n{font-size:21px}}
.md-card{background:#fff;border-radius:22px;border:1px solid #e2e8f0;box-shadow:0 10px 26px -20px rgba(15,40,71,.5);overflow:hidden}
.md-h{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #eef2f7}.md-h b{font-size:16px;color:${NAVY};flex:1}.md-h span{font-size:12px;font-weight:900;border-radius:999px;padding:3px 10px}
.md-a{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:12px;padding:11px 14px;border-bottom:1px solid #f1f5f9;transition:.15s}.md-a:hover{background:#f8fafc}.md-a:last-child{border-bottom:none}
.md-a .ic{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-size:21px}.md-a b{display:block;font-size:14.5px;color:#0f172a}.md-a small{display:block;font-size:12px;font-weight:700;color:#64748b;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62vw}
.md-a .go{margin-right:auto;font-weight:900;color:${NAVY};font-size:18px;opacity:.55}
.md-ok{padding:18px;text-align:center;font-weight:900;color:#15803d;display:grid;gap:4px}.md-ok small{color:#64748b;font-weight:700}
.md-sk{height:14px;border-radius:7px;background:linear-gradient(90deg,#eef2f7,#f8fafc,#eef2f7);background-size:200% 100%;animation:mdsk 1.2s infinite}@keyframes mdsk{to{background-position:-200% 0}}`;
const LV = { 3: ["#fee2e2", "#b91c1c", "عاجل"], 2: ["#ffedd5", "#c2410c", "اليوم"], 1: ["#e0f2fe", "#0369a1", "للعلم"] };

export function MyDay({ api, me, mode = "teacher", go, askApi }) {
  const [S, setS] = useState(null); const [A, setA] = useState(null); const [K, setK] = useState(null); const [, tick] = useState(0);
  const load = async () => {
    safe(() => loadSchedule(api, mode === "teacher" ? me.name : null), { off: "err" }).then(setS);
    if (mode === "teacher") teacherActions(api, me).then(setA).catch(() => setA([]));
    else leaderActions(api, me && me.name).then(r => { setA(r.A); setK(r.K); }).catch(() => setA([]));
  };
  useEffect(() => { load(); const t = setInterval(() => tick(x => x + 1), 30000); const r = setInterval(load, 5 * 60000); return () => { clearInterval(t); clearInterval(r); }; }, [me && me.name]);
  const now = new Date(); const nm = now.getHours() * 60 + now.getMinutes();
  const slots = arr(S && S.slots); const cur = slots.find(s => s.st != null && nm >= s.st && nm < s.en); const nxt = slots.find(s => s.st != null && s.st > nm && (mode !== "teacher" || s.mine));
  const myLeft = mode === "teacher" ? slots.filter(s => s.mine && s.en > nm).length : 0; const myTot = slots.filter(s => s.mine).length;
  const list = useMemo(() => arr(A).slice().sort((a, b) => b.lv - a.lv), [A]);
  const urgent = list.filter(x => x.lv === 3).length;
  let nowTxt = ""; if (S && S.off === "rem") nowTxt = "يوم دراسة عن بُعد — الحصص من منصة مدرستي"; else if (S && S.off) nowTxt = "لا يوجد دوام دراسي اليوم";
  else if (cur) nowTxt = `الآن: الحصة ${ORD[cur.p]} (${fmt(cur.t[0])} – ${fmt(cur.t[1])})${mode === "teacher" ? cur.mine ? ` • ${cur.mine.sb ? "🛡️ احتياط " : ""}${api.cls(cur.mine.ck)}${cur.mine.sub ? " — " + cur.mine.sub : ""}` : " • وقت فراغ" : ""} — تبقّى ${ar(cur.en - nm)} د`;
  else if (nxt) nowTxt = `${mode === "teacher" ? "حصتك القادمة" : "الحصة القادمة"}: ${ORD[nxt.p]} بعد ${ar(nxt.st - nm)} دقيقة${mode === "teacher" && nxt.mine ? ` • ${api.cls(nxt.mine.ck)}` : ""}`;
  else if (slots.length && slots.every(s => s.en != null && s.en <= nm)) nowTxt = "انتهى اليوم الدراسي — شكراً لعطائك 🌙";
  return <div className="md"><style>{CSS}</style>
    <div className="md-hero">
      <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}><div style={{ flex: 1, minWidth: 220 }}><div className="md-g">☀️ يومي • {hijri(now)}</div>
        <div className="md-n">{greet()}{me && me.name ? <>، <b>{mode === "teacher" ? "أ. " : ""}{first(me.name)}</b></> : ""}</div></div>
        {A && <div style={{ textAlign: "center", background: urgent ? "rgba(239,68,68,.2)" : "rgba(74,222,128,.16)", border: `1.5px solid ${urgent ? "rgba(248,113,113,.6)" : "rgba(74,222,128,.5)"}`, borderRadius: 18, padding: "8px 14px" }}><b style={{ display: "block", fontSize: 24, color: urgent ? "#fecaca" : "#bbf7d0" }}>{ar(list.length)}</b><small style={{ fontWeight: 800, fontSize: 11.5 }}>{list.length ? "بانتظارك" : "كل شيء منجز"}</small></div>}</div>
      {mode === "teacher" && myTot > 0 && <div style={{ position: "relative", zIndex: 1, fontSize: 13, fontWeight: 800, opacity: .9, marginTop: 6 }}>📚 لديك اليوم {ar(myTot)} {myTot === 1 ? "حصة" : "حصص"}{myLeft ? ` • تبقّى ${ar(myLeft)}` : " • أنهيتها كلها ✓"}</div>}
      {nowTxt && <div className="md-now"><span className="dot" style={cur ? {} : { background: GOLD, animation: "none" }} /><b style={{ fontSize: 14, flex: 1 }}>{nowTxt}</b></div>}
      {mode === "teacher" && slots.length > 0 && <div className="md-tl">{slots.map(s => { const isNow = cur && cur.p === s.p; const past = s.en != null && s.en <= nm; const c = ["md-p", isNow ? "now" : "", past && !isNow ? "past" : "", !s.mine ? "free" : "", s.mine && s.mine.sb ? "sb" : ""].join(" ");
        return <div key={s.p} className={c}><small>{ORD[s.p]} • {fmt(s.t[0])}</small><b>{s.mine ? (s.mine.sb ? "🛡️ " : "") + api.cls(s.mine.ck) : "—"}</b><i>{s.mine ? (s.mine.sb ? "احتياط" : s.mine.cov ? "مُغطّاة" : s.mine.sub) : "فراغ"}</i></div>; })}</div>}
      {mode !== "teacher" && K && <div className="md-k"><div><b>{K.tot ? ar(Math.round((K.tot - K.abs) / K.tot * 100)) + "٪" : "—"}</b><small>حضور الطلاب</small></div><div><b>{ar(K.abs)}</b><small>غائب اليوم</small></div><div><b>{ar(K.cls)}/{ar(K.allCls || "—")}</b><small>فصول مرصودة</small></div><div><b>{ar(K.late)}</b><small>متأخر صباحاً</small></div></div>}
      {askApi && <div style={{ position: "relative", zIndex: 2, marginTop: 14 }}><React.Suspense fallback={null}><Ask api={askApi} me={me} go={go} /></React.Suspense></div>}
    </div>
    <div className="md-card"><div className="md-h"><span style={{ fontSize: 20, padding: 0 }}>🎯</span><b>{mode === "teacher" ? "مطلوب منك اليوم" : "يحتاج قرارك اليوم"}</b>{urgent > 0 && <span style={{ background: "#fee2e2", color: "#b91c1c" }}>🔴 {ar(urgent)} عاجل</span>}</div>
      {A == null ? <div style={{ padding: 14, display: "grid", gap: 10 }}><div className="md-sk" style={{ width: "70%" }} /><div className="md-sk" style={{ width: "50%" }} /></div>
        : !list.length ? <div className="md-ok"><span style={{ fontSize: 30 }}>🌟</span>لا شيء ينتظرك الآن<small>أحسنت — كل المطلوب منجز</small></div>
          : list.map((x, i) => { const [bg, c, lb] = LV[x.lv]; return <button key={i} className="md-a" onClick={() => go && go(x.go)}><span className="ic" style={{ background: bg }}>{x.ic}</span><span style={{ minWidth: 0 }}><b>{x.t}</b>{x.d && <small>{x.d}</small>}</span><span style={{ marginRight: "auto", display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 11, fontWeight: 900, color: c, background: bg, borderRadius: 999, padding: "2px 9px" }}>{lb}</span><span className="go" style={{ marginRight: 0 }}>‹</span></span></button>; })}
    </div>
  </div>;
}
