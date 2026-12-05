// ══════════════════════════════════════════════════════════════════════════════
// 📲 متابعة دخول الطلاب إلى «منصة مدرستي»
//   الإدارة ترفع الكشف الوارد من إدارة التعليم أو المُصدَّر من المنصة (Excel/CSV) ← مطابقة الأسماء مع كشوف الموقع
//   ← مراجعة (تلقائي/محتمل/غير مطابق) ← نشر التنبيه في حساب كل طالب وبوابة ولي أمره ← الطالب يؤكد «دخلت المنصة» ← متابعة وطباعة
// قاعدة البيانات:
//   school-mdr/cur          = { bid, at, by, src, rep, list:{sid:{n, ck, cat, src}}, other:[{n,cat}] }   الكشف الحالي المنشور
//   school-mdr/hist/{bid}   = { at, by, src, rep, n, other }                                         سجل الكشوف السابقة
//   school-mdr/ack/{bid}/{sid} = { at }                                                              تأكيد الطالب دخوله
// ══════════════════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";

const NODE = "school-mdr";
export const MDR_URL = "https://schools.madrasati.sa";
export const MDR_MSG = "من خلال متابعة المدرسة وإدارة التعليم لدخول الطلاب إلى منصة مدرستي، لوحظ عدم دخولك إلى المنصة وتفعيلها. نرجو سرعة الدخول إلى المنصة وحلّ الواجبات والقيام بالمهام المنوطة بك، والحرص على الدخول إليها بشكل يومي ومستمر.";
const NAVY = "#0b2545", GOLD = "#c9a227";
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => Array.isArray(v) ? v.filter(x => x != null) : v && typeof v === "object" ? Object.values(v).filter(x => x != null) : [];
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ixKey = s => String(s).replace(/[.#$[\]/]/g, "");
const hijT = ms => { try { return new Date(ms).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } };
// تطبيع الأسماء العربية للمطابقة: الهمزات والتاء المربوطة والألف المقصورة و«عبد ال…» و«بن»
const nrm = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/\s*\(.*?\)\s*/g, " ")
  .replace(/(^|\s)عبد\s+/g, "$1عبد").replace(/(^|\s)ابو\s+/g, "$1ابو").replace(/\s+/g, " ").trim();
const toks = s => nrm(s).split(" ").filter(w => w && w !== "بن" && w !== "ابن" && w !== "ال");
// درجة التطابق بين اسم الكشف (غالبًا ثلاثي) واسم الطالب في الموقع (رباعي)
export function score(a, b) { const A = toks(a), B = toks(b); if (!A.length || !B.length) return 0; if (A.join(" ") === B.join(" ")) return 100;
  if (A[0] !== B[0]) return 0; const lastA = A[A.length - 1], lastB = B[B.length - 1]; let s = 40;
  if (lastA === lastB) s += 35; else if (B.includes(lastA)) s += 20; else return 0;
  const mid = A.slice(1, -1); const hit = mid.filter(w => B.slice(1, -1).includes(w)).length; s += mid.length ? Math.round(hit / mid.length * 25) : 10;
  if (A.length > 1 && B.length > 1 && A[1] === B[1]) s += 5; return Math.min(99, s); }

// قراءة الكشف: أي ورقة فيها عمود «الاسم» (ويُستفاد من «الفئة» إن وجد)
export function parseRows(XLSX, wb) { const out = []; let rep = "";
  wb.SheetNames.forEach(sn => { const R = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, defval: "" }); let h = -1, cN = -1, cC = -1, cK = -1;
    for (let i = 0; i < Math.min(R.length, 15); i++) { const r = R[i].map(x => String(x).trim()); const n = r.findIndex(x => /^(الاسم|اسم الطالب|الطالب|Name)$/i.test(x)); if (n >= 0) { h = i; cN = n; cC = r.findIndex(x => /الفئة|الحالة|التصنيف|Category/i.test(x)); cK = r.findIndex(x => /الفصل|الصف|Class/i.test(x)); break; } }
    R.forEach(r => { if (/تاريخ التقرير/.test(String(r[0]))) rep = String(r[1] || "").replace(/[‎‏]/g, ""); });
    if (h < 0) return; R.slice(h + 1).forEach(r => { const n = String(r[cN] || "").trim(); if (!n || n.length < 5) return; out.push({ n, cat: cC >= 0 ? String(r[cC] || "").trim() : "طالب لم يدخل", cls: cK >= 0 ? String(r[cK] || "").trim() : "" }); }); });
  return { rows: out, rep }; }
const isStuAlert = c => !c || /لم يدخل|غير مفعل|غير منضم|لم يفعل|لم ينضم|غير نشط/.test(c) || (/طالب/.test(c) && !/بلا فصل/.test(c));

const CSS = `.md{direction:rtl;font-family:Tajawal,system-ui,sans-serif;color:#0f172a;display:grid;gap:12px}.md *{box-sizing:border-box}
.md-hero{border-radius:22px;padding:16px 18px;color:#fff;background:radial-gradient(circle at 10% 0%,rgba(201,162,39,.4),transparent 45%),linear-gradient(135deg,#0b2545,#1e3a8a 55%,#0e7490);border-bottom:4px solid #c9a227}
.md-hero h2{margin:0;font-size:20px}.md-hero p{margin:4px 0 0;font-size:13px;font-weight:700;opacity:.92}
.md-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px 14px;box-shadow:0 2px 10px rgba(15,23,42,.04)}
.md-btn{font:inherit;font-weight:800;border-radius:11px;border:1px solid #cbd5e1;background:#fff;color:#0b2545;padding:7px 13px;cursor:pointer;white-space:nowrap}.md-btn.p{background:#0b2545;color:#fff;border-color:#0b2545}.md-btn.g{background:#c9a227;border-color:#c9a227}.md-btn.t{background:#0e7490;border-color:#0e7490;color:#fff}.md-btn.r{color:#b91c1c;border-color:#fca5a5}.md-btn.s{padding:4px 10px;font-size:12.5px}.md-btn:disabled{opacity:.5;cursor:not-allowed}
.md-inp{font:inherit;border:1px solid #cbd5e1;border-radius:10px;padding:7px 10px;width:100%;background:#fff}
.md-pill{display:inline-flex;align-items:center;gap:3px;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:800;white-space:nowrap}
.md-note{font-size:12.5px;color:#64748b;font-weight:700;line-height:1.7}
.md-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}.md-kpi{background:#fff;border:1.5px solid #e2e8f0;border-radius:16px;padding:10px 12px;border-top:4px solid var(--c)}.md-kpi b{font-size:24px;color:var(--c);display:block}.md-kpi small{font-size:12px;font-weight:800;color:#64748b}
.md-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;border:1px solid #e2e8f0;border-radius:12px;padding:7px 10px;background:#fff}
.md-drop{border:2px dashed #94a3b8;border-radius:18px;padding:22px;text-align:center;cursor:pointer;background:#f8fafc}.md-drop:hover{border-color:#c9a227;background:#fffbeb}
.md-tabs{display:flex;gap:6px;flex-wrap:wrap}.md-tabs button{font:inherit;font-weight:900;font-size:13.5px;border-radius:999px;padding:7px 14px;border:1.5px solid #cbd5e1;background:#fff;color:#0b2545;cursor:pointer}.md-tabs button.on{background:#0b2545;color:#fff;border-color:#c9a227}`;
const Wrap = ({ children }) => <div className="md"><style>{CSS}</style>{children}</div>;

async function roster(api) { const R = obj(await api.maGet(api.MA_ROSTER)); const L = []; Object.entries(R).forEach(([ck, c]) => arr(obj(c).students).forEach(s => { if (s && s.id && s.name) L.push({ sid: s.id, name: s.name, ck }); })); return L; }

// ══════════ صفحة الإدارة ══════════
export function MadrasatiAdmin({ api, me }) {
  const [cur, setCur] = useState(undefined); const [ack, setAck] = useState({}); const [hist, setHist] = useState({}); const [S, setS] = useState([]); const [tab, setTab] = useState("cur");
  const [rev, setRev] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [q, setQ] = useState(""); const [fck, setFck] = useState("");
  const name = ck => api.maClassName ? api.maClassName(ck) : ck;
  const load = async () => { const [c, h, r] = await Promise.all([api.maGet(`${NODE}/cur`), api.maGet(`${NODE}/hist`), roster(api)]); setCur(c || null); setHist(obj(h)); setS(r); if (c && c.bid) setAck(obj(await api.maGet(`${NODE}/ack/${c.bid}`))); else setAck({}); };
  useEffect(() => { load().catch(() => setCur(null)); }, []);
  const say = m => { setMsg(m); setTimeout(() => setMsg(""), 4000); };
  const onFile = async f => { if (!f) return; setBusy("📖 جارٍ قراءة الكشف…"); try { const XLSX = await api.xlsx(); const wb = XLSX.read(await f.arrayBuffer()); const { rows, rep } = parseRows(XLSX, wb); if (!rows.length) { setBusy(""); say("⚠️ لم يُعثر على عمود «الاسم» في الملف"); return; }
      const st = rows.filter(r => isStuAlert(r.cat)), other = rows.filter(r => !isStuAlert(r.cat));
      const items = st.map((r, i) => { const C = S.map(s => ({ ...s, sc: score(r.n, s.name) })).filter(x => x.sc >= 60).sort((a, b) => b.sc - a.sc).slice(0, 4); const best = C[0]; const auto = best && best.sc >= 75 && (!C[1] || C[1].sc < best.sc - 5);
        return { i, n: r.n, cat: r.cat || "طالب لم يدخل", C, pick: auto ? best.sid : C.length === 1 ? best.sid : "", st: auto ? "ok" : C.length ? "maybe" : "none" }; });
      setRev({ src: f.name, rep, items, other }); setBusy(""); setTab("rev"); } catch (e) { setBusy(""); say("⚠️ تعذّر قراءة الملف — تأكد أنه Excel أو CSV"); } };
  const publish = async () => { const L = {}; rev.items.forEach(it => { if (!it.pick) return; const s = S.find(x => x.sid === it.pick); if (s) L[ixKey(s.sid)] = { n: s.name, ck: s.ck, cat: it.cat, src: it.n }; });
    if (!Object.keys(L).length) { say("⚠️ لم يُطابق أي اسم"); return; } setBusy("📤 جارٍ النشر…"); const bid = "b" + Date.now().toString(36); const o = { bid, at: Date.now(), by: me.name || "", src: rev.src, rep: rev.rep || "", list: L, other: rev.other.map(x => ({ n: x.n, cat: x.cat })), un: rev.items.filter(x => !x.pick).map(x => x.n) };
    const ok = await api.fbPatch({ [`${NODE}/cur`]: o, [`${NODE}/hist/${bid}`]: { at: o.at, by: o.by, src: o.src, rep: o.rep, n: Object.keys(L).length, un: o.un.length } }); setBusy(""); if (!ok) { say("⚠️ تعذّر الحفظ"); return; }
    setRev(null); setTab("cur"); await load(); say(`✅ نُشر التنبيه لـ ${ar(Object.keys(L).length)} طالب — يظهر في حساب كل طالب وبوابة ولي أمره`); };
  const removeOne = async sid => { if (!window.confirm("إزالة التنبيه عن هذا الطالب (دخل المنصة)؟")) return; await api.maPut(`${NODE}/cur/list/${sid}`, null); setCur(c => { const l = { ...obj(c.list) }; delete l[sid]; return { ...c, list: l }; }); };
  const endAll = async () => { if (!window.confirm("إنهاء الكشف الحالي وإخفاء التنبيه عن جميع الطلاب؟")) return; await api.maPut(`${NODE}/cur`, null); setCur(null); say("✅ أُنهي الكشف"); };
  const printList = (L) => { api.print(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>الطلاب غير الداخلين لمنصة مدرستي</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Arial;font-size:12px}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GOLD};padding-bottom:6px}.hd img{height:56px}h1{color:${NAVY};font-size:17px;margin:0;text-align:center}table{width:100%;border-collapse:collapse;margin-top:10px}th{background:${NAVY};color:#fff;padding:5px;border:1px solid ${NAVY}}td{border:1px solid #94a3b8;padding:5px;text-align:center}.ok{color:#15803d;font-weight:800}</style></head><body>
<div class="hd"><div style="font-weight:800;font-size:10.5px;line-height:1.6">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.school || "")}</div><div><h1>كشف الطلاب غير الداخلين لمنصة مدرستي</h1><div style="text-align:center;font-weight:800;color:${GOLD}">${cur && cur.rep ? "تقرير إدارة التعليم: " + esc(cur.rep) + " • " : ""}${hijT(Date.now())}</div></div>${api.moeLogo ? `<img src="${api.moeLogo}">` : "<span></span>"}</div>
<table><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>الحالة في التقرير</th><th>تأكيد الطالب</th><th>توقيع ولي الأمر</th></tr>${L.map((x, i) => `<tr><td>${ar(i + 1)}</td><td style="text-align:right">${esc(x.n)}</td><td>${esc(name(x.ck))}</td><td>${esc(x.cat)}</td><td>${x.ack ? `<span class="ok">✓ ${esc(hijT(x.ack.at))}</span>` : "—"}</td><td></td></tr>`).join("")}</table>
<div style="display:flex;justify-content:space-around;margin-top:24px;font-weight:800"><div>وكيل شؤون الطلاب<br><br>..........</div><div>مدير المدرسة<br><br>..........</div></div><script>onload=()=>setTimeout(()=>print(),600)<\/script></body></html>`); };
  const printLetters = (L) => { api.print(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>إشعارات منصة مدرستي</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800&display=swap" rel="stylesheet"><style>@page{size:A5;margin:9mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Arial;font-size:12.5px}.pg{page-break-after:always;border:2px solid ${NAVY};border-radius:10px;padding:12px;min-height:180mm;position:relative}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GOLD};padding-bottom:6px}.hd img{height:46px}h1{color:${NAVY};font-size:16px;text-align:center;margin:14px 0}.b{line-height:2.2;text-align:justify;font-size:13.5px}.sg{display:flex;justify-content:space-between;margin-top:30px;font-weight:800}</style></head><body>${L.map(x => `<div class="pg"><div class="hd"><div style="font-weight:800;font-size:10px;line-height:1.6">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.school || "")}</div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div>
<h1>إشعار بشأن الدخول إلى منصة مدرستي</h1><div class="b">المكرم ولي أمر الطالب: <b>${esc(x.n)}</b> — ${esc(name(x.ck))}<br>السلام عليكم ورحمة الله وبركاته، وبعد:<br>${esc(MDR_MSG.replace("لوحظ عدم دخولك", "لوحظ عدم دخول ابنكم").replace("المنوطة بك", "المنوطة به"))}<br>شاكرين لكم تعاونكم ومتابعتكم.<br><small>رابط المنصة: ${MDR_URL}</small></div>
<div class="sg"><div>اسم ولي الأمر وتوقيعه<br><br>..................</div><div>مدير المدرسة<br><br>..................</div></div><div style="position:absolute;bottom:8px;left:12px;font-size:10px;color:#64748b">${hijT(Date.now())}</div></div>`).join("")}<script>onload=()=>setTimeout(()=>print(),600)<\/script></body></html>`); };

  if (cur === undefined) return <Wrap><div className="md-card md-note" style={{ textAlign: "center" }}>⏳</div></Wrap>;
  const L = Object.entries(obj(cur && cur.list)).map(([sid, x]) => ({ sid, ...x, ack: ack[sid] })).sort((a, b) => String(a.ck).localeCompare(String(b.ck)) || a.n.localeCompare(b.n, "ar"));
  const V = L.filter(x => (!fck || x.ck === fck) && (!q.trim() || nrm(x.n).includes(nrm(q))));
  const cks = [...new Set(L.map(x => x.ck))].sort(); const ackN = L.filter(x => x.ack).length;
  return <Wrap>
    <div className="md-hero"><div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 40 }}>📲</span><div style={{ flex: 1 }}><h2>متابعة دخول الطلاب إلى منصة مدرستي</h2><p>ارفع الكشف الوارد من إدارة التعليم أو المُصدَّر من المنصة ← يطابق الموقع الأسماء ← يظهر التنبيه في حساب كل طالب وبوابة ولي أمره ← تتابع تأكيدهم</p></div></div></div>
    {msg && <div className="md-card" style={{ fontWeight: 800, background: msg.startsWith("✅") ? "#ecfdf5" : "#fef2f2", color: msg.startsWith("✅") ? "#065f46" : "#991b1b" }}>{msg}</div>}
    <div className="md-tabs">{[["cur", `📋 الكشف الحالي (${ar(L.length)})`], ["up", "📥 رفع كشف جديد"], ...(rev ? [["rev", `🔎 مراجعة المطابقة (${ar(rev.items.length)})`]] : []), ["hist", "🗂️ السجل"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>

    {tab === "up" && <div className="md-card" style={{ display: "grid", gap: 10 }}>
      <label className="md-drop"><input type="file" accept=".xlsx,.xls,.csv" hidden onChange={e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; onFile(f); }} /><div style={{ fontSize: 40 }}>📥</div><b style={{ fontSize: 16, color: NAVY }}>اختر ملف الكشف (Excel أو CSV)</b><div className="md-note">الكشف الوارد من إدارة التعليم أو المُصدَّر من منصة مدرستي — يكفي أن يحتوي عمود «الاسم»، ويُستفاد من عمود «الفئة» إن وُجد</div></label>
      {busy && <b style={{ color: "#0e7490" }}>{busy}</b>}
      <div className="md-note">• تُطابق الأسماء مع كشوف الطلاب في الموقع تلقائيًا (الاسم الثلاثي مع الرباعي، والهمزات وعبدالـ…) ثم تراجع النتيجة قبل النشر.<br />• «طالب بلا فصل» و«معلم بلا جدول» تُعرض للإدارة فقط لمعالجتها في المنصة، ولا يصل للطالب تنبيه عنها.<br />• نشر كشف جديد يحل محل الكشف الحالي (ويبقى السابق في السجل).</div></div>}

    {tab === "rev" && rev && (() => { const ok = rev.items.filter(x => x.pick).length; return <div style={{ display: "grid", gap: 10 }}>
      <div className="md-kpis"><div className="md-kpi" style={{ "--c": NAVY }}><b>{ar(rev.items.length)}</b><small>طالب في الكشف</small></div><div className="md-kpi" style={{ "--c": "#15803d" }}><b>{ar(rev.items.filter(x => x.st === "ok").length)}</b><small>مطابقة تلقائية مؤكدة</small></div><div className="md-kpi" style={{ "--c": "#b45309" }}><b>{ar(rev.items.filter(x => x.st === "maybe").length)}</b><small>محتملة — راجعها</small></div><div className="md-kpi" style={{ "--c": "#b91c1c" }}><b>{ar(rev.items.filter(x => x.st === "none").length)}</b><small>غير موجودة في الكشوف</small></div></div>
      <div className="md-card" style={{ display: "grid", gap: 6 }}><div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: NAVY, flex: 1 }}>🔎 مراجعة المطابقة — {rev.src}{rev.rep ? ` • تاريخ التقرير ${rev.rep}` : ""}</b><button className="md-btn p" disabled={!ok || !!busy} onClick={publish}>{busy || `📤 نشر التنبيه لـ ${ar(ok)} طالب`}</button></div>
        {rev.items.sort((a, b) => ({ none: 0, maybe: 1, ok: 2 }[a.st] - { none: 0, maybe: 1, ok: 2 }[b.st])).map(it => { const col = it.pick ? "#15803d" : it.st === "maybe" ? "#b45309" : "#b91c1c";
          return <div key={it.i} className="md-row" style={{ borderInlineStart: `4px solid ${col}` }}><b style={{ flex: "1 1 180px" }}>{it.n}</b><span className="md-note">⟵</span>
            <select className="md-inp" style={{ flex: "2 1 260px", borderColor: col }} value={it.pick} onChange={e => setRev(r => ({ ...r, items: r.items.map(x => x.i === it.i ? { ...x, pick: e.target.value } : x) }))}>
              <option value="">{it.C.length ? "— لا يُنشر لهذا الاسم —" : "— غير موجود، اختر يدويًا —"}</option>
              {it.C.length > 0 && <optgroup label="المرشحون">{it.C.map(c => <option key={c.sid} value={c.sid}>{c.name} — {name(c.ck)} ({ar(c.sc)}٪)</option>)}</optgroup>}
              <optgroup label="كل الطلاب">{S.slice().sort((a, b) => a.name.localeCompare(b.name, "ar")).map(s => <option key={"a" + s.sid} value={s.sid}>{s.name} — {name(s.ck)}</option>)}</optgroup></select>
            <span className="md-pill" style={{ background: it.pick ? "#dcfce7" : it.st === "maybe" ? "#fef3c7" : "#fee2e2", color: col }}>{it.pick ? "✓ سيُنشر" : it.st === "maybe" ? "راجع" : "غير مطابق"}</span></div>; })}</div>
      {rev.other.length > 0 && <div className="md-card"><b style={{ color: NAVY }}>🗂️ سجلات للإدارة فقط (لا تصل للطلاب)</b><div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 6 }}>{rev.other.map((x, i) => <span key={i} className="md-pill" style={{ background: "#f1f5f9" }}>{x.n} — {x.cat}</span>)}</div></div>}
    </div>; })()}

    {tab === "cur" && (!cur ? <div className="md-card md-note" style={{ textAlign: "center" }}>لا يوجد كشف منشور حاليًا — ارفع الكشف من «📥 رفع كشف جديد».</div> : <>
      <div className="md-kpis"><div className="md-kpi" style={{ "--c": "#b91c1c" }}><b>{ar(L.length)}</b><small>طالب يظهر له التنبيه</small></div><div className="md-kpi" style={{ "--c": "#15803d" }}><b>{ar(ackN)}</b><small>أكّد دخوله المنصة</small></div><div className="md-kpi" style={{ "--c": "#b45309" }}><b>{ar(L.length - ackN)}</b><small>لم يؤكد بعد</small></div><div className="md-kpi" style={{ "--c": NAVY }}><b>{L.length ? ar(Math.round(ackN / L.length * 100)) : "٠"}٪</b><small>نسبة الاستجابة</small></div></div>
      <div className="md-card" style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: NAVY, flex: "1 1 220px" }}>📋 نُشر {hijT(cur.at)}{cur.by ? ` — ${cur.by}` : ""}<div className="md-note">{cur.src}{cur.rep ? ` • تقرير ${cur.rep}` : ""}</div></b>
          <button className="md-btn s" onClick={() => printList(L)}>🖨️ طباعة الكشف</button><button className="md-btn s g" onClick={() => printLetters(L.filter(x => !x.ack))}>✉️ إشعارات لأولياء الأمور (A5)</button><button className="md-btn s r" onClick={endAll}>⏹️ إنهاء الكشف</button></div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><input className="md-inp" style={{ flex: "1 1 200px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث بالاسم" /><select className="md-inp" style={{ flex: "0 1 200px" }} value={fck} onChange={e => setFck(e.target.value)}><option value="">جميع الفصول</option>{cks.map(c => <option key={c} value={c}>{name(c)} ({ar(L.filter(x => x.ck === c).length)})</option>)}</select></div>
        {V.map((x, i) => <div key={x.sid} className="md-row" style={{ borderInlineStart: `4px solid ${x.ack ? "#15803d" : "#b91c1c"}` }}><b style={{ minWidth: 24, color: "#94a3b8" }}>{ar(i + 1)}</b><b style={{ flex: "1 1 200px" }}>{x.n}</b><span className="md-note">{name(x.ck)}</span>{x.ack ? <span className="md-pill" style={{ background: "#dcfce7", color: "#15803d" }}>✅ أكّد الدخول {hijT(x.ack.at)}</span> : <span className="md-pill" style={{ background: "#fee2e2", color: "#b91c1c" }}>⏳ لم يؤكد</span>}<button className="md-btn s" title="إزالة التنبيه عنه" onClick={() => removeOne(x.sid)}>✕</button></div>)}
        {arr(cur.un).length > 0 && <div className="md-note" style={{ color: "#b45309" }}>⚠️ أسماء في الكشف لم تُطابق ولم تُنشر: {arr(cur.un).join("، ")}</div>}
        {arr(cur.other).length > 0 && <div className="md-note">🗂️ للإدارة: {arr(cur.other).map(x => `${x.n} (${x.cat})`).join("، ")}</div>}
      </div></>)}

    {tab === "hist" && <div className="md-card" style={{ display: "grid", gap: 6 }}><b style={{ color: NAVY }}>🗂️ الكشوف السابقة</b>{Object.entries(hist).sort((a, b) => b[1].at - a[1].at).map(([b, h]) => <div key={b} className="md-row"><b style={{ flex: 1 }}>{hijT(h.at)}</b><span className="md-note">{h.src}{h.rep ? ` • ${h.rep}` : ""}</span><span className="md-pill" style={{ background: "#eef2ff", color: "#3730a3" }}>{ar(h.n)} طالب</span>{cur && cur.bid === b && <span className="md-pill" style={{ background: "#dcfce7", color: "#15803d" }}>الحالي</span>}</div>)}{!Object.keys(hist).length && <span className="md-note">لا يوجد</span>}</div>}
  </Wrap>;
}

// ══════════ تنبيه الطالب وولي الأمر ══════════
export function MadrasatiAlert({ api, me, guardian }) {
  const sid = me && me.sid ? ixKey(me.sid) : ""; const [c, setC] = useState(null); const [a, setA] = useState(null); const [busy, setBusy] = useState(false);
  useEffect(() => { if (!sid) return; api.maGet(`${NODE}/cur`).then(async v => { if (v && v.list && v.list[sid]) { setC(v); setA(await api.maGet(`${NODE}/ack/${v.bid}/${sid}`)); } }).catch(() => {}); }, [sid]);
  if (!c) return null;
  const msg = guardian ? MDR_MSG.replace("لوحظ عدم دخولك", "لوحظ عدم دخول ابنكم").replace("المنوطة بك", "المنوطة به") : MDR_MSG;
  if (a) return <div dir="rtl" style={{ fontFamily: "Tajawal,inherit", borderRadius: 16, padding: "10px 14px", margin: "0 0 10px", background: "#ecfdf5", border: "1.5px solid #a7f3d0", color: "#065f46", fontWeight: 800, display: "flex", gap: 8, alignItems: "center" }}>✅ شكرًا لك — أكّدت الدخول إلى منصة مدرستي. احرص على الدخول يوميًا وحلّ الواجبات أولًا بأول.</div>;
  return <div dir="rtl" style={{ fontFamily: "Tajawal,inherit", borderRadius: 20, overflow: "hidden", margin: "0 0 12px", boxShadow: "0 10px 26px -14px rgba(185,28,28,.6)", border: "1.5px solid #fecaca" }}>
    <div style={{ background: "linear-gradient(135deg,#7f1d1d,#b91c1c 60%,#c9a227)", color: "#fff", padding: "12px 14px", display: "flex", gap: 10, alignItems: "center" }}><span style={{ fontSize: 30 }}>📲</span><div style={{ flex: 1 }}><b style={{ fontSize: 17, display: "block" }}>{guardian ? "تنبيه: ابنكم لم يدخل منصة مدرستي" : "تنبيه: لم تدخل منصة مدرستي"}</b><small style={{ fontWeight: 700, opacity: .92 }}>متابعة المدرسة وإدارة التعليم</small></div></div>
    <div style={{ background: "#fff", padding: "12px 14px", display: "grid", gap: 10 }}><div style={{ fontWeight: 700, lineHeight: 2, fontSize: 14.5, color: "#1f2937" }}>{msg}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><a href={MDR_URL} target="_blank" rel="noreferrer" style={{ textDecoration: "none", fontWeight: 900, borderRadius: 12, padding: "9px 16px", background: NAVY, color: "#fff", borderBottom: `3px solid ${GOLD}` }}>🌐 الدخول إلى منصة مدرستي</a>
        <button type="button" disabled={busy} onClick={async () => { setBusy(true); const o = { at: Date.now(), by: guardian ? "ولي الأمر" : "الطالب" }; await api.maPut(`${NODE}/ack/${c.bid}/${sid}`, o); setA(o); setBusy(false); }} style={{ fontFamily: "inherit", fontWeight: 900, borderRadius: 12, padding: "9px 16px", background: "#15803d", color: "#fff", border: "none", cursor: "pointer" }}>{busy ? "⏳" : guardian ? "✅ دخل ابني المنصة" : "✅ دخلت المنصة"}</button></div></div></div>;
}
