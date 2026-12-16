import React, { useState, useEffect } from "react";

// ═══ تقييم زيارة المشرف التربوي للمدرسة — رابط عام #supeval + لوحة الإدارة ═══
const NODE = "school-supeval";
const AD = "٠١٢٣٤٥٦٧٨٩";
const ar = n => String(n).replace(/\d/g, d => AD[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const todayK = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

// المعايير مستمدة من مجالات تقويم الأداء المدرسي (القيادة، التعليم والتعلم، البيئة المدرسية، نواتج التعلم)
export const SE_CRIT = [
  { k: "dis", ic: "⏰", t: "الانضباط المدرسي", d: "انتظام الطلاب، بدء الحصص في وقتها، الطابور والفسحة والانصراف" },
  { k: "cln", ic: "🧹", t: "النظافة والمظهر العام", d: "نظافة الفصول والممرات ودورات المياه والمقصف والساحات" },
  { k: "rcp", ic: "🤝", t: "حسن الاستقبال والتعامل", d: "الترحيب، سرعة الخدمة، لباقة التعامل وتسهيل مهمة الزيارة" },
  { k: "dut", ic: "📋", t: "القيام بالمهام والواجبات", d: "التزام الإدارة والمعلمين بالمهام والمناوبة والإشراف اليومي" },
  { k: "tch", ic: "👨‍🏫", t: "جهد المعلمين وأداؤهم الصفي", d: "التخطيط، تنوع الاستراتيجيات، إدارة الصف، متابعة الطلاب" },
  { k: "led", ic: "🧭", t: "القيادة المدرسية والتخطيط", d: "وضوح الخطة التشغيلية، المتابعة، التواصل، اتخاذ القرار" },
  { k: "doc", ic: "🗂️", t: "الوثائق والسجلات والشواهد", d: "تنظيم الملفات، اكتمال السجلات، سهولة الوصول للشواهد" },
  { k: "env", ic: "🌱", t: "البيئة التعليمية المحفزة", d: "الأنشطة، اللوحات، الأجواء الإيجابية، دعم الموهوبين والمتعثرين" },
  { k: "saf", ic: "🛡️", t: "الأمن والسلامة", d: "مخارج الطوارئ، طفايات الحريق، سلامة المرافق، خطة الإخلاء" },
  { k: "rsp", ic: "🔁", t: "التجاوب مع التوجيهات السابقة", d: "تنفيذ توصيات الزيارات السابقة ومعالجة الملاحظات" },
];
const RL = ["", "ضعيف", "مقبول", "جيد", "جيد جداً", "ممتاز"];
const RC = ["#cbd5e1", "#dc2626", "#ea580c", "#ca8a04", "#16a34a", "#0f766e"];
const WORDS = ["متميزة", "منظمة", "رائدة", "واعدة", "منضبطة", "نظيفة", "محفزة", "متعاونة", "تحتاج دعماً"];
const VT = ["زيارة فنية", "زيارة إدارية", "زيارة متابعة", "زيارة تقويم خارجي", "زيارة استطلاعية", "أخرى"];
const avgOf = r => { const v = SE_CRIT.map(c => +(r && r[c.k]) || 0).filter(Boolean); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; };
const lvl = a => a >= 4.5 ? "ممتاز" : a >= 3.75 ? "جيد جداً" : a >= 3 ? "جيد" : a >= 2 ? "مقبول" : a ? "ضعيف" : "—";

const CSS = `.se{font-family:'Cairo','Tajawal',sans-serif;color:#0f172a;direction:rtl}.se *{box-sizing:border-box}
.se-wrap{max-width:860px;margin:0 auto;padding:16px 12px 60px}.se-hero{border-radius:26px;padding:22px;color:#fff;background:radial-gradient(circle at 12% 18%,rgba(230,198,90,.38),transparent 46%),linear-gradient(135deg,#0b2545,#13315c 55%,#1d4e89);box-shadow:0 24px 44px -28px #0b2545;text-align:center}
.se-hero img{height:60px;background:#fff;border-radius:14px;padding:5px;margin-bottom:8px}.se-hero h1{margin:0;font-size:21px;font-weight:900}.se-hero .sc{font-size:13px;font-weight:800;opacity:.85;margin-top:3px}
.se-msg{margin-top:14px;background:rgba(255,255,255,.1);border:1px solid rgba(230,198,90,.5);border-radius:18px;padding:14px 16px;font-size:15px;font-weight:800;line-height:2;color:#fef3c7}.se-msg b{color:#fde68a;display:block;font-size:16px}
.se-card{background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:16px;margin-top:14px;box-shadow:0 16px 32px -30px #0b2545}.se-h{font-size:16px;font-weight:900;color:#0b2545;margin:0 0 10px;display:flex;align-items:center;gap:8px}.se-h small{font-weight:700;color:#64748b;font-size:12px}
.se-in{width:100%;font-family:inherit;font-weight:700;font-size:14px;border:1.5px solid #cbd5e1;border-radius:14px;padding:10px 12px;background:#fff;color:#0f172a}.se-in:focus{outline:0;border-color:#c9a227;box-shadow:0 0 0 3px #fde68a66}textarea.se-in{min-height:84px;resize:vertical;line-height:1.8}
.se-g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}.se-l{display:block;font-size:12.5px;font-weight:800;color:#475569;margin-bottom:5px}
.se-cr{display:flex;flex-wrap:wrap;align-items:center;gap:10px;border:1px solid #eef2f7;border-radius:16px;padding:10px 12px;margin-bottom:8px;background:linear-gradient(90deg,#fbfdff,#fff)}.se-cr .tx{flex:1;min-width:200px}.se-cr b{font-size:14.5px;font-weight:900}.se-cr small{display:block;font-size:12px;font-weight:700;color:#64748b;line-height:1.6}
.se-st{display:flex;gap:3px;direction:ltr}.se-st button{border:0;background:none;font-size:28px;line-height:1;cursor:pointer;padding:0 1px;color:#e2e8f0;transition:transform .12s}.se-st button.on{color:#f5b301;text-shadow:0 2px 6px #f5b30155}.se-st button:hover{transform:scale(1.18)}.se-rl{min-width:70px;text-align:center;font-size:12px;font-weight:900;border-radius:999px;padding:3px 10px;color:#fff}
.se-chip{font-family:inherit;font-weight:800;font-size:13px;border:1.5px solid #cbd5e1;background:#fff;color:#334155;border-radius:999px;padding:6px 14px;cursor:pointer}.se-chip.on{background:#0b2545;border-color:#0b2545;color:#fde68a}
.se-btn{font-family:inherit;font-weight:900;font-size:16px;border:0;border-radius:16px;padding:14px 22px;cursor:pointer;background:linear-gradient(135deg,#c9a227,#e6c65a);color:#0b2545;box-shadow:0 14px 26px -16px #a17c0f;width:100%}.se-btn:disabled{opacity:.5;cursor:default}.se-btn.sm{width:auto;font-size:13px;padding:8px 14px;border-radius:12px;box-shadow:none}.se-btn.sec{background:#fff;border:1.5px solid #cbd5e1}.se-btn.red{background:#fff;border:1.5px solid #fecaca;color:#b91c1c}
.se-err{background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:12px;padding:9px 12px;font-weight:800;font-size:13px;margin-top:10px}.se-prog{height:8px;border-radius:999px;background:#f1f5f9;overflow:hidden;margin-top:8px}.se-prog i{display:block;height:100%;background:linear-gradient(90deg,#c9a227,#e6c65a);transition:width .3s}
.se-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}.se-k div{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px 14px}.se-k b{display:block;font-size:24px;font-weight:900;color:#0b2545}.se-k small{font-size:12px;font-weight:800;color:#64748b}
.se-bar{display:flex;align-items:center;gap:8px;margin-bottom:7px;font-size:13px;font-weight:800}.se-bar .n{width:200px;flex-shrink:0}.se-bar .t{flex:1;height:12px;border-radius:999px;background:#f1f5f9;overflow:hidden}.se-bar .t i{display:block;height:100%;border-radius:999px}.se-bar .v{width:52px;text-align:left}
.se-it{border:1px solid #e2e8f0;border-radius:18px;margin-bottom:10px;overflow:hidden;background:#fff}.se-ih{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;cursor:pointer;background:linear-gradient(90deg,#f8fafc,#fff)}.se-ih b{font-size:14.5px;font-weight:900;color:#0b2545}.se-pill{font-size:12px;font-weight:900;border-radius:999px;padding:3px 11px}
.se-q{background:#f8fafc;border-right:4px solid #c9a227;border-radius:12px;padding:8px 12px;margin:6px 0;font-size:13.5px;font-weight:700;line-height:1.9;white-space:pre-wrap}.se-q b{display:block;font-size:12px;color:#a16207}
@media(max-width:560px){.se-bar .n{width:120px;font-size:12px}.se-st button{font-size:25px}}`;

// ════════ نموذج المشرف (عام بدون دخول) ════════
export function SupEvalPublic({ api }) {
  const [f, setF] = useState({ n: "", sp: "", dt: todayK(), vt: VT[0], ph: "" });
  const [r, setR] = useState({}); const [w, setW] = useState([]); const [ww, setWw] = useState("");
  const [tx, setTx] = useState({ op: "", tch: "", st: "", im: "", sg: "" });
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [done, setDone] = useState(null);
  const n = SE_CRIT.filter(c => r[c.k]).length, pct = Math.round(n * 100 / SE_CRIT.length);
  const send = async () => {
    setErr("");
    if (f.n.trim().length < 3) { setErr("فضلاً اكتب اسمك الكريم"); return; }
    if (n < SE_CRIT.length) { setErr(`فضلاً قيّم جميع المعايير (${ar(n)} من ${ar(SE_CRIT.length)})`); return; }
    setBusy(true);
    const words = [...w, ...ww.split(/[،,\s]+/).map(x => x.trim()).filter(Boolean)].slice(0, 6);
    const v = { ...f, n: f.n.trim(), r, w: words, ...Object.fromEntries(Object.entries(tx).map(([k, s]) => [k, s.trim()])), at: Date.now(), av: +avgOf(r).toFixed(2) };
    const id = "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const ok = await api.maPut(`${NODE}/${id}`, v);
    setBusy(false);
    if (!ok) { setErr("تعذّر الإرسال، تحقق من الاتصال وأعد المحاولة"); return; }
    try { api.push && api.push({ to: { roles: ["principal", "deputy"] }, title: "🎓 تقييم جديد من مشرف تربوي", body: `${v.n} — التقييم العام ${lvl(v.av)} (${v.av.toFixed(1)} من ٥)`, url: "/#", tag: "supeval", anyTime: false }); } catch {}
    setDone(v); try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch {}
  };
  const Hero = <div className="se-hero">{api.logo && <img src={api.logo} alt="" onError={e => e.target.style.display = "none"} />}
    <h1>🎓 تقييم زيارة المشرف التربوي</h1><div className="sc">{api.school || ""}</div>
    {!done && <div className="se-msg"><b>عزيزي الأستاذ المشرف التربوي،</b>تقييمك ورأيك في واقع المدرسة يهمّنا، فلا تبخل علينا بذلك من واقع الحال؛ حتى تُسهم معنا في تطوير الأداء والارتقاء ببيئة المدرسة.</div>}</div>;
  if (done) return <div className="se"><style>{CSS}</style><div className="se-wrap">{Hero}
    <div className="se-card" style={{ textAlign: "center" }}><div style={{ fontSize: 54 }}>🌟</div><h2 style={{ margin: "4px 0", fontWeight: 900, color: "#0b2545" }}>شكراً لك أستاذ {done.n}</h2>
      <p style={{ fontWeight: 800, color: "#475569", lineHeight: 2 }}>وصل تقييمك إلى إدارة المدرسة، وسيكون محلّ اهتمامنا في خطط التحسين.<br />التقييم العام: <b style={{ color: "#0f766e" }}>{lvl(done.av)} — {ar(done.av.toFixed(1))} من ٥</b></p></div></div></div>;
  return <div className="se"><style>{CSS}</style><div className="se-wrap">{Hero}
    <div className="se-card"><h3 className="se-h">👤 بيانات الزيارة</h3>
      <div className="se-g2">
        <label><span className="se-l">اسم المشرف التربوي *</span><input className="se-in" value={f.n} onChange={e => setF({ ...f, n: e.target.value })} placeholder="الاسم" /></label>
        <label><span className="se-l">التخصص / الإشراف</span><input className="se-in" value={f.sp} onChange={e => setF({ ...f, sp: e.target.value })} placeholder="مثال: مشرف رياضيات، قائد مدرسة…" /></label>
        <label><span className="se-l">تاريخ الزيارة</span><input type="date" className="se-in" value={f.dt} onChange={e => setF({ ...f, dt: e.target.value })} /></label>
        <label><span className="se-l">نوع الزيارة</span><select className="se-in" value={f.vt} onChange={e => setF({ ...f, vt: e.target.value })}>{VT.map(x => <option key={x}>{x}</option>)}</select></label>
      </div></div>
    <div className="se-card"><h3 className="se-h">⭐ تقييم المدرسة <small>من ١ إلى ٥ لكل معيار</small></h3>
      <div className="se-prog"><i style={{ width: pct + "%" }} /></div><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b", margin: "4px 0 10px" }}>قيّمت {ar(n)} من {ar(SE_CRIT.length)}</div>
      {SE_CRIT.map(c => <div key={c.k} className="se-cr"><div className="tx"><b>{c.ic} {c.t}</b><small>{c.d}</small></div>
        <div className="se-st" role="radiogroup" aria-label={c.t}>{[1, 2, 3, 4, 5].map(s => <button key={s} type="button" aria-label={`${s} من 5`} className={(r[c.k] || 0) >= s ? "on" : ""} onClick={() => setR({ ...r, [c.k]: s })}>★</button>)}</div>
        <span className="se-rl" style={{ background: RC[r[c.k] || 0] }}>{RL[r[c.k] || 0] || "—"}</span></div>)}
    </div>
    <div className="se-card"><h3 className="se-h">💬 المدرسة في كلمة <small>اختر أو اكتب كلمة تصف المدرسة</small></h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>{WORDS.map(x => <button key={x} type="button" className={`se-chip ${w.includes(x) ? "on" : ""}`} onClick={() => setW(w.includes(x) ? w.filter(y => y !== x) : [...w, x])}>{x}</button>)}</div>
      <input className="se-in" style={{ marginTop: 9 }} value={ww} onChange={e => setWw(e.target.value)} placeholder="أو اكتب كلمتك…" /></div>
    <div className="se-card"><h3 className="se-h">📝 رأيك من واقع الزيارة</h3>
      {[["op", "رأيك العام في المدرسة وأدائها"], ["tch", "جهد المعلمين وأداؤهم"], ["st", "أبرز نقاط القوة"], ["im", "فرص التحسين والملاحظات"], ["sg", "مقترحات وتوصيات للإدارة"]].map(([k, l]) => <label key={k} style={{ display: "block", marginBottom: 9 }}><span className="se-l">{l}</span><textarea className="se-in" value={tx[k]} onChange={e => setTx({ ...tx, [k]: e.target.value })} /></label>)}
    </div>
    {err && <div className="se-err">⚠️ {err}</div>}
    <div style={{ marginTop: 14 }}><button className="se-btn" disabled={busy} onClick={send}>{busy ? "⏳ جارٍ الإرسال…" : "📨 إرسال التقييم"}</button></div>
  </div></div>;
}

// ════════ لوحة الإدارة ════════
export function SupEvalAdmin({ api }) {
  const [D, setD] = useState(null); const [op, setOp] = useState(""); const [msg, setMsg] = useState("");
  const load = async () => setD(obj(await api.maGet(NODE)));
  useEffect(() => { load(); const iv = setInterval(() => { if (!document.hidden) load(); }, 20000); return () => clearInterval(iv); }, []);
  const L = Object.entries(D || {}).filter(([, v]) => v && v.r).map(([id, v]) => ({ id, ...v, av: v.av || avgOf(v.r) })).sort((a, b) => (b.at || 0) - (a.at || 0));
  const link = (api.origin || "") + "#supeval";
  const cAvg = c => { const v = L.map(x => +x.r[c.k] || 0).filter(Boolean); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; };
  const all = L.length ? L.reduce((a, x) => a + x.av, 0) / L.length : 0;
  const wc = {}; L.forEach(x => (x.w || []).forEach(t => wc[t] = (wc[t] || 0) + 1)); const words = Object.entries(wc).sort((a, b) => b[1] - a[1]).slice(0, 14);
  const ranked = SE_CRIT.map(c => ({ ...c, a: cAvg(c) })).sort((a, b) => b.a - a.a);
  const copy = () => { try { navigator.clipboard.writeText(link); setMsg("✅ نُسخ الرابط"); } catch { setMsg(link); } setTimeout(() => setMsg(""), 2500); };
  const wa = () => window.open("https://wa.me/?text=" + encodeURIComponent(`سعادة المشرف التربوي الكريم،\nتقييمك ورأيك في واقع المدرسة يهمّنا 🌟\nنأمل تفضّلك بتعبئة تقييم الزيارة عبر الرابط:\n${link}`), "_blank");
  const del = async id => { if (!window.confirm("حذف هذا التقييم نهائياً؟")) return; await api.maPut(`${NODE}/${id}`, null); load(); };
  const rowsH = x => SE_CRIT.map(c => `<tr><td>${c.ic} ${esc(c.t)}</td><td style="color:#b08d1a;letter-spacing:2px">${"★".repeat(+x.r[c.k] || 0)}<span style="color:#ddd">${"★".repeat(5 - (+x.r[c.k] || 0))}</span></td><td>${RL[+x.r[c.k] || 0]}</td></tr>`).join("");
  const txH = x => [["op", "الرأي العام"], ["tch", "جهد المعلمين"], ["st", "نقاط القوة"], ["im", "فرص التحسين"], ["sg", "المقترحات"]].filter(([k]) => x[k]).map(([k, l]) => `<div class="q"><b>${l}</b>${esc(x[k])}</div>`).join("");
  const print = list => { const one = list.length === 1;
    const sum = one ? "" : `<h2>ملخص التقييمات (${ar(L.length)})</h2><div class="k"><div><b>${ar(all.toFixed(2))}</b>المتوسط العام من ٥</div><div><b>${lvl(all)}</b>المستوى</div><div><b>${ar(L.length)}</b>زيارة</div></div><table><tr><th>المعيار</th><th>المتوسط</th><th>المستوى</th></tr>${ranked.map(c => `<tr><td>${c.ic} ${esc(c.t)}</td><td>${ar(c.a.toFixed(2))}</td><td>${lvl(c.a)}</td></tr>`).join("")}</table>`;
    const items = list.map(x => `<section class="it"><h3>${esc(x.n)}${x.sp ? ` — ${esc(x.sp)}` : ""}</h3><p class="m">${esc(x.vt || "")} • ${esc(x.dt || "")} • التقييم العام: <b>${lvl(x.av)} (${ar(x.av.toFixed(1))} من ٥)</b>${(x.w || []).length ? ` • المدرسة في كلمة: <b>${esc(x.w.join("، "))}</b>` : ""}</p><table><tr><th>المعيار</th><th>التقييم</th><th>المستوى</th></tr>${rowsH(x)}</table>${txH(x)}</section>`).join("");
    api.print(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${one ? "تقييم زيارة المشرف " + esc(list[0].n) : "تقييمات زيارات المشرفين التربويين"}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:11mm}body{font-family:Cairo,sans-serif;color:#0f172a;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.top{display:flex;align-items:center;gap:12px;border-bottom:3px solid #c9a227;padding-bottom:8px;margin-bottom:10px}.top img{height:56px}.top h1{margin:0;font-size:19px;color:#0b2545}.top p{margin:0;font-weight:700;color:#475569;font-size:12px}h2{font-size:15px;color:#0b2545;margin:10px 0 6px}h3{margin:0 0 3px;font-size:15px;color:#0b2545}.m{margin:0 0 6px;font-size:12px;font-weight:700;color:#475569}table{width:100%;border-collapse:collapse;font-size:12px;margin-bottom:6px}th{background:#0b2545;color:#fde68a;padding:5px}td{border:1px solid #e2e8f0;padding:4px 7px;font-weight:700}.q{border-right:3px solid #c9a227;background:#f8fafc;padding:5px 9px;margin:4px 0;font-size:12px;font-weight:700;line-height:1.8;white-space:pre-wrap}.q b{display:block;color:#a16207;font-size:11px}.it{break-inside:avoid;border:1px solid #e2e8f0;border-radius:10px;padding:9px;margin-bottom:9px}.k{display:flex;gap:8px;margin-bottom:8px}.k div{flex:1;border:1px solid #e2e8f0;border-radius:10px;padding:6px 10px;font-size:12px;font-weight:800;color:#475569}.k b{display:block;font-size:18px;color:#0b2545}.f{display:flex;justify-content:space-between;margin-top:16px;font-weight:800;font-size:13px}</style></head><body><div class="top">${api.moeLogo ? `<img src="${api.moeLogo}" onerror="this.style.display='none'">` : ""}<div><h1>🎓 ${one ? "تقييم زيارة المشرف التربوي للمدرسة" : "تقييمات زيارات المشرفين التربويين للمدرسة"}</h1><p>${esc(api.school || "")}</p></div></div>${sum}${items}<div class="f"><span>مدير المدرسة: ${esc(api.principal || "")}</span><span>التوقيع: ....................</span></div></body></html>`); };
  return <div className="se" dir="rtl"><style>{CSS}</style>
    <div className="se-hero" style={{ textAlign: "right" }}><h1>🎓 تقييم زيارات المشرفين التربويين</h1><div className="sc" style={{ marginTop: 6 }}>رابط يرسل للمشرف بعد زيارته ليقيّم المدرسة من ٥ في عشرة معايير ويكتب رأيه — تصل التقييمات هنا فوراً</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, alignItems: "center" }}>
        <code style={{ background: "rgba(255,255,255,.14)", borderRadius: 10, padding: "7px 11px", fontSize: 12.5, direction: "ltr" }}>{link}</code>
        <button className="se-btn sm" onClick={copy}>📋 نسخ الرابط</button><button className="se-btn sm sec" onClick={wa}>💬 إرسال واتساب</button><button className="se-btn sm sec" onClick={() => window.open(link, "_blank")}>👁️ معاينة النموذج</button>{msg && <b style={{ color: "#fde68a" }}>{msg}</b>}
        <img alt="QR" style={{ height: 84, background: "#fff", borderRadius: 10, padding: 4, marginInlineStart: "auto" }} src={"https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=0&data=" + encodeURIComponent(link)} onError={e => e.target.style.display = "none"} /></div></div>
    {!D ? <div className="se-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>⏳ جارٍ التحميل…</div> : !L.length ? <div className="se-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b", lineHeight: 2 }}>لا توجد تقييمات بعد.<br />انسخ الرابط أو أرسله للمشرف عبر واتساب بعد زيارته.</div> : <>
      <div className="se-k"><div><b>{ar(L.length)}</b><small>تقييم مستلم</small></div><div><b style={{ color: "#0f766e" }}>{ar(all.toFixed(2))}</b><small>المتوسط العام من ٥ • {lvl(all)}</small></div><div><b style={{ fontSize: 16 }}>{ranked[0].ic} {ranked[0].t}</b><small>الأعلى تقييماً</small></div><div><b style={{ fontSize: 16 }}>{ranked[ranked.length - 1].ic} {ranked[ranked.length - 1].t}</b><small>الأولى بالتحسين</small></div></div>
      <div className="se-card"><h3 className="se-h">📊 متوسط كل معيار <button className="se-btn sm" style={{ marginInlineStart: "auto" }} onClick={() => print(L)}>🖨️ تقرير شامل</button></h3>
        {ranked.map(c => <div key={c.k} className="se-bar"><span className="n">{c.ic} {c.t}</span><span className="t"><i style={{ width: c.a * 20 + "%", background: RC[Math.round(c.a)] }} /></span><span className="v">{ar(c.a.toFixed(1))}</span></div>)}
        {words.length > 0 && <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 7, alignItems: "center" }}><b style={{ fontSize: 13, color: "#0b2545" }}>💬 المدرسة في كلمة:</b>{words.map(([t, c]) => <span key={t} className="se-pill" style={{ background: "#fef3c7", color: "#0b2545", fontSize: 12 + Math.min(c, 5) }}>{t}{c > 1 ? ` ×${ar(c)}` : ""}</span>)}</div>}</div>
      <div className="se-card"><h3 className="se-h">🗂️ التقييمات</h3>
        {L.map(x => <div key={x.id} className="se-it"><div className="se-ih" onClick={() => setOp(op === x.id ? "" : x.id)}><b>{x.n}</b>{x.sp && <small style={{ fontWeight: 800, color: "#64748b" }}>{x.sp}</small>}<span className="se-pill" style={{ background: "#eef2ff", color: "#3730a3" }}>{x.vt}</span><small style={{ fontWeight: 800, color: "#64748b" }}>{x.dt}</small>
          <span className="se-pill" style={{ marginInlineStart: "auto", background: RC[Math.round(x.av)], color: "#fff" }}>{lvl(x.av)} • {ar(x.av.toFixed(1))}</span><span>{op === x.id ? "▲" : "▼"}</span></div>
          {op === x.id && <div style={{ padding: "8px 14px 14px" }}>
            {(x.w || []).length > 0 && <div style={{ marginBottom: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>{x.w.map(t => <span key={t} className="se-pill" style={{ background: "#fef3c7", color: "#0b2545" }}>{t}</span>)}</div>}
            {SE_CRIT.map(c => <div key={c.k} className="se-bar"><span className="n">{c.ic} {c.t}</span><span style={{ color: "#f5b301", letterSpacing: 1, direction: "ltr" }}>{"★".repeat(+x.r[c.k] || 0)}<span style={{ color: "#e2e8f0" }}>{"★".repeat(5 - (+x.r[c.k] || 0))}</span></span><span className="v" style={{ width: 70 }}>{RL[+x.r[c.k] || 0]}</span></div>)}
            {[["op", "الرأي العام"], ["tch", "جهد المعلمين"], ["st", "نقاط القوة"], ["im", "فرص التحسين"], ["sg", "المقترحات"]].filter(([k]) => x[k]).map(([k, l]) => <div key={k} className="se-q"><b>{l}</b>{x[k]}</div>)}
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}><button className="se-btn sm" onClick={() => print([x])}>🖨️ طباعة</button><button className="se-btn sm red" onClick={() => del(x.id)}>🗑 حذف</button></div></div>}</div>)}</div></>}
  </div>;
}
