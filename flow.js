/* Reviewer 2 · from an idea to a study design in four lenses (Purpose · Data · Intervention · Time).
   Structure follows "Research Designs — From Question to Design" (Najm, 2026). */
window.FLOW = (() => {
const W = (en, ar) => ({en, ar});

const LENS = {
  purpose:     {n:W('Purpose','الغرض'),       c:'var(--k-p)', i:'01', q:W('What do I want to know?','ماذا أريد أن أعرف؟')},
  data:        {n:W('Data','البيانات'),        c:'var(--k-d)', i:'02', q:W('Numbers or meanings?','أرقام أم معانٍ؟')},
  intervention:{n:W('Intervention','التدخّل'), c:'var(--k-i)', i:'03', q:W('Did I intervene?','هل غيّرتُ ما يحدث؟')},
  time:        {n:W('Time','الزمن'),           c:'var(--k-t)', i:'04', q:W('When, and which way?','متى أقيس؟ وبأي اتجاه؟')},
};

/* short "learn" notes per lens — optional, folded by default */
const LEARN = {
  purpose: W('Start with what you need to know: explore, describe, explain, evaluate or apply. Purposes overlap; declare yours, because it drives design and analysis.',
             'ابدأ بما تريد معرفته: استكشاف، وصف، تفسير، تقييم أو تطبيق. الأغراض تتداخل؛ أعلن غرضك لأنه يحكم التصميم والتحليل.'),
  data: W('Quantitative asks how many and how strong; qualitative asks how and why; mixed asks both, with integration planned in design, analysis and interpretation. A questionnaire plus a few interviews is not mixed methods.',
          'الكمي يسأل: كم؟ وبأي قوة؟ والنوعي: كيف؟ ولماذا؟ والمختلط يسأل الاثنين مع تكامل مخطط في التصميم والتحليل والتفسير. استبانة مع بضع مقابلات ليست بحثاً مختلطاً.'),
  intervention: W('The golden question: who decided the exposure? If life, the patient or the clinician decided, the study is observational. If you decided, it is experimental; drawing lots (randomisation) balances known and unknown confounders, but does not replace concealment, blinding or complete follow-up.',
                  'السؤال الذهبي: من قرّر التعرّض؟ إن قرّرته الحياة أو المريض أو الطبيب فالدراسة رصدية. وإن قرّرته أنت فهي تجريبية؛ والقرعة توازن العوامل المعروفة والمجهولة، لكنها لا تعوّض إخفاء التخصيص والتعمية والمتابعة الكاملة.'),
  time: W('One measurement is a snapshot: it cannot show which came first. Repeated measurement follows people over time. Prospective and retrospective are the direction of data collection, not designs of their own.',
          'القياس الواحد لقطة: لا يبيّن أيهما سبق. والقياس المتكرر يتابع الناس عبر الزمن. أما «استباقي» و«استرجاعي» فاتجاه جمع البيانات، لا تصميماً مستقلاً.'),
};

/* steps: lens, question, options (next step or design) */
const S = {
 P0:{lens:'purpose', q:W('What do you want to know?','ماذا تريد أن تعرف؟'), o:[
  {k:'explore', t:W('What is going on here?','ما الذي يحدث هنا؟'), x:W('Why do some people still choose the horse?','لماذا ما زال بعض الناس يختارون الحصان؟'), next:'D1'},
  {k:'describe',t:W('How common is it, and in whom?','ما مدى شيوعه، ولدى من؟'), x:W('How many people ride horses to hospital?','كم شخصاً يذهب إلى المستشفى بالحصان؟'), next:'D2'},
  {k:'explain', t:W('Why does it happen? What is it linked to?','لماذا يحدث؟ وبمَ يرتبط؟'), x:W('Do taxi riders arrive in better shape?','هل يصل راكبو التاكسي بحال أفضل؟'), next:'I1'},
  {k:'evaluate',t:W('Did something we tried work?','هل نجح شيء جرّبناه؟'), x:W('If we send taxis, do people arrive better?','إن أرسلنا تاكسياً، هل يصل الناس بحال أفضل؟'), next:'I2'},
  {k:'test',    t:W('Is a test accurate?','هل اختبارٌ ما دقيق؟'), x:W('Does a quick roadside check spot who is unwell?','هل يكشف فحص سريع على الطريق من هو مريض؟'), next:'T6'},
  {k:'predict', t:W('Who will do well, and who will not?','من سيتحسّن، ومن لن يتحسّن؟'), x:W('Which travellers will arrive unwell?','أي المسافرين سيصلون متعبين؟'), next:'T7'},
  {k:'review',  t:W('What do studies already say?','ماذا تقول الدراسات السابقة؟'), x:W('All published studies on transport and arrival','كل الدراسات المنشورة عن وسيلة النقل وحالة الوصول'), next:'R1'}]},
 D1:{lens:'data', q:W('Do you need numbers or meanings?','هل تحتاج أرقاماً أم معاني؟'), o:[
  {t:W('Meanings: how people see and live it','معاني: كيف يرى الناس الأمر ويعيشونه'), x:W('Interviews, observation','مقابلات، ملاحظة'), next:'D3'},
  {t:W('Both, linked on purpose','الاثنان معاً، مربوطان عن قصد'), x:W('A survey finds it, interviews explain it','استبانة تكشف، ومقابلات تفسّر'), next:'D4'},
  {t:W('Numbers','أرقام'), x:W('Counts, measures, records','أعداد، قياسات، سجلات'), next:'D2'}]},
 D2:{lens:'data', q:W('What will you describe?','ماذا ستصف؟'), o:[
  {t:W('One unusual patient','مريضاً واحداً غير معتاد'), d:'case-report'},
  {t:W('A few patients with the same thing','عدة مرضى بالأمر نفسه'), d:'case-series'},
  {t:W('How common it is right now','مدى شيوعه الآن'), d:'prevalence'},
  {t:W('What people know or do, by questionnaire','ما يعرفه الناس أو يفعلونه، باستبانة'), d:'survey'},
  {t:W('Everyone with it, collected over time','كل المصابين به، يُجمعون عبر الزمن'), d:'registry'}]},
 D3:{lens:'data', q:W('What kind of understanding?','أي نوع من الفهم؟'), o:[
  {t:W('A clear account of experiences and views','وصفاً واضحاً للتجارب والآراء'), d:'qual-desc'},
  {t:W('What it is truly like to live it','كيف يكون عيشه حقاً'), d:'phenom'},
  {t:W('How a process or decision unfolds','كيف تجري عملية أو قرار'), d:'grounded'},
  {t:W('The culture and unwritten rules of a place','ثقافة مكانٍ وقواعده غير المكتوبة'), d:'ethno'}]},
 D4:{lens:'data', q:W('In what order?','بأي ترتيب؟'), o:[
  {t:W('Both at the same time, then compared','الاثنان معاً، ثم يُقارَنان'), d:'mm-conv'},
  {t:W('Numbers first, interviews to explain them','الأرقام أولاً، ثم مقابلات تفسّرها'), d:'mm-expl'},
  {t:W('Interviews first, to build a tool you then test','المقابلات أولاً، لبناء أداة تختبرها بعدها'), d:'mm-explor'}]},
 I1:{lens:'intervention', q:W('Could you decide who gets the exposure yourself?','هل يمكنك أنت أن تقرّر من يتعرّض؟'), h:W('Ethically and practically. You cannot assign smoking, or a horse ride that already happened.','أخلاقياً وعملياً. لا يمكنك أن توزّع التدخين، ولا رحلة حصان حدثت بالفعل.'), o:[
  {t:W('Yes, I could hand it out','نعم، أستطيع توزيعه'), next:'I2'},
  {t:W('No: life, the patient or the doctor decided','لا: الحياة أو المريض أو الطبيب قرّر'), next:'T1'}]},
 I2:{lens:'intervention', q:W('Will you decide who gets it?','هل ستقرّر أنت من يحصل عليه؟'), o:[
  {t:W('Yes, I will assign it','نعم، سأوزّعه بنفسي'), next:'I3'},
  {t:W('No, it changed for everyone on a known date','لا، تغيّر للجميع في تاريخ معروف'), next:'T4'},
  {t:W('No, it already happened and is in the records','لا، حدث بالفعل وهو في السجلات'), next:'T5'}]},
 I3:{lens:'intervention', q:W('Will you assign it by drawing lots?','هل ستوزّعه بالقرعة؟'), h:W('Drawing lots (randomisation) is the only way to balance what you did not measure.','القرعة (التعشية) هي الطريقة الوحيدة لموازنة ما لم تقِسه.'), o:[
  {t:W('Yes, by chance','نعم، بالقرعة'), next:'I4'},
  {t:W('No, some places get it and others do not','لا، بعض الأماكن تحصل عليه وغيرها لا'), d:'cba'},
  {t:W('No, one group before and after','لا، مجموعة واحدة قبل وبعد'), d:'before-after'}]},
 I4:{lens:'intervention', q:W('Which is closest to your trial?','أيها أقرب إلى تجربتك؟'), o:[
  {t:W('People split into two groups','الناس يُقسمون إلى مجموعتين'), d:'rct'},
  {t:W('Whole wards, clinics or towns are split','أجنحة أو عيادات أو مدن كاملة تُقسم'), d:'cluster-rct'},
  {t:W('Each person tries both, in turn','كل شخص يجرّب الاثنين بالتناوب'), d:'crossover-rct'},
  {t:W('Show a cheaper option is not worse','إثبات أن الخيار الأرخص ليس أسوأ'), d:'ni-rct'},
  {t:W('Everyday practice, real patients','الممارسة اليومية، مرضى حقيقيون'), d:'pragmatic-rct'}]},
 T1:{lens:'time', q:W('Where do you start from?','من أين تبدأ؟'), h:W('What do you sample on: the exposure, or the outcome?','على أي أساس تختار المشاركين: التعرّض أم النتيجة؟'), o:[
  {t:W('From the exposure, then follow forward','من التعرّض، ثم أتابع إلى الأمام'), x:W('Taxi riders and horse riders, then see who arrives well','راكبو التاكسي وراكبو الحصان، ثم من يصل بخير'), next:'T2'},
  {t:W('From the outcome, then look back','من النتيجة، ثم أنظر إلى الوراء'), x:W('People who arrived unwell, and people who did not','من وصلوا متعبين، ومن لم يصلوا كذلك'), next:'T3'},
  {t:W('Both at once, in one snapshot','الاثنان معاً، في لقطة واحدة'), x:W('Ask today how they came and how they feel','نسأل اليوم كيف جاؤوا وكيف حالهم'), d:'cross-analytic'},
  {t:W('Only group averages','متوسطات المجموعات فقط'), x:W('Cities with more taxis and their arrival rates','مدن فيها تاكسيات أكثر ومعدلات وصولها'), d:'ecological'},
  {t:W('A short trigger right before a sudden event','محفّز قصير قبيل حدث مفاجئ'), x:W('A bumpy ride in the hour before a faint','رحلة وعرة في الساعة السابقة لإغماء'), next:'T8'}]},
 T2:{lens:'time', q:W('Is the follow-up already in records?','هل المتابعة موجودة في سجلات سابقة؟'), o:[
  {t:W('Yes, I will read past records','نعم، سأقرأ سجلات سابقة'), d:'cohort-retro'},
  {t:W('No, I will follow people from today','لا، سأتابع الناس من اليوم'), d:'cohort-pro'}]},
 T3:{lens:'time', q:W('Are your cases inside a cohort with stored data?','هل حالاتك داخل أتراب بياناتها محفوظة؟'), o:[
  {t:W('Yes','نعم'), d:'nested-cc'},
  {t:W('No','لا'), d:'case-control'}]},
 T4:{lens:'time', q:W('What measurements do you have?','ما القياسات المتوفرة لديك؟'), o:[
  {t:W('Many points before and after the date','نقاط كثيرة قبل التاريخ وبعده'), d:'its'},
  {t:W('Before and after, with a place that did not change','قبل وبعد، مع مكان لم يتغيّر'), d:'cba'},
  {t:W('Once before and once after','مرة قبل ومرة بعد'), d:'before-after'}]},
 T5:{lens:'time', q:W('How will you compare, using the records?','كيف ستقارن باستخدام السجلات؟'), o:[
  {t:W('Copy the trial I would have run, aligning the start','أحاكي التجربة التي كنت سأجريها، بمواءمة نقطة البداية'), d:'tte'},
  {t:W('Compare those who got it with those who did not','أقارن من حصلوا عليه بمن لم يحصلوا'), d:'cohort-retro'}]},
 T6:{lens:'time', q:W('What do you want to know about the test?','ماذا تريد أن تعرف عن الاختبار؟'), o:[
  {t:W('Its accuracy in the people it will be used on','دقته لدى من سيُستخدم عليهم'), d:'dta'},
  {t:W('An early look: clear cases against healthy people','نظرة مبكرة: حالات واضحة مقابل أصحاء'), d:'dx-cc'},
  {t:W('Whether using it helps patients','هل يفيد استخدامه المرضى'), d:'test-rct'}]},
 T7:{lens:'time', q:W('What is the goal?','ما الهدف؟'), o:[
  {t:W('Describe what happens from a common start','وصف ما يحدث انطلاقاً من بداية مشتركة'), d:'inception'},
  {t:W('Check whether one factor predicts the outcome','فحص ما إذا كان عامل واحد يتنبأ بالنتيجة'), d:'prog-factor'},
  {t:W('Build a score from several factors','بناء مقياس من عدة عوامل'), d:'pm-dev'},
  {t:W('Test an existing score in my patients','اختبار مقياس قائم على مرضاي'), d:'pm-val'}]},
 T8:{lens:'time', q:W('What anchors the comparison?','ما الذي ترتكز عليه المقارنة؟'), o:[
  {t:W('Each case’s hour before, against their own earlier hours','ساعة ما قبل الحدث لكل حالة، مقابل ساعاتها السابقة'), d:'case-crossover'},
  {t:W('A dated exposure (vaccine, drug start)','تعرّض مؤرّخ (لقاح، بدء دواء)'), d:'sccs'}]},
 R1:{lens:'data', q:W('What do you want from the studies?','ماذا تريد من الدراسات؟'), o:[
  {t:W('Answer one focused question, pooling if possible','الإجابة عن سؤال محدد، مع التجميع إن أمكن'), d:'sr-ma'},
  {t:W('Map what exists and where the gaps are','رسم خريطة لما هو موجود وأين الفجوات'), d:'scoping'}]},
};

/* "one study, four labels" */
const Q='quan', L='qual', M='mixed';
const FOUR = {
 'cohort-pro':[Q,'obs','long','pro'],'cohort-retro':[Q,'obs','long','retro'],'case-control':[Q,'obs','long','retro'],'nested-cc':[Q,'obs','long','retro'],
 'case-crossover':[Q,'obs','long','retro'],'sccs':[Q,'obs','long','retro'],'cross-analytic':[Q,'obs','cross',null],'ecological':[Q,'obs','cross',null],
 'rct':[Q,'exp','long','pro'],'cluster-rct':[Q,'exp','long','pro'],'crossover-rct':[Q,'exp','long','pro'],'ni-rct':[Q,'exp','long','pro'],'pragmatic-rct':[Q,'exp','long','pro'],
 'its':[Q,'quasi','long','retro'],'cba':[Q,'quasi','long',null],'before-after':[Q,'quasi','long',null],'tte':[Q,'obs','long','retro'],
 'dta':[Q,'obs','cross','pro'],'dx-cc':[Q,'obs','cross',null],'test-rct':[Q,'exp','long','pro'],
 'inception':[Q,'obs','long','pro'],'prog-factor':[Q,'obs','long',null],'pm-dev':[Q,'obs','long',null],'pm-val':[Q,'obs','long',null],
 'case-report':[Q,'obs','cross','retro'],'case-series':[Q,'obs','cross','retro'],'prevalence':[Q,'obs','cross',null],'survey':[Q,'obs','cross',null],'registry':[Q,'obs','long','pro'],
 'qual-desc':[L,'obs','cross',null],'phenom':[L,'obs','cross',null],'grounded':[L,'obs','cross',null],'ethno':[L,'obs','long',null],
 'sr-ma':[Q,'syn','cross','retro'],'scoping':[M,'syn','cross','retro'],'mm-conv':[M,'obs','cross',null],'mm-expl':[M,'obs','long',null],'mm-explor':[M,'obs','long',null],
};
const LABEL = {
 quan:W('Quantitative','كمي'), qual:W('Qualitative','نوعي'), mixed:W('Mixed','مختلط'),
 obs:W('Observational','رصدي'), exp:W('Experimental','تجريبي'), quasi:W('Experimental, not randomised','تجريبي غير معشّى'), syn:W('Evidence synthesis','تركيب أدلة'),
 cross:W('One measurement','قياس واحد'), long:W('Repeated over time','قياس متكرر'), pro:W('Prospective','استباقي'), retro:W('Retrospective','استرجاعي'),
 explore:W('Exploratory','استكشافي'), describe:W('Descriptive','وصفي'), explain:W('Explanatory','تفسيري'), evaluate:W('Evaluative','تقييمي'), test:W('Diagnostic','تشخيصي'), predict:W('Prognostic','مآلي'), review:W('Synthesis','تجميعي'),
};

/* what you will report */
const MEAS = {
 'cohort-pro':W('Incidence, relative risk or hazard ratio, with 95% CI','معدل الحدوث، الخطر النسبي أو نسبة الخطر، مع فاصل ثقة 95%'),
 'cohort-retro':W('Incidence, relative risk or hazard ratio, with 95% CI','معدل الحدوث، الخطر النسبي أو نسبة الخطر، مع فاصل ثقة 95%'),
 'case-control':W('Odds ratio with 95% CI (no incidence)','نسبة الأرجحية مع فاصل ثقة 95% (دون معدل حدوث)'),
 'nested-cc':W('Odds ratio (approximates the rate ratio) with 95% CI','نسبة الأرجحية (تقارب نسبة المعدلات) مع فاصل ثقة 95%'),
 'case-crossover':W('Odds ratio for the hazard window','نسبة الأرجحية لنافذة الخطر'), 'sccs':W('Relative incidence in the risk window','الحدوث النسبي في فترة الخطر'),
 'cross-analytic':W('Prevalence and prevalence odds ratio','الانتشار ونسبة أرجحية الانتشار'), 'ecological':W('Group-level correlation or regression','ارتباط أو انحدار على مستوى المجموعات'),
 'rct':W('Risk difference or ratio, NNT, with 95% CI','فرق الخطر أو نسبته، وعدد اللازم علاجهم، مع فاصل ثقة 95%'),
 'cluster-rct':W('Effect with 95% CI, adjusted for clustering (ICC)','الأثر مع فاصل ثقة 95%، معدّلاً للتجمّع (ICC)'),
 'crossover-rct':W('Within-person difference with 95% CI','الفرق داخل الشخص مع فاصل ثقة 95%'),
 'ni-rct':W('Difference and its CI against the pre-set margin','الفرق وفاصل ثقته مقابل الهامش المحدد مسبقاً'),
 'pragmatic-rct':W('Effect in usual care, with 95% CI','الأثر في الرعاية المعتادة، مع فاصل ثقة 95%'),
 'its':W('Change in level and slope after the date','التغيّر في المستوى والميل بعد التاريخ'), 'cba':W('Difference-in-differences','الفرق في الفروق'),
 'before-after':W('Change from before to after (descriptive)','التغيّر من قبل إلى بعد (وصفي)'), 'tte':W('Hazard or risk ratio from the emulated trial','نسبة الخطر من التجربة المحاكاة'),
 'dta':W('Sensitivity, specificity and likelihood ratios with 95% CI','الحساسية والنوعية ونسب الأرجحية مع فاصل ثقة 95%'),
 'dx-cc':W('Sensitivity and specificity (optimistic)','الحساسية والنوعية (متفائلة)'), 'test-rct':W('Difference in patient outcomes between strategies','الفرق في نتائج المرضى بين الاستراتيجيات'),
 'inception':W('Cumulative incidence or survival over time','الحدوث التراكمي أو البقاء عبر الزمن'), 'prog-factor':W('Adjusted hazard or odds ratio for the factor','نسبة الخطر أو الأرجحية المعدّلة للعامل'),
 'pm-dev':W('Discrimination (C-statistic) and calibration','التمييز (إحصائية C) والمعايرة'), 'pm-val':W('Discrimination and calibration in new patients','التمييز والمعايرة لدى المرضى الجدد'),
 'case-report':W('A detailed narrative and timeline','سرد مفصّل وتسلسل زمني'), 'case-series':W('Counts and descriptions, no comparison','أعداد وأوصاف، دون مقارنة'),
 'prevalence':W('Prevalence (%) with 95% CI','الانتشار (%) مع فاصل ثقة 95%'), 'survey':W('Proportions with 95% CI and the response rate','النسب مع فاصل ثقة 95% ومعدل الاستجابة'),
 'registry':W('Rates and outcomes over time','المعدلات والنتائج عبر الزمن'),
 'qual-desc':W('Themes with illustrative quotes','محاور مع اقتباسات موضّحة'), 'phenom':W('The essential structure of the experience','البنية الجوهرية للتجربة'),
 'grounded':W('A theory or model of the process','نظرية أو نموذج للعملية'), 'ethno':W('A thick description of practice and culture','وصف كثيف للممارسة والثقافة'),
 'sr-ma':W('Pooled estimate, heterogeneity (I²) and certainty (GRADE)','التقدير المجمّع وعدم التجانس (I²) واليقين (GRADE)'),
 'scoping':W('An evidence map: volume, types, gaps','خريطة أدلة: الحجم والأنواع والفجوات'),
 'mm-conv':W('A joint display merging both strands','عرض مشترك يدمج المسارين'), 'mm-expl':W('Numbers, then the explanation behind them','الأرقام، ثم تفسيرها'),
 'mm-explor':W('A tool built from interviews, then tested','أداة مبنية من المقابلات، ثم مختبرة'),
};

/* four enemies of every answer, with the design's own defences */
const ENEMY = {
 chance:W('Chance','الصدفة'), selection:W('Selection bias','تحيز الاختيار'), information:W('Information bias','تحيز القياس'), confounding:W('Confounding','الإرباك'),
};
function defences(id){
  const D = window.MJ.D[id], b = D.b, exp = ['exp'].includes(FOUR[id][1]);
  const out = [{k:'chance', d:W('Calculate the sample size in advance; report 95% confidence intervals.','احسب حجم العينة مسبقاً؛ واكتب فواصل الثقة 95%.')}];
  if (FOUR[id][0] === 'qual') return [{k:'selection', d:W('Purposive sampling until saturation; describe who took part.','معاينة هادفة حتى التشبّع؛ وصف من شارك.')},
                                      {k:'information', d:W('Record and transcribe; two coders; state your own position (reflexivity).','سجّل وفرّغ؛ مُرمِّزان؛ وصرّح بموقعك (الانعكاسية).')}];
  out.push({k:'selection', d: id.includes('case-control') || id==='nested-cc' ? W('Choose controls from the same population that produced the cases.','اختر الشواهد من المجتمع نفسه الذي أنتج الحالات.')
                          : b.includes('loss') ? W('Define the population clearly and keep follow-up complete.','حدّد المجتمع بوضوح وحافظ على متابعة كاملة.')
                          : W('Define who is eligible, and how they were reached.','حدّد من المؤهَّل، وكيف وصلت إليه.')});
  out.push({k:'information', d: b.includes('recall') ? W('Use records, not memory, where you can; same questions for everyone.','استخدم السجلات لا الذاكرة متى أمكن؛ والأسئلة نفسها للجميع.')
                            : exp ? W('Blind the outcome assessors; use validated measures.','عمِّ مقيّمي النتيجة؛ واستخدم أدوات موثّقة.')
                            : W('Use validated tools; measure the same way in every group.','استخدم أدوات موثّقة؛ وقِس بالطريقة نفسها في كل المجموعات.')});
  if (FOUR[id][1] !== 'syn') out.push({k:'confounding', d: exp ? W('Randomise, conceal the allocation, analyse by intention-to-treat.','وزّع بالقرعة، وأخفِ التخصيص، وحلّل حسب نية العلاج.')
                                    : ['case-crossover','sccs'].includes(id) ? W('Self-matching removes stable confounders; adjust for factors that change over time.','المطابقة الذاتية تزيل العوامل الثابتة؛ وعدّل للعوامل المتغيّرة مع الزمن.')
                                    : W('Restrict, match, then adjust (stratify or regression); name the confounders in advance.','قيّد وطابق، ثم عدّل (طبقات أو انحدار)؛ وسمِّ العوامل المربكة مسبقاً.')});
  return out;
}

return { LENS, LEARN, S, FOUR, LABEL, MEAS, ENEMY, defences };
})();
