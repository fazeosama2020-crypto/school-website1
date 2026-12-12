// ═══════════════════════════════════════════════════════════════════════════
//  🤖 الغياب الآلي والتحقق من الأعذار — صفحة المدير/الوكيل
//  • تشغيل وإيقاف ووقت الإرسال ونص الرسائل        school-absauto-cfg
//  • سجل رسائل الغياب اليومية                     school-absauto-log/{يوم}/{sid}
//  • قرارات الأعذار الآلية (رسمي/غير رسمي/مراجعة)  school-absauto-ai/{مفتاح}
//  • دليل جوالات أولياء الأمور (استيراد Excel أو يدوي) school-gph/{sid}
//  التنفيذ الفعلي في api/absauto.js (يستدعيه GitHub Actions كل ٥ دقائق)
// ═══════════════════════════════════════════════════════════════════════════
import React, { useState, useEffect, useMemo } from "react";

const NAVY = "#0b2545", NAVY2 = "#13315c", GOLD = "#c9a227", GRN = "#15803d", RED = "#b91c1c", AMB = "#b45309";
const N = { CFG: "school-absauto-cfg", LOG: "school-absauto-log", AI: "school-absauto-ai", RUN: "school-absauto-run", GPH: "school-gph" };
const DEF = {
  on: false, at: "09:30", until: "13:30", sms: true, push: true, ai: true, rej: true,
  school: "متوسطة الأمير عبدالمجيد الأولى",
  msgU: "ولي أمر الطالب {الطالب}: نفيدكم بغياب ابنكم اليوم {اليوم} {التاريخ} دون عذر. نأمل رفع العذر الرسمي عبر موقع المدرسة خلال ٣ أيام. {المدرسة}",
  msgX: "ولي أمر الطالب {الطالب}: لم يُقبل العذر المرفوع عن غياب {اليوم} {التاريخ} لأنه غير رسمي، ويبقى الغياب بدون عذر. يُقبل تقرير طبي أو مستند من جهة رسمية. {المدرسة}"
};
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => (Array.isArray(v) ? v.filter(Boolean) : v && typeof v === "object" ? Object.values(v).filter(Boolean) : []);
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const pad = n => String(n).padStart(2, "0");
const key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hij = k => { try { const [y, m, d] = String(k).split("-").map(Number); return new Date(y, m - 1, d, 12).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { weekday: "long", day: "numeric", month: "long" }); } catch { return k; } };
const when = t => { try { return new Date(t).toLocaleString("ar-SA-u-nu-arab", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); } catch { return ""; } };
const nn = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const digits = s => String(s ?? "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g, "");
const normPh = p => { let n = digits(p); if (n.startsWith("00966")) n = n.slice(2); if (n.startsWith("05") && n.length === 10) n = "966" + n.slice(1); else if (n.startsWith("5") && n.length === 9) n = "966" + n; return /^9665\d{8}$/.test(n) ? n : ""; };
const segs = t => { const n = [...String(t || "")].length; return n <= 70 ? 1 : Math.ceil(n / 67); };
const V = { official: ["رسمي — قُبل", GRN, "#dcfce7"], unofficial: ["غير رسمي — رُفض", RED, "#fee2e2"], unclear: ["يحتاج مراجعة الوكيل", AMB, "#fef3c7"] };
const hashId = async n => { const d = new TextEncoder().encode("pam-stu:" + digits(n)); const b = await crypto.subtle.digest("SHA-256", d); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); };

const CSS = `.aa{direction:rtl;color:#0f172a;display:grid;gap:14px;max-width:1050px;margin:0 auto}
.aa-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:16px;box-shadow:0 14px 30px -26px rgba(15,23,42,.6)}
.aa-hero{border-radius:24px;padding:20px 22px;color:#fff;background:linear-gradient(120deg,${NAVY},${NAVY2} 55%,#1d4e89);border-bottom:4px solid ${GOLD}}
.aa-hero h2{margin:0;font-size:22px;font-weight:900}.aa-hero p{margin:6px 0 0;font-size:13.5px;font-weight:700;opacity:.9;line-height:1.9}
.aa-b{border:none;border-radius:13px;padding:9px 15px;font-family:inherit;font-weight:800;font-size:13.5px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.aa-b:disabled{opacity:.5;cursor:default}.aa-nv{background:${NAVY};color:#fff}.aa-gd{background:${GOLD};color:${NAVY}}.aa-gh{background:#fff;color:#334155;border:1.5px solid #e2e8f0}
.aa-in{border:1.5px solid #e2e8f0;border-radius:12px;padding:8px 11px;font-family:inherit;font-size:14px;font-weight:700;background:#fff;color:#0f172a;width:100%;box-sizing:border-box}
.aa-tab{border:1.5px solid #e2e8f0;background:#fff;border-radius:999px;padding:8px 16px;font-family:inherit;font-weight:800;font-size:13.5px;cursor:pointer;color:#334155}
.aa-tab.on{background:${NAVY};color:#fff;border-color:${NAVY}}
.aa-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.aa-kp>div{border-radius:16px;padding:10px 12px;background:var(--b);color:var(--c)}.aa-kp b{font-size:24px;font-weight:900;display:block}.aa-kp span{font-size:12.5px;font-weight:800}
.aa-row{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;border:1px solid #e2e8f0;border-radius:14px;padding:9px 12px;border-inline-start:5px solid var(--c)}
.aa-chip{border-radius:999px;padding:2px 10px;font-size:12px;font-weight:800;display:inline-block}
.aa-sw{width:54px;height:30px;border-radius:999px;border:none;position:relative;cursor:pointer;transition:.2s}.aa-sw i{position:absolute;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:.2s;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.aa-ck{display:flex;gap:8px;align-items:center;font-size:13.5px;font-weight:800;cursor:pointer}.aa-ck input{width:18px;height:18px}
.aa-g{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}.aa-l{font-size:12.5px;font-weight:900;color:#475569;display:grid;gap:4px}
.aa-hint{font-size:12.5px;font-weight:700;color:#64748b;line-height:1.9}`;

const Sw = ({ on, set }) => <button className="aa-sw" style={{ background: on ? GRN : "#cbd5e1" }} onClick={() => set(!on)} aria-label="تشغيل"><i style={{ right: on ? 3 : 27 }} /></button>;

export function AbsAuto({ api, by = "الإدارة" }) {
  const [tab, setTab] = useState("today");
  const [C, setC] = useState(DEF); const [C0, setC0] = useState(DEF);
  const [run, setRun] = useState(null); const [log, setLog] = useState({}); const [ai, setAi] = useState({});
  const [ros, setRos] = useState({}); const [gph, setGph] = useState({});
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [testPh, setTestPh] = useState(""); const [dk, setDk] = useState(key(new Date()));
  const [imp, setImp] = useState(null); const [cls, setCls] = useState(""); const [q, setQ] = useState("");
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 4500); };

  const load = async () => {
    const [c, r, a, ro, g] = await Promise.all([api.maGet(N.CFG), api.maGet(N.RUN), api.maGet(N.AI), api.maGet(api.MA_ROSTER), api.maGet(N.GPH)]);
    const cc = { ...DEF, ...obj(c) }; setC(cc); setC0(cc); setRun(r); setAi(obj(a)); setRos(obj(ro)); setGph(obj(g));
  };
  useEffect(() => { load(); }, []);
  useEffect(() => { api.maGet(`${N.LOG}/${dk}`).then(v => setLog(obj(v))); }, [dk]);

  const students = useMemo(() => { const L = []; Object.entries(ros).forEach(([ck, r]) => arr(obj(r).students).forEach(s => { if (s && s.id && s.name) L.push({ sid: String(s.id), name: s.name, ck, nh: s.nh || "", cls: api.className ? api.className(ck) : ck }); })); return L; }, [ros]);
  const covered = students.filter(s => obj(gph[s.sid]).ph).length;
  const dirty = JSON.stringify(C) !== JSON.stringify(C0);

  const save = async (patch) => { const v = { ...C, ...(patch || {}) }; setBusy(true); const ok = await api.maPut(N.CFG, { ...v, by, at: Date.now() }); setBusy(false); if (!ok) { toast("⚠️ تعذّر الحفظ"); return; } setC(v); setC0(v); toast("✅ حُفظت الإعدادات"); };
  const call = async body => { setBusy(true); try { const r = await fetch("/api/absauto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json(); setBusy(false); return j; } catch (e) { setBusy(false); return { ok: false, msg: e.message }; } };
  const runNow = async () => { if (!window.confirm("تشغيل الآن؟ سيُفحص ما ينتظر من أعذار، وتُرسل رسائل الغياب لغائبي اليوم الذين لم تصلهم رسالة.")) return; const j = await call({ act: "run" }); toast(j.ok ? `✅ تم التشغيل — رسائل غياب: ${ar((j.alerts && j.alerts.alerts) || 0)} • أعذار فُحصت: ${ar(arr(j.log).filter(x => x.ex).length)}` : "⚠️ " + (j.msg || "تعذّر التشغيل")); load(); api.maGet(`${N.LOG}/${dk}`).then(v => setLog(obj(v))); };
  const test = async () => { if (!normPh(testPh)) { toast("⚠️ أدخل رقم جوال صحيحاً يبدأ بـ 05"); return; } const j = await call({ act: "test", ph: testPh }); toast(j.ok ? j.msg : "⚠️ " + (j.msg || "تعذّر الإرسال")); };

  // ── استيراد الجوالات من Excel/CSV: يتعرّف على عمود الجوال، ثم يطابق بالهوية (إن وُجدت) أو بالاسم ──
  const onFile = async f => {
    if (!f) return; setBusy(true);
    try {
      const XLSX = await api.xlsx(); const wb = XLSX.read(await f.arrayBuffer()); const rows = [];
      wb.SheetNames.forEach(n => XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: "" }).forEach(r => rows.push(r.map(c => String(c ?? "").trim()))));
      const byNh = {}, byName = {}; students.forEach(s => { if (s.nh) byNh[s.nh] = s; (byName[nn(s.name)] = byName[nn(s.name)] || []).push(s); });
      const hit = {}, miss = []; let nPh = 0;
      for (const r of rows) {
        const phC = r.find(c => normPh(c)); if (!phC) continue; nPh++; const ph = normPh(phC);
        let s = null; const idC = r.find(c => /^[12]\d{9}$/.test(digits(c)) && c !== phC); if (idC) s = byNh[await hashId(idC)] || null;
        if (!s) { const nm = r.filter(c => c !== phC && /[؀-ۿ]{2,}/.test(c)).sort((a, b) => b.length - a.length)[0]; const L = nm ? byName[nn(nm)] : null; if (L && L.length === 1) s = L[0]; else if (nm) { const t = nn(nm).split(" "); const C2 = students.filter(x => { const u = nn(x.name).split(" "); return u[0] === t[0] && u[u.length - 1] === t[t.length - 1] && u.length > 1 && t.length > 1; }); if (C2.length === 1) s = C2[0]; } if (!s) miss.push(nm || phC); }
        if (s) hit[s.sid] = { ph, n: s.name };
      }
      setImp({ f: f.name, nPh, hit, miss: miss.slice(0, 40), nMiss: miss.length });
    } catch { toast("⚠️ تعذّرت قراءة الملف — تأكد أنه Excel أو CSV"); }
    setBusy(false);
  };
  const impSave = async () => { const P = {}; Object.entries(imp.hit).forEach(([sid, v]) => { P[`${N.GPH}/${sid}`] = { ...v, src: "xls", at: Date.now(), by }; }); setBusy(true); await api.fbPatch(P); setBusy(false); setImp(null); toast(`✅ حُفظ ${ar(Object.keys(P).length)} رقم`); load(); };
  const setOne = async (s, v) => { const ph = normPh(v); if (v && !ph) { toast("⚠️ رقم غير صحيح"); return; } const ok = await api.maPut(`${N.GPH}/${s.sid}`, ph ? { ph, n: s.name, src: "man", at: Date.now(), by } : null); if (ok) { setGph(g => { const n = { ...g }; if (ph) n[s.sid] = { ph, n: s.name }; else delete n[s.sid]; return n; }); toast(ph ? "✅ حُفظ الرقم" : "🗑 حُذف الرقم"); } };

  const L = Object.entries(log).map(([sid, v]) => ({ sid, ...obj(v) })).sort((a, b) => String(a.ck).localeCompare(String(b.ck)) || String(a.n).localeCompare(String(b.n), "ar"));
  const K = { all: L.length, sms: L.filter(x => x.sms === 1).length, fail: L.filter(x => x.sms === 0).length, noph: L.filter(x => x.sms === -2).length, push: L.filter(x => x.push === 1).length };
  const D = Object.entries(ai).map(([k, v]) => ({ k, ...obj(v) })).filter(x => V[x.v]).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 80);
  const KD = { official: D.filter(x => x.v === "official").length, unofficial: D.filter(x => x.v === "unofficial").length, unclear: D.filter(x => x.v === "unclear").length };
  const classes = [...new Set(students.map(s => s.ck))].sort();
  const SL = students.filter(s => (!cls || s.ck === cls) && (!q || nn(s.name).includes(nn(q))));

  return <div className="aa"><style>{CSS}</style>
    <div className="aa-hero"><h2>🤖 الغياب الآلي والتحقق من الأعذار</h2>
      <p>يقرأ الذكاء الاصطناعي أعذار أولياء الأمور فور رفعها: العذر الرسمي يُقبل ويتحول الغياب إلى «بعذر» تلقائياً، وغير الرسمي يُرفض وتصل ولي الأمر رسالة. وبعد وقت الإرسال تصل رسالة غياب لكل غائب ليس له عذر مقبول — مرة واحدة في اليوم.</p></div>
    {msg && <div className="aa-card" style={{ textAlign: "center", fontWeight: 900, color: /^[✅🗑]/.test(msg) ? GRN : RED }}>{msg}</div>}

    <div className="aa-card" style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", borderTop: `4px solid ${C.on ? GRN : "#94a3b8"}` }}>
      <Sw on={C.on} set={v => save({ on: v })} />
      <div style={{ flex: 1, minWidth: 200 }}><b style={{ fontSize: 16, color: C.on ? GRN : "#475569" }}>{C.on ? "● يعمل تلقائياً" : "○ متوقف"}</b>
        <div className="aa-hint">{run && run.at ? `آخر تشغيل: ${ar(run.at)}` : "لم يعمل بعد"} • تغطية الجوالات: {ar(covered)} من {ar(students.length)} طالب</div></div>
      <button className="aa-b aa-gd" disabled={busy} onClick={runNow}>▶ تشغيل الآن</button>
    </div>

    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{[["today", "📨 رسائل الغياب"], ["exc", "🧾 قرارات الأعذار"], ["phones", "📱 جوالات أولياء الأمور"], ["cfg", "⚙️ الإعدادات"]].map(([k, l]) => <button key={k} className={"aa-tab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>)}</div>

    {tab === "today" && <div className="aa-card" style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: NAVY }}>اليوم:</b><input type="date" className="aa-in" style={{ width: 170 }} value={dk} onChange={e => setDk(e.target.value)} /><span className="aa-hint">{hij(dk)}</span></div>
      <div className="aa-kp">
        <div style={{ "--b": "#eff6ff", "--c": NAVY }}><b>{ar(K.all)}</b><span>غائب عولج</span></div>
        <div style={{ "--b": "#dcfce7", "--c": GRN }}><b>{ar(K.sms)}</b><span>رسالة نصية وصلت</span></div>
        <div style={{ "--b": "#f5f3ff", "--c": "#6d28d9" }}><b>{ar(K.push)}</b><span>إشعار في حساب الطالب</span></div>
        <div style={{ "--b": "#fef3c7", "--c": AMB }}><b>{ar(K.noph)}</b><span>لا يوجد رقم جوال</span></div>
        <div style={{ "--b": "#fee2e2", "--c": RED }}><b>{ar(K.fail)}</b><span>تعذّر الإرسال</span></div>
      </div>
      {!L.length ? <div className="aa-hint" style={{ textAlign: "center", padding: 20 }}>لا رسائل في هذا اليوم. الطلاب الذين لهم عذر مقبول لا تصلهم رسالة.</div> :
        L.map(x => <div key={x.sid} className="aa-row" style={{ "--c": x.sms === 1 ? GRN : x.sms === 0 ? RED : x.push ? "#6d28d9" : AMB }}>
          <div><b>{x.n}</b> <span className="aa-hint">— {api.className ? api.className(x.ck) : x.ck} • {ar(x.at || "")}</span>{x.e ? <div style={{ fontSize: 12, color: RED, fontWeight: 700 }}>{x.e}</div> : null}</div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            <span className="aa-chip" style={x.sms === 1 ? { background: "#dcfce7", color: GRN } : x.sms === 0 ? { background: "#fee2e2", color: RED } : { background: "#fef3c7", color: AMB }}>{x.sms === 1 ? `✉️ وصلت${x.ph ? " …" + ar(x.ph) : ""}` : x.sms === 0 ? "✉️ فشلت" : x.sms === -1 ? "✉️ معطّلة" : "📵 بلا رقم"}</span>
            {x.push ? <span className="aa-chip" style={{ background: "#f5f3ff", color: "#6d28d9" }}>🔔 إشعار</span> : null}</div>
        </div>)}
    </div>}

    {tab === "exc" && <div className="aa-card" style={{ display: "grid", gap: 10 }}>
      <div className="aa-kp">{Object.entries(V).map(([k, [l, c, b]]) => <div key={k} style={{ "--b": b, "--c": c }}><b>{ar(KD[k])}</b><span>{l}</span></div>)}</div>
      <div className="aa-hint">الأعذار «غير الواضحة» تبقى في صفحة الأعذار للوكيل مع ملاحظة الذكاء الاصطناعي، ولا تُرسل رسالة غياب لذلك اليوم حتى يُبت فيها. يمكن للإدارة تعديل أي قرار آلي من صفحة الأعذار.</div>
      {!D.length ? <div className="aa-hint" style={{ textAlign: "center", padding: 20 }}>لم تُفحص أعذار بعد.</div> :
        D.map(x => { const [l, c, b] = V[x.v]; return <div key={x.k} className="aa-row" style={{ "--c": c }}>
          <div><b>{x.n || "—"}</b> <span className="aa-hint">— {arr(x.d).map(hij).join("، ")} • {x.src === "p" ? "بوابة ولي الأمر" : "بوابة الأعذار"}</span>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#334155", marginTop: 3 }}>{x.doc ? `📄 ${x.doc}${x.issuer ? " — " + x.issuer : ""} • ` : ""}{x.why}</div>
            {x.sent ? <div className="aa-hint">{x.sent.sms === 1 ? "✉️ أُرسلت رسالة الرفض" : x.sent.sms === 0 ? "✉️ تعذّر إرسال رسالة الرفض" : "📵 لا رقم جوال"}{x.sent.push ? " • 🔔 إشعار" : ""}</div> : null}</div>
          <div style={{ textAlign: "center" }}><span className="aa-chip" style={{ background: b, color: c }}>{l}</span><div className="aa-hint">{when(x.at)}</div></div>
        </div>; })}
    </div>}

    {tab === "phones" && <div className="aa-card" style={{ display: "grid", gap: 12 }}>
      <div className="aa-kp"><div style={{ "--b": "#dcfce7", "--c": GRN }}><b>{ar(covered)}</b><span>طالب له رقم</span></div><div style={{ "--b": "#fef3c7", "--c": AMB }}><b>{ar(students.length - covered)}</b><span>بلا رقم (يصله إشعار الحساب فقط)</span></div></div>
      <div className="aa-hint">ارفع ملف Excel فيه جوالات أولياء الأمور (مثل تصدير بيانات الطلاب من نظام نور). يتعرّف النظام على عمود الجوال تلقائياً، ويطابق الطالب برقم الهوية إن وُجد وإلا بالاسم. كما تُحفظ الأرقام تلقائياً من الأعذار التي يرفعها أولياء الأمور.</div>
      <label className="aa-b aa-nv" style={{ width: "fit-content" }}>📥 استيراد من Excel<input type="file" accept=".xlsx,.xls,.csv" hidden onChange={e => { onFile(e.target.files[0]); e.target.value = ""; }} /></label>
      {imp && <div style={{ border: `2px solid ${GOLD}`, borderRadius: 16, padding: 12, display: "grid", gap: 8 }}>
        <b>📄 {imp.f}</b><div style={{ fontWeight: 800 }}>صفوف فيها جوال: {ar(imp.nPh)} • طُوبق: <span style={{ color: GRN }}>{ar(Object.keys(imp.hit).length)}</span> • لم يُطابق: <span style={{ color: RED }}>{ar(imp.nMiss)}</span></div>
        {imp.miss.length ? <div className="aa-hint">غير المطابَقين: {imp.miss.join("، ")}{imp.nMiss > imp.miss.length ? " …" : ""}</div> : null}
        <div style={{ display: "flex", gap: 8 }}><button className="aa-b aa-gd" disabled={busy || !Object.keys(imp.hit).length} onClick={impSave}>💾 حفظ الأرقام المطابَقة</button><button className="aa-b aa-gh" onClick={() => setImp(null)}>إلغاء</button></div></div>}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><select className="aa-in" style={{ width: 200 }} value={cls} onChange={e => setCls(e.target.value)}><option value="">كل الفصول</option>{classes.map(k => <option key={k} value={k}>{api.className ? api.className(k) : k}</option>)}</select><input className="aa-in" style={{ width: 220 }} placeholder="🔎 بحث بالاسم" value={q} onChange={e => setQ(e.target.value)} /></div>
      <div style={{ display: "grid", gap: 6 }}>{SL.slice(0, 300).map(s => { const ph = obj(gph[s.sid]).ph; return <div key={s.sid} className="aa-row" style={{ "--c": ph ? GRN : "#cbd5e1" }}>
        <div><b>{s.name}</b> <span className="aa-hint">— {s.cls}</span></div>
        <input className="aa-in" dir="ltr" style={{ width: 150, textAlign: "center" }} defaultValue={ph ? "0" + ph.slice(3) : ""} placeholder="05xxxxxxxx" onBlur={e => { const v = e.target.value.trim(); if ((normPh(v) || "") !== (ph || "")) setOne(s, v); }} />
      </div>; })}</div>
    </div>}

    {tab === "cfg" && <div className="aa-card" style={{ display: "grid", gap: 14 }}>
      <div className="aa-g">
        <label className="aa-l">وقت بدء إرسال رسائل الغياب<input type="time" className="aa-in" value={C.at} onChange={e => setC({ ...C, at: e.target.value })} /><span className="aa-hint">بعد اكتمال تحضير الحصة الثانية</span></label>
        <label className="aa-l">آخر وقت للإرسال<input type="time" className="aa-in" value={C.until} onChange={e => setC({ ...C, until: e.target.value })} /><span className="aa-hint">من يُسجَّل غائباً بعد البدء تصله الرسالة حتى هذا الوقت</span></label>
        <label className="aa-l">اسم المدرسة في التوقيع<input className="aa-in" value={C.school} onChange={e => setC({ ...C, school: e.target.value })} /></label>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <label className="aa-ck"><input type="checkbox" checked={C.ai} onChange={e => setC({ ...C, ai: e.target.checked })} />🧾 فحص الأعذار آلياً بالذكاء الاصطناعي (الرسمي يُقبل ويتحول الغياب إلى «بعذر»)</label>
        <label className="aa-ck"><input type="checkbox" checked={C.rej} onChange={e => setC({ ...C, rej: e.target.checked })} />❌ رفض العذر غير الرسمي آلياً وإبلاغ ولي الأمر (إن أُلغي يبقى للوكيل)</label>
        <label className="aa-ck"><input type="checkbox" checked={C.sms} onChange={e => setC({ ...C, sms: e.target.checked })} />✉️ إرسال رسالة نصية SMS (برصيد «موبايل.نت»)</label>
        <label className="aa-ck"><input type="checkbox" checked={C.push} onChange={e => setC({ ...C, push: e.target.checked })} />🔔 إشعار مجاني في حساب الطالب/ولي الأمر بالموقع</label>
      </div>
      {[["msgU", "📨 رسالة الغياب بدون عذر"], ["msgX", "❌ رسالة رفض العذر غير الرسمي"]].map(([k, l]) => <label key={k} className="aa-l">{l}
        <textarea className="aa-in" rows={3} value={C[k]} onChange={e => setC({ ...C, [k]: e.target.value })} />
        <span className="aa-hint">المتغيرات: {"{الطالب} {اليوم} {التاريخ} {المدرسة}"} • الطول التقريبي: {ar([...C[k]].length + 20)} حرفاً = {ar(segs(C[k] + " ".repeat(20)))} رسالة نصية لكل ولي أمر</span></label>)}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="aa-b aa-gd" disabled={busy || !dirty} onClick={() => save()}>💾 حفظ الإعدادات</button><button className="aa-b aa-gh" onClick={() => setC({ ...DEF, on: C.on })}>↺ النصوص الافتراضية</button></div>
      <div style={{ borderTop: "1px dashed #cbd5e1", paddingTop: 12, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: NAVY }}>🧪 رسالة تجريبية:</b><input className="aa-in" dir="ltr" style={{ width: 160 }} placeholder="05xxxxxxxx" value={testPh} onChange={e => setTestPh(e.target.value)} /><button className="aa-b aa-nv" disabled={busy} onClick={test}>إرسال</button></div>
    </div>}
  </div>;
}
