// ═══════════════════════════════════════════════════════════════════════════
//  📣 منبر المعلم — مساحة المعلمين لإبداء الملاحظات والاقتراحات والنقد البنّاء والثناء والمطالب والإبلاغ عن الخلل
//  • المعلم: يكتب (باسمه أو دون اسم) ويتابع حالة ما كتب ورد الإدارة • جدار أفكار يؤيده الزملاء
//  • الإدارة: صندوق وارد بالتصنيف والأولوية والحالة • رد يصل للمعلم إشعاراً • إحصاءات
// ═══════════════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";

const NODE = "school-tvoice", IMG = "school-tvoice-img";
const NAVY = "#0f2847", GOLD = "#c9a227";
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const hk = s => { let h = 5381; for (const c of String(s || "").replace(/\s+/g, "")) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return "k" + h.toString(36); };
const ago = t => { const m = Math.round((Date.now() - t) / 60000); if (m < 1) return "الآن"; if (m < 60) return `قبل ${ar(m)} د`; const h = Math.round(m / 60); if (h < 24) return `قبل ${ar(h)} س`; const d = Math.round(h / 24); return d < 30 ? `قبل ${ar(d)} يوم` : new Date(t).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long" }); };
export const TV_T = [["idea", "💡", "اقتراح", "#0369a1", "#e0f2fe"], ["thanks", "🌟", "شكر وثناء", "#15803d", "#dcfce7"], ["note", "📝", "ملاحظة", "#4338ca", "#e0e7ff"], ["crit", "🧭", "نقد بنّاء", "#b45309", "#fef3c7"], ["need", "📌", "مطلب", "#7c3aed", "#ede9fe"], ["bug", "🛠️", "بلاغ خلل", "#b91c1c", "#fee2e2"]];
const TT = Object.fromEntries(TV_T.map(x => [x[0], x]));
const AREAS = ["الموقع الإلكتروني", "الإدارة المدرسية", "الجدول والحصص", "الانتظار والمناوبة", "المرافق والتجهيزات", "الطلاب والانضباط", "النشاط والبرامج", "التطوير المهني", "أخرى"];
export const TV_ST = { new: ["🆕 جديد", "#0369a1", "#e0f2fe"], rev: ["🔎 قيد الدراسة", "#b45309", "#fef3c7"], done: ["✅ تم التنفيذ", "#15803d", "#dcfce7"], ok: ["👍 تم الاطلاع", "#475569", "#f1f5f9"], no: ["✖ يتعذّر حالياً", "#b91c1c", "#fee2e2"] };
const PRI = { n: ["عادي", "#64748b"], h: ["مهم", "#d97706"], u: ["عاجل", "#dc2626"] };
const squeeze = f => new Promise((res, rej) => { const r = new FileReader(); r.onerror = rej; r.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => { const k = Math.min(1, 1100 / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .78)); }; im.src = r.result; }; r.readAsDataURL(f); });

const CSS = `.tv{direction:rtl;font-family:Tajawal,inherit;display:grid;gap:12px}.tv *{box-sizing:border-box}
.tv-hero{position:relative;overflow:hidden;border-radius:24px;padding:18px;color:#fff;background:radial-gradient(120% 140% at 100% 0,#1e4b8f,${NAVY} 55%,#081a33)}.tv-hero:after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,${GOLD},#ffe7a3,${GOLD})}
.tv-hero h3{margin:0;font-size:22px;font-weight:900}.tv-hero p{margin:4px 0 0;font-weight:700;opacity:.88;font-size:13.5px;line-height:1.8}
.tv-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:14px;display:grid;gap:10px;box-shadow:0 10px 24px -20px rgba(15,40,71,.5)}
.tv-types{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}.tv-ty{all:unset;cursor:pointer;border-radius:16px;padding:10px 6px;text-align:center;border:2px solid #e2e8f0;background:#fff;transition:.15s;display:grid;gap:3px}.tv-ty i{font-style:normal;font-size:26px}.tv-ty b{font-size:13.5px}
.tv-ty.on{transform:translateY(-2px);box-shadow:0 10px 18px -12px rgba(15,40,71,.6)}
.tv-in{width:100%;padding:10px 12px;border-radius:14px;border:1.5px solid #cbd5e1;font-family:inherit;font-size:14.5px;font-weight:700;background:#fff}
.tv-b{border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 14px;font-family:inherit;font-weight:900;font-size:13.5px;cursor:pointer;background:#fff;color:${NAVY}}.tv-b.d{background:linear-gradient(135deg,${NAVY},#1e4b8f);color:#f5d77a;border-color:${NAVY}}.tv-b.g{background:linear-gradient(135deg,#f5d77a,${GOLD});color:${NAVY};border-color:${GOLD}}
.tv-chip{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:900}
.tv-post{border:1px solid #e2e8f0;border-radius:18px;padding:12px;display:grid;gap:7px;background:#fff}.tv-post .tx{font-size:14.5px;font-weight:700;line-height:1.9;white-space:pre-wrap;color:#1e293b}
.tv-rep{background:linear-gradient(135deg,#fffbeb,#fff);border:1px solid #fde68a;border-right:4px solid ${GOLD};border-radius:12px;padding:8px 10px;font-size:13.5px;font-weight:700;line-height:1.8}
.tv-seg{display:flex;gap:6px;flex-wrap:wrap}.tv-seg button{border:1.5px solid #e2e8f0;background:#fff;border-radius:999px;padding:6px 12px;font-family:inherit;font-weight:900;font-size:12.5px;cursor:pointer;color:#475569}.tv-seg button.on{background:${NAVY};color:#fff;border-color:${NAVY}}
.tv-tg{position:relative;display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:13.5px;cursor:pointer}.tv-tg input{width:18px;height:18px;accent-color:${GOLD}}`;

function Post({ x, me, api, admin, onUpd }) {
  const T = TT[x.t] || TT.note; const S = TV_ST[x.st || "new"]; const [img, setImg] = useState(null); const [rep, setRep] = useState(""); const [st, setSt] = useState(x.st || "new"); const [busy, setBusy] = useState(false);
  const likes = Object.keys(obj(x.likes)).length; const liked = !!obj(x.likes)[hk(me.name)]; const mine = x.own === hk(me.name);
  const like = async () => { const k = hk(me.name); const L = { ...obj(x.likes) }; if (L[k]) delete L[k]; else L[k] = 1; onUpd({ ...x, likes: L }); await api.maPut(`${NODE}/${x.id}/likes`, Object.keys(L).length ? L : null); };
  const answer = async () => { setBusy(true); const r = rep.trim() ? { txt: rep.trim(), by: me.name || "الإدارة", at: Date.now() } : x.rep || null; const v = { ...x, st, rep: r, upd: Date.now() };
    await api.maPut(`${NODE}/${x.id}`, v); onUpd(v); setBusy(false); setRep("");
    if (x.by && api.push) api.push({ to: { names: [x.by] }, title: `📣 رد الإدارة على ${T[2]}`, body: (r && r.txt ? r.txt.slice(0, 90) : TV_ST[st][0]), url: "/#teacher:tvoice", tag: "tv-" + x.id }); };
  return <div className="tv-post" style={{ borderRight: `5px solid ${T[3]}` }}>
    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><span className="tv-chip" style={{ background: T[4], color: T[3] }}>{T[1]} {T[2]}</span>{x.a && <span className="tv-chip" style={{ background: "#f1f5f9", color: "#475569" }}>📍 {x.a}</span>}
      {x.pri && x.pri !== "n" && <span className="tv-chip" style={{ background: "#fff", border: `1.5px solid ${PRI[x.pri][1]}`, color: PRI[x.pri][1] }}>⚡ {PRI[x.pri][0]}</span>}<span className="tv-chip" style={{ background: S[2], color: S[1] }}>{S[0]}</span>
      <span style={{ marginRight: "auto", fontSize: 12, fontWeight: 700, color: "#94a3b8" }}>{x.anon ? (mine ? "🕶️ أنت (دون اسم)" : "🕶️ معلم (دون اسم)") : `👤 ${x.by}`} • {ago(x.at)}</span></div>
    {x.title && <b style={{ fontSize: 15.5, color: NAVY }}>{x.title}</b>}
    <div className="tx">{x.txt}</div>
    {x.img && (img ? <img src={img} alt="" style={{ maxWidth: "100%", maxHeight: 320, borderRadius: 12, border: "1px solid #e2e8f0", justifySelf: "start" }} /> : <button className="tv-b" style={{ justifySelf: "start" }} onClick={async () => setImg(await api.maGet(`${IMG}/${x.id}`) || "")}>🖼️ عرض الصورة المرفقة</button>)}
    {x.rep && <div className="tv-rep"><b style={{ color: "#a16207" }}>💬 رد الإدارة{x.rep.by ? ` — ${x.rep.by}` : ""}:</b> {x.rep.txt}<div style={{ fontSize: 11.5, color: "#94a3b8" }}>{ago(x.rep.at)}</div></div>}
    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
      {x.pub && <button className="tv-b" style={{ padding: "5px 12px", background: liked ? "#fef3c7" : "#fff", borderColor: liked ? GOLD : "#cbd5e1" }} onClick={like}>{liked ? "💛" : "🤍"} أؤيد {likes ? `(${ar(likes)})` : ""}</button>}
      {!x.pub && likes > 0 && <span className="tv-chip" style={{ background: "#fef3c7", color: "#a16207" }}>💛 {ar(likes)}</span>}
      {mine && !admin && (x.st || "new") === "new" && <button className="tv-b" style={{ padding: "5px 12px", color: "#b91c1c" }} onClick={async () => { if (!window.confirm("حذف ما كتبته؟")) return; await api.maPut(`${NODE}/${x.id}`, null); if (x.img) api.maPut(`${IMG}/${x.id}`, null); onUpd(null, x.id); }}>🗑 حذف</button>}</div>
    {admin && <div style={{ display: "grid", gap: 6, borderTop: "1px dashed #e2e8f0", paddingTop: 8 }}>
      <div className="tv-seg">{Object.entries(TV_ST).map(([k, v]) => <button key={k} className={st === k ? "on" : ""} onClick={() => setSt(k)}>{v[0]}</button>)}</div>
      <textarea className="tv-in" rows={2} placeholder={x.rep ? "تعديل الرد…" : "اكتب رداً يصل للمعلم إشعاراً (اختياري)…"} value={rep} onChange={e => setRep(e.target.value)} />
      <button className="tv-b d" style={{ justifySelf: "start" }} disabled={busy} onClick={answer}>{busy ? "⏳" : "💾 حفظ الحالة والرد"}</button></div>}
  </div>;
}

function useTv(api) { const [L, setL] = useState(null);
  const load = () => api.maGet(NODE).then(v => setL(Object.values(obj(v)).filter(x => x && x.id).sort((a, b) => (b.at || 0) - (a.at || 0)))).catch(() => setL([]));
  useEffect(() => { load(); }, []); const upd = (v, delId) => setL(o => (o || []).map(x => x.id === (v ? v.id : delId) ? v : x).filter(Boolean)); return [L, setL, upd, load]; }

export function TvTeacher({ api, me }) { useEffect(() => { tvMarkSeen(me && me.name); }, []);
  const [L, setL, upd] = useTv(api); const [tab, setTab] = useState("new"); const blank = { t: "", a: "", title: "", txt: "", anon: false, pub: false, pri: "n" };
  const [f, setF] = useState(blank); const [img, setImg] = useState(""); const [busy, setBusy] = useState(false); const [ok, setOk] = useState("");
  const k = hk(me.name); const mine = (L || []).filter(x => x.own === k); const wall = (L || []).filter(x => x.pub);
  const send = async () => { if (!f.t) { alert("اختر نوع ما تريد كتابته"); return; } if (f.txt.trim().length < 5) { alert("اكتب التفاصيل"); return; } setBusy(true);
    const id = "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); const x = { id, ...f, txt: f.txt.trim(), title: f.title.trim(), by: f.anon ? "" : me.name, own: k, at: Date.now(), st: "new", img: img ? 1 : 0 };
    if (img) await api.maPut(`${IMG}/${id}`, img); const r = await api.maPut(`${NODE}/${id}`, x); setBusy(false); if (r === false) { alert("⚠️ تعذّر الإرسال"); return; }
    setL(o => [x, ...(o || [])]); setF(blank); setImg(""); setOk(`✅ وصل ${TT[x.t][2]} للإدارة${x.anon ? " دون اسمك" : ""} — ستجد ردها في «ما كتبتُه»`);
    if (api.push) api.push({ to: { roles: ["a"] }, title: `📣 منبر المعلم: ${TT[x.t][1]} ${TT[x.t][2]} جديد`, body: (x.title || x.txt).slice(0, 90), url: "/", tag: "tv-new" }); setTimeout(() => setOk(""), 6000); };
  const T = f.t ? TT[f.t] : null;
  return <div className="tv"><style>{CSS}</style>
    <div className="tv-hero"><h3>📣 منبر المعلم</h3><p>صوتك يصنع الفرق: شاركنا اقتراحك، أو ملاحظتك، أو نقدك البنّاء، أو شكرك لزميل، أو مطلبك، أو أبلغ عن خلل — باسمك أو دون اسم.</p>
      <div className="tv-seg" style={{ marginTop: 12 }}>{[["new", "✍️ اكتب للإدارة"], ["mine", `🗂️ ما كتبتُه (${ar(mine.length)})`], ["wall", `💡 جدار الأفكار (${ar(wall.length)})`]].map(([k2, l]) => <button key={k2} className={tab === k2 ? "on" : ""} style={tab === k2 ? { background: GOLD, color: NAVY, borderColor: GOLD } : { background: "rgba(255,255,255,.1)", color: "#fff", borderColor: "rgba(255,255,255,.25)" }} onClick={() => setTab(k2)}>{l}</button>)}</div></div>
    {ok && <div className="tv-card" style={{ background: "#f0fdf4", borderColor: "#bbf7d0", color: "#15803d", fontWeight: 900 }}>{ok}</div>}
    {tab === "new" && <div className="tv-card">
      <b style={{ color: NAVY }}>ماذا تريد أن تكتب؟</b>
      <div className="tv-types">{TV_T.map(([k2, ic, t, c, bg]) => <button key={k2} className={`tv-ty ${f.t === k2 ? "on" : ""}`} style={f.t === k2 ? { borderColor: c, background: bg } : {}} onClick={() => setF({ ...f, t: k2, pri: k2 === "bug" ? "h" : f.pri })}><i>{ic}</i><b style={{ color: c }}>{t}</b></button>)}</div>
      {T && <>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 8 }}>
          <label style={{ fontWeight: 900, fontSize: 12.5, display: "grid", gap: 4 }}>المجال<select className="tv-in" value={f.a} onChange={e => setF({ ...f, a: e.target.value })}><option value="">— اختر —</option>{AREAS.map(a => <option key={a}>{a}</option>)}</select></label>
          {["need", "bug", "crit"].includes(f.t) && <label style={{ fontWeight: 900, fontSize: 12.5, display: "grid", gap: 4 }}>الأهمية<select className="tv-in" value={f.pri} onChange={e => setF({ ...f, pri: e.target.value })}>{Object.entries(PRI).map(([k2, v]) => <option key={k2} value={k2}>{v[0]}</option>)}</select></label>}</div>
        <input className="tv-in" placeholder="عنوان مختصر (اختياري)" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} />
        <textarea className="tv-in" rows={5} style={{ lineHeight: 1.9 }} placeholder={{ idea: "ما اقتراحك؟ وكيف سيفيد المدرسة؟", thanks: "من تشكر؟ وعلى ماذا؟", note: "ما ملاحظتك؟", crit: "ما الذي ترى أنه يحتاج تحسيناً؟ وما البديل المقترح؟", need: "ما الذي تحتاجه لأداء عملك بشكل أفضل؟", bug: "ما الخلل؟ أين ظهر؟ ومتى؟" }[f.t]} value={f.txt} onChange={e => setF({ ...f, txt: e.target.value })} />
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
          <label className="tv-b" style={{ cursor: "pointer" }}>📷 {img ? "تغيير الصورة" : "إرفاق صورة"}<input type="file" accept="image/*" hidden onChange={async e => { const fl = e.target.files[0]; e.target.value = ""; if (fl) setImg(await squeeze(fl)); }} /></label>
          {img && <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><img src={img} alt="" style={{ height: 44, borderRadius: 8 }} /><button className="tv-b" style={{ padding: "3px 8px" }} onClick={() => setImg("")}>✕</button></span>}
          <label className="tv-tg"><input type="checkbox" checked={f.anon} onChange={e => setF({ ...f, anon: e.target.checked })} />🕶️ دون ذكر اسمي</label>
          {["idea", "thanks", "need"].includes(f.t) && <label className="tv-tg"><input type="checkbox" checked={f.pub} onChange={e => setF({ ...f, pub: e.target.checked })} />💡 أعرضه على جدار الأفكار ليؤيده الزملاء</label>}</div>
        <button className="tv-b g" style={{ justifySelf: "start", fontSize: 15, padding: "10px 22px" }} disabled={busy} onClick={send}>{busy ? "⏳ جارٍ الإرسال…" : `📤 إرسال ${T[2]}`}</button></>}
    </div>}
    {tab === "mine" && <div style={{ display: "grid", gap: 8 }}>{L == null ? "⏳" : !mine.length ? <div className="tv-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لم تكتب شيئاً بعد</div> : mine.map(x => <Post key={x.id} x={x} me={me} api={api} onUpd={upd} />)}</div>}
    {tab === "wall" && <div style={{ display: "grid", gap: 8 }}>{L == null ? "⏳" : !wall.length ? <div className="tv-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا أفكار معروضة بعد — كن أول من يشارك</div> : wall.slice().sort((a, b) => Object.keys(obj(b.likes)).length - Object.keys(obj(a.likes)).length).map(x => <Post key={x.id} x={x} me={me} api={api} onUpd={upd} />)}</div>}
  </div>;
}

export function TvAdmin({ api, me }) {
  const [L, , upd] = useTv(api); const [ft, setFt] = useState(""); const [fs, setFs] = useState("open"); const [q, setQ] = useState("");
  const all = L || []; const C = useMemo(() => Object.fromEntries(TV_T.map(([k]) => [k, all.filter(x => x.t === k).length])), [L]);
  const V = all.filter(x => (!ft || x.t === ft) && (fs === "all" || (fs === "open" ? ["new", "rev"].includes(x.st || "new") : (x.st || "new") === fs)) && (!q || `${x.title || ""} ${x.txt} ${x.by || ""} ${x.a || ""}`.includes(q)))
    .sort((a, b) => ({ u: 0, h: 1, n: 2 }[a.pri || "n"] - { u: 0, h: 1, n: 2 }[b.pri || "n"]) || (b.at || 0) - (a.at || 0));
  const nNew = all.filter(x => (x.st || "new") === "new").length;
  return <div className="tv"><style>{CSS}</style>
    <div className="tv-hero"><h3>📣 منبر المعلم — صندوق الإدارة</h3><p>ملاحظات المعلمين واقتراحاتهم ونقدهم وثناؤهم ومطالبهم وبلاغات الخلل — غيّر الحالة واكتب رداً فيصل للمعلم إشعاراً.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 8, marginTop: 12 }}>
        <div style={{ background: "rgba(255,255,255,.1)", borderRadius: 14, padding: 8, textAlign: "center" }}><b style={{ display: "block", fontSize: 24, color: "#f5d77a" }}>{ar(nNew)}</b><small style={{ fontWeight: 800 }}>جديد</small></div>
        {TV_T.map(([k, ic, t]) => <button key={k} onClick={() => setFt(ft === k ? "" : k)} style={{ all: "unset", cursor: "pointer", background: ft === k ? GOLD : "rgba(255,255,255,.1)", color: ft === k ? NAVY : "#fff", borderRadius: 14, padding: 8, textAlign: "center" }}><b style={{ display: "block", fontSize: 20 }}>{ic} {ar(C[k] || 0)}</b><small style={{ fontWeight: 800 }}>{t}</small></button>)}</div></div>
    <div className="tv-card"><div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <div className="tv-seg">{[["open", "📥 المفتوحة"], ["new", "🆕 الجديدة"], ["done", "✅ المنفّذة"], ["all", "الكل"]].map(([k, l]) => <button key={k} className={fs === k ? "on" : ""} onClick={() => setFs(k)}>{l}</button>)}</div>
      <input className="tv-in" style={{ flex: 1, minWidth: 180 }} placeholder="🔎 بحث…" value={q} onChange={e => setQ(e.target.value)} /></div></div>
    <div style={{ display: "grid", gap: 8 }}>{L == null ? <div className="tv-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳</div> : !V.length ? <div className="tv-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا توجد عناصر</div> : V.map(x => <Post key={x.id} x={x} me={me} api={api} admin onUpd={upd} />)}</div>
  </div>;
}
// 📣 لافتة منبر المعلم — تظهر بوضوح في صفحة المعلم (مع ردود الإدارة الجديدة) وفي لوحة الإدارة (مع عدد الجديد)
const lsG = k => { try { return +localStorage.getItem(k) || 0; } catch { return 0; } }; const lsS = (k, v) => { try { localStorage.setItem(k, String(v)); } catch {} };
export const tvMarkSeen = name => lsS("tv-seen-" + hk(name), Date.now());
export function TvBanner({ api, me, admin, onOpen }) {
  const [L, setL] = useState(null); useEffect(() => { api.maGet(NODE).then(v => setL(Object.values(obj(v)).filter(x => x && x.id))).catch(() => setL([])); }, []);
  const k = hk(me && me.name); const seen = lsG("tv-seen-" + k); const A = L || [];
  const nNew = A.filter(x => (x.st || "new") === "new").length, nRev = A.filter(x => x.st === "rev").length;
  const mine = A.filter(x => x.own === k), rep = mine.filter(x => x.rep && (x.rep.at || 0) > seen).length, wall = A.filter(x => x.pub).length;
  const hot = admin ? nNew > 0 : rep > 0;
  const chip = (v, l, c) => <span style={{ background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.25)", borderRadius: 999, padding: "3px 11px", fontSize: 12.5, fontWeight: 800, color: "#fff", whiteSpace: "nowrap" }}>{l} <b style={{ color: c || "#fde68a", fontSize: 14 }}>{ar(v)}</b></span>;
  return <button onClick={onOpen} dir="rtl" style={{ all: "unset", cursor: "pointer", display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", width: "100%", boxSizing: "border-box", borderRadius: 22, padding: "14px 16px", margin: "10px 0", fontFamily: "Tajawal,inherit", color: "#fff",
    background: "linear-gradient(120deg,#4c1d95 0%,#7c3aed 45%,#a16207 100%)", boxShadow: hot ? "0 0 0 3px #fde68a, 0 16px 34px -16px rgba(76,29,149,.9)" : "0 16px 34px -18px rgba(76,29,149,.85)", position: "relative", overflow: "hidden" }}>
    <style>{`@keyframes tvbn{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(8deg) scale(1.08)}}`}</style>
    <span style={{ width: 58, height: 58, borderRadius: 18, background: "rgba(255,255,255,.16)", display: "grid", placeItems: "center", fontSize: 32, flex: "none", animation: hot ? "tvbn 1.4s ease-in-out infinite" : "none" }}>📣</span>
    <div style={{ flex: 1, minWidth: 200, display: "grid", gap: 5 }}>
      <b style={{ fontSize: 19, color: "#fff" }}>منبر المعلم {admin ? "— صوت المعلمين" : "— صوتك يصل للإدارة"}</b>
      <span style={{ fontSize: 13, fontWeight: 700, color: "#ede9fe" }}>{admin ? "اقتراحات المعلمين وملاحظاتهم وشكرهم ومطالبهم وبلاغات الخلل — ادرسها وردّ عليها فيصل الرد للمعلم إشعاراً" : "💡 اقتراح • 🌟 شكر • 📝 ملاحظة • 🧭 نقد بنّاء • 📌 مطلب • 🛠️ بلاغ خلل — باسمك أو دون اسم"}</span>
      {L && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{admin ? <>{chip(nNew, "🆕 جديد", nNew ? "#fecaca" : null)}{chip(nRev, "🔎 قيد الدراسة")}{chip(A.length, "📨 الإجمالي")}</> : <>{rep ? chip(rep, "💬 رد جديد من الإدارة", "#bbf7d0") : null}{chip(mine.length, "✍️ مشاركاتي")}{chip(wall, "💡 جدار الأفكار")}</>}</div>}
    </div>
    <span style={{ background: "linear-gradient(135deg,#fde68a,#c9a227)", color: "#1e1b4b", borderRadius: 14, padding: "10px 18px", fontWeight: 900, fontSize: 15, flex: "none" }}>{admin ? (nNew ? `افتح (${ar(nNew)} جديد) ←` : "افتح المنبر ←") : "شارك الآن ←"}</span>
  </button>;
}
export async function tvNewCount(maGet) { const v = obj(await maGet(NODE)); return Object.values(v).filter(x => x && x.id && (x.st || "new") === "new").length; }
