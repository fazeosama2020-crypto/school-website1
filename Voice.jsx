// ══════════════════════════════════════════════════════════════════════════════
// 🗣️ «صوتك مسموع» — آراء ومقترحات أولياء الأمور والطلاب وتقييمهم لجودة عمل المدرسة
//   • صفحة عامة برابط يُرسل للقروبات:  /#voice   (بلا تسجيل دخول، ويمكن الإرسال دون اسم)
//   • تبويب في بوابة ولي الأمر/الطالب: يُعبّأ الاسم والفصل تلقائياً + «مشاركاتي» مع ردّ المدرسة
//   • صفحة الإدارة: مؤشرات + توزيع التقييم + معالجة كل مشاركة والرد عليها + طباعة تقرير + أدوات المشاركة
// قاعدة البيانات:  school-voice/{id} = { t, ax, txt, role, nm, ph, anon, sid, ck, stu, rt, rx:{axis:1..5}, at, src, st, rep, repAt, repBy }
// ══════════════════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";

const NODE = "school-voice";
const NAVY = "#0b2545", GOLD = "#c9a227";
export const VOICE_HASH = "voice";
const TYPES = [["req", "متطلب", "📋", "#0e7490"], ["cmp", "شكوى", "⚠️", "#b91c1c"], ["sug", "اقتراح", "💡", "#a16207"], ["thx", "شكر وتقدير", "🌟", "#15803d"]];
const AXES = [["learn", "التعليم والتعلّم", "📚"], ["comm", "التواصل مع الأسرة", "📞"], ["safe", "الأمن والسلامة", "🛡️"], ["env", "النظافة والبيئة المدرسية", "🌿"], ["beh", "الانضباط والسلوك", "⚖️"], ["act", "الأنشطة والبرامج", "🏆"], ["svc", "الخدمات (المقصف/النقل)", "🚌"], ["oth", "أخرى", "✳️"]];
const RATE_AX = [["learn", "مستوى التعليم والتعلّم"], ["comm", "التواصل مع الأسرة"], ["safe", "الأمن والسلامة"], ["env", "النظافة والبيئة"], ["beh", "الانضباط والسلوك"]];
const RL = ["", "ضعيف", "مقبول", "جيد", "جيد جداً", "ممتاز"];
const ST = { new: ["جديدة", "#b91c1c", "#fee2e2"], wip: ["قيد المعالجة", "#a16207", "#fef3c7"], done: ["تمت المعالجة", "#15803d", "#dcfce7"] };
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const vid = () => "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const hij = ms => { try { return new Date(ms).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } };
const tyOf = k => TYPES.find(x => x[0] === k) || TYPES[2]; const axOf = k => AXES.find(x => x[0] === k) || AXES[7];
export const voiceLink = () => `${window.location.origin}/#${VOICE_HASH}`;

const CSS = `.vc{direction:rtl;font-family:Tajawal,system-ui,sans-serif;color:#0f172a;display:grid;gap:12px}.vc *{box-sizing:border-box}
.vc-hero{position:relative;overflow:hidden;border-radius:24px;color:#fff;padding:18px;background:radial-gradient(circle at 0% 0%,rgba(201,162,39,.45),transparent 42%),radial-gradient(circle at 100% 100%,rgba(14,116,144,.55),transparent 45%),linear-gradient(135deg,#0b2545,#13315c 55%,#1e3a8a);border-bottom:4px solid #c9a227;display:grid;grid-template-columns:1fr auto;gap:14px;align-items:center}
.vc-hero h1{margin:0;font-size:26px;font-weight:900;letter-spacing:.2px}.vc-hero h1 span{color:#f5d77a}.vc-hero p{margin:6px 0 0;font-size:14px;font-weight:700;line-height:1.95;opacity:.95}
.vc-hero .tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.vc-hero .tags span{background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:3px 11px;font-size:12px;font-weight:800}
@media(max-width:640px){.vc-hero{grid-template-columns:1fr}.vc-hero svg{max-width:220px;margin:0 auto}}
.vc-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:14px;box-shadow:0 2px 12px rgba(15,23,42,.05)}
.vc-h{display:flex;align-items:center;gap:8px;font-weight:900;color:#0b2545;font-size:15.5px;margin-bottom:8px}.vc-h i{font-style:normal;width:26px;height:26px;border-radius:9px;background:#0b2545;color:#f5d77a;display:grid;place-items:center;font-size:13px}
.vc-ty{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}@media(max-width:560px){.vc-ty{grid-template-columns:repeat(2,1fr)}}
.vc-ty button{font:inherit;border:2px solid #e2e8f0;background:#fff;border-radius:16px;padding:10px 6px;cursor:pointer;font-weight:900;font-size:14px;color:#334155;display:grid;gap:2px;place-items:center;transition:.15s}.vc-ty button b{font-size:24px}.vc-ty button.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 9%,#fff);color:var(--c);box-shadow:0 6px 16px -10px var(--c)}
.vc-ax{display:flex;gap:6px;flex-wrap:wrap}.vc-ax button{font:inherit;font-weight:800;font-size:13px;border-radius:999px;padding:6px 12px;border:1.5px solid #cbd5e1;background:#fff;color:#0b2545;cursor:pointer}.vc-ax button.on{background:#0b2545;color:#fff;border-color:#c9a227}
.vc-inp{font:inherit;width:100%;border:1.5px solid #cbd5e1;border-radius:13px;padding:10px 12px;background:#f8fafc;font-weight:700;font-size:14.5px;outline:none}.vc-inp:focus{border-color:#c9a227;background:#fff;box-shadow:0 0 0 3px rgba(201,162,39,.18)}
.vc-btn{font:inherit;font-weight:900;border-radius:13px;border:1px solid #cbd5e1;background:#fff;color:#0b2545;padding:9px 15px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;justify-content:center}.vc-btn.p{background:linear-gradient(135deg,#0b2545,#1e3a8a);color:#fff;border-color:#0b2545;box-shadow:0 4px 0 #c9a227}.vc-btn.g{background:#c9a227;border-color:#c9a227;color:#0b2545}.vc-btn.w{background:#16a34a;border-color:#16a34a;color:#fff}.vc-btn.s{padding:5px 11px;font-size:12.5px}.vc-btn:disabled{opacity:.5;cursor:not-allowed}
.vc-stars{display:flex;gap:4px;direction:rtl;justify-content:flex-end}.vc-stars button{border:none;background:none;cursor:pointer;font-size:34px;line-height:1;padding:0 2px;filter:grayscale(1);opacity:.35;transition:.12s}.vc-stars button.on{filter:none;opacity:1;transform:scale(1.06)}.vc-stars.sm button{font-size:22px}
.vc-rr{display:flex;align-items:center;gap:8px;justify-content:space-between;border-bottom:1px dashed #e2e8f0;padding:5px 0;flex-wrap:wrap}.vc-rr b{font-size:13.5px}
.vc-note{font-size:12.5px;color:#64748b;font-weight:700;line-height:1.8}
.vc-pill{display:inline-flex;align-items:center;gap:3px;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:800;white-space:nowrap}
.vc-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}.vc-kpi{background:#fff;border:1.5px solid #e2e8f0;border-radius:16px;padding:10px 12px;border-top:4px solid var(--c)}.vc-kpi b{font-size:25px;color:var(--c);display:block}.vc-kpi small{font-size:12px;font-weight:800;color:#64748b}
.vc-bar{height:10px;border-radius:99px;background:#f1f5f9;overflow:hidden;flex:1}.vc-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#c9a227,#0b2545)}
.vc-item{border:1px solid #e2e8f0;border-radius:16px;padding:10px 12px;background:#fff;display:grid;gap:6px;border-inline-start:5px solid var(--c)}
.vc-tabs{display:flex;gap:6px;flex-wrap:wrap}.vc-tabs button{font:inherit;font-weight:900;font-size:13.5px;border-radius:999px;padding:7px 14px;border:1.5px solid #cbd5e1;background:#fff;color:#0b2545;cursor:pointer}.vc-tabs button.on{background:#0b2545;color:#fff;border-color:#c9a227}
.vc-ok{text-align:center;display:grid;gap:8px;place-items:center;padding:26px 14px}.vc-ok b{font-size:22px;color:#0b2545}`;
const Wrap = ({ children }) => <div className="vc"><style>{CSS}</style>{children}</div>;

// ── رسم يحاكي الصفحة (هاتف عليه النموذج والتقييم وفقاعات الآراء)
export function VoiceArt({ w = 230 }) {
  return <svg viewBox="0 0 260 230" width={w} style={{ display: "block", maxWidth: "100%" }} aria-hidden="true">
    <defs><linearGradient id="vcg" x1="0" x2="1"><stop offset="0" stopColor="#f5d77a" /><stop offset="1" stopColor="#c9a227" /></linearGradient></defs>
    <circle cx="140" cy="118" r="98" fill="rgba(255,255,255,.07)" /><circle cx="140" cy="118" r="70" fill="rgba(255,255,255,.06)" />
    <rect x="88" y="22" width="108" height="190" rx="18" fill="#0f1f3d" stroke="url(#vcg)" strokeWidth="3" /><rect x="96" y="36" width="92" height="166" rx="10" fill="#fff" />
    <rect x="96" y="36" width="92" height="30" rx="10" fill="#13315c" /><rect x="104" y="46" width="44" height="5" rx="2.5" fill="#f5d77a" /><rect x="104" y="55" width="62" height="4" rx="2" fill="rgba(255,255,255,.6)" />
    {[0, 1, 2, 3].map(i => <rect key={i} x={101 + i * 21.5} y="73" width="18" height="18" rx="5" fill={["#e0f2fe", "#fee2e2", "#fef3c7", "#dcfce7"][i]} stroke={["#0e7490", "#b91c1c", "#a16207", "#15803d"][i]} strokeWidth="1.2" />)}
    <rect x="102" y="98" width="80" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1" /><rect x="108" y="105" width="60" height="3.5" rx="1.7" fill="#cbd5e1" /><rect x="108" y="112" width="48" height="3.5" rx="1.7" fill="#cbd5e1" /><rect x="108" y="119" width="54" height="3.5" rx="1.7" fill="#cbd5e1" />
    {[0, 1, 2, 3, 4].map(i => <path key={i} transform={`translate(${106 + i * 15},142) scale(.55)`} d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.8 5.8 21.1l1.4-7L2 9.3l7-.8z" fill={i < 4 ? "url(#vcg)" : "#e2e8f0"} />)}
    <rect x="104" y="170" width="76" height="20" rx="7" fill="#0b2545" /><rect x="124" y="178" width="36" height="4" rx="2" fill="#f5d77a" />
    <g><rect x="10" y="40" width="72" height="34" rx="12" fill="#fff" /><path d="M70 72l10 10-2-12z" fill="#fff" /><text x="46" y="62" textAnchor="middle" fontSize="15">💡</text></g>
    <g><rect x="200" y="60" width="54" height="34" rx="12" fill="#c9a227" /><path d="M206 92l-8 9 2-11z" fill="#c9a227" /><text x="227" y="82" textAnchor="middle" fontSize="15">⭐</text></g>
    <g><rect x="18" y="130" width="62" height="32" rx="12" fill="#0e7490" /><path d="M72 160l12 6-6-10z" fill="#0e7490" /><text x="49" y="151" textAnchor="middle" fontSize="14">📣</text></g>
    <g><rect x="204" y="150" width="48" height="30" rx="12" fill="#fff" /><path d="M208 178l-9 7 3-10z" fill="#fff" /><text x="228" y="170" textAnchor="middle" fontSize="13">💬</text></g>
  </svg>;
}

const Stars = ({ v, set, sm }) => <div className={"vc-stars" + (sm ? " sm" : "")}>{[1, 2, 3, 4, 5].map(n => <button key={n} type="button" className={n <= v ? "on" : ""} onClick={() => set(n === v && sm ? 0 : n)} aria-label={`${n} من ٥`}>⭐</button>)}</div>;

function Intro({ school, compact }) {
  return <div className="vc-hero"><div>
    <h1>🗣️ صوتك <span>مسموع</span></h1>
    <p>عزيزي ولي الأمر، عزيزي الطالب: رأيك شريك أساسي في صناعة مدرسة أفضل. يسعدنا في {school || "المدرسة"} أن نستمع إلى متطلباتكم وملاحظاتكم ومقترحاتكم، وكل ما يسهم في تحسين البيئة التعليمية لأبنائنا. كل مشاركة تصل مباشرة إلى إدارة المدرسة وتُدرس بعناية، ويُرد عليها في أقرب وقت.</p>
    {!compact && <div className="tags"><span>📋 متطلبات</span><span>⚠️ شكاوى</span><span>💡 اقتراحات</span><span>🌟 شكر وتقدير</span><span>⭐ تقييم جودة العمل</span><span>🔒 يمكنك الإرسال دون اسم</span></div>}
  </div><VoiceArt w={compact ? 170 : 230} /></div>;
}

// ── نموذج المشاركة (مشترك بين الصفحة العامة وبوابة ولي الأمر)
function VoiceForm({ api, me, src, onDone }) {
  const [t, setT] = useState(""); const [ax, setAx] = useState(""); const [txt, setTxt] = useState(""); const [rt, setRt] = useState(0); const [rx, setRx] = useState({});
  const [role, setRole] = useState("ولي أمر"); const [nm, setNm] = useState(""); const [stu, setStu] = useState(""); const [ph, setPh] = useState(""); const [anon, setAnon] = useState(false); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const logged = !!(me && me.sid);
  const send = async () => {
    if (!t) return setErr("اختر نوع المشاركة"); if (txt.trim().length < 8) return setErr("اكتب رأيك أو ملاحظتك بوضوح (٨ أحرف على الأقل)"); if (!rt) return setErr("قيّم جودة عمل المدرسة من ٥ نجوم");
    try { const last = +localStorage.getItem("vc-last") || 0; if (Date.now() - last < 60000) return setErr("يمكنك إرسال مشاركة جديدة بعد دقيقة"); } catch {}
    setBusy(true); setErr("");
    const id = vid(); const o = { id, t, ax: ax || "oth", txt: txt.trim().slice(0, 1500), rt, rx, role, anon, at: Date.now(), src, st: "new",
      nm: anon ? "" : (logged ? (role === "طالب" ? me.name : nm.trim()) : nm.trim()).slice(0, 80), stu: logged ? me.name : stu.trim().slice(0, 80), ph: anon ? "" : ph.replace(/[^\d+٠-٩]/g, "").slice(0, 15), sid: logged ? me.sid : "", ck: logged ? (me.ck || "") : "" };
    const ok = await api.maPut(`${NODE}/${id}`, o); setBusy(false);
    if (!ok) return setErr("تعذّر الإرسال — تأكد من الاتصال وأعد المحاولة");
    try { localStorage.setItem("vc-last", String(Date.now())); const m = JSON.parse(localStorage.getItem("vc-mine") || "[]"); localStorage.setItem("vc-mine", JSON.stringify([id, ...m].slice(0, 30))); } catch {}
    try { api.push && api.push({ to: { roles: ["a"] }, title: `🗣️ صوتك مسموع: ${tyOf(t)[1]} جديدة`, body: `${axOf(o.ax)[1]} — ${o.txt.slice(0, 90)}`, url: "/#staff:voice" }); } catch {}
    onDone && onDone(o);
  };
  return <div style={{ display: "grid", gap: 10 }}>
    <div className="vc-card"><div className="vc-h"><i>١</i>نوع مشاركتك</div><div className="vc-ty">{TYPES.map(([k, l, ic, c]) => <button key={k} type="button" className={t === k ? "on" : ""} style={{ "--c": c }} onClick={() => setT(k)}><b>{ic}</b>{l}</button>)}</div></div>
    <div className="vc-card"><div className="vc-h"><i>٢</i>المجال</div><div className="vc-ax">{AXES.map(([k, l, ic]) => <button key={k} type="button" className={ax === k ? "on" : ""} onClick={() => setAx(k)}>{ic} {l}</button>)}</div></div>
    <div className="vc-card"><div className="vc-h"><i>٣</i>اكتب رأيك بالتفصيل</div><textarea className="vc-inp" rows={5} maxLength={1500} value={txt} onChange={e => setTxt(e.target.value)} placeholder={t === "cmp" ? "صف المشكلة: ماذا حدث؟ ومتى؟ وما الذي تقترحه لمعالجتها؟" : t === "req" ? "ما الذي تحتاجه من المدرسة؟" : t === "thx" ? "لمن توجّه الشكر؟ وعلى ماذا؟" : "شاركنا فكرتك لتحسين المدرسة…"} /><div className="vc-note" style={{ textAlign: "left" }}>{ar(txt.length)} / ١٥٠٠</div></div>
    <div className="vc-card"><div className="vc-h"><i>٤</i>بياناتك</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>{["ولي أمر", "طالب"].map(r => <button key={r} type="button" className={"vc-btn s" + (role === r ? " p" : "")} onClick={() => setRole(r)}>{r === "طالب" ? "🎒" : "👨‍👦"} {r}</button>)}
        <label style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: 13, marginInlineStart: "auto" }}><input type="checkbox" checked={anon} onChange={e => setAnon(e.target.checked)} style={{ width: 18, height: 18 }} /> 🔒 إرسال دون اسم</label></div>
      {logged ? <div className="vc-note">الطالب: <b style={{ color: NAVY }}>{me.name}</b>{anon ? " — لن يظهر اسمك ورقمك للإدارة، ويبقى ربط المشاركة بحسابك لتصلك ردود المدرسة." : ""}</div> : null}
      {!anon && <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", marginTop: 6 }}>
        {!(logged && role === "طالب") && <input className="vc-inp" value={nm} onChange={e => setNm(e.target.value)} placeholder={role === "طالب" ? "اسمك (اختياري)" : "اسم ولي الأمر (اختياري)"} />}
        {!logged && role !== "طالب" && <input className="vc-inp" value={stu} onChange={e => setStu(e.target.value)} placeholder="اسم الطالب وصفّه (اختياري)" />}
        <input className="vc-inp" inputMode="tel" value={ph} onChange={e => setPh(e.target.value)} placeholder="رقم الجوال للتواصل (اختياري)" /></div>}
    </div>
    <div className="vc-card"><div className="vc-h"><i>٥</i>ختاماً: قيّم جودة عمل المدرسة من ٥</div>
      <div className="vc-rr" style={{ borderBottom: "none" }}><b style={{ fontSize: 15 }}>التقييم العام {rt ? <span className="vc-pill" style={{ background: "#fef3c7", color: "#92400e" }}>{RL[rt]}</span> : null}</b><Stars v={rt} set={setRt} /></div>
      <div className="vc-note" style={{ margin: "4px 0" }}>تقييم المجالات (اختياري):</div>
      {RATE_AX.map(([k, l]) => <div key={k} className="vc-rr"><b>{l}</b><Stars sm v={rx[k] || 0} set={n => setRx(p => { const q = { ...p }; if (n) q[k] = n; else delete q[k]; return q; })} /></div>)}</div>
    {err && <div className="vc-card" style={{ background: "#fef2f2", color: "#991b1b", fontWeight: 800, borderColor: "#fecaca" }}>⚠️ {err}</div>}
    <button className="vc-btn p" style={{ fontSize: 16, padding: "12px 18px" }} disabled={busy} onClick={send}>{busy ? "⏳ جارٍ الإرسال…" : "📨 إرسال مشاركتي"}</button>
  </div>;
}

const Thanks = ({ o, onMore, school }) => <div className="vc-card vc-ok"><div style={{ fontSize: 54 }}>💙</div><b>شكراً لك… وصل صوتك</b><div className="vc-note" style={{ fontSize: 14, maxWidth: 520 }}>استلمت إدارة {school || "المدرسة"} مشاركتك ({tyOf(o.t)[1]} — {axOf(o.ax)[1]}) وستُدرس بعناية.{o.sid ? " سيظهر ردّ المدرسة في «مشاركاتي» بهذه الصفحة." : ""}</div><div style={{ display: "flex", gap: 4, direction: "rtl" }}>{[1, 2, 3, 4, 5].map(n => <span key={n} style={{ fontSize: 24, opacity: n <= o.rt ? 1 : .2 }}>⭐</span>)}</div><button className="vc-btn" onClick={onMore}>➕ مشاركة أخرى</button></div>;

// ══════════ الصفحة العامة (رابط القروبات) ══════════
export function VoicePublic({ api, onBack }) {
  const [done, setDone] = useState(null);
  return <div style={{ minHeight: "100vh", background: "linear-gradient(180deg,#eef2f7,#fff)", padding: "14px 10px 40px" }}><div style={{ maxWidth: 820, margin: "0 auto" }}><Wrap>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>{api.logo && <img src={api.logo} alt="" style={{ width: 46, height: 46, borderRadius: "50%", background: "#fff", padding: 3, boxShadow: `0 0 0 2px ${GOLD}` }} />}<b style={{ flex: 1, color: NAVY, fontSize: 15 }}>{api.school}</b>{onBack && <button className="vc-btn s" onClick={onBack}>↩︎ الرئيسية</button>}</div>
    <Intro school={api.school} />
    {done ? <Thanks o={done} school={api.school} onMore={() => setDone(null)} /> : <VoiceForm api={api} src="link" onDone={setDone} />}
    <div className="vc-note" style={{ textAlign: "center" }}>🔒 بياناتك تصل لإدارة المدرسة فقط، ولا تُنشر.</div>
  </Wrap></div></div>;
}

// ══════════ تبويب بوابة ولي الأمر / الطالب ══════════
export function VoiceGuardian({ api, me }) {
  const [tab, setTab] = useState("new"); const [done, setDone] = useState(null); const [mine, setMine] = useState(null);
  const [gr, setGr] = useState({});
  const loadMine = async () => { const all = obj(await api.maGet(NODE)); const L = Object.values(all).filter(x => x && x.sid && x.sid === me.sid).sort((a, b) => b.at - a.at); setMine(L); const now = Date.now(); L.filter(x => (x.repAt || 0) > (x.gSeen || 0)).forEach(x => { api.maPut(`${NODE}/${x.id}/gSeen`, now); }); };
  useEffect(() => { (async () => { try { if (await voiceUnread(api, me.sid)) setTab("mine"); } catch {} })(); }, []);
  useEffect(() => { if (tab === "mine") loadMine(); }, [tab]);
  const sendGr = async x => { const t = String(gr[x.id] || "").trim(); if (t.length < 2) return; const L = [...(Array.isArray(x.gr) ? x.gr : []), { t: t.slice(0, 800), at: Date.now() }]; await api.maPut(`${NODE}/${x.id}/gr`, L); await api.maPut(`${NODE}/${x.id}/st`, x.st === "done" ? "wip" : (x.st || "new")); setMine(m => m.map(y => y.id === x.id ? { ...y, gr: L } : y)); setGr(p => ({ ...p, [x.id]: "" })); try { api.push && api.push({ to: { roles: ["a"] }, title: "🗣️ صوتك مسموع: تعقيب من ولي أمر", body: t.slice(0, 90), url: "/#staff:voice" }); } catch {} };
  const share = async () => { const u = voiceLink(); const t = `🗣️ «صوتك مسموع» — ${api.school}\nشاركنا رأيك ومقترحاتك وقيّم المدرسة:\n${u}`; try { if (navigator.share) await navigator.share({ title: "صوتك مسموع", text: t }); else { await navigator.clipboard.writeText(t); alert("✅ نُسخ الرابط"); } } catch {} };
  return <Wrap>
    <Intro school={api.school} compact />
    <div className="vc-tabs"><button className={tab === "new" ? "on" : ""} onClick={() => setTab("new")}>✍️ مشاركة جديدة</button><button className={tab === "mine" ? "on" : ""} onClick={() => setTab("mine")}>📂 مشاركاتي وردود المدرسة</button><button onClick={share}>🔗 مشاركة الرابط</button></div>
    {tab === "new" && (done ? <Thanks o={done} school={api.school} onMore={() => setDone(null)} /> : <VoiceForm api={api} me={me} src="portal" onDone={setDone} />)}
    {tab === "mine" && <div style={{ display: "grid", gap: 8 }}>{mine === null ? <div className="vc-card vc-note">⏳</div> : !mine.length ? <div className="vc-card vc-note" style={{ textAlign: "center" }}>لا توجد مشاركات بعد.</div> : mine.map(x => { const T = tyOf(x.t), S = ST[x.st] || ST.new; return <div key={x.id} className="vc-item" style={{ "--c": T[3] }}>
      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><b>{T[2]} {T[1]}</b><span className="vc-note">{axOf(x.ax)[1]} • {hij(x.at)}</span><span className="vc-pill" style={{ background: S[2], color: S[1], marginInlineStart: "auto" }}>{S[0]}</span></div>
      <div style={{ fontWeight: 700, lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{x.txt}</div>
      {(() => { const R = repsOf(x).map(r => ({ ...r, w: "s" })).concat((Array.isArray(x.gr) ? x.gr : []).map(r => ({ ...r, w: "g" }))).sort((a, b) => (a.at || 0) - (b.at || 0)); return R.length ? R.map((r, i) => <div key={i} style={{ background: r.w === "s" ? "#eff6ff" : "#f0fdf4", border: `1px solid ${r.w === "s" ? "#bfdbfe" : "#bbf7d0"}`, borderRadius: 12, padding: "8px 10px", marginInlineStart: r.w === "g" ? 24 : 0 }}><b style={{ color: r.w === "s" ? NAVY : "#15803d" }}>{r.w === "s" ? "💬 ردّ إدارة المدرسة" : "↩️ تعقيبك"}</b><div style={{ fontWeight: 700, lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{r.t}</div><div className="vc-note">{r.at ? hij(r.at) : ""}</div></div>) : <div className="vc-note">⏳ بانتظار ردّ المدرسة</div>; })()}
      {repsOf(x).length > 0 && <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}><textarea className="vc-inp" rows={2} style={{ flex: 1 }} value={gr[x.id] || ""} onChange={e => setGr(p => ({ ...p, [x.id]: e.target.value }))} placeholder="تعقيبك على ردّ المدرسة (اختياري)" /><button className="vc-btn s p" onClick={() => sendGr(x)}>↩️ إرسال</button></div>}</div>; })}</div>}
  </Wrap>;
}

// ── بطاقة دعوة للقروبات (صورة PNG تحاكي الصفحة)
function inviteSvg(school, link) {
  const e = esc;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b2545"/><stop offset=".6" stop-color="#13315c"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#f5d77a"/><stop offset="1" stop-color="#c9a227"/></linearGradient></defs>
<rect width="1080" height="1080" fill="url(#b)"/><circle cx="80" cy="80" r="320" fill="#c9a227" opacity=".18"/><circle cx="1020" cy="1040" r="360" fill="#0e7490" opacity=".35"/>
<rect x="30" y="30" width="1020" height="1020" rx="40" fill="none" stroke="url(#g)" stroke-width="6"/>
<text x="540" y="140" text-anchor="middle" font-family="Tajawal,Arial" font-size="40" font-weight="700" fill="#fff" opacity=".9">${e(school)}</text>
<text x="540" y="270" text-anchor="middle" font-family="Tajawal,Arial" font-size="120" font-weight="900" fill="#fff">صوتك <tspan fill="#f5d77a">مسموع</tspan></text>
<text x="540" y="345" text-anchor="middle" font-family="Tajawal,Arial" font-size="38" font-weight="700" fill="#fff" opacity=".92">شاركنا رأيك ومقترحاتك… وقيّم جودة عمل المدرسة</text>
<g transform="translate(400,390)"><rect width="280" height="470" rx="40" fill="#0f1f3d" stroke="url(#g)" stroke-width="7"/><rect x="20" y="30" width="240" height="410" rx="24" fill="#fff"/><rect x="20" y="30" width="240" height="78" rx="24" fill="#13315c"/><rect x="40" y="55" width="120" height="13" rx="6" fill="#f5d77a"/><rect x="40" y="78" width="170" height="10" rx="5" fill="#fff" opacity=".6"/>
${[0, 1, 2, 3].map(i => `<rect x="${32 + i * 56}" y="125" width="48" height="48" rx="12" fill="${["#e0f2fe", "#fee2e2", "#fef3c7", "#dcfce7"][i]}" stroke="${["#0e7490", "#b91c1c", "#a16207", "#15803d"][i]}" stroke-width="3"/>`).join("")}
<rect x="34" y="192" width="212" height="92" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/><rect x="52" y="212" width="160" height="9" rx="4" fill="#cbd5e1"/><rect x="52" y="232" width="128" height="9" rx="4" fill="#cbd5e1"/><rect x="52" y="252" width="146" height="9" rx="4" fill="#cbd5e1"/>
${[0, 1, 2, 3, 4].map(i => `<path transform="translate(${44 + i * 40},302) scale(1.4)" d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.8 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="${i < 4 ? "url(#g)" : "#e2e8f0"}"/>`).join("")}
<rect x="40" y="372" width="200" height="50" rx="16" fill="#0b2545"/><rect x="95" y="392" width="90" height="10" rx="5" fill="#f5d77a"/></g>
${[["📋 متطلبات", 150, 470], ["⚠️ شكاوى", 150, 600], ["💡 اقتراحات", 930, 470], ["🌟 شكر وتقدير", 930, 600]].map(([t, x, y]) => `<g><rect x="${x - 125}" y="${y - 45}" width="250" height="78" rx="39" fill="#fff" opacity=".96"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Tajawal,Arial" font-size="34" font-weight="800" fill="#0b2545">${t}</text></g>`).join("")}
<text x="150" y="760" text-anchor="middle" font-family="Tajawal,Arial" font-size="30" font-weight="800" fill="#f5d77a">⭐ تقييم من ٥</text><text x="930" y="760" text-anchor="middle" font-family="Tajawal,Arial" font-size="30" font-weight="800" fill="#f5d77a">🔒 دون اسم</text>
<rect x="140" y="900" width="800" height="100" rx="50" fill="url(#g)"/><text x="540" y="965" text-anchor="middle" font-family="Tajawal,Arial" font-size="40" font-weight="900" fill="#0b2545">${e(link.replace(/^https?:\/\//, ""))}</text></svg>`;
}
async function downloadInvite(school, link) {
  const svg = inviteSvg(school, link); const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await new Promise((r, j) => { img.onload = r; img.onerror = j; }); const c = document.createElement("canvas"); c.width = c.height = 1080; c.getContext("2d").drawImage(img, 0, 0);
  const a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = "صوتك-مسموع.png"; a.click(); return a.href;
}

// ══════════ صفحة الإدارة ══════════
export function VoiceAdmin({ api, me }) {
  const [all, setAll] = useState(null); const [tab, setTab] = useState("list"); const [fT, setFT] = useState(""); const [fA, setFA] = useState(""); const [fS, setFS] = useState(""); const [q, setQ] = useState(""); const [rep, setRep] = useState({}); const [msg, setMsg] = useState("");
  const load = async () => setAll(Object.values(obj(await api.maGet(NODE))).filter(x => x && x.id).sort((a, b) => b.at - a.at));
  useEffect(() => { load().catch(() => setAll([])); }, []);
  const say = m => { setMsg(m); setTimeout(() => setMsg(""), 3500); };
  const link = voiceLink(); const shareTxt = `🗣️ «صوتك مسموع»\nعزيزي ولي الأمر، عزيزي الطالب: يسعد ${api.school} الاستماع إلى آرائكم ومتطلباتكم وملاحظاتكم ومقترحاتكم، وتقييمكم لجودة عمل المدرسة.\nشاركنا عبر الرابط (ويمكنك الإرسال دون اسم):\n${link}`;
  const upd = async (x, o) => { const n = { ...x, ...o }; await api.maPut(`${NODE}/${x.id}`, n); setAll(a => a.map(y => y.id === x.id ? n : y)); };
  const [tn, setTn] = useState([]); const [stus, setStus] = useState([]); const [lk, setLk] = useState({}); const [tgq, setTgq] = useState({});
  useEffect(() => { (async () => { try { setTn(api.tNames ? await api.tNames() : []); } catch {} try { setStus(api.students ? await api.students() : []); } catch {} })(); }, []);
  const sendRep = async x => { const r = String(rep[x.id] ?? "").trim(); if (!r) return; const now = Date.now(); const reps = [...repsOf(x), { t: r, at: now, by: me.name || "" }]; await upd(x, { reps, rep: r, repAt: now, repBy: me.name || "", st: x.st === "new" ? "wip" : x.st }); setRep(p => ({ ...p, [x.id]: "" }));
    if (x.sid) { try { api.push && api.push({ to: { uids: ["s_" + x.sid] }, title: "💬 ردّ من المدرسة على مشاركتك", body: r.slice(0, 100), url: "/" }); } catch {} }
    say(x.sid ? "✅ أُرسل الرد ويظهر لولي الأمر في بوابة ابنه «صوتك مسموع ← مشاركاتي» مع إشعار" : "✅ حُفظ الرد — لإيصاله لولي الأمر اربط المشاركة بالطالب أولاً"); };
  const togTg = async (x, n) => { const L = Array.isArray(x.tg) ? x.tg : []; const on = L.includes(n); await upd(x, { tg: on ? L.filter(y => y !== n) : [...L, n] }); if (!on) { try { api.push && api.push({ to: { names: [n] }, title: "🔴 رسالة من ولي أمر تخصّك", body: `${tyOf(x.t)[1]}: ${String(x.txt).slice(0, 90)}`, url: "/#teacher:voice" }); } catch {} say(`📣 وُجّهت الرسالة إلى ${n} — تظهر له بعلامة حمراء`); } };
  const linkStu = async (x, v) => { const s0 = stus.find(s => s.name === v); if (!s0) { say("اختر الطالب من القائمة"); return; } await upd(x, { sid: s0.sid, ck: s0.ck, stu: s0.name }); setLk(p => ({ ...p, [x.id]: "" })); say(`🔗 رُبطت المشاركة بالطالب ${s0.name} — ستصل الردود لحسابه`); };
  const del = async x => { if (!window.confirm("حذف هذه المشاركة نهائياً؟")) return; await api.maPut(`${NODE}/${x.id}`, null); setAll(a => a.filter(y => y.id !== x.id)); };
  if (all === null) return <Wrap><div className="vc-card vc-note" style={{ textAlign: "center" }}>⏳</div></Wrap>;
  const R = all.filter(x => x.rt); const avg = R.length ? R.reduce((s, x) => s + x.rt, 0) / R.length : 0; const dist = [5, 4, 3, 2, 1].map(n => [n, R.filter(x => x.rt === n).length]);
  const axAvg = RATE_AX.map(([k, l]) => { const v = all.map(x => obj(x.rx)[k]).filter(Boolean); return [l, v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0, v.length]; });
  const V = all.filter(x => (!fT || x.t === fT) && (!fA || x.ax === fA) && (!fS || (x.st || "new") === fS) && (!q.trim() || (x.txt + " " + (x.nm || "") + " " + (x.stu || "")).includes(q.trim())));
  const nNew = all.filter(x => (x.st || "new") === "new").length;
  const printRep = () => { const rows = V.map((x, i) => `<tr><td>${ar(i + 1)}</td><td>${hij(x.at)}</td><td>${tyOf(x.t)[1]}</td><td>${axOf(x.ax)[1]}</td><td style="text-align:right">${esc(x.txt)}</td><td>${"★".repeat(x.rt || 0)}</td><td>${(ST[x.st] || ST.new)[0]}</td><td style="text-align:right">${esc(x.rep || "")}</td></tr>`).join("");
    api.print(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير صوتك مسموع</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4 landscape;margin:9mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font-family:Tajawal,Arial;font-size:11px;color:#0f172a}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GOLD};padding-bottom:6px}.hd img{height:58px}h1{margin:0;color:${NAVY};font-size:20px;text-align:center}.k{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:10px 0}.k div{border:1.5px solid #cbd5e1;border-top:4px solid ${NAVY};border-radius:10px;padding:6px;text-align:center;font-weight:800;color:#475569}.k b{display:block;font-size:20px;color:${NAVY}}table{width:100%;border-collapse:collapse}th{background:${NAVY};color:#fff;padding:5px;border-bottom:2px solid ${GOLD}}td{border:1px solid #cbd5e1;padding:4px;text-align:center;vertical-align:top}tr:nth-child(even) td{background:#f8fafc}.sg{display:flex;justify-content:space-around;margin-top:18px;font-weight:800}</style></head><body>
<div class="hd"><div style="font-weight:800;line-height:1.7">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.school)}</div><div><h1>تقرير «صوتك مسموع» — آراء أولياء الأمور والطلاب</h1><div style="text-align:center;font-weight:800;color:#a16207">${hij(Date.now())}</div></div>${api.moeLogo ? `<img src="${api.moeLogo}">` : "<span></span>"}</div>
<div class="k"><div><b>${ar(all.length)}</b>إجمالي المشاركات</div><div><b>${ar(avg.toFixed(1))} / ٥</b>متوسط تقييم جودة العمل</div>${TYPES.slice(0, 3).map(([k, l]) => `<div><b>${ar(all.filter(x => x.t === k).length)}</b>${l}</div>`).join("")}</div>
<table><tr><th>م</th><th>التاريخ</th><th>النوع</th><th>المجال</th><th style="width:34%">المشاركة</th><th>التقييم</th><th>الحالة</th><th style="width:20%">الإجراء / الرد</th></tr>${rows}</table>
<div class="sg"><div>وكيل شؤون الطلاب<br><br>..........</div><div>مدير المدرسة<br><br>${esc(api.mgr || "")}</div></div><script>onload=()=>setTimeout(()=>print(),600)<\/script></body></html>`); };
  return <Wrap>
    <Intro school={api.school} compact />
    {msg && <div className="vc-card" style={{ fontWeight: 800, background: "#ecfdf5", color: "#065f46" }}>{msg}</div>}
    <div className="vc-kpis"><div className="vc-kpi" style={{ "--c": NAVY }}><b>{ar(all.length)}</b><small>إجمالي المشاركات</small></div><div className="vc-kpi" style={{ "--c": "#b91c1c" }}><b>{ar(nNew)}</b><small>جديدة لم تُعالج</small></div><div className="vc-kpi" style={{ "--c": GOLD }}><b>{avg ? ar(avg.toFixed(1)) : "—"}<span style={{ fontSize: 14 }}> / ٥</span></b><small>متوسط تقييم جودة العمل ({ar(R.length)})</small></div>{TYPES.map(([k, l, ic, c]) => <div key={k} className="vc-kpi" style={{ "--c": c }}><b>{ar(all.filter(x => x.t === k).length)}</b><small>{ic} {l}</small></div>)}</div>
    <div className="vc-tabs">{[["list", "📥 المشاركات"], ["stats", "📊 التقييم والتحليل"], ["share", "🔗 رابط القروبات"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>

    {tab === "list" && <div className="vc-card" style={{ display: "grid", gap: 8 }}><datalist id="vc-stus">{stus.map(s => <option key={s.sid} value={s.name}>{api.className ? api.className(s.ck) : s.ck}</option>)}</datalist>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><input className="vc-inp" style={{ flex: "1 1 180px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث في النص أو الاسم" />
        <select className="vc-inp" style={{ flex: "0 1 150px" }} value={fT} onChange={e => setFT(e.target.value)}><option value="">كل الأنواع</option>{TYPES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        <select className="vc-inp" style={{ flex: "0 1 190px" }} value={fA} onChange={e => setFA(e.target.value)}><option value="">كل المجالات</option>{AXES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        <select className="vc-inp" style={{ flex: "0 1 150px" }} value={fS} onChange={e => setFS(e.target.value)}><option value="">كل الحالات</option>{Object.entries(ST).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select>
        <button className="vc-btn" onClick={printRep}>🖨️ طباعة التقرير ({ar(V.length)})</button></div>
      {!V.length && <div className="vc-note" style={{ textAlign: "center", padding: 16 }}>لا توجد مشاركات — أرسل الرابط للقروبات من تبويب «🔗 رابط القروبات».</div>}
      {V.map(x => { const T = tyOf(x.t), S = ST[x.st || "new"]; return <div key={x.id} className="vc-item" style={{ "--c": T[3] }}>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: T[3] }}>{T[2]} {T[1]}</b><span className="vc-pill" style={{ background: "#f1f5f9" }}>{axOf(x.ax)[2]} {axOf(x.ax)[1]}</span><span className="vc-note">{hij(x.at)} • {x.src === "portal" ? "من بوابة ولي الأمر" : "من الرابط"}</span><span style={{ marginInlineStart: "auto", display: "inline-flex", direction: "rtl" }}>{[1, 2, 3, 4, 5].map(n => <span key={n} style={{ opacity: n <= x.rt ? 1 : .18 }}>⭐</span>)}</span></div>
        <div style={{ fontWeight: 700, lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{x.txt}</div>
        <div className="vc-note">{x.anon ? "🔒 دون اسم" : <>👤 {x.role}{x.nm ? `: ${x.nm}` : ""}{x.stu && x.stu !== x.nm ? ` — الطالب: ${x.stu}` : ""}{x.ck && api.className ? ` (${api.className(x.ck)})` : ""}{x.ph ? <> — 📞 <a href={`tel:${x.ph}`}>{x.ph}</a></> : ""}</>}{Object.keys(obj(x.rx)).length ? ` • المجالات: ${RATE_AX.filter(([k]) => obj(x.rx)[k]).map(([k, l]) => `${l} ${ar(x.rx[k])}`).join("، ")}` : ""}</div>
        {(() => { const R = repsOf(x).map(r => ({ ...r, w: "s" })).concat((Array.isArray(x.gr) ? x.gr : []).map(r => ({ ...r, w: "g" }))).sort((a, b) => (a.at || 0) - (b.at || 0)); return R.length ? <div style={{ display: "grid", gap: 5 }}>{R.map((r, i) => <div key={i} style={{ background: r.w === "s" ? "#eff6ff" : "#f0fdf4", border: `1px solid ${r.w === "s" ? "#bfdbfe" : "#bbf7d0"}`, borderRadius: 10, padding: "5px 9px", fontSize: 13, fontWeight: 700, marginInlineStart: r.w === "g" ? 22 : 0 }}><b style={{ color: r.w === "s" ? NAVY : "#15803d" }}>{r.w === "s" ? `💬 ردّ المدرسة${r.by ? ` (${r.by})` : ""}` : "↩️ تعقيب ولي الأمر"}</b> <span className="vc-note">{r.at ? hij(r.at) : ""}</span><div style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{r.t}</div></div>)}{x.sid && x.gSeen ? <div className="vc-note">👁 قرأ ولي الأمر الرد {hij(x.gSeen)}</div> : null}</div> : null; })()}
        <div style={{ background: "#f8fafc", border: "1px dashed #cbd5e1", borderRadius: 12, padding: "7px 9px", display: "grid", gap: 6 }}>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}><b style={{ fontSize: 12.5, color: NAVY }}>👨‍🏫 توجيه للمعلم:</b>{(() => { const auto = tn.filter(n => voiceMentions(x.txt, n, tn)); const L = [...new Set([...auto, ...(Array.isArray(x.tg) ? x.tg : [])])]; return <>{L.map(n => { const on = (x.tg || []).includes(n); const seen = obj(x.tk)[voiceTk(n)]; return <button key={n} className="vc-pill" style={{ cursor: "pointer", border: `1.5px solid ${on ? "#dc2626" : "#cbd5e1"}`, background: on ? "#dc2626" : "#fff", color: on ? "#fff" : "#334155" }} onClick={() => togTg(x, n)} title={auto.includes(n) && !on ? "ذُكر في الرسالة — اضغط لتوجيهها إليه رسمياً" : ""}>{on ? "🔴" : auto.includes(n) ? "🔎" : "➕"} {n}{seen ? " ✓" : ""}</button>; })}
            <input className="vc-inp" list={`vt-${x.id}`} style={{ width: 170, padding: "3px 8px", fontSize: 12.5 }} value={tgq[x.id] || ""} onChange={e => { const v = e.target.value; setTgq(p => ({ ...p, [x.id]: v })); if (tn.includes(v)) { togTg(x, v); setTgq(p => ({ ...p, [x.id]: "" })); } }} placeholder="➕ معلم آخر…" /><datalist id={`vt-${x.id}`}>{tn.map(n => <option key={n} value={n} />)}</datalist></>; })()}
            <label style={{ marginInlineStart: "auto", display: "flex", gap: 5, alignItems: "center", fontSize: 12, fontWeight: 800 }}><input type="checkbox" checked={!!x.hideT} onChange={e => upd(x, { hideT: e.target.checked })} /> إخفاء عن المعلمين</label></div>
          {Object.values(obj(x.tk)).length ? <div className="vc-note">👁 اطّلع من المعلمين: {Object.values(obj(x.tk)).map(t => `${t.n}${t.note ? ` («${t.note}»)` : ""}`).join("، ")}</div> : null}
          {!x.sid && <div style={{ display: "flex", gap: 5, alignItems: "center", flexWrap: "wrap" }}><b style={{ fontSize: 12.5, color: "#a16207" }}>🔗 أُرسلت عبر الرابط — اربطها بحساب الطالب ليصل الرد لولي الأمر:</b><input className="vc-inp" list="vc-stus" style={{ flex: "1 1 200px", padding: "4px 8px", fontSize: 12.5 }} value={lk[x.id] ?? (x.stu || "")} onChange={e => setLk(p => ({ ...p, [x.id]: e.target.value }))} placeholder="اكتب اسم الطالب واختره" /><button className="vc-btn s" onClick={() => linkStu(x, lk[x.id] ?? x.stu)}>ربط</button></div>}
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "flex-start", flexWrap: "wrap" }}>
          <textarea className="vc-inp" rows={2} style={{ flex: "1 1 260px" }} value={rep[x.id] ?? ""} onChange={e => setRep(p => ({ ...p, [x.id]: e.target.value }))} placeholder={x.sid ? "اكتب الرد أو الإجراء المتخذ (يظهر لولي الأمر في بوابته)" : "الإجراء المتخذ (للتوثيق — المرسل عبر الرابط لا حساب له)"} />
          <div style={{ display: "grid", gap: 5 }}><button className="vc-btn s p" onClick={() => sendRep(x)}>💬 إرسال الرد</button>
            <select className="vc-inp" style={{ padding: "4px 8px", fontSize: 12.5, color: S[1], background: S[2], fontWeight: 900 }} value={x.st || "new"} onChange={e => upd(x, { st: e.target.value })}>{Object.entries(ST).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select>
            <button className="vc-btn s" onClick={() => del(x)}>🗑️ حذف</button></div></div>
        {x.repAt ? <div className="vc-note">آخر رد: {hij(x.repAt)}{x.repBy ? ` — ${x.repBy}` : ""}</div> : null}
      </div>; })}</div>}

    {tab === "stats" && <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
      <div className="vc-card"><div className="vc-h"><i>⭐</i>توزيع التقييم العام</div><div style={{ textAlign: "center", margin: "4px 0 10px" }}><b style={{ fontSize: 42, color: NAVY }}>{avg ? ar(avg.toFixed(1)) : "—"}</b><span className="vc-note"> من ٥ — {RL[Math.round(avg)] || ""}</span></div>
        {dist.map(([n, c]) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, margin: "5px 0" }}><b style={{ width: 54, fontSize: 13 }}>{ar(n)} ⭐</b><div className="vc-bar"><i style={{ width: `${R.length ? c / R.length * 100 : 0}%` }} /></div><b style={{ width: 30, fontSize: 13 }}>{ar(c)}</b></div>)}</div>
      <div className="vc-card"><div className="vc-h"><i>📊</i>تقييم المجالات</div>{axAvg.map(([l, v, n]) => <div key={l} style={{ display: "flex", alignItems: "center", gap: 8, margin: "7px 0" }}><b style={{ width: 140, fontSize: 13 }}>{l}</b><div className="vc-bar"><i style={{ width: `${v / 5 * 100}%` }} /></div><b style={{ width: 70, fontSize: 12.5 }}>{n ? `${ar(v.toFixed(1))} (${ar(n)})` : "—"}</b></div>)}</div>
      <div className="vc-card"><div className="vc-h"><i>🧭</i>أكثر المجالات طرحاً</div>{AXES.map(([k, l, ic]) => [k, l, ic, all.filter(x => x.ax === k).length]).filter(x => x[3]).sort((a, b) => b[3] - a[3]).map(([k, l, ic, c]) => <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, margin: "6px 0" }}><b style={{ width: 170, fontSize: 13 }}>{ic} {l}</b><div className="vc-bar"><i style={{ width: `${c / all.length * 100}%` }} /></div><b style={{ width: 30, fontSize: 13 }}>{ar(c)}</b></div>)}{!all.length && <span className="vc-note">لا بيانات بعد</span>}</div>
      <div className="vc-card"><div className="vc-h"><i>✅</i>سرعة الاستجابة</div>{Object.entries(ST).map(([k, v]) => { const c = all.filter(x => (x.st || "new") === k).length; return <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, margin: "7px 0" }}><span className="vc-pill" style={{ background: v[2], color: v[1], width: 110, justifyContent: "center" }}>{v[0]}</span><div className="vc-bar"><i style={{ width: `${all.length ? c / all.length * 100 : 0}%` }} /></div><b style={{ width: 30 }}>{ar(c)}</b></div>; })}<div className="vc-note">نُشر ردّ على {ar(all.filter(x => x.rep).length)} من {ar(all.length)} مشاركة.</div></div>
    </div>}

    {tab === "share" && <div className="vc-card" style={{ display: "grid", gap: 10 }}>
      <div className="vc-h"><i>🔗</i>رابط «صوتك مسموع» لقروبات أولياء الأمور والطلاب</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><input className="vc-inp" readOnly value={link} style={{ flex: "1 1 260px", direction: "ltr", textAlign: "left" }} onFocus={e => e.target.select()} />
        <button className="vc-btn p" onClick={async () => { try { await navigator.clipboard.writeText(link); say("✅ نُسخ الرابط"); } catch {} }}>📋 نسخ الرابط</button></div>
      <textarea className="vc-inp" rows={6} readOnly value={shareTxt} />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <a className="vc-btn w" href={`https://wa.me/?text=${encodeURIComponent(shareTxt)}`} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>🟢 إرسال عبر واتساب</a>
        <button className="vc-btn" onClick={async () => { try { await navigator.clipboard.writeText(shareTxt); say("✅ نُسخت الرسالة مع الرابط"); } catch {} }}>📋 نسخ الرسالة كاملة</button>
        {typeof navigator !== "undefined" && navigator.share && <button className="vc-btn" onClick={() => navigator.share({ title: "صوتك مسموع", text: shareTxt }).catch(() => {})}>📤 مشاركة…</button>}
        <button className="vc-btn g" onClick={() => downloadInvite(api.school, link).then(() => say("✅ نُزّلت صورة الدعوة — أرسلها مع الرابط")).catch(() => say("تعذّر إنشاء الصورة"))}>🖼️ تنزيل صورة الدعوة للقروبات</button>
        <a className="vc-btn" href={link} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>👁️ معاينة الصفحة</a></div>
      <div style={{ borderRadius: 16, overflow: "hidden", maxWidth: 360, border: `2px solid ${GOLD}` }} dangerouslySetInnerHTML={{ __html: inviteSvg(api.school, link).replace('width="1080" height="1080"', 'width="100%"') }} />
      <div className="vc-note">💡 أرسل صورة الدعوة أولاً ثم الرسالة مع الرابط. الرابط يعمل بلا تسجيل دخول، ويمكن لولي الأمر الإرسال دون اسم. أما من يدخل بوابة ولي الأمر فيجد «صوتك مسموع» في تبويب خاص، ويرى فيه ردود المدرسة على مشاركاته.</div>
    </div>}
  </Wrap>;
}

// ══════════ 🧑‍🏫 المعلمون: الاطلاع على الرسائل + تنبيه عند ذكر الاسم ══════════
const vNorm = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const vTok = n => vNorm(n).replace(/^(ا\.|أ\.|الاستاذ|الأستاذ|استاذ|المعلم)\s*/, "").split(" ").filter(Boolean);
const vHas = (txt, w) => w && new RegExp(`(^|[^ء-ي])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^ء-ي]|$)`).test(txt);
export const voiceTk = n => vNorm(n).replace(/\s+/g, "_").replace(/[.#$\[\]\/]/g, "");
// هل ذُكر المعلم في نص الرسالة؟ (الاسم الأول + العائلة، أو العائلة إن كانت مميّزة، أو «الأستاذ + الاسم الأول» إن كان مميّزاً)
export function voiceMentions(txt, name, all = []) {
  const T = vNorm(txt); const t = vTok(name); if (!T || t.length < 1) return false; const f = t[0], l = t[t.length - 1];
  if (t.length > 1 && (T.includes(`${f} ${l}`) || T.includes(`${f} ${t[1]}`))) return true;
  const A = all.map(vTok).filter(x => x.length); const lastN = A.filter(x => x[x.length - 1] === l).length, firstN = A.filter(x => x[0] === f).length;
  if (t.length > 1 && l.length >= 4 && !/^(عبد|ابو|بن)/.test(l) && lastN <= 1 && vHas(T, l)) return true;
  if (f.length >= 3 && firstN <= 1 && new RegExp(`(استاذ|الاستاذ|المعلم|ا\\.)\\s*${f}([^ء-ي]|$)`).test(T)) return true;
  return false;
}
const isFor = (x, me, all) => (Array.isArray(x.tg) && x.tg.some(n => vNorm(n) === vNorm(me.name))) || voiceMentions(x.txt, me.name, all);
const repsOf = x => (Array.isArray(x.reps) && x.reps.length ? x.reps : x.rep ? [{ t: x.rep, at: x.repAt, by: x.repBy }] : []);
const VT_CSS = `@keyframes vtGrad{0%{background-position:0% 50%}100%{background-position:200% 50%}}@keyframes vtMeg{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(8deg) scale(1.12)}}@keyframes vtWave{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.9);opacity:0}}@keyframes vtRed{0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.6)}50%{box-shadow:0 0 0 8px rgba(220,38,38,0)}}
.vt-ban{position:relative;overflow:hidden;width:100%;display:flex;align-items:center;gap:14px;border:none;border-radius:22px;padding:14px 16px;margin:0 0 14px;cursor:pointer;font-family:inherit;text-align:right;color:#fff;background:linear-gradient(110deg,#0b2545,#1e3a8a,#0e7490,#1e3a8a,#0b2545);background-size:200% 100%;animation:vtGrad 9s linear infinite;border-bottom:4px solid ${GOLD};box-shadow:0 14px 30px -18px rgba(11,37,69,.9)}
.vt-ban .mg{position:relative;width:58px;height:58px;flex:none;display:grid;place-items:center;font-size:30px;border-radius:50%;background:rgba(255,255,255,.14)}.vt-ban .mg span{animation:vtMeg 1.8s ease-in-out infinite;display:inline-block}.vt-ban .mg i{position:absolute;inset:0;border-radius:50%;border:2px solid #fde68a;animation:vtWave 2s ease-out infinite}
.vt-ban b.t{display:block;font-size:17px}.vt-ban small{display:block;font-weight:700;opacity:.9;font-size:12.5px;line-height:1.7}.vt-ban .ch{display:flex;gap:6px;flex-wrap:wrap;margin-top:5px}.vt-ban .ch span{border-radius:999px;padding:2px 10px;font-size:12px;font-weight:900;background:rgba(255,255,255,.16)}.vt-ban .ch span.r{background:#dc2626;animation:vtRed 1.6s infinite}
.vt-ban .go{margin-inline-start:auto;background:${GOLD};color:${NAVY};border-radius:14px;padding:8px 14px;font-weight:900;white-space:nowrap}.vt-me{border:2px solid #dc2626!important;box-shadow:0 0 0 4px rgba(220,38,38,.12)}`;

export function VoiceTeacherBanner({ api, me, onOpen }) {
  const [S, setS] = useState(null);
  useEffect(() => { let a = true; (async () => { const [all, nm] = await Promise.all([api.maGet(NODE), api.tNames ? api.tNames().catch(() => []) : []]); const L = Object.values(obj(all)).filter(x => x && x.id && !x.hideT); const k = voiceTk(me.name); const since = Date.now() - 45 * 864e5;
    const mine = L.filter(x => isFor(x, me, nm)); const un = mine.filter(x => !obj(x.tk)[k]); const nw = L.filter(x => x.at > since && !obj(x.tk)[k]); if (a) setS({ n: L.length, nw: nw.length, me: mine.length, un: un.length }); })().catch(() => {}); return () => { a = false; }; }, []);
  return <><style>{VT_CSS}</style><button className="vt-ban" onClick={onOpen}><span className="mg"><i /><span>📣</span></span>
    <span style={{ flex: 1, minWidth: 0 }}><b className="t">🗣️ صوتك مسموع — رسائل أولياء الأمور</b><small>ما يصل المدرسة من متطلبات وشكاوى واقتراحات وشكر، وردود الإدارة عليها — لنكون جميعاً على خلفية بما يهم أسرنا</small>
      {S && <span className="ch"><span>📨 {ar(S.n)} رسالة</span>{S.nw ? <span>🆕 {ar(S.nw)} لم تطّلع عليها</span> : null}{S.un ? <span className="r">🔴 ذُكر اسمك في {ar(S.un)} {S.un === 1 ? "رسالة" : "رسائل"}</span> : S.me ? <span>✅ اطّلعت على ما يخصك</span> : null}</span>}</span>
    <span className="go">اطّلع ‹</span></button></>;
}

export function VoiceTeacher({ api, me }) {
  const [L, setL] = useState(null); const [nm, setNm] = useState([]); const [f, setF] = useState("all"); const [nt, setNt] = useState({}); const [msg, setMsg] = useState(""); const k = voiceTk(me.name);
  useEffect(() => { (async () => { const [all, n] = await Promise.all([api.maGet(NODE), api.tNames ? api.tNames().catch(() => []) : []]); setNm(n || []); setL(Object.values(obj(all)).filter(x => x && x.id && !x.hideT).sort((a, b) => b.at - a.at)); })().catch(() => setL([])); }, []);
  if (L === null) return <Wrap><div className="vc-card vc-note" style={{ textAlign: "center" }}>⏳</div></Wrap>;
  const mineL = L.filter(x => isFor(x, me, nm)); const un = mineL.filter(x => !obj(x.tk)[k]);
  const V = f === "me" ? mineL : f === "new" ? L.filter(x => !obj(x.tk)[k]) : L;
  const ack = async x => { const v = { n: me.name, at: Date.now(), ...(nt[x.id] ? { note: String(nt[x.id]).trim().slice(0, 500) } : {}) }; const ok = await api.maPut(`${NODE}/${x.id}/tk/${k}`, v); if (ok === false) { setMsg("⚠️ تعذّر الحفظ"); return; } setL(a => a.map(y => y.id === x.id ? { ...y, tk: { ...obj(y.tk), [k]: v } } : y)); setMsg(v.note ? "✅ سُجّل اطلاعك ووصلت ملاحظتك للإدارة" : "✅ سُجّل اطلاعك"); setTimeout(() => setMsg(""), 2500); };
  return <Wrap><style>{VT_CSS}</style>
    <Intro school={api.school} compact />
    {un.length > 0 && <div className="vc-card" style={{ background: "linear-gradient(135deg,#fef2f2,#fee2e2)", borderColor: "#fca5a5", display: "flex", alignItems: "center", gap: 10 }}><span style={{ fontSize: 30 }}>🔴</span><div style={{ flex: 1 }}><b style={{ color: "#b91c1c", fontSize: 15.5 }}>ذُكر اسمك في {ar(un.length)} {un.length === 1 ? "رسالة" : "رسائل"} من أولياء الأمور</b><div className="vc-note" style={{ color: "#7f1d1d" }}>اطّلع عليها واضغط «اطّلعت»، ويمكنك كتابة ملاحظتك للإدارة.</div></div><button className="vc-btn p" onClick={() => setF("me")}>عرضها</button></div>}
    {msg && <div className="vc-card" style={{ fontWeight: 800, background: "#ecfdf5", color: "#065f46" }}>{msg}</div>}
    <div className="vc-tabs">{[["all", `📨 كل الرسائل (${ar(L.length)})`], ["me", `🎯 تخصّني (${ar(mineL.length)})`], ["new", `🆕 لم أطّلع عليها (${ar(L.filter(x => !obj(x.tk)[k]).length)})`]].map(([q, l]) => <button key={q} className={f === q ? "on" : ""} onClick={() => setF(q)}>{l}</button>)}</div>
    {!V.length && <div className="vc-card vc-note" style={{ textAlign: "center" }}>لا توجد رسائل هنا.</div>}
    {V.map(x => { const T = tyOf(x.t), S = ST[x.st || "new"]; const mine = isFor(x, me, nm); const a = obj(x.tk)[k]; const tg = Array.isArray(x.tg) && x.tg.some(n => vNorm(n) === vNorm(me.name));
      return <div key={x.id} className={`vc-item ${mine && !a ? "vt-me" : ""}`} style={{ "--c": T[3] }}>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: T[3] }}>{T[2]} {T[1]}</b><span className="vc-pill" style={{ background: "#f1f5f9" }}>{axOf(x.ax)[2]} {axOf(x.ax)[1]}</span><span className="vc-note">{hij(x.at)}{x.ck && api.className ? ` • ${api.className(x.ck)}` : ""}</span>{mine && <span className="vc-pill" style={{ background: "#dc2626", color: "#fff" }}>🔴 {tg ? "وجّهتها الإدارة إليك" : "ذُكر اسمك"}</span>}<span className="vc-pill" style={{ background: S[2], color: S[1], marginInlineStart: "auto" }}>{S[0]}</span></div>
        <div style={{ fontWeight: 700, lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{x.txt}</div>
        {tg && x.stu && !x.anon ? <div className="vc-note">الطالب: <b>{x.stu}</b></div> : null}
        {repsOf(x).map((r, i) => <div key={i} style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 12, padding: "7px 10px" }}><b style={{ color: NAVY, fontSize: 13 }}>💬 ردّ إدارة المدرسة</b><div style={{ fontWeight: 700, lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{r.t}</div><div className="vc-note">{r.at ? hij(r.at) : ""}</div></div>)}
        {a ? <div className="vc-note" style={{ color: "#15803d", fontWeight: 900 }}>✅ اطّلعت {hij(a.at)}{a.note ? ` — ملاحظتك: ${a.note}` : ""}</div>
          : <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "flex-start" }}>{mine && <textarea className="vc-inp" rows={2} style={{ flex: "1 1 240px" }} value={nt[x.id] || ""} onChange={e => setNt(p => ({ ...p, [x.id]: e.target.value }))} placeholder="ملاحظتك أو إفادتك للإدارة حول هذه الرسالة (اختياري)" />}<button className="vc-btn s p" onClick={() => ack(x)}>✓ اطّلعت</button></div>}
      </div>; })}
    <div className="vc-note" style={{ textAlign: "center" }}>🔒 لا تظهر للمعلمين أرقام الجوال ولا أسماء أولياء الأمور.</div>
  </Wrap>;
}
// عدد ردود المدرسة غير المقروءة لولي الأمر (لعلامة التبويب)
export async function voiceUnread(api, sid) { if (!sid) return 0; const all = obj(await api.maGet(NODE)); return Object.values(all).filter(x => x && x.sid === sid && repsOf(x).length && (x.repAt || 0) > (x.gSeen || 0)).length; }
