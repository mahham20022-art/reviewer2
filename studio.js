/* Reviewer 2 · studio · your question, drawn as a study. Deterministic: no AI, no network. */
window.Studio = (() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- question-type detection (EN + AR keywords; a guess the user can change) ---------- */
const RULES = [
  ['syn',  /(systematic review|meta-?analys|scoping|all (the )?(studies|trials)|literature|مراجعة منهجية|تحليل تلوي|الدراسات (المنشورة|كلها|مجتمعة)|ما نُشر|الأدبيات)/i],
  ['mix',  /(mixed method|and interview|then interview|both numbers|منهج مختلط|ثم (نقابل|مقابلات)|أرقام.*مقابل)/i],
  ['qual', /(experienc|lived|what is .* like|living with|perception|perceive|feel|meaning|how do .* (cope|understand|decide)|تجرب|يعيش|تعيش|معاناة|يشعر|تشعر|نظرة|فهم .* ل|كيف (يرى|ترى|يتخذ))/i],
  ['dx',   /(accura|sensitiv|specific|diagnos(e|tic)|detect|screening test|predictive value|دقة|حساسي|نوعية|تشخيص|كشف)/i],
  ['ther', /(effect of|efficacy|effective|does .* (improve|reduce|shorten|prevent|lower)|treatment|therapy|intervention|programme|program|versus|vs\.?|compared with|يحسّ?ن|يقلل|يقصّ?ر|يمنع|علاج|تدخل|برنامج|مقابل|مقارنة)/i],
  ['px',   /(predict|prognos|who will|risk score|score|outcome after|survival|recover(y)? after|مآل|تنبؤ|سيتعافى|من سي|البقاء|النتيجة بعد|مقياس)/i],
  ['desc', /(prevalen|how (many|common)|proportion|frequency|incidence of|characteristics|knowledge|attitude|practice|survey|انتشار|كم (عدد|نسبة|مريض)|نسبة|معدل حدوث|خصائص|معرفة|مواقف|ممارسات|استبيان)/i],
  ['aet',  /(risk|associat|cause|linked|lead to|factor|exposure|(better|worse|more|less|faster|slower) .* than|أفضل|أسوأ|أكثر من|أقل من|ممن|خطر|مرتبط|ارتباط|يسبب|تسبب|عامل|تعرض|تعرّض|يرفع)/i],
];
function detect(text){ for (const [id, re] of RULES) if (re.test(text)) return id; return null; }

/* best-effort PICO/PECO pull; every slot stays editable */
function extract(text){
  const t = text.trim().replace(/[?؟.]+$/,'');
  const out = {};
  let m;
  if ((m = t.match(/\b(?:in|among)\s+(?!detecting|diagnosing|better|worse|a better|a worse)(.{3,60}?)(?:,|\?|$| who | after | compared| versus| vs)/i))) out.P = m[1];
  if ((m = t.match(/(?:لدى|عند|بين|في)\s+(مرضى\s+[^،؟]{2,40}|[^،؟]{3,40}?)(?:،|$|\s+مقارنة)/))) out.P = out.P || m[1];
  if ((m = t.match(/\b(?:does|do|is|are|can)\s+(.{3,50}?)\s+(?:cause|raise|increase|reduce|improve|shorten|prevent|lower|predict|associated with|linked to|lead to|affect)\s+(.{3,60}?)(?:\s+(?:in|among|compared|versus|vs)\b|$)/i))) { out.E = m[1]; out.O = m[2]; }
  if ((m = t.match(/(?:هل)\s+(?:يرفع|يسبب|تسبب|يقلل|تقلل|يحسن|يحسّن|يقصّر|يقصر|يمنع|يرتبط|ترتبط)\s+(.{2,40}?)\s+(?:خطر\s+)?(.{2,50}?)(?:\s+(?:لدى|عند|في|بين|مقارنة)|$)/))) { out.E = out.E || m[1]; out.O = out.O || m[2]; }
  if ((m = t.match(/\b(?:compared (?:with|to)|versus|vs\.?)\s+(.{2,50})$/i)) || (m = t.match(/(?:مقارنة\s+(?:ب|مع)|مقابل)\s*(.{2,50})$/))) out.C = m[1];
  if ((m = t.match(/\b(?:accura\w*|sensitivity|specificity)\s+(?:is|of|are)\s+(.{2,40}?)\s+(?:for|in|at|to)\s+(?:detecting|diagnosing|identifying|detect|diagnose)?\s*(.{2,50}?)(?:\s+in\s+|$)/i))) { out.E = m[1]; out.O = m[2]; }
  if ((m = t.match(/(?:دقة|حساسية)\s+(.{2,40}?)\s+(?:في|ل)\s*(?:كشف|تشخيص)\s+(.{2,50}?)(?:\s+(?:لدى|عند|في)\s+|$)/))) { out.E = out.E || m[1]; out.O = out.O || m[2]; }
  if ((m = t.match(/living with\s+(.+?)(?:\s+like|\s+for|$)/i))) out.E = m[1];
  if ((m = t.match(/\bhow many\s+(.+?)\s+(?:take|have|use|are|receive|get)\s+(.+)$/i))) { out.P = m[1]; out.O = m[2]; }
  if ((m = t.match(/كيف\s+(?:تعيش|يعيش|يعيشون|يرى|ترى|يتعامل|تتعامل)\s+(.+?)\s+مع\s+(.+)$/))) { out.P = m[1]; out.E = m[2]; }
  if ((m = t.match(/كم\s+(?:عدد\s+)?(.+?)\s+(?:يتناول|يتناولون|لديهم|يستخدم)\s+(.+)$/))) { out.P = m[1]; out.O = m[2]; }
  if (!out.P && (m = t.match(/\b(?:for|among)\s+(?!detecting|diagnosing)([^,?]{3,40})$/i))) out.P = m[1];
  if ((m = t.match(/\b(?:people|patients|those) who\s+(.+?)\s+((?:do|arrive|are|feel|recover|live|get|have)\s+(?:in\s+(?:a\s+)?)?(?:better|worse|more|less|faster|slower).*?)\s+than\s+(?:those|people|patients)?\s*(?:who\s+)?(.+)$/i))) { out.E = m[1]; out.O = m[2]; out.C = m[3]; }
  if ((m = t.match(/(?:أن\s+)?(من\s+.+?)\s+((?:يصلون|يكونون|يتحسنون|يتعافون|يعيشون|يشعرون)\s+.+?)\s+(?:ممن|من الذين|مقارنة بمن)\s+(.+)$/))) { out.E = m[1]; out.O = m[2]; out.C = 'من ' + m[3]; }
  if (out.O) out.O = out.O.replace(/^(?:the\s+)?risk of\s+/i,'').replace(/^خطر\s+/,'');
  const ADJ = /^(المبكر|المبكرة|المتأخر|المتأخرة|اليومي|اليومية|الوريدي|الفموي|العالي|المنخفض|الشديد|القليل|الطويل|القصير|المزمن|الحاد|المستمر)\s+/;
  if (out.E && out.O && ADJ.test(out.O)){ const a = out.O.match(ADJ)[1]; out.E += ' ' + a; out.O = out.O.replace(ADJ,''); }
  for (const k in out){ let v = out[k].replace(/^(the|a|an)\s+/i,'').trim(); if (v.length > 48) v = v.slice(0, 48).replace(/\s+\S*$/,'') + '…'; out[k] = v; }
  return out;
}

/* ---------- labels ---------- */
const DEF = {
  en:{P:'Population', aet:['Exposed','Unexposed'], ther:['Intervention','Control'], dx:['Index test','Reference standard'], px:['Factor','—'], desc:['Feature','—'], qual:['Experience','—'], syn:['Intervention','Comparator'], mix:['Exposure','—'], O:'Outcome',
      time:'Time', now:'Now', past:'Past', future:'Future', look:'Look back', R:'Randomise', wash:'Washout', cases:'Cases', controls:'Controls', withO:'with', noO:'without',
      hazard:'Hazard window', ctrlw:'Control windows', same:'Same person', risk:'Risk window', snap:'One moment', groups:'Groups, not people', clusters:'Clusters', margin:'Margin', newer:'New option', std:'Standard',
      pre:'Before', post:'After', change:'Change', trend:'Expected trend', ctrlU:'Comparison units', tt:'Target trial protocol', t0:'Time zero', data:'Routine data',
      suspected:'Suspected patients', table:'2 × 2 table', known:'Known cases', healthy:'Healthy controls', inflated:'Accuracy inflated', strategyA:'Test strategy A', strategyB:'Test strategy B', mgmt:'Management',
      onset:'Onset', follow:'Follow-up', adjusted:'Adjusted for known predictors', predictors:'Predictors', model:'Model', riskP:'Individual risk', existing:'Existing model', newpts:'New patients', calib:'Calibration',
      one:'One patient', series:'Several patients', nocomp:'No comparison group', moment:'At one moment', quest:'Questionnaire', resp:'Respondents', nonresp:'Non-responders', reg:'Registry', stream:'All patients, over time',
      parts:'Participants', interviews:'Interviews', themes:'Themes', essence:'Essence', loop:'Sample ⇄ analyse', theory:'Theory', field:'In the field', observe:'Observation',
      studies:'Studies', screen:'Screen & appraise', pooled:'Pooled estimate', map:'Evidence map', quan:'QUAN', qual:'QUAL', merge:'Merge', explain:'Explain', build:'Build tool', test:'Test', Rcirc:'R'},
  ar:{P:'المجتمع', aet:['المتعرّضون','غير المتعرّضين'], ther:['التدخل','المقارنة'], dx:['الاختبار المدروس','المعيار المرجعي'], px:['العامل','—'], desc:['الخاصية','—'], qual:['التجربة','—'], syn:['التدخل','المقارنة'], mix:['التعرّض','—'], O:'النتيجة',
      time:'الزمن', now:'الآن', past:'الماضي', future:'المستقبل', look:'النظر إلى الماضي', R:'توزيع عشوائي', wash:'تصفية', cases:'الحالات', controls:'الشواهد', withO:'مع', noO:'دون',
      hazard:'نافذة الخطر', ctrlw:'نوافذ ضابطة', same:'الشخص نفسه', risk:'فترة الخطر', snap:'لحظة واحدة', groups:'مجموعات لا أفراد', clusters:'عناقيد', margin:'الهامش', newer:'الخيار الجديد', std:'المعيار',
      pre:'قبل', post:'بعد', change:'التغيّر', trend:'الاتجاه المتوقع', ctrlU:'وحدات المقارنة', tt:'بروتوكول التجربة المستهدفة', t0:'نقطة البداية', data:'بيانات روتينية',
      suspected:'مرضى مشتبه بهم', table:'جدول 2 × 2', known:'حالات معروفة', healthy:'أصحاء', inflated:'دقة مضخّمة', strategyA:'استراتيجية اختبار أ', strategyB:'استراتيجية اختبار ب', mgmt:'التدبير',
      onset:'البداية', follow:'المتابعة', adjusted:'مع تعديل للمنبئات المعروفة', predictors:'المنبئات', model:'النموذج', riskP:'خطر الفرد', existing:'نموذج قائم', newpts:'مرضى جدد', calib:'المعايرة',
      one:'مريض واحد', series:'عدة مرضى', nocomp:'لا مجموعة مقارنة', moment:'في لحظة واحدة', quest:'استبانة', resp:'المستجيبون', nonresp:'غير المستجيبين', reg:'السجل', stream:'كل المرضى عبر الزمن',
      parts:'المشاركون', interviews:'مقابلات', themes:'محاور', essence:'الجوهر', loop:'معاينة ⇄ تحليل', theory:'نظرية', field:'في الميدان', observe:'ملاحظة',
      studies:'الدراسات', screen:'فرز وتقييم', pooled:'التقدير المجمّع', map:'خريطة الأدلة', quan:'كمي', qual:'نوعي', merge:'دمج', explain:'تفسير', build:'بناء أداة', test:'اختبار', Rcirc:'ع'},
};

/* ---------- SVG primitives (viewBox 640×340) ---------- */
function wrap(s, n){ s = String(s||''); if (s.length <= n) return [s]; const w = s.split(/\s+/); const a = ['']; for (const x of w){ if ((a.at(-1)+' '+x).trim().length > n && a.length < 2) a.push(x); else a[a.length-1] = (a.at(-1)+' '+x).trim(); } if (a[1] && a[1].length > n) a[1] = a[1].slice(0, n-1)+'…'; return a; }
const tx = (x,y,s,cls='t',anc='middle') => { const L = wrap(s, cls==='s'?22:18); return `<text x="${x}" y="${y - (L.length-1)*8}" class="${cls}" text-anchor="${anc}">${L.map((l,i)=>`<tspan x="${x}" dy="${i?16:0}">${esc(l)}</tspan>`).join('')}</text>`; };
const box = (x,y,w,h,label,k='',sub) => `<g class="node"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" class="bx ${k}"/>${tx(x+w/2, y+h/2+(sub?-2:5), label, k.includes('o')?'t to':'t')}${sub?tx(x+w/2,y+h/2+18,sub,'s'):''}</g>`;
const ar = (x1,y1,x2,y2,k='') => `<path d="M${x1} ${y1} L${x2} ${y2}" class="ar ${k}" marker-end="url(#ah)"/>`;
const cv = (d,k='') => `<path d="${d}" class="ar ${k}" marker-end="url(#ah)"/>`;
const axis = (y,a,b,label) => `<path d="M30 ${y} H610" class="ax" marker-end="url(#ahm)"/>${tx(610,y+20,label,'s','end')}${a?tx(40,y+20,a,'s','start'):''}${b?tx(330,y+20,b,'s'):''}`;
const R = (x,y,l) => `<g class="node"><circle cx="${x}" cy="${y}" r="24" class="rc"/><text x="${x}" y="${y+6}" class="t rct" text-anchor="middle">${esc(l)}</text></g>`;
const dots = (x,y,n,cols,on=[]) => Array.from({length:n},(_,i)=>`<circle cx="${x+(i%cols)*14}" cy="${y+Math.floor(i/cols)*14}" r="4.6" class="${on.includes(i)?'dt on':'dt'}"/>`).join('');
const person = (x,y,k='') => `<g class="pp ${k}"><circle cx="${x}" cy="${y-9}" r="6"/><path d="M${x-9} ${y+10} q9 -16 18 0"/></g>`;
const doc = (x,y) => `<g class="pp"><rect x="${x}" y="${y}" width="26" height="32" rx="4"/><path d="M${x+6} ${y+10}h14M${x+6} ${y+17}h14M${x+6} ${y+24}h9"/></g>`;

/* ---------- blueprints ---------- */
function blueprint(id, line, S, lang){
  const d = DEF[lang]; const [E0,C0] = d[line] || d.aet;
  const P = S.P || d.P, E = S.E || E0, C = S.C || C0, O = S.O || d.O;
  const notO = lang==='ar' ? `${d.noO} ${O}` : `${d.noO} ${O}`, wO = lang==='ar' ? `${d.withO} ${O}` : `${d.withO} ${O}`;
  let g = '';
  switch (id){
  case 'cohort-pro': case 'cohort-retro': case 'inception': {
    const retro = id === 'cohort-retro';
    g += box(24,130,130,70,P) + cv('M154 165 C175 165 175 95 196 95') + cv('M154 165 C175 165 175 235 196 235');
    g += box(200,62,150,64,id==='inception'?d.onset:E,'c') + box(200,202,150,64,id==='inception'?d.follow:C);
    g += ar(352,94,452,72,'flow') + ar(352,94,452,128,'flow') + ar(352,234,452,212,'flow') + ar(352,234,452,268,'flow');
    g += box(456,46,150,48,wO,'o') + box(456,104,150,48,notO) + box(456,188,150,48,wO,'o') + box(456,246,150,48,notO);
    g += axis(318, retro ? d.past : d.now, '', retro ? d.now : d.future);
    if (retro) g += doc(28,40) + tx(92,62,lang==='ar'?'سجلات':'Records','s');
    break; }
  case 'case-control': case 'nested-cc': {
    if (id === 'nested-cc') g += `<rect x="16" y="22" width="608" height="270" rx="20" class="frame"/>` + tx(320,44,lang==='ar'?'أتراب قائمة (بيانات مخزّنة)':'Existing cohort (stored data)','s');
    g += box(440,70,170,70,`${d.cases}: ${wO}`,'o') + box(440,190,170,70,`${d.controls}: ${notO}`);
    g += ar(438,92,320,80,'flow back') + ar(438,118,320,130,'flow back') + ar(438,212,320,200,'flow back') + ar(438,238,320,250,'flow back');
    g += box(160,56,158,48,E,'c') + box(160,108,158,48,C) + box(160,176,158,48,E,'c') + box(160,228,158,48,C);
    g += tx(90,170,d.look,'s') + axis(318,'','',d.time);
    break; }
  case 'case-crossover': {
    g += tx(320,40,`${d.same} · ${P}`,'s') + `<path d="M40 170 H590" class="ax"/>`;
    [80,190,300].forEach(x => g += `<rect x="${x}" y="140" width="80" height="60" rx="10" class="bx"/>` + tx(x+40,176,lang==='ar'?'ضابطة':'control','s'));
    g += `<rect x="420" y="140" width="110" height="60" rx="10" class="bx c"/>` + tx(475,176,d.hazard,'s');
    g += `<path d="M560 130 l8 18 20 2 -15 13 5 20 -18 -11 -18 11 5 -20 -15 -13 20 -2z" class="star"/>` + tx(568,232,O,'t');
    g += tx(240,240,`${E}?`,'s') + axis(318,'','',d.time);
    break; }
  case 'sccs': {
    g += tx(320,40,`${d.same} · ${P}`,'s') + `<path d="M40 170 H600" class="ax"/>`;
    g += `<path d="M210 120 v100" class="mk"/>` + tx(210,108,E,'t');
    g += `<rect x="212" y="140" width="140" height="60" rx="10" class="bx c"/>` + tx(282,176,d.risk,'s');
    [[90,165],[260,165],[300,170],[470,168]].forEach(([x,y]) => g += `<circle cx="${x}" cy="${y}" r="7" class="ev"/>`);
    g += tx(470,214,O,'s') + axis(318,'','',d.time);
    break; }
  case 'cross-analytic': {
    g += `<circle cx="320" cy="165" r="128" class="bx"/>` + tx(320,60,`${P} · ${d.snap}`,'s');
    g += `<circle cx="275" cy="175" r="72" class="vn c"/><circle cx="365" cy="175" r="72" class="vn o"/>`;
    g += tx(240,180,E,'t') + tx(400,180,O,'t') + tx(320,290,lang==='ar'?'أيهما سبق؟ غير معروف':'Which came first? Unknown','s');
    break; }
  case 'ecological': {
    [0,1,2,3].forEach(i => { const x = 70+i*135, h1 = [60,90,120,150][i], h2 = [50,95,110,160][i];
      g += `<rect x="${x}" y="${260-h1}" width="40" height="${h1}" rx="6" class="bar c"/><rect x="${x+46}" y="${260-h2}" width="40" height="${h2}" rx="6" class="bar o"/>` + tx(x+43,284,(lang==='ar'?'مجموعة ':'Group ')+(i+1),'s'); });
    g += tx(320,40,d.groups,'s') + `<rect x="420" y="50" width="12" height="12" rx="3" class="bar c"/>` + tx(440,60,E,'s','start') + `<rect x="420" y="72" width="12" height="12" rx="3" class="bar o"/>` + tx(440,82,O,'s','start');
    break; }
  case 'rct': case 'pragmatic-rct': case 'test-rct': case 'cluster-rct': {
    const cl = id === 'cluster-rct', tr = id === 'test-rct';
    g += box(20,128,130,74, cl ? `${d.clusters}: ${P}` : P) + ar(150,165,186,165) + R(212,165,d.Rcirc);
    g += cv('M236 165 C262 165 262 95 288 95') + cv('M236 165 C262 165 262 235 288 235');
    g += box(292,62,150,66, tr ? d.strategyA : E, 'c', tr ? d.mgmt : '') + box(292,202,150,66, tr ? d.strategyB : C, '', tr ? d.mgmt : '');
    g += ar(444,95,472,95,'flow') + ar(444,235,472,235,'flow') + box(476,62,140,66,O,'o') + box(476,202,140,66,O,'o');
    if (cl) g += dots(40,40,12,6,[1,4,8]) + dots(110,40,12,6,[2,7]);
    if (id === 'pragmatic-rct') g += tx(85,232,lang==='ar'?'رعاية معتادة':'Usual care','s');
    g += axis(318,'','',d.time);
    break; }
  case 'crossover-rct': {
    g += box(20,128,120,74,P) + ar(140,165,176,165) + R(202,165,d.Rcirc) + cv('M226 165 C246 165 246 95 266 95') + cv('M226 165 C246 165 246 235 266 235');
    g += box(270,66,110,56,E,'c') + box(270,206,110,56,C);
    g += `<rect x="388" y="66" width="62" height="56" rx="12" class="bx w"/><rect x="388" y="206" width="62" height="56" rx="12" class="bx w"/>` + tx(419,98,d.wash,'s') + tx(419,238,d.wash,'s');
    g += box(458,66,110,56,C) + box(458,206,110,56,E,'c') + ar(570,94,600,94) + ar(570,234,600,234) + tx(610,165,O,'t','end');
    g += axis(318,'','',d.time);
    break; }
  case 'ni-rct': {
    g += box(20,40,130,60,P) + ar(150,70,186,70) + R(212,70,d.Rcirc) + box(260,30,150,40,E,'c') + box(260,80,150,40,C);
    g += `<path d="M70 230 H590" class="ax"/><path d="M330 190 v80" class="mk"/><path d="M220 180 v100" class="mk dash"/>` + tx(330,180,lang==='ar'?'لا فرق':'No difference','s') + tx(220,170,d.margin,'s');
    g += `<path d="M260 230 H420" class="ci"/><circle cx="345" cy="230" r="8" class="ev"/>` + tx(120,262,lang==='ar'?'أسوأ':'Worse','s') + tx(540,262,lang==='ar'?'أفضل':'Better','s');
    g += tx(345,300,lang==='ar'?'الفاصل كله يمين الهامش = غير أدنى':'Whole interval right of the margin = non-inferior','s');
    break; }
  case 'its': {
    g += `<path d="M50 280 H600 M50 280 V50" class="ax"/><path d="M330 60 V280" class="mk dash"/>` + tx(330,48,E,'t');
    const pre = [0,1,2,3,4,5,6,7,8,9].map(i => [60+i*26, 200-i*4+(i%3)*6]), post = [0,1,2,3,4,5,6,7,8,9].map(i => [345+i*26, 150+i*2+(i%2)*6]);
    g += pre.concat(post).map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4.5" class="dt on"/>`).join('');
    g += `<path d="M60 202 L320 166" class="ar"/><path d="M330 164 L590 126" class="ar dash"/><path d="M345 152 L590 172" class="ar o"/>` + tx(560,110,d.trend,'s') + tx(500,200,O,'s');
    g += tx(190,300,d.pre,'s') + tx(470,300,d.post,'s');
    break; }
  case 'cba': case 'before-after': {
    const two = id === 'cba';
    g += `<path d="M60 270 H590 M60 270 V60" class="ax"/><path d="M325 70 V270" class="mk dash"/>` + tx(325,58,E,'t');
    g += `<path d="M120 210 L530 120" class="ar c"/><circle cx="120" cy="210" r="7" class="ev"/><circle cx="530" cy="120" r="7" class="ev"/>` + tx(560,112,P,'s','start');
    if (two) g += `<path d="M120 230 L530 200" class="ar"/><circle cx="120" cy="230" r="7" class="dt on"/><circle cx="530" cy="200" r="7" class="dt on"/>` + tx(560,205,d.ctrlU,'s','start');
    else g += tx(430,230,lang==='ar'?'اتجاه زمني؟ ارتداد نحو المتوسط؟':'Trend? Regression to the mean?','s');
    g += tx(120,296,d.pre,'s') + tx(530,296,d.post,'s');
    break; }
  case 'tte': {
    g += `<rect x="30" y="26" width="580" height="74" rx="14" class="frame"/>` + tx(320,48,d.tt,'t');
    g += tx(320,76,lang==='ar'?'الأهلية · الاستراتيجيات · التوزيع · نقطة البداية · المتابعة · النتيجة':'Eligibility · strategies · assignment · time zero · follow-up · outcome','s');
    g += `<g class="pp"><ellipse cx="80" cy="150" rx="40" ry="12"/><path d="M40 150 v60 a40 12 0 0 0 80 0 v-60"/></g>` + tx(80,240,d.data,'s');
    g += ar(126,190,200,190) + `<path d="M210 130 V290" class="mk"/>` + tx(210,120,d.t0,'s');
    g += box(230,140,170,54,E,'c') + box(230,214,170,54,C) + ar(402,167,450,167,'flow') + ar(402,241,450,241,'flow') + box(454,140,150,54,O,'o') + box(454,214,150,54,O,'o');
    break; }
  case 'dta': {
    g += box(20,128,150,74,`${d.suspected}: ${P}`) + cv('M170 165 C196 165 196 100 222 100') + cv('M170 165 C196 165 196 230 222 230');
    g += box(226,70,150,60,E,'c') + box(226,200,150,60,C) + ar(378,100,430,150) + ar(378,230,430,180);
    g += `<g transform="translate(436,96)"><rect width="170" height="140" rx="12" class="bx"/><path d="M85 0 V140 M0 70 H170" class="grid2"/>` +
      [['TP',42,42],['FP',127,42],['FN',42,112],['TN',127,112]].map(([l,x,y]) => `<text x="${x}" y="${y}" class="t" text-anchor="middle">${l}</text>`).join('') + `</g>` + tx(521,262,d.table,'s');
    break; }
  case 'dx-cc': {
    g += box(30,60,170,64,d.known,'o') + box(30,200,170,64,d.healthy) + ar(202,92,300,150) + ar(202,232,300,180) + box(304,132,150,64,E,'c');
    g += ar(456,164,500,164) + `<g class="node"><rect x="504" y="132" width="110" height="64" rx="14" class="bx warn"/>` + tx(559,168,d.inflated,'s') + `</g>`;
    g += tx(320,290,lang==='ar'?'يغيب المرضى الملتبسون الذين سيُستخدم عليهم الاختبار':'The doubtful patients the test is meant for are missing','s');
    break; }
  case 'prog-factor': {
    g += box(20,128,140,74,P) + cv('M160 165 C186 165 186 95 212 95') + cv('M160 165 C186 165 186 235 212 235');
    g += box(216,64,150,62,`${E} +`,'c') + box(216,204,150,62,`${E} −`) + ar(368,95,452,95,'flow') + ar(368,235,452,235,'flow') + box(456,64,150,62,O,'o') + box(456,204,150,62,O,'o');
    g += tx(320,160,d.adjusted,'s') + axis(318,'','',d.time);
    break; }
  case 'pm-dev': {
    const pr = (S.E ? [S.E] : []).concat(lang==='ar'?['العمر','مقياس غلاسكو','الحدقتان','التصوير']:['Age','GCS','Pupils','CT']).slice(0,5);
    pr.forEach((p,i) => g += box(20,40+i*54,140,42,p,'c') + ar(162,61+i*54,250,165));
    g += box(254,120,140,90,d.model) + ar(396,165,450,165) + `<g transform="translate(520,165)"><circle r="62" class="bx"/><path d="M-44 0 A44 44 0 0 1 31 -31" class="ar o" style="stroke-width:10"/></g>` + tx(520,172,d.riskP,'s') + tx(520,250,O,'t');
    break; }
  case 'pm-val': {
    g += box(20,60,160,64,d.existing,'c') + box(20,200,160,64,`${d.newpts}: ${P}`) + ar(182,92,280,150) + ar(182,232,280,180);
    g += `<g transform="translate(300,60)"><rect width="300" height="220" rx="14" class="bx"/><path d="M30 190 L280 30" class="ar dash"/><path d="M30 190 Q150 150 280 50" class="ar o"/></g>` + tx(450,300,d.calib,'s') + tx(450,50,lang==='ar'?'متوقَّع مقابل مرصود':'Predicted vs observed','s');
    break; }
  case 'case-report': g += person(320,150,'big') + tx(320,210,d.one,'t') + tx(320,240,P,'s') + tx(320,290,lang==='ar'?'إشارة أو فرضية':'A signal or a hypothesis','s'); break;
  case 'case-series': {
    [0,1,2,3,4,5,6].forEach(i => g += person(120+i*66,140));
    g += tx(320,200,`${d.series}: ${P}`,'t') + `<rect x="230" y="236" width="180" height="44" rx="12" class="bx no"/>` + tx(320,264,d.nocomp,'s');
    break; }
  case 'prevalence': g += dots(170,60,96,16,[3,9,17,22,30,41,47,56,63,70,77,88]) + tx(320,220,`${O} · ${P}`,'t') + tx(320,250,d.moment,'s') + tx(320,290,lang==='ar'?'النسبة = الحالات ÷ المجتمع':'Proportion = cases ÷ population','s'); break;
  case 'survey': {
    g += doc(80,120) + tx(93,186,d.quest,'s') + ar(120,140,220,140);
    [0,1,2,3,4,5,6,7].forEach(i => g += person(250+(i%4)*60,110+Math.floor(i/4)*80, i===2||i===7 ? 'off' : ''));
    g += tx(420,290,`${d.resp} · ${P}`,'s') + tx(560,140,d.nonresp,'s');
    break; }
  case 'registry': {
    [0,1,2,3,4,5].forEach(i => g += person(60+i*60,120) + ar(60+i*60,140,420,200,'flow'));
    g += `<g class="pp"><ellipse cx="500" cy="190" rx="70" ry="18"/><path d="M430 190 v70 a70 18 0 0 0 140 0 v-70"/></g>` + tx(500,240,d.reg,'t') + tx(300,300,d.stream,'s');
    break; }
  case 'qual-desc': case 'phenom': case 'grounded': case 'ethno': {
    const eth = id === 'ethno';
    if (eth) g += `<rect x="20" y="40" width="270" height="240" rx="20" class="frame"/>` + tx(155,62,d.field,'s');
    [0,1,2,3,4].forEach(i => g += person(60+(i%3)*60,110+Math.floor(i/3)*80));
    g += tx(140,286,`${d.parts}: ${P}`,'s') + ar(296,160,360,160) + box(364,124,110,72, eth ? d.observe : d.interviews,'c');
    if (id === 'grounded') g += cv('M420 120 C420 70 300 70 250 100','dash') + tx(340,64,d.loop,'s');
    g += ar(476,160,512,160);
    if (id === 'phenom') g += `<circle cx="566" cy="160" r="50" class="bx o"/>` + tx(566,166,d.essence,'t');
    else g += box(516,70,104,40,d.themes,'o') + box(516,140,104,40,id==='grounded'?d.theory:d.themes,'o') + box(516,210,104,40,d.themes,'o');
    g += tx(320,316,E,'s');
    break; }
  case 'sr-ma': case 'scoping': {
    [0,1,2,3,4,5].forEach(i => g += `<rect x="${30+(i%3)*44}" y="${70+Math.floor(i/3)*70+(i%2)*8}" width="34" height="46" rx="6" class="bx"/>`);
    g += tx(94,240,d.studies,'s') + `<path d="M180 80 H320 L280 170 V250 H220 V170 Z" class="bx c"/>` + tx(250,128,d.screen,'s') + ar(330,165,370,165);
    if (id === 'sr-ma') g += `<g transform="translate(380,60)">${[0,1,2,3,4].map(i => `<path d="M${40+i*12} ${30+i*30} h${70-i*6}" class="ci"/><rect x="${70+i*6}" y="${25+i*30}" width="10" height="10" class="sq"/>`).join('')}<path d="M95 185 l25 -10 25 10 -25 10z" class="dia"/><path d="M120 10 V200" class="mk dash"/></g>` + tx(500,290,d.pooled,'s');
    else g += `<g transform="translate(390,70)">${Array.from({length:20},(_,i)=>`<rect x="${(i%5)*42}" y="${Math.floor(i/5)*42}" width="36" height="36" rx="6" class="hm" style="opacity:${[.2,.9,.5,.1,.7][i%5]}"/>`).join('')}</g>` + tx(495,262,d.map,'s');
    break; }
  case 'mm-conv': g += box(40,60,170,60,d.quan,'c') + box(40,200,170,60,d.qual) + ar(212,90,300,150) + ar(212,230,300,180) + box(304,130,130,64,d.merge,'o') + ar(436,162,480,162) + box(484,130,130,64,O,'o'); break;
  case 'mm-expl': g += box(40,130,160,64,d.quan,'c') + ar(202,162,250,162) + box(254,130,150,64,d.qual,'', d.explain) + ar(406,162,450,162) + box(454,130,150,64,O,'o') + axis(300,'','',d.time); break;
  case 'mm-explor': g += box(40,130,160,64,d.qual) + ar(202,162,250,162) + box(254,130,150,64,d.build,'c') + ar(406,162,450,162) + box(454,130,150,64,d.quan,'o', d.test) + axis(300,'','',d.time); break;
  }
  return `<svg viewBox="0 0 640 340" class="bp" role="img" aria-label="${esc(id)}" ${lang==='ar'?'direction="rtl"':''}>
    <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="ahd"/></marker>
    <marker id="ahm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="ahm"/></marker></defs>${g}</svg>`;
}

/* ---------- the sentences a design allows and forbids ---------- */
function sentences(d, S, lang){
  const line = d.line, df = DEF[lang]; const [E0,C0] = df[line] || df.aet;
  const lc = v => lang === 'en' ? v.charAt(0).toLowerCase() + v.slice(1) : v;
  const qq = v => lang === 'ar' ? `«${v}»` : v;
  const P = S.P ? qq(S.P) : lc(df.P), E = S.E ? qq(S.E) : lc(E0), C = S.C ? qq(S.C) : lc(C0), O = S.O ? qq(S.O) : lc(df.O);
  const ar = lang === 'ar';
  const k = d.lvl ? 'l'+d.lvl : d.k;
  const T = {
    l1:[ar?`بين ${P}، كانت لدى نسبة معيّنة ${O} (مع فاصل ثقة).`:`Among ${P}, a given proportion had ${O} (with a confidence interval).`, ar?`${E} يرتبط ب${O} أو يسببها.`:`${E} is associated with, or causes, ${O}.`],
    l2:[ar?`لدى ${P}، ارتبط ${E} ب${O}.`:`In ${P}, ${E} was associated with ${O}.`, ar?`${E} يؤدي إلى ${O}.`:`${E} leads to ${O}.`],
    l3:[ar?`لدى ${P}، ارتبط ${E} ب${O} مقارنة ب${C}؛ وبعد التعديل للعوامل المربكة المقيسة يشير التقدير إلى أثر محتمل.`:`In ${P}, ${E} was associated with ${O} compared with ${C}; after adjustment for measured confounders, the estimate suggests a possible effect.`, ar?`ثبت أن ${E} يسبب ${O}.`:`${E} is proven to cause ${O}.`],
    l4:[ar?`لدى ${P}، غيّر ${E} النتيجة ${O} مقارنة ب${C}.`:`In ${P}, ${E} changed ${O} compared with ${C}.`, ar?`${E} ينجح مع كل المرضى.`:`${E} works for every patient.`],
    acc:[ar?`لدى ${P}، بلغت حساسية ${E} ونوعيته مقابل ${C} قيمتين محددتين.`:`In ${P}, ${E} had a measured sensitivity and specificity against ${C}.`, ar?`استخدام ${E} يحسّن نتائج المرضى.`:`Using ${E} improves patient outcomes.`],
    pred:[ar?`لدى ${P}، تنبأ ${E} ب${O} (بتمييز ومعايرة مقيسين).`:`In ${P}, ${E} predicted ${O} (with measured discrimination and calibration).`, ar?`تغيير ${E} سيغيّر ${O}.`:`Changing ${E} will change ${O}.`],
    mean:[ar?`وصف المشاركون كيف شكّل ${E} تجربتهم.`:`Participants described how ${E} shaped their experience.`, ar?`60% من ${P} يشعرون بذلك.`:`60% of ${P} feel this way.`],
    syn:[ar?`عبر الدراسات المضمّنة، ومع درجة يقين محددة، يشير الدليل إلى…`:`Across the included studies, with a stated certainty of evidence, the evidence suggests…`, ar?`التجميع يحوّل الدراسات الضعيفة إلى دليل قوي.`:`Pooling turns weak studies into strong evidence.`],
    mix:[ar?`أظهرت الأرقام نمطاً، وفسّرت المقابلات أسبابه.`:`The numbers showed a pattern, and the interviews explained it.`, ar?`المقابلات تثبت صحة الأرقام.`:`The interviews prove the numbers.`],
  }[k];
  return { yes:T[0], no:T[1] };
}
function methodsLine(d, S, lang){
  const df = DEF[lang]; const [E0,C0] = df[d.line] || df.aet;
  const lc = v => lang === 'en' ? v.charAt(0).toLowerCase() + v.slice(1) : v;
  const P = S.P || lc(df.P), E = S.E || lc(E0), C = S.C || lc(C0), O = S.O || lc(df.O);
  if (d.line === 'dx' && d.k === 'acc') return lang === 'ar' ? `${d.n.ar} لدى ${P}: ${E} مقابل ${C} في كشف ${O}. يُكتب وفق ${d.g}.` : `A ${d.n.en.toLowerCase()} in ${P}: ${E} against ${C} for detecting ${O}. Reported with ${d.g}.`;
  return lang === 'ar' ? `${d.n.ar} لدى ${P}، تقارن ${E} ب${C}، والنتيجة الأولية ${O}. يُكتب وفق ${d.g}.`
                       : `A ${d.n.en.toLowerCase()} of ${P}, comparing ${E} with ${C}; primary outcome ${O}. Reported with ${d.g}.`;
}

return { detect, extract, blueprint, sentences, methodsLine, DEF };
})();
