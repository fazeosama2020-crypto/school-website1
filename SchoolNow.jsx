import React, { useEffect, useMemo, useState } from "react";

// ═══ 🏫 شاشة المدرسة الآن — رأس لوحة القيادة (التصميم المعتمد) ═══
// اسم المدرسة • شعار الوزارة • التاريخ الهجري والميلادي • ساعة حائط حيّة • الحصة الحالية (كم مضى وكم بقي)
// جدول اليوم بأوقات الجرس (قابلة للتعديل) • الطابور: اضغطه لإحصاء حضور المعلمين لحظياً • الرؤية والرسالة
export const SN_NODE = "school-bells";
export const SN_DEF = [
  { n: "الطابور", a: "07:15", b: "07:30", k: "asm" },
  { n: "الأولى", a: "07:30", b: "08:15" }, { n: "الثانية", a: "08:15", b: "09:00" }, { n: "الثالثة", a: "09:00", b: "09:45" },
  { n: "الفسحة", a: "09:45", b: "10:10", k: "brk" },
  { n: "الرابعة", a: "10:10", b: "10:55" }, { n: "الخامسة", a: "10:55", b: "11:40" }, { n: "السادسة", a: "11:40", b: "12:25" }, { n: "السابعة", a: "12:25", b: "13:10" },
];
const VISION = "تحقيق تعليم شامل للجميع يعزز القيم ويضعنا في صدارة المنافسة العالمية، ويُمكّن الأفراد والمجتمعات من اكتساب مهارات ذات جودة عالية.";
const MISSION = "تقديم تعليم ذي جودة عالية بكوادر مؤهلة، معزز للقيم، متاح للجميع، ضمن بيئة آمنة ومحفزة لإعداد أفراد فاعلين في المجتمع ومساهمين في صناعة وطن رائد عالمياً.";
const P = {
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h2M12 14h2M8 17h2", clk: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3 2", grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  flag: "M5 21V4M5 4h11l-2 4 2 4H5", cup: "M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 11h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3", book: "M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2", eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6", gear: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4",
};
const Ic = ({ d, s = 22, w = 1.8 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const mn = x => { const [a, b] = String(x || "0:0").split(":").map(Number); return a * 60 + (b || 0); };
const h12 = x => { const [a, b] = String(x || "0:0").split(":").map(Number); return `${a > 12 ? a - 12 : a || 12}:${String(b || 0).padStart(2, "0")}`; };
const ap = x => (mn(x) < 720 ? "ص" : "م");
const kOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fmt = (d, o) => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-latn", o).format(d); } catch { return ""; } };
const gfmt = (d, o) => { try { return new Intl.DateTimeFormat("ar-EG-u-ca-gregory-nu-latn", o).format(d); } catch { return ""; } };

const SN_CSS = `.sn{position:relative;overflow:hidden;border-radius:30px;background:linear-gradient(180deg,#F6FCFD 0%,#EAF6F9 55%,#E2F1F4 100%);color:#0B3B5C;font-family:'Tajawal','Cairo',Tahoma,sans-serif;padding:22px 26px 96px;box-shadow:0 30px 60px -40px rgba(11,77,92,.6);margin-bottom:16px}
.sn *{box-sizing:border-box}.sn-dec{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.sn-bld{position:absolute;top:0;left:0;width:clamp(170px,21%,330px);aspect-ratio:452/236;object-fit:cover;-webkit-mask-image:radial-gradient(120% 115% at 0% 0%,#000 60%,transparent 100%);mask-image:radial-gradient(120% 115% at 0% 0%,#000 60%,transparent 100%)}
.sn-top{position:relative;display:flex;align-items:center;gap:18px;padding-inline-end:clamp(0px,20%,300px)}.sn-moe{width:clamp(120px,13%,200px);height:auto;flex:none}
.sn-tt{flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;min-width:0}
.sn-tt h1{margin:0;font-weight:800;font-size:clamp(28px,4.6vw,76px);line-height:1.12;color:#0B3B5C;text-shadow:0 2px 0 #fff,0 10px 26px rgba(11,59,92,.18)}
.sn-tt .sub{display:flex;align-items:center;gap:16px;width:100%;max-width:620px;font-weight:700;font-size:clamp(14px,1.5vw,23px)}.sn-tt .sub i{flex:1;height:2px;background:linear-gradient(90deg,transparent,#0B3B5C)}.sn-tt .sub i:last-child{background:linear-gradient(270deg,transparent,#0B3B5C)}
.sn-mid{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) auto minmax(0,1fr);gap:22px;align-items:center;margin-top:22px}
.sn-dates{display:flex;flex-direction:column;gap:12px;align-items:flex-start}.sn-row{display:flex;gap:10px;flex-wrap:wrap}
.sn-pill{display:flex;align-items:center;gap:9px;border-radius:20px;padding:11px 20px;font-weight:800;font-size:clamp(16px,1.6vw,26px)}
.sn-pill.d{background:linear-gradient(135deg,#1e3a8a,#3730a3);color:#fff;box-shadow:0 12px 24px -16px rgba(11,77,92,.8)}.sn-pill.h{background:#FDF5DC;border:1px solid #F0DFA6}.sn-pill.g{background:#fff;font-size:clamp(14px,1.3vw,22px);padding:8px 18px;box-shadow:0 10px 24px -18px rgba(11,77,92,.6)}
.sn-strip{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;width:100%}
.sn-pc{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-radius:20px;text-align:center;padding:12px 4px;background:#fff;border:1px solid #DDE8EE;color:#0B3B5C;box-shadow:0 10px 22px -20px rgba(11,77,92,.7);font-family:inherit}
.sn-pc b{font-size:clamp(14px,1.35vw,21px);font-weight:800}.sn-pc span{font-size:clamp(12px,1.1vw,17px);font-weight:700}.sn-pc small{font-size:13px;font-weight:700;opacity:.85}
.sn-pc.done{color:#3F5B6E}.sn-pc.cur{background:linear-gradient(160deg,#1e3a8a,#4f46e5);color:#fff;border-color:transparent;box-shadow:0 0 0 3px #a5b4fc,0 16px 30px -16px rgba(11,77,92,.9);transform:translateY(-3px)}
.sn-pc.asm{border:2px solid #D9A82E;cursor:pointer;position:relative}.sn-pc.asm.cur{border-color:#F2D77E}.sn-pc.brk{background:#FFFBEF}
.sn-badge{position:absolute;bottom:7px;left:7px;display:flex;align-items:center;gap:3px;background:linear-gradient(135deg,#D9A82E,#F2D77E);color:#0B3B5C;border-radius:99px;padding:1px 8px;font-size:12px;font-weight:800}
.sn-clock{display:flex;flex-direction:column;align-items:center;gap:12px}.sn-clock>svg{width:clamp(190px,19vw,320px);height:auto}
.sn-dig{background:#fff;border-radius:99px;padding:8px 26px;box-shadow:0 14px 30px -20px rgba(11,77,92,.6);display:flex;align-items:center;gap:10px;font-size:clamp(20px,2vw,30px);font-weight:800}
.sn-cur{border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 26px 50px -30px rgba(11,77,92,.55)}
.sn-cur .t{background:linear-gradient(135deg,#1e3a8a 0%,#3730a3 55%,#4f46e5 100%);padding:18px 22px 22px;color:#fff;display:flex;flex-direction:column;gap:14px}
.sn-cur .l{display:flex;align-items:center;gap:8px;font-size:clamp(15px,1.4vw,22px);font-weight:700}.sn-cur .n{font-size:clamp(22px,2.5vw,42px);font-weight:800;line-height:1.15;white-space:nowrap}
.sn-cur .bar{height:13px;border-radius:99px;background:rgba(255,255,255,.22);overflow:hidden}.sn-cur .bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#a5b4fc,#E9C45A,#F2D77E);transition:width 1s linear}
.sn-cur .st{flex:none;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:18px;padding:10px 16px;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:14px}.sn-cur .st b{font-size:clamp(18px,1.7vw,26px)}
.sn-cur .f{display:grid;grid-template-columns:1fr 1fr;padding:14px 8px;font-size:clamp(15px,1.45vw,23px);font-weight:800}.sn-cur .f>div{display:flex;align-items:center;justify-content:center;gap:8px}.sn-cur .f>div:first-child{border-inline-end:1px solid #E2E8EE}
.sn-sch{position:relative;margin-top:44px;background:rgba(255,255,255,.93);border-radius:28px;padding:20px 16px 16px;box-shadow:0 22px 44px -30px rgba(11,77,92,.55)}
.sn-tab{position:absolute;top:-26px;right:0;background:linear-gradient(135deg,#1e3a8a,#3730a3);color:#fff;border-radius:20px 20px 0 24px;padding:8px 20px;font-size:clamp(16px,1.6vw,24px);font-weight:800;display:flex;align-items:center;gap:8px}
.sn-sg{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(104px,1fr);gap:9px;overflow-x:auto;padding:6px 2px 2px}.sn-sg .sn-pc{padding:12px 4px;min-height:118px}
.sn-gear{position:absolute;top:10px;left:14px;width:40px;height:40px;border-radius:12px;border:1px solid #CFE3EA;background:rgba(255,255,255,.85);color:#1e3a8a;display:grid;place-items:center;cursor:pointer}
.sn-ft{position:absolute;bottom:0;left:0;right:0;height:86px;display:flex;align-items:center;justify-content:center}.sn-ft img{position:absolute;left:0;bottom:0;height:86px;width:auto;-webkit-mask-image:linear-gradient(90deg,#000 78%,transparent);mask-image:linear-gradient(90deg,#000 78%,transparent)}
.sn-ft b{position:relative;color:#fff;font-family:'Aref Ruqaa','Tajawal',serif;font-size:clamp(22px,2.4vw,38px);font-weight:700}
.sn-vm{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px}.sn-vm>div{background:#fff;border:1px solid #DDE8EE;border-radius:22px;padding:16px 20px;display:flex;gap:14px;align-items:flex-start;font-family:'Tajawal','Cairo',sans-serif}
.sn-vm span.i{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;flex:none}.sn-vm h3{margin:0 0 4px;font-size:19px;font-weight:800;color:#0B3B5C}.sn-vm p{margin:0;font-size:15px;line-height:1.95;color:#334155;font-weight:500}
.sn-ov{position:fixed;inset:0;z-index:980;background:rgba(6,40,52,.55);display:flex;align-items:center;justify-content:center;padding:14px}
.sn-md{width:min(900px,100%);max-height:92vh;overflow:auto;background:#fff;border-radius:28px;font-family:'Tajawal','Cairo',sans-serif;color:#0B3B5C;box-shadow:0 40px 80px -30px rgba(0,0,0,.6)}
.sn-md .h{background:linear-gradient(135deg,#1e3a8a,#3730a3 55%,#4f46e5);color:#fff;padding:18px 24px;display:flex;align-items:center;gap:12px;border-bottom:4px solid #D9A82E}
.sn-md .x{width:46px;height:46px;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;font-size:24px;cursor:pointer;font-family:inherit}
.sn-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;flex:1}.sn-k>div{border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:2px;border:1px solid}.sn-k b{font-size:30px;font-weight:800;line-height:1}.sn-k span{font-size:15px;font-weight:700}
.sn-b{height:46px;border-radius:14px;border:1px solid #DDE8EE;background:#fff;color:#0B3B5C;font-family:inherit;font-size:16px;font-weight:800;padding:0 18px;cursor:pointer}.sn-b.p{border:0;background:linear-gradient(135deg,#1e3a8a,#4f46e5);color:#fff}
.sn-in{font-family:inherit;font-size:15px;font-weight:700;border:1.5px solid #CFE3EA;border-radius:10px;padding:7px 9px;width:100%}
@media (max-width:1100px){.sn-mid{grid-template-columns:1fr 1fr}.sn-clock{grid-column:1/-1;order:-1}.sn-top{padding-inline-end:0}.sn-bld{opacity:.35}}
@media (max-width:700px){.sn{padding:16px 14px 90px}.sn-top{padding-top:40px}.sn-mid{grid-template-columns:1fr}.sn-strip{grid-template-columns:repeat(3,minmax(0,1fr))}.sn-strip>*:nth-child(n+4){display:none}.sn-vm{grid-template-columns:1fr}.sn-bld{display:none}}
/* 💎 لمسة فاخرة متعددة الألوان (كحلي • أزرق • بنفسجي • ذهبي) */
.sn{background:radial-gradient(55% 70% at 0% 100%,rgba(253,230,138,.45),transparent 62%),radial-gradient(45% 65% at 100% 0%,rgba(165,180,252,.55),transparent 62%),radial-gradient(40% 55% at 55% 45%,rgba(221,214,254,.45),transparent 70%),linear-gradient(180deg,#fbfcff 0%,#f1f4ff 55%,#eef1fb 100%)!important;box-shadow:0 34px 70px -42px rgba(30,58,138,.75),0 0 0 1px rgba(255,255,255,.9) inset,0 0 0 1px rgba(30,58,138,.08)!important}
.sn-tt h1{background:linear-gradient(100deg,#0b1a3d 0%,#1e3a8a 30%,#4338ca 50%,#b45309 62%,#1e3a8a 78%,#0b1a3d 100%);background-size:240% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;text-shadow:none!important;filter:drop-shadow(0 8px 18px rgba(30,58,138,.22));animation:snGl 9s linear infinite}
@keyframes snGl{to{background-position:-240% 0}}
.sn-tt .sub i{background:linear-gradient(90deg,transparent,#b45309,#1e3a8a)!important}.sn-tt .sub i:last-child{background:linear-gradient(270deg,transparent,#b45309,#1e3a8a)!important}
.sn-cur .t,.sn-tab{background:linear-gradient(135deg,#3b82f6 0%,#6366f1 50%,#0891b2 100%)!important;box-shadow:0 1px 0 rgba(255,255,255,.25) inset}
.sn-cur .bar i{background:linear-gradient(90deg,#a78bfa,#38bdf8,#fde68a)!important}
.sn-pc{background:linear-gradient(170deg,#fff 0%,#f8faff 100%)!important;border:1px solid #e0e7ff!important;box-shadow:0 1px 0 #fff inset,0 14px 26px -22px rgba(30,58,138,.8)!important;position:relative;overflow:hidden;transition:transform .25s}
.sn-pc:before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:var(--snc,#6366f1)}
.sn-pc:nth-child(9n+1){--snc:linear-gradient(90deg,#f59e0b,#fde68a)}.sn-pc:nth-child(9n+2){--snc:#2563eb}.sn-pc:nth-child(9n+3){--snc:#7c3aed}.sn-pc:nth-child(9n+4){--snc:#0891b2}.sn-pc:nth-child(9n+5){--snc:#f59e0b}.sn-pc:nth-child(9n+6){--snc:#db2777}.sn-pc:nth-child(9n+7){--snc:#059669}.sn-pc:nth-child(9n+8){--snc:#4f46e5}.sn-pc:nth-child(9n+9){--snc:#ea580c}
.sn-pc:hover{transform:translateY(-3px)}
.sn-pc.brk{background:linear-gradient(170deg,#fffbeb,#fef3c7)!important;border-color:#fde68a!important}
.sn-pc.cur{background:linear-gradient(135deg,#3b82f6 0%,#6366f1 50%,#0891b2 100%)!important;color:#fff!important;box-shadow:0 0 0 3px #a5b4fc,0 18px 34px -16px rgba(30,58,138,.9)!important}
.sn-ft{background:linear-gradient(90deg,#0e7490 0%,#2563eb 40%,#6366f1 75%,#0891b2 100%)}
.sn-ft b{background:linear-gradient(100deg,#fff,#fde68a,#fff);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 3px 10px rgba(0,0,0,.4))}
.sn-vm>*{background:linear-gradient(170deg,#fff,#f8faff)!important;box-shadow:0 1px 0 #fff inset,0 16px 30px -24px rgba(30,58,138,.7)!important}
`;

function Clock({ d }) {
  const h = d.getHours(), m = d.getMinutes(), s = d.getSeconds();
  const ticks = useMemo(() => Array.from({ length: 60 }, (_, i) => { const a = i * Math.PI / 30, big = i % 5 === 0, r1 = big ? 73 : 78; return [100 + r1 * Math.sin(a), 100 - r1 * Math.cos(a), 100 + 82 * Math.sin(a), 100 - 82 * Math.cos(a), big]; }), []);
  return <svg viewBox="0 0 200 200" role="img" aria-label={`الساعة ${h % 12 || 12}:${String(m).padStart(2, "0")}`}>
    <defs><linearGradient id="snRing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1e3a8a" /><stop offset="1" stopColor="#6366f1" /></linearGradient></defs>
    <circle cx="100" cy="100" r="98" fill="none" stroke="#818cf8" strokeWidth="1.4" strokeDasharray="0.8 3.6" strokeLinecap="round" opacity=".55" />
    <circle cx="100" cy="100" r="89" fill="#fff" stroke="url(#snRing)" strokeWidth="9" />
    {ticks.map((t, i) => <line key={i} x1={t[0]} y1={t[1]} x2={t[2]} y2={t[3]} stroke={t[4] ? "#0B3B5C" : "#9FB4C2"} strokeWidth={t[4] ? 2.6 : 1} strokeLinecap="round" />)}
    {Array.from({ length: 12 }, (_, i) => { const n = i + 1, a = n * Math.PI / 6; return <text key={n} x={100 + 61 * Math.sin(a)} y={100 - 61 * Math.cos(a)} textAnchor="middle" dominantBaseline="central" fontFamily="Tajawal" fontWeight="800" fontSize={n % 3 ? 12 : 15} fill="#0B3B5C">{n}</text>; })}
    <line x1="100" y1="100" x2="100" y2="56" stroke="#0B3B5C" strokeWidth="6" strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * .5} 100 100)`} />
    <line x1="100" y1="100" x2="100" y2="34" stroke="#0B3B5C" strokeWidth="4" strokeLinecap="round" transform={`rotate(${m * 6 + s * .1} 100 100)`} />
    <line x1="100" y1="114" x2="100" y2="26" stroke="#D9A82E" strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${s * 6} 100 100)`} />
    <circle cx="100" cy="100" r="6" fill="#D9A82E" stroke="#0B3B5C" strokeWidth="2.4" />
  </svg>;
}

export function SchoolNow({ api, canEdit, go }) {
  const [d, setD] = useState(() => new Date());
  const [bells, setBells] = useState(SN_DEF);
  const [asm, setAsm] = useState(null); const [wk, setWk] = useState(null); const [ov, setOv] = useState(false); const [ed, setEd] = useState(null);
  useEffect(() => { const iv = setInterval(() => setD(new Date()), 1000); return () => clearInterval(iv); }, []);
  useEffect(() => { api.maGet(SN_NODE).then(v => { const L = api.ptVals(v && v.L).filter(x => x && x.n && x.a && x.b); if (L.length) setBells(L.sort((a, b) => mn(a.a) - mn(b.a))); }).catch(() => {}); }, []);
  const tk = kOf(d);
  const loadAsm = async () => { try { const [day, cfg] = await Promise.all([api.maGet(`${api.ASM_NODE}/${tk}`), api.maGet(api.ASM_CFG)]); const T = api.asmTeachers(api.ptObj(cfg)); setAsm({ day: api.ptObj(day), T }); } catch { setAsm({ day: {}, T: [] }); } };
  useEffect(() => { loadAsm(); const iv = setInterval(loadAsm, 60000); return () => clearInterval(iv); }, [tk]);
  const S = useMemo(() => { if (!asm) return null; const c = { p: 0, l: 0, x: 0, a: 0, n: 0 }; const L = [];
    asm.T.forEach(t => { const r = asm.day[t.k]; const st = r && r.st; if (!st) { c.n++; return; } if (st === "p") c.p++; else if (st === "l" || st === "lx") { c.l++; L.push([t.n, st, r.t]); } else if (st === "x") { c.x++; L.push([t.n, st, r.t]); } else { c.a++; L.push([t.n, st, r.t]); } });
    const tot = asm.T.length, rec = tot - c.n; return { ...c, tot, rec, pct: rec ? Math.round((c.p + c.l) / rec * 100) : null, L }; }, [asm]);
  const openAsm = async () => { setOv(true); try { const W = api.asmWeek(tk); const R = api.ptObj(await api.fbRange(api.ASM_NODE, W[0], W[4])); const T = asm ? asm.T : []; setWk(W.map(k => { const day = api.ptObj(R[k]); let p = 0, n = 0; T.forEach(t => { const r = day[t.k]; if (r && r.st) { n++; if (["p", "l", "lx"].includes(r.st)) p++; } }); return { k, v: n ? Math.round(p / n * 100) : null }; })); } catch { setWk([]); } };

  const off = d.getDay() === 5 || d.getDay() === 6; const now = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
  const ci = off ? -1 : bells.findIndex(b => now >= mn(b.a) && now < mn(b.b));
  const first = bells[0], last = bells[bells.length - 1];
  let cur; if (ci >= 0) { const b = bells[ci], A = mn(b.a), B = mn(b.b); cur = { n: b.k ? b.n : `الحصة ${b.n}`, a: b.a, b: b.b, w: ((now - A) / (B - A) * 100).toFixed(1) + "%", el: Math.floor(now - A), rm: Math.ceil(B - now) }; }
  else if (off) cur = { n: "إجازة نهاية الأسبوع", msg: "نلقاكم يوم الأحد بإذن الله" };
  else if (now < mn(first.a)) cur = { n: "قبل بداية الدوام", msg: `يبدأ ${first.n} ${h12(first.a)} ${ap(first.a)}` };
  else if (now >= mn(last.b)) cur = { n: "انتهى الدوام", msg: `انتهى اليوم الدراسي ${h12(last.b)} ${ap(last.b)}` };
  else { const nx = bells.find(b => mn(b.a) > now); cur = { n: "بين الحصص", msg: nx ? `التالية: ${nx.n} ${h12(nx.a)}` : "" }; }
  const st = i => (i === ci ? "cur" : !off && now >= mn(bells[i].b) ? "done" : "");
  const w0 = Math.max(0, Math.min(bells.length - 5, (ci < 0 ? bells.findIndex(b => mn(b.a) > now) : ci) - 3)); const strip = bells.slice(Math.max(0, w0), Math.max(0, w0) + 5).map((b, j) => ({ b, i: j + Math.max(0, w0) }));
  const pc = (b, i, big) => { const cls = `sn-pc ${st(i)} ${b.k === "asm" ? "asm" : b.k === "brk" ? "brk" : ""}`; const body = <>{<b>{b.n}</b>}{big ? <span dir="ltr">{h12(b.a)} – {h12(b.b)}</span> : <span>{h12(b.a)} {ap(b.a)}</span>}{big ? <span style={{ opacity: .9 }}><Ic d={b.k === "asm" ? P.flag : b.k === "brk" ? P.cup : P.book} s={26} w={1.6} /></span> : <small>{st(i) === "cur" ? "الآن" : st(i) === "done" ? "انتهت" : "قادمة"}</small>}{b.k === "asm" && <span className="sn-badge"><Ic d={P.chart} s={12} w={2.2} />{S && S.pct != null ? `${S.pct}%` : "إحصاء"}</span>}</>;
    return b.k === "asm" ? <button key={i} type="button" className={cls} onClick={openAsm} aria-label="إحصاء حضور المعلمين للطابور">{body}</button> : <div key={i} className={cls}>{body}</div>; };
  const day = fmt(d, { weekday: "long" }), hij = fmt(d, { day: "numeric", month: "long", year: "numeric" }).replace(/\s*هـ$/, "") + "هـ", gre = gfmt(d, { day: "numeric", month: "long", year: "numeric" }) + "م";
  const digital = `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
  const saveBells = async () => { const L = ed.filter(x => x.n && x.a && x.b).sort((a, b) => mn(a.a) - mn(b.a)); if (!L.length) return; await api.maPut(SN_NODE, { L, at: Date.now() }); setBells(L); setEd(null); };

  return <>
    <style>{SN_CSS}</style>
    <section className="sn" dir="rtl" aria-label="المدرسة الآن">
      <svg className="sn-dec" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="snT" x1="0" x2="1"><stop offset="0" stopColor="#3730a3" /><stop offset="1" stopColor="#818cf8" /></linearGradient><linearGradient id="snF" x1="0" x2="1"><stop offset="0" stopColor="#312e81" /><stop offset=".6" stopColor="#4338ca" /><stop offset="1" stopColor="#1e3a8a" /></linearGradient><linearGradient id="snG" x1="0" x2="1"><stop offset="0" stopColor="#E9D48A" stopOpacity="0" /><stop offset=".4" stopColor="#D9B65A" /><stop offset="1" stopColor="#C9A227" /></linearGradient></defs>
        <path d="M0 150 C 140 176, 290 214, 470 230 L 0 230 Z" fill="url(#snT)" opacity=".95" /><path d="M0 178 C 160 204, 320 232, 520 240" stroke="#fff" strokeWidth="10" fill="none" opacity=".9" /><path d="M0 194 C 180 220, 340 244, 560 250" stroke="#D9B65A" strokeWidth="3" fill="none" />
        <path d="M980 250 C 1180 200, 1360 175, 1600 185 L 1600 260 C 1380 238, 1200 250, 1050 262 Z" fill="url(#snT)" opacity=".9" /><path d="M940 236 C 1160 176, 1380 160, 1600 170" stroke="url(#snG)" strokeWidth="4" fill="none" />
        <path d="M0 838 C 300 806, 520 822, 800 828 C 1100 834, 1320 812, 1600 800 L 1600 900 L 0 900 Z" fill="url(#snF)" /><path d="M0 830 C 300 798, 520 814, 800 820 C 1100 826, 1320 804, 1600 792" stroke="#D9B65A" strokeWidth="3" fill="none" opacity=".9" />
      </svg>
      <img className="sn-bld" src="/brand/building.jpg" alt="" />
      {canEdit && <button type="button" className="sn-gear" title="أوقات الجرس" aria-label="ضبط أوقات الجرس" onClick={() => setEd(bells.map(b => ({ ...b })))}><Ic d={P.gear} s={20} /></button>}
      <div className="sn-top"><img className="sn-moe" src={api.moeLogo} alt="وزارة التعليم" /><div className="sn-tt"><h1>{api.school}</h1><div className="sub"><i /><span>الإدارة العامة للتعليم بمحافظة جدة</span><i /></div></div></div>
      <div className="sn-mid">
        <div className="sn-dates">
          <div className="sn-row"><span className="sn-pill d"><Ic d={P.cal} s={24} w={1.7} />{day}</span><span className="sn-pill h"><Ic d={P.cal} s={24} w={1.7} />{hij}</span></div>
          <span className="sn-pill g"><Ic d={P.cal} s={20} w={1.7} />{gre}</span>
          {!off && <div className="sn-strip">{strip.map(({ b, i }) => pc(b, i, false))}</div>}
        </div>
        <div className="sn-clock"><Clock d={d} /><div className="sn-dig"><Ic d={P.clk} s={24} /><span dir="ltr">{digital}</span>{d.getHours() < 12 ? "ص" : "م"}</div></div>
        <div className="sn-cur">
          <div className="t"><div className="l"><Ic d={P.cal} s={24} w={1.7} />{ci >= 0 ? "الحصة الحالية" : "حالة الدوام"}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}><b className="n">{cur.n}</b>{ci >= 0 ? <div className="bar"><i style={{ width: cur.w }} /></div> : <span style={{ fontSize: 17, fontWeight: 700 }}>{cur.msg}</span>}</div>
              {ci >= 0 && <div className="st"><span>بداية {bells[ci].k ? "" : "الحصة"}</span><b>{h12(cur.a)} {ap(cur.a)}</b></div>}</div></div>
          {ci >= 0 ? <div className="f"><div><Ic d={P.clk} s={24} />تنتهي {h12(cur.b)} {ap(cur.b)}</div><div><Ic d={P.cal} s={24} />بقي {cur.rm} دقيقة</div></div>
            : <div className="f"><div>بداية الدوام {h12(first.a)} {ap(first.a)}</div><div>نهايته {h12(last.b)} {ap(last.b)}</div></div>}
        </div>
      </div>
      <div className="sn-sch"><div className="sn-tab"><Ic d={P.grid} s={22} />جدول اليوم</div><div className="sn-sg">{bells.map((b, i) => pc(b, i, true))}</div></div>
      <div className="sn-ft"><img src="/brand/skyline.jpg" alt="" /><b>معاً .. نحو تعليم متميز</b></div>
    </section>
    <div className="sn-vm" dir="rtl">
      <div style={{ borderInlineStart: "6px solid #14B8A6" }}><span className="i" style={{ background: "#DDF6F3", color: "#0F8C88" }}><Ic d={P.eye} s={24} /></span><div><h3>الرؤية</h3><p>{VISION}</p></div></div>
      <div style={{ borderInlineStart: "6px solid #1e3a8a" }}><span className="i" style={{ background: "#E3EEF6", color: "#1e3a8a" }}><Ic d={P.flag} s={24} /></span><div><h3>الرسالة</h3><p>{MISSION}</p></div></div>
    </div>

    {ov && <div className="sn-ov" dir="rtl" onClick={() => setOv(false)}><div className="sn-md" role="dialog" aria-label="حضور المعلمين للطابور" onClick={e => e.stopPropagation()}>
      <div className="h"><Ic d={P.flag} s={30} /><div style={{ flex: 1 }}><b style={{ fontSize: 24, display: "block" }}>حضور المعلمين للطابور الصباحي</b><span style={{ fontSize: 15, opacity: .92 }}>{day} {hij} • {S ? `رُصد ${S.rec} من ${S.tot}` : "…"} • يتحدّث كل دقيقة</span></div><button type="button" className="x" onClick={() => setOv(false)} aria-label="إغلاق">×</button></div>
      {!S ? <div style={{ padding: 30, textAlign: "center", fontWeight: 800 }}>⏳ جارٍ التحميل…</div> : <div style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
          <svg width="150" height="150" viewBox="0 0 120 120" role="img" aria-label={`نسبة الحضور ${S.pct ?? 0}%`}><circle cx="60" cy="60" r="48" fill="none" stroke="#E3F1F4" strokeWidth="14" /><circle cx="60" cy="60" r="48" fill="none" stroke="#0E8F8A" strokeWidth="14" strokeLinecap="round" strokeDasharray={`${(2 * Math.PI * 48 * (S.pct || 0) / 100).toFixed(1)} 400`} transform="rotate(-90 60 60)" /><text x="60" y="56" textAnchor="middle" fontFamily="Tajawal" fontWeight="800" fontSize="24" fill="#0B3B5C">{S.pct == null ? "—" : `${S.pct}%`}</text><text x="60" y="78" textAnchor="middle" fontFamily="Tajawal" fontWeight="700" fontSize="11" fill="#3F5B6E">نسبة الحضور</text></svg>
          <div className="sn-k">{[[S.p, "حاضر في الوقت", "#4338ca", "#E6F6F2", "#BFE8DD"], [S.l, "متأخر", "#B45309", "#FFF6E6", "#F5DDB0"], [S.x, "مستأذن", "#0E7490", "#ECFEFF", "#BAE6F0"], [S.a, "غائب أو لم يحضر", "#B91C1C", "#FDEEEE", "#F5C9C9"], [S.n, "لم يُرصد بعد", "#475569", "#F1F5F9", "#E2E8F0"]].map(([v, l, c, bg, bd]) => <div key={l} style={{ background: bg, borderColor: bd }}><b style={{ color: c }}>{v}</b><span>{l}</span></div>)}</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
          <div style={{ border: "1px solid #DDE8EE", borderRadius: 18, padding: "12px 14px" }}><b style={{ fontSize: 17 }}>المتأخرون والغائبون والمستأذنون اليوم</b>
            {!S.L.length ? <div style={{ padding: "14px 0", fontWeight: 700, color: "#4338ca" }}>✅ لا يوجد</div> : S.L.map(([n, s, t], i) => { const Z = (api.ASM_ST || {})[s] || {}; return <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", padding: "7px 0", borderBottom: "1px dashed #E2EBF0", fontWeight: 700, fontSize: 15 }}><span style={{ flex: 1 }}>{n}</span>{t && <small style={{ color: "#64748b" }}>{h12(t)}</small>}<span style={{ borderRadius: 99, padding: "2px 10px", fontSize: 13, background: Z.bg || "#f1f5f9", color: Z.c || "#334155" }}>{Z.l || s}</span></div>; })}</div>
          <div style={{ border: "1px solid #DDE8EE", borderRadius: 18, padding: "12px 14px" }}><b style={{ fontSize: 17 }}>نسبة الحضور هذا الأسبوع</b>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 150, marginTop: 8 }}>{(wk || []).map(w => <div key={w.k} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 4 }}><b style={{ fontSize: 14 }}>{w.v == null ? "—" : `${w.v}%`}</b><div style={{ width: "70%", height: `${(w.v || 0) * 1.05}px`, borderRadius: "10px 10px 4px 4px", background: (w.v || 0) >= 90 ? "linear-gradient(180deg,#818cf8,#1e3a8a)" : "linear-gradient(180deg,#F2D77E,#D9A82E)" }} /><span style={{ fontSize: 13, fontWeight: 700, color: "#3F5B6E" }}>{fmt(new Date(w.k + "T12:00"), { weekday: "long" })}</span></div>)}{!wk && <span style={{ margin: "auto", fontWeight: 700 }}>⏳</span>}</div></div>
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", flexWrap: "wrap" }}>{go && <button type="button" className="sn-b p" onClick={() => { setOv(false); go("asmfollow"); }}>التقرير الكامل للطابور</button>}<button type="button" className="sn-b" onClick={() => setOv(false)}>إغلاق</button></div>
      </div>}
    </div></div>}

    {ed && <div className="sn-ov" dir="rtl" onClick={() => setEd(null)}><div className="sn-md" style={{ width: "min(620px,100%)" }} onClick={e => e.stopPropagation()}>
      <div className="h"><Ic d={P.gear} s={26} /><b style={{ flex: 1, fontSize: 22 }}>أوقات الجرس</b><button type="button" className="x" onClick={() => setEd(null)} aria-label="إغلاق">×</button></div>
      <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 8 }}>
        {ed.map((b, i) => <div key={i} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1fr auto", gap: 6, alignItems: "center" }}>
          <input className="sn-in" value={b.n} onChange={e => setEd(L => L.map((x, j) => j === i ? { ...x, n: e.target.value } : x))} aria-label="الاسم" />
          <input className="sn-in" type="time" value={b.a} onChange={e => setEd(L => L.map((x, j) => j === i ? { ...x, a: e.target.value } : x))} aria-label="من" />
          <input className="sn-in" type="time" value={b.b} onChange={e => setEd(L => L.map((x, j) => j === i ? { ...x, b: e.target.value } : x))} aria-label="إلى" />
          <select className="sn-in" value={b.k || ""} onChange={e => setEd(L => L.map((x, j) => j === i ? { ...x, k: e.target.value || null } : x))} aria-label="النوع"><option value="">حصة</option><option value="asm">طابور</option><option value="brk">فسحة / صلاة</option></select>
          <button type="button" className="sn-b" style={{ height: 38, padding: "0 10px" }} onClick={() => setEd(L => L.filter((_, j) => j !== i))} aria-label="حذف">×</button></div>)}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}><button type="button" className="sn-b" onClick={() => setEd(L => [...L, { n: "", a: "", b: "" }])}>＋ إضافة</button><button type="button" className="sn-b" onClick={() => setEd(SN_DEF.map(b => ({ ...b })))}>الأوقات الافتراضية</button><button type="button" className="sn-b p" style={{ marginInlineStart: "auto" }} onClick={saveBells}>حفظ</button></div>
      </div></div></div>}
  </>;
}
