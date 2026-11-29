// ══════════════════════════════════════════════════════════
// 🏫 زيارات الفصول — تُقسَّم الفصول على أعضاء الإدارة والتوجيه، ويزور كل عضو فصوله ومعه معلم أو أكثر عند الحاجة
//   يقيّم بنود الزيارة، ويرصد الإيجابيات ونقاط الخلل والقصور، ويحدد أهداف الزيارة وما اتُّفق عليه، ويوثّق بالصور
//   school-zc/{cid} = {id, title, from, to, members[], goals[], items[[k,ic,t]], assign:{ck:memberKey}, status, at, by}
//   school-zc-rec/{cid}/{ck} = {ck, mk, member, date, per, teachers[], goals[], sc:{k:{r,n}}, strengths, gaps[], agreed[{t,who,due,ok}], comment, photos[{k,cap}], done, at, by}
//   school-zc-img/{cid}/{ck}/{k} = {d} صور الشواهد (تُجلب عند فتح الزيارة فقط)
// ══════════════════════════════════════════════════════════
import { React, useState, useEffect, obj, arr, ar, uid, esc, nrm, hDate, gDay, Av, shrinkImg, loadPeople, loadStudents, printDoc, printHead, dkey,
  LfStyle, Field, ListEd, PeoplePick, Loading, GRP } from "./core.jsx";

const NC = "school-zc", NCR = "school-zc-rec", NCI = "school-zc-img";
const MAXP = 6;
const ITEMS0 = [["clean", "🧹", "نظافة الفصل وترتيبه وتهويته"], ["furn", "🪑", "سلامة الأثاث والإضاءة والتكييف"], ["tech", "🖥️", "جاهزية السبورة والوسائل التقنية"], ["disc", "🎯", "انضباط الطلاب وهدوء الفصل"], ["att", "🗓️", "حضور الطلاب وتوثيق الغياب"],
  ["books", "📚", "حضور الكتب والأدوات والدفاتر"], ["boards", "📌", "لوحات الفصل: الجدول والقواعد ولوحة التميز"], ["rules", "🤝", "تطبيق قواعد السلوك والتعامل الصفي"], ["part", "🙋", "تفاعل الطلاب ومشاركتهم في التعلم"], ["safe", "🛡️", "الأمن والسلامة: المخارج والكهرباء والنوافذ"]];
const GOALS0 = ["متابعة البيئة الصفية وجاهزيتها للتعلم", "الاطمئنان على انضباط الطلاب وحضورهم", "رصد احتياجات الفصل والطلاب ومعالجتها", "تعزيز الممارسات الإيجابية ونقل التميز", "دعم المعلم ومتابعة تطبيق قواعد الفصل"];
const RT = [[4, "ممتاز", "#15803d"], [3, "جيد", "#0369a1"], [2, "مقبول", "#b45309"], [1, "ضعيف", "#b91c1c"]];
const ORD = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة"];
const rtOf = v => RT.find(x => x[0] === +v);
const itemsOf = Z => arr(Z.items).length ? arr(Z.items) : ITEMS0;
const avgOf = (r, Z) => { const L = itemsOf(Z).map(([k]) => +obj(obj(r.sc)[k]).r).filter(Boolean); return L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0; };
const pct = a => Math.round(a / 4 * 100);
const weak = (r, Z) => itemsOf(Z).filter(([k]) => { const v = +obj(obj(r.sc)[k]).r; return v && v <= 2; });
const MEM_GROUPS = ["principal", "deputy", "counselor", "activity", "admin"];

function autoAssign(classes, members, mode) {
  const A = {}; if (!members.length) return A; const cks = classes.map(c => c.ck);
  if (mode === "grade") { const per = Math.ceil(cks.length / members.length); cks.forEach((ck, i) => { A[ck] = members[Math.min(members.length - 1, Math.floor(i / per))].key; }); }
  else cks.forEach((ck, i) => { A[ck] = members[i % members.length].key; });
  return A;
}

// ══════════ الإدارة ══════════
export function ClassVisitsAdmin({ api, me }) {
  const [C, setC] = useState(null); const [R, setR] = useState(null); const [P, setP] = useState(null); const [ST, setST] = useState(null); const [cur, setCur] = useState(null); const [mk, setMk] = useState(null); const [open, setOpen] = useState(null); const [tab, setTab] = useState("board");
  const load = async () => { const [c, r] = await Promise.all([api.maGet(NC), api.maGet(NCR)]); const L = Object.values(obj(c)).filter(x => x && x.id).sort((a, b) => (b.at || 0) - (a.at || 0)); setC(L); setR(obj(r)); if (!cur && L[0]) setCur(L[0].id); };
  useEffect(() => { load(); loadPeople(api).then(setP).catch(() => setP({ principal: [], deputy: [], counselor: [], activity: [], admin: [], teachers: [], byCk: {}, all: [] })); loadStudents(api).then(setST).catch(() => setST({ S: [], byCk: {}, classes: [] })); }, []);
  if (!C || !P || !ST || !R) return <div className="lf"><LfStyle /><Loading /></div>;
  const Z = C.find(x => x.id === cur);
  if (open && Z) return <ClassVisitForm api={api} me={me} P={P} ST={ST} Z={Z} ck={open} r0={obj(obj(R[Z.id])[open])} canAll onClose={async ch => { setOpen(null); if (ch) await load(); }} />;
  if (mk) return <CycleMaker api={api} me={me} P={P} ST={ST} base={mk} onClose={async id => { setMk(null); await load(); if (id) setCur(id); }} />;
  const allDone = C.reduce((s, z) => s + Object.values(obj(R[z.id])).filter(r => r && r.done).length, 0);
  return <div className="lf"><LfStyle />
    <div className="lf-hero" style={{ "--h1": "#0b2545", "--h2": "#0f766e" }}>
      <h2>🏫 زيارات الفصول</h2>
      <p>تُقسَّم الفصول على أعضاء الإدارة والتوجيه، فيزور كل عضو فصوله ومعه معلم أو أكثر عند الحاجة: يقيّم بنود الزيارة، ويرصد الإيجابيات ونقاط الخلل والقصور، ويحدد ما اتُّفق عليه، ويوثّق بالصور والشواهد.</p>
      <div className="lf-kp"><div><b>{ar(C.length)}</b><small>دورة زيارات</small></div><div><b>{ar(allDone)}</b><small>زيارة منجزة</small></div>
        <div style={{ marginInlineStart: "auto", background: "transparent", border: 0, padding: 0, display: "flex", alignItems: "center" }}><button className="lf-b g" style={{ fontSize: 15, padding: "11px 20px" }} onClick={() => setMk({})}>➕ دورة زيارات فصول</button></div></div>
    </div>
    {!C.length ? <div className="lf-card lf-empty"><b>🏫</b>لم تُنشأ دورة زيارات فصول بعد — أنشئ دورة ووزّع الفصول على الأعضاء بضغطة</div> : <>
      <div className="lf-chips">{C.map(z => { const rr = obj(R[z.id]); const tot = Object.keys(obj(z.assign)).length, dn = Object.values(rr).filter(r => r && r.done).length; return <button key={z.id} className={"lf-chip" + (z.id === cur ? " on" : "")} onClick={() => setCur(z.id)}>{z.title} <small>{ar(dn)}/{ar(tot)}</small></button>; })}</div>
      {Z && <CycleView api={api} P={P} ST={ST} Z={Z} RR={obj(R[Z.id])} tab={tab} setTab={setTab} setOpen={setOpen} onEdit={() => setMk(Z)} />}
    </>}
  </div>;
}

function CycleMaker({ api, me, P, ST, base, onClose }) {
  const isNew = !base.id; const [Z, setZ] = useState(() => ({ id: uid("zc"), title: "زيارات الفصول — " + hDate(new Date(), { month: "long", year: "numeric" }), from: dkey(new Date()), to: dkey(Date.now() + 14 * 864e5), members: [], goals: GOALS0, items: ITEMS0, assign: {}, status: "open", ...base }));
  const [busy, setBusy] = useState(false); const set = o => setZ(z => ({ ...z, ...o }));
  const classes = ST.classes.filter(c => (ST.byCk[c.ck] || []).length || !Object.keys(ST.byCk).length);
  const save = async () => { if (!Z.title.trim()) { alert("اكتب عنوان الدورة"); return; } if (!Z.members.length) { alert("اختر الأعضاء الزائرين"); return; } setBusy(true);
    const items = arr(Z.items).map(it => Array.isArray(it) ? it : [uid("i"), "📍", String(it)]).filter(it => String(it[2]).trim());
    const o = { ...Z, items, goals: arr(Z.goals).filter(g => String(g).trim()), at: Z.at || Date.now(), by: Z.by || me.name, upd: Date.now() }; await api.maPut(`${NC}/${Z.id}`, o); setBusy(false); onClose(Z.id); };
  const itemTxt = arr(Z.items).map(it => Array.isArray(it) ? it[2] : String(it));
  const setItems = L => set({ items: L.map((t, i) => { const old = arr(Z.items)[i]; return Array.isArray(old) && old[2] === t ? old : Array.isArray(old) ? [old[0], old[1], t] : [uid("i"), "📍", t]; }) });
  const cnt = {}; Object.values(obj(Z.assign)).forEach(k => { cnt[k] = (cnt[k] || 0) + 1; });
  return <div className="lf"><LfStyle />
    <div className="lf-card" style={{ display: "grid", gap: 14 }}>
      <div className="lf-h"><b>{isNew ? "➕ دورة زيارات فصول جديدة" : "✏️ تعديل الدورة"}</b><span className="lf-sp" /><button className="lf-b" onClick={() => onClose(null)}>→ رجوع</button></div>
      <div className="lf-g2"><Field l="عنوان الدورة"><input className="lf-in" value={Z.title} onChange={e => set({ title: e.target.value })} /></Field><div className="lf-g2"><Field l="من"><input type="date" className="lf-in" value={Z.from} onChange={e => set({ from: e.target.value })} /></Field><Field l="إلى"><input type="date" className="lf-in" value={Z.to} onChange={e => set({ to: e.target.value })} /></Field></div></div>
      <div className="lf-sec"><h4><i>👥</i>الأعضاء الزائرون ({ar(Z.members.length)})</h4><PeoplePick P={P} sel={Z.members} set={v => set({ members: v })} groups={MEM_GROUPS} /></div>
      <div className="lf-sec"><h4><i>🏫</i>توزيع الفصول على الأعضاء</h4>
        <div className="lf-h"><button className="lf-b p" disabled={!Z.members.length} onClick={() => set({ assign: autoAssign(classes, Z.members, "rr") })}>⚡ توزيع متوازن</button><button className="lf-b" disabled={!Z.members.length} onClick={() => set({ assign: autoAssign(classes, Z.members, "grade") })}>🗂️ فصول متتالية لكل عضو</button><small style={{ fontWeight: 800, color: "#64748b" }}>{ar(Object.keys(obj(Z.assign)).length)} من {ar(classes.length)} فصل موزّع</small></div>
        {Z.members.length > 0 && <div className="lf-chips">{Z.members.map(m => <span key={m.key} className="lf-st" style={{ "--c": (GRP[m.grp] || GRP.admin)[2] }}>{m.name}: {ar(cnt[m.key] || 0)} فصول</span>)}</div>}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,230px),1fr))", gap: 6 }}>{classes.map(c => <label key={c.ck} style={{ display: "grid", gap: 3, border: "1px solid #e2e8f0", borderRadius: 12, padding: 8, background: obj(Z.assign)[c.ck] ? "#f0fdfa" : "#fff" }}><b style={{ fontSize: 13.5 }}>{c.name}</b>
          <select className="lf-sel" style={{ padding: "6px 8px", fontSize: 13 }} value={obj(Z.assign)[c.ck] || ""} onChange={e => { const a = { ...obj(Z.assign) }; if (e.target.value) a[c.ck] = e.target.value; else delete a[c.ck]; set({ assign: a }); }}><option value="">— بدون —</option>{Z.members.map(m => <option key={m.key} value={m.key}>{m.name}</option>)}</select></label>)}</div></div>
      <div className="lf-g2"><div className="lf-sec"><h4><i>🎯</i>أهداف الزيارة</h4><ListEd v={Z.goals} set={v => set({ goals: v })} ph="هدف للزيارة" /></div>
        <div className="lf-sec"><h4><i>📋</i>بنود الزيارة (تُقيَّم في كل فصل)</h4><ListEd v={itemTxt} set={setItems} ph="بند يُقيَّم" /></div></div>
      <div className="lf-h"><button className="lf-b g" disabled={busy} onClick={save}>{busy ? "⏳" : "💾 حفظ الدورة"}</button>{!isNew && <button className="lf-b" onClick={async () => { await api.maPut(`${NC}/${Z.id}`, { ...Z, status: Z.status === "closed" ? "open" : "closed" }); onClose(Z.id); }}>{Z.status === "closed" ? "🔓 إعادة فتح" : "🔒 إغلاق الدورة"}</button>}<span className="lf-sp" />{!isNew && <button className="lf-b d" onClick={async () => { if (!window.confirm("حذف الدورة وكل زياراتها وصورها؟")) return; await api.maPut(`${NC}/${Z.id}`, null); await api.maPut(`${NCR}/${Z.id}`, null); await api.maPut(`${NCI}/${Z.id}`, null); onClose(null); }}>🗑️ حذف</button>}</div>
    </div></div>;
}

function CycleView({ api, P, ST, Z, RR, tab, setTab, setOpen, onEdit }) {
  const A = obj(Z.assign); const cn = ck => (ST.classes.find(c => c.ck === ck) || {}).name || api.maClassName(ck);
  const done = Object.entries(RR).filter(([, r]) => r && r.done); const tot = Object.keys(A).length;
  const avg = done.length ? done.reduce((s, [, r]) => s + avgOf(r, Z), 0) / done.length : 0;
  const itemAvg = itemsOf(Z).map(([k, ic, t]) => { const L = done.map(([, r]) => +obj(obj(r.sc)[k]).r).filter(Boolean); return { k, ic, t, a: L.length ? L.reduce((x, y) => x + y, 0) / L.length : 0, w: L.filter(v => v <= 2).length }; });
  const gapsAll = done.flatMap(([ck, r]) => arr(r.gaps).filter(Boolean).map(g => ({ ck, g })));
  const agreed = done.flatMap(([ck, r]) => arr(r.agreed).filter(a => a && a.t).map(a => ({ ck, ...a })));
  const printSum = () => printDoc("ملخص " + Z.title, `${printHead(api, "ملخص زيارات الفصول", esc(Z.title))}
    <table><tr><td class="k">المدة</td><td>${hDate(Z.from)} — ${hDate(Z.to)}</td><td class="k">المنجز</td><td>${ar(done.length)} من ${ar(tot)} فصل • متوسط ${ar(pct(avg))}٪</td></tr></table>
    <h2>نتائج الفصول</h2><table><tr><th>م</th><th>الفصل</th><th>الزائر</th><th>التاريخ</th><th>المعلم المرافق</th><th>التقييم</th><th>نقاط الخلل</th></tr>${Object.keys(A).map((ck, i) => { const r = obj(RR[ck]); const m = arr(Z.members).find(x => x.key === A[ck]) || {}; return `<tr><td>${ar(i + 1)}</td><td>${esc(cn(ck))}</td><td>${esc(m.name || "")}</td><td>${r.done ? hDate(r.date) : "لم تتم"}</td><td>${esc(arr(r.teachers).map(t => t.name).join("، "))}</td><td>${r.done ? ar(pct(avgOf(r, Z))) + "٪" : "—"}</td><td>${esc(arr(r.gaps).filter(Boolean).join("؛ "))}</td></tr>`; }).join("")}</table>
    <h2>متوسط البنود</h2><table><tr><th>البند</th><th>المتوسط</th><th>فصول بتقدير ضعيف أو مقبول</th></tr>${itemAvg.map(x => `<tr><td>${x.ic} ${esc(x.t)}</td><td>${x.a ? ar(pct(x.a)) + "٪" : "—"}</td><td>${ar(x.w)}</td></tr>`).join("")}</table>
    ${agreed.length ? `<h2>ما اتُّفق عليه</h2><table><tr><th>الفصل</th><th>الإجراء</th><th>المسؤول</th><th>الموعد</th><th>الحالة</th></tr>${agreed.map(a => `<tr><td>${esc(cn(a.ck))}</td><td>${esc(a.t)}</td><td>${esc(a.who || "")}</td><td>${a.due ? hDate(a.due) : ""}</td><td>${a.ok ? "✓ نُفّذ" : "قيد المتابعة"}</td></tr>`).join("")}</table>` : ""}
    <div class="sg"><div>وكيل المدرسة</div><div>الموجه الطلابي</div><div>مدير المدرسة<br>${esc(obj(api.SP).principal || "")}</div></div>`);
  return <div style={{ display: "grid", gap: 12 }}>
    <div className="lf-card lf-h"><div><b style={{ fontSize: 17 }}>{Z.title}</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{hDate(Z.from)} — {hDate(Z.to)} • {ar(arr(Z.members).length)} أعضاء • {ar(done.length)} من {ar(tot)} فصل • متوسط التقييم {ar(pct(avg))}٪{Z.status === "closed" ? " • 🔒 مغلقة" : ""}</div></div><span className="lf-sp" /><button className="lf-b" onClick={onEdit}>✏️ التوزيع والبنود</button><button className="lf-b" onClick={printSum}>🖨️ الملخص</button></div>
    <div className="lf-bar" style={{ "--c": "#0f766e" }}><i style={{ width: (tot ? done.length / tot * 100 : 0) + "%" }} /></div>
    <div className="lf-tabs">{[["board", "👥 الأعضاء وفصولهم"], ["res", "📊 النتائج والخلل"], ["agr", `🤝 ما اتُّفق عليه (${ar(agreed.length)})`]].map(([k, t]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>)}</div>
    {tab === "board" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,300px),1fr))", gap: 10 }}>{arr(Z.members).map(m => { const L = Object.keys(A).filter(ck => A[ck] === m.key); const d = L.filter(ck => obj(RR[ck]).done).length; const c = (GRP[m.grp] || GRP.admin)[2];
      return <div key={m.key} className="lf-card" style={{ display: "grid", gap: 8, borderTop: `4px solid ${c}` }}><div className="lf-h"><Av n={m.name} s={40} c={c} /><div style={{ flex: 1 }}><b>{m.name}</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{m.job || (GRP[m.grp] || GRP.admin)[1]} • {ar(d)}/{ar(L.length)}</div></div></div>
        <div className="lf-bar" style={{ "--c": c }}><i style={{ width: (L.length ? d / L.length * 100 : 0) + "%" }} /></div>
        <div style={{ display: "grid", gap: 4 }}>{L.map(ck => { const r = obj(RR[ck]); const a = r.done ? pct(avgOf(r, Z)) : null; return <button key={ck} className="lf-pp" style={{ "--c": r.done ? "#15803d" : "#64748b" }} onClick={() => setOpen(ck)}><span style={{ flex: 1 }}>{cn(ck)}<small>{r.done ? `${hDate(r.date, { day: "numeric", month: "short" })} • ${arr(r.teachers).length ? "👤 " + arr(r.teachers).map(t => t.name.split(" ")[0]).join("، ") : "بدون معلم مرافق"}` : r.at ? "📝 مسودة" : "⏳ لم تتم"}</small></span>{a != null ? <span className="lf-st" style={{ "--c": a >= 75 ? "#15803d" : a >= 50 ? "#b45309" : "#b91c1c" }}>{ar(a)}٪</span> : <span className="lf-st" style={{ "--c": "#0f766e" }}>✍️</span>}</button>; })}{!L.length && <div className="lf-empty" style={{ padding: 8 }}>لا فصول مسندة</div>}</div></div>; })}</div>}
    {tab === "res" && <div className="lf-g2" style={{ alignItems: "start" }}>
      <div className="lf-card" style={{ display: "grid", gap: 8 }}><b>📋 متوسط البنود</b>{itemAvg.map(x => <div key={x.k} style={{ display: "grid", gap: 3 }}><div className="lf-h" style={{ fontSize: 13, fontWeight: 800 }}><span>{x.ic} {x.t}</span><span className="lf-sp" /><span style={{ color: x.w ? "#b91c1c" : "#64748b" }}>{x.w ? `⚠️ ${ar(x.w)} فصل` : ""}</span><b>{x.a ? ar(pct(x.a)) + "٪" : "—"}</b></div><div className="lf-bar" style={{ "--c": x.a >= 3 ? "#15803d" : x.a >= 2 ? "#b45309" : "#b91c1c" }}><i style={{ width: pct(x.a) + "%" }} /></div></div>)}</div>
      <div className="lf-card" style={{ display: "grid", gap: 6 }}><b>⚠️ أبرز نقاط الخلل والقصور ({ar(gapsAll.length)})</b>{!gapsAll.length ? <div className="lf-empty" style={{ padding: 10 }}>لا توجد نقاط مرصودة بعد</div> : gapsAll.map((x, i) => <div key={i} style={{ fontSize: 13, fontWeight: 700, padding: "6px 8px", borderRadius: 10, background: "#fff7f7", border: "1px solid #fee2e2" }}><b style={{ color: "#b91c1c" }}>{cn(x.ck)}:</b> {x.g}</div>)}</div></div>}
    {tab === "agr" && <div className="lf-card lf-scroll"><table className="lf-tbl"><thead><tr><th>الفصل</th><th>ما اتُّفق عليه</th><th>المسؤول</th><th>الموعد</th><th>الحالة</th></tr></thead><tbody>{agreed.map((a, i) => <tr key={i}><td>{cn(a.ck)}</td><td>{a.t}</td><td>{a.who || "—"}</td><td>{a.due ? hDate(a.due, { day: "numeric", month: "short" }) : "—"}</td><td>{a.ok ? <span className="lf-st" style={{ "--c": "#15803d" }}>✓ نُفّذ</span> : <span className="lf-st" style={{ "--c": "#b45309" }}>قيد المتابعة</span>}</td></tr>)}{!agreed.length && <tr><td colSpan={5} className="lf-empty">لا يوجد</td></tr>}</tbody></table></div>}
  </div>;
}

// ══════════ نموذج الزيارة ══════════
function ClassVisitForm({ api, me, P, ST, Z, ck, r0, canAll, onClose }) {
  const mKey = obj(Z.assign)[ck]; const member = arr(Z.members).find(m => m.key === mKey) || { name: me.name };
  const [r, setR] = useState(() => ({ ck, mk: mKey, member: member.name, date: dkey(new Date()), per: "", teachers: [], goals: arr(Z.goals).slice(0, 2), sc: {}, strengths: "", gaps: [""], agreed: [{ t: "", who: "", due: "" }], comment: "", photos: [], ...r0 }));
  const [imgs, setImgs] = useState(null); const [busy, setBusy] = useState(""); const [tq, setTq] = useState(""); const [g2, setG2] = useState(""); const [ch, setCh] = useState(false);
  const set = o => { setR(x => ({ ...x, ...o })); setCh(true); };
  const cn = (ST.classes.find(c => c.ck === ck) || {}).name || api.maClassName(ck);
  const mine = canAll || nrm(member.name) === nrm(me.name);
  useEffect(() => { api.maGet(`${NCI}/${Z.id}/${ck}`).then(d => setImgs(obj(d))).catch(() => setImgs({})); }, []);
  const clsT = arr(P.byCk[ck]); const TS = new Set(arr(r.teachers).map(t => t.key));
  const togT = t => set({ teachers: TS.has(t.key) ? arr(r.teachers).filter(x => x.key !== t.key) : [...arr(r.teachers), { key: t.key, name: t.name, subj: arr(t.subj).join("، ") }] });
  const W = weak(r, Z);
  const save = async done => { setBusy("💾 جارٍ الحفظ…"); const o = { ...r, gaps: arr(r.gaps).filter(g => String(g).trim()), agreed: arr(r.agreed).filter(a => a && String(a.t).trim()), done: done ? true : !!r.done, at: r.at || Date.now(), upd: Date.now(), by: r.by || me.name };
    if (done && !itemsOf(Z).some(([k]) => obj(o.sc[k]).r)) { setBusy(""); alert("قيّم بنود الزيارة أولًا"); return; }
    await api.maPut(`${NCR}/${Z.id}/${ck}`, o); setR(o); setCh(false); setBusy(""); if (done) onClose(true); };
  const upload = async files => { const F = [...files].filter(x => /^image\//.test(x.type)).slice(0, Math.max(0, MAXP - arr(r.photos).length)); const ph = [...arr(r.photos)], im = { ...obj(imgs) };
    for (let i = 0; i < F.length; i++) { setBusy(`📷 رفع ${ar(i + 1)} من ${ar(F.length)}…`); const d = await shrinkImg(F[i], 1200, .72); const k = "p" + Date.now().toString(36) + i; await api.maPut(`${NCI}/${Z.id}/${ck}/${k}`, { d, at: Date.now() }); im[k] = { d }; ph.push({ k, cap: "" }); }
    setImgs(im); const o = { ...r, photos: ph, at: r.at || Date.now(), by: r.by || me.name }; setR(o); await api.maPut(`${NCR}/${Z.id}/${ck}`, o); setBusy(""); };
  const delPh = async k => { await api.maPut(`${NCI}/${Z.id}/${ck}/${k}`, null); const o = { ...r, photos: arr(r.photos).filter(x => x.k !== k) }; setR(o); await api.maPut(`${NCR}/${Z.id}/${ck}`, o); };
  const print = () => { const ph = arr(r.photos).filter(p => obj(obj(imgs)[p.k]).d);
    printDoc("زيارة " + cn, `${printHead(api, "تقرير زيارة فصل", esc(Z.title))}
      <table><tr><td class="k">الفصل</td><td><b>${esc(cn)}</b></td><td class="k">اليوم والتاريخ</td><td>${gDay(r.date)} ${hDate(r.date)}${r.per !== "" ? ` • الحصة ${ORD[+r.per] || ""}` : ""}</td></tr><tr><td class="k">الزائر</td><td>${esc(member.name)}</td><td class="k">المعلم المرافق</td><td>${esc(arr(r.teachers).map(t => t.name + (t.subj ? ` (${t.subj})` : "")).join("، ") || "—")}</td></tr></table>
      <h2>أهداف الزيارة</h2>${arr(r.goals).map(g => `<span class="chip">🎯 ${esc(g)}</span>`).join("") || "—"}
      <h2>بنود الزيارة</h2><table><tr><th style="width:40%">البند</th>${RT.map(x => `<th style="width:9%">${x[1]}</th>`).join("")}<th>ملاحظة</th></tr>${itemsOf(Z).map(([k, ic, t]) => { const v = obj(obj(r.sc)[k]); return `<tr><td>${ic} ${esc(t)}</td>${RT.map(x => `<td style="text-align:center;font-weight:900;color:${x[2]}">${+v.r === x[0] ? "✓" : ""}</td>`).join("")}<td>${esc(v.n || "")}</td></tr>`; }).join("")}<tr><td><b>متوسط التقييم</b></td><td colspan="5"><b>${ar(pct(avgOf(r, Z)))}٪</b></td></tr></table>
      ${r.strengths ? `<h2>أبرز الإيجابيات</h2><p>${esc(r.strengths).replace(/\n/g, "<br>")}</p>` : ""}
      <h2>أبرز نقاط الخلل والقصور</h2>${arr(r.gaps).filter(Boolean).length ? `<ol>${arr(r.gaps).filter(Boolean).map(g => `<li>${esc(g)}</li>`).join("")}</ol>` : "<p>لا يوجد</p>"}
      <h2>ما اتُّفق عليه</h2><table><tr><th>م</th><th>الإجراء</th><th>المسؤول</th><th>الموعد</th></tr>${arr(r.agreed).filter(a => a && a.t).map((a, i) => `<tr><td>${ar(i + 1)}</td><td>${esc(a.t)}</td><td>${esc(a.who || "")}</td><td>${a.due ? hDate(a.due) : ""}</td></tr>`).join("") || `<tr><td colspan="4">—</td></tr>`}</table>
      ${r.comment ? `<h2>توصية الزائر</h2><p>${esc(r.comment)}</p>` : ""}
      ${ph.length ? `<h2>الشواهد</h2><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">${ph.map(p => `<figure class="av" style="margin:0;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden"><img src="${imgs[p.k].d}" style="width:100%;height:150px;object-fit:cover;display:block">${p.cap ? `<figcaption style="padding:3px 6px;font-size:11px">${esc(p.cap)}</figcaption>` : ""}</figure>`).join("")}</div>` : ""}
      <div class="sg"><div>الزائر<br>${esc(member.name)}</div><div>المعلم المرافق<br>${esc(arr(r.teachers).map(t => t.name).join("، "))}</div><div>مدير المدرسة<br>${esc(obj(api.SP).principal || "")}</div></div>`); };
  const ro = !mine;
  return <div className="lf"><LfStyle />
    <div className="lf-hero" style={{ "--h1": "#0b2545", "--h2": "#0f766e", padding: "16px 20px" }}><h2>🏫 زيارة {cn}</h2><p>{Z.title} • الزائر: {member.name}{r.done ? " • ✅ منجزة" : ""}</p></div>
    <div className="lf-h"><button className="lf-b" onClick={() => { if (ch && !window.confirm("لم تُحفظ التعديلات. الخروج؟")) return; onClose(false); }}>→ رجوع</button><span className="lf-sp" />{busy && <b style={{ color: "#0f766e" }}>{busy}</b>}<button className="lf-b" onClick={print}>🖨️ التقرير</button>{!ro && <><button className="lf-b" disabled={!!busy} onClick={() => save(false)}>💾 حفظ مسودة</button><button className="lf-b g" disabled={!!busy} onClick={() => save(true)}>✅ حفظ واعتماد الزيارة</button></>}</div>
    {ro && <div className="lf-note">👁️ هذه الزيارة مسندة إلى {member.name} — للاطلاع فقط.</div>}
    <fieldset disabled={ro} style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: 12 }}>
      <div className="lf-sec"><h4><i>🗓️</i>بيانات الزيارة</h4>
        <div className="lf-g3"><Field l="التاريخ"><input type="date" className="lf-in" value={r.date} onChange={e => set({ date: e.target.value })} /></Field><Field l="الحصة"><select className="lf-sel" value={r.per} onChange={e => set({ per: e.target.value })}><option value="">—</option>{ORD.map((o, i) => <option key={i} value={i}>{o}</option>)}</select></Field><Field l="الزائر"><input className="lf-in" value={member.name} readOnly /></Field></div>
        <b style={{ fontSize: 13.5 }}>👤 المعلم المرافق في الزيارة ({ar(arr(r.teachers).length)})</b>
        {clsT.length > 0 && <div className="lf-chips">{clsT.map(t => <button key={t.key} type="button" className={"lf-chip" + (TS.has(t.key) ? " on" : "")} style={{ "--c": "#0f766e" }} onClick={() => togT(t)}>{t.name}<small>{arr(t.subj).join("، ")}</small></button>)}</div>}
        <input className="lf-in" value={tq} onChange={e => setTq(e.target.value)} placeholder="🔎 أو ابحث عن أي معلم بالاسم" />
        {tq.trim().length >= 2 && <div className="lf-chips">{arr(P.teachers).filter(t => nrm(t.name).includes(nrm(tq))).slice(0, 12).map(t => <button key={t.key} type="button" className={"lf-chip" + (TS.has(t.key) ? " on" : "")} style={{ "--c": "#0f766e" }} onClick={() => { togT(t); setTq(""); }}>{t.name}<small>{arr(t.subj).slice(0, 2).join("، ")}</small></button>)}</div>}
        {arr(r.teachers).filter(t => !clsT.some(c => c.key === t.key)).length > 0 && <div className="lf-chips">{arr(r.teachers).filter(t => !clsT.some(c => c.key === t.key)).map(t => <button key={t.key} type="button" className="lf-chip on" style={{ "--c": "#0f766e" }} onClick={() => togT(t)}>{t.name} ✕</button>)}</div>}</div>
      <div className="lf-sec"><h4><i>🎯</i>أهداف الزيارة</h4>
        <div style={{ display: "grid", gap: 4 }}>{[...new Set([...arr(Z.goals), ...arr(r.goals)])].map(g => { const on = arr(r.goals).includes(g); return <label key={g} style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 700, fontSize: 13.5 }}><input type="checkbox" checked={on} onChange={() => set({ goals: on ? arr(r.goals).filter(x => x !== g) : [...arr(r.goals), g] })} />{g}</label>; })}</div>
        <div className="lf-h"><input className="lf-in" style={{ flex: 1 }} value={g2} onChange={e => setG2(e.target.value)} placeholder="هدف خاص بهذه الزيارة" /><button type="button" className="lf-b sm" onClick={() => { if (g2.trim()) { set({ goals: [...arr(r.goals), g2.trim()] }); setG2(""); } }}>➕</button></div></div>
      <div className="lf-sec"><h4><i>📋</i>بنود الزيارة <small style={{ marginInlineStart: "auto", color: "#0f766e" }}>المتوسط {ar(pct(avgOf(r, Z)))}٪</small></h4>
        <div style={{ display: "grid", gap: 6 }}>{itemsOf(Z).map(([k, ic, t]) => { const v = obj(obj(r.sc)[k]); const on = rtOf(v.r); return <div key={k} style={{ border: `1.5px solid ${on ? on[2] + "55" : "#e2e8f0"}`, borderRadius: 12, padding: "8px 10px", display: "grid", gap: 6, background: on ? on[2] + "08" : "#fff" }}>
          <div className="lf-h"><b style={{ fontSize: 13.5, flex: "1 1 220px" }}>{ic} {t}</b><div className="lf-chips">{RT.map(([n, l, c]) => <button key={n} type="button" className={"lf-chip" + (+v.r === n ? " on" : "")} style={{ "--c": c, padding: "4px 10px" }} onClick={() => set({ sc: { ...obj(r.sc), [k]: { ...v, r: +v.r === n ? 0 : n } } })}>{l}</button>)}</div></div>
          {(+v.r && +v.r <= 2) || v.n ? <input className="lf-in" style={{ padding: "6px 10px", fontSize: 13 }} value={v.n || ""} placeholder="ملاحظة على البند" onChange={e => set({ sc: { ...obj(r.sc), [k]: { ...v, n: e.target.value } } })} /> : null}</div>; })}</div></div>
      <div className="lf-g2" style={{ alignItems: "start" }}>
        <div className="lf-sec"><h4><i>🌟</i>أبرز الإيجابيات</h4><textarea className="lf-ta" value={r.strengths} onChange={e => set({ strengths: e.target.value })} placeholder="ما لفت انتباهك إيجابيًا في الفصل" /></div>
        <div className="lf-sec"><h4><i>⚠️</i>أبرز نقاط الخلل والقصور</h4>
          {W.length > 0 && <button type="button" className="lf-b sm" style={{ justifySelf: "start", color: "#b91c1c", borderColor: "#fecaca" }} onClick={() => { const cur = arr(r.gaps).filter(g => String(g).trim()); const add = W.map(([k, , t]) => t + (obj(obj(r.sc)[k]).n ? ` — ${obj(obj(r.sc)[k]).n}` : "")).filter(x => !cur.includes(x)); set({ gaps: [...cur, ...add] }); }}>⬇️ إضافة البنود الضعيفة ({ar(W.length)})</button>}
          <ListEd v={r.gaps} set={v => set({ gaps: v })} ph="نقطة خلل أو قصور" /></div></div>
      <div className="lf-sec"><h4><i>🤝</i>ما اتُّفق عليه</h4>
        <div style={{ display: "grid", gap: 6 }}>{(arr(r.agreed).length ? arr(r.agreed) : [{ t: "", who: "", due: "" }]).map((a, i) => <div key={i} style={{ display: "grid", gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr) 140px auto auto", gap: 6, alignItems: "center" }}>
          <input className="lf-in" value={a.t} placeholder="الإجراء المتفق عليه" onChange={e => { const L = [...arr(r.agreed)]; L[i] = { ...a, t: e.target.value }; set({ agreed: L }); }} />
          <input className="lf-in" list="zc-who" value={a.who || ""} placeholder="المسؤول" onChange={e => { const L = [...arr(r.agreed)]; L[i] = { ...a, who: e.target.value }; set({ agreed: L }); }} />
          <input type="date" className="lf-in" value={a.due || ""} onChange={e => { const L = [...arr(r.agreed)]; L[i] = { ...a, due: e.target.value }; set({ agreed: L }); }} />
          <label title="نُفّذ" style={{ fontSize: 12, fontWeight: 800, display: "flex", gap: 3, alignItems: "center" }}><input type="checkbox" checked={!!a.ok} onChange={() => { const L = [...arr(r.agreed)]; L[i] = { ...a, ok: !a.ok }; set({ agreed: L }); }} />نُفّذ</label>
          <button type="button" className="lf-b sm d" onClick={() => set({ agreed: arr(r.agreed).filter((_, j) => j !== i) })}>✕</button></div>)}</div>
        <datalist id="zc-who">{[member.name, ...arr(r.teachers).map(t => t.name), "الموجه الطلابي", "وكيل المدرسة", "رائد النشاط", "حارس المدرسة / عامل النظافة"].map(n => <option key={n} value={n} />)}</datalist>
        <button type="button" className="lf-b sm" style={{ justifySelf: "start" }} onClick={() => set({ agreed: [...arr(r.agreed), { t: "", who: "", due: "" }] })}>➕ بند متفق عليه</button></div>
      <div className="lf-sec"><h4><i>💬</i>توصية الزائر</h4><textarea className="lf-ta" style={{ minHeight: 60 }} value={r.comment} onChange={e => set({ comment: e.target.value })} /></div>
    </fieldset>
    <div className="lf-sec"><h4><i>📷</i>التوثيق — الصور والشواهد ({ar(arr(r.photos).length)} / {ar(MAXP)})</h4>
      {!ro && arr(r.photos).length < MAXP && <label className="lf-b p" style={{ cursor: "pointer", justifySelf: "start" }}>📤 رفع صور<input type="file" accept="image/*" multiple hidden onChange={e => { upload(e.target.files); e.target.value = ""; }} /></label>}
      {!imgs ? <Loading t="⏳ تحميل الصور…" /> : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 8 }}>{arr(r.photos).map((p, i) => <div key={p.k} style={{ border: "1px solid #e2e8f0", borderRadius: 12, overflow: "hidden" }}>{obj(imgs[p.k]).d && <img src={imgs[p.k].d} alt="" style={{ width: "100%", height: 115, objectFit: "cover", display: "block" }} />}<div style={{ padding: 6, display: "flex", gap: 4 }}><input className="lf-in" disabled={ro} style={{ fontSize: 12, padding: "5px 8px" }} placeholder="وصف الشاهد" value={p.cap || ""} onChange={e => { const n = [...r.photos]; n[i] = { ...p, cap: e.target.value }; set({ photos: n }); }} />{!ro && <button className="lf-b sm d" onClick={() => delPh(p.k)}>🗑️</button>}</div></div>)}</div>}</div>
  </div>;
}

// ══════════ العضو: فصولي ══════════
export function MyClassVisits({ api, me }) {
  const [C, setC] = useState(null); const [R, setR] = useState(null); const [P, setP] = useState(null); const [ST, setST] = useState(null); const [open, setOpen] = useState(null);
  const load = async () => { const [c, r] = await Promise.all([api.maGet(NC), api.maGet(NCR)]); setC(Object.values(obj(c)).filter(x => x && x.id && x.status !== "closed")); setR(obj(r)); };
  useEffect(() => { load(); loadPeople(api).then(setP).catch(() => setP({ byCk: {}, teachers: [], all: [] })); loadStudents(api).then(setST).catch(() => setST({ S: [], byCk: {}, classes: [] })); }, []);
  if (!C || !R || !P || !ST) return <div className="lf"><LfStyle /><Loading /></div>;
  const mine = C.flatMap(z => arr(z.members).filter(m => nrm(m.name) === nrm(me.name)).flatMap(m => Object.keys(obj(z.assign)).filter(ck => z.assign[ck] === m.key).map(ck => ({ z, ck }))));
  if (open) return <ClassVisitForm api={api} me={me} P={P} ST={ST} Z={open.z} ck={open.ck} r0={obj(obj(R[open.z.id])[open.ck])} canAll={false} onClose={async ch => { setOpen(null); if (ch) await load(); }} />;
  const dn = mine.filter(x => obj(obj(R[x.z.id])[x.ck]).done).length;
  return <div className="lf"><LfStyle />
    <div className="lf-hero" style={{ "--h1": "#0b2545", "--h2": "#0f766e" }}><h2>🏫 زياراتي للفصول</h2><p>زر فصولك المسندة إليك، واصطحب معلمًا إن احتجت، وقيّم البنود، وسجّل الإيجابيات ونقاط الخلل وما اتُّفق عليه، ثم وثّق بالصور.</p>
      <div className="lf-kp"><div><b>{ar(mine.length)}</b><small>فصل مسند إليك</small></div><div><b>{ar(dn)}</b><small>زيارة منجزة</small></div><div><b>{ar(mine.length - dn)}</b><small>متبقية</small></div></div></div>
    {!mine.length ? <div className="lf-card lf-empty"><b>🏫</b>لا توجد فصول مسندة إليك في دورة زيارات مفتوحة</div> :
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,260px),1fr))", gap: 10 }}>{mine.map(({ z, ck }) => { const r = obj(obj(R[z.id])[ck]); const a = r.done ? pct(avgOf(r, z)) : null; const cn = (ST.classes.find(c => c.ck === ck) || {}).name || api.maClassName(ck);
        return <button key={z.id + ck} onClick={() => setOpen({ z, ck })} className="lf-card" style={{ cursor: "pointer", font: "inherit", textAlign: "right", display: "grid", gap: 8, borderTop: `4px solid ${r.done ? "#15803d" : "#0f766e"}` }}>
          <div className="lf-h"><span style={{ fontSize: 30 }}>🏫</span><div style={{ flex: 1 }}><b style={{ fontSize: 16 }}>{cn}</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{z.title}</div></div>{a != null && <span className="lf-st" style={{ "--c": a >= 75 ? "#15803d" : a >= 50 ? "#b45309" : "#b91c1c" }}>{ar(a)}٪</span>}</div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>{r.done ? `✅ ${hDate(r.date)} • ⚠️ ${ar(arr(r.gaps).length)} نقاط • 🤝 ${ar(arr(r.agreed).length)} اتفاق • 📷 ${ar(arr(r.photos).length)}` : r.at ? "📝 مسودة محفوظة" : "⏳ لم تتم الزيارة"}</div>
          <span className="lf-b sm p" style={{ justifySelf: "start" }}>{r.done ? "👁️ عرض / تعديل" : "✍️ تسجيل الزيارة"}</span></button>; })}</div>}
  </div>;
}
