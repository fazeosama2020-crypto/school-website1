// ═══════════════════════════════════════════════════════════════════════════
//  ✨ مساعد مَدار — اسأل عن طلاب مدرستك بلغتك، واحصل على الإجابة والإجراء
//  • البيانات تُحسب في المتصفح من «مركز القيادة» (الحضور • السلوك • الدرجات • القراءة • نافس)
//  • الذكاء الاصطناعي يرى السؤال ووصف الحقول فقط — لا يرى أسماء الطلاب ولا بياناتهم
//  • يعمل أيضاً دون ذكاء اصطناعي للأسئلة الشائعة (محلّل عربي محلي)
// ═══════════════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useRef, useState } from "react";

const NAVY = "#0f2847", GOLD = "#c9a227";
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const en = s => String(s ?? "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
const nrm = s => en(String(s || "")).replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const rnd = v => (v == null || !isFinite(v) ? null : Math.round(v));
const avg = L => { const a = L.filter(x => x != null && isFinite(x)); return a.length ? a.reduce((s, x) => s + x, 0) / a.length : null; };
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pl = (n, one, few, many) => `${ar(n)} ${n === 1 || n === 2 ? one : n <= 10 ? few : many}`;
const GR = { 1: "الأول", 2: "الثاني", 3: "الثالث" };
const LVT = { r: "خطر", y: "متابعة", g: "مستقر" };

// ═════ الحقول
const SF = {
  name: { t: "الطالب", k: "s" }, cls: { t: "الفصل", k: "s" }, ck: { t: "رمز الفصل", k: "s", d: "رمز الفصل بصيغة الصف-رقم الفصل مثل 2-3 للصف الثاني فصل ٣ — استخدمه لتصفية فصل محدد" }, grade: { t: "الصف", k: "n", d: "رقم الصف ١ أو ٢ أو ٣" },
  absU: { t: "غياب بلا عذر", k: "n", d: "أيام الغياب بدون عذر خلال الفترة", u: "يوم" }, absE: { t: "غياب بعذر", k: "n", d: "أيام الغياب بعذر خلال الفترة", u: "يوم" },
  late: { t: "تأخر", k: "n", d: "مرات التأخر الصباحي خلال الفترة", u: "مرة" }, absY: { t: "غياب العام", k: "n", d: "أيام الغياب بدون عذر منذ بداية العام", u: "يوم" },
  beh: { t: "ملاحظات سلوكية", k: "n", d: "عدد الملاحظات السلوكية والمتابعة السلبية" },
  gAvg: { t: "متوسط الدرجات٪", k: "n", d: "متوسط نسب درجات الطالب في الاختبارات المرصودة ٠–١٠٠", p: 1 }, gWeak: { t: "أضعف مادة", k: "s", d: "اسم المادة الأضعف" }, gWeakV: { t: "درجة الأضعف٪", k: "n", p: 1 },
  read: { t: "القراءة الجهرية", k: "n", d: "درجة آخر اختبار قراءة جهرية ٠–١٠٠" }, nafs: { t: "نافس٪", k: "n", d: "نسبة الأداء في تدريبات نافس ٠–١٠٠ (للصف الثالث غالباً)", p: 1 },
  risk: { t: "مؤشر الخطر", k: "n", d: "مؤشر خطر مركّب ٠–١٠٠ (كلما ارتفع كان أسوأ)" }, lvl: { t: "الحالة", k: "s", d: "خطر | متابعة | مستقر" },
  trend: { t: "التغير الأسبوعي", k: "n", d: "تغير مؤشر الخطر عن الأسبوع الماضي (موجب = تراجع الطالب، سالب = تحسن)" },
  aaDue: { t: "إجراء الغياب المستحق", k: "s", d: "اسم إجراء معالجة الغياب المستحق ولم يُنفذ، أو فارغ" }, why: { t: "الأسباب", k: "s" },
};
const CF = { cls: { t: "الفصل", k: "s" }, ck: { t: "رمز الفصل", k: "s", d: "مثل 2-3" }, grade: { t: "الصف", k: "n" }, n: { t: "عدد الطلاب", k: "n" }, r: { t: "في خطر", k: "n" }, y: { t: "متابعة", k: "n" }, risk: { t: "متوسط الخطر", k: "n" }, gAvg: { t: "متوسط الدرجات٪", k: "n", p: 1 }, read: { t: "متوسط القراءة", k: "n" }, nafs: { t: "متوسط نافس٪", k: "n", p: 1 }, absU: { t: "مجموع الغياب بلا عذر", k: "n" }, late: { t: "مجموع التأخر", k: "n" } };

export function buildFacts(R, clsName) {
  const S = arr(R && R.list).map(s => { const b = obj(s.base); const dA = obj(obj(s.dom).A); const dB = obj(obj(s.dom).B);
    return { sid: s.sid, name: s.name, ck: s.ck, cls: clsName(s.ck), grade: +String(s.ck).split("-")[0] || null, absU: dA.na ?? 0, absE: dA.ne ?? 0, late: dA.nl ?? 0, absY: obj(s.aa).u ?? null,
      beh: (+dB.bn || 0) + (+dB.sd || 0), gAvg: rnd(s.G && s.G.avg), gWeak: s.G && s.G.subj && s.G.subj[0] ? s.G.subj[0][0] : "", gWeakV: s.G && s.G.subj && s.G.subj[0] ? rnd(s.G.subj[0][1]) : null,
      read: s.R ? rnd(s.R.score) : null, nafs: s.N ? rnd(s.N.p) : null, risk: s.risk ?? 0, lvl: LVT[s.lvl] || "", trend: s.prev != null ? (s.risk - s.prev) : null,
      aaDue: s.aa && s.aa.due ? s.aa.due[2] : "", why: arr(s.why).map(w => w[1]).join(" • "), _s: s }; });
  const byC = {}; S.forEach(x => (byC[x.ck] = byC[x.ck] || []).push(x));
  const C = Object.entries(byC).map(([ck, L]) => ({ ck, cls: L[0].cls, grade: L[0].grade, n: L.length, r: L.filter(x => x.lvl === "خطر").length, y: L.filter(x => x.lvl === "متابعة").length, risk: rnd(avg(L.map(x => x.risk))), gAvg: rnd(avg(L.map(x => x.gAvg))), read: rnd(avg(L.map(x => x.read))), nafs: rnd(avg(L.map(x => x.nafs))), absU: L.reduce((a, x) => a + (x.absU || 0), 0), late: L.reduce((a, x) => a + (x.late || 0), 0) }))
    .sort((a, b) => String(a.ck).localeCompare(String(b.ck), "en", { numeric: true }));
  return { S, C };
}

// ═════ تنفيذ الاستعلام
const test = (v, op, w, k) => { if (op === "empty") return v == null || v === ""; if (op === "notempty") return !(v == null || v === "");
  if (k === "n") { if (v == null || v === "") return false; const a = +v, b = +en(w); if (!isFinite(b)) return true; return op === ">" ? a > b : op === ">=" ? a >= b : op === "<" ? a < b : op === "<=" ? a <= b : op === "!=" ? a !== b : a === b; }
  const a = nrm(v), b = nrm(w); return op === "contains" ? a.includes(b) : op === "!=" ? a !== b : a === b || (b && a.includes(b) && b.length > 2); };
export function runPlan(F, plan) {
  const isC = plan.entity === "classes"; const rows = isC ? F.C : F.S; const FD = isC ? CF : SF;
  let L = rows.filter(r => arr(plan.filters).every(f => FD[f.f] ? test(r[f.f], f.op || "=", f.v, FD[f.f].k) : true));
  const so = arr(plan.sort).filter(s => FD[s.f]); if (so.length) L = L.slice().sort((a, b) => { for (const s of so) { const x = a[s.f], y = b[s.f]; if (x == null && y == null) continue; if (x == null) return 1; if (y == null) return -1; const d = FD[s.f].k === "n" ? x - y : String(x).localeCompare(String(y), "ar"); if (d) return s.dir === "desc" ? -d : d; } return 0; });
  if (+plan.limit > 0) L = L.slice(0, +plan.limit);
  let cols = arr(plan.cols).filter(c => FD[c]); const base = isC ? ["cls"] : ["name", "cls"]; cols = [...base, ...cols.filter(c => !base.includes(c))];
  arr(plan.filters).concat(arr(plan.sort)).forEach(f => { if (FD[f.f] && !cols.includes(f.f) && f.f !== "grade" && f.f !== "ck") cols.push(f.f); });
  if (!isC && cols.length < 4) ["risk", "lvl"].forEach(c => !cols.includes(c) && cols.push(c));
  return { L, cols: cols.slice(0, 7), isC, FD };
}

// ═════ المحلّل العربي المحلي (بدون ذكاء اصطناعي)
const KW = [[/بدون عذر|بلا عذر|غير معذور/, "absU"], [/بعذر/, "absE"], [/غياب العام|منذ بدايه العام|هذا العام/, "absY"], [/غاب|غياب|غائب/, "absU"], [/تاخر|متاخر/, "late"], [/سلوك|ملاحظ|مخالف|شغب/, "beh"],
  [/قراء|قراه|يقرا/, "read"], [/نافس|نافيس/, "nafs"], [/خطر|متعثر جدا/, "risk"], [/درج|تحصيل|معدل|علام|نتائج|اختبار/, "gAvg"]];
export function localPlan(q0) {
  const q = nrm(q0); const P = { entity: "students", filters: [], sort: [], cols: [], limit: 0, explain: "" }; const nums = (q.match(/\d+/g) || []).map(Number);
  if (/(كل|حسب|اي|افضل|اسوا|اضعف) (ال)?فصل|الفصول|مقارنه الفصول/.test(q)) P.entity = "classes";
  const m = q.match(/(\d)\s*\/\s*(\d)/); if (m) { P.filters.push({ f: "ck", op: "=", v: `${m[1]}-${m[2]}` }); }
  else { const g = /اول|الاول/.test(q) ? 1 : /ثاني|الثاني/.test(q) ? 2 : /ثالث|الثالث/.test(q) ? 3 : 0; if (g && /صف|الصف|متوسط/.test(q)) P.filters.push({ f: "grade", op: "=", v: g }); }
  const top = q.match(/(اعلي|اول|افضل|اسوا|اضعف|اكثر)\s+(\d+)\s*(طالب|طلاب|فصول|فصل)?/); if (top && (top[3] || !/من \d/.test(q))) P.limit = +top[2];
  if (/تراجع|انخفض|ساء/.test(q) && P.entity === "students") { P.filters.push({ f: "trend", op: ">", v: 0 }); P.sort.push({ f: "trend", dir: "desc" }); }
  if (/تحسن|تقدم|ارتفع/.test(q) && P.entity === "students") { P.filters.push({ f: "trend", op: "<", v: 0 }); P.sort.push({ f: "trend", dir: "asc" }); }
  const aa = /اجراء|استدعاء|تعهد|انذار/.test(q) && P.entity === "students"; if (aa) { P.filters.push({ f: "aaDue", op: "notempty" }); P.sort.push({ f: "absY", dir: "desc" }); P.cols.push("absY", "aaDue"); }
  // كل جملة (مفصولة بـ«و») تُفهم وحدها: الحقل والمقارنة والرقم
  const fields = [];
  q.split(/\s+(?:و|او|مع)(?=\s|ما|لا|كان|درج|غاب|قراء|تاخر|سلوك)/).forEach(cl => {
    const fs = []; KW.forEach(([re, f]) => { if (re.test(cl) && !fs.includes(f) && !fields.includes(f)) { if (f === "absU" && (fs.includes("absE") || fs.includes("absY"))) return; if (f === "gAvg" && fs.some(x => ["read", "nafs"].includes(x))) return; fs.push(f); } });
    const isLow = /(^| )(اقل|دون|تحت)( |$)|ضعيف|ضعاف|متدن|متعثر|منخفض|اسوا|اضعف|راسب/.test(cl), isHigh = /اكثر|فوق|اعلي|تجاوز|يزيد|كثير|متكرر/.test(cl), isBest = /افضل|متفوق|متميز|الاوائل|اعلي (ال)?درج/.test(cl);
    const ns = (cl.match(/\d+/g) || []).map(Number).filter(n => !(m && cl.includes(m[0]) && (n === +m[1] || n === +m[2])) && !(P.limit && n === P.limit));
    fs.forEach((f, i) => { fields.push(f); const n = i === 0 && ns.length ? ns[0] : null; if (aa && ["absU", "absY"].includes(f)) return;
      if (P.entity === "classes") { const good = ["gAvg", "read", "nafs"].includes(f); P.sort.push({ f: f === "risk" ? "r" : f, dir: good && (isLow || !isBest) ? "asc" : "desc" }); P.cols.push(f === "risk" ? "r" : f); return; }
      if (f === "risk") { P.filters.push({ f: "lvl", op: "=", v: "خطر" }); P.sort.push({ f: "risk", dir: "desc" }); P.cols.push("why"); return; }
      if (["gAvg", "read", "nafs"].includes(f)) { if (isBest) { if (!P.limit || n != null) P.filters.push({ f, op: ">=", v: n ?? 90 }); P.sort.push({ f, dir: "desc" }); } else if (isHigh && n != null) { P.filters.push({ f, op: ">", v: n }); P.sort.push({ f, dir: "desc" }); } else { P.filters.push({ f, op: "<", v: n ?? (f === "read" ? 50 : 60) }); P.sort.push({ f, dir: "asc" }); } if (f === "gAvg") P.cols.push("gWeak"); return; }
      P.filters.push({ f, op: isLow && n != null ? "<" : n != null ? (/او اكثر|فاكثر|على الاقل|علي الاقل/.test(cl) ? ">=" : ">") : ">=", v: n ?? (f === "beh" ? 2 : 3) }); P.sort.push({ f, dir: "desc" }); }); });
  if (/متابعه/.test(q) && P.entity === "students" && !fields.length) P.filters.push({ f: "lvl", op: "=", v: "متابعة" });
  if (!P.filters.length && !P.sort.length && P.entity === "students") { const nm = q.replace(/^(ما|ماهي|ما هي|حاله|وضع|ملف|الطالب|عن)\s+/g, "").replace(/(حاله|وضع|ملف|الطالب|عن)\s+/g, "").trim(); if (nm.length > 2) { P.filters.push({ f: "name", op: "contains", v: nm }); P.cols.push("absU", "gAvg", "read", "why"); } }
  return P;
}

const OPT = { ">": "أكثر من", ">=": "لا يقل عن", "<": "أقل من", "<=": "لا يزيد عن", "=": "=", "!=": "≠", contains: "يتضمن", notempty: "موجود", empty: "غير موجود" };
export const describe = p => { const F = p.entity === "classes" ? CF : SF; const fs = arr(p.filters).filter(f => F[f.f]).map(f => f.f === "ck" ? `الفصل ${ar(String(f.v).split("-")[1])} من الصف ${GR[String(f.v).split("-")[0]] || ""}` : f.f === "grade" ? `الصف ${GR[f.v] || ar(f.v)}` : f.f === "lvl" ? `الحالة: ${f.v}` : `${F[f.f].t} ${OPT[f.op] || f.op}${["empty", "notempty"].includes(f.op) ? "" : " " + ar(f.v)}`);
  const so = arr(p.sort).filter(x => F[x.f])[0]; return "فهمت: " + [fs.join(" و") || (p.entity === "classes" ? "كل الفصول" : "كل الطلاب"), so ? `مرتبة حسب ${F[so.f].t} ${so.dir === "desc" ? "تنازلياً" : "تصاعدياً"}` : "", p.limit ? `أول ${ar(p.limit)}` : ""].filter(Boolean).join(" • "); };
// ═════ الذكاء الاصطناعي: سؤال ← خطة (لا تُرسل بيانات الطلاب)
const S1 = { type: "string" };
const SCHEMA = { type: "object", properties: {
  entity: { type: "string", enum: ["students", "classes"] },
  filters: { type: "array", items: { type: "object", properties: { f: S1, op: { type: "string", enum: [">", ">=", "<", "<=", "=", "!=", "contains", "empty", "notempty"] }, v: S1 }, required: ["f", "op"] } },
  sort: { type: "array", items: { type: "object", properties: { f: S1, dir: { type: "string", enum: ["asc", "desc"] } }, required: ["f", "dir"] } },
  cols: { type: "array", items: S1 }, limit: { type: "number" }, title: S1, explain: S1 }, required: ["entity", "filters", "sort", "cols", "title", "explain"] };
function aiPrompt(q, cls, per) {
  const fd = (F) => Object.entries(F).map(([k, v]) => `- ${k}: ${v.t}${v.d ? " — " + v.d : ""} (${v.k === "n" ? "رقم" : "نص"})`).join("\n");
  return `سؤال قائد المدرسة: «${q}»
فترة البيانات: ${per}. الفصول الموجودة (رمز = اسم): ${cls.join("، ")}. عند ذكر فصل مثل «٢/٣» فهو الصف الثاني فصل ٣ أي ck = 2-3، ولتصفية صف كامل استخدم grade.
جدول الطلاب students — الحقول:
${fd(SF)}
جدول الفصول classes — الحقول:
${fd(CF)}
القواعد: اختر entity المناسب. استخدم أسماء الحقول حرفياً. القيم الرقمية تكتب أرقاماً. لحالة الطالب استخدم lvl = خطر/متابعة/مستقر. لاسم طالب استخدم name contains. «ضعاف/متعثرون» في الدرجات تعني gAvg < 60 ما لم يُذكر رقم، وفي القراءة read < 50. «غياب متكرر» يعني absU >= 3. cols: الأعمدة المفيدة للإجابة (٢–٥). limit صفر إن لم يُطلب عدد. title عنوان قصير للنتيجة. explain جملة واحدة توضح كيف فهمت السؤال.`;
}
async function aiPlan(hash, q, cls, per) {
  const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ hash, prompt: aiPrompt(q, cls, per), schema: SCHEMA, max: 900, kind: "ask", tag: "ask:" + q.slice(0, 80) }) });
  const ct = r.headers.get("content-type") || ""; if (ct.includes("json") || !r.ok) { let j = {}; try { j = await r.json(); } catch {} throw new Error(j.msg || "unavailable"); }
  const t = await r.text(); const s = t.indexOf("{"), e = t.lastIndexOf("}"); return JSON.parse(t.slice(s, e + 1));
}

// ═════ رؤى سريعة من النتيجة (محلياً)
function insights(res, F) {
  const { L, isC } = res; if (!L.length) return [];
  if (isC) { const b = L[0]; return [`🏷️ الأول: فصل ${b.cls}`, b.r ? `🔴 ${pl(b.r, "طالب", "طلاب", "طالباً")} في خطر فيه` : null].filter(Boolean); }
  const I = []; const byC = {}; L.forEach(x => byC[x.cls] = (byC[x.cls] || 0) + 1); const top = Object.entries(byC).sort((a, b) => b[1] - a[1]);
  if (top.length > 1) I.push(`🏫 أكثر فصل: ${top[0][0]} (${ar(top[0][1])})`);
  const share = Math.round(L.length / Math.max(1, F.S.length) * 100); I.push(`📊 ${ar(share)}٪ من طلاب المدرسة`);
  const g = avg(L.map(x => x.gAvg)); if (g != null) I.push(`📝 متوسط درجاتهم ${ar(Math.round(g))}٪`);
  const dueN = L.filter(x => x.aaDue).length; if (dueN) I.push(`📂 ${pl(dueN, "طالب", "طلاب", "طالباً")} لهم إجراء غياب مستحق`);
  const rN = L.filter(x => x.lvl === "خطر").length; if (rN && !res.onlyRisk) I.push(`🔴 ${pl(rN, "منهم", "منهم", "منهم")} في الخطر`);
  return I.slice(0, 4);
}
const SUG = ["من غاب ٣ أيام فأكثر بدون عذر؟", "الطلاب في الخطر", "ضعاف القراءة في الصف الثاني", "أي الفصول أضعف في الدرجات؟", "من تراجع هذا الأسبوع؟", "من يستحق إجراء غياب ولم يُنفّذ؟", "أفضل ١٠ طلاب في الدرجات", "المتأخرون صباحاً أكثر من ٣ مرات"];
// 📋 أسئلة مَدار الجاهزة — مصنّفة (تُعرض في قائمة منسدلة)
const QG = [
  { ic: "🗓️", t: "الغياب", c: "#b91c1c", bg: "#fef2f2", q: ["من غاب ٣ أيام فأكثر بدون عذر؟", "من غاب ٥ أيام فأكثر بدون عذر؟", "غياب العام أكثر من ١٠ أيام", "من يستحق إجراء غياب ولم يُنفّذ؟", "الغياب بعذر أكثر من ٣ أيام"] },
  { ic: "🌅", t: "التأخر الصباحي", c: "#c2410c", bg: "#fff7ed", q: ["المتأخرون صباحاً أكثر من ٣ مرات", "المتأخرون صباحاً ٥ مرات فأكثر", "أكثر ١٠ طلاب تأخراً", "من تأخر وغاب بدون عذر؟"] },
  { ic: "📝", t: "الدرجات والتحصيل", c: "#1d4ed8", bg: "#eff6ff", q: ["أفضل ١٠ طلاب في الدرجات", "درجاتهم أقل من ٦٠", "ضعاف الدرجات في الصف الثالث", "من غاب ٣ أيام فأكثر بدون عذر ودرجاته ضعيفة"] },
  { ic: "📖", t: "القراءة ونافس", c: "#0f766e", bg: "#f0fdfa", q: ["ضعاف القراءة في الصف الأول", "ضعاف القراءة في الصف الثاني", "القراءة أقل من ٥٠", "نافس أقل من ٥٠"] },
  { ic: "🧭", t: "السلوك والمتابعة", c: "#7c3aed", bg: "#f5f3ff", q: ["الطلاب في الخطر", "طلاب المتابعة", "ملاحظات سلوكية أكثر من ٢", "من تراجع هذا الأسبوع؟", "من تحسن هذا الأسبوع؟"] },
  { ic: "🏫", t: "الفصول", c: "#a16207", bg: "#fefce8", q: ["أي الفصول أضعف في الدرجات؟", "أي الفصول أكثر غياباً؟", "أي الفصول أكثر خطراً؟", "مقارنة الفصول في القراءة"] },
];
const fmtV = (v, f) => v == null || v === "" ? "—" : typeof v === "number" ? (f === "trend" ? (v > 0 ? "▲ " : v < 0 ? "▼ " : "") + ar(Math.abs(v)) : ar(v) + (f && f.p ? "٪" : "")) : String(v);

const CSS = `.ask{direction:rtl;font-family:Tajawal,inherit;display:grid;gap:10px;color:#0f172a}
.ask-bar{display:flex;gap:8px;align-items:center;background:#fff;border-radius:18px;padding:6px 6px 6px 8px;box-shadow:0 12px 30px -14px rgba(8,26,51,.7);border:2px solid transparent;position:relative}
.ask-bar:focus-within{border-color:${GOLD}}.ask-bar input{flex:1;border:none;outline:none;font-family:inherit;font-size:16px;font-weight:800;color:#0f172a;background:transparent;min-width:0;padding:8px 4px}
.ask-ic{width:40px;height:40px;border-radius:13px;display:grid;place-items:center;font-size:20px;background:linear-gradient(135deg,${NAVY},#1e4b8f);color:#f5d77a;flex:none}
.ask-go{border:none;border-radius:13px;height:40px;padding:0 16px;font-family:inherit;font-weight:900;font-size:14.5px;cursor:pointer;background:linear-gradient(135deg,#f5d77a,${GOLD});color:${NAVY}}
.ask-mic{border:none;width:40px;height:40px;border-radius:13px;background:#f1f5f9;cursor:pointer;font-size:18px}.ask-mic.on{background:#fee2e2;animation:askp 1.2s infinite}@keyframes askp{50%{box-shadow:0 0 0 6px rgba(239,68,68,.2)}}
.ask-dd{border:1.5px solid #e2e8f0;height:40px;border-radius:13px;background:#f8fafc;cursor:pointer;font-family:inherit;font-weight:900;font-size:13.5px;color:${NAVY};padding:0 12px;white-space:nowrap}.ask-dd.on{background:${NAVY};color:#f5d77a;border-color:${NAVY}}
.ask-pan{background:#fff;border-radius:20px;padding:12px;box-shadow:0 18px 40px -20px rgba(8,26,51,.8);display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;animation:askin .25s ease both}
.ask-grp{border-radius:16px;padding:10px;display:grid;gap:6px;align-content:start}.ask-grp>b{font-size:14.5px;display:flex;gap:6px;align-items:center}
.ask-grp button{text-align:right;border:1px solid transparent;background:#fff;border-radius:11px;padding:7px 10px;font-family:inherit;font-weight:800;font-size:13px;color:#1e293b;cursor:pointer;transition:.15s}.ask-grp button:hover{transform:translateX(-3px);box-shadow:0 4px 12px -6px rgba(0,0,0,.25)}
.ask-sg{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px;max-width:100%}
@media(max-width:560px){.ask-bar{flex-wrap:wrap}.ask-bar input{flex:1 1 calc(100% - 52px)}}.ask-sg::-webkit-scrollbar{display:none}.ask-sg button{flex:none;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.12);color:#fff;border-radius:999px;padding:6px 12px;font-family:inherit;font-weight:800;font-size:12.5px;cursor:pointer;white-space:nowrap}
.ask-res{background:#fff;color:#0f172a;border-radius:22px;border:1px solid #e2e8f0;box-shadow:0 14px 32px -22px rgba(15,40,71,.6);overflow:hidden;animation:askin .35s ease both}@keyframes askin{from{opacity:0;transform:translateY(8px)}}
.ask-h{padding:14px 16px;background:linear-gradient(135deg,#fffbeb,#fff);border-bottom:1px solid #fde68a;display:flex;gap:12px;align-items:flex-start}
.ask-cnt{min-width:74px;border-radius:18px;background:linear-gradient(135deg,${NAVY},#1e4b8f);color:#f5d77a;text-align:center;padding:8px 6px;flex:none}.ask-cnt b{font-size:28px;display:block;line-height:1;color:#f5d77a}.ask-cnt span{font-size:11.5px;font-weight:800;color:#e2e8f0}
.ask-h .tt{font-size:18px;color:${NAVY};display:block;font-weight:900}.ask-h small{display:block;color:#64748b;font-weight:700;font-size:12.5px;margin-top:3px;line-height:1.6}
.ask-ins{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.ask-ins span{background:#fff;border:1px solid #fde68a;border-radius:999px;padding:3px 10px;font-size:12.5px;font-weight:800;color:#334155}
.ask-cl{display:flex;gap:6px;overflow-x:auto;padding:10px 14px;border-bottom:1px solid #f1f5f9;scrollbar-width:thin}
.ask-cl button{flex:none;border:1.5px solid #e2e8f0;background:#fff;border-radius:14px;padding:6px 10px;font-family:inherit;cursor:pointer;display:grid;gap:3px;min-width:84px;color:#334155;font-weight:800;font-size:12px}
.ask-cl button.on{border-color:${GOLD};background:#fffbeb}.ask-cl button b{font-size:17px;color:${NAVY}}.ask-cl i{display:block;height:5px;border-radius:9px;background:linear-gradient(90deg,${GOLD},#a16207)}
.ask-tb{overflow:auto;max-height:460px}.ask-tb table{width:100%;border-collapse:separate;border-spacing:0;font-size:13.5px;color:#0f172a}.ask-tb th{position:sticky;top:0;z-index:1;background:${NAVY};color:#fff;padding:9px 8px;font-weight:900;white-space:nowrap;cursor:pointer;font-size:13px}
.ask-tb td{padding:8px;border-bottom:1px solid #eef2f7;font-weight:800;text-align:center;color:#1e293b;background:#fff}.ask-tb tr:nth-child(even) td{background:#fafbfd}.ask-tb tr:hover td{background:#fff7d6}.ask-tb tbody tr{cursor:pointer}
.ask-nm{display:flex;align-items:center;gap:8px;text-align:right}.ask-av{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-weight:900;font-size:13px;flex:none;color:#fff}
.ask-nm b{display:block;color:${NAVY};font-size:13.5px}.ask-nm small{color:#64748b;font-weight:700;font-size:11.5px}
.ask-rk{display:flex;align-items:center;gap:6px;min-width:90px}.ask-rk i{flex:1;height:7px;border-radius:9px;background:#eef2f7;overflow:hidden;display:block}.ask-rk i em{display:block;height:100%;border-radius:9px}
.ask-act{display:flex;gap:6px;flex-wrap:wrap;padding:10px 14px;border-top:1px solid #f1f5f9;background:#fafbfd}.ask-act button{border:1.5px solid #cbd5e1;background:#fff;border-radius:12px;padding:7px 12px;font-family:inherit;font-weight:900;font-size:13px;cursor:pointer;color:${NAVY}}
.ask-lv{border-radius:999px;padding:2px 10px;font-size:12px;font-weight:900;white-space:nowrap}
.ask-ov{position:fixed;inset:0;z-index:9500;background:rgba(8,20,40,.55);display:flex;align-items:center;justify-content:center;padding:12px}
.ask-st{background:#fff;color:#0f172a;border-radius:24px;width:min(560px,100%);max-height:92vh;overflow:auto;box-shadow:0 30px 60px -20px rgba(0,0,0,.6);animation:askin .25s ease both}
.ask-st .hd{background:linear-gradient(135deg,${NAVY},#1e4b8f);color:#fff;padding:16px;display:flex;gap:10px;align-items:center}.ask-st .hd b{font-size:17px;color:#fff}
.ask-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:14px}.ask-tiles div{border-radius:14px;padding:10px 6px;text-align:center;border:1px solid #e2e8f0;background:#f8fafc}.ask-tiles b{display:block;font-size:22px;color:${NAVY}}.ask-tiles span{font-size:12px;font-weight:800;color:#475569}`;
const LVC = { "خطر": ["#fee2e2", "#b91c1c"], "متابعة": ["#fef3c7", "#b45309"], "مستقر": ["#dcfce7", "#15803d"] };

export function Ask({ api, me, go, compact }) {
  const [q, setQ] = useState(""); const [F, setF] = useState(null); const [ld, setLd] = useState(""); const [res, setRes] = useState(null); const [busy, setBusy] = useState(false); const [mic, setMic] = useState(false); const [stu, setStu] = useState(null); const [srt, setSrt] = useState(null); const [dd, setDd] = useState(false); const [cf, setCf] = useState("");
  const inp = useRef(null); const fP = useRef(null);
  const facts = () => { if (!fP.current) { setLd("⏳ جارٍ تحليل بيانات المدرسة…"); fP.current = api.loadFacts().then(R => { const x = buildFacts(R, api.cls); x.per = R.per || ""; setF(x); setLd(""); return x; }).catch(e => { fP.current = null; setLd("⚠️ تعذّر تحميل البيانات"); throw e; }); } return fP.current; };
  const ask = async (qq = q) => { qq = String(qq || "").trim(); if (!qq) return; setQ(qq); setBusy(true); setRes(null); setStu(null); setSrt(null); setDd(false); setCf("");
    try { const X = await facts(); let plan = null, via = "local";
      const lp = localPlan(qq); const simple = lp.filters.length || lp.sort.length;
      if (api.hash && api.ai !== false) { try { plan = await aiPlan(api.hash, qq, X.C.map(c => `${c.ck} = ${c.cls}`), X.per || "آخر ٣٠ يوماً"); via = "ai"; } catch { plan = null; } }
      if (!plan) plan = simple ? lp : { ...lp, entity: "students", filters: [{ f: "lvl", op: "=", v: "خطر" }], sort: [{ f: "risk", dir: "desc" }], explain: "لم أفهم السؤال بدقة — عرضت الطلاب في الخطر" };
      const r = runPlan(X, plan); r.onlyRisk = arr(plan.filters).some(f => f.f === "lvl"); setRes({ ...r, plan, via, q: qq, ins: insights(r, X) });
    } catch { setRes({ err: 1 }); } setBusy(false); };
  useEffect(() => { if (!compact) facts().catch(() => {}); }, []);
  const listen = () => { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { alert("الإدخال الصوتي غير مدعوم في هذا المتصفح — جرّب Chrome"); return; }
    const r = new SR(); r.lang = "ar-SA"; r.interimResults = true; setMic(true); r.onresult = e => { const t = [...e.results].map(x => x[0].transcript).join(" "); setQ(t); if (e.results[e.results.length - 1].isFinal) { setMic(false); ask(t); } }; r.onerror = () => setMic(false); r.onend = () => setMic(false); r.start(); };
  const rows = useMemo(() => { if (!res || !res.L) return []; const L0 = cf ? res.L.filter(x => x.cls === cf) : res.L; if (!srt) return L0; const k = res.FD[srt.f]; return L0.slice().sort((a, b) => { const x = a[srt.f], y = b[srt.f]; if (x == null) return 1; if (y == null) return -1; const d = k.k === "n" ? x - y : String(x).localeCompare(String(y), "ar"); return srt.dir === "desc" ? -d : d; }); }, [res, srt, cf]);
  const print = () => { const w = window.open("", "_blank"); if (!w) return; const C = res.cols;
    w.document.write(`<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${esc(res.plan.title || res.q)}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:12mm}body{font-family:Tajawal,Arial;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GOLD};padding-bottom:8px}.hd b{font-size:14px;color:${NAVY}}h1{text-align:center;color:${NAVY};font-size:21px;margin:14px 0 4px}.q{text-align:center;color:#64748b;font-weight:700;font-size:12.5px;margin-bottom:10px}table{width:100%;border-collapse:collapse;font-size:12.5px}th{background:${NAVY};color:#fff;padding:6px}td{border:1px solid #cbd5e1;padding:5px;text-align:center;font-weight:700}td.n{text-align:right}tr:nth-child(even) td{background:#f8fafc}.ins{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:6px 0 12px}.ins span{border:1px solid #e2e8f0;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:800}.ft{margin-top:22px;display:flex;justify-content:space-between;font-weight:800}</style></head><body>
      <div class="hd"><div><b>المملكة العربية السعودية — وزارة التعليم</b><br><b>${esc(api.school || "")}</b></div>${api.logo ? `<img src="${api.logo}" style="height:60px">` : ""}<div style="font-weight:800;font-size:12px">${new Date().toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" })}</div></div>
      <h1>${esc(res.plan.title || "نتيجة الاستعلام")}</h1><div class="q">السؤال: «${esc(res.q)}» — ${ar(res.L.length)} ${res.isC ? "فصل" : "طالب"}</div><div class="ins">${res.ins.map(x => `<span>${esc(x)}</span>`).join("")}</div>
      <table><tr><th>م</th>${C.map(c => `<th>${esc(res.FD[c].t)}</th>`).join("")}</tr>${rows.map((r, i) => `<tr><td>${ar(i + 1)}</td>${C.map((c, j) => `<td class="${j === 0 ? "n" : ""}">${esc(fmtV(r[c], c === "trend" ? "trend" : res.FD[c]))}</td>`).join("")}</tr>`).join("")}</table>
      <div class="ft"><span>الموجّه الطلابي: ............</span><span>وكيل المدرسة: ............</span><span>مدير المدرسة: ............</span></div><script>setTimeout(()=>print(),600)<\/script></body></html>`); w.document.close(); };
  const csv = () => { const C = res.cols; const t = "﻿" + [C.map(c => res.FD[c].t).join(","), ...rows.map(r => C.map(c => `"${String(r[c] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/csv;charset=utf-8" })); a.download = (res.plan.title || "نتيجة") + ".csv"; a.click(); };
  const absRel = res && res.plan && arr(res.plan.filters).some(f => ["absU", "absY", "aaDue", "late"].includes(f.f));
  const cBars = res && !res.isC && res.L.length > 1 ? (() => { const m = {}; res.L.forEach(x => m[x.cls] = (m[x.cls] || 0) + 1); const E = Object.entries(m).sort((a, b) => String(a[0]).localeCompare(String(b[0]))); const mx = Math.max(...E.map(e => e[1])); return E.length > 1 ? { E, mx } : null; })() : null;
  const AVC = ["#1e4b8f", "#0f766e", "#7c3aed", "#b45309", "#be123c", "#0369a1"];
  const cell = (r, c) => { const v = r[c];
    if (c === "name") return <div className="ask-nm"><span className="ask-av" style={{ background: AVC[String(v || "").length % AVC.length] }}>{String(v || "؟").trim()[0]}</span><div><b>{v}</b>{!res.cols.includes("cls") && r.cls ? <small>{r.cls}</small> : null}</div></div>;
    if (c === "lvl" && v) return <span className="ask-lv" style={{ background: LVC[v][0], color: LVC[v][1] }}>{v === "خطر" ? "🔴" : v === "متابعة" ? "🟡" : "🟢"} {v}</span>;
    if (c === "risk" && v != null) { const col = v >= 60 ? "#dc2626" : v >= 35 ? "#d97706" : "#16a34a"; return <div className="ask-rk"><i><em style={{ width: `${Math.min(100, v)}%`, background: col }} /></i><b style={{ color: col, minWidth: 24 }}>{ar(v)}</b></div>; }
    if (c === "trend" && v != null) return <span style={{ color: v > 0 ? "#dc2626" : v < 0 ? "#16a34a" : "#64748b" }}>{fmtV(v, "trend")}</span>;
    if (c === "why") return <span style={{ fontSize: 12, color: "#475569", fontWeight: 700 }}>{v || "—"}</span>;
    if (c === "aaDue" && v) return <span className="ask-lv" style={{ background: "#fef3c7", color: "#92400e" }}>📂 {v}</span>;
    if (["absU", "absY", "late", "beh"].includes(c) && typeof v === "number" && v > 0) return <span className="ask-lv" style={{ background: c === "late" ? "#ffedd5" : c === "beh" ? "#ede9fe" : "#fee2e2", color: c === "late" ? "#c2410c" : c === "beh" ? "#6d28d9" : "#b91c1c", fontSize: 13.5 }}>{ar(v)}</span>;
    return fmtV(v, res.FD[c]); };
  const cols = res && !res.err ? (res.cols.includes("name") ? res.cols : res.cols) : [];
  return <div className="ask"><style>{CSS}</style>
    <div className="ask-bar"><span className="ask-ic">✨</span><input ref={inp} value={q} placeholder="اسأل مَدار… مثال: من غاب ٣ أيام وانخفضت درجاته؟" onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && ask()} onFocus={() => facts().catch(() => {})} />
      <button className={`ask-dd ${dd ? "on" : ""}`} onClick={() => setDd(v => !v)}>📋 أسئلة جاهزة {dd ? "▴" : "▾"}</button>
      <button className={`ask-mic ${mic ? "on" : ""}`} title="اسأل بصوتك" onClick={listen}>🎙️</button><button className="ask-go" disabled={busy} onClick={() => ask()}>{busy ? "⏳" : "اسأل"}</button></div>
    {dd && <div className="ask-pan">{QG.map(g => <div key={g.t} className="ask-grp" style={{ background: g.bg }}><b style={{ color: g.c }}><span style={{ fontSize: 18 }}>{g.ic}</span>{g.t}</b>{g.q.map(x => <button key={x} style={{ borderColor: g.c + "22" }} onClick={() => ask(x)}>{x}</button>)}</div>)}</div>}
    {!res && !busy && !dd && <div className="ask-sg">{SUG.map(s => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div>}
    {(ld || busy) && <div style={{ color: "#e2e8f0", fontWeight: 800, fontSize: 13 }}>{busy ? "✨ أحلّل سؤالك وبيانات المدرسة…" : ld}</div>}
    {res && res.err && <div className="ask-res" style={{ padding: 16, fontWeight: 800, color: "#b91c1c" }}>⚠️ تعذّر تنفيذ السؤال — تحقق من الاتصال وأعد المحاولة</div>}
    {res && !res.err && <div className="ask-res">
      <div className="ask-h"><div className="ask-cnt"><b>{ar(res.L.length)}</b><span>{res.isC ? "فصل" : "طالب"}</span></div>
        <div style={{ flex: 1, minWidth: 0 }}><span className="tt">{res.L.length ? (res.plan.title || res.q) : "لا توجد نتائج مطابقة 🌟"}</span>
          <small>{res.plan.explain || describe(res.plan)}{F && F.per ? ` • البيانات: ${F.per}` : ""} • {res.via === "ai" ? "✨ فُهم بالذكاء الاصطناعي" : "⚡ فُهم محلياً"}</small>
          {res.ins.length > 0 && <div className="ask-ins">{res.ins.map(x => <span key={x}>{x}</span>)}</div>}</div>
        <button onClick={() => { setRes(null); setQ(""); inp.current && inp.current.focus(); }} title="إغلاق" style={{ border: "none", background: "#f1f5f9", color: "#334155", borderRadius: 10, width: 34, height: 34, cursor: "pointer", fontWeight: 900, flex: "none" }}>✕</button></div>
      {cBars && <div className="ask-cl"><button className={!cf ? "on" : ""} onClick={() => setCf("")}><span>كل الفصول</span><b>{ar(res.L.length)}</b><i style={{ width: "100%" }} /></button>{cBars.E.map(([c, n]) => <button key={c} className={cf === c ? "on" : ""} onClick={() => setCf(cf === c ? "" : c)}><span>{c}</span><b>{ar(n)}</b><i style={{ width: `${Math.max(12, n / cBars.mx * 100)}%` }} /></button>)}</div>}
      {res.L.length > 0 && <div className="ask-tb"><table><thead><tr><th style={{ width: 36 }}>م</th>{cols.map(c => <th key={c} onClick={() => setSrt(s => ({ f: c, dir: s && s.f === c && s.dir === "desc" ? "asc" : "desc" }))}>{res.FD[c].t}{srt && srt.f === c ? (srt.dir === "desc" ? " ▼" : " ▲") : " ⇅"}</th>)}</tr></thead>
        <tbody>{rows.slice(0, 300).map((r, i) => <tr key={r.sid || r.ck || i} onClick={() => !res.isC && setStu(r)}><td style={{ color: "#94a3b8", fontSize: 12 }}>{ar(i + 1)}</td>{cols.map(c => <td key={c} style={c === "name" || c === "why" ? { textAlign: "right" } : null}>{cell(r, c)}</td>)}</tr>)}</tbody></table>
        {rows.length > 300 && <div style={{ padding: 8, textAlign: "center", fontSize: 12, fontWeight: 800, color: "#64748b" }}>يُعرض أول ٣٠٠ — اطبع أو صدّر لرؤية الكل</div>}</div>}
      {res.L.length > 0 && <div className="ask-act"><button onClick={print}>🖨️ طباعة بالترويسة</button><button onClick={csv}>📥 تصدير Excel</button>{go && <button onClick={() => go("command")}>🧭 مركز القيادة</button>}{go && absRel && <button onClick={() => go("absaction")}>📂 إجراءات معالجة الغياب</button>}<span style={{ marginInlineStart: "auto", fontSize: 12, fontWeight: 800, color: "#64748b", alignSelf: "center" }}>اضغط على الطالب لعرض ملفه</span></div>}
    </div>}
    {stu && <div className="ask-ov" onClick={() => setStu(null)}><div className="ask-st" onClick={e => e.stopPropagation()}>
      <div className="hd"><span className="ask-av" style={{ width: 44, height: 44, fontSize: 19, background: GOLD, color: NAVY }}>{String(stu.name || "؟").trim()[0]}</span><div style={{ flex: 1 }}><b>{stu.name}</b><div style={{ fontSize: 13, fontWeight: 700, color: "#cbd5e1" }}>{stu.cls}</div></div>{stu.lvl && <span className="ask-lv" style={{ background: LVC[stu.lvl][0], color: LVC[stu.lvl][1], fontSize: 13 }}>{stu.lvl} • {ar(stu.risk)}</span>}<button onClick={() => setStu(null)} style={{ border: "none", background: "rgba(255,255,255,.15)", color: "#fff", borderRadius: 10, width: 32, height: 32, cursor: "pointer", fontWeight: 900 }}>✕</button></div>
      <div className="ask-tiles">{[["🗓️", "غياب بلا عذر", stu.absU, "#b91c1c"], ["📅", "غياب العام", stu.absY, "#9d174d"], ["🌅", "تأخر", stu.late, "#c2410c"], ["🧭", "ملاحظات", stu.beh, "#6d28d9"], ["📝", "الدرجات", stu.gAvg != null ? ar(stu.gAvg) + "٪" : null, "#1d4ed8"], ["📖", "القراءة", stu.read, "#0f766e"]].map(([ic, l, v, c]) => <div key={l} style={{ borderTop: `4px solid ${c}` }}><span>{ic} {l}</span><b style={{ color: v ? c : "#94a3b8" }}>{v == null || v === "" ? "—" : typeof v === "number" ? ar(v) : v}</b></div>)}</div>
      <div style={{ padding: "0 14px 14px", display: "grid", gap: 8 }}>
        {stu.nafs != null && <div style={{ fontWeight: 800, fontSize: 13, color: "#334155" }}>🎯 نافس: {ar(stu.nafs)}٪{stu.gWeak ? ` • أضعف مادة: ${stu.gWeak}` : ""}</div>}
        {stu.why && <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 12, padding: "8px 10px", fontSize: 13, fontWeight: 800, color: "#9a3412" }}>⚠️ {stu.why}</div>}
        {stu.aaDue && <div style={{ background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 12, padding: "8px 10px", fontSize: 13, fontWeight: 900, color: "#92400e" }}>📂 إجراء مستحق: {stu.aaDue}</div>}
        {go && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="ask-go" style={{ height: 38, fontSize: 13.5 }} onClick={() => go("command")}>🧭 ملفه في مركز القيادة</button>{(stu.absU > 0 || stu.aaDue) && <button className="ask-go" style={{ height: 38, fontSize: 13.5, background: "#fff", border: "1.5px solid #cbd5e1" }} onClick={() => go("absaction")}>📂 إجراءات الغياب</button>}</div>}</div>
    </div></div>}
  </div>;
}
