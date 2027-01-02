// ════════════════════════════════════════════════════════════════
// 🗂️ ملفات النشاط الطلابي الإبداعية — الخطط والسجلات الرسمية للنشاط الطلابي بنفس بياناتها وترويستها ونسق طباعتها
//   • تحرير وإضافة وحذف الصفوف • شواهد مصورة لكل ملف • طلب توقيع المعلمين المعنيين (يصلهم في «طلبات التوقيع» ويعود لرائد النشاط)
//   • طباعة سجل مختار الصفحات (غلاف + ملفات + شواهد + صفحة التواقيع)
//   البيانات: school-actdocs/{doc} • الشواهد: school-actdocs-ev/{doc}/{id} • التواقيع: school-actdocs-sig/{doc}/{k} • الإرسال: school-actdocs-req/{doc}/{k} • الإعداد: school-actdocs-cfg
// ════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
import { TkLink } from "./ActAssign.jsx";
const NODE = "school-actdocs", EV = "school-actdocs-ev", SIG = "school-actdocs-sig", REQ = "school-actdocs-req", CFG = "school-actdocs-cfg";
const TEAL = "#1f4a55", TEAL2 = "#2c6b73", GD = "#c9a227", NV = "#0b2545";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = v => Array.isArray(v) ? v : Object.values(obj(v));
const nk = n => String(n || "").trim().replace(/\s+/g, "_").replace(/[.#$[\]/]/g, "");
const norm = s => String(s || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const clone = x => JSON.parse(JSON.stringify(x));
export const AD_DOCS = [
  { id: "plan", ic: "📘", t: "خطة برامج النشاط الطلابي — الفصل الدراسي الأول", c: "#0b3a4a", d: "الغلاف • الهدف العام والمجالات • برامج المجالات • إسناد البرامج للمعلمين • الجداول الأسبوعية" },
  { id: "sched", ic: "🗓️", t: "جدول حصص النشاط الأسبوعية للمعلمين", c: "#0369a1", d: "برامج الأنشطة الصفية لكل فصل مع المعلم المكلف بحصة النشاط الرئيسية" },
  { id: "align", ic: "🧩", t: "خطة مواءمة برامج النشاط الطلابي مع المهارات والمعارف", c: "#7c3aed", d: "المجال • البرنامج • المهارة • مؤشر الأداء • أداة القياس • قياس الأثر • المسؤول" },
  { id: "nafs", ic: "🎯", t: "الخطة التنفيذية الشاملة للاستعداد للاختبارات الوطنية (نافس) — الصف الثالث المتوسط", c: "#0f766e", d: "الأهداف • المبررات • مواءمة البرامج مع مهارات نافس • الخطة الزمنية • المتابعة" },
  { id: "adamni", ic: "🤝", t: "مبادرة ادعمني", c: "#b45309", d: "مبادرة علاجية لطلاب الصف الثالث المتوسط للاستعداد للاختبارات الوطنية" },
  { id: "stu", ic: "🌟", t: "سجل الطلاب المميزين بالمدرسة بالأنشطة الطلابية", c: "#be123c", d: "بيان بأسماء الطلاب المميزين ومجال التميز ونوع المهارة" },
  { id: "tch", ic: "🏅", t: "سجل المعلمين المميزين بالمدرسة بالأنشطة الطلابية", c: "#4d7c0f", d: "بيان بأسماء المعلمين المميزين بالأنشطة الطلابية للفصل الدراسي الأول" },
];
const DOC = id => AD_DOCS.find(d => d.id === id);
const HDR_DEF = ["المملكة العربية السعودية", "وزارة التعليم", "الإدارة العامة للتعليم بمحافظة جدة", "إدارة النشاط الطلابي", "قطاع الجنوب", "متوسطة الأمير عبدالمجيد الأولى", "العام الدراسي ١٤٤٨هـ"];

// المعلمون المعنيون بالتوقيع في كل ملف وما يخص كل معلم
const teachersOf = (id, D) => { const M = {}; const add = (n, line) => { n = String(n || "").trim(); if (!n) return; (M[n] = M[n] || []).push(line); };
  if (id === "sched") arr(D.cls).forEach(c => arr(c.rows).forEach(r => add(r.t, `${c.c}: ${r.p} — يوم ${r.d} الحصة ${r.h} (${r.n} حصص)`)));
  if (id === "align") arr(D.rows).forEach(r => String(r.r || "").split(/[–-]/).forEach(n => add(n, `${r.p} — ${r.k} — ${r.w}`)));
  if (id === "tch") arr(D.rows).forEach(r => add(r.n, `مدرج في سجل المعلمين المميزين بالأنشطة الطلابية (${r.s})`));
  if (id === "plan") arr(D.asg).forEach(r => add(r.n, `إسناد: ${r.dom} — عدد حصص النشاط المسندة ${r.cnt}`));
  // دمج الأسماء المتقاربة (فهد آل ردة / فهد آل رده)
  const out = {}; Object.keys(M).forEach(n => { const k = Object.keys(out).find(x => norm(x) === norm(n)); if (k) out[k].push(...M[n]); else out[n] = M[n]; }); return out; };

const CSS = `.ad{direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#0f172a;max-width:1180px;margin:0 auto;display:grid;gap:12px}.ad *{box-sizing:border-box}
.ad-hero{border-radius:24px;padding:18px;color:#fff;background:radial-gradient(circle at 92% 0%,rgba(201,162,39,.4),transparent 42%),linear-gradient(135deg,${TEAL},#0b2d5c);box-shadow:0 20px 40px -24px rgba(11,37,69,.9);display:grid;gap:12px;position:relative;overflow:hidden}
.ad-hero h1{margin:0;font-size:25px;color:#fff}.ad-hero h1 em{font-style:normal;color:#f5d77a}
.ad-btn{border:none;border-radius:12px;padding:9px 14px;font-family:inherit;font-weight:900;font-size:14px;cursor:pointer;background:linear-gradient(135deg,#fde68a,${GD});color:${NV};white-space:nowrap}.ad-btn.sec{background:#fff;border:1.5px solid #cbd5e1;color:${NV}}.ad-btn.nv{background:${TEAL};color:#fff}.ad-btn.red{background:#fee2e2;color:#991b1b;border:1.5px solid #fca5a5}.ad-btn:disabled{opacity:.5}
.ad-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:12px}
.ad-doc{all:unset;cursor:pointer;background:#fff;border-radius:20px;border:1.5px solid #e2e8f0;overflow:hidden;display:grid;box-shadow:0 12px 26px -22px rgba(0,0,0,.6);transition:.18s}.ad-doc:hover{transform:translateY(-3px);border-color:${GD}}
.ad-doc .top{padding:14px;color:#fff;display:flex;gap:10px;align-items:center}.ad-doc .top i{font-style:normal;font-size:30px;width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,.18);display:grid;place-items:center;flex:none}
.ad-doc .bd{padding:10px 14px 14px;display:grid;gap:8px}
.ad-ch{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:900;background:#f1f5f9;color:#334155}
.ad-card{background:#fff;border-radius:18px;padding:14px;border:1px solid #e2e8f0;box-shadow:0 10px 24px -22px rgba(11,37,69,.7);display:grid;gap:10px}
.ad-sec{display:flex;align-items:center;gap:8px;font-weight:900;color:#fff;background:linear-gradient(135deg,${TEAL},${TEAL2});border-radius:14px;padding:9px 14px;font-size:15.5px}
.ad-paper{background:#fff;border-radius:6px;box-shadow:0 18px 40px -26px rgba(0,0,0,.6);padding:16px;border:1px solid #e2e8f0}
.ad-band{display:flex;align-items:center;gap:14px;background:${TEAL};border-radius:10px;padding:12px 16px;color:#fff;border-bottom:5px solid #3fa7a0}
.ad-band img{height:62px;filter:brightness(0) invert(1)}.ad-band .tx{font-weight:900;font-size:12.5px;line-height:1.55;text-align:center}.ad-band .ti{flex:1;display:flex;justify-content:center}.ad-band .ti span{border:2.5px solid #fff;padding:8px 18px;font-weight:900;font-size:17px;text-align:center;border-radius:4px}
.ad-t{width:100%;border-collapse:collapse;font-size:13.5px}.ad-t th{background:#dbeafe;color:${NV};padding:7px 5px;border:1px solid #94a3b8;font-weight:900}.ad-t td{border:1px solid #cbd5e1;padding:3px 4px;text-align:center;font-weight:700}
.ad-t input,.ad-t textarea,.ad-in{width:100%;border:1px solid transparent;background:transparent;font-family:inherit;font-size:13.5px;font-weight:700;text-align:center;padding:4px;border-radius:6px;color:#0f172a;resize:vertical}.ad-t input:focus,.ad-t textarea:focus,.ad-in:focus{outline:none;border-color:${GD};background:#fffbeb}
.ad-in.b{border:1.5px solid #cbd5e1;background:#fff;text-align:right}
.ad-cyan{background:#00b0f0!important;color:#002b49!important;font-weight:900;font-size:14px}.ad-yel{background:#ffff00!important;color:#111!important;font-weight:900}
.ad-del{border:none;background:#fee2e2;color:#b91c1c;border-radius:8px;cursor:pointer;font-weight:900;padding:2px 7px}
.ad-ev{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}.ad-ev figure{margin:0;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;background:#f8fafc;position:relative}.ad-ev img{width:100%;height:130px;object-fit:cover;display:block;cursor:zoom-in}
.ad-ev figcaption{padding:4px}.ad-ev .x{position:absolute;top:6px;left:6px}
.ad-box{border:2px solid ${TEAL2};border-radius:10px;padding:8px 10px;background:#fff}.ad-box b{display:block;color:${TEAL};font-size:13px;margin-bottom:4px}
.ad-ov{position:fixed;inset:0;z-index:9500;background:rgba(8,20,40,.6);display:flex;align-items:center;justify-content:center;padding:10px}.ad-md{background:#fff;border-radius:20px;width:min(760px,100%);max-height:94vh;overflow:auto}
.ad-sig{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}.ad-sig div{border:1.5px solid #e2e8f0;border-radius:14px;padding:8px 10px;display:grid;gap:4px}
.ad-foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:14px;font-weight:900;color:${NV};gap:10px}.ad-foot div{text-align:center;min-width:150px}.ad-foot img{height:54px;display:block;margin:2px auto}.ad-foot img{mix-blend-mode:multiply}.ad-foot img.stp{height:104px;width:auto;opacity:.93;margin:-14px auto -6px}
@keyframes adIn{from{opacity:0;transform:translateY(8px)}}.ad-card,.ad-doc{animation:adIn .3s both}`;

// ── أدوات تحرير عامة ──
const In = ({ v, set, ed, multi, w, right }) => ed ? (multi ? <textarea rows={2} value={v || ""} onChange={e => set(e.target.value)} style={right ? { textAlign: "right" } : null} /> : <input value={v || ""} onChange={e => set(e.target.value)} style={{ ...(w ? { minWidth: w } : null), ...(right ? { textAlign: "right" } : null) }} />) : <span style={right ? { display: "block", textAlign: "right" } : null}>{v}</span>;
function ETable({ cols, rows, setRows, ed, num, minRows = 0, head }) {
  const R = arr(rows); const up = (i, k, v) => { const L = clone(R); L[i] = { ...L[i], [k]: v }; setRows(L); };
  const empty = Math.max(0, minRows - R.length);
  return <div style={{ overflowX: "auto" }}><table className="ad-t">{head}<thead><tr>{num && <th style={{ width: 34 }}>م</th>}{cols.map(c => <th key={c[0]} style={c[2] ? { width: c[2] } : null}>{c[1]}</th>)}{ed && <th style={{ width: 34 }}></th>}</tr></thead>
    <tbody>{R.map((r, i) => <tr key={i}>{num && <td>{ar(i + 1)}</td>}{cols.map(c => <td key={c[0]} style={c[3] ? { textAlign: "right" } : null}><In v={r[c[0]]} set={v => up(i, c[0], v)} ed={ed} multi={c[4]} right={c[3]} /></td>)}{ed && <td><button className="ad-del" title="حذف الصف" onClick={() => { if (window.confirm("حذف هذا الصف؟")) setRows(R.filter((_, j) => j !== i)); }}>✕</button></td>}</tr>)}
      {!ed && Array.from({ length: empty }, (_, i) => <tr key={"e" + i}>{num && <td>{ar(R.length + i + 1)}</td>}{cols.map(c => <td key={c[0]}>&nbsp;</td>)}</tr>)}</tbody></table>
    {ed && <button className="ad-btn sec" style={{ marginTop: 6, padding: "6px 12px", fontSize: 13 }} onClick={() => setRows([...R, Object.fromEntries(cols.map(c => [c[0], ""]))])}>➕ إضافة صف</button>}</div>;
}
function EList({ items, set, ed, ordered = true }) { const L = arr(items);
  return <div style={{ display: "grid", gap: 4 }}>{L.map((x, i) => <div key={i} style={{ display: "flex", gap: 6, alignItems: "flex-start", fontWeight: 700, fontSize: 14, lineHeight: 1.8 }}><b style={{ color: TEAL, minWidth: 20 }}>{ordered ? ar(i + 1) + "." : "✓"}</b>{ed ? <><textarea className="ad-in b" rows={1} value={x} onChange={e => { const n = [...L]; n[i] = e.target.value; set(n); }} /><button className="ad-del" onClick={() => set(L.filter((_, j) => j !== i))}>✕</button></> : <span>{x}</span>}</div>)}
    {ed && <button className="ad-btn sec" style={{ justifySelf: "start", padding: "5px 10px", fontSize: 12.5 }} onClick={() => set([...L, ""])}>➕ إضافة</button>}</div>; }
function Band({ api, cfg, title }) { const H = arr(cfg.hdr).length ? arr(cfg.hdr) : HDR_DEF;
  return <div className="ad-band"><div className="tx">{H.map((l, i) => <div key={i}>{l}</div>)}</div><div className="ti"><span>{title}</span></div>{api.moeLogo && <img src={api.moeLogo} alt="" />}</div>; }
// إزالة الخلفية البيضاء وتصغير الصورة (للتواقيع والختم)
const clearBg = f => new Promise(res => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const W = Math.min(600, im.width), H = Math.round(im.height * W / im.width); const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); x.drawImage(im, 0, 0, W, H);
  try { const d = x.getImageData(0, 0, W, H), p = d.data; for (let i = 0; i < p.length; i += 4) { const m = Math.min(p[i], p[i + 1], p[i + 2]); if (m > 215) p[i + 3] = 0; else if (m > 170) p[i + 3] = Math.round(p[i + 3] * (215 - m) / 45); } x.putImageData(d, 0, 0); res(c.toDataURL("image/png")); } catch { res(r.result); } }; im.onerror = () => res(r.result); im.src = r.result; }; r.readAsDataURL(f); });
function Foot({ cfg, mgrSig }) { return <div className="ad-foot"><div>رائد النشاط /<br />{cfg.lead || "يحيى الزبيدي"}{cfg.leadSig && <img src={cfg.leadSig} alt="" />}</div><div style={{ color: "#94a3b8" }}>{cfg.stamp ? <img className="stp" src={cfg.stamp} alt="ختم المدرسة" /> : "الختم"}</div><div>مدير المدرسة /<br />{cfg.mgr || "فازع القرني"}{mgrSig && <img src={mgrSig} alt="" />}</div></div>; }

// ══════════ محررات الملفات ══════════
function SchedEd({ D, set, ed }) {
  return <div style={{ display: "grid", gap: 14 }}>{arr(D.cls).map((c, ci) => { const upC = (k, v) => { const L = clone(arr(D.cls)); L[ci] = { ...L[ci], [k]: v }; set({ ...D, cls: L }); };
    return <div key={ci} style={{ position: "relative" }}>
      <ETable ed={ed} rows={c.rows} setRows={r => upC("rows", r)} cols={[["p", "اسم البرنامج", 160], ["t", "اسم المعلم", 150], ["s", "التخصص", 100], ["d", "يوم التنفيذ", 90], ["h", "الحصة", 80], ["n", "مدة التنفيذ", 70]]}
        head={<thead><tr><th colSpan={ed ? 7 : 6} className="ad-cyan">برامج الأنشطة الصفية للصف {ed ? <input value={c.c} onChange={e => upC("c", e.target.value)} style={{ width: 170, display: "inline-block", fontWeight: 900 }} /> : c.c} للفصل الدراسي الأول للعام 1448هــ</th></tr>
          <tr><th colSpan={ed ? 7 : 6} className="ad-yel">المعلم المكلف بحصة النشاط الرئيسية للصف / {ed ? <input value={c.lead} onChange={e => upC("lead", e.target.value)} style={{ width: 170, display: "inline-block", fontWeight: 900 }} /> : c.lead}</th></tr></thead>} />
      {ed && <button className="ad-del" style={{ position: "absolute", top: 6, left: 6 }} onClick={() => { if (window.confirm(`حذف جدول ${c.c} كاملاً؟`)) set({ ...D, cls: arr(D.cls).filter((_, j) => j !== ci) }); }}>🗑 حذف الفصل</button>}
    </div>; })}
    {ed && <button className="ad-btn sec" onClick={() => set({ ...D, cls: [...arr(D.cls), { c: "", lead: "", rows: [] }] })}>➕ إضافة جدول فصل</button>}</div>;
}
function AlignEd({ D, set, ed }) { return <ETable ed={ed} rows={D.rows} setRows={r => set({ ...D, rows: r })} cols={[["d", "المجال", 80], ["p", "البرنامج", 90], ["k", "المهارة المستهدفة", 90], ["i", "مؤشر الأداء", 170, 1, 1], ["t", "أداة القياس", 80], ["m", "قياس الأثر", 170, 1, 1], ["w", "موعد التنفيذ", 120, 0, 1], ["r", "المسؤول", 90]]} />; }
function StuEd({ D, set, ed }) { return <ETable ed={ed} num minRows={45} rows={D.rows} setRows={r => set({ ...D, rows: r })} cols={[["n", "اسم الطالب", 200, 1], ["c", "الفصل", 70], ["d", "مجال التميز", 110], ["k", "نوع المهارة", 120], ["x", "ملاحظات", 120]]} />; }
function TchEd({ D, set, ed }) { return <ETable ed={ed} num minRows={15} rows={D.rows} setRows={r => set({ ...D, rows: r })} cols={[["n", "اسم المعلم", 220, 1], ["s", "التخصص", 120], ["x", "ملاحظات", 200]]} />; }
function Fields({ D, set, ed, k = "f" }) { const F = arr(D[k]);
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 8 }}>{F.map(([l, v], i) => <div key={i} className="ad-box"><b>{ed ? <input className="ad-in" value={l} onChange={e => { const n = clone(F); n[i][0] = e.target.value; set({ ...D, [k]: n }); }} style={{ textAlign: "right", fontWeight: 900, color: TEAL }} /> : l}</b>{ed ? <input className="ad-in b" value={v} onChange={e => { const n = clone(F); n[i][1] = e.target.value; set({ ...D, [k]: n }); }} /> : <span style={{ fontWeight: 800 }}>{v}</span>}</div>)}</div>; }
const Blk = ({ t, children }) => <div className="ad-box" style={{ display: "grid", gap: 6 }}><b style={{ fontSize: 15 }}>{t}</b>{children}</div>;
function AdamniEd({ D, set, ed }) { const L = k => <EList items={D[k]} set={v => set({ ...D, [k]: v })} ed={ed} />;
  return <div style={{ display: "grid", gap: 10 }}><Fields D={D} set={set} ed={ed} />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><Blk t="الأدوات والموارد المستخدمة"><EList items={D.tools} set={v => set({ ...D, tools: v })} ed={ed} ordered={false} /></Blk><Blk t="آلية المتابعة والتقويم"><EList items={D.evalm} set={v => set({ ...D, evalm: v })} ed={ed} ordered={false} /></Blk></div>
    <Blk t="فكرة أو وصف المبادرة">{ed ? <textarea className="ad-in b" rows={3} value={D.desc} onChange={e => set({ ...D, desc: e.target.value })} /> : <p style={{ margin: 0, fontWeight: 700, lineHeight: 1.9 }}>{D.desc}</p>}</Blk>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 10 }}><Blk t="الأهداف">{L("goals")}</Blk><Blk t="المبررات">{L("why")}</Blk><Blk t="خطوات وآلية التنفيذ">{L("steps")}</Blk><Blk t="النتائج المتوقع تحقيقها">{L("out")}</Blk></div></div>; }
function NafsEd({ D, set, ed }) { const L = k => <EList items={D[k]} set={v => set({ ...D, [k]: v })} ed={ed} />;
  return <div style={{ display: "grid", gap: 10 }}><Fields D={D} set={set} ed={ed} />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 10 }}><Blk t="الهدف العام والأهداف التفصيلية">{L("goals")}</Blk><Blk t="المبررات والمنطلقات">{L("why")}</Blk></div>
    <div className="ad-sec">جدول مواءمة البرامج والأنشطة مع مهارات نافس (للصف الثالث المتوسط)</div>
    <ETable ed={ed} rows={D.rows} setRows={r => set({ ...D, rows: r })} cols={[["d", "المجال", 100], ["p", "البرنامج / النشاط", 150], ["k", "المهارة المستهدفة (نافس)", 150], ["a", "آلية التنفيذ والأثر", 220, 1, 1], ["s", "المادة المرتبطة", 110]]} />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 10 }}><Blk t="الخطة الزمنية ومراحل التنفيذ">{L("time")}</Blk><Blk t="الأدوات والوسائل التنفيذية">{L("tools")}</Blk><Blk t="المخرجات والنتائج المتوقعة">{L("out")}</Blk><Blk t="آلية المتابعة والتقويم">{L("evalm")}</Blk></div></div>; }
function PlanEd({ D, set, ed, sec, setSec }) {
  const W = arr(D.weeks); const S = [["cover", "الغلاف"], ["goals", "الهدف العام والمجالات"], ["progs", "برامج المجالات"], ["asg", "إسناد البرامج للمعلمين"], ...W.map((w, i) => ["w" + i, w.w])];
  const upW = (i, w) => { const L = clone(W); L[i] = w; set({ ...D, weeks: L }); };
  return <div style={{ display: "grid", gap: 10 }}>
    <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{S.map(([k, l]) => <button key={k} className={`ad-btn ${sec === k ? "nv" : "sec"}`} style={{ padding: "6px 11px", fontSize: 12.5 }} onClick={() => setSec(k)}>{l}</button>)}</div>
    {sec === "cover" && <div className="ad-box" style={{ display: "grid", gap: 8 }}>{[["sem", "الفصل الدراسي"], ["year", "العام الدراسي"], ["school", "المدرسة"], ["lead", "رائد النشاط"], ["mgr", "مدير المدرسة"], ["dept", "الجهة"]].map(([k, l]) => <label key={k} style={{ fontWeight: 900, color: TEAL }}>{l}{ed ? <input className="ad-in b" value={(D.cover || {})[k] || ""} onChange={e => set({ ...D, cover: { ...D.cover, [k]: e.target.value } })} /> : <div style={{ color: "#0f172a" }}>{(D.cover || {})[k]}</div>}</label>)}</div>}
    {sec === "goals" && <><Blk t="الهدف العام">{ed ? <textarea className="ad-in b" rows={3} value={D.goal} onChange={e => set({ ...D, goal: e.target.value })} /> : <p style={{ margin: 0, fontWeight: 700, lineHeight: 1.9 }}>{D.goal}</p>}</Blk>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 8 }}>{arr(D.doms).map((x, i) => <Blk key={i} t={x.d}>{ed ? <textarea className="ad-in b" rows={3} value={x.g} onChange={e => { const L = clone(arr(D.doms)); L[i].g = e.target.value; set({ ...D, doms: L }); }} /> : <span style={{ fontWeight: 700, lineHeight: 1.8 }}>{x.g}</span>}</Blk>)}</div></>}
    {sec === "progs" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 10 }}>{arr(D.progs).map((g, gi) => <div key={gi}><div className="ad-sec" style={{ fontSize: 14 }}>{g.d}</div><ETable ed={ed} rows={g.L} setRows={r => { const L = clone(arr(D.progs)); L[gi].L = r; set({ ...D, progs: L }); }} cols={[["n", "البرنامج", 150, 1], ["h", "عدد الحصص", 60]]} /></div>)}</div>}
    {sec === "asg" && <ETable ed={ed} num rows={D.asg} setRows={r => set({ ...D, asg: r })} cols={[["n", "اسم المعلم", 170, 1], ["sub", "مادة التدريس", 90], ["p10", "عدد الحصص من نسبة 10%", 90], ["dom", "المجالات المسندة للمعلم", 170], ["cnt", "عدد حصص النشاط المسندة", 80]]} />}
    {sec.startsWith("w") && W[+sec.slice(1)] && (() => { const i = +sec.slice(1), w = W[i]; return <div style={{ overflowX: "auto" }}><table className="ad-t"><thead><tr><th colSpan={2 + w.pers.length} className="ad-cyan">{w.w} {ed ? <input value={w.note || ""} placeholder="ملاحظة الأسبوع" onChange={e => upW(i, { ...w, note: e.target.value })} style={{ width: 360, display: "inline-block" }} /> : (w.note ? `— ${w.note}` : "— حصص النشاط")}</th></tr><tr><th>اليوم</th><th></th>{w.pers.map(p => <th key={p}>{p}</th>)}</tr></thead>
      <tbody>{w.days.map((d, di) => d.rows.map((row, ri) => ["p", "c", "t"].map((f, fi) => <tr key={`${di}-${ri}-${f}`} style={{ background: fi === 0 ? "#f0f9ff" : "#fff" }}>{ri === 0 && fi === 0 && <td rowSpan={d.rows.length * 3} style={{ fontWeight: 900, background: "#e0f2fe", width: 80 }}>{d.day}</td>}<td style={{ fontWeight: 900, color: TEAL, width: 60 }}>{["البرنامج", "الصف", "المعلم"][fi]}</td>{row.map((cell, k) => <td key={k}><In v={cell[f]} ed={ed} set={v => { const n = clone(w); n.days[di].rows[ri][k][f] = v; upW(i, n); }} /></td>)}</tr>)))}</tbody></table></div>; })()}
  </div>;
}

// ══════════ الشواهد ══════════
const shrink = f => new Promise(res => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const m = 1100, s = Math.min(1, m / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .72)); }; im.onerror = () => res(null); im.src = r.result; }; r.readAsDataURL(f); });
function Evidence({ api, doc, ed, E, setE, by }) {
  const [busy, setBusy] = useState(false); const [big, setBig] = useState(null); const L = Object.entries(E || {}).map(([id, x]) => ({ id, ...x })).filter(x => x.img).sort((a, b) => (a.at || 0) - (b.at || 0));
  const add = async fs => { setBusy(true); for (const f of [...fs].slice(0, 12)) { const img = await shrink(f); if (!img) continue; const id = "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); const v = { img, cap: f.name.replace(/\.[^.]+$/, ""), at: Date.now(), by }; if (await api.maPut(`${EV}/${doc}/${id}`, v)) setE(o => ({ ...o, [id]: v })); } setBusy(false); };
  return <div className="ad-card"><div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ flex: 1, color: TEAL, fontSize: 16 }}>📸 الشواهد ({ar(L.length)})</b>{ed && <label className="ad-btn" style={{ cursor: "pointer" }}>{busy ? "⏳ جارٍ الرفع…" : "➕ إضافة شواهد (صور)"}<input type="file" accept="image/*" multiple hidden onChange={e => { add(e.target.files); e.target.value = ""; }} /></label>}</div>
    {!L.length && <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 10 }}>لا توجد شواهد بعد — أضف صور التنفيذ لتظهر في السجل المطبوع</div>}
    <div className="ad-ev">{L.map(x => <figure key={x.id}><img src={x.img} alt="" onClick={() => setBig(x.img)} /><figcaption>{ed ? <input className="ad-in" value={x.cap || ""} placeholder="وصف الشاهد" onChange={e => setE(o => ({ ...o, [x.id]: { ...o[x.id], cap: e.target.value } }))} onBlur={e => api.maPut(`${EV}/${doc}/${x.id}/cap`, e.target.value)} /> : <small style={{ fontWeight: 800, display: "block", textAlign: "center" }}>{x.cap}</small>}</figcaption>{ed && <button className="ad-del x" onClick={async () => { if (!window.confirm("حذف الشاهد؟")) return; await api.maPut(`${EV}/${doc}/${x.id}`, null); setE(o => { const n = { ...o }; delete n[x.id]; return n; }); }}>✕</button>}</figure>)}</div>
    {big && <div className="ad-ov" onClick={() => setBig(null)}><img src={big} alt="" style={{ maxWidth: "96vw", maxHeight: "92vh", borderRadius: 12 }} /></div>}</div>;
}

// ══════════ توقيع المعلمين ══════════
const sim = (a, b) => { const A = norm(a).split(" ").filter(w => w !== "بن"), B = norm(b).split(" ").filter(w => w !== "بن"); if (A[0] !== B[0]) return 0; const sb = new Set(B); return A.filter(w => sb.has(w)).length + (norm(b).includes(norm(a)) ? 2 : 0); };
function Signers({ api, doc, D, by, S, setS, R, setR }) {
  const TT = useMemo(() => teachersOf(doc, D), [doc, D]); const names = Object.keys(TT); const [staff, setStaff] = useState(null); const [busy, setBusy] = useState(""); const [view, setView] = useState(null);
  useEffect(() => { api.loadStaff().then(setStaff).catch(() => setStaff([])); }, []);
  const full = n => { if (!staff) return n; let best = n, bs = 0; staff.forEach(s => { const v = sim(n, s); if (v > bs || (v === bs && v > 0 && s.length > best.length)) { bs = v; best = s; } }); return bs >= 2 ? best : n; };
  const send = async L => { setBusy("…"); let n = 0; for (const nm of L) { const k = nk(nm); if (S[k]) continue; const to = full(nm);
    const ok = await api.sigReqSend(to, { src: "actdoc", key: `${doc}_${k}`, title: `✍️ اعتماد: ${DOC(doc).t}`, role: "المعلم المنفّذ", by, sigPath: `${SIG}/${doc}/${k}`, note0: `اطّلع على ما يخصك في «${DOC(doc).t}» ثم وقّع بالاطلاع والالتزام:\n• ${TT[nm].join("\n• ")}` });
    if (ok !== false) { await api.maPut(`${REQ}/${doc}/${k}`, { n: nm, to, at: Date.now(), by }); setR(o => ({ ...o, [k]: { n: nm, to, at: Date.now() } })); n++; } } setBusy(""); alert(`📨 أُرسل طلب التوقيع إلى ${n} معلم — يصلهم في «طلبات التوقيع» مع إشعار، ويعود توقيعهم هنا تلقائياً`); };
  const done = names.filter(n => S[nk(n)] && S[nk(n)].img).length;
  if (!names.length) return <div className="ad-card"><b style={{ color: TEAL }}>✍️ التواقيع</b><div style={{ color: "#64748b", fontWeight: 700 }}>يعتمد هذا الملف بتوقيع رائد النشاط ومدير المدرسة فقط.</div></div>;
  return <div className="ad-card"><div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ flex: 1, color: TEAL, fontSize: 16 }}>✍️ توقيع المعلمين المعنيين — وقّع {ar(done)} من {ar(names.length)}</b>
    <button className="ad-btn" disabled={!!busy || done === names.length} onClick={() => send(names.filter(n => !(S[nk(n)] && S[nk(n)].img)))}>{busy ? "⏳" : "📨 إرسال لمن لم يوقّع"}</button>
    <button className="ad-btn sec" onClick={async () => { setS(obj(await api.maGet(`${SIG}/${doc}`))); setR(obj(await api.maGet(`${REQ}/${doc}`))); }}>🔄 تحديث</button></div>
    <div style={{ height: 9, borderRadius: 9, background: "#eef2f7", overflow: "hidden" }}><div style={{ width: `${done / names.length * 100}%`, height: "100%", background: "linear-gradient(90deg,#16a34a,#22c55e)" }} /></div>
    <div className="ad-sig">{names.map(n => { const k = nk(n), s = S[k], r = R[k]; return <div key={n} style={{ borderColor: s && s.img ? "#86efac" : r ? "#fde68a" : "#e2e8f0", background: s && s.img ? "#f0fdf4" : "#fff" }}>
      <b style={{ color: NV }}>{n}</b><small style={{ fontWeight: 800, color: s && s.img ? "#15803d" : r ? "#b45309" : "#94a3b8" }}>{s && s.img ? `✔ وقّع ${api.hijri(new Date(s.at))}` : r ? "⏳ أُرسل — بانتظار التوقيع" : "لم يُرسل بعد"}</small>
      {s && s.img ? <img src={s.img} alt="" style={{ height: 42, justifySelf: "start", cursor: "pointer" }} onClick={() => setView({ n, s })} /> : <button className="ad-btn sec" style={{ padding: "4px 10px", fontSize: 12.5, justifySelf: "start" }} disabled={!!busy} onClick={() => send([n])}>{r ? "🔁 إعادة الإرسال" : "📨 إرسال"}</button>}
      <details><summary style={{ fontSize: 12, fontWeight: 800, color: "#64748b", cursor: "pointer" }}>ما يخصه ({ar(TT[n].length)})</summary><div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.8 }}>{TT[n].map((x, i) => <div key={i}>• {x}</div>)}</div></details></div>; })}</div>
    {view && <div className="ad-ov" onClick={() => setView(null)}><div className="ad-md" style={{ width: "min(420px,100%)", padding: 16, display: "grid", gap: 8 }}><b style={{ color: NV }}>{view.n}</b><img src={view.s.img} alt="" style={{ border: "1px solid #e2e8f0", borderRadius: 10 }} /><div style={{ fontWeight: 700 }}>{api.hijri(new Date(view.s.at))}{view.s.note ? ` — ملاحظته: ${view.s.note}` : ""}</div></div></div>}</div>;
}

// ══════════ الطباعة (نفس الترويسة ونسق الطباعة الأصلي) ══════════
const PCSS = `@page{size:A4;margin:8mm}*{box-sizing:border-box}body{font-family:Tajawal,Arial,sans-serif;color:#0f172a;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{page-break-after:always;padding:2mm 3mm;min-height:270mm;position:relative;display:flex;flex-direction:column}.pg:last-child{page-break-after:auto}
.bd{display:flex;align-items:center;gap:14px;background:${TEAL};border-radius:8px;padding:10px 14px;color:#fff;border-bottom:5px solid #3fa7a0;margin-bottom:10px}.bd img{height:62px;filter:brightness(0) invert(1)}.bd .tx{font-weight:700;font-size:11px;line-height:1.5;text-align:center}.bd .ti{flex:1;display:flex;justify-content:center}.bd .ti span{border:2.5px solid #fff;padding:8px 16px;font-weight:700;font-size:16px;text-align:center}
table{width:100%;border-collapse:collapse;font-size:11.5px;margin-bottom:8px}th{background:#dbeafe;border:1px solid #64748b;padding:4px 3px;font-weight:700}td{border:1px solid #64748b;padding:3px;text-align:center;font-weight:700}
.cy{background:#00b0f0!important;color:#002b49;font-weight:700;font-size:12.5px}.ye{background:#ffff00!important;font-weight:700;font-size:12px}
.ft{display:flex;justify-content:space-between;align-items:flex-end;margin-top:auto;padding-top:14px;font-weight:700;color:${NV};font-size:13px}.ft div{text-align:center;min-width:150px}.ft img{height:50px;display:block;margin:2px auto}.ft img{mix-blend-mode:multiply}.ft img.stp{height:100px;width:auto;opacity:.93;margin:-14px auto -6px}
.bx{border:2px solid ${TEAL2};border-radius:8px;padding:6px 9px;margin-bottom:7px}.bx b{display:block;color:${TEAL};font-size:12.5px;margin-bottom:3px}.bx div,.bx li{font-size:11.5px;font-weight:700;line-height:1.75}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:7px}.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.cov{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:14px}.cov h1{font-size:34px;color:${TEAL};margin:0;line-height:1.5}
.ev{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ev figure{margin:0;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden}.ev img{width:100%;height:220px;object-fit:cover;display:block}.ev figcaption{font-size:11px;font-weight:700;text-align:center;padding:3px}
.wk{font-size:8.6px;margin:0}.wk td,.wk th{padding:1px 2px;line-height:1.25}.pr{font-size:9.5px}.pr td,.pr th{padding:2px}
.sh{background:${TEAL};color:#fff;font-weight:700;padding:5px 10px;border-radius:6px;margin:6px 0;font-size:13px}`;
const band = (api, cfg, t) => `<div class="bd"><div class="tx">${(arr(cfg.hdr).length ? arr(cfg.hdr) : HDR_DEF).map(esc).join("<br>")}</div><div class="ti"><span>${esc(t)}</span></div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div>`;
const foot = (cfg, mgrSig, lbl = "مدير المدرسة") => `<div class="ft"><div>رائد النشاط /<br>${esc(cfg.lead || "يحيى الزبيدي")}${cfg.leadSig ? `<img src="${cfg.leadSig}">` : "<br><br>"}</div><div style="color:#64748b">${cfg.stamp ? `<img class="stp" src="${cfg.stamp}" alt="ختم المدرسة">` : "الختم"}</div><div>${lbl} /<br>${esc(cfg.mgr || "فازع القرني")}${mgrSig ? `<img src="${mgrSig}">` : "<br><br>"}</div></div>`;
const page = (api, cfg, t, body, ft) => `<section class="pg">${band(api, cfg, t)}${body}${ft || ""}</section>`;
const tbl = (cols, rows, opt = {}) => `<table>${opt.head || ""}<tr>${opt.num ? "<th>م</th>" : ""}${cols.map(c => `<th>${esc(c[1])}</th>`).join("")}</tr>${rows.map((r, i) => `<tr>${opt.num ? `<td>${ar(i + 1)}</td>` : ""}${cols.map(c => `<td${c[3] ? ' style="text-align:right"' : ""}>${esc(r[c[0]] || "")}</td>`).join("")}</tr>`).join("")}${Array.from({ length: Math.max(0, (opt.min || 0) - rows.length) }, (_, i) => `<tr>${opt.num ? `<td>${ar(rows.length + i + 1)}</td>` : ""}${cols.map(() => "<td>&nbsp;</td>").join("")}</tr>`).join("")}</table>`;
const ol = L => `<ol style="margin:0;padding-right:18px">${arr(L).map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
const ul = L => `<div>${arr(L).map(x => `✓ ${esc(x)}`).join(" &nbsp; ")}</div>`;
function docPages(api, cfg, id, D, mgrSig, sel) { const T = DOC(id).t; const F = foot(cfg, mgrSig); const P = [];
  if (id === "sched") { const C = arr(D.cls); for (let i = 0; i < C.length; i += 3) { const body = C.slice(i, i + 3).map(c => tbl([["p", "اسم البرنامج"], ["t", "اسم المعلم"], ["s", "التخصص"], ["d", "يوم التنفيذ"], ["h", "الحصة"], ["n", "مدة التنفيذ"]], arr(c.rows), { head: `<tr><th colspan="6" class="cy">برامج الأنشطة الصفية للصف ${esc(c.c)} للفصل الدراسي الأول للعام 1448هــ</th></tr><tr><th colspan="6" class="ye">المعلم المكلف بحصة النشاط الرئيسية للصف / ${esc(c.lead)}</th></tr>` })).join(""); P.push(page(api, cfg, i === 0 ? "جدول حصص النشاط الأسبوعية للمعلمين — الفصل الدراسي الأول ١٤٤٨هـ" : T, body, i + 3 >= C.length ? F : "")); } }
  if (id === "stu") { const R = arr(D.rows), cols = [["n", "اسم الطالب", 0, 1], ["c", "الفصل"], ["d", "مجال التميز"], ["k", "نوع المهارة"], ["x", "ملاحظات"]]; const n = Math.max(45, R.length); for (let i = 0; i < n; i += 24) { const sl = R.slice(i, i + 24); const pad = Math.min(24, n - i); P.push(page(api, cfg, T, `<div class="sh" style="text-align:center">بيان بأسماء الطلاب المميزين بالأنشطة الطلابية</div>` + tbl(cols, sl, { num: 0, min: pad }).replace(/<tr><th>/, "<tr><th>م</th><th>").replace(/<tr>(<td)/g, (m, x, o) => m), i + 24 >= n ? F : "")); }
    // ترقيم متسلسل
    P.forEach((p, pi) => { let k = pi * 24; P[pi] = p.replace(/<tr><td/g, () => `<tr><td>${ar(++k)}</td><td`); }); }
  if (id === "tch") P.push(page(api, cfg, T, `<div class="sh" style="text-align:center">بيان بأسماء المعلمين المميزين بالأنشطة الطلابية للفصل الدراسي الأول 1448هــ</div>` + tbl([["n", "اسم المعلم", 0, 1], ["s", "التخصص"], ["x", "ملاحظات"]], arr(D.rows), { num: 1, min: 15 }), F));
  if (id === "align") { P.push(page(api, cfg, T, `<div class="cov"><h1>خطة مواءمة برامج النشاط الطلابي مع<br>المهارات والمعارف للعام الدراسي ١٤٤٨هـ</h1></div>`, F));
    const R = arr(D.rows); for (let i = 0; i < R.length; i += 3) P.push(page(api, cfg, "مواءمة برامج النشاط الطلابي مع المهارات والمعارف", tbl([["d", "المجال"], ["p", "البرنامج"], ["k", "المهارة المستهدفة"], ["i", "مؤشر الأداء", 0, 1], ["t", "أداة القياس"], ["m", "قياس الأثر", 0, 1], ["w", "موعد التنفيذ"], ["r", "المسؤول"]], R.slice(i, i + 3)), "")); }
  if (id === "adamni") { const f = arr(D.f).map(([l, v]) => `<div class="bx"><b>${esc(l)}</b><div>${esc(v)}</div></div>`).join("");
    P.push(page(api, cfg, T, `<div class="g3">${f}</div><div class="bx"><b>الأدوات والموارد المستخدمة</b>${ul(D.tools)}</div><div class="bx"><b>آلية المتابعة والتقويم</b>${ul(D.evalm)}</div>`, ""));
    P.push(page(api, cfg, T, `<div class="bx"><b>فكرة أو وصف المبادرة</b><div>${esc(D.desc)}</div></div><div class="g2"><div class="bx"><b>الأهداف</b>${ol(D.goals)}</div><div class="bx"><b>المبررات</b>${ol(D.why)}</div><div class="bx"><b>خطوات وآلية التنفيذ</b>${ol(D.steps)}</div><div class="bx"><b>النتائج المتوقع تحقيقها</b>${ol(D.out)}</div></div>`, F)); }
  if (id === "nafs") { const f = arr(D.f).map(([l, v]) => `<div class="bx"><b>${esc(l)}</b><div>${esc(v)}</div></div>`).join("");
    P.push(page(api, cfg, "الخطة التنفيذية الشاملة للاستعداد للاختبارات الوطنية (نافس) — الصف الثالث المتوسط", `<div class="g3">${f}</div><div class="g2"><div class="bx"><b>الهدف العام والأهداف التفصيلية</b>${ol(D.goals)}</div><div class="bx"><b>المبررات والمنطلقات</b>${ol(D.why)}</div></div>`, ""));
    P.push(page(api, cfg, "جدول مواءمة البرامج والأنشطة مع مهارات نافس (للصف الثالث المتوسط)", tbl([["d", "المجال"], ["p", "البرنامج / النشاط"], ["k", "المهارة المستهدفة (نافس)"], ["a", "آلية التنفيذ والأثر", 0, 1], ["s", "المادة المرتبطة"]], arr(D.rows)), ""));
    P.push(page(api, cfg, T, `<div class="g2"><div class="bx"><b>الخطة الزمنية ومراحل التنفيذ</b>${ol(D.time)}</div><div class="bx"><b>الأدوات والوسائل التنفيذية</b>${ol(D.tools)}</div><div class="bx"><b>المخرجات والنتائج المتوقعة</b>${ol(D.out)}</div><div class="bx"><b>آلية المتابعة والتقويم</b>${ol(D.evalm)}</div></div>`, foot(cfg, mgrSig, "مدير المدرسة / الاعتماد").replace("مدير المدرسة / الاعتماد /", "مدير المدرسة / الاعتماد"))); }
  if (id === "plan") { const C = D.cover || {}; const on = k => !sel || sel.includes(k);
    if (on("cover")) P.push(page(api, cfg, "خطة برامج النشاط الطلابي", `<div class="cov"><div style="font-weight:700;color:#475569">${esc(C.dept)}</div><h1>خطة برامج النشاط الطلابي</h1><div style="font-size:20px;font-weight:700">الفصل الدراسي ( ${esc(C.sem)} ) — العام الدراسي ${esc(C.year)}</div><div class="bx" style="min-width:60%;font-size:16px"><div>مدرسة / ${esc(C.school)}</div><div>رائد النشاط / ${esc(C.lead)}</div><div>مدير المدرسة / ${esc(C.mgr)}</div></div></div>`, F));
    const head = `<div class="bx"><b>الهدف العام</b><div>${esc(D.goal)}</div></div>`;
    if (on("goals")) P.push(page(api, cfg, "خطة برامج النشاط الطلابي", head + `<div class="g2">${arr(D.doms).map(x => `<div class="bx"><b>${esc(x.d)}</b><div>${esc(x.g)}</div></div>`).join("")}</div>`, ""));
    if (on("progs")) { const G = arr(D.progs); const mx = Math.max(...G.map(g => arr(g.L).length)); P.push(page(api, cfg, "برامج النشاط الطلابي — المرحلة المتوسطة", `<table class="pr"><tr><th>المجال</th>${G.map(g => `<th>${esc(g.d)}</th><th>عدد الحصص</th>`).join("")}</tr>${Array.from({ length: mx }, (_, i) => `<tr><td>${i === 0 ? "البرنامج" : ""}</td>${G.map(g => { const x = arr(g.L)[i] || {}; return `<td>${esc(x.n || "")}</td><td>${esc(x.h || "")}</td>`; }).join("")}</tr>`).join("")}</table>`, "")); }
    if (on("asg")) P.push(page(api, cfg, "جدول إسناد برامج النشاط للمعلمين بعد احتساب الـ 10% من حصص المواد", tbl([["n", "اسم المعلم", 0, 1], ["sub", "مادة التدريس"], ["p10", "عدد الحصص التي يمكن الاستفادة منها من نسبة 10%"], ["dom", "المجالات المسندة للمعلم"], ["cnt", "عدد حصص النشاط المسندة"]], arr(D.asg), { num: 1 }), ""));
    arr(D.weeks).forEach((w, i) => { if (!on("w" + i)) return; const body = `<table class="wk"><tr><th colspan="${2 + w.pers.length}" class="cy">خطة برامج النشاط الطلابي للفصل الدراسي ( الأول ) — العام الدراسي 1448 هـ — ${esc(w.w)}${w.note ? ` — ${esc(w.note)}` : " — حصص النشاط"}</th></tr><tr><th>اليوم / الحصة</th><th></th>${w.pers.map(p => `<th>${esc(p)}</th>`).join("")}</tr>${w.days.map(d => d.rows.map((row, ri) => ["p", "c", "t"].map((f, fi) => `<tr${fi === 0 ? ' style="background:#f0f9ff"' : ""}>${ri === 0 && fi === 0 ? `<td rowspan="${d.rows.length * 3}" style="background:#e0f2fe">${esc(d.day)}</td>` : ""}<td>${["البرنامج", "الصف", "المعلم"][fi]}</td>${row.map(c => `<td>${esc(c[f] || "")}</td>`).join("")}</tr>`).join("")).join("")).join("")}</table>`; P.push(page(api, cfg, "خطة برامج النشاط الطلابي", body, "")); });
    if (P.length) P[P.length - 1] = P[P.length - 1].replace(/<\/section>$/, F + "</section>"); }
  return P; }
function evPages(api, cfg, id, E) { const L = Object.values(E || {}).filter(x => x && x.img); const P = []; for (let i = 0; i < L.length; i += 6) P.push(page(api, cfg, `شواهد: ${DOC(id).t}`, `<div class="ev">${L.slice(i, i + 6).map(x => `<figure><img src="${x.img}"><figcaption>${esc(x.cap || "")}</figcaption></figure>`).join("")}</div>`, "")); return P; }
function sigPage(api, cfg, id, D, S) { const TT = teachersOf(id, D); const N = Object.keys(TT); if (!N.length) return []; return [page(api, cfg, `اعتماد المعلمين: ${DOC(id).t}`, `<table><tr><th>م</th><th>اسم المعلم</th><th>ما يخصه</th><th>التوقيع</th><th>التاريخ</th></tr>${N.map((n, i) => { const s = S[nk(n)]; return `<tr><td>${ar(i + 1)}</td><td>${esc(n)}</td><td style="text-align:right;font-size:10px">${TT[n].slice(0, 3).map(esc).join("<br>")}${TT[n].length > 3 ? "…" : ""}</td><td style="height:44px">${s && s.img ? `<img src="${s.img}" style="height:38px">` : ""}</td><td>${s && s.at ? esc(api.hijri(new Date(s.at))) : ""}</td></tr>`; }).join("")}</table>`, "")]; }

// ══════════ الصفحة الرئيسية ══════════
export function ActDocs({ api, me, canEdit, open0, onExit }) {
  const [seed, setSeed] = useState(null); const [DB, setDB] = useState({}); const [cfg, setCfg] = useState(null); const [mgrSig, setMgrSig] = useState(""); const [cl, setCl] = useState(null); // نسخ مفرّغة وموزونة من التوقيعات والختم (نفس بطاقات النشاط)
  const ldCl = () => { if (api.signs) api.signs().then(x => setCl(x || null)).catch(() => {}); };
  useEffect(() => { ldCl(); }, []);
  const [open, setOpen] = useState(null); const [ed, setEd] = useState(false); const [draft, setDraft] = useState(null); const [sec, setSec] = useState("cover"); const [busy, setBusy] = useState(false);
  const [E, setE] = useState({}); const [S, setS] = useState({}); const [R, setR] = useState({}); const [pr, setPr] = useState(false); const [stats, setStats] = useState({});
  const by = (me && me.name) || "رائد النشاط";
  useEffect(() => { (async () => { const [sd, all, c, ms] = await Promise.all([import("./ActDocsSeed.js").then(m => m.AD_SEED), api.maGet(NODE), api.maGet(CFG), api.mgrSig().catch(() => "")]); setSeed(sd); setDB(obj(all)); setCfg(obj(c)); setMgrSig(obj(c).mgrSig || ms || "");
    const st = {}; await Promise.all(AD_DOCS.map(async d => { const [e, s] = await Promise.all([api.shallow(`${EV}/${d.id}`).catch(() => null), api.maGet(`${SIG}/${d.id}`).catch(() => null)]); st[d.id] = { ev: Object.keys(obj(e)).length, sig: Object.values(obj(s)).filter(x => x && x.img).length }; })); setStats(st); })(); if (open0) openDoc(open0); }, []);
  const dataOf = id => (DB[id] && Object.keys(DB[id]).length ? DB[id] : seed && seed[id]) || {};
  const openDoc = async id => { setOpen(id); setEd(false); setDraft(null); setSec("cover"); setE({}); setS({}); setR({}); window.scrollTo({ top: 0, behavior: "smooth" }); const [e, s, r] = await Promise.all([api.maGet(`${EV}/${id}`), api.maGet(`${SIG}/${id}`), api.maGet(`${REQ}/${id}`)]); setE(obj(e)); setS(obj(s)); setR(obj(r)); };
  const save = async () => { setBusy(true); const ok = await api.maPut(`${NODE}/${open}`, { ...draft, _at: Date.now(), _by: by }); setBusy(false); if (!ok) { alert("⚠️ تعذّر الحفظ — قد يكون الملف كبيراً أو الاتصال ضعيفاً"); return; } setDB(o => ({ ...o, [open]: draft })); setEd(false); setDraft(null); };
  const setCfgK = async (k, v) => { const n = { ...cfg, [k]: v }; setCfg(n); if (k === "mgrSig") setMgrSig(v); await api.maPut(CFG, n); if (/Sig$|^stamp/.test(k)) ldCl(); };
  const cfgS = cfg ? { ...cfg, ...(cl && cl.lead ? { leadSig: cl.lead } : {}), ...(cl && cl.stamp ? { stamp: cl.stamp } : {}) } : cfg; const mgrS = (cl && cl.mgr) || mgrSig;
  if (!seed || !cfg) return <div className="ad"><style>{CSS}</style><div className="ad-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>⏳ جارٍ تحميل ملفات النشاط…</div></div>;
  const D = draft || dataOf(open); const set = v => setDraft(v);

  if (open) { const d = DOC(open); const title = open === "sched" ? "جدول حصص النشاط الأسبوعية للمعلمين — الفصل الدراسي الأول ١٤٤٨هـ" : d.t;
    return <div className="ad"><style>{CSS}</style>
      <div className="ad-card" style={{ position: "sticky", top: 0, zIndex: 20, flexDirection: "row", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", padding: 10 }}>
        <button className="ad-btn sec" onClick={() => { if (ed && !window.confirm("الخروج دون حفظ التعديلات؟")) return; if (onExit) { onExit(); return; } setOpen(null); setEd(false); setDraft(null); }}>{onExit ? "→ رجوع" : "→ ملفات النشاط"}</button>
        <b style={{ flex: 1, color: d.c, fontSize: 15.5 }}>{d.ic} {d.t}</b>
        {canEdit && !ed && <button className="ad-btn nv" onClick={() => { setDraft(clone(dataOf(open))); setEd(true); }}>✏️ تحرير</button>}
        {ed && <><button className="ad-btn" disabled={busy} onClick={save}>{busy ? "⏳" : "💾 حفظ"}</button><button className="ad-btn sec" onClick={() => { setEd(false); setDraft(null); }}>إلغاء</button></>}
        {canEdit && !ed && DB[open] && <button className="ad-btn sec" title="استرجاع البيانات كما في الملف الأصلي" onClick={async () => { if (!window.confirm("استرجاع بيانات الملف الأصلية وحذف تعديلاتك؟")) return; await api.maPut(`${NODE}/${open}`, null); setDB(o => { const n = { ...o }; delete n[open]; return n; }); }}>↺ الأصل</button>}
        <button className="ad-btn" onClick={() => api.print(`<html dir="rtl"><head><meta charset="utf-8"><title>${esc(d.t)}</title><style>${PCSS}</style></head><body>${[...docPages(api, cfgS, open, D, mgrS), ...evPages(api, cfg, open, E), ...sigPage(api, cfg, open, D, S)].join("")}</body></html>`)}>🖨️ طباعة</button></div>
      <div className="ad-paper"><Band api={api} cfg={cfg} title={title} /><div style={{ marginTop: 12 }}>
        {open === "sched" && <SchedEd D={D} set={set} ed={ed} />}{open === "align" && <AlignEd D={D} set={set} ed={ed} />}{open === "stu" && <StuEd D={D} set={set} ed={ed} />}{open === "tch" && <TchEd D={D} set={set} ed={ed} />}
        {open === "adamni" && <AdamniEd D={D} set={set} ed={ed} />}{open === "nafs" && <NafsEd D={D} set={set} ed={ed} />}{open === "plan" && <PlanEd D={D} set={set} ed={ed} sec={sec} setSec={setSec} />}</div>
        <Foot cfg={cfgS} mgrSig={mgrS} /></div>
      <Signers api={api} doc={open} D={D} by={by} S={S} setS={setS} R={R} setR={setR} />
      <Evidence api={api} doc={open} ed={canEdit} E={E} setE={setE} by={by} />
    </div>; }

  return <div className="ad"><style>{CSS}</style>
    {canEdit && <TkLink style={{ marginBottom: 12 }} />}
    <div className="ad-hero"><div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 44 }}>🗂️</span><div style={{ flex: 1, minWidth: 240 }}><h1>ملفات <em>النشاط الطلابي</em> الإبداعية</h1><div style={{ fontWeight: 700, color: "#dbe4f3", fontSize: 14, lineHeight: 1.8 }}>الخطط والسجلات الرسمية للفصل الدراسي الأول ١٤٤٨هـ بترويستها ونسق طباعتها • تحرير وإضافة • شواهد مصورة • توقيع المعلمين المعنيين • طباعة سجل مختار الصفحات</div></div>
      <button className="ad-btn" style={{ fontSize: 15.5, padding: "12px 18px" }} onClick={() => setPr(true)}>🖨️ طباعة السجل</button></div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{[["📄", "ملفات", AD_DOCS.length], ["📸", "شواهد", Object.values(stats).reduce((a, x) => a + x.ev, 0)], ["✍️", "تواقيع المعلمين", Object.values(stats).reduce((a, x) => a + x.sig, 0)]].map(([ic, l, n]) => <span key={l} className="ad-ch" style={{ background: "rgba(255,255,255,.14)", color: "#fff", fontSize: 13.5, padding: "6px 14px" }}>{ic} {l}: <b style={{ color: "#fde68a" }}>{ar(n)}</b></span>)}</div></div>
    <div className="ad-grid">{AD_DOCS.map(d => { const st = stats[d.id] || {}; const nT = Object.keys(teachersOf(d.id, dataOf(d.id))).length; return <button key={d.id} className="ad-doc" onClick={() => openDoc(d.id)}>
      <div className="top" style={{ background: `linear-gradient(135deg,${d.c},${TEAL})` }}><i>{d.ic}</i><b style={{ fontSize: 16, lineHeight: 1.6 }}>{d.t}</b></div>
      <div className="bd"><span style={{ fontSize: 13, fontWeight: 700, color: "#475569", lineHeight: 1.8 }}>{d.d}</span>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}><span className="ad-ch">📸 {ar(st.ev || 0)} شاهد</span>{nT > 0 && <span className="ad-ch" style={{ background: st.sig >= nT ? "#dcfce7" : "#fef3c7", color: st.sig >= nT ? "#166534" : "#92400e" }}>✍️ {ar(st.sig || 0)}/{ar(nT)} توقيع</span>}{DB[d.id] && <span className="ad-ch" style={{ background: "#ede9fe", color: "#6d28d9" }}>✏️ مُحدَّث</span>}</div></div></button>; })}</div>
    {canEdit && <div className="ad-card"><b style={{ color: TEAL, fontSize: 16 }}>⚙️ التواقيع والترويسة</b>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 10 }}>
        {[["leadSig", "توقيع رائد النشاط", cfg.lead || "يحيى الزبيدي"], ["mgrSig", "توقيع مدير المدرسة", cfg.mgr || "فازع القرني"], ["stamp", "ختم المدرسة", "يظهر في وسط التذييل"]].map(([k, l, n]) => <div key={k} className="ad-box" style={{ display: "grid", gap: 6 }}><b>{l} — {n}</b>{(k === "mgrSig" ? mgrSig : cfg[k]) ? <div className="flex gap-2 items-center"><img src={k === "mgrSig" ? mgrSig : cfg[k]} alt="" style={{ height: k === "stamp" ? 90 : 60, justifySelf: "start" }} /><button className="ad-btn sec" style={{ fontSize: 12, color: "#b91c1c" }} onClick={() => setCfgK(k, "")}>✕ حذف</button></div> : <small style={{ color: "#94a3b8", fontWeight: 800 }}>{k === "stamp" ? "لا يوجد ختم محفوظ" : "لا يوجد توقيع محفوظ"}</small>}
          <label className="ad-btn sec" style={{ justifySelf: "start", cursor: "pointer", fontSize: 13 }}>📤 {k === "stamp" ? "رفع صورة الختم" : "رفع صورة التوقيع"} (تُزال الخلفية البيضاء تلقائياً)<input type="file" accept="image/*" hidden onChange={async e => { const f = e.target.files[0]; e.target.value = ""; if (!f) return; setCfgK(k, await clearBg(f)); }} /></label></div>)}
        <div className="ad-box" style={{ display: "grid", gap: 6 }}><b>نص الترويسة (سطر لكل بند)</b><textarea className="ad-in b" rows={7} defaultValue={(arr(cfg.hdr).length ? arr(cfg.hdr) : HDR_DEF).join("\n")} onBlur={e => setCfgK("hdr", e.target.value.split("\n").map(x => x.trim()).filter(Boolean))} /></div></div></div>}
    {pr && <PrintPick api={api} cfg={cfgS} mgrSig={mgrS} dataOf={dataOf} onClose={() => setPr(false)} />}
  </div>;
}

function PrintPick({ api, cfg, mgrSig, dataOf, onClose }) {
  const [sel, setSel] = useState(() => Object.fromEntries(AD_DOCS.map(d => [d.id, true]))); const [ev, setEv] = useState(true); const [sg, setSg] = useState(true); const [cov, setCov] = useState(true); const [busy, setBusy] = useState(false);
  const W = arr(dataOf("plan").weeks); const [ps, setPs] = useState(() => ["cover", "goals", "progs", "asg", ...W.map((_, i) => "w" + i)]);
  const go = async () => { setBusy(true); const pages = [];
    if (cov) pages.push(page(api, cfg, "سجل النشاط الطلابي", `<div class="cov"><h1>سجل النشاط الطلابي</h1><div style="font-size:20px;font-weight:700">الفصل الدراسي الأول — العام الدراسي ١٤٤٨هـ</div><div class="bx" style="min-width:70%;text-align:right"><b>محتويات السجل</b>${ol(AD_DOCS.filter(d => sel[d.id]).map(d => d.t))}</div></div>`, foot(cfg, mgrSig)));
    for (const d of AD_DOCS) { if (!sel[d.id]) continue; const D = dataOf(d.id); pages.push(...docPages(api, cfg, d.id, D, mgrSig, d.id === "plan" ? ps : null));
      if (ev) pages.push(...evPages(api, cfg, d.id, obj(await api.maGet(`${EV}/${d.id}`))));
      if (sg) pages.push(...sigPage(api, cfg, d.id, D, obj(await api.maGet(`${SIG}/${d.id}`)))); }
    setBusy(false); api.print(`<html dir="rtl"><head><meta charset="utf-8"><title>سجل النشاط الطلابي</title><style>${PCSS}</style></head><body>${pages.join("")}</body></html>`); };
  const ck = (v, f, l) => <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 800, cursor: "pointer" }}><input type="checkbox" checked={v} onChange={e => f(e.target.checked)} style={{ width: 18, height: 18 }} />{l}</label>;
  return <div className="ad-ov" onClick={onClose}><div className="ad-md" onClick={e => e.stopPropagation()}><div className="ad-band" style={{ borderRadius: 0 }}><span style={{ fontSize: 26 }}>🖨️</span><div className="ti" style={{ justifyContent: "flex-start" }}><b style={{ fontSize: 17 }}>طباعة سجل النشاط — اختر الصفحات</b></div><button className="ad-btn sec" onClick={onClose}>✕</button></div>
    <div style={{ padding: 14, display: "grid", gap: 10 }}>
      <div style={{ display: "flex", gap: 6 }}><button className="ad-btn sec" style={{ fontSize: 12.5, padding: "5px 10px" }} onClick={() => setSel(Object.fromEntries(AD_DOCS.map(d => [d.id, true])))}>تحديد الكل</button><button className="ad-btn sec" style={{ fontSize: 12.5, padding: "5px 10px" }} onClick={() => setSel({})}>إلغاء الكل</button></div>
      {AD_DOCS.map(d => <div key={d.id} className="ad-box">{ck(!!sel[d.id], v => setSel(o => ({ ...o, [d.id]: v })), <span>{d.ic} {d.t}</span>)}
        {d.id === "plan" && sel.plan && <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6, paddingRight: 26 }}>{[["cover", "الغلاف"], ["goals", "الأهداف"], ["progs", "البرامج"], ["asg", "الإسناد"], ...W.map((w, i) => ["w" + i, w.w])].map(([k, l]) => <label key={k} className="ad-ch" style={{ cursor: "pointer", background: ps.includes(k) ? "#e0f2fe" : "#f1f5f9" }}><input type="checkbox" checked={ps.includes(k)} onChange={e => setPs(o => e.target.checked ? [...o, k] : o.filter(x => x !== k))} />{l}</label>)}</div>}</div>)}
      <div className="ad-box" style={{ display: "grid", gap: 6 }}>{ck(cov, setCov, "📕 غلاف السجل وفهرس المحتويات")}{ck(ev, setEv, "📸 إرفاق الشواهد المصورة بعد كل ملف")}{ck(sg, setSg, "✍️ إرفاق صفحة تواقيع المعلمين المعنيين")}</div>
      <button className="ad-btn" style={{ fontSize: 16, padding: 12 }} disabled={busy || !Object.values(sel).some(Boolean)} onClick={go}>{busy ? "⏳ جارٍ التجهيز…" : "🖨️ طباعة السجل"}</button></div></div></div>;
}
