// ══════════════════════════════════════════════════════════════════
// 🟢🔴 لوحة تحضير الدروس اليومية — من «مدرستي» مباشرة
// المصدر: school-rasd-prep/{dk} (جداول المعلمين كما تقرؤها الإضافة) + school-rasd-mdr/{dk} (جدول متابعة الرصد في مدرستي)
// • أخضر: درس مُعدّ (أيقونة خضراء في مدرستي)  • أحمر: حصة مسندة بلا درس مُعدّ  • رمادي: نشاط
// • لا تعتمد على جدول الموقع: الحصص المسندة تُؤخذ من مدرستي نفسها
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";

const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const nn = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const PERN = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
const DEFP = ["7:30", "8:16", "9:02", "10:09", "10:55", "11:41", "12:27"].map((tm, p) => ({ p, l: PERN[p], tm }));
const minOf = t => { const m = String(t || "").match(/(\d{1,2}):(\d{2})/); if (!m) return null; let h = +m[1]; if (h < 6) h += 12; return h * 60 + +m[2]; };
const hm = t => { const m = String(t || "").match(/(\d{1,2}):(\d{2})/); return m ? ar(`${+m[1]}:${m[2]}`) : ""; };
export const ST = {
  ok: { c: "#15803d", b: "#dcfce7", bd: "#86efac", i: "✓", l: "محضّر" },
  no: { c: "#b91c1c", b: "#fee2e2", bd: "#fca5a5", i: "✗", l: "غير محضّر" },
  miss: { c: "#9f1239", b: "#ffe4e6", bd: "#fda4af", i: "✗", l: "لا درس في مدرستي" },
  act: { c: "#64748b", b: "#f1f5f9", bd: "#e2e8f0", i: "◦", l: "نشاط" },
};
const isAct = x => /نشاط/.test(String(x.t || "")) && x.ic !== "ok";

// يحسب لوحة يوم واحد
export function prepBoard(C, M) {
  const P = arr(obj(M).P).length ? arr(M.P).map(x => ({ p: x.p, l: x.l, tm: String(x.tm || "").split(/[–-]/)[0].trim() })) : DEFP;
  const pOf = x => { const m = minOf(x.tm); if (m != null) { let best = -1, d0 = 25; P.forEach(q => { const a = minOf(q.tm); if (a != null && Math.abs(a - m) < d0) { d0 = Math.abs(a - m); best = q.p; } }); if (best >= 0) return best; } const no = +x.no; return no <= 3 ? no - 1 : no - 2; };
  // خلايا مدرستي: (ck,p) → {t, s}
  const MX = {}; arr(obj(M).rows).forEach(r => arr(r.c).forEach((z, p) => { if (z && z.t) MX[`${r.ck}|${p}`] = { t: z.t, s: z.s || "" }; }));
  // معلم واحد لكل رابط جدول (أحدث قراءة)
  const G = {}; Object.entries(obj(C)).forEach(([k, v]) => { if (!v || !v.L && !v.none) return; const id = v.url || k.replace(/_\d$/, ""); const g = (G[id] = G[id] || { id, n: "", at: 0, v: null }); if (v.n && (!g.n || (v.at || 0) > g.nAt)) { g.n = v.n; g.nAt = v.at || 0; } if ((v.at || 0) >= g.at) { g.at = v.at || 0; g.v = v; } });
  const T = Object.values(G).map(g => { const cells = {}; const vote = {}, subj = {};
    arr(g.v.L).forEach(x => { const p = pOf(x); if (p < 0) return; const st = isAct(x) ? "act" : x.ic === "ok" ? "ok" : x.ic === "no" ? "no" : (x.t && !/^\(/.test(x.t) ? "ok" : "act");
      const mx = MX[`${x.ck}|${p}`]; if (mx) { vote[mx.t] = (vote[mx.t] || 0) + 1; if (mx.s && !/نشاط/.test(mx.s)) subj[mx.s] = (subj[mx.s] || 0) + 1; }
      cells[p] = { st, ck: x.ck || "", t: x.t || "", rec: x.rec, s: mx ? mx.s : "" }; });
    const top = o => Object.entries(o).sort((a, b) => b[1] - a[1])[0];
    const BADN = /مرصود|رصدت|تبدا|تبدأ|لم يتم|تم الرصد|قادمه|قادمة/; Object.keys(vote).forEach(k => { if (BADN.test(nn(k))) delete vote[k]; }); const sn = top(vote) ? top(vote)[0] : ""; return { id: g.id, n: g.n || sn || "معلم (لم يظهر اسمه)", sn, s: top(subj) ? top(subj)[0] : "", at: g.at, cells, none: arr(g.v.none) }; });
  // حصص مسندة في مدرستي (متابعة الرصد) ولا درس لها في جدول المعلم
  const covered = new Set(); T.forEach(t => Object.entries(t.cells).forEach(([p, z]) => covered.add(`${z.ck}|${p}`)));
  const unread = {};
  Object.entries(MX).forEach(([k, z]) => { if (covered.has(k) || /نشاط/.test(z.s)) return; const [ck, p] = k.split("|"); const own = T.filter(t => t.sn && nn(t.sn) === nn(z.t));
    if (own.length === 1 && !own[0].cells[p]) own[0].cells[p] = { st: "miss", ck, t: z.s, s: z.s }; else if (!own.length) { const u = (unread[z.t] = unread[z.t] || { n: z.t, s: z.s, L: [] }); u.L.push({ p: +p, ck }); } });
  T.forEach(t => { const z = Object.values(t.cells); t.ok = z.filter(c => c.st === "ok").length; t.bad = z.filter(c => c.st === "no" || c.st === "miss").length; t.tot = t.ok + t.bad; t.pct = t.tot ? Math.round(t.ok / t.tot * 100) : null; });
  T.sort((a, b) => (a.pct ?? 101) - (b.pct ?? 101) || b.bad - a.bad || a.n.localeCompare(b.n, "ar"));
  const ok = T.reduce((a, t) => a + t.ok, 0), bad = T.reduce((a, t) => a + t.bad, 0);
  const U = Object.values(unread).sort((a, b) => a.n.localeCompare(b.n, "ar"));
  return { P, T, U, ok, bad, tot: ok + bad, pct: ok + bad ? Math.round(ok / (ok + bad) * 100) : null, full: T.filter(t => t.tot && !t.bad).length, part: T.filter(t => t.bad).length, last: Math.max(0, ...T.map(t => t.at)), hasM: !!Object.keys(MX).length };
}

const Ring = ({ v, size = 132, w = 14, c }) => { const r = (size - w) / 2, L = 2 * Math.PI * r; const col = c || (v == null ? "#94a3b8" : v >= 90 ? "#16a34a" : v >= 60 ? "#d97706" : "#dc2626");
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth={w} /><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${L * Math.min(100, v || 0) / 100} ${L}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} /><text x="50%" y="50%" dy=".35em" textAnchor="middle" fontSize={size / 4.4} fontWeight="900" fill="#fff">{v == null ? "—" : `${ar(v)}٪`}</text></svg>; };
const MiniRing = ({ v }) => { const s = 46, w = 6, r = (s - w) / 2, L = 2 * Math.PI * r; const col = v == null ? "#94a3b8" : v === 100 ? "#16a34a" : v >= 50 ? "#d97706" : "#dc2626";
  return <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} style={{ flex: "none" }}><circle cx={s / 2} cy={s / 2} r={r} fill="none" stroke="#eef2f7" strokeWidth={w} /><circle cx={s / 2} cy={s / 2} r={r} fill="none" stroke={col} strokeWidth={w} strokeLinecap={v ? "round" : "butt"} strokeDasharray={`${L * (v || 0) / 100} ${L}`} transform={`rotate(-90 ${s / 2} ${s / 2})`} /><text x="50%" y="50%" dy=".35em" textAnchor="middle" fontSize="11.5" fontWeight="900" fill={col}>{v == null ? "—" : `${ar(v)}٪`}</text></svg>; };

const CSS = `.pb{--nv:#0b2d4a;--gd:#c9a227}.pb-hero{background:linear-gradient(135deg,#0b2d4a 0%,#123e63 55%,#0f4c5c 100%);color:#fff;border-radius:22px;padding:18px 20px;display:flex;gap:18px;align-items:center;flex-wrap:wrap;box-shadow:0 10px 30px -12px rgba(11,45,74,.55);position:relative;overflow:hidden}
.pb-hero:after{content:"";position:absolute;inset:auto -60px -80px auto;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(201,162,39,.35),transparent 70%)}
.pb-hero h2{margin:0;font-size:22px;font-weight:900}.pb-hero .sub{color:#fde68a;font-weight:800;font-size:13.5px;margin-top:4px}.pb-st{display:grid;grid-template-columns:repeat(2,minmax(120px,1fr));gap:8px;flex:1;min-width:260px;z-index:1}
.pb-st div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:8px 12px}.pb-st b{font-size:24px;font-weight:900;display:block;line-height:1.2}.pb-st small{font-weight:800;color:#cbd5e1;font-size:12px}
.pb-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:12px 0}.pb-btn{border:1.5px solid #dbe3ec;background:#fff;color:#0b2d4a;border-radius:999px;padding:7px 14px;font-weight:900;font-size:13px;cursor:pointer;font-family:inherit}.pb-btn.on{background:#0b2d4a;color:#fde68a;border-color:#0b2d4a}.pb-btn.gd{border-color:#c9a227;color:#7c5e05;background:#fffbeb}
.pb-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:12px}.pb-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px;box-shadow:0 4px 14px -8px rgba(15,23,42,.18)}
.pb-card.bad{border-color:#fecaca;box-shadow:0 4px 16px -8px rgba(220,38,38,.35)}.pb-card.full{border-color:#bbf7d0}
.pb-ch{display:flex;gap:10px;align-items:center;margin-bottom:8px}.pb-ch b{font-size:15px;color:#0b2d4a;font-weight:900;display:block}.pb-ch small{color:#64748b;font-weight:800;font-size:12px}
.pb-row{display:grid;grid-template-columns:52px 1fr;gap:8px;align-items:center;border-radius:12px;padding:6px 8px;margin-top:5px;border:1px solid}.pb-row .pn{font-weight:900;font-size:12px;text-align:center;line-height:1.25}.pb-row .pn i{display:block;font-style:normal;font-weight:800;font-size:10.5px;opacity:.75}
.pb-row .ls{font-weight:800;font-size:12.8px;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pb-row .ls small{display:block;font-weight:800;font-size:11.2px;white-space:nowrap}
.pb-mx{width:100%;border-collapse:separate;border-spacing:4px;min-width:820px;table-layout:fixed}.pb-mx th{background:#0b2d4a;color:#fff;font-weight:900;font-size:12.5px;padding:8px 4px;border-radius:10px}.pb-mx th small{display:block;color:#fde68a;font-weight:800;font-size:11px}
.pb-mx td{border-radius:10px;padding:6px 6px;font-size:11.5px;font-weight:800;vertical-align:middle;text-align:center;border:1px solid transparent}.pb-mx td.n{background:#f8fafc;text-align:right;font-weight:900;color:#0b2d4a;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-color:#e2e8f0}
.pb-mx td .t{display:block;color:#0f172a;font-size:11px;max-width:100%;margin:2px auto 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pb-mx td.e{background:#fafafa}
.pb-lg{display:flex;gap:8px;flex-wrap:wrap}.pb-lg span{border-radius:999px;padding:4px 10px;font-weight:900;font-size:12px;border:1px solid}
.pb-note{background:#fffbeb;border:1px solid #fde68a;border-radius:14px;padding:10px 14px;font-weight:800;color:#92400e;line-height:1.9;font-size:13.5px;margin-top:10px}
@media(max-width:640px){.pb-hero{padding:14px}.pb-hero h2{font-size:18px}.pb-st b{font-size:20px}}`;

export function PrepBoard({ api, dk, dayName, isToday }) {
  const [C, setC] = useState(undefined), [M, setM] = useState(null); const [view, setView] = useState("cards"); const [f, setF] = useState(""); const [msg, setMsg] = useState(""); const [tick, setTick] = useState(0);
  useEffect(() => { let on = true; setC(undefined); Promise.all([api.maGet(`school-rasd-prep/${dk}`).catch(() => ({})), api.maGet(`school-rasd-mdr/${dk}`).catch(() => null)]).then(([c, m]) => { if (on) { setC(obj(c)); setM(m); } }); return () => { on = false; }; }, [dk, tick]);
  useEffect(() => { if (!isToday) return; const t = setInterval(() => setTick(x => x + 1), 120000); return () => clearInterval(t); }, [isToday]);
  const B = useMemo(() => C ? prepBoard(C, M) : null, [C, M]);
  if (!B) return <div className="rs-card" style={{ textAlign: "center", fontWeight: 800, color: "#94a3b8" }}>⏳ جارٍ تحميل التحضير…</div>;
  const cn = ck => ck ? api.className(ck) : ""; const GN = { 1: "أول", 2: "ثاني", 3: "ثالث" }; const sc = ck => { const m = String(ck || "").match(/^(\d)-(\d+)$/); return m ? `${GN[m[1]] || m[1]} / ${ar(m[2])}` : cn(ck); }; const P = B.P;
  const rows = B.T.filter(t => !f || (f === "bad" ? t.bad : f === "ok" ? t.tot && !t.bad : true));
  const lastT = B.last ? new Date(B.last).toLocaleTimeString("ar-SA", { hour: "numeric", minute: "2-digit" }) : "";
  const refresh = async () => { try { await api.fbPatch({ "school-rasd-cmd/prep": Date.now() }); setMsg("🔄 طُلبت قراءة التحضير — تقرؤه الإضافة خلال دقائق ما دامت مدرستي مفتوحة في الحاسوب، وتتحدث اللوحة وحدها."); } catch { setMsg("تعذّر إرسال الطلب"); } setTimeout(() => setTick(x => x + 1), 90000); };
  // لوحة الفصول
  const CK = [...new Set(B.T.flatMap(t => Object.values(t.cells).map(z => z.ck)).filter(Boolean))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const byCk = {}; B.T.forEach(t => Object.entries(t.cells).forEach(([p, z]) => { if (z.ck) byCk[`${z.ck}|${p}`] = { ...z, n: t.sn || t.n }; }));
  const waText = () => { const L = B.T.filter(t => t.bad); return `*متابعة تحضير الدروس في منصة مدرستي*\n${dayName(dk)}\n\nنسبة التحضير: ${ar(B.pct ?? 0)}٪ (${ar(B.ok)} من ${ar(B.tot)} حصة)\n\nحصص لم يُعدّ لها درس:\n${L.map(t => `• ${t.n}: ${Object.entries(t.cells).filter(([, z]) => z.st === "no" || z.st === "miss").map(([p, z]) => `الحصة ${PERN[p] || +p + 1} (${cn(z.ck)})`).join("، ")}`).join("\n")}\n\nنأمل إعداد الدروس في المنصة. شاكرين تعاونكم.\nمدير المدرسة`; };
  const copyWa = async () => { try { await navigator.clipboard.writeText(waText()); setMsg("📋 نُسخت رسالة المتابعة — الصقها في مجموعة المعلمين."); } catch { setMsg(waText()); } };
  const printIt = () => {
    const cell = z => z ? `<td style="background:${ST[z.st].b};color:${ST[z.st].c};border:1px solid ${ST[z.st].bd}"><b>${ST[z.st].i} ${esc(sc(z.ck))}</b><span>${esc(z.st === "ok" ? z.t : z.st === "act" ? "نشاط" : "لم يُعدّ درس")}</span></td>` : `<td class="e"></td>`;
    const h = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>لوحة تحضير الدروس</title><style>@page{size:A4 landscape;margin:8mm}*{box-sizing:border-box}body{font-family:Tajawal,'Segoe UI',Tahoma,sans-serif;color:#0f172a;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-weight:800;font-size:11.5px;color:#334155;margin-bottom:6px}.hd img{height:52px}.hd .l{text-align:left}
      .ban{background:linear-gradient(135deg,#0b2d4a,#123e63);color:#fff;border-radius:14px;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.ban h1{margin:0;font-size:19px}.ban p{margin:2px 0 0;color:#fde68a;font-weight:800;font-size:12px}
      .k{display:flex;gap:6px}.k div{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:10px;padding:4px 10px;text-align:center}.k b{display:block;font-size:17px}.k small{font-size:10px;color:#cbd5e1;font-weight:800}
      table{width:100%;border-collapse:separate;border-spacing:2.5px;font-size:9.6px}th{background:#0b2d4a;color:#fff;border-radius:6px;padding:4px;font-weight:900}th small{display:block;color:#fde68a}td{border-radius:6px;padding:3px 4px;text-align:center;font-weight:800;vertical-align:middle}td b{display:block}td span{display:block;font-weight:700;color:#1e293b;font-size:9px;max-height:2.4em;overflow:hidden}
      td.n{text-align:right;background:#f1f5f9;font-weight:900;font-size:10.5px;white-space:nowrap}td.e{background:#fafafa}td.p{font-weight:900;font-size:11px}.lg{display:flex;gap:8px;justify-content:center;margin:6px 0;font-weight:900;font-size:10.5px}.lg span{border-radius:99px;padding:2px 10px;border:1px solid}
      .sg{display:flex;justify-content:space-between;margin-top:14px;font-weight:900;font-size:12px}</style></head><body>
      <div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة<br>${esc(api.school || "")}</div><div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div><div class="l">الفصل الدراسي الأول ١٤٤٨هـ</div></div>
      <div class="ban"><div><h1>لوحة متابعة تحضير الدروس في منصة «مدرستي»</h1><p>${esc(dayName(dk))}${lastT ? ` — آخر قراءة ${lastT}` : ""}</p></div><div class="k"><div><b>${ar(B.pct ?? 0)}٪</b><small>نسبة التحضير</small></div><div><b>${ar(B.ok)}</b><small>حصة محضّرة</small></div><div><b>${ar(B.bad)}</b><small>غير محضّرة</small></div><div><b>${ar(B.full)}</b><small>معلم مكتمل</small></div></div></div>
      <div class="lg">${["ok", "no", "act"].map(k => `<span style="background:${ST[k].b};color:${ST[k].c};border-color:${ST[k].bd}">${ST[k].i} ${ST[k].l}</span>`).join("")}</div>
      <table><thead><tr><th>م</th><th>المعلم</th>${P.map(q => `<th>${q.l}<small>${hm(q.tm)}</small></th>`).join("")}<th>النسبة</th></tr></thead><tbody>
      ${rows.map((t, i) => `<tr><td class="n" style="text-align:center">${ar(i + 1)}</td><td class="n">${esc(t.n)}</td>${P.map(q => cell(t.cells[q.p])).join("")}<td class="p" style="color:${t.pct == null ? "#64748b" : t.pct === 100 ? "#15803d" : t.pct >= 50 ? "#b45309" : "#b91c1c"}">${t.pct == null ? "—" : ar(t.pct) + "٪"}</td></tr>`).join("")}</tbody></table>
      ${B.U.length ? `<p style="font-weight:800;font-size:10.5px;color:#64748b">لم يُقرأ جدولهم بعد: ${B.U.map(u => esc(u.n)).join("، ")}</p>` : ""}
      <div class="sg"><span>وكيل الشؤون التعليمية: ................................</span><span>مدير المدرسة: ${esc(api.principal || "................................")}</span></div></body></html>`;
    api.print(h); };
  const cellBox = (z, key) => { if (!z) return <td key={key} className="e" />; const s = ST[z.st]; return <td key={key} title={z.t} style={{ background: s.b, color: s.c, borderColor: s.bd }}>{s.i} {sc(z.ck)}<span className="t">{z.st === "ok" ? z.t : z.st === "act" ? "نشاط" : "لم يُعدّ درس"}</span></td>; };
  return <div className="pb"><style>{CSS}</style>
    <div className="pb-hero"><Ring v={B.pct} /><div style={{ zIndex: 1, minWidth: 200 }}><h2>🟢 لوحة تحضير الدروس</h2><div className="sub">{dayName(dk)}</div><div style={{ fontWeight: 800, fontSize: 12.5, color: "#cbd5e1", marginTop: 6 }}>{lastT ? `آخر قراءة من مدرستي: ${lastT}` : "لم تصل قراءة لهذا اليوم بعد"}{isToday ? " • تتحدث وحدها" : ""}</div></div>
      <div className="pb-st"><div><b style={{ color: "#86efac" }}>{ar(B.ok)}</b><small>حصة محضّرة</small></div><div><b style={{ color: "#fca5a5" }}>{ar(B.bad)}</b><small>حصة بلا تحضير</small></div><div><b style={{ color: "#fde68a" }}>{ar(B.full)} / {ar(B.T.filter(t => t.tot).length)}</b><small>معلمون مكتملو التحضير</small></div><div><b>{ar(B.T.length)}{B.U.length ? <small style={{ color: "#fca5a5" }}> + {ar(B.U.length)} لم يُقرأ</small> : null}</b><small>معلمون قُرئ جدولهم</small></div></div></div>
    <div className="pb-bar">{[["cards", "🧑‍🏫 بطاقات المعلمين"], ["mx", "📋 جدول الحصص"], ["cls", "🏫 حسب الفصول"]].map(([k, l]) => <button key={k} className={`pb-btn ${view === k ? "on" : ""}`} onClick={() => setView(k)}>{l}</button>)}
      <span style={{ width: 8 }} />{[["", "الكل"], ["bad", "🔴 غير المكتمل"], ["ok", "🟢 المكتمل"]].map(([k, l]) => <button key={k} className={`pb-btn ${f === k ? "on" : ""}`} onClick={() => setF(k)}>{l}</button>)}
      <span style={{ flex: 1 }} />{isToday && <button className="pb-btn gd" onClick={refresh}>🔄 قراءة التحضير الآن</button>}<button className="pb-btn" onClick={copyWa}>📋 رسالة للمعلمين</button><button className="pb-btn" onClick={printIt}>🖨️ طباعة اللوحة</button></div>
    {msg && <div className="pb-note" style={{ marginTop: 0, marginBottom: 10, whiteSpace: "pre-wrap" }}>{msg}</div>}
    {!B.T.length && <div className="pb-note">لم يصل تحضير أي معلم لهذا اليوم. تقرأ إضافة «راصد مدرستي» جداول كل المعلمين وحدها أثناء الدوام ما دامت مدرستي مفتوحة في الحاسوب، أو اضغط «🔄 قراءة التحضير الآن».</div>}
    {view === "cards" && <div className="pb-cards">{rows.map(t => <div key={t.id} className={`pb-card ${t.bad ? "bad" : t.tot ? "full" : ""}`}>
      <div className="pb-ch"><MiniRing v={t.pct} /><div style={{ minWidth: 0, flex: 1 }}><b>{t.n}</b><small>{t.s || " "}{t.tot ? ` • ${ar(t.ok)} من ${ar(t.tot)} محضّرة` : ""}</small></div></div>
      {P.filter(q => t.cells[q.p]).map(q => { const z = t.cells[q.p], s = ST[z.st]; return <div key={q.p} className="pb-row" style={{ background: s.b, borderColor: s.bd }}><div className="pn" style={{ color: s.c }}>{s.i} {q.l}<i>{hm(q.tm)}</i></div><div className="ls">{z.st === "ok" ? z.t : z.st === "act" ? "نشاط" : <span style={{ color: s.c }}>لم يُعدّ درس في المنصة</span>}<small style={{ color: s.c }}>{cn(z.ck)}{z.s && z.st !== "act" ? ` — ${z.s}` : ""}</small></div></div>; })}
      {!Object.keys(t.cells).length && <div style={{ color: "#94a3b8", fontWeight: 800, fontSize: 12.5, textAlign: "center", padding: 8 }}>لا حصص في هذا اليوم</div>}</div>)}</div>}
    {view === "mx" && <div className="rs-card" style={{ overflowX: "auto", padding: 8 }}><table className="pb-mx"><thead><tr><th style={{ width: 165 }}>المعلم</th>{P.map(q => <th key={q.p}>{q.l}<small>{hm(q.tm)}</small></th>)}<th style={{ width: 64 }}>النسبة</th></tr></thead>
      <tbody>{rows.map(t => <tr key={t.id}><td className="n">{t.n}</td>{P.map(q => cellBox(t.cells[q.p], q.p))}<td style={{ fontWeight: 900, fontSize: 14, color: t.pct == null ? "#94a3b8" : t.pct === 100 ? "#15803d" : t.pct >= 50 ? "#b45309" : "#b91c1c", background: "#f8fafc" }}>{t.pct == null ? "—" : `${ar(t.pct)}٪`}</td></tr>)}</tbody></table></div>}
    {view === "cls" && <div className="rs-card" style={{ overflowX: "auto", padding: 8 }}><table className="pb-mx"><thead><tr><th style={{ width: 120 }}>الفصل</th>{P.map(q => <th key={q.p}>{q.l}<small>{hm(q.tm)}</small></th>)}</tr></thead>
      <tbody>{CK.map(ck => <tr key={ck}><td className="n">{cn(ck)}</td>{P.map(q => { const z = byCk[`${ck}|${q.p}`]; if (!z) return <td key={q.p} className="e" />; const s = ST[z.st]; return <td key={q.p} title={z.t} style={{ background: s.b, color: s.c, borderColor: s.bd }}>{s.i} {z.n}<span className="t">{z.st === "ok" ? z.t : z.st === "act" ? "نشاط" : "لم يُعدّ درس"}</span></td>; })}</tr>)}</tbody></table></div>}
    <div className="pb-bar" style={{ marginTop: 10 }}><div className="pb-lg">{["ok", "no", "act"].map(k => <span key={k} style={{ background: ST[k].b, color: ST[k].c, borderColor: ST[k].bd }}>{ST[k].i} {ST[k].l}</span>)}</div></div>
    {B.U.length > 0 && <div className="pb-note" style={{ background: "#f8fafc", borderColor: "#e2e8f0", color: "#475569" }}>⏳ لم يُقرأ جدولهم في مدرستي بعد ({ar(B.U.length)}): {B.U.map(u => `${u.n} (${ar(u.L.length)} حصص)`).join("، ")}</div>}
  </div>;
}

// ══ 📚 تفاصيل الدروس لفترة: كل معلم ← كل يوم ← كل حصة (الدرس والفصل والحالة) + طباعة ══
export function PrepDetail({ api, ks, dayName }) {
  const [D, setD] = useState(null); const [sel, setSel] = useState(""); const [onlyBad, setOnlyBad] = useState(false);
  const key = (ks || []).join(",");
  useEffect(() => { let on = true; setD(null); (async () => { const out = []; for (let i = 0; i < ks.length; i += 6) { const part = await Promise.all(ks.slice(i, i + 6).map(k => Promise.all([api.maGet(`school-rasd-prep/${k}`).catch(() => ({})), api.maGet(`school-rasd-mdr/${k}`).catch(() => null)]))); part.forEach(([c, m], j) => out.push([ks[i + j], prepBoard(obj(c), m)])); }
    const T = {}; const good = n => n && !/لم يظهر اسمه/.test(n); out.forEach(([k, b]) => b.T.forEach(t => { const o = (T[t.id] = T[t.id] || { n: t.n, s: t.s, rows: [], ok: 0, tot: 0 }); if (good(t.n) && (!good(o.n) || t.n.length > o.n.length)) o.n = t.n; if (!o.s && t.s) o.s = t.s; b.P.forEach(q => { const z = t.cells[q.p]; if (!z) return; o.rows.push({ k, l: q.l, tm: q.tm, ...z }); }); o.ok += t.ok; o.tot += t.tot; }));
    if (on) setD({ T: Object.values(T).sort((a, b) => a.n.localeCompare(b.n, "ar")), read: out.filter(([, b]) => b.T.length).length }); })(); return () => { on = false; }; }, [key]);
  if (!D) return <div className="rs-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ تجميع تفاصيل الدروس…</div>;
  const cn = ck => ck ? api.className(ck) : "";
  const list = D.T.filter(t => !sel || t.n === sel);
  const rowsOf = t => t.rows.filter(r => !onlyBad || r.st === "no" || r.st === "miss");
  const label = r => r.st === "ok" ? r.t : r.st === "act" ? "نشاط" : "لم يُعدّ درس في المنصة";
  const printIt = () => { const body = list.map(t => { const R = rowsOf(t); if (!R.length) return ""; return `<section><div class="th"><b>${esc(t.n)}</b><span>${esc(t.s || "")}</span><span class="pc">${t.tot ? ar(Math.round(t.ok / t.tot * 100)) + "٪" : "—"} (${ar(t.ok)} من ${ar(t.tot)})</span></div>
      <table><thead><tr><th style="width:150px">اليوم والتاريخ</th><th style="width:70px">الحصة</th><th style="width:110px">الفصل</th><th>الدرس</th><th style="width:90px">الحالة</th></tr></thead><tbody>${R.map(r => `<tr><td>${esc(dayName(r.k))}</td><td>${esc(r.l)}</td><td>${esc(cn(r.ck))}</td><td style="text-align:right">${esc(label(r))}</td><td style="background:${ST[r.st].b};color:${ST[r.st].c};font-weight:900">${ST[r.st].i} ${ST[r.st].l}</td></tr>`).join("")}</tbody></table></section>`; }).join("");
    api.print(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تفاصيل تحضير الدروس</title><style>@page{size:A4;margin:10mm}body{font-family:Tajawal,'Segoe UI',Tahoma,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;color:#0f172a}
      .hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-weight:800;font-size:11px;color:#334155}.hd img{height:50px}.hd .l{text-align:left}h1{background:#0b2d4a;color:#fff;border-radius:12px;padding:8px 14px;font-size:17px;margin:8px 0}h1 small{color:#fde68a;font-size:12px;display:block}
      section{break-inside:avoid-page;margin-bottom:10px}.th{display:flex;gap:10px;align-items:center;border-bottom:2px solid #c9a227;padding:4px 2px;font-size:13px}.th b{color:#0b2d4a;font-size:14px}.th .pc{margin-inline-start:auto;font-weight:900;color:#0b2d4a}
      table{width:100%;border-collapse:collapse;font-size:10.5px;margin-top:4px}th{background:#0b2d4a;color:#fff;padding:4px;font-weight:900}td{border:1px solid #e2e8f0;padding:3px 5px;text-align:center}tr:nth-child(even) td{background:#f8fafc}.sg{display:flex;justify-content:space-between;margin-top:16px;font-weight:900;font-size:12px}</style></head><body>
      <div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة<br>${esc(api.school || "")}</div><div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div><div class="l">تقرير تفصيلي</div></div>
      <h1>تفاصيل تحضير الدروس في منصة «مدرستي»${onlyBad ? " — الحصص غير المحضّرة" : ""}<small>من ${esc(dayName(ks[0]))} إلى ${esc(dayName(ks[ks.length - 1]))}</small></h1>${body || "<p>لا بيانات</p>"}
      <div class="sg"><span>وكيل الشؤون التعليمية: ............................</span><span>مدير المدرسة: ${esc(api.principal || "............................")}</span></div></body></html>`); };
  return <div className="rs-card"><style>{CSS}</style>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}><b style={{ color: "#0b2d4a" }}>📚 تفاصيل الدروس لكل معلم</b><small style={{ color: "#64748b", fontWeight: 800 }}>({ar(D.read)} يوم فيه قراءة من {ar(ks.length)})</small><span style={{ flex: 1 }} />
      <select className="rs-in" value={sel} onChange={e => setSel(e.target.value)} style={{ minWidth: 200 }}><option value="">كل المعلمين</option>{D.T.map(t => <option key={t.n} value={t.n}>{t.n}</option>)}</select>
      <label style={{ fontWeight: 800, fontSize: 13 }}><input type="checkbox" checked={onlyBad} onChange={e => setOnlyBad(e.target.checked)} /> غير المحضّر فقط</label>
      <button className="pb-btn gd" onClick={printIt}>🖨️ طباعة التفاصيل</button></div>
    {!D.T.length && <div className="pb-note">لا توجد قراءات تحضير في هذه الفترة بعد.</div>}
    {list.map(t => { const R = rowsOf(t); if (!R.length) return null; return <details key={t.n} open={!!sel} style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: "8px 12px", marginTop: 8 }}>
      <summary style={{ cursor: "pointer", fontWeight: 900, color: "#0b2d4a", display: "flex", gap: 8, alignItems: "center" }}>{t.n}<small style={{ color: "#64748b" }}>{t.s}</small><span style={{ marginInlineStart: "auto", color: t.tot && t.ok === t.tot ? "#15803d" : "#b91c1c" }}>{t.tot ? `${ar(Math.round(t.ok / t.tot * 100))}٪ (${ar(t.ok)} / ${ar(t.tot)})` : "—"}</span></summary>
      <div style={{ overflowX: "auto" }}><table className="rs-grid" style={{ marginTop: 6 }}><thead><tr><th>اليوم</th><th>الحصة</th><th>الفصل</th><th style={{ textAlign: "right" }}>الدرس</th><th>الحالة</th></tr></thead>
        <tbody>{R.map((r, i) => <tr key={i}><td style={{ whiteSpace: "nowrap" }}>{dayName(r.k)}</td><td>{r.l}</td><td style={{ whiteSpace: "nowrap" }}>{cn(r.ck)}</td><td style={{ textAlign: "right" }}>{label(r)}</td><td style={{ background: ST[r.st].b, color: ST[r.st].c, fontWeight: 900, whiteSpace: "nowrap" }}>{ST[r.st].i} {ST[r.st].l}</td></tr>)}</tbody></table></div></details>; })}
  </div>;
}
