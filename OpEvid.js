// ═══════════════════════════════════════════════════════════════════════
// 🎯 شواهد برامج الخطة التشغيلية — مولّدات إضافية تقرأ سجلات الموقع الفعلية
//   أرقام مجمّعة فقط: لا تُدرج أسماء الطلاب ولا أرقام هوياتهم
//   تُدمج في EvSite (EV_B) وتظهر في «شواهد الموقع» داخل كل برنامج
// ═══════════════════════════════════════════════════════════════════════
export function mkOpEv({ kpis, bars, cols, table, chip, ar, esc, obj, arr, pct, fx, hij, hijS, kOf, LV }) {
  const isK = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ""));
  const rd = t => `<div class="eg-rd"><b>📌 القراءة والتحليل:</b> ${t}</div>`;
  const note = t => `<div class="eg-ind">${t}</div>`;
  const R = (v, hi, mid) => (v == null ? "info" : v >= hi ? "ok" : v >= mid ? "mid" : "low");
  // تمييز العدد: ٣–١٠ جمع، وما سواه مفرد منصوب
  const pn = (n, pl, sg) => `${ar(n)} ${n >= 3 && n <= 10 ? pl : sg}`;
  const avg = L => (L.length ? Math.round(L.reduce((s, x) => s + x, 0) / L.length * 10) / 10 : null);
  const inR = (k, f, t) => !k || (k >= f && k <= t);

  const MX = 11;
  // ── بطاقات البرامج والمسابقات المعتمدة من رائد النشاط ──
  const cards = (ic, t, re, win, read) => ({
    ic, t,
    async run(A, f, t2) {
      const a = win[0] > f ? win[0] : f, b = win[1] < t2 ? win[1] : t2;
      const L = arr(await A.maGet("school-actcards")).filter(c => c && c.title && re.test(String(c.title))).map(c => { const F = obj(c.f); const s = F.sDate; const e = isK(F.eDate) && F.eDate >= s ? F.eDate : s; return { t: String(c.title).trim(), ty: c.t === "comp" ? "مسابقة" : "برنامج", s, e, F }; })
        .filter(c => isK(c.s) && c.s <= b && c.e >= a).sort((x, y) => x.s.localeCompare(y.s));
      if (!L.length) return { empty: 1 };
      const all = L.filter(c => /جميع/.test(String(c.F.grade || ""))); const done = L.filter(c => c.e < t2).length; const tch = new Set(L.map(c => String(c.F.teacher || "").trim()).filter(x => x && !/جميع|إدارة/.test(x))).size;
      const fl = {}; L.forEach(c => { const k = String(c.F.field || "").replace(/^\s*ال/, "").replace(/[ـ]/g, "").trim() || "أخرى"; const g = /مواطن/.test(k) ? "المواطنة والحياة" : /رياض|صح/.test(k) ? "الرياضة والصحة" : /علوم|تقني/.test(k) ? "العلوم والتقنية" : /ثقاف|فنون/.test(k) ? "الثقافة والفنون" : /مناسب|يام/.test(k) ? "الأيام والمناسبات" : /كشف/.test(k) ? "النشاط الكشفي" : /لا ?صف|اصطفاف/.test(k) ? "الإذاعة والفترات اللاصفية" : "أخرى"; fl[g] = (fl[g] || 0) + 1; });
      const body = kpis([[ar(L.length), "برنامجاً ومسابقة موثقة"], [ar(done), "انتهى تنفيذها", "#15803d"], [ar(all.length), "شملت جميع الصفوف", "#0e7490"], [ar(tch), "معلماً منفّذاً", "#c9a227"]])
        + bars("توزيع البرامج حسب المجال", Object.entries(fl).sort((x, y) => y[1] - x[1]).map(([k, v]) => [k, v]))
        + table("بيان البرامج المنفذة كما وردت في بطاقات رائد النشاط", ["البرنامج", "النوع", "الفئة", "المنفّذ", "المشاركون", "الفترة"], L.slice(0, MX).map(c => [`<b>${esc(c.t)}</b>`, c.ty, esc(c.F.grade || "—"), esc(c.F.teacher || "—"), c.F.nPart ? ar(c.F.nPart) : "—", `${hijS(c.s)}${c.e !== c.s ? ` – ${hijS(c.e)}` : ""}`]), { r: 1, w: ["25%", "9%", "17%", "22%", "10%", "17%"] })
        + (L.length > MX ? note(`عُرض أول ${ar(MX)} برنامجاً من ${ar(L.length)}؛ والبقية محفوظة في قسم «الأنشطة» بالموقع.`) : "") + rd(read(L, { done, all: all.length, tch }));
      return { body, lv: "info", sum: `${pn(L.length, "برامج", "برنامجاً")}${all.length ? ` • ${ar(all.length)} منها لجميع الصفوف` : ""}` };
    } });

  // ── اختبارات نافس والمركزية التدريبية ──
  const SUB = [["رياضيات", /رياض/], ["علوم", /علوم/], ["لغتي", /لغتي|عربي|قراءة/], ["اللغة الإنجليزية", /إنجليز|انجليز/]];
  const nafs = (ic, t, only, grade) => ({
    ic, t, all: 1,
    async run(A) {
      const [X, Rz] = await Promise.all([A.maGet("school-nq-ex"), A.maGet("school-nq-res")]); const rows = []; const S = {}; const B = { a: 0, b: 0, c: 0, d: 0 }; const stu = new Set(); let n = 0;
      const sk = x => { const o = SUB.find(z => z[1].test(x)); return o ? o[0] : ""; };
      arr(X).sort((a, b) => (a.at || 0) - (b.at || 0)).forEach(e => { const V = arr(obj(Rz)[e.id]); const P = []; const ts = sk(String(e.title || ""));
        V.forEach(r => { if (grade && String(r.ck || "")[0] !== grade) return; const q = obj(obj(r.res).subjectScores); let s = 0, m = 0; Object.entries(q).forEach(([k, v]) => { const mx = +obj(v).maxScore || 0; if (!mx) return; const g = sk(k) || (/ورياضيات/.test(k) ? "" : ts); const p = (+v.score || 0) / mx * 100; if (g && !/وريا|ولغتي/.test(k)) { (S[g] = S[g] || []).push(p); } if (!only || g === only) { s += +v.score || 0; m += mx; } });
          if (m) { const p = s / m * 100; P.push(p); n++; stu.add(r.sid || `${r.ck}|${r.name}`); B[p >= 80 ? "a" : p >= 65 ? "b" : p >= 50 ? "c" : "d"]++; } });
        if (P.length) rows.push([esc(String(e.title || "اختبار").replace(/^\s+/, "")), esc(hijS(kOf(new Date(e.at)))), ar(P.length), `<b>${fx(avg(P))}٪</b>`, `${ar(Math.round(P.filter(x => x >= 50).length / P.length * 100))}٪`, P]); });
      if (!n) return { empty: 1 }; const A1 = avg(rows.flatMap(r => r[5])); const lv = "info";
      const body = kpis([[ar(rows.length), "اختباراً تدريبياً"], [ar(n), "محاولة مصححة آلياً"], [ar(stu.size), "طالباً مشاركاً", "#0e7490"], [`${fx(A1)}٪`, "متوسط الأداء", LV[lv][1]]])
        + `<div class="eg-2">${bars("توزيع المحاولات حسب المستوى", [["٨٠٪ فأكثر", B.a, "#15803d"], ["٦٥ – ٧٩٪", B.b, "#0f766e"], ["٥٠ – ٦٤٪", B.c, "#c9a227"], ["دون ٥٠٪ (دعم علاجي)", B.d, "#dc2626"]], { u: "" })}${bars("متوسط الأداء حسب المادة", Object.entries(S).filter(([k]) => !only || k === only).map(([k, v]) => [k, avg(v) || 0]), { max: 100, u: "٪" })}</div>`
        + table(rows.length > 9 ? `أحدث ${ar(9)} اختبارات تدريبية ونتائجها` : "سجل الاختبارات التدريبية ونتائجها", ["الاختبار", "التاريخ", "المشاركون", "المتوسط", "نسبة ٥٠٪ فأكثر"], rows.slice(-9).map(r => r.slice(0, 5)), { r: 1, w: ["48%", "12%", "12%", "13%", "15%"] })
        + rd(`نفّذت المدرسة ${pn(rows.length, "اختبارات تدريبية إلكترونية", "اختباراً تدريبياً إلكترونياً")} شارك فيها ${ar(stu.size)} طالباً${grade ? " من الصف الثالث المتوسط" : ""} بمتوسط أداء <b>${fx(A1)}٪</b>. ${B.d ? `وسُجلت ${ar(B.d)} محاولة دون ٥٠٪، ويُوجَّه أصحابها إلى الخطط العلاجية.` : ""} هذه نتائج تدريبية داخلية، ولا تُعد بديلاً عن نتائج نافس الرسمية.`);
      return { body, lv, val: A1, sum: `${pn(rows.length, "اختبارات", "اختباراً")} • ${ar(stu.size)} طالباً • متوسط ${fx(A1)}٪` };
    } });

  return {
    "o:val": cards("🕌", "برامج القيم الإسلامية والوطنية (قيمنا هويتنا)", /قيمنا|السيرة|القرآن|صلا|الصلاة|أركان|فاتحة|وضوء|طهارة|نداء|النداء|الإخلاص|نخشع|أصلي|أُصلي|تكريم|انضباطي|صانع الأثر|حياكم|العربية|إقرأ/, ["2026-08-30", "2027-06-17"], (L, o) => `غُرست القيم عبر ${pn(L.length, "برامج موثقة", "برنامجاً موثقاً")} شملت الإذاعة الصباحية وبرامج الصلاة والسيرة النبوية ومسابقة القرآن الكريم، منها ${ar(o.all)} لجميع الصفوف.`),
    "o:nat": cards("🇸🇦", "برامج الانتماء والاعتزاز بالوطن (أفخر بوطني)", /الوطني|الإرث|إرث|الأزياء|تراثية|ثراثية/, ["2026-09-06", "2027-03-18"], (L, o) => `فعّلت المدرسة ${pn(L.length, "برامج وطنية وتراثية", "برنامجاً وطنياً وتراثياً")} في مقدمتها فعاليات اليوم الوطني لجميع الصفوف، وامتد أثرها بعد المناسبة في الإذاعة وحصص النشاط.`),
    "o:lead": cards("🌟", "نماذج القدوة والقيادة في برامج النشاط (سيرة قائد)", /السيرة|الإرث والأمجاد|صانع الأثر|رحلة نجاح|الأمم المتحدة|صناع التغيير/, ["2026-09-20", "2027-03-18"], (L, o) => `قُدّمت نماذج القدوة عبر ${pn(L.length, "برامج", "برنامجاً")}، منها «الإرث والأمجاد» و«صانع الأثر» في الإذاعة الصباحية والسيرة النبوية في حصص النشاط، وربطت القدوة بالمسؤولية والانضباط.`),
    "o:gift": cards("💡", "البرامج الإثرائية ورعاية المواهب (موهبتي انطلاقتي)", /الابتكار|الذكاء|السيبراني|السبراني|البحث العلمي|أنترنت|انترنت|ستيم|السينما|الخط العربي|مسرحية|المسرحية|التصميم|رواد فضاء|مدن المستقبل|ريادة|دوري المدارس|القرآن الكريم|الإحصائية/, ["2026-08-30", "2027-06-17"], (L, o) => `أتاحت المدرسة ${ar(L.length)} برنامجاً ومسابقة إثرائية في الابتكار والذكاء الاصطناعي والبحث العلمي والفنون والرياضة، لاكتشاف قدرات الطلاب وإبراز مواهبهم.`),
    "o:tol": cards("🤝", "برامج التسامح والوقاية من التنمر (معًا بلا تنمر)", /التسامح|كن واعي|مهارات التواصل|انضباطي|الإخلاص روح الحياة/, ["2026-11-01", "2026-11-19"], (L, o) => `نُفذت خلال مدة البرنامج ${ar(L.length)} فعاليات، أبرزها «اليوم العالمي للتسامح» (إذاعتان وفقرة «أسامح وأعرف حقي» ومرسم التسامح وحائط الأسرة) وسلسلة «كن واعيًا» في الإذاعة الصباحية لجميع الطلاب.`),
    "o:vol": cards("🌱", "برامج التطوع والمسؤولية المجتمعية (بيئتي مسؤوليتي)", /التطوع|للتطوع|مجتمعي مسؤوليتي|الاستدامة|صناع التغيير/, ["2026-12-06", "2027-04-01"], (L, o) => `انطلق البرنامج بالتزامن مع «اليوم العالمي للتطوع» لجميع الصفوف، وتواصلت برامج المسؤولية المجتمعية في حصص النشاط (${pn(L.length, "برامج", "برنامجاً")} ضمن مدة التنفيذ).`),
    "o:sci": cards("🔬", "برامج العلوم والتقنية والاستقصاء (مختبر الإبداع العلمي)", /ستيم|الابتكار|البحث العلمي|رواد فضاء|مدن المستقبل|أنترنت|انترنت|الذكاء/, ["2026-09-06", "2027-06-17"], (L, o) => `دُعم التفكير العلمي بـ${pn(L.length, "برامج", "برنامجاً")} في «تطبيقات ستيم» والابتكار التقني والبحث العلمي قدمها ${pn(o.tch, "معلمين", "معلماً")} ضمن حصص النشاط.`),
    "o:safe": cards("🛟", "برامج السلامة والصحة والتوعية (مدرستي آمنة)", /الإسعافات|صحتي|كن واعي|الدفاع عن النفس|السيبراني|السبراني/, ["2026-08-23", "2027-06-17"], (L, o) => `عززت المدرسة السلامة والوعي الصحي والرقمي بـ${pn(L.length, "برامج", "برنامجاً")} منها الإسعافات الأولية و«صحتي مسؤوليتي» و«كن واعيًا».`),
    "o:well": cards("🧠", "برامج الصحة النفسية والاجتماعية (همّة عالية)", /صحتي|طموحة|مهارات التواصل|مهارات المستقبل|الإعاقة|التسامح|رحلة نجاح|صانع الأثر|كن واعي/, ["2026-10-04", "2027-04-08"], (L, o) => `دعمت ${ar(L.length)} فعالية الثقة بالنفس والمهارات الشخصية والعلاقات الإيجابية والدمج، منها ${ar(o.all)} لجميع الصفوف.`),
    "o:home": cards("🏠", "برامج الانتماء للمدرسة (مدرستي بيتي الثاني)", /حياكم|رحلة نجاح|الاستدامة|للمعلم|صحتي|الوطني|التطوع الطلابي|مجتمعي/, ["2026-08-23", "2026-10-08"], (L, o) => `استقبلت المدرسة طلابها ببرنامج «حياكم» وتلته برامج الاستدامة و«اليوم العالمي للمعلم» والتطوع الطلابي (${pn(L.length, "برامج", "برنامجاً")}) لتعزيز الانتماء للمدرسة والعلاقة الإيجابية بالمعلمين.`),
    "o:nafs": nafs("🎯", "الاختبارات التجريبية لنافس والمركزية — الصف الثالث المتوسط", "", "3"),
    "o:nqM": nafs("➗", "التدريب والقياس في الرياضيات (أساس متين)", "رياضيات", ""),
    "o:nqS": nafs("🧪", "التدريب والقياس في العلوم (مختبر الإبداع العلمي)", "علوم", ""),
    "o:nqR": nafs("📖", "التدريب والقياس في لغتي والقراءة (أفهم وأحلل)", "لغتي", ""),

    "o:read": { ic: "🎙️", t: "اختبار القراءة الجهرية وقياس الطلاقة", all: 1,
      async run(A) {
        const [D, T] = await Promise.all([A.maGet("school-rd-res"), A.maGet("school-rd-txt")]); const stu = new Set(), ms = []; const rows = Object.entries(obj(D)).map(([k, g]) => { const V = arr(g); let tr = 0; const acc = []; V.forEach(s => { stu.add(s.sid || s.name); let b = null; arr(s.tries).forEach(x => { tr++; const a = obj(x.m).acc; if (a != null) b = Math.max(b || 0, +a); }); if (b != null) acc.push(b); }); ms.push(...acc); return [esc(obj(obj(T)[k]).title || "نص"), ar(V.length), ar(tr), ar(acc.length), acc.length ? `<b>${fx(avg(acc))}٪</b>` : "—"]; });
        if (!stu.size) return { empty: 1 }; const a = avg(ms);
        const body = kpis([[ar(stu.size), "طالباً سجّل قراءته"], [ar(rows.length), "نصوص مشكّلة"], [ar(ms.length), "قراءة قيست آلياً"], [`${fx(a)}٪`, "متوسط دقة القراءة المقيسة", "#0e7490"]])
          + (ms.length ? bars("توزيع دقة القراءة (للقراءات المقيسة)", [["٩٠٪ فأكثر", ms.filter(x => x >= 90).length, "#15803d"], ["٧٥ – ٨٩٪", ms.filter(x => x >= 75 && x < 90).length, "#0f766e"], ["٥٠ – ٧٤٪", ms.filter(x => x >= 50 && x < 75).length, "#c9a227"], ["دون ٥٠٪", ms.filter(x => x < 50).length, "#dc2626"]], { u: "" }) : "")
          + table("النصوص القرائية", ["النص", "الطلاب", "المحاولات", "قراءات مقيسة", "متوسط الدقة"], rows, { r: 1 })
          + rd(`سجّل ${ar(stu.size)} طالباً قراءاتهم الجهرية إلكترونياً. قيست دقة ${ar(ms.length)} قراءة آلياً، أما بقية التسجيلات فمحفوظة صوتياً ليستمع إليها المعلم. تُستثمر النتائج في تحديد من يحتاج دعماً في الطلاقة والفهم.`);
        return { body, lv: "info", sum: `${ar(stu.size)} طالباً • ${ar(ms.length)} قراءة مقيسة` }; } },

    "o:peer": { ic: "🔁", t: "تبادل الزيارات بين المعلمين ومجتمعات التعلم المهنية", all: 1,
      async run(A) {
        const X = obj(await A.maGet("school-px")); const G = { ar: "اللغة العربية", eng: "اللغة الإنجليزية", math: "الرياضيات", sci: "العلوم", isl: "الدراسات الإسلامية", soc: "الدراسات الاجتماعية" }; const P = arr(X.plan).sort((a, b) => String(a.date).localeCompare(String(b.date))); if (!P.length) return { empty: 1 };
        const E = id => Object.values(obj(obj(X.ev)[id])).filter(x => x && (x.fin || x.at)); const done = P.filter(p => E(p.id).length); const ev = P.reduce((s, p) => s + E(p.id).length, 0); const r = pct(done.length, P.length); const by = {}; P.forEach(p => { const g = G[p.g] || "أخرى"; const o = by[g] = by[g] || [0, 0]; o[0]++; if (E(p.id).length) o[1]++; }); const lv = R(r, 90, 60);
        const body = kpis([[ar(P.length), "زيارة مجدولة"], [ar(done.length), "زيارة موثقة التقييم", "#15803d"], [`${fx(r)}٪`, "نسبة التنفيذ الموثق", LV[lv][1]], [ar(ev), "استمارة زيارة معبأة", "#c9a227"]])
          + bars("نسبة الزيارات الموثقة حسب التخصص", Object.entries(by).map(([g, [a, b]]) => [`${g} (${ar(b)} من ${ar(a)})`, Math.round(b / a * 100)]), { max: 100, u: "٪" })
          + table(done.length > 11 ? `أحدث ${ar(11)} زيارة موثقة` : "بيان الزيارات الموثقة", ["التاريخ", "التخصص", "المعلم المستضيف", "موضوع الدرس", "الاستمارات"], done.slice(-11).map(p => { const e = E(p.id); return [hijS(p.date), esc(G[p.g] || "—"), esc(obj(p.host).n || "—"), esc((e.find(x => x.topic) || {}).topic || "—"), ar(e.length)]; }))
          + rd(`جدولت المدرسة ${ar(P.length)} زيارة تبادلية ووُثّق تقييم ${ar(done.length)} منها (${fx(r)}٪) بـ${ar(ev)} استمارة إلكترونية. المستهدف تنفيذ ٩٠٪ من الزيارات المجدولة${r >= 90 ? " وقد تحقق" : "؛ وتُستكمل الزيارات المتبقية حتى نهاية البرنامج"}.`);
        return { body, lv, val: r, sum: `${ar(done.length)} من ${ar(P.length)} زيارة (${fx(r)}٪)` }; } },

    "o:cv": { ic: "👁️", t: "الزيارات الصفية ومتابعة الممارسات التدريسية", all: 1,
      async run(A) {
        const [P0, E0] = await Promise.all([A.maGet("school-cv-plan"), A.maGet("school-cv-eval")]); const P = arr(P0); const V = Object.entries(obj(E0)).flatMap(([k, v]) => arr(v).map(x => ({ k, ...x }))).filter(x => x.fin); if (!V.length) return { empty: 1 };
        const tk = {}; P.forEach(p => { tk[p.tk] = p; }); const lvs = V.flatMap(x => Object.values(obj(x.obs)).map(o => +o.lv).filter(Boolean)); const a = avg(lvs); const nT = new Set(V.map(x => x.k)).size, allT = new Set(P.map(p => p.tk)).size;
        const tags = {}; V.forEach(x => String(x.str || "").split(/[،\n]/).map(s => s.trim()).filter(s => s.length > 5 && s.length < 38).forEach(s => { tags[s] = (tags[s] || 0) + 1; })); const top = Object.entries(tags).filter(x => x[1] > 1).sort((x, y) => y[1] - x[1]).slice(0, 6);
        const body = kpis([[ar(P.length), "زيارة في الخطة السنوية"], [ar(V.length), "زيارة مقيّمة ومعتمدة", "#15803d"], [`${ar(nT)} من ${ar(allT)}`, "معلماً شملهم التقييم"], [`${fx(a)} من ٤`, "متوسط مستوى المؤشرات", "#c9a227"]])
          + (top.length ? bars("أبرز نقاط القوة المرصودة في الزيارات", top.map(([k, v]) => [k, v]), { u: " زيارة" }) : "")
          + table("بيان الزيارات المقيّمة", ["التاريخ", "المعلم", "المادة", "موضوع الدرس"], V.sort((x, y) => String(x.date).localeCompare(String(y.date))).map(x => [hijS(x.date), esc(obj(tk[x.k]).t || "—"), esc(obj(tk[x.k]).s || "—"), esc(obj(x.hd).topic || "—")]))
          + rd(`تابعت الإدارة تطبيق الممارسات الصفية بـ${ar(V.length)} زيارة مقيّمة إلكترونياً شملت ${ar(nT)} معلماً، وقُدّمت لكل معلم نقاط قوته وفرص تحسينه وتوصيات تطويرية. ويُستكمل رصد بقية زيارات الخطة.`);
        return { body, lv: "info", sum: `${ar(V.length)} زيارة مقيّمة • ${ar(nT)} معلماً` }; } },

    "o:pd": { ic: "🎓", t: "التنمية المهنية وبرامج التدريب للمعلمين", all: 1,
      async run(A) {
        const X = obj(await A.maGet("school-pg")); const C = arr(X.t).flatMap(t => arr(t.c).map(c => ({ n: t.name || "—", ...c }))).filter(c => c.t && !/\bcv\b|سيرة ذاتية/i.test(c.t)); if (!C.length) return { empty: 1 }; const sp = arr(X.grp).filter(g => arr(g.m).length >= 2).length; const yr = (d => `${d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1}-08-01`)(new Date()); const Y = C.filter(c => (c.date || "") >= yr).sort((a, b) => String(a.date).localeCompare(String(b.date))); const T = {}; C.forEach(c => { T[c.n] = (T[c.n] || 0) + 1; });
        const body = kpis([[ar(C.length), "شهادة موثقة في السجل"], [ar(Y.length), "برنامجاً هذا العام", "#15803d"], [ar(Object.keys(T).length), "معلماً وثّق برامجه"], [ar(sp), "مجموعات مهنية تخصصية", "#c9a227"]])
          + bars("عدد الشهادات الموثقة لكل معلم", Object.entries(T).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v]))
          + table("البرامج التدريبية الموثقة هذا العام", ["البرنامج", "الجهة", "المتدرب", "التاريخ"], Y.slice(0, 20).map(c => [`<b>${esc(c.t)}</b>`, esc(c.ent || "—"), esc(c.n), esc(hijS(c.date))]), { r: 1, w: ["42%", "28%", "18%", "12%"] })
          + rd(`يوثّق سجل النمو المهني ${ar(C.length)} شهادة لـ${pn(Object.keys(T).length, "معلمين", "معلماً")}، منها ${ar(Y.length)} في هذا العام الدراسي. ويُستكمل رفع شهادات بقية المعلمين لاكتمال الشاهد.`);
        return { body, lv: "info", sum: `${ar(C.length)} شهادة • ${ar(Object.keys(T).length)} معلمين` }; } },

    "o:com": { ic: "👥", t: "لجان المدرسة: التشكيل والمهام والمسؤوليات", all: 1,
      async run(A) {
        const H = (() => { try { return new Date().toLocaleDateString("en-u-ca-islamic-umalqura", { year: "numeric" }).replace(/\D/g, ""); } catch { return "1448"; } })(); const L = arr(obj(obj(await A.maGet(`school-com/${H}`)).c)).filter(c => c.name); if (!L.length) return { empty: 1 };
        const mt = L.flatMap(c => arr(c.meetings)); const dn = mt.filter(m => m.st === "done").length; const ppl = new Set(L.flatMap(c => arr(c.members).map(m => String(m.n || "").trim())).filter(Boolean)).size; const tk = L.reduce((s, c) => s + arr(c.tasks).length, 0);
        const body = kpis([[ar(L.length), "لجان وفرق عمل مشكّلة"], [ar(ppl), "عضواً مكلفاً"], [ar(tk), "مهمة محددة وموثقة", "#0e7490"], [ar(mt.length), "اجتماعاً مجدولاً", "#c9a227"]])
          + table("تشكيل اللجان وأهدافها", ["اللجنة", "الأعضاء", "المهام", "الاجتماعات المجدولة", "الهدف العام"], L.map(c => [`<b>${esc(c.name)}</b>`, ar(arr(c.members).length), ar(arr(c.tasks).length), ar(arr(c.meetings).length), `<span class="eg-nm">${esc(c.goal || "—")}</span>`]), { r: 1, w: ["22%", "9%", "9%", "13%", "47%"] })
          + rd(`شكّلت المدرسة ${ar(L.length)} لجان وفرق عمل إلكترونياً بأعضاء محددين و${ar(tk)} مهمة مكتوبة وفق الدليل التنظيمي. ${dn ? `وُثق انعقاد ${ar(dn)} اجتماعاً.` : "ولم تُوثق بعد محاضر الاجتماعات في السجل؛ ويلزم استكمالها لاكتمال الشاهد."}`);
        return { body, lv: dn ? "ok" : "mid", sum: `${ar(L.length)} لجان • ${ar(tk)} مهمة` }; } },

    "o:rmt": { ic: "📡", t: "استمرارية التعليم عن بُعد: متابعة الحصص الافتراضية", all: 1,
      async run(A) {
        const X = obj(obj(await A.maGet("school-rmt")).att); const D = Object.keys(X).filter(isK).sort(); if (!D.length) return { empty: 1 };
        const Z = D.map(k => { let n = 0, ab = 0, tot = 0; const cl = Object.values(obj(X[k])); cl.forEach(c => Object.values(obj(c)).forEach(p => { if (!p || !p.tot) return; n++; tot += +p.tot || 0; ab += Object.keys(obj(p.ab)).length; })); return { k, c: cl.length, n, r: tot ? Math.round((1 - ab / tot) * 1000) / 10 : null }; });
        const nn = Z.reduce((s, z) => s + z.n, 0);
        const body = kpis([[ar(D.length), "أيام دراسة عن بُعد"], [ar(nn), "حصة افتراضية موثقة", "#15803d"], [ar(Math.max(...Z.map(z => z.c))), "فصلاً شملته المتابعة"], [`${fx(avg(Z.map(z => z.r).filter(x => x != null)))}٪`, "متوسط حضور الحصص", "#c9a227"]])
          + cols("نسبة حضور الطلاب في الحصص الافتراضية", Z.map(z => [hijS(z.k), z.r || 0, "#0e7490"]), { max: 100, u: "٪" })
          + table("سجل أيام التعليم عن بُعد", ["اليوم", "الفصول", "الحصص الموثقة", "نسبة الحضور"], Z.map(z => [esc(hij(z.k)), ar(z.c), ar(z.n), `<b>${fx(z.r)}٪</b>`]))
          + rd(`استمر التعليم في أيام الدراسة عن بُعد (${ar(D.length)} أيام) عبر الفصول الافتراضية، ووثّق المعلمون ${ar(nn)} حصة مع رصد الحضور إلكترونياً، بما يدعم استمرارية التعليم.`);
        return { body, lv: "info", sum: `${ar(D.length)} أيام • ${ar(nn)} حصة افتراضية` }; } },

    "o:sub": { ic: "🔄", t: "سد العجز وتغطية حصص الانتظار", 
      async run(A, f, t) {
        const X = obj(await A.maGet("school-ttlog")); const M = { absent: "غياب", sub: "غياب مُغطّى ببديل", late: "تأخر", ok: "منفذة" }; const c = {}; let d = 0; Object.entries(X).forEach(([k, v]) => { if (!isK(k) || k < f || k > t) return; d++; Object.values(obj(v)).forEach(x => { if (x && x.st) c[x.st] = (c[x.st] || 0) + 1; }); });
        const S = obj(await A.maGet("school-sbsign")); let sg = 0; Object.entries(S).forEach(([k, v]) => { if (isK(k) && k >= f && k <= t) Object.values(obj(v)).forEach(p => arr(p).forEach(x => { if (x && x.sig) sg++; })); }); if (!d && !sg) return { empty: 1 };
        const body = kpis([[ar(d), "يوماً مرصوداً"], [ar(c.sub || 0), "حصة غُطّيت ببديل", "#15803d"], [ar(sg), "توقيع بديل إلكتروني", "#c9a227"]]) + bars("الملاحظات المرصودة على الحصص", Object.entries(c).filter(([k]) => M[k]).map(([k, v]) => [M[k], v]), { u: " حصة" })
          + rd(`تُدار حصص الغياب إلكترونياً: يُكلَّف بديل لكل حصة ويوقّع بالاستلام. غُطّيت ${ar(c.sub || 0)} حصة ووُثق ${ar(sg)} توقيعاً، فاستمر التعليم رغم غياب المعلم أو نقص الكادر.`);
        return { body, lv: "info", sum: `${ar(c.sub || 0)} حصة بديلة • ${ar(sg)} توقيعاً` }; } },

    "o:plat": { ic: "💻", t: "تفعيل الطلاب للمنصة والتعلم الرقمي",
      async run(A, f, t) {
        const X = obj(await A.maGet("school-stlog")); const D = Object.keys(X).filter(k => isK(k) && k >= f && k <= t).sort(); if (!D.length) return { empty: 1 }; const all = new Set(), wk = {}, cl = {}; D.forEach(k => { const d = new Date(k + "T12:00"); d.setDate(d.getDate() - d.getDay()); const w = kOf(d); wk[w] = wk[w] || new Set(); Object.entries(obj(X[k])).forEach(([id, v]) => { all.add(id); wk[w].add(id); const c = obj(v).ck; if (c) (cl[c] = cl[c] || new Set()).add(id); }); });
        const Rz = A.ptObj(await A.maGet(A.MA_ROSTER)); const nS = Object.values(Rz).reduce((s, r) => s + A.maArr(r && r.students).length, 0); const p = pct(all.size, nS); const lv = "info";
        const body = kpis([[ar(all.size), "طالباً دخل حسابه"], [`${fx(p)}٪`, "من طلاب المدرسة", LV[lv][1]], [ar(D.length), "يوماً مسجلاً"]])
          + cols("عدد الطلاب المستخدمين أسبوعياً", Object.keys(wk).sort().slice(-12).map(w => [hijS(w), wk[w].size, "#0e7490"]))
          + bars("نسبة التفعيل حسب الفصل", Object.keys(Rz).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).map(c => { const n = A.maArr(Rz[c] && Rz[c].students).length; return [A.maClassName(c), n ? Math.min(100, Math.round((cl[c] ? cl[c].size : 0) / n * 100)) : 0]; }), { max: 100, u: "٪" })
          + rd(`دخل ${ar(all.size)} طالباً (${fx(p)}٪) حساباتهم في منصة المدرسة الإلكترونية للاطلاع على الدروس والواجبات والتدريب على الاختبارات. هذه بيانات منصة المدرسة، أما منصة «مدرستي» فتُوثّق إحصاءاتها من تقاريرها.`);
        return { body, lv, val: p, sum: `${ar(all.size)} طالباً (${fx(p)}٪)` }; } },

    "o:svy": { ic: "🗳️", t: "استطلاعات الرأي الإلكترونية ونتائجها", all: 1,
      async run(A) {
        const [X, Rs] = await Promise.all([A.maGet("school-svx"), A.maGet("school-svx-resp")]); const L = arr(X).filter(s => s.title && Object.keys(obj(obj(Rs)[s.id])).length).sort((a, b) => a.at - b.at); if (!L.length) return { empty: 1 }; const tot = L.reduce((s, x) => s + Object.keys(obj(obj(Rs)[x.id])).length, 0);
        const q1 = s => { if (!/أولياء/.test(s.title)) return ""; const V = arr(obj(Rs)[s.id]); return arr(s.qs).filter(q => (q.t === "single" || q.t === "multi" || q.t === "yesno")).slice(0, 2).map(q => { const o = q.t === "yesno" ? ["نعم", "لا"] : arr(q.opts); const c = o.map(() => 0); let n = 0; V.forEach(v => { const a = obj(v.a)[q.id]; if (a == null || a === "") return; n++; (Array.isArray(a) ? a : [a === "yes" ? 0 : a === "no" ? 1 : a]).forEach(i => { if (c[i] != null) c[i]++; }); }); return n ? bars(`${q.text} (${ar(n)} إجابة)`, o.map((x, i) => [String(x).slice(0, 60), Math.round(c[i] / n * 100)]).sort((a, b) => b[1] - a[1]).slice(0, 3), { max: 100, u: "٪" }) : ""; }).join(""); };
        const body = kpis([[ar(L.length), "استطلاعات منفذة"], [ar(tot), "استجابة إلكترونية", "#15803d"]]) + table("الاستطلاعات وعدد المشاركين", ["الاستطلاع", "تاريخ الإطلاق", "المشاركون"], L.map(s => [esc(s.title), esc(hijS(kOf(new Date(s.at)))), `<b>${ar(Object.keys(obj(obj(Rs)[s.id])).length)}</b>`]), { r: 1 })
          + L.map(q1).join("") + rd(`استطلعت المدرسة آراء أولياء الأمور والمعلمين بـ${ar(L.length)} استبانات إلكترونية شارك فيها ${ar(tot)}، وتناولت غياب يوم الخميس وبيئة العمل ومجلس الآباء عن بُعد.`);
        return { body, lv: "ok", sum: `${ar(L.length)} استطلاعات • ${ar(tot)} استجابة` }; } },

    "o:beh": { ic: "📊", t: "رصد السلوك وتحليل المخالفات والوقاية منها",
      async run(A, f, t) {
        const X = obj(await A.maGet("school-dconduct")); const N = { noise: "إزعاج", uniform: "الزي المدرسي", books: "عدم إحضار الكتب", lateP: "التأخر عن الحصة", hair: "قصات الشعر", talk: "الحديث الجانبي", sleep: "النوم في الحصة", dirty: "النظافة", desks: "العبث بالطاولات", other: "أخرى" }; const c = {}, w = {}; let n = 0, d = 0;
        Object.entries(X).forEach(([k, v]) => { if (!isK(k) || k < f || k > t) return; d++; Object.values(obj(v)).forEach(x => { if (!x) return; n++; const g = N[x.cat] || "أخرى"; c[g] = (c[g] || 0) + 1; const m = k.slice(0, 7); w[m] = (w[m] || 0) + 1; }); }); if (!n) return { empty: 1 }; const top = Object.entries(c).sort((a, b) => b[1] - a[1]);
        const mn = m => { try { return new Date(m + "-15T12:00").toLocaleDateString("ar-SA-u-ca-gregory-nu-arab", { month: "long" }); } catch { return m; } };
        const body = kpis([[ar(n), "ملاحظة سلوكية مرصودة"], [ar(d), "يوماً مرصوداً"], [ar(top.length), "فئات سلوكية"]]) + bars("تصنيف الملاحظات السلوكية", top.map(([k, v]) => [k, v]), { u: "" }) + (Object.keys(w).length > 1 ? cols("الملاحظات شهرياً", Object.keys(w).sort().map(m => [mn(m), w[m], "#0e7490"])) : "")
          + rd(`رُصدت ${ar(n)} ملاحظة سلوكية إلكترونياً وصُنّفت لتوجيه الوقاية؛ أكثرها «${esc(top[0][0])}» (${ar(top[0][1])}). ويساعد هذا التصنيف الموجه الطلابي على تحديد أولويات التوعية والتدخل.`);
        return { body, lv: "info", sum: `${ar(n)} ملاحظة مصنفة • ${ar(d)} يوماً` }; } },
  };
}
// ربط برامج الخطة بالمولّدات
export const OP_XP = { k1_1: ["att", "o:svy", "g:ann"], k1_2: ["rem", "g:lv"], k2_1: ["o:gift"], k3_1: ["o:well"], k3_2: ["o:tol", "o:beh"], k3_3: ["o:safe", "g:duty"], k3_4: [], k4_1: ["o:val"], k4_2: ["o:nat"], k4_3: ["o:lead"], k5_1: ["o:home"], k5_2: ["o:svy", "voice"],
  k6_1: ["o:nqM", "rem"], k6_2: ["o:nqR", "o:read"], k6_3: ["o:nqS", "o:sci"], k6_4: ["o:nafs"], k7_1: ["o:com", "circ", "g:weekly"], k7_2: [], k7_3: ["o:vol"], k8_1: ["o:pd"], k8_2: ["o:cv", "g:prep"], k8_3: ["o:peer"], k9_1: ["o:plat"], k9_2: ["o:rmt"], k10_1: ["o:com", "circ", "staff"], k10_2: ["o:rmt", "o:sub"] };
