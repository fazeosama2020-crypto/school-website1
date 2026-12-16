import React, { useState, useEffect } from "react";

// ═══ 🏆 لوحة التميز + شهادة الشكر في حساب المعلم ═══
const AD = "٠١٢٣٤٥٦٧٨٩";
const ar = v => String(v == null ? "" : v).replace(/\d/g, d => AD[d]);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hm = m => m == null ? "—" : `${ar(Math.floor(m / 60))}:${ar(String(Math.round(m % 60)).padStart(2, "0"))}`;
const lvC = v => v == null ? "#64748b" : v >= 95 ? "#15803d" : v >= 90 ? "#0f766e" : v >= 80 ? "#1d4ed8" : v >= 70 ? "#b45309" : "#b91c1c";
const MED = [["🥇", "المركز الأول", "#d4a017", "#fef3c7"], ["🥈", "المركز الثاني", "#64748b", "#f1f5f9"], ["🥉", "المركز الثالث", "#b45309", "#ffedd5"]];
export const EXC_MIN = 90; // أقل مؤشر يستحق التكريم

const CSS = `.ex{font-family:'Cairo','Tajawal',sans-serif;color:#0f172a;direction:rtl}.ex *{box-sizing:border-box}
.ex-hero{border-radius:28px;padding:20px;color:#fff;background:radial-gradient(circle at 85% 10%,rgba(212,160,23,.45),transparent 42%),radial-gradient(circle at 10% 90%,rgba(45,212,191,.22),transparent 40%),linear-gradient(135deg,#0b2545,#13315c 55%,#0f4c5c);box-shadow:0 26px 48px -30px #0b2545;display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.ex-ring{--v:0;width:150px;height:150px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#facc15 calc(var(--v)*1%),rgba(255,255,255,.13) 0);flex:none}.ex-ring>div{width:122px;height:122px;border-radius:50%;background:#0b2545;display:grid;place-items:center;text-align:center;line-height:1.15}.ex-ring b{font-size:34px;font-weight:900;color:#fde68a}.ex-ring small{display:block;font-size:11.5px;font-weight:800;opacity:.8}
.ex-pt{display:grid;gap:7px;flex:1;min-width:240px}.ex-pt div{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800}.ex-pt .n{width:170px}.ex-pt .t{flex:1;height:10px;border-radius:999px;background:rgba(255,255,255,.14);overflow:hidden}.ex-pt .t i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#facc15,#fde68a)}
.ex-live{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.13);border-radius:999px;padding:4px 12px;font-size:12px;font-weight:800}.ex-live i{width:8px;height:8px;border-radius:50%;background:#4ade80;animation:exp 1.6s infinite}@keyframes exp{0%{box-shadow:0 0 0 0 rgba(74,222,128,.7)}70%{box-shadow:0 0 0 8px rgba(74,222,128,0)}100%{box-shadow:0 0 0 0 rgba(74,222,128,0)}}
.ex-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 10px;align-items:center}.ex-t{font-family:inherit;font-weight:900;font-size:14px;border:1.5px solid #cbd5e1;background:#fff;color:#334155;border-radius:14px;padding:9px 18px;cursor:pointer}.ex-t.on{background:#0b2545;color:#fde68a;border-color:#0b2545}
.ex-card{background:#fff;border:1px solid #e2e8f0;border-radius:24px;padding:16px;margin-bottom:12px;box-shadow:0 16px 32px -30px #0b2545}.ex-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 12px;font-size:17px;font-weight:900;color:#0b2545}.ex-h small{font-size:12px;font-weight:700;color:#64748b}
.ex-pod{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.ex-p{position:relative;border-radius:22px;padding:16px;text-align:center;border:2px solid var(--c);background:linear-gradient(180deg,var(--bg),#fff 70%);overflow:hidden}.ex-p .m{font-size:46px;line-height:1}.ex-p b{display:block;font-size:17px;font-weight:900;margin-top:4px;color:#0b2545}.ex-p .s{font-size:30px;font-weight:900;color:var(--c)}.ex-p .d{font-size:12px;font-weight:800;color:#64748b;line-height:1.8}
.ex-p.first{transform:translateY(-6px);box-shadow:0 20px 34px -22px #d4a017}.ex-p:after{content:"";position:absolute;top:-40px;left:-40px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.7),transparent 65%)}
.ex-btn{font-family:inherit;font-weight:900;font-size:12.5px;border:0;border-radius:11px;padding:7px 13px;cursor:pointer;background:linear-gradient(135deg,#c9a227,#e6c65a);color:#0b2545;margin-top:8px}
.ex-tb{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}.ex-tb th{background:#0b2545;color:#fde68a;padding:8px 6px;font-weight:900;white-space:nowrap}.ex-tb th:first-child{border-radius:0 10px 0 0}.ex-tb th:last-child{border-radius:10px 0 0 0}.ex-tb td{padding:7px 6px;border-bottom:1px solid #f1f5f9;text-align:center;font-weight:700}.ex-tb td:nth-child(2){text-align:right}.ex-tb tr.top td{background:#fffbeb}
.ex-note{font-size:12px;font-weight:700;color:#64748b;line-height:1.9}
.ex-cert{position:relative;border-radius:24px;padding:22px 18px;text-align:center;background:radial-gradient(circle at 50% 35%,#fffdf5,#f7efd9);border:3px solid #c9a227;box-shadow:0 24px 44px -26px #a17c0f,inset 0 0 0 6px #fffdf5,inset 0 0 0 7px #0d4f3c;overflow:hidden;margin-bottom:12px;color:#1e293b}
.ex-cert:before,.ex-cert:after{content:"";position:absolute;width:70px;height:70px;border:2px solid #c9a227}.ex-cert:before{top:12px;right:12px;border-left:0;border-bottom:0}.ex-cert:after{bottom:12px;left:12px;border-right:0;border-top:0}
.ex-cert .k{font-size:13px;font-weight:900;color:#a8874a;letter-spacing:3px}.ex-cert h3{margin:2px 0;font-family:'Amiri','Cairo',serif;font-size:38px;color:#0d4f3c;font-weight:700}.ex-cert .nm{display:inline-block;font-size:26px;font-weight:900;color:#12305a;border-bottom:2px solid #c9a227;padding:0 18px;margin:6px 0}
.ex-cert p{margin:6px auto;max-width:620px;font-size:15.5px;font-weight:700;line-height:2}.ex-cert .md{font-size:56px;line-height:1;animation:exb 2.4s ease-in-out infinite}@keyframes exb{50%{transform:translateY(-5px) scale(1.05)}}
.ex-cert .row{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:8px}.ex-cert .row span{background:#fff;border:1px solid #ecdcb0;border-radius:999px;padding:4px 12px;font-size:12.5px;font-weight:800;color:#0b2545}
.ex-conf{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(#d4a017 1.5px,transparent 1.6px),radial-gradient(#0f766e 1.5px,transparent 1.6px);background-size:46px 46px,62px 62px;background-position:0 0,20px 30px;opacity:.18}`;

const certHtml = (api, x, kind, d, sig, stamp) => { const md = MED[x.rank - 1] || MED[0]; const who = kind === "A" ? "الإداري" : "المعلم";
  return `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>شهادة شكر — ${esc(x.n)}</title><link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700;800&family=Amiri:wght@400;700&display=swap" rel="stylesheet"><style>
@page{size:A4 landscape;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{margin:0;font-family:'Noto Kufi Arabic',Tahoma,sans-serif}
.c{width:297mm;height:210mm;position:relative;background:radial-gradient(circle at 50% 40%,#fffdf5,#f7f1e1);overflow:hidden}.f{position:absolute;inset:8mm;border:3px solid #a8874a;border-radius:6px}.f2{position:absolute;inset:11mm;border:1px solid #0d4f3c;border-radius:4px}
.in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:3mm;padding:0 30mm}.hd{position:absolute;top:16mm;right:24mm;font-size:11pt;font-weight:700;color:#12305a;line-height:1.8;text-align:center}.lg{position:absolute;top:14mm;left:24mm;height:26mm}
.md{font-size:40pt;line-height:1}.rk{font-size:13pt;font-weight:800;color:${md[2]}}h1{margin:0;font-family:'Amiri',serif;font-size:44pt;color:#0d4f3c}h2{margin:0;font-size:13pt;color:#a8874a;letter-spacing:4px}
.t{font-family:'Amiri',serif;font-size:19pt;line-height:1.9;color:#1e293b}.n{font-size:25pt;font-weight:800;color:#12305a;border-bottom:2px solid #a8874a;padding:0 10mm}
.sg{position:absolute;bottom:16mm;left:28mm;text-align:center;font-weight:700;color:#12305a;font-size:12pt;line-height:1.8}.sg img.s{height:16mm;display:block;margin:0 auto}.st{position:absolute;bottom:14mm;left:80mm;height:30mm;opacity:.9;transform:rotate(-8deg)}.dt{position:absolute;bottom:18mm;right:28mm;text-align:center;font-size:11pt;color:#475569;line-height:1.9}
</style></head><body><div class="c"><div class="f"></div><div class="f2"></div><div class="hd">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.region || "")}<br>${esc(api.school || "")}</div>${api.moeLogo ? `<img class="lg" src="${api.moeLogo}" onerror="this.style.display='none'">` : ""}
<div class="in"><div class="md">${md[0]}</div><h2>شهادة</h2><h1>شكر وتقدير</h1><div class="t">تتقدم إدارة ${esc(api.school || "المدرسة")} بخالص الشكر والتقدير ${kind === "A" ? "للأستاذ الفاضل" : "للأستاذ الفاضل"}</div><div class="n">${esc(x.n)}</div>
<div class="t">لتميّزه بوصفه ${who} المتميز ${d.per === "d" ? `ليوم ${esc(d.lbl)} ${esc(api.maHijri(api.maDate(d.f)) || "")}` : `في ${esc(d.lbl)}`} — <b class="rk">${md[1]}</b><br>بمؤشر انضباط ${ar(x.score)}٪ ${x.late ? "" : "دون أي تأخر"}، سائلين الله له دوام التوفيق والسداد</div></div>
<div class="dt">صدرت في ${esc(api.maHijri(new Date()) || "")}</div>${stamp ? `<img class="st" src="${stamp}">` : ""}<div class="sg">مدير المدرسة${sig ? `<img class="s" src="${sig}">` : "<br><br>"}${esc(api.mgr || "")}</div>
</div><script>(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>print(),700))</script></body></html>`; };
const printCert = async (api, x, kind, d) => { const [sig, stamp] = await Promise.all([api.mgrSig ? api.mgrSig() : "", api.stamp ? api.stamp() : ""]); api.print(certHtml(api, x, kind, d, sig, stamp)); };

function Podium({ L, kind, d, api }) {
  const top = L.filter(x => x.rank <= 3 && x.score >= EXC_MIN && !x.abs).slice(0, 3);
  if (!top.length) return <div className="ex-note">لا يوجد من بلغ معيار التميز ({ar(EXC_MIN)}٪ فأكثر دون غياب) في هذه الفترة بعد.</div>;
  return <div className="ex-pod">{top.map(x => { const m = MED[x.rank - 1] || MED[2]; return <div key={x.n} className={`ex-p ${x.rank === 1 ? "first" : ""}`} style={{ "--c": m[2], "--bg": m[3] }}>
    <div className="m">{m[0]}</div><b>{x.n}</b><div className="s">{ar(x.score)}٪</div>
    <div className="d">{m[1]}{x.arr != null ? ` • متوسط الحضور ${hm(x.arr)}` : ""}<br />تأخر {ar(x.late)} د • خروج مبكر {ar(x.early)} د</div>
    <button className="ex-btn" onClick={() => printCert(api, x, kind, d)}>🏅 طباعة الشهادة</button></div>; })}</div>;
}
function Table({ L, kind }) {
  if (!L.length) return <div className="ex-note">لا توجد بيانات للفترة.</div>;
  return <div style={{ overflow: "auto", maxHeight: 520 }}><table className="ex-tb"><thead><tr><th>الترتيب</th><th>{kind === "A" ? "الإداري" : "المعلم"}</th><th>المؤشر</th>{kind === "T" && <><th>حضوري</th><th>الحصص</th><th>الطابور</th><th>التحضير</th></>}<th>غياب</th><th>تأخر (د)</th><th>خروج مبكر (د)</th><th>متوسط الحضور</th></tr></thead>
    <tbody>{L.map(x => <tr key={x.n + x.rank} className={x.rank <= 3 && x.score >= EXC_MIN && !x.abs ? "top" : ""}><td><b>{x.rank <= 3 && x.score >= EXC_MIN && !x.abs ? MED[x.rank - 1][0] : ar(x.rank)}</b></td><td>{x.n}</td><td style={{ color: lvC(x.score), fontWeight: 900 }}>{ar(x.score)}٪</td>
      {kind === "T" && ["hd", "tt", "asm", "pr"].map(k => <td key={k} style={{ color: lvC(x.C[k]) }}>{x.C[k] == null ? "—" : ar(x.C[k]) + "٪"}</td>)}
      <td style={{ color: x.abs ? "#dc2626" : "" }}>{ar(x.abs)}</td><td>{ar(x.late)}</td><td>{ar(x.early)}</td><td>{hm(x.arr)}</td></tr>)}</tbody></table></div>;
}

export function ExcelPage({ api }) {
  const [per, setPer] = useState("d"); const [D, setD] = useState({}); const [at, setAt] = useState(0);
  useEffect(() => { let a = true; const go = f => Promise.all([api.excCompute("d", f), api.excCompute("w", f)]).then(([d, w]) => { if (a) { setD({ d, w }); setAt(Date.now()); } }).catch(() => {});
    go(true); const iv = setInterval(() => { if (!document.hidden) go(true); }, 20000); return () => { a = false; clearInterval(iv); }; }, []);
  const d = D[per], w = D.w;
  return <div className="ex" dir="rtl"><style>{CSS}</style>
    <div className="ex-hero"><div className="ex-ring" style={{ "--v": w && w.school || 0 }}><div><span><b>{w && w.school != null ? ar(w.school) : "…"}</b><small>٪ معدل إنجاز المدرسة</small></span></div></div>
      <div style={{ flex: 1, minWidth: 240 }}><div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><b style={{ fontSize: 22 }}>🏆 لوحة التميز</b><span className="ex-live" style={{ marginInlineStart: "auto" }}><i />يتحدث كل ٢٠ ثانية{at ? ` • ${new Date(at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}` : ""}</span></div>
        <div style={{ fontSize: 13, fontWeight: 700, opacity: .85, margin: "4px 0 10px" }}>معدل الإنجاز الأسبوعي للمدرسة — {w ? `${w.lbl} (${w.f} ← ${w.t})` : "…"}</div>
        <div className="ex-pt">{(w && w.parts || []).map(([ic, l, v]) => <div key={l}><span className="n">{ic} {l}</span><span className="t"><i style={{ width: v + "%" }} /></span><b style={{ width: 54, textAlign: "left" }}>{ar(v)}٪</b></div>)}</div></div></div>
    <div className="ex-tabs">{[["d", "☀️ الأفضل اليوم"], ["w", "📅 الأفضل هذا الأسبوع"]].map(([k, l]) => <button key={k} className={`ex-t ${per === k ? "on" : ""}`} onClick={() => setPer(k)}>{l}</button>)}
      {d && <span className="ex-note" style={{ marginInlineStart: "auto" }}>{d.per === "d" ? `اليوم المحتسب: ${d.lbl} ${d.f}` : `${d.lbl}: ${d.f} ← ${d.t}`}{!d.ok ? " • ⚠️ لم يُرفع ملف حضوري لهذه الفترة" : ""}</span>}</div>
    {!d ? <div className="ex-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>⏳ جارٍ الحساب الدقيق للترتيب…</div> : <>
      <div className="ex-card"><h3 className="ex-h">👨‍🏫 أفضل المعلمين {d.per === "d" ? "اليوم" : "هذا الأسبوع"} <small>{ar(d.T.length)} معلماً • متوسط المؤشر {d.avgT == null ? "—" : ar(d.avgT) + "٪"}</small></h3><Podium L={d.T} kind="T" d={d} api={api} /></div>
      <div className="ex-card"><h3 className="ex-h">🗂️ أفضل الإداريين {d.per === "d" ? "اليوم" : "هذا الأسبوع"} <small>من سجلات حضوري • {ar(d.A.length)}</small></h3><Podium L={d.A} kind="A" d={d} api={api} /></div>
      <div className="ex-card"><h3 className="ex-h">📋 ترتيب المعلمين الكامل</h3><Table L={d.T} kind="T" /></div>
      <div className="ex-card"><h3 className="ex-h">📋 ترتيب الإداريين الكامل</h3><Table L={d.A} kind="A" /></div>
      <div className="ex-card ex-note">🎯 <b>طريقة الترتيب الدقيقة:</b> المؤشر الشامل (الحضور والانصراف من حضوري ٣٠٪ • الانضباط في الحصص ٣٠٪ • الطابور ٢٠٪ • التحضير ٢٠٪)، وعند التساوي: الأقل غياباً ← الأقل دقائق تأخر (حضوري + الحصص) ← الأقل خروجاً مبكراً ← الأقل ملاحظات ← الأبكر في متوسط وقت الحضور الفعلي ← الأكثر ملاحظات إيجابية. التكريم لمن بلغ {ar(EXC_MIN)}٪ فأكثر دون غياب. «اليوم» = آخر يوم رُفع له ملف حضوري، حتى لا يُكرَّم أحد قبل اكتمال البيانات. الإداريون = موظفو حضوري غير المسندة لهم حصص.</div>
    </>}
  </div>;
}

// ── شهادة الشكر في حساب المعلم/الإداري ──
export function ExcCert({ api, me, pop }) {
  const [R, setR] = useState([]); const [show, setShow] = useState(false);
  useEffect(() => { let a = true; const go = () => Promise.all([api.excCompute("d"), api.excCompute("w")]).then(([d, w]) => { if (!a) return; const out = [];
      [d, w].forEach(P => { if (!P || !P.ok) return; [["T", P.T], ["A", P.A]].forEach(([kind, L]) => { const x = L.find(y => api.cvNorm(y.n) === api.cvNorm(me.name)) || L.find(y => api.cvMatch(me.name, { a: { name: y.n } }) === "a");
        if (x && x.rank <= 3 && x.score >= EXC_MIN && !x.abs && !out.some(o => o.P === P)) out.push({ x, kind, P }); }); }); setR(out);
      if (pop && out.length) { const k = "exc-pop:" + out.map(o => o.P.per + o.P.f + o.x.rank).join("|"); try { if (!localStorage.getItem(k)) { localStorage.setItem(k, "1"); setShow(true); } } catch { setShow(true); } } }).catch(() => {});
    go(); const iv = setInterval(() => { if (!document.hidden) go(); }, 60000); return () => { a = false; clearInterval(iv); }; }, [me && me.name]);
  if (!R.length) return null;
  const one = (x, kind, P, big) => { const m = MED[x.rank - 1] || MED[0]; return <div key={P.per} className="ex-cert" style={big ? { maxWidth: 680, margin: "0 auto" } : undefined}><div className="ex-conf" />
    <div className="md">{m[0]}</div><div className="k">شهادة</div><h3>شكر وتقدير</h3>
    <p>تتقدم إدارة {api.school || "المدرسة"} بخالص الشكر والتقدير للأستاذ الفاضل</p><div className="nm">{x.n}</div>
    <p>لتميّزك بوصفك {kind === "A" ? "الإداري" : "المعلم"} المتميز {P.per === "d" ? `ليوم ${P.lbl} ${api.maHijri(api.maDate(P.f)) || ""}` : `في ${P.lbl}`} — <b style={{ color: m[2] }}>{m[1]}</b> 🌟<br />شكراً لعطائك وانضباطك، أنت قدوة لزملائك وطلابك</p>
    <div className="row"><span>المؤشر {ar(x.score)}٪</span><span>تأخر {ar(x.late)} د</span><span>خروج مبكر {ar(x.early)} د</span>{x.arr != null && <span>متوسط حضورك {hm(x.arr)}</span>}</div>
    <button className="ex-btn" style={{ fontSize: 14, padding: "9px 18px", marginTop: 12 }} onClick={() => printCert(api, x, kind, P)}>🖨️ طباعة / حفظ الشهادة</button></div>; };
  return <div className="ex" dir="rtl"><style>{CSS}</style>{R.map(({ x, kind, P }) => one(x, kind, P))}
    {show && <div onClick={() => setShow(false)} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(2,6,23,.72)", overflow: "auto", padding: "5vh 12px", backdropFilter: "blur(3px)" }}><div onClick={e => e.stopPropagation()}>
      <div style={{ textAlign: "center", color: "#fde68a", fontWeight: 900, fontSize: 20, marginBottom: 10 }}>🎉 مبارك! أنت من المتميزين</div>{one(R[0].x, R[0].kind, R[0].P, 1)}
      <div style={{ textAlign: "center" }}><button className="ex-btn" style={{ background: "#fff", fontSize: 15, padding: "10px 26px" }} onClick={() => setShow(false)}>شكراً 🌟</button></div></div></div>}</div>;
}
