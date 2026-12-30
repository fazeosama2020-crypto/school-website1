// 📚 إثراءات المعلمين في «مدرستي» + ⚡ الرصد المبدئي «الكل حاضر»
// المصادر:
//   school-rasd-enr/{dk}/{id} = { at, page, url, src?:"xlsx"|"paste", tables:[{rows}] } — من إضافة «راصد مدرستي» أو رفع ملف Excel من تقارير مدرستي
//   school-rasd-bulk/{dk}/{id} = { at, t, page, L:[{p, ck, tm, n}] } — سجل الرصد المبدئي من الإضافة
//   school-rasd-enr-cfg = { target } — الحدّ المتوقع للإثراءات لكل معلم في الفصل
// لا أسماء طلاب هنا إطلاقاً: يُرفض أي جدول فيه «اسم الطالب»
import React, { useEffect, useMemo, useState } from "react";

const ENR = "school-rasd-enr", ECFG = "school-rasd-enr-cfg", BULK = "school-rasd-bulk", CNT = "school-rasd-cnt";
const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => (Array.isArray(v) ? v.filter(Boolean) : v && typeof v === "object" ? Object.values(v).filter(Boolean) : []);
const nn = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const tok = s => nn(s).replace(/عبد\s+/g, "عبد").split(" ").filter(w => w && !["بن", "ابن"].includes(w));
const same = (a, b) => { const x = tok(a), y = tok(b); if (!x.length || !y.length) return false; if (x.join("") === y.join("")) return true; return x.length >= 2 && y.length >= 2 && x[0] === y[0] && x[x.length - 1] === y[y.length - 1]; };
const enD = s => String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
const num = v => { const t = enD(v).replace(/[,٬\s]/g, "").replace(/✓|✗|…/g, ""); return /^-?\d+(\.\d+)?$/.test(t) ? +t : null; };
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dkOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addD = (dk, n) => { const d = new Date(dk + "T12:00:00"); d.setDate(d.getDate() + n); return dkOf(d); };
const hij = k => { try { return new Date(k + "T12:00:00").toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long" }); } catch { return k; } };
const tmS = t => t ? new Date(t).toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" }) : "";
const STU = /اسم الطالب|الطالب|هويه الطالب|السجل المدني للطالب/;
const WHO = /المعلم|المعلمه|اسم المعلم|^الاسم$|^اسم$|المنشئ|اضيف بواسطه|الكاتب|معد الاثراء/;
const NOTWHO = /الطالب|الماده|المقرر|الدرس|الاثراء|عنوان|النوع|الفصل|الصف|الحاله/;
const ENRH = /اثراء|الاثراءات/;
// تاريخ خلية (ميلادي أو هجري) ← YYYY-MM-DD ميلادي
const hijFmt = (() => { try { return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { year: "numeric", month: "numeric", day: "numeric" }); } catch { return null; } })();
const dateOf = v => { const t = enD(v); let m = t.match(/(20\d\d)[\/\-](\d{1,2})[\/\-](\d{1,2})/); if (m) return `${m[1]}-${String(+m[2]).padStart(2, "0")}-${String(+m[3]).padStart(2, "0")}`;
  m = t.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](20\d\d)/); if (m) return `${m[3]}-${String(+m[2]).padStart(2, "0")}-${String(+m[1]).padStart(2, "0")}`;
  m = t.match(/(14\d\d)[\/\-](\d{1,2})[\/\-](\d{1,2})/) || (() => { const x = t.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](14\d\d)/); return x ? [0, x[3], x[2], x[1]] : null; })();
  if (m && hijFmt) { const [Y, M, D] = [+m[1], +m[2], +m[3]]; for (let i = -420; i <= 60; i++) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); const o = {}; hijFmt.formatToParts(d).forEach(p => { if (p.type !== "literal") o[p.type] = +p.value; }); if (o.year === Y && o.month === M && o.day === D) return dkOf(d); } } return ""; };

// ── تحليل جدول: ملخّص لكل معلم (أعمدة رقمية) أو قائمة إثراءات (صف لكل إثراء)
export function parseTable(rows0) {
  const rows = arr(rows0).map(r => arr(r).map(c => String(c ?? "").split(" | ")[0].trim()));
  for (let h = 0; h < Math.min(4, rows.length - 1); h++) { const H = rows[h].map(nn); if (H.some(x => STU.test(x))) return { kind: "stu" };
    const wi = H.findIndex(x => WHO.test(x) && !NOTWHO.test(x)); if (wi < 0) continue; const body = rows.slice(h + 1).filter(r => r[wi] && /[\u0600-\u06FF]{2,}\s[\u0600-\u06FF]{2,}/.test(r[wi]) && !/المجموع|الاجمالي|الإجمالي/.test(r[wi])); if (!body.length) continue;
    const cols = rows[h].map((lab, c) => ({ c, lab: lab || `عمود ${c + 1}`, isNum: c !== wi && body.filter(r => num(r[c]) != null).length >= Math.max(1, body.length * 0.7) }));
    const names = body.map(r => r[wi]); const uniq = new Set(names.map(nn)).size;
    const fc = re => H.findIndex((x, c) => c !== wi && re.test(x));
    if (uniq === names.length && cols.some(c => c.isNum)) { const M = cols.filter(c => c.isNum); const pm = M.find(c => ENRH.test(nn(c.lab))) || M[0];
      return { kind: "sum", who: rows[h][wi], metrics: M.map(c => c.lab), primary: pm.lab, L: body.map(r => ({ n: r[wi].trim(), v: Object.fromEntries(M.map(c => [c.lab, num(r[c.c]) || 0])) })) }; }
    const ti = fc(/عنوان|اسم الاثراء|الاثراء|المحتوى|الوصف/), ty = fc(/نوع/), stc = fc(/حاله|النشر|الاعتماد/), su = fc(/الماده|المقرر/), di = fc(/تاريخ|التاريخ|الانشاء/), cl = fc(/الفصل|الصف|الشعبه/), le = fc(/الدرس|الوحده/);
    return { kind: "items", L: body.map(r => ({ n: r[wi].trim(), title: ti >= 0 ? r[ti] : "", type: ty >= 0 ? r[ty] : "", st: stc >= 0 ? r[stc] : "", sub: su >= 0 ? r[su] : "", d: di >= 0 ? dateOf(r[di]) : "", cls: cl >= 0 ? r[cl] : "", les: le >= 0 ? r[le] : "" })) }; }
  return { kind: "none" }; }

const stK = s => { const t = nn(s); return !t ? "" : /مرفوض|رفض/.test(t) ? "rej" : /منشور|مقبول|معتمد|نشر/.test(t) && !/غير|بانتظار|قيد/.test(t) ? "pub" : /بانتظار|قيد|جديد|مراجعه|تحكيم/.test(t) ? "pend" : "oth"; };
const STL = { pub: ["✅ منشور", "#15803d", "#dcfce7"], pend: ["⏳ بانتظار التحكيم", "#b45309", "#fef3c7"], rej: ["⛔ مرفوض", "#b91c1c", "#fee2e2"], oth: ["•", "#475569", "#f1f5f9"] };
const LVL = (v, tg) => v <= 0 ? ["لا يوجد", "#b91c1c", "#fee2e2"] : v >= tg ? ["متميّز", "#15803d", "#dcfce7"] : v >= tg / 2 ? ["جيد", "#0e7490", "#cffafe"] : ["يحتاج متابعة", "#b45309", "#fef3c7"];
const AVC = ["#1e3a8a", "#0e7490", "#7c3aed", "#be185d", "#15803d", "#c2410c", "#0369a1", "#a16207"];
const Av = ({ n }) => { const t = String(n || "؟").trim(); const h = [...t].reduce((a, c) => a + c.charCodeAt(0), 0); return <span style={{ width: 34, height: 34, borderRadius: 11, display: "inline-grid", placeItems: "center", color: "#fff", fontWeight: 900, flex: "none", background: `linear-gradient(135deg,${AVC[h % 8]},${AVC[(h + 3) % 8]})` }}>{t[0]}</span>; };
const CSS = `.en{direction:rtl;display:grid;gap:12px}.en *{box-sizing:border-box}
.en-hero{border-radius:22px;padding:16px 18px;color:#fff;background:radial-gradient(120% 160% at 100% 0%,#1d4ed8 0%,#1e3a8a 40%,#0b2545 85%);position:relative;overflow:hidden}.en-hero:before{content:"";position:absolute;width:300px;height:300px;border-radius:50%;left:-100px;top:-150px;background:radial-gradient(circle,rgba(201,162,39,.4),transparent 65%)}.en-hero>*{position:relative}
.en-hero h3{margin:0;font-size:18px;font-weight:900}.en-hero p{margin:4px 0 0;color:#cbd5e1;font-size:12.5px;font-weight:700}
.en-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin-top:12px}.en-k div{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:8px;text-align:center}.en-k b{display:block;font-size:21px;font-weight:900}.en-k small{font-size:11.5px;color:#cbd5e1;font-weight:800}
.en-c{background:#fff;border:1px solid #e8edf5;border-radius:20px;padding:14px;box-shadow:0 12px 28px -26px #0f172a}.en-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:900;color:#0b2545;font-size:15px;margin-bottom:10px}
.en-t{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}.en-t th{background:#0b2545;color:#fde68a;padding:8px 6px;font-weight:900;position:sticky;top:0}.en-t th:first-child{border-radius:0 12px 0 0}.en-t th:last-child{border-radius:12px 0 0 0}.en-t td{border-bottom:1px solid #eef2f7;padding:7px 6px;text-align:center;font-weight:800}.en-t td.n{text-align:right}.en-t tr:hover td{background:#f8fafc}
.en-bar{height:9px;border-radius:99px;background:#eef2f7;overflow:hidden;min-width:70px}.en-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#c9a227,#1e3a8a)}
.en-tag{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 9px;font-size:11.5px;font-weight:900;white-space:nowrap}
.en-b{font-family:inherit;cursor:pointer;border:1.5px solid #e2e8f0;background:#fff;border-radius:12px;padding:7px 12px;font-weight:900;font-size:12.5px;color:#0b2545}.en-b.g{background:linear-gradient(135deg,#0b2545,#1e3a8a);color:#fde68a;border-color:#0b2545}.en-b.on{background:#0b2545;color:#fde68a}
.en-in{border:1.5px solid #e2e8f0;border-radius:12px;padding:7px 10px;font-family:inherit;font-weight:700;background:#f8fafc}`;

// ═══════════════════════ 📚 إثراءات المعلمين ═══════════════════════
export function EnrichTab({ api, D }) {
  const [S, setS] = useState(null), [cfg, setCfg] = useState({ target: 10 }), [rng, setRng] = useState("all"), [sel, setSel] = useState(null), [q, setQ] = useState(""), [msg, setMsg] = useState(""), [paste, setPaste] = useState(null);
  const flash = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  const load = async () => { const [keys, c] = await Promise.all([(api.shallow ? api.shallow(ENR) : Promise.resolve(null)), api.maGet(ECFG)]); setCfg({ target: 10, ...obj(c) });
    let K = Object.keys(obj(keys)).filter(k => /^\d{4}-\d\d-\d\d$/.test(k)).sort().slice(-120); if (!K.length && keys == null) { const all = obj(await api.maGet(ENR)); setS(Object.entries(all).flatMap(([dk, v]) => Object.entries(obj(v)).map(([id, x]) => ({ dk, id, ...obj(x) })))); return; }
    const V = await Promise.all(K.map(k => api.maGet(`${ENR}/${k}`))); setS(K.flatMap((dk, i) => Object.entries(obj(V[i])).map(([id, x]) => ({ dk, id, ...obj(x) })))); };
  useEffect(() => { load(); }, []);
  const names = useMemo(() => { const s = new Set(); (D && D.slots || []).forEach(x => x.t && s.add(x.t)); return [...s]; }, [D]);
  const A = useMemo(() => { if (!S) return null; const sums = {}, items = new Map(); let last = 0;
    S.sort((a, b) => (a.at || 0) - (b.at || 0)).forEach(x => { arr(x.tables).forEach(t => { const P = parseTable(t.rows); last = Math.max(last, x.at || 0);
      if (P.kind === "sum") { const sig = (x.url || x.page || "") + "|" + P.metrics.join(","); sums[sig] = { ...P, at: x.at, page: x.page, dk: x.dk }; } // الأحدث يحلّ محلّ الأقدم
      if (P.kind === "items") P.L.forEach(it => { const k = nn([it.n, it.title, it.type, it.sub, it.d, it.cls, it.les].join("|")); const o = items.get(k); items.set(k, { ...it, st: it.st || (o && o.st) || "", seen: x.dk }); }); }); });
    const lim = rng === "all" ? "" : addD(dkOf(new Date()), rng === "w" ? -7 : -30);
    const IT = [...items.values()].filter(it => !lim || !it.d || it.d >= lim);
    const T = {}; const tKey = n => { const m = names.find(x => same(x, n)); return m || n; };
    const tt = n => (T[tKey(n)] = T[tKey(n)] || { n: tKey(n), full: n, c: 0, types: {}, st: {}, subs: {}, last: "", L: [], sum: {} });
    IT.forEach(it => { const o = tt(it.n); if (it.n.length > o.full.length) o.full = it.n; o.c++; if (it.type) o.types[it.type] = (o.types[it.type] || 0) + 1; const s = stK(it.st); if (s) o.st[s] = (o.st[s] || 0) + 1; if (it.sub) o.subs[it.sub] = 1; if (it.d && it.d > o.last) o.last = it.d; o.L.push(it); });
    const SU = Object.values(sums); SU.forEach(P => P.L.forEach(r => { const o = tt(r.n); Object.entries(r.v).forEach(([k, v]) => { o.sum[k] = v; }); }));
    names.forEach(n => tt(n));
    const pm = SU.length ? SU[SU.length - 1].primary : null; const metrics = [...new Set(SU.flatMap(P => P.metrics))];
    const L = Object.values(T).map(o => ({ ...o, v: IT.length ? o.c : pm ? (o.sum[pm] || 0) : 0 })).sort((a, b) => b.v - a.v || a.n.localeCompare(b.n, "ar"));
    const types = {}; IT.forEach(it => { if (it.type) types[it.type] = (types[it.type] || 0) + 1; }); const st = {}; IT.forEach(it => { const s = stK(it.st); if (s) st[s] = (st[s] || 0) + 1; });
    const wk = {}; IT.forEach(it => { if (!it.d) return; const d = new Date(it.d + "T12:00:00"); d.setDate(d.getDate() - d.getDay()); const k = dkOf(d); wk[k] = (wk[k] || 0) + 1; });
    return { L, IT, SU, pm, metrics, types, st, wk: Object.entries(wk).sort().slice(-10), last, snaps: S.length }; }, [S, names, rng]);
  if (!A) return <div className="en-c" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ تحميل إثراءات المعلمين…</div>;
  const tg = +cfg.target || 10; const tot = A.L.reduce((a, x) => a + x.v, 0); const act = A.L.filter(x => x.v > 0).length; const zero = A.L.filter(x => x.v <= 0);
  const mx = Math.max(1, ...A.L.map(x => x.v)); const vis = A.L.filter(x => !q || nn(x.n + " " + x.full).includes(nn(q)));
  const upload = async f => { if (!f) return; try { const XL = await api.xlsx(); const wb = XL.read(await f.arrayBuffer(), { type: "array", cellDates: true }); const T = []; let stu = 0;
      wb.SheetNames.forEach(sn => { const rows = XL.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: false, defval: "" }).map(r => r.map(c => String(c ?? "").trim())).filter(r => r.some(Boolean)); const P = parseTable(rows); if (P.kind === "stu") stu++; else if (P.kind !== "none") T.push({ rows: rows.slice(0, 3000).map(r => r.slice(0, 24)) }); });
      if (!T.length) return flash(stu ? "⛔ الملف فيه أسماء طلاب — يُقبل فقط تقرير المعلمين أو الإثراءات" : "⚠️ لم أجد في الملف عمود «المعلم» — تأكد أنه تقرير المعلمين/الإثراءات من مدرستي");
      const dk = dkOf(new Date()); const id = "x" + Date.now().toString(36); await api.fbPatch({ [`${ENR}/${dk}/${id}`]: { at: Date.now(), page: f.name.slice(0, 80), src: "xlsx", tables: T } }); flash(`✅ أُضيف الملف (${ar(T.reduce((a, t) => a + t.rows.length - 1, 0))} صفاً)`); load(); }
    catch (e) { flash("⚠️ تعذّرت قراءة الملف"); } };
  const savePaste = async () => { const rows = String(paste || "").split(/\r?\n/).map(l => l.split("\t").map(c => c.trim())).filter(r => r.some(Boolean)); const P = parseTable(rows); if (P.kind === "stu") return flash("⛔ الجدول فيه أسماء طلاب"); if (P.kind === "none") return flash("⚠️ لم أجد عمود «المعلم» في الجدول الملصق");
    const dk = dkOf(new Date()); await api.fbPatch({ [`${ENR}/${dk}/p${Date.now().toString(36)}`]: { at: Date.now(), page: "لصق من مدرستي", src: "paste", tables: [{ rows: rows.slice(0, 3000) }] } }); setPaste(null); flash("✅ أُضيف الجدول"); load(); };
  const waTxt = `الزملاء الأفاضل، السلام عليكم ورحمة الله\nنأمل تفعيل «الإثراءات» في منصة مدرستي لدروسكم (روابط، ملفات، فيديوهات، أنشطة) بما يثري تعلم الطلاب.\n${zero.length ? `لم تُسجَّل إثراءات بعد للزملاء:\n${zero.map(x => "• " + x.n).join("\n")}\n` : ""}شاكرين تعاونكم — إدارة المدرسة`;
  const print = () => { const rows = A.L.map((x, i) => { const l = LVL(x.v, tg); return `<tr><td>${ar(i + 1)}</td><td class="n">${esc(x.full || x.n)}</td><td><b>${ar(x.v)}</b></td>${A.IT.length ? `<td>${Object.entries(x.types).map(([k, v]) => `${esc(k)} ${ar(v)}`).join("، ") || "—"}</td><td>${ar(x.st.pub || 0)}</td><td>${ar(x.st.pend || 0)}</td><td>${x.last ? hij(x.last) : "—"}</td>` : A.metrics.filter(m => m !== A.pm).slice(0, 4).map(m => `<td>${ar(x.sum[m] ?? 0)}</td>`).join("")}<td style="color:${l[1]};font-weight:900">${l[0]}</td></tr>`; }).join("");
    const head = A.IT.length ? "<th>أنواع الإثراءات</th><th>منشور</th><th>بانتظار التحكيم</th><th>آخر إثراء</th>" : A.metrics.filter(m => m !== A.pm).slice(0, 4).map(m => `<th>${esc(m)}</th>`).join("");
    const h = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>سجل متابعة إثراءات المعلمين</title><style>@page{size:A4;margin:12mm}body{font-family:Tajawal,'Segoe UI',Tahoma,sans-serif;direction:rtl;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid #c9a227;padding-bottom:6px;margin-bottom:10px;font-weight:800;font-size:12px;color:#0b2545}.hd img{height:58px}.hd .l{text-align:left}
      .tt{background:linear-gradient(135deg,#0b2545,#1e3a8a);color:#fde68a;border-radius:12px;padding:9px;text-align:center;font-weight:900;font-size:16px;margin-bottom:8px}.k{display:flex;gap:8px;justify-content:center;margin:8px 0 12px;flex-wrap:wrap}.k span{border:1.5px solid #e2e8f0;border-radius:12px;padding:5px 12px;font-weight:900;font-size:12px}
      table{width:100%;border-collapse:collapse;font-size:11.5px}th{background:#0b2545;color:#fff;padding:6px 4px}td{border:1px solid #d6dee8;padding:5px 4px;text-align:center}td.n{text-align:right;font-weight:800}tr:nth-child(even) td{background:#f8fafc}.sg{display:flex;justify-content:space-between;margin-top:26px;font-weight:900;color:#0b2545}</style></head><body>
      <div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة<br>${esc(api.school || "")}</div><div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div><div class="l">العام الدراسي ١٤٤٨هـ<br>الفصل الدراسي الأول</div></div>
      <div class="tt">سجل متابعة إثراءات المعلمين في منصة «مدرستي»</div>
      <div class="k"><span>إجمالي الإثراءات: ${ar(tot)}</span><span>معلمون فعّلوا الإثراءات: ${ar(act)} من ${ar(A.L.length)}</span><span>لم تُسجّل لهم إثراءات: ${ar(zero.length)}</span><span>المتوقع لكل معلم: ${ar(tg)}</span></div>
      <table><thead><tr><th>م</th><th>المعلم</th><th>${esc(A.IT.length ? "عدد الإثراءات" : A.pm || "العدد")}</th>${head}<th>المستوى</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="sg"><span>وكيل الشؤون التعليمية: ................................</span><span>مدير المدرسة: ${esc(api.principal || "................................")}</span></div></body></html>`; api.print(h); };
  if (sel) { const x = A.L.find(t => t.n === sel); if (x) return <div className="en"><style>{CSS}</style><div><button className="en-b" onClick={() => setSel(null)}>→ رجوع لكل المعلمين</button></div>
    <div className="en-hero"><div style={{ display: "flex", gap: 10, alignItems: "center" }}><Av n={x.n} /><div><h3>{x.full || x.n}</h3><p>{ar(x.v)} إثراءً • {Object.keys(x.subs).join("، ") || ""}</p></div></div>
      <div className="en-k">{Object.entries(x.types).map(([k, v]) => <div key={k}><b>{ar(v)}</b><small>{k}</small></div>)}{Object.entries(x.st).map(([k, v]) => <div key={k}><b>{ar(v)}</b><small>{STL[k][0]}</small></div>)}{Object.entries(x.sum).map(([k, v]) => <div key={k}><b>{ar(v)}</b><small>{k}</small></div>)}</div></div>
    {x.L.length > 0 && <div className="en-c" style={{ overflowX: "auto" }}><table className="en-t"><thead><tr><th>م</th><th>العنوان</th><th>النوع</th><th>المادة</th><th>الفصل / الدرس</th><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>{x.L.sort((a, b) => (b.d || "").localeCompare(a.d || "")).map((it, i) => { const s = STL[stK(it.st)]; return <tr key={i}><td>{ar(i + 1)}</td><td className="n">{it.title || "—"}</td><td>{it.type || "—"}</td><td>{it.sub || "—"}</td><td>{[it.cls, it.les].filter(Boolean).join(" • ") || "—"}</td><td>{it.d ? hij(it.d) : "—"}</td><td>{s ? <span className="en-tag" style={{ background: s[2], color: s[1] }}>{s[0] === "•" ? it.st : s[0]}</span> : it.st || "—"}</td></tr>; })}</tbody></table></div>}</div>; }
  return <div className="en"><style>{CSS}</style>
    <div className="en-hero"><h3>📚 متابعة إثراءات المعلمين في «مدرستي»</h3><p>تُقرأ تلقائياً عند فتح تقارير المعلمين أو صفحة الإثراءات في مدرستي (من حاسوب الإضافة)، أو برفع ملف التقرير. {A.last ? `آخر تحديث: ${hij(dkOf(new Date(A.last)))} ${tmS(A.last)}` : ""}</p>
      <div className="en-k"><div><b>{ar(tot)}</b><small>إجمالي الإثراءات</small></div><div><b style={{ color: "#86efac" }}>{ar(act)}</b><small>معلمون فعّلوها</small></div><div><b style={{ color: "#fca5a5" }}>{ar(zero.length)}</b><small>لا توجد لهم إثراءات</small></div><div><b style={{ color: "#fde68a" }}>{ar(A.L.length ? Math.round(tot / A.L.length * 10) / 10 : 0)}</b><small>المتوسط لكل معلم</small></div>{A.IT.length > 0 && <><div><b>{ar(A.st.pub || 0)}</b><small>منشورة</small></div><div><b style={{ color: "#fde68a" }}>{ar(A.st.pend || 0)}</b><small>بانتظار التحكيم</small></div></>}</div></div>
    {msg && <div className="en-c" style={{ background: "#f0fdf4", borderColor: "#bbf7d0", color: "#166534", fontWeight: 900 }}>{msg}</div>}
    <div className="en-c" style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
      <input className="en-in" style={{ flex: "1 1 180px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 بحث باسم المعلم" />
      {A.IT.some(x => x.d) && [["all", "الفصل كله"], ["m", "آخر ٣٠ يوماً"], ["w", "آخر أسبوع"]].map(([k, l]) => <button key={k} className={`en-b ${rng === k ? "on" : ""}`} onClick={() => setRng(k)}>{l}</button>)}
      <span style={{ fontWeight: 800, color: "#64748b", fontSize: 12.5 }}>المتوقع لكل معلم:</span><input type="number" min="1" className="en-in" style={{ width: 70 }} value={tg} onChange={async e => { const v = { ...cfg, target: Math.max(1, +e.target.value || 1) }; setCfg(v); await api.maPut(ECFG, v); }} />
      <span style={{ flex: 1 }} />
      <label className="en-b" style={{ cursor: "pointer" }}>📥 رفع تقرير Excel من مدرستي<input type="file" accept=".xlsx,.xls,.csv" hidden onChange={e => upload(e.target.files[0])} /></label>
      <button className="en-b" onClick={() => setPaste(paste == null ? "" : null)}>📋 لصق جدول</button>
      <button className="en-b" onClick={() => { try { navigator.clipboard.writeText(waTxt); flash("📋 نُسخت رسالة التذكير — الصقها في مجموعة المعلمين"); } catch {} }}>💬 رسالة تذكير</button>
      <button className="en-b g" onClick={print}>🖨️ طباعة السجل</button></div>
    {paste != null && <div className="en-c"><div className="en-h">📋 الصق جدول تقرير المعلمين/الإثراءات من مدرستي (حدّد الجدول وانسخه)</div><textarea className="en-in" style={{ width: "100%", minHeight: 120 }} value={paste} onChange={e => setPaste(e.target.value)} /><div style={{ marginTop: 6 }}><button className="en-b g" onClick={savePaste}>✅ إضافة</button></div></div>}
    {!A.snaps && <div className="en-c" style={{ lineHeight: 2, fontWeight: 700, color: "#334155" }}><div className="en-h">🧭 كيف تصل الإثراءات؟</div>
      ١) من حاسوبك (إضافة «راصد مدرستي» ٢٫٠): افتح في مدرستي <b>التقارير ← تقارير المعلمين</b> (أو <b>تحكيم إثراءات المعلمين</b>) واعرض كل المعلمين في صفحة واحدة — تُنقل تلقائياً.<br />٢) أو صدّر التقرير من مدرستي Excel وارفعه بزر «📥 رفع تقرير Excel».<br /><small style={{ color: "#64748b" }}>يُقبل فقط ما فيه أسماء المعلمين — تُرفض أي جداول فيها أسماء طلاب.</small></div>}
    {Object.keys(A.types).length > 0 && <div className="en-c"><div className="en-h">🧩 أنواع الإثراءات</div><div style={{ display: "grid", gap: 6 }}>{Object.entries(A.types).sort((a, b) => b[1] - a[1]).map(([k, v]) => { const m = Math.max(...Object.values(A.types)); return <div key={k} style={{ display: "grid", gridTemplateColumns: "minmax(90px,160px) 1fr 50px", gap: 8, alignItems: "center", fontWeight: 800, fontSize: 13 }}><span>{k}</span><div className="en-bar"><i style={{ width: `${v / m * 100}%` }} /></div><b>{ar(v)}</b></div>; })}</div>
      {A.wk.length > 1 && <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 110, marginTop: 12 }}>{A.wk.map(([k, v]) => { const m = Math.max(...A.wk.map(x => x[1])); return <div key={k} style={{ flex: 1, textAlign: "center", fontSize: 11, fontWeight: 800, color: "#64748b" }}><b style={{ color: "#0b2545" }}>{ar(v)}</b><div style={{ height: `${v / m * 70}px`, background: "linear-gradient(180deg,#c9a227,#1e3a8a)", borderRadius: "8px 8px 3px 3px", margin: "2px 0" }} />{hij(k)}</div>; })}</div>}</div>}
    <div className="en-c" style={{ overflowX: "auto" }}><div className="en-h">👨‍🏫 المعلمون والإثراءات <small style={{ color: "#94a3b8" }}>اضغط اسم المعلم لعرض إثراءاته</small></div>
      <table className="en-t"><thead><tr><th>م</th><th style={{ textAlign: "right" }}>المعلم</th><th>{A.IT.length ? "الإثراءات" : A.pm || "العدد"}</th><th style={{ minWidth: 110 }}></th>{A.IT.length ? <><th>الأنواع</th><th>الحالة</th><th>آخر إثراء</th></> : A.metrics.filter(m => m !== A.pm).slice(0, 5).map(m => <th key={m}>{m}</th>)}<th>المستوى</th></tr></thead>
        <tbody>{vis.map((x, i) => { const l = LVL(x.v, tg); return <tr key={x.n} style={{ cursor: "pointer" }} onClick={() => setSel(x.n)}><td>{ar(i + 1)}</td><td className="n"><span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><Av n={x.n} />{x.full || x.n}</span></td><td style={{ fontSize: 16, color: "#0b2545" }}>{ar(x.v)}</td><td><div className="en-bar"><i style={{ width: `${x.v / mx * 100}%` }} /></div></td>
          {A.IT.length ? <><td>{Object.entries(x.types).slice(0, 3).map(([k, v]) => <span key={k} className="en-tag" style={{ background: "#eef2ff", color: "#1e3a8a", margin: 2 }}>{k} {ar(v)}</span>)}</td><td>{Object.entries(x.st).map(([k, v]) => <span key={k} className="en-tag" style={{ background: STL[k][2], color: STL[k][1], margin: 2 }}>{STL[k][0]} {ar(v)}</span>)}</td><td>{x.last ? hij(x.last) : "—"}</td></> : A.metrics.filter(m => m !== A.pm).slice(0, 5).map(m => <td key={m}>{ar(x.sum[m] ?? 0)}</td>)}
          <td><span className="en-tag" style={{ background: l[2], color: l[1] }}>{l[0]}</span></td></tr>; })}</tbody></table></div>
  </div>;
}

// ═══════════════════════ ⚡ الرصد المبدئي «الكل حاضر» ═══════════════════════
export function BulkTab({ api, dk, D }) {
  const [B, setB] = useState(null), [C, setC] = useState(null), [msg, setMsg] = useState("");
  useEffect(() => { setB(null); Promise.all([api.maGet(`${BULK}/${dk}`), api.maGet(`${CNT}/${dk}`)]).then(([b, c]) => { setB(arr(b).sort((x, y) => (x.at || 0) - (y.at || 0))); setC(obj(c)); }); }, [dk]);
  if (!B) return <div className="en-c" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}><style>{CSS}</style>⏳</div>;
  const rows = B.flatMap(x => arr(x.L).map(l => ({ ...l, t: x.t, at: x.at }))); const byT = {}; rows.forEach(r => { (byT[r.t || "—"] = byT[r.t || "—"] || []).push(r); });
  const absOf = ck => { const o = obj(obj(C.byCls)[ck]); return (o.full || 0) + (o.part || 0); };
  const tNames = Object.keys(byT).filter(t => t !== "—");
  const notify = async () => { if (!tNames.length || !api.push) return; const r = await api.push({ to: { names: tNames }, title: "⚡ رُصد حضور طلابك مبدئياً", body: "سُجّل «الكل حاضر» مبدئياً في حصصك اليوم في مدرستي — نأمل تعديل الغائبين والمتأخرين فقط من «رصد الحضور»", url: "/#teacher:rasd", tag: "bulk-" + dk }); setMsg(r && r.ok ? `🔔 أُرسل الإشعار إلى ${ar(tNames.length)} معلماً` : "⚠️ تعذّر الإشعار"); };
  return <div className="en"><style>{CSS}</style>
    <div className="en-hero"><h3>⚡ الرصد المبدئي «الكل حاضر» — ثم التعديل</h3><p>من حاسوب الإضافة في مدرستي: زر «⚡ رصد مبدئي» يرصد الجميع حاضراً في الحصص التي بدأت ولم تُرصد، ثم يعدّل المعلم الغائبين فقط. لا تُلمس أي حصة رُصدت.</p>
      <div className="en-k"><div><b>{ar(rows.length)}</b><small>حصة رُصدت مبدئياً</small></div><div><b>{ar(tNames.length)}</b><small>معلماً</small></div><div><b style={{ color: "#fde68a" }}>{ar(rows.reduce((a, r) => a + (r.n || 0), 0))}</b><small>طالباً سُجّل حاضراً</small></div><div><b style={{ color: "#fca5a5" }}>{ar(Object.values(obj(C.byCls)).reduce((a, o) => a + (o.full || 0) + (o.part || 0), 0))}</b><small>غياب مسجّل بعد التعديل</small></div></div></div>
    {msg && <div className="en-c" style={{ background: "#f0fdf4", color: "#166534", fontWeight: 900 }}>{msg}</div>}
    {!rows.length ? <div className="en-c" style={{ lineHeight: 2, fontWeight: 700, color: "#334155" }}><div className="en-h">🧭 طريقة الاستخدام (إضافة «راصد مدرستي» ٢٫٠)</div>
      ١) في مدرستي: <b>منسوبي المدرسة ← إدارة بيانات المعلمين</b> ← يظهر زر «⚡ رصد مبدئي: الكل حاضر» أسفل يمين الصفحة.<br />٢) جرّب أولاً «🧪 تجربة حصة واحدة» على جدول معلم، وتحقق في مدرستي.<br />٣) ثم «👨‍🏫 كل المعلمين» يفتح جدول كل معلم بالتتابع ويرصد حصصه التي بدأت ولم تُرصد.<br />٤) يعدّل كل معلم الغائبين فقط — ويصله إشعار من هنا.</div>
      : <div className="en-c" style={{ overflowX: "auto" }}><div className="en-h">📋 سجل اليوم<span style={{ flex: 1 }} /><button className="en-b g" onClick={notify}>🔔 تنبيه المعلمين بتعديل الغائبين</button></div>
        <table className="en-t"><thead><tr><th style={{ textAlign: "right" }}>المعلم</th><th>الحصص والفصول</th><th>الطلاب</th><th>وقت الرصد</th><th>الغياب المسجّل في الفصول</th></tr></thead><tbody>
          {Object.entries(byT).map(([t, L]) => <tr key={t}><td className="n">{t}</td><td>{L.map((r, i) => <span key={i} className="en-tag" style={{ background: "#eef2ff", color: "#1e3a8a", margin: 2 }}>ح{ar(r.p || "؟")} • {r.ck ? (api.className ? api.className(r.ck) : r.ck) : "—"}</span>)}</td><td>{ar(L.reduce((a, r) => a + (r.n || 0), 0))}</td><td>{tmS(L[0].at)}</td>
            <td>{L.map((r, i) => { const a = r.ck ? absOf(r.ck) : null; return <span key={i} className="en-tag" style={{ background: a ? "#fee2e2" : "#f1f5f9", color: a ? "#b91c1c" : "#64748b", margin: 2 }}>{r.ck ? (api.className ? api.className(r.ck) : r.ck) : "—"}: {a == null ? "—" : a ? `${ar(a)} غائب` : "لا غياب بعد"}</span>; })}</td></tr>)}</tbody></table>
        {(() => { const F = B.flatMap(x => arr(x.F).map(f => ({ ...f, t: x.t }))); return F.length ? <div style={{ marginTop: 10, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, padding: "8px 10px", fontWeight: 800, color: "#991b1b", fontSize: 12.5, lineHeight: 1.9 }}>⚠️ حصص تعذّر رصدها مبدئياً (تُرصد يدوياً): {F.map((f, i) => <span key={i} className="en-tag" style={{ background: "#fff", color: "#b91c1c", margin: 2 }}>{f.t || "—"} • ح{ar(f.p || "؟")} {f.ck ? (api.className ? api.className(f.ck) : f.ck) : ""}</span>)}</div> : null; })()}
        <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginTop: 8 }}>«لا غياب بعد» في فصل كبير قد يعني أن المعلم لم يعدّل الغائبين — تُحدَّث بعد قراءة الإضافة لحضور الحصص.</div></div>}
  </div>;
}

// ═══════════════════════ 📊 أداء المعلمين في «مدرستي» (من «تقرير المعلم» مباشرة) ═══════════════════════
// school-rasd-tstat/{dk} = { at, sem, n, ok, T:{ tX:{ n, subs:[{s, v:[[عنوان, عدد]]}], tot:[[عنوان, عدد]] } } }
const TS = "school-rasd-tstat";
const MET = [
  { k: "enr", l: "الإثراءات", ic: "📚", c: "#7c3aed", m: ["عدد الاثراءات"], w: 25 },
  { k: "asy", l: "دروس غير متزامنة", ic: "🧩", c: "#0e7490", m: ["الدروس غير المتزامنه"], w: 20 },
  { k: "syn", l: "دروس متزامنة", ic: "🎥", c: "#2563eb", m: ["الدروس المتزامنه"], w: 5 },
  { k: "hw", l: "الواجبات", ic: "📝", c: "#c2410c", m: ["عدد الواجبات"], w: 15 },
  { k: "hwc", l: "واجبات مصححة", ic: "✅", c: "#15803d", m: ["واجبات الحصص المصححه", "واجبات منشوره مصححه", "واجبات الحصص الاضافيه المصححه"], w: 15 },
  { k: "ex", l: "الاختبارات", ic: "🧪", c: "#be185d", m: ["عدد الاختبارات"], w: 10 },
  { k: "act", l: "الأنشطة", ic: "🎯", c: "#a16207", m: ["عدد الانشطه الكليه"], w: 10 },
];
const mval = (pairs, m) => { let s = 0, f = false; arr(pairs).forEach(([k, v]) => { const t = nn(k); if (m.m.some(x => t === x)) { s += +v || 0; f = true; } }); return f ? s : null; };
export function TStatTab({ api }) {
  const [S, setS] = useState(null), [Pv, setPv] = useState(null), [sort, setSort] = useState("idx"), [q, setQ] = useState(""), [sel, setSel] = useState(null), [msg, setMsg] = useState("");
  const load = async () => { const keys = Object.keys(obj(api.shallow ? await api.shallow(TS) : null)).filter(k => /^\d{4}-\d\d-\d\d$/.test(k)).sort(); if (!keys.length) { setS({}); return; } const last = keys[keys.length - 1]; const wk = keys.filter(k => k <= addD(last, -6)).pop() || (keys.length > 1 ? keys[0] : null);
    const [a, b] = await Promise.all([api.maGet(`${TS}/${last}`), wk ? api.maGet(`${TS}/${wk}`) : null]); setS({ ...obj(a), dk: last }); setPv(b ? { ...obj(b), dk: wk } : null); };
  useEffect(() => { load(); const iv = setInterval(load, 90000); return () => clearInterval(iv); }, []);
  const A = useMemo(() => { if (!S || !S.T) return null; const pv = {}; Object.values(obj(Pv && Pv.T)).forEach(t => { pv[nn(t.n)] = t; });
    const L = Object.values(obj(S.T)).map(t => { const v = {}; MET.forEach(m => { v[m.k] = mval(t.tot, m) || 0; }); const o = pv[nn(t.n)]; const dv = {}; if (o) MET.forEach(m => { dv[m.k] = v[m.k] - (mval(o.tot, m) || 0); }); return { n: t.n, subs: arr(t.subs), tot: arr(t.tot), v, dv: o ? dv : null, nSub: arr(t.subs).length }; }).filter(x => x.nSub > 0); if (!L.length) return null;
    const mx = {}; MET.forEach(m => { mx[m.k] = Math.max(1, ...L.map(x => x.v[m.k])); });
    L.forEach(x => { x.idx = Math.round(MET.reduce((a, m) => a + m.w * Math.min(1, x.v[m.k] / mx[m.k]), 0)); });
    const sum = {}; MET.forEach(m => { sum[m.k] = L.reduce((a, x) => a + x.v[m.k], 0); }); const dsum = Pv ? Object.fromEntries(MET.map(m => [m.k, L.reduce((a, x) => a + (x.dv ? x.dv[m.k] : 0), 0)])) : null;
    return { L, mx, sum, dsum }; }, [S, Pv]);
  const lvl = i => i >= 70 ? ["متميّز", "#15803d", "#dcfce7"] : i >= 45 ? ["جيد", "#0e7490", "#cffafe"] : i >= 20 ? ["متوسط", "#b45309", "#fef3c7"] : ["يحتاج دعماً", "#b91c1c", "#fee2e2"];
  const refresh = async () => { await api.maPut("school-rasd-cmd/tstat", Date.now()); setMsg("🔄 طُلب التحديث — يصل خلال دقيقتين إن كانت منصة مدرستي مفتوحة في حاسوب الإضافة"); setTimeout(() => setMsg(""), 8000); };
  if (!S) return <div className="en-c" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}><style>{CSS}</style>⏳ جارٍ التحميل…</div>;
  if (!A) return <div className="en"><style>{CSS}</style><div className="en-hero"><h3>📊 أداء المعلمين في «مدرستي»</h3><p>لم تصل بيانات بعد.</p></div><div className="en-c" style={{ lineHeight: 2, fontWeight: 700 }}>ثبّت إضافة «راصد مدرستي» ٣٫١ وافتح مدرستي — تُجلب «تقارير المعلمين» وحدها خلال دقيقة، أو اضغط <button className="en-b g" onClick={refresh}>🔄 تحديث الآن</button></div></div>;
  const vis = A.L.filter(x => !q || nn(x.n).includes(nn(q))).sort((a, b) => sort === "idx" ? b.idx - a.idx : (b.v[sort] - a.v[sort]) || b.idx - a.idx);
  const sm = MET.find(m => m.k === sort);
  const print = () => { const h = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير أداء المعلمين في منصة مدرستي</title><style>@page{size:A4 landscape;margin:10mm}body{font-family:Tajawal,'Segoe UI',Tahoma,sans-serif;direction:rtl;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid #c9a227;padding-bottom:6px;margin-bottom:8px;font-weight:800;font-size:12px;color:#0b2545}.hd img{height:56px}.hd .l{text-align:left}.tt{background:linear-gradient(135deg,#0b2545,#1e3a8a);color:#fde68a;border-radius:12px;padding:8px;text-align:center;font-weight:900;font-size:16px}.k{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}.k span{border:1.5px solid #e2e8f0;border-radius:10px;padding:4px 10px;font-weight:900;font-size:11.5px}table{width:100%;border-collapse:collapse;font-size:11px}th{background:#0b2545;color:#fff;padding:5px 3px}td{border:1px solid #d6dee8;padding:4px 3px;text-align:center}td.n{text-align:right;font-weight:800}tr:nth-child(even) td{background:#f8fafc}.sg{display:flex;justify-content:space-between;margin-top:20px;font-weight:900;color:#0b2545}</style></head><body>
    <div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة<br>${esc(api.school || "")}</div><div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div><div class="l">العام الدراسي ١٤٤٨هـ<br>بيانات ${hij(S.dk)}</div></div>
    <div class="tt">تقرير أداء المعلمين في منصة «مدرستي»</div><div class="k">${MET.map(m => `<span>${m.l}: ${ar(A.sum[m.k])}</span>`).join("")}</div>
    <table><thead><tr><th>م</th><th>المعلم</th><th>المقررات</th>${MET.map(m => `<th>${m.l}</th>`).join("")}<th>المؤشر</th><th>المستوى</th></tr></thead><tbody>${A.L.slice().sort((a, b) => b.idx - a.idx).map((x, i) => `<tr><td>${ar(i + 1)}</td><td class="n">${esc(x.n)}</td><td>${ar(x.nSub)}</td>${MET.map(m => `<td>${ar(x.v[m.k])}</td>`).join("")}<td><b>${ar(x.idx)}</b></td><td style="color:${lvl(x.idx)[1]};font-weight:900">${lvl(x.idx)[0]}</td></tr>`).join("")}</tbody></table>
    <div class="sg"><span>وكيل الشؤون التعليمية: ................................</span><span>مدير المدرسة: ${esc(api.principal || "................................")}</span></div></body></html>`; api.print(h); };
  if (sel) { const x = A.L.find(t => t.n === sel); if (x) { const l = lvl(x.idx); return <div className="en"><style>{CSS}</style><div><button className="en-b" onClick={() => setSel(null)}>→ رجوع لكل المعلمين</button></div>
    <div className="en-hero"><div style={{ display: "flex", gap: 10, alignItems: "center" }}><Av n={x.n} /><div style={{ flex: 1 }}><h3>{x.n}</h3><p>{ar(x.nSub)} مقرراً • مؤشر الأداء {ar(x.idx)} • {l[0]}</p></div></div>
      <div className="en-k">{MET.map(m => <div key={m.k}><b>{ar(x.v[m.k])}</b><small>{m.ic} {m.l}{x.dv && x.dv[m.k] ? ` (${x.dv[m.k] > 0 ? "+" : ""}${ar(x.dv[m.k])} أسبوعياً)` : ""}</small></div>)}</div></div>
    {x.subs.map((s, i) => <div key={i} className="en-c"><div className="en-h">📘 {s.s.split(" - ").slice(1).filter(t => !/مقررات العام/.test(t)).join(" • ")}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 6 }}>{arr(s.v).map(([k, v]) => <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 6, background: +v ? "#f5f3ff" : "#f8fafc", border: "1px solid #ede9fe", borderRadius: 10, padding: "6px 9px", fontWeight: 800, fontSize: 12.5 }}><span style={{ color: "#475569" }}>{k}</span><b style={{ color: +v ? "#5b21b6" : "#94a3b8" }}>{ar(v)}</b></div>)}</div></div>)}</div>; } }
  return <div className="en"><style>{CSS}</style>
    <div className="en-hero"><h3>📊 أداء المعلمين في منصة «مدرستي»</h3><p>من «تقرير المعلم» في مدرستي مباشرة لكل المعلمين • آخر تحديث {hij(S.dk)} {tmS(S.at)} • {ar(S.ok || A.L.length)} معلماً{Pv ? ` • التغيّر مقارنة بـ ${hij(Pv.dk)}` : ""}</p>
      <div className="en-k">{MET.map(m => <div key={m.k}><b>{ar(A.sum[m.k])}</b><small>{m.ic} {m.l}{A.dsum && A.dsum[m.k] ? <span style={{ color: "#86efac" }}> +{ar(A.dsum[m.k])}</span> : ""}</small></div>)}</div></div>
    {msg && <div className="en-c" style={{ background: "#f0fdf4", color: "#166534", fontWeight: 900 }}>{msg}</div>}
    <div className="en-c" style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
      <input className="en-in" style={{ flex: "1 1 160px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 بحث باسم المعلم" />
      <span style={{ fontWeight: 800, color: "#64748b", fontSize: 12.5 }}>ترتيب حسب:</span>
      {[["idx", "⭐ المؤشر العام"], ...MET.map(m => [m.k, `${m.ic} ${m.l}`])].map(([k, l]) => <button key={k} className={`en-b ${sort === k ? "on" : ""}`} onClick={() => setSort(k)}>{l}</button>)}
      <span style={{ flex: 1 }} /><button className="en-b" onClick={refresh}>🔄 تحديث الآن</button><button className="en-b g" onClick={print}>🖨️ طباعة التقرير</button></div>
    <div className="en-c"><div className="en-h">{sm ? `${sm.ic} ترتيب المعلمين في «${sm.l}»` : "⭐ ترتيب المعلمين في المؤشر العام"} <small style={{ color: "#94a3b8" }}>(المؤشر: الإثراءات ٢٥٪ • غير المتزامنة ٢٠٪ • الواجبات ١٥٪ • المصحح ١٥٪ • الاختبارات ١٠٪ • الأنشطة ١٠٪ • المتزامنة ٥٪ — نسبةً لأعلى معلم)</small></div>
      <div style={{ display: "grid", gap: 5 }}>{vis.map((x, i) => { const v = sm ? x.v[sm.k] : x.idx, M = sm ? A.mx[sm.k] : 100; const l = lvl(x.idx); return <div key={x.n} onClick={() => setSel(x.n)} style={{ cursor: "pointer", display: "grid", gridTemplateColumns: "26px minmax(120px,230px) 1fr 70px", gap: 8, alignItems: "center", fontWeight: 800, fontSize: 13 }}>
        <span style={{ color: "#94a3b8", textAlign: "center" }}>{ar(i + 1)}</span><span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.n}</span>
        <div style={{ height: 14, borderRadius: 99, background: "#eef2f7", overflow: "hidden" }}><i style={{ display: "block", height: "100%", width: `${Math.max(2, v / M * 100)}%`, borderRadius: 99, background: sm ? sm.c : `linear-gradient(90deg,${l[1]},#c9a227)` }} /></div>
        <b style={{ color: sm ? sm.c : l[1], textAlign: "left" }}>{ar(v)}{!sm ? "" : x.dv && x.dv[sm.k] ? <small style={{ color: "#15803d" }}> +{ar(x.dv[sm.k])}</small> : ""}</b></div>; })}</div></div>
    <div className="en-c" style={{ overflowX: "auto" }}><div className="en-h">📋 الجدول التفصيلي <small style={{ color: "#94a3b8" }}>اضغط اسم المعلم لعرض مقرراته</small></div>
      <table className="en-t"><thead><tr><th>م</th><th style={{ textAlign: "right" }}>المعلم</th><th>المقررات</th>{MET.map(m => <th key={m.k}>{m.ic} {m.l}</th>)}<th>المؤشر</th><th>المستوى</th></tr></thead>
        <tbody>{vis.map((x, i) => { const l = lvl(x.idx); return <tr key={x.n} style={{ cursor: "pointer" }} onClick={() => setSel(x.n)}><td>{ar(i + 1)}</td><td className="n"><span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><Av n={x.n} />{x.n}</span></td><td>{ar(x.nSub)}</td>
          {MET.map(m => { const v = x.v[m.k]; const z = v === 0; return <td key={m.k} style={{ color: z ? "#dc2626" : "#0b2545", background: z ? "#fef2f2" : v === A.mx[m.k] ? "#fef9c3" : undefined }}>{ar(v)}{x.dv && x.dv[m.k] > 0 ? <small style={{ color: "#15803d", display: "block", fontSize: 10.5 }}>+{ar(x.dv[m.k])}</small> : null}</td>; })}
          <td><b>{ar(x.idx)}</b></td><td><span className="en-tag" style={{ background: l[2], color: l[1] }}>{l[0]}</span></td></tr>; })}</tbody></table>
      <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginTop: 8 }}>🟨 الأعلى في المدرسة • 🟥 صفر — يحتاج متابعة. الأرقام تراكمية للفصل الدراسي كما في «تقرير المعلم» بمنصة مدرستي.</div></div>
  </div>;
}
