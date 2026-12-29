// ══════════════════════════════════════════════════════════════════
// 📊 لوحات تحليل رصد الدرجات — بنفس هوية «الاختبارات التدريبية»: حلقات • توزيع • أعمدة • اتجاه • تحسّن وتدنٍّ
// ══════════════════════════════════════════════════════════════════
import React, { useState, useRef } from "react";
const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const r0 = v => (v == null || !isFinite(v) ? "—" : ar(Math.round(v)));
const sg = v => (v == null || !isFinite(v) ? "—" : (v > 0 ? "+" : v < 0 ? "−" : "") + ar(Math.abs(Math.round(v))));
const obj = v => (v && typeof v === "object" ? v : {});
const nrm = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
export const ndCol = p => p >= 90 ? "#15803d" : p >= 80 ? "#2563eb" : p >= 65 ? "#7c3aed" : p >= 50 ? "#ea580c" : "#dc2626";
const SUBJ_IC = n => /رياض/.test(n) ? ["🧮", "#eef2ff", "#4f46e5"] : /علوم/.test(n) ? ["🔬", "#ecfdf5", "#059669"] : /إنجليز|انجليز|English/i.test(n) ? ["🔤", "#fff7ed", "#ea580c"] : /عرب|لغتي|قراءة/.test(n) ? ["📖", "#fdf2f8", "#db2777"] : /اسلام|دين|قران/.test(n) ? ["🕌", "#f0fdf4", "#15803d"] : /اجتما/.test(n) ? ["🌍", "#f0f9ff", "#0284c7"] : /رقمي|حاسب/.test(n) ? ["💻", "#f5f3ff", "#7c3aed"] : ["📘", "#f1f5f9", "#475569"];
const PAL = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#84cc16", "#0ea5e9", "#f97316", "#14b8a6", "#a855f7", "#64748b", "#e11d48"];
const LV = [["ممتاز", 90, "#15803d"], ["جيد جداً", 80, "#0e7490"], ["جيد", 65, "#2563eb"], ["مقبول", 50, "#d97706"], ["دون المستوى", 0, "#dc2626"]];
export const pctMap = r => { const o = {}; const mx = +r.max || 1; Object.entries(obj(r.marks)).forEach(([k, v]) => { if (typeof v === "number") o[k] = v / mx * 100; }); return o; };
const mean = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const median = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const sdev = a => { const m = mean(a); return a.length ? Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length) : 0; };
const gradeOf = p => (p >= 90 ? "ممتاز" : p >= 80 ? "جيد جداً" : p >= 65 ? "جيد" : p >= 50 ? "مقبول" : "دون المستوى");
// مستويات أداء المعلم في الفصل — مؤشر الأداء = متوسط آخر اختبار + نصف مقدار التغير منذ أول اختبار (بحد ±١٠ نقاط)
export const TLV = [["أداء متميّز", 85, "#15803d", "#dcfce7"], ["ممتاز", 75, "#0e7490", "#cffafe"], ["جيد", 65, "#2563eb", "#dbeafe"], ["متوسط", 50, "#b45309", "#fef3c7"], ["منخفض", 0, "#b91c1c", "#fee2e2"]];
export const tLevel = v => { const x = TLV.find(t => v >= t[1]) || TLV[4]; return { t: x[0], c: x[2], bg: x[3] }; };
const TChip = ({ lv }) => <span style={{ background: lv.bg, color: lv.c, borderRadius: 99, padding: "3px 11px", fontWeight: 900, fontSize: 12, whiteSpace: "nowrap", border: `1px solid ${lv.c}33` }}>{lv.t}</span>;
const TH = 5; // فرق ٥ نقاط فأكثر = تحسّن أو تدنٍّ حقيقي
export const GB_ND_CSS = `
.nd{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;direction:rtl}
.nd *{box-sizing:border-box}
.nd-hero{background:radial-gradient(120% 140% at 100% 0%,#1d4ed8 0%,#1e3a8a 45%,#0b1f4d 100%);border-radius:22px;padding:18px;color:#fff;display:grid;grid-template-columns:auto minmax(0,1fr);gap:18px;align-items:center;position:relative;overflow:hidden;box-shadow:0 18px 40px -22px #1e3a8a}
.nd-hero:after{content:"";position:absolute;width:280px;height:280px;border-radius:50%;left:-90px;bottom:-140px;background:radial-gradient(circle,#fbbf2433,transparent 65%)}
.nd-hero h2{margin:0;font-size:17px;font-weight:900;line-height:1.5}
.nd-ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.nd-ch span{background:#ffffff1a;border-radius:99px;padding:4px 10px;font-size:12px;color:#e2e8f0;font-weight:700}.nd-ch b{color:#fff}
@media(max-width:720px){.nd-ch{justify-content:center}}.nd-hero p{margin:4px 0 0;color:#cbd5e1;font-size:13px;line-height:1.8}
.nd-kp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:12px;position:relative;z-index:1}
.nd-kp>div{background:#ffffff14;border:1px solid #ffffff26;border-radius:14px;padding:9px 8px;text-align:center}
.nd-kp b{display:block;font-size:20px;font-weight:900}.nd-kp small{font-size:11px;color:#cbd5e1;font-weight:700}
.nd-c{background:#fff;border-radius:20px;padding:16px;border:1px solid #e8edf5;box-shadow:0 6px 24px -18px #0f172a;min-width:0}
.nd-h{display:flex;align-items:center;gap:8px;margin-bottom:12px}.nd-h b{font-size:15.5px;color:#0f172a;font-weight:900;flex:1}.nd-h small{color:#94a3b8;font-weight:700;font-size:11.5px}
.nd-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.nd-sb{display:grid;gap:12px}
.nd-s{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:10px;align-items:center}
.nd-s .ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:21px}
.nd-s .nm{font-weight:900;font-size:14px;color:#0f172a;display:flex;justify-content:space-between;gap:6px}
.nd-s .nm em{font-style:normal;color:#94a3b8;font-size:11.5px;font-weight:700}
.nd-trk{position:relative;height:14px;border-radius:99px;background:#eef2f7;margin-top:6px;overflow:hidden}
.nd-trk i{position:absolute;inset:0 0 0 auto;border-radius:99px;transition:width .8s}
.nd-trk u{position:absolute;top:-2px;bottom:-2px;width:2px;background:#0f172a55}
.nd-s .v{font-size:22px;font-weight:900;min-width:58px;text-align:center}
.nd-lg{display:grid;gap:7px;align-content:center}
.nd-lg div{display:grid;grid-template-columns:12px minmax(0,1fr) auto auto;gap:8px;align-items:center;font-size:13px;font-weight:800}
.nd-lg span{width:12px;height:12px;border-radius:4px}.nd-lg em{font-style:normal;color:#94a3b8;font-size:11.5px}
.nd-cl{display:grid;gap:10px}
.nd-cr{display:grid;grid-template-columns:30px 62px minmax(0,1fr) 52px;gap:8px;align-items:center}
.nd-cr .rk{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-weight:900;font-size:13px;background:#f1f5f9;color:#475569}
.nd-cr .cn{font-weight:900;font-size:14px}
.nd-cr .bx{display:grid;gap:4px}
.nd-cr .cov{height:5px;border-radius:9px;background:#eef2f7;overflow:hidden}.nd-cr .cov i{display:block;height:100%;background:#38bdf8;border-radius:9px;margin-inline-start:auto}
.nd-cr .pv{font-weight:900;font-size:16px;text-align:center}
.nd-hm{display:grid;gap:12px}
.nd-hm .row b{font-size:13px;color:#334155;display:block;margin-bottom:6px}
.nd-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px}
.nd-t{border-radius:11px;padding:6px 2px;text-align:center;color:#fff;font-weight:900;font-size:13px;line-height:1.2;cursor:default;position:relative}
.nd-t small{display:block;font-size:10px;opacity:.85;font-weight:700}
.nd-key{display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;font-weight:800;color:#64748b}.nd-key span{display:inline-flex;gap:5px;align-items:center}.nd-key i{width:11px;height:11px;border-radius:3px;display:inline-block}
.nd-sk{display:grid;gap:9px}
.nd-skr{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,2fr) 46px;gap:10px;align-items:center;font-size:13px;font-weight:800}
.nd-skr .bar{height:12px;border-radius:99px;background:#eef2f7;overflow:hidden}.nd-skr .bar i{display:block;height:100%;border-radius:99px;margin-inline-start:auto}
.nd-pp{display:grid;gap:6px}
.nd-p{display:grid;grid-template-columns:26px minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 10px;border-radius:12px;font-size:13.5px}
.nd-p .n{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;font-weight:900;font-size:12px}
.nd-p b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nd-p em{font-style:normal;color:#64748b;font-size:11.5px;font-weight:700;margin-inline-start:6px}
@media(max-width:720px){.nd-g2{grid-template-columns:minmax(0,1fr)}.nd-hero{grid-template-columns:minmax(0,1fr);text-align:center}.nd-hero svg{justify-self:center}.nd-kp{grid-template-columns:repeat(2,minmax(0,1fr))}.nd-cr{grid-template-columns:28px 52px minmax(0,1fr) 46px}}

.nd-chg{display:grid;gap:6px}.nd-chg>div{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,2fr) 52px;gap:8px;align-items:center;font-size:12.5px;font-weight:800}
.nd-dv{position:relative;height:14px;background:#f1f5f9;border-radius:99px}.nd-dv i{position:absolute;top:0;bottom:0;border-radius:99px}.nd-dv u{position:absolute;top:-3px;bottom:-3px;width:2px;left:50%;background:#0f172a66}
.nd-fl{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.nd-fl select{min-height:38px;border-radius:12px;border:1.5px solid #e2e8f0;background:#f8fafc;padding:4px 10px;font-family:inherit;font-weight:800;font-size:13px}
.nd-mini{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.nd-mini>div{border-radius:16px;padding:10px 6px;text-align:center;border:1.5px solid #e8edf5}.nd-mini b{display:block;font-size:22px;font-weight:900}.nd-mini small{font-size:11.5px;font-weight:800;color:#64748b}
@media(max-width:720px){.nd-mini{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;
export function NdRing({ v, size = 132, sw = 13, label, sub, col, light }) {
  const R = (size - sw) / 2, C = 2 * Math.PI * R, p = Math.max(0, Math.min(100, v || 0)), c = col || ndCol(p); const id = "gbr" + size + (light ? "l" : "");
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: "relative", zIndex: 1, flex: "none" }}><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor={c} /></linearGradient></defs>
    <circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={light ? "#eef2f7" : "#ffffff22"} strokeWidth={sw} /><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={light ? c : `url(#${id})`} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${C * p / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
    <text x="50%" y="47%" textAnchor="middle" fill={light ? "#0f172a" : "#fff"} fontSize={size * .24} fontWeight="900">{ar(Math.round(p))}٪</text><text x="50%" y="66%" textAnchor="middle" fill={light ? "#64748b" : "#cbd5e1"} fontSize={size * .09} fontWeight="700">{label}</text>{sub && <text x="50%" y="78%" textAnchor="middle" fill={light ? c : "#fbbf24"} fontSize={size * .085} fontWeight="900">{sub}</text>}</svg>;
}
export function NdDonut({ items, total, unit = "طالباً" }) {
  const S = 150, R = 56, sw = 22, C = 2 * Math.PI * R; let acc = 0; const T = total || items.reduce((a, x) => a + x.v, 0) || 1;
  return <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ flex: "none" }}><circle cx={S / 2} cy={S / 2} r={R} fill="none" stroke="#f1f5f9" strokeWidth={sw} />
    {items.filter(x => x.v).map((x, i) => { const L = C * x.v / T; const el = <circle key={i} cx={S / 2} cy={S / 2} r={R} fill="none" stroke={x.c} strokeWidth={sw} strokeDasharray={`${Math.max(0, L - 2)} ${C}`} strokeDashoffset={-acc} transform={`rotate(-90 ${S / 2} ${S / 2})`} />; acc += L; return el; })}
    <text x="50%" y="48%" textAnchor="middle" fontSize="28" fontWeight="900" fill="#0f172a">{ar(T)}</text><text x="50%" y="63%" textAnchor="middle" fontSize="11" fontWeight="800" fill="#94a3b8">{unit}</text></svg>;
}
export function NdHist({ pcs, avg, med }) {
  const W = 420, H = 230, pl = 6, pr = 6, pt = 26, pb = 30, B = 10, cnt = Array.from({ length: B }, (_, i) => pcs.filter(p => i === 9 ? p >= 90 : p >= i * 10 && p < i * 10 + 10).length), M = Math.max(1, ...cnt), bw = (W - pl - pr) / B;
  const x = v => W - pr - (v / 100) * (W - pl - pr); const y = v => H - pb - v / M * (H - pt - pb);
  const pts = cnt.map((c, i) => [x(i * 10 + 5), y(c)]); const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  return <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }}>
    <defs><linearGradient id="gbhg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6366f1" stopOpacity=".9" /><stop offset="1" stopColor="#6366f1" stopOpacity=".25" /></linearGradient></defs>
    <rect x={x(50)} y={pt - 6} width={x(0) - x(50)} height={H - pt - pb + 6} fill="#fef2f2" rx="8" /><text x={(x(50) + x(0)) / 2} y={pt + 8} textAnchor="middle" fontSize="12" fontWeight="800" fill="#ef4444">دون المستوى (&lt;٥٠٪)</text>
    {cnt.map((c, i) => { const X = x(i * 10 + 10) + 3, w = bw - 6; return <g key={i}><rect x={X} y={y(c)} width={w} height={Math.max(0, H - pb - y(c))} rx="7" fill={c ? "url(#gbhg)" : "#eef2f7"} />{c > 0 && <text x={X + w / 2} y={y(c) - 5} textAnchor="middle" fontSize="12" fontWeight="900" fill="#312e81">{ar(c)}</text>}<text x={X + w / 2} y={H - 10} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">{ar(i * 10)}+</text></g>; })}
    <path d={path} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round" opacity=".8" />
    {avg != null && [[avg, "المتوسط", "#0f172a"], [med, "الوسيط", "#059669"]].filter(z => z[0] != null).map(([v, l, c], i) => <g key={l}><line x1={x(v)} x2={x(v)} y1={pt - 4} y2={H - pb} stroke={c} strokeWidth="2" strokeDasharray="5 4" /><rect x={Math.min(W - 82, Math.max(2, x(v) - 40))} y={i ? 36 : 4} width="80" height="22" rx="11" fill={c} /><text x={Math.min(W - 42, Math.max(42, x(v)))} y={i ? 51 : 19} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#fff">{l} {ar(Math.round(v))}٪</text></g>)}
    <line x1={pl} x2={W - pr} y1={H - pb} y2={H - pb} stroke="#cbd5e1" /></svg>;
}
// أعمدة رأسية (مقارنة الفصول)
export function NdCols({ items, h = 160, onPick }) {
  const W = Math.max(640, items.length * 70), H = h + 56, bw = W / Math.max(1, items.length), y = v => 26 + (100 - Math.max(0, Math.min(100, v))) / 100 * h;
  return <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", maxHeight: 260, display: "block" }}>
    {[25, 50, 75, 100].map(g => <g key={g}><line x1="0" x2={W} y1={y(g)} y2={y(g)} stroke={g === 50 ? "#fca5a5" : "#eef2f7"} strokeDasharray={g === 50 ? "5 4" : ""} /><text x={W - 2} y={y(g) - 3} textAnchor="end" fontSize="9.5" fill="#94a3b8" fontWeight="700">{ar(g)}٪</text></g>)}
    {items.map((x, i) => { const cx = W - (i + .5) * bw, top = y(x.v), c = x.c || ndCol(x.v); return <g key={i} style={{ cursor: onPick ? "pointer" : "default" }} onClick={() => onPick && onPick(x)}><defs><linearGradient id={"gbc" + i} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={c} stopOpacity=".45" /></linearGradient></defs>
      <rect x={cx - bw * .3} y={top} width={bw * .6} height={Math.max(2, 26 + h - top)} rx="8" fill={`url(#gbc${i})`} stroke={x.hi ? "#c9a227" : "none"} strokeWidth={x.hi ? 3 : 0} />
      <text x={cx} y={top - 6} textAnchor="middle" fontSize="12.5" fontWeight="900" fill={c}>{ar(Math.round(x.v))}٪</text>
      <text x={cx} y={26 + h + 17} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#334155">{x.l}</text>{x.s && <text x={cx} y={26 + h + 32} textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">{x.s}</text>}</g>; })}
    <line x1="0" x2={W} y1={26 + h} y2={26 + h} stroke="#cbd5e1" /></svg>;
}
// خط الاتجاه عبر الاختبارات (يمين ← يسار = الأقدم ← الأحدث)
export function NdTrend({ labels, series, h = 210 }) {
  const n = labels.length; if (n < 2) return <div style={{ color: "#94a3b8", fontWeight: 800, fontSize: 13, padding: 10 }}>يحتاج الاتجاه إلى اختبارين على الأقل.</div>;
  const W = Math.max(760, n * 130), H = h + 50, pl = 40, pr = 44, x = i => W - pr - i * (W - pl - pr) / (n - 1), y = v => 14 + (100 - v) / 100 * h;
  return <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", maxHeight: 320, display: "block" }}>
    <rect x="0" y={y(50)} width={W} height={y(0) - y(50)} fill="#fef2f2" opacity=".55" />
    {[0, 25, 50, 75, 100].map(g => <g key={g}><line x1={pl - 10} x2={W - pr + 10} y1={y(g)} y2={y(g)} stroke="#eef2f7" /><text x={W - 4} y={y(g) + 3} textAnchor="end" fontSize="10.5" fill="#94a3b8" fontWeight="700">{ar(g)}٪</text></g>)}
    {labels.map((l, i) => <text key={i} x={x(i)} y={H - 14} textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">{l}</text>)}
    {series.map((s, k) => { const pts = s.v.map((v, i) => v == null ? null : [x(i), y(v)]); let d = ""; pts.forEach((p, i) => { if (!p) return; d += (d && pts[i - 1] ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); });
      return <g key={k}><path d={d} fill="none" stroke={s.c} strokeWidth={s.bold ? 4 : 2.4} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.bold ? "" : ""} opacity={s.bold ? 1 : .9} />{pts.map((p, i) => p && <g key={i}><circle cx={p[0]} cy={p[1]} r={s.bold ? 5.5 : 4} fill="#fff" stroke={s.c} strokeWidth="2.5" />{(s.bold || series.length <= 3) && <text x={p[0]} y={p[1] - 13} textAnchor="middle" fontSize="11" fontWeight="900" fill={s.c}>{ar(Math.round(s.v[i]))}</text>}</g>)}</g>; })}
  </svg>;
}
const Legend = ({ items }) => <div className="nd-key" style={{ marginTop: 6 }}>{items.map(x => <span key={x.l}><i style={{ background: x.c }} />{x.l}</span>)}</div>;
// مقارنة طالب بطالب بين رصدين: التحسن والتدني
export function improve(A, B) { const pa = pctMap(A), pb = pctMap(B); const L = Object.keys(pb).filter(k => pa[k] != null).map(k => ({ sid: k, name: obj(B.names)[k] || obj(A.names)[k] || "—", a: pa[k], b: pb[k], d: pb[k] - pa[k] }));
  const up = L.filter(x => x.d >= TH), dn = L.filter(x => x.d <= -TH), st = L.filter(x => Math.abs(x.d) < TH);
  return { L, up, dn, st, avgD: mean(L.map(x => x.d)), rise: L.filter(x => x.a < 50 && x.b >= 50).length, fall: L.filter(x => x.a >= 50 && x.b < 50).length }; }
function ImpCard({ I, title, sub }) {
  if (!I.L.length) return null; const n = I.L.length; const p = v => Math.round(v / n * 100);
  const sorted = [...I.L].sort((a, b) => b.d - a.d); const mx = Math.max(10, ...I.L.map(x => Math.abs(x.d)));
  return <div className="nd-c"><div className="nd-h"><b>📈 معدل التحسّن والتدنّي — {title}</b><small>{sub}</small></div>
    <div className="nd-mini"><div style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}><b style={{ color: "#15803d" }}>{ar(p(I.up.length))}٪</b><small>تحسّن ({ar(I.up.length)} طالباً)</small></div><div style={{ background: "#fef2f2", borderColor: "#fecaca" }}><b style={{ color: "#dc2626" }}>{ar(p(I.dn.length))}٪</b><small>تدنّى ({ar(I.dn.length)} طالباً)</small></div><div style={{ background: "#f8fafc" }}><b style={{ color: "#475569" }}>{ar(p(I.st.length))}٪</b><small>ثابت (±٥) ({ar(I.st.length)})</small></div><div style={{ background: I.avgD >= 0 ? "#eff6ff" : "#fff7ed", borderColor: I.avgD >= 0 ? "#bfdbfe" : "#fed7aa" }}><b style={{ color: I.avgD >= 0 ? "#1d4ed8" : "#c2410c" }}>{sg(I.avgD)}</b><small>متوسط التغير (نقطة)</small></div></div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "10px 0 4px", fontSize: 12.5, fontWeight: 800 }}>{I.rise > 0 && <span style={{ background: "#dcfce7", color: "#166534", borderRadius: 99, padding: "3px 10px" }}>⬆️ {ar(I.rise)} انتقلوا من دون المستوى إلى النجاح</span>}{I.fall > 0 && <span style={{ background: "#fee2e2", color: "#991b1b", borderRadius: 99, padding: "3px 10px" }}>⬇️ {ar(I.fall)} هبطوا دون المستوى</span>}</div>
    <div style={{ display: "flex", height: 16, borderRadius: 99, overflow: "hidden", margin: "8px 0 12px" }}><i style={{ width: `${p(I.up.length)}%`, background: "#16a34a" }} /><i style={{ width: `${p(I.st.length)}%`, background: "#cbd5e1" }} /><i style={{ width: `${p(I.dn.length)}%`, background: "#dc2626" }} /></div>
    <div className="nd-g2">{[[sorted.filter(x => x.d >= TH).slice(0, 6), "🚀 الأكثر تحسّناً", "#15803d"], [[...sorted].reverse().filter(x => x.d <= -TH).slice(0, 6), "📉 الأكثر تدنّياً", "#dc2626"]].map(([L, t, c]) => <div key={t}><b style={{ color: c, fontSize: 13.5 }}>{t}</b>
      {!L.length ? <div style={{ color: "#94a3b8", fontWeight: 800, fontSize: 12.5, marginTop: 6 }}>لا يوجد</div> : <div className="nd-chg" style={{ marginTop: 8 }}>{L.map(x => <div key={x.sid}><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={x.name}>{x.name}</span><div className="nd-dv"><u /><i style={x.d >= 0 ? { left: "50%", width: `${Math.abs(x.d) / mx * 50}%`, background: "#16a34a" } : { right: "50%", width: `${Math.abs(x.d) / mx * 50}%`, background: "#dc2626" }} /></div><b style={{ color: c, textAlign: "center" }} title={`${r0(x.a)}٪ ← ${r0(x.b)}٪`}>{sg(x.d)}</b></div>)}</div>}</div>)}</div></div>;
}
// ── لوحة رصد واحد
export function GbRecDash({ r, prev, oth, cn, onPick }) {
  const P = pctMap(r); const pcs = Object.values(P); const n = pcs.length; const abs = Object.values(obj(r.marks)).filter(v => v === "غ").length;
  const avg = mean(pcs), med = median(pcs), sd = sdev(pcs); const pass = n ? pcs.filter(p => p >= 50).length / n * 100 : 0, ex = n ? pcs.filter(p => p >= 90).length / n * 100 : 0, weakN = pcs.filter(p => p < 50).length;
  const lv = LV.map(([l, mn, c], i) => ({ l, c, v: pcs.filter(p => p >= mn && (i === 0 || p < LV[i - 1][1])).length }));
  const rows = Object.entries(P).map(([k, v]) => ({ k, v, name: obj(r.names)[k] || "—" })).sort((a, b) => b.v - a.v);
  const best = rows.slice(0, 5), weak = rows.filter(x => !best.includes(x)).slice(-5).reverse();
  const cls = (oth || []).map(o => { const v = Object.values(pctMap(o)); return { ck: o.ck, v: mean(v), n: v.length, r: o }; }).filter(x => x.v != null).sort((a, b) => b.v - a.v);
  const rank = cls.findIndex(x => x.ck === r.ck) + 1; const I = prev ? improve(prev, r) : null;
  if (!n) return null;
  return <div className="nd"><style>{GB_ND_CSS}</style>
    <div className="nd-hero"><NdRing v={avg} label="متوسط الأداء" sub={gradeOf(avg)} />
      <div style={{ minWidth: 0, position: "relative", zIndex: 1 }}><h2>{r.subj} — {cn(r.ck)} • {r.type}{r.title ? ` — ${r.title}` : ""}</h2><div className="nd-ch"><span>👥 رُصد <b>{ar(n)}</b>{abs ? ` • غائب ${ar(abs)}` : ""}</span><span>📍 الوسيط <b>{r0(med)}٪</b></span><span>↔️ التشتت <b>±{ar(sd.toFixed(1))}</b> {sd < 10 ? "متقارب" : sd < 18 ? "معتدل" : "كبير"}</span>{rank > 0 && cls.length > 1 && <span>🏫 ترتيب الفصل <b>{ar(rank)}</b> من {ar(cls.length)}</span>}{I && I.L.length > 0 && <span>📈 التغير عن «{prev.type}» <b>{sg(I.avgD)}</b> نقطة</span>}</div>
        <div className="nd-kp"><div><b style={{ color: "#86efac" }}>{r0(pass)}٪</b><small>نسبة النجاح</small></div><div><b style={{ color: "#fde68a" }}>{r0(ex)}٪</b><small>نسبة التميز (٩٠+)</small></div><div><b style={{ color: "#7dd3fc" }}>{r0(rows[0] && rows[0].v)}٪</b><small>أعلى نسبة</small></div><div><b style={{ color: "#fca5a5" }}>{ar(weakN)}</b><small>دون المستوى</small></div></div></div></div>
    <div className="nd-g2">
      <div className="nd-c"><div className="nd-h"><b>🏅 توزيع المستويات</b></div><div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}><NdDonut items={lv} total={n} /><div className="nd-lg" style={{ flex: "1 1 150px" }}>{lv.map(x => <div key={x.l}><span style={{ background: x.c }} /><b>{x.l}</b><b style={{ color: x.c }}>{ar(x.v)}</b><em>{ar(Math.round(x.v / n * 100))}٪</em></div>)}</div></div></div>
      <div className="nd-c"><div className="nd-h"><b>📈 توزيع الدرجات</b><small>عدد الطلاب في كل فئة</small></div><NdHist pcs={pcs} avg={avg} med={med} /></div></div>
    {cls.length > 1 && <div className="nd-c"><div className="nd-h"><b>🏫 مقارنة الفصول في «{r.type}»</b><small>الإطار الذهبي = هذا الفصل • الخط الأحمر = ٥٠٪</small></div><NdCols items={cls.map(x => ({ l: cn(x.ck), s: `${ar(x.n)} طالباً`, v: x.v, hi: x.ck === r.ck, r: x.r }))} onPick={onPick ? x => onPick(x.r) : null} /></div>}
    {I && <ImpCard I={I} title={`مقارنة بـ«${prev.type}${prev.title ? " — " + prev.title : ""}»`} sub={`${ar(I.L.length)} طالباً لهم الدرجتان • التغير ±٥ نقاط يُعد ثباتاً`} />}
    <div className="nd-g2">{[[best, "🌟 الأعلى أداءً", "#15803d", "#f0fdf4"], [weak, "🤝 يحتاجون دعماً", "#dc2626", "#fef2f2"]].map(([L, t, c, b]) => <div key={t} className="nd-c"><div className="nd-h"><b style={{ color: c }}>{t}</b></div><div className="nd-pp">{L.map((x, i) => <div key={x.k} className="nd-p" style={{ background: b }}><div className="n" style={{ background: c, color: "#fff" }}>{ar(i + 1)}</div><b>{x.name}</b><b style={{ color: c }}>{r0(x.v)}٪</b></div>)}</div></div>)}</div>
  </div>;
}
// ── لوحة التحليل العام: المواد • الفصول • الاتجاه • التحسن والتدني بين اختبارين
export function GbOverview({ all, cn, admin, onOpen, onPrint }) {
  const subjL = [...new Set(all.map(r => r.subj))]; const [q, setQ] = useState({ s: "", g: "", a: "", b: "" }); const [tAll, setTAll] = useState(false); const boxRef = useRef(null);
  const subj = q.s || subjL[0] || ""; const base = all.filter(r => nrm(r.subj) === nrm(subj) && (!q.g || String(r.ck)[0] === q.g));
  // كل اختبار = نوع + عنوان، مرتب بالتاريخ
  const key = r => r.type + (r.title ? " — " + r.title : ""); const tests = [...new Set(base.sort((a, b) => (a.date || "").localeCompare(b.date || "")).map(key))];
  const latestOf = (ck, t) => base.filter(r => r.ck === ck && key(r) === t).sort((a, b) => (b.date || "").localeCompare(a.date || ""))[0];
  const cks = [...new Set(base.map(r => r.ck))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const tB = q.b && tests.includes(q.b) ? q.b : tests[tests.length - 1] || "", tA = q.a && tests.includes(q.a) ? q.a : tests[tests.length - 2] || "";
  const recsB = cks.map(ck => latestOf(ck, tB)).filter(Boolean); const allB = recsB.flatMap(r => Object.values(pctMap(r)));
  const avgB = mean(allB), passB = allB.length ? allB.filter(p => p >= 50).length / allB.length * 100 : 0;
  const clsB = recsB.map(r => ({ ck: r.ck, v: mean(Object.values(pctMap(r))), n: Object.keys(pctMap(r)).length, r })).filter(x => x.v != null).sort((a, b) => b.v - a.v);
  const series = cks.map((ck, i) => ({ c: PAL[i % PAL.length], l: cn(ck), v: tests.map(t => { const r = latestOf(ck, t); return r ? mean(Object.values(pctMap(r))) : null; }) }));
  const overall = { c: "#0b2545", l: "متوسط الصف", bold: true, v: tests.map(t => { const v = cks.map(ck => latestOf(ck, t)).filter(Boolean).flatMap(r => Object.values(pctMap(r))); return mean(v); }) };
  // التحسن بين اختبارين لكل فصل
  const pairs = tA && tB && tA !== tB ? cks.map(ck => { const A = latestOf(ck, tA), B = latestOf(ck, tB); return A && B ? { ck, I: improve(A, B) } : null; }).filter(Boolean) : [];
  const Iall = pairs.length ? (() => { const L = pairs.flatMap(p => p.I.L); return { L, up: L.filter(x => x.d >= TH), dn: L.filter(x => x.d <= -TH), st: L.filter(x => Math.abs(x.d) < TH), avgD: mean(L.map(x => x.d)), rise: pairs.reduce((a, p) => a + p.I.rise, 0), fall: pairs.reduce((a, p) => a + p.I.fall, 0) }; })() : null;
  const subjAll = subjL.map(s => { const L = all.filter(r => r.subj === s); const last = {}; L.forEach(r => { if (!last[r.ck] || (r.date || "") > (last[r.ck].date || "")) last[r.ck] = r; }); const v = Object.values(last).flatMap(r => Object.values(pctMap(r))); return { s, v: mean(v), n: v.length, k: L.length }; }).filter(x => x.v != null).sort((a, b) => b.v - a.v);
  // توزيع الدرجات والمستويات لآخر اختبار
  const medB = median(allB), lvB = LV.map(([l, mn, c], i) => ({ l, c, v: allB.filter(p => p >= mn && (i === 0 || p < LV[i - 1][1])).length }));
  // أداء المعلمين في كل فصل: آخر اختبار + التغير من أول اختبار (للطلاب أنفسهم)
  const tSrc = all.filter(r => (tAll ? true : nrm(r.subj) === nrm(subj)) && (!q.g || String(r.ck)[0] === q.g) && r.teacher);
  const tG = {}; tSrc.forEach(r => { const k = r.subj + "|" + nrm(r.teacher) + "|" + r.ck; (tG[k] = tG[k] || []).push(r); });
  const tRows = Object.values(tG).map(L => { L = [...L].sort((a, b) => (a.date || "").localeCompare(b.date || "") || (a.at || 0) - (b.at || 0)); const f = L[0], l = L[L.length - 1]; const pl = Object.values(pctMap(l)); if (!pl.length) return null;
    const a = mean(pl), pass = pl.filter(p => p >= 50).length / pl.length * 100; const d = L.length > 1 ? improve(f, l).avgD : null; const idx = a + (d == null ? 0 : Math.max(-10, Math.min(10, d / 2)));
    return { t: l.teacher, s: l.subj, ck: l.ck, n: L.length, a, pass, d, idx, lv: tLevel(idx), f: f.type + (f.title ? " — " + f.title : ""), l: l.type + (l.title ? " — " + l.title : "") }; }).filter(Boolean).sort((x, y) => y.idx - x.idx);
  const tSum = Object.values(tRows.reduce((o, r) => { const k = nrm(r.t); (o[k] = o[k] || { t: r.t, s: new Set(), L: [] }).L.push(r); o[k].s.add(r.s); return o; }, {})).map(x => { const idx = mean(x.L.map(r => r.idx)); return { t: x.t, s: [...x.s].join("، "), c: x.L.length, idx, lv: tLevel(idx), d: mean(x.L.map(r => r.d).filter(v => v != null)) }; }).sort((a, b) => b.idx - a.idx);
  const doPrint = () => { if (!onPrint || !boxRef.current) return; const c = boxRef.current.cloneNode(true); c.querySelectorAll("[data-np]").forEach(e => e.remove()); onPrint(`تقرير تحليل نتائج ${subj}${q.g ? ` — الصف ${["", "الأول", "الثاني", "الثالث"][+q.g]} المتوسط` : ""}`, c.innerHTML); };
  if (!subjL.length) return null;
  return <div className="nd" ref={boxRef}><style>{GB_ND_CSS}</style>
    <div className="nd-c" data-np="1"><div className="nd-fl"><b style={{ color: "#0b2545" }}>🔎 التحليل:</b>
      <select value={subj} onChange={e => setQ({ ...q, s: e.target.value, a: "", b: "" })}>{subjL.map(s => <option key={s}>{s}</option>)}</select>
      <select value={q.g} onChange={e => setQ({ ...q, g: e.target.value })}><option value="">جميع الصفوف</option><option value="1">الأول المتوسط</option><option value="2">الثاني المتوسط</option><option value="3">الثالث المتوسط</option></select>
      {tests.length > 1 && <><span style={{ fontWeight: 800, fontSize: 13, color: "#64748b" }}>مقارنة</span><select value={tA} onChange={e => setQ({ ...q, a: e.target.value })}>{tests.map(t => <option key={t}>{t}</option>)}</select><span style={{ fontWeight: 900 }}>←</span><select value={tB} onChange={e => setQ({ ...q, b: e.target.value })}>{tests.map(t => <option key={t}>{t}</option>)}</select></>}{onPrint && <button onClick={doPrint} style={{ marginInlineStart: "auto", background: "linear-gradient(135deg,#0b2545,#1e3a8a)", color: "#fde68a", border: 0, borderRadius: 12, padding: "9px 16px", fontWeight: 900, fontFamily: "inherit", cursor: "pointer" }}>🖨️ طباعة التقرير للسجل</button>}</div></div>
    {allB.length > 0 && <div className="nd-hero"><NdRing v={avgB} label="متوسط الأداء" sub={gradeOf(avgB)} />
      <div style={{ minWidth: 0, position: "relative", zIndex: 1 }}><h2>{subj} — {tB}{q.g ? ` • الصف ${["", "الأول", "الثاني", "الثالث"][+q.g]}` : ""}</h2><div className="nd-ch"><span>👥 <b>{ar(allB.length)}</b> طالباً</span><span>🏫 <b>{ar(clsB.length)}</b> فصول</span><span>📍 الوسيط <b>{r0(median(allB))}٪</b></span>{Iall && <span>📈 التغير عن «{tA}» <b>{sg(Iall.avgD)}</b> نقطة</span>}</div>
        <div className="nd-kp"><div><b style={{ color: "#86efac" }}>{r0(passB)}٪</b><small>نسبة النجاح</small></div><div><b style={{ color: "#fde68a" }}>{r0(allB.length ? allB.filter(p => p >= 90).length / allB.length * 100 : 0)}٪</b><small>نسبة التميز</small></div><div><b style={{ color: "#7dd3fc" }}>{Iall ? `${r0(Iall.up.length / Math.max(1, Iall.L.length) * 100)}٪` : "—"}</b><small>معدل التحسّن</small></div><div><b style={{ color: "#fca5a5" }}>{Iall ? `${r0(Iall.dn.length / Math.max(1, Iall.L.length) * 100)}٪` : "—"}</b><small>معدل التدنّي</small></div></div></div></div>}
    {allB.length > 0 && <div className="nd-g2"><div className="nd-c"><div className="nd-h"><b>🏅 توزيع المستويات</b><small>{tB}</small></div><div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}><NdDonut items={lvB} total={allB.length} /><div className="nd-lg" style={{ flex: 1, minWidth: 170 }}>{lvB.map(x => <div key={x.l}><span style={{ background: x.c }} /><b>{x.l}</b><b>{ar(x.v)}</b><em>{r0(x.v / allB.length * 100)}٪</em></div>)}</div></div></div>
      <div className="nd-c"><div className="nd-h"><b>📈 توزيع الدرجات</b><small>عدد الطلاب في كل فئة</small></div><NdHist pcs={allB} avg={avgB} med={medB} /></div></div>}
    {admin && subjAll.length > 1 && <div className="nd-c"><div className="nd-h"><b>📚 الأداء في كل مادة</b><small>آخر رصد لكل فصل • الخط = ٥٠٪</small></div><div className="nd-sb">{subjAll.map(x => { const [ic, bg, c] = SUBJ_IC(x.s); return <div key={x.s} className="nd-s" style={{ cursor: "pointer" }} onClick={() => setQ({ s: x.s, g: q.g, a: "", b: "" })}><div className="ic" style={{ background: bg }}>{ic}</div><div style={{ minWidth: 0 }}><div className="nm"><span>{x.s}</span><em>{gradeOf(x.v)} • {ar(x.n)} طالباً • {ar(x.k)} رصد</em></div><div className="nd-trk"><i style={{ width: `${x.v}%`, background: `linear-gradient(270deg,${c},${c}99)` }} /><u style={{ right: "50%" }} /></div></div><div className="v" style={{ color: ndCol(x.v) }}>{r0(x.v)}٪</div></div>; })}</div></div>}
    {clsB.length > 0 && <div className="nd-c"><div className="nd-h"><b>🏫 ترتيب الفصول — {tB}</b><small>اضغط العمود لفتح تحليل الفصل</small></div><NdCols items={clsB.map(x => ({ l: cn(x.ck), s: `${ar(x.n)} طالباً`, v: x.v, r: x.r }))} onPick={onOpen ? x => onOpen(x.r) : null} /></div>}
    {tests.length > 1 && <div className="nd-c"><div className="nd-h"><b>📉📈 اتجاه الأداء عبر الاختبارات</b><small>من الأقدم (يمين) إلى الأحدث (يسار) • الخط الكحلي = متوسط الصف</small></div><NdTrend labels={tests} series={[...series, overall]} /><Legend items={[...series, overall]} /></div>}
    {pairs.length > 0 && <div className="nd-c"><div className="nd-h"><b>🏫 التحسّن والتدنّي في كل فصل</b><small>{tA} ← {tB}</small></div>
      <div className="nd-chg">{[...pairs].sort((a, b) => (b.I.avgD || 0) - (a.I.avgD || 0)).map(p => { const mx = Math.max(10, ...pairs.map(z => Math.abs(z.I.avgD || 0))); const d = p.I.avgD || 0; const n = p.I.L.length || 1; return <div key={p.ck} style={{ gridTemplateColumns: "70px minmax(0,2fr) 52px minmax(0,1.2fr)" }}><span>{cn(p.ck)}</span><div className="nd-dv"><u /><i style={d >= 0 ? { left: "50%", width: `${Math.abs(d) / mx * 50}%`, background: "#16a34a" } : { right: "50%", width: `${Math.abs(d) / mx * 50}%`, background: "#dc2626" }} /></div><b style={{ textAlign: "center", color: d >= 0 ? "#15803d" : "#dc2626" }}>{sg(d)}</b><span style={{ fontSize: 11.5, color: "#64748b" }}>⬆️ {ar(Math.round(p.I.up.length / n * 100))}٪ • ⬇️ {ar(Math.round(p.I.dn.length / n * 100))}٪</span></div>; })}</div></div>}
    {Iall && <ImpCard I={Iall} title={`${tA} ← ${tB}`} sub={`${ar(Iall.L.length)} طالباً لهم الدرجتان في ${ar(pairs.length)} فصول`} />}
    {tRows.length > 0 && <div className="nd-c"><div className="nd-h"><b>👩‍🏫 أداء المعلمين في كل فصل</b><small data-np="1"><label style={{ cursor: "pointer" }}><input type="checkbox" checked={tAll} onChange={e => setTAll(e.target.checked)} /> جميع المواد</label></small></div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>{tSum.map(x => <div key={x.t} style={{ border: `1.5px solid ${x.lv.c}44`, background: x.lv.bg + "88", borderRadius: 14, padding: "8px 12px", minWidth: 170, flex: "1 1 170px" }}>
        <div style={{ fontWeight: 900, color: "#0f172a", fontSize: 14 }}>{x.t}</div><div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700 }}>{x.s} • {ar(x.c)} فصول</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}><TChip lv={x.lv} /><b style={{ color: x.lv.c, fontSize: 18 }}>{r0(x.idx)}</b></div></div>)}</div>
      <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}><thead><tr style={{ background: "#0b2545", color: "#fde68a" }}>{["المعلم", "المادة", "الفصل", "الاختبارات", "من ← إلى", "متوسط آخر اختبار", "نسبة النجاح", "التغير", "مؤشر الأداء", "المستوى"].map(h => <th key={h} style={{ padding: "8px 6px", fontWeight: 900, whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead>
        <tbody>{tRows.map((r, i) => <tr key={i} style={{ background: i % 2 ? "#f8fafc" : "#fff", borderBottom: "1px solid #eef2f7" }}><td style={{ padding: "7px 6px", fontWeight: 900 }}>{r.t}</td><td style={{ textAlign: "center" }}>{r.s}</td><td style={{ textAlign: "center", fontWeight: 800 }}>{cn(r.ck)}</td><td style={{ textAlign: "center" }}>{ar(r.n)}</td>
          <td style={{ fontSize: 11.5, color: "#64748b", textAlign: "center" }}>{r.n > 1 ? `${r.f} ← ${r.l}` : r.l}</td><td style={{ textAlign: "center", fontWeight: 900 }}>{r0(r.a)}٪</td><td style={{ textAlign: "center" }}>{r0(r.pass)}٪</td>
          <td style={{ textAlign: "center", fontWeight: 900, color: r.d == null ? "#94a3b8" : r.d >= TH ? "#15803d" : r.d <= -TH ? "#b91c1c" : "#64748b" }}>{r.d == null ? "—" : `${r.d >= TH ? "▲" : r.d <= -TH ? "▼" : "●"} ${sg(r.d)}`}</td>
          <td style={{ textAlign: "center", fontWeight: 900, color: r.lv.c }}>{r0(r.idx)}</td><td style={{ textAlign: "center" }}><TChip lv={r.lv} /></td></tr>)}</tbody></table></div>
      <div className="nd-key" style={{ marginTop: 10 }}>{TLV.map(t => <span key={t[0]}><i style={{ background: t[2] }} />{t[0]} {t[1] ? `(${ar(t[1])} فأكثر)` : `(أقل من ${ar(50)})`}</span>)}</div>
      <p style={{ fontSize: 11.5, color: "#64748b", margin: "8px 0 0", lineHeight: 1.8 }}>مؤشر الأداء = متوسط درجات الطلاب في آخر اختبار + نصف مقدار تغيّرهم منذ أول اختبار رُصد للفصل (للطلاب أنفسهم، وبحد أقصى ±١٠ نقاط)؛ فيجمع بين مستوى التحصيل ومقدار التحسن. وهو مؤشر استرشادي لنتائج الطلاب، لا يحل محل تقويم الأداء الوظيفي.</p></div>}
  </div>;
}
