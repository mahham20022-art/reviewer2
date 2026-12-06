/* Reviewer 2 · studio · your question, drawn as a study. Deterministic: no AI, no network. */
window.Studio = (() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- question-type detection (EN + AR keywords; a guess the user can change) ---------- */
const RULES = [
  ['syn',  /(systematic review|meta-?analys|scoping|all (the )?(studies|trials)|literature|what do (the )?(studies|trials) (say|show)|ماذا تقول الدراسات|الدراسات السابقة|مراجعة منهجية|تحليل تلوي|الدراسات (المنشورة|كلها|مجتمعة)|ما نُشر|الأدبيات)/i],
  ['mix',  /(mixed method|and interview|then interview|both numbers|منهج مختلط|ثم (نقابل|مقابلات)|أرقام.*مقابل)/i],
  ['qual', /(experienc|lived|what is .* like|living with|perception|perceive|feel|meaning|how do .* (cope|understand|decide)|تجرب|يعيش|تعيش|معاناة|يشعر|تشعر|نظرة|فهم .* ل|كيف (يرى|ترى|يتخذ))/i],
  ['dx',   /(accura|sensitiv|specific|diagnos(e|tic)|detect|screening test|predictive value|دقة|حساسي|نوعية|تشخيص|كشف)/i],
  ['aet',  /(\bwho\b.+\bthan\b|(الذين|اللواتي).+(ممن|من الذين))/i],
  ['ther', /(effect of|efficacy|effective|does .* (improve|reduce|shorten|prevent|lower)|treated with|treatment|therapy|intervention|programme|program|protocol|versus|vs\.?|compared with|يحسّ?ن|يقلل|يقصّ?ر|يمنع|علاج|تدخل|برنامج|مقابل|مقارنة)/i],
  ['px',   /(predict|prognos|who will|which .* will|valid(ate|ity)? .* score|score .* valid|risk score|score|outcome after|survival|recover(y)? after|مآل|تنبؤ|سيتعافى|من سي|البقاء|النتيجة بعد|مقياس)/i],
  ['desc', /(prevalen|how (many|common)|proportion|frequency|incidence of|characteristics|knowledge|attitude|practice|survey|انتشار|كم (عدد|نسبة|مريض)|نسبة|معدل حدوث|خصائص|معرفة|مواقف|ممارسات|استبيان)/i],
  ['aet',  /(\b(more|less|fewer|better|worse)\b|أكثر|أقل|risk|associat|cause|linked|lead to|factor|exposure|why do .* differ|why does .* differ|differ between|لماذا يختلف|لماذا تختلف|(better|worse|more|less|faster|slower) .* than|أفضل|أسوأ|أكثر من|أقل من|ممن|خطر|مرتبط|ارتباط|يسبب|تسبب|عامل|تعرض|تعرّض|يرفع)/i],
];
function detect(text){ for (const [id, re] of RULES) if (re.test(text)) return id; return null; }

/* best-effort PICO/PECO pull; the user confirms and edits every slot on the next screen */
const PEOPLE = /\b(patients?|adults?|children|infants?|neonates?|women|men|mothers?|people|students?|nurses?|doctors?|physicians?|residents?|survivors?|users?|smokers?|elderly|population|participants|cases)\b|مرضى|المرضى|البالغين|الأطفال|النساء|الرجال|الأمهات|طلاب|الطلاب|الممرضين|الممرضات|الأطباء|المقيمين|الناجين|كبار السن|المدخنين|سكان|المشاركين|الحوامل/i;
function extract(text){
  let t = text.trim().replace(/[?؟.!]+$/,'').replace(/^(?:i (?:have )?noticed|i observed|i wonder|we (?:have )?noticed)\s+(?:that\s+)?/i,'').replace(/^(?:لاحظتُ?|لاحظنا|أتساءل)\s+(?:أنّ?\s+)?/,'');
  const out = {};
  const set = (k, v) => { if (v && !out[k]) out[k] = v.trim(); };
  let m;
  // --- English ---
  if ((m = t.match(/\s+(?:compared (?:with|to)|versus|vs\.?)\s+(.+)$/i))){ let c = m[1]; const vb = c.match(/\s+(?:reduce|reduces|improve|improves|shorten|prevent|lower|increase|cause|affect|predict|raise)\b/i);
    if (vb){ t = t.slice(0, m.index) + c.slice(vb.index); set('C', c.slice(0, vb.index)); m = null; } }
  if (m){ let c = m[1]; const pm = c.match(/\s+(?:in|among)\s+(.+)$/i); if (pm){ set('P', pm[1]); c = c.slice(0, pm.index); } set('C', c); t = t.slice(0, m.index); }
  if ((m = t.match(/^(.*)\s+(?:in|among|for)\s+([^,]{3,60})$/i)) && PEOPLE.test(m[2]) && !/\b(?:in|among|for)\b/i.test(m[2])){ set('P', m[2]); t = m[1]; }
  if ((m = t.match(/^(?:the\s+)?(\w+(?:\s+\w+)?)\s+who\s+(.+?)\s+than\s+(?:those|people|patients|others)?\s*(?:who\s+)?(.+)$/i))){
    const w = m[2].split(/\s+/), CMP = /^(better|worse|more|less|fewer|faster|slower|sooner|earlier|later|longer|shorter|higher|lower)$/i;
    const VERB = /^(arrive|receive|get|have|are|is|do|feel|recover|live|bleed|die|stay|need|show|develop|reach|go|come|survive|return|use|take|experience|report|score|walk|respond|wait|spend|undergo|achieve)s?$/i;
    let c = -1; w.forEach((x,k) => { if (CMP.test(x)) c = k; });
    if (c > 0){ let j = -1; for (let k = 1; k <= c; k++) if (VERB.test(w[k])){ j = k; break; } if (j < 0) j = Math.max(1, c - 1);
      if (!/^(people|those|persons?)$/i.test(m[1])) set('P', m[1]); set('E', w.slice(0, j).join(' ')); set('O', w.slice(j).join(' ')); set('C', m[3]); } }
  else if ((m = t.match(/^(?:the\s+)?(\w+(?:\s+\w+)?)\s+who\s+(.+?)\s+(\w+\s+(?:more|less|better|worse|faster|slower|longer|more often|less often)\b.*)$/i))){
    if (!/^(people|those|persons?)$/i.test(m[1])) set('P', m[1]); set('E', m[2]); set('O', m[3]); }
  if ((m = t.match(/^(?:do|are|is)\s+(\w+(?:\s+\w+)?)\s+(?:treated with|taking|on|given|receiving|who (?:take|receive|get))\s+(.+?)\s+(?:have|has|get|show|experience)\s+(.+?)(?:\s+than\s+(?:those|patients|people)?\s*(?:treated with|taking|on|given|receiving|who (?:take|receive|get))?\s*(.+))?$/i))){
    set('P', m[1]); set('E', m[2]); set('O', m[3]); set('C', m[4]); }
  if ((m = t.match(/^(?:is|are)\s+(.+?)\s+an?\s+(?:risk|prognostic|protective)\s+factors?\s+(?:for|of)\s+(.+)$/i))){ set('E', m[1]); set('O', m[2]); }
  if ((m = t.match(/\b(?:risk|prognostic) factors?\s+(?:for|of)\s+(.+)$/i))) set('O', m[1]);
  if ((m = t.match(/\bassociation\s+(?:between|of)\s+(.+?)\s+(?:and|with)\s+(.+)$/i))){ set('E', m[1]); set('O', m[2]); }
  if ((m = t.match(/^(?:does|do|is|are|can|will|did)\s+(.{3,60}?)\s+(?:cause|raise|increase|reduce|improve|shorten|prevent|lower|predict|affect|worsen|change|(?:be\s+)?associated with|linked to|lead to|raise the risk of|increase the risk of|reduce the risk of)\s+(.{2,80})$/i))){ set('E', m[1]); set('O', m[2]); }
  if ((m = t.match(/\b(?:accura\w*|sensitivity|specificity)\s+(?:is|of|are)\s+(.{2,40}?)\s+(?:for|in|at|to)\s+(?:detecting|diagnosing|identifying|detect|diagnose)?\s*(.{2,60})$/i))){ set('E', m[1]); set('O', m[2]); }
  if ((m = t.match(/\bwhich\s+(.+?)\s+will\s+(?:have|develop|get|die|recover|be)\s*(.*)$/i))){ set('P', m[1]); set('O', m[2] || null); }
  if ((m = t.match(/\b(?:prevalence|incidence|frequency|proportion)\s+of\s+(.+?)(?:\s+(?:in|among)\s+(.+))?$/i))){ set('O', m[1]); set('P', m[2]); }
  if ((m = t.match(/living with\s+(.+?)(?:\s+like|\s+for|$)/i))) set('E', m[1]);
  if ((m = t.match(/\bhow do\s+(.+?)\s+(?:perceive|experience|see|view|understand|decide(?: to)?|cope with|feel about)\s+(.+)$/i))){ set('P', m[1]); set('E', m[2]); }
  if ((m = t.match(/\bhow many\s+(.+?)\s+(?:take|have|use|are|receive|get)\s+(.+)$/i))){ set('P', m[1]); set('O', m[2]); }
  if ((m = t.match(/\b(?:of|on)\s+(.+?)\s+for\s+(.+)$/i)) && /review|trials|studies/i.test(t)){ set('E', m[1]); set('P', m[2]); }
  // --- Arabic ---
  if ((m = t.match(/\s+مقارنة\s+(?:بـ?|مع)\s*(.+)$/)) || (m = t.match(/\s+مقابل\s+(.+)$/))){ let c = m[1]; const pm = c.match(/\s+(?:لدى|عند|بين)\s+(.+)$/); if (pm){ set('P', pm[1]); c = c.slice(0, pm.index); } set('C', c.replace(/^(?:من|الذين)\s+/,'')); t = t.slice(0, m.index); }
  if ((m = t.match(/\s+(?:لدى|عند|بين)\s+([^،]{3,60})$/))){ set('P', m[1]); t = t.slice(0, m.index); }
  if ((m = t.match(/^(.*?)\s*(?:^|\s)(?:الذين|اللذين|اللواتي|اللاتي|من)\s+(.+?)\s+(?:ممن|من الذين|مقارنة\s+(?:بمن|بالذين))\s+(.+)$/)) || (m = t.match(/^(.*?)\s*(?:^|\s)(?:الذين|اللواتي|اللاتي)\s+(.+)()$/))){
    const subj = m[1].replace(/^(?:أنّ?|إنّ?)\s+/,'').trim(), w = m[2].split(/\s+/);
    let j = w.findIndex((x, i) => i > 0 && (/^[يت]\S{2,}(?:ون|ن)$/.test(x) || /^(?:أكثر|أقل|أفضل|أسوأ)$/.test(x)));
    if (j > 0){ if (subj && !/^(?:الناس|الأشخاص|الأفراد)$/.test(subj)) set('P', subj); set('E', w.slice(0, j).join(' ')); set('O', w.slice(j).join(' ')); if (m[3]) set('C', m[3]); }
  }
  if ((m = t.match(/(?:هل)\s+(?:يرفع|يسبب|تسبب|يقلل|تقلل|يحسن|يحسّن|يقصّر|يقصر|يمنع|يرتبط|ترتبط|يزيد|تزيد)\s+(.{2,40}?)\s+(?:خطر\s+)?(.{2,60})$/))){ set('E', m[1]); set('O', m[2]); }
  if ((m = t.match(/^هل\s+(.+?)\s+(?:مرتبط|مرتبطة|يرتبط|ترتبط)\s+(?:بـ?|مع)\s*(.+)$/))){ set('E', m[1]); set('O', m[2]); }
  if ((m = t.match(/(?:العوامل|عوامل الخطر)\s+(?:المرتبطة|المؤدية)\s+(?:بـ?|إلى)\s*(.+)$/))) set('O', m[1]);
  if ((m = t.match(/(?:انتشار|حدوث|معدل)\s+(.+)$/))) set('O', m[1]);
  if ((m = t.match(/(?:دقة|حساسية)\s+(.{2,40}?)\s+(?:في|ل)\s*(?:كشف|تشخيص)\s+(.{2,60})$/))){ set('E', m[1]); set('O', m[2]); }
  if ((m = t.match(/كيف\s+(?:تعيش|يعيش|يعيشون|يرى|ترى|يتعامل|تتعامل)\s+(.+?)\s+مع\s+(.+)$/))){ set('P', m[1]); set('E', m[2]); }
  if ((m = t.match(/كيف\s+(?:يتخذ|تتخذ|يرى|ترى|ينظر|تنظر)\s+(.+?)\s+(?:قرار\s+)?(.+)$/))){ set('P', m[1]); set('E', m[2]); }
  if ((m = t.match(/كم\s+(?:عدد\s+)?(.+?)\s+(?:يتناول|يتناولون|لديهم|يستخدم|يستخدمون)\s+(.+)$/))){ set('P', m[1]); set('O', m[2]); }
  if ((m = t.match(/(?:ماذا تقول|ما الذي تقوله)\s+(?:الدراسات|الأدبيات)\s+(?:عن|حول)\s+(.+?)(?:\s+في\s+(.+))?$/))){ set('E', m[1]); set('P', m[2]); }
  // --- tidy ---
  if (out.O) out.O = out.O.replace(/^(?:the\s+)?risk of\s+/i,'').replace(/^خطر\s+/,'').replace(/^بال/,'ال');
  const ADJ = /^(المبكر|المبكرة|المتأخر|المتأخرة|اليومي|اليومية|الوريدي|الفموي|العالي|المنخفض|الشديد|القليل|الطويل|القصير|المزمن|الحاد|المستمر)\s+/;
  if (out.E && out.O && ADJ.test(out.O)){ const a = out.O.match(ADJ)[1]; out.E += ' ' + a; out.O = out.O.replace(ADJ,''); }
  for (const k in out){ let v = out[k].replace(/^(the|a|an)\s+/i,'').trim(); if (/^[A-Z][a-z]/.test(v)) v = v[0].toLowerCase() + v.slice(1); if (!v){ delete out[k]; continue; } if (v.length > 60) v = v.slice(0, 60).replace(/\s+\S*$/,'') + '…'; out[k] = v; }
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
      studies:'Studies', screen:'Screen & appraise', pooled:'Pooled estimate', map:'Evidence map', quan:'QUAN', qualT:'QUAL', merge:'Merge', explain:'Explain', build:'Build tool', test:'Test', Rcirc:'R'},
  ar:{P:'المجتمع', aet:['المتعرّضون','غير المتعرّضين'], ther:['التدخل','المقارنة'], dx:['الاختبار المدروس','المعيار المرجعي'], px:['العامل','—'], desc:['الخاصية','—'], qual:['التجربة','—'], syn:['التدخل','المقارنة'], mix:['التعرّض','—'], O:'النتيجة',
      time:'الزمن', now:'الآن', past:'الماضي', future:'المستقبل', look:'النظر إلى الماضي', R:'توزيع عشوائي', wash:'تصفية', cases:'الحالات', controls:'الشواهد', withO:'مع', noO:'دون',
      hazard:'نافذة الخطر', ctrlw:'نوافذ ضابطة', same:'الشخص نفسه', risk:'فترة الخطر', snap:'لحظة واحدة', groups:'مجموعات لا أفراد', clusters:'عناقيد', margin:'الهامش', newer:'الخيار الجديد', std:'المعيار',
      pre:'قبل', post:'بعد', change:'التغيّر', trend:'الاتجاه المتوقع', ctrlU:'وحدات المقارنة', tt:'بروتوكول التجربة المستهدفة', t0:'نقطة البداية', data:'بيانات روتينية',
      suspected:'مرضى مشتبه بهم', table:'جدول 2 × 2', known:'حالات معروفة', healthy:'أصحاء', inflated:'دقة مضخّمة', strategyA:'استراتيجية اختبار أ', strategyB:'استراتيجية اختبار ب', mgmt:'التدبير',
      onset:'البداية', follow:'المتابعة', adjusted:'مع تعديل للمنبئات المعروفة', predictors:'المنبئات', model:'النموذج', riskP:'خطر الفرد', existing:'نموذج قائم', newpts:'مرضى جدد', calib:'المعايرة',
      one:'مريض واحد', series:'عدة مرضى', nocomp:'لا مجموعة مقارنة', moment:'في لحظة واحدة', quest:'استبانة', resp:'المستجيبون', nonresp:'غير المستجيبين', reg:'السجل', stream:'كل المرضى عبر الزمن',
      parts:'المشاركون', interviews:'مقابلات', themes:'محاور', essence:'الجوهر', loop:'معاينة ⇄ تحليل', theory:'نظرية', field:'في الميدان', observe:'ملاحظة',
      studies:'الدراسات', screen:'فرز وتقييم', pooled:'التقدير المجمّع', map:'خريطة الأدلة', quan:'كمي', qualT:'نوعي', merge:'دمج', explain:'تفسير', build:'بناء أداة', test:'اختبار', Rcirc:'ع'},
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
  case 'rct': case 'pragmatic-rct': case 'test-rct': case 'cluster-rct': case 'nrct': {
    const cl = id === 'cluster-rct', tr = id === 'test-rct';
    g += box(20,128,130,74, cl ? `${d.clusters}: ${P}` : P) + ar(150,165,186,165) + R(212,165, id === 'nrct' ? (lang==='ar'?'؟':'?') : d.Rcirc);
    if (id === 'nrct') g += tx(212,214,lang==='ar'?'تخصيص غير عشوائي':'Not by chance','s');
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
  case 'mm-conv': g += box(40,60,170,60,d.quan,'c') + box(40,200,170,60,d.qualT) + ar(212,90,300,150) + ar(212,230,300,180) + box(304,130,130,64,d.merge,'o') + ar(436,162,480,162) + box(484,130,130,64,O,'o'); break;
  case 'mm-expl': g += box(40,130,160,64,d.quan,'c') + ar(202,162,250,162) + box(254,130,150,64,d.qualT,'', d.explain) + ar(406,162,450,162) + box(454,130,150,64,O,'o') + axis(300,'','',d.time); break;
  case 'mm-explor': g += box(40,130,160,64,d.qualT) + ar(202,162,250,162) + box(254,130,150,64,d.build,'c') + ar(406,162,450,162) + box(454,130,150,64,d.quan,'o', d.test) + axis(300,'','',d.time); break;
  }
  return `<svg viewBox="0 0 640 340" class="bp" role="img" aria-label="${esc(id)}" ${lang==='ar'?'direction="rtl"':''}>
    <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="ahd"/></marker>
    <marker id="ahm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="ahm"/></marker></defs>${g}</svg>`;
}

/* ---------- the sentences a design allows and forbids ----------
   Written about groups, never by splicing the user's phrase into a verb slot, so they stay grammatical
   whatever the user typed. User values are quoted: “…” in English, «…» in Arabic. */
function sentences(d, S, lang){
  const ar = lang === 'ar', q = v => ar ? `«${v}»` : `“${v}”`;
  const tag = (base, v) => v ? `${base} ${q(v)}` : base;           // "the outcome “X”" / «النتيجة «X
  const P  = S.P ? (ar ? q(S.P) : S.P) : (ar ? 'المشاركين' : 'your participants');
  const O  = ar ? tag('النتيجة', S.O) : tag('the outcome', S.O);
  const E  = ar ? tag('التعرّض', S.E) : tag('the exposure', S.E);
  const X  = ar ? tag('التدخل', S.E) : tag('the intervention', S.E);
  const C  = ar ? (S.C ? q(S.C) : 'مجموعة المقارنة') : (S.C ? q(S.C) : 'the comparator');
  const gE = ar ? (S.E ? `مجموعة ${q(S.E)}` : 'المجموعة المتعرّضة') : (S.E ? `the ${q(S.E)} group` : 'the exposed group');
  const gC = ar ? (S.C ? `مجموعة ${q(S.C)}` : 'مجموعة المقارنة') : (S.C ? `the ${q(S.C)} group` : 'the comparison group');
  const T = ar ? {
    prev:[`بين ${P}، بلغت نسبة من لديهم ${O} …٪ (فاصل ثقة 95٪: … إلى …).`, `${E} يسبّب ${O}.`],
    survey:[`بين المستجيبين من ${P}، أفاد …٪ بوجود ${O} (مع معدل الاستجابة وفاصل الثقة).`, `هذا ما يراه كل ${P}.`],
    registry:[`في السجل، سُجّلت ${O} لدى … من كل 100 مريض خلال المتابعة.`, `${E} يسبّب ${O}.`],
    'case-report':[`لدى مريض واحد، ظهرت ${O} بعد ${E}؛ وهذه فرضية تستحق الاختبار.`, `هكذا يستجيب المرضى عموماً.`],
    'case-series':[`لدى … مرضى مختارين، ظهرت ${O} عند … منهم (أعداد، لا معدل عام)؛ وهذه فرضية تستحق الاختبار.`, `${X} فعّال، أو: تظهر ${O} لدى …٪ من المرضى.`],
    ecological:[`المناطق التي يكثر فيها ${E} كانت معدلات ${O} فيها أعلى.`, `الأفراد المتعرّضون تزيد لديهم ${O} (مغالطة إيكولوجية).`],
    cross:[`لدى ${P}، اختلفت ${O} بين ${gE} و${gC} عند قياسهما في اللحظة نفسها.`, `${E} أدّى إلى ${O} (لا نعرف أيهما سبق الآخر).`],
    cohort:[`لدى ${P}، اختلفت ${O} بين ${gE} و${gC} (تقدير معدّل مع فاصل ثقة 95٪)؛ ويبقى الإرباك غير المقيس ممكناً.`, `ثبت أن ${E} يسبّب ${O}.`],
    cc:[`كانت نسبة ${E} بين الحالات (أصحاب ${O}) أعلى منها بين الشواهد (نسبة أرجحية معدّلة مع فاصل ثقة 95٪).`, `…٪ من المتعرّضين تصيبهم ${O} (هذا التصميم لا يقدّر الخطر المطلق).`],
    self:[`لدى الأشخاص أنفسهم، كانت ${O} أكثر في الفترة التي تلي ${E} منها في فتراتهم الضابطة (نسبة معدلات الحدوث مع فاصل ثقة 95٪).`, `المتعرّضون تزيد لديهم ${O} طوال حياتهم مقارنة بغيرهم.`],
    tte:[`بمحاكاة تجربة تقارن ${X} مع ${C} لدى ${P}، كان الأثر المقدّر على ${O} … (فاصل ثقة 95٪)، بشرط صحة الافتراضات المعلنة (لا إرباك غير مقيس).`, `هذه النتيجة تعادل تجربة معشّاة.`],
    its:[`بعد بدء ${X}، تغيّر مستوى ${O} أو اتجاهها بما يتجاوز الاتجاه السابق.`, `لم يتغيّر شيء آخر في الوقت نفسه.`],
    cba:[`مقارنة بالوحدات الضابطة، تغيّرت ${O} أكثر حيث طُبّق ${X} (فرق الفروق مع فاصل ثقة 95٪).`, `${X} وحده سبب كل التغيّر.`],
    'before-after':[`بعد ${X}، تغيّرت ${O} بمقدار … مقارنة بما قبله.`, `${X} هو سبب التغيّر (قد يكون اتجاهاً زمنياً أو ارتداداً نحو المتوسط).`],
    nrct:[`لدى ${P}، اختلفت ${O} بين من خُصّصوا إلى ${X} ومن خُصّصوا إلى ${C}، بعد التعديل للفروق المقيسة عند البداية (فاصل ثقة 95٪).`, `${X} غيّر ${O}، كما لو كانت تجربة معشّاة.`],
    rct:[`لدى ${P}، غيّر التخصيصُ إلى ${X} ${O} مقارنة مع ${C} (حجم الأثر مع فاصل ثقة 95٪).`, `${X} ينجح مع كل مريض.`],
    'pragmatic-rct':[`في الرعاية المعتادة لدى ${P}، غيّرت استراتيجية ${X} ${O} مقارنة مع ${C} (فاصل ثقة 95٪).`, `${X} يعمل بالكفاءة نفسها في الظروف المثالية.`],
    'cluster-rct':[`اختلفت ${O} في العناقيد المخصّصة إلى ${X} عنها في عناقيد ${C} (مع حساب الارتباط داخل العنقود).`, `كل فرد في العناقيد استفاد بالقدر نفسه.`],
    'crossover-rct':[`لدى المرضى أنفسهم، اختلفت ${O} أثناء ${X} عنها أثناء ${C} (فرق داخل الفرد مع فاصل ثقة 95٪).`, `الأثر يدوم بعد إيقاف ${X}.`],
    'ni-rct':[`لم يكن ${X} أسوأ من ${C} في ${O} بأكثر من الهامش المحدد مسبقاً Δ (حد فاصل الثقة داخل Δ).`, `${X} و${C} متكافئان، أو ${X} أفضل.`],
    'test-rct':[`غيّرت استراتيجية قائمة على ${X} ${O} مقارنة مع استراتيجية ${C}.`, `الاختبار أدق، إذن هو يفيد المرضى.`],
    dta:[`لدى ${P}، بلغت حساسية الاختبار${S.E?' '+q(S.E):''} …٪ ونوعيته …٪ مقابل ${S.C?q(S.C):'المعيار المرجعي'} (مع فواصل ثقة 95٪).`, `استخدام هذا الاختبار يحسّن نتائج المرضى.`],
    'dx-cc':[`بين حالات معروفة وأصحاء مختارين، ميّز الاختبار${S.E?' '+q(S.E):''} بينهم بحساسية … ونوعية …؛ ومن المرجّح أن هذا يضخّم الدقة في الممارسة.`, `دقة الاختبار لدى المرضى المشتبه بهم هي نفسها.`],
    inception:[`منذ بداية المرض لدى ${P}، ظهرت ${O} لدى …٪ خلال … (خطر مطلق عبر الزمن).`, `${E} يسبّب ${O}.`],
    'prog-factor':[`لدى ${P}، ارتبط العامل${S.E?' '+q(S.E):''} بـ${O} بشكل مستقل عن المنبئات المعروفة (نسبة خطورة معدّلة مع فاصل ثقة 95٪، وقيمته المضافة).`, `تغيير هذا العامل سيغيّر ${O}.`],
    'pm-dev':[`لدى ${P}، تنبأ النموذج بـ${O} بتمييز ومعايرة قيسا بالتحقق الداخلي؛ ويحتاج تحققاً خارجياً.`, `النموذج جاهز للاستخدام السريري.`],
    'pm-val':[`لدى مرضى جدد، بلغ تمييز النموذج لـ${O} … ومعايرته … .`, `استخدام النموذج سيحسّن نتائج المرضى.`],
    qual:[`وصف المشاركون كيف شكّلت ${S.E?`تجربة ${q(S.E)}`:'التجربة'} حياتهم (محاور مدعومة باقتباسات).`, `…٪ من ${P} يشعرون بذلك.`],
    'sr-ma':[`عبر … دراسة مضمّنة، كان التقدير المجمّع لـ${X} مقابل ${C} على ${O} … (فاصل ثقة 95٪)، بدرجة يقين GRADE … .`, `التجميع يحوّل الدراسات الضعيفة إلى دليل قوي.`],
    scoping:[`تضم الأدبيات … دراسة من الأنواع …؛ والفجوات هي … .`, `الدليل يشير إلى أن ${X} فعّال.`],
    'mm-conv':[`حُلّلت الأرقام والمقابلات كلٌّ على حدة ثم دُمجت: أين اتفقت وأين اختلفت.`, `المقابلات تثبت صحة الأرقام.`],
    'mm-expl':[`أظهرت الأرقام نمطاً، وفسّرت المقابلات اللاحقة أسبابه.`, `المقابلات تثبت صحة الأرقام.`],
    'mm-explor':[`حدّدت المقابلات المفاهيم، وبُنيت منها أداة ثم اختُبرت كمّياً.`, `الأداة صالحة لأن المشاركين قالوا ذلك.`],
  } : {
    prev:[`Among ${P}, …% (95% CI … to …) had ${O}.`, `${E} causes ${O}.`],
    survey:[`Among respondents from ${P}, …% reported ${O} (with the response rate and a 95% CI).`, `This is what all ${P} think.`],
    registry:[`In the registry, ${O} was recorded in … per 100 patients over follow-up.`, `${E} causes ${O}.`],
    'case-report':[`In one patient, ${O} followed ${E}; a hypothesis worth testing.`, `This is how patients respond in general.`],
    'case-series':[`In … selected patients, ${O} occurred in … (counts, not a general rate); a hypothesis worth testing.`, `${X} is effective, or: ${O} occurs in …% of patients.`],
    ecological:[`Areas with more of ${E} had higher rates of ${O}.`, `Exposed individuals have more of ${O} (the ecological fallacy).`],
    cross:[`In ${P}, ${O} differed between ${gE} and ${gC}, measured at the same moment.`, `${E} led to ${O} (which came first is unknown).`],
    cohort:[`In ${P}, ${O} differed between ${gE} and ${gC} (adjusted estimate with 95% CI); unmeasured confounding remains possible.`, `${E} is proven to cause ${O}.`],
    cc:[`Cases (people with ${O}) had ${E} more often than controls (adjusted odds ratio with 95% CI).`, `…% of exposed people develop ${O} (this design cannot estimate absolute risk).`],
    self:[`Within the same people, ${O} was more frequent in the window after ${E} than in their control periods (incidence rate ratio with 95% CI).`, `Exposed people have more of ${O} over their lifetime than others.`],
    tte:[`Emulating a trial of ${X} versus ${C} in ${P}, the estimated effect on ${O} was … (95% CI), if the stated assumptions hold (no unmeasured confounding).`, `This result is equivalent to a randomised trial.`],
    its:[`After ${X} began, the level or trend of ${O} changed beyond the pre-existing trend.`, `Nothing else changed at the same time.`],
    cba:[`Compared with control units, ${O} changed more where ${X} was introduced (difference-in-differences with 95% CI).`, `${X} alone caused all of the change.`],
    'before-after':[`After ${X}, ${O} changed by … compared with before.`, `${X} caused the change (it may be a secular trend or regression to the mean).`],
    nrct:[`In ${P}, ${O} differed between people allocated to ${X} and to ${C}, after adjusting for measured baseline differences (95% CI).`, `${X} changed ${O}, as a randomised trial would show.`],
    rct:[`In ${P}, assignment to ${X} changed ${O} compared with ${C} (effect size with 95% CI).`, `${X} works for every patient.`],
    'pragmatic-rct':[`In usual care for ${P}, a strategy of ${X} changed ${O} compared with ${C} (95% CI).`, `${X} works just as well under ideal conditions.`],
    'cluster-rct':[`Clusters assigned to ${X} differed in ${O} from clusters assigned to ${C} (accounting for within-cluster correlation).`, `Every individual in the clusters benefited equally.`],
    'crossover-rct':[`Within the same patients, ${O} differed between periods on ${X} and on ${C} (within-person difference with 95% CI).`, `The effect lasts after ${X} is stopped.`],
    'ni-rct':[`${X} was not worse than ${C} on ${O} by more than the prespecified margin Δ (the CI bound stays within Δ).`, `${X} and ${C} are equivalent, or ${X} is better.`],
    'test-rct':[`A strategy based on ${X} changed ${O} compared with a strategy based on ${C}.`, `The test is more accurate, so it helps patients.`],
    dta:[`In ${P}, the test${S.E?' '+q(S.E):''} had a sensitivity of …% and a specificity of …% against ${S.C?q(S.C):'the reference standard'} (with 95% CIs).`, `Using this test improves patient outcomes.`],
    'dx-cc':[`Between known cases and selected healthy controls, the test${S.E?' '+q(S.E):''} separated them with a sensitivity of … and a specificity of …; this likely overestimates accuracy in practice.`, `The test is just as accurate in suspected patients.`],
    inception:[`From disease onset in ${P}, …% had ${O} by … (absolute risk over time).`, `${E} causes ${O}.`],
    'prog-factor':[`In ${P}, the factor${S.E?' '+q(S.E):''} was associated with ${O} independently of known predictors (adjusted hazard ratio with 95% CI, and its added value).`, `Changing this factor will change ${O}.`],
    'pm-dev':[`In ${P}, the model predicted ${O} with discrimination and calibration measured by internal validation; it needs external validation.`, `The model is ready for clinical use.`],
    'pm-val':[`In new patients, the model's discrimination for ${O} was … and its calibration … .`, `Using the model will improve patient outcomes.`],
    qual:[`Participants described how ${S.E?`the experience of ${q(S.E)}`:'the experience'} shaped their lives (themes supported by quotes).`, `…% of ${P} feel this way.`],
    'sr-ma':[`Across … included studies, the pooled estimate for ${X} versus ${C} on ${O} was … (95% CI), with GRADE certainty … .`, `Pooling turns weak studies into strong evidence.`],
    scoping:[`The literature contains … studies of these types: …; the gaps are … .`, `The evidence suggests ${X} is effective.`],
    'mm-conv':[`The numbers and the interviews were analysed separately, then merged: where they agree and where they differ.`, `The interviews prove the numbers.`],
    'mm-expl':[`The numbers showed a pattern, and the follow-up interviews explained why.`, `The interviews prove the numbers.`],
    'mm-explor':[`Interviews defined the concepts, from which a tool was built and then tested quantitatively.`, `The tool is valid because participants said so.`],
  };
  const FAM = {prevalence:'prev', 'cohort-pro':'cohort', 'cohort-retro':'cohort', 'case-control':'cc', 'nested-cc':'cc', 'case-crossover':'self', sccs:'self', 'cross-analytic':'cross',
    phenom:'qual', grounded:'qual', ethno:'qual', 'qual-desc':'qual'};
  const id = d.id;
  const r = T[id] || T[FAM[id]] || T.cohort;
  const cap = x => ar ? x : x.charAt(0).toUpperCase() + x.slice(1);
  return { yes:cap(r[0]), no:cap(r[1]) };
}

/* ---------- one methods sentence, per design family ---------- */
function methodsLine(d, S, lang){
  const ar = lang === 'ar', q = v => ar ? `«${v}»` : `“${v}”`;
  const B = (v, en, a) => v ? (ar ? q(v) : (en === 'population' ? v : q(v))) : (ar ? `[${a}]` : `[${en}]`);
  const lab = {dx:[['index test','الاختبار المدروس'],['reference standard','المعيار المرجعي'],['target condition','الحالة المستهدفة']], ther:[['intervention','التدخل'],['comparator','المقارنة'],['outcome','النتيجة']]}[d.line] || [['exposure','التعرّض'],['comparison','المقارنة'],['outcome','النتيجة']];
  const P = B(S.P,'population','المجتمع'), E = B(S.E,...lab[0]), C = B(S.C,...lab[1]), O = B(S.O,...lab[2]);
  const id = d.id;
  const name = ar ? d.n.ar : d.n.en, g = d.g;
  const fam = ['case-control','nested-cc'].includes(id) ? 'cc' : ['case-crossover','sccs'].includes(id) ? 'self' : d.line === 'qual' ? 'qual' : d.line === 'syn' ? 'syn' : d.line === 'mix' ? 'mix'
    : d.line === 'dx' && d.k === 'acc' ? 'dx' : d.line === 'px' ? 'px' : d.line === 'desc' ? 'desc' : 'cmp';
  const T = ar ? {
    cc:`${name}: حالات لديها ${O} وشواهد من المجتمع نفسه الذي جاءت منه الحالات، ونقارن تعرّضهم السابق: ${E}.`,
    self:`${name}: لدى أشخاص ظهرت لديهم ${O}، نقارن فترة الخطر بعد ${E} بفتراتهم الضابطة.`,
    qual:`${name}: مقابلات مع ${P} مختارين بمعاينة هادفة حول ${E}، تُحلّل حتى التشبّع.`,
    syn:`${name} للدراسات عن ${E} مقابل ${C} وأثره في ${O}، ببروتوكول مسجّل.`,
    mix:`${name}: جزء كمي وجزء نوعي عن ${E}، بخطة دمج معلنة.`,
    dx:`${name} لدى ${P}: ${E} مقابل ${C} في كشف ${O}.`,
    px:`${name} لدى ${P}، للتنبؤ بـ${O} منذ نقطة بداية محددة.`,
    desc:`${name} لدى ${P}، تصف ${O}.`,
    cmp:`${name} لدى ${P}، تقارن ${E} مع ${C}، والنتيجة الأولية ${O}.`,
  } : {
    cc:`${name}: cases with ${O} and controls drawn from the same source population as the cases, comparing their earlier exposure to ${E}.`,
    self:`${name}: in people who had ${O}, the risk window after ${E} is compared with their own control periods.`,
    qual:`${name}: purposively sampled interviews with ${P} about ${E}, analysed to saturation.`,
    syn:`${name} of studies of ${E} versus ${C} on ${O}, with a registered protocol.`,
    mix:`${name}: a quantitative and a qualitative strand on ${E}, with a stated plan for integration.`,
    dx:`${name} in ${P}: ${E} against ${C} for detecting ${O}.`,
    px:`${name} in ${P}, predicting ${O} from a defined time zero.`,
    desc:`${name} in ${P}, describing ${O}.`,
    cmp:`${name} in ${P}, comparing ${E} with ${C}; primary outcome ${O}.`,
  };
  return T[fam] + (g && g !== '—' && !/^—/.test(g) ? (ar ? ` يُكتب وفق ${g}.` : ` Reported with ${g}.`) : '');
}

return { detect, extract, blueprint, sentences, methodsLine, DEF };
})();
