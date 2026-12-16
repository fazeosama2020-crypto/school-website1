import React, { useEffect, useState } from "react";

// ═══ ⚡ إضافة سريعة: طالب جديد أو معلم جديد ═══
// الطالب يُضاف إلى كشف فصله مع «تاريخ الالتحاق» فيُعامل جديداً ولا يدخل قوائم التميز (بلا غياب ولا تأخر) عن فترة سبقت التحاقه.
// المعلم يُضاف إلى سجل المعلمين برقم السجل المدني فيدخل بوابة المعلم مباشرة.
const QA_CSS = `.qa{font-family:'Cairo','Tajawal',sans-serif;color:#0f172a;max-width:1100px;margin:0 auto}
.qa-hero{border-radius:24px;padding:20px 22px;color:#fff;background:radial-gradient(circle at 12% 20%,rgba(230,198,90,.35),transparent 45%),linear-gradient(135deg,#0b2545,#13315c 55%,#1d4e89);box-shadow:0 22px 40px -26px #0b2545}
.qa-hero h2{margin:0;font-size:22px;font-weight:900}.qa-hero p{margin:4px 0 0;opacity:.88;font-weight:700;font-size:13px}
.qa-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px;margin-top:14px}
.qa-c{background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:16px;box-shadow:0 14px 30px -26px #0b2545}
.qa-c h3{margin:0 0 10px;font-size:17px;font-weight:900;color:#0b2545;display:flex;align-items:center;gap:8px}
.qa-l{display:block;font-size:12.5px;font-weight:800;color:#475569;margin:8px 0 4px}
.qa-i{width:100%;font-family:inherit;font-weight:700;font-size:15px;border:1.5px solid #cbd5e1;border-radius:14px;padding:10px 12px;background:#fff;box-sizing:border-box}
.qa-i:focus{outline:none;border-color:#c9a227;box-shadow:0 0 0 3px #fef3c7}
.qa-b{font-family:inherit;font-weight:900;font-size:15px;border:0;border-radius:14px;padding:12px 16px;cursor:pointer;background:linear-gradient(135deg,#c9a227,#e6c65a);color:#0b2545;width:100%;margin-top:12px}
.qa-b:disabled{opacity:.5;cursor:default}.qa-b.sec{background:#fff;border:1.5px solid #cbd5e1;width:auto;padding:6px 12px;font-size:12.5px;margin:0}
.qa-ok{background:#f0fdf4;border:1px solid #bbf7d0;color:#166534;border-radius:14px;padding:10px 12px;font-weight:800;font-size:13px;margin-top:10px}
.qa-er{background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;border-radius:14px;padding:10px 12px;font-weight:800;font-size:13px;margin-top:10px}
.qa-n{font-size:12px;font-weight:700;color:#64748b;margin-top:8px;line-height:1.7}
.qa-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 4px;border-top:1px solid #f1f5f9}
.qa-new{background:#dbeafe;color:#1d4ed8;border-radius:999px;padding:2px 10px;font-size:11.5px;font-weight:900}
.qa-chip{font-family:inherit;font-weight:800;font-size:12.5px;border:1.5px solid #cbd5e1;background:#fff;border-radius:999px;padding:5px 12px;cursor:pointer}.qa-chip.on{background:#0b2545;border-color:#0b2545;color:#fde68a}`;

const today = (api) => api.maKey(new Date());

export function QuickAdd({ api, by = "الإدارة" }) {
  const [ros, setRos] = useState(null); const [lic, setLic] = useState([]); const [staff, setStaff] = useState([]);
  const [S, setS] = useState({ name: "", nid: "", ck: "", d: "" }); const [T, setT] = useState({ name: "", nid: "", spec: "", role: "teacher" });
  const [busy, setBusy] = useState(false); const [sMsg, setSMsg] = useState(null); const [tMsg, setTMsg] = useState(null);
  const load = async () => { const [r, l, st] = await Promise.all([api.maGet(api.MA_ROSTER), api.maGet(api.LIC_NODE), api.maGet(api.PT_STAFF)]); setRos(api.ptObj(r)); setLic(api.ptVals(l).filter(x => x && x.name)); setStaff(api.ptVals(st).filter(x => x && x.name)); };
  useEffect(() => { load(); }, []);
  const cks = ros ? Object.keys(ros).filter(k => api.maArr(ros[k] && ros[k].students).length).sort((a, b) => a.localeCompare(b, "en", { numeric: true })) : [];
  const td = today(api);

  const addStu = async () => {
    const name = S.name.replace(/\s+/g, " ").trim(); const n = api.licNormId(S.nid); setSMsg(null);
    if (!name) return setSMsg({ e: "اكتب اسم الطالب" }); if (!S.ck) return setSMsg({ e: "اختر الفصل" });
    if (n && n.length !== 10) return setSMsg({ e: "رقم الهوية يجب أن يكون ١٠ أرقام (أو اتركه فارغاً)" });
    setBusy(true);
    try {
      const fresh = api.ptObj(await api.maGet(api.MA_ROSTER)); const nh = n ? await api.stuHash(n) : "";
      for (const [k, r] of Object.entries(fresh)) { const ex = api.maArr(r && r.students).find(x => x && ((nh && x.nh === nh) || (!nh && x.name === name))); if (ex) { setBusy(false); return setSMsg({ e: `الطالب موجود مسبقاً في ${api.maClassName(k)} — استخدم «🔀 نقل» إن أردت تغيير فصله` }); } }
      let id = api.maId(), back = false;
      if (nh) { const left = api.ptVals(await api.maGet(api.ROS_LEFT)).find(x => x && x.nh === nh); if (left && left.id) { id = left.id; back = true; } }
      const st = { id, name, add: S.d || td, ...(nh ? { nh, n4: n.slice(-4) } : {}) };
      const r = fresh[S.ck] || { ck: S.ck, students: [] }; const v = { ...r, ck: S.ck, students: [...api.maArr(r.students), st], updated: Date.now() };
      const ok = await api.maPut(`${api.MA_ROSTER}/${S.ck}`, v); if (ok === false) throw 0;
      api.rosLog(by, `إضافة سريعة: ${name} إلى ${api.maClassName(S.ck)}${back ? " (عائد)" : ""}`, "in");
      setRos(p => ({ ...p, [S.ck]: v })); setS({ ...S, name: "", nid: "" });
      setSMsg({ ok: `✅ أُضيف «${name}» إلى ${api.maClassName(S.ck)} كطالب جديد من ${api.maHijri(api.maDate(st.add))}${back ? " — وجدت سجله السابق فاستعدت غيابه وتأخره" : ""}` });
    } catch { setSMsg({ e: "⚠️ تعذّر الحفظ — تحقق من الاتصال" }); }
    setBusy(false);
  };

  const addTch = async () => {
    const name = T.name.replace(/\s+/g, " ").trim(); const n = api.licNormId(T.nid); setTMsg(null);
    if (!name) return setTMsg({ e: "اكتب اسم المعلم" }); if (n.length !== 10) return setTMsg({ e: "رقم السجل المدني ١٠ أرقام — يحتاجه المعلم للدخول" });
    setBusy(true);
    try {
      const h = await api.licHash(n);
      const [l, st] = await Promise.all([api.maGet(api.LIC_NODE), api.maGet(api.PT_STAFF)]);
      const e1 = api.ptVals(l).find(x => x && x.idHash === h), e2 = api.ptVals(st).find(x => x && x.idHash === h);
      if (e1 || e2) { setBusy(false); return setTMsg({ e: `رقم السجل مسجّل مسبقاً باسم «${(e1 || e2).name}»` }); }
      let msg;
      if (T.role === "teacher") {
        const ex = api.ptVals(l).find(x => x && !x.idHash && x.name === name);
        const r = ex ? { ...ex, idHash: h, id4: n.slice(-4), spec: ex.spec || T.spec } : { id: api.licId(), name, spec: T.spec.trim(), years: "", hasLicense: null, reasons: [], reasonText: "", expected: "", hasImg: false, idHash: h, id4: n.slice(-4), add: td };
        const ok = await api.maPut(`${api.LIC_NODE}/${r.id}`, r); if (ok === false) throw 0;
        msg = ex ? `✅ رُبط «${name}» الموجود في السجل برقم السجل المدني — يستطيع الدخول الآن` : `✅ أُضيف المعلم «${name}» — يدخل بوابة المعلم برقم سجله المدني`;
      } else {
        const v = { id: api.ptId(), name, idHash: h, id4: n.slice(-4), job: api.PT_ROLE_LBL[T.role], role: T.role, add: td };
        const ok = await api.maPut(`${api.PT_STAFF}/${v.id}`, v); if (ok === false) throw 0;
        msg = `✅ أُضيف «${name}» (${api.PT_ROLE_LBL[T.role]}) — يدخل برقم سجله المدني`;
      }
      setT({ name: "", nid: "", spec: "", role: T.role }); setTMsg({ ok: msg }); load();
    } catch { setTMsg({ e: "⚠️ تعذّر الحفظ — تحقق من الاتصال" }); }
    setBusy(false);
  };

  const unNew = async (ck, s) => {
    if (!window.confirm(`إلغاء علامة «جديد» عن ${s.name}؟\nسيُحتسب في قوائم التميز من بداية العام.`)) return;
    const r = ros[ck]; const v = { ...r, students: api.maArr(r.students).map(x => x.id === s.id ? (({ add, ...o }) => o)(x) : x), updated: Date.now() };
    if (await api.maPut(`${api.MA_ROSTER}/${ck}`, v) !== false) setRos(p => ({ ...p, [ck]: v }));
  };
  const setDate = async (ck, s, d) => {
    if (!d) return; const r = ros[ck]; const v = { ...r, students: api.maArr(r.students).map(x => x.id === s.id ? { ...x, add: d } : x), updated: Date.now() };
    if (await api.maPut(`${api.MA_ROSTER}/${ck}`, v) !== false) setRos(p => ({ ...p, [ck]: v }));
  };
  const newList = ros ? Object.entries(ros).flatMap(([ck, r]) => api.maArr(r && r.students).filter(x => x && x.add).map(s => ({ ck, s }))).sort((a, b) => String(b.s.add).localeCompare(String(a.s.add))) : [];
  const newT = [...lic, ...staff].filter(x => x.add).sort((a, b) => String(b.add).localeCompare(String(a.add)));

  return (
    <div className="qa" dir="rtl">
      <style>{QA_CSS}</style>
      <div className="qa-hero"><h2>⚡ إضافة سريعة — طالب أو معلم</h2><p>الطالب الجديد يُعلَّم «🆕 جديد» بتاريخ التحاقه فلا يظهر مميزاً في «بلا غياب ولا تأخر» ولا في عجلة الحظ عن فترة لم يكن فيها بالمدرسة • المعلم يدخل برقم سجله المدني فوراً</p></div>
      <div className="qa-g">
        <div className="qa-c">
          <h3>🎓 طالب جديد</h3>
          <label className="qa-l">اسم الطالب</label><input className="qa-i" value={S.name} onChange={e => setS({ ...S, name: e.target.value })} placeholder="الاسم رباعياً" />
          <label className="qa-l">رقم الهوية (اختياري — لدخوله ودخول ولي أمره)</label><input className="qa-i" inputMode="numeric" dir="ltr" value={S.nid} onChange={e => setS({ ...S, nid: api.licNormId(e.target.value).slice(0, 10) })} placeholder="1xxxxxxxxx" />
          <label className="qa-l">الفصل</label>
          <select className="qa-i" value={S.ck} onChange={e => setS({ ...S, ck: e.target.value })}><option value="">— اختر الفصل —</option>{cks.map(k => <option key={k} value={k}>{api.maClassName(k)} ({api.maAr(api.maArr(ros[k].students).length)})</option>)}</select>
          <label className="qa-l">تاريخ الالتحاق</label><input className="qa-i" type="date" value={S.d || td} max={td} onChange={e => setS({ ...S, d: e.target.value })} />
          <button className="qa-b" disabled={busy || !ros} onClick={addStu}>{busy ? "⏳ جارٍ الحفظ…" : "＋ إضافة الطالب"}</button>
          {sMsg && <div className={sMsg.ok ? "qa-ok" : "qa-er"}>{sMsg.ok || sMsg.e}</div>}
          <div className="qa-n">💡 إن كان الطالب خرج سابقاً من المدرسة وعاد، اكتب هويته ليُستعاد سجله.</div>
        </div>
        <div className="qa-c">
          <h3>👨‍🏫 معلم أو موظف جديد</h3>
          <label className="qa-l">الاسم</label><input className="qa-i" value={T.name} onChange={e => setT({ ...T, name: e.target.value })} placeholder="الاسم كما في نظام حضوري والجدول" />
          <label className="qa-l">رقم السجل المدني (للدخول)</label><input className="qa-i" inputMode="numeric" dir="ltr" value={T.nid} onChange={e => setT({ ...T, nid: api.licNormId(e.target.value).slice(0, 10) })} placeholder="1xxxxxxxxx" />
          <label className="qa-l">الصفة</label>
          <div className="flex gap-2 flex-wrap">{[["teacher", "معلم"], ["admin", "إداري"], ["counselor", "مرشد طلابي"], ["deputy", "وكيل"]].map(([k, l]) => <button key={k} type="button" className={`qa-chip ${T.role === k ? "on" : ""}`} onClick={() => setT({ ...T, role: k })}>{l}</button>)}</div>
          {T.role === "teacher" && <><label className="qa-l">التخصص (اختياري)</label><input className="qa-i" value={T.spec} onChange={e => setT({ ...T, spec: e.target.value })} placeholder="مثال: رياضيات" /></>}
          <button className="qa-b" disabled={busy} onClick={addTch}>{busy ? "⏳ جارٍ الحفظ…" : "＋ إضافة"}</button>
          {tMsg && <div className={tMsg.ok ? "qa-ok" : "qa-er"}>{tMsg.ok || tMsg.e}</div>}
          <div className="qa-n">💡 اكتب الاسم مطابقاً لاسمه في «حضوري» والجدول المدرسي حتى تُربط إحصائياته تلقائياً. إن كان اسمه موجوداً في السجل بلا هوية فسيُربط بدلاً من تكراره.</div>
        </div>
      </div>
      <div className="qa-g">
        <div className="qa-c">
          <h3>🆕 الطلاب المعلَّمون «جدد» ({api.maAr(newList.length)})</h3>
          {!ros ? <div className="qa-n">جارٍ التحميل…</div> : !newList.length ? <div className="qa-n">لا يوجد طلاب جدد.</div> : newList.slice(0, 80).map(({ ck, s }) => (
            <div key={s.id} className="qa-r"><b style={{ flex: "1 1 180px" }}>{s.name}</b><small style={{ fontWeight: 800, color: "#64748b" }}>{api.maClassName(ck)}</small><span className="qa-new">🆕 منذ {api.maHijri(api.maDate(s.add))}</span>
              <input type="date" className="qa-i" style={{ width: 150, padding: "4px 8px", fontSize: 12.5 }} defaultValue={s.add} max={td} title="تعديل تاريخ الالتحاق" onChange={e => setDate(ck, s, e.target.value)} />
              <button className="qa-b sec" onClick={() => unNew(ck, s)}>إلغاء «جديد»</button></div>))}
        </div>
        <div className="qa-c">
          <h3>🧑‍🏫 المضافون حديثاً من المعلمين والموظفين ({api.maAr(newT.length)})</h3>
          {!newT.length ? <div className="qa-n">لا أحد بعد.</div> : newT.slice(0, 40).map(x => <div key={x.id} className="qa-r"><b style={{ flex: 1 }}>{x.name}</b><small style={{ fontWeight: 800, color: "#64748b" }}>{x.job || x.spec || "معلم"}</small><span className="qa-new">🆕 {api.maHijri(api.maDate(x.add))}</span></div>)}
          <div className="qa-n">لتعديل الصلاحيات أو الحذف: «بوابات الدخول والصلاحيات».</div>
        </div>
      </div>
    </div>
  );
}
