// ══════════════════════════════════════════════════════════════════
// 🎓 الزيارات الصفية — المشرف التربوي
//   المدير يُنشئ رابطًا خاصًا لكل مشرف ← المشرف يفتحه دون حساب، يختار المعلم ويقيّمه بنموذج الملاحظة الصفية نفسه،
//   ويكتب تعليقًا على كل قسم وتغذية راجعة، ويوقّع إلكترونيًا ← تصل للمعلم في بوابته فيوقّع بالاطلاع ويرد ← تُطبع
//   school-sv-cfg/sup/{tok} = {name, title, at, off}
//   school-sv/{id} = {id, tok, sup, supT, ti, tn, subj, ck, date, per, obs:{i{n}:{lv,e:{e1..},nt}}, gc:{gi:txt}, str, imp, fb, rec, sig, sAt, st:"draft"|"sent", ack:{sig,at,reply}}
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useRef, useState } from "react";

const NV = "school-sv", NCFG = "school-sv-cfg";
const NAVY = "#0b2545", GOLD = "#c9a227", TEAL = "#0f766e";
const ORD = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة"];
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => Array.isArray(v) ? v.filter(x => x != null) : v && typeof v === "object" ? Object.values(v).filter(x => x != null) : [];
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nrm = s => String(s || "").replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
const clean = n => String(n || "").replace(/\s*\(.*?\)\s*/g, "").trim();
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const dkey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const hDate = k => { try { return new Date(k + "T12:00:00").toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }); } catch { return k; } };
const gDay = k => { try { return new Date(k + "T12:00:00").toLocaleDateString("ar-SA", { weekday: "long" }); } catch { return ""; } };
const when = ms => { try { const d = new Date(ms); return d.toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" }); } catch { return ""; } };
const sameName = (a, b) => { const A = nrm(clean(a)).split(" ").filter(w => w !== "بن"), B = nrm(clean(b)).split(" ").filter(w => w !== "بن"); if (!A.length || !B.length) return false; if (A.join(" ") === B.join(" ")) return true; return A.length > 1 && B.length > 1 && A[0] === B[0] && A[A.length - 1] === B[B.length - 1]; };

// ── مساعدات النموذج (النموذج نفسه يأتي من الموقع: api.OB_FORM / api.OB_LV)
// الزيارات الجديدة تُرصد باستمارة الزيارة الصفية المعتمدة EA-PS-S-003 (v.f = 3)؛ الزيارات السابقة تبقى بنموذجها
const fOf = (api, v) => (+obj(v).f === 3 && api.S3_FORM) ? api.S3_FORM : api.OB_FORM;
const noOf = it => it.n > 100 ? it.n - 100 : it.n;
const itemsOf = F => F.flatMap((g, gi) => g.items.map(it => ({ ...it, gi })));
const itOf = (v, n) => obj(obj(v.obs)["i" + n]);
const evOn = (v, n) => Object.keys(obj(itOf(v, n).e)).filter(k => itOf(v, n).e[k]).map(k => +k.slice(1)).sort((a, b) => a - b);
const avgOf = (v, F) => { const L = itemsOf(F).map(it => +itOf(v, it.n).lv || 0).filter(Boolean); return L.length ? L.reduce((a, b) => a + b, 0) / L.length : null; };
const lvOfAvg = a => a == null ? null : a >= 3.5 ? 4 : a >= 2.5 ? 3 : a >= 1.5 ? 2 : 1;
const prog = (v, F) => itemsOf(F).filter(it => itOf(v, it.n).lv).length;

const CSS = `.sv{direction:rtl;font-family:Tajawal,system-ui,sans-serif;color:#0f172a;display:grid;gap:12px}.sv *{box-sizing:border-box}
.sv-hero{border-radius:22px;padding:16px 18px;color:#fff;background:radial-gradient(circle at 12% 10%,rgba(201,162,39,.45),transparent 42%),linear-gradient(135deg,#0b2545,#1e3a8a 55%,#0f766e);border-bottom:4px solid #c9a227}
.sv-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px 14px;box-shadow:0 2px 10px rgba(15,23,42,.04)}
.sv-btn{font:inherit;font-weight:800;border-radius:11px;border:1px solid #cbd5e1;background:#fff;color:#0b2545;padding:7px 13px;cursor:pointer;white-space:nowrap}.sv-btn.p{background:#0b2545;color:#fff;border-color:#0b2545}.sv-btn.g{background:#c9a227;border-color:#c9a227;color:#0b2545}.sv-btn.t{background:#0f766e;border-color:#0f766e;color:#fff}.sv-btn.r{color:#b91c1c;border-color:#fca5a5}.sv-btn.s{padding:4px 10px;font-size:12.5px}.sv-btn:disabled{opacity:.5;cursor:not-allowed}
.sv-inp{font:inherit;border:1px solid #cbd5e1;border-radius:10px;padding:7px 10px;width:100%;background:#fff}.sv-inp:focus{outline:2px solid #c9a227;border-color:#c9a227}
.sv-ta{font:inherit;border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;width:100%;min-height:64px;resize:vertical;line-height:1.8}
.sv-g{border:1.5px solid #e2e8f0;border-radius:16px;overflow:hidden}.sv-g>.hd{display:flex;gap:8px;align-items:center;padding:9px 12px;background:linear-gradient(90deg,#eef2ff,#fff);font-weight:900;color:#1e3a8a}
.sv-it{border-top:1px dashed #e2e8f0;padding:10px 12px;display:grid;gap:7px}
.sv-lv{display:flex;gap:5px;flex-wrap:wrap}.sv-lv button{font:inherit;font-size:12.5px;font-weight:800;border-radius:999px;border:1.5px solid #cbd5e1;background:#fff;padding:4px 11px;cursor:pointer}
.sv-ev{display:grid;gap:3px}.sv-ev label{display:flex;gap:7px;align-items:flex-start;font-size:12.8px;font-weight:600;line-height:1.6;color:#334155;cursor:pointer}
.sv-pill{display:inline-flex;align-items:center;gap:3px;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:800;white-space:nowrap}
.sv-note{font-size:12.5px;color:#64748b;font-weight:700;line-height:1.7}
.sv-gc{background:#fffbeb;border-top:1px solid #fde68a;padding:9px 12px}
.sv-sig canvas{touch-action:none;width:100%;height:150px;background:#fff;border:1.5px solid #94a3b8;border-radius:12px}
.sv-t{width:100%;border-collapse:collapse;font-size:13px}.sv-t th{background:#0b2545;color:#fff;padding:6px;font-weight:800}.sv-t td{border-bottom:1px solid #e2e8f0;padding:7px 6px}`;

function SigPad({ onSave, onCancel, busy, label = "✍️ اعتماد التوقيع" }) {
  const c = useRef(null), dr = useRef(false), last = useRef(null); const [has, setHas] = useState(false);
  useEffect(() => { const cv = c.current, r = cv.getBoundingClientRect(), k = window.devicePixelRatio || 1; cv.width = r.width * k; cv.height = r.height * k; const x = cv.getContext("2d"); x.scale(k, k); x.lineWidth = 2.4; x.lineCap = "round"; x.strokeStyle = NAVY; }, []);
  const pt = e => { const r = c.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  return <div className="sv-sig"><canvas ref={c} onPointerDown={e => { e.preventDefault(); c.current.setPointerCapture(e.pointerId); dr.current = true; last.current = pt(e); }} onPointerMove={e => { if (!dr.current) return; const p = pt(e), x = c.current.getContext("2d"); x.beginPath(); x.moveTo(...last.current); x.lineTo(...p); x.stroke(); last.current = p; setHas(true); }} onPointerUp={() => { dr.current = false; }} />
    <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}><button className="sv-btn t" disabled={!has || busy} onClick={() => { const cv = c.current, o = document.createElement("canvas"); o.width = 360; o.height = Math.round(360 * cv.height / cv.width); const g = o.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, o.width, o.height); g.drawImage(cv, 0, 0, o.width, o.height); onSave(o.toDataURL("image/png")); }}>{busy ? "⏳" : label}</button>
      <button className="sv-btn" onClick={() => { const cv = c.current; cv.getContext("2d").clearRect(0, 0, cv.width, cv.height); setHas(false); }}>مسح</button>{onCancel && <button className="sv-btn" onClick={onCancel}>إلغاء</button>}</div></div>;
}

// ══════════ الطباعة ══════════
export function svPrint(api, v) {
  if (+obj(v).f === 3 && api.s3Html) { const w0 = window.open("", "_blank"); if (!w0) { alert("اسمح بالنوافذ المنبثقة للطباعة"); return; } w0.document.write(api.s3Html(v)); w0.document.close(); return; }
  const F = fOf(api, v), LV = api.OB_LV; const a = avgOf(v, F), L = lvOfAvg(a);
  const lv = l => l && LV[l] ? `<span class="pill" style="background:${LV[l][2]};color:${LV[l][1]}">${LV[l][0]}</span>` : "—";
  const w = window.open("", "_blank"); if (!w) { alert("اسمح بالنوافذ المنبثقة للطباعة"); return; }
  w.document.write(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>زيارة المشرف التربوي — ${esc(v.tn)}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:9mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Arial;font-size:11px;color:#0f172a;margin:0;line-height:1.6}
.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GOLD};padding-bottom:6px;margin-bottom:8px}.hd img{height:56px}.hd .r{font-weight:800;font-size:10.5px;line-height:1.55}
h1{text-align:center;color:${NAVY};font-size:17px;margin:4px 0}h2{font-size:12.5px;color:#fff;background:${NAVY};padding:4px 10px;border-radius:6px;margin:8px 0 4px}
table{width:100%;border-collapse:collapse}td,th{border:1px solid #94a3b8;padding:4px 6px;vertical-align:top}th{background:#e2e8f0}td.k{background:#f8fafc;font-weight:800;width:15%;color:${NAVY}}
.pill{display:inline-block;border-radius:9px;padding:0 7px;font-weight:800;font-size:10px}.gc{background:#fffbeb;font-size:10.5px}.ev{font-size:9.6px;color:#334155}
.sg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px;text-align:center;font-weight:800;break-inside:avoid}.sg>div{border:1px solid #cbd5e1;border-radius:8px;padding:6px;min-height:86px}.sg img{height:46px;display:block;margin:4px auto}
.box{border:1px solid #cbd5e1;border-radius:6px;padding:6px 8px;white-space:pre-wrap;min-height:30px}</style></head><body>
<div class="hd"><div class="r">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.region || "الإدارة العامة للتعليم بمحافظة جدة")}<br>${esc(api.school || "")}</div><div style="text-align:center"><h1>استمارة الزيارة الصفية — المشرف التربوي</h1><div style="font-weight:800;color:${GOLD}">${esc(v.sup)}${v.supT ? " — " + esc(v.supT) : ""}</div></div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div>
<table><tr><td class="k">المعلم</td><td><b>${esc(v.tn)}</b></td><td class="k">المادة</td><td>${esc(v.subj || "")}</td></tr><tr><td class="k">الفصل</td><td>${esc(v.ck ? api.maClassName(v.ck) : "")}</td><td class="k">اليوم والتاريخ</td><td>${gDay(v.date)} ${hDate(v.date)}${v.per !== "" && v.per != null ? ` • الحصة ${ORD[+v.per] || ""}` : ""}</td></tr><tr><td class="k">التقدير العام</td><td colspan="3">${lv(L)} ${a != null ? `<b>(${ar(a.toFixed(2))} من ٤)</b>` : ""}</td></tr></table>
${F.map((g, gi) => `<h2>${g.ic || ""} ${esc(g.t)}</h2><table><tr><th style="width:52%">المؤشر</th><th style="width:18%">مستوى التحقق</th><th>الشواهد المتحققة والملاحظة</th></tr>${g.items.map(it => { const x = itOf(v, it.n); const E = evOn(v, it.n); return `<tr><td><b>${ar(it.n)}.</b> ${esc(it.t)}</td><td style="text-align:center">${lv(+x.lv)}</td><td class="ev">${E.map(i => "✓ " + esc(it.ev[i - 1] || "")).join("<br>")}${x.nt ? `<div style="color:#1e3a8a;font-weight:700">📝 ${esc(x.nt)}</div>` : ""}</td></tr>`; }).join("")}${obj(v.gc)[gi] ? `<tr><td colspan="3" class="gc"><b>تعليق المشرف على هذا القسم:</b> ${esc(v.gc[gi])}</td></tr>` : ""}</table>`).join("")}
<h2>أبرز جوانب القوة</h2><div class="box">${esc(v.str || "—")}</div>
<h2>جوانب تحتاج إلى تحسين</h2><div class="box">${esc(v.imp || "—")}</div>
<h2>التغذية الراجعة للمعلم</h2><div class="box">${esc(v.fb || "—")}</div>
<h2>التوصيات</h2><div class="box">${esc(v.rec || "—")}</div>
${obj(v.ack).reply ? `<h2>رد المعلم</h2><div class="box">${esc(v.ack.reply)}</div>` : ""}
<div class="sg"><div>المشرف التربوي<br>${esc(v.sup)}${v.sig ? `<img src="${v.sig}">` : ""}<small>${v.sAt ? when(v.sAt) : ""}</small></div><div>المعلم<br>${esc(v.tn)}${obj(v.ack).sig ? `<img src="${v.ack.sig}"><small>اطّلع ووقّع ${when(v.ack.at)}</small>` : "<br><br>.............."}</div><div>مدير المدرسة<br>${esc(api.principal || "")}<br><br>..............</div></div>
<script>window.onload=function(){setTimeout(function(){print()},700)}<\/script></body></html>`); w.document.close();
}

// ══════════ نموذج الزيارة (المشرف) ══════════
function VisitForm({ api, v0, T, sup, onClose }) {
  const LV = api.OB_LV; const [v, setV] = useState(v0); const F = fOf(api, v); const [open, setOpen] = useState(0); const [busy, setBusy] = useState(""); const [sign, setSign] = useState(false); const [q, setQ] = useState(""); const ch = useRef(false);
  const set = o => { setV(x => ({ ...x, ...o })); ch.current = true; };
  const sent = v.st === "sent";
  const teachers = useMemo(() => (T.T || []).map((n, ti) => ({ ti, n: clean(n) })).filter(x => x.n), [T]);
  const tInfo = ti => { const subj = new Set(), cks = new Set(); Object.entries(T.C || {}).forEach(([ck, G]) => arr(G).forEach(d => arr(d).forEach(c => { if (Array.isArray(c) && +c[1] === ti) { cks.add(ck); const s = (T.S || [])[c[0]]; if (s && !/احتياط/.test(s)) subj.add(s); } }))); return { subj: [...subj], cks: [...cks].sort() }; };
  const TI = v.ti != null && v.ti >= 0 ? tInfo(v.ti) : { subj: [], cks: [] };
  const bySubj = useMemo(() => { const M = {}; teachers.forEach(t => { const I = tInfo(t.ti); if (!I.cks.length && !I.subj.length) return; const k = I.subj[0] || "أخرى"; (M[k] = M[k] || []).push({ ...t, ...I }); }); return Object.entries(M).sort((a, b) => a[0] === "أخرى" ? 1 : b[0] === "أخرى" ? -1 : a[0].localeCompare(b[0], "ar")).map(([k, L]) => [k, L.sort((a, b) => a.n.localeCompare(b.n, "ar"))]); }, [teachers]);
  const setIt = (n, o) => set({ obs: { ...obj(v.obs), ["i" + n]: { ...itOf(v, n), ...o } } });
  const save = async (st, sig) => { if (v.ti == null || v.ti < 0) { alert("اختر المعلم"); return false; } setBusy("💾 جارٍ الحفظ…"); const o = { ...v, st: st || v.st || "draft", upd: Date.now(), at: v.at || Date.now(), ...(sig ? { sig, sAt: Date.now() } : {}) }; const ok = await api.maPut(`${NV}/${o.id}`, o); setBusy(""); if (ok === false) { alert("تعذّر الحفظ — تحقق من الاتصال"); return false; } setV(o); ch.current = false;
    if (st === "sent" && api.push) api.push({ to: { names: [o.tn], ti: [o.ti] }, title: "🎓 زيارة صفية من المشرف التربوي", body: `${o.sup}: اطّلع على التقييم والتغذية الراجعة ووقّع بالاطلاع`, url: "/#teacher:supv", by: o.sup });
    return true; };
  const P = prog(v, F), N = itemsOf(F).length; const a = avgOf(v, F); const L = lvOfAvg(a);
  return <div className="sv"><style>{CSS}</style>
    <div className="sv-hero"><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>🎓 زيارة صفية — المشرف التربوي: {sup.name}{+v.f === 3 ? " • استمارة الزيارة الصفية EA-PS-S-003" : ""}</div><b style={{ fontSize: 20 }}>{v.tn || "اختر المعلم"}</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{ar(P)} من {ar(N)} مؤشرًا{L ? ` • التقدير العام: ${LV[L][0]}` : ""}{sent ? " • ✅ أُرسلت للمعلم" : ""}{obj(v.ack).at ? " • ✍️ وقّع المعلم" : ""}</div></div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><button className="sv-btn" onClick={() => { if (ch.current && !window.confirm("لم تُحفظ التعديلات. الخروج؟")) return; onClose(true); }}>→ رجوع</button><span style={{ flex: 1 }} />{busy && <b style={{ color: TEAL }}>{busy}</b>}<button className="sv-btn" onClick={() => svPrint(api, v)}>🖨️ طباعة</button>{!sent && <><button className="sv-btn" disabled={!!busy} onClick={() => save("draft")}>💾 حفظ مسودة</button><button className="sv-btn g" disabled={!!busy} onClick={() => { if (v.ti == null || v.ti < 0) { alert("اختر المعلم"); return; } if (!P) { alert("قيّم المؤشرات أولًا"); return; } setSign(true); setTimeout(() => document.getElementById("sv-sign")?.scrollIntoView({ behavior: "smooth" }), 100); }}>✍️ التوقيع والإرسال للمعلم</button></>}</div>
    {sent && <div className="sv-card" style={{ background: "#ecfdf5", borderColor: "#a7f3d0", fontWeight: 800, color: "#065f46" }}>✅ أُرسلت الزيارة للمعلم بتوقيعك {v.sAt ? when(v.sAt) : ""}. {obj(v.ack).at ? `وقّع المعلم بالاطلاع ${when(v.ack.at)}.` : "بانتظار توقيع المعلم."}</div>}
    <fieldset disabled={sent} style={{ border: 0, margin: 0, padding: 0, display: "grid", gap: 12 }}>
      <div className="sv-card" style={{ display: "grid", gap: 8 }}><b style={{ color: NAVY }}>🗓️ بيانات الزيارة</b>
        {v.ti == null || v.ti < 0 ? <><input className="sv-inp" value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث بالاسم أو التخصص" />
          <div style={{ display: "grid", gap: 10 }}>{bySubj.map(([sb, L]) => { const F2 = L.filter(t => !q.trim() || nrm(t.n + " " + sb).includes(nrm(q))); if (!F2.length) return null; return <div key={sb}>
            <div style={{ fontWeight: 900, color: NAVY, fontSize: 13.5, borderBottom: `2px solid ${GOLD}`, paddingBottom: 3, marginBottom: 6 }}>📘 {sb} <span className="sv-note">({ar(F2.length)})</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,210px),1fr))", gap: 6 }}>{F2.map(t => <button key={t.ti} type="button" className="sv-card" style={{ cursor: "pointer", font: "inherit", textAlign: "right", padding: "8px 10px", display: "grid", gap: 2 }} onClick={() => { set({ ti: t.ti, tn: t.n, subj: t.subj[0] || "", ck: t.cks[0] || "" }); setQ(""); }}>
              <b style={{ fontSize: 13.5 }}>👤 {t.n}</b><span className="sv-note" style={{ fontSize: 11.5 }}>{t.subj.join("، ") || "—"}{t.cks.length ? ` • ${ar(t.cks.length)} فصول` : ""}</span></button>)}</div></div>; })}</div></>
          : <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ fontSize: 15 }}>👤 {v.tn}</b>{!sent && <button className="sv-btn s" onClick={() => set({ ti: -1, tn: "", subj: "", ck: "" })}>تغيير المعلم</button>}</div>}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 8 }}>
          <label className="sv-note">المادة<input className="sv-inp" list="sv-subj" value={v.subj || ""} onChange={e => set({ subj: e.target.value })} /><datalist id="sv-subj">{TI.subj.map(s => <option key={s} value={s} />)}</datalist></label>
          <label className="sv-note">الفصل<select className="sv-inp" value={v.ck || ""} onChange={e => set({ ck: e.target.value })}><option value="">—</option>{(TI.cks.length ? TI.cks : Object.keys(T.C || {}).sort()).map(ck => <option key={ck} value={ck}>{api.maClassName(ck)}</option>)}</select></label>
          <label className="sv-note">التاريخ<input type="date" className="sv-inp" value={v.date} onChange={e => set({ date: e.target.value })} /></label>
          <label className="sv-note">الحصة<select className="sv-inp" value={v.per ?? ""} onChange={e => set({ per: e.target.value })}><option value="">—</option>{ORD.map((o, i) => <option key={i} value={i}>{o}</option>)}</select></label></div></div>
      {F.map((g, gi) => { const done = g.items.filter(it => itOf(v, it.n).lv).length; const isO = open === gi;
        return <div key={gi} className="sv-g"><div className="hd" style={{ cursor: "pointer" }} onClick={() => setOpen(isO ? -1 : gi)}><span style={{ fontSize: 18 }}>{g.ic}</span><span style={{ flex: 1, fontSize: 13.5, lineHeight: 1.6 }}>{g.t}</span><span className="sv-pill" style={{ background: done === g.items.length ? "#dcfce7" : "#f1f5f9", color: done === g.items.length ? "#15803d" : "#64748b" }}>{ar(done)}/{ar(g.items.length)}</span>{obj(v.gc)[gi] ? <span title="يوجد تعليق">💬</span> : null}<span>{isO ? "▲" : "▼"}</span></div>
          {isO && <>{g.items.map(it => { const x = itOf(v, it.n); return <div key={it.n} className="sv-it">
            <b style={{ fontSize: 13.5, lineHeight: 1.7 }}>{ar(noOf(it))}. {it.t}</b>
            <div className="sv-lv">{[4, 3, 2, 1].map(l => <button key={l} type="button" style={+x.lv === l ? { background: LV[l][2], color: LV[l][1], borderColor: LV[l][1] } : null} onClick={() => setIt(it.n, { lv: +x.lv === l ? 0 : l })}>{LV[l][3]} {LV[l][0]}</button>)}</div>
            <div className="sv-ev">{it.ev.map((e, i) => <label key={i}><input type={it.one ? "radio" : "checkbox"} name={"ev" + it.n} checked={!!obj(x.e)["e" + (i + 1)]} onChange={() => setIt(it.n, { e: it.one ? { ["e" + (i + 1)]: true } : { ...obj(x.e), ["e" + (i + 1)]: !obj(x.e)["e" + (i + 1)] } })} />{e}</label>)}</div>
            <input className="sv-inp" style={{ fontSize: 13 }} value={x.nt || ""} placeholder="ملاحظة على المؤشر (اختياري)" onChange={e => setIt(it.n, { nt: e.target.value })} /></div>; })}
            <div className="sv-gc"><b style={{ fontSize: 13, color: "#92400e" }}>💬 تعليق المشرف على هذا القسم</b><textarea className="sv-ta" style={{ marginTop: 5, minHeight: 50 }} value={obj(v.gc)[gi] || ""} onChange={e => set({ gc: { ...obj(v.gc), [gi]: e.target.value } })} placeholder="ملاحظة عامة أو توجيه للمعلم في هذا القسم" /></div>
            {gi < F.length - 1 && <div style={{ padding: "6px 12px 10px" }}><button className="sv-btn s" onClick={() => setOpen(gi + 1)}>القسم التالي ←</button></div>}</>}
        </div>; })}
      <div className="sv-card" style={{ display: "grid", gap: 10 }}><b style={{ color: NAVY }}>📝 الخلاصة والتغذية الراجعة</b>
        {[["str", "🌟 أبرز جوانب القوة"], ["imp", "🔧 جوانب تحتاج إلى تحسين"], ["fb", "💬 التغذية الراجعة للمعلم (تصل إليه في بوابته)"], ["rec", "📌 التوصيات"]].map(([k, l]) => <label key={k} style={{ display: "grid", gap: 4, fontWeight: 800, fontSize: 13 }}>{l}<textarea className="sv-ta" value={v[k] || ""} onChange={e => set({ [k]: e.target.value })} /></label>)}</div>
    </fieldset>
    {!sent && sign && <div id="sv-sign" className="sv-card" style={{ borderTop: `4px solid ${GOLD}`, display: "grid", gap: 8 }}><b style={{ color: NAVY }}>✍️ توقيع المشرف التربوي — {sup.name}</b><div className="sv-note">وقّع بإصبعك أو بالفأرة، ثم اضغط اعتماد التوقيع. تُرسل الزيارة للمعلم ولا يمكن تعديلها بعد ذلك.</div>
      <SigPad busy={!!busy} label="✍️ اعتماد التوقيع وإرسال الزيارة" onCancel={() => setSign(false)} onSave={async d => { if (await save("sent", d)) setSign(false); }} /></div>}
    {sent && v.sig && <div className="sv-card" style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}><div><div className="sv-note">توقيع المشرف</div><img src={v.sig} alt="" style={{ height: 54 }} /></div>{obj(v.ack).sig && <div><div className="sv-note">توقيع المعلم بالاطلاع</div><img src={v.ack.sig} alt="" style={{ height: 54 }} /></div>}{obj(v.ack).reply && <div style={{ flex: 1, minWidth: 220 }}><div className="sv-note">رد المعلم</div><div style={{ fontWeight: 700 }}>{v.ack.reply}</div></div>}</div>}
  </div>;
}

// ══════════ صفحة المشرف (رابط خاص بلا حساب) ══════════
export function SupVisitPublic({ api, tok, onBack }) {
  const [sup, setSup] = useState(undefined); const [T, setT] = useState(null); const [L, setL] = useState(null); const [ed, setEd] = useState(null);
  const load = async () => { const all = obj(await api.maGet(NV)); setL(Object.values(all).filter(x => x && x.tok === tok).sort((a, b) => (b.upd || 0) - (a.upd || 0))); };
  useEffect(() => { (async () => { const s = await api.maGet(`${NCFG}/sup/${tok}`); setSup(s && !s.off ? s : null); if (s && !s.off) { setT(api.ttFresh(await api.maGet(api.TT_NODE))); load(); } })().catch(() => setSup(null)); }, []);
  const wrap = x => <div dir="rtl" style={{ minHeight: "100vh", background: "linear-gradient(180deg,#eef2ff,#f8fafc)", padding: "14px 12px 30px" }}><div style={{ maxWidth: 980, margin: "0 auto" }}>{x}</div></div>;
  if (sup === undefined) return wrap(<div className="sv"><style>{CSS}</style><div className="sv-card sv-note" style={{ textAlign: "center" }}>⏳</div></div>);
  if (!sup) return wrap(<div className="sv"><style>{CSS}</style><div className="sv-card" style={{ textAlign: "center", fontWeight: 800, color: "#991b1b" }}>🔒 الرابط غير صالح أو أُوقف. تواصل مع إدارة المدرسة للحصول على رابط جديد.</div>{onBack && <button className="sv-btn" onClick={onBack}>🏠 الرئيسية</button>}</div>);
  if (!T || !L) return wrap(<div className="sv"><style>{CSS}</style><div className="sv-card sv-note" style={{ textAlign: "center" }}>⏳ جارٍ التحميل…</div></div>);
  if (ed) return wrap(<VisitForm api={api} v0={ed} T={T} sup={sup} onClose={async () => { setEd(null); await load(); }} />);
  const nv = () => setEd({ id: uid("sv"), tok, sup: sup.name, supT: sup.title || "المشرف التربوي", ti: -1, tn: "", subj: "", ck: "", date: dkey(), per: "", obs: {}, gc: {}, st: "draft", f: api.S3_FORM ? 3 : 0 });
  return wrap(<div className="sv"><style>{CSS}</style>
    <div className="sv-hero"><div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>{api.logo && <img src={api.logo} alt="" style={{ height: 52, background: "#fff", borderRadius: 12, padding: 3 }} />}<div style={{ flex: 1 }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>{api.school}</div><b style={{ fontSize: 21 }}>🎓 الزيارات الصفية — المشرف التربوي</b><div style={{ fontSize: 13.5, fontWeight: 700 }}>مرحبًا أ/ {sup.name}{sup.title ? ` — ${sup.title}` : ""}</div></div><button className="sv-btn g" style={{ fontSize: 15, padding: "10px 18px" }} onClick={nv}>➕ زيارة جديدة</button></div></div>
    <div className="sv-card sv-note">اختر المعلم، وقيّم مؤشرات الملاحظة الصفية بالمستوى والشواهد، واكتب تعليقك على كل قسم والتغذية الراجعة، ثم وقّع إلكترونيًا لتصل الزيارة للمعلم في بوابته فيطّلع ويوقّع. يمكنك الحفظ مسودة والعودة لاحقًا من الرابط نفسه.</div>
    {!L.length ? <div className="sv-card sv-note" style={{ textAlign: "center" }}>لا توجد زيارات بعد — ابدأ بـ «➕ زيارة جديدة».</div> :
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,280px),1fr))", gap: 10 }}>{L.map(v => { const l = lvOfAvg(avgOf(v, fOf(api, v))); return <button key={v.id} className="sv-card" onClick={() => setEd(v)} style={{ cursor: "pointer", font: "inherit", textAlign: "right", display: "grid", gap: 6, borderTop: `4px solid ${v.st === "sent" ? "#15803d" : GOLD}` }}>
        <b style={{ fontSize: 15 }}>👤 {v.tn || "—"}</b><span className="sv-note">{v.subj} • {v.ck ? api.maClassName(v.ck) : ""} • {hDate(v.date)}</span>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{l && <span className="sv-pill" style={{ background: api.OB_LV[l][2], color: api.OB_LV[l][1] }}>{api.OB_LV[l][0]}</span>}<span className="sv-pill" style={v.st === "sent" ? { background: "#dcfce7", color: "#15803d" } : { background: "#fef3c7", color: "#92400e" }}>{v.st === "sent" ? "✅ أُرسلت" : "📝 مسودة"}</span>{obj(v.ack).at && <span className="sv-pill" style={{ background: "#e0e7ff", color: "#3730a3" }}>✍️ وقّع المعلم</span>}</div></button>; })}</div>}
  </div>);
}

// ══════════ الإدارة: روابط المشرفين ومتابعة زياراتهم ══════════
export function SupVisitAdmin({ api, by }) {
  const [cfg, setCfg] = useState(null); const [L, setL] = useState(null); const [f, setF] = useState({ name: "", title: "المشرف التربوي" }); const [msg, setMsg] = useState(""); const [view, setView] = useState(null);
  const load = async () => { const [c, v] = await Promise.all([api.maGet(`${NCFG}/sup`), api.maGet(NV)]); setCfg(obj(c)); setL(Object.values(obj(v)).filter(x => x && x.id).sort((a, b) => (b.upd || 0) - (a.upd || 0))); };
  useEffect(() => { load(); }, []);
  const say = m => { setMsg(m); setTimeout(() => setMsg(""), 3000); };
  const link = tok => `${location.origin}${location.pathname}#supv-${tok}`;
  if (!cfg || !L) return <div className="sv"><style>{CSS}</style><div className="sv-card sv-note" style={{ textAlign: "center" }}>⏳</div></div>;
  if (view) return <div className="sv"><style>{CSS}</style><div style={{ display: "flex", gap: 6 }}><button className="sv-btn" onClick={() => setView(null)}>→ رجوع</button><button className="sv-btn g" onClick={() => svPrint(api, view)}>🖨️ طباعة</button></div><ReadView api={api} v={view} /></div>;
  const add = async () => { if (!f.name.trim()) return; const tok = Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4); await api.maPut(`${NCFG}/sup/${tok}`, { name: f.name.trim(), title: f.title.trim(), at: Date.now(), by }); setF({ name: "", title: "المشرف التربوي" }); await load(); say("✅ أُنشئ رابط المشرف"); };
  const share = async (tok, s) => { const u = link(tok); const txt = `سعادة ${s.title || "المشرف التربوي"} أ/ ${s.name}\nرابط الزيارات الصفية في ${api.school}:\n${u}\nيمكنكم اختيار المعلم وتقييم زيارته وكتابة التغذية الراجعة والتوقيع إلكترونيًا.`; try { await navigator.clipboard.writeText(u); say("✅ نُسخ الرابط"); } catch {} window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, "_blank"); };
  const sups = Object.entries(cfg);
  return <div className="sv"><style>{CSS}</style>
    <div className="sv-hero"><b style={{ fontSize: 20 }}>🎓 الزيارات الصفية — المشرف التربوي</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>أنشئ رابطًا لكل مشرف وأرسله له. يقيّم المعلم بنموذج الملاحظة الصفية نفسه، ويعلّق على كل قسم، ويكتب التغذية الراجعة، ويوقّع. تصل الزيارة للمعلم فيوقّع بالاطلاع، وتُحفظ هنا وتُطبع.</div>
      <div style={{ display: "flex", gap: 14, marginTop: 8, fontWeight: 800 }}><span>📋 {ar(L.filter(v => v.st === "sent").length)} زيارة مرسلة</span><span>✍️ {ar(L.filter(v => obj(v.ack).at).length)} وقّعها المعلم</span><span>📝 {ar(L.filter(v => v.st !== "sent").length)} مسودة</span></div></div>
    {msg && <div className="sv-card" style={{ background: "#ecfdf5", fontWeight: 800, color: "#065f46" }}>{msg}</div>}
    <div className="sv-card" style={{ display: "grid", gap: 8 }}><b style={{ color: NAVY }}>🔗 روابط المشرفين</b>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 6 }}><input className="sv-inp" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="اسم المشرف التربوي" /><input className="sv-inp" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} placeholder="الصفة (مشرف الرياضيات…)" /><button className="sv-btn p" disabled={!f.name.trim()} onClick={add}>➕ إنشاء رابط</button></div>
      {sups.map(([tok, s]) => <div key={tok} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", border: "1px solid #e2e8f0", borderRadius: 12, padding: "8px 10px", background: s.off ? "#f8fafc" : "#fff", opacity: s.off ? .6 : 1 }}>
        <div style={{ flex: 1, minWidth: 200 }}><b>{s.name}</b> <span className="sv-note">— {s.title}</span><div className="sv-note" style={{ direction: "ltr", textAlign: "right", fontSize: 11 }}>{link(tok)}</div></div>
        <span className="sv-pill" style={{ background: "#eef2ff", color: "#3730a3" }}>{ar(L.filter(v => v.tok === tok && v.st === "sent").length)} زيارة</span>
        {!s.off && <button className="sv-btn s t" onClick={() => share(tok, s)}>💬 إرسال الرابط</button>}
        <button className="sv-btn s" onClick={async () => { await api.maPut(`${NCFG}/sup/${tok}`, { ...s, off: !s.off }); load(); }}>{s.off ? "تفعيل" : "إيقاف"}</button></div>)}
      {!sups.length && <div className="sv-note">لم يُنشأ رابط بعد.</div>}</div>
    <div className="sv-card" style={{ overflowX: "auto" }}><b style={{ color: NAVY }}>📋 زيارات المشرفين</b>
      {!L.length ? <div className="sv-note" style={{ marginTop: 6 }}>لا توجد زيارات بعد.</div> : <table className="sv-t" style={{ marginTop: 8, minWidth: 720 }}><thead><tr><th>المعلم</th><th>المادة / الفصل</th><th>التاريخ</th><th>المشرف</th><th>التقدير</th><th>الحالة</th><th></th></tr></thead><tbody>{L.map(v => { const l = lvOfAvg(avgOf(v, fOf(api, v))); return <tr key={v.id}>
        <td style={{ fontWeight: 800 }}>{v.tn}</td><td className="sv-note">{v.subj} • {v.ck ? api.maClassName(v.ck) : ""}</td><td className="sv-note">{hDate(v.date)}</td><td>{v.sup}</td>
        <td>{l ? <span className="sv-pill" style={{ background: api.OB_LV[l][2], color: api.OB_LV[l][1] }}>{api.OB_LV[l][0]}</span> : "—"}</td>
        <td>{v.st !== "sent" ? <span className="sv-pill" style={{ background: "#fef3c7", color: "#92400e" }}>📝 مسودة</span> : obj(v.ack).at ? <span className="sv-pill" style={{ background: "#dcfce7", color: "#15803d" }}>✍️ وقّع المعلم</span> : <span className="sv-pill" style={{ background: "#e0e7ff", color: "#3730a3" }}>بانتظار توقيع المعلم</span>}</td>
        <td style={{ whiteSpace: "nowrap" }}><button className="sv-btn s" onClick={() => setView(v)}>👁️</button> <button className="sv-btn s" onClick={() => svPrint(api, v)}>🖨️</button> <button className="sv-btn s r" onClick={async () => { if (!window.confirm("حذف الزيارة؟")) return; await api.maPut(`${NV}/${v.id}`, null); load(); }}>🗑️</button></td></tr>; })}</tbody></table>}</div>
  </div>;
}

// ── عرض للقراءة (المعلم والإدارة)
function ReadView({ api, v }) {
  const F = fOf(api, v), LV = api.OB_LV; const [open, setOpen] = useState(-1); const L = lvOfAvg(avgOf(v, F));
  return <div style={{ display: "grid", gap: 10 }}>
    <div className="sv-hero"><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>🎓 زيارة المشرف التربوي: {v.sup}{v.supT ? ` — ${v.supT}` : ""}</div><b style={{ fontSize: 20 }}>{v.tn}</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{v.subj} • {v.ck ? api.maClassName(v.ck) : ""} • {gDay(v.date)} {hDate(v.date)}{L ? ` • التقدير العام: ${LV[L][0]}` : ""}</div></div>
    {[["fb", "💬 التغذية الراجعة"], ["str", "🌟 جوانب القوة"], ["imp", "🔧 جوانب تحتاج إلى تحسين"], ["rec", "📌 التوصيات"]].filter(([k]) => v[k]).map(([k, l]) => <div key={k} className="sv-card" style={k === "fb" ? { borderTop: `4px solid ${GOLD}` } : null}><b style={{ color: NAVY }}>{l}</b><div style={{ whiteSpace: "pre-wrap", lineHeight: 1.9, marginTop: 4, fontWeight: 600 }}>{v[k]}</div></div>)}
    {F.map((g, gi) => <div key={gi} className="sv-g"><div className="hd" style={{ cursor: "pointer" }} onClick={() => setOpen(open === gi ? -1 : gi)}><span>{g.ic}</span><span style={{ flex: 1, fontSize: 13.5 }}>{g.t}</span>{g.items.map(it => { const l = +itOf(v, it.n).lv; return l ? <span key={it.n} className="sv-pill" style={{ background: LV[l][2], color: LV[l][1] }}>{LV[l][3]}</span> : null; })}{obj(v.gc)[gi] ? "💬" : ""}<span>{open === gi ? "▲" : "▼"}</span></div>
      {open === gi && <>{g.items.map(it => { const x = itOf(v, it.n); const l = +x.lv; return <div key={it.n} className="sv-it"><b style={{ fontSize: 13.5 }}>{ar(noOf(it))}. {it.t}</b>{l ? <span className="sv-pill" style={{ background: LV[l][2], color: LV[l][1], justifySelf: "start" }}>{LV[l][3]} {LV[l][0]}</span> : null}<div className="sv-note">{evOn(v, it.n).map(i => "✓ " + (it.ev[i - 1] || "")).join(" • ")}</div>{x.nt && <div style={{ fontWeight: 700, color: "#1e3a8a" }}>📝 {x.nt}</div>}</div>; })}{obj(v.gc)[gi] && <div className="sv-gc"><b>💬 تعليق المشرف:</b> {v.gc[gi]}</div>}</>}</div>)}
  </div>;
}

// ══════════ المعلم: زيارات المشرف التربوي والتوقيع ══════════
export function SupVisitTeacher({ api, me }) {
  const [L, setL] = useState(null); const [open, setOpen] = useState(null); const [reply, setReply] = useState(""); const [sign, setSign] = useState(false); const [busy, setBusy] = useState(false);
  const load = async () => { const [all, T0] = await Promise.all([api.maGet(NV), api.maGet(api.TT_NODE)]); const T = api.ttFresh(T0); const ti = api.sttFindMe ? api.sttFindMe(T, me.name) : -1; setL(Object.values(obj(all)).filter(v => v && v.st === "sent" && ((ti >= 0 && +v.ti === ti) || sameName(v.tn, me.name))).sort((a, b) => (b.sAt || 0) - (a.sAt || 0))); };
  useEffect(() => { load(); }, []);
  if (!L) return <div className="sv"><style>{CSS}</style><div className="sv-card sv-note" style={{ textAlign: "center" }}>⏳</div></div>;
  if (open) { const v = L.find(x => x.id === open.id) || open; const ack = obj(v.ack);
    return <div className="sv"><style>{CSS}</style><div style={{ display: "flex", gap: 6 }}><button className="sv-btn" onClick={() => { setOpen(null); setSign(false); }}>→ رجوع</button><span style={{ flex: 1 }} /><button className="sv-btn g" onClick={() => svPrint(api, v)}>🖨️ طباعة</button></div>
      <ReadView api={api} v={v} />
      <div className="sv-card" style={{ borderTop: `4px solid ${ack.at ? "#15803d" : GOLD}`, display: "grid", gap: 8 }}>
        {ack.at ? <><b style={{ color: "#15803d" }}>✅ وقّعت بالاطلاع {when(ack.at)}</b><img src={ack.sig} alt="" style={{ height: 54 }} />{ack.reply && <div><b>ردّك:</b> {ack.reply}</div>}</>
          : <><b style={{ color: NAVY }}>✍️ التوقيع بالاطلاع على الزيارة</b><textarea className="sv-ta" value={reply} onChange={e => setReply(e.target.value)} placeholder="رد أو تعليق على التغذية الراجعة (اختياري)" />
            {!sign ? <button className="sv-btn g" style={{ justifySelf: "start" }} onClick={() => setSign(true)}>✍️ وقّع بالاطلاع</button> : <SigPad busy={busy} label="✍️ اعتماد توقيعي" onCancel={() => setSign(false)} onSave={async d => { setBusy(true); const o = { ...v, ack: { sig: d, at: Date.now(), reply: reply.trim() } }; await api.maPut(`${NV}/${v.id}`, o); setBusy(false); setSign(false); setReply(""); await load(); setOpen(o); }} />}</>}</div>
    </div>; }
  return <div className="sv"><style>{CSS}</style>
    <div className="sv-hero"><b style={{ fontSize: 20 }}>🎓 زيارات المشرف التربوي</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{ar(L.length)} زيارة • {ar(L.filter(v => !obj(v.ack).at).length)} بانتظار توقيعك</div></div>
    {!L.length ? <div className="sv-card sv-note" style={{ textAlign: "center" }}>لا توجد زيارات من المشرف التربوي بعد.</div> :
      <div style={{ display: "grid", gap: 8 }}>{L.map(v => { const l = lvOfAvg(avgOf(v, fOf(api, v))); return <button key={v.id} className="sv-card" onClick={() => setOpen(v)} style={{ cursor: "pointer", font: "inherit", textAlign: "right", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", borderInlineStart: `5px solid ${obj(v.ack).at ? "#15803d" : GOLD}` }}>
        <span style={{ fontSize: 28 }}>🎓</span><div style={{ flex: 1, minWidth: 180 }}><b>{v.sup}</b><div className="sv-note">{v.subj} • {v.ck ? api.maClassName(v.ck) : ""} • {hDate(v.date)}</div></div>
        {l && <span className="sv-pill" style={{ background: api.OB_LV[l][2], color: api.OB_LV[l][1] }}>{api.OB_LV[l][0]}</span>}{obj(v.ack).at ? <span className="sv-pill" style={{ background: "#dcfce7", color: "#15803d" }}>✍️ موقّعة</span> : <span className="sv-pill" style={{ background: "#fef3c7", color: "#92400e" }}>بانتظار توقيعك</span>}</button>; })}</div>}
  </div>;
}

// ══════════ شريط في بوابة المعلم ══════════
export function SupVisitBanner({ api, me, onOpen }) {
  const [n, setN] = useState(0);
  useEffect(() => { (async () => { const [all, T0] = await Promise.all([api.maGet(NV), api.maGet(api.TT_NODE)]); const T = api.ttFresh(T0); const ti = api.sttFindMe ? api.sttFindMe(T, me.name) : -1; setN(Object.values(obj(all)).filter(v => v && v.st === "sent" && !obj(v.ack).at && ((ti >= 0 && +v.ti === ti) || sameName(v.tn, me.name))).length); })().catch(() => {}); }, []);
  if (!n) return null;
  return <button type="button" onClick={onOpen} style={{ width: "100%", border: "none", cursor: "pointer", fontFamily: "Tajawal,inherit", textAlign: "right", borderRadius: 16, padding: "11px 14px", margin: "0 0 10px", color: "#fff", background: `linear-gradient(135deg,${NAVY},#1e3a8a 60%,${GOLD})`, display: "flex", gap: 10, alignItems: "center", direction: "rtl" }}>
    <span style={{ fontSize: 26 }}>🎓</span><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 15 }}>لديك {ar(n)} زيارة من المشرف التربوي بانتظار اطلاعك وتوقيعك</b><small style={{ fontWeight: 700, opacity: .92 }}>التقييم والتعليقات والتغذية الراجعة</small></span><b>←</b></button>;
}
