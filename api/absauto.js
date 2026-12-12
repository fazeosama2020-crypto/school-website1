// 🤖 الغياب الآلي والتحقق من الأعذار — المسار /api/absauto
// يستدعيه GitHub Actions كل ٥ دقائق خلال الدوام (مع /api/cron)، ويستدعيه الموقع من صفحة «الغياب الآلي» (تشغيل الآن / رسالة تجريبية)
// ١) الأعذار الجديدة (بوابة ولي الأمر + بوابة الأعذار): يقرأ Claude المرفق ويصنّفه
//    • رسمي ← يُقبل العذر ويتحول الغياب إلى «بعذر» تلقائياً (school-absx) ويُشعر ولي الأمر
//    • غير رسمي ← يُرفض ويبقى الغياب بدون عذر، وتصل ولي الأمر رسالة تنبيه
//    • غير واضح ← يبقى «قيد المراجعة» للوكيل مع ملاحظة الذكاء الاصطناعي
// ٢) بعد وقت الإرسال المحدد: كل غائب اليوم ليس له عذر مقبول (ولا عذر ينتظر المراجعة) تصل ولي أمره رسالة غياب مرة واحدة
// الإعدادات: school-absauto-cfg • السجل: school-absauto-log/{يوم}/{sid} • قرارات الأعذار: school-absauto-ai/{مفتاح}
// جوالات أولياء الأمور: school-gph/{sid} = {ph, n, src, at}
// المفاتيح في Vercel: ANTHROPIC_API_KEY • SMS_API_KEY • SMS_SENDER • VAPID_PRIVATE_KEY (موجودة مسبقاً) • CRON_KEY (اختياري)
const { sendTo, fbGet, fbPatch, ksa } = require("./_pushcore.js");
const ALLOWED = ["https://school-website1-sigma.vercel.app"];
const MODELS = (process.env.AI_MODEL ? [process.env.AI_MODEL] : []).concat(["claude-sonnet-5-5", "claude-sonnet-4-5"]);
const BY = "التحقق الآلي";
const DEF = {
  on: false, at: "09:30", until: "13:30", sms: true, push: true, ai: true, rej: true, maxAi: 3, maxSms: 40,
  school: "متوسطة الأمير عبدالمجيد الأولى",
  msgU: "ولي أمر الطالب {الطالب}: نفيدكم بغياب ابنكم اليوم {اليوم} {التاريخ} دون عذر. نأمل رفع العذر الرسمي عبر موقع المدرسة خلال ٣ أيام. {المدرسة}",
  msgX: "ولي أمر الطالب {الطالب}: لم يُقبل العذر المرفوع عن غياب {اليوم} {التاريخ} لأنه غير رسمي، ويبقى الغياب بدون عذر. يُقبل تقرير طبي أو مستند من جهة رسمية. {المدرسة}"
};
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => (Array.isArray(v) ? v.filter(Boolean) : v && typeof v === "object" ? Object.values(v).filter(Boolean) : []);
const pad = n => String(n).padStart(2, "0");
const kd = d => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
const dt = k => new Date(k + "T12:00:00Z");
const wd = k => dt(k).getUTCDay();
const hij = k => { try { return dt(k).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).replace(/\s*هـ\s*$/, "") + "هـ"; } catch { return k; } };
const dayN = k => ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"][wd(k)];
const toMin = t => { const m = String(t || "").match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
const first2 = s => { const w = String(s || "").trim().split(/\s+/); return w.length > 2 ? `${w[0]} ${w[w.length - 1]}` : String(s || "").trim(); };
const fill = (t, o) => String(t || "").replace(/\{(الطالب|اليوم|التاريخ|المدرسة|الفصل)\}/g, (_, k) => o[k] || "").replace(/\s{2,}/g, " ").trim();
// تاريخ عذر بوابة الأعذار (dd/mm/yyyy أو yyyy-mm-dd) ← yyyy-mm-dd
const lgIso = s => { const m = String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).match(/(\d{1,4})[\/\-.](\d{1,2})[\/\-.](\d{1,4})/); if (!m) return ""; let [, a, b, c] = m; if (a.length === 4) return `${a}-${pad(b)}-${pad(c)}`; if (c.length === 4) return `${c}-${pad(b)}-${pad(a)}`; return ""; };
// أيام الدوام (الأحد–الخميس) من..إلى
const daysOf = (f, t) => { const o = []; if (!f) return o; const e = t && t >= f ? t : f; const d = dt(f); for (let i = 0; i < 60; i++) { const k = kd(d); if (k > e) break; if (wd(k) < 5) o.push(k); d.setUTCDate(d.getUTCDate() + 1); } return o; };
const isDone = (done, k) => { const d = done[k]; return !!d && !(d.err && Date.now() - (+d.at || 0) > 3600e3); };
const normPh = p => { let n = String(p || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g, ""); if (n.startsWith("00966")) n = n.slice(2); if (n.startsWith("05") && n.length === 10) n = "966" + n.slice(1); else if (n.startsWith("5") && n.length === 9) n = "966" + n; return /^9665\d{8}$/.test(n) ? n : ""; };

// ── الرسائل النصية (موبايل.نت — نفس مزوّد /api/send-sms) ──
async function sms(number, message) {
  const key = process.env.SMS_API_KEY; if (!key) return { ok: false, e: "لم يُضبط SMS_API_KEY" };
  const n = normPh(number); if (!n) return { ok: false, e: "رقم غير صالح" };
  try {
    const r = await fetch("https://app.mobile.net.sa/api/v1/send", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
      body: JSON.stringify({ number: n, senderName: process.env.SMS_SENDER || "School1", sendAtOption: "NOW", messageBody: message, allow_duplicate: true }) });
    const t = await r.text(); return { ok: r.status === 200 || r.status === 201, e: r.status === 200 || r.status === 201 ? "" : t.slice(0, 160) };
  } catch (e) { return { ok: false, e: e.message }; }
}
const push = async (sid, title, body) => { try { const r = await sendTo({ uids: ["s_" + sid] }, { title, body, url: "/#parent", urlS: "/#parent", tag: "absauto-" + sid, urgent: true, by: BY }); return !!(r && r.sent); } catch { return false; } };

// ── تصنيف العذر بالذكاء الاصطناعي ──
const SYS = "أنت مدقق أعذار غياب في مدرسة حكومية بالمملكة العربية السعودية. تفحص المستند المرفق وتحدد هل هو عذر رسمي يُقبل نظاماً. تجيب بـ JSON فقط دون أي نص آخر.";
const RULES = `العذر «رسمي» (official) فقط إذا كان صادراً من جهة معتمدة ويظهر فيه اسم الجهة، مثل:
- إجازة مرضية أو تقرير طبي أو إثبات مراجعة من مستشفى أو مركز صحي أو عيادة مرخصة، أو من منصة «صحتي»/«سِحة» أو منصات وزارة الصحة.
- خطاب أو مستند من جهة حكومية (محكمة، أحوال مدنية، جوازات، جهة أمنية، إمارة…)، أو شهادة وفاة، أو موعد رسمي موثّق.
ويُشترط أن يكون اسم الطالب في المستند مطابقاً (يكفي الاسم الأول واسم العائلة)، وأن يشمل تاريخ المستند يوم الغياب (يوم المراجعة نفسه أو ضمن مدة الإجازة المرضية).
العذر «غير رسمي» (unofficial): ورقة أو رسالة من ولي الأمر، كتابة يدوية، لقطة محادثة، صورة دواء أو وصفة صيدلية دون جهة، صورة لا علاقة لها، أو مستند رسمي لشخص آخر أو ليوم آخر واضح.
«غير واضح» (unclear): صورة مقطوعة أو غير مقروءة، أو لا يمكن التحقق من الاسم أو التاريخ، أو شك في صحة المستند.
لا تخمّن: إن لم تكن متأكداً فاختر unclear.
أعد JSON بهذا الشكل فقط:
{"v":"official|unofficial|unclear","doc":"نوع المستند باختصار","issuer":"الجهة المصدرة أو فارغ","name_ok":true|false|null,"date_ok":true|false|null,"conf":0.0-1.0,"why":"سبب موجز بالعربية في جملة واحدة"}`;
async function classify(x) {
  const key = process.env.ANTHROPIC_API_KEY; if (!key) return { v: "unclear", why: "لم يُضبط ANTHROPIC_API_KEY", err: 1 };
  const m = String(x.att || "").match(/^data:([^;]+);base64,(.+)$/);
  if (!m) return { v: "unofficial", doc: "نص دون مستند", why: "لم يُرفق مستند رسمي؛ العذر نص مكتوب من ولي الأمر فقط" };
  const mt = m[1].toLowerCase(), data = m[2];
  if (data.length > 6.6e6) return { v: "unclear", why: "حجم المرفق كبير جداً للفحص الآلي" };
  let block;
  if (mt === "application/pdf") block = { type: "document", source: { type: "base64", media_type: "application/pdf", data } };
  else if (/^image\/(jpeg|jpg|png|gif|webp)$/.test(mt)) block = { type: "image", source: { type: "base64", media_type: mt === "image/jpg" ? "image/jpeg" : mt, data } };
  else return { v: "unclear", why: "صيغة المرفق لا تُقرأ آلياً (" + mt + ")" };
  const ds = x.days.map(k => `${dayN(k)} ${hij(k)} (${k})`).join("، ");
  const text = `${RULES}\n\nبيانات العذر:\n- اسم الطالب: ${x.name}\n- يوم/أيام الغياب: ${ds}\n- السبب الذي ذكره ولي الأمر: ${x.type || "—"}${x.text ? " — " + String(x.text).slice(0, 300) : ""}\n- تاريخ اليوم: ${ksa().slice(0, 10)}`;
  let err = "";
  for (const model of MODELS) {
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model, max_tokens: 400, system: SYS, messages: [{ role: "user", content: [block, { type: "text", text }] }] }) });
      if (!r.ok) { err = await r.text(); if (/not_found|model/i.test(err)) continue; break; }
      const j = await r.json(); const out = (j.content || []).map(c => c.text || "").join("");
      const js = JSON.parse((out.match(/\{[\s\S]*\}/) || ["{}"])[0]);
      let v = ["official", "unofficial", "unclear"].includes(js.v) ? js.v : "unclear";
      if (v === "official" && (+js.conf < 0.75 || js.name_ok === false || js.date_ok === false)) v = js.name_ok === false || js.date_ok === false ? "unofficial" : "unclear";
      return { v, doc: String(js.doc || "").slice(0, 80), issuer: String(js.issuer || "").slice(0, 80), conf: +js.conf || 0, why: String(js.why || "").slice(0, 220), model };
    } catch (e) { err = e.message; }
  }
  let msg = err; try { msg = JSON.parse(err).error.message; } catch {}
  return { v: "unclear", why: "تعذّر الفحص الآلي: " + String(msg).slice(0, 140), err: 1 };
}

// ── الأعذار المنتظرة من المصدرين ──
// بوابة ولي الأمر: الفهرس الخفيف school-pinbox-idx يحوي الأعذار المنتظرة دون صورها
async function pendingExcuses(done) {
  const out = []; const idx = obj(await fbGet("school-pinbox-idx"));
  for (const [id, v] of Object.entries(idx)) if (v && v.k === "exc" && (!v.st || v.st === "new") && !isDone(done, "p" + id)) out.push({ src: "p", id, key: "p" + id });
  return out;
}
// بوابة الأعذار (#excuses): المفاتيح فقط (دون الصور) ثم كل عذر على حدة
async function shallow(p) { try { const r = await fetch(`https://school-faza-default-rtdb.firebaseio.com/school/${p}.json?shallow=true`); return obj(await r.json()); } catch { return {}; } }
async function pendingLegacy(done) {
  const Y = +ksa().slice(0, 4); const out = []; const since = Date.now() - 20 * 864e5;
  for (const y of [Y, Y - 1]) { const ks = await shallow(`school-excuses-${y}`); Object.keys(ks).forEach(id => { if (+id > since && !isDone(done, "l" + id)) out.push({ src: "l", id, y, key: "l" + id }); }); }
  return out;
}

async function decide(e, C, log) {
  // تحميل العذر كاملاً
  let x, path;
  if (e.src === "p") { path = `school-pexcuses/${e.id}`; const r = obj(await fbGet(path)); if (!r.id || (r.status && r.status !== "new")) return { skip: 1 };
    x = { sid: r.sid, name: r.sname, ck: r.ck, days: daysOf(r.from, r.to), type: r.type, text: r.text, att: r.img, phone: "", raw: r }; }
  else { path = `school-excuses-${e.y}/${e.id}`; const r = obj(await fbGet(path)); if (!r.id || (r.status && r.status !== "قيد المراجعة")) return { skip: 1 }; const dk = lgIso(r.absenceDateM);
    x = { sid: r.studentId, name: r.studentName, ck: "", cls: r.className, days: dk ? [dk] : [], type: r.reasonCat, text: r.reason, att: r.excuseType === "text" ? "" : r.fileData, phone: r.parentPhone, raw: r }; }
  if (!x.sid || !x.days.length) return { skip: 1 };
  const R = await classify(x); const now = Date.now();
  const P = { [`school-absauto-ai/${e.key}`]: { v: R.v, doc: R.doc || "", issuer: R.issuer || "", why: R.why || "", conf: R.conf || 0, sid: x.sid, n: x.name || "", d: x.days, src: e.src, path, at: now, ...(R.err ? { err: 1 } : {}) } };
  const g0 = obj(await fbGet(`school-gph/${x.sid}`)); // الرقم المسجّل مسبقاً (استيراد/يدوي) لا يُستبدل، ويُحفظ رقم العذر لمن لا رقم له
  if (!g0.ph && normPh(x.phone)) P[`school-gph/${x.sid}`] = { ph: normPh(x.phone), n: x.name || "", src: "exc", at: now };
  const ok = R.v === "official", no = R.v === "unofficial" && C.rej;
  if (ok || no) {
    const reply = ok ? `✅ قُبل العذر آلياً — ${R.doc || "مستند رسمي"}${R.issuer ? " من " + R.issuer : ""}` : `❌ لم يُقبل: ${R.why || "العذر غير رسمي"}. يُقبل تقرير طبي أو مستند من جهة رسمية.`;
    if (e.src === "p") { const mid = "m" + now.toString(36); Object.assign(P, { [`${path}/status`]: ok ? "ok" : "no", [`${path}/by`]: BY, [`${path}/reply`]: reply, [`${path}/replyBy`]: BY, [`${path}/sAt`]: now, [`${path}/msgs/${mid}`]: { who: "s", by: BY, t: reply, at: now }, [`school-pinbox-idx/${e.id}`]: null }); }
    else Object.assign(P, { [`${path}/status`]: ok ? "مقبول" : "مرفوض", [`${path}/adminReply`]: reply, [`${path}/adminReplyAt`]: new Date(now + 3 * 3600e3).toISOString().slice(0, 10), [`${path}/replyBy`]: BY });
    if (ok) { const eid = e.src === "p" ? e.id : "L" + e.id; const cur = await Promise.all(x.days.map(k => fbGet(`school-absx/${k}/${x.sid}`)));
      x.days.forEach((k, i) => { const c = obj(cur[i]); if (c.src === "man") return; P[`school-absx/${k}/${x.sid}`] = { s: "e", src: "exc", eid, by: BY, at: now }; }); }
  } else P[`${path}/aiNote`] = `🤖 ${R.v === "unclear" ? "يحتاج مراجعة" : "غير رسمي"}: ${R.why || ""}`;
  await fbPatch(P);
  // الإشعارات
  const dd = x.days[0]; const o = { "الطالب": first2(x.name), "اليوم": dayN(dd), "التاريخ": hij(dd), "المدرسة": C.school };
  if (ok) { if (C.push) await push(x.sid, "✅ قُبل عذر الغياب", `${first2(x.name)} — ${dayN(dd)} ${hij(dd)} • احتُسب الغياب بعذر`); }
  else if (no) {
    const ph = normPh(g0.ph) || normPh(x.phone); const msg = fill(C.msgX, o); let s = null, p = false;
    if (C.sms && ph) s = await sms(ph, msg); if (C.push) p = await push(x.sid, "❌ لم يُقبل عذر الغياب", msg);
    await fbPatch({ [`school-absauto-ai/${e.key}/sent`]: { sms: s ? (s.ok ? 1 : 0) : -1, push: p ? 1 : 0, e: s && s.e ? s.e : "" } });
  }
  log.push({ ex: e.key, v: R.v });
  return R;
}

// ── رسائل الغياب اليومية ──
async function absentAlerts(C, dk, log, force) {
  const nowM = toMin(ksa().slice(11, 16));
  if (!force && (nowM < toMin(C.at) || nowM > toMin(C.until || "13:30"))) return { skip: "time" };
  const [att, absx, sent, gph, ai] = await Promise.all([fbGet(`school-mattend/${dk}`), fbGet(`school-absx/${dk}`), fbGet(`school-absauto-log/${dk}`), fbGet("school-gph"), fbGet("school-absauto-ai")]);
  if (!att) return { skip: "noatt" };
  const X = obj(absx), S = obj(sent), G = obj(gph);
  // أعذار غير واضحة تنتظر الوكيل لهذا اليوم ← لا تُرسل رسالة حتى يُبت فيها
  // وأعذار رُفضت آلياً لهذا اليوم ← وصلت ولي الأمر رسالة الرفض فلا تتكرر الرسالة
  const hold = new Set(), rej = new Set();
  for (const r of Object.values(obj(ai))) { if (!r || !r.sid || !arr(r.d).includes(dk)) continue;
    if (r.v === "unofficial" && r.sent) rej.add(String(r.sid));
    else if (r.v === "unclear" && !obj(X[r.sid]).s) { const st = await fbGet(`${r.path}/status`); if (!st || st === "new" || st === "قيد المراجعة") hold.add(String(r.sid)); } }
  const list = []; Object.entries(obj(att)).forEach(([ck, r]) => arr(obj(r).absent).forEach(a => { if (a && a.id) list.push({ sid: String(a.id), name: a.name || "", ck }); }));
  let n = 0; const P = {};
  for (const s of list) {
    if (S[s.sid] || obj(X[s.sid]).s === "e") continue;
    if (hold.has(s.sid) || rej.has(s.sid)) continue;
    if (n >= (+C.maxSms || 40)) break; n++;
    const ph = normPh(obj(G[s.sid]).ph); const o = { "الطالب": first2(s.name), "اليوم": dayN(dk), "التاريخ": hij(dk), "المدرسة": C.school, "الفصل": s.ck };
    const msg = fill(C.msgU, o); let r = null, p = false;
    if (C.sms && ph) r = await sms(ph, msg); if (C.push) p = await push(s.sid, "🔔 غياب ابنكم اليوم", msg);
    P[`school-absauto-log/${dk}/${s.sid}`] = { n: s.name, ck: s.ck, ph: ph ? ph.slice(-4) : "", sms: r ? (r.ok ? 1 : 0) : (ph ? -1 : -2), push: p ? 1 : 0, e: r && r.e ? r.e : "", at: ksa().slice(11, 16) };
  }
  if (Object.keys(P).length) await fbPatch(P);
  log.push({ alerts: n, absent: list.length, hold: hold.size });
  return { alerts: n };
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin || "";
  if (ALLOWED.includes(origin)) res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS"); res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  const site = req.method === "POST" && ALLOWED.includes(origin);
  if (!site && process.env.CRON_KEY && (req.query || {}).key !== process.env.CRON_KEY) return res.status(401).json({ ok: false });
  const t0 = Date.now(); const log = [];
  try {
    const C = { ...DEF, ...obj(await fbGet("school-absauto-cfg")) }; const b = site ? obj(req.body) : {};
    if (b.act === "test") { const r = await sms(b.ph, fill(C.msgU, { "الطالب": "تجريبي", "اليوم": dayN(ksa().slice(0, 10)), "التاريخ": hij(ksa().slice(0, 10)), "المدرسة": C.school })); return res.status(200).json({ ok: r.ok, msg: r.ok ? "✅ أُرسلت الرسالة التجريبية" : "تعذّر الإرسال: " + r.e }); }
    if (!C.on && b.act !== "run") return res.status(200).json({ ok: true, skip: "off" });
    const dk = ksa().slice(0, 10);
    if (wd(dk) > 4 && b.act !== "run") return res.status(200).json({ ok: true, skip: "weekend" });
    // ١) الأعذار
    if (C.ai) { const done = obj(await fbGet("school-absauto-ai")); const Q = [...(await pendingExcuses(done)), ...(await pendingLegacy(done))];
      let k = 0; for (const e of Q) { if (k >= (+C.maxAi || 3) || Date.now() - t0 > 35e3) break; const r = await decide(e, C, log); if (r && r.skip) { await fbPatch({ [`school-absauto-ai/${e.key}`]: { v: "skip", at: Date.now() } }); continue; } k++; } }
    // ٢) رسائل الغياب
    const A = Date.now() - t0 < 45e3 ? await absentAlerts(C, dk, log, b.act === "run") : { skip: "time-budget" };
    await fbPatch({ "school-absauto-run": { at: ksa().slice(0, 16).replace("T", " "), log: JSON.stringify(log).slice(0, 400) } });
    return res.status(200).json({ ok: true, log, alerts: A });
  } catch (e) { return res.status(500).json({ ok: false, msg: e.message, log }); }
};
