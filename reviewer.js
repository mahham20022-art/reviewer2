/* Reviewer 2 · draft screen. A deterministic methodological screen of an abstract or methods section.
   It flags wording and missing reporting items; it does not judge the science itself. */
window.RV = (() => {
const {D} = window.MJ;

/* ---------- 1. which design does the text describe? (first match wins; order matters) ---------- */
const DESIGNS = [
  ['sr-ma',        /systematic review|meta-?analys|مراجعة منهجية|تحليل تلوي/i],
  ['scoping',      /scoping review|مراجعة نطاقية|مراجعة استكشافية/i],
  ['mm-conv',      /mixed[- ]methods?|منهج مختلط/i],
  ['tte',          /target trial/i],
  ['ni-rct',       /non-?inferiority|عدم الدونية/i],
  ['cluster-rct',  /cluster[- ]randomi[sz]ed|عنقودي/i],
  ['crossover-rct',/cross-?over (trial|design|study)|تجربة تبادلية/i],
  ['rct',          /randomi[sz]ed|randomly (assigned|allocated)|\bRCT\b|معشّ?اة|توزيع(اً)? عشوائي/i],
  ['pm-val',       /external(ly)? validat|التحقق الخارجي/i],
  ['pm-dev',       /prediction model|predictive model|risk score|nomogram|machine[- ]learning model|developed (a|an) (model|score|tool)|نموذج(اً)? تنبؤي/i],
  ['dta',          /diagnostic accuracy|sensitivity and specificity|reference standard|الدقة التشخيصية|المعيار المرجعي/i],
  ['nested-cc',    /nested case[- ]control/i],
  ['case-control', /case[- ]control|حالات وشواهد|الحالات والشواهد/i],
  ['sccs',         /self[- ]controlled case series/i],
  ['case-crossover',/case[- ]crossover/i],
  ['its',          /interrupted time[- ]series|سلاسل زمنية متقطعة/i],
  ['cba',          /difference[- ]in[- ]differences|controlled before[- ]and[- ]after/i],
  ['before-after', /before[- ]and[- ]after|pre[- ]post|pre- and post-|قبل وبعد/i],
  ['ecological',   /ecologic(al)? (study|analysis)|دراسة إيكولوجية|دراسة بيئية/i],
  ['cohort-pro',   /prospective (cohort|observational|study)|prospectively (followed|enrolled|recruited)|أترابية استقبالية|استقبالية|استباقية/i],
  ['cohort-retro', /retrospective|chart review|medical records were reviewed|registry[- ]based cohort|\bcohort\b|استرجاعية|أترابية/i],
  ['qual-desc',    /qualitative|semi-structured interview|focus group|thematic analysis|grounded theory|phenomenolog|نوعية|مقابلات شبه منظمة|مجموعات نقاش|تحليل موضوعي/i],
  ['survey',       /questionnaire|\bsurvey\b|استبانة|استبيان|مسح/i],
  ['cross-analytic',/cross[- ]sectional|مقطعية/i],
  ['case-series',  /case series|we (report|describe|present) (\d+|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen) (patients|cases)|سلسلة حالات/i],
  ['obs',          /observational (study|cohort|analysis|data)|registry|database study|real[- ]world|دراسة رصدية|بيانات رصدية/i],
  ['case-report',  /case report|we (report|present|describe) (a|an) (\d+-year-old|patient|case|rare)|تقرير حالة|نعرض حالة/i],
];
/* a design the text names only loosely, or a synthesis, gets the claim ceiling of what it actually rests on */
function ceiling(d, text){
  if (!d) return {lvl:3, k:null};
  if (d === 'obs') return {lvl:3, k:null};
  if (d === 'sr-ma') return /randomi[sz]ed|\bRCTs?\b|معشّ?اة/i.test(text) && !/observational|cohort|رصدية|أترابية/i.test(text) ? {lvl:4, k:null} : {lvl:3, k:null};
  return {lvl: D[d]?.lvl || 0, k: D[d]?.k || null};
}
function detectDesign(text){
  for (const [id, re] of DESIGNS){ const m = text.match(re); if (m) return {id, hit:m[0]}; }
  return null;
}
const GUIDE = id => ({rct:'consort','cluster-rct':'consort','crossover-rct':'consort','ni-rct':'consort','pragmatic-rct':'consort','test-rct':'consort',
  dta:'stard','dx-cc':'stard','pm-dev':'tripod','pm-val':'tripod','sr-ma':'prisma',scoping:'prisma','case-report':'care','case-series':'care',
  survey:'cross','qual-desc':'coreq',phenom:'coreq',grounded:'coreq',ethno:'coreq'}[id] || 'strobe');

/* ---------- 2. wording rules ---------- */
const W = (en, ar) => ({en, ar});
const CAUSAL = /(?<![-\w])(?:causes?(?![-\w])|caused|causing|causal (?:role|effect|link)|leads? to|led to|results? in|resulted in|is responsible for|was responsible for|contributes? to|contributed to)\b|يسبّ?ب|تسبّ?ب|يؤدي إلى|تؤدي إلى|أدى إلى|أدت إلى|يساهم في|ساهم في|تساهم في/gi;
const EFFECT = /\b(effects? of|impacts? of|influences? of|reduces|reduced(?= (?:the )?(?:risk|mortality|incidence|disability|rates?|odds|length of stay|need for))|improves|improved(?= (?:the )?(?:outcome|survival|mortality|function))|prevents?|prevented|protects against|protective (?:effect|against)|(?:increases|decreases|lowers) the risk|will (?:prevent|reduce|improve|lower|decrease))\b|يقلّ?ل|قلّ?ل من|يحسّ?ن|حسّ?ن من|يمنع|منع|يحمي|(?<!حجم )(?<!حجم ال)تأثير(?! حجم)/gi;
const CERTAIN = /\b(proven|proved|proves|prove|proof|demonstrates? that|demonstrated that|confirms? that|confirmed that|establish(?:es|ed) that|definitively|clearly shows?)\b|أثبتت|أثبت|يثبت|تثبت|يؤكد أن|أكدت أن|بشكل قاطع/gi;
const GENERAL = /\b(all patients|every patient|in all (?:residents|patients|adults|children)|universally|the general population|worldwide|in general)\b|جميع المرضى|كل المرضى|بشكل عام|في كل مكان/gi;
const SPIN = /\b(trend(?:ed)? towards? (?:statistical )?significance|marginally significant|nearly significant|approach(?:ed|ing) (?:statistical )?significance|borderline significan\w*)\b|اقترب من الدلالة|دلالة حدّية/gi;
const P000 = /\bp\s*[=<]\s*0?\.000\b/gi;
const EFFECTIVE = /\b(is|was|are|were) (?:highly )?(effective|efficacious|safe)\b|\bshould be used\b|\bfirst[- ]line\b|فعّال|فعال|آمن|يجب استخدامه/gi;
const READY = /\b(ready for (?:clinical )?use|can be used in (?:clinical )?practice|should be (?:implemented|used)|will improve (?:patient )?outcomes?|clinical use)\b|جاهز للاستخدام/gi;
const NODIFF = /\b(no (?:significant )?difference|as effective as|equivalent to|did not differ)\b|لا فرق|لم يختلف|بنفس الفعالية/gi;
const TEMPORAL = /\b(predict(?:s|ed|or|ors)?|risk factors?|development of|developed)\b|عامل خطر|عوامل الخطر|يتنبأ/gi;
const PCT = /\b\d+(?:\.\d+)?\s?%|\bmajority of (?:participants|respondents)\b/gi;

const RW = { // safe rewrites for single words/phrases
  'causes':'is associated with','cause':'are associated with','caused':'was associated with','causing':'associated with','leads to':'is associated with','lead to':'are associated with','led to':'was associated with',
  'results in':'is associated with','resulted in':'was associated with','is responsible for':'is associated with','was responsible for':'was associated with',
  'contributes to':'is associated with','contribute to':'are associated with','contributed to':'was associated with',
  'reduces':'is associated with lower','improves':'is associated with better','prevents':'is associated with fewer','prevented':'was associated with fewer','prevent':'are associated with fewer','effect of':'association of','effects of':'associations of','impact of':'association of',
  'proves':'suggests','prove':'suggest','proved':'suggested','proven':'suggested','demonstrates that':'suggests that','demonstrated that':'suggested that','confirms that':'supports that','confirmed that':'supported that','definitively':'','clearly shows':'suggests',
  'all patients':'patients like those studied','every patient':'patients like those studied','universally':'in this population','the general population':'populations like the one studied',
  'يسبب':'يرتبط ب','تسبب':'ترتبط ب','يؤدي إلى':'يرتبط ب','أدى إلى':'ارتبط ب','يثبت':'يشير إلى','تثبت':'تشير إلى','أثبت':'أشار إلى','أثبتت':'أشارت إلى','يساهم في':'يرتبط ب','ساهم في':'ارتبط ب','جميع المرضى':'المرضى المشابهين لمن دُرسوا',
};
const rw = s => { const k = s.toLowerCase(); return k in RW ? RW[k] : null; };

function rules(d, text){
  const {lvl, k} = ceiling(d, text);
  const weak = lvl > 0 && lvl <= 2, cohortish = ['cohort-retro','cohort-pro','inception','registry','obs','case-control','nested-cc','prog-factor'].includes(d);
  const R = [];
  R.push({re:CAUSAL, on: lvl < 4, sev:'major', src:['hernan-cword','haber'],
    t: W('Causal language','لغة سببية'),
    w: weak || k ? W('This design cannot support a causal claim. Describe what you observed.','هذا التصميم لا يدعم ادعاءً سببياً. صف ما رصدته.')
                 : W('Observational data: say “associated with”, or state your causal question and its assumptions (confounders, a causal diagram) explicitly.','بيانات رصدية: قل «ارتبط بـ»، أو صرّح بسؤالك السببي وافتراضاته (العوامل المربكة، رسم سببي).')});
  R.push({re:EFFECT, on: lvl < 4 && !['its','tte','cba'].includes(d), sev: weak || k || d==='case-series' || d==='case-report' ? 'major' : 'verb', src:['haber','gs-bias'],
    t: W('Effect wording','صياغة تدل على أثر'),
    w: W('“Reduced”, “improved”, “effect of” imply the exposure changed the outcome. Without randomisation, write the association.','«قلّل» و«حسّن» و«أثر» توحي بأن التعرّض غيّر النتيجة. دون توزيع عشوائي، اكتب الارتباط.')});
  R.push({re:CERTAIN, on:true, sev: lvl < 4 ? 'major' : 'minor', src:['boutron'],
    t: W('Overstated certainty','يقين مبالغ فيه'),
    w: W('One study rarely proves anything. “Suggests” or “supports” is accurate; reviewers read “proves” as spin.','نادراً ما تثبت دراسة واحدة شيئاً. «يشير» أو «يدعم» أدق؛ ويقرأ المراجعون «يثبت» على أنها مبالغة.')});
  R.push({re:GENERAL, on:true, sev:'minor', src:['boutron'],
    t: W('Over-generalisation','تعميم زائد'),
    w: W('Results apply to people like those you studied. Name the population instead of “all patients”.','تنطبق النتائج على من يشبهون من درستهم. سمِّ المجتمع بدل «جميع المرضى».')});
  R.push({re:SPIN, on:true, sev:'major', src:['boutron','asa'],
    t: W('Spin on a non-significant result','تجميل نتيجة غير دالة'),
    w: W('“Trend toward significance” is spin. Report the effect size with its 95% CI and let the interval speak.','«اتجاه نحو الدلالة» تجميل. اكتب حجم الأثر مع فاصل الثقة 95% ودع الفاصل يتكلم.')});
  R.push({re:P000, on:true, sev:'minor', src:['asa'],
    t: W('p = 0.000','p = 0.000'),
    w: W('A p-value is never zero. Write p < 0.001, with the effect size and its CI.','القيمة الاحتمالية لا تساوي صفراً أبداً. اكتب p < 0.001 مع حجم الأثر وفاصل الثقة.')});
  R.push({re:EFFECTIVE, on: ['case-series','case-report','before-after','cross-analytic','survey','cohort-retro','cohort-pro','obs','registry','dta','dx-cc'].includes(d), sev:'major', src:['gs-desc','boutron'],
    t: W('Efficacy or safety claim','ادعاء فعالية أو أمان'),
    w: cohortish ? W('Your groups chose (or were given) treatment for reasons that also affect the outcome: confounding by indication. Report the adjusted association, not efficacy.','اختار المرضى (أو أطباؤهم) العلاج لأسباب تؤثر أيضاً في النتيجة: إرباك الاستطباب. اكتب الارتباط المعدّل، لا الفعالية.')
     : ['dta','dx-cc'].includes(d) ? W('Accuracy is not effectiveness. Report sensitivity and specificity with CIs; benefit to patients needs a test-treatment trial.','الدقة ليست فعالية. اكتب الحساسية والنوعية مع فواصل الثقة؛ فائدة المريض تحتاج تجربة استراتيجية اختبار وعلاج.')
     : W('Efficacy and safety need a comparison group and enough patients for rare harms. Describe outcomes after treatment instead.','الفعالية والأمان يحتاجان مجموعة مقارنة وعدداً كافياً لرصد الأضرار النادرة. صف النتائج بعد العلاج بدلاً من ذلك.')});
  R.push({re:READY, on: ['pm-dev','dta','dx-cc','pm-val','prog-factor'].includes(d), sev:'major', src:['tripod','steyerberg'],
    t: W('Readiness claim without the evidence','ادعاء الجاهزية دون دليله'),
    w: d === 'pm-dev' ? W('A model is not ready for practice until it is externally validated, with calibration reported. Improving outcomes needs an impact study.','لا يكون النموذج جاهزاً للممارسة قبل التحقق الخارجي مع تقرير المعايرة. وتحسين النتائج يحتاج دراسة أثر.')
                      : W('Accuracy or validation does not show better patient outcomes; that needs a test-treatment or impact study.','الدقة أو التحقق لا يثبتان تحسّن نتائج المرضى؛ ذلك يحتاج دراسة استراتيجية أو دراسة أثر.')});
  R.push({re:NODIFF, on: d !== 'ni-rct', sev:'minor', src:['altman-bland'],
    t: W('“No difference” is not “the same”','«لا فرق» لا تعني «متساويان»'),
    w: W('Absence of evidence is not evidence of absence. Report the CI; claiming equivalence needs a non-inferiority or equivalence design.','غياب الدليل ليس دليلاً على الغياب. اكتب فاصل الثقة؛ وادعاء التكافؤ يحتاج تصميم عدم الدونية أو التكافؤ.')});
  R.push({re:TEMPORAL, on: d === 'cross-analytic' || d === 'survey', sev:'minor', src:['wang'],
    t: W('Time order assumed','افتراض ترتيب زمني'),
    w: W('“Predictor”, “risk factor” and “development of” imply time order that a snapshot cannot show. Use “correlate” or “associated factor”.','«منبئ» و«عامل خطر» و«ظهور» توحي بترتيب زمني لا تبيّنه اللقطة الواحدة. استخدم «عامل مرتبط».')});
  R.push({re:PCT, on: k === 'mean', sev:'minor', src:['coreq','sandelowski'],
    t: W('Counting in a qualitative study','عدّ في دراسة نوعية'),
    w: W('Qualitative samples are chosen for depth. Percentages suggest a frequency the design cannot estimate.','تُختار العيّنات النوعية للعمق. والنسب المئوية توحي بتكرار لا يقدّره التصميم.')});
  return R;
}

/* ---------- 3. reporting guideline: key items screened by wording ---------- */
const I = (en, ar, re) => ({n:{en, ar}, re});
const CHECK = {
 strobe:{name:'STROBE', src:'strobe', items:[
  I('Setting and dates','البيئة والتواريخ',/\b(19|20)\d\d\b|بين عامي|خلال الفترة/i),
  I('Eligibility criteria','معايير الأهلية',/inclusion|exclusion|eligib|included (patients|adults|participants)|excluded|معايير (الإدراج|الاستبعاد)|شمل|استُ?بعد/i),
  I('Confounders and adjustment','العوامل المربكة والتعديل',/adjust|confound|multivariable|multivariate|propensity|regression|معدّل|مربكة|التعديل|انحدار/i),
  I('Missing data','البيانات المفقودة',/missing|imputation|complete[- ]case|البيانات المفقودة/i),
  I('Study size','حجم الدراسة',/sample size|power calculation|\bpower\b|حجم العينة/i),
  I('Effect estimate with 95% CI','تقدير الأثر مع فاصل ثقة 95%',/95\s?%\s?(CI|confidence)|confidence interval|فاصل الثقة/i),
  I('Limitations and bias','القيود والتحيز',/limitation|bias|قيود|تحيز/i),
  I('Ethics approval','الموافقة الأخلاقية',/ethic|IRB|institutional review|consent|لجنة الأخلاقيات|موافقة/i)]},
 consort:{name:'CONSORT', src:'consort', items:[
  I('Trial registration','تسجيل التجربة',/NCT\d+|ISRCTN|registered|registration|clinicaltrials|مسجلة/i),
  I('Sequence generation','توليد التسلسل العشوائي',/computer[- ]generated|block|stratified|random(i[sz]ation)? (sequence|list)|permuted|حاسوبي|قائمة عشوائية|كتل|طبقي/i),
  I('Allocation concealment','إخفاء التخصيص',/conceal|sealed|opaque|central(?:ised|ized|ly)?[\w -]{0,20}(randomi|allocation)|web[- ]based (randomi|allocation)|إخفاء التخصيص/i),
  I('Blinding','التعمية',/blind|mask|open[- ]label|تعمية|معمّاة|مفتوحة/i),
  I('Primary outcome defined','النتيجة الأولية محددة',/primary (outcome|end ?point)|النتيجة الأولية|النتيجة الرئيسية/i),
  I('Sample size calculation','حساب حجم العينة',/sample size|\bpower\b|حجم العينة/i),
  I('Intention-to-treat','التحليل حسب نية العلاج',/intention[- ]to[- ]treat|\bITT\b|نية العلاج/i),
  I('Harms','الأضرار',/adverse|harm|safety|الأعراض الجانبية|الأضرار/i),
  I('Effect estimate with 95% CI','تقدير الأثر مع فاصل ثقة 95%',/95\s?%\s?(CI|confidence)|confidence interval|فاصل الثقة/i)]},
 stard:{name:'STARD 2015', src:'stard', items:[
  I('Reference standard named','المعيار المرجعي مسمّى',/reference standard|gold standard|المعيار المرجعي/i),
  I('Consecutive or random sampling','معاينة متتالية أو عشوائية',/consecutive|random(ly)? (selected|sampled)|متتال/i),
  I('Readers blinded','تعمية القرّاء',/blind|unaware of|masked|تعمية/i),
  I('Sensitivity and specificity with CI','الحساسية والنوعية مع فاصل الثقة',/(sensitivity|specificity)[^.]*?(CI|confidence)|فاصل الثقة/i),
  I('Indeterminate results handled','التعامل مع النتائج غير الحاسمة',/indeterminate|inconclusive|uninterpretable|غير حاسمة/i),
  I('Time between tests','الفاصل بين الاختبارين',/interval|within \d+ ?(h|hours|days)|خلال \d+/i)]},
 tripod:{name:'TRIPOD+AI', src:'tripod', items:[
  I('Outcome defined','النتيجة معرّفة',/outcome (was )?defined|defined as|عُرّفت/i),
  I('Predictors described','المنبئات موصوفة',/predictor|candidate variable|المنبئات/i),
  I('Missing data','البيانات المفقودة',/missing|imputation|المفقودة/i),
  I('Discrimination (C/AUC)','التمييز (C/AUC)',/c[- ]statistic|\bAUC\b|area under|C-index|التمييز/i),
  I('Calibration','المعايرة',/calibrat|المعايرة/i),
  I('Validation (internal/external)','التحقق (داخلي/خارجي)',/internal validation|bootstrap|cross[- ]validation|external validation|التحقق/i),
  I('Sample size / events per variable','حجم العينة / الأحداث لكل متغير',/events per (variable|predictor)|\bEPV\b|sample size|حجم العينة/i)]},
 prisma:{name:'PRISMA 2020', src:'prisma', items:[
  I('Registered protocol','بروتوكول مسجّل',/PROSPERO|CRD\d+|registered|protocol|مسجل/i),
  I('Databases searched','قواعد البيانات',/MEDLINE|PubMed|Embase|Cochrane|Scopus|Web of Science/i),
  I('Search dates','تواريخ البحث',/inception|\b(19|20)\d\d\b/i),
  I('Two independent reviewers','مراجعان مستقلان',/two (independent )?reviewers|independently|in duplicate|مراجعان/i),
  I('Risk of bias tool','أداة خطر التحيز',/risk of bias|\bRoB\b|ROBINS|Newcastle|QUADAS|خطر التحيز/i),
  I('Heterogeneity','عدم التجانس',/heterogeneity|I\s?2|I²|عدم التجانس/i),
  I('Certainty of evidence (GRADE)','درجة اليقين (GRADE)',/GRADE|certainty of (the )?evidence/i)]},
 coreq:{name:'COREQ / SRQR', src:'coreq', items:[
  I('Sampling strategy','استراتيجية المعاينة',/purposive|theoretical sampling|snowball|maximum variation|هادفة/i),
  I('Data collection method','طريقة جمع البيانات',/interview|focus group|observation|مقابلات|مجموعات نقاش/i),
  I('Recording and transcription','التسجيل والتفريغ',/audio[- ]?recorded|recorded|transcribed|تسجيل|تفريغ/i),
  I('Analysis approach','منهج التحليل',/thematic|framework analysis|grounded|interpretative|\bIPA\b|content analysis|تحليل موضوعي/i),
  I('More than one coder','أكثر من مُرمِّز',/two (researchers|authors|coders)|independently coded|double[- ]coded|مستقل/i),
  I('Saturation','التشبّع',/saturation|التشبع/i),
  I('Reflexivity','الانعكاسية',/reflexiv|positionality|الانعكاسية/i)]},
 care:{name:'CARE', src:'care', items:[
  I('Patient consent','موافقة المريض',/consent|موافقة/i),
  I('Timeline','التسلسل الزمني',/day \d|timeline|on admission|follow[- ]up|اليوم \d|المتابعة/i),
  I('Diagnostic reasoning','الاستدلال التشخيصي',/differential|ruled out|excluded|التشخيص التفريقي|استُبعد/i),
  I('Outcome and follow-up','النتيجة والمتابعة',/outcome|follow[- ]up|discharged|المتابعة|خرج/i),
  I('What is new (lesson)','الجديد (الدرس)',/first|rare|novel|lesson|highlights|نادر|أول/i)]},
 cross:{name:'CROSS', src:'cross', items:[
  I('Sampling method','طريقة المعاينة',/sampling|convenience|random(ly)? selected|snowball|المعاينة/i),
  I('Response rate','معدل الاستجابة',/response rate|responded|معدل الاستجابة/i),
  I('Questionnaire validated or piloted','الاستبانة مُحكّمة أو مجرّبة',/validated|pilot|piloted|reliability|Cronbach|محكّمة|تجريبية/i),
  I('Survey period','فترة المسح',/\b(19|20)\d\d\b|between|خلال/i),
  I('Ethics and consent','الأخلاقيات والموافقة',/ethic|IRB|consent|لجنة الأخلاقيات|موافقة/i)]},
};

/* ---------- 4. analyse ---------- */
function analyze(text, override){
  const det = detectDesign(text);
  const design = override || det?.id || null;
  const found = [];
  for (const r of rules(design, text)){
    if (!r.on) continue;
    r.re.lastIndex = 0; let m;
    while ((m = r.re.exec(text))){
      if (r.re === EFFECT && /(?:associated with|association with|ارتبط|يرتبط|ارتباط)[^.؛;]{0,25}$/i.test(text.slice(Math.max(0, m.index - 45), m.index))) continue;
      const sev = r.sev === 'verb' ? (/^(effects?|impacts?|influences?) of$|تأثير/i.test(m[0]) ? 'minor' : 'major') : r.sev;
      found.push({sev, s:m.index, e:m.index+m[0].length, hit:m[0], t:r.t, w:r.w, src:r.src, fix:rw(m[0])}); if (found.length > 60) break; }
  }
  // significance without CI, anywhere
  if (/significan|دال(ة)? إحصائي/i.test(text) && !/95\s?%\s?(CI|confidence)|confidence interval|\bCI\b|فاصل الثقة/i.test(text))
    found.push({sev:'minor', s:-1, e:-1, t:W('“Significant” without an effect size','«دال» دون حجم أثر'), w:W('Report effect sizes with 95% confidence intervals, not p-values alone.','اكتب أحجام الأثر مع فواصل ثقة 95%، لا القيم الاحتمالية وحدها.'), src:['asa']});
  if (!design) found.push({sev:'major', s:-1, e:-1, t:W('Design not named','التصميم غير مسمّى'), w:W('Name the study design in the abstract and methods (title too, ideally). Reviewers and indexers look for it first.','سمِّ تصميم الدراسة في الملخص والمنهجية (وفي العنوان إن أمكن). يبحث عنه المراجعون والمفهرسون أولاً.'), src:['strobe']});
  // keep non-overlapping spans, majors first
  found.sort((a,b) => (a.sev===b.sev?0:a.sev==='major'?-1:1) || a.s-b.s);
  const kept = []; for (const f of found){ if (f.s >= 0 && kept.some(k => k.s >= 0 && f.s < k.e && k.s < f.e)) continue; kept.push(f); }
  kept.sort((a,b) => (a.sev===b.sev?0:a.sev==='major'?-1:1) || (a.s<0) - (b.s<0) || a.s-b.s);
  const g = design ? GUIDE(design) : 'strobe', C = CHECK[g];
  const items = C.items.map(it => ({n:it.n, ok: it.re.test(text)}));
  const major = kept.filter(f => f.sev==='major').length, minor = kept.length - major, missing = items.filter(i => !i.ok).length;
  const verdict = major ? 'major' : (minor >= 3 || missing / items.length > .4) ? 'minor' : 'accept';
  return {design, detected: det, guide: C, items, findings: kept, verdict, major, minor, missing};
}

function rewrite(text, findings){
  const fx = findings.filter(f => f.s >= 0 && f.fix != null).sort((a,b) => b.s - a.s);
  let out = text;
  for (const f of fx){ const orig = text.slice(f.s, f.e); let r = f.fix; if (orig[0] === orig[0].toUpperCase() && r) r = r[0].toUpperCase() + r.slice(1); out = out.slice(0, f.s) + r + (r.endsWith('ب') ? out.slice(f.e).trimStart() : out.slice(f.e)); }
  return out.replace(/\s{2,}/g,' ').replace(/ \./g,'.');
}

const SAMPLES = {
 en:[
  {t:'Cross-sectional survey', x:'Methods: We conducted a cross-sectional survey of 412 resident physicians in Saudi Arabia in 2025 using an online questionnaire. Results: Residents sleeping less than 6 hours had higher burnout scores (p = 0.000). Night shifts lead to burnout and reduced empathy. Conclusion: This study proves that short sleep causes burnout in all residents, and sleep hygiene programmes will prevent it.'},
  {t:'Case series', x:'We describe 14 patients with anti-NMDA receptor encephalitis treated with rituximab at our centre between 2019 and 2024. Twelve patients improved. The improvement in seizure frequency showed a trend toward significance. Rituximab is effective and safe in autoimmune encephalitis and should be used first line.'},
  {t:'Prediction model', x:'We developed a machine learning model to predict 6-month mortality after intracerebral haemorrhage using data from 310 patients admitted between 2018 and 2023. The model achieved an AUC of 0.91. It is ready for clinical use and will improve outcomes.'},
 ],
 ar:[
  {t:'مسح مقطعي', x:'المنهجية: أجرينا دراسة مقطعية باستبانة إلكترونية على 412 طبيباً مقيماً في السعودية عام 2025. النتائج: كانت درجات الاحتراق الوظيفي أعلى لدى من ينامون أقل من 6 ساعات. الخلاصة: تثبت هذه الدراسة أن قلة النوم تسبب الاحتراق الوظيفي لدى جميع المرضى.'},
  {t:'سلسلة حالات', x:'نعرض سلسلة حالات من 14 مريضاً بالتهاب الدماغ المناعي عولجوا بالريتوكسيماب بين 2019 و2024. تحسّن 12 مريضاً. الريتوكسيماب فعّال وآمن ويجب استخدامه خطاً أول.'},
 ]};

return { analyze, rewrite, detectDesign, SAMPLES, CHECK };
})();
