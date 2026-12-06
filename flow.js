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
          'القياس الواحد لقطة: لا يبيّن أيهما سبق. والقياس المتكرر يتابع الناس عبر الزمن. أما «استقبالي» و«استرجاعي» فاتجاه جمع البيانات، لا تصميماً مستقلاً.'),
};

/* steps: lens, question, options (next step or design) */
const S = {
 P0:{lens:'purpose', q:W('What do you want to know?','ماذا تريد أن تعرف؟'), o:[
  {k:'explore', t:W('What is going on here?','ما الذي يحدث هنا؟'), x:W('Why do some people with stroke symptoms come by private car instead of calling an ambulance?','لماذا يأتي بعض من لديهم أعراض سكتة بسيارة خاصة بدل طلب الإسعاف؟'), next:'D1'},
  {k:'describe',t:W('How common is it, and in whom?','ما مدى شيوعه، ولدى من؟'), x:W('What proportion of stroke patients arrive by ambulance?','ما نسبة مرضى السكتة الذين يصلون بالإسعاف؟'), next:'D2'},
  {k:'explain', t:W('Why does it happen? What is it linked to?','لماذا يحدث؟ وبمَ يرتبط؟'), x:W('Do patients who arrive by ambulance receive thrombolysis faster?','هل يتلقّى القادمون بالإسعاف علاج الإذابة أسرع؟'), next:'I1'},
  {k:'evaluate',t:W('Did something we tried work?','هل نجح شيء جرّبناه؟'), x:W('Did paramedic pre-alert to the hospital shorten door-to-needle time?','هل قصّر الإنذار المسبق من المسعفين زمن الوصول إلى العلاج؟'), next:'I2'},
  {k:'test',    t:W('Is a test accurate?','هل اختبارٌ ما دقيق؟'), x:W('Does a paramedic stroke scale identify large-vessel occlusion?','هل يكشف مقياس السكتة لدى المسعفين انسداد الأوعية الكبيرة؟'), next:'T6'},
  {k:'predict', t:W('Who will do well, and who will not?','من سيتحسّن، ومن لن يتحسّن؟'), x:W('Which stroke patients will be independent at 90 days?','أي مرضى السكتة سيستقلّون بأنفسهم بعد 90 يوماً؟'), next:'T7'},
  {k:'review',  t:W('What do studies already say?','ماذا تقول الدراسات السابقة؟'), x:W('All published studies on ambulance pre-notification in stroke','كل الدراسات المنشورة عن الإنذار المسبق بالإسعاف في السكتة'), next:'R1'}]},
 D1:{lens:'data', q:W('Do you need numbers or meanings?','هل تحتاج أرقاماً أم معاني؟'), o:[
  {t:W('Meanings: how people see and live it','معاني: كيف يرى الناس الأمر ويعيشونه'), x:W('Interviews, observation','مقابلات، ملاحظة'), next:'D3'},
  {t:W('Both, linked on purpose','الاثنان معاً، مربوطان عن قصد'), x:W('A survey finds it, interviews explain it','استبانة تكشف، ومقابلات تفسّر'), next:'D4'},
  {t:W('Numbers','أرقام'), x:W('Counts, measures, records','أعداد، قياسات، سجلات'), next:'D2'}]},
 D2:{lens:'data', q:W('What will you describe?','ماذا ستصف؟'), o:[
  {t:W('One unusual patient','مريضاً واحداً غير معتاد'), d:'case-report'},
  {t:W('A few patients with the same thing','عدة مرضى بالأمر نفسه'), d:'case-series'},
  {t:W('How common it is right now','مدى شيوعه الآن'), d:'prevalence'},
  {t:W('What people know or do, by questionnaire','ما يعرفه الناس أو يفعلونه، باستبانة'), d:'survey'},
  {t:W('How many new cases appear over time','كم حالة جديدة تظهر مع الزمن'), x:W('New strokes per 1,000 people per year','عدد السكتات الجديدة لكل 1000 شخص في السنة'), d:'cohort-pro'},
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
 I1:{lens:'intervention', q:W('Could you decide who gets the exposure yourself?','هل يمكنك أنت أن تقرّر من يتعرّض؟'), h:W('Ethically and practically. You cannot assign smoking, or how a patient chose to reach hospital last year.','أخلاقياً وعملياً. لا يمكنك أن توزّع التدخين، ولا الطريقة التي اختارها مريض للوصول العام الماضي.'), o:[
  {t:W('Yes, I could hand it out','نعم، أستطيع توزيعه'), next:'I2'},
  {t:W('No: life, the patient or the doctor decided','لا: الحياة أو المريض أو الطبيب قرّر'), next:'T1'}]},
 I2:{lens:'intervention', q:W('Will you decide who gets it?','هل ستقرّر أنت من يحصل عليه؟'), o:[
  {t:W('Yes, I will assign it','نعم، سأوزّعه بنفسي'), next:'I3'},
  {t:W('No, it changed for everyone on a known date','لا، تغيّر للجميع في تاريخ معروف'), next:'T4'},
  {t:W('No, patients or doctors will choose, and I will follow them from now','لا، سيختار المرضى أو الأطباء، وسأتابعهم من الآن'), d:'cohort-pro'},
  {t:W('No, it already happened and is in the records','لا، حدث بالفعل وهو في السجلات'), next:'T5'}]},
 I3:{lens:'intervention', q:W('Will you assign it by drawing lots?','هل ستوزّعه بالقرعة؟'), h:W('Drawing lots (randomisation) is the only way to balance what you did not measure.','القرعة (التوزيع العشوائي) هي الطريقة الوحيدة لموازنة ما لم تقِسه.'), o:[
  {t:W('Yes, by chance','نعم، بالقرعة'), next:'I4'},
  {t:W('No, I choose who gets it (alternating, by clinician or by site)','لا، أنا أختار من يحصل عليه (بالتناوب، أو حسب الطبيب أو الموقع)'), d:'nrct'},
  {t:W('No, some places get it and others do not, measured before and after','لا، بعض الأماكن تحصل عليه وغيرها لا، مع قياس قبل وبعد'), d:'cba'},
  {t:W('No, one group before and after','لا، مجموعة واحدة قبل وبعد'), d:'before-after'}]},
 I4:{lens:'intervention', q:W('Which is closest to your trial?','أيها أقرب إلى تجربتك؟'), o:[
  {t:W('People split into two groups','الناس يُقسمون إلى مجموعتين'), d:'rct'},
  {t:W('Whole wards, clinics or towns are split','أجنحة أو عيادات أو مدن كاملة تُقسم'), d:'cluster-rct'},
  {t:W('Each person tries both, in turn','كل شخص يجرّب الاثنين بالتناوب'), d:'crossover-rct'},
  {t:W('Show a cheaper option is not worse','إثبات أن الخيار الأرخص ليس أسوأ'), d:'ni-rct'},
  {t:W('Everyday practice, real patients','الممارسة اليومية، مرضى حقيقيون'), d:'pragmatic-rct'}]},
 T1:{lens:'time', q:W('Where do you start from?','من أين تبدأ؟'), h:W('What do you sample on: the exposure, or the outcome?','على أي أساس تختار المشاركين: التعرّض أم النتيجة؟'), o:[
  {t:W('From the exposure, then follow forward','من التعرّض، ثم أتابع إلى الأمام'), x:W('Ambulance and private-car arrivals, then compare their time to treatment','القادمون بالإسعاف والقادمون بسيارة خاصة، ثم نقارن زمن وصولهم إلى العلاج'), next:'T2'},
  {t:W('From the outcome, then look back','من النتيجة، ثم أنظر إلى الوراء'), x:W('Patients treated late and patients treated on time, then how each arrived','مرضى عولجوا متأخرين وآخرون عولجوا في الوقت، ثم كيف وصل كلٌّ منهم'), next:'T3'},
  {t:W('Both at once, in one snapshot','الاثنان معاً، في لقطة واحدة'), x:W('On one day, record how each patient arrived and how severe the stroke is','في يوم واحد، نسجّل كيف وصل كل مريض وشدة سكتته'), d:'cross-analytic'},
  {t:W('Only group averages','متوسطات المجموعات فقط'), x:W('Regions with more ambulances per person, and their thrombolysis rates','مناطق فيها سيارات إسعاف أكثر لكل فرد، ومعدلات علاج الإذابة فيها'), d:'ecological'},
  {t:W('A dated exposure, then a defined risk window (hours to weeks)','تعرّض مؤرّخ، تليه فترة خطر محددة (ساعات إلى أسابيع)'), x:W('Heavy exertion in the hour before a stroke; a fever in the days after a vaccine','مجهود شديد في الساعة السابقة لسكتة؛ حمّى في الأيام التي تلي لقاحاً'), next:'T8'}]},
 T2:{lens:'time', q:W('Is the follow-up already in records?','هل المتابعة موجودة في سجلات سابقة؟'), o:[
  {t:W('Yes: I will compare exposed and unexposed in past records','نعم: سأقارن المتعرّضين بغيرهم في سجلات سابقة'), d:'cohort-retro'},
  {t:W('Yes, and the exposure is a treatment whose effect I want','نعم، والتعرّض علاج أريد معرفة أثره'), x:W('Emulate the trial you would have run, from the records','حاكِ التجربة التي كنت ستجريها، من السجلات'), d:'tte'},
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
  {t:W('A brief trigger: each case’s period just before the event, against their own earlier periods','محفّز قصير: الفترة التي سبقت الحدث لكل حالة، مقابل فتراتها السابقة'), d:'case-crossover'},
  {t:W('A dated exposure (vaccine, drug start) with a risk window of days to weeks, within each case','تعرّض مؤرّخ (لقاح، بدء دواء) مع فترة خطر من أيام إلى أسابيع، داخل كل حالة'), d:'sccs'}]},
 R1:{lens:'data', q:W('What do you want from the studies?','ماذا تريد من الدراسات؟'), o:[
  {t:W('Answer one focused question, pooling if possible','الإجابة عن سؤال محدد، مع التجميع إن أمكن'), d:'sr-ma'},
  {t:W('Map what exists and where the gaps are','رسم خريطة لما هو موجود وأين الفجوات'), d:'scoping'}]},
};

/* "one study, four labels" */
const Q='quan', L='qual', M='mixed';
const FOUR = {
 'cohort-pro':[Q,'obs','long','pro'],'cohort-retro':[Q,'obs','long','retro'],'case-control':[Q,'obs','cross',null],'nested-cc':[Q,'obs','cross',null],
 'case-crossover':[Q,'obs','long',null],'sccs':[Q,'obs','long',null],'cross-analytic':[Q,'obs','cross',null],'ecological':[Q,'obs','cross',null],
 'rct':[Q,'exp','long','pro'],'cluster-rct':[Q,'exp','long','pro'],'crossover-rct':[Q,'exp','long','pro'],'ni-rct':[Q,'exp','long','pro'],'pragmatic-rct':[Q,'exp','long','pro'],
 'its':[Q,'quasi','long','retro'],'cba':[Q,'quasi','long',null],'nrct':[Q,'quasi','long','pro'],'before-after':[Q,'quasi','long',null],'tte':[Q,'obs','long','retro'],
 'dta':[Q,'obs','cross',null],'dx-cc':[Q,'obs','cross',null],'test-rct':[Q,'exp','long','pro'],
 'inception':[Q,'obs','long','pro'],'prog-factor':[Q,'obs','long',null],'pm-dev':[Q,'obs','long',null],'pm-val':[Q,'obs','long',null],
 'case-report':[Q,'obs','cross',null],'case-series':[Q,'obs','cross',null],'prevalence':[Q,'obs','cross',null],'survey':[Q,'obs','cross',null],'registry':[Q,'obs','long','pro'],
 'qual-desc':[L,'obs','cross',null],'phenom':[L,'obs','cross',null],'grounded':[L,'obs','cross',null],'ethno':[L,'obs','long',null],
 'sr-ma':[Q,'syn','cross','retro'],'scoping':[M,'syn','cross','retro'],'mm-conv':[M,'obs','cross',null],'mm-expl':[M,'obs','long',null],'mm-explor':[M,'obs','long',null],
};
const LABEL = {
 quan:W('Quantitative','كمي'), qual:W('Qualitative','نوعي'), mixed:W('Mixed','مختلط'),
 obs:W('Observational','رصدي'), exp:W('Experimental','تجريبي'), quasi:W('Quasi-experimental (no randomisation)','شبه تجريبي (دون توزيع عشوائي)'), syn:W('Evidence synthesis','تركيب أدلة'),
 cross:W('One measurement','قياس واحد'), long:W('Repeated over time','قياس متكرر'), pro:W('Prospective','استقبالي'), retro:W('Retrospective','استرجاعي'),
 explore:W('Exploratory','استكشافي'), describe:W('Descriptive','وصفي'), explain:W('Explanatory','تفسيري'), evaluate:W('Evaluative','تقييمي'), test:W('Diagnostic','تشخيصي'), predict:W('Prognostic','مآلي'), review:W('Synthesis','تجميعي'),
};

/* what you will report */
const MEAS = {
 'cohort-pro':W('Incidence, relative risk or hazard ratio, with 95% CI','معدل الحدوث، الخطر النسبي أو نسبة الخطورة الآنية، مع فاصل ثقة 95%'),
 'cohort-retro':W('Incidence, relative risk or hazard ratio, with 95% CI','معدل الحدوث، الخطر النسبي أو نسبة الخطورة الآنية، مع فاصل ثقة 95%'),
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
 'nrct':W('Adjusted difference between groups, with 95% CI','الفرق المعدّل بين المجموعتين، مع فاصل ثقة 95%'),
 'before-after':W('Change from before to after (descriptive)','التغيّر من قبل إلى بعد (وصفي)'), 'tte':W('Hazard or risk ratio from the emulated trial','نسبة الخطورة الآنية أو الخطر النسبي من التجربة المحاكاة'),
 'dta':W('Sensitivity, specificity and likelihood ratios with 95% CI','الحساسية والنوعية ونسب الاحتمال مع فاصل ثقة 95%'),
 'dx-cc':W('Sensitivity and specificity (optimistic)','الحساسية والنوعية (متفائلة)'), 'test-rct':W('Difference in patient outcomes between strategies','الفرق في نتائج المرضى بين الاستراتيجيات'),
 'inception':W('Cumulative incidence or survival over time','الحدوث التراكمي أو البقاء عبر الزمن'), 'prog-factor':W('Adjusted hazard or odds ratio for the factor','نسبة الخطورة الآنية أو نسبة الأرجحية المعدّلة للعامل'),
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
  const D = window.MJ.D[id], b = D.b, f = FOUR[id], exp = f[1] === 'exp';
  const fam = f[0] === 'qual' ? 'qual' : D.line === 'syn' ? (id === 'scoping' ? 'scope' : 'syn') : D.line === 'mix' ? 'mix'
    : ['dta','dx-cc'].includes(id) ? 'dx' : ['pm-dev','pm-val'].includes(id) ? 'pm' : ['case-report','case-series'].includes(id) ? 'case'
    : ['its','cba','before-after'].includes(id) ? 'qe' : id === 'nrct' ? 'obs' : id === 'tte' ? 'tte' : ['prevalence','survey','registry','inception'].includes(id) ? 'desc'
    : ['case-crossover','sccs'].includes(id) ? 'self' : exp ? 'trial' : 'obs';
  const X = (k, en, ar) => ({k, d:W(en, ar)});
  const NA = X('confounding','Not the question here. You are describing or predicting, not estimating a cause; do not “adjust away” predictors.','ليس هذا سؤالك. أنت تصف أو تتنبأ ولا تقدّر سبباً؛ فلا «تعدّل» لإزالة المنبئات.');
  switch (fam){
  case 'qual': return [X('selection','Purposive sampling until saturation; describe who took part and who did not.','معاينة هادفة حتى التشبّع؛ وصف من شارك ومن لم يشارك.'),
                       X('information','Record and transcribe; two coders; state your own position (reflexivity).','سجّل وفرّغ؛ مُرمِّزان؛ وصرّح بموقعك (الانعكاسية).')];
  case 'mix':  return [X('selection','Say how the sample of each strand relates to the other (same people, a subset, or different).','بيّن علاقة عيّنة كل مسار بالآخر (الأشخاص أنفسهم، أو جزء منهم، أو غيرهم).'),
                       X('information','Validated tools for the numbers; recorded, double-coded interviews for the words.','أدوات موثّقة للأرقام؛ ومقابلات مسجّلة بترميز مزدوج للكلمات.'),
                       X('chance','Size the quantitative strand for its main estimate; the qualitative strand to saturation.','احسب حجم المسار الكمي لتقديره الرئيسي؛ والمسار النوعي حتى التشبّع.')];
  case 'syn':  return [X('selection','Register the protocol; search several databases and unpublished sources; check publication bias.','سجّل البروتوكول؛ وابحث في عدة قواعد ومصادر غير منشورة؛ وافحص تحيز النشر.'),
                       X('information','Two independent reviewers; rate risk of bias with RoB 2, ROBINS-I or QUADAS-2 as fits.','مراجعان مستقلان؛ وقيّم خطر التحيز بـRoB 2 أو ROBINS-I أو QUADAS-2 حسب التصميم.'),
                       X('confounding','Pool like with like: keep randomised and observational studies apart.','اجمع المتشابه فقط: افصل التجارب المعشّاة عن الدراسات الرصدية.'),
                       X('chance','Report the pooled estimate with its CI, heterogeneity and GRADE certainty.','اكتب التقدير المجمّع مع فاصل ثقته، وعدم التجانس، ويقين GRADE.')];
  case 'scope':return [X('selection','Register the protocol; search broadly, including grey literature.','سجّل البروتوكول؛ وابحث على نطاق واسع، بما فيه الأدبيات الرمادية.'),
                       X('information','Two reviewers chart the data with a piloted form; no pooling, no certainty rating.','مراجعان يستخلصان البيانات بنموذج مجرّب؛ دون تجميع ودون تقييم يقين.')];
  case 'case': return [X('selection','Say how the patients came to you; a series is not a sample of all patients.','اذكر كيف وصل المرضى إليك؛ فالسلسلة ليست عيّنة من كل المرضى.'),
                       X('information','A timeline from records; state what was ruled out and how.','تسلسل زمني من السجلات؛ واذكر ما استُبعد وكيف.'),
                       X('chance','No p-values or rates: report counts and describe.','لا قيم احتمالية ولا معدلات: اكتب الأعداد وصِف.')];
  case 'dx':   return [X('selection','Enrol consecutive (or random) patients in whom the test would be used, across the clinical spectrum.','أدرج مرضى متتالين (أو عشوائيين) ممن سيُستخدم لهم الاختبار، عبر الطيف السريري.'),
                       X('information','Blind readers of each test to the other; apply the same reference standard to everyone (verification bias).','عمِّ قارئ كل اختبار عن نتيجة الآخر؛ وطبّق المعيار المرجعي نفسه على الجميع (تحيز التحقق).'),
                       X('chance','Size the study for the precision you need around sensitivity; report 95% CIs.','احسب حجم الدراسة للدقة المطلوبة حول الحساسية؛ واكتب فواصل الثقة 95%.'), NA];
  case 'pm':   return [X('selection','A representative cohort from the setting of intended use; multiple imputation for missing data.','أتراب ممثِّلة لبيئة الاستخدام المقصود؛ وتعويض متعدد للبيانات المفقودة.'),
                       X('information','Measure predictors as they would be in practice, blind to the outcome.','قِس المنبئات كما ستُقاس في الممارسة، دون معرفة النتيجة.'),
                       X('chance','Calculate the sample size for model development (Riley et al.), not events per variable alone; validate internally by bootstrap.','احسب حجم العينة لتطوير النموذج (Riley وزملاؤه)، لا الأحداث لكل متغير وحدها؛ وتحقّق داخلياً بالـbootstrap.'), NA];
  case 'desc': return [X('selection','Define the population and sample it so that it represents it; report non-response or loss to follow-up.','حدّد المجتمع واسحب منه عيّنة ممثِّلة؛ واذكر عدم الاستجابة أو الفقد في المتابعة.'),
                       X('information','Validated tools and clear case definitions, the same for everyone.','أدوات موثّقة وتعريفات حالة واضحة، واحدة للجميع.'),
                       X('chance','Size the study for the precision you need; report 95% CIs.','احسب حجم الدراسة للدقة المطلوبة؛ واكتب فواصل الثقة 95%.'), NA];
  case 'qe':   return [X('selection','Keep the population definition the same before and after (and in the comparison units).','حافظ على تعريف المجتمع نفسه قبل وبعد (وفي وحدات المقارنة).'),
                       X('information','Keep the outcome definition and coding stable across the whole period.','حافظ على تعريف النتيجة وترميزها ثابتين طوال الفترة.'),
                       X('confounding', id === 'its' ? 'Model the pre-existing trend, seasonality and autocorrelation; look for other changes at the same date.' : id === 'cba' ? 'Check that trends were parallel before the change; look for other changes in one group only.' : 'Without a comparison, any secular trend or regression to the mean looks like an effect: add a control group or many time points.',
                                       id === 'its' ? 'نمذج الاتجاه السابق والموسمية والارتباط الذاتي؛ وابحث عن تغييرات أخرى في التاريخ نفسه.' : id === 'cba' ? 'تحقّق من توازي الاتجاهات قبل التغيير؛ وابحث عن تغييرات أخرى في مجموعة واحدة فقط.' : 'دون مقارنة، يبدو أي اتجاه زمني أو ارتداد نحو المتوسط أثراً: أضف مجموعة مقارنة أو نقاطاً زمنية كثيرة.'),
                       X('chance','Enough time points (or units) for a stable estimate; report 95% CIs.','نقاط زمنية (أو وحدات) كافية لتقدير مستقر؛ واكتب فواصل الثقة 95%.')];
  case 'tte':  return [X('selection','Write the target trial first: eligibility, strategies, time zero, follow-up. Align them at time zero.','اكتب التجربة المستهدفة أولاً: الأهلية، والاستراتيجيات، ونقطة البداية، والمتابعة. ووحّدها عند نقطة البداية.'),
                       X('information','Define treatment and outcome from the data as the trial would have.','عرّف العلاج والنتيجة من البيانات كما كانت التجربة ستعرّفهما.'),
                       X('confounding','Adjust for baseline (and, if needed, time-varying) confounders; clone, censor and weight when strategies overlap at the start.','عدّل للعوامل المربكة عند البداية (والمتغيّرة مع الزمن إن لزم)؛ واستخدم الاستنساخ والرقابة والأوزان حين تتداخل الاستراتيجيات في البداية.'),
                       X('chance','Report the effect with its 95% CI.','اكتب الأثر مع فاصل الثقة 95%.')];
  case 'self': return [X('selection','Include only people who had the outcome, with the exposure dated.','أدرج فقط من ظهرت لديهم النتيجة، مع تأريخ التعرّض.'),
                       X('information','Define the risk and control windows before looking at the data.','حدّد فترة الخطر والفترات الضابطة قبل النظر في البيانات.'),
                       X('confounding','Self-matching removes stable confounders; adjust for factors that change over time (age, season).','المطابقة الذاتية تزيل العوامل الثابتة؛ وعدّل للعوامل المتغيّرة مع الزمن (العمر، الموسم).'),
                       X('chance','Report the relative incidence with its 95% CI.','اكتب الحدوث النسبي مع فاصل الثقة 95%.')];
  case 'trial':return [X('selection','Define eligibility; account for everyone randomised (flow diagram).','حدّد الأهلية؛ واحسب كل من وُزّع عشوائياً (مخطط التدفق).'),
                       X('information','Blind the outcome assessors; use validated measures.','عمِّ مقيّمي النتيجة؛ واستخدم أدوات موثّقة.'),
                       X('confounding','Randomise, conceal the allocation, analyse by intention-to-treat.','وزّع عشوائياً، وأخفِ التخصيص، وحلّل حسب نية العلاج.'),
                       X('chance','Calculate the sample size in advance; register the protocol (SPIRIT 2025); report 95% CIs.','احسب حجم العينة مسبقاً؛ وسجّل البروتوكول (SPIRIT 2025)؛ واكتب فواصل الثقة 95%.')];
  default:     return [X('selection', id.includes('case-control') || id === 'nested-cc' ? 'Choose controls from the same population that produced the cases, regardless of exposure.' : b.includes('loss') ? 'Define the population clearly and keep follow-up complete.' : 'Define who is eligible, and how they were reached.',
                                      id.includes('case-control') || id === 'nested-cc' ? 'اختر الشواهد من المجتمع نفسه الذي أنتج الحالات، بغض النظر عن تعرّضهم.' : b.includes('loss') ? 'حدّد المجتمع بوضوح وحافظ على متابعة كاملة.' : 'حدّد من المؤهَّل، وكيف وصلت إليه.'),
                       X('information', b.includes('recall') ? 'Use records, not memory, where you can; same questions for everyone.' : 'Use validated tools; measure the same way in every group.',
                                        b.includes('recall') ? 'استخدم السجلات لا الذاكرة متى أمكن؛ والأسئلة نفسها للجميع.' : 'استخدم أدوات موثّقة؛ وقِس بالطريقة نفسها في كل المجموعات.'),
                       X('confounding', id === 'ecological' ? 'Group-level confounding is common; adjust for area characteristics and never infer to individuals.' : 'Name the confounders in advance (a causal diagram helps); restrict, match, then adjust.',
                                        id === 'ecological' ? 'الإرباك على مستوى المجموعات شائع؛ عدّل لخصائص المناطق ولا تستنتج عن الأفراد.' : 'سمِّ العوامل المربكة مسبقاً (يساعد رسم سببي)؛ ثم قيّد وطابق، ثم عدّل.'),
                       X('chance','Calculate the sample size in advance; report 95% CIs.','احسب حجم العينة مسبقاً؛ واكتب فواصل الثقة 95%.')];
  }
}

return { LENS, LEARN, S, FOUR, LABEL, MEAS, ENEMY, defences };
})();
