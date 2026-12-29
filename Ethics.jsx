// 📜 ميثاق أخلاقيات مهنة التعليم — صفحة الاطلاع والإقرار والتوقيع لمنسوبي المدرسة
// البيانات: school-ethics/{ s/{k}: {img,at,n,src}, c/{k}: {t,at,n}, ev/{k}/{id}: {img,cap,at}, cfg: {extra:[], ex:[]} }
// صفحات الكتيب: public/ethics/01.webp … 15.webp
import React, { useEffect, useMemo, useRef, useState } from "react";

export const ETH_NODE = "school-ethics";
const PAGES = Array.from({ length: 15 }, (_, i) => `/ethics/${String(i + 1).padStart(2, "0")}.webp`);
const obj = v => (v && typeof v === "object" ? v : {});
const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const keyOf = n => String(n || "").trim().replace(/[.#$\[\]\/]/g, "").replace(/\s+/g, "_");
const norm = n => String(n || "").replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[\u064B-\u0652]/g, "").replace(/\s+/g, "");
const toks = n => String(n || "").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/عبد\s+/g, "عبد").split(/\s+/).filter(w => w.length > 1 && !["بن", "ابن", "ال"].includes(w));
const hij = t => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }).format(new Date(t)) + "هـ"; } catch { return ""; } };
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const ETH_PLEDGE = "أقرّ بأنني اطلعت على ميثاق أخلاقيات مهنة التعليم الصادر عن وزارة التعليم، وفهمت ما تضمنه من مبادئ وقيم، وألتزم بالعمل بها في أقوالي وأفعالي وتعاملي مع طلابي وزملائي وأولياء الأمور والمجتمع، محتسباً الأجر عند الله تعالى، ومستشعراً أمانة الرسالة التي أحملها.";

const CSS = `
.eth{direction:rtl;font-family:"Noto Sans Arabic",Tajawal,sans-serif;color:#1b2533;max-width:1100px;margin:0 auto}
.eth *{box-sizing:border-box}
.eth-hero{position:relative;overflow:hidden;border-radius:22px;padding:30px 26px 26px;color:#fff;background:radial-gradient(circle at 12% 18%,rgba(212,175,95,.28),transparent 42%),linear-gradient(135deg,#0f2a4a 0%,#173d66 55%,#6b1d2a 130%);box-shadow:0 18px 40px -18px rgba(15,42,74,.6)}
.eth-hero:after{content:"";position:absolute;inset:10px;border:1px solid rgba(212,175,95,.45);border-radius:16px;pointer-events:none}
.eth-hero .k{display:inline-block;background:#c9a14a;color:#0f2a4a;font-weight:800;font-size:12px;border-radius:30px;padding:3px 14px}
.eth-hero h1{margin:10px 0 4px;font-size:30px;font-weight:900;letter-spacing:.3px}
.eth-hero p{margin:0;opacity:.9;font-size:14px;line-height:1.9}
.eth-stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.eth-stats div{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:8px 16px;min-width:110px}
.eth-stats b{display:block;font-size:22px;color:#f3d58c}.eth-stats span{font-size:12px;opacity:.85}
.eth-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}
.eth-tabs button{border:1px solid #d9c79c;background:#fff;color:#0f2a4a;border-radius:999px;padding:8px 16px;font-weight:800;font-size:13.5px;cursor:pointer}
.eth-tabs button.on{background:#0f2a4a;color:#f3d58c;border-color:#0f2a4a}
.eth-card{background:#fff;border:1px solid #e7dcc2;border-radius:18px;padding:20px 22px;margin:14px 0;box-shadow:0 6px 18px -12px rgba(15,42,74,.25)}
.eth-card h2{margin:0 0 10px;font-size:19px;font-weight:900;color:#0f2a4a;display:flex;align-items:center;gap:8px}
.eth-card h2:after{content:"";flex:1;height:2px;background:linear-gradient(90deg,transparent,#d9c79c)}
.eth-card p{line-height:2.05;font-size:15px;margin:6px 0}
.eth-q{background:linear-gradient(135deg,#fbf6ea,#fff);border:1px solid #ead9ad;border-right:5px solid #b8923a;border-radius:14px;padding:12px 16px;margin:10px 0}
.eth-q .t{font-size:18px;line-height:2;color:#1e5b3a;font-weight:700;font-family:"Amiri","Noto Naskh Arabic",serif}
.eth-q .s{font-size:12px;color:#7a5f1f;margin-top:2px}
.eth-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}
.eth-art{border:1px solid #e7dcc2;border-radius:14px;padding:12px 14px;background:#fffdf8}
.eth-art b{display:flex;align-items:center;gap:8px;color:#6b1d2a;font-size:14.5px}
.eth-art b i{font-style:normal;background:#6b1d2a;color:#f3d58c;border-radius:8px;padding:1px 8px;font-size:12px}
.eth-art p{font-size:13.5px;line-height:1.9;margin:6px 0 0;color:#374151}
.eth-warn{background:linear-gradient(135deg,#fff7ed,#fff);border:1px solid #fbbf77;border-radius:16px;padding:16px 18px}
.eth-warn li{margin:6px 0;line-height:1.95;font-size:14.5px}
.eth-book{background:radial-gradient(circle at 50% 0,#2a4a73,#0f2a4a 70%);border-radius:20px;padding:18px 12px 14px;color:#fff}
.eth-stage{perspective:1600px;display:flex;justify-content:center}
.eth-page{width:min(440px,86vw);aspect-ratio:760/1128;background:#fff center/contain no-repeat;border-radius:6px 12px 12px 6px;box-shadow:0 22px 40px -14px rgba(0,0,0,.6),inset 8px 0 18px -10px rgba(0,0,0,.35);transform-origin:right center;transition:transform .55s cubic-bezier(.2,.7,.2,1),opacity .55s}
.eth-page.out{transform:rotateY(-80deg);opacity:.15}.eth-page.inb{transform:rotateY(80deg);opacity:.15}
.eth-nav{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:12px}
.eth-nav button{background:#c9a14a;color:#0f2a4a;border:0;border-radius:999px;padding:8px 18px;font-weight:900;cursor:pointer;font-size:14px}
.eth-nav button:disabled{opacity:.35;cursor:default}
.eth-nav span{font-weight:800;min-width:90px;text-align:center}
.eth-thumbs{display:flex;gap:6px;overflow-x:auto;padding:10px 4px 2px;justify-content:flex-start}
.eth-thumbs img{height:62px;border-radius:4px;opacity:.55;cursor:pointer;border:2px solid transparent;flex:0 0 auto}
.eth-thumbs img.on{opacity:1;border-color:#f3d58c}
.eth-full{position:fixed;inset:0;z-index:9999;background:rgba(6,18,34,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px}
.eth-full .eth-page{width:min(620px,92vw,calc((100vh - 130px)*760/1128))}
.eth-btn{border:0;border-radius:12px;padding:9px 16px;font-weight:800;cursor:pointer;font-size:13.5px}
.eth-btn.p{background:#0f2a4a;color:#f3d58c}.eth-btn.g{background:#b8923a;color:#fff}.eth-btn.l{background:#f1ede3;color:#0f2a4a}.eth-btn.r{background:#fee2e2;color:#991b1b}
.eth-btn:disabled{opacity:.5;cursor:default}
.eth-tbl{width:100%;border-collapse:collapse;font-size:13.5px}
.eth-tbl th{background:#0f2a4a;color:#f3d58c;padding:8px;font-weight:800;position:sticky;top:0}
.eth-tbl td{border-bottom:1px solid #eee4cc;padding:7px 8px;vertical-align:middle}
.eth-tbl tr:nth-child(even) td{background:#fcfaf4}
.eth-sig{height:38px;max-width:120px;object-fit:contain}
.eth-chip{display:inline-block;border-radius:999px;padding:2px 10px;font-size:11.5px;font-weight:800}
.eth-pledge{border:2px dashed #b8923a;border-radius:16px;padding:16px 18px;background:#fffdf6}
.eth-pledge p{font-size:16px;line-height:2.1;margin:0 0 10px}
.eth-in{width:100%;border:1px solid #d9c79c;border-radius:12px;padding:10px 12px;font-family:inherit;font-size:14px}
.eth-ev{display:flex;gap:10px;flex-wrap:wrap}.eth-ev figure{margin:0;width:150px;border:1px solid #e7dcc2;border-radius:10px;overflow:hidden;background:#fff}
.eth-ev img{width:100%;height:110px;object-fit:cover;display:block}.eth-ev figcaption{font-size:11.5px;padding:4px 6px;color:#374151}
@media(max-width:640px){.eth-hero h1{font-size:23px}.eth-card{padding:16px 14px}.eth-q .t{font-size:16px}}
`;

// ───── الكتيب المتصفَّح ─────
export function EthBook() {
  const [i, setI] = useState(0), [fx, setFx] = useState(""), [full, setFull] = useState(false);
  const tx = useRef(null);
  const go = d => { const j = i + d; if (j < 0 || j >= PAGES.length) return; setFx(d > 0 ? "out" : "inb"); setTimeout(() => { setI(j); setFx(""); }, 260); };
  useEffect(() => { PAGES.forEach(s => { const im = new Image(); im.src = s; }); }, []);
  useEffect(() => { const k = e => { if (e.key === "ArrowLeft") go(1); else if (e.key === "ArrowRight") go(-1); else if (e.key === "Escape") setFull(false); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); });
  const touch = { onTouchStart: e => { tx.current = e.touches[0].clientX; }, onTouchEnd: e => { if (tx.current == null) return; const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 40) go(d > 0 ? 1 : -1); tx.current = null; } };
  const view = <>
    <div className="eth-stage" {...touch}><div className={"eth-page " + fx} style={{ backgroundImage: `url(${PAGES[i]})` }} onClick={() => go(1)} /></div>
    <div className="eth-nav"><button onClick={() => go(-1)} disabled={!i}>→ السابقة</button><span>صفحة {ar(i + 1)} / {ar(PAGES.length)}</span><button onClick={() => go(1)} disabled={i === PAGES.length - 1}>التالية ←</button></div>
  </>;
  return <div className="eth-book">
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, padding: "0 6px" }}>
      <b style={{ color: "#f3d58c" }}>📖 الكتيب الرسمي — اسحب الصفحة أو اضغط عليها للتقليب</b>
      <button className="eth-btn g" onClick={() => setFull(true)}>⛶ ملء الشاشة</button></div>
    {view}
    <div className="eth-thumbs">{PAGES.map((s, k) => <img key={s} src={s} alt="" className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>
    {full && <div className="eth-full" onClick={e => { if (e.target === e.currentTarget) setFull(false); }}>
      <button className="eth-btn l" style={{ position: "absolute", top: 12, left: 12 }} onClick={() => setFull(false)}>✕ إغلاق</button>{view}</div>}
  </div>;
}

// ───── المقدمة والمحتوى ─────
const ARTS = [
  ["الأولى", "التعريفات", "أخلاقيات المهنة: السجايا الحميدة والسلوكيات الفاضلة التي يتحلى بها العاملون في التعليم فكراً وسلوكاً أمام الله ثم أمام ولاة الأمر وأنفسهم والآخرين. ويشمل لفظ «المعلم» كل القائمين على العملية التربوية."],
  ["الثانية", "أهداف الميثاق", "تعزيز انتماء المعلم لرسالته ومهنته، وتوعيته بأهميتها في بناء مستقبل وطنه، والإسهام في تعزيز مكانته، وحفزه على أن يتمثل قيمها سلوكاً في حياته."],
  ["الثالثة", "رسالة التعليم", "التعليم رسالة تستمد أخلاقياتها من هدي الشريعة، وتوجب على أصحابها الإخلاص والصدق والعطاء، واعتزاز المعلم بمهنته وحرصه على نقاء سيرته."],
  ["الرابعة", "المعلم وأداؤه المهني", "المعلم مثال للمسلم المعتز بدينه، المتأسي بالنبي ﷺ، الوسطي في تعاملاته، يدرك أن النمو المهني واجب، وأن الصدق والأمانة والحلم والانضباط سمات شخصيته، وأن الرقيب الحقيقي على سلوكه بعد الله ضميرُه."],
  ["الخامسة", "المعلم وطلابه", "علاقة لحمتها الرغبة في نفعهم، وسداها الشفقة والبر بهم، وأساسها المودة، وحارسها الحزم الضروري. يعدل بينهم، ويصون كرامتهم، ويتجنب العقاب البدني والنفسي، وينمي تفكيرهم وحبهم للتعلم."],
  ["السادسة", "المعلم والمجتمع", "يعزز لدى طلابه الانتماء لدينهم ووطنهم، وهو أمين على كيان الوطن ووحدته، وموضع تقدير المجتمع وثقته، وصورة صادقة للمثقف المنتمي."],
  ["السابعة", "المعلم والمجتمع المدرسي", "الثقة المتبادلة والعمل بروح الفريق أساس العلاقة مع الزملاء والإدارة، واحترام قواعد السلوك الوظيفي والأنظمة والمشاركة في نشاط المدرسة أركان لتحقيق أهدافها."],
  ["الثامنة", "المعلم والأسرة", "المعلم شريك الوالدين في التربية، يوطد الثقة بين البيت والمدرسة، ويتشاور مع الأسرة في كل ما يهم مستقبل الطالب أو يطرأ على سلوكه."],
];
const QURAN = [
  ["﴿يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ﴾", "سورة المجادلة: ١١"],
  ["﴿إِنَّ خَيْرَ مَنِ اسْتَأْجَرْتَ الْقَوِيُّ الْأَمِينُ﴾", "سورة القصص: ٢٦"],
  ["﴿فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ ۖ وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ﴾", "سورة آل عمران: ١٥٩"],
  ["﴿يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَخُونُوا اللَّهَ وَالرَّسُولَ وَتَخُونُوا أَمَانَاتِكُمْ وَأَنتُمْ تَعْلَمُونَ﴾", "سورة الأنفال: ٢٧"],
];
const HADITH = [
  ["«إنَّ اللهَ وملائكتَه وأهلَ السماواتِ والأرضِ، حتى النملةَ في جُحرِها، وحتى الحوتَ، ليُصلُّون على معلِّمِ الناسِ الخيرَ»", "رواه الترمذي"],
  ["«إنَّ اللهَ لم يبعثني مُعنِّتاً ولا مُتعنِّتاً، ولكن بعثني معلِّماً ميسِّراً»", "رواه مسلم"],
  ["«إنَّ الرفقَ لا يكونُ في شيءٍ إلا زانَه، ولا يُنزَعُ من شيءٍ إلا شانَه»", "رواه مسلم"],
  ["«كلُّكم راعٍ، وكلُّكم مسؤولٌ عن رعيَّتِه»", "متفق عليه"],
  ["«إنَّ اللهَ يحبُّ إذا عمِلَ أحدُكم عملاً أن يُتقِنَه»", "رواه أبو يعلى والطبراني، وحسّنه الألباني"],
];
export function EthIntro({ teacher }) {
  return <>
    <div className="eth-card"><h2>🕊️ رسالة قبل القراءة</h2>
      <p>{teacher ? "أخي المعلم الكريم،" : "منسوبي المدرسة الكرام،"} التعليم ليس وظيفةً تُؤدّى بساعات الدوام، بل رسالةُ الأنبياء وميراثُهم؛ يقف فيها المعلم مؤتمَناً على عقول أبنائنا وقلوبهم وأخلاقهم، وعلى ثقة أسرٍ سلّمته أغلى ما تملك. ومن هنا كان المعلم أولَ من يُطالَب بأن يكون قدوةً في قوله وفعله، وأن يرى في كل حصةٍ عبادةً يحتسبها، وفي كل طالبٍ أمانةً يُسأل عنها.</p>
      <p>ومهام المعلم لا تقف عند حدود شرح الدرس؛ فهو مربٍّ يغرس القيم، ومرشدٌ يكتشف المواهب ويعالج الضعف، وشريكٌ للأسرة في التنشئة، وعضوٌ في فريق المدرسة يتعاون مع زملائه وإدارته، ومواطنٌ يرسّخ في طلابه الانتماء لدينهم ووطنهم وقيادتهم، ويحميهم من الغلو والتطرف والانحلال.</p>
      <p>ولأجل ذلك نضع بين أيديكم <b>ميثاق أخلاقيات مهنة التعليم</b> الذي اعتمدته الدولة بالتوجيه السامي الكريم رقم ٢١١/م ب في ٨/١/١٤٢٧هـ؛ لا ليُقرأ مرةً ويُطوى، بل ليكون مرجعاً نعود إليه، ومعياراً نزن به ممارساتنا اليومية. ونرجو من كل منسوب أن يطّلع عليه كاملاً، ثم يوقّع بالإقرار، ويضيف ما يراه من شواهد التزامه وتعليقاته.</p></div>

    <div className="eth-card"><h2>📗 الأصل الشرعي</h2>
      <p>تنبع أخلاقيات مهنتنا من عقيدتنا الإسلامية؛ من القرآن الكريم والسنة النبوية المطهرة. فرسول الله ﷺ هو المعلم الأول وقدوتنا في الرفق والحكمة والصبر والعدل، وما أجمل أن يرى الطالب في معلمه أثر هذا الهدي.</p>
      <div className="eth-grid">{QURAN.map(([t, s]) => <div key={s} className="eth-q"><div className="t">{t}</div><div className="s">{s}</div></div>)}</div>
      <div className="eth-grid" style={{ marginTop: 6 }}>{HADITH.map(([t, s]) => <div key={t} className="eth-q" style={{ borderRightColor: "#6b1d2a" }}><div className="t" style={{ color: "#6b1d2a", fontSize: 16 }}>{t}</div><div className="s">{s}</div></div>)}</div></div>

    <div className="eth-card"><h2>🏛️ المرجعية النظامية</h2>
      <ul style={{ lineHeight: 2, fontSize: 14.5, margin: 0, paddingRight: 18 }}>
        <li><b>سياسة التعليم في المملكة العربية السعودية</b> تنطلق من العقيدة الإسلامية، وتجعل غرس القيم الإسلامية والأخلاق الفاضلة في نفوس الناشئة غايةً أصيلة للتعليم، والمعلم أول من يُجسّد هذه القيم.</li>
        <li><b>ميثاق أخلاقيات مهنة التعليم</b> معتمد وفق التوجيه السامي الكريم رقم ٢١١/م ب في ٨/١/١٤٢٧هـ، ويشمل المعلمين والمعلمات وكل القائمين على العملية التربوية من مشرفين ومديرين ومرشدين ونحوهم.</li>
        <li><b>اللائحة التنفيذية للموارد البشرية في الخدمة المدنية</b> توجب على الموظف الاطلاع على مدونة قواعد السلوك الوظيفي وأخلاقيات الوظيفة العامة والواجبات الوظيفية والالتزام بها والعمل بمقتضاها، وتعدّ مخالفتها مخالفةً لمقتضى الواجب الوظيفي.</li>
        <li><b>مدونة قواعد السلوك الوظيفي وأخلاقيات الوظيفة العامة</b> الصادرة بقرار مجلس الوزراء رقم ٥٥٥، وتقوم على النزاهة والأمانة والعدالة والمساءلة وحسن التعامل مع المستفيدين.</li>
      </ul></div>

    <div className="eth-card"><h2>🤲 تنبيه: طلابك أمانة</h2>
      <div className="eth-warn"><ul style={{ margin: 0, paddingRight: 18 }}>
        <li><b>الرحمة والرفق:</b> عامل طلابك كما تحب أن يُعامَل أبناؤك؛ فالكلمة الطيبة تبني، والقسوة تهدم ما بنته سنوات.</li>
        <li><b>لا عقاب بدنياً ولا نفسياً:</b> فقد نصّ الميثاق على أن الطالب ينفر من المدرسة التي يُستخدم فيها العقاب البدني والنفسي، وأن المربي القدير يتجنبهما وينهى عنهما. ولا سخرية ولا تحقير ولا تشهير.</li>
        <li><b>العدل بينهم:</b> في العطاء والتعامل والرقابة والتقويم، دون محاباة أو تمييز.</li>
        <li><b>صون الكرامة والخصوصية:</b> حافظ على أسرار الطلاب وأحوال أسرهم، ولا تتداول صورهم أو بياناتهم إلا في حدود العمل الرسمي.</li>
        <li><b>العناية بالأضعف:</b> المتعثر دراسياً، وذو الظروف الخاصة، والجديد، والخجول؛ هؤلاء أحوج الناس إلى صبرك وتشجيعك.</li>
        <li><b>السلامة أولاً:</b> لا تترك الصف دون إشراف، وبلّغ فوراً عن أي خطر أو إيذاء أو حالة يُشتبه فيها بتعرض طالب للأذى.</li>
        <li><b>الأمانة في الأداء:</b> وقت الحصة حق الطالب، والتحضير والتصحيح والرصد أمانة، والدرجة شهادة لا يجوز فيها المجاملة ولا الظلم.</li>
      </ul></div></div>

    <div className="eth-card"><h2>📜 مواد الميثاق في سطور</h2>
      <div className="eth-grid">{ARTS.map(([n, t, d]) => <div key={n} className="eth-art"><b><i>المادة {n}</i>{t}</b><p>{d}</p></div>)}</div>
      <p style={{ fontSize: 12.5, color: "#6b7280", marginTop: 10 }}>ملخص استرشادي؛ والنص المعتمد هو ما في الكتيب الرسمي أدناه.</p></div>
  </>;
}

const compress = (file, max = 1000) => new Promise((ok, no) => { const r = new FileReader(); r.onerror = no; r.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => { const s = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL("image/jpeg", 0.72)); }; im.src = r.result; }; r.readAsDataURL(file); });

// ───── واجهة المعلم/المنسوب ─────
export function EthicsMine({ api, me = {} }) {
  const k = keyOf(me.name), [D, setD] = useState(null), [read, setRead] = useState(false), [pad, setPad] = useState(false), [cm, setCm] = useState(""), [cap, setCap] = useState(""), [busy, setBusy] = useState("");
  const load = async () => { const [s, c, ev] = await Promise.all([api.maGet(`${ETH_NODE}/s/${k}`), api.maGet(`${ETH_NODE}/c/${k}`), api.maGet(`${ETH_NODE}/ev/${k}`)]); setD({ s: obj(s), c: obj(c), ev: obj(ev) }); setCm(obj(c).t || ""); };
  useEffect(() => { if (k) load(); }, [k]);
  const SigPad = api.SigPad;
  const sign = async img => { setPad(false); setBusy("s"); const v = { img, at: Date.now(), n: me.name, src: "self" }; const ok = await api.maPut(`${ETH_NODE}/s/${k}`, v); setBusy(""); if (ok === false) return alert("⚠️ تعذّر حفظ التوقيع — تحقق من الاتصال"); setD(d => ({ ...d, s: v })); };
  const saveCm = async () => { setBusy("c"); const ok = await api.maPut(`${ETH_NODE}/c/${k}`, { t: cm.trim(), at: Date.now(), n: me.name }); setBusy(""); if (ok === false) alert("⚠️ تعذّر الحفظ"); else load(); };
  const addEv = async f => { if (!f) return; if (Object.keys(D.ev).length >= 4) return alert("الحد الأعلى ٤ شواهد"); setBusy("e"); try { const img = await compress(f); const id = "e" + Date.now(); const ok = await api.maPut(`${ETH_NODE}/ev/${k}/${id}`, { img, cap: cap.trim(), at: Date.now() }); if (ok === false) alert("⚠️ تعذّر رفع الشاهد"); setCap(""); await load(); } catch { alert("تعذّر قراءة الصورة"); } setBusy(""); };
  const delEv = async id => { if (!confirm("حذف هذا الشاهد؟")) return; await api.maPut(`${ETH_NODE}/ev/${k}/${id}`, { off: 1 }); load(); };
  const signed = D && D.s.img;
  const evs = D ? Object.entries(D.ev).filter(([, v]) => v && v.img && !v.off) : [];
  return <div className="eth"><style>{CSS}</style>
    <div className="eth-hero"><span className="k">وزارة التعليم • التوجيه السامي ٢١١/م ب</span><h1>ميثاق أخلاقيات مهنة التعليم</h1><p>اطّلع على الميثاق كاملاً، ثم وقّع بالإقرار، وأضف — إن شئت — شاهداً على التزامك وتعليقك.</p>
      <div className="eth-stats"><div><b>{signed ? "✅" : "⏳"}</b><span>{signed ? "تم الإقرار " + hij(D.s.at) : "لم توقّع بعد"}</span></div><div><b>{ar(evs.length)}</b><span>شواهدي</span></div></div></div>
    <EthIntro teacher />
    <div className="eth-card"><h2>📖 الكتيب الرسمي</h2><EthBook /></div>
    <div className="eth-card"><h2>✍️ الإقرار والتوقيع</h2>
      <div className="eth-pledge"><p>أنا / <b>{me.name}</b> — {ETH_PLEDGE}</p>
        {!D ? <span>جارٍ التحميل…</span> : signed ? <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}><img src={D.s.img} alt="" style={{ height: 70, background: "#fff", border: "1px solid #eee", borderRadius: 8 }} /><b style={{ color: "#166534" }}>✅ تم التوقيع بتاريخ {hij(D.s.at)}</b></div>
          : <><label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 800, marginBottom: 10 }}><input type="checkbox" checked={read} onChange={e => setRead(e.target.checked)} /> اطّلعت على الميثاق كاملاً وفهمت ما فيه</label>
            <button className="eth-btn p" disabled={!read || busy === "s"} onClick={() => setPad(true)}>✍️ وقّع الإقرار</button></>}</div>
      {pad && SigPad && <div style={{ marginTop: 12 }}><SigPad title="توقيع الإقرار بميثاق أخلاقيات مهنة التعليم" onDone={sign} onCancel={() => setPad(false)} /></div>}</div>
    <div className="eth-card"><h2>💬 تعليقي</h2>
      <textarea className="eth-in" rows={3} value={cm} onChange={e => setCm(e.target.value)} placeholder="رأيك، أو كيف تُجسّد قيم الميثاق في عملك اليومي، أو مقترح للمدرسة…" />
      <div style={{ marginTop: 8 }}><button className="eth-btn p" disabled={busy === "c"} onClick={saveCm}>💾 حفظ التعليق</button></div></div>
    <div className="eth-card"><h2>📎 شواهد التزامي</h2>
      <p style={{ fontSize: 13.5, color: "#4b5563" }}>صورة لموقف أو مبادرة أو ممارسة تُجسّد قيم الميثاق (مثل: تكريم طالب، تواصل مع ولي أمر، دعم طالب متعثر). لا تضع صوراً تُظهر وجوه الطلاب أو بياناتهم.</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", margin: "8px 0" }}>
        <input className="eth-in" style={{ maxWidth: 360 }} value={cap} onChange={e => setCap(e.target.value)} placeholder="وصف قصير للشاهد" />
        <label className="eth-btn g" style={{ display: "inline-block" }}>{busy === "e" ? "⏳ جارٍ الرفع…" : "📷 إضافة صورة"}<input type="file" accept="image/*" hidden onChange={e => addEv(e.target.files[0])} /></label></div>
      <div className="eth-ev">{evs.map(([id, v]) => <figure key={id}><img src={v.img} alt="" /><figcaption>{v.cap || "—"} <button className="eth-btn r" style={{ padding: "1px 6px", fontSize: 11 }} onClick={() => delEv(id)}>حذف</button></figcaption></figure>)}</div></div>
  </div>;
}

// ───── واجهة الإدارة ─────
export function EthicsAdmin({ api, me = {} }) {
  const [tab, setTab] = useState("book"), [names, setNames] = useState([]), [D, setD] = useState({ s: {}, c: {}, ev: {}, cfg: {} }), [bank, setBank] = useState({}), [busy, setBusy] = useState(""), [q, setQ] = useState(""), [add, setAdd] = useState(""), [open, setOpen] = useState(null);
  const load = async () => {
    const [d, nm] = await Promise.all([api.maGet(ETH_NODE), api.names ? api.names().catch(() => []) : []]);
    const dd = obj(d); const cfg = obj(dd.cfg); const ex = new Set((cfg.ex || []).map(norm));
    const all = [...new Set([...(nm || []), ...(cfg.extra || [])].map(s => String(s).trim()).filter(Boolean))].filter(n => !ex.has(norm(n)));
    setNames(all); setD({ s: obj(dd.s), c: obj(dd.c), ev: obj(dd.ev), cfg });
    const L = []; try { Object.values(obj(await api.maGet("school-sigbank/p"))).forEach(v => { if (v && v.n && v.img) L.push(v); }); } catch {}
    try { Object.values(obj(await api.tSigs())).forEach(v => { if (v && v.n && v.img) L.push(v); }); } catch {}
    const m = {}; all.forEach(n => { const a = toks(n); const hit = L.filter(v => { const b = toks(v.n); return b.length && a.length && a[0] === b[0] && a[a.length - 1] === b[b.length - 1]; }).sort((x, y) => (y.at || 0) - (x.at || 0))[0]; if (hit) m[norm(n)] = hit.img; });
    const pr = api.principal; if (pr && !m[norm(pr)]) { const a = toks(pr); const h = L.find(v => { const b = toks(v.n); return b[0] === a[0] && b[b.length - 1] === a[a.length - 1]; }); if (h) m[norm(pr)] = h.img; } setBank(m);
  };
  useEffect(() => { load(); }, []);
  const rows = useMemo(() => names.map(n => { const k = keyOf(n); const s = obj(D.s[k]); const ev = Object.values(obj(D.ev[k])).filter(v => v && v.img && !v.off); return { n, k, s: s.img ? s : null, c: obj(D.c[k]).t || "", ev, b: bank[norm(n)] }; }), [names, D, bank]);
  const done = rows.filter(r => r.s).length, left = rows.length - done;
  const vis = rows.filter(r => !q || norm(r.n).includes(norm(q)));
  const put = async (k, v) => { const ok = await api.maPut(`${ETH_NODE}/s/${k}`, v); if (ok === false) { alert("⚠️ تعذّر الحفظ"); return false; } setD(d => ({ ...d, s: { ...d.s, [k]: v } })); return true; };
  const fromBank = r => put(r.k, { img: r.b, at: Date.now(), n: r.n, src: "bank" });
  const unsign = async r => { if (!confirm(`إلغاء توقيع ${r.n}؟`)) return; await put(r.k, { off: 1, at: Date.now() }); };
  const ask = r => api.sigReqSend ? api.sigReqSend(r.n, { src: "ethics", key: r.k, title: "📜 الإقرار بميثاق أخلاقيات مهنة التعليم", role: "منسوب المدرسة", by: "إدارة المدرسة", sigPath: `${ETH_NODE}/s/${r.k}`, note0: ETH_PLEDGE }) : Promise.resolve(false);
  const bulk = async kind => {
    const L = rows.filter(r => !r.s && (kind === "bank" ? r.b : true)); if (!L.length) return alert(kind === "bank" ? "لا توجد تواقيع محفوظة لمن لم يوقّع" : "الجميع وقّعوا ✅");
    if (!confirm(kind === "bank" ? `اعتماد التوقيع المحفوظ في بنك التواقيع لـ ${ar(L.length)} منسوب؟` : `إرسال طلب توقيع إلى ${ar(L.length)} منسوب لم يوقّع؟`)) return;
    setBusy(kind); let n = 0; for (const r of L) { const ok = kind === "bank" ? await fromBank(r) : await ask(r); if (ok !== false) n++; } setBusy(""); alert(`✅ تم: ${ar(n)} من ${ar(L.length)}`);
  };
  const base = (typeof location !== "undefined" ? location.origin : "");
  const wa = () => { const t = `السلام عليكم ورحمة الله وبركاته\nالزملاء الكرام منسوبي ${api.school || "المدرسة"}\nنأمل الاطلاع على *ميثاق أخلاقيات مهنة التعليم* والتوقيع بالإقرار وإضافة شواهد الالتزام عبر الرابط (الدخول برقم الهوية):\n📜 للمعلمين: ${base}/#teacher:ethics\n🗂️ للإداريين: ${base}/#staff:ethics\nشاكرين تعاونكم\nمدير المدرسة`; try { navigator.clipboard.writeText(t); alert("📋 نُسخت الرسالة — الصقها في مجموعة المعلمين"); } catch { prompt("انسخ الرسالة:", t); } };
  const saveCfg = async cfg => { await api.maPut(`${ETH_NODE}/cfg`, cfg); setD(d => ({ ...d, cfg })); load(); };
  const addName = () => { const n = add.trim(); if (!n) return; saveCfg({ ...D.cfg, extra: [...(D.cfg.extra || []), n], ex: (D.cfg.ex || []).filter(x => norm(x) !== norm(n)) }); setAdd(""); };
  const hide = n => { if (!confirm(`إخفاء ${n} من سجل الميثاق؟`)) return; saveCfg({ ...D.cfg, ex: [...(D.cfg.ex || []), n], extra: (D.cfg.extra || []).filter(x => norm(x) !== norm(n)) }); };
  const print = () => {
    const pr = api.principal || ""; const prSig = bank[norm(pr)];
    const tr = rows.map((r, i) => `<tr><td>${ar(i + 1)}</td><td style="text-align:right;font-weight:700">${esc(r.n)}</td><td>${r.s ? hij(r.s.at) : ""}</td><td>${r.s ? `<img src="${r.s.img}" style="height:30px;max-width:110px;object-fit:contain">` : ""}</td></tr>`).join("");
    const h = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><title>سجل الإقرار بميثاق أخلاقيات مهنة التعليم</title><style>@page{size:A4;margin:12mm}body{font-family:"Noto Naskh Arabic","Traditional Arabic",serif;color:#1b2533;font-size:12.5pt}
      .hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px double #b8923a;padding-bottom:6px;font-weight:700;color:#0f2a4a;font-size:11pt;line-height:1.6}.hd img{height:58px}
      h1{text-align:center;color:#0f2a4a;font-size:19pt;margin:12px 0 2px}.sub{text-align:center;color:#7a5f1f;font-size:11pt}
      .pl{border:1.5px solid #b8923a;border-radius:10px;padding:8px 12px;margin:10px 0;background:#fffdf6;line-height:1.9;font-size:12pt}
      table{width:100%;border-collapse:collapse;font-size:11.5pt}th{background:#0f2a4a;color:#f3d58c;padding:5px;border:1px solid #0f2a4a}td{border:1px solid #c3ccd9;padding:3px 6px;text-align:center;height:34px}tr{break-inside:avoid}
      .ft{display:flex;justify-content:space-between;margin-top:16px;font-weight:700;color:#0f2a4a}.ft img{height:44px;display:block;margin-top:4px}</style></head><body>
      <div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة</div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}<div style="text-align:left">${esc(api.school || "")}<br>العام الدراسي ١٤٤٨هـ</div></div>
      <h1>سجل الاطلاع والإقرار بميثاق أخلاقيات مهنة التعليم</h1><div class="sub">المعتمد وفق التوجيه السامي الكريم رقم ٢١١/م ب في ٨/١/١٤٢٧هـ</div>
      <div class="pl">نحن منسوبي المدرسة الموقعين أدناه: ${esc(ETH_PLEDGE)}</div>
      <table><tr><th style="width:36px">م</th><th>الاسم</th><th style="width:110px">تاريخ الإقرار</th><th style="width:140px">التوقيع</th></tr>${tr}</table>
      <div class="ft"><div>عدد الموقعين: ${ar(done)} من ${ar(rows.length)}</div><div>مدير المدرسة<br>${esc(pr)}${prSig ? `<img src="${prSig}">` : ""}</div></div></body></html>`;
    api.print ? api.print(h) : (() => { const w = window.open(""); w.document.write(h); w.document.close(); })();
  };
  return <div className="eth"><style>{CSS}</style>
    <div className="eth-hero"><span className="k">شاهد الالتزام المهني • ١٤٤٨هـ</span><h1>ميثاق أخلاقيات مهنة التعليم</h1><p>الاطلاع والإقرار والتوقيع لجميع منسوبي المدرسة، مع تعليقاتهم وشواهد التزامهم.</p>
      <div className="eth-stats"><div><b>{ar(rows.length)}</b><span>منسوباً</span></div><div><b>{ar(done)}</b><span>وقّعوا</span></div><div><b>{ar(left)}</b><span>لم يوقّعوا</span></div><div><b>{rows.length ? ar(Math.round(done / rows.length * 100)) + "٪" : "—"}</b><span>نسبة الإقرار</span></div><div><b>{ar(rows.filter(r => r.ev.length || r.c).length)}</b><span>أضافوا شواهد/تعليقات</span></div></div></div>
    <div className="eth-tabs">{[["book", "📖 الميثاق"], ["sig", "✍️ سجل الإقرار والتوقيع"], ["ev", "💬 التعليقات والشواهد"]].map(([id, t]) => <button key={id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>{t}</button>)}
      <button onClick={print}>🖨️ طباعة السجل</button><button onClick={wa}>🔗 نسخ رسالة المعلمين</button></div>
    {tab === "book" && <><EthIntro /><div className="eth-card"><h2>📖 الكتيب الرسمي</h2><EthBook /></div></>}
    {tab === "sig" && <div className="eth-card"><h2>✍️ سجل الإقرار والتوقيع</h2>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
        <input className="eth-in" style={{ maxWidth: 240 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 بحث بالاسم" />
        <button className="eth-btn p" disabled={!!busy} onClick={() => bulk("req")}>{busy === "req" ? "⏳" : "📨"} إرسال طلب التوقيع لمن لم يوقّع</button>
        <button className="eth-btn g" disabled={!!busy} onClick={() => bulk("bank")}>{busy === "bank" ? "⏳" : "📥"} اعتماد التواقيع المحفوظة</button>
        <input className="eth-in" style={{ maxWidth: 200 }} value={add} onChange={e => setAdd(e.target.value)} placeholder="إضافة اسم منسوب" /><button className="eth-btn l" onClick={addName}>➕ إضافة</button></div>
      <p style={{ fontSize: 12.5, color: "#6b7280", margin: "0 0 8px" }}>«طلب التوقيع» يصل للمنسوب في بوابته فيوقّع بنفسه بعد الاطلاع، وهو الأوثق. و«اعتماد التوقيع المحفوظ» يضع توقيعه الموجود في بنك التواقيع.</p>
      <div style={{ overflowX: "auto" }}><table className="eth-tbl"><thead><tr><th>م</th><th style={{ textAlign: "right" }}>الاسم</th><th>الحالة</th><th>التوقيع</th><th>إجراء</th></tr></thead><tbody>
        {vis.map((r, i) => <tr key={r.k}><td>{ar(i + 1)}</td><td style={{ fontWeight: 800 }}>{r.n}</td>
          <td>{r.s ? <span className="eth-chip" style={{ background: "#dcfce7", color: "#166534" }}>✅ {hij(r.s.at)}{r.s.src === "bank" ? " • محفوظ" : ""}</span> : <span className="eth-chip" style={{ background: "#fef3c7", color: "#92400e" }}>⏳ لم يوقّع</span>}</td>
          <td>{r.s && <img className="eth-sig" src={r.s.img} alt="" />}</td>
          <td style={{ whiteSpace: "nowrap" }}>{r.s ? <button className="eth-btn r" style={{ padding: "4px 10px" }} onClick={() => unsign(r)}>إلغاء</button> : <>
            <button className="eth-btn p" style={{ padding: "4px 10px" }} onClick={async () => { const ok = await ask(r); alert(ok === false ? "⚠️ تعذّر الإرسال (قد لا يكون للمنسوب رابط دخول)" : `📨 أُرسل طلب التوقيع إلى ${r.n}`); }}>📨 طلب</button>{" "}
            {r.b && <button className="eth-btn g" style={{ padding: "4px 10px" }} onClick={() => fromBank(r)}>📥 المحفوظ</button>}{" "}
            <button className="eth-btn l" style={{ padding: "4px 8px" }} title="إخفاء من السجل" onClick={() => hide(r.n)}>✕</button></>}</td></tr>)}
      </tbody></table></div></div>}
    {tab === "ev" && <div className="eth-card"><h2>💬 التعليقات والشواهد</h2>
      {!rows.some(r => r.c || r.ev.length) && <p style={{ color: "#6b7280" }}>لم يُضف أحد تعليقاً أو شاهداً بعد.</p>}
      {rows.filter(r => r.c || r.ev.length).map(r => <div key={r.k} className="eth-art" style={{ marginBottom: 10 }}>
        <b onClick={() => setOpen(open === r.k ? null : r.k)} style={{ cursor: "pointer" }}><i>{r.s ? "✅" : "⏳"}</i>{r.n} <span style={{ color: "#6b7280", fontWeight: 600, fontSize: 12 }}>— {ar(r.ev.length)} شاهد</span></b>
        {r.c && <p>💬 {r.c}</p>}
        {(open === r.k || r.ev.length <= 2) && <div className="eth-ev" style={{ marginTop: 8 }}>{r.ev.map((v, j) => <figure key={j}><a href={v.img} target="_blank" rel="noreferrer"><img src={v.img} alt="" /></a><figcaption>{v.cap || "—"}</figcaption></figure>)}</div>}</div>)}</div>}
  </div>;
}
