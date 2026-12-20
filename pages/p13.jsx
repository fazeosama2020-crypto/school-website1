// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { ASM_ST, CV_SIG, DB, DEFAULT_TEACHERS_WITH_IDS, EvalFeedbackDisplay, FIREBASE_URL, GdIco, HDR_MGR, HD_CFG, HD_KIND, HD_NODE, HD_OBJ, HD_OBK, HD_T, HFX_CM, HFX_SCHOOL, LOGO_URL, MA_ROSTER, PERFORMANCE_DOMAINS, PERF_RATINGS, PNX_CSS, PT_ROLE_LBL, PageVisitorCounter, PnxEv, SCHOOL_LOGO, SCW, SDX_SCHOOL, SP, SVX_DONE, SVX_G, SVX_LETTERS, SVX_META, SVX_NODE, SVX_RESP, SVX_THEMES, SdxCount, SurveyBuilder, SurveyRespond, TT_ACK, TT_NODE, TT_ORD, TeacherTtNotes, asmHij, attEff, attHdMap, buildAndPrintEvalForm, cvMatch, cvNorm, cx, fbPatch, gregorianToHijri, hdDur, hdHM, hfxCmList, inHdr, inOpen, inSig, licNormId, loadXLSX, maAr, maArr, maClassName, maDate, maDay, maGet, maHijri, maKey, maWorkDay, maOff, maPut, mlFmtT, pnxAt, pnxCompute, pnxLoad, pnxRT, pnxReportHTML, printWindow, ptEsc, ptLinkLegacy, ptObj, ptStaffLogin, readFileAsync, scLvl, spxDoc, spxHB, spxPage, spxRange, sttFindMe, stuHash, svNorm, svxBg, svxCol, svxE, svxFontHref, svxL, svxLblOf, svxNew, svxNid, svxNorm, svxSan, svxScale, tchScores, ttClean, ttFresh, ttRk, ttTKey, usePnxLive, waUrl } from "../App.jsx";

const SVX_FONTS = [["Cairo", "القاهرة — Cairo"], ["Tajawal", "تجوال — Tajawal"], ["Almarai", "المراعي — Almarai"], ["IBM Plex Sans Arabic", "آي بي إم بلكس"], ["Readex Pro", "ريدكس برو"], ["Noto Kufi Arabic", "نوتو كوفي"], ["El Messiri", "المسيري"], ["Amiri", "أميري (نسخ)"], ["Lalezar", "لاله‌زار (عناوين)"]];

const SVX_BG = [["soft", "ناعم"], ["grad", "تدرج"], ["dots", "نقاط"], ["waves", "أمواج"], ["plain", "سادة"]];

const SVX_STICKERS = ["🌟", "⭐", "✨", "🎯", "📚", "✏️", "🎓", "🏆", "💡", "📊", "📝", "❤️", "👍", "🙌", "🌱", "🌸", "🌈", "☀️", "🇸🇦", "🕌", "📣", "🎉", "🧠", "🤝", "💬", "📌", "🔔", "✅", "🎨", "🌍"];

const SVX_LBLS = [["ar", "أ ب ج د"], ["num", "١ ٢ ٣"], ["en", "A B C"], ["none", "بدون"]];

const SVX_PRESETS = [["موافقة خماسي", ["أوافق بشدة", "أوافق", "محايد", "لا أوافق", "لا أوافق بشدة"]], ["موافقة ثلاثي", ["موافق", "محايد", "غير موافق"]], ["تكرار", ["دائماً", "غالباً", "أحياناً", "نادراً", "أبداً"]], ["تقدير", ["ممتاز", "جيد جداً", "جيد", "مقبول", "ضعيف"]], ["درجة", ["بدرجة كبيرة جداً", "بدرجة كبيرة", "بدرجة متوسطة", "بدرجة قليلة", "بدرجة قليلة جداً"]], ["رضا", ["راضٍ جداً", "راضٍ", "محايد", "غير راضٍ", "غير راضٍ إطلاقاً"]], ["مستوى ثلاثي", ["مرتفع", "متوسط", "منخفض"]], ["نعم / أحياناً / لا", ["نعم", "أحياناً", "لا"]], ["رباعي", ["أوافق بشدة", "أوافق", "لا أوافق", "لا أوافق بشدة"]]];

const SVX_QT = {
  likert: { l: "مقياس متدرّج (ليكرت)", ic: "📊" }, stars: { l: "تقييم بالنجوم (١–٥)", ic: "⭐" }, yesno: { l: "نعم / لا", ic: "✅" },
  single: { l: "اختيار واحد", ic: "🔘" }, multi: { l: "اختيار متعدد", ic: "☑️" }, nps: { l: "مقياس من ٠ إلى ١٠", ic: "🔢" },
  text: { l: "إجابة قصيرة", ic: "✏️" }, long: { l: "إجابة مفصلة", ic: "📝" }, section: { l: "عنوان قسم", ic: "📂" },
};

const SVX_TARGETS = ["معلمون", "طلاب", "أولياء أمور", "إداريون", "أخرى"];

function svxImg(file, max = 1100, q = .8) {
  return new Promise((res, rej) => { if (!file || !/^image\//.test(file.type)) return rej(new Error("type")); const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const g = c.getContext("2d"); g.fillStyle = "#fff"; if (!/png|gif|webp/.test(file.type)) g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL(/png|gif|webp/.test(file.type) ? "image/png" : "image/jpeg", q)); }; im.onerror = rej; im.src = fr.result; }; fr.onerror = rej; fr.readAsDataURL(file); });
}

async function svxSaveDoc(d) { const meta = { id: d.id, title: d.title, c: d.theme.c, c2: d.theme.c2, status: d.status, nq: d.qs.filter(q => q.t !== "section").length, targets: d.targets, at: Date.now(), cover: d.cover ? 1 : 0, endAt: d.endAt || "", v: { t: !!(d.ask && d.ask.vt), p: !!(d.ask && d.ask.vp) } }; const a = await maPut(`${SVX_NODE}/${d.id}`, { ...d, at: Date.now() }); const b = await maPut(`${SVX_META}/${d.id}`, meta); return a && b; }

const svxRespList = async id => maArr(await maGet(`${SVX_RESP}/${id}`)).filter(r => r && r.a);

const svxLink = (id, g) => { const q = `?svx=${id}${g ? "&g=" + g : ""}`; try { return `${window.location.origin}${window.location.pathname}${q}`; } catch { return q; } };

const SVX_GL = { "": ["🔗", "الرابط العام"], t: ["👨‍🏫", "رابط المعلمين"], p: ["👪", "رابط أولياء الأمور"] };

function svxParseDocx(XLSX, buf, DP) {
  const zip = XLSX.CFB.read(new Uint8Array(buf), { type: "array" });
  const get = p => { const f = XLSX.CFB.find(zip, p) || XLSX.CFB.find(zip, "/" + p); if (!f || !f.content) return ""; return new TextDecoder("utf-8").decode(f.content instanceof Uint8Array ? f.content : new Uint8Array(f.content)); };
  const xml = get("word/document.xml"); if (!xml) throw new Error("nodoc");
  const P = DP || DOMParser; const X = s => new P().parseFromString(s, "text/xml");
  const kids = n => Array.from(n.childNodes || []).filter(c => c.nodeType === 1);
  const at = (n, a) => n && (n.getAttribute("w:" + a) || n.getAttribute(a)) || "";
  // أسماء الأنماط (معرّف النمط قد يكون معرّباً مثل «1» أو «a3»)
  const sty = {}; try { const sd = X(get("word/styles.xml")); Array.from(sd.getElementsByTagName("w:style")).forEach(s => { const nm = s.getElementsByTagName("w:name")[0]; sty[at(s, "styleId")] = String(at(nm, "val") || "").toLowerCase(); }); } catch {}
  let meta = {}; try { const cx = get("docProps/custom.xml"); if (cx) Array.from(X(cx).getElementsByTagName("property")).forEach(p => { if (p.getAttribute("name") === "svx") { const j = JSON.parse(p.textContent); if (j && typeof j === "object") meta = j; } }); } catch {}
  const txt = n => { let s = ""; const w = e => kids(e).forEach(c => { const m = c.nodeName; if (m === "w:t") s += c.textContent; else if (m === "w:tab") s += " "; else if (m === "w:br" || m === "w:cr") s += "\n"; else if (m === "w:sym") s += "☐"; else if (m === "w:delText" || m === "w:instrText" || m === "w:rPr" || m === "w:pPr") {} else w(c); }); w(n); return s.replace(/[ \t ‏‎]+/g, " ").replace(/ *\n */g, "\n").trim(); };
  const pst = p => { const pp = kids(p).find(c => c.nodeName === "w:pPr"); const ps = pp && kids(pp).find(c => c.nodeName === "w:pStyle"); const id = ps ? at(ps, "val") : ""; const nm = sty[id] || id.toLowerCase(); const ol = pp && kids(pp).find(c => c.nodeName === "w:outlineLvl"); return { nm, ol: ol ? +at(ol, "val") : -1, num: !!(pp && kids(pp).some(c => c.nodeName === "w:numPr")) }; };
  // تسطيح الجسم: فقرات وجداول (مع فك عناصر التحكم في المحتوى)
  const blocks = []; const flat = n => kids(n).forEach(c => { if (c.nodeName === "w:p") blocks.push({ k: "p", n: c }); else if (c.nodeName === "w:tbl") blocks.push({ k: "t", n: c }); else if (c.nodeName === "w:sdt" || c.nodeName === "w:sdtContent" || c.nodeName === "w:customXml") flat(c); });
  flat(X(xml).getElementsByTagName("w:body")[0]);
  const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const out = { title: "", sub: "", intro: [], qs: [], thanks: "", skipped: 0, meta };
  const ST = /العبار|السؤال|الأسئلة|الاسئلة|البند|البنود|الفقر|المؤشر|المعيار|الممارس|المحتوى|الموضوع|النص/;
  const SEC = /^(المحور|محور|المجال|مجال|القسم|قسم|الجزء|البعد|بعد|الوحدة)\b|^(المحور|المجال|القسم|الجزء|البعد)\s/;
  const MK = /(\(\s*\)|\[\s*\]|[☐□▢○◯◻⬜❑❏◦⚪⬭☑✅])/;
  const DOTS = /^[\.…_ـ\-–\s·]{5,}$/;
  const clean = s => s.replace(/^\s*[\(\[]?[\d٠-٩]+\s*[\)\]\.\-–:|ـ]\s*/, "").trim();
  const ORD = /^(أول|ثاني|ثالث|رابع|خامس|سادس|سابع|ثامن|تاسع|عاشر)[اًٌُ]*\s*[:：\-–]/;
  const HDR = /^(المملكة العربية السعودية|وزارة التعليم|الإدارة العامة|إدارة التعليم|مكتب التعليم)|^(مدرسة|متوسطة|ثانوية|ابتدائية|مدارس)\s/;
  const MUL = /\(?\s*(يمكن|يمكنك|بإمكانك)? ?(اختيار|تحديد) أكثر من (إجابة|خيار|اختيار)\s*\)?\s*[:：]?/;
  const OTH = /^(أخرى|اخرى|أسباب أخرى|غير ذلك|أخرى تذكر|أخرى \(تذكر\))|[\.…_ـ]{3,}\s*$/;
  let cur = null, seen = false;
  const yn = o => o.length === 2 && /^نعم$/.test(o[0].trim()) && /^لا$/.test(o[1].trim());
  const fin = () => { if (!cur) return; const q = cur; cur = null; if (q.weak && !q.opts.length && !q.lines && !q.stars && !q.nps) { const ls = lastSec(); if (ls) ls.desc = ls.desc ? ls.desc + " " + q.text : q.text; return; }
    const multi = q.multi || /أكثر من (إجابة|خيار|اختيار)|اختر ما ينطبق|يمكنك اختيار|حدد كل/.test(q.text);
    let oth = -1; q.opts = q.opts.map((o, i) => { if (OTH.test(o)) { oth = i; return o.replace(/[\s:：]*[\.…_ـ]{3,}\s*$/, "").replace(/[:：]\s*$/, "").trim() || "أخرى"; } return o; }).filter(Boolean);
    let t = q.stars ? "stars" : q.nps ? "nps" : q.opts.length >= 2 ? (yn(q.opts) ? "yesno" : multi ? "multi" : "single") : q.lines ? (q.lines >= 2 ? "long" : "text") : /[:：]$/.test(q.text) ? "text" : "long";
    out.qs.push({ id: id(), t, text: q.text.replace(/\s*[:：]$/, ""), req: !(t === "text" || t === "long"), opts: t === "single" || t === "multi" ? q.opts : [], ...(q.desc ? { desc: q.desc } : {}), ...((t === "single" || t === "multi") && oth >= 0 ? { oth } : {}) }); };
  const splitOpts = s => s.replace(MUL, " ").split(MK).map(x => x.trim()).filter(x => x && !MK.test(x) && x !== ")" && x !== "(");
  const lastSec = () => { const q = out.qs[out.qs.length - 1]; return q && q.t === "section" ? q : null; };
  for (const b of blocks) {
    if (b.k === "t") { if (cur && !cur.opts.length && !cur.lines && !cur.stars && !cur.nps) { const ls = lastSec(); if (ls) { ls.desc = ls.desc ? ls.desc + " " + cur.text : cur.text; cur = null; } } fin();
      const rows = Array.from(b.n.getElementsByTagName("w:tr")).filter(r => r.parentNode === b.n).map(r => kids(r).filter(c => c.nodeName === "w:tc").map(tc => { const pr = kids(tc).find(c => c.nodeName === "w:tcPr"); const gs = pr && kids(pr).find(c => c.nodeName === "w:gridSpan"); return { t: kids(tc).filter(c => c.nodeName === "w:p" || c.nodeName === "w:tbl").map(txt).join(" ").replace(/\s+/g, " ").trim(), sp: gs ? +at(gs, "val") || 1 : 1 }; }));
      if (rows.length < 2) { out.skipped++; continue; }
      let hi = rows.findIndex(r => r.some(c => ST.test(c.t) && c.t.length < 40)); if (hi < 0 || hi > 2) { out.skipped++; continue; }
      const grid = r => { const g = []; r.forEach(c => { g.push(c.t); for (let i = 1; i < c.sp; i++) g.push(null); }); return g; };
      const H = grid(rows[hi]); const si = H.findIndex(x => x && ST.test(x) && x.length < 40);
      let opts = H.slice(si + 1).filter(x => x && !/^(ملاحظات|الملاحظات|ملاحظة|الشواهد|التعليق)$/.test(x.trim()));
      if (opts.length === 1 && /الإجابة|الاجابة|الرأي|الرد|التوضيح/.test(opts[0])) opts = [];
      const nCol = H.length;
      seen = true;
      for (const r of rows.slice(hi + 1)) {
        const g = grid(r); const full = r.length === 1 || (r[0] && r[0].sp >= nCol - 1);
        if (full) { const t = r.map(c => c.t).join(" ").trim(); if (t) out.qs.push({ id: id(), t: "section", text: t.replace(/^📂\s*/, ""), desc: "" }); continue; }
        let t = String(g[si] || "").trim(); if (!t || ST.test(t) && t.length < 12) continue;
        const rev = /\(\s*[-–]\s*\)\s*$|\(?\s*عكسية\s*\)?\s*$/.test(t); t = t.replace(/\s*\(\s*[-–]\s*\)\s*$|\s*\(?\s*عكسية\s*\)?\s*$/, "").trim();
        const q = { id: id(), text: t, req: true };
        if (!opts.length) out.qs.push({ ...q, t: "long", req: false, opts: [] });
        else if (yn(opts)) out.qs.push({ ...q, t: "yesno", opts: [] });
        else out.qs.push({ ...q, t: "likert", opts: opts.slice(), ...(rev ? { rev: true } : {}) });
      }
      continue; }
    const s = pst(b.n), t = txt(b.n); if (!t) continue;
    if (/^title$|^العنوان$/.test(s.nm) && !out.title) { out.title = t; continue; }
    if (/subtitle|عنوان فرعي/.test(s.nm) && !out.sub) { out.sub = t; continue; }
    if (!seen && HDR.test(t) && !/استبان|استبيان|استطلاع/.test(t)) { out.hdr = (out.hdr ? out.hdr + " • " : "") + t; continue; }
    if (!seen && out.title && !/استبان|استبيان|استطلاع/.test(out.title) && /استبان|استبيان|استطلاع/.test(t) && t.length < 160) { out.intro.unshift(out.title); out.title = t; continue; }
    if (/^heading [1-3]$|^عنوان [1-3]$/.test(s.nm) || (s.ol >= 0 && s.ol <= 2) || ((SEC.test(t) || ORD.test(t)) && t.length < 120 && !/[؟?]$/.test(t))) { if (!out.title && !seen && !SEC.test(t)) { out.title = t; continue; } fin(); seen = true; out.qs.push({ id: id(), t: "section", text: t.replace(/^📂\s*/, ""), desc: "" }); continue; }
    if (MK.test(t.slice(0, 3)) || (cur && MK.test(t) && splitOpts(t).length >= 2)) { if (cur) { cur.opts.push(...splitOpts(t)); if (MUL.test(t)) cur.multi = true; cur.weak = false; } continue; }
    if (DOTS.test(t)) { if (cur) { cur.lines++; cur.weak = false; } continue; }
    if (/^[⭐★☆✩\s]{5,}/.test(t)) { if (cur) cur.stars = true; continue; }
    if (/^0\s+1\s+2\s+3/.test(t.replace(/[٠-٩]/g, x => "٠١٢٣٤٥٦٧٨٩".indexOf(x)))) { if (cur) cur.nps = true; continue; }
    const isQ = /[؟?]\s*(\(.*\))?$/.test(t) || /^[\(\[]?[\d٠-٩]+\s*[\)\]\.\-–]/.test(t) || s.num || (seen && /[:：]$/.test(t) && t.length < 160);
    if (!out.title && !seen) { out.title = t; continue; }
    if (isQ && (seen || /[؟?]/.test(t))) { fin(); seen = true; cur = { text: clean(t), opts: [], lines: 0 }; continue; }
    if (/^(شكر|نشكر|نشكركم|شاكرين|مع خالص|وتقبلوا)/.test(t) && seen) { fin(); out.thanks = out.thanks || t.replace(/^🌟\s*/, ""); continue; }
    if (!seen) { out.intro.push(t); continue; }
    if (cur && !cur.opts.length && !cur.lines) { cur.desc = (cur.desc ? cur.desc + " " : "") + t; continue; }
    fin(); cur = { text: clean(t).replace(/\s*[:：]$/, ""), opts: [], lines: 0, weak: true };
  }
  fin();
  return out;
}

async function svxImportDocx(file) {
  if (!file || !/\.docx$/i.test(file.name)) throw new Error("type");
  const XLSX = await loadXLSX(); const r = svxParseDocx(XLSX, await file.arrayBuffer());
  const m = r.meta || {}; const base = svxNew(); const qs = r.qs.filter(q => q.t !== "section" || q.text);
  const intro = r.intro.length ? r.intro.map((t, i) => `<div>${i === 0 && r.intro.length > 1 && t.length < 90 ? `<b>${svxE(t)}</b>` : svxE(t)}</div>`).join("") : base.intro;
  const all = [r.title, r.sub, ...r.intro].join(" "); const tg = maArr(m.targets).filter(t => SVX_TARGETS.includes(t)); if (!tg.length) { if (/المعلم|معلمين|المعلمين|زميل/.test(all)) tg.push("معلمون"); if (/أولياء الأمور|ولي الأمر|ولي أمر|الأسرة|الأب \/ الأم/.test(all)) tg.push("أولياء أمور"); if (/الطلاب الأعزاء|عزيزي الطالب/.test(all)) tg.push("طلاب"); }
  const par = !m.theme && tg.length === 1 && tg[0] === "أولياء أمور"; const anon = /لا يُ?طلب (تدوين |كتابة |ذكر )?الاسم|دون (ذكر|كتابة) الاسم/.test(all);
  const d = svxNorm({ ...base, title: m.title || r.title || file.name.replace(/\.docx$/i, ""), sub: m.sub || r.sub || "", intro, qs, targets: tg, theme: { ...base.theme, ...(par ? { c: "#0f766e", c2: "#c08a1e" } : {}), ...(m.theme && typeof m.theme === "object" ? m.theme : {}) }, ask: { ...base.ask, grp: tg.length > 1, ...(anon ? { name: "none" } : {}), ...(m.ask && typeof m.ask === "object" ? m.ask : {}) }, thanks: m.thanks || r.thanks || base.thanks, src: "docx" });
  return { d, r, n: qs.filter(q => q.t !== "section").length, ns: qs.filter(q => q.t === "section").length };
}

function SvxRich({ value, onChange, c = "#1e3a8a", minH = 120 }) {
  const ref = useRef(null); const last = useRef(value);
  useEffect(() => { if (ref.current && value !== last.current) { ref.current.innerHTML = value || ""; last.current = value; } }, [value]);
  useEffect(() => { if (ref.current) ref.current.innerHTML = value || ""; }, []);
  const ex = (cmd, v) => { try { document.execCommand("styleWithCSS", false, true); document.execCommand(cmd, false, v); } catch {} emit(); ref.current && ref.current.focus(); };
  const emit = () => { if (!ref.current) return; const h = svxSan(ref.current.innerHTML); last.current = h; onChange(h); };
  const B = ({ cmd, v, t, children }) => <button type="button" title={t} onMouseDown={e => { e.preventDefault(); ex(cmd, v); }} style={{ minWidth: 32, height: 32, borderRadius: 8, border: "1px solid #e2e8f0", background: "#fff", cursor: "pointer", fontWeight: 900, fontFamily: "inherit", fontSize: 13 }}>{children}</button>;
  return <div style={{ border: "1.5px solid #e2e8f0", borderRadius: 14, overflow: "hidden", background: "#fff" }}>
    <div className="flex gap-1 flex-wrap items-center" style={{ padding: 6, background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
      <B cmd="bold" t="عريض"><b>B</b></B><B cmd="italic" t="مائل"><i>I</i></B><B cmd="underline" t="تحته خط"><u>U</u></B>
      <select title="حجم الخط" onChange={e => { ex("fontSize", e.target.value); e.target.value = ""; }} defaultValue="" style={{ height: 32, borderRadius: 8, border: "1px solid #e2e8f0", fontFamily: "inherit", fontWeight: 800 }}><option value="" disabled>الحجم</option><option value="2">صغير</option><option value="3">عادي</option><option value="4">متوسط</option><option value="5">كبير</option><option value="6">كبير جداً</option></select>
      <label title="لون النص" style={{ display: "inline-flex", alignItems: "center", gap: 2, height: 32, padding: "0 6px", border: "1px solid #e2e8f0", borderRadius: 8, background: "#fff", cursor: "pointer", fontWeight: 900 }}>🎨<input type="color" defaultValue={c} onChange={e => ex("foreColor", e.target.value)} style={{ width: 22, height: 22, border: "none", padding: 0, background: "none" }} /></label>
      <label title="تظليل" style={{ display: "inline-flex", alignItems: "center", gap: 2, height: 32, padding: "0 6px", border: "1px solid #e2e8f0", borderRadius: 8, background: "#fff", cursor: "pointer", fontWeight: 900 }}>🖍️<input type="color" defaultValue="#fef08a" onChange={e => ex("hiliteColor", e.target.value)} style={{ width: 22, height: 22, border: "none", padding: 0, background: "none" }} /></label>
      <B cmd="justifyRight" t="يمين">⇥</B><B cmd="justifyCenter" t="توسيط">≡</B><B cmd="justifyLeft" t="يسار">⇤</B>
      <B cmd="insertUnorderedList" t="قائمة">•</B><B cmd="insertOrderedList" t="قائمة مرقمة">١.</B>
      {[c, "#dc2626", "#15803d", "#d97706", "#0f172a"].map(x => <button key={x} type="button" title="لون سريع" onMouseDown={e => { e.preventDefault(); ex("foreColor", x); }} style={{ width: 20, height: 20, borderRadius: "50%", border: "2px solid #fff", boxShadow: "0 0 0 1px #cbd5e1", background: x, cursor: "pointer" }} />)}
      <B cmd="removeFormat" t="إزالة التنسيق">🧹</B>
    </div>
    <div ref={ref} contentEditable suppressContentEditableWarning onInput={emit} onBlur={emit} dir="rtl" style={{ minHeight: minH, padding: 12, outline: "none", lineHeight: 1.9, fontSize: 15 }} />
  </div>;
}

const SVX_LVL = m => m >= 4.2 ? ["عالية جداً", "#15803d"] : m >= 3.4 ? ["عالية", "#65a30d"] : m >= 2.6 ? ["متوسطة", "#ca8a04"] : m >= 1.8 ? ["منخفضة", "#ea580c"] : ["منخفضة جداً", "#dc2626"];

function svxAnalyze(d, R0, grp) {
  const R = grp ? R0.filter(r => (r.who && r.who.grp) === grp) : R0; const n = R.length;
  const val = (q, r) => { const v = r.a && r.a[q.id]; return v === undefined || v === null || v === "" ? undefined : v; };
  const sd = arr => { if (arr.length < 2) return 0; const m = arr.reduce((a, b) => a + b, 0) / arr.length; return Math.sqrt(arr.reduce((a, b) => a + (b - m) ** 2, 0) / (arr.length - 1)); };
  let sec = "عام"; const items = [];
  d.qs.forEach(q => { if (q.t === "section") { sec = q.text || "قسم"; return; } const vs = R.map(r => val(q, r)).filter(v => v !== undefined); const o = { q, sec, n: vs.length };
    if (q.t === "likert") { const S = svxScale(q), K = S.length, h = Math.floor(K / 2); const scr = v => { const x = 1 + 4 * (K - 1 - (+v)) / (K - 1); return q.rev ? 6 - x : x; }; o.scale = S; const vv = vs.filter(v => +v >= 0 && +v < K); const sc = vv.map(scr); o.cnt = S.map((_, i) => vv.filter(v => +v === i).length); o.mean = sc.length ? sc.reduce((a, b) => a + b, 0) / sc.length : null; o.sd = sd(sc); const sm = f => o.cnt.reduce((a, c, i) => a + (f(i) ? c : 0), 0); o.agree = vv.length ? 100 * sm(i => i < h) / vv.length : 0; o.neu = vv.length && K % 2 ? 100 * o.cnt[h] / vv.length : 0; o.dis = vv.length ? 100 * sm(i => i >= K - h) / vv.length : 0; o.pos = q.rev ? o.dis : o.agree; o.pct = o.mean === null ? null : 100 * (o.mean - 1) / 4; o.lvl = o.mean === null ? ["—", "#94a3b8"] : SVX_LVL(o.mean); o.scores = R.map(r => { const v = val(q, r); return v === undefined || +v < 0 || +v >= K ? undefined : scr(v); }); }
    else if (q.t === "stars") { o.cnt = [1, 2, 3, 4, 5].map(k => vs.filter(v => +v === k).length); o.mean = vs.length ? vs.reduce((a, b) => a + +b, 0) / vs.length : null; o.sd = sd(vs.map(Number)); o.pct = o.mean === null ? null : 100 * (o.mean - 1) / 4; o.lvl = o.mean === null ? ["—", "#94a3b8"] : SVX_LVL(o.mean); }
    else if (q.t === "nps") { const nv = vs.map(Number); o.mean = nv.length ? nv.reduce((a, b) => a + b, 0) / nv.length : null; o.cnt = [...Array(11)].map((_, k) => nv.filter(v => v === k).length); const pro = nv.filter(v => v >= 9).length, det = nv.filter(v => v <= 6).length; o.nps = nv.length ? Math.round(100 * (pro - det) / nv.length) : null; o.pro = pro; o.det = det; o.pas = nv.length - pro - det; o.pct = o.mean === null ? null : o.mean * 10; }
    else if (q.t === "yesno") { o.yes = vs.filter(v => v === "yes").length; o.no = vs.filter(v => v === "no").length; o.pct = vs.length ? 100 * o.yes / vs.length : null; }
    else if (q.t === "single" || q.t === "multi") { o.cnt = q.opts.map((_, i) => vs.filter(v => q.t === "single" ? +v === i : Array.isArray(v) && v.includes(i)).length); o.base = vs.length; o.otx = q.oth != null ? R.filter(r => { const v = r.a && r.a[q.id]; return q.t === "single" ? v === q.oth : Array.isArray(v) && v.includes(q.oth); }).map(r => String(r.a[q.id + "_o"] || "").trim()).filter(Boolean) : []; }
    else { o.txt = vs.map(String).filter(s => s.trim()); const W = {}; const stop = new Set(["في", "من", "على", "إلى", "الى", "عن", "أن", "ان", "و", "مع", "هذا", "هذه", "التي", "الذي", "كان", "لا", "ما", "او", "أو", "ثم", "كل", "قد", "هو", "هي", "تم", "يتم"]); o.txt.forEach(s => s.split(/[\s،,.؛!؟?:]+/).map(w => w.replace(/^(و|ال)/, "")).filter(w => w.length > 2 && !stop.has(w)).forEach(w => { W[w] = (W[w] || 0) + 1; })); o.words = Object.entries(W).sort((a, b) => b[1] - a[1]).slice(0, 14); }
    items.push(o); });
  const lk = items.filter(o => o.q.t === "likert" && o.mean !== null);
  const secs = [...new Set(items.filter(o => o.q.t === "likert").map(o => o.sec))].map(s => { const L = lk.filter(o => o.sec === s); const m = L.length ? L.reduce((a, o) => a + o.mean, 0) / L.length : null; return { s, n: L.length, mean: m, pct: m === null ? null : 100 * (m - 1) / 4, lvl: m === null ? ["—", "#94a3b8"] : SVX_LVL(m), agree: L.length ? L.reduce((a, o) => a + o.pos, 0) / L.length : 0 }; });
  const overall = lk.length ? lk.reduce((a, o) => a + o.mean, 0) / lk.length : null;
  // ثبات ألفا كرونباخ
  let alpha = null; const full = R.map((r, ri) => lk.map(o => o.scores[ri])).filter(row => row.every(v => v !== undefined));
  if (lk.length >= 2 && full.length >= 3) { const k = lk.length; const vi = lk.map((_, j) => sd(full.map(r => r[j])) ** 2); const vt = sd(full.map(r => r.reduce((a, b) => a + b, 0))) ** 2; alpha = vt ? (k / (k - 1)) * (1 - vi.reduce((a, b) => a + b, 0) / vt) : null; }
  const grps = {}; R0.forEach(r => { const g = (r.who && r.who.grp) || "غير محدد"; grps[g] = (grps[g] || 0) + 1; });
  const days = {}; R.forEach(r => { const k = maKey(new Date(r.at || 0)); days[k] = (days[k] || 0) + 1; });
  const ranked = lk.slice().sort((a, b) => b.mean - a.mean);
  return { n, items, lk, secs, overall, pct: overall === null ? null : 100 * (overall - 1) / 4, lvl: overall === null ? ["—", "#94a3b8"] : SVX_LVL(overall), alpha, alphaN: full.length, grps, days: Object.entries(days).sort(), ranked, strong: ranked.filter(o => o.mean >= 3.4).slice(0, 5), weak: ranked.slice().reverse().filter(o => o.mean < 3.4).slice(0, 5), agree: lk.length ? lk.reduce((a, o) => a + o.pos, 0) / lk.length : null };
}

const svxAlphaTxt = a => a === null ? "لا يكفي عدد الاستجابات لحسابه" : a >= .9 ? "ممتاز" : a >= .8 ? "جيد جداً" : a >= .7 ? "مقبول" : a >= .6 ? "ضعيف نسبياً" : "ضعيف";

const SVX_CSS = `.svx{font-family:'Cairo',sans-serif;color:#0f172a}.svx *{box-sizing:border-box}
.svx-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 14px 30px -26px rgba(15,23,42,.45);padding:14px}
.svx-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:12px;border:1px solid #e2e8f0;background:#fff;font-family:inherit;font-weight:800;font-size:13px;color:#334155;cursor:pointer;transition:all .15s;white-space:nowrap;text-decoration:none}
.svx-btn:hover{transform:translateY(-1px);box-shadow:0 8px 16px -10px rgba(15,23,42,.45)}.svx-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
.svx-btn.pri{color:#fff;border-color:transparent}.svx-btn.sm{padding:5px 10px;font-size:12px;border-radius:10px}.svx-btn.red{color:#dc2626;border-color:#fecaca;background:#fff5f5}.svx-btn.wa{background:#25d366;color:#fff;border:none}
.svx-inp{width:100%;height:40px;border-radius:12px;border:1.5px solid #e2e8f0;background:#f8fafc;padding:0 10px;font-family:inherit;font-size:14px;font-weight:700;outline:none}
.svx-inp:focus{border-color:#6366f1;background:#fff}
.svx-lbl{font-size:12.5px;font-weight:900;color:#475569;display:block;margin-bottom:4px}
.svx-tabs{display:flex;gap:4px;padding:5px;background:#eef2f7;border-radius:16px;flex-wrap:wrap}.svx-tab{flex:1;min-width:110px;padding:9px 10px;border:none;border-radius:12px;background:transparent;font-family:inherit;font-weight:900;font-size:13px;color:#475569;cursor:pointer}.svx-tab.on{background:#fff;color:#0f172a;box-shadow:0 6px 14px -10px rgba(15,23,42,.5)}
.svx-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:start}
.svx-pv{position:sticky;top:10px;max-height:calc(100vh - 20px);overflow:auto;border-radius:20px;border:1px solid #e2e8f0;box-shadow:0 20px 40px -30px rgba(15,23,42,.6)}
.svx-q{border:1.5px solid #e2e8f0;border-radius:16px;padding:12px;background:#fff;display:grid;gap:8px}
.svx-chip{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 10px;font-size:11.5px;font-weight:900;white-space:nowrap}
.svx-bar{height:12px;border-radius:99px;background:#eef2f7;overflow:hidden;display:flex}
@media (max-width:1000px){.svx-split{grid-template-columns:1fr}.svx-pv{position:static;max-height:none}}`;

// 👪 قالب جاهز: استبانة مجلس الآباء عن بُعد
function svxParentsMeet() {
  const b = svxNew(); const Q = (t, x) => ({ id: svxNid(), t, req: true, opts: [], ...x });
  const qYes = Q("yesno", { text: "هل ترغب في المشاركة في مجلس الآباء عن بُعد مع منسوبي مدرسة الأمير عبدالمجيد المتوسطة الأولى؟" });
  return { ...b, title: "مجلس الآباء عن بُعد — استطلاع رأي أولياء الأمور", sub: "يوم الاثنين ١٢ / ٧ / ١٤٤٨ هـ — شاركنا في تحديد الموعد والمحاور", dateH: "",
    intro: "<div><b>ولي الأمر الكريم، السلام عليكم ورحمة الله وبركاته،</b></div><div>انطلاقاً من إيماننا بأن <b>شراكتكم هي مفتاح نجاح أبنائنا</b>، تعقد مدرسة الأمير عبدالمجيد المتوسطة الأولى اجتماعاً بأولياء الأمور <b>عن بُعد</b> يوم <b>الاثنين ١٢ / ٧ / ١٤٤٨ هـ</b> بإذن الله، لمناقشة:</div><div>📊 مستوى الطلاب الدراسي وواقعهم خلال الفترة الماضية من خلال النتائج المرصودة في نظام نور وموقع المدرسة.</div><div>🎯 الاختبارات المركزية القادمة للصفوف الأول والثاني والثالث المتوسط، وكيف نستعد لها معاً.</div><div>ولأن رأيك يصنع الفرق، نرجو مشاركتنا في <b>وضع آلية هذا اللقاء</b> باختيار الوقت المناسب والمحاور التي تهمّك. لن يستغرق ذلك أكثر من <b>دقيقة واحدة</b> 🌷</div><div style=\"color:#b45309\"><b>📌 سيُعتمد الوقت الذي يحصل على أعلى نسبة تصويت.</b></div>",
    theme: { ...b.theme, c: "#0b2545", c2: "#c9a227", font: "Tajawal", bg: "soft" }, stickers: [{ id: svxNid(), e: "👪", x: 9, y: 22, s: 54, r: -8 }, { id: svxNid(), e: "🤝", x: 90, y: 12, s: 34, r: 10 }],
    targets: ["أولياء أمور"], ask: { name: "req", grp: false, cls: false, vt: false, vp: false, pick: true }, status: "open", multi: false,
    thanks: "شكراً لك ولي الأمر الكريم 🌟 وصل رأيك، وسنرسل لك رابط الاجتماع والموعد المعتمد قريباً بإذن الله.",
    qs: [qYes,
      Q("single", { text: "ما الوقت المناسب لك لحضور الاجتماع يوم الاثنين؟", desc: "📌 سيُعتمد الوقت الأعلى تصويتاً", opts: ["من الساعة ٥:٠٠ إلى ٦:٠٠ مساءً", "من الساعة ٦:٠٠ إلى ٧:٠٠ مساءً", "من الساعة ٧:٠٠ إلى ٨:٠٠ مساءً"], if: { id: qYes.id, v: "yes" } }),
      Q("multi", { text: "ما المحاور التي تتمنى مناقشتها مع المدرسة؟", desc: "اختر من ٣ إلى ٤ محاور", min: 3, max: 4, opts: ["مستوى الطلاب الدراسي", "الاختبارات المركزية", "نتائج الفترة الأولى والثانية", "الغياب والرصد في منصة مدرستي", "الالتزام بالزي المدرسي", "ضعف الدافعية وعدم المشاركة من الطلاب في الاختبارات", "ضعف المستوى الدراسي"], if: { id: qYes.id, v: "yes" } }),
      Q("long", { text: "محاور أو مقترحات أخرى تودّ طرحها (اختياري)", req: false, if: { id: qYes.id, v: "yes" } }),
      Q("long", { text: "إذا لم ترغب في المشاركة، نأمل ذكر الأسباب (اختياري)", req: false, if: { id: qYes.id, v: "no" } })] };
}

function SurveyStudio({ legacy }) {
  const [list, setList] = useState(null); const [cnt, setCnt] = useState({}); const [mode, setMode] = useState("list"); const [d, setD] = useState(null); const [tab, setTab] = useState("design"); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [dirty, setDirty] = useState(false);
  const [res, setRes] = useState(null); const [grp, setGrp] = useState(""); const [rk, setRk] = useState(0);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  const loadList = async () => { const m = ptObj(await maGet(SVX_META)); const L = Object.values(m).filter(x => x && x.id).sort((a, b) => (b.at || 0) - (a.at || 0)); setList(L); const c = {}; await Promise.all(L.map(async x => { try { const r = await fetch(`${FIREBASE_URL}/school/${SVX_RESP}/${x.id}.json?shallow=true`); const j = await r.json(); c[x.id] = j && typeof j === "object" ? Object.keys(j).length : 0; } catch { c[x.id] = 0; } })); setCnt(c); };
  useEffect(() => { loadList(); }, []);
  const open = async (id, to = "build") => { setBusy(true); const x = await maGet(`${SVX_NODE}/${id}`); setBusy(false); if (!x) { toast("⚠️ تعذّر فتح الاستبانة"); return; } setD(svxNorm(x)); setDirty(false); if (to === "res") { setRes(null); setGrp(""); setMode("res"); svxRespList(id).then(setRes); } else { setTab("design"); setMode("build"); } };
  useEffect(() => { if (mode === "res" && d) svxRespList(d.id).then(setRes); }, [rk]);
  const up = (patch) => { setD(x => ({ ...x, ...patch })); setDirty(true); };
  const upT = (patch) => { setD(x => ({ ...x, theme: { ...x.theme, ...patch } })); setDirty(true); };
  const upQ = (id, patch) => { setD(x => ({ ...x, qs: x.qs.map(q => q.id === id ? { ...q, ...patch } : q) })); setDirty(true); };
  const save = async (extra) => { const nd = { ...d, ...(extra || {}) }; setD(nd); setBusy(true); const ok = await svxSaveDoc(nd); setBusy(false); setDirty(false); toast(ok ? "✅ حُفظت الاستبانة" : "⚠️ حُفظت محلياً وستُرفع عند عودة الاتصال"); loadList(); };
  const del = async x => { if (!window.confirm(`حذف «${x.title}» وجميع إجاباتها نهائياً؟`)) return; await fbPatch({ [`${SVX_NODE}/${x.id}`]: null, [`${SVX_META}/${x.id}`]: null, [`${SVX_RESP}/${x.id}`]: null, [`${SVX_DONE}/${x.id}`]: null }); loadList(); toast("🗑️ حُذفت"); };
  const dup = async x => { const s = await maGet(`${SVX_NODE}/${x.id}`); if (!s) return; const n = { ...svxNorm(s), id: "v" + svxNid(), title: s.title + " (نسخة)", status: "draft" }; await svxSaveDoc(n); loadList(); toast("📄 تم إنشاء نسخة"); };
  const copy = (id, g) => { const l = svxLink(id, g); try { navigator.clipboard.writeText(l); toast(`${SVX_GL[g || ""][0]} نُسخ ${SVX_GL[g || ""][1]}`); } catch { window.prompt("انسخ الرابط:", l); } };
  const imp = async (f, append) => { if (!f) return; if (!/\.docx$/i.test(f.name)) { toast("⚠️ اختر ملف Word بصيغة ‎.docx (احفظ الملف من Word بصيغة مستند Word)"); return; } setBusy(true);
    try { const R = await svxImportDocx(f); if (!R.n) { toast("⚠️ لم يُعثر على أسئلة في الملف — راجع طريقة التجهيز"); setBusy(false); return; }
      if (append) { setD(x => ({ ...x, qs: [...x.qs, ...R.d.qs] })); setDirty(true); toast(`✅ أُضيف ${R.n} سؤالاً من الملف`); }
      else { setD(R.d); setTab("qs"); setMode("build"); setDirty(true); toast(`✅ استُوردت «${R.d.title}»: ${R.n} سؤالاً في ${R.ns} محاور — راجع ثم احفظ وانشر`); } }
    catch (e) { toast("⚠️ تعذّرت قراءة الملف — تأكد أنه ملف Word ‎.docx سليم"); }
    setBusy(false); };
  const pick = async (f, cb, max) => { try { const u = await svxImg(f, max); if (u.length > 900000) { toast("⚠️ الصورة كبيرة — اختر صورة أصغر"); return; } cb(u); } catch { toast("⚠️ ملف غير صالح"); } };

  if (mode === "legacy") return <div className="svx grid gap-3" dir="rtl"><style>{SVX_CSS}</style><button className="svx-btn" onClick={() => setMode("list")}>→ العودة إلى الاستوديو</button>{legacy}</div>;

  // ── القائمة
  if (mode === "list") return <div className="svx grid gap-3" dir="rtl"><style>{SVX_CSS}</style>
    <div style={{ borderRadius: 26, padding: "22px 24px", color: "#fff", background: "radial-gradient(120% 140% at 85% 0%,#8b5cf6 0%,#4338ca 45%,#1e1b4b 100%)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,.12) 1.5px,transparent 1.6px)", backgroundSize: "22px 22px" }} />
      <div className="flex items-center justify-between gap-3 flex-wrap" style={{ position: "relative" }}><div><div style={{ fontSize: 12.5, fontWeight: 800, color: "#c7d2fe" }}>تصميم • نشر • تحليل إحصائي • تقرير</div><h2 style={{ fontSize: 28, fontWeight: 900, margin: 0 }}>🎨 استوديو الاستبانات</h2><div style={{ fontSize: 13.5, fontWeight: 700, opacity: .85 }}>صمّم استبانتك بالألوان والخطوط والصور والملصقات، وشاركها برابط، واحصل على تحليل دقيق للنتائج</div></div>
        <div className="flex gap-2 flex-wrap"><button className="svx-btn" style={{ background: "#fbbf24", color: "#1e1b4b", border: "none", fontSize: 15, padding: "11px 18px" }} onClick={() => { setD(svxNew()); setTab("design"); setMode("build"); setDirty(true); }}>✍️ استبانة يدوية</button><button className="svx-btn" style={{ background: "#0b2545", color: "#fde68a", border: "1px solid #c9a227", fontSize: 15, padding: "11px 18px" }} onClick={async () => { const n = svxParentsMeet(); setD(n); setBusy(true); const ok = await svxSaveDoc(n); setBusy(false); loadList(); toast(ok ? "✅ أُنشئت استبانة مجلس الآباء ونُشرت — انسخ «رابط أولياء الأمور»" : "⚠️ تعذّر الحفظ — حاول مجدداً"); }}>👪 مجلس الآباء عن بُعد</button><label className="svx-btn" style={{ background: "#fff", color: "#4338ca", border: "none", fontSize: 15, padding: "11px 18px", cursor: "pointer" }}>{busy ? "⏳" : "📥"} استيراد من Word<input type="file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden onChange={e => { imp(e.target.files[0]); e.target.value = ""; }} /></label>{legacy && <button className="svx-btn" style={{ background: "rgba(255,255,255,.12)", color: "#fff", borderColor: "rgba(255,255,255,.3)" }} onClick={() => setMode("legacy")}>🗂️ الاستبيانات الورقية السابقة</button>}</div></div></div>
    <details className="svx-card"><summary style={{ cursor: "pointer", fontWeight: 900, color: "#4338ca" }}>📘 كيف أجهّز ملف Word ليُستورد استبانةً جاهزة؟</summary><div style={{ fontSize: 13, fontWeight: 700, color: "#334155", lineHeight: 2, marginTop: 6 }}>
      <div>١) <b>العنوان:</b> أول سطر في الملف (أو بنمط «العنوان»)، وما بعده حتى أول محور يصبح <b>المقدمة</b>.</div>
      <div>٢) <b>المحاور:</b> سطر يبدأ بـ «المحور / القسم / المجال» أو بنمط «عنوان 1»، والسطر الذي يليه وصفٌ له.</div>
      <div>٣) <b>العبارات:</b> جدول رأسه فيه «م | العبارة | …الخيارات» — أعمدة الرأس بعد «العبارة» تصبح خيارات المقياس كما كتبتها (موافق بشدة… أو دائماً… أو نعم/لا).</div>
      <div>٤) <b>سؤال اختيار:</b> سطر ينتهي بـ «؟» تليه الخيارات مسبوقة بـ ○ (اختيار واحد) أو ☐ / «يمكن اختيار أكثر من إجابة» (متعدد).</div>
      <div>٥) <b>سؤال مفتوح:</b> سطر ينتهي بـ «؟» أو «:» تليه أسطر نقاط ........ • <b>تقييم بالنجوم:</b> سطر ☆☆☆☆☆ بعد السؤال.</div>
      <div>٦) عبارة سلبية تُعكس درجتها: اكتب في آخرها «(-)». الجداول الأخرى (الترويسة والتعليمات) تُتجاهل تلقائياً.</div>
      <div style={{ color: "#4338ca" }}>💡 النماذج الجاهزة «استبانة المعلمين» و«استبانة أولياء الأمور» تحمل ألوانها وإعدادات التحقق، ويمكنك تعديل عباراتها في Word قبل الاستيراد.</div></div></details>
    {!list ? <div className="svx-card" style={{ textAlign: "center", padding: 30, fontWeight: 900 }}>⏳</div> : !list.length ? <div className="svx-card" style={{ textAlign: "center", padding: 40 }}><div style={{ fontSize: 50 }}>🎨</div><b style={{ fontSize: 17 }}>لا توجد استبانات بعد</b><div style={{ color: "#64748b", fontWeight: 700 }}>ابدأ بـ«استبانة يدوية» أو «استيراد من Word»</div></div> :
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 12 }}>{list.map(x => <div key={x.id} className="svx-card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ height: 92, background: `radial-gradient(120% 140% at 85% 0%,${x.c2} 0%,${x.c} 70%)`, color: "#fff", padding: "14px 16px", position: "relative" }}><span className="svx-chip" style={{ background: x.status === "open" ? "#22c55e" : x.status === "closed" ? "#ef4444" : "rgba(255,255,255,.25)", color: "#fff", position: "absolute", left: 12, top: 12 }}>{x.status === "open" ? "● منشورة" : x.status === "closed" ? "مغلقة" : "مسودة"}</span><div style={{ fontSize: 17, fontWeight: 900, lineHeight: 1.4, maxWidth: "80%" }}>{x.title}</div><div style={{ fontSize: 12, fontWeight: 700, opacity: .9 }}>❓ {x.nq} سؤال{x.targets && x.targets.length ? ` • 👥 ${maArr(x.targets).join("، ")}` : ""}</div></div>
        <div style={{ padding: 12 }}><div className="flex items-center gap-2 mb-2"><b style={{ fontSize: 26, color: x.c }}>{cnt[x.id] ?? "…"}</b><span style={{ fontWeight: 800, color: "#64748b" }}>استجابة</span></div>
          <div className="flex gap-1 flex-wrap"><button className="svx-btn sm pri" style={{ background: x.c }} onClick={() => open(x.id, "res")}>📊 النتائج</button><button className="svx-btn sm" onClick={() => open(x.id)}>✏️ تصميم</button>{x.status === "open" && <><button className="svx-btn sm" onClick={() => copy(x.id)}>🔗 الرابط</button>{x.v && x.v.t && <button className="svx-btn sm" title="رابط المعلمين (تحقق بالسجل المدني)" onClick={() => copy(x.id, "t")}>👨‍🏫</button>}{x.v && x.v.p && <button className="svx-btn sm" title="رابط أولياء الأمور (تحقق بهوية الابن)" onClick={() => copy(x.id, "p")}>👪</button>}<a className="svx-btn sm wa" target="_blank" rel="noreferrer" href={waUrl("", `📋 ${x.title}\nنأمل منكم المشاركة في الاستبانة عبر الرابط:\n${svxLink(x.id)}\n\nمع الشكر — ${SDX_SCHOOL}`)}>💬</a></>}<button className="svx-btn sm" onClick={() => dup(x)}>📄</button><button className="svx-btn sm red" onClick={() => del(x)}>🗑️</button></div></div>
      </div>)}</div>}
    {msg && <div style={{ position: "fixed", bottom: 22, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div>;

  // ── النتائج
  if (mode === "res") { const A = res ? svxAnalyze(d, res, grp) : null; const th = d.theme; const C = th.c;
    const Kp = ({ l, v, s, c }) => <div className="svx-card" style={{ padding: 12, textAlign: "center", borderTop: `4px solid ${c || C}` }}><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{l}</div><div style={{ fontSize: 26, fontWeight: 900, color: c || C }}>{v}</div><div style={{ fontSize: 11.5, fontWeight: 700, color: "#94a3b8" }}>{s}</div></div>;
    return <div className="svx grid gap-3" dir="rtl"><style>{SVX_CSS}</style>
      <div style={{ borderRadius: 24, padding: "18px 22px", color: "#fff", background: `radial-gradient(120% 140% at 85% 0%,${th.c2} 0%,${C} 60%)` }}><div className="flex items-center justify-between gap-2 flex-wrap"><div><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>📊 نتائج الاستبانة وتحليلها</div><h2 style={{ fontSize: 24, fontWeight: 900, margin: 0 }}>{d.title}</h2></div>
        <div className="flex gap-2 flex-wrap"><button className="svx-btn" onClick={() => setMode("list")}>→ القائمة</button><button className="svx-btn" onClick={() => setRk(x => x + 1)}>🔄 تحديث</button><button className="svx-btn" disabled={!A || !A.n} style={{ background: "#fbbf24", border: "none", color: "#1e1b4b" }} onClick={() => printWindow(svxReportHTML(d, res, grp))}>🖨️ التقرير الإحصائي PDF</button><button className="svx-btn" disabled={!res || !res.length} onClick={() => svxCSV(d, res)}>⬇️ Excel (CSV)</button></div></div></div>
      {!A ? <div className="svx-card" style={{ textAlign: "center", padding: 30, fontWeight: 900 }}>⏳</div> : <>
        {Object.keys(A.grps).length > 1 && <div className="flex gap-1 flex-wrap"><button className="svx-btn sm" style={!grp ? { background: C, color: "#fff" } : {}} onClick={() => setGrp("")}>الكل ({res.length})</button>{Object.entries(A.grps).map(([g, n]) => <button key={g} className="svx-btn sm" style={grp === g ? { background: C, color: "#fff" } : {}} onClick={() => setGrp(g)}>{g} ({n})</button>)}</div>}
        {!A.n ? <div className="svx-card" style={{ textAlign: "center", padding: 34 }}><div style={{ fontSize: 44 }}>📭</div><b>لا توجد استجابات بعد</b><div style={{ color: "#64748b", fontWeight: 700 }}>{d.status === "open" ? "شارك الرابط ليبدأ وصول الإجابات" : "انشر الاستبانة من صفحة التصميم أولاً"}</div></div> : <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 10 }}><Kp l="عدد الاستجابات" v={A.n} s={`${A.days.length} يوم استقبال`} /><Kp l="المتوسط العام" v={A.overall === null ? "—" : A.overall.toFixed(2)} s="من ٥" c={A.lvl[1]} /><Kp l="مستوى الموافقة" v={A.lvl[0]} s={A.pct === null ? "" : `${A.pct.toFixed(1)}٪ من الدرجة القصوى`} c={A.lvl[1]} /><Kp l="نسبة الموافقة" v={A.agree === null ? "—" : `${A.agree.toFixed(1)}٪`} s="اتجاه إيجابي (مع عكس السلبية)" c="#15803d" /><Kp l="ثبات ألفا كرونباخ" v={A.alpha === null ? "—" : A.alpha.toFixed(2)} s={svxAlphaTxt(A.alpha)} c="#7c3aed" /></div>
          {A.secs.length > 0 && <div className="svx-card"><b style={{ fontSize: 15, color: C }}>📂 المحاور</b>{A.secs.map(s => <div key={s.s} style={{ display: "grid", gridTemplateColumns: "minmax(0,200px) 1fr 70px 90px", gap: 10, alignItems: "center", margin: "8px 0", fontWeight: 800, fontSize: 13 }}><span>{s.s}</span><div className="svx-bar"><div style={{ width: `${s.pct || 0}%`, background: s.lvl[1] }} /></div><b style={{ color: s.lvl[1] }}>{s.mean === null ? "—" : s.mean.toFixed(2)}</b><span className="svx-chip" style={{ background: s.lvl[1] + "18", color: s.lvl[1] }}>{s.lvl[0]}</span></div>)}</div>}
          {(A.strong.length > 0 || A.weak.length > 0) && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 12 }}><div className="svx-card" style={{ background: "linear-gradient(180deg,#f0fdf4,#fff)" }}><b style={{ color: "#15803d" }}>💪 أبرز نقاط القوة</b>{A.strong.map(o => <div key={o.q.id} style={{ fontSize: 13, fontWeight: 700, margin: "6px 0" }}>✅ {o.q.text} <b style={{ color: "#15803d" }}>({o.mean.toFixed(2)})</b></div>)}{!A.strong.length && <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد عبارات بمستوى عالٍ</div>}</div><div className="svx-card" style={{ background: "linear-gradient(180deg,#fff7ed,#fff)" }}><b style={{ color: "#c2410c" }}>🎯 فرص التحسين</b>{A.weak.map(o => <div key={o.q.id} style={{ fontSize: 13, fontWeight: 700, margin: "6px 0" }}>⚠️ {o.q.text} <b style={{ color: "#c2410c" }}>({o.mean.toFixed(2)})</b></div>)}{!A.weak.length && <div style={{ color: "#15803d", fontWeight: 800 }}>🌟 جميع العبارات بمستوى عالٍ</div>}</div></div>}
          {A.items.map((o, i) => <div key={o.q.id} className="svx-card"><div className="flex items-start gap-2"><span className="svx-chip" style={{ background: C + "18", color: C }}>{SVX_QT[o.q.t].ic} {i + 1}</span><b style={{ flex: 1, fontSize: 14.5 }}>{o.q.text || "—"}{o.q.rev && <small style={{ color: "#7c3aed" }}> (عبارة عكسية)</small>}</b><small style={{ fontWeight: 800, color: "#64748b" }}>{o.n} إجابة</small></div>
            {o.q.t === "likert" && <div style={{ marginTop: 8 }}><div className="svx-bar" style={{ height: 26 }}>{o.cnt.map((c, k) => c ? <div key={k} title={`${o.scale[k]}: ${c}`} style={{ width: `${100 * c / o.n}%`, background: svxCol(o.cnt.length, k), color: "#fff", fontSize: 11, fontWeight: 900, display: "grid", placeItems: "center" }}>{Math.round(100 * c / o.n)}٪</div> : null)}</div><div className="flex gap-3 flex-wrap mt-2" style={{ fontSize: 12, fontWeight: 800 }}>{o.scale.map((l, k) => <span key={k}><i style={{ display: "inline-block", width: 9, height: 9, borderRadius: 3, background: svxCol(o.scale.length, k) }} /> {svxL(o.q, k) ? svxL(o.q, k) + ") " : ""}{l} {o.cnt[k]}</span>)}<span style={{ marginRight: "auto" }}>المتوسط <b style={{ color: o.lvl[1] }}>{o.mean === null ? "—" : o.mean.toFixed(2)}</b> • الانحراف {o.sd.toFixed(2)} • <b style={{ color: o.lvl[1] }}>{o.lvl[0]}</b></span></div></div>}
            {(o.q.t === "stars" || o.q.t === "nps") && <div className="flex items-end gap-2 mt-2" style={{ height: 110, direction: "ltr" }}>{o.cnt.map((c, k) => <div key={k} style={{ flex: 1, textAlign: "center" }}><div style={{ fontSize: 11, fontWeight: 900 }}>{c || ""}</div><div style={{ height: 4 + 76 * c / Math.max(1, ...o.cnt), background: C, opacity: .35 + .65 * c / Math.max(1, ...o.cnt), borderRadius: "8px 8px 3px 3px" }} /><div style={{ fontSize: 11.5, fontWeight: 800 }}>{o.q.t === "stars" ? "⭐" + (k + 1) : k}</div></div>)}</div>}
            {o.q.t === "stars" && <div style={{ fontSize: 12.5, fontWeight: 800, marginTop: 4 }}>المتوسط <b style={{ color: C }}>{o.mean === null ? "—" : o.mean.toFixed(2)} / ٥</b></div>}
            {o.q.t === "nps" && <div style={{ fontSize: 12.5, fontWeight: 800, marginTop: 4 }}>المتوسط {o.mean === null ? "—" : o.mean.toFixed(1)} • صافي التوصية <b style={{ color: o.nps >= 0 ? "#15803d" : "#dc2626" }}>{o.nps ?? "—"}</b> (مروّجون {o.pro} • محايدون {o.pas} • منتقدون {o.det})</div>}
            {o.q.t === "yesno" && <div className="svx-bar mt-2" style={{ height: 28 }}><div style={{ width: `${o.n ? 100 * o.yes / o.n : 0}%`, background: "#15803d", color: "#fff", fontWeight: 900, display: "grid", placeItems: "center", fontSize: 12 }}>نعم {o.yes} ({o.n ? Math.round(100 * o.yes / o.n) : 0}٪)</div><div style={{ width: `${o.n ? 100 * o.no / o.n : 0}%`, background: "#dc2626", color: "#fff", fontWeight: 900, display: "grid", placeItems: "center", fontSize: 12 }}>لا {o.no}</div></div>}
            {o.q.t === "single" && o.base > 0 && (() => { const mx = Math.max(...o.cnt); const w = o.cnt.map((c, k) => c === mx ? k : -1).filter(k => k >= 0); return <div className="mt-2" style={{ background: "#fef9c3", border: "1px solid #fde68a", borderRadius: 12, padding: "6px 12px", fontWeight: 900, fontSize: 13.5, color: "#854d0e" }}>🏆 الأعلى تصويتاً حتى الآن: {w.map(k => o.q.opts[k]).join(" • ")} — {mx} من {o.base} ({Math.round(100 * mx / o.base)}٪){w.length > 1 ? " (تعادل)" : ""}</div>; })()}
            {(o.q.t === "single" || o.q.t === "multi") && <div className="mt-2">{o.q.opts.map((op, k) => <div key={k} style={{ display: "grid", gridTemplateColumns: "minmax(0,220px) 1fr 80px", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800, margin: "4px 0" }}><span>{svxL(o.q, k) ? <b style={{ color: C }}>{svxL(o.q, k)}) </b> : null}{op}</span><div className="svx-bar"><div style={{ width: `${o.base ? 100 * o.cnt[k] / o.base : 0}%`, background: C }} /></div><b>{o.cnt[k]} ({o.base ? Math.round(100 * o.cnt[k] / o.base) : 0}٪)</b></div>)}{o.otx && o.otx.length > 0 && <div style={{ marginTop: 6, display: "grid", gap: 4, maxHeight: 180, overflow: "auto" }}><b style={{ fontSize: 12.5, color: C }}>✍️ ما كتبه المشاركون في «{o.q.opts[o.q.oth]}»:</b>{o.otx.map((t, k) => <div key={k} style={{ background: "#f8fafc", borderRadius: 10, padding: "5px 10px", fontSize: 13, fontWeight: 600 }}>💬 {t}</div>)}</div>}</div>}
            {(o.q.t === "text" || o.q.t === "long") && <div className="mt-2">{o.words.length > 0 && <div className="flex gap-1 flex-wrap mb-2">{o.words.map(([w, c]) => <span key={w} className="svx-chip" style={{ background: C + "14", color: C, fontSize: 11 + Math.min(8, c * 1.5) }}>{w} {c > 1 ? `×${c}` : ""}</span>)}</div>}<div style={{ maxHeight: 220, overflow: "auto", display: "grid", gap: 4 }}>{o.txt.map((t, k) => <div key={k} style={{ background: "#f8fafc", borderRadius: 10, padding: "6px 10px", fontSize: 13, fontWeight: 600 }}>💬 {t}</div>)}</div></div>}
          </div>)}
        </>}</>}
    </div>; }

  // ── المصمم
  const th = d.theme; const C = th.c;
  const addQ = (t, after) => { const prev = [...d.qs].reverse().find(y => y.t === t); const q = { id: svxNid(), t, text: "", req: t !== "section", opts: prev && (t === "likert" || t === "single" || t === "multi") ? maArr(prev.opts).slice() : t === "single" || t === "multi" ? ["", "", ""] : [], ...(prev && prev.lbl ? { lbl: prev.lbl } : {}) }; setD(x => { const i = after ? x.qs.findIndex(y => y.id === after) : -1; const qs = x.qs.slice(); qs.splice(i >= 0 ? i + 1 : qs.length, 0, q); return { ...x, qs }; }); setDirty(true); };
  const mv = (id, dir) => { setD(x => { const qs = x.qs.slice(); const i = qs.findIndex(q => q.id === id); const j = i + dir; if (j < 0 || j >= qs.length) return x; [qs[i], qs[j]] = [qs[j], qs[i]]; return { ...x, qs }; }); setDirty(true); };
  const Design = () => <div className="grid gap-3">
    <div className="svx-card grid gap-2"><b style={{ color: C }}>📝 العنوان والمقدمة</b>
      <label><span className="svx-lbl">عنوان الاستبانة</span><input className="svx-inp" value={d.title} onChange={e => up({ title: e.target.value })} /></label>
      <label><span className="svx-lbl">عنوان فرعي</span><input className="svx-inp" value={d.sub} placeholder="مثال: لقياس رضا أولياء الأمور عن الخدمات المدرسية" onChange={e => up({ sub: e.target.value })} /></label>
      <div><span className="svx-lbl">المقدمة (نص منسّق — غيّر الخط والحجم واللون من الشريط)</span><SvxRich value={d.intro} c={C} onChange={h => up({ intro: h })} /></div>
      <label><span className="svx-lbl">التاريخ الهجري</span><input className="svx-inp" value={d.dateH} onChange={e => up({ dateH: e.target.value })} /></label>
    </div>
    <div className="svx-card grid gap-2"><b style={{ color: C }}>🖼️ الصور</b>
      <div className="flex gap-2 flex-wrap items-center"><label className="svx-btn" style={{ cursor: "pointer" }}>🌄 صورة غلاف للرأس<input type="file" accept="image/*" hidden onChange={e => { pick(e.target.files[0], u => up({ cover: u }), 1400); e.target.value = ""; }} /></label>{d.cover && <button className="svx-btn red sm" onClick={() => up({ cover: "" })}>إزالة الغلاف</button>}
        <label className="svx-btn" style={{ cursor: "pointer" }}>➕ صورة للمقدمة<input type="file" accept="image/*" hidden onChange={e => { pick(e.target.files[0], u => up({ imgs: [...d.imgs, u].slice(0, 6) })); e.target.value = ""; }} /></label>
        <label style={{ fontSize: 13, fontWeight: 800 }}><input type="checkbox" checked={th.logo} onChange={e => upT({ logo: e.target.checked })} /> شعار المدرسة</label></div>
      {d.imgs.length > 0 && <div className="flex gap-2 flex-wrap">{d.imgs.map((m, i) => <div key={i} style={{ position: "relative" }}><img src={m} alt="" style={{ width: 90, height: 64, objectFit: "cover", borderRadius: 10 }} /><button onClick={() => up({ imgs: d.imgs.filter((_, k) => k !== i) })} style={{ position: "absolute", top: -6, left: -6, width: 22, height: 22, borderRadius: "50%", border: "none", background: "#dc2626", color: "#fff", cursor: "pointer" }}>×</button></div>)}</div>}
    </div>
    <div className="svx-card grid gap-2"><b style={{ color: C }}>✨ الملصقات <small style={{ color: "#64748b" }}>— اسحبها بالفأرة أو الإصبع في المعاينة لتغيير مكانها</small></b>
      <div className="flex gap-1 flex-wrap">{SVX_STICKERS.map(e => <button key={e} type="button" onClick={() => up({ stickers: [...d.stickers, { id: svxNid(), e, x: 10 + Math.round(Math.random() * 80), y: 15 + Math.round(Math.random() * 70), s: 44, r: Math.round(Math.random() * 30 - 15) }] })} style={{ fontSize: 24, width: 42, height: 42, borderRadius: 12, border: "1px solid #e2e8f0", background: "#fff", cursor: "pointer" }}>{e}</button>)}</div>
      {d.stickers.map(s => <div key={s.id} className="flex items-center gap-2" style={{ fontSize: 12.5, fontWeight: 800 }}><span style={{ fontSize: 24 }}>{s.e}</span>الحجم<input type="range" min="20" max="110" value={s.s} onChange={e => up({ stickers: d.stickers.map(x => x.id === s.id ? { ...x, s: +e.target.value } : x) })} />الدوران<input type="range" min="-45" max="45" value={s.r || 0} onChange={e => up({ stickers: d.stickers.map(x => x.id === s.id ? { ...x, r: +e.target.value } : x) })} /><button className="svx-btn red sm" onClick={() => up({ stickers: d.stickers.filter(x => x.id !== s.id) })}>✕</button></div>)}
    </div>
    <div className="svx-card grid gap-2"><b style={{ color: C }}>🎨 الألوان والخط</b>
      <div className="flex gap-2 flex-wrap">{SVX_THEMES.map(([a, b]) => <button key={a} type="button" onClick={() => upT({ c: a, c2: b })} style={{ width: 44, height: 44, borderRadius: 14, border: th.c === a ? "3px solid #0f172a" : "3px solid #fff", boxShadow: "0 0 0 1px #cbd5e1", background: `linear-gradient(135deg,${b},${a})`, cursor: "pointer" }} />)}</div>
      <div className="flex gap-3 flex-wrap items-center" style={{ fontSize: 13, fontWeight: 800 }}><label>اللون الرئيسي <input type="color" value={th.c} onChange={e => upT({ c: e.target.value })} /></label><label>اللون الثانوي <input type="color" value={th.c2} onChange={e => upT({ c2: e.target.value })} /></label></div>
      <div><span className="svx-lbl">الخلفية</span><div className="flex gap-1 flex-wrap">{SVX_BG.map(([k, l]) => <button key={k} className="svx-btn sm" style={th.bg === k ? { background: C, color: "#fff" } : {}} onClick={() => upT({ bg: k })}>{l}</button>)}</div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 8 }}>
        <label><span className="svx-lbl">خط النص</span><select className="svx-inp" value={th.font} onChange={e => upT({ font: e.target.value })}>{SVX_FONTS.map(([f, l]) => <option key={f} value={f}>{l}</option>)}</select></label>
        <label><span className="svx-lbl">خط العناوين</span><select className="svx-inp" value={th.hfont} onChange={e => upT({ hfont: e.target.value })}><option value="">نفس خط النص</option>{SVX_FONTS.map(([f, l]) => <option key={f} value={f}>{l}</option>)}</select></label>
        <label><span className="svx-lbl">حجم الخط {th.size}٪</span><input type="range" min="85" max="130" value={th.size} onChange={e => upT({ size: +e.target.value })} style={{ width: "100%" }} /></label>
        <label><span className="svx-lbl">استدارة الحواف {th.r}</span><input type="range" min="4" max="32" value={th.r} onChange={e => upT({ r: +e.target.value })} style={{ width: "100%" }} /></label>
      </div></div>
  </div>;
  const OptEd = q => { const S = q.t === "likert" ? svxScale(q) : q.opts; const lb = svxLblOf(q); const setS = arr => upQ(q.id, { opts: arr }); const setN = n => { n = Math.max(2, Math.min(16, n | 0)); setS(n <= S.length ? S.slice(0, n) : [...S, ...[...Array(n - S.length)].map((_, j) => "")]); };
    const all = () => { if (!window.confirm(`تطبيق هذه الفقرات (${S.length}) وطريقة الترقيم على جميع أسئلة «${SVX_QT[q.t].l}»؟`)) return; setD(x => ({ ...x, qs: x.qs.map(y => y.t === q.t ? { ...y, opts: S.slice(), lbl: lb } : y) })); setDirty(true); toast("✅ طُبّقت على جميع الأسئلة من النوع نفسه"); };
    return <div style={{ border: `1.5px dashed ${C}55`, borderRadius: 14, padding: 10, background: `${C}06`, display: "grid", gap: 8 }}>
      {(q.t === "single" || q.t === "multi") && <div className="flex gap-1 flex-wrap items-center" style={{ fontSize: 12.5, fontWeight: 900 }}>{[["single", "🔘 إجابة واحدة"], ["multi", "☑️ أكثر من إجابة"]].map(([k, l]) => <button key={k} type="button" className="svx-btn sm" style={q.t === k ? { background: C, color: "#fff" } : {}} onClick={() => upQ(q.id, { t: k })}>{l}</button>)}
        <label style={{ marginInlineStart: 8, cursor: "pointer" }}><input type="checkbox" checked={q.oth != null && q.oth < S.length} onChange={e => upQ(q.id, { oth: e.target.checked ? S.length - 1 : null })} /> آخر خيار «أخرى» مع خانة كتابة</label></div>}
      <div className="flex gap-2 flex-wrap items-center" style={{ fontSize: 12.5, fontWeight: 900, color: "#334155" }}>
        <span>🔢 عدد الفقرات</span><div className="flex items-center" style={{ border: "1.5px solid #e2e8f0", borderRadius: 10, background: "#fff", overflow: "hidden" }}><button type="button" onClick={() => setN(S.length - 1)} style={{ width: 30, height: 30, border: "none", background: "#f1f5f9", fontWeight: 900, cursor: "pointer" }}>−</button><input type="number" min="2" max="16" value={S.length} onChange={e => setN(+e.target.value)} style={{ width: 42, height: 30, border: "none", textAlign: "center", fontWeight: 900, fontFamily: "inherit" }} /><button type="button" onClick={() => setN(S.length + 1)} style={{ width: 30, height: 30, border: "none", background: "#f1f5f9", fontWeight: 900, cursor: "pointer" }}>+</button></div>
        <span style={{ marginRight: 8 }}>🔤 الترقيم</span>{SVX_LBLS.map(([k, l]) => <button key={k} type="button" className="svx-btn sm" style={lb === k ? { background: C, color: "#fff", borderColor: C } : {}} onClick={() => upQ(q.id, { lbl: k })}>{l}</button>)}</div>
      <div className="flex gap-1 flex-wrap items-center"><small style={{ fontWeight: 900, color: "#64748b" }}>📋 فقرات جاهزة:</small>{SVX_PRESETS.map(([n, arr]) => <button key={n} type="button" className="svx-btn sm" onClick={() => setS(arr.slice())}>{n} ({arr.length})</button>)}<button type="button" className="svx-btn sm" onClick={() => setS(S.map(() => ""))}>✏️ فقرات من عندي</button></div>
      <div className="grid gap-1">{S.map((o, k) => <div key={k} className="flex gap-1 items-center">{q.t === "likert" ? <i style={{ width: 6, alignSelf: "stretch", borderRadius: 4, background: svxCol(S.length, k), flex: "none" }} /> : null}<span style={{ minWidth: 34, height: 34, borderRadius: 10, display: "grid", placeItems: "center", background: C, color: "#fff", fontWeight: 900, flex: "none" }}>{SVX_LETTERS[lb][k] || "•"}</span><input className="svx-inp" style={{ height: 34 }} value={o} placeholder={`اكتب الفقرة ${k + 1}…`} onChange={e => setS(S.map((x, j) => j === k ? e.target.value : x))} />
        <button className="svx-btn sm" title="أعلى" disabled={!k} onClick={() => { const a = S.slice(); [a[k - 1], a[k]] = [a[k], a[k - 1]]; setS(a); }}>▲</button><button className="svx-btn sm red" disabled={S.length <= 2} onClick={() => setS(S.filter((_, j) => j !== k))}>✕</button></div>)}</div>
      <div className="flex gap-1 flex-wrap"><button className="svx-btn sm" disabled={S.length >= 16} onClick={() => setS([...S, ""])}>➕ فقرة</button><button className="svx-btn sm" onClick={all}>📌 تطبيق على كل أسئلة هذا النوع</button></div>
      {q.t === "likert" && <small style={{ color: "#64748b", fontWeight: 700 }}>رتّب الفقرات من الأعلى إلى الأدنى (الأولى = أعلى درجة). تُحوَّل الدرجات تلقائياً إلى مقياس من ٥ ليبقى التحليل دقيقاً مهما كان عدد الفقرات.</small>}
    </div>; };
  const Qs = () => <div className="grid gap-2">
    {d.qs.map((q, i) => <div key={q.id} className="svx-q" style={q.t === "section" ? { background: `linear-gradient(90deg,${C}12,#fff)`, borderColor: C + "55" } : {}}>
      <div className="flex gap-2 items-center flex-wrap"><span className="svx-chip" style={{ background: C + "18", color: C }}>{SVX_QT[q.t].ic} {SVX_QT[q.t].l}</span>
        <select className="svx-inp" style={{ width: "auto", height: 32, fontSize: 12.5 }} value={q.t} onChange={e => { const t = e.target.value; upQ(q.id, { t, opts: (t === "single" || t === "multi") ? (q.opts.length ? q.opts : ["", "", ""]) : t === "likert" ? (q.opts.length >= 2 ? q.opts : []) : q.opts }); }}>{Object.entries(SVX_QT).map(([k, x]) => <option key={k} value={k}>{x.ic} {x.l}</option>)}</select>
        <div className="flex gap-1" style={{ marginRight: "auto" }}><button className="svx-btn sm" title="أعلى" onClick={() => mv(q.id, -1)}>▲</button><button className="svx-btn sm" title="أسفل" onClick={() => mv(q.id, 1)}>▼</button><button className="svx-btn sm" title="تكرار" onClick={() => { setD(x => { const qs = x.qs.slice(); qs.splice(i + 1, 0, { ...q, id: svxNid() }); return { ...x, qs }; }); setDirty(true); }}>📄</button><button className="svx-btn sm red" onClick={() => { setD(x => ({ ...x, qs: x.qs.filter(y => y.id !== q.id) })); setDirty(true); }}>🗑️</button></div></div>
      <textarea className="svx-inp" style={{ height: "auto", minHeight: 44, padding: 10, lineHeight: 1.7 }} rows={q.t === "section" ? 1 : 2} value={q.text} placeholder={q.t === "section" ? "عنوان القسم / المحور…" : "اكتب السؤال أو العبارة…"} onChange={e => upQ(q.id, { text: e.target.value })} />
      <input className="svx-inp" style={{ height: 34, fontSize: 13 }} value={q.desc || ""} placeholder="وصف أو توضيح (اختياري)" onChange={e => upQ(q.id, { desc: e.target.value })} />
      {(q.t === "single" || q.t === "multi" || q.t === "likert") && OptEd(q)}
      <div className="flex gap-3 flex-wrap items-center" style={{ fontSize: 12.5, fontWeight: 800 }}>{q.t !== "section" && <label><input type="checkbox" checked={!!q.req} onChange={e => upQ(q.id, { req: e.target.checked })} /> إجابة مطلوبة</label>}{q.t === "likert" && <label title="تُعكس درجتها عند التحليل (للعبارات السلبية)"><input type="checkbox" checked={!!q.rev} onChange={e => upQ(q.id, { rev: e.target.checked })} /> عبارة سلبية (عكس الدرجة)</label>}
        <label className="svx-btn sm" style={{ cursor: "pointer" }}>🖼️ {q.img ? "تغيير الصورة" : "صورة"}<input type="file" accept="image/*" hidden onChange={e => { pick(e.target.files[0], u => upQ(q.id, { img: u }), 900); e.target.value = ""; }} /></label>{q.img && <button className="svx-btn sm red" onClick={() => upQ(q.id, { img: "" })}>إزالة الصورة</button>}</div>
      <div className="flex gap-1 flex-wrap" style={{ borderTop: "1px dashed #e2e8f0", paddingTop: 6 }}><small style={{ fontWeight: 800, color: "#94a3b8", alignSelf: "center" }}>إضافة بعده:</small>{["likert", "stars", "yesno", "single", "multi", "text", "section"].map(t => <button key={t} className="svx-btn sm" onClick={() => addQ(t, q.id)}>{SVX_QT[t].ic}</button>)}</div>
    </div>)}
    <div className="svx-card"><b style={{ color: C }}>➕ إضافة</b><div className="flex gap-1 flex-wrap mt-2">{Object.entries(SVX_QT).map(([k, x]) => <button key={k} className="svx-btn sm" onClick={() => addQ(k)}>{x.ic} {x.l}</button>)}</div>
      <button className="svx-btn sm mt-2" onClick={() => { const n = d.qs.filter(q => q.t === "single").length; if (!n) { toast("لا توجد أسئلة «إجابة واحدة»"); return; } if (!window.confirm(`تحويل ${n} سؤالاً من «إجابة واحدة» إلى «أكثر من إجابة»؟`)) return; setD(x => ({ ...x, qs: x.qs.map(q => q.t === "single" ? { ...q, t: "multi" } : q) })); setDirty(true); toast(`☑️ أصبحت ${n} أسئلة تقبل أكثر من إجابة`); }}>☑️ السماح بأكثر من إجابة لكل الأسئلة</button>
      <label className="svx-btn sm mt-2" style={{ cursor: "pointer", display: "inline-flex" }}>📥 إضافة أسئلة من ملف Word<input type="file" accept=".docx" hidden onChange={e => { imp(e.target.files[0], true); e.target.value = ""; }} /></label>
      <details className="mt-2"><summary style={{ cursor: "pointer", fontWeight: 900, color: C, fontSize: 13 }}>📋 لصق عبارات دفعة واحدة (عبارة في كل سطر — تُضاف بمقياس ليكرت)</summary><textarea id="svx-bulk" className="svx-inp" style={{ height: 120, padding: 10, marginTop: 6 }} /><button className="svx-btn sm mt-1" onClick={() => { const el = document.getElementById("svx-bulk"); const L = String(el.value || "").split(/\n+/).map(s => s.replace(/^[\d٠-٩\-\.\)\s]+/, "").trim()).filter(Boolean); if (!L.length) return; setD(x => ({ ...x, qs: [...x.qs, ...L.map(t => ({ id: svxNid(), t: "likert", text: t, req: true, opts: [] }))] })); setDirty(true); el.value = ""; toast(`✅ أُضيفت ${L.length} عبارة`); }}>إضافة العبارات</button></details></div>
  </div>;
  const Settings = () => <div className="grid gap-3"><div className="svx-card grid gap-2"><b style={{ color: C }}>👥 الفئات المستهدفة</b><div className="flex gap-1 flex-wrap">{SVX_TARGETS.map(t => { const on = d.targets.includes(t); return <button key={t} className="svx-btn sm" style={on ? { background: C, color: "#fff" } : {}} onClick={() => up({ targets: on ? d.targets.filter(x => x !== t) : [...d.targets, t] })}>{on ? "✓ " : ""}{t}</button>; })}</div><small style={{ color: "#64748b", fontWeight: 700 }}>عند اختيار أكثر من فئة يختار المشارك فئته، وتظهر المقارنة بين الفئات في التحليل.</small></div>
    <div className="svx-card grid gap-2"><b style={{ color: C }}>🪪 بيانات المشارك</b><div className="flex gap-1 flex-wrap">{[["none", "بدون اسم (سرية)"], ["opt", "الاسم اختياري"], ["req", "الاسم مطلوب"]].map(([k, l]) => <button key={k} className="svx-btn sm" style={d.ask.name === k ? { background: C, color: "#fff" } : {}} onClick={() => up({ ask: { ...d.ask, name: k } })}>{l}</button>)}</div><label style={{ fontSize: 13, fontWeight: 800 }}><input type="checkbox" checked={d.ask.cls} onChange={e => up({ ask: { ...d.ask, cls: e.target.checked } })} /> سؤال الصف / الفصل</label><label style={{ fontSize: 13, fontWeight: 800 }}><input type="checkbox" checked={d.multi} onChange={e => up({ multi: e.target.checked })} /> السماح بأكثر من مشاركة (للجهاز أو للهوية نفسها)</label></div>
    <div className="svx-card grid gap-2" style={{ border: `1.5px solid ${C}40` }}><b style={{ color: C }}>🔐 فرض الدخول بالهوية + روابط الفئات</b>
      {[["vt", "👨‍🏫", "فرض التحقق للمعلمين والإداريين", "يدخل المعلم رقم سجله المدني ← يظهر اسمه تلقائياً من سجل المعلمين"], ["vp", "👪", "فرض التحقق لأولياء الأمور", "يدخل ولي الأمر رقم هوية ابنه ← يظهر اسم الطالب وفصله تلقائياً"]].map(([k, ic, l, s2]) => <label key={k} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: 10, borderRadius: 14, background: d.ask[k] ? C + "10" : "#f8fafc", border: `1.5px solid ${d.ask[k] ? C : "#e2e8f0"}`, cursor: "pointer" }}><input type="checkbox" checked={!!d.ask[k]} onChange={e => up({ ask: { ...d.ask, [k]: e.target.checked }, ...(e.target.checked && !d.targets.includes(k === "vt" ? "معلمون" : "أولياء أمور") ? { targets: [...d.targets, k === "vt" ? "معلمون" : "أولياء أمور"] } : {}) })} style={{ marginTop: 4 }} /><span><b style={{ fontSize: 14 }}>{ic} {l}</b><small style={{ display: "block", fontWeight: 700, color: "#64748b" }}>{s2}</small></span></label>)}
      <small style={{ color: "#64748b", fontWeight: 700, lineHeight: 1.8 }}>🔒 رقم الهوية لا يُحفظ أبداً؛ يُحفظ رمز مشفّر يمنع تكرار مشاركة الشخص نفسه (مشاركة لكل معلم، ولكل طالب لولي الأمر). عند اختيار «بدون اسم» تبقى الإجابات سرية ويُستخدم التحقق لمنع التكرار فقط.</small>
      <div className="grid gap-1">{["", "t", "p"].map(g => <div key={g} className="flex items-center gap-1 flex-wrap" style={{ background: "#f8fafc", borderRadius: 12, padding: "6px 10px" }}><b style={{ fontSize: 13, minWidth: 140 }}>{SVX_GL[g][0]} {SVX_GL[g][1]}</b><small style={{ flex: 1, minWidth: 120, color: "#64748b", fontWeight: 700 }}>{g === "t" ? (d.ask.vt ? "بالتحقق من السجل المدني" : "فئة المعلمين (دون تحقق)") : g === "p" ? (d.ask.vp ? "بالتحقق من هوية الابن" : "فئة أولياء الأمور (دون تحقق)") : d.ask.vt && d.ask.vp ? "يختار المشارك صفته ثم يتحقق" : "لكل المشاركين"}</small><button className="svx-btn sm" disabled={d.status !== "open"} onClick={() => copy(d.id, g)}>نسخ</button><a className="svx-btn sm wa" style={d.status !== "open" ? { pointerEvents: "none", opacity: .5 } : {}} target="_blank" rel="noreferrer" href={waUrl("", `📋 ${d.title}\n${g === "p" ? "ولي الأمر الكريم، " : g === "t" ? "الزميل الكريم، " : ""}نأمل منكم المشاركة في الاستبانة عبر الرابط:\n${svxLink(d.id, g)}\n\nمع الشكر — ${SDX_SCHOOL}`)}>💬</a></div>)}{d.status !== "open" && <small style={{ color: "#b45309", fontWeight: 800 }}>⚠️ انشر الاستبانة أولاً لتفعيل الروابط</small>}</div></div>
    <div className="svx-card grid gap-2"><b style={{ color: C }}>💌 رسالة الشكر بعد الإرسال</b><textarea className="svx-inp" style={{ height: 80, padding: 10 }} value={d.thanks} onChange={e => up({ thanks: e.target.value })} /><label><span className="svx-lbl">تاريخ إغلاق تلقائي (اختياري)</span><input type="date" className="svx-inp" value={d.endAt} onChange={e => up({ endAt: e.target.value })} /></label></div></div>;
  return <div className="svx grid gap-3" dir="rtl"><style>{SVX_CSS}</style>
    <div className="svx-card flex items-center gap-2 flex-wrap" style={{ position: "sticky", top: 0, zIndex: 20 }}><button className="svx-btn" onClick={() => { if (dirty && !window.confirm("توجد تعديلات غير محفوظة — الخروج دون حفظ؟")) return; setMode("list"); }}>→ القائمة</button><b style={{ fontSize: 15, color: C, flex: 1, minWidth: 140 }}>✏️ {d.title}</b>
      <span className="svx-chip" style={{ background: d.status === "open" ? "#dcfce7" : "#f1f5f9", color: d.status === "open" ? "#15803d" : "#475569" }}>{d.status === "open" ? "● منشورة" : d.status === "closed" ? "مغلقة" : "مسودة"}</span>
      <button className="svx-btn pri" disabled={busy} style={{ background: C }} onClick={() => save()}>{busy ? "⏳" : "💾"} حفظ{dirty ? " •" : ""}</button>
      {d.status !== "open" ? <button className="svx-btn" style={{ background: "#16a34a", color: "#fff", border: "none" }} disabled={busy || !d.qs.some(q => q.t !== "section" && q.text.trim())} onClick={() => save({ status: "open" })}>🚀 نشر</button> : <><button className="svx-btn" onClick={() => copy(d.id)}>🔗 الرابط</button><button className="svx-btn red" onClick={() => save({ status: "closed" })}>⏹ إغلاق</button></>}
      <button className="svx-btn" onClick={() => printWindow(svxBlankHTML(d))}>🖨️ نسخة ورقية</button></div>
    <div className="svx-split">
      <div className="grid gap-3"><div className="svx-tabs">{[["design", "🎨 التصميم"], ["qs", `❓ الأسئلة (${d.qs.filter(q => q.t !== "section").length})`], ["set", "⚙️ الإعدادات"]].map(([k, l]) => <button key={k} className={"svx-tab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>)}</div>
        {tab === "design" && Design()}{tab === "qs" && Qs()}{tab === "set" && Settings()}</div>
      <div className="svx-pv"><div style={{ background: "#0f172a", color: "#fff", fontSize: 12, fontWeight: 900, padding: "6px 12px", display: "flex", justifyContent: "space-between" }}><span>👁️ معاينة مباشرة</span><span>هكذا يراها المشارك</span></div><SvxView d={d} preview editStickers={tab === "design"} onStickers={st => up({ stickers: st })} /></div>
    </div>
    {msg && <div style={{ position: "fixed", bottom: 22, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
  </div>;
}

function svxCSV(d, R) {
  const Q = d.qs.filter(q => q.t !== "section"); const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const fmt = (q, v) => v === undefined || v === null ? "" : q.t === "likert" ? svxScale(q)[v] : q.t === "yesno" ? (v === "yes" ? "نعم" : "لا") : q.t === "single" ? (svxL(q, v) ? svxL(q, v) + ") " : "") + q.opts[v] : q.t === "multi" ? maArr(v).map(i => (svxL(q, i) ? svxL(q, i) + ") " : "") + q.opts[i]).join(" | ") : v;
  const fx = (q, r) => { const v = r.a[q.id], t = fmt(q, v), o = r.a[q.id + "_o"]; return o && q.oth != null && (q.t === "single" ? v === q.oth : Array.isArray(v) && v.includes(q.oth)) ? `${t} — ${o}` : t; };
  const rows = [["التاريخ", "الاسم", "الطالب", "الفئة", "الفصل", "التحقق", ...Q.map((q, i) => `${i + 1}. ${q.text}`)], ...R.map(r => [new Date(r.at || 0).toLocaleString("ar-SA-u-nu-latn"), r.who && r.who.name, r.who && r.who.stu, r.who && r.who.grp, r.who && r.who.cls, r.who && r.who.v ? "✓ بالهوية" : "", ...Q.map(q => fx(q, r))])];
  const blob = new Blob(["﻿" + rows.map(r => r.map(esc).join(",")).join("\n")], { type: "text/csv;charset=utf-8" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${d.title}.csv`; a.click();
}

function svxReportHTML(d, R, grp) {
  const A = svxAnalyze(d, R, grp); const th = d.theme; const C = th.c; let logo = ""; try { logo = LOGO_URL; } catch {}
  const Z = { n: "📊", t: "تقرير نتائج الاستبانة" }; const pages = []; const P = (t, b) => pages.push([t, b]);
  const f2 = v => v === null || v === undefined ? "—" : (+v).toFixed(2); const head = (n, h, p) => `<div class="sh"><span class="num">${n}</span><div><h2>${h}</h2><p>${p}</p></div></div>`;
  const rt = `${grp ? "فئة: " + grp + " • " : ""}${A.n} استجابة`;
  const cover = `<section class="page cv"><div class="bl b1"></div><div class="bl b2"></div><div class="grid"></div>${d.cover ? `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.2),var(--a2) 75%),url(${d.cover}) center/cover;opacity:.55"></div>` : ""}
    <div class="top"><div>المملكة العربية السعودية • وزارة التعليم<br><b style="font-family:'Readex Pro'">${SDX_SCHOOL}</b></div>${logo ? `<img src="${svxE(logo)}">` : ""}</div>
    <div class="mid"><span class="sec">📊 تقرير إحصائي تحليلي${d.dateH ? " • " + svxE(d.dateH) + " هـ" : ""}</span><h1 style="font-size:30pt">${svxE(d.title)}</h1><div class="rng">${svxE(d.sub || "")}${d.targets.length ? " • 👥 " + svxE(d.targets.join("، ")) : ""}</div></div>
    <div class="big"><b>${A.n}</b><span>استجابة${grp ? ` من فئة ${svxE(grp)}` : ""} • ${A.lk.length + A.items.filter(o => o.q.t !== "likert").length} سؤالاً</span></div>
    <div class="tk">${[[f2(A.overall), "المتوسط العام من ٥"], [A.lvl[0], "مستوى الموافقة"], [A.agree === null ? "—" : A.agree.toFixed(1) + "٪", "الاتجاه الإيجابي"], [A.alpha === null ? "—" : A.alpha.toFixed(2), "ثبات ألفا كرونباخ"]].map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join("")}</div></section>`;
  // الملخص التنفيذي
  const gauge = A.pct === null ? "" : `<div style="position:relative;height:9mm;border-radius:5mm;background:linear-gradient(270deg,#dc2626,#ea580c 25%,#ca8a04 50%,#65a30d 75%,#15803d);margin:6mm 0 2mm"><div style="position:absolute;top:-2.5mm;right:calc(${A.pct}% - 2.5mm);width:5mm;height:14mm;border-radius:2mm;background:#0f172a;box-shadow:0 0 0 1mm #fff"></div></div><div class="lg" style="justify-content:space-between"><span>منخفضة جداً ١</span><span>منخفضة ١٫٨</span><span>متوسطة ٢٫٦</span><span>عالية ٣٫٤</span><span>عالية جداً ٤٫٢–٥</span></div>`;
  const narrative = (() => { if (A.overall === null) return "تضمنت الاستبانة أسئلة غير مقياسية، وتُعرض نتائجها تفصيلياً في الصفحات التالية."; const s = A.strong[0], w = A.weak[0]; return `بلغ المتوسط العام لاستجابات أفراد العينة (${A.n}) <b>${f2(A.overall)}</b> من ٥ بنسبة <b>${A.pct.toFixed(1)}٪</b>، وهو مستوى <b style="color:${A.lvl[1]}">«${A.lvl[0]}»</b>، وبلغت نسبة الاتجاه الإيجابي (الموافقة على العبارات الإيجابية وعدم الموافقة على السلبية) <b>${A.agree.toFixed(1)}٪</b>.${s ? ` وكانت أعلى العبارات «${svxE(s.q.text)}» بمتوسط ${f2(s.mean)}.` : ""}${w ? ` بينما جاءت أدنى العبارات «${svxE(w.q.text)}» بمتوسط ${f2(w.mean)}، وهي أولى فرص التحسين.` : " ولم تقل أي عبارة عن المستوى العالي."}${A.alpha !== null ? ` وبلغ معامل الثبات (ألفا كرونباخ) ${A.alpha.toFixed(2)} وهو ثبات «${svxAlphaTxt(A.alpha)}».` : ""}`; })();
  const gN = Object.entries(A.grps);
  P("الملخص التنفيذي", `${head("01", "الملخص التنفيذي", svxE(rt))}
    <div class="kp"><div><small>الاستجابات</small><b style="color:${C}">${A.n}</b><em>${A.days.length} يوم استقبال</em></div><div><small>المتوسط العام</small><b style="color:${A.lvl[1]}">${f2(A.overall)}</b><em>${A.lvl[0]}</em></div><div><small>نسبة الموافقة</small><b style="color:#15803d">${A.agree === null ? "—" : A.agree.toFixed(1) + "٪"}</b><em>اتجاه إيجابي</em></div><div><small>ألفا كرونباخ</small><b style="color:#7c3aed">${A.alpha === null ? "—" : A.alpha.toFixed(2)}</b><em>${svxAlphaTxt(A.alpha)}</em></div></div>
    ${gauge}
    <div class="card" style="margin-top:4mm;font-size:10.5pt;line-height:2">${narrative}</div>
    <div class="two" style="margin-top:3mm"><div class="card"><h3 style="margin-top:0">💪 أبرز نقاط القوة</h3>${A.strong.map(o => `<div class="hb"><span>${svxE(o.q.text)}</span><i style="width:${o.pct}%;background:#15803d"></i><b>${f2(o.mean)}</b></div>`).join("") || `<div class="muted">لا توجد عبارات بمستوى عالٍ</div>`}</div><div class="card"><h3 style="margin-top:0">🎯 فرص التحسين</h3>${A.weak.map(o => `<div class="hb"><span>${svxE(o.q.text)}</span><i style="width:${o.pct}%;background:#ea580c"></i><b>${f2(o.mean)}</b></div>`).join("") || `<div class="muted">🌟 جميع العبارات بمستوى عالٍ</div>`}</div></div>
    ${gN.length > 1 && !grp ? `<h3>👥 توزيع المشاركين حسب الفئة</h3><div class="stk" style="height:7mm">${gN.map(([g, n], i) => `<div style="flex:${n};background:${[C, th.c2, "#f59e0b", "#10b981", "#ec4899"][i % 5]}">${svxE(g)} ${n}</div>`).join("")}</div>` : ""}`);
  const secHTML = !A.secs.length ? "" : `${head("02", "نتائج المحاور", "متوسط عبارات كل محور مرتبة كما في الاستبانة")}<div class="rl">${A.secs.map((s, i) => `<div class="ri" style="grid-template-columns:7mm minmax(0,1fr) minmax(0,40mm) 13mm 22mm 14mm"><div class="r" style="background:${s.lvl[1]}">${i + 1}</div><div class="n">${svxE(s.s)}</div><div class="bar"><i style="width:${s.pct || 0}%;background:${s.lvl[1]}"></i></div><div class="v" style="color:${s.lvl[1]}">${f2(s.mean)}<small>المتوسط</small></div><div><span class="pill" style="background:${s.lvl[1]}18;color:${s.lvl[1]}">${s.lvl[0]}</span></div><div class="v">${s.agree.toFixed(0)}٪<small>موافقة</small></div></div>`).join("")}</div>
    ${gN.length > 1 && !grp ? (() => { const G = gN.map(([g]) => [g, svxAnalyze(d, R, g)]); return `<h3>👥 مقارنة الفئات</h3><div class="rl">${G.map(([g, a]) => `<div class="ri" style="grid-template-columns:minmax(0,30mm) minmax(0,1fr) 13mm 22mm 12mm"><div class="n">${svxE(g)}</div><div class="bar"><i style="width:${a.pct || 0}%;background:${a.lvl[1]}"></i></div><div class="v" style="color:${a.lvl[1]}">${f2(a.overall)}<small>المتوسط</small></div><div><span class="pill" style="background:${a.lvl[1]}18;color:${a.lvl[1]}">${a.lvl[0]}</span></div><div class="v">${a.n}<small>مشارك</small></div></div>`).join("")}</div>`; })() : ""}`;
  // جدول العبارات
  const lkRow = (o, i) => `<div class="ri" style="grid-template-columns:7mm minmax(0,1fr) minmax(0,44mm) 12mm 11mm 21mm"><div class="r" style="background:${o.lvl[1]}">${i + 1}</div><div class="k" style="white-space:normal;color:#0f172a;font-size:8.6pt;font-weight:600">${svxE(o.q.text)}${o.q.rev ? ' <span class="muted">(عكسية)</span>' : ""}</div><div class="stk" style="height:4.6mm">${o.cnt.map((c, k) => c ? `<div style="flex:${c};background:${svxCol(o.cnt.length, k)}">${Math.round(100 * c / o.n) >= 9 ? Math.round(100 * c / o.n) + "٪" : ""}</div>` : "").join("")}</div><div class="v" style="color:${o.lvl[1]}">${f2(o.mean)}<small>المتوسط</small></div><div class="v">${f2(o.sd)}<small>الانحراف</small></div><div><span class="pill" style="background:${o.lvl[1]}18;color:${o.lvl[1]}">${o.lvl[0]}</span></div></div>`;
  const lkSorted = A.ranked;
  const mergeSec = secHTML && lkSorted.length <= 14; if (secHTML && !mergeSec) P("المحاور", secHTML);
  for (let i = 0; i < lkSorted.length; i += 24) P(i === 0 && mergeSec ? "المحاور وترتيب العبارات" : "ترتيب العبارات", `${i === 0 && mergeSec ? secHTML + '<div style="height:5mm"></div>' : ""}${i === 0 ? head("03", "ترتيب العبارات تنازلياً حسب المتوسط", (() => { const sig = new Set(lkSorted.map(o => o.scale.join("|"))); return sig.size === 1 && lkSorted.length ? "ألوان الشريط: " + lkSorted[0].scale.map((l, k) => `<span style="color:${svxCol(lkSorted[0].scale.length, k)}">${svxE(l)}</span>`).join(" • ") : "ألوان الشريط من الأخضر (أعلى فقرة) إلى الأحمر (أدنى فقرة) حسب مقياس كل عبارة"; })()) : ""}<div class="rl">${lkSorted.slice(i, i + 24).map((o, j) => lkRow(o, i + j)).join("")}</div>`);
  // بقية الأنواع
  const other = A.items.filter(o => o.q.t !== "likert");
  const block = o => { const q = o.q; let body = "";
    if (q.t === "stars" || q.t === "nps") { const m = Math.max(1, ...o.cnt); body = `<div class="wd" style="direction:ltr">${o.cnt.map((c, k) => `<div><b style="font-family:'Readex Pro'">${c || ""}</b><i style="height:${1 + 18 * c / m}mm;background:${C};opacity:${.35 + .65 * c / m}"></i>${q.t === "stars" ? "★" + (k + 1) : k}</div>`).join("")}</div><div style="font-size:9pt;font-weight:700;margin-top:1mm">المتوسط ${q.t === "stars" ? f2(o.mean) + " / ٥" : (o.mean === null ? "—" : o.mean.toFixed(1)) + " / ١٠ • صافي التوصية " + (o.nps ?? "—")}</div>`; }
    else if (q.t === "yesno") body = `<div class="stk" style="height:7mm"><div style="flex:${o.yes || .001};background:#15803d">نعم ${o.yes} (${o.n ? Math.round(100 * o.yes / o.n) : 0}٪)</div><div style="flex:${o.no || .001};background:#dc2626">لا ${o.no}</div></div>`;
    else if (q.t === "single" || q.t === "multi") body = spxHB(q.opts.map((op, k) => ({ t: (svxL(q, k) ? svxL(q, k) + ") " : "") + op, ic: "", c: C, n: o.cnt[k] })).sort((a, b) => b.n - a.n));
    else body = `${o.words.length ? `<div class="chips" style="margin-bottom:2mm">${o.words.map(([w, c]) => `<span style="font-size:${7.5 + Math.min(5, c)}pt">${svxE(w)}${c > 1 ? ` <small>×${c}</small>` : ""}</span>`).join("")}</div>` : ""}${(() => { const G = {}; o.txt.forEach(t => { const k = t.trim().replace(/\s+/g, " "); G[k] = (G[k] || 0) + 1; }); const L = Object.entries(G).sort((a, b) => b[1] - a[1]); return `<div class="lst">${L.slice(0, 16).map(([t, c]) => `<div style="white-space:normal;display:flex;gap:2mm;justify-content:space-between"><span>💬 ${svxE(t)}</span>${c > 1 ? `<b style="color:${C};flex:none">${c} مرات</b>` : ""}</div>`).join("")}${L.length > 16 ? `<div class="muted">+ ${L.length - 16} إجابة أخرى مختلفة (في ملف Excel)</div>` : ""}</div>`; })()}`;
    return `<div class="card" style="margin-bottom:3mm"><h3 style="margin-top:0">${SVX_QT[q.t].ic} ${svxE(q.text)} <span class="muted" style="font-size:8pt">• ${o.n} إجابة</span></h3>${body}</div>`; };
  for (let i = 0; i < other.length; i += 4) P("الأسئلة الأخرى", `${i === 0 ? head("04", "نتائج الأسئلة الأخرى", "الاختيارات والتقييمات والإجابات المفتوحة") : ""}${other.slice(i, i + 4).map(block).join("")}`);
  P("المنهجية والتوصيات", `${head("✓", "المنهجية والتوصيات", "")}<div class="card" style="font-size:9.6pt;line-height:2">• المقياس: ليكرت الخماسي (أوافق بشدة = ٥ … لا أوافق بشدة = ١)، وتُعكس درجة العبارات السلبية.<br>• فئات الحكم على المتوسط (طول الفئة ٠٫٨): ١–١٫٧٩ منخفضة جداً • ١٫٨–٢٫٥٩ منخفضة • ٢٫٦–٣٫٣٩ متوسطة • ٣٫٤–٤٫١٩ عالية • ٤٫٢–٥ عالية جداً.<br>• الثبات: معامل ألفا كرونباخ ${A.alpha === null ? "(يتطلب عبارتين وثلاث استجابات مكتملة على الأقل)" : `= ${A.alpha.toFixed(2)} محسوباً من ${A.alphaN} استجابة مكتملة`} — ٠٫٧ فأعلى مقبول، و٠٫٨ فأعلى جيد.</div>
    <h3>🎯 التوصيات</h3><div class="card" style="font-size:10pt;line-height:2">${A.weak.length ? A.weak.map(o => `• معالجة «${svxE(o.q.text)}» (متوسط ${f2(o.mean)}) بخطة تحسين محددة ومؤشر قياس.`).join("<br>") : "• المحافظة على المستوى المتحقق وتعزيز الممارسات الإيجابية."}<br>• تعزيز نقاط القوة ونشرها كممارسات متميزة.<br>• إعادة تطبيق الاستبانة بعد تنفيذ الخطة لقياس الأثر.</div>
    <div class="sign"><div>معد التقرير</div><div>وكيل المدرسة</div><div>مدير المدرسة</div></div>`);
  const tot = pages.length + 1;
  return spxDoc(`تقرير نتائج — ${d.title}`, C, `linear-gradient(140deg,${C},#0b1020)`, [cover, ...pages.map(([t, b], i) => spxPage(Z, t, `${d.title} • ${rt}`, b, i + 2, tot))]).replace("<style>", `<style>body{font-family:'${th.font}','Tajawal',sans-serif}`).replace("family=Readex+Pro", `family=${encodeURIComponent(th.font).replace(/%20/g, "+")}:wght@400;700;800&family=Readex+Pro`);
}

function svxBlankHTML(d) {
  const th = d.theme; const C = th.c; let logo = ""; try { logo = LOGO_URL; } catch {} let n = 0;
  const qs = d.qs.map(q => { if (q.t === "section") return `<div style="background:linear-gradient(90deg,${C},${th.c2});color:#fff;border-radius:3mm;padding:2mm 4mm;margin:4mm 0 2mm;font-weight:800">📂 ${svxE(q.text)}</div>`; n++;
    const opts = q.t === "likert" ? svxScale(q).map((x, i) => (svxL(q, i) ? svxL(q, i) + ") " : "") + x) : (q.t === "single" || q.t === "multi") ? q.opts.map((x, i) => (svxL(q, i) ? svxL(q, i) + ") " : "") + x) : q.t === "yesno" ? ["نعم", "لا"] : q.t === "stars" ? ["١", "٢", "٣", "٤", "٥"] : q.t === "nps" ? [...Array(11)].map((_, i) => i) : null;
    return `<div style="border:.3mm solid #e2e8f0;border-radius:3mm;padding:2.5mm 3.5mm;margin-bottom:2mm;page-break-inside:avoid"><div style="font-weight:700;font-size:10.5pt"><span style="display:inline-grid;place-items:center;width:6mm;height:6mm;border-radius:2mm;background:${C}18;color:${C};font-weight:800;margin-left:2mm">${n}</span>${svxE(q.text)}</div>${opts ? `<div style="display:flex;gap:3mm;flex-wrap:wrap;margin-top:2mm;font-size:9pt">${opts.map(o => `<span>☐ ${svxE(o)}</span>`).join("")}</div>` : `<div style="border-bottom:.3mm dotted #94a3b8;height:${q.t === "long" ? 18 : 8}mm"></div>`}</div>`; }).join("");
  return `<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>${svxE(d.title)}</title><link href="${svxFontHref(th.font)}" rel="stylesheet"><style>@page{size:A4;margin:12mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:'${th.font}',sans-serif;color:#0f172a;margin:0}.bar{position:sticky;top:0;background:#0f172a;text-align:center;padding:8px}.bar button{font-family:inherit;font-weight:800;padding:8px 20px;border-radius:99px;border:0;background:${C};color:#fff;cursor:pointer}@media print{.bar{display:none}}</style></head><body><div class="bar"><button onclick="print()">🖨️ طباعة</button></div>
    <div style="border-radius:4mm;padding:6mm;color:#fff;background:${d.cover ? `linear-gradient(180deg,rgba(0,0,0,.2),${C}),url(${d.cover}) center/cover` : `linear-gradient(135deg,${th.c2},${C})`};display:flex;gap:4mm;align-items:center">${logo && th.logo ? `<img src="${svxE(logo)}" style="width:18mm;height:18mm;border-radius:50%;background:#fff;padding:1mm">` : ""}<div><div style="font-size:9pt;opacity:.9">${SDX_SCHOOL}${d.dateH ? " • " + svxE(d.dateH) + " هـ" : ""}</div><div style="font-size:18pt;font-weight:900">${svxE(d.title)}</div><div style="font-size:10pt">${svxE(d.sub)}</div></div></div>
    ${d.intro ? `<div style="margin:4mm 0;font-size:10.5pt;line-height:1.9">${svxSan(d.intro)}</div>` : ""}${qs}</body></html>`;
}


function mkSurvey() {
  const today = new Date();
  try {
    const h = gregorianToHijri(today.getFullYear(), today.getMonth()+1, today.getDate());
    return {
      id: Date.now(),
      title: "",
      dateH: `${String(h.d).padStart(2,"0")} / ${String(h.m).padStart(2,"0")} / ${h.y}`,
      targets: [],
      questions: [],
      createdAt: today.toLocaleDateString("ar-SA"),
      color: "#1e3a5f",
    };
  } catch {
    return {
      id: Date.now(), title: "", dateH: "____ / ____ / 1447",
      targets: [], questions: [], createdAt: today.toLocaleDateString("ar-SA"), color: "#1e3a5f",
    };
  }
}

function SurveysPage({ surveys: surveys0, setSurveys, saveSurveys }) {
  const surveys = svNorm(surveys0);
  const [mode, setMode]         = useState("list");
  const [editing, setEditing]   = useState(null);
  const [previewing, setPreviewing] = useState(null);

  const saveSurvey = (s) => {
    const exists = surveys.find(x=>x.id===s.id);
    const updated = exists ? surveys.map(x=>x.id===s.id?s:x) : [s,...surveys];
    setSurveys(updated); saveSurveys(updated); setMode("list"); setEditing(null);
  };
  const deleteSurvey = (id) => {
    if (!confirm("حذف هذا الاستبيان نهائياً؟")) return;
    const updated = surveys.filter(s=>s.id!==id);
    setSurveys(updated); saveSurveys(updated);
  };

  if (mode === "build") return <SurveyBuilder survey={editing||mkSurvey()} onSave={saveSurvey} onCancel={()=>{setMode("list");setEditing(null);}} />;
  if (mode === "preview" && previewing) return <SurveyRespond survey={previewing} onClose={()=>{setMode("list");setPreviewing(null);}} />;

  return (
    <div dir="rtl">
      {/* رأس الصفحة */}
      <div className="rounded-b-2xl p-6 mb-5 text-white shadow-xl" style={{ background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)" }}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right">
            <div className="text-4xl mb-1">📊</div>
            <h2 className="text-2xl font-black">الاستبيانات</h2>
            <p className="opacity-80 text-sm mt-1">إنشاء استبيانات مقياس ليكرت الخماسي وطباعتها</p>
          </div>
          <button onClick={()=>{ setEditing(null); setMode("build"); }}
            className="bg-white text-blue-800 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-50 shadow">
            ➕ استبيان جديد
          </button>
        </div>
      </div>

      {/* القائمة */}
      <div className="space-y-3">
        {surveys.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-3">📋</div>
            <div className="font-bold text-sm">لا توجد استبيانات بعد</div>
            <div className="text-xs mt-1">اضغط «استبيان جديد» للبدء</div>
          </div>
        )}
        {surveys.map(s => (
          <div key={s.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden" style={{ borderRight:`5px solid ${s.color}` }}>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h3 className="font-black text-base text-gray-800">{s.title || "استبيان بدون عنوان"}</h3>
                  <div className="flex gap-3 flex-wrap mt-1 text-xs text-gray-400">
                    <span>📅 {s.dateH} هـ</span>
                    {s.targets.length > 0 && <span>👥 {s.targets.join("، ")}</span>}
                    <span>❓ {s.questions.length} سؤال</span>
                    <span>🗓️ {s.createdAt}</span>
                  </div>
                </div>
                <div className="flex gap-1 flex-wrap justify-end">
                  <button onClick={()=>{ setPreviewing(s); setMode("preview"); }}
                    className="text-xs px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold hover:bg-blue-100">
                    👁️ معاينة
                  </button>
                  <button onClick={()=>{ setEditing(s); setMode("build"); }}
                    className="text-xs px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 font-bold hover:bg-amber-100">
                    ✏️ تعديل
                  </button>
                  <button onClick={()=>deleteSurvey(s.id)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold hover:bg-red-100">
                    🗑️
                  </button>
                </div>
              </div>
              {/* معاينة أسئلة */}
              {s.questions.length > 0 && (
                <div className="mt-3 space-y-1">
                  {s.questions.slice(0,3).map((q,i)=>(
                    <div key={q.id} className="text-xs text-gray-500 flex gap-2">
                      <span className="font-bold" style={{color:s.color}}>{i+1}.</span>
                      <span className="truncate">{q.text||"سؤال فارغ"}</span>
                    </div>
                  ))}
                  {s.questions.length > 3 && <div className="text-xs text-gray-400">... و{s.questions.length-3} أسئلة أخرى</div>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function SvxPublic({ id }) {
  const [d, setD] = useState(undefined); const [prev, setPrev] = useState(false); const [kindSel, setKindSel] = useState(""); const [lock, setLock] = useState(null); const [nid, setNid] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false); const [dupAt, setDupAt] = useState(0);
  useEffect(() => { maGet(`${SVX_NODE}/${id}`).then(x => setD(x ? svxNorm(x) : null)).catch(() => setD(null)); try { setPrev(!!localStorage.getItem("svx-done-" + id)); } catch {} }, [id]);
  if (d === undefined) return <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "Cairo", fontWeight: 900, color: "#475569" }}>⏳ جارٍ تحميل الاستبانة…</div>;
  const closed = !d || d.status !== "open" || (d.endAt && d.endAt < maKey(new Date()));
  if (closed) return <div dir="rtl" style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "Cairo", padding: 20 }}><div style={{ textAlign: "center", background: "#fff", borderRadius: 24, padding: 30, boxShadow: "0 20px 40px -30px #0f172a" }}><div style={{ fontSize: 54 }}>🔒</div><b style={{ fontSize: 20 }}>{d ? d.title : "الاستبانة غير موجودة"}</b><div style={{ color: "#64748b", fontWeight: 700, marginTop: 6 }}>{d ? "الاستبانة مغلقة حالياً — شكراً لاهتمامك" : "تأكد من الرابط"}</div></div></div>;
  const th = d.theme, C = th.c, C2 = th.c2;
  // نوع التحقق المطلوب حسب الرابط: g=t معلمون • g=p أولياء أمور
  const auto = SVX_G === "t" ? (d.ask.vt ? "staff" : "") : SVX_G === "p" ? (d.ask.vp ? "parent" : "") : d.ask.vt && d.ask.vp ? "choose" : d.ask.vt ? "staff" : d.ask.vp ? "parent" : "";
  const kind = auto === "choose" ? kindSel || "choose" : auto;
  const fixGrp = SVX_G === "t" ? (d.targets.includes("معلمون") || !d.targets.length ? "معلمون" : d.targets[0]) : SVX_G === "p" ? "أولياء أمور" : "";
  const shell = children => <div dir="rtl" style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: `'${th.font}',Cairo,sans-serif`, padding: 16, background: svxBg(th) }}><div style={{ width: "100%", maxWidth: 480, background: "#fff", borderRadius: 26, overflow: "hidden", boxShadow: `0 30px 60px -36px ${C}` }}>
    <div style={{ padding: "22px 22px 18px", color: "#fff", background: `radial-gradient(120% 140% at 85% 0%,${C2} 0%,${C} 60%)`, position: "relative" }}><div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,.14) 1.5px,transparent 1.6px)", backgroundSize: "18px 18px" }} /><div style={{ position: "relative" }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>{SDX_SCHOOL}</div><div style={{ fontSize: 21, fontWeight: 900, lineHeight: 1.4 }}>{d.title}</div>{d.sub && <div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{d.sub}</div>}</div></div>
    <div style={{ padding: 22, display: "grid", gap: 12 }}>{children}</div></div></div>;
  if (dupAt) return shell(<><div style={{ textAlign: "center" }}><div style={{ fontSize: 54 }}>✅</div><b style={{ fontSize: 18, color: C }}>سبق تسجيل مشاركتك في هذه الاستبانة</b><div style={{ color: "#64748b", fontWeight: 700, marginTop: 6 }}>{lock && lock.v === "parent" ? `عن الطالب: ${lock.stu}` : lock ? lock.name : ""}<br />بتاريخ {(() => { try { return new Date(dupAt).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } })()} — شكراً لك</div>{lock && lock.v === "parent" && <button type="button" onClick={() => { setLock(null); setDupAt(0); setNid(""); }} style={{ marginTop: 12, padding: "10px 16px", borderRadius: 14, border: `2px solid ${C}`, background: "#fff", color: C, fontFamily: "inherit", fontWeight: 900, cursor: "pointer" }}>👦 المشاركة عن ابن آخر</button>}</div></>);
  if (kind && !lock) {
    if (kind === "choose") return shell(<><b style={{ fontSize: 16, color: "#0f172a", textAlign: "center" }}>مرحباً بك 🌷 اختر صفتك للمتابعة</b>{[["staff", "👨‍🏫", "معلم / إداري", "التحقق برقم السجل المدني"], ["parent", "👪", "ولي أمر", "التحقق برقم هوية الابن (الطالب)"]].map(([k, ic, l, s2]) => <button key={k} type="button" onClick={() => { setKindSel(k); setErr(""); }} style={{ display: "flex", gap: 12, alignItems: "center", padding: 14, borderRadius: 18, border: `2px solid ${C}30`, background: `${C}08`, fontFamily: "inherit", cursor: "pointer", textAlign: "right" }}><span style={{ fontSize: 30 }}>{ic}</span><span><b style={{ display: "block", fontSize: 16, color: C }}>{l}</b><small style={{ fontWeight: 700, color: "#64748b" }}>{s2}</small></span></button>)}</>);
    const isP = kind === "parent";
    const verify = async () => { setErr(""); const n = licNormId(nid); if (n.length !== 10) { setErr("أدخل الرقم كاملاً (١٠ أرقام)"); return; } setBusy(true);
      try { let L = null;
        if (!isP) { const r = await ptStaffLogin(n); if (r.err) { setErr(r.err); setBusy(false); return; } const role = PT_ROLE_LBL[r.role] || "معلم"; L = { v: "staff", name: r.name, role, grp: fixGrp || (r.role && r.role !== "teacher" && d.targets.includes("إداريون") ? "إداريون" : d.targets.includes("معلمون") || !d.targets.length ? "معلمون" : d.targets[0]), k: r.hash.slice(0, 28) }; }
        else { const h = await stuHash(n); const ros = await maGet(MA_ROSTER); let st = null; for (const [ck, r] of Object.entries(ptObj(ros))) { const x = maArr(r && r.students).find(y => y && y.nh === h); if (x) { st = { ck, name: x.name, nh: h }; break; } } if (!st) st = await ptLinkLegacy(n, ros); if (!st) { setErr("لم يُعثر على الطالب — تأكد من رقم هوية الابن أو راجع المدرسة"); setBusy(false); return; }
          let cls = ""; try { cls = maClassName(st.ck); } catch { cls = st.ck; } L = { v: "parent", stu: st.name, name: "ولي أمر " + st.name, cls, grp: "أولياء أمور", k: (st.nh || h).slice(0, 28) }; }
        if (!d.multi) { const ex = await maGet(`${SVX_DONE}/${id}/${L.k}`); if (ex) { setLock(L); setDupAt(ex.at || 1); setBusy(false); return; } }
        setLock(L); setNid("");
      } catch { setErr("⚠️ تعذّر التحقق — تحقق من الاتصال وحاول مرة أخرى"); }
      setBusy(false); };
    return shell(<>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}><span style={{ width: 54, height: 54, borderRadius: 16, display: "grid", placeItems: "center", fontSize: 28, background: `linear-gradient(135deg,${C2},${C})`, flex: "none" }}>{isP ? "👪" : "👨‍🏫"}</span><div><b style={{ fontSize: 17, color: "#0f172a" }}>{isP ? "استبانة أولياء الأمور" : "استبانة المعلمين والإداريين"}</b><div style={{ fontSize: 13, fontWeight: 700, color: "#64748b" }}>{isP ? "أدخل رقم هوية ابنك (الطالب) للتحقق" : "أدخل رقم سجلك المدني للتحقق"}</div></div></div>
      <input value={nid} onChange={e => setNid(e.target.value.replace(/[^\d٠-٩]/g, "").slice(0, 10))} onKeyDown={e => { if (e.key === "Enter") verify(); }} inputMode="numeric" autoComplete="off" placeholder={isP ? "رقم هوية الطالب — ١٠ أرقام" : "رقم السجل المدني — ١٠ أرقام"} style={{ height: 54, borderRadius: 16, border: `2px solid ${err ? "#dc2626" : "#e2e8f0"}`, padding: "0 16px", fontFamily: "inherit", fontSize: 20, fontWeight: 900, letterSpacing: 3, textAlign: "center", direction: "ltr" }} />
      {err && <div style={{ color: "#dc2626", fontWeight: 800, fontSize: 13.5, textAlign: "center" }}>{err}</div>}
      <button type="button" disabled={busy} onClick={verify} style={{ padding: 15, borderRadius: 16, border: "none", background: `linear-gradient(135deg,${C2},${C})`, color: "#fff", fontFamily: "inherit", fontWeight: 900, fontSize: 17, cursor: "pointer" }}>{busy ? "⏳ جارٍ التحقق…" : "✓ تحقق وابدأ الاستبانة"}</button>
      <div style={{ background: "#f8fafc", borderRadius: 14, padding: "10px 12px", fontSize: 12, fontWeight: 700, color: "#64748b", lineHeight: 1.8 }}>🔒 لا يُحفظ رقم الهوية — يُستخدم للتحقق {isP ? "وإظهار اسم الطالب" : "وإظهار اسمك"} فقط، ويُحفظ رمز مشفّر يمنع تكرار المشاركة{isP ? " عن الطالب نفسه" : ""}.</div>
      {auto === "choose" && <button type="button" onClick={() => { setKindSel(""); setErr(""); }} style={{ background: "none", border: "none", color: C, fontFamily: "inherit", fontWeight: 800, cursor: "pointer" }}>→ تغيير الصفة</button>}
    </>);
  }
  if (!kind && prev && !d.multi) return <div dir="rtl" style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "Cairo", padding: 20, background: svxBg(d.theme) }}><div style={{ textAlign: "center", background: "#fff", borderRadius: 24, padding: 30 }}><div style={{ fontSize: 54 }}>✅</div><b style={{ fontSize: 20, color: d.theme.c }}>{d.title}</b><div style={{ color: "#64748b", fontWeight: 700, marginTop: 6 }}>سبق أن شاركت في هذه الاستبانة من هذا الجهاز — شكراً لك</div></div></div>;
  const submit = async r => { const pk = r.who && r.who.pk; if (pk && !d.multi) { const ex = await maGet(`${SVX_DONE}/${id}/${pk}`).catch(() => null); if (ex) return "dup"; } const rid = "r" + svxNid(); const at = Date.now(); const ok = await maPut(`${SVX_RESP}/${id}/${rid}`, { ...r, at, ...(SVX_G ? { g: SVX_G } : {}) }); if (ok) { if (lock || pk) await maPut(`${SVX_DONE}/${id}/${lock ? lock.k : pk}`, { at, rid }); else try { localStorage.setItem("svx-done-" + id, "1"); } catch {} } return ok; };
  return <SvxView d={d} onSubmit={submit} lock={lock} fixGrp={fixGrp} />;
}


function useSvxFont(f) { useEffect(() => { if (!f) return; const id = "svxf-" + f.replace(/\s/g, "-"); if (document.getElementById(id)) return; const l = document.createElement("link"); l.id = id; l.rel = "stylesheet"; l.href = svxFontHref(f); document.head.appendChild(l); }, [f]); }

function SvxView({ d, onSubmit, preview, editStickers, onStickers, lock, fixGrp }) {
  const th = d.theme; useSvxFont(th.font); useSvxFont(th.hfont);
  const [a, setA] = useState({}); const [who, setWho] = useState({ name: "", grp: "", cls: "" }); const [err, setErr] = useState(""); const [done, setDone] = useState(false); const [busy, setBusy] = useState(false); const [miss, setMiss] = useState({});
  const hdr = useRef(null); const drag = useRef(null);
  const vis = q => !q.if || !q.if.id || a[q.if.id] === q.if.v; const Q = d.qs.filter(vis); const ans = Q.filter(q => q.t !== "section");
  const [ros, setRos] = useState(null); useEffect(() => { if (!d.ask.pick || lock) return; maGet(MA_ROSTER).then(r => setRos(ptObj(r))).catch(() => setRos({})); }, [d.ask.pick]);
  const pkCls = ros ? Object.keys(ros).filter(k => maArr(ros[k] && ros[k].students).length).sort((x, y) => x.localeCompare(y, "en", { numeric: true })) : [];
  const pkStu = ros && who.ck ? maArr(ros[who.ck] && ros[who.ck].students).filter(x => x && x.name).map(x => x.name).sort((x, y) => x.localeCompare(y, "ar")) : [];
  const cnm = k => { try { return maClassName(k); } catch { return k; } }; const nAns = ans.filter(q => { const v = a[q.id]; return v !== undefined && v !== "" && !(Array.isArray(v) && !v.length); }).length;
  const fs = (th.size || 100) / 100; const R = th.r ?? 20; let logo = ""; try { logo = LOGO_URL; } catch {}
  const set = (id, v) => { setA(x => ({ ...x, [id]: v })); setMiss(m => ({ ...m, [id]: false })); };
  const submit = async () => { const m = {}; ans.forEach(q => { const v = a[q.id]; if (q.req && (v === undefined || v === "" || (Array.isArray(v) && !v.length))) m[q.id] = true; if (q.t === "multi" && q.min && Array.isArray(v) && v.length && v.length < q.min) m[q.id] = true; }); if (!lock && d.ask.pick) { if (!who.ck) m._cls = true; if (!who.stu) m._stu = true; } if (!lock && d.ask.name === "req" && !who.name.trim()) m._name = true; if (!lock && !fixGrp && d.ask.grp && d.targets.length > 1 && !who.grp) m._grp = true;
    setMiss(m); if (Object.keys(m).length) { setErr(`⚠️ يرجى إكمال ${Object.keys(m).length} من البنود المطلوبة`); const k = Object.keys(m)[0]; const el = document.getElementById("svq-" + k); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    if (!onSubmit) { setErr("👁️ هذه معاينة — لن تُحفظ الإجابات"); return; } setBusy(true); const anon = d.ask.name === "none"; const W = lock ? { name: anon ? "" : lock.v === "parent" ? (who.name.trim() || "ولي أمر " + lock.stu) : lock.name, ...(lock.stu && !anon ? { stu: lock.stu } : {}), grp: lock.grp, cls: lock.cls || who.cls.trim(), v: lock.v, k: lock.k } : { name: who.name.trim(), grp: fixGrp || who.grp || (d.targets.length === 1 ? d.targets[0] : ""), cls: d.ask.pick && who.ck ? cnm(who.ck) : who.cls.trim(), ...(d.ask.pick && who.stu ? { stu: who.stu, pk: "p" + Array.from(who.ck + "|" + who.stu).reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7).toString(36) } : {}) };
    const a2 = {}; Object.entries(a).forEach(([k, x]) => { const qq = d.qs.find(y => y.id === k); if (qq && vis(qq)) a2[k] = x; });
    const ok = await onSubmit({ a: a2, who: W }); setBusy(false); if (ok === "dup") setErr("✅ سبق تسجيل رأي ولي أمر هذا الطالب — شكراً لك"); else if (ok) setDone(true); else setErr("⚠️ تعذّر الإرسال — تحقق من الاتصال وحاول مرة أخرى"); };
  const onDown = (e, st) => { if (!editStickers) return; e.preventDefault(); drag.current = st.id; e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId); };
  const onMove = e => { if (!drag.current || !hdr.current) return; const r = hdr.current.getBoundingClientRect(); const x = Math.max(0, Math.min(100, 100 * (r.right - e.clientX) / r.width)), y = Math.max(0, Math.min(100, 100 * (e.clientY - r.top) / r.height)); onStickers(d.stickers.map(s => s.id === drag.current ? { ...s, x: Math.round(x), y: Math.round(y) } : s)); };
  const card = { background: "#fff", borderRadius: R, boxShadow: `0 18px 40px -30px ${th.c}`, border: `1px solid ${th.c}1f` };
  const C = th.c, C2 = th.c2; let qn = 0;
  if (done) return <div style={{ minHeight: preview ? 400 : "100vh", display: "grid", placeItems: "center", background: svxBg(th), fontFamily: `'${th.font}',sans-serif`, padding: 20 }} dir="rtl"><style>{`@keyframes svxpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}@keyframes svxfall{0%{transform:translateY(-20vh) rotate(0)}100%{transform:translateY(110vh) rotate(540deg)}}`}</style>
    {[...Array(26)].map((_, i) => <i key={i} style={{ position: "fixed", top: 0, left: `${(i * 37) % 100}%`, width: 9, height: 14, borderRadius: 2, background: [C, C2, "#fbbf24", "#22c55e"][i % 4], animation: `svxfall ${2.5 + (i % 5) * .4}s ${i * .08}s linear forwards`, pointerEvents: "none" }} />)}
    <div style={{ ...card, padding: 34, maxWidth: 520, textAlign: "center", animation: "svxpop .5s ease-out" }}><div style={{ fontSize: 64 }}>🎉</div><div style={{ fontSize: 22 * fs, fontWeight: 900, color: C, fontFamily: `'${th.hfont || th.font}'` }}>{d.title}</div><div style={{ fontSize: 16 * fs, fontWeight: 700, color: "#334155", marginTop: 10, lineHeight: 1.9 }}>{d.thanks}</div></div></div>;
  return <div dir="rtl" className="svxv" style={{ boxSizing: "border-box", background: svxBg(th), minHeight: preview ? "auto" : "100vh", fontFamily: `'${th.font}',sans-serif`, padding: preview ? 12 : "16px 12px 60px", borderRadius: preview ? 18 : 0 }}>
    <style>{`.svxv *{box-sizing:border-box}.svxv input,.svxv textarea,.svxv button{max-width:100%}`}</style>
    <div style={{ maxWidth: 780, margin: "0 auto", display: "grid", gap: 14 }}>
      <div ref={hdr} onPointerMove={onMove} onPointerUp={() => { drag.current = null; }} style={{ position: "relative", overflow: "hidden", borderRadius: R + 4, color: "#fff", minHeight: 210, background: d.cover ? `linear-gradient(180deg,rgba(0,0,0,.15),${C}ee),url(${d.cover}) center/cover` : `radial-gradient(120% 140% at 85% 0%,${C2} 0%,${C} 55%,${C} 100%)`, padding: "26px 24px 22px", boxShadow: `0 26px 50px -30px ${C}`, touchAction: editStickers ? "none" : "auto" }}>
        {!d.cover && <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,.14) 1.5px,transparent 1.6px)", backgroundSize: "20px 20px", pointerEvents: "none" }} />}
        {d.stickers.map(s => <span key={s.id} onPointerDown={e => onDown(e, s)} style={{ position: "absolute", right: `${s.x}%`, top: `${s.y}%`, fontSize: s.s, transform: `translate(50%,-50%) rotate(${s.r || 0}deg)`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.25))", cursor: editStickers ? "grab" : "default", userSelect: "none", zIndex: 2, outline: editStickers ? "2px dashed rgba(255,255,255,.6)" : "none", borderRadius: 10 }}>{s.e}</span>)}
        <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          {th.logo && logo && <img src={logo} alt="" style={{ width: 66, height: 66, borderRadius: "50%", background: "#fff", padding: 4, objectFit: "contain" }} />}
          <div style={{ flex: 1, minWidth: 200 }}><div style={{ fontSize: 13 * fs, fontWeight: 800, opacity: .9 }}>{SDX_SCHOOL}{d.dateH ? ` • ${d.dateH} هـ` : ""}</div>
            <h1 style={{ fontSize: 30 * fs, fontWeight: 900, lineHeight: 1.35, margin: "4px 0", fontFamily: `'${th.hfont || th.font}',sans-serif` }}>{d.title || "عنوان الاستبانة"}</h1>
            {d.sub && <div style={{ fontSize: 15 * fs, fontWeight: 700, opacity: .95 }}>{d.sub}</div>}
            {d.targets.length > 0 && <div className="flex gap-1 flex-wrap" style={{ marginTop: 8 }}>{d.targets.map(t => <span key={t} style={{ background: "rgba(255,255,255,.18)", border: "1px solid rgba(255,255,255,.35)", borderRadius: 999, padding: "2px 12px", fontSize: 12.5 * fs, fontWeight: 800 }}>👥 {t}</span>)}</div>}
          </div></div></div>
      {(d.intro || d.imgs.length > 0) && <div style={{ ...card, padding: 20 }}>
        {d.intro && <div style={{ fontSize: 15.5 * fs, lineHeight: 2, color: "#1e293b" }} dangerouslySetInnerHTML={{ __html: svxSan(d.intro) }} />}
        {d.imgs.length > 0 && <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(d.imgs.length, 3)},minmax(0,1fr))`, gap: 10, marginTop: d.intro ? 14 : 0 }}>{d.imgs.map((m, i) => <img key={i} src={m} alt="" style={{ width: "100%", borderRadius: R - 6, objectFit: "cover", maxHeight: 260 }} />)}</div>}
      </div>}
      {!preview || true ? <div style={{ position: "sticky", top: 0, zIndex: 5, ...card, padding: "8px 14px", display: "flex", alignItems: "center", gap: 10 }}><b style={{ fontSize: 13, color: C }}>التقدم</b><div style={{ flex: 1, height: 10, borderRadius: 99, background: "#eef2f7", overflow: "hidden" }}><div style={{ width: `${ans.length ? 100 * nAns / ans.length : 0}%`, height: "100%", background: `linear-gradient(90deg,${C2},${C})`, transition: "width .4s" }} /></div><b style={{ fontSize: 13, color: C }}>{nAns}/{ans.length}</b></div> : null}
      {lock && <div style={{ ...card, padding: 14, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", background: `linear-gradient(90deg,${C}10,#fff)`, border: `1.5px solid ${C}40` }}><span style={{ width: 46, height: 46, borderRadius: 14, display: "grid", placeItems: "center", fontSize: 24, background: `linear-gradient(135deg,${C2},${C})`, color: "#fff", flex: "none" }}>{lock.v === "parent" ? "👪" : "👨‍🏫"}</span>
        <div style={{ flex: 1, minWidth: 180 }}><div style={{ fontSize: 12 * fs, fontWeight: 800, color: "#15803d" }}>✅ تم التحقق من الهوية</div><div style={{ fontSize: 17 * fs, fontWeight: 900, color: "#0f172a" }}>{lock.v === "parent" ? `ولي أمر الطالب: ${lock.stu}` : lock.name}</div><div style={{ fontSize: 12.5 * fs, fontWeight: 700, color: "#64748b" }}>{[lock.v === "parent" ? lock.cls : lock.role, lock.grp].filter(Boolean).join(" • ")}{d.ask.name === "none" ? " • 🔒 مشاركتك سرية — يُستخدم التحقق لمنع التكرار فقط" : ""}</div></div>
        {lock.v === "parent" && d.ask.name !== "none" && <label style={{ fontWeight: 800, fontSize: 13 * fs, color: "#334155", minWidth: 200, flex: 1 }}>👤 اسم ولي الأمر (اختياري)<input value={who.name} onChange={e => setWho({ ...who, name: e.target.value })} style={{ display: "block", width: "100%", marginTop: 4, height: 40, borderRadius: 12, border: "1.5px solid #e2e8f0", padding: "0 12px", fontFamily: "inherit", fontSize: 15 }} /></label>}</div>}
      {!lock && (d.ask.name !== "none" || (!fixGrp && d.ask.grp && d.targets.length > 1) || d.ask.cls || d.ask.pick) && <div style={{ ...card, padding: 16, display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
        {d.ask.pick && !lock && <label id="svq-_cls" style={{ fontWeight: 800, fontSize: 13.5 * fs, color: miss._cls ? "#dc2626" : "#334155" }}>🏫 الصف والفصل *<select value={who.ck || ""} onChange={e => { setWho({ ...who, ck: e.target.value, stu: "" }); setMiss(m => ({ ...m, _cls: false })); }} style={{ display: "block", width: "100%", marginTop: 4, height: 44, borderRadius: 12, border: `1.5px solid ${miss._cls ? "#dc2626" : "#e2e8f0"}`, padding: "0 10px", fontFamily: "inherit", fontSize: 15, fontWeight: 700, background: "#fff" }}><option value="">{ros ? "— اختر الصف —" : "⏳ جارٍ التحميل…"}</option>{pkCls.map(k => <option key={k} value={k}>{cnm(k)}</option>)}</select></label>}
        {d.ask.pick && !lock && <label id="svq-_stu" style={{ fontWeight: 800, fontSize: 13.5 * fs, color: miss._stu ? "#dc2626" : "#334155" }}>🎓 اسم الطالب *<select value={who.stu || ""} disabled={!who.ck} onChange={e => { setWho({ ...who, stu: e.target.value }); setMiss(m => ({ ...m, _stu: false })); }} style={{ display: "block", width: "100%", marginTop: 4, height: 44, borderRadius: 12, border: `1.5px solid ${miss._stu ? "#dc2626" : "#e2e8f0"}`, padding: "0 10px", fontFamily: "inherit", fontSize: 15, fontWeight: 700, background: who.ck ? "#fff" : "#f1f5f9" }}><option value="">{who.ck ? "— اختر اسم الطالب —" : "اختر الصف أولاً"}</option>{pkStu.map(n => <option key={n} value={n}>{n}</option>)}</select></label>}
        {d.ask.name !== "none" && <label id="svq-_name" style={{ fontWeight: 800, fontSize: 13.5 * fs, color: miss._name ? "#dc2626" : "#334155" }}>👤 {d.ask.pick ? "اسم ولي الأمر" : "الاسم"} {d.ask.name === "req" ? "*" : "(اختياري)"}<input value={who.name} onChange={e => setWho({ ...who, name: e.target.value })} style={{ display: "block", width: "100%", marginTop: 4, height: 42, borderRadius: 12, border: `1.5px solid ${miss._name ? "#dc2626" : "#e2e8f0"}`, padding: "0 12px", fontFamily: "inherit", fontSize: 15 }} /></label>}
        {!fixGrp && d.ask.grp && d.targets.length > 1 && <div id="svq-_grp" style={{ fontWeight: 800, fontSize: 13.5 * fs, color: miss._grp ? "#dc2626" : "#334155" }}>👥 الفئة *<div className="flex gap-1 flex-wrap" style={{ marginTop: 4 }}>{d.targets.map(t => <button key={t} type="button" onClick={() => { setWho({ ...who, grp: t }); setMiss(m => ({ ...m, _grp: false })); }} style={{ padding: "8px 14px", borderRadius: 12, border: `2px solid ${who.grp === t ? C : "#e2e8f0"}`, background: who.grp === t ? C : "#fff", color: who.grp === t ? "#fff" : "#334155", fontFamily: "inherit", fontWeight: 800, cursor: "pointer" }}>{t}</button>)}</div></div>}
        {d.ask.cls && !d.ask.pick && <label style={{ fontWeight: 800, fontSize: 13.5 * fs, color: "#334155" }}>🏫 الصف / الفصل (اختياري)<input value={who.cls} onChange={e => setWho({ ...who, cls: e.target.value })} style={{ display: "block", width: "100%", marginTop: 4, height: 42, borderRadius: 12, border: "1.5px solid #e2e8f0", padding: "0 12px", fontFamily: "inherit", fontSize: 15 }} /></label>}
      </div>}
      {Q.map(q => { if (q.t === "section") return <div key={q.id} style={{ borderRadius: R, padding: "14px 18px", background: `linear-gradient(90deg,${C},${C2})`, color: "#fff", boxShadow: `0 14px 30px -24px ${C}` }}><div style={{ fontSize: 19 * fs, fontWeight: 900, fontFamily: `'${th.hfont || th.font}'` }}>📂 {q.text || "قسم"}</div>{q.desc && <div style={{ fontSize: 13.5 * fs, opacity: .95, fontWeight: 600 }}>{q.desc}</div>}{q.img && <img src={q.img} alt="" style={{ marginTop: 10, width: "100%", maxHeight: 220, objectFit: "cover", borderRadius: R - 8 }} />}</div>;
        qn++; const v = a[q.id]; const bad = miss[q.id];
        return <div key={q.id} id={"svq-" + q.id} style={{ ...card, padding: 18, border: bad ? "2px solid #dc2626" : card.border, transition: "border .2s" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}><span style={{ flex: "none", width: 32, height: 32, borderRadius: 10, background: `${C}18`, color: C, display: "grid", placeItems: "center", fontWeight: 900 }}>{qn}</span>
            <div style={{ flex: 1 }}><div style={{ fontSize: 16 * fs, fontWeight: 800, lineHeight: 1.7, color: "#0f172a" }}>{q.text || <span style={{ color: "#94a3b8" }}>نص السؤال…</span>}{q.req && <span style={{ color: "#dc2626" }}> *</span>}</div>{q.desc && <div style={{ fontSize: 13 * fs, color: "#64748b", fontWeight: 600 }}>{q.desc}</div>}</div></div>
          {q.img && <img src={q.img} alt="" style={{ marginTop: 10, width: "100%", maxHeight: 280, objectFit: "contain", borderRadius: R - 8, background: "#f8fafc" }} />}
          <div style={{ marginTop: 12 }}>
            {q.t === "likert" && (() => { const S = svxScale(q), k = S.length, emo = k === 5 && svxLblOf(q) === "none", wide = k > 5 || S.some(x => String(x).length > 16); return <div style={{ display: "grid", gridTemplateColumns: wide ? "1fr" : `repeat(${k},minmax(0,1fr))`, gap: 6 }}>{S.map((o, i) => { const on = v === i, cl = svxCol(k, i), L = svxL(q, i); return <button key={i} type="button" onClick={() => set(q.id, i)} style={{ padding: wide ? "10px 14px" : "10px 4px", borderRadius: 14, border: `2px solid ${on ? cl : "#e2e8f0"}`, background: on ? cl : "#fff", color: on ? "#fff" : "#334155", fontFamily: "inherit", fontWeight: 800, fontSize: 12.5 * fs, cursor: "pointer", transition: "all .15s", transform: on ? "translateY(-2px)" : "none", display: wide ? "flex" : "block", alignItems: "center", gap: 10, textAlign: wide ? "right" : "center" }}>{emo ? <div style={{ fontSize: 20 }}>{["😍", "🙂", "😐", "🙁", "😞"][i]}</div> : L ? <div style={{ width: 26, height: 26, borderRadius: 9, margin: wide ? 0 : "0 auto 4px", flex: "none", display: "grid", placeItems: "center", fontWeight: 900, background: on ? "rgba(255,255,255,.25)" : cl + "1a", color: on ? "#fff" : cl }}>{L}</div> : null}{o || `فقرة ${i + 1}`}</button>; })}</div>; })()}
            {q.t === "stars" && <div style={{ display: "flex", gap: 6, direction: "ltr", justifyContent: "flex-end" }}>{[1, 2, 3, 4, 5].map(n => <button key={n} type="button" onClick={() => set(q.id, n)} style={{ fontSize: 34, background: "none", border: "none", cursor: "pointer", filter: v >= n ? "none" : "grayscale(1) opacity(.35)", transform: v === n ? "scale(1.15)" : "none", transition: "all .15s" }}>⭐</button>)}</div>}
            {q.t === "yesno" && <div style={{ display: "flex", gap: 8 }}>{[["yes", "نعم", "#15803d"], ["no", "لا", "#dc2626"]].map(([k, l, col]) => <button key={k} type="button" onClick={() => set(q.id, k)} style={{ flex: 1, padding: 12, borderRadius: 14, border: `2px solid ${v === k ? col : "#e2e8f0"}`, background: v === k ? col : "#fff", color: v === k ? "#fff" : "#334155", fontFamily: "inherit", fontWeight: 900, fontSize: 16, cursor: "pointer" }}>{l}</button>)}</div>}
            {(q.t === "single" || q.t === "multi") && <div style={{ display: "grid", gap: 6 }}>{q.opts.map((o, i) => { const on = q.t === "single" ? v === i : Array.isArray(v) && v.includes(i); return <button key={i} type="button" onClick={() => { if (q.t === "multi" && q.max && Array.isArray(v) && !v.includes(i) && v.length >= q.max) { setErr(`يمكن اختيار ${q.max} محاور كحد أقصى`); return; } setErr(""); set(q.id, q.t === "single" ? i : (Array.isArray(v) ? (v.includes(i) ? v.filter(x => x !== i) : [...v, i]) : [i])); }} style={{ textAlign: "right", padding: "11px 14px", borderRadius: 14, border: `2px solid ${on ? C : "#e2e8f0"}`, background: on ? `${C}12` : "#fff", fontFamily: "inherit", fontWeight: 700, fontSize: 14.5 * fs, cursor: "pointer", display: "flex", gap: 10, alignItems: "center" }}><span style={{ width: 22, height: 22, borderRadius: q.t === "single" ? "50%" : 6, border: `2px solid ${on ? C : "#cbd5e1"}`, background: on ? C : "#fff", color: "#fff", display: "grid", placeItems: "center", fontSize: 13, flex: "none" }}>{on ? "✓" : ""}</span>{svxL(q, i) && <b style={{ color: C, minWidth: 22, flex: "none" }}>{svxL(q, i)})</b>}<span>{o || `خيار ${i + 1}`}{q.oth === i ? <small style={{ color: "#94a3b8" }}> (اذكر)</small> : null}</span></button>; })}{q.oth != null && (q.t === "single" ? v === q.oth : Array.isArray(v) && v.includes(q.oth)) && <input autoFocus value={a[q.id + "_o"] || ""} onChange={e => set(q.id + "_o", e.target.value)} placeholder="✍️ اكتب هنا…" style={{ height: 44, borderRadius: 14, border: `1.5px solid ${C}`, padding: "0 14px", fontFamily: "inherit", fontSize: 15 }} />}{q.t === "multi" && <small style={{ color: "#64748b", fontWeight: 700, fontSize: 12 * fs }}>☑️ يمكنك اختيار أكثر من إجابة</small>}</div>}
            {q.t === "nps" && <div style={{ display: "grid", gridTemplateColumns: "repeat(11,minmax(0,1fr))", gap: 4, direction: "ltr" }}>{[...Array(11)].map((_, n) => <button key={n} type="button" onClick={() => set(q.id, n)} style={{ padding: "10px 0", borderRadius: 10, border: `2px solid ${v === n ? C : "#e2e8f0"}`, background: v === n ? C : n <= 6 ? "#fef2f2" : n <= 8 ? "#fffbeb" : "#f0fdf4", color: v === n ? "#fff" : "#334155", fontFamily: "inherit", fontWeight: 900, cursor: "pointer" }}>{n}</button>)}</div>}
            {q.t === "text" && <input value={v || ""} onChange={e => set(q.id, e.target.value)} placeholder="اكتب إجابتك…" style={{ width: "100%", height: 46, borderRadius: 14, border: "1.5px solid #e2e8f0", padding: "0 14px", fontFamily: "inherit", fontSize: 15 }} />}
            {q.t === "long" && <textarea value={v || ""} onChange={e => set(q.id, e.target.value)} rows={4} placeholder="اكتب إجابتك بالتفصيل…" style={{ width: "100%", borderRadius: 14, border: "1.5px solid #e2e8f0", padding: 12, fontFamily: "inherit", fontSize: 15, lineHeight: 1.8 }} />}
          </div></div>; })}
      {err && <div style={{ ...card, padding: 12, textAlign: "center", fontWeight: 900, color: err.startsWith("👁") ? C : "#dc2626" }}>{err}</div>}
      <button type="button" disabled={busy} onClick={submit} style={{ padding: 16, borderRadius: R, border: "none", background: `linear-gradient(135deg,${C2},${C})`, color: "#fff", fontFamily: "inherit", fontWeight: 900, fontSize: 18 * fs, cursor: "pointer", boxShadow: `0 18px 34px -20px ${C}` }}>{busy ? "⏳ جارٍ الإرسال…" : "📨 إرسال الإجابات"}</button>
    </div></div>;
}


function TchMsgStrip({ onHd, onHfx, onCv }) {
  const [D, setD] = useState(null);
  useEffect(() => { let a = true; const f = async () => { try { const [o, cm, nmz, sg] = await Promise.all([maGet(HD_OBJ), maGet(HFX_CM), maGet(HD_T), maGet(CV_SIG)]); const N = ptObj(nmz); const SG = Object.values(ptObj(sg)).filter(x => x && x.sig && !x.seenA).sort((x, y) => (y.at || 0) - (x.at || 0));
      const H = []; Object.entries(ptObj(o)).forEach(([hk, x]) => Object.entries(ptObj(x)).forEach(([k, v]) => { if (v && v.st === "new") H.push({ n: v.n || ptObj(N[hk]).n || "معلم", k, kind: v.kind || "obj", at: v.at || 0 }); }));
      const M = []; Object.entries(ptObj(cm)).forEach(([id, x]) => hfxCmList(x).forEach(m => { if (!m.seen) M.push({ n: m.n || "معلم", k: m.k, at: m.at || 0 }); }));
      H.sort((x, y) => y.at - x.at); M.sort((x, y) => y.at - x.at); if (a) setD({ H, M, SG }); } catch {} };
    f(); const t = setInterval(f, 60000); return () => { a = false; clearInterval(t); }; }, []);
  if (!D || (!D.H.length && !D.M.length && !D.SG.length)) return null;
  const nm2 = n => String(n).split(" ").slice(0, 2).join(" ");
  const chip = (on, ic, t, sub, bg) => <button type="button" onClick={on || undefined} style={{ all: "unset", cursor: on ? "pointer" : "default", boxSizing: "border-box", flex: "1 1 260px", display: "flex", alignItems: "center", gap: 10, borderRadius: 16, padding: "9px 13px", color: "#fff", background: bg, fontFamily: "inherit", minWidth: 0 }}>
    <span style={{ fontSize: 22 }}>{ic}</span><span style={{ minWidth: 0, flex: 1 }}><b style={{ fontSize: 14, display: "block" }}>{t}</b><span style={{ fontSize: 12, fontWeight: 800, opacity: .9, display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{sub}</span></span></button>;
  return <div dir="rtl" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
    {D.H.length > 0 && chip(onHd, "🙋", `${maAr(D.H.length)} طلب من المعلمين (استئذان/اعتراض على الدوام)`, D.H.slice(0, 3).map(x => `${nm2(x.n)} • ${(HD_OBK[x.kind] || HD_OBK.obj).l}`).join("، "), "linear-gradient(135deg,#0c4a6e,#0e7490)")}
    {D.SG.length > 0 && chip(onCv, "✍️", `${maAr(D.SG.length)} معلم وقّع على خلاصة الزيارات الصفية`, D.SG.slice(0, 3).map(x => nm2(x.n || "")).join("، "), "linear-gradient(135deg,#065f46,#0d4f3c)")}
    {D.M.length > 0 && chip(onHfx, "📑", `${maAr(D.M.length)} رسالة على المساءلات${D.M.some(m => m.k === "obj") ? " (فيها اعتراض)" : ""}`, D.M.slice(0, 3).map(x => nm2(x.n)).join("، "), D.M.some(m => m.k === "obj") ? "linear-gradient(135deg,#7f1d1d,#b91c1c)" : "linear-gradient(135deg,#312e81,#4338ca)")}
  </div>;
}


function TchScoreView({ me, admin = false }) {
  const [k, setK] = useState("m"); const [D, setD] = useState(null); const [err, setErr] = useState(""); const [sel, setSel] = useState(null);
  useEffect(() => { setD(null); setErr(""); tchScores(k).then(setD).catch(e => setErr(String(e && e.message || e))); }, [k]);
  const per = [["w", "هذا الأسبوع"], ["m", "هذا الشهر"], ["term", "الفصل الدراسي"]];
  const hdr = <div className="flex gap-2 flex-wrap">{per.map(([kk, l]) => <button key={kk} className={`ma-tab ${k === kk ? "on" : ""}`} onClick={() => setK(kk)}>{l}</button>)}</div>;
  if (err) return <div className="ma-card p-6 text-center" style={{ color: "#b91c1c", fontWeight: 800 }}>⚠️ {err}</div>;
  if (!D) return <div className="grid gap-3">{hdr}<div className="p-10 text-center font-bold text-gray-400">⏳ جارٍ حساب الانضباط والترتيب…</div></div>;
  const mine = admin && sel != null ? D.L.find(x => x.ti === sel) : null;
  const meRow = !admin ? (D.L.find(x => cvNorm(x.n) === cvNorm(me.name)) || D.L.find(x => cvMatch(me.name, { a: { name: x.n } }) === "a")) : null;
  const ring = (v, l, sz = 120) => { const L = scLvl(v); return <div style={{ width: sz, height: sz, borderRadius: "50%", display: "grid", placeItems: "center", background: `conic-gradient(${L[1]} ${(v || 0) * 3.6}deg,#e2e8f0 0)`, flex: "none" }}><div style={{ width: sz - 22, height: sz - 22, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", textAlign: "center", lineHeight: 1.1 }}><b style={{ fontSize: sz / 4.4, color: L[1] }}>{v == null ? "—" : maAr(v) + "٪"}</b><small style={{ fontSize: 10.5, fontWeight: 800, color: "#64748b" }}>{l}</small></div></div>; };
  const Card = ({ r }) => { const L = scLvl(r.score); const comp = [["hd", "🕘 الحضور والانصراف (حضوري)", r.hd ? `${maAr(r.hd.days)} يوم • تأخر ${maAr(r.hd.lateDays)} يوم (${maAr(r.hd.late)} د) • انصراف مبكر ${maAr(r.hd.earlyDays)} • غياب ${maAr(r.hd.abs)} • استئذان ${maAr(r.hd.perm)}` : "لم يُرفع تقرير حضوري للفترة"], ["asm", "🎺 حضور الطابور", r.asm ? `${maAr(r.asm.n)} يوم حصر • لم يحضر ${maAr(r.asm.a)} • متأخر ${maAr(r.asm.l + r.asm.lx)}${r.asm.lm ? ` (${maAr(r.asm.lm)} د)` : ""} • مستأذن ${maAr(r.asm.x)} • غائب ${maAr(r.asm.g)}` : "لا يوجد حصر للطابور"], ["tt", "📚 الانضباط في الحصص", `${maAr(r.sch)} حصة • تأخر ${maAr(r.late)}${r.lm ? ` (${maAr(r.lm)} د)` : ""} • خروج مبكر ${maAr(r.early)} • حصص غياب ${maAr(r.ab)} • غطّى انتظاراً ${maAr(r.sub)}`], ["pr", "📘 التحضير", r.pr ? `متوسط الإنجاز ${maAr(Math.round(r.pr.mean ?? 0))}٪ • ترتيبه في التحضير ${maAr(r.pr.rank)}` : "لا يوجد تقرير تحضير للفترة"]];
    return <div className="grid gap-3">
      <div className="ma-card p-4" style={{ background: `linear-gradient(135deg,#0f1e3d,#1e3a8a 60%,#0f766e)`, color: "#fff" }}><div className="flex items-center gap-4 flex-wrap">{ring(r.score, "المؤشر العام", 132)}<div style={{ flex: 1, minWidth: 200 }}><div style={{ fontSize: 13, fontWeight: 800, opacity: .85 }}>{admin ? "بطاقة المعلم" : "بطاقتي الشاملة"} • {asmHij(maDate(D.f))} — {asmHij(maDate(D.t))}</div><div style={{ fontSize: 22, fontWeight: 900 }}>أ. {r.n}</div><div className="flex gap-2 flex-wrap mt-2"><span style={{ background: L[2], color: L[1], borderRadius: 999, padding: "4px 14px", fontWeight: 900 }}>{L[0]}</span>{r.rank && <span style={{ background: "#fbbf24", color: "#1e1b4b", borderRadius: 999, padding: "4px 14px", fontWeight: 900 }}>🏆 الترتيب {maAr(r.rank)} من {maAr(D.n)}</span>}{D.avg != null && <span style={{ background: "rgba(255,255,255,.16)", borderRadius: 999, padding: "4px 14px", fontWeight: 800 }}>متوسط المدرسة {maAr(D.avg)}٪ {r.score != null ? (r.score >= D.avg ? "⬆️ أعلى من المتوسط" : "⬇️ أقل من المتوسط") : ""}</span>}</div></div></div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 10 }}>{comp.map(([kk, t, d]) => { const v = r.C[kk]; const Lv = scLvl(v); return <div key={kk} className="ma-card p-3" style={{ borderTop: `4px solid ${Lv[1]}` }}><div className="flex items-center gap-3">{ring(v, `الوزن ${maAr(SCW[kk])}٪`, 86)}<div style={{ flex: 1 }}><b style={{ fontSize: 14 }}>{t}</b><div style={{ fontSize: 12, fontWeight: 700, color: "#475569", lineHeight: 1.8, marginTop: 2 }}>{d}</div></div></div></div>; })}</div>
      {r.hd && r.hd.L.filter(x => x.late || x.early || x.kind === "abs" || x.kind === "perm").length > 0 && <div className="ma-card p-3"><b>🕘 تفاصيل الحضور التي عليها ملاحظة</b><div style={{ overflowX: "auto" }}><table className="nq-tbl" style={{ marginTop: 6, minWidth: 460 }}><thead><tr><th>اليوم</th><th>الحالة</th><th>الحضور</th><th>الانصراف</th><th>تأخر</th><th>انصراف مبكر</th></tr></thead><tbody>{r.hd.L.filter(x => x.late || x.early || x.kind === "abs" || x.kind === "perm").sort((a, b) => b.k.localeCompare(a.k)).map(x => <tr key={x.k}><td>{maDay(maDate(x.k))} {asmHij(maDate(x.k), false)}</td><td><span className="sc-badge" style={{ background: (HD_KIND[x.kind] || {}).bg, color: (HD_KIND[x.kind] || {}).c }}>{(HD_KIND[x.kind] || {}).l || x.st}</span></td><td>{hdHM(x.a)}</td><td>{hdHM(x.d)}</td><td style={{ color: "#c2410c" }}>{x.late ? hdDur(x.late) : "—"}</td><td style={{ color: "#7c3aed" }}>{x.early ? hdDur(x.early) : "—"}</td></tr>)}</tbody></table></div></div>}
      {r.asm && r.asm.list.length > 0 && <div className="ma-card p-3"><b>🎺 أيام الطابور التي عليها ملاحظة</b><div className="flex gap-1 flex-wrap mt-2">{r.asm.list.sort((a, b) => b.dk.localeCompare(a.dk)).map((x, i) => { const S0 = ASM_ST[x.st] || {}; return <span key={i} className="sc-badge" style={{ background: S0.bg, color: S0.c }}>{S0.ic} {asmHij(maDate(x.dk), false)} {S0.l}{x.t ? ` ${mlFmtT(x.t)}` : ""}{x.note ? ` — ${x.note}` : ""}</span>; })}</div></div>}
      <div className="ma-card p-3"><b>📝 الملاحظات المرصودة ({maAr(r.notes.length + r.prNotes.length)})</b>{!r.notes.length && !r.prNotes.length && <div style={{ color: "#15803d", fontWeight: 900, marginTop: 6 }}>🌟 لا توجد ملاحظات خلال الفترة — أحسنت</div>}
        {r.prNotes.map((x, i) => <div key={"p" + i} style={{ fontSize: 13, fontWeight: 700, padding: "5px 0", borderBottom: "1px dashed #e2e8f0" }}>📘 <b>ملاحظة الإدارة على التحضير:</b> {x.t} <small style={{ color: "#94a3b8" }}>{x.at ? asmHij(new Date(x.at)) : ""}</small></div>)}
        {r.notes.sort((a, b) => b.k.localeCompare(a.k) || a.p - b.p).map((x, i) => <div key={i} style={{ fontSize: 13, fontWeight: 700, padding: "5px 0", borderBottom: "1px dashed #e2e8f0" }}>{x.st === "late" ? "⏰" : x.st === "early" ? "🚪" : x.kd === "absent" ? "❌" : /^(⭐|👍|💻|🎯)/.test(x.nt) ? "⭐" : "📝"} {maDay(maDate(x.k)).replace("ال", "")} {asmHij(maDate(x.k), false)} • الحصة {TT_ORD[x.p] || maAr(x.p + 1)} • {maClassName(x.ck)} — {[x.det, x.nt].filter(Boolean).join(" • ") || "غياب عن الحصة"}</div>)}</div>
      <small style={{ color: "#64748b", fontWeight: 700, lineHeight: 1.8 }}>المؤشر العام = متوسط مرجّح: الحضور والانصراف {maAr(SCW.hd)}٪ • الحصص {maAr(SCW.tt)}٪ • الطابور {maAr(SCW.asm)}٪ • التحضير {maAr(SCW.pr)}٪ (يُحسب من المكونات المتوفرة فقط). الترتيب بين {maAr(D.n)} معلماً ولا تظهر بيانات الزملاء.</small>
    </div>; };
  if (!admin) return <div className="grid gap-3" dir="rtl">{hdr}{meRow ? <Card r={meRow} /> : <div className="ma-card p-6 text-center font-bold" style={{ color: "#64748b" }}>لم يُعثر على اسمك في الجدول المدرسي — راجع الإدارة</div>}</div>;
  const R = [...D.L].sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  const print = () => inOpen(`<section class="pg">${inHdr("ترتيب المعلمين في الانضباط الشامل", `${asmHij(maDate(D.f))}<br>إلى ${asmHij(maDate(D.t))}`)}<table><thead><tr><th>الترتيب</th><th class="r">المعلم</th><th>الحضور (حضوري)</th><th>الطابور</th><th>الحصص</th><th>التحضير</th><th>المؤشر العام</th><th>المستوى</th></tr></thead><tbody>${R.map(r => { const L = scLvl(r.score); const f = v => v == null ? "—" : maAr(v) + "٪"; return `<tr><td><b>${r.rank ? maAr(r.rank) : "—"}</b></td><td class="r"><b>${ptEsc(r.n)}</b></td><td>${f(r.C.hd)}</td><td>${f(r.C.asm)}</td><td>${f(r.C.tt)}</td><td>${f(r.C.pr)}</td><td><b style="color:${L[1]}">${f(r.score)}</b></td><td><span class="lv" style="background:${L[2]};color:${L[1]}">${L[0]}</span></td></tr>`; }).join("")}</tbody></table><div style="font-size:10px;margin-top:6px">الأوزان: الحضور ${maAr(SCW.hd)}٪ • الحصص ${maAr(SCW.tt)}٪ • الطابور ${maAr(SCW.asm)}٪ • التحضير ${maAr(SCW.pr)}٪ — متوسط المدرسة ${D.avg == null ? "—" : maAr(D.avg) + "٪"}</div>${inSig("", "وكيل الشؤون التعليمية")}</section>`, "ترتيب المعلمين", "th{background:#1e3a8a}");
  return <div className="grid gap-3" dir="rtl"><div className="flex gap-2 flex-wrap items-center">{hdr}<button className="ma-btn gold" style={{ marginRight: "auto" }} onClick={print}>🖨 طباعة الترتيب</button></div>
    {sel != null && mine ? <><button className="ma-btn" onClick={() => setSel(null)}>→ رجوع للترتيب</button><Card r={mine} /></> :
    <div className="ma-card" style={{ overflowX: "auto", padding: 8 }}><table className="nq-tbl" style={{ minWidth: 640 }}><thead><tr><th>الترتيب</th><th style={{ textAlign: "right" }}>المعلم</th><th>الحضور</th><th>الطابور</th><th>الحصص</th><th>التحضير</th><th>المؤشر العام</th><th></th></tr></thead><tbody>{R.map(r => { const L = scLvl(r.score); const f = v => v == null ? "—" : maAr(v) + "٪"; return <tr key={r.ti}><td><b>{r.rank ? maAr(r.rank) : "—"}</b></td><td style={{ textAlign: "right", fontWeight: 800 }}>{r.n}</td><td>{f(r.C.hd)}</td><td>{f(r.C.asm)}</td><td>{f(r.C.tt)}</td><td>{f(r.C.pr)}</td><td><span className="sc-badge" style={{ background: L[2], color: L[1] }}>{f(r.score)} {L[0]}</span></td><td><button className="ma-btn" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => setSel(r.ti)}>البطاقة</button></td></tr>; })}</tbody></table></div>}
  </div>;
}


function tchCertPrint(name, perLbl, score, f, t) {
  const L = SCHOOL_LOGO; const D = new Date();
  printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>شهادة شكر وتقدير</title><link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700;800&family=Amiri:wght@400;700&display=swap" rel="stylesheet"><style>
@page{size:A4 landscape;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{margin:0;font-family:'Noto Kufi Arabic',Tahoma,sans-serif}
.c{width:297mm;height:210mm;position:relative;background:radial-gradient(circle at 50% 40%,#fffdf5,#f7f1e1);padding:14mm;overflow:hidden}
.f{position:absolute;inset:8mm;border:3px solid #a8874a;border-radius:6px}.f2{position:absolute;inset:11mm;border:1px solid #0d4f3c;border-radius:4px}
.cr{position:absolute;width:44mm;height:44mm;border:2px solid #a8874a}.cr.a{top:5mm;right:5mm;border-left:0;border-bottom:0}.cr.b{top:5mm;left:5mm;border-right:0;border-bottom:0}.cr.c{bottom:5mm;right:5mm;border-left:0;border-top:0}.cr.d{bottom:5mm;left:5mm;border-right:0;border-top:0}
.in{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4mm;padding:0 22mm}
.hd{position:absolute;top:16mm;right:22mm;font-size:11pt;font-weight:700;color:#12305a;line-height:1.8;text-align:center}.lg{position:absolute;top:14mm;left:22mm;width:26mm}
h1{margin:0;font-family:'Amiri',serif;font-size:46pt;color:#0d4f3c;font-weight:700}h2{margin:0;font-size:14pt;color:#a8874a;letter-spacing:4px}
.t{font-family:'Amiri',serif;font-size:20pt;line-height:2;color:#1e293b}.n{font-size:26pt;font-weight:800;color:#12305a;border-bottom:2px solid #a8874a;padding:0 10mm}
.sg{position:absolute;bottom:20mm;left:28mm;text-align:center;font-weight:700;color:#12305a;font-size:12pt;line-height:2}.dt{position:absolute;bottom:20mm;right:28mm;text-align:center;font-size:11pt;color:#475569;line-height:2}
.seal{width:28mm;height:28mm;border-radius:50%;border:3px double #a8874a;display:grid;place-items:center;color:#a8874a;font-weight:800;font-size:10pt;margin:0 auto}
</style></head><body><div class="c"><div class="f"></div><div class="f2"></div><i class="cr a"></i><i class="cr b"></i><i class="cr c"></i><i class="cr d"></i>
<div class="hd">المملكة العربية السعودية<br>وزارة التعليم<br>${SP.region}<br>${HFX_SCHOOL}</div><img class="lg" src="${L}">
<div class="in"><h2>شهادة</h2><h1>شكر وتقدير</h1>
<div class="t">تتقدم إدارة ${HFX_SCHOOL} بخالص الشكر والتقدير للأستاذ الفاضل</div><div class="n">${ptEsc(name)}</div>
<div class="t">تقديراً لانضباطه المتميز في الحضور والطابور والحصص والتحضير خلال ${perLbl}<br>بنسبة انضباط عامة <b style="color:#0d4f3c">${maAr(score)}٪</b>، سائلين الله له دوام التوفيق والسداد</div></div>
<div class="dt">صدرت في ${maHijri(D)}<br>الفترة: ${asmHij(maDate(f))} — ${asmHij(maDate(t))}</div>
<div class="sg">مدير المدرسة<br>${ptEsc(HDR_MGR)}<br><div class="seal">الختم</div></div>
</div><script>(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>print(),700))</script></body></html>`);
}

const tsbH = d => String(maHijri(d) || "").replace(/\s*[١1][٤4][٠-٩0-9]{2}.*$/, "");

const TSB_CSS = `
.tsb{display:grid;gap:12px;font-family:inherit}
.tsb>*{min-width:0}.tsb-k>*{min-width:0}
.tsb-hero{position:relative;overflow:hidden;border-radius:26px;padding:18px;color:#fff;background:radial-gradient(120% 140% at 100% 0%,#155e75 0%,#0f1e3d 52%,#111827 100%);box-shadow:0 26px 50px -30px rgba(15,30,61,.9)}
.tsb-hero:before{content:"";position:absolute;inset:auto -80px -120px auto;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(212,160,23,.28),transparent 65%)}
.tsb-top{display:flex;gap:16px;align-items:center;flex-wrap:wrap;position:relative}
.tsb-ring{--v:0;--c:#22c55e;width:128px;height:128px;border-radius:50%;flex:none;display:grid;place-items:center;background:conic-gradient(var(--c) calc(var(--v)*1%),rgba(255,255,255,.12) 0)}
.tsb-ring>div{width:104px;height:104px;border-radius:50%;background:#0f1e3d;display:grid;place-items:center;text-align:center;line-height:1.1}
.tsb-ring b{font-size:30px;font-weight:900}.tsb-ring small{font-size:11px;font-weight:800;opacity:.75;display:block}
.tsb-per{display:inline-flex;background:rgba(255,255,255,.1);border-radius:999px;padding:3px;gap:2px}
.tsb-per button{all:unset;cursor:pointer;padding:5px 12px;border-radius:999px;font-size:12.5px;font-weight:900;color:#cbd5e1}
.tsb-per button.on{background:#fff;color:#0f1e3d}
.tsb-rank{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px}
.tsb-rk{display:inline-flex;align-items:baseline;gap:6px;background:linear-gradient(135deg,#d4a017,#f59e0b);color:#1c1917;border-radius:16px;padding:6px 14px;font-weight:900}
.tsb-rk b{font-size:26px}.tsb-rk span{font-size:12.5px}
.tsb-chip{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:4px 11px;font-size:12px;font-weight:900}
.tsb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(168px,1fr));gap:10px}
.tsb-k{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:6px;align-content:start;border-radius:20px;padding:13px 14px;background:#fff;border:1px solid #e8edf3;box-shadow:0 10px 24px -20px rgba(15,23,42,.6);transition:transform .15s,box-shadow .15s;position:relative;overflow:hidden}
.tsb-k:hover{transform:translateY(-2px);box-shadow:0 18px 30px -20px rgba(15,23,42,.55)}
.tsb-k:after{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:var(--c)}
.tsb-kh{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;font-size:13px;font-weight:900;color:#334155}
.tsb-kh i{width:32px;height:32px;border-radius:11px;display:grid;place-items:center;background:var(--bg);color:var(--c);flex:none}
.tsb-kv{display:flex;align-items:baseline;gap:6px}.tsb-kv b{font-size:30px;font-weight:900;color:var(--c);line-height:1}
.tsb-kv span{font-size:12px;font-weight:900;color:#64748b}
.tsb-bar{height:7px;border-radius:9px;background:#eef2f7;overflow:hidden}.tsb-bar>i{display:block;height:100%;border-radius:9px;background:var(--c)}
.tsb-ks{font-size:11.5px;font-weight:800;color:#64748b;line-height:1.7}
.tsb-kr{margin-inline-start:auto;font-size:11px;font-weight:900;color:#0f1e3d;background:#fef3c7;border-radius:999px;padding:2px 8px;white-space:nowrap}
.tsb-card{border-radius:22px;padding:14px;background:#fff;border:1px solid #e8edf3}
.tsb-days{display:flex;align-items:flex-end;gap:4px;height:136px;padding:4px 2px 0;overflow-x:auto;scrollbar-width:thin}
.tsb-day{flex:1 0 22px;max-width:72px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;height:100%}
.tsb-day i{width:100%;border-radius:8px 8px 3px 3px;min-height:4px}
.tsb-day small{font-size:9.5px;font-weight:800;color:#94a3b8;white-space:nowrap}
.tsb-dots{display:flex;gap:2px;height:7px}.tsb-dots u{width:6px;height:6px;border-radius:9px;text-decoration:none}
.tsb-leg{display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;font-weight:800;color:#64748b;margin-top:8px}
.tsb-leg span{display:inline-flex;align-items:center;gap:5px}.tsb-leg u{width:9px;height:9px;border-radius:9px;text-decoration:none;display:inline-block}
.tsb-bad{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.tsb-bad span{font-size:11.5px;font-weight:900;border-radius:10px;padding:4px 9px}
@media (max-width:640px){.tsb-hero{padding:14px;border-radius:22px}.tsb-ring{width:104px;height:104px}.tsb-ring>div{width:84px;height:84px}.tsb-ring b{font-size:24px}.tsb-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.tsb-kv b{font-size:24px}.tsb-k{padding:11px}}
`;

const _tsbCache = {};

const tsbRank = (L, f, row) => { const v = f(row); if (v == null) return null; const A = L.map(f).filter(x => x != null); return { r: 1 + A.filter(x => x > v).length, n: A.length }; };

function TchStatsBoard({ me, go }) {
  const [k, setK] = useState(() => { try { return localStorage.getItem("tsb-k") || "m"; } catch { return "m"; } }); const [D, setD] = useState(_tsbCache[k] ? _tsbCache[k].d : null); const [err, setErr] = useState("");
  const [at, setAt] = useState(0);
  // 🔄 تحديث تلقائي كل ٢٠ ثانية (عند ظهور الصفحة) — «اليوم» = يوم العمل الحالي
  useEffect(() => { let a = true; try { localStorage.setItem("tsb-k", k); } catch {} const c = _tsbCache[k]; if (c && Date.now() - c.at < 2e4) { setD(c.d); setAt(c.at); } else { setD(c && c.d || null); } setErr("");
    const run = () => { const t = maWorkDay(); return tchScores(k === "d" ? [t, t] : k).then(d => { const now = Date.now(); _tsbCache[k] = { d, at: now }; if (a) { setD(d); setAt(now); } }).catch(e => a && !_tsbCache[k] && setErr(String(e && e.message || e))); };
    if (!c || Date.now() - c.at >= 2e4) run(); const iv = setInterval(() => { if (!document.hidden) run(); }, 20000); return () => { a = false; clearInterval(iv); }; }, [k]);
  const per = <div className="tsb-per">{[["d", "اليوم"], ["w", "الأسبوع"], ["m", "الشهر"], ["term", "الفصل"]].map(([kk, l]) => <button key={kk} className={k === kk ? "on" : ""} onClick={() => setK(kk)}>{l}</button>)}</div>;
  if (err) return null;
  if (!D) return <div className="tsb"><style>{TSB_CSS}</style><div className="tsb-hero"><div className="tsb-top"><div className="tsb-ring" style={{ "--v": 0 }}><div><b>…</b></div></div><div><b style={{ fontSize: 18 }}>لوحة أدائي</b><div style={{ fontSize: 13, fontWeight: 800, opacity: .8, marginTop: 4 }}>⏳ جارٍ حساب نسبك وترتيبك…</div></div></div></div></div>;
  const r = D.L.find(x => cvNorm(x.n) === cvNorm(me.name)) || D.L.find(x => cvMatch(me.name, { a: { name: x.n } }) === "a");
  if (!r) return null;
  const L = D.L; const lv = scLvl(r.score);
  // التحضير
  const pr = r.pr; const prV = r.C.pr; const prBad = pr ? [...(pr.zero || []), ...(pr.part || [])].sort((a, b) => b.k.localeCompare(a.k)) : [];
  const prRk = tsbRank(L, x => x.C.pr, r);
  // الحضور والتأخر (حضوري)
  const hd = r.hd; const hdN = hd ? hd.L.length : 0; const absP = hd && hdN ? Math.round(hd.abs / hdN * 1000) / 10 : null; const lateP = hd && hd.work ? Math.round(hd.lateDays / hd.work * 1000) / 10 : null;
  const attRk = tsbRank(L, x => x.hd && x.hd.L.length ? 100 - x.hd.abs / x.hd.L.length * 100 : null, r);
  const lateRk = tsbRank(L, x => x.hd && x.hd.work ? 100 - x.hd.lateDays / x.hd.work * 100 : null, r);
  // الحصص والطابور والملاحظات
  const ttRk = tsbRank(L, x => x.C.tt, r); const asmRk = tsbRank(L, x => x.C.asm, r);
  const nNeg = r.neg + r.notes.filter(x => !x.nt && (x.st === "late" || x.st === "early" || x.kd === "absent")).length + r.prNotes.length; const nPos = r.pos;
  const nRk = tsbRank(L, x => -((x.neg || 0) + x.notes.filter(y => !y.nt && (y.st === "late" || y.st === "early" || y.kd === "absent")).length + (x.prNotes || []).length), r);
  const col = v => scLvl(v)[1]; const soft = v => scLvl(v)[2];
  const rkTxt = R => R ? `#${maAr(R.r)} من ${maAr(R.n)}` : "";
  const K = [
    { id: "prep", ic: "book", t: "التحضير", v: prV, u: "٪", s: pr ? `أسابيع مكتملة ${maAr(pr.comp)} من ${maAr(pr.N)} • أيام خلل ${maAr(prBad.length)}` : "لا يوجد ملف تحضير للفترة", rk: prRk, bar: prV },
    { id: "hd", ic: "check", t: "الحضور (حضوري)", v: absP == null ? null : Math.round((100 - absP) * 10) / 10, u: "٪", s: hd ? `غياب ${maAr(hd.abs)} يوم (${maAr(absP)}٪) • استئذان ${maAr(hd.perm)}` : "لم يُرفع تقرير حضوري", rk: attRk, bar: absP == null ? null : 100 - absP },
    { id: "hdrep", ic: "clock", t: "التأخر الصباحي", v: lateP, u: "٪", s: hd ? `${maAr(hd.lateDays)} يوم من ${maAr(hd.work)} • ${maAr(hd.late)} دقيقة • انصراف مبكر ${maAr(hd.earlyDays)}` : "—", rk: lateRk, bar: lateP == null ? null : 100 - lateP, inv: 1 },
    { id: "ttnotes", ic: "calendar", t: "الانضباط في الحصص", v: r.C.tt, u: "٪", s: `${maAr(r.sch)} حصة • تأخر ${maAr(r.late)} • خروج ${maAr(r.early)} • غياب ${maAr(r.ab)}`, rk: ttRk, bar: r.C.tt },
    { id: "asm", ic: "megaphone", t: "حضور الطابور", v: r.C.asm, u: "٪", s: r.asm ? `حضر ${maAr(r.asm.p || 0)} • عليها ملاحظة ${maAr(r.asm.list.length)}` : "غير مسند إليك", rk: asmRk, bar: r.C.asm },
    { id: "ttnotes", ic: "clipboard", t: "الملاحظات عليّ", v: nNeg, u: nNeg === 1 ? "ملاحظة" : "ملاحظات", s: `إيجابية ${maAr(nPos)} • على التحضير ${maAr(r.prNotes.length)}`, rk: nRk, bar: null, cnt: 1 },
  ];
  // النسبة اليومية: انضباط كل يوم من «حضوري» + علامات الخلل (طابور • حصص • تحضير)
  const dayMap = {}; (hd ? hd.L : []).forEach(x => { dayMap[x.k] = { k: x.k, v: x.kind === "abs" ? 0 : x.pct, kind: x.kind }; });
  const mark = (dk, t) => { (dayMap[dk] = dayMap[dk] || { k: dk, v: null })[t] = 1; };
  (r.asm ? r.asm.list : []).forEach(x => mark(x.dk, "asm")); r.notes.filter(x => x.st === "late" || x.st === "early" || x.kd === "absent" || (x.nt && !/^(⭐|👍|💻|🎯)/.test(x.nt))).forEach(x => mark(x.k, "tt")); prBad.forEach(x => mark(x.k, "pr"));
  const days = Object.values(dayMap).filter(x => x.k >= D.f && x.k <= D.t && !maOff(x.k)).sort((a, b) => a.k.localeCompare(b.k)).slice(-30);
  const badDays = days.filter(x => (x.v != null && x.v < 100) || x.asm || x.tt || x.pr);
  const why = x => [x.kind === "abs" ? "غياب" : x.v != null && x.v < 100 ? `انضباط ${maAr(Math.round(x.v))}٪` : "", x.asm ? "الطابور" : "", x.tt ? "الحصص" : "", x.pr ? "التحضير" : ""].filter(Boolean).join(" • ");
  return <div className="tsb" dir="rtl"><style>{TSB_CSS}</style>
    <div className="tsb-hero">
      <div className="tsb-top">
        <div className="tsb-ring" style={{ "--v": r.score || 0, "--c": lv[1] === "#15803d" ? "#4ade80" : lv[1] === "#0f766e" ? "#2dd4bf" : lv[1] === "#1d4ed8" ? "#60a5fa" : lv[1] === "#b45309" ? "#fbbf24" : "#f87171" }}><div><b>{r.score == null ? "—" : maAr(r.score)}</b><small>المؤشر العام ٪</small></div></div>
        <div style={{ flex: "1 1 220px", minWidth: 0 }}>
          <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 19 }}>لوحة أدائي</b><span className="tsb-chip" style={{ background: lv[2], color: lv[1] }}>{lv[0]}</span><span style={{ marginInlineStart: "auto" }}>{per}</span></div>
          <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .75, marginTop: 3 }}>{D.f === D.t ? `اليوم ${tsbH(maDate(D.f))}` : `من ${tsbH(maDate(D.f))} إلى ${tsbH(maDate(D.t))}`} • التحضير والحضور والطابور والحصص</div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 6, background: "rgba(255,255,255,.12)", borderRadius: 999, padding: "3px 11px", fontSize: 11.5, fontWeight: 800 }}><i style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 0 3px rgba(74,222,128,.25)" }} />بيانات مباشرة • تتحدث كل ٢٠ ثانية{at ? ` • آخر تحديث ${new Date(at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}` : ""}</div>
          <div className="tsb-rank">{r.rank ? <span className="tsb-rk"><b>#{maAr(r.rank)}</b><span>ترتيبي من {maAr(D.n)} معلماً</span></span> : null}
            {D.avg != null && r.score != null && <span className="tsb-chip" style={{ background: "rgba(255,255,255,.12)", color: "#fff" }}><GdIco n="trend" s={14} /> متوسط المدرسة {maAr(D.avg)}٪ • {r.score >= D.avg ? `أعلى بـ ${maAr(Math.round((r.score - D.avg) * 10) / 10)}` : `أقل بـ ${maAr(Math.round((D.avg - r.score) * 10) / 10)}`}</span>}
            <button type="button" onClick={() => go("score")} className="tsb-chip" style={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5, borderRadius: 999, padding: "4px 11px", fontSize: 12, fontWeight: 900, border: "1px solid rgba(255,255,255,.3)" }}>التفاصيل والترتيب ←</button></div>
        </div>
      </div>
    </div>
    {r.score != null && r.score >= 90 && (!hd || !hd.abs) && (() => { const perLbl = k === "w" ? "هذا الأسبوع" : k === "m" ? "هذا الشهر" : "الفصل الدراسي"; const top = r.score >= 95;
      return <div style={{ position: "relative", overflow: "hidden", borderRadius: 22, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", color: top ? "#422006" : "#064e3b", background: top ? "linear-gradient(135deg,#fef3c7,#fde68a 45%,#f59e0b)" : "linear-gradient(135deg,#ecfdf5,#a7f3d0)", border: `1px solid ${top ? "#f59e0b" : "#34d399"}`, boxShadow: "0 16px 30px -22px rgba(146,64,14,.7)" }}>
        <span style={{ width: 54, height: 54, borderRadius: 16, display: "grid", placeItems: "center", background: "rgba(255,255,255,.55)", flex: "none" }}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7" /><path d="M10 9l1.5 1.5L14 8" /></svg></span>
        <div style={{ flex: "1 1 220px" }}><b style={{ fontSize: 16.5 }}>{top ? `شكراً أ. ${String(me.name).split(" ")[0]} — انضباطك متميز!` : `أحسنت أ. ${String(me.name).split(" ")[0]} — انضباطك ممتاز`}</b><div style={{ fontSize: 13, fontWeight: 800, opacity: .85 }}>{top ? `نسبتك العامة ${maAr(r.score)}٪ في ${perLbl}، وتستحق شهادة شكر وتقدير من إدارة المدرسة.` : `نسبتك ${maAr(r.score)}٪ — بلوغ ٩٥٪ يمنحك شهادة شكر وتقدير.`}</div></div>
        {top && <button type="button" onClick={() => tchCertPrint(me.name, perLbl, r.score, D.f, D.t)} style={{ all: "unset", cursor: "pointer", background: "#422006", color: "#fde68a", borderRadius: 12, padding: "9px 16px", fontWeight: 900, fontSize: 13.5 }}>🏅 شهادة الشكر والتقدير</button>}
      </div>; })()}
    <div className="tsb-grid">{K.map((x, i) => { const c = x.cnt ? (x.v ? (x.v >= 3 ? "#b91c1c" : "#b45309") : "#15803d") : x.inv ? (x.v == null ? "#64748b" : x.v === 0 ? "#15803d" : x.v <= 10 ? "#b45309" : "#b91c1c") : col(x.v); const bg = x.cnt || x.inv ? (c === "#15803d" ? "#dcfce7" : c === "#b45309" ? "#fef3c7" : c === "#64748b" ? "#f1f5f9" : "#fee2e2") : soft(x.v);
      return <button key={i} type="button" className="tsb-k" style={{ "--c": c, "--bg": bg }} onClick={() => go(x.id)}>
        <div className="tsb-kh"><i><GdIco n={x.ic} s={17} /></i><span style={{ minWidth: 0 }}>{x.t}</span>{x.rk && <span className="tsb-kr" title="ترتيبي بين الزملاء">{rkTxt(x.rk)}</span>}</div>
        <div className="tsb-kv"><b>{x.v == null ? "—" : maAr(x.v)}</b>{x.v != null && <span>{x.u}</span>}</div>
        {x.bar != null && <div className="tsb-bar"><i style={{ width: `${Math.max(2, Math.min(100, x.bar))}%` }} /></div>}
        <div className="tsb-ks">{x.s}</div>
      </button>; })}</div>
    <div className="tsb-card">
      <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 15, display: "inline-flex", alignItems: "center", gap: 6 }}><GdIco n="bars" s={18} /> نسبتي كل يوم</b><span className="tsb-chip" style={{ background: badDays.length ? "#fee2e2" : "#dcfce7", color: badDays.length ? "#b91c1c" : "#15803d" }}>{badDays.length ? `أيام الخلل ${maAr(badDays.length)} من ${maAr(days.length)}` : "لا أيام خلل"}</span><button type="button" className="tsb-chip" style={{ all: "unset", cursor: "pointer", marginInlineStart: "auto", fontSize: 12, fontWeight: 900, color: "#0f766e" }} onClick={() => go("hd")}>انضباطي اليومي ←</button></div>
      {days.length ? <><div className="tsb-days">{days.map(x => { const v = x.v; const c = v == null ? "#cbd5e1" : v >= 100 ? "#16a34a" : v >= 90 ? "#0d9488" : v >= 75 ? "#f59e0b" : "#dc2626"; const d0 = maDate(x.k);
        return <div key={x.k} className="tsb-day" title={`${maDay(d0)} ${tsbH(d0)} — ${v == null ? "لا تقرير حضوري" : maAr(Math.round(v)) + "٪"}${why(x) ? " • خلل: " + why(x) : ""}`}>
          <small style={{ color: c, fontWeight: 900 }}>{v == null ? "" : maAr(Math.round(v))}</small><i style={{ height: `${v == null ? 6 : Math.max(5, v)}%`, background: c, opacity: v == null ? .5 : 1 }} />
          <div className="tsb-dots">{x.asm && <u style={{ background: "#7c3aed" }} />}{x.tt && <u style={{ background: "#ea580c" }} />}{x.pr && <u style={{ background: "#2563eb" }} />}</div>
          <small style={{ lineHeight: 1.15, textAlign: "center" }}>{maDay(d0).replace("ال", "").slice(0, 3)}<br />{maAr(d0.getDate())}</small></div>; })}</div>
        <div className="tsb-leg"><span><u style={{ background: "#16a34a" }} />منضبط ١٠٠٪</span><span><u style={{ background: "#f59e0b" }} />تأخر/انصراف</span><span><u style={{ background: "#dc2626" }} />غياب أو خلل كبير</span><span><u style={{ background: "#7c3aed" }} />ملاحظة طابور</span><span><u style={{ background: "#ea580c" }} />ملاحظة حصص</span><span><u style={{ background: "#2563eb" }} />تحضير ناقص</span></div>
        {badDays.length > 0 && <div className="tsb-bad">{badDays.slice().reverse().slice(0, 12).map(x => { const d0 = maDate(x.k); return <span key={x.k} style={{ background: x.kind === "abs" ? "#fee2e2" : "#fff7ed", color: x.kind === "abs" ? "#b91c1c" : "#9a3412" }}>{maDay(d0)} {tsbH(d0)}: {why(x)}</span>; })}</div>}
      </> : <div style={{ fontSize: 13, fontWeight: 800, color: "#64748b", marginTop: 8 }}>لا توجد بيانات يومية في هذه الفترة بعد.</div>}
    </div>
  </div>;
}


function TeacherAccountsSection() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [newId, setNewId] = useState("");
  const [saved, setSaved] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    DB.get("school-teacher-accounts", []).then(async data => {
      if (Array.isArray(data) && data.length > 0) {
        setAccounts(data);
      } else {
        // أول تشغيل: ملأ تلقائياً من القائمة الافتراضية
        const initial = DEFAULT_TEACHERS_WITH_IDS;
        setAccounts(initial);
        await DB.set("school-teacher-accounts", initial);
        await DB.set("school-perf-teachers",    initial);
      }
      setLoading(false);
    });
  }, []);

  const save = async (list) => {
    setAccounts(list);
    await DB.set("school-teacher-accounts", list);
    // مزامنة تلقائية مع قائمة بطاقة الأداء الوظيفي
    const perfList = list.map(a => ({ name: a.name, id: a.id }));
    await DB.set("school-perf-teachers", perfList);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addOne = () => {
    if (!newName.trim() || !newId.trim()) return;
    if (accounts.find(a => a.id === newId.trim())) { alert("هذه الهوية موجودة بالفعل"); return; }
    save([...accounts, { name: newName.trim(), id: newId.trim() }]);
    setNewName(""); setNewId("");
  };

  const removeOne = (id) => {
    if (!confirm("حذف هذا المعلم من بوابة المعلمين؟")) return;
    save(accounts.filter(a => a.id !== id));
  };

  const handleExcel = async (file) => {
    await loadXLSX();
    const buf = await file.arrayBuffer();
    const wb  = window.XLSX.read(buf);
    const ws  = wb.Sheets[wb.SheetNames[0]];
    // قراءة كل الصفوف بما فيها الفارغة
    const data = window.XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });

    // ── الطريقة 1: ابحث في كل صفوف الملف عن صف يحتوي على "الاسم" و"رقم الهوية"
    let nameIdx = -1, idIdx = -1, headerRow = -1;
    for (let ri = 0; ri < Math.min(data.length, 20); ri++) {
      const row = data[ri] || [];
      const ni = row.findIndex(c => typeof c === "string" && (c.includes("الإسم") || c.includes("الاسم") || c.toLowerCase() === "name"));
      const ii = row.findIndex(c => typeof c === "string" && (c.includes("رقم الهوية") || c.includes("هوية") || c.includes("الهوية")));
      if (ni >= 0 && ii >= 0) { nameIdx = ni; idIdx = ii; headerRow = ri; break; }
    }

    // ── الطريقة 2: إذا لم يجد عناوين، يفحص كل صف ويبحث عن خلية تحتوي اسماً عربياً
    //               بجانبها خلية تبدو كرقم هوية (9-10 أرقام)
    if (nameIdx < 0 || idIdx < 0) {
      const teachers = [];
      for (const row of data) {
        if (!row) continue;
        for (let ci = 0; ci < row.length; ci++) {
          const cell = row[ci];
          if (!cell) continue;
          const cellStr = String(cell).trim();
          // رقم هوية: 9-10 أرقام
          if (/^\d{9,10}$/.test(cellStr)) {
            // ابحث عن اسم في نفس الصف
            for (let ni = 0; ni < row.length; ni++) {
              if (ni === ci) continue;
              const nameCell = row[ni];
              if (!nameCell) continue;
              const nameStr = String(nameCell).trim();
              // اسم عربي: يحتوي على حروف عربية وفراغات ولا يحتوي على أرقام
              if (/^[\u0600-\u06FF\s]+$/.test(nameStr) && nameStr.length > 5 && nameStr.split(" ").length >= 2) {
                teachers.push({ name: nameStr, id: cellStr });
                break;
              }
            }
          }
        }
      }
      if (teachers.length > 0) {
        const merged = [...accounts]; let added = 0;
        teachers.forEach(t => { if (!merged.find(a => a.id === t.id)) { merged.push(t); added++; } });
        save(merged);
        alert("✅ تم إضافة " + added + " معلم. الإجمالي: " + merged.length);
        return;
      }
      // ── الطريقة 3 (CSV بسيط): عمودان فقط بدون عنوان
      const simple = [];
      for (const row of data) {
        if (!row || row.length < 2) continue;
        const c0 = String(row[0]||"" ).trim();
        const c1 = String(row[1]||"" ).trim();
        const c2 = String(row[2]||row[1]||"" ).trim();
        // اسم في العمود الأول ورقم هوية في الثاني أو الثالث
        if (/^[\u0600-\u06FF\s]{5,}$/.test(c0)) {
          const id = [c1,c2].find(x => /^\d{9,10}$/.test(x));
          if (id) simple.push({ name: c0, id });
        }
      }
      if (simple.length > 0) {
        const merged = [...accounts]; let added = 0;
        simple.forEach(t => { if (!merged.find(a => a.id === t.id)) { merged.push(t); added++; } });
        save(merged);
        alert("✅ تم إضافة " + added + " معلم. الإجمالي: " + merged.length);
        return;
      }
      alert("⚠️ لم يتم التعرف على تنسيق الملف تلقائياً.\n\nيمكنك رفع ملف CSV بعمودين فقط:\n• العمود الأول: الاسم\n• العمود الثاني: رقم الهوية\n\nأو إضافة المعلمين يدوياً من الحقول أعلاه.");
      return;
    }

    // ── الطريقة 1 تجد العناوين — قرأ البيانات من الصف التالي للعنوان
    const imported = data.slice(headerRow + 1)
      .filter(r => r && r[nameIdx] && r[idIdx])
      .map(r => ({
        name: String(r[nameIdx]).trim(),
        id:   String(r[idIdx]).trim().replace(/[^\d]/g, ""),
      }))
      .filter(t => t.name && /^\d{9,10}$/.test(t.id));

    if (imported.length === 0) { alert("لم يتم العثور على بيانات صالحة في الملف"); return; }
    const merged = [...accounts]; let added = 0;
    imported.forEach(t => { if (!merged.find(a => a.id === t.id)) { merged.push(t); added++; } });
    save(merged);
    alert("✅ تم إضافة " + added + " معلم جديد. الإجمالي: " + merged.length);
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-800">👨‍🏫 حسابات المعلمين — بوابة المعلم</h3>
        {saved && <span className="text-xs text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full">✅ تم الحفظ</span>}
      </div>
      <div className="bg-blue-50 rounded-xl p-3 text-xs text-blue-700 font-medium mb-4 space-y-1">
        <p>💡 كل معلم يدخل <strong>بوابة التقويم الذاتي</strong> برقم هويته الوطنية</p>
        <p className="text-green-700 bg-green-50 rounded-lg px-2 py-1">
          ✅ القائمة مُحمَّلة بالأرقام الرسمية المستخرجة من ملف بيانات المدرسة — يمكن التعديل أو إضافة معلمين جدد
        </p>
      </div>

      {/* إضافة يدوية */}
      <div className="flex gap-2 mb-3">
        <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="اسم المعلم"
          className="flex-1 px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-blue-400 focus:outline-none" />
        <input value={newId} onChange={e => setNewId(e.target.value)} placeholder="رقم الهوية"
          className="w-32 px-3 py-2 rounded-xl border-2 border-gray-200 text-sm text-center focus:border-blue-400 focus:outline-none" />
        <button onClick={addOne} className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700">إضافة</button>
      </div>

      {/* استيراد إكسل */}
      <div className="mb-4">
        <button onClick={() => fileRef.current?.click()}
          className="w-full py-2.5 rounded-xl border-2 border-dashed border-green-300 text-green-700 text-sm font-bold hover:border-green-500 hover:bg-green-50 transition-all">
          📊 استيراد من إكسل (اسم + هوية)
        </button>
        <input ref={fileRef} type="file" accept=".xlsx,.xls" className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) handleExcel(f); e.target.value = ""; }} />
      </div>

      {/* قائمة المعلمين */}
      {loading ? <div className="text-center text-gray-400 py-4">جاري التحميل…</div> : (
        accounts.length === 0 ? (
          <div className="text-center text-gray-400 py-6 text-sm">لا يوجد معلمون مسجلون بعد</div>
        ) : (
          <div className="space-y-1 max-h-64 overflow-y-auto">
            {accounts.map((a, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-50 hover:bg-blue-50 rounded-xl px-3 py-2.5 transition-all">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-xs font-black flex items-center justify-center">{i + 1}</div>
                  <span className="font-medium text-sm text-gray-800">{a.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-lg font-mono" style={{color: a.id.startsWith("100000000") ? "#d97706" : "#9ca3af"}}>{a.id}</span>
                  {a.id.startsWith("100000000") && <span className="text-xs bg-amber-100 text-amber-600 font-bold px-1.5 py-0.5 rounded">⚠️ افتراضي</span>}
                  <button onClick={() => removeOne(a.id)} className="text-red-400 hover:text-red-600 text-sm px-1">🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )
      )}
      <div className="mt-3 text-xs text-gray-400 text-center">{accounts.length} معلم مسجل</div>
    </div>
  );
}


function TeacherAnalyticsTab({ attSummary, assemblyDays, myPerfResult, myReports,
  presentDays, absentDays, lateDays, excusedDays, totalLateMins, asmPresent, asmAbsent }) {
  const perfResult = myPerfResult || null; // نتيجة استمارة الأداء للمعلم
  const perfData = (perfResult && Array.isArray(perfResult.domainDetails) ? perfResult.domainDetails : []).map(d => ({ label: `${d.icon || ""} ${d.title || ""}`.trim(), color: d.color || "#1d4ed8", value: +d.scoreFor100 || 0, weight: +d.weight || 0 }));

  const totalDays = attSummary.length || 5;

  // نسب الحضور
  const attPct   = Math.round((presentDays / totalDays) * 100);
  const absPct   = Math.round((absentDays  / totalDays) * 100);
  const latePct  = Math.round((lateDays    / totalDays) * 100);
  const excPct   = Math.round((excusedDays / totalDays) * 100);

  // نسبة الطابور
  const asmTotal  = assemblyDays.filter(d => d.val !== undefined).length;
  const asmPct    = asmTotal > 0 ? Math.round((asmPresent / asmTotal) * 100) : null;

  // التقييم الذاتي
  const perfPct   = myPerfResult?.totalFrom100 || null;
  const perfFrom5 = myPerfResult?.totalFrom5   || null;

  // تقارير المدير
  const madrasati   = myReports?.madrasati   || null;
  const preparation = myReports?.preparation || null;

  // مقياس التقدم الدائري (SVG بسيط)
  const CircleProgress = ({ pct, color, size=80, label, sublabel }) => {
    const r=30, cx=40, cy=40;
    const circ = 2*Math.PI*r;
    const dash  = pct!=null ? (pct/100)*circ : 0;
    return (
      <div className="flex flex-col items-center gap-1">
        <svg width={size} height={size} viewBox="0 0 80 80">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e5e7eb" strokeWidth="8"/>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="8"
            strokeDasharray={`${dash} ${circ}`}
            strokeDashoffset={circ/4}
            strokeLinecap="round"
            style={{transition:"stroke-dasharray 1s ease"}}/>
          <text x={cx} y={cy+2} textAnchor="middle" dominantBaseline="middle"
            style={{fontSize:14,fontWeight:900,fill:color}}>
            {pct!=null?`${pct}%`:"—"}
          </text>
        </svg>
        <div className="text-xs font-black text-gray-700 text-center">{label}</div>
        {sublabel && <div className="text-xs text-gray-400 text-center">{sublabel}</div>}
      </div>
    );
  };

  // شريط تقدم أفقي
  const ProgressBar = ({ label, val, max, pct, color, bg, icon, sub }) => (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-black text-gray-700 flex items-center gap-1"><span>{icon}</span>{label}</span>
        <span className="text-xs font-black" style={{color}}>{val}{sub}</span>
      </div>
      <div className="h-2.5 rounded-full overflow-hidden" style={{background:bg||"#f3f4f6"}}>
        <div className="h-full rounded-full transition-all duration-700" style={{width:Math.min(pct,100)+"%", background:color}}/>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">

      {/* ── الحضور والطابور — دوائر ── */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="font-black text-gray-800 text-sm mb-4">📊 نسب الأداء الأسبوعي</h3>
        <div className="grid grid-cols-3 gap-2">
          <CircleProgress pct={attPct}  color="#059669" label="الحضور"   sublabel={`${presentDays}/${totalDays} أيام`}/>
          <CircleProgress pct={asmPct}  color="#7c3aed" label="الطابور"  sublabel={asmTotal>0?`${asmPresent}/${asmTotal}`:"لم يُسجَّل"}/>
          <CircleProgress pct={perfPct} color="#1d4ed8" label="التقييم"  sublabel={perfFrom5?`${perfFrom5}/5`:"لم يُكمل"}/>
        </div>
      </div>

      {/* ── تفصيل الحضور ── */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="font-black text-gray-800 text-sm mb-4">📅 تفصيل أيام الأسبوع</h3>
        <ProgressBar icon="✅" label="حاضر"    val={presentDays}  sub=" أيام" pct={attPct}  color="#059669" bg="#d1fae5"/>
        <ProgressBar icon="❌" label="غائب"     val={absentDays}   sub=" أيام" pct={absPct}  color="#dc2626" bg="#fee2e2"/>
        <ProgressBar icon="⏰" label="متأخر"    val={lateDays}     sub=" أيام" pct={latePct} color="#d97706" bg="#fef3c7"/>
        <ProgressBar icon="📋" label="مستأذن"   val={excusedDays}  sub=" أيام" pct={excPct}  color="#0284c7" bg="#e0f2fe"/>
        {totalLateMins>0 && (
          <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-xs font-black text-amber-800">
            ⏱️ إجمالي دقائق التأخر: {totalLateMins} دقيقة = {Math.floor(totalLateMins/60)} ساعة و{totalLateMins%60} دقيقة
          </div>
        )}
      </div>

      {/* ── تحليل الطابور بالأيام ── */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="font-black text-gray-800 text-sm mb-4">🎺 تحليل الطابور اليومي</h3>
        <div className="space-y-2">
          {assemblyDays.map((d,i)=>(
            <div key={i} className="flex items-center gap-3">
              <div className="w-16 text-xs font-black text-gray-600 text-right flex-shrink-0">{d.name}</div>
              <div className="flex-1 h-7 rounded-xl flex items-center justify-center text-xs font-black"
                style={{
                  background: d.val===true?"#d1fae5":d.val===false?"#fee2e2":"#f3f4f6",
                  color:      d.val===true?"#065f46":d.val===false?"#991b1b":"#9ca3af",
                }}>
                {d.val===true?"✅ حضر الطابور":d.val===false?"❌ غاب عن الطابور":"⬜ لم يُسجَّل"}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── تحليل التقييم الذاتي ── */}
      {myPerfResult ? (
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-black text-gray-800 text-sm mb-4">⭐ تحليل التقييم الذاتي</h3>
          {(myPerfResult.domainDetails||[]).map((d,i)=>{
            const dom = PERFORMANCE_DOMAINS[i];
            const pct = d.weight>0 ? Math.round((d.scoreFor100/d.weight)*100) : 0;
            return (
              <div key={i} className="mb-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                    <span>{dom?.icon}</span>
                    <span className="truncate max-w-36">{d.title}</span>
                  </span>
                  <span className="text-xs font-black flex-shrink-0" style={{color:dom?.color}}>
                    {d.scoreFor100||0}/{d.weight} ({pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{width:pct+"%", background:dom?.color||"#1d4ed8"}}/>
                </div>
              </div>
            );
          })}
          <div className="mt-4 pt-3 border-t flex items-center justify-between">
            <span className="font-black text-gray-700 text-sm">المجموع الكلي</span>
            <div className="flex gap-3">
              <span className="bg-blue-100 text-blue-700 font-black text-sm px-3 py-1 rounded-xl">{myPerfResult.totalFrom5}/5</span>
              <span className="bg-green-100 text-green-700 font-black text-sm px-3 py-1 rounded-xl">{myPerfResult.totalFrom100}/100</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-4 shadow-sm border-2 border-dashed border-gray-200 text-center">
          <p className="text-gray-400 text-sm">⭐ لم يُكمل التقييم الذاتي — لا يوجد تحليل</p>
        </div>
      )}

      {/* ── تقارير المدير ── */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="font-black text-gray-800 text-sm mb-4">📋 ملخص تقارير المدير</h3>
        {[
          { key:"madrasati",   icon:"💻", label:"منصة مدرستي",  color:"#0d9488", bg:"#f0fdfa" },
          { key:"preparation", icon:"📋", label:"التحضير",       color:"#7c3aed", bg:"#faf5ff" },
          { key:"note",        icon:"📝", label:"الملاحظات",     color:"#d97706", bg:"#fffbeb" },
        ].map(sec=>{
          const val = myReports?.[sec.key];
          const text = typeof val==="string" ? val : val?.text;
          return (
            <div key={sec.key} className="mb-3 rounded-xl p-3" style={{background:sec.bg}}>
              <div className="flex items-center gap-2 mb-1">
                <span>{sec.icon}</span>
                <span className="font-black text-xs" style={{color:sec.color}}>{sec.label}</span>
                <span className="mr-auto text-xs font-black px-2 py-0.5 rounded-full"
                  style={{background:text?"#d1fae5":"#f3f4f6", color:text?"#059669":"#9ca3af"}}>
                  {text?"✅ مُضاف":"⬜ لم يُضَف"}
                </span>
              </div>
              {text && <p className="text-xs text-gray-700 leading-relaxed">{text.substring(0,100)}{text.length>100?"…":""}</p>}
            </div>
          );
        })}
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-gray-500">الملفات المرفوعة:</span>
          <span className="font-black text-blue-700">{myReports?.files?.length||0} ملف</span>
        </div>
      </div>

      {/* ── تحليل التقييم الذاتي ── */}
      {perfResult && perfData.length>0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-black text-gray-800 mb-3 text-sm">📊 تحليل التقييم الذاتي بالعناصر</h3>
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-2xl px-4 py-2 text-center text-white" style={{background:"linear-gradient(135deg,#1d4ed8,#0d9488)"}}>
              <div className="text-3xl font-black">{perfResult.totalFrom100}</div>
              <div className="text-xs opacity-80">من 100</div>
            </div>
            <div className="flex-1">
              <div className="h-3 rounded-full bg-gray-100 overflow-hidden mb-1">
                <div className="h-full rounded-full" style={{width:(perfResult.totalFrom100)+"%",background:"linear-gradient(90deg,#1d4ed8,#0d9488)"}}/>
              </div>
              <div className="text-xs text-gray-500 font-bold">{perfResult.totalFrom5}/5 — {
                perfResult.totalFrom100>=90?"ممتاز":perfResult.totalFrom100>=75?"جيد جداً":
                perfResult.totalFrom100>=60?"جيد":perfResult.totalFrom100>=50?"مقبول":"يحتاج تطوير"
              }</div>
            </div>
          </div>
          <div className="space-y-2">
            {perfData.map((d,i)=>(
              <div key={i}>
                <div className="flex items-center justify-between text-xs mb-0.5">
                  <span className="font-bold text-gray-600 truncate max-w-40">{d.label}</span>
                  <span className="font-black flex-shrink-0" style={{color:d.color}}>{d.value}/{d.weight}</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full" style={{width:(d.weight?d.value/d.weight*100:0)+"%",background:d.color}}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {totalDays===0 && !perfResult && (
        <div className="bg-white rounded-2xl p-10 shadow-sm text-center text-gray-400">
          <div className="text-5xl mb-3">📊</div>
          <p className="font-bold">لا توجد بيانات كافية للتحليل بعد</p>
          <p className="text-xs mt-1">ستظهر الرسوم البيانية بعد تسجيل بيانات الحضور والتقييم</p>
        </div>
      )}
    </div>
  );
}


function TeacherAttendanceView({ currentTeacher, teachers, attendance, week, absenceReasons, saveAbsenceReason, savingReason, savedMsg }) {
  const ti = teachers ? teachers.findIndex(t => t === currentTeacher.name) : -1;
  const weekDays = week?.days || [];
  // «حضوري» هو المصدر الحاسم لحالة المعلم (غياب / تأخر صباحي)
  const [H, setH] = React.useState(null);
  React.useEffect(() => { let on = 1; (async () => { try { const [n, c] = await Promise.all([maGet(HD_T), maGet(HD_CFG)]); const hk = attHdMap([currentTeacher.name], ptObj(n))[0]; if (!hk) return; const r = ptObj(await maGet(`${HD_NODE}/${hk}`)); if (on) setH({ all: { [hk]: r }, names: ptObj(n), cfg: ptObj(c), up: new Set(Object.keys(r)), hk }); } catch {} })(); return () => { on = 0; }; }, [currentTeacher.name]);

  // فرز السجلات
  const allRecords = weekDays.map((day, di) => {
    const r = attEff(ti >= 0 ? attendance : null, week, ti, di, H, H && H.hk);
    return { day, di, status: r.status || "حاضر", lateType: r.lateType || "صباحي", lateMinutes: r.lateMinutes || 0, latePeriods: r.latePeriods || [], absType: r.absType || "اضطراري", notes: r.notes || "" };
  });

  const morningLateRecs = allRecords.filter(r => r.status === "متأخر" && (r.lateType === "صباحي" || !r.lateType));
  const periodLateRecs  = allRecords.filter(r => r.status === "متأخر" && r.lateType === "حصص");
  const absRecs         = allRecords.filter(r => r.status === "غائب");

  const morningMins = morningLateRecs.reduce((s, r) => s + (parseInt(r.lateMinutes) || 0), 0);
  const periodMins  = periodLateRecs.reduce((s, r) => s + (parseInt(r.lateMinutes) || 0), 0);

  // بطاقة واحدة لكل سجل
  const RecordCard = ({ rec, color, icon }) => {
    const key = `${currentTeacher.name}__${rec.di}__${rec.day.dateH}`;
    const saved = absenceReasons[key] || {};
    const [localReason, setLocalReason] = React.useState(saved.reason || "");
    const [localFaresDate, setLocalFaresDate] = React.useState(saved.faresDate || "");
    React.useEffect(() => {
      setLocalReason(saved.reason || "");
      setLocalFaresDate(saved.faresDate || "");
    }, [key, absenceReasons]);

    const borderColor = color === "red" ? "border-red-300" : color === "orange" ? "border-orange-300" : "border-amber-300";
    const tagBg      = color === "red" ? "bg-red-100 text-red-800" : color === "orange" ? "bg-orange-100 text-orange-800" : "bg-amber-100 text-amber-800";

    return (
      <div className={`bg-white rounded-2xl border-2 ${borderColor} p-4 shadow-sm`}>
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div>
            <div className="font-black text-gray-800 text-sm">{rec.day.name}</div>
            <div className="text-xs text-gray-400 mt-0.5">{rec.day.dateH} هـ — {rec.day.dateM} م</div>
          </div>
          <div className="flex flex-wrap gap-1">
            <span className={`px-3 py-1 rounded-full text-xs font-black ${tagBg}`}>
              {icon} {rec.status === "غائب"
                ? `غياب — ${rec.absType}`
                : `تأخر ${rec.lateType === "صباحي" ? "صباحي" : "عن حصص"} — ${parseInt(rec.lateMinutes) || "?"} دقيقة`}
            </span>
            {rec.status === "متأخر" && rec.lateType === "حصص" && rec.latePeriods.length > 0 && (
              <span className="px-2 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-800">
                حصة: {rec.latePeriods.join("، ")}
              </span>
            )}
          </div>
        </div>
        {rec.notes && <div className="text-xs text-gray-500 mb-3 bg-gray-50 rounded-lg px-3 py-1.5">📝 ملاحظة الإدارة: {rec.notes}</div>}
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label className={cx.label}>سبب الغياب / التأخر</label>
            <input type="text" value={localReason} onChange={e => setLocalReason(e.target.value)}
              placeholder="أدخل السبب…"
              className={cx.inputT} />
          </div>
          <div>
            <label className={cx.label}>تاريخ الإدخال في فارس</label>
            <input type="text" value={localFaresDate} onChange={e => setLocalFaresDate(e.target.value)}
              placeholder="مثال: ١٠/٠٩/١٤٤٧ هـ"
              className={cx.inputT} />
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-gray-400">{saved.savedAt ? `آخر تحديث: ${saved.savedAt}` : ""}</span>
          <button onClick={() => saveAbsenceReason(key, localReason, localFaresDate)}
            disabled={savingReason === key}
            className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-black hover:bg-teal-700 transition-all disabled:opacity-50">
            {savingReason === key ? "جاري الحفظ…" : "💾 حفظ"}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* تنبيه */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 text-center text-xs text-blue-700 font-bold">
        📌 هذه البيانات للاطلاع فقط — لا يمكن تعديلها. يمكنك فقط إضافة السبب وتاريخ الإدخال في فارس.
      </div>

      {/* ===== ملخص الأرقام ===== */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-3 text-center">
          <div className="text-3xl font-black text-red-700">{absRecs.length}</div>
          <div className="text-xs text-red-500 font-bold mt-1">❌ مرات الغياب</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-center">
          <div className="text-3xl font-black text-amber-700">{morningLateRecs.length}</div>
          <div className="text-xs text-amber-600 font-bold mt-1">🌅 تأخر صباحي</div>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-3 text-center">
          <div className="text-3xl font-black text-orange-700">{morningMins}</div>
          <div className="text-xs text-orange-500 font-bold mt-1">⏱ دقائق صباحي</div>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-3 text-center">
          <div className="text-3xl font-black text-yellow-700">{periodLateRecs.length}</div>
          <div className="text-xs text-yellow-600 font-bold mt-1">📚 تأخر عن حصص</div>
        </div>
        <div className="bg-lime-50 border border-lime-200 rounded-2xl p-3 text-center">
          <div className="text-3xl font-black text-lime-700">{periodMins}</div>
          <div className="text-xs text-lime-600 font-bold mt-1">⏱ دقائق حصص</div>
        </div>
      </div>

      {/* ===== قسم الغياب ===== */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-4 h-4 rounded-full bg-red-500"></div>
          <h3 className="font-black text-red-700 text-base">سجل الغياب</h3>
          <span className="bg-red-100 text-red-700 text-xs font-black px-2 py-0.5 rounded-full">{absRecs.length}</span>
        </div>
        {absRecs.length === 0 ? (
          <div className="bg-green-50 border border-green-100 rounded-2xl p-5 text-center text-green-700 font-bold text-sm">✅ لا يوجد غياب مسجل هذا الأسبوع</div>
        ) : (
          <div className="space-y-3">
            {absRecs.map(rec => <RecordCard key={rec.di} rec={rec} color="red" icon="❌" />)}
          </div>
        )}
      </div>

      {/* ===== قسم التأخر الصباحي ===== */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-4 h-4 rounded-full bg-amber-500"></div>
          <h3 className="font-black text-amber-700 text-base">سجل التأخر الصباحي</h3>
          <span className="bg-amber-100 text-amber-700 text-xs font-black px-2 py-0.5 rounded-full">{morningLateRecs.length} مرة — {morningMins} دقيقة</span>
        </div>
        {morningLateRecs.length === 0 ? (
          <div className="bg-green-50 border border-green-100 rounded-2xl p-5 text-center text-green-700 font-bold text-sm">✅ لا يوجد تأخر صباحي مسجل</div>
        ) : (
          <div className="space-y-3">
            {morningLateRecs.map(rec => <RecordCard key={rec.di} rec={rec} color="amber" icon="🌅" />)}
          </div>
        )}
      </div>

      {/* ===== قسم التأخر عن الحصص ===== */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-4 h-4 rounded-full bg-orange-500"></div>
          <h3 className="font-black text-orange-700 text-base">سجل التأخر عن الحصص</h3>
          <span className="bg-orange-100 text-orange-700 text-xs font-black px-2 py-0.5 rounded-full">{periodLateRecs.length} مرة — {periodMins} دقيقة</span>
        </div>
        {periodLateRecs.length === 0 ? (
          <div className="bg-green-50 border border-green-100 rounded-2xl p-5 text-center text-green-700 font-bold text-sm">✅ لا يوجد تأخر عن حصص مسجل</div>
        ) : (
          <div className="space-y-3">
            {periodLateRecs.map(rec => <RecordCard key={rec.di} rec={rec} color="orange" icon="📚" />)}
          </div>
        )}
      </div>

      {savedMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-teal-600 text-white px-6 py-3 rounded-2xl font-black shadow-xl z-50 text-sm">{savedMsg}</div>
      )}
    </div>
  );
}


function TeacherEvalPage({ teachers = [] }) {
  const LS_KEY  = "teacher_eval_records_v2";
  const loadLS  = () => { try { const v = localStorage.getItem(LS_KEY); return v ? JSON.parse(v) : []; } catch { return []; } };
  const saveLS  = (d) => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(d)); } catch {}
    DB.set("school-teacher-eval", d);
  };

  const [records,  setRecords]  = useState([]);

  useEffect(() => {
    DB.get("school-teacher-eval", null).then(fb => {
      if (Array.isArray(fb) && fb.length > 0) {
        setRecords(fb);
        try { localStorage.setItem(LS_KEY, JSON.stringify(fb)); } catch {}
      } else {
        const cached = loadLS();
        setRecords(cached);
        if (cached.length > 0) DB.set("school-teacher-eval", cached);
      }
    });
  }, []);
  const [view,     setView]     = useState("admin");    // admin | teacherLogin | teacherForm | teacherDone
  const [step,     setStep]     = useState(0);
  const [formData, setFormData] = useState({});
  const [selRec,   setSelRec]   = useState(null);       // record shown in admin detail
  const [loginId,  setLoginId]  = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [currentTeacher, setCurrentTeacher] = useState(null); // {name,id,...}
  const [adminFilter, setAdminFilter] = useState("all");
  const [teacherAccounts, setTeacherAccounts] = useState([]);

  useEffect(() => saveLS(records), [records]);
  useEffect(() => {
    DB.get("school-teacher-accounts", []).then(d => setTeacherAccounts(Array.isArray(d) ? d : []));
  }, []);

  /* ─── ثوابت ─── */
  const OPT4   = ["دائماً","غالباً","أحياناً","لا"];
  const OPT_YN = ["نعم","لا"];
  const OPT4_VAL = { "دائماً":4, "غالباً":3, "أحياناً":2, "لا":1 };
  const DEGREES  = ["دبلوم","بكالوريوس","ماجستير","دكتوراه","أخرى"];
  const SPEC_YEARS = ["أقل من سنة","1-3 سنوات","4-7 سنوات","8-15 سنة","أكثر من 15 سنة"];
  const SUBJECTS_LIST = ["رياضيات","علوم","عربي","إنجليزي","تربية إسلامية","اجتماعيات","حاسب","تربية بدنية","فنون","أخرى"];
  const SCHOOL_LEVELS = ["ابتدائي","متوسط","ثانوي"];

  /* ─── محاور التقييم ─── */
  const SECTIONS = [
    {
      id:"identity", icon:"👤", title:"الهوية المهنية", color:"#0d9488", bg:"#f0fdfa", brd:"#99f6e4",
      fields:[
        { id:"subject",    label:"المادة الدراسية",              type:"select", options:SUBJECTS_LIST },
        { id:"schoolLevel",label:"المرحلة",                      type:"select", options:SCHOOL_LEVELS },
        { id:"degree",     label:"آخر مؤهل علمي",               type:"select", options:DEGREES },
        { id:"degreeSpec", label:"تخصص المؤهل",                  type:"text",   placeholder:"مثال: رياضيات تطبيقية" },
        { id:"totalExp",   label:"سنوات الخبرة الكلية",          type:"select", options:SPEC_YEARS },
        { id:"schoolExp",  label:"سنوات الخدمة بالمدرسة الحالية",type:"select", options:SPEC_YEARS },
        { id:"pdCourses",  label:"الدورات التدريبية (آخر 3 سنوات)", type:"select", options:["لم أحضر أي دورة","1-2 دورة","3-5 دورات","أكثر من 5 دورات"] },
      ]
    },
    {
      id:"motivation", icon:"🔥", title:"الدافعية والطموح", color:"#d97706", bg:"#fffbeb", brd:"#fde68a",
      fields:[
        { id:"m1",  label:"أشعر بالحماس عند الذهاب إلى المدرسة",              type:"opt4" },
        { id:"m2",  label:"لديّ رغبة حقيقية في إحداث فرق إيجابي في حياة طلابي", type:"opt4" },
        { id:"m3",  label:"أسعى إلى تطوير نفسي مهنياً بشكل مستمر",            type:"opt4" },
        { id:"m4",  label:"أشعر بالرضا الوظيفي عن مهنة التدريس",              type:"opt4" },
        { id:"m5",  label:"أرى التدريس مهنة مقدسة وليست مجرد وظيفة",          type:"opt4" },
        { id:"m6",  label:"لديّ أهداف مهنية واضحة أسعى لتحقيقها",             type:"opt4" },
        { id:"m7",  label:"أفكر في التقاعد المبكر أو تغيير المهنة",            type:"opt4" },
        { id:"m8",  label:"لديّ طموح لتولي مناصب قيادية مستقبلاً",             type:"opt4" },
        { id:"m9",  label:"هل سبق وتقدّمت لفرص قيادية أو تدريبية؟",           type:"opyn" },
        { id:"m10", label:"أسعى لنشر تجاربي التعليمية مع زملائي",              type:"opt4" },
      ]
    },
    {
      id:"frustration", icon:"😔", title:"الإحباط الوظيفي وأسبابه", color:"#dc2626", bg:"#fef2f2", brd:"#fca5a5",
      fields:[
        { id:"f1",  label:"أشعر بإحباط وظيفي بشكل عام",                       type:"opt4" },
        { id:"f2",  label:"【السبب】 ضعف مستوى الطلاب وسلوكهم يؤثر سلباً عليّ",  type:"opt4" },
        { id:"f3",  label:"【السبب】 البيئة المدرسية (المرافق، التجهيزات) غير ملائمة", type:"opt4" },
        { id:"f4",  label:"【السبب】 الأنظمة والتعليمات الجديدة تشكّل ضغطاً عليّ", type:"opt4" },
        { id:"f5",  label:"【السبب】 العلاقة مع إدارة المدرسة تؤثر على أدائي",    type:"opt4" },
        { id:"f6",  label:"【السبب】 أعباء العمل الإداري والأوراق تستنزفني",      type:"opt4" },
        { id:"f7",  label:"【السبب】 ظروف اجتماعية وأسرية خاصة تؤثر على أدائي", type:"opt4" },
        { id:"f8",  label:"【السبب】 وضع صحي يؤثر على قدرتي على العطاء",        type:"opt4" },
        { id:"f9",  label:"【السبب】 غياب التقدير والحوافز الكافية",              type:"opt4" },
        { id:"f10", label:"【السبب】 علاقات العمل مع الزملاء غير داعمة",         type:"opt4" },
        { id:"f11", label:"هل سبق وطلبت الدعم أو التوجيه من المشرف أو المدير؟", type:"opyn" },
      ]
    },
    {
      id:"innovation", icon:"💡", title:"الابتكار والإبداع في التدريس", color:"#7c3aed", bg:"#faf5ff", brd:"#ddd6fe",
      fields:[
        { id:"i1",  label:"أستخدم استراتيجيات تدريس متنوعة في حصصي",           type:"opt4" },
        { id:"i2",  label:"أُدخل التقنية والأدوات الرقمية في شرح المادة",       type:"opt4" },
        { id:"i3",  label:"أُصمّم نشاطات وألعاب تعليمية تناسب طلابي",          type:"opt4" },
        { id:"i4",  label:"أبتكر مواد ووسائل تعليمية من إعدادي الخاص",         type:"opt4" },
        { id:"i5",  label:"أُعدّ دروساً تفاعلية تجعل الطالب محور التعلم",      type:"opt4" },
        { id:"i6",  label:"أُخصّص التدريس بحسب مستويات الطلاب المختلفة",       type:"opt4" },
        { id:"i7",  label:"أُصمّم خططاً تعليمية لطلاب صعوبات التعلم",          type:"opt4" },
        { id:"i8",  label:"أُطوّع مناهج وأُعدّل عليها لتناسب سياق الفصل",      type:"opt4" },
        { id:"i9",  label:"أشارك في تطوير المحتوى والمشاريع المدرسية",          type:"opt4" },
        { id:"i10", label:"أستثمر نتائج التقييمات لتعديل طريقة تدريسي",         type:"opt4" },
        { id:"i11", label:"أُنوّع في أدوات التقييم (مشاريع، عروض، تقييم الأقران)", type:"opt4" },
        { id:"i12", label:"أُدمج مهارات القرن الحادي والعشرين في حصصي",         type:"opt4" },
      ]
    },
    {
      id:"development", icon:"📈", title:"التطوير المهني والطموح المستقبلي", color:"#0284c7", bg:"#eff6ff", brd:"#bfdbfe",
      fields:[
        { id:"d1",  label:"أحضر ورش عمل ودورات تدريبية بشكل منتظم",           type:"opt4" },
        { id:"d2",  label:"أطّلع على الأبحاث والمستجدات التربوية",              type:"opt4" },
        { id:"d3",  label:"أُشارك في مجتمعات التعلم المهني مع الزملاء",        type:"opt4" },
        { id:"d4",  label:"لديّ ملف إنجاز مهني أُحدّثه باستمرار",             type:"opt4" },
        { id:"d5",  label:"أُطبّق ما أتعلمه من الدورات في حصصي الفعلية",      type:"opt4" },
        { id:"d6",  label:"أسعى للحصول على شهادات احترافية معترف بها",         type:"opt4" },
        { id:"d7",  label:"لديّ خطة تطوير مهنية شخصية مكتوبة",                type:"opt4" },
        { id:"d8",  label:"أُقيّم نفسي وأطلب تغذية راجعة من زملائي",          type:"opt4" },
        { id:"d9",  label:"أطمح لاستكمال دراسات عليا مستقبلاً",               type:"opyn" },
        { id:"d10", label:"هل تودّ المشاركة في برنامج تطوير مهني مخصص لك؟",   type:"opyn" },
      ]
    },
    {
      id:"relations", icon:"🤝", title:"بيئة العمل والعلاقات المهنية", color:"#059669", bg:"#f0fdf4", brd:"#a7f3d0",
      fields:[
        { id:"r1",  label:"علاقتي مع إدارة المدرسة إيجابية وداعمة",            type:"opt4" },
        { id:"r2",  label:"أتلقى دعماً ومساندة من زملائي المعلمين",            type:"opt4" },
        { id:"r3",  label:"أجد التغذية الراجعة من المشرف مفيدة وبنّاءة",       type:"opt4" },
        { id:"r4",  label:"أُشارك في اجتماعات المدرسة بفاعلية وأُسهم برأيي",  type:"opt4" },
        { id:"r5",  label:"علاقتي مع أولياء الأمور إيجابية وتعاونية",         type:"opt4" },
        { id:"r6",  label:"أشعر بأن جهودي معترف بها من الإدارة",              type:"opt4" },
        { id:"r7",  label:"أُساعد الزملاء الجدد وأتشارك معهم الخبرات",        type:"opt4" },
      ]
    },
  ];

  const ALL_OPT4 = SECTIONS.flatMap(s => s.fields.filter(f => f.type === "opt4"));

  /* ─── حساب النتائج ─── */
  const calcSections = (data) => SECTIONS.map(sec => {
    const scored = sec.fields.filter(f => f.type === "opt4");
    const total  = scored.reduce((s,f) => s + (OPT4_VAL[data[f.id]] || 0), 0);
    const max    = scored.length * 4;
    const pct    = max > 0 ? Math.round((total / max) * 100) : 0;
    return { ...sec, total, max, pct };
  });

  const globalPct = (data) => {
    const total = ALL_OPT4.reduce((s,f) => s + (OPT4_VAL[data[f.id]] || 0), 0);
    const max   = ALL_OPT4.length * 4;
    return max > 0 ? Math.round((total / max) * 100) : 0;
  };

  const levelInfo = (pct) => {
    if (pct >= 85) return { label:"ممتاز",     emoji:"🌟", color:"#059669", bg:"#d1fae5", brd:"#6ee7b7" };
    if (pct >= 70) return { label:"جيد جداً",  emoji:"👍", color:"#0d9488", bg:"#ccfbf1", brd:"#5eead4" };
    if (pct >= 55) return { label:"جيد",        emoji:"👌", color:"#d97706", bg:"#fef3c7", brd:"#fde68a" };
    if (pct >= 40) return { label:"مقبول",      emoji:"📌", color:"#f97316", bg:"#ffedd5", brd:"#fed7aa" };
    return              { label:"يحتاج دعماً", emoji:"🆘", color:"#dc2626", bg:"#fee2e2", brd:"#fca5a5" };
  };

  /* ─── خطة التطوير ─── */
  const buildPlan = (data) => {
    const tips = {
      motivation:   ["حضور برامج التحفيز المهني","جلسات إرشاد مع المشرف التربوي","تحديد هدف قصير المدى ملهم"],
      frustration:  ["اجتماع داعم مع الإدارة","برنامج الصحة النفسية للمعلم","ورشة إدارة الضغوط"],
      innovation:   ["دورة استراتيجيات التدريس الحديثة","برنامج التعلم النشط","التخطيط التعاوني"],
      development:  ["خطة تطوير مهني فردية مكتوبة","تسجيل في دورة معتمدة","مجتمع تعلم أسبوعي"],
      relations:    ["جلسة تواصل مع إدارة المدرسة","برنامج بناء الفريق","زيارة تبادلية"],
    };
    return calcSections(data)
      .filter(s => s.pct < 60 && s.id !== "identity")
      .map(s => ({ ...s, tips: tips[s.id] || ["دعم عام"] }));
  };

  /* ─── حفظ التقييم ─── */
  const saveRecord = (teacherInfo, data) => {
    const pct = globalPct(data);
    const rec = {
      id: teacherInfo.id + "_" + Date.now(),
      teacherId:  teacherInfo.id,
      teacherName:teacherInfo.name,
      subject:    data.subject || "—",
      date: new Date().toLocaleDateString("ar-SA-u-nu-latn",{year:"numeric",month:"2-digit",day:"2-digit"}),
      pct,
      data,
    };
    setRecords(prev => {
      const filtered = prev.filter(r => r.teacherId !== teacherInfo.id);
      return [rec, ...filtered];
    });
    return rec;
  };

  /* ═══════════════════════════════════════════
     🔐 بوابة دخول المعلم
  ═══════════════════════════════════════════ */
  if (view === "teacherLogin") return (
    <div dir="rtl" style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background:"linear-gradient(135deg,#1e293b,#0f172a,#1e1b4b)", padding:20, fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif" }}>
      <div style={{ width:"100%", maxWidth:400 }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ fontSize:60, marginBottom:12 }}>🎯</div>
          <div style={{ color:"#fff", fontWeight:900, fontSize:22, lineHeight:1.2 }}>قياس الأداء المهني</div>
          <div style={{ color:"rgba(255,255,255,0.6)", fontSize:13, marginTop:6 }}>{SP.name}</div>
        </div>
        <div style={{ background:"#fff", borderRadius:24, padding:28, boxShadow:"0 20px 60px rgba(0,0,0,0.4)" }}>
          <div style={{ fontWeight:900, fontSize:16, color:"#1e293b", textAlign:"center", marginBottom:20 }}>دخول المعلم</div>
          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:11, fontWeight:700, color:"#64748b", display:"block", marginBottom:6 }}>رقم الهوية الوطنية</label>
            <input type="text" value={loginId}
              onChange={e => { setLoginId(e.target.value); setLoginErr(""); }}
              onKeyDown={e => { if (e.key === "Enter") handleTeacherLogin(); }}
              placeholder="أدخل رقم هويتك"
              style={{ width:"100%", padding:"12px 16px", borderRadius:12, border:`2px solid ${loginErr?"#ef4444":"#e2e8f0"}`,
                       fontSize:15, textAlign:"center", fontFamily:"'Cairo',sans-serif", outline:"none", boxSizing:"border-box",
                       letterSpacing:2 }} />
            {loginErr && <div style={{ color:"#ef4444", fontSize:11, fontWeight:700, marginTop:6, textAlign:"center" }}>{loginErr}</div>}
          </div>
          <button onClick={handleTeacherLogin} style={{
            width:"100%", padding:"13px", borderRadius:14, border:"none",
            background:"linear-gradient(135deg,#7c3aed,#5b21b6)",
            color:"#fff", fontWeight:900, fontSize:14, cursor:"pointer",
            fontFamily:"'Cairo',sans-serif", boxShadow:"0 4px 16px rgba(124,58,237,0.4)",
          }}>دخول →</button>
          <button onClick={() => setView("admin")} style={{ width:"100%", marginTop:10, padding:"10px", borderRadius:12,
            border:"1.5px solid #e2e8f0", background:"#f8fafc", color:"#64748b", fontWeight:700, fontSize:12,
            cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
            ← العودة للوحة الإدارة
          </button>
        </div>
      </div>
    </div>
  );

  const handleTeacherLogin = () => {
    const id = loginId.trim();
    if (!id) { setLoginErr("أدخل رقم الهوية"); return; }
    const found = teacherAccounts.find(t => t.id === id);
    if (!found) { setLoginErr("رقم الهوية غير مسجّل — تواصل مع الإدارة"); return; }
    setCurrentTeacher(found);
    const existing = records.find(r => r.teacherId === found.id);
    if (existing) { setFormData(existing.data); }
    else { setFormData({}); }
    setStep(0);
    setView("teacherForm");
  };

  /* ═══════════════════════════════════════════
     📝 نموذج التقييم الذاتي — خطوة بخطوة
  ═══════════════════════════════════════════ */
  if (view === "teacherForm" && currentTeacher) {
    const sec = SECTIONS[step];
    const isLast = step === SECTIONS.length - 1;

    const AnswerBtn = ({ fId, opt }) => {
      const clrs = { "دائماً":"#059669","غالباً":"#0d9488","أحياناً":"#d97706","لا":"#dc2626","نعم":"#059669" };
      const active = formData[fId] === opt;
      const c = clrs[opt] || "#7c3aed";
      return (
        <button onClick={() => setFormData(p=>({...p,[fId]:opt}))}
          style={{ flex:1, padding:"10px 6px", borderRadius:12, border:`2px solid ${active?c:"#e2e8f0"}`,
                   background:active?c:"#f9fafb", color:active?"#fff":"#6b7280",
                   fontWeight:800, fontSize:12, cursor:"pointer", transition:"all .15s",
                   fontFamily:"'Cairo',sans-serif",
                   boxShadow:active?`0 4px 12px ${c}44`:"none" }}>
          {opt}
        </button>
      );
    };

    return (
      <div dir="rtl" style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif", minHeight:"100vh",
        background:"linear-gradient(180deg,#f8fafc,#f1f5f9)" }}>
        {/* رأس النموذج */}
        <div style={{ background:`linear-gradient(135deg,${sec.color},${sec.color}dd)`, padding:"16px 18px 12px" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:36, height:36, borderRadius:12, background:"rgba(255,255,255,0.2)",
                            display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{sec.icon}</div>
              <div>
                <div style={{ color:"#fff", fontWeight:900, fontSize:15 }}>{sec.title}</div>
                <div style={{ color:"rgba(255,255,255,0.75)", fontSize:10 }}>
                  المحور {step+1} من {SECTIONS.length} · {currentTeacher.name}
                </div>
              </div>
            </div>
            <div style={{ color:"rgba(255,255,255,0.8)", fontSize:18, fontWeight:900 }}>
              {Math.round(((step+1)/SECTIONS.length)*100)}%
            </div>
          </div>
          {/* شريط التقدم */}
          <div style={{ display:"flex", gap:4 }}>
            {SECTIONS.map((s,i) => (
              <div key={i} style={{ flex:1, height:6, borderRadius:999,
                background:i<=step?"rgba(255,255,255,0.9)":"rgba(255,255,255,0.25)" }} />
            ))}
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:4 }}>
            {SECTIONS.map((s,i) => (
              <div key={i} style={{ fontSize:14, opacity:i<=step?1:0.4, textAlign:"center",
                                    flex:1, cursor:"pointer" }} onClick={() => i < step && setStep(i)}>{s.icon}</div>
            ))}
          </div>
        </div>

        {/* الأسئلة */}
        <div style={{ padding:"14px 14px 100px" }}>
          {sec.fields.map(f => (
            <div key={f.id} style={{ background:"#fff", borderRadius:16, padding:16, marginBottom:12,
              boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9" }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#374151", marginBottom:10, lineHeight:1.5 }}>
                {f.label.replace("【السبب】 ","").replace("هل سبق","❓ هل سبق").replace("هل تودّ","❓ هل تودّ")}
                {f.label.includes("【السبب】") && (
                  <span style={{ fontSize:10, background:"#fee2e2", color:"#dc2626", borderRadius:6,
                                 padding:"1px 6px", marginRight:6, fontWeight:800 }}>سبب الإحباط</span>
                )}
              </div>
              {f.type === "text" ? (
                <input type="text" value={formData[f.id]||""} placeholder={f.placeholder||""}
                  onChange={e=>setFormData(p=>({...p,[f.id]:e.target.value}))}
                  style={{ width:"100%", padding:"10px 12px", borderRadius:10, border:"2px solid #e2e8f0",
                           fontSize:13, fontFamily:"'Cairo',sans-serif", outline:"none", boxSizing:"border-box" }} />
              ) : f.type === "select" ? (
                <select value={formData[f.id]||""}
                  onChange={e=>setFormData(p=>({...p,[f.id]:e.target.value}))}
                  style={{ width:"100%", padding:"10px 12px", borderRadius:10, border:"2px solid #e2e8f0",
                           fontSize:13, fontFamily:"'Cairo',sans-serif", outline:"none", background:"#fff",
                           color:formData[f.id]?"#1f2937":"#9ca3af" }}>
                  <option value="">— اختر —</option>
                  {(f.options||[]).map(o=><option key={o} value={o}>{o}</option>)}
                </select>
              ) : f.type === "opyn" ? (
                <div style={{ display:"flex", gap:8 }}>
                  {OPT_YN.map(opt => <AnswerBtn key={opt} fId={f.id} opt={opt} />)}
                </div>
              ) : (
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:6 }}>
                  {OPT4.map(opt => <AnswerBtn key={opt} fId={f.id} opt={opt} />)}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* أزرار التنقل — ثابتة أسفل */}
        <div style={{ position:"fixed", bottom:0, left:0, right:0, background:"#fff",
          borderTop:"1px solid #e2e8f0", padding:"12px 14px", display:"flex", gap:10,
          boxShadow:"0 -4px 20px rgba(0,0,0,0.08)", zIndex:50, fontFamily:"'Cairo',sans-serif" }}>
          {step > 0 && (
            <button onClick={() => setStep(s=>s-1)}
              style={{ padding:"12px 20px", borderRadius:12, border:"1.5px solid #e2e8f0",
                       background:"#f8fafc", color:"#64748b", fontWeight:700, fontSize:13, cursor:"pointer" }}>
              ← السابق
            </button>
          )}
          {!isLast ? (
            <button onClick={() => setStep(s=>s+1)}
              style={{ flex:1, padding:"12px", borderRadius:12, border:"none",
                       background:`linear-gradient(135deg,${sec.color},${sec.color}cc)`,
                       color:"#fff", fontWeight:900, fontSize:14, cursor:"pointer",
                       boxShadow:`0 4px 16px ${sec.color}44` }}>
              التالي ← {SECTIONS[step+1]?.icon}
            </button>
          ) : (
            <button onClick={() => {
              const saved = saveRecord(currentTeacher, formData);
              setSelRec(saved);
              setView("teacherDone");
            }}
              style={{ flex:1, padding:"12px", borderRadius:12, border:"none",
                       background:"linear-gradient(135deg,#7c3aed,#5b21b6)",
                       color:"#fff", fontWeight:900, fontSize:14, cursor:"pointer",
                       boxShadow:"0 4px 16px rgba(124,58,237,0.4)" }}>
              🎯 إرسال التقييم
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ═══════════════════════════════════════════
     ✅ شكر المعلم بعد الإرسال
  ═══════════════════════════════════════════ */
  if (view === "teacherDone" && selRec) {
    const pct = selRec.pct;
    const lvl = levelInfo(pct);
    const secs = calcSections(selRec.data);
    return (
      <div dir="rtl" style={{ minHeight:"100vh", background:"linear-gradient(135deg,#1e293b,#0f172a)",
        display:"flex", alignItems:"center", justifyContent:"center", padding:20,
        fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif" }}>
        <div style={{ width:"100%", maxWidth:420, textAlign:"center" }}>
          <div style={{ fontSize:70, marginBottom:16 }}>✅</div>
          <div style={{ color:"#fff", fontWeight:900, fontSize:22, marginBottom:8 }}>شكراً {selRec.teacherName.split(" ")[0]}!</div>
          <div style={{ color:"rgba(255,255,255,0.65)", fontSize:13, marginBottom:24 }}>
            تم إرسال تقييمك بنجاح وسيطّلع عليه المدير للمتابعة
          </div>
          {/* النتيجة */}
          <div style={{ background:"rgba(255,255,255,0.08)", borderRadius:20, padding:20, marginBottom:16 }}>
            <div style={{ fontSize:52, fontWeight:900, color:lvl.color }}>{pct}%</div>
            <div style={{ color:"#fff", fontSize:15, fontWeight:800, marginTop:4 }}>{lvl.emoji} {lvl.label}</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginTop:16 }}>
              {secs.map(s => (
                <div key={s.id} style={{ background:"rgba(255,255,255,0.08)", borderRadius:12, padding:"10px 6px", textAlign:"center" }}>
                  <div style={{ fontSize:18 }}>{s.icon}</div>
                  <div style={{ fontSize:14, fontWeight:900, color:s.color, marginTop:2 }}>{s.pct}%</div>
                  <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.5)", marginTop:1 }}>{s.title}</div>
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => { setView("teacherLogin"); setLoginId(""); setCurrentTeacher(null); }}
            style={{ width:"100%", padding:"13px", borderRadius:14, border:"none",
                     background:"linear-gradient(135deg,#7c3aed,#5b21b6)",
                     color:"#fff", fontWeight:900, fontSize:14, cursor:"pointer",
                     fontFamily:"'Cairo',sans-serif" }}>
            العودة لصفحة الدخول
          </button>
        </div>
      </div>
    );
  }

  /* ═══════════════════════════════════════════
     📊 لوحة المدير — الإحصائيات والتحليل
  ═══════════════════════════════════════════ */
  const totalTeachers = teacherAccounts.length;
  const completedRecs = records.filter(r => teacherAccounts.some(t => t.id === r.teacherId));
  const pendingCount  = totalTeachers - completedRecs.length;
  const avgPct = completedRecs.length > 0 ? Math.round(completedRecs.reduce((s,r)=>s+r.pct,0)/completedRecs.length) : 0;

  // إحصائيات المحاور على مستوى الكل
  const secStats = SECTIONS.filter(s => s.id !== "identity").map(sec => {
    const scored = sec.fields.filter(f => f.type === "opt4");
    const vals   = completedRecs.map(r => {
      const total = scored.reduce((s,f) => s + (OPT4_VAL[r.data[f.id]] || 0), 0);
      return scored.length > 0 ? Math.round((total/(scored.length*4))*100) : 0;
    });
    const avg = vals.length > 0 ? Math.round(vals.reduce((a,b)=>a+b,0)/vals.length) : 0;
    return { ...sec, avg, vals };
  });

  // إحصائيات الإحباط (أسباب)
  const frustrationFields = [
    { id:"f2", label:"ضعف الطلاب وسلوكهم" },
    { id:"f3", label:"البيئة المدرسية" },
    { id:"f4", label:"الأنظمة الجديدة" },
    { id:"f5", label:"إدارة المدرسة" },
    { id:"f6", label:"أعباء العمل الإداري" },
    { id:"f7", label:"ظروف اجتماعية/أسرية" },
    { id:"f8", label:"وضع صحي" },
    { id:"f9", label:"غياب التقدير" },
    { id:"f10",label:"علاقات الزملاء" },
  ];

  const frustScores = frustrationFields.map(ff => {
    const cnt = completedRecs.filter(r => r.data[ff.id] === "دائماً" || r.data[ff.id] === "غالباً").length;
    return { ...ff, cnt, pct: completedRecs.length > 0 ? Math.round((cnt/completedRecs.length)*100) : 0 };
  }).sort((a,b) => b.pct - a.pct);

  // توزيع المستويات
  const lvlDist = { "ممتاز":0,"جيد جداً":0,"جيد":0,"مقبول":0,"يحتاج دعماً":0 };
  completedRecs.forEach(r => { lvlDist[levelInfo(r.pct).label] = (lvlDist[levelInfo(r.pct).label]||0) + 1; });

  const printAdminReport = () => {
    const rows = completedRecs.map(r => {
      const lvl = levelInfo(r.pct);
      const secs = calcSections(r.data);
      return `<tr>
        <td style="padding:6px 10px;font-weight:700">${r.teacherName}</td>
        <td style="text-align:center">${r.data.subject||"—"}</td>
        ${secs.map(s=>`<td style="text-align:center;color:${s.color};font-weight:800">${s.pct}%</td>`).join("")}
        <td style="text-align:center;font-weight:900;color:${lvl.color}">${r.pct}%</td>
        <td style="text-align:center"><span style="background:${lvl.bg};color:${lvl.color};padding:2px 8px;border-radius:20px;font-size:11px;font-weight:800">${lvl.emoji} ${lvl.label}</span></td>
      </tr>`;
    }).join("");
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>تقرير قياس الأداء المهني</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Noto Sans Arabic',Arial,sans-serif;direction:rtl;padding:24px;font-size:12px}
    .hdr{text-align:center;margin-bottom:20px;padding-bottom:12px;border-bottom:3px solid #7c3aed}
    .hdr h1{font-size:18px;font-weight:900;color:#7c3aed}.hdr p{color:#666;margin-top:4px;font-size:11px}
    .stats{display:flex;gap:12px;margin-bottom:20px;flex-wrap:wrap}
    .stat{flex:1;min-width:100px;background:#f5f3ff;border-radius:10px;padding:12px;text-align:center}
    .stat-num{font-size:28px;font-weight:900;color:#7c3aed}.stat-lbl{font-size:10px;color:#666;margin-top:2px}
    table{width:100%;border-collapse:collapse}
    th{background:#7c3aed;color:#fff;padding:8px;text-align:center;font-size:11px}
    td{border:1px solid #e5e7eb;padding:5px;font-size:11px}
    tr:nth-child(even){background:#f9fafb}
    .footer{text-align:center;margin-top:20px;font-size:10px;color:#aaa;border-top:1px solid #eee;padding-top:10px}
    @media print{@page{size:A4 landscape;margin:1cm}body{padding:0}}</style></head><body>
    <div class="hdr"><h1>🎯 تقرير قياس الأداء المهني للمعلمين</h1><p>${SP.name} — ${new Date().toLocaleDateString("ar-SA")}</p></div>
    <div class="stats">
      <div class="stat"><div class="stat-num">${totalTeachers}</div><div class="stat-lbl">إجمالي المعلمين</div></div>
      <div class="stat"><div class="stat-num">${completedRecs.length}</div><div class="stat-lbl">أكملوا التقييم</div></div>
      <div class="stat"><div class="stat-num">${pendingCount}</div><div class="stat-lbl">لم يُكملوا بعد</div></div>
      <div class="stat"><div class="stat-num">${avgPct}%</div><div class="stat-lbl">متوسط الأداء</div></div>
    </div>
    <table><thead><tr><th>المعلم</th><th>المادة</th>
      ${SECTIONS.map(s=>`<th>${s.icon}</th>`).join("")}
      <th>الإجمالي</th><th>المستوى</th>
    </tr></thead><tbody>${rows}</tbody></table>
    <div class="footer">تم الإصدار ${new Date().toLocaleDateString("ar-SA")} — بوابة الإدارة المدرسية الإلكترونية</div>
    <script>window.onload=()=>window.print()</script></body></html>`);
  };

  /* ─── تفاصيل معلم محدد ─── */
  if (selRec && view === "admin") {
    const secs = calcSections(selRec.data);
    const pct  = selRec.pct;
    const lvl  = levelInfo(pct);
    const plan = buildPlan(selRec.data);
    return (
      <div dir="rtl" style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20, flexWrap:"wrap" }}>
          <button onClick={() => setSelRec(null)}
            style={{ padding:"8px 16px", borderRadius:12, border:"1.5px solid #e2e8f0",
                     background:"#f8fafc", color:"#64748b", fontWeight:700, fontSize:12, cursor:"pointer",
                     fontFamily:"'Cairo',sans-serif" }}>← رجوع للقائمة</button>
          <button onClick={() => { const rec = records.find(r=>r.id===selRec.id); if(rec) {
            const lvInfo=levelInfo(rec.pct); const ss=calcSections(rec.data);
            printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><title>${rec.teacherName}</title>
            <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Noto Sans Arabic',Arial,sans-serif;direction:rtl;padding:28px}
            .hdr{text-align:center;margin-bottom:20px;border-bottom:3px solid #7c3aed;padding-bottom:12px}
            .hdr h1{font-size:18px;font-weight:900;color:#7c3aed}.hdr p{color:#666;font-size:11px;margin-top:4px}
            .score{text-align:center;padding:16px;background:#f5f3ff;border-radius:12px;margin-bottom:16px}
            .score .num{font-size:52px;font-weight:900;color:#7c3aed}.score .lbl{font-size:14px;font-weight:800;color:${lvInfo.color}}
            .info-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:16px}
            .info-item{background:#f9fafb;padding:8px;border-radius:8px;font-size:11px}
            .info-item strong{display:block;font-size:11px;color:#374151;margin-bottom:2px}
            .sec-card{padding:10px;border-right:4px solid;border-radius:8px;margin-bottom:8px}
            .bar{background:#e5e7eb;border-radius:99px;height:8px;overflow:hidden;margin-top:4px}
            .bar-fill{height:100%;border-radius:99px}
            @media print{@page{size:A4;margin:1.5cm}}</style></head><body>
            <div class="hdr"><h1>🎯 تقرير أداء المعلم</h1><p>${SP.name} — ${rec.date}</p></div>
            <div class="score"><div class="num">${rec.pct}%</div><div class="lbl">${lvInfo.emoji} ${lvInfo.label}</div></div>
            <div class="info-grid">
              <div class="info-item"><strong>المعلم</strong>${rec.teacherName}</div>
              <div class="info-item"><strong>المادة</strong>${rec.data.subject||"—"}</div>
              <div class="info-item"><strong>المؤهل</strong>${rec.data.degree||"—"}</div>
              <div class="info-item"><strong>الخبرة</strong>${rec.data.totalExp||"—"}</div>
              <div class="info-item"><strong>الخدمة بالمدرسة</strong>${rec.data.schoolExp||"—"}</div>
              <div class="info-item"><strong>الدورات</strong>${rec.data.pdCourses||"—"}</div>
            </div>
            ${ss.map(s=>`<div class="sec-card" style="border-color:${s.color};background:${s.bg}">
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:${s.color}">
                <span>${s.icon} ${s.title}</span><span>${s.pct}%</span></div>
              <div class="bar"><div class="bar-fill" style="width:${s.pct}%;background:${s.color}"></div></div>
            </div>`).join("")}
            <script>window.onload=()=>window.print()</script></body></html>`);
          }}}
            style={{ padding:"8px 16px", borderRadius:12, border:"none", background:"#7c3aed",
                     color:"#fff", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
            🖨️ طباعة
          </button>
        </div>

        {/* بطاقة النتيجة */}
        <div style={{ background:`linear-gradient(135deg,${lvl.color},${lvl.color}99)`,
          borderRadius:20, padding:24, marginBottom:16, color:"#fff" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
            <div>
              <div style={{ fontWeight:900, fontSize:22 }}>{selRec.teacherName}</div>
              <div style={{ opacity:0.8, fontSize:12, marginTop:4 }}>
                {selRec.data.subject} · {selRec.data.degree} · {selRec.data.totalExp}
              </div>
              <div style={{ opacity:0.7, fontSize:11, marginTop:2 }}>آخر تقييم: {selRec.date}</div>
            </div>
            <div style={{ textAlign:"center" }}>
              <div style={{ fontSize:56, fontWeight:900, lineHeight:1 }}>{pct}%</div>
              <div style={{ background:"rgba(255,255,255,0.2)", borderRadius:20, padding:"4px 14px",
                            fontWeight:800, fontSize:13, marginTop:4 }}>{lvl.emoji} {lvl.label}</div>
            </div>
          </div>
          <div style={{ background:"rgba(255,255,255,0.2)", borderRadius:99, height:10, marginTop:16, overflow:"hidden" }}>
            <div style={{ width:pct+"%", height:"100%", background:"#fff", borderRadius:99 }} />
          </div>
        </div>

        {/* نتائج المحاور */}
        <div style={{ background:"#fff", borderRadius:20, padding:20, marginBottom:14,
          boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9" }}>
          <div style={{ fontWeight:900, fontSize:15, color:"#1e293b", marginBottom:14 }}>📊 نتائج المحاور الستة</div>
          {secs.map(s => {
            const sLvl = levelInfo(s.pct);
            return (
              <div key={s.id} style={{ borderRadius:14, padding:"12px 14px", marginBottom:10,
                background:s.bg, border:`1.5px solid ${s.brd}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                  <div style={{ fontWeight:900, fontSize:13, color:s.color, display:"flex", alignItems:"center", gap:6 }}>
                    <span style={{ fontSize:18 }}>{s.icon}</span>{s.title}
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ fontWeight:900, fontSize:18, color:s.color }}>{s.pct}%</div>
                    <div style={{ fontSize:10, padding:"2px 8px", borderRadius:20, fontWeight:800,
                                  background:sLvl.bg, color:sLvl.color }}>{sLvl.emoji} {sLvl.label}</div>
                  </div>
                </div>
                <div style={{ background:"rgba(255,255,255,0.7)", borderRadius:99, height:10, overflow:"hidden" }}>
                  <div style={{ width:s.pct+"%", height:"100%", borderRadius:99,
                                background:`linear-gradient(90deg,${s.color},${s.color}99)` }} />
                </div>
                {/* عرض أبرز الإجابات */}
                <div style={{ marginTop:10, display:"flex", flexWrap:"wrap", gap:6 }}>
                  {s.fields.filter(f=>f.type==="opt4"&&selRec.data[f.id]==="لا").slice(0,3).map(f => (
                    <div key={f.id} style={{ background:"#fee2e2", color:"#dc2626", borderRadius:8,
                                            padding:"2px 8px", fontSize:10, fontWeight:700 }}>
                      ⚠️ {f.label.replace("【السبب】 ","").substring(0,28)}…
                    </div>
                  ))}
                  {s.fields.filter(f=>f.type==="opt4"&&selRec.data[f.id]==="دائماً").slice(0,2).map(f => (
                    <div key={f.id} style={{ background:"#d1fae5", color:"#059669", borderRadius:8,
                                            padding:"2px 8px", fontSize:10, fontWeight:700 }}>
                      ✅ {f.label.replace("【السبب】 ","").substring(0,28)}…
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* خطة التطوير */}
        {plan.length > 0 && (
          <div style={{ background:"#fff", borderRadius:20, padding:20,
            boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9" }}>
            <div style={{ fontWeight:900, fontSize:15, color:"#1e293b", marginBottom:14 }}>🗺️ خطة التطوير المقترحة</div>
            {plan.map((p,i) => (
              <div key={i} style={{ borderRadius:14, padding:"12px 14px", marginBottom:10,
                background:p.bg, border:`1.5px solid ${p.color}44` }}>
                <div style={{ fontWeight:900, fontSize:13, color:p.color, marginBottom:8 }}>
                  {p.icon} {p.title} — {p.pct}%
                </div>
                {p.tips.map((t,j) => (
                  <div key={j} style={{ display:"flex", gap:6, fontSize:12, color:p.color, marginBottom:4 }}>
                    <span>📌</span><span style={{ fontWeight:600 }}>{t}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* ─── اللوحة الرئيسية للمدير ─── */
  const filteredRecs = adminFilter === "all" ? completedRecs
    : adminFilter === "pending" ? []
    : completedRecs.filter(r => levelInfo(r.pct).label === adminFilter);

  const pendingTeachers = teacherAccounts.filter(t => !completedRecs.find(r => r.teacherId === t.id));

  return (
    <div dir="rtl" style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif" }}>
      {/* رأس الصفحة */}
      <div className="rounded-b-2xl p-6 mb-6 text-white shadow-xl"
        style={{ background:"linear-gradient(135deg,#7c3aed,#5b21b6)" }}>
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div>
            <div style={{ fontSize:42, marginBottom:4 }}>🎯</div>
            <h2 style={{ fontWeight:900, fontSize:22, lineHeight:1.2 }}>قياس الأداء المهني للمعلمين</h2>
            <p style={{ opacity:.75, fontSize:13, marginTop:4 }}>تقييم ذاتي شامل · لوحة إحصائيات المدير</p>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8, flexShrink:0 }}>
            <button onClick={() => { setLoginId(""); setLoginErr(""); setView("teacherLogin"); }}
              style={{ padding:"10px 18px", borderRadius:14, border:"none", background:"#fff",
                       color:"#7c3aed", fontWeight:900, fontSize:13, cursor:"pointer",
                       boxShadow:"0 4px 14px rgba(0,0,0,0.15)", fontFamily:"'Cairo',sans-serif" }}>
              👨‍🏫 دخول المعلم للتقييم
            </button>
            {completedRecs.length > 0 && (
              <button onClick={printAdminReport}
                style={{ padding:"10px 18px", borderRadius:14, border:"1.5px solid rgba(255,255,255,0.3)",
                         background:"rgba(255,255,255,0.15)", color:"#fff", fontWeight:700, fontSize:12,
                         cursor:"pointer", fontFamily:"'Cairo',sans-serif" }}>
                🖨️ طباعة التقرير الكامل
              </button>
            )}
          </div>
        </div>

        {/* بطاقات الإحصائيات */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginTop:20 }}>
          {[
            { label:"إجمالي المعلمين",    val:totalTeachers,            icon:"👥", sub:"مسجّل في النظام" },
            { label:"أكملوا التقييم",     val:completedRecs.length,     icon:"✅", sub:`${totalTeachers>0?Math.round((completedRecs.length/totalTeachers)*100):0}% من الإجمالي` },
            { label:"في انتظار التقييم", val:pendingCount,              icon:"⏳", sub:"لم يُرسلوا بعد" },
            { label:"متوسط الأداء العام", val:avgPct+"%",               icon:"📊", sub:levelInfo(avgPct).label },
          ].map((s,i) => (
            <div key={i} style={{ background:"rgba(255,255,255,0.15)", borderRadius:16, padding:14, textAlign:"center" }}>
              <div style={{ fontSize:22 }}>{s.icon}</div>
              <div style={{ fontSize:24, fontWeight:900, marginTop:4 }}>{s.val}</div>
              <div style={{ fontSize:11, fontWeight:700, opacity:.9 }}>{s.label}</div>
              <div style={{ fontSize:9.5, opacity:.65, marginTop:2 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── إحصائيات المحاور ── */}
      {completedRecs.length > 0 && (
        <div style={{ background:"#fff", borderRadius:20, padding:20, marginBottom:16,
          boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9" }}>
          <div style={{ fontWeight:900, fontSize:15, color:"#1e293b", marginBottom:14 }}>
            📊 متوسط أداء المعلمين في كل محور
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:10 }}>
            {secStats.map(s => {
              const sLvl = levelInfo(s.avg);
              return (
                <div key={s.id} style={{ borderRadius:14, padding:"14px 16px",
                  background:s.bg, border:`1.5px solid ${s.brd}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                    <div style={{ fontWeight:900, fontSize:13, color:s.color, display:"flex", gap:6, alignItems:"center" }}>
                      <span style={{ fontSize:18 }}>{s.icon}</span>{s.title}
                    </div>
                    <div style={{ fontWeight:900, fontSize:20, color:s.color }}>{s.avg}%</div>
                  </div>
                  <div style={{ background:"rgba(255,255,255,0.6)", borderRadius:99, height:10, overflow:"hidden", marginBottom:6 }}>
                    <div style={{ width:s.avg+"%", height:"100%", borderRadius:99,
                                  background:`linear-gradient(90deg,${s.color},${s.color}99)` }} />
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div style={{ fontSize:10, padding:"2px 8px", borderRadius:20, fontWeight:800,
                                  background:sLvl.bg, color:sLvl.color }}>{sLvl.emoji} {sLvl.label}</div>
                    <div style={{ fontSize:10, color:"#94a3b8" }}>{completedRecs.length} معلم</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── أبرز أسباب الإحباط ── */}
      {completedRecs.length > 0 && frustScores.filter(f=>f.cnt>0).length > 0 && (
        <div style={{ background:"#fff", borderRadius:20, padding:20, marginBottom:16,
          boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9" }}>
          <div style={{ fontWeight:900, fontSize:15, color:"#dc2626", marginBottom:14 }}>
            😔 أبرز أسباب الإحباط الوظيفي (دائماً أو غالباً)
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {frustScores.filter(f=>f.cnt>0).map((ff,i) => (
              <div key={ff.id} style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ fontSize:12, fontWeight:800, color:"#6b7280", width:20, textAlign:"center" }}>{i+1}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                    <div style={{ fontSize:12, fontWeight:700, color:"#374151" }}>{ff.label}</div>
                    <div style={{ fontSize:11, fontWeight:800, color:"#dc2626" }}>{ff.cnt} معلم ({ff.pct}%)</div>
                  </div>
                  <div style={{ background:"#fee2e2", borderRadius:99, height:8, overflow:"hidden" }}>
                    <div style={{ width:ff.pct+"%", height:"100%", borderRadius:99,
                                  background:"linear-gradient(90deg,#ef4444,#dc2626)" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── توزيع المستويات ── */}
      {completedRecs.length > 0 && (
        <div style={{ background:"#fff", borderRadius:20, padding:20, marginBottom:16,
          boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9" }}>
          <div style={{ fontWeight:900, fontSize:15, color:"#1e293b", marginBottom:14 }}>🏷️ توزيع المعلمين حسب مستوى الأداء</div>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            {Object.entries(lvlDist).filter(([,v])=>v>0).map(([label,cnt]) => {
              const lvl = levelInfo({ "ممتاز":90,"جيد جداً":75,"جيد":60,"مقبول":45,"يحتاج دعماً":30 }[label]);
              return (
                <div key={label} style={{ flex:"1 1 120px", borderRadius:14, padding:"14px 12px",
                  background:lvl.bg, border:`1.5px solid ${lvl.brd}`, textAlign:"center" }}>
                  <div style={{ fontSize:24 }}>{lvl.emoji}</div>
                  <div style={{ fontSize:28, fontWeight:900, color:lvl.color, marginTop:4 }}>{cnt}</div>
                  <div style={{ fontSize:11, fontWeight:800, color:lvl.color, marginTop:2 }}>{label}</div>
                  <div style={{ fontSize:10, color:"#94a3b8", marginTop:2 }}>
                    {completedRecs.length>0?Math.round((cnt/completedRecs.length)*100):0}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── قائمة المعلمين ── */}
      <div style={{ background:"#fff", borderRadius:20, padding:20, marginBottom:16,
        boxShadow:"0 2px 12px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14, flexWrap:"wrap", gap:10 }}>
          <div style={{ fontWeight:900, fontSize:15, color:"#1e293b" }}>
            👨‍🏫 المعلمون ({completedRecs.length} أكمل / {totalTeachers} إجمالي)
          </div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {["all","ممتاز","جيد جداً","جيد","مقبول","يحتاج دعماً","pending"].map(f => (
              <button key={f} onClick={() => setAdminFilter(f)}
                style={{ padding:"5px 12px", borderRadius:20, border:"none", cursor:"pointer",
                         fontWeight:700, fontSize:11, fontFamily:"'Cairo',sans-serif",
                         background: adminFilter===f?"#7c3aed":"#f1f5f9",
                         color: adminFilter===f?"#fff":"#64748b" }}>
                {f==="all"?"الكل":f==="pending"?"⏳ لم يُكملوا":f}
              </button>
            ))}
          </div>
        </div>

        {/* المعلمون الذين لم يكملوا */}
        {adminFilter === "pending" && (
          <div>
            {pendingTeachers.length === 0
              ? <div style={{ textAlign:"center", color:"#10b981", fontWeight:700, padding:20 }}>✅ جميع المعلمين أكملوا التقييم!</div>
              : pendingTeachers.map(t => (
                <div key={t.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                  padding:"10px 14px", borderRadius:12, border:"1px solid #f1f5f9",
                  background:"#fafafa", marginBottom:8 }}>
                  <div>
                    <div style={{ fontWeight:800, fontSize:13, color:"#374151" }}>{t.name}</div>
                    <div style={{ fontSize:11, color:"#94a3b8" }}>رقم الهوية: {t.id}</div>
                  </div>
                  <div style={{ background:"#fef3c7", color:"#92400e", borderRadius:20, padding:"3px 10px",
                                fontSize:10, fontWeight:800 }}>⏳ لم يُرسل بعد</div>
                </div>
              ))
            }
          </div>
        )}

        {/* المعلمون الذين أكملوا */}
        {adminFilter !== "pending" && (
          filteredRecs.length === 0
            ? <div style={{ textAlign:"center", color:"#94a3b8", padding:30 }}>لا توجد تقييمات في هذا المستوى</div>
            : filteredRecs.sort((a,b) => b.pct - a.pct).map(rec => {
              const lvl  = levelInfo(rec.pct);
              const secs = calcSections(rec.data);
              return (
                <div key={rec.id}
                  onClick={() => { setSelRec(rec); }}
                  style={{ borderRadius:16, border:`1.5px solid ${lvl.brd}`,
                    background:lvl.bg, padding:"14px 16px", marginBottom:10,
                    cursor:"pointer", transition:"all .15s" }}
                  onMouseOver={e=>e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.1)"}
                  onMouseOut={e=>e.currentTarget.style.boxShadow="none"}>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
                    <div>
                      <div style={{ fontWeight:900, fontSize:14, color:"#1e293b" }}>{rec.teacherName}</div>
                      <div style={{ fontSize:11, color:"#64748b", marginTop:2 }}>
                        {rec.data.subject} · {rec.data.degree} · {rec.date}
                      </div>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ fontWeight:900, fontSize:22, color:lvl.color }}>{rec.pct}%</div>
                      <div style={{ padding:"3px 10px", borderRadius:20, background:"rgba(255,255,255,0.7)",
                                    color:lvl.color, fontWeight:800, fontSize:11 }}>{lvl.emoji} {lvl.label}</div>
                    </div>
                  </div>
                  {/* شريط المحاور */}
                  <div style={{ display:"flex", gap:6, marginTop:10 }}>
                    {secs.map(s => (
                      <div key={s.id} title={s.title} style={{ flex:1, textAlign:"center" }}>
                        <div style={{ fontSize:13 }}>{s.icon}</div>
                        <div style={{ background:"rgba(255,255,255,0.5)", borderRadius:99, height:6, overflow:"hidden", marginTop:3 }}>
                          <div style={{ width:s.pct+"%", height:"100%", borderRadius:99, background:s.color }} />
                        </div>
                        <div style={{ fontSize:9, fontWeight:800, color:s.color, marginTop:2 }}>{s.pct}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
        )}
      </div>
    </div>
  );
}


function LicenseShareLink() {
  const [copied, setCopied] = React.useState(false);
  const [showQR, setShowQR]   = React.useState(false);

  // بناء الرابط: نفس الموقع + #license كـ hash
  const getLink = () => {
    const base = window.location.origin + window.location.pathname;
    return `${base}#teacherportal-license`;
  };

  const copyLink = () => {
    navigator.clipboard.writeText(getLink()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const shareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: `الرخصة المهنية — ${SP.short}`,
        text: "أكمل بياناتك للرخصة المهنية من خلال هذا الرابط",
        url: getLink(),
      });
    } else {
      copyLink();
    }
  };

  const whatsapp = () => {
    const msg = encodeURIComponent(`📋 *الرخصة المهنية — ${SP.name}*

أكمل بياناتك للرخصة المهنية من خلال الرابط:
${getLink()}`);
    window.open(`https://wa.me/?text=${msg}`, "_blank");
  };

  return (
    <div style={{background:"#f5f3ff",borderRadius:16,padding:14,border:"1.5px solid #ddd6fe"}}>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
        <span style={{fontSize:20}}>🔗</span>
        <div>
          <div style={{fontWeight:900,fontSize:13,color:"#4c1d95"}}>شارك رابط الصفحة مع المعلمين</div>
          <div style={{fontSize:11,color:"#7c3aed",opacity:.8}}>ليدخلوا مباشرةً ويكملوا بياناتهم</div>
        </div>
      </div>

      {/* حقل الرابط */}
      <div style={{display:"flex",gap:6,marginBottom:8}}>
        <div style={{flex:1,background:"#fff",borderRadius:10,border:"1.5px solid #ddd6fe",
          padding:"8px 12px",fontSize:11,color:"#4c1d95",fontWeight:700,
          overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",direction:"ltr",textAlign:"left"}}>
          {getLink()}
        </div>
        <button onClick={copyLink}
          style={{padding:"8px 14px",borderRadius:10,background:copied?"#059669":"#7c3aed",
            color:"#fff",fontWeight:900,fontSize:12,border:"none",cursor:"pointer",
            fontFamily:"'Cairo',sans-serif",flexShrink:0,transition:"background .2s"}}>
          {copied ? "✅ تم" : "📋 نسخ"}
        </button>
      </div>

      {/* أزرار المشاركة */}
      <div style={{display:"flex",gap:6}}>
        <button onClick={whatsapp}
          style={{flex:1,padding:"8px 0",borderRadius:10,background:"#25D366",color:"#fff",
            fontWeight:700,fontSize:12,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
          📲 واتساب
        </button>
        <button onClick={shareLink}
          style={{flex:1,padding:"8px 0",borderRadius:10,background:"#7c3aed",color:"#fff",
            fontWeight:700,fontSize:12,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
          📤 مشاركة
        </button>
        <button onClick={()=>setShowQR(p=>!p)}
          style={{flex:1,padding:"8px 0",borderRadius:10,background:showQR?"#4c1d95":"#ede9fe",
            color:showQR?"#fff":"#4c1d95",fontWeight:700,fontSize:12,border:"1.5px solid #ddd6fe",
            cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
          📷 QR
        </button>
      </div>

      {/* QR Code بسيط عبر API */}
      {showQR && (
        <div style={{marginTop:10,textAlign:"center",padding:10,background:"#fff",borderRadius:12,border:"1.5px solid #ddd6fe"}}>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(getLink())}&color=4c1d95`}
            alt="QR Code"
            style={{width:160,height:160,borderRadius:8}}
          />
          <div style={{fontSize:11,color:"#7c3aed",marginTop:6,fontWeight:700}}>امسح الرمز للدخول للصفحة</div>
        </div>
      )}
    </div>
  );
}

function TeacherLicenseTab({ teacherName, teacherId }) {

  const SPECIALIZATIONS = [
    "رياضيات","علوم","لغة عربية","اجتماعيات","تربية إسلامية",
    "إنجليزي","حاسب وتقنية","تربية بدنية","فنون","كيمياء",
    "فيزياء","أحياء","جغرافيا","تاريخ","تربية وطنية","أخرى"
  ];

  const PROGRAMS = [
    { id:"planning",      label:"التخطيط للتدريس",           icon:"📋" },
    { id:"strategies",    label:"استراتيجيات التدريس",        icon:"🎯" },
    { id:"classmanage",   label:"إدارة الصف",                icon:"🏫" },
    { id:"assessment",    label:"التقويم والقياس",            icon:"📊" },
    { id:"technology",    label:"توظيف التقنية",              icon:"💻" },
    { id:"thinking",      label:"تنمية مهارات التفكير",       icon:"🧠" },
    { id:"relations",     label:"بناء العلاقة مع الطلاب",    icon:"🤝" },
    { id:"development",   label:"التطوير المهني",             icon:"🌱" },
    { id:"timemanage",    label:"إدارة الوقت",                icon:"⏱️" },
    { id:"communication", label:"مهارات التواصل",             icon:"💬" },
  ];

  const NEED_LEVELS = [
    { val:"high",   label:"حاجة عالية",    color:"#dc2626", bg:"#fee2e2" },
    { val:"medium", label:"حاجة متوسطة",   color:"#d97706", bg:"#fef3c7" },
    { val:"low",    label:"حاجة منخفضة",   color:"#059669", bg:"#d1fae5" },
  ];

  const DB_KEY = `school-license-${teacherId}`;

  const mkEmpty = () => ({
    specialization:"", yearsService:"", trainingHours:"",
    programs: Object.fromEntries(PROGRAMS.map(p=>[p.id,{need:"",notes:""}])),
    hasLicense:null, licenseReason:"",
    licenseImages:[null,null],
    name: teacherName || "",
  });

  const [rec, setRec]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const imgRefs = [useRef(), useRef()];
  const saveTimer = useRef(null);

  // تحميل البيانات
  useEffect(() => {
    if (!teacherId) { setLoading(false); return; }
    // أولاً: جرّب المفتاح الخاص بهذا المعلم
    DB.get(DB_KEY, null).then(data => {
      if (data) {
        // تأكد من وجود كل الحقول
        const full = { ...mkEmpty(), ...data };
        if (!full.programs) full.programs = mkEmpty().programs;
        if (!full.licenseImages || full.licenseImages.length < 2)
          full.licenseImages = [null, null];
        setRec(full);
      } else {
        // جرّب من السجل المركزي
        DB.get("school-license-records", []).then(recs => {
          const found = Array.isArray(recs) ? recs.find(r => r.name === teacherName) : null;
          if (found) {
            const full = { ...mkEmpty(), ...found };
            setRec(full);
          } else {
            setRec(mkEmpty());
          }
        });
      }
      setLoading(false);
    });
  }, [teacherId]);

  // حفظ تلقائي مع debounce
  const autoSave = (newRec) => {
    if (!teacherId) return;
    setSaving(true);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      const toSave = {
        ...newRec,
        licenseImages: (newRec.licenseImages||[]).map(img => img ? { dataUrl: img.dataUrl, name: img.name } : null),
        savedAt: new Date().toISOString(),
        teacherId,
        name: teacherName,
      };
      // احفظ في مفتاح خاص بالمعلم
      await DB.set(DB_KEY, toSave);
      // احفظ أيضاً في السجل المركزي
      const recs = await DB.get("school-license-records", []);
      const arr = Array.isArray(recs) ? recs : [];
      const idx = arr.findIndex(r => r.name === teacherName || r.teacherId === teacherId);
      if (idx >= 0) arr[idx] = toSave;
      else arr.push(toSave);
      await DB.set("school-license-records", arr);
      setSaving(false);
      setLastSaved(new Date().toLocaleTimeString("ar-SA-u-nu-latn",{hour:"2-digit",minute:"2-digit"}));
    }, 800);
  };

  const upd = (field, val) => {
    const next = { ...rec, [field]: val };
    setRec(next);
    autoSave(next);
  };

  const updProgram = (progId, field, val) => {
    const next = {
      ...rec,
      programs: { ...rec.programs, [progId]: { ...rec.programs[progId], [field]: val } }
    };
    setRec(next);
    autoSave(next);
  };

  const handleLicenseImg = (imgIdx, file) => {
    if (!file) return;
    readFileAsync(file, "dataurl").then(dataUrl => {
      const imgs = [...(rec.licenseImages||[null,null])];
      imgs[imgIdx] = { dataUrl, name: file.name };
      const next = { ...rec, licenseImages: imgs };
      setRec(next);
      autoSave(next);
    });
  };

  const removeLicenseImg = (imgIdx) => {
    const imgs = [...(rec.licenseImages||[null,null])];
    imgs[imgIdx] = null;
    const next = { ...rec, licenseImages: imgs };
    setRec(next);
    autoSave(next);
  };

  const getNeedLevel = (val) => NEED_LEVELS.find(n => n.val === val);

  const getCompletePct = () => {
    if (!rec) return 0;
    let done = 0, total = 5;
    if (rec.specialization) done++;
    if (rec.yearsService) done++;
    if (rec.trainingHours) done++;
    if (PROGRAMS.some(p => rec.programs?.[p.id]?.need)) done++;
    if (rec.hasLicense !== null) done++;
    return Math.round(done / total * 100);
  };

  if (loading) return (
    <div className="flex items-center justify-center py-16 text-gray-400">
      <div className="text-center"><div className="text-4xl mb-2 animate-bounce">🏅</div><p className="text-sm font-bold">جاري تحميل بياناتك…</p></div>
    </div>
  );

  if (!rec) return null;

  const pct = getCompletePct();

  return (
    <div className="space-y-4 pb-6">

      {/* ── شريط الحالة ── */}
      <div className="rounded-2xl p-4 text-white shadow-lg"
        style={{background:"linear-gradient(135deg,#4c1d95,#7c3aed)"}}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="font-black text-base">🏅 الرخصة المهنية</div>
            <div className="text-xs opacity-70 mt-0.5">ملف {teacherName}</div>
          </div>
          <div className="text-right">
            {saving ? (
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <span className="animate-pulse text-yellow-300">💾</span>
                <span className="opacity-80">جاري الحفظ…</span>
              </div>
            ) : lastSaved ? (
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <span className="text-green-300">✅</span>
                <span className="opacity-80">محفوظ {lastSaved}</span>
              </div>
            ) : null}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-white/20 rounded-full h-2.5 overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500"
              style={{width:pct+"%", background: pct===100?"#86efac":"#fbbf24"}} />
          </div>
          <span className="text-sm font-black">{pct}%</span>
        </div>
        <div className="text-xs opacity-60 mt-1">اكتمال ملفك المهني</div>
      </div>

      {/* ── رابط مشاركة الصفحة ── */}
      <LicenseShareLink />

      {/* ── البيانات الأساسية ── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-4 py-3 font-black text-sm text-white flex items-center gap-2"
          style={{background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)"}}>
          <span>👤</span> بياناتك الأساسية
        </div>
        <div className="p-4 space-y-3">
          <div>
            <label className="text-xs font-black text-gray-600 mb-1.5 block">📚 تخصصك</label>
            <select value={rec.specialization||""} onChange={e=>upd("specialization",e.target.value)}
              className="w-full px-3 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm font-bold bg-white">
              <option value="">— اختر تخصصك —</option>
              {SPECIALIZATIONS.map(s=><option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-black text-gray-600 mb-1.5 block">📅 سنوات الخدمة</label>
              <select value={rec.yearsService||""} onChange={e=>upd("yearsService",e.target.value)}
                className="w-full px-3 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm font-bold bg-white">
                <option value="">— اختر —</option>
                {Array.from({length:35},(_,i)=>i+1).map(y=>(
                  <option key={y} value={y}>{y} {y===1?"سنة":"سنوات"}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-black text-gray-600 mb-1.5 block">🎓 ساعات التدريب (تقريباً)</label>
              <select value={rec.trainingHours||""} onChange={e=>upd("trainingHours",e.target.value)}
                className="w-full px-3 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm font-bold bg-white">
                <option value="">— اختر —</option>
                {["أقل من 20 ساعة","20–40 ساعة","41–60 ساعة","61–80 ساعة","81–100 ساعة","أكثر من 100 ساعة"].map(s=>(
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* ── البرامج التدريبية ── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-4 py-3 font-black text-sm text-white flex items-center gap-2"
          style={{background:"linear-gradient(135deg,#065f46,#0d9488)"}}>
          <span>📋</span> البرامج التدريبية التي تحتاجها
        </div>
        <div className="divide-y divide-gray-100">
          {PROGRAMS.map(prog => {
            const pd = rec.programs?.[prog.id] || {need:"",notes:""};
            const nl = getNeedLevel(pd.need);
            return (
              <div key={prog.id} className="p-4 space-y-2">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{prog.icon}</span>
                    <span className="font-black text-sm text-gray-800">{prog.label}</span>
                    {nl && (
                      <span className="text-xs font-black px-2 py-0.5 rounded-full"
                        style={{background:nl.bg, color:nl.color}}>{nl.label}</span>
                    )}
                  </div>
                  <select value={pd.need||""} onChange={e=>updProgram(prog.id,"need",e.target.value)}
                    className="px-2 py-2 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-xs font-bold bg-white"
                    style={{minWidth:140}}>
                    <option value="">— درجة الحاجة —</option>
                    {NEED_LEVELS.map(n=>(
                      <option key={n.val} value={n.val}>{n.label}</option>
                    ))}
                  </select>
                </div>
                <input value={pd.notes||""} onChange={e=>updProgram(prog.id,"notes",e.target.value)}
                  placeholder="أهمية هذا البرنامج أو ملاحظاتك..."
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:border-teal-400 focus:outline-none text-xs text-gray-700" />
              </div>
            );
          })}
        </div>
      </div>

      {/* ── الرخصة المهنية ── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-4 py-3 font-black text-sm text-white flex items-center gap-2"
          style={{background:"linear-gradient(135deg,#7c3aed,#6d28d9)"}}>
          <span>🏅</span> حالة الرخصة المهنية
        </div>
        <div className="p-4 space-y-4">
          <div>
            <label className="text-xs font-black text-gray-600 mb-2 block">هل حصلت على الرخصة المهنية؟</label>
            <div className="grid grid-cols-2 gap-3">
              {[{val:true,label:"✅ نعم، حصلت عليها"},{val:false,label:"❌ لا، لم أحصل عليها"}].map(opt=>(
                <button key={String(opt.val)} onClick={()=>upd("hasLicense",opt.val)}
                  className="py-3 rounded-2xl font-black text-sm border-2 transition-all"
                  style={{
                    background: rec.hasLicense===opt.val ? (opt.val?"#d1fae5":"#fee2e2") : "#f9fafb",
                    borderColor: rec.hasLicense===opt.val ? (opt.val?"#059669":"#dc2626") : "#e5e7eb",
                    color: rec.hasLicense===opt.val ? (opt.val?"#065f46":"#991b1b") : "#9ca3af",
                  }}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {rec.hasLicense === false && (
            <div>
              <label className="text-xs font-black text-gray-600 mb-1.5 block">سبب عدم الحصول على الرخصة</label>
              <textarea value={rec.licenseReason||""} onChange={e=>upd("licenseReason",e.target.value)}
                placeholder="اكتب السبب هنا..." rows={3}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm resize-none" />
            </div>
          )}

          {rec.hasLicense === true && (
            <div>
              <label className="text-xs font-black text-gray-600 mb-3 block">📸 صور الرخصة المهنية</label>
              <div className="grid grid-cols-2 gap-3">
                {[0,1].map(imgIdx => {
                  const img = rec.licenseImages?.[imgIdx];
                  return (
                    <div key={imgIdx} className="rounded-2xl overflow-hidden border-2 border-dashed"
                      style={{borderColor:img?"#7c3aed":"#d1d5db", minHeight:150}}>
                      {img ? (
                        <div className="relative">
                          <img src={img.dataUrl} alt={`رخصة ${imgIdx+1}`}
                            className="w-full object-cover" style={{height:145}} />
                          <button onClick={()=>removeLicenseImg(imgIdx)}
                            className="absolute top-2 left-2 bg-red-500/90 text-white text-xs font-bold px-2 py-1 rounded-lg shadow">
                            🗑️
                          </button>
                          <div className="py-1.5 text-center text-xs font-black text-white"
                            style={{background:"#7c3aed"}}>صورة رقم {imgIdx+1}</div>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center justify-center cursor-pointer hover:bg-purple-50 transition-all"
                          style={{minHeight:150}}>
                          <div className="text-3xl mb-2">📷</div>
                          <div className="text-xs font-black" style={{color:"#7c3aed"}}>صورة الرخصة {imgIdx+1}</div>
                          <div className="text-xs text-gray-400 mt-1">اضغط لرفع</div>
                          <input type="file" accept="image/*" className="hidden"
                            ref={imgRefs[imgIdx]}
                            onChange={e=>{const f=e.target.files?.[0];if(f)handleLicenseImg(imgIdx,f);e.target.value="";}} />
                        </label>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── حفظ يدوي ── */}
      <div className="flex items-center justify-between px-1">
        <div className="text-xs text-gray-400">
          {lastSaved ? `✅ آخر حفظ: ${lastSaved}` : "لم يُحفظ بعد"}
        </div>
        <button onClick={()=>autoSave(rec)}
          disabled={saving}
          className="px-5 py-2.5 rounded-xl font-black text-sm text-white shadow-md"
          style={{background: saving ? "#9ca3af" : "linear-gradient(135deg,#4c1d95,#7c3aed)"}}>
          {saving ? "⏳ جاري الحفظ..." : "💾 حفظ البيانات"}
        </button>
      </div>

    </div>
  );
}


function TeacherNamesManager({ teachers, setTeachers, saveTeachers }) {
  const [list, setList]   = useState([]);
  const [nName, setNName] = useState("");
  const [nId, setNId]     = useState("");
  const [eIdx, setEIdx]   = useState(-1);
  const [eName, setEName] = useState("");
  const [eId, setEId]     = useState("");
  const [msg, setMsg]     = useState("");
  const [busy, setBusy]   = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    (async () => {
      const perf = await DB.get("school-perf-teachers", []);
      if (Array.isArray(perf) && perf.length) {
        setList(perf.map(t => ({ name: String(t.name || "").trim(), id: String(t.id || "").trim() })));
      } else if (Array.isArray(teachers) && teachers.length) {
        setList(teachers.map(n => ({ name: String(n || "").trim(), id: "" })));
      }
    })();
  }, []);

  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(""), 2600); };

  // يكتب في كل قوائم المعلمين حتى يظهر المعلم في جميع الأقسام
  const commit = (next) => {
    const seen = new Set(); const clean = [];
    for (const t of next) {
      const name = String(t.name || "").trim();
      const id = String(t.id || "").replace(/\D/g, "").trim();
      if (!name) continue;
      const key = id || name;
      if (seen.has(key)) continue;
      seen.add(key); clean.push({ name, id });
    }
    setList(clean);
    const names = clean.map(t => t.name);
    setTeachers(names); saveTeachers(names);      // school-teachers (الحضور وغيره)
    DB.set("school-perf-teachers", clean);        // بطاقة تقويم الأداء (الدخول بالهوية)
  };

  const add = () => { if (!nName.trim()) return; commit([...list, { name: nName.trim(), id: nId.trim() }]); setNName(""); setNId(""); };
  const rm = (i) => commit(list.filter((_, j) => j !== i));
  const saveEdit = () => { if (!eName.trim()) return; commit(list.map((t, j) => j === eIdx ? { name: eName.trim(), id: eId.trim() } : t)); setEIdx(-1); };
  const clearAll = () => { if (!window.confirm("سيتم حذف جميع المعلمين من القائمة (تُزال من الحضور وبطاقة الأداء). هل أنت متأكد؟")) return; commit([]); };

  const onFile = async (e) => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    setBusy(true); setMsg("جارٍ قراءة الملف…");
    try {
      await loadXLSX();
      const buf = await file.arrayBuffer();
      const wb = window.XLSX.read(buf, { type: "array" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = window.XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });
      const isId = (v) => /^\d{10}$/.test(String(v).replace(/\D/g, ""));
      const nameKeys = ["اسم المعلم", "الاسم", "اسم"];
      const idKeys = ["رقم الهوية", "الهوية الوطنية", "السجل المدني", "رقم السجل", "الهوية"];
      let nameCol = -1, idCol = -1, headerRow = -1;
      for (let r = 0; r < Math.min(rows.length, 40); r++) {
        (rows[r] || []).forEach((c, ci) => {
          const v = String(c).trim();
          if (nameCol < 0 && nameKeys.some(k => v.includes(k))) { nameCol = ci; headerRow = r; }
          if (idCol < 0 && idKeys.some(k => v.includes(k))) { idCol = ci; headerRow = r; }
        });
        if (nameCol >= 0 && idCol >= 0) break;
      }
      if (idCol < 0) {
        const cnt = {}; rows.forEach(row => (row || []).forEach((c, ci) => { if (isId(c)) cnt[ci] = (cnt[ci] || 0) + 1; }));
        const k = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]; idCol = k === undefined ? -1 : Number(k);
      }
      if (nameCol < 0) {
        const cnt = {}; rows.forEach(row => (row || []).forEach((c, ci) => { if (ci !== idCol && !isId(c) && /[\u0600-\u06FF]{3,}/.test(String(c))) cnt[ci] = (cnt[ci] || 0) + 1; }));
        const k = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]; nameCol = k === undefined ? -1 : Number(k);
      }
      if (nameCol < 0) { flash("تعذّر العثور على عمود الأسماء في الملف."); setBusy(false); return; }
      const start = headerRow >= 0 ? headerRow + 1 : 0;
      const imported = [];
      for (let r = start; r < rows.length; r++) {
        const name = String((rows[r] || [])[nameCol] || "").trim();
        const id = idCol >= 0 ? String((rows[r] || [])[idCol] || "").replace(/\D/g, "").trim() : "";
        if (!name || !/[\u0600-\u06FF]/.test(name)) continue;
        if (nameKeys.some(k => name === k)) continue;
        imported.push({ name, id });
      }
      if (!imported.length) { flash("لم يتم العثور على أسماء في الملف."); setBusy(false); return; }
      commit([...list, ...imported]);
      flash("تم استيراد " + imported.length + " معلمًا ✅");
    } catch (err) { flash("تعذّر قراءة الملف. تأكد أنه ملف Excel صحيح."); }
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <h3 className="font-bold text-gray-800">👨‍🏫 إدارة المعلمين ({list.length})</h3>
        <div className="flex items-center gap-2 flex-wrap">
          {msg && <span className="text-xs font-bold text-teal-600">{msg}</span>}
          <button onClick={() => fileRef.current && fileRef.current.click()} disabled={busy}
            className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-700 disabled:opacity-50">📥 استيراد Excel</button>
          {list.length > 0 && <button onClick={clearAll} className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-100">🗑️ حذف الكل</button>}
          <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" onChange={onFile} className="hidden" />
        </div>
      </div>
      <p className="text-xs text-gray-400 mb-3">أضف معلمًا يدويًا، أو استورد ملف Excel يحتوي عمودَي «الاسم» و«رقم الهوية». تظهر الأسماء تلقائيًا في الحضور وبطاقة تقويم الأداء.</p>
      <div className="flex gap-2 mb-4 flex-wrap">
        <input type="text" placeholder="اسم المعلم" value={nName} onChange={e => setNName(e.target.value)} onKeyDown={e => e.key === "Enter" && add()}
          className="flex-1 min-w-32 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm" />
        <input type="text" inputMode="numeric" placeholder="رقم الهوية (اختياري)" value={nId} onChange={e => setNId(e.target.value.replace(/\D/g, ""))} onKeyDown={e => e.key === "Enter" && add()}
          className="w-40 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm" />
        <button onClick={add} className="bg-teal-600 text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-teal-700">+ إضافة</button>
      </div>
      <div className="space-y-2 max-h-96 overflow-y-auto">{list.map((t, i) => (
        <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3 group">
          {eIdx === i ? (
            <div className="flex items-center gap-2 flex-1 flex-wrap">
              <input type="text" value={eName} onChange={e => setEName(e.target.value)} className="flex-1 min-w-32 px-3 py-1.5 rounded-lg border border-teal-300 text-sm focus:outline-none" autoFocus />
              <input type="text" inputMode="numeric" value={eId} onChange={e => setEId(e.target.value.replace(/\D/g, ""))} placeholder="رقم الهوية" className="w-40 px-3 py-1.5 rounded-lg border border-teal-300 text-sm focus:outline-none" />
              <button onClick={saveEdit} className="text-teal-600 text-xs font-bold px-2 py-1">حفظ</button>
              <button onClick={() => setEIdx(-1)} className="text-gray-400 text-xs px-2 py-1">إلغاء</button>
            </div>
          ) : (
            <>
              <span className="text-sm font-medium flex items-center gap-2">
                <span className="text-gray-400">{i + 1}.</span>
                <span>{t.name}</span>
                {t.id ? <span className="text-xs text-gray-400 font-mono">({t.id})</span> : <span className="text-xs text-amber-500">بدون هوية</span>}
              </span>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => { setEIdx(i); setEName(t.name); setEId(t.id || ""); }} className="text-xs px-2 py-1 rounded-lg hover:bg-teal-100 text-teal-600">✏️</button>
                <button onClick={() => rm(i)} className="text-xs px-2 py-1 rounded-lg hover:bg-red-100 text-red-500">🗑️</button>
              </div>
            </>
          )}
        </div>
      ))}</div>
    </div>
  );
}


const EDU_RESOURCES = {
  ai: {
    label:"🤖 الذكاء الاصطناعي", color:"#7c3aed", bg:"#faf5ff", brd:"#ddd6fe",
    items:[
      { id:"chatgpt",    name:"ChatGPT",           desc:"مساعد AI متعدد الاستخدامات — توليد دروس وأسئلة وشرح",         url:"https://chatgpt.com",               icon:"🤖", tag:"مجاني" },
      { id:"claude",     name:"Claude",             desc:"ذكاء اصطناعي متقدم — ممتاز للمحتوى التعليمي العربي",         url:"https://claude.ai",                 icon:"🧠", tag:"مجاني" },
      { id:"gemini",     name:"Google Gemini",      desc:"ذكاء اصطناعي من جوجل — يدعم العربية بشكل ممتاز",            url:"https://gemini.google.com",         icon:"✨", tag:"مجاني" },
      { id:"gamma",      name:"Gamma.app",           desc:"توليد عروض بوربوينت احترافية من نص تلقائياً",               url:"https://gamma.app",                 icon:"📊", tag:"مجاني" },
      { id:"magicschool",name:"MagicSchool AI",     desc:"منصة AI مخصصة للمعلمين — خطط دروس وأسئلة ومزيد",           url:"https://www.magicschool.ai",        icon:"🏫", tag:"مجاني" },
      { id:"curipod",    name:"Curipod",             desc:"إنشاء دروس تفاعلية بالذكاء الاصطناعي بسهولة",              url:"https://curipod.com",               icon:"💡", tag:"مجاني" },
      { id:"eduaide",    name:"Eduaide.Ai",          desc:"أدوات AI لإعداد المحتوى التعليمي والتقييمات",               url:"https://www.eduaide.ai",            icon:"📝", tag:"مجاني" },
      { id:"canvaai",    name:"Canva AI",            desc:"تصميم عروض وملصقات تعليمية بالذكاء الاصطناعي",             url:"https://www.canva.com",             icon:"🎨", tag:"مجاني/مدفوع" },
    ]
  },
  educational: {
    label:"🌐 منصات تعليمية", color:"#0d9488", bg:"#f0fdfa", brd:"#99f6e4",
    items:[
      { id:"moe",        name:"منصة مدرستي",        desc:"المنصة الرسمية لوزارة التعليم السعودية",                    url:"https://www.madrasati.com",         icon:"🏫", tag:"رسمي" },
      { id:"noor",       name:"نظام نور",            desc:"نظام المعلومات التعليمية الرسمي",                          url:"https://noor.moe.gov.sa",           icon:"💡", tag:"رسمي" },
      { id:"edraak",     name:"إدراك",               desc:"منصة MOOCs عربية — دورات مجانية معتمدة",                  url:"https://www.edraak.org",            icon:"📚", tag:"مجاني" },
      { id:"rwaq",       name:"رواق",                desc:"دورات أكاديمية ومهنية باللغة العربية",                    url:"https://www.rwaq.org",              icon:"🎓", tag:"مجاني" },
      { id:"khan",       name:"Khan Academy",        desc:"دروس مجانية في جميع المواد — يدعم العربية",               url:"https://ar.khanacademy.org",        icon:"🧮", tag:"مجاني" },
      { id:"classdojo",  name:"ClassDojo",           desc:"تواصل مع الأهالي وإدارة السلوك الصفي",                   url:"https://www.classdojo.com",         icon:"👨‍👩‍👧", tag:"مجاني" },
      { id:"nearpod",    name:"Nearpod",             desc:"عروض تفاعلية وتقييمات في الوقت الفعلي",                   url:"https://nearpod.com",               icon:"📱", tag:"مجاني" },
      { id:"flipgrid",   name:"Flip (Flipgrid)",     desc:"مقاطع فيديو قصيرة للطلاب — تعلم نشط",                    url:"https://flip.com",                  icon:"🎬", tag:"مجاني" },
    ]
  },
  design: {
    label:"🎨 تصميم وعروض", color:"#d97706", bg:"#fffbeb", brd:"#fde68a",
    items:[
      { id:"canva2",     name:"Canva",              desc:"أفضل أداة لتصميم العروض والملصقات التعليمية",               url:"https://www.canva.com",             icon:"🎨", tag:"مجاني" },
      { id:"slides",     name:"Google Slides",      desc:"عروض تقديمية مجانية قابلة للمشاركة",                       url:"https://slides.google.com",         icon:"📊", tag:"مجاني" },
      { id:"genially",   name:"Genially",           desc:"محتوى تفاعلي — إنفوجرافيك وعروض وألعاب",                  url:"https://genially.com",              icon:"🎯", tag:"مجاني" },
      { id:"beautiful",  name:"Beautiful.ai",       desc:"عروض بوربوينت ذكية تتصمم نفسها تلقائياً",                 url:"https://www.beautiful.ai",          icon:"✨", tag:"مجاني" },
      { id:"freepik",    name:"Freepik",            desc:"صور وأيقونات وقوالب مجانية للمعلمين",                     url:"https://www.freepik.com",           icon:"🖼️", tag:"مجاني" },
      { id:"flaticon",   name:"Flaticon",           desc:"ملايين الأيقونات المجانية لتزيين العروض",                  url:"https://www.flaticon.com",          icon:"🔷", tag:"مجاني" },
    ]
  },
  quiz: {
    label:"📝 اختبارات وتقييم", color:"#dc2626", bg:"#fef2f2", brd:"#fca5a5",
    items:[
      { id:"kahoot",     name:"Kahoot!",            desc:"ألعاب تعليمية وتقييمات تنافسية ممتعة للطلاب",              url:"https://kahoot.com",                icon:"🎮", tag:"مجاني" },
      { id:"quizizz",    name:"Quizizz",            desc:"اختبارات ذاتية ومسابقات تفاعلية للطلاب",                  url:"https://quizizz.com",               icon:"🧠", tag:"مجاني" },
      { id:"mentimeter", name:"Mentimeter",         desc:"استطلاعات وتصويت مباشر في الفصل",                        url:"https://www.mentimeter.com",        icon:"📊", tag:"مجاني" },
      { id:"padlet",     name:"Padlet",             desc:"لوح تفاعلي مشترك للأفكار والمشاريع الجماعية",             url:"https://padlet.com",                icon:"📌", tag:"مجاني" },
      { id:"socrative",  name:"Socrative",          desc:"اختبارات سريعة وتقييم فوري للفهم",                       url:"https://socrative.com",             icon:"⚡", tag:"مجاني" },
      { id:"formative",  name:"Formative",          desc:"تقييمات لحظية مع تغذية راجعة فورية",                     url:"https://app.formative.com",         icon:"✅", tag:"مجاني" },
    ]
  },
  video: {
    label:"🎥 فيديو وصوت", color:"#2563eb", bg:"#eff6ff", brd:"#bfdbfe",
    items:[
      { id:"youtube",    name:"YouTube EDU",        desc:"قناة التعليم على يوتيوب — دروس لجميع المراحل",             url:"https://www.youtube.com/education", icon:"▶️", tag:"مجاني" },
      { id:"loom",       name:"Loom",               desc:"تسجيل شروحات فيديو وإرسالها للطلاب بسهولة",              url:"https://www.loom.com",              icon:"🎬", tag:"مجاني" },
      { id:"edpuzzle",   name:"EdPuzzle",           desc:"تضمين أسئلة داخل مقاطع الفيديو التعليمية",               url:"https://edpuzzle.com",              icon:"🎯", tag:"مجاني" },
      { id:"screencastify",name:"Screencastify",    desc:"تسجيل الشاشة بسهولة مباشرة من المتصفح",                  url:"https://www.screencastify.com",     icon:"📹", tag:"مجاني" },
    ]
  },
};

function EduResourceCard({ item, color, bg, brd, isFav, onToggleFav }) {
  return (
    <div style={{
      background:"#fff", borderRadius:14, padding:"14px 16px",
      border: isFav ? "1.5px solid #fbbf24" : `1.5px solid ${brd||"#e2e8f0"}`,
      boxShadow:"0 2px 8px rgba(0,0,0,0.05)",
      display:"flex", flexDirection:"column", gap:8,
    }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:38, height:38, borderRadius:10, background:bg||"#f0fdf4",
            display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>
            {item.icon}
          </div>
          <div>
            <div style={{ fontWeight:900, fontSize:13, color:"#1e293b" }}>{item.name}</div>
            <span style={{ fontSize:9.5, padding:"1px 7px", borderRadius:20, fontWeight:700,
              background:bg||"#f0fdf4", color:color||"#0d9488" }}>{item.tag}</span>
          </div>
        </div>
        <button onClick={() => onToggleFav(item.id)}
          style={{ background:"none", border:"none", cursor:"pointer", fontSize:16, padding:4,
                   color: isFav ? "#f59e0b" : "#d1d5db" }}>
          {isFav ? "⭐" : "☆"}
        </button>
      </div>
      <div style={{ fontSize:11.5, color:"#64748b", lineHeight:1.7 }}>{item.desc}</div>
      <a href={item.url} target="_blank" rel="noopener noreferrer"
        style={{ display:"block", textAlign:"center", padding:"8px 12px", borderRadius:10,
                 background:`linear-gradient(135deg,${color||"#0d9488"},${color||"#0d9488"}bb)`,
                 color:"#fff", fontWeight:700, fontSize:12, textDecoration:"none",
                 fontFamily:"'Cairo',sans-serif" }}>
        🔗 فتح الموقع
      </a>
    </div>
  );
}

function TeacherPPTAI({ teacherInfo }) {
  const [tab,       setTab]       = useState("ai");
  const [search,    setSearch]    = useState("");
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("teacher_fav_v1") || "[]"); } catch { return []; }
  });

  const toggleFav = (id) => {
    const upd = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id];
    setFavorites(upd);
    try { localStorage.setItem("teacher_fav_v1", JSON.stringify(upd)); } catch {}
  };

  const allItems = Object.values(EDU_RESOURCES).flatMap(c => c.items);
  const currentCat = EDU_RESOURCES[tab] || EDU_RESOURCES.ai;

  const displayItems = search.trim()
    ? allItems.filter(i =>
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.desc.includes(search)
      )
    : currentCat.items;

  const favItems = allItems.filter(i => favorites.includes(i.id));

  const getCatForItem = (item) =>
    Object.values(EDU_RESOURCES).find(c => c.items.some(i => i.id === item.id)) || currentCat;

  return (
    <div dir="rtl" style={{ fontFamily:"'Cairo','Noto Naskh Arabic',sans-serif" }}>

      {/* رأس */}
      <div style={{ background:"linear-gradient(135deg,#1e3a5f,#2563eb)", borderRadius:20,
        padding:"18px 20px", marginBottom:14, color:"#fff" }}>
        <div style={{ fontSize:30, marginBottom:4 }}>📚</div>
        <div style={{ fontWeight:900, fontSize:17 }}>أدلة ومصادر تعليمية</div>
        <div style={{ opacity:.8, fontSize:11.5, marginTop:3 }}>
          مواقع ذكاء اصطناعي · منصات تعليمية · تصميم · اختبارات · فيديو
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="🔍 ابحث عن موقع أو أداة..."
          style={{ width:"100%", marginTop:12, padding:"9px 14px", borderRadius:12, border:"none",
                   fontSize:12, fontFamily:"'Cairo',sans-serif", outline:"none",
                   background:"rgba(255,255,255,0.18)", color:"#fff",
                   boxSizing:"border-box" }} />
        {search.trim() && (
          <div style={{ fontSize:10.5, opacity:.7, marginTop:4 }}>
            {displayItems.length} نتيجة
          </div>
        )}
      </div>

      {/* المفضلة */}
      {!search.trim() && favItems.length > 0 && (
        <div style={{ background:"#fffbeb", border:"1.5px solid #fde68a", borderRadius:14,
          padding:"10px 14px", marginBottom:12 }}>
          <div style={{ fontWeight:900, fontSize:12, color:"#92400e", marginBottom:8 }}>
            ⭐ المفضلة ({favItems.length})
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
            {favItems.map(item => (
              <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer"
                style={{ display:"flex", alignItems:"center", gap:5, padding:"4px 10px",
                         borderRadius:20, background:"#fff", border:"1.5px solid #fde68a",
                         textDecoration:"none", fontSize:11.5, fontWeight:700, color:"#92400e",
                         fontFamily:"'Cairo',sans-serif" }}>
                {item.icon} {item.name}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* تبويبات التصنيف */}
      {!search.trim() && (
        <div style={{ display:"flex", gap:6, overflowX:"auto", paddingBottom:6,
          marginBottom:12, scrollbarWidth:"none", WebkitOverflowScrolling:"touch" }}>
          {Object.entries(EDU_RESOURCES).map(([key, cat]) => {
            const active = tab === key;
            return (
              <button key={key} onClick={() => setTab(key)}
                style={{ flexShrink:0, padding:"6px 13px", borderRadius:20, cursor:"pointer",
                         border:`1.5px solid ${active ? cat.color : "#e2e8f0"}`,
                         background: active ? cat.color : "#fff",
                         color: active ? "#fff" : "#64748b",
                         fontWeight:800, fontSize:11.5, fontFamily:"'Cairo',sans-serif",
                         whiteSpace:"nowrap",
                         boxShadow: active ? `0 3px 10px ${cat.color}44` : "none" }}>
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

      {/* الشبكة */}
      {displayItems.length === 0 ? (
        <div style={{ textAlign:"center", padding:"40px 16px", color:"#94a3b8" }}>
          <div style={{ fontSize:36, marginBottom:8 }}>🔍</div>
          <div style={{ fontWeight:700, fontSize:13 }}>لا توجد نتائج</div>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:10 }}>
          {displayItems.map(item => {
            const cat = search.trim() ? getCatForItem(item) : currentCat;
            return (
              <EduResourceCard key={item.id} item={item}
                color={cat.color} bg={cat.bg} brd={cat.brd}
                isFav={favorites.includes(item.id)}
                onToggleFav={toggleFav} />
            );
          })}
        </div>
      )}
    </div>
  );
}


function TeacherPerfEvalView({ teacherName, perfEvalData }) {
  const CRITERIA = [
    { num:1,  element:"أداء الواجبات الوظيفية",                 reqs:"حضوري - المناوبة - الإشراف - الانتظار - النشاط - الإذاعة",        weight:0.10 },
    { num:2,  element:"التفاعل مع المجتمع المهني",               reqs:"الزيارات الصفية - ملف النمو المهني - مجتمعات التعلم المهني",       weight:0.10 },
    { num:3,  element:"التفاعل مع أولياء الأمور",                reqs:"الخطة الأسبوعية - إشعار أولياء الأمور - التواصل (المنصة/الجوال)", weight:0.10 },
    { num:4,  element:"التنويع في استراتيجيات التدريس",          reqs:"خطة التحضير - أوراق عمل - 5 استراتيجيات كحد أدنى",              weight:0.10 },
    { num:5,  element:"تحسين نتائج المتعلمين",                   reqs:"أنشطة إثرائية للمتميزين - خطط علاجية للمتعثرين",                weight:0.10 },
    { num:6,  element:"إعداد وتنفيذ خطة التعلم",                reqs:"توزيع المنهج - الخطة الأسبوعية - تحضير الدروس - الواجبات",       weight:0.10 },
    { num:7,  element:"توظيف تقنيات ووسائل التعلم المناسبة",     reqs:"أوراق تفاعلية - وسائل مساعدة - أجهزة ذكية - منصة مدرستي",       weight:0.10 },
    { num:8,  element:"تهيئة بيئة تعليمية",                      reqs:"انضباط الصف - المعمل - مصادر التعلم - وسائل حسية",               weight:0.05 },
    { num:9,  element:"الإدارة الصفية",                           reqs:"كشف المتابعة - تنويع الأسئلة - توزيع زمن الحصة",                weight:0.05 },
    { num:10, element:"تحليل نتائج المتعلمين وتشخيص مستوياتهم", reqs:"اختبار تشخيصي - أنماط التعلم - تصنيف الطلاب",                  weight:0.10 },
    { num:11, element:"تنوع أساليب التقويم",                     reqs:"اختبارات تحسين - شهرية - مشاركة - أسئلة تمهيد ونهاية",          weight:0.10 },
  ];
  const LEVEL_DESC  = {1:"ضعيف جداً",2:"ضعيف",3:"متوسط",4:"جيد",5:"ممتاز"};
  const LEVEL_COLOR = {1:"#dc2626",2:"#f97316",3:"#eab308",4:"#22c55e",5:"#0d9488"};
  const LEVEL_BG    = {1:"#fef2f2",2:"#fff7ed",3:"#fefce8",4:"#f0fdf4",5:"#f0fdfa"};
  const GENERAL_RATINGS = [
    {min:90,max:100,label:"ممتاز"},{min:75,max:89,label:"جيد جداً"},
    {min:60,max:74,label:"جيد"},{min:50,max:59,label:"مقبول"},{min:0,max:49,label:"ضعيف"},
  ];
  const getGeneralRating = s => { for(const r of GENERAL_RATINGS){if(s>=r.min&&s<=r.max)return r.label;} return "—"; };
  const getStatusColor   = s => s>=90?"#0d9488":s>=75?"#22c55e":s>=60?"#eab308":s>=50?"#f97316":"#dc2626";

  const rec      = perfEvalData?.[teacherName] || {};
  const hasRec   = rec && rec.total !== undefined && rec.total !== null;
  const recTotal = hasRec ? rec.total : 0;
  const recRating= getGeneralRating(recTotal);
  const recColor = getStatusColor(recTotal);

  // ── طباعة الاستمارة ──
  const handlePrint = () => {
    buildAndPrintEvalForm(teacherName, rec, CRITERIA, getGeneralRating, getStatusColor);
  };

  if (!hasRec) return (
    <div dir="rtl" style={{fontFamily:"'Cairo',sans-serif"}}>
      <div style={{background:"linear-gradient(135deg,#0d3b6e,#0d9488)",borderRadius:20,padding:"18px 20px",marginBottom:16,color:"#fff"}}>
        <div style={{fontWeight:900,fontSize:16}}>📊 استمارة تقييم الأداء</div>
        <div style={{fontSize:12,opacity:.8,marginTop:2}}>{teacherName}</div>
      </div>
      <div style={{background:"#fff",borderRadius:16,padding:40,textAlign:"center",border:"2px dashed #e2e8f0"}}>
        <div style={{fontSize:56,marginBottom:14}}>📋</div>
        <div style={{fontWeight:800,fontSize:17,color:"#1e293b",marginBottom:8}}>لم تُرفع نتيجتك بعد</div>
        <p style={{fontSize:13,color:"#64748b",lineHeight:1.7,maxWidth:320,margin:"0 auto"}}>
          تُعبَّأ الاستمارة من قِبل المدير وستظهر نتيجتك هنا فور الرفع.<br/>يمكنك مراجعة إدارة المدرسة للاستفسار.
        </p>
      </div>
    </div>
  );

  return (
    <div dir="rtl" style={{fontFamily:"'Cairo',sans-serif"}}>
      {/* رأس */}
      <div style={{background:"linear-gradient(135deg,#0d3b6e,#0d9488)",borderRadius:20,padding:"18px 20px",marginBottom:16,color:"#fff"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
          <div>
            <div style={{fontWeight:900,fontSize:16}}>📊 استمارة تقييم الأداء</div>
            <div style={{fontSize:12,opacity:.8,marginTop:2}}>{teacherName}</div>
            {rec.savedAt && <div style={{fontSize:11,opacity:.65,marginTop:1}}>آخر تحديث: {rec.savedAt}</div>}
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{textAlign:"center",background:"rgba(255,255,255,.18)",borderRadius:14,padding:"10px 18px"}}>
              <div style={{fontWeight:900,fontSize:32}}>{recTotal}</div>
              <div style={{fontSize:12,opacity:.85}}>{recRating}</div>
            </div>
            <button onClick={handlePrint}
              style={{padding:"10px 16px",borderRadius:12,background:"rgba(255,255,255,.9)",color:"#0d3b6e",
                fontWeight:900,fontSize:13,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif",
                boxShadow:"0 2px 8px rgba(0,0,0,.15)"}}>
              🖨️ طباعة
            </button>
          </div>
        </div>
      </div>

      {/* بطاقة النتيجة الكبرى */}
      <div style={{background:"#fff",borderRadius:16,padding:20,marginBottom:12,border:"1.5px solid #e2e8f0",boxShadow:"0 2px 10px rgba(0,0,0,.04)"}}>
        <div style={{background:LEVEL_BG[Math.min(5,Math.max(1,Math.round(recTotal/20)))],
          border:"2px solid "+recColor,borderRadius:14,padding:"16px 20px",marginBottom:16,
          display:"flex",alignItems:"center",gap:16}}>
          <div style={{textAlign:"center",minWidth:80}}>
            <div style={{fontWeight:900,fontSize:44,color:recColor,lineHeight:1}}>{recTotal}</div>
            <div style={{fontSize:11,color:recColor,marginTop:2}}>من 100</div>
          </div>
          <div style={{flex:1}}>
            <div style={{background:"#e2e8f0",borderRadius:99,height:14,overflow:"hidden",marginBottom:8}}>
              <div style={{height:"100%",background:recColor,width:recTotal+"%",borderRadius:99,transition:"width .6s"}}/>
            </div>
            <div style={{fontWeight:900,fontSize:18,color:recColor}}>{recRating}</div>
          </div>
        </div>

        {/* بيانات المعلم */}
        {(rec.jobId||rec.specialization||rec.schoolLevel||rec.subject||rec.evaluatorName) && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
            {[
              ["الرقم الوظيفي",rec.jobId],["التخصص",rec.specialization],
              ["المرحلة",rec.schoolLevel],["المادة",rec.subject],
              ["الصفوف",rec.classes],["المُقيِّم",rec.evaluatorName],
              ["التاريخ",rec.evaluatorDate],
            ].filter(([,v])=>v).map(([l,v])=>(
              <div key={l} style={{padding:"7px 10px",background:"#f8fafc",borderRadius:10}}>
                <div style={{fontSize:10,color:"#64748b",fontWeight:700}}>{l}</div>
                <div style={{fontSize:12,fontWeight:800,color:"#1e293b",marginTop:1}}>{v}</div>
              </div>
            ))}
          </div>
        )}

        <h3 style={{margin:"0 0 10px",fontWeight:800,color:"#0d3b6e",fontSize:14}}>تفصيل المعايير</h3>
        <div style={{display:"grid",gap:8}}>
          {CRITERIA.map(c=>{
            const lv      = parseInt(rec["level_"+c.num])||0;
            const pts     = (lv*c.weight*20).toFixed(1);
            const maxPts  = (5*c.weight*20).toFixed(1);
            const pct     = lv ? Math.round(lv/5*100) : 0;
            const lColor  = lv ? LEVEL_COLOR[lv] : "#94a3b8";
            const lBg     = lv ? LEVEL_BG[lv] : "#f8fafc";
            const fbText  = rec["feedback_text_"+c.num] || "";
            const fbImgs  = rec["feedback_imgs_"+c.num] || [];
            return (
              <div key={c.num} style={{background:lBg,borderRadius:12,border:"1px solid "+(lv?lColor+"33":"#e2e8f0"),overflow:"hidden"}}>
              <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px"}}>
                <div style={{width:28,height:28,borderRadius:"50%",background:lColor,color:"#fff",
                  display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12,flexShrink:0}}>
                  {c.num}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:700,fontSize:12,color:"#1e293b",marginBottom:4}}>{c.element}</div>
                  <div style={{background:"#e2e8f0",borderRadius:99,height:6,overflow:"hidden"}}>
                    <div style={{height:"100%",background:lColor,width:pct+"%",borderRadius:99}}/>
                  </div>
                </div>
                <div style={{textAlign:"center",flexShrink:0,minWidth:85}}>
                  <div style={{fontWeight:900,fontSize:13,color:lColor}}>{lv ? LEVEL_DESC[lv] : "—"}</div>
                  <div style={{fontSize:10,color:"#64748b"}}>{pts} / {maxPts}</div>
                </div>
              </div>
              {/* التغذية الراجعة */}
              {(fbText || fbImgs.length > 0) && (
                <EvalFeedbackDisplay text={fbText} imgs={fbImgs} criterionName={c.element} />
              )}
            </div>
            );
          })}
        </div>

        {/* المجموع */}
        <div style={{marginTop:12,padding:"12px 16px",background:recColor,borderRadius:12,
          display:"flex",justifyContent:"space-between",alignItems:"center",color:"#fff"}}>
          <span style={{fontWeight:800,fontSize:14}}>المجموع الكلي</span>
          <span style={{fontWeight:900,fontSize:22}}>{recTotal} / 100</span>
          <span style={{fontWeight:900,fontSize:14,background:"rgba(255,255,255,.25)",
            padding:"4px 14px",borderRadius:20}}>{recRating}</span>
        </div>

        {rec.notes && (
          <div style={{marginTop:10,padding:"10px 14px",background:"#f8fafc",borderRadius:12,border:"1px solid #e2e8f0"}}>
            <div style={{fontWeight:700,fontSize:12,color:"#0d3b6e",marginBottom:4}}>💬 الملاحظات والتوصيات:</div>
            <p style={{margin:0,fontSize:12,color:"#374151",lineHeight:1.7}}>{rec.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}


function EvalFeedbackField({ criterionNum, formValues, setFormValues }) {
  const textKey = `feedback_text_${criterionNum}`;
  const imgsKey = `feedback_imgs_${criterionNum}`;
  const [open, setOpen] = React.useState(!!(formValues[textKey] || (formValues[imgsKey]||[]).length));
  const fileRef = React.useRef();

  const text = formValues[textKey] || "";
  const imgs = formValues[imgsKey] || [];

  const updText = (v) => setFormValues(p => ({...p, [textKey]: v}));
  const addImg  = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const newImgs = [...imgs, {dataUrl: e.target.result, name: file.name}];
      setFormValues(p => ({...p, [imgsKey]: newImgs}));
    };
    reader.readAsDataURL(file);
  };
  const removeImg = (idx) => {
    const newImgs = imgs.filter((_,i)=>i!==idx);
    setFormValues(p => ({...p, [imgsKey]: newImgs}));
  };

  const hasFeedback = text || imgs.length > 0;

  return (
    <div style={{marginTop:8}}>
      <button onClick={()=>setOpen(p=>!p)}
        style={{display:"flex",alignItems:"center",gap:6,background:open?"#eff6ff":hasFeedback?"#f0fdf4":"#f8fafc",
          border:`1.5px solid ${open?"#bfdbfe":hasFeedback?"#86efac":"#e2e8f0"}`,
          borderRadius:10,padding:"5px 12px",cursor:"pointer",fontFamily:"'Cairo',sans-serif",
          fontSize:12,fontWeight:700,color:open?"#3b82f6":hasFeedback?"#059669":"#94a3b8"}}>
        <span>{hasFeedback?"💬":"➕"}</span>
        <span>{hasFeedback?"تعديل التغذية الراجعة":"إضافة تعليق وتغذية راجعة"}</span>
        {hasFeedback && <span style={{background:"#059669",color:"#fff",borderRadius:"50%",
          width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10}}>
          {imgs.length > 0 ? `${imgs.length}📷` : "✓"}
        </span>}
      </button>

      {open && (
        <div style={{marginTop:8,padding:12,background:"#f8fafc",borderRadius:12,border:"1.5px solid #e2e8f0"}}>
          <div style={{fontSize:12,fontWeight:700,color:"#0d3b6e",marginBottom:8}}>
            💬 التعليق والتغذية الراجعة من المدير
          </div>

          {/* محرر النص */}
          <textarea
            value={text}
            onChange={e=>updText(e.target.value)}
            placeholder="اكتب تعليقك وملاحظاتك للمعلم هنا... يمكن أن تتضمن نقاط القوة والضعف والتوصيات"
            style={{width:"100%",padding:"10px 12px",borderRadius:10,border:"1.5px solid #e2e8f0",
              fontSize:13,fontFamily:"'Cairo',sans-serif",minHeight:90,resize:"vertical",
              lineHeight:1.8,boxSizing:"border-box",color:"#1e293b",fontWeight:600,
              background:"#fff"}}
          />

          {/* رفع الصور */}
          <div style={{marginTop:8}}>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:6}}>📸 إرفاق صور توضيحية</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
              {imgs.map((img, i) => (
                <div key={i} style={{position:"relative",width:72,height:72,borderRadius:10,overflow:"hidden",
                  border:"2px solid #bfdbfe",flexShrink:0}}>
                  <img src={img.dataUrl} alt={img.name}
                    style={{width:"100%",height:"100%",objectFit:"cover"}} />
                  <button onClick={()=>removeImg(i)}
                    style={{position:"absolute",top:2,right:2,background:"#dc2626",color:"#fff",
                      border:"none",borderRadius:"50%",width:20,height:20,cursor:"pointer",
                      display:"flex",alignItems:"center",justifyContent:"center",fontSize:10}}>
                    ✕
                  </button>
                </div>
              ))}
              <label style={{width:72,height:72,borderRadius:10,border:"2px dashed #bfdbfe",
                display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
                cursor:"pointer",background:"#eff6ff",flexShrink:0}}>
                <span style={{fontSize:22}}>📷</span>
                <span style={{fontSize:9,color:"#3b82f6",fontWeight:700,marginTop:2}}>إضافة</span>
                <input type="file" accept="image/*" style={{display:"none"}} ref={fileRef}
                  onChange={e=>{const f=e.target.files?.[0];if(f)addImg(f);e.target.value="";}} />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TeacherPerformanceEvalPage() {
  // ── بيانات المعايير من ملف Excel ──
  const CRITERIA = [
    { num:1,  element:"أداء الواجبات الوظيفية",                    reqs:"حضوري - المناوبة - الإشراف - الانتظار - النشاط - الإذاعة",                        weight:0.10, criterion:"الواجبات الوظيفية" },
    { num:2,  element:"التفاعل مع المجتمع المهني",                  reqs:"الزيارات الصفية - ملف النمو المهني - مجتمعات التعلم المهني",                       weight:0.10, criterion:"المجتمع المهني" },
    { num:3,  element:"التفاعل مع أولياء الأمور",                   reqs:"الخطة الأسبوعية - إشعار أولياء الأمور - التواصل (المنصة/الجوال)",                  weight:0.10, criterion:"أولياء الأمور" },
    { num:4,  element:"التنويع في استراتيجيات التدريس",             reqs:"خطة التحضير - أوراق عمل - 5 استراتيجيات كحد أدنى",                                weight:0.10, criterion:"استراتيجيات التدريس" },
    { num:5,  element:"تحسين نتائج المتعلمين",                      reqs:"أنشطة إثرائية للمتميزين - خطط علاجية للمتعثرين",                                  weight:0.10, criterion:"تحسين النتائج" },
    { num:6,  element:"إعداد وتنفيذ خطة التعلم",                   reqs:"توزيع المنهج - الخطة الأسبوعية - تحضير الدروس - الواجبات",                         weight:0.10, criterion:"خطة التعلم" },
    { num:7,  element:"توظيف تقنيات ووسائل التعلم المناسبة",        reqs:"أوراق تفاعلية - وسائل مساعدة - أجهزة ذكية - منصة مدرستي",                          weight:0.10, criterion:"تقنيات التعلم" },
    { num:8,  element:"تهيئة بيئة تعليمية",                         reqs:"انضباط الصف - المعمل - مصادر التعلم - وسائل حسية",                                 weight:0.05, criterion:"بيئة تعليمية" },
    { num:9,  element:"الإدارة الصفية",                              reqs:"كشف المتابعة - تنويع الأسئلة - توزيع زمن الحصة",                                  weight:0.05, criterion:"الإدارة الصفية" },
    { num:10, element:"تحليل نتائج المتعلمين وتشخيص مستوياتهم",    reqs:"اختبار تشخيصي - أنماط التعلم - تصنيف الطلاب",                                    weight:0.10, criterion:"تحليل النتائج" },
    { num:11, element:"تنوع أساليب التقويم",                        reqs:"اختبارات تحسين - شهرية - مشاركة - أسئلة تمهيد ونهاية",                            weight:0.10, criterion:"أساليب التقويم" },
  ];

  // ── قائمة المعلمين الـ 33 ──
  const TEACHERS_LIST = [
    "طالب حمدي مبروك اليوبي","نايف عقال شريم الزهراني","حبيب سعد حبيب السلمي",
    "عبدالحميد عبدالمعطي حميد اللقماني","معيض صالح محمد القرني",
    "عبدالواحد بن مبارك بن عبدالواحد الجبعه الخنفري القحطاني",
    "حامد محمد عبدالله الزهراني","رامي علي حسن ال مطر الغامدي","حسن حامد إبراهيم الساعدي",
    "فواز محمد عطيه الثقفي","رجيان رويحي عتيق الله السلمي","صالح احمد سعيد الغامدي",
    "بندر فيحان طلق السلمي","عبدالله عبدالرحيم محمد الطلحي","عبدالرحمن ابراهيم علي الفقيه",
    "سلطان حمد محمد المقاطي العتيبي","عبدالهادي بن سالم بن عويتق المعبدي الحربي",
    "فهد عبيد عبدالله النباتي","طلال سعد ساعد السلمي","هاني رده لافي الجحدلي",
    "عبد الله حامد خليوي اللقماني","ضيف الله حلسان صالح الزهراني",
    "حامد بن عبد الله بن علي المحمادي","صالح أحمد سميح المجنوني","محمد عوض عبدالله الجابري",
    "محمد مساعد فويران اللحياني","مسلم سعد مسعود الجهني","مشعل مساعد عيد الحربي",
    "بدر سرور مسعد العتيبي","وليد مسلم سليم السهلي","مصلح محمد مصلح المعبدي",
    "جازي عبدالرحمن عبدربه الثبيتي","بدر حمد محمد اللهيبي",
  ];

  // ── وصف مستويات التقدير ──
  const LEVEL_DESC = {
    1:"ضعيف جداً", 2:"ضعيف", 3:"متوسط", 4:"جيد", 5:"ممتاز"
  };
  const LEVEL_COLOR = {
    1:"#dc2626", 2:"#f97316", 3:"#eab308", 4:"#22c55e", 5:"#0d9488"
  };
  const LEVEL_BG = {
    1:"#fef2f2", 2:"#fff7ed", 3:"#fefce8", 4:"#f0fdf4", 5:"#f0fdfa"
  };

  // التقدير العام
  const GENERAL_RATINGS = [
    { min:90, max:100, label:"ممتاز" },
    { min:75, max:89,  label:"جيد جداً" },
    { min:60, max:74,  label:"جيد" },
    { min:50, max:59,  label:"مقبول" },
    { min:0,  max:49,  label:"ضعيف" },
  ];

  const [view, setView]         = useState("list");    // list | form | detail | summary
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [search, setSearch]     = useState("");
  const [records, setRecords]   = useState({});
  const [formValues, setFormValues] = useState({});
  const [detailTeacher, setDetailTeacher] = useState(null);
  const [saving, setSaving]     = useState(false);
  const [saveMsg, setSaveMsg]   = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all|done|pending

  // طباعة إحصائيات الجميع
  const handlePrintAll = (records, teachersList, criteria, levelDesc, levelColor, generalRatings) => {
    const getGeneralRating = s => { for(const r of generalRatings){if(s>=r.min&&s<=r.max)return r.label;} return "—"; };
    const getStatusColor   = s => s>=90?"#0d9488":s>=75?"#22c55e":s>=60?"#eab308":s>=50?"#f97316":"#dc2626";
    const evaluated = teachersList.filter(t => !!records[t]);
    const avg = evaluated.length ? Math.round(evaluated.reduce((s,t)=>s+(records[t].total||0),0)/evaluated.length*10)/10 : 0;
    const sorted = [...evaluated].sort((a,b)=>(records[b].total||0)-(records[a].total||0));

    const ratingGroups = {};
    ["ممتاز","جيد جداً","جيد","مقبول","ضعيف"].forEach(l=>{ratingGroups[l]=0;});
    evaluated.forEach(t=>{const r=getGeneralRating(records[t].total||0); ratingGroups[r]=(ratingGroups[r]||0)+1;});

    const printWindow = window.open("","_blank","width=1000,height=750");
    if(!printWindow) return;
    printWindow.document.write(`<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="UTF-8"/>
<title>إحصائيات تقييم أداء المعلمين</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Cairo',sans-serif;background:#fff;color:#1e293b;padding:20px;font-size:12px;}
  .header{text-align:center;margin-bottom:20px;border-bottom:3px solid #0d3b6e;padding-bottom:14px;}
  .header h1{font-size:20px;font-weight:900;color:#0d3b6e;margin-bottom:4px;}
  .header p{font-size:12px;color:#64748b;}
  .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px;}
  .stat-card{text-align:center;padding:14px;border-radius:12px;border:2px solid;}
  .stat-val{font-size:28px;font-weight:900;margin-bottom:4px;}
  .stat-label{font-size:11px;color:#64748b;}
  .rating-dist{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:20px;}
  .rating-card{text-align:center;padding:10px 6px;border-radius:10px;border:2px solid;}
  table{width:100%;border-collapse:collapse;margin-bottom:20px;}
  th{background:#0d3b6e;color:#fff;padding:8px 10px;text-align:right;font-weight:700;font-size:12px;}
  td{padding:7px 10px;border:1px solid #e2e8f0;font-size:12px;}
  tr:nth-child(even) td{background:#f8fafc;}
  .rank-1 td{background:#fef3c7!important;font-weight:900;}
  .rank-2 td{background:#f0fdf4!important;font-weight:800;}
  .rank-3 td{background:#eff6ff!important;font-weight:800;}
  .criteria-table{page-break-before:always;}
  @media print{body{padding:0;}@page{size:A4 landscape;margin:10mm;}
    .page-break{page-break-before:always;}}
</style>
</head>
<body>
<div class="header">
  <h1>📊 إحصائيات تقييم أداء المعلمين</h1>
  <p>${SP.name} | تاريخ الطباعة: ${new Date().toLocaleDateString("ar-SA")} | المقيَّمون: ${evaluated.length} من أصل ${teachersList.length}</p>
</div>

<div class="stats-grid">
  <div class="stat-card" style="border-color:#7c3aed;background:#faf5ff">
    <div class="stat-val" style="color:#7c3aed">${evaluated.length}</div>
    <div class="stat-label">إجمالي المقيَّمين</div>
  </div>
  <div class="stat-card" style="border-color:#0d9488;background:#f0fdfa">
    <div class="stat-val" style="color:#0d9488">${avg}</div>
    <div class="stat-label">متوسط الدرجات</div>
  </div>
  <div class="stat-card" style="border-color:#f59e0b;background:#fffbeb">
    <div class="stat-val" style="color:#f59e0b">${sorted.length?records[sorted[0]].total:"—"}</div>
    <div class="stat-label">أعلى درجة</div>
  </div>
  <div class="stat-card" style="border-color:#dc2626;background:#fef2f2">
    <div class="stat-val" style="color:#dc2626">${sorted.length?records[sorted[sorted.length-1]].total:"—"}</div>
    <div class="stat-label">أدنى درجة</div>
  </div>
</div>

<h3 style="font-weight:900;color:#0d3b6e;margin-bottom:10px">توزيع التقديرات</h3>
<div class="rating-dist">
  ${[
    {label:"ممتاز",min:90,color:"#0d9488",bg:"#f0fdfa"},
    {label:"جيد جداً",min:75,color:"#22c55e",bg:"#f0fdf4"},
    {label:"جيد",min:60,color:"#eab308",bg:"#fefce8"},
    {label:"مقبول",min:50,color:"#f97316",bg:"#fff7ed"},
    {label:"ضعيف",min:0,color:"#dc2626",bg:"#fef2f2"},
  ].map(r=>{
    const cnt=ratingGroups[r.label]||0;
    const pct=evaluated.length?Math.round(cnt/evaluated.length*100):0;
    return "<div class='rating-card' style='border-color:"+r.color+";background:"+r.bg+"'><div style='font-size:24px;font-weight:900;color:"+r.color+"'>"+cnt+"</div><div style='font-weight:700;color:"+r.color+"'>"+r.label+"</div><div style='font-size:10px;color:#64748b'>"+pct+"%</div></div>";
  }).join("")}
</div>

<h3 style="font-weight:900;color:#0d3b6e;margin-bottom:10px">ترتيب المعلمين حسب الدرجة</h3>
<table>
  <thead><tr>
    <th style="width:40px;text-align:center">الترتيب</th>
    <th>اسم المعلم</th>
    <th style="width:80px;text-align:center">الدرجة / 100</th>
    <th style="width:90px;text-align:center">التقدير</th>
    <th style="width:120px;text-align:center">المُقيِّم</th>
    <th style="width:110px;text-align:center">تاريخ التقييم</th>
    ${criteria.map(c=>"<th style='width:45px;text-align:center'>م"+c.num+"</th>").join("")}
  </tr></thead>
  <tbody>
    ${sorted.map((t,i)=>{
      const rec=records[t];
      const sc=rec.total||0;
      const rt=getGeneralRating(sc);
      const cl=getStatusColor(sc);
      return "<tr class='"+(i===0?"rank-1":i===1?"rank-2":i===2?"rank-3":"")+"'><td style='text-align:center;font-weight:900'>"+(i+1)+"</td><td style='font-weight:700'>"+t+"</td><td style='text-align:center;font-size:16px;font-weight:900;color:"+cl+"'>"+sc+"</td><td style='text-align:center;font-weight:700;color:"+cl+"'>"+rt+"</td><td style='text-align:center;font-size:11px'>"+( rec.evaluatorName||"—")+"</td><td style='text-align:center;font-size:11px'>"+(rec.evaluatorDate||"—")+"</td>"+criteria.map(c=>{const lv=parseInt(rec["level_"+c.num])||0;const colors={"1":"#dc2626","2":"#f97316","3":"#eab308","4":"#22c55e","5":"#0d9488"};return "<td style='text-align:center;font-weight:900;color:"+(lv?colors[lv]:"#ccc")+"'>"+(lv||"—")+"</td>";}).join("")+"</tr>";
    }).join("")}
    <tr style="background:#0d3b6e;color:#fff;font-weight:900">
      <td colspan="2" style="text-align:right">المتوسط العام</td>
      <td style="text-align:center;font-size:16px;font-weight:900">${avg}</td>
      <td style="text-align:center">${getGeneralRating(avg)}</td>
      <td colspan="${criteria.length+2}"></td>
    </tr>
  </tbody>
</table>

<div class="page-break" style="margin-top:20px">
<h3 style="font-weight:900;color:#0d3b6e;margin-bottom:10px">متوسط كل معيار عبر جميع المعلمين</h3>
<table>
  <thead><tr>
    <th style="width:30px;text-align:center">م</th>
    <th>عنصر التقييم</th>
    <th style="width:70px;text-align:center">الوزن</th>
    <th style="width:90px;text-align:center">متوسط التقدير (1-5)</th>
    <th style="width:90px;text-align:center">متوسط الدرجة</th>
    <th style="width:200px">توزيع التقديرات</th>
  </tr></thead>
  <tbody>
    ${criteria.map(c=>{
      const lvls=evaluated.map(t=>parseInt(records[t]["level_"+c.num])||0).filter(x=>x>0);
      const avgLv=lvls.length?Math.round(lvls.reduce((s,x)=>s+x,0)/lvls.length*10)/10:0;
      const avgPts=avgLv?(avgLv*c.weight*20).toFixed(1):0;
      const dist=[1,2,3,4,5].map(n=>({n,cnt:evaluated.filter(t=>parseInt(records[t]["level_"+c.num])===n).length}));
      const colors={1:"#dc2626",2:"#f97316",3:"#eab308",4:"#22c55e",5:"#0d9488"};
      return "<tr><td style='text-align:center;font-weight:900'>"+c.num+"</td><td style='font-weight:700'>"+c.element+"</td><td style='text-align:center'>"+Math.round(c.weight*100)+"%</td><td style='text-align:center;font-size:16px;font-weight:900;color:"+colors[Math.round(avgLv)]+"'>"+avgLv+"</td><td style='text-align:center;font-weight:900;color:"+colors[Math.round(avgLv)]+"'>"+avgPts+"</td><td>"+dist.map(d=>"<span style='display:inline-block;margin:1px 2px;padding:1px 6px;border-radius:10px;font-size:10px;font-weight:700;background:"+colors[d.n]+"22;color:"+colors[d.n]+"'>"+d.n+": "+d.cnt+"</span>").join("")+"</td></tr>";
    }).join("")}
  </tbody>
</table>
</div>
<script>window.onload=()=>{window.print();}<\/script>
</body></html>`);
    printWindow.document.close();
  };

  // تحميل البيانات
  useEffect(() => {
    DB.get("school-teacher-perf-eval", {}).then(d => {
      if (d && typeof d === "object") setRecords(d);
    });
  }, []);

  const saveRecords = async (newRecs) => {
    setRecords(newRecs);
    await DB.set("school-teacher-perf-eval", newRecs);
  };

  // حساب المجموع
  const calcTotal = (vals) => {
    let total = 0;
    CRITERIA.forEach(c => {
      const lv = parseInt(vals[`level_${c.num}`]) || 0;
      total += lv * c.weight * 20; // 1-5 × weight × 20 = نسبة من 100
    });
    return Math.round(total * 10) / 10;
  };

  const getGeneralRating = (score) => {
    for (const r of GENERAL_RATINGS) {
      if (score >= r.min && score <= r.max) return r.label;
    }
    return "—";
  };

  const getStatusColor = (score) => {
    if (score >= 90) return "#0d9488";
    if (score >= 75) return "#22c55e";
    if (score >= 60) return "#eab308";
    if (score >= 50) return "#f97316";
    return "#dc2626";
  };

  // ── فلترة المعلمين ──
  const filtered = TEACHERS_LIST.filter(t => {
    const matchSearch = t.includes(search.trim());
    if (!matchSearch) return false;
    if (filterStatus === "done")    return !!records[t];
    if (filterStatus === "pending") return !records[t];
    return true;
  });

  const doneCount    = TEACHERS_LIST.filter(t => !!records[t]).length;
  const pendingCount = TEACHERS_LIST.length - doneCount;

  // ── فتح نموذج التقييم ──
  const openForm = (teacher) => {
    const existing = records[teacher] || {};
    const vals = {};
    CRITERIA.forEach(c => {
      vals[`level_${c.num}`] = existing[`level_${c.num}`] || "";
      vals[`desc_${c.num}`]  = existing[`desc_${c.num}`]  || "";
    });
    vals.evaluatorName  = existing.evaluatorName  || "";
    vals.evaluatorDate  = existing.evaluatorDate  || "";
    vals.jobId          = existing.jobId          || "";
    vals.specialization = existing.specialization || "";
    vals.schoolLevel    = existing.schoolLevel    || "";
    vals.subject        = existing.subject        || "";
    vals.classes        = existing.classes        || "";
    vals.notes          = existing.notes          || "";
    setFormValues(vals);
    setSelectedTeacher(teacher);
    setView("form");
  };

  // ── حفظ نموذج التقييم ──
  const handleSave = async () => {
    // التحقق من اكتمال جميع المستويات
    const missing = CRITERIA.filter(c => !formValues[`level_${c.num}`]);
    if (missing.length > 0) {
      setSaveMsg("⚠️ يرجى تحديد مستوى التقدير لجميع المعايير الـ11");
      setTimeout(() => setSaveMsg(""), 4000);
      return;
    }
    setSaving(true);
    const total = calcTotal(formValues);
    const newRec = { ...formValues, total, savedAt: new Date().toLocaleString("ar-SA") };
    const newRecs = { ...records, [selectedTeacher]: newRec };
    await saveRecords(newRecs);
    setSaving(false);
    setSaveMsg("✅ تم الحفظ بنجاح!");
    setTimeout(() => { setSaveMsg(""); setView("list"); }, 1500);
  };

  // ── عرض تفاصيل معلم ──
  const openDetail = (teacher) => {
    setDetailTeacher(teacher);
    setView("detail");
  };

  // ─────────────────────────────────────────
  // العرض: قائمة المعلمين
  // ─────────────────────────────────────────
  if (view === "list") return (
    <div dir="rtl" style={{fontFamily:"'Cairo',sans-serif",padding:16,maxWidth:900,margin:"0 auto"}}>
      {/* الرأس */}
      <div style={{background:"linear-gradient(135deg,#0d3b6e,#0d9488)",borderRadius:20,padding:"20px 24px",marginBottom:20,color:"#fff"}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
          <div style={{fontSize:36}}>📊</div>
          <div>
            <h2 style={{margin:0,fontWeight:900,fontSize:20}}>استمارة تقييم أداء المعلم</h2>
            <p style={{margin:0,opacity:.8,fontSize:13}}>33 معلماً — 11 معياراً — تقييم متكامل</p>
          </div>
        </div>
        {/* إحصائيات سريعة */}
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          {[
            { label:"الإجمالي", val:TEACHERS_LIST.length, icon:"👥", color:"#fff" },
            { label:"مكتمل",    val:doneCount,             icon:"✅", color:"#86efac" },
            { label:"لم يُقيَّم",val:pendingCount,         icon:"⏳", color:"#fcd34d" },
          ].map(s => (
            <div key={s.label} style={{background:"rgba(255,255,255,.15)",borderRadius:12,padding:"8px 16px",flex:1,minWidth:80,textAlign:"center"}}>
              <div style={{fontSize:20,marginBottom:2}}>{s.icon}</div>
              <div style={{fontWeight:900,fontSize:22,color:s.color}}>{s.val}</div>
              <div style={{fontSize:11,opacity:.9}}>{s.label}</div>
            </div>
          ))}
          <div style={{background:"rgba(255,255,255,.15)",borderRadius:12,padding:"8px 16px",flex:1,minWidth:80,textAlign:"center"}}>
            <div style={{fontSize:20,marginBottom:2}}>📈</div>
            <div style={{fontWeight:900,fontSize:22,color:"#93c5fd"}}>{doneCount ? Math.round(doneCount/TEACHERS_LIST.length*100) : 0}%</div>
            <div style={{fontSize:11,opacity:.9}}>نسبة الإنجاز</div>
          </div>
        </div>
      </div>

      {/* شريط الفلتر والبحث */}
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        <input
          value={search} onChange={e=>setSearch(e.target.value)}
          placeholder="🔍 ابحث عن معلم..."
          style={{flex:1,minWidth:180,padding:"10px 14px",borderRadius:12,border:"1.5px solid #e2e8f0",fontSize:14,fontFamily:"'Cairo',sans-serif"}}
        />
        {[["all","الكل","#64748b"],["done","مكتمل","#0d9488"],["pending","لم يُقيَّم","#f59e0b"]].map(([v,l,c]) => (
          <button key={v} onClick={()=>setFilterStatus(v)}
            style={{padding:"10px 16px",borderRadius:12,border:`2px solid ${filterStatus===v?c:"#e2e8f0"}`,
              background:filterStatus===v?c:"#fff",color:filterStatus===v?"#fff":c,
              fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
            {l}
          </button>
        ))}
        {doneCount > 0 && (
          <button onClick={()=>setView("summary")}
            style={{padding:"10px 16px",borderRadius:12,background:"linear-gradient(135deg,#7c3aed,#6d28d9)",color:"#fff",fontWeight:700,fontSize:13,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
            📊 ملخص النتائج
          </button>
        )}
        {doneCount > 0 && (
          <button onClick={()=>handlePrintAll(records, TEACHERS_LIST, CRITERIA, LEVEL_DESC, LEVEL_COLOR, GENERAL_RATINGS)}
            style={{padding:"10px 16px",borderRadius:12,background:"linear-gradient(135deg,#0d3b6e,#1e40af)",color:"#fff",fontWeight:700,fontSize:13,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
            🖨️ طباعة الجميع
          </button>
        )}
      </div>

      {/* قائمة المعلمين */}
      <div style={{display:"grid",gap:10}}>
        {filtered.map((teacher, idx) => {
          const rec = records[teacher];
          const isDone = !!rec;
          const score = isDone ? rec.total : null;
          const rating = isDone ? getGeneralRating(score) : null;
          const sColor = isDone ? getStatusColor(score) : "#94a3b8";
          return (
            <div key={teacher}
              style={{background:"#fff",borderRadius:14,padding:"14px 16px",border:"1.5px solid #e2e8f0",
                display:"flex",alignItems:"center",gap:12,boxShadow:"0 2px 8px rgba(0,0,0,.04)",
                transition:"box-shadow .2s",cursor:"default"}}>
              {/* رقم */}
              <div style={{width:32,height:32,borderRadius:"50%",background:isDone?"#0d9488":"#f1f5f9",
                color:isDone?"#fff":"#94a3b8",display:"flex",alignItems:"center",justifyContent:"center",
                fontWeight:900,fontSize:13,flexShrink:0}}>
                {idx+1}
              </div>
              {/* الاسم */}
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:800,fontSize:14,color:"#1e293b",lineHeight:1.45,overflowWrap:"anywhere"}}>
                  {teacher}
                </div>
                {isDone && (
                  <div style={{fontSize:11,color:"#64748b",marginTop:2}}>
                    حُفظ: {rec.savedAt} | المقيِّم: {rec.evaluatorName||"—"}
                  </div>
                )}
              </div>
              {/* النتيجة */}
              {isDone && (
                <div style={{textAlign:"center",minWidth:70}}>
                  <div style={{fontWeight:900,fontSize:20,color:sColor}}>{score}</div>
                  <div style={{fontSize:10,color:sColor,fontWeight:700}}>{rating}</div>
                </div>
              )}
              {/* حالة */}
              <div style={{background:isDone?"#f0fdfa":"#fef9ef",border:`1.5px solid ${isDone?"#99f6e4":"#fde68a"}`,
                borderRadius:8,padding:"4px 10px",fontSize:11,fontWeight:700,
                color:isDone?"#0d9488":"#d97706",flexShrink:0}}>
                {isDone?"✅ مكتمل":"⏳ لم يُقيَّم"}
              </div>
              {/* أزرار */}
              <div style={{display:"flex",gap:6,flexShrink:0}}>
                {isDone && (
                  <button onClick={()=>openDetail(teacher)}
                    style={{padding:"7px 12px",borderRadius:9,background:"#eff6ff",color:"#3b82f6",
                      fontWeight:700,fontSize:12,border:"1.5px solid #bfdbfe",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
                    عرض
                  </button>
                )}
                {isDone && (
                  <button onClick={()=>buildAndPrintEvalForm(teacher, records[teacher], CRITERIA, getGeneralRating, getStatusColor)}
                    style={{padding:"7px 12px",borderRadius:9,background:"#f0fdf4",color:"#0d9488",
                      fontWeight:700,fontSize:12,border:"1.5px solid #86efac",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
                    🖨️
                  </button>
                )}
                <button onClick={()=>openForm(teacher)}
                  style={{padding:"7px 12px",borderRadius:9,
                    background:isDone?"#fef9ef":"linear-gradient(135deg,#0d9488,#0f766e)",
                    color:isDone?"#d97706":"#fff",
                    fontWeight:700,fontSize:12,border:isDone?"1.5px solid #fde68a":"none",
                    cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
                  {isDone?"تعديل":"تقييم"}
                </button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{textAlign:"center",padding:40,color:"#94a3b8",fontSize:15}}>
            لا توجد نتائج مطابقة
          </div>
        )}
      </div>
    </div>
  );

  // ─────────────────────────────────────────
  // العرض: نموذج التقييم
  // ─────────────────────────────────────────
  if (view === "form") {
    const total = calcTotal(formValues);
    const generalRating = getGeneralRating(total);
    const completedCriteria = CRITERIA.filter(c => formValues[`level_${c.num}`]).length;

    return (
      <div dir="rtl" style={{fontFamily:"'Cairo',sans-serif",maxWidth:860,margin:"0 auto",padding:16}}>
        {/* رأس النموذج */}
        <div style={{background:"linear-gradient(135deg,#0d3b6e,#0d9488)",borderRadius:20,padding:"20px 24px",marginBottom:20,color:"#fff"}}>
          <button onClick={()=>setView("list")}
            style={{background:"rgba(255,255,255,.2)",border:"none",color:"#fff",borderRadius:10,
              padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif",marginBottom:12}}>
            ← رجوع للقائمة
          </button>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{fontSize:32}}>📝</div>
            <div>
              <h2 style={{margin:0,fontWeight:900,fontSize:18}}>استمارة تقييم أداء المعلم</h2>
              <p style={{margin:0,opacity:.85,fontSize:14,marginTop:2}}>{selectedTeacher}</p>
            </div>
          </div>
          {/* شريط التقدم */}
          <div style={{marginTop:14}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:6,opacity:.9}}>
              <span>اكتمال التقييم: {completedCriteria}/{CRITERIA.length} معيار</span>
              <span>{Math.round(completedCriteria/CRITERIA.length*100)}%</span>
            </div>
            <div style={{background:"rgba(255,255,255,.2)",borderRadius:99,height:8,overflow:"hidden"}}>
              <div style={{height:"100%",background:"#86efac",borderRadius:99,
                width:`${Math.round(completedCriteria/CRITERIA.length*100)}%`,transition:"width .3s"}} />
            </div>
          </div>
        </div>

        {/* بيانات المعلم */}
        <div style={{background:"#fff",borderRadius:16,padding:20,marginBottom:16,border:"1.5px solid #e2e8f0"}}>
          <h3 style={{margin:"0 0 14px",fontWeight:800,color:"#0d3b6e",fontSize:15}}>📋 بيانات المعلم</h3>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[
              ["jobId","الرقم الوظيفي","مثال: 1234567890"],
              ["specialization","التخصص","مثال: رياضيات"],
              ["schoolLevel","المرحلة الدراسية","مثال: متوسط"],
              ["subject","المادة","مثال: رياضيات"],
              ["classes","الصفوف التي يدرّسها","مثال: 2أ، 2ب"],
              ["evaluatorName","اسم المُقيِّم","الاسم الكامل"],
              ["evaluatorDate","تاريخ التقييم","مثال: 1447/10/10 هـ"],
            ].map(([field,label,ph]) => (
              <div key={field}>
                <label style={{fontSize:12,fontWeight:700,color:"#64748b",display:"block",marginBottom:4}}>{label}</label>
                <input value={formValues[field]||""} onChange={e=>setFormValues(p=>({...p,[field]:e.target.value}))}
                  placeholder={ph}
                  style={{width:"100%",padding:"9px 12px",borderRadius:10,border:"1.5px solid #e2e8f0",
                    fontSize:13,fontFamily:"'Cairo',sans-serif",boxSizing:"border-box"}}/>
              </div>
            ))}
          </div>
        </div>

        {/* جدول المعايير */}
        <div style={{background:"#fff",borderRadius:16,padding:20,marginBottom:16,border:"1.5px solid #e2e8f0"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <h3 style={{margin:0,fontWeight:800,color:"#0d3b6e",fontSize:15}}>📊 معايير التقييم</h3>
            <div style={{background:total>=90?"#f0fdfa":total>=75?"#f0fdf4":total>=60?"#fefce8":total>=50?"#fff7ed":"#fef2f2",
              border:`2px solid ${getStatusColor(total)}`,borderRadius:12,padding:"6px 14px",textAlign:"center"}}>
              <div style={{fontWeight:900,fontSize:22,color:getStatusColor(total)}}>{total}</div>
              <div style={{fontSize:11,color:getStatusColor(total),fontWeight:700}}>{generalRating}</div>
            </div>
          </div>

          <div style={{display:"grid",gap:12}}>
            {CRITERIA.map(c => {
              const lv = parseInt(formValues[`level_${c.num}`]) || 0;
              const lColor = lv ? LEVEL_COLOR[lv] : "#94a3b8";
              const lBg    = lv ? LEVEL_BG[lv]    : "#f8fafc";
              return (
                <div key={c.num} style={{border:`1.5px solid ${lv?"#e2e8f0":"#fde68a"}`,borderRadius:14,
                  padding:14,background:lv?"#fff":"#fffbeb"}}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:10}}>
                    {/* رقم */}
                    <div style={{width:28,height:28,borderRadius:"50%",background:lv?lColor:"#f1f5f9",
                      color:lv?"#fff":"#94a3b8",display:"flex",alignItems:"center",justifyContent:"center",
                      fontWeight:900,fontSize:13,flexShrink:0,marginTop:2}}>
                      {c.num}
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:800,fontSize:14,color:"#1e293b"}}>{c.element}</div>
                      <div style={{fontSize:11,color:"#64748b",marginTop:2}}>{c.reqs}</div>
                    </div>
                    <div style={{background:"#f0fdfa",borderRadius:8,padding:"3px 10px",fontSize:11,fontWeight:700,color:"#0d9488",flexShrink:0}}>
                      الوزن: {Math.round(c.weight*100)}%
                    </div>
                  </div>

                  {/* أزرار التقدير 1-5 */}
                  <div style={{display:"flex",gap:6,marginBottom:lv?10:0}}>
                    {[1,2,3,4,5].map(n => (
                      <button key={n}
                        onClick={()=>setFormValues(p=>({...p,[`level_${c.num}`]:String(n)}))}
                        style={{flex:1,padding:"8px 4px",borderRadius:10,
                          border:`2px solid ${lv===n?LEVEL_COLOR[n]:"#e2e8f0"}`,
                          background:lv===n?LEVEL_COLOR[n]:"#f8fafc",
                          color:lv===n?"#fff":LEVEL_COLOR[n],
                          fontWeight:lv===n?900:700,fontSize:13,cursor:"pointer",
                          fontFamily:"'Cairo',sans-serif",transition:"all .15s",textAlign:"center"}}>
                        <div style={{fontSize:12}}>{n}</div>
                        <div style={{fontSize:9,marginTop:1,opacity:lv===n?1:.7}}>{LEVEL_DESC[n]}</div>
                      </button>
                    ))}
                  </div>

                  {/* عرض النتيجة الجزئية */}
                  {lv > 0 && (
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                      <div style={{background:lBg,border:`1.5px solid ${lColor}`,borderRadius:8,
                        padding:"4px 12px",fontSize:12,fontWeight:700,color:lColor}}>
                        المستوى {lv} — {LEVEL_DESC[lv]}
                      </div>
                      <div style={{fontSize:12,color:"#64748b"}}>
                        النقاط: <b style={{color:lColor}}>{(lv*c.weight*20).toFixed(1)}</b>/
                        {(5*c.weight*20).toFixed(1)}
                      </div>
                    </div>
                  )}

                  {/* تعليق وتغذية راجعة من المدير */}
                  <EvalFeedbackField
                    criterionNum={c.num}
                    formValues={formValues}
                    setFormValues={setFormValues}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* ملاحظات */}
        <div style={{background:"#fff",borderRadius:16,padding:20,marginBottom:16,border:"1.5px solid #e2e8f0"}}>
          <label style={{fontSize:13,fontWeight:700,color:"#64748b",display:"block",marginBottom:6}}>💬 الملاحظات والتوصيات</label>
          <textarea value={formValues.notes||""} onChange={e=>setFormValues(p=>({...p,notes:e.target.value}))}
            placeholder="أكتب ملاحظاتك وتوصياتك هنا..."
            style={{width:"100%",padding:"10px 14px",borderRadius:12,border:"1.5px solid #e2e8f0",
              fontSize:13,fontFamily:"'Cairo',sans-serif",minHeight:90,boxSizing:"border-box",resize:"vertical"}}/>
        </div>

        {/* زر الحفظ */}
        <div style={{display:"flex",gap:10,justifyContent:"flex-end",alignItems:"center"}}>
          {saveMsg && <div style={{fontWeight:700,fontSize:14,color:saveMsg.startsWith("✅")?"#0d9488":"#f59e0b"}}>{saveMsg}</div>}
          <button onClick={()=>setView("list")}
            style={{padding:"12px 20px",borderRadius:12,background:"#f1f5f9",color:"#64748b",
              fontWeight:700,fontSize:14,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
            إلغاء
          </button>
          <button onClick={handleSave} disabled={saving}
            style={{padding:"12px 24px",borderRadius:12,
              background:saving?"#94a3b8":"linear-gradient(135deg,#0d9488,#0f766e)",
              color:"#fff",fontWeight:900,fontSize:14,border:"none",cursor:saving?"not-allowed":"pointer",
              fontFamily:"'Cairo',sans-serif",boxShadow:"0 4px 14px rgba(13,148,136,.4)"}}>
            {saving?"⏳ جاري الحفظ...":"💾 حفظ التقييم"}
          </button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────
  // العرض: تفاصيل معلم
  // ─────────────────────────────────────────
  if (view === "detail" && detailTeacher) {
    const rec = records[detailTeacher];
    if (!rec) return null;
    const score = rec.total;
    const rating = getGeneralRating(score);
    const sColor = getStatusColor(score);

    return (
      <div dir="rtl" style={{fontFamily:"'Cairo',sans-serif",maxWidth:860,margin:"0 auto",padding:16}}>
        <div style={{background:"linear-gradient(135deg,#0d3b6e,#0d9488)",borderRadius:20,padding:"20px 24px",marginBottom:20,color:"#fff"}}>
          <button onClick={()=>setView("list")}
            style={{background:"rgba(255,255,255,.2)",border:"none",color:"#fff",borderRadius:10,
              padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif",marginBottom:12}}>
            ← رجوع
          </button>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{fontSize:32}}>📊</div>
            <div style={{flex:1}}>
              <h2 style={{margin:0,fontWeight:900,fontSize:18}}>نتيجة تقييم الأداء</h2>
              <p style={{margin:0,opacity:.85,fontSize:14,marginTop:2}}>{detailTeacher}</p>
            </div>
            <div style={{textAlign:"center",background:"rgba(255,255,255,.15)",borderRadius:16,padding:"10px 20px"}}>
              <div style={{fontWeight:900,fontSize:32,color:"#fff"}}>{score}</div>
              <div style={{fontSize:14,opacity:.9}}>{rating}</div>
            </div>
          </div>
        </div>

        {/* بيانات */}
        <div style={{background:"#fff",borderRadius:16,padding:20,marginBottom:16,border:"1.5px solid #e2e8f0"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[
              ["الرقم الوظيفي",rec.jobId],["التخصص",rec.specialization],
              ["المرحلة",rec.schoolLevel],["المادة",rec.subject],
              ["الصفوف",rec.classes],["المُقيِّم",rec.evaluatorName],
              ["تاريخ التقييم",rec.evaluatorDate],
            ].filter(([,v])=>v).map(([l,v])=>(
              <div key={l} style={{padding:"8px 12px",background:"#f8fafc",borderRadius:10}}>
                <div style={{fontSize:11,color:"#64748b",fontWeight:700}}>{l}</div>
                <div style={{fontSize:13,fontWeight:800,color:"#1e293b",marginTop:2}}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* المعايير */}
        <div style={{background:"#fff",borderRadius:16,padding:20,marginBottom:16,border:"1.5px solid #e2e8f0"}}>
          <h3 style={{margin:"0 0 14px",fontWeight:800,color:"#0d3b6e",fontSize:15}}>📊 نتائج المعايير</h3>
          <div style={{display:"grid",gap:8}}>
            {CRITERIA.map(c => {
              const lv = parseInt(rec[`level_${c.num}`]) || 0;
              const pts = (lv * c.weight * 20).toFixed(1);
              const maxPts = (5 * c.weight * 20).toFixed(1);
              const pct = lv ? Math.round(lv/5*100) : 0;
              const lColor = lv ? LEVEL_COLOR[lv] : "#94a3b8";
              return (
                <div key={c.num} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",
                  background:"#f8fafc",borderRadius:12}}>
                  <div style={{width:28,height:28,borderRadius:"50%",background:lColor,color:"#fff",
                    display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12,flexShrink:0}}>
                    {c.num}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:700,fontSize:13,color:"#1e293b"}}>{c.element}</div>
                    <div style={{background:"#e2e8f0",borderRadius:99,height:6,marginTop:4,overflow:"hidden"}}>
                      <div style={{height:"100%",background:lColor,width:`${pct}%`,borderRadius:99,transition:"width .4s"}}/>
                    </div>
                  </div>
                  <div style={{textAlign:"left",flexShrink:0,minWidth:80}}>
                    <div style={{fontWeight:900,fontSize:14,color:lColor}}>{LEVEL_DESC[lv]||"—"}</div>
                    <div style={{fontSize:11,color:"#64748b"}}>{pts}/{maxPts}</div>
                  </div>
                  {/* التغذية الراجعة في صفحة التفاصيل */}
                  {(records[detailTeacher]?.[`feedback_text_${c.num}`] || (records[detailTeacher]?.[`feedback_imgs_${c.num}`]||[]).length > 0) && (
                    <EvalFeedbackDisplay
                      text={records[detailTeacher]?.[`feedback_text_${c.num}`]}
                      imgs={records[detailTeacher]?.[`feedback_imgs_${c.num}`]||[]}
                      criterionName={c.element}
                    />
                  )}
                </div>
              );
            })}
          </div>
          {/* المجموع */}
          <div style={{marginTop:14,padding:"14px 18px",background:LEVEL_BG[Math.round(score/20)]||"#f0fdfa",
            border:`2px solid ${sColor}`,borderRadius:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div style={{fontWeight:800,fontSize:15,color:"#1e293b"}}>المجموع الكلي</div>
            <div style={{fontWeight:900,fontSize:24,color:sColor}}>{score} / 100</div>
            <div style={{background:sColor,color:"#fff",borderRadius:10,padding:"6px 14px",fontWeight:900,fontSize:14}}>
              {rating}
            </div>
          </div>
        </div>

        {/* الملاحظات */}
        {rec.notes && (
          <div style={{background:"#fff",borderRadius:16,padding:20,marginBottom:16,border:"1.5px solid #e2e8f0"}}>
            <h3 style={{margin:"0 0 8px",fontWeight:800,color:"#0d3b6e",fontSize:14}}>💬 الملاحظات والتوصيات</h3>
            <p style={{margin:0,fontSize:13,color:"#374151",lineHeight:1.7}}>{rec.notes}</p>
          </div>
        )}

        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>buildAndPrintEvalForm(detailTeacher, records[detailTeacher], CRITERIA, getGeneralRating, getStatusColor)}
            style={{padding:"12px 20px",borderRadius:12,background:"#eff6ff",color:"#3b82f6",
              fontWeight:900,fontSize:14,border:"1.5px solid #bfdbfe",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
            🖨️ طباعة الاستمارة
          </button>
          <button onClick={()=>openForm(detailTeacher)}
            style={{padding:"12px 20px",borderRadius:12,background:"linear-gradient(135deg,#0d9488,#0f766e)",
              color:"#fff",fontWeight:900,fontSize:14,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
            ✏️ تعديل التقييم
          </button>
          <button onClick={()=>setView("list")}
            style={{padding:"12px 20px",borderRadius:12,background:"#f1f5f9",color:"#64748b",
              fontWeight:700,fontSize:14,border:"none",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
            رجوع
          </button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────
  // العرض: ملخص النتائج
  // ─────────────────────────────────────────
  if (view === "summary") {
    const evaluated = TEACHERS_LIST.filter(t => !!records[t]);
    const sortedByScore = [...evaluated].sort((a,b) => (records[b].total||0) - (records[a].total||0));
    const avg = evaluated.length ? Math.round(evaluated.reduce((s,t)=>s+(records[t].total||0),0)/evaluated.length*10)/10 : 0;

    const ratingGroups = {};
    GENERAL_RATINGS.forEach(r => { ratingGroups[r.label] = 0; });
    evaluated.forEach(t => {
      const r = getGeneralRating(records[t].total||0);
      ratingGroups[r] = (ratingGroups[r]||0) + 1;
    });

    return (
      <div dir="rtl" style={{fontFamily:"'Cairo',sans-serif",maxWidth:900,margin:"0 auto",padding:16}}>
        <div style={{background:"linear-gradient(135deg,#7c3aed,#6d28d9)",borderRadius:20,padding:"20px 24px",marginBottom:20,color:"#fff"}}>
          <button onClick={()=>setView("list")}
            style={{background:"rgba(255,255,255,.2)",border:"none",color:"#fff",borderRadius:10,
              padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif",marginBottom:12}}>
            ← رجوع
          </button>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{fontSize:36}}>📊</div>
            <div>
              <h2 style={{margin:0,fontWeight:900,fontSize:20}}>ملخص نتائج التقييم</h2>
              <p style={{margin:0,opacity:.8,fontSize:13}}>{evaluated.length} معلم مُقيَّم من أصل {TEACHERS_LIST.length}</p>
            </div>
          </div>
        </div>

        {/* إحصائيات عامة */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12,marginBottom:16}}>
          {[
            {label:"متوسط الدرجات",val:avg,icon:"📈",color:"#7c3aed"},
            {label:"أعلى درجة",val:sortedByScore.length?records[sortedByScore[0]].total:"—",icon:"🥇",color:"#f59e0b"},
            {label:"أدنى درجة",val:sortedByScore.length?records[sortedByScore[sortedByScore.length-1]].total:"—",icon:"📉",color:"#dc2626"},
            {label:"مكتمل التقييم",val:evaluated.length,icon:"✅",color:"#0d9488"},
          ].map(s=>(
            <div key={s.label} style={{background:"#fff",borderRadius:14,padding:"16px",border:"1.5px solid #e2e8f0",textAlign:"center"}}>
              <div style={{fontSize:24,marginBottom:6}}>{s.icon}</div>
              <div style={{fontWeight:900,fontSize:24,color:s.color}}>{s.val}</div>
              <div style={{fontSize:12,color:"#64748b",marginTop:4}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* توزيع التقديرات */}
        <div style={{background:"#fff",borderRadius:16,padding:20,marginBottom:16,border:"1.5px solid #e2e8f0"}}>
          <h3 style={{margin:"0 0 14px",fontWeight:800,color:"#0d3b6e",fontSize:15}}>توزيع التقديرات</h3>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            {GENERAL_RATINGS.map(r => {
              const cnt = ratingGroups[r.label]||0;
              const pct = evaluated.length ? Math.round(cnt/evaluated.length*100) : 0;
              const colors = {ممتاز:"#0d9488","جيد جداً":"#22c55e",جيد:"#eab308",مقبول:"#f97316",ضعيف:"#dc2626"};
              const c = colors[r.label]||"#64748b";
              return (
                <div key={r.label} style={{flex:1,minWidth:90,textAlign:"center",padding:"12px 8px",
                  background:`${c}11`,border:`2px solid ${c}`,borderRadius:12}}>
                  <div style={{fontWeight:900,fontSize:22,color:c}}>{cnt}</div>
                  <div style={{fontWeight:700,fontSize:12,color:c}}>{r.label}</div>
                  <div style={{fontSize:11,color:"#64748b"}}>{pct}%</div>
                  <div style={{fontSize:10,color:"#94a3b8"}}>{r.min}-{r.max}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ترتيب المعلمين */}
        <div style={{background:"#fff",borderRadius:16,padding:20,border:"1.5px solid #e2e8f0"}}>
          <h3 style={{margin:"0 0 14px",fontWeight:800,color:"#0d3b6e",fontSize:15}}>ترتيب المعلمين حسب الدرجة</h3>
          <div style={{display:"grid",gap:8}}>
            {sortedByScore.map((teacher, idx) => {
              const rec = records[teacher];
              const score = rec.total;
              const sColor = getStatusColor(score);
              const rating = getGeneralRating(score);
              return (
                <div key={teacher} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",
                  background:"#f8fafc",borderRadius:12}}>
                  <div style={{width:30,height:30,borderRadius:"50%",
                    background:idx<3?"#f59e0b":"#e2e8f0",
                    color:idx<3?"#fff":"#64748b",
                    display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13,flexShrink:0}}>
                    {idx+1}
                  </div>
                  <div style={{flex:1,fontWeight:700,fontSize:13,color:"#1e293b"}}>{teacher}</div>
                  <div style={{background:LEVEL_BG[Math.round(score/20)]||"#f0fdfa",
                    border:`1.5px solid ${sColor}`,borderRadius:8,padding:"4px 12px",
                    fontWeight:900,fontSize:14,color:sColor}}>
                    {score}
                  </div>
                  <div style={{fontSize:12,color:sColor,fontWeight:700,minWidth:60,textAlign:"center"}}>
                    {rating}
                  </div>
                  <button onClick={()=>{setDetailTeacher(teacher);setView("detail");}}
                    style={{padding:"6px 12px",borderRadius:8,background:"#eff6ff",color:"#3b82f6",
                      fontWeight:700,fontSize:11,border:"1.5px solid #bfdbfe",cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>
                    تفاصيل
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return null;
}


function TeacherPeriodNotesView({ me }) {
  const [T, setT] = useState(null); const [ti, setTi] = useState(-1); const [per, setPer] = useState("month"); const [raw, setRaw] = useState(null); const [rk, setRk] = useState(0); const [stamp, setStamp] = useState(0); const [old, setOld] = useState(false);
  useEffect(() => { (async () => { const a = ttFresh(await maGet(TT_NODE)); setT(a); setTi(sttFindMe(a, me.name)); })(); }, []);
  const [f, t] = per === "today" ? [maKey(new Date()), maKey(new Date())] : spxRange(per);
  useEffect(() => { if (!T || ti < 0) return; let on = true; pnxLoad(f, t, { noRos: true, ackKey: ttTKey(T, ti) }).then(r => { if (on) { setRaw(r); setStamp(Date.now()); } }); return () => { on = false; }; }, [T, ti, f, t, rk]);
  const live = usePnxLive(() => setRk(x => x + 1), ti >= 0);
  if (old) return <div className="grid gap-2"><button className="ma-btn" onClick={() => setOld(false)}>↩️ العودة للعرض الجديد</button><TeacherTtNotes me={me} /></div>;
  if (!T) return <div className="ma-card p-8 text-center font-bold text-gray-400">⏳</div>;
  if (ti < 0) return <div className="ma-card p-4 grid gap-2"><b style={{ color: "#b45309" }}>🔎 لم أجد اسمك في الجدول تلقائياً — اختر اسمك:</b><select className="ma-inp" value="" onChange={e => setTi(+e.target.value)}><option value="">— اختر —</option>{T.T.map((n, i) => ({ i, n: ttClean(n) })).sort((a, b) => a.n.localeCompare(b.n, "ar")).map(x => <option key={x.i} value={x.i}>{x.n}</option>)}</select></div>;
  const X = raw ? pnxCompute(raw) : null; const s = X && X.tch.find(x => x.ti === ti);
  const ackAll = async () => { if (!s) return; const L = s.ev.filter(e => e.k !== "pos" && !e.ack); if (!L.length) return; const v = Date.now(); const o = {}; L.forEach(e => { o[`${TT_ACK}/${ttTKey(T, ti)}/${ttRk(e.r)}`] = v; }); await fbPatch(o); setRk(x => x + 1); };
  return <div className="pnx grid gap-3" dir="rtl"><style>{PNX_CSS}</style>
    <div className="pnx-hero"><div className="flex items-start justify-between gap-2 flex-wrap"><div><span className={"pnx-live" + (live ? "" : " off")}><i />{live ? "مباشر" : "تحديث تلقائي"} • {stamp ? pnxAt(stamp) : ""}</span><h2 style={{ fontSize: 22, fontWeight: 900, margin: "6px 0 0" }}>📒 ملاحظات حصصي — أ. {ttClean(T.T[ti])}</h2><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{X ? pnxRT(X) : ""}</div></div>
      <div className="flex gap-2 flex-wrap"><button className="pnx-btn ghost" onClick={() => setRk(x => x + 1)}>🔄 تحديث</button>{X && s && <button className="pnx-btn gold" onClick={() => printWindow(pnxReportHTML("one", X, ti))}>🖨️ تقريري PDF</button>}</div></div>
      {X && <div className="pnx-kpis">{[["⏰", "تأخر عن الحصة", s ? s.late : 0, `${s ? s.lateMin : 0} دقيقة`], ["🚪", "خروج قبل النهاية", s ? s.early : 0, `${s ? s.earlyMin : 0} دقيقة`], ["❌", "غياب عن الحصة", s ? s.absent : 0, ""], ["🔄", "مخالفات الانتظار", s ? s.so : 0, `غطّيت ${s ? s.cov : 0} حصة`], ["📘", "ملاحظات الأداء", s ? s.neg : 0, `⭐ إشادات ${s ? s.pos : 0}`], ["👁", "بانتظار اطّلاعك", s ? s.unread : 0, ""]].map(([ic, l, v, em]) => <div key={l} className="pnx-kpi"><small>{ic} {l}</small><b><SdxCount v={v} /></b><em>{em}</em></div>)}</div>}
    </div>
    <div className="flex gap-1 flex-wrap">{[["today", "اليوم"], ["week", "هذا الأسبوع"], ["month", "هذا الشهر"], ["all", "منذ بداية العام"]].map(([k, l]) => <button key={k} className="pnx-btn sm" style={per === k ? { background: "#0f172a", color: "#fff" } : {}} onClick={() => setPer(k)}>{l}</button>)}<button className="pnx-btn sm" style={{ marginRight: "auto" }} onClick={() => setOld(true)}>العرض السابق</button></div>
    {!X ? <div className="pnx-card" style={{ textAlign: "center", padding: 30, fontWeight: 900 }}>⏳</div> : !s || !s.ev.length ? <div className="pnx-card" style={{ textAlign: "center", padding: 30, fontWeight: 900, color: "#15803d" }}>🌟 لا توجد ملاحظات عليك في هذه الفترة — شكراً لانضباطك</div> : <>
      {s.unread > 0 && <button className="pnx-btn pri" style={{ justifyContent: "center", padding: 12, fontSize: 15 }} onClick={ackAll}>✍️ اطّلعت على جميع الملاحظات ({s.unread})</button>}
      <div className="grid gap-2">{s.ev.map((e, i) => <PnxEv key={i} e={e} />)}</div>
    </>}
  </div>;
}


function TeacherProfilePortal({ siteFont, onBack, attendance, teachers, week }) {
  const [step, setStep]             = useState("login");
  const [loginId, setLoginId]       = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading]       = useState(false);
  const [currentTeacher, setCurrentTeacher] = useState(null);
  const [teacherIdx, setTeacherIdx] = useState(-1);
  const [weekReports, setWeekReports] = useState({});
  const [perfResults, setPerfResults] = useState([]);
  const [tAssembly, setTAssembly]   = useState({});
  const [perfEvalData, setPerfEvalData] = useState({});
  const [activeTab, setActiveTab]   = useState("summary"); // summary | attendance | assembly | reports | selfeval | analytics

  const weekKey = week?.days?.[0]?.dateH || "unknown";

  // ── تسجيل الدخول ──
  const handleLogin = async () => {
    const id = loginId.trim();
    if (!id) { setLoginError("أدخل رقم هويتك الوطنية"); return; }
    setLoading(true);
    let teacher = null, idx = -1;
    idx = teachers.findIndex(t => String(t.id||"").trim() === id);
    if (idx >= 0) { teacher = teachers[idx]; }
    else {
      const accounts = await DB.get("school-teacher-accounts", []);
      const acc = Array.isArray(accounts) ? accounts.find(a => String(a.id).trim() === id) : null;
      if (acc) teacher = acc;
    }
    if (!teacher) { setLoginError("رقم الهوية غير موجود. تواصل مع الإدارة."); setLoading(false); return; }
    const [wr, pr, ta, pe] = await Promise.all([
      DB.get("school-teacher-weekly-reports", {}),
      DB.get("school-perf-results", []),
      DB.get("school-teacher-assembly", {}),
      DB.get("school-teacher-perf-eval", {}),
    ]);
    setWeekReports(wr || {});
    setPerfResults(Array.isArray(pr) ? pr : []);
    setTAssembly(ta || {});
    setPerfEvalData(pe && typeof pe === "object" ? pe : {});
    setCurrentTeacher(teacher);
    setTeacherIdx(idx);
    setLoginError("");
    setLoading(false);
    setStep("dashboard");
  };

  // ── بيانات الحضور اليومي ──
  const attSummary = (() => {
    if (teacherIdx < 0) return [];
    return (week?.days || []).map((d, di) => {
      const rec = attendance?.[teacherIdx]?.[di] || {};
      return { name: d.name, date: d.dateH, status: rec.status || "حاضر",
               lateMin: parseInt(rec.lateMinutes)||0, lateType: rec.lateType||"",
               absType: rec.absType||"", notes: rec.notes||"" };
    });
  })();

  // ── بيانات الطابور ──
  const assemblyDays = (week?.days || []).map((d, di) => {
    const key = `${d.dateH}_${di}_${teacherIdx}`;
    return { name: d.name, date: d.dateH, val: tAssembly[key] };
  });

  // ── تقارير المدير ──
  const myReports = weekReports?.[weekKey]?.[currentTeacher?.id] || {};

  // ── نتيجة التقييم الذاتي ──
  const myPerfResult = perfResults.find(r => r.teacherId === currentTeacher?.id);

  // ── إحصائيات الحضور ──
  const absentDays   = attSummary.filter(d => d.status === "غائب").length;
  const lateDays     = attSummary.filter(d => d.status === "متأخر").length;
  const excusedDays  = attSummary.filter(d => d.status === "مستأذن").length;
  const presentDays  = attSummary.filter(d => d.status === "حاضر").length;
  const totalLateMins= attSummary.reduce((s,d) => s+(d.status==="متأخر"?d.lateMin:0), 0);
  const asmPresent   = assemblyDays.filter(d => d.val===true).length;
  const asmAbsent    = assemblyDays.filter(d => d.val===false).length;

  const statusStyle = s => {
    if (s==="غائب")   return { bg:"#fee2e2", color:"#dc2626", icon:"❌" };
    if (s==="متأخر")  return { bg:"#fef3c7", color:"#d97706", icon:"⏰" };
    if (s==="مستأذن") return { bg:"#e0f2fe", color:"#0284c7", icon:"📋" };
    return                   { bg:"#d1fae5", color:"#059669", icon:"✅" };
  };

  const TABS = [
    { id:"summary",   label:"الملخص",    icon:"🏠" },
    { id:"attendance",label:"الحضور",    icon:"📊" },
    { id:"assembly",  label:"الطابور",   icon:"🎺" },
    { id:"reports",   label:"تقاريري",   icon:"📁" },
    { id:"selfeval",  label:"تقييمي",    icon:"⭐" },
    { id:"analytics", label:"التحليل",   icon:"📈" },
    { id:"license",   label:"الرخصة المهنية", icon:"🏅" },
    { id:"perfeval",  label:"استمارة الأداء",  icon:"📊" },
  ];

  // ════════ شاشة الدخول ════════
  if (step === "login") return (
    <div dir="rtl" className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{ fontFamily:siteFont, background:"linear-gradient(135deg,#0f172a,#1e3a5f,#1d4ed8)" }}>
      <PageVisitorCounter pageKey="teacher-portal" label="زيارة" />
      <div className="w-full max-w-md mt-4">
        <div className="text-center text-white mb-8">
          <div className="w-24 h-24 rounded-3xl mx-auto mb-4 flex items-center justify-center text-5xl shadow-2xl"
            style={{ background:"rgba(255,255,255,0.12)", backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,0.2)" }}>👨‍🏫</div>
          <h1 className="text-2xl font-black mb-1">بوابة المعلم</h1>
          <p className="text-sm opacity-60">{SP.name}</p>
          <div className="flex justify-center gap-3 mt-3 flex-wrap text-xs opacity-75">
            {["📊 التقويم الذاتي","📁 الملف الأسبوعي","📈 التحليل البياني","📋 التقارير"].map(l=>(
              <span key={l} className="bg-white/10 rounded-full px-3 py-1">{l}</span>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-3xl p-7 shadow-2xl">
          <h2 className="font-black text-center text-gray-800 text-xl mb-6">الدخول برقم الهوية</h2>
          <div className="space-y-4">
            <input type="text" inputMode="numeric" value={loginId}
              onChange={e=>{setLoginId(e.target.value);setLoginError("");}}
              onKeyDown={e=>e.key==="Enter"&&handleLogin()}
              placeholder="أدخل رقم هويتك الوطنية"
              className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-center font-black text-2xl tracking-widest" />
            {loginError && <div className="bg-red-50 text-red-600 text-sm font-bold p-3 rounded-xl text-center border border-red-200">{loginError}</div>}
            <button onClick={handleLogin} disabled={loading}
              className="w-full py-4 rounded-2xl font-black text-white text-base transition-all hover:shadow-xl"
              style={{background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)",opacity:loading?0.7:1}}>
              {loading?"⏳ جاري التحقق…":"دخول ◄"}
            </button>
          </div>
        </div>
        <div className="text-center mt-4">
          <button onClick={onBack} className="text-white/40 hover:text-white text-xs font-bold transition-all">← العودة للصفحة الرئيسية</button>
        </div>
      </div>
    </div>
  );

  // ════════ لوحة المعلم الموحدة ════════
  return (
    <div dir="rtl" className="min-h-screen pb-20" style={{ fontFamily:siteFont, background:"#f1f5f9" }}>

      {/* رأس الصفحة */}
      <div className="sticky top-0 z-50 shadow-lg" style={{background:"linear-gradient(135deg,#0f172a,#1e3a5f)"}}>
        <div className="flex items-center justify-between px-4 h-14 text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-black">{currentTeacher?.name?.charAt(0)}</div>
            <div>
              <div className="font-black text-sm truncate max-w-44">{currentTeacher?.name}</div>
              <div className="text-xs opacity-60">بوابة المعلم الموحدة</div>
            </div>
          </div>
          <button onClick={()=>{setStep("login");setCurrentTeacher(null);setLoginId("");}}
            className="text-xs opacity-60 hover:opacity-100 font-bold bg-white/10 px-3 py-1.5 rounded-lg">خروج</button>
        </div>

        {/* تبويبات */}
        <div className="flex overflow-x-auto px-2 pb-2 gap-1 scrollbar-hide">
          {TABS.map(tab=>(
            <button key={tab.id} onClick={()=>setActiveTab(tab.id)}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all"
              style={{
                background: activeTab===tab.id ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.1)",
                color:      activeTab===tab.id ? "#1e3a5f"               : "rgba(255,255,255,0.7)",
              }}>
              <span>{tab.icon}</span><span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-xl mx-auto px-3 pt-4 space-y-4">

        {/* ══ تبويب الملخص ══ */}
        {activeTab==="summary" && (
          <>
            {/* كروت إحصائية */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon:"✅", label:"أيام حضور",    val:presentDays,  color:"#059669", bg:"#d1fae5" },
                { icon:"❌", label:"أيام غياب",     val:absentDays,   color:"#dc2626", bg:"#fee2e2" },
                { icon:"⏰", label:"أيام تأخر",     val:lateDays,     color:"#d97706", bg:"#fef3c7" },
                { icon:"🎺", label:"حضور الطابور",  val:`${asmPresent}/${assemblyDays.length}`, color:"#7c3aed", bg:"#faf5ff" },
              ].map(s=>(
                <div key={s.label} className="rounded-2xl p-4 shadow-sm" style={{background:s.bg}}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{s.icon}</span>
                    <span className="text-xs font-bold" style={{color:s.color}}>{s.label}</span>
                  </div>
                  <div className="text-3xl font-black" style={{color:s.color}}>{s.val}</div>
                </div>
              ))}
            </div>
            {totalLateMins>0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-sm font-black text-amber-800 flex items-center gap-2">
                ⏱️ إجمالي دقائق التأخر هذا الأسبوع: <span className="text-xl">{totalLateMins}</span> دقيقة
              </div>
            )}

            {/* ملخص تقييم الأداء */}
            {myPerfResult ? (
              <div className="rounded-2xl p-4 shadow-sm text-white" style={{background:"linear-gradient(135deg,#059669,#0d9488)"}}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs opacity-75 mb-1">نتيجة التقويم الذاتي</p>
                    <p className="text-xs opacity-60">{myPerfResult.date}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black">{myPerfResult.totalFrom5}</div>
                    <div className="text-xs opacity-80">/ 5.0</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black">{myPerfResult.totalFrom100}</div>
                    <div className="text-xs opacity-80">/ 100</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-4 shadow-sm border-2 border-dashed border-gray-200 text-center">
                <p className="text-gray-400 text-sm font-bold">⭐ لم يُكمل التقويم الذاتي بعد</p>
                <button onClick={()=>setActiveTab("selfeval")} className="mt-2 text-xs text-blue-600 font-black hover:underline">
                  ابدأ التقييم الذاتي ◄
                </button>
              </div>
            )}

            {/* آخر تقارير المدير */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="font-black text-gray-700 text-sm mb-3">📋 آخر تقارير المدير</h3>
              {["madrasati","preparation","note"].map(k=>{
                const labels = {madrasati:"💻 مدرستي", preparation:"📋 التحضير", note:"📝 الملاحظات"};
                const val = myReports[k];
                return val ? (
                  <div key={k} className="mb-2 p-2.5 bg-gray-50 rounded-xl text-xs">
                    <span className="font-black text-gray-600">{labels[k]}: </span>
                    <span className="text-gray-700">{typeof val==="string"?val.substring(0,80):val?.text?.substring(0,80)}…</span>
                  </div>
                ) : (
                  <div key={k} className="mb-1 text-xs text-gray-400 px-1">{labels[k]}: <span className="italic">لم يُضَف بعد</span></div>
                );
              })}
            </div>
          </>
        )}

        {/* ══ تبويب الحضور التفصيلي ══ */}
        {activeTab==="attendance" && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b" style={{background:"linear-gradient(135deg,#1e3a5f15,#1d4ed815)"}}>
              <h3 className="font-black text-gray-800 text-sm">📊 سجل الحضور والغياب — {weekKey}</h3>
            </div>
            {attSummary.length===0 ? (
              <p className="text-center text-gray-400 py-10 text-sm">لا توجد بيانات للأسبوع الحالي</p>
            ) : (
              <div className="divide-y">
                {attSummary.map((d,i)=>{
                  const st=statusStyle(d.status);
                  return (
                    <div key={i} className="flex items-center gap-3 px-4 py-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{background:st.bg}}>{st.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-black text-sm text-gray-800">{d.name}</span>
                          <span className="text-xs text-gray-400">{d.date}</span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{background:st.bg,color:st.color}}>{d.status}</span>
                          {d.status==="متأخر"&&d.lateMin>0&&<span className="text-xs bg-amber-50 text-amber-700 font-bold px-2 py-0.5 rounded-full">{d.lateMin} دقيقة</span>}
                          {d.status==="غائب"&&d.absType&&<span className="text-xs bg-red-50 text-red-600 font-bold px-2 py-0.5 rounded-full">{d.absType}</span>}
                        </div>
                        {d.notes&&<p className="text-xs text-gray-500 mt-0.5 truncate">{d.notes}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ══ تبويب الطابور ══ */}
        {activeTab==="assembly" && (
          <div className="space-y-3">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b flex items-center justify-between" style={{background:"linear-gradient(135deg,#7c3aed15,#1d4ed815)"}}>
                <h3 className="font-black text-gray-800 text-sm">🎺 الطابور الصباحي</h3>
                <div className="flex gap-2">
                  <span className="text-xs bg-green-100 text-green-700 font-black px-2 py-0.5 rounded-full">✅ {asmPresent}</span>
                  <span className="text-xs bg-red-100 text-red-700 font-black px-2 py-0.5 rounded-full">❌ {asmAbsent}</span>
                  <span className="text-xs bg-gray-100 text-gray-500 font-black px-2 py-0.5 rounded-full">⬜ {assemblyDays.filter(d=>d.val===undefined).length}</span>
                </div>
              </div>
              <div className="flex gap-2 p-3">
                {assemblyDays.map((d,i)=>(
                  <div key={i} className="flex-1 rounded-xl py-3 px-1 text-center"
                    style={{background:d.val===true?"#d1fae5":d.val===false?"#fee2e2":"#f3f4f6"}}>
                    <div className="text-2xl">{d.val===true?"✅":d.val===false?"❌":"⬜"}</div>
                    <div className="text-xs font-black mt-1 truncate"
                      style={{color:d.val===true?"#065f46":d.val===false?"#991b1b":"#9ca3af"}}>
                      {d.name.slice(2)||d.name}
                    </div>
                    <div className="text-xs opacity-60 mt-0.5">{d.date?.split("/").slice(0,2).join("/")}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-around text-center">
                <div><div className="text-3xl font-black text-green-600">{asmPresent}</div><div className="text-xs text-gray-500">حضر</div></div>
                <div className="w-px h-12 bg-gray-200" />
                <div><div className="text-3xl font-black text-red-600">{asmAbsent}</div><div className="text-xs text-gray-500">غاب</div></div>
                <div className="w-px h-12 bg-gray-200" />
                <div><div className="text-3xl font-black text-gray-400">{assemblyDays.filter(d=>d.val===undefined).length}</div><div className="text-xs text-gray-500">لم يُسجَّل</div></div>
              </div>
            </div>
          </div>
        )}

        {/* ══ تبويب تقارير المدير ══ */}
        {activeTab==="reports" && (
          <TeacherReportCards reports={myReports} teacherName={currentTeacher?.name} />
        )}

        {/* ══ تبويب التقييم الذاتي ══ */}
        {activeTab==="selfeval" && (
          <div className="space-y-3">
            {myPerfResult ? (
              <>
                <div className="rounded-2xl p-5 text-white shadow-xl" style={{background:"linear-gradient(135deg,#059669,#0d9488)"}}>
                  <div className="text-2xl mb-2">⭐</div>
                  <h2 className="font-black text-lg mb-1">نتيجة التقييم الذاتي</h2>
                  <p className="opacity-70 text-xs mb-4">بتاريخ {myPerfResult.date}</p>
                  <div className="flex items-center gap-4">
                    <div className="bg-white/25 rounded-2xl px-5 py-3 text-center">
                      <div className="text-4xl font-black">{myPerfResult.totalFrom100}</div>
                      <div className="text-xs opacity-80">من 100</div>
                    </div>
                    <div className="bg-white/25 rounded-2xl px-5 py-3 text-center">
                      <div className="text-4xl font-black">{myPerfResult.totalFrom5}</div>
                      <div className="text-xs opacity-80">من 5</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-white/20 rounded-full h-2.5 overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{width:(myPerfResult.totalFrom100)+"%"}} />
                      </div>
                    </div>
                  </div>
                </div>
                {/* جدول مفصل */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-4 py-3 border-b" style={{background:"linear-gradient(135deg,#05996920,#0d948820)"}}>
                    <h3 className="font-black text-gray-800 text-sm">📋 تفصيل العناصر</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead><tr className="bg-gray-50 text-gray-600">
                        <th className="px-3 py-2 text-right font-black">م</th>
                        <th className="px-3 py-2 text-right font-black">العنصر</th>
                        <th className="px-3 py-2 text-center font-black">الوزن</th>
                        <th className="px-3 py-2 text-center font-black">التقدير</th>
                        <th className="px-3 py-2 text-center font-black">الدرجة</th>
                      </tr></thead>
                      <tbody>
                        {(myPerfResult.domainDetails||[]).map((d,i)=>{
                          const dom=PERFORMANCE_DOMAINS[i];
                          const rt=PERF_RATINGS.find(r=>r.value===d.rating);
                          return (
                            <tr key={i} className={i%2===0?"bg-white":"bg-gray-50/50"}>
                              <td className="px-3 py-2 text-center font-black text-gray-400">{i+1}</td>
                              <td className="px-3 py-2 font-bold text-gray-700">{dom?.icon} {d.title}</td>
                              <td className="px-3 py-2 text-center text-gray-500">{d.weight}%</td>
                              <td className="px-3 py-2 text-center">
                                {d.rating>0?<span className="inline-flex w-7 h-7 rounded-lg items-center justify-center font-black text-sm" style={{background:rt?.bg,color:rt?.color}}>{d.rating}</span>:<span className="text-gray-300">—</span>}
                              </td>
                              <td className="px-3 py-2 text-center font-black" style={{color:d.scoreFor100?dom?.color:"#ccc"}}>{d.scoreFor100||"—"}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot><tr style={{background:"#eff6ff"}}>
                        <td colSpan={2} className="px-3 py-2.5 font-black text-gray-800">المجموع</td>
                        <td className="px-3 py-2.5 text-center font-black text-gray-500">100%</td>
                        <td className="px-3 py-2.5 text-center font-black text-blue-700">{myPerfResult.totalFrom5}/5</td>
                        <td className="px-3 py-2.5 text-center font-black text-green-700">{myPerfResult.totalFrom100}/100</td>
                      </tr></tfoot>
                    </table>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
                <div className="text-5xl mb-4">⭐</div>
                <h3 className="font-black text-gray-800 mb-2">لم يُكمل التقييم الذاتي بعد</h3>
                <p className="text-xs text-gray-500 mb-5">يمكنك إكمال التقييم من بوابة التقويم الذاتي</p>
                <button onClick={()=>{
                    // افتح بوابة التقويم الذاتي مباشرة
                    onBack();
                    setTimeout(() => {
                      // أطلق حدث لفتح PerformanceStandardsPortal
                      window.dispatchEvent(new CustomEvent("open-perf-portal"));
                    }, 100);
                  }}
                  className="px-6 py-3 rounded-2xl font-black text-white text-sm" style={{background:"linear-gradient(135deg,#059669,#0d9488)"}}>
                  📊 انتقل لبوابة التقويم الذاتي
                </button>
              </div>
            )}
          </div>
        )}

        {/* ══ تبويب التحليل البياني ══ */}
        {activeTab==="analytics" && (
          <TeacherAnalyticsTab
            attSummary={attSummary}
            assemblyDays={assemblyDays}
            myPerfResult={myPerfResult}
            myReports={myReports}
            presentDays={presentDays} absentDays={absentDays}
            lateDays={lateDays} excusedDays={excusedDays}
            totalLateMins={totalLateMins}
            asmPresent={asmPresent} asmAbsent={asmAbsent}
          />
        )}

        {/* ══ تبويب الرخصة المهنية ══ */}
        {activeTab==="license" && (
          <TeacherLicenseTab teacherName={currentTeacher?.name} teacherId={loginId} />
        )}

        {/* ══ تبويب استمارة تقييم الأداء ══ */}
        {activeTab==="perfeval" && (
          <TeacherPerfEvalView
            teacherName={currentTeacher?.name}
            perfEvalData={perfEvalData}
          />
        )}

      </div>
    </div>
  );
}

function TeacherReportCards({ reports, teacherName }) {
  const sections = [
    { key: "madrasati",   icon: "💻", title: "منصة مدرستي",    color: "#0d9488", bg: "#f0fdfa" },
    { key: "preparation", icon: "📋", title: "تقرير التحضير",   color: "#7c3aed", bg: "#faf5ff" },
    { key: "note",        icon: "📝", title: "ملاحظات المدير",  color: "#d97706", bg: "#fffbeb" },
    { key: "files",       icon: "📎", title: "ملفات وصور",      color: "#1d4ed8", bg: "#eff6ff" },
  ];
  return (
    <div className="space-y-3">
      {sections.map(sec => {
        const content = reports?.[sec.key];
        if (sec.key === "files") {
          const filesList = reports?.files || [];
          return (
            <div key={sec.key} className="rounded-2xl p-4 shadow-sm border-2"
              style={{ background: sec.bg, borderColor: (sec.color)+"20" }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{sec.icon}</span>
                <span className="font-black text-sm" style={{ color: sec.color }}>{sec.title}</span>
                <span className="mr-auto text-xs font-black px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">{filesList.length} ملف</span>
              </div>
              {filesList.length === 0 ? (
                <p className="text-xs text-gray-400">لا توجد ملفات لهذا الأسبوع</p>
              ) : (
                <div className="space-y-2">
                  {filesList.map((f, i) => (
                    <div key={i} className="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                      <span className="text-2xl">{f.type==="image"?"🖼️":f.type==="pdf"?"📄":"📎"}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-gray-800 truncate">{f.name}</p>
                        {f.note && <p className="text-xs text-gray-500">{f.note}</p>}
                      </div>
                      {f.url && (
                        <a href={f.url} target="_blank" rel="noopener noreferrer"
                          className="text-xs font-black px-3 py-1.5 rounded-xl text-white flex-shrink-0"
                          style={{ background: sec.color }}>فتح</a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        }
        const text = typeof content === "string" ? content : content?.text;
        return (
          <div key={sec.key} className="rounded-2xl p-4 shadow-sm border-2"
            style={{ background: sec.bg, borderColor: (sec.color)+"20" }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{sec.icon}</span>
              <span className="font-black text-sm" style={{ color: sec.color }}>{sec.title}</span>
            </div>
            {text ? (
              <div>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{text}</p>
                {content?.url && (
                  <a href={content.url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-black px-4 py-2 rounded-xl text-white mt-2"
                    style={{ background: sec.color }}>📎 فتح الملف المرفق</a>
                )}
              </div>
            ) : (
              <p className="text-xs text-gray-400 font-medium">لم يُضَف تقرير لهذا الأسبوع بعد</p>
            )}
          </div>
        );
      })}
    </div>
  );
}


export { SurveyStudio, SurveysPage, SvxPublic, SvxView, TchMsgStrip, TchScoreView, TchStatsBoard, TeacherAccountsSection, TeacherAnalyticsTab, TeacherAttendanceView, TeacherEvalPage, TeacherLicenseTab, TeacherNamesManager, TeacherPPTAI, TeacherPerfEvalView, TeacherPerformanceEvalPage, TeacherPeriodNotesView, TeacherProfilePortal };
