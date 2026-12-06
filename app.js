{
const {LINES, D, NODES, G, S: SRC, P} = window.MJ;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {get(k,d){try{const v=localStorage.getItem('r2.'+k);return v==null?d:JSON.parse(v)}catch{return d}}, set(k,v){try{localStorage.setItem('r2.'+k,JSON.stringify(v))}catch{}}};

const T = {
ar:{askL:'اكتب سؤالك البحثي بكلماتك', askP:'مثال: هل يرفع النوم القليل خطر ارتفاع ضغط الدم لدى الأطباء المناوبين؟', exs:['هل يرفع التدخين خطر السكتة الدماغية؟','ما دقة التصوير الإرواوي في كشف انسداد الأوعية الكبيرة؟','هل يقصّر التحريك المبكر مدة البقاء في العناية المركزة مقارنة بالرعاية المعتادة؟','كيف تعيش الأمهات الشابات مع الصرع؟'], slotL:{P:'المجتمع',E:{aet:'التعرّض',ther:'التدخل',dx:'الاختبار',px:'المنبئ',desc:'الخاصية',qual:'الظاهرة',syn:'التدخل',mix:'التعرّض'},C:{dx:'المعيار المرجعي',def:'المقارنة'},O:{dx:'الحالة المستهدفة',def:'النتيجة'}}, auto:'مستخرج', detected:'تم التعرّف عليه من سؤالك', cvPick:'التصاميم التي ما زالت ممكنة', cvPickS:'أجب في اللوحة المجاورة لتضييقها، أو اضغط تصميماً لتعاينه', cvStart:'اكتب سؤالك أعلاه، وسيُرسم تصميم دراستك هنا', yourStudy:'دراستك', sYes:'يمكنك أن تكتب', sNo:'لا يمكنك أن تكتب', meth:'سطر المنهجية', allMap:'خريطة كل التصاميم (38)', reached:'وصلت إلى',
 brand:'المراجِع الثاني', tag:'من الفكرة إلى التصميم', nav:['المسار','الأطلس','تدرّب','المصطلحات','المصادر'], lang:'English',
 h1:'اكتب سؤالك، وشاهد دراستك تُرسم', lede:'المراجِع الثاني يحوّل سؤالك البحثي إلى تصميم دراسة مرسوم بكلماتك أنت، ويكتب لك الاستنتاج الذي يسمح به التصميم والاستنتاج الذي لا يسمح به. كل قرار له مرجع منشور.',
 st:[['ابدأ من سؤالك','لا من اسم تصميم تحفظه.'],['اتبع الخط','كل إجابة تقلّص التصاميم الممكنة على الخريطة.'],['اخرج بتصميم مبرَّر','مع حدود استنتاجه ومراجعه، جاهزاً للنسخ.']], step:'الخطوة', of:'من', back:'رجوع', restart:'ابدأ من جديد', yourPath:'مسارك', more:n=>n?`بقي ${n} على الأكثر`:'الخطوة الأخيرة', left:n=>n===1?'تصميم واحد':n===2?'تصميمان ممكنان':`${n} ${n>10?'تصميماً':'تصاميم'} ما زالت ممكنة`, eg:'مثال', editHint:'اضغط أي خطوة لتغيير إجابتك', instead:'اختر بدلاً منه إذا', details:'التفاصيل والمراجع', showMap:'الخريطة', resumed:'أكملنا من حيث توقفت', review:'راجع أخطاءك', allRight:'لا أخطاء. أحسنت.', byType:'حسب النوع', correctIs:'الإجابة الصحيحة',
 mapH:'خريطة التصاميم', mapP:'كل خط نوع سؤال، وكل محطة تصميم. اضغط أي محطة لتقرأ عنها.', legCand:'ممكن', legHere:'تصميمك',
 result:'التصميم المقترح', ceil:'أقصى استنتاج يسمح به', rungs:['وصف','ارتباط','سببية بشروط','سببية'],
 kinds:{acc:'هذا التصميم يجيب عن سؤال مختلف: <b>دقة الاختبار</b>، لا السببية.', pred:'هذا التصميم يجيب عن سؤال مختلف: <b>التنبؤ</b>، لا السببية.', mean:'هذا التصميم يجيب عن سؤال مختلف: <b>المعنى والتجربة</b>، لا الأرقام ولا السببية.', syn:'<b>تجميع:</b> قوة الاستنتاج من قوة الدراسات المضمّنة.', mix:'<b>تكامل:</b> أرقام ومعنى معاً؛ قوة كل مسار بحسب تصميمه.'},
 one:'ما هو', use:'متى تستخدمه', can:'يسمح لك أن تقول', cannot:'لا يسمح لك أن تقول', biases:'أبرز مصادر الخطأ', guide:'دليل الكتابة والإبلاغ', refs:'المراجع',
 alts:'بدائل قريبة', copy:'انسخ مبرر اختيارك', copied:'نُسخ المبرر', copyFail:'تعذّر النسخ؛ حدّد النص وانسخه يدوياً',
 atlasH:'أطلس التصاميم', atlasL:'كل التصاميم في مكان واحد، مصنفة بنوع السؤال الذي تجيب عنه.', all:'الكل', find:'ابحث عن تصميم أو مصطلح', none:'لا نتائج.',
 pracH:'تدرّب على القرار', pracL:'سيناريوهات حقيقية بخيارات يقع فيها المبتدئون فعلاً. النوع الأول: اختر التصميم. النوع الثاني: اختر الاستنتاج الذي يدعمه التصميم.',
 pAll:'الكل', pD:'اختر التصميم', pC:'افحص الاستنتاج', q:'سؤال', score:'النتيجة', next:'التالي', finish:'النتيجة النهائية', again:'أعد المحاولة', right:'صحيح.', wrong:'ليس تماماً.', best:'أفضل نتيجة سابقة', done:'أنهيت التدريب',
 gloH:'المصطلحات', gloL:'كل مصطلح بالعربية والإنجليزية، بتعريف دقيق ومرجع.', gloFind:'ابحث في المصطلحات',
 srcH:'المصادر', srcL:'كل قرار وتعريف في التطبيق يستند إلى أحد هذه المراجع.',
 status:'نسخة تجريبية · بانتظار مراجعة منهجية خارجية. أداة تعليمية، لا بديل عن مشرفك أو إحصائيك.', foot:'المراجِع الثاني · من The Tract. تعليمي، مجاني، ومراجعه كلها منشورة.',
 just:'مبرر اختيار التصميم', jQ:'نوع السؤال', jPath:'القرارات', jD:'التصميم', jCeil:'أقصى استنتاج', jCan:'يسمح', jCannot:'لا يسمح', jB:'مصادر الخطأ التي يجب معالجتها', jG:'دليل الإبلاغ', jS:'المراجع'},
en:{askL:'Write your research question in your own words', askP:'e.g. Is short sleep associated with high blood pressure in on-call doctors?', exs:['Does smoking raise the risk of stroke?','How accurate is CT perfusion for detecting large-vessel occlusion?','Does early mobilisation shorten ICU stay compared with usual care?','What is living with epilepsy like for young mothers?'], slotL:{P:'Population',E:{aet:'Exposure',ther:'Intervention',dx:'Index test',px:'Predictor',desc:'Characteristic',qual:'Phenomenon',syn:'Intervention',mix:'Exposure'},C:{dx:'Reference standard',def:'Comparison'},O:{dx:'Target condition',def:'Outcome'}}, auto:'auto', detected:'detected from your question', cvPick:'Designs still possible', cvPickS:'Answer in the panel beside to narrow them, or tap one to preview it', cvStart:'Write your question above, and your study will be drawn here', yourStudy:'Your study', sYes:'You can write', sNo:'You cannot write', meth:'Methods line', allMap:'Map of all 38 designs', reached:'You reached',
 brand:'Reviewer 2', tag:'From idea to design', nav:['Navigate','Atlas','Practice','Glossary','Sources'], lang:'العربية',
 h1:'Write your question. Watch your study take shape.', lede:'Reviewer 2 turns your research question into a study design drawn in your own words, then writes the conclusion the design allows next to the one it forbids. Every decision cites a published source.',
 st:[['Start from your question','Not from a design name you memorised.'],['Follow the line','Every answer narrows the designs on the map.'],['Leave with a justified design','With its limits and references, ready to copy.']], step:'Step', of:'of', back:'Back', restart:'Start again', yourPath:'Your path', more:n=>n?`at most ${n} more`:'last step', left:n=>`${n} design${n>1?'s':''} still possible`, eg:'e.g.', editHint:'Tap any step to change your answer', instead:'Choose instead if', details:'Details and references', showMap:'Map', resumed:'Picked up where you left off', review:'Review your mistakes', allRight:'No mistakes. Well done.', byType:'By type', correctIs:'Correct answer',
 mapH:'Design map', mapP:'Each line is a kind of question; each station is a design. Tap any station to read about it.', legCand:'possible', legHere:'your design',
 result:'Suggested design', ceil:'Strongest claim it supports', rungs:['Describe','Association','Cause, with assumptions','Cause'],
 kinds:{acc:'This design answers a different question: <b>test accuracy</b>, not cause.', pred:'This design answers a different question: <b>prediction</b>, not cause.', mean:'This design answers a different question: <b>meaning and experience</b>, not numbers or cause.', syn:'<b>Synthesis:</b> as strong as the studies it includes.', mix:'<b>Integration:</b> numbers and meaning together; each strand is as strong as its own design.'},
 one:'What it is', use:'When to use it', can:'It lets you say', cannot:'It does not let you say', biases:'Main sources of error', guide:'Reporting guideline', refs:'References',
 alts:'Close alternatives', copy:'Copy your justification', copied:'Justification copied', copyFail:'Copy failed; select the text and copy it',
 atlasH:'Design atlas', atlasL:'Every design in one place, grouped by the kind of question it answers.', all:'All', find:'Search designs or terms', none:'No results.',
 pracH:'Practise the decision', pracL:'Real scenarios with the wrong answers beginners actually choose. Type one: pick the design. Type two: pick the conclusion the design supports.',
 pAll:'All', pD:'Pick the design', pC:'Check the claim', q:'Question', score:'Score', next:'Next', finish:'See result', again:'Try again', right:'Correct.', wrong:'Not quite.', best:'Previous best', done:'Practice complete',
 gloH:'Glossary', gloL:'Every term in English and Arabic, with an exact definition and a source.', gloFind:'Search the glossary',
 srcH:'Sources', srcL:'Every decision and definition in the app rests on one of these references.',
 status:'Beta · awaiting external methodological review. A learning tool, not a substitute for your supervisor or statistician.', foot:'Reviewer 2 · from The Tract. Educational, free, with every reference published.',
 just:'Study design justification', jQ:'Question type', jPath:'Decisions', jD:'Design', jCeil:'Strongest claim', jCan:'Supports', jCannot:'Does not support', jB:'Sources of error to address', jG:'Reporting guideline', jS:'References'}
};

let lang = store.get('lang', 'ar');
const t = k => T[lang][k];
const L = o => o ? (o[lang] ?? o.en) : '';
const O = o => o ? (o[lang === 'ar' ? 'en' : 'ar']) : '';
const lineOf = id => LINES.find(l => l.id === id);
const SRC_KEYS = Object.keys(SRC);
const ICONS = {
  aet:'<circle cx="5" cy="12" r="2.2"/><path d="M8.5 12H19M14.5 7.5 19 12l-4.5 4.5"/>',
  ther:'<rect x="2.8" y="8.6" width="18.4" height="6.8" rx="3.4" transform="rotate(-35 12 12)"/><path d="M9.6 8.6l4.8 6.8"/>',
  dx:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".9"/>',
  px:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  desc:'<path d="M5 20V11M12 20V5M19 20v-6"/>',
  qual:'<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
  syn:'<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  mix:'<path d="M6 4v5c0 4 3 6 6 6h6"/><path d="M15 12l3 3-3 3"/><path d="M6 20v-5"/>',
  q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.3 2.4c-.5.2-.8.7-.8 1.2v.9M12 17h.01"/>',
  route:'<circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="6" r="2.2"/><path d="M7 18h5a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3"/>',
  ok:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><path d="M9 14l2 2 4-4"/>'
};
const icon = (k, c) => `<span class="ic" ${c ? `style="--c:${c}"` : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg></span>`;
const ref = k => `<sup><a href="#src-${k}">[${SRC_KEYS.indexOf(k)+1}]</a></sup>`;

/* reachable designs from a node, memoised */
const reachMemo = {};
const reach = id => reachMemo[id] ??= (() => { const s = new Set(); NODES[id].o.forEach(o => o.d ? s.add(o.d) : reach(o.next).forEach(x => s.add(x))); return s; })();

/* ---------- studio state ---------- */
let S = store.get('slots', {}) || {}, qtext = store.get('q', ''), autoKeys = new Set(store.get('autoKeys', [])), autoRoot = store.get('autoRoot', false);
function saveStudio(){ store.set('slots', S); store.set('q', qtext); store.set('autoKeys', [...autoKeys]); store.set('autoRoot', autoRoot); }
let qTimer;
function onQuestion(text){
  qtext = text;
  clearTimeout(qTimer);
  qTimer = setTimeout(() => {
    const ex = Studio.extract(text);
    for (const k of ['P','E','C','O']){ if (!S[k] || autoKeys.has(k)){ if (ex[k]){ S[k] = ex[k]; autoKeys.add(k); } else if (autoKeys.has(k)){ delete S[k]; autoKeys.delete(k); } } }
    const line = Studio.detect(text);
    const rootLine = path.length ? NODES.root.o[path[0].i].line : null;
    if (line && (!path.length || line !== rootLine || (autoRoot && path.length === 1))){
      const i = NODES.root.o.findIndex(o => o.line === line);
      if (line !== rootLine || !path.length){ path = [{node:'root', i}]; at = NODES.root.o[i].next; result = null; autoRoot = true; save(); }
    } else if (!line && autoRoot && path.length === 1){ path = []; at = 'root'; result = null; autoRoot = false; save(); }
    saveStudio(); renderSlots(); renderNav(); renderMap();
  }, 280);
}
function renderSlots(){
  const ln = currentLine() || 'aet', sl = t('slotL');
  const lab = {P:sl.P, E:sl.E[ln], C:sl.C[ln] || sl.C.def, O:sl.O[ln] || sl.O.def};
  $('#slots').innerHTML = ['P','E','C','O'].map(k => `<label class="slot ${autoKeys.has(k) && S[k] ? 'auto' : ''}"><span data-auto="${t('auto')}"><b>${k}</b>${esc(lab[k])}</span><input data-slot="${k}" value="${esc(S[k]||'')}" placeholder="${esc(lab[k])}…"></label>`).join('');
}

/* ---------- navigator ---------- */
let path = [];            // [{node, i}]
let at = 'root', result = null;
const depthMemo = {};
const depth = id => depthMemo[id] ??= 1 + Math.max(0, ...NODES[id].o.filter(o => o.next).map(o => depth(o.next)));
function save(){ store.set('path', path); }
function replay(p){ path = []; at = 'root'; result = null;
  for (const s of p){ const n = NODES[at]; if (!n || s.node !== at || !n.o[s.i]) break; const o = n.o[s.i]; path.push({node:at, i:s.i}); if (o.d){ result = o.d; break; } at = o.next; } }

function choose(i){
  const o = NODES[at].o[i];
  if (at === 'root') autoRoot = false;
  path.push({node:at, i});
  if (o.d){ result = o.d; } else { at = o.next; }
  save(); renderNav(); renderMap();
  $('#nav-card').scrollIntoView({block:'nearest', behavior:'smooth'});
}
function back(){
  if (!path.length) return;
  const p = path.pop(); at = p.node; result = null; save(); renderNav(); renderMap();
}
function rewind(k){ at = path[k].node; path = path.slice(0, k); result = null; save(); renderNav(); renderMap(); }
function restart(){ path = []; at = 'root'; result = null; autoRoot = false; saveStudio(); save(); renderNav(); renderMap(); }

function currentLine(){
  if (!path.length) return null;
  const first = NODES.root.o[path[0].i];
  let line = first.line;
  for (const p of path) if (p.node === 'A1' && NODES.A1.o[p.i].next === 'T1') line = 'ther';
  return result ? D[result].line : line;
}

function trailHTML(){
  if (!path.length) return '';
  return `<ul class="trail">${path.map(p => {
    const n = NODES[p.node], o = n.o[p.i];
    const c = lineOf(o.line || (o.d ? D[o.d].line : currentLine()) || 'aet')?.c || 'var(--ink)';
    const det = p.node === 'root' && autoRoot ? ` <small style="color:var(--brand)">· ${t('detected')}</small>` : '';
    return `<li><button class="tr" data-rw="${path.indexOf(p)}"><span class="dot" style="background:${c}"></span><span>${esc(L(n.q))} <b>${esc(L(o.t))}</b>${det}</span></button></li>`;
  }).join('')}</ul><p class="hint">${t('editHint')}</p>`;
}

function strip(){
  const cand = result ? [result] : [...reach(at)];
  const byLine = LINES.map(l => [l, cand.filter(k => D[k].line === l.id).length]).filter(x => x[1]);
  return `<div class="strip"><span>${t('left')(cand.length)}</span><span class="dots">${byLine.map(([l,n]) => Array.from({length:n}, () => `<i style="background:${l.c}"></i>`).join('')).join('')}</span></div>`;
}
function renderSteps(){
  const el = $('#steps'); if (!el) return;
  el.hidden = path.length > 0;
  el.innerHTML = t('st').map((s,i) => `<div class="stepc glass rise" style="animation-delay:${i*.06}s">${icon(['q','route','ok'][i], ['var(--l-ther)','var(--l-aet)','var(--l-dx)'][i])}<div><b>${s[0]}</b><span>${s[1]}</span></div></div>`).join('');
}
function renderNav(){
  const box = $('#nav-card');
  renderClaim();
  if (result){
    const d = D[result], sib = NODES[path.at(-1).node].o.filter(o => o.d && o.d !== result);
    box.innerHTML = `<div class="qnum">${t('reached')}</div><p class="q" style="color:${lineOf(d.line).c}">${esc(L(d.n))}</p>
      <details class="pathd" open><summary>${t('yourPath')} (${path.length})</summary>${trailHTML()}</details>
      ${sib.length ? `<div class="alts"><h3 class="qnum">${t('instead')}</h3>${sib.map(o => { const qn = NODES[path.at(-1).node]; const cond = L(o.t).length < 30 ? `${L(qn.q)} ${L(o.t)}` : L(o.t); return `<button class="altb" data-d="${o.d}" style="--c:${lineOf(D[o.d].line).c}"><b>${esc(L(D[o.d].n))}</b><span>${esc(cond)}</span></button>`; }).join('')}</div>` : ''}
      <div class="bar"><button class="ghost" data-a="back">${t('back')}</button><button class="ghost" data-a="restart">${t('restart')}</button></div>`;
    return; }
  const n = NODES[at];
  const note = path.length ? NODES[path.at(-1).node].o[path.at(-1).i].note : null;
  box.innerHTML = `
    ${path.length ? `<details class="pathd" open><summary>${t('yourPath')} (${path.length})</summary>${trailHTML()}</details>` : ''}
    ${note ? `<p class="note">${esc(L(note))}</p>` : ''}
    ${path.length ? strip() : ''}
    <div class="qnum">${t('step')} ${path.length + 1} · ${t('more')(depth(at) - 1)}</div>
    <p class="q">${esc(L(n.q))}</p>
    ${n.h ? `<p class="help">${esc(L(n.h))}</p>` : ''}
    <div class="opts">${n.o.map((o,i) => {
      const c = o.line ? lineOf(o.line).c : (o.d ? lineOf(D[o.d].line).c : (lineOf(currentLine())?.c || 'var(--ink)'));
      return `<button class="opt" data-i="${i}" style="--c:${c}">${o.line ? icon(o.line) : '<i></i>'}<span>${esc(L(o.t))}${o.x ? `<small>${t('eg')}: ${esc(L(o.x))}</small>` : ''}</span></button>`;
    }).join('')}</div>
    ${path.length ? `<div class="bar"><button class="ghost" data-a="back">${t('back')}</button><button class="ghost" data-a="restart">${t('restart')}</button></div>` : ''}`;
}

function designHTML(id, inNav){
  const d = D[id], ln = lineOf(d.line);
  const ceil = d.lvl
    ? `<div class="rungs" role="img" aria-label="${t('ceil')}: ${t('rungs')[d.lvl-1]}">${t('rungs').map((r,i) => `<div class="rung ${i < d.lvl ? 'on' : ''} ${i === d.lvl-1 ? 'top' : ''}">${r}</div>`).join('')}</div>`
    : `<div class="kind">${t('kinds')[d.k]}</div>`;
  const sib = inNav && path.length ? NODES[path.at(-1).node].o.filter(o => o.d && o.d !== id) : [];
  return `<div class="res" style="--c:${ln.c}">
    <div class="hero-band"><span class="chip">${icon(d.line)}${esc(L(ln))}</span>
    <h2 tabindex="-1">${esc(L(d.n))}</h2><p class="alt ${lang==='ar'?'en':''}">${esc(O(d.n))}</p></div>
    <p class="lead1">${esc(L(d.one))}</p>
    <div class="ceil"><h3>${t('ceil')}</h3>${ceil}</div>
    <div class="cc"><div class="yes"><h3>${t('can')}</h3><p>${esc(L(d.can))}</p></div><div class="no"><h3>${t('cannot')}</h3><p>${esc(L(d.cannot))}</p></div></div>
    <div class="use"><h3>${t('use')}</h3><p>${esc(L(d.use))}</p></div>
    ${sib.length ? `<div class="alts"><h3>${t('instead')}</h3>${sib.map(o => { const qn = NODES[path.at(-1).node]; const cond = L(o.t).length < 30 ? `${L(qn.q)} ${L(o.t)}` : L(o.t); return `<button class="altb" data-d="${o.d}" style="--c:${lineOf(D[o.d].line).c}"><b>${esc(L(D[o.d].n))}</b><span>${esc(cond)}</span></button>`; }).join('')}</div>` : ''}
    ${inNav ? `<div class="bar"><button class="solid" data-a="copy">${t('copy')}</button></div>` : ''}
    ${inNav ? `<details class="pathd"><summary>${t('yourPath')} (${path.length})</summary>${trailHTML()}</details>` : ''}
    <details class="more" ${inNav ? '' : 'open'}><summary>${t('details')}</summary>
    <dl class="facts">
      <div><dt>${t('biases')}</dt><dd class="tags">${d.b.map(b => `<button class="tag" data-g="${b}">${esc(L(G[b].n))}</button>`).join('')}</dd></div>
      <div><dt>${t('guide')}</dt><dd class="en">${esc(d.g)}</dd></div>
      <div><dt>${t('refs')}</dt><dd class="refs">${d.s.map(k => `${ref(k)} <span class="en">${esc(SRC[k].split('. ').slice(0,2).join('. '))}.</span>`).join('<br>')}</dd></div>
    </dl></details>
  </div>`;
}

function justification(){
  const d = D[result], ln = lineOf(d.line);
  const ceil = d.lvl ? t('rungs')[d.lvl-1] : t('kinds')[d.k].replace(/<[^>]+>/g,'');
  return [
    t('just'), '', ...(qtext ? [`${lang==='ar'?'السؤال':'Question'}: ${qtext}`] : []), ...['P','E','C','O'].filter(k => S[k]).map(k => `${k}: ${S[k]}`),
    `${t('jQ')}: ${L(ln)}`,
    `${t('jPath')}:`, ...path.map((p,i) => `  ${i+1}. ${L(NODES[p.node].q)} → ${L(NODES[p.node].o[p.i].t)}`),
    `${t('jD')}: ${d.n.en} / ${d.n.ar}`,
    `${t('jCeil')}: ${ceil}`,
    `${t('meth')}: ${Studio.methodsLine(d, S, lang)}`,
    `✓ ${Studio.sentences(d, S, lang).yes}`,
    `✕ ${Studio.sentences(d, S, lang).no}`,
    `${t('jCan')}: ${L(d.can)}`,
    `${t('jCannot')}: ${L(d.cannot)}`,
    `${t('jB')}: ${d.b.map(b => L(G[b].n)).join(lang==='ar'?'، ':', ')}`,
    `${t('jG')}: ${d.g}`,
    `${t('jS')}:`, ...d.s.map(k => `  - ${SRC[k]}`),
    '', 'Reviewer 2 · The Tract · https://mahham20022-art.github.io/reviewer2/'
  ].join('\n');
}

async function copyJust(){
  const txt = justification();
  try { await navigator.clipboard.writeText(txt); toast(t('copied')); }
  catch { openDlg(`<button class="x" data-a="close" aria-label="close">×</button><h3>${t('just')}</h3><textarea style="width:100%;min-height:320px;font:inherit;font-size:14px;padding:10px;border-radius:10px;border:1px solid var(--rule);background:var(--soft);color:inherit">${esc(txt)}</textarea>`); toast(t('copyFail')); }
}

/* ---------- canvas & claim ---------- */
function renderCanvas(){
  const el = $('#canvas'), ln = currentLine();
  document.querySelector('#v-navigate .split')?.classList.toggle('done', !!result);
  if (result){
    const d = D[result], l = lineOf(d.line);
    el.style.setProperty('--c', l.c);
    el.innerHTML = `<div class="cvh"><span class="chip" style="--c:${l.c}">${icon(d.line)}${esc(L(l))}</span><small>${t('yourStudy')}</small></div><h2 style="margin:4px 0 6px;font-size:clamp(20px,2.4vw,26px);font-weight:800">${esc(L(d.n))}</h2>` + `<div class="bpw">${Studio.blueprint(result, d.line, S, lang)}</div>`;
    return; }
  if (!path.length){
    el.style.setProperty('--c', 'var(--l-ther)');
    el.innerHTML = `<div class="cvh"><h2>${t('cvStart')}</h2></div>` + `<div style="opacity:.55">${Studio.blueprint('rct','ther',{},lang)}</div>`;
    return; }
  const cand = [...reach(at)];
  el.style.removeProperty('--c');
  el.innerHTML = `<div class="cvh"><h2>${t('cvPick')} · ${cand.length}</h2><small>${t('cvPickS')}</small></div><div class="cands">${cand.map(k => { const c = lineOf(D[k].line).c; return `<button class="cand" data-d="${k}" style="--c:${c}">${Studio.blueprint(k, D[k].line, S, lang)}<b>${esc(L(D[k].n))}</b></button>`; }).join('')}</div>`;
}
function renderClaim(){
  const el = $('#claim');
  if (!result){ el.hidden = true; el.innerHTML = ''; return; }
  const d = D[result], ln = lineOf(d.line), sn = Studio.sentences(d, S, lang);
  const ceil = d.lvl
    ? `<div class="rungs">${t('rungs').map((r,i) => `<div class="rung ${i < d.lvl ? 'on' : ''} ${i === d.lvl-1 ? 'top' : ''}">${r}</div>`).join('')}</div>`
    : `<div class="kind">${t('kinds')[d.k]}</div>`;
  el.hidden = false;
  el.innerHTML = `<div class="res" style="--c:${ln.c}">
    <div class="ceil" style="margin-top:0"><h3>${t('ceil')}</h3>${ceil}</div>
    <div class="sent"><div class="y"><i>✓</i><span><b style="display:block;font-size:12px;color:var(--ok)">${t('sYes')}</b>${esc(sn.yes)}</span></div><div class="n"><i>✕</i><span><b style="display:block;font-size:12px;color:var(--bad)">${t('sNo')}</b><s>${esc(sn.no)}</s></span></div></div>
    <div class="meth"><b>${t('meth')}</b>${esc(Studio.methodsLine(d, S, lang))}</div>
    <div class="bar" style="margin-top:0"><button class="solid" data-a="copy">${t('copy')}</button></div>
    <details class="more"><summary>${t('details')}</summary>
      <dl class="facts">
        <div><dt>${t('one')}</dt><dd>${esc(L(d.one))}</dd></div>
        <div><dt>${t('use')}</dt><dd>${esc(L(d.use))}</dd></div>
        <div><dt>${t('can')}</dt><dd>${esc(L(d.can))}</dd></div>
        <div><dt>${t('cannot')}</dt><dd>${esc(L(d.cannot))}</dd></div>
        <div><dt>${t('biases')}</dt><dd class="tags">${d.b.map(b => `<button class="tag" data-g="${b}">${esc(L(G[b].n))}</button>`).join('')}</dd></div>
        <div><dt>${t('guide')}</dt><dd class="en">${esc(d.g)}</dd></div>
        <div><dt>${t('refs')}</dt><dd class="refs">${d.s.map(k => `${ref(k)} <span class="en">${esc(S_(k))}.</span>`).join('<br>')}</dd></div>
      </dl></details></div>`;
}
const S_ = k => window.MJ.S[k].split('. ').slice(0,2).join('. ');

/* ---------- map ---------- */
let mapOpen = false;
function renderMap(){
  renderCanvas();
  const live = path.length > 0;
  const cand = result ? new Set([result]) : (live ? reach(at) : null);
  const cl = currentLine();
  $('#map-box').innerHTML = `<details class="mapd" ${mapOpen ? 'open' : ''}><summary class="glass">${t('allMap')}</summary><div class="map glass ${live ? 'live' : ''}">
    <h2>${t('mapH')}</h2><p>${t('mapP')}</p>
    ${LINES.map(l => {
      const ids = Object.keys(D).filter(k => D[k].line === l.id);
      const lineOn = !live || ids.some(k => cand.has(k)) || l.id === cl;
      return `<div class="ln ${lineOn ? '' : 'off'}" style="--c:${l.c}"><b>${icon(l.id)}${esc(L(l))}</b><div class="st">${ids.map(k => {
        const s = !live ? '' : result === k ? 'here' : cand.has(k) ? 'cand' : 'off';
        return `<button class="stn ${s}" data-d="${k}" aria-label="${esc(L(D[k].n))}${s==='here' ? ' ✓' : ''}"><i></i>${esc(L(D[k].n))}</button>`;
      }).join('')}</div></div>`;
    }).join('')}
  </div></details>`;
}

/* ---------- atlas ---------- */
let aLine = 'all', aQ = '';
function renderAtlas(){
  $('#atlas-f').innerHTML = `<input class="search" id="atlas-q" type="search" placeholder="${t('find')}" value="${esc(aQ)}">` +
    [{id:'all', c:'var(--ink)'}, ...LINES].map(l => `<button class="fbtn" data-l="${l.id}" aria-pressed="${aLine===l.id}" style="--c:${l.c}">${l.id==='all' ? '' : '<i></i>'}${l.id==='all' ? t('all') : esc(L(l))}</button>`).join('');
  drawAtlasGrid();
}
function drawAtlasGrid(){
  const q = aQ.trim().toLowerCase();
  const ids = Object.keys(D).filter(k => (aLine === 'all' || D[k].line === aLine) &&
    (!q || [D[k].n.en, D[k].n.ar, D[k].one.en, D[k].one.ar].join(' ').toLowerCase().includes(q)));
  $('#atlas-g').innerHTML = ids.length ? ids.map(k => { const d = D[k], l = lineOf(d.line);
    const meter = d.lvl ? `<div class="lvl" title="${t('rungs')[d.lvl-1]}">${[1,2,3,4].map(n => `<i class="${n <= d.lvl ? 'on' : ''}"></i>`).join('')}</div>` : '<div class="lvl"></div>';
    return `<button class="dc" data-d="${k}" style="--c:${l.c}"><div class="hd">${icon(d.line)}<div><b>${esc(L(d.n))}</b><small class="${lang==='ar'?'en':''}">${esc(O(d.n))}</small></div></div><p>${esc(L(d.one))}</p>${meter}</button>`; }).join('')
    : `<p class="empty">${t('none')}</p>`;
}

/* ---------- practice ---------- */
let pType = 'all', pOrder = [], pIdx = 0, pScore = 0, pAns = null, pPerm = [], pMiss = [];
function shuffle(a){ const r = a.slice(); for (let i = r.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [r[i],r[j]] = [r[j],r[i]]; } return r; }
function startPractice(){ pOrder = shuffle(P.map((p,i) => i).filter(i => pType === 'all' || P[i].t === pType)); pIdx = 0; pScore = 0; pAns = null; pPerm = []; pMiss = []; renderPractice(); }
function renderPracticeFilters(){
  $('#prac-f').innerHTML = [['all','pAll'],['d','pD'],['c','pC']].map(([k,s]) => `<button class="fbtn" data-p="${k}" aria-pressed="${pType===k}">${t(s)}</button>`).join('');
}
function renderPractice(){
  const box = $('#prac');
  const best = store.get('best.'+pType, null);
  if (pIdx >= pOrder.length){
    const pct = Math.round(100 * pScore / pOrder.length);
    if (best == null || pct > best) store.set('best.'+pType, pct);
    const typ = k => { const all = pOrder.filter(i => P[i].t === k).length; if (!all) return ''; const miss = pMiss.filter(i => P[i].t === k).length; return `<li>${t(k==='d'?'pD':'pC')}: <b>${all-miss} / ${all}</b></li>`; };
    const ans = p => p.t === 'd' ? L(D[p.a].n) : L(p.o[p.a]);
    box.innerHTML = `<div class="qnum">${t('done')}</div><div class="score">${pScore} / ${pOrder.length}</div>
      <p class="help">${best != null ? `${t('best')}: ${best}%` : ''}</p>
      <ul class="bytype">${typ('d')}${typ('c')}</ul>
      <h3 class="rv">${t('review')}</h3>
      ${pMiss.length ? `<ol class="rvl">${pMiss.map(i => { const p = P[i]; return `<li><p>${esc(L(p.s))}</p><p><b>${t('correctIs')}:</b> ${esc(ans(p))}</p><p class="help">${esc(L(p.w))}</p>${p.t==='d' ? `<button class="tag" data-d="${p.a}">${esc(L(D[p.a].n))} →</button>` : ''}</li>`; }).join('')}</ol>` : `<p>${t('allRight')}</p>`}
      <div class="bar"><button class="solid" data-a="again">${t('again')}</button></div>`;
    return;
  }
  const p = P[pOrder[pIdx]];
  if (!pPerm.length) pPerm = shuffle(p.o.map((_,i) => i));
  const opts = pPerm.map(j => p.t === 'd' ? {txt:L(D[p.o[j]].n), sub:O(D[p.o[j]].n), key:p.o[j]} : {txt:L(p.o[j]), key:j});
  const correct = p.t === 'd' ? p.a : p.a;
  box.innerHTML = `
    <div class="pmeta"><span>${t('q')} ${pIdx+1} ${t('of')} ${pOrder.length} · ${p.t==='d' ? t('pD') : t('pC')}</span><span>${t('score')}: ${pScore}${best!=null ? ` · ${t('best')}: ${best}%` : ''}</span></div>
    <div class="pbar"><i style="width:${100*pIdx/pOrder.length}%"></i></div>
    <p class="q" style="font-size:clamp(18px,2vw,21px)">${esc(L(p.s))}</p>
    <div class="opts">${opts.map((o,i) => {
      let cls = '';
      if (pAns !== null){ if (o.key === correct) cls = 'ok'; else if (i === pAns) cls = 'bad'; }
      return `<button class="opt ${cls}" data-pi="${i}" ${pAns!==null?'disabled':''}><span>${esc(o.txt)}${o.sub ? `<small class="${lang==='ar'?'en':''}">${esc(o.sub)}</small>` : ''}</span></button>`;
    }).join('')}</div>
    ${pAns !== null ? `<div class="why"><b>${opts[pAns].key === correct ? t('right') : t('wrong')}</b>${esc(L(p.w))}
      ${p.t==='d' ? `<div class="bar"><button class="tag" data-d="${p.a}">${esc(L(D[p.a].n))} →</button></div>` : ''}</div>
      <div class="bar"><button class="solid" data-a="pnext">${pIdx+1 < pOrder.length ? t('next') : t('finish')}</button></div>` : ''}`;
}
function answer(i){
  if (pAns !== null) return;
  const p = P[pOrder[pIdx]];
  const j = pPerm[i], key = p.t === 'd' ? p.o[j] : j;
  pAns = i; if (key === p.a) pScore++; else pMiss.push(pOrder[pIdx]);
  renderPractice();
}

/* ---------- glossary & sources ---------- */
let gQ = '';
function renderGlossary(){
  $('#glo-q').placeholder = t('gloFind');
  const q = gQ.trim().toLowerCase();
  const keys = Object.keys(G).filter(k => !q || [G[k].n.en, G[k].n.ar, G[k].d.en, G[k].d.ar].join(' ').toLowerCase().includes(q))
    .sort((a,b) => L(G[a].n).localeCompare(L(G[b].n), lang));
  $('#glo').innerHTML = keys.length ? keys.map(k => gloItem(k)).join('') : `<p class="empty">${t('none')}</p>`;
}
const gloItem = k => `<div id="term-${k}"><dt>${esc(L(G[k].n))}<small class="${lang==='ar'?'en':''}">${esc(O(G[k].n))}</small></dt><dd>${esc(L(G[k].d))} ${G[k].s.map(ref).join('')}</dd></div>`;
function renderSources(){ $('#src').innerHTML = SRC_KEYS.map(k => `<li id="src-${k}">${esc(SRC[k])}</li>`).join(''); }

/* ---------- shell ---------- */
const VIEWS = ['build','navigate','atlas','practice','glossary','sources'];
function route(){
  let h = location.hash.slice(1) || 'build', target = null;
  if (h === 'build' || h.startsWith('build/')){ const sub = h.slice(6); h = 'build'; window.BUILD && BUILD.route(sub); }
  if (h.startsWith('src-')){ target = h; h = 'sources'; }
  if (h.startsWith('term-')){ target = h; h = 'glossary'; gQ=''; $('#glo-q').value=''; renderGlossary(); }
  if (h.startsWith('design-')){ const id = h.slice(7); h = 'atlas'; if (D[id]) setTimeout(() => openDesign(id), 0); }
  if (!VIEWS.includes(h)) h = 'build';
  VIEWS.forEach(v => $('#v-'+v).classList.toggle('on', v === h));
  if (h === 'navigate'){ renderSlots(); renderNav(); renderMap(); }
  const learnV = ['atlas','practice','glossary','sources'];
  document.querySelectorAll('nav a').forEach(a => { if (a.dataset.v === h || (a.dataset.v === 'atlas' && learnV.includes(h))) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  document.querySelectorAll('[data-sub] a').forEach(a => { if (a.dataset.v === h) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  if (h === 'practice' && !pOrder.length) startPractice();
  if (target){ const el = document.getElementById(target); if (el) setTimeout(() => el.scrollIntoView({block:'center'}), 30); }
  else window.scrollTo(0,0);
}
function applyLang(){
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'المراجِع الثاني · Reviewer 2' : 'Reviewer 2 · المراجِع الثاني';
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  $('#nav').innerHTML = [['build', lang==='ar'?'ابنِ بحثك':'Build'], ['atlas', lang==='ar'?'تعلّم':'Learn']].map(([v,n]) => `<a href="#${v}" data-v="${v}">${n}</a>`).join('');
  document.querySelectorAll('[data-sub]').forEach(el => el.innerHTML = ['atlas','practice','glossary','sources'].map((v,i) => `<a href="#${v}" data-v="${v}">${[t('nav')[1],t('nav')[2],t('nav')[3],t('nav')[4]][i]}</a>`).join(''));
  window.BUILD && BUILD.setLang(lang);
  $('#lang').textContent = lang === 'ar' ? 'EN' : 'ع'; $('#lang').setAttribute('aria-label', t('lang'));
  const bt = $('#brandt'); if (bt) bt.innerHTML = lang === 'ar' ? '<b>المراجِع الثاني</b><small><span class="en">Reviewer 2</span> · The Tract</small>' : '<b>Reviewer 2</b><small>المراجِع الثاني · The Tract</small>';
  $('#qtext').placeholder = t('askP'); $('#qtext').value = qtext;
  $('#exs').innerHTML = t('exs').map(x => `<button type="button" data-ex="${esc(x)}">${esc(x)}</button>`).join('');
  if (location.hash === '#navigate'){ renderSlots(); renderNav(); renderMap(); }
  renderAtlas(); renderPracticeFilters(); renderPractice(); renderGlossary(); renderSources(); route();
}

const dlg = $('#dlg');
function openDlg(html){ $('#dlg-b').innerHTML = html; if (!dlg.open) dlg.showModal(); $('#dlg-b').scrollTop = 0; }
function openDesign(id){ openDlg(`<button class="x" data-a="close" aria-label="close">×</button>` + designHTML(id, false).replace('</div>\n    <p class="lead1">', `</div><div style="--c:${lineOf(D[id].line).c}">${Studio.blueprint(id, D[id].line, S, lang)}</div>\n    <p class="lead1">`)); }
function openTerm(k){ openDlg(`<button class="x" data-a="close" aria-label="close">×</button><dl class="glo" style="grid-template-columns:1fr">${gloItem(k)}</dl>`); }
let tt; function toast(m){ const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2200); }

document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return;
  if (b.dataset.home && window.BUILD) BUILD.home();
  if (b.id === 'lang'){ lang = lang === 'ar' ? 'en' : 'ar'; store.set('lang', lang); applyLang(); return; }
  if (b.dataset.i != null && b.closest('#nav-card')) return choose(+b.dataset.i);
  if (b.dataset.rw != null) return rewind(+b.dataset.rw);
  if (b.dataset.ex){ $('#qtext').value = b.dataset.ex; S = {}; autoKeys.clear(); if (autoRoot || path.length){ path = []; at = 'root'; result = null; } autoRoot = false; onQuestion(b.dataset.ex); return; }
  if (b.dataset.pi != null) return answer(+b.dataset.pi);
  if (b.dataset.d) return openDesign(b.dataset.d);
  if (b.dataset.g) return openTerm(b.dataset.g);
  if (b.dataset.l){ aLine = b.dataset.l; renderAtlas(); return; }
  if (b.dataset.p){ pType = b.dataset.p; renderPracticeFilters(); startPractice(); return; }
  if (b.tagName === 'A' && b.closest('#dlg') ) dlg.close();
  const a = b.dataset.a;
  if (a === 'back') back();
  else if (a === 'restart') restart();
  else if (a === 'copy') copyJust();
  else if (a === 'close') dlg.close();
  else if (a === 'pnext'){ pIdx++; pAns = null; pPerm = []; renderPractice(); $('#prac').scrollIntoView({block:'nearest'}); }
  else if (a === 'again') startPractice();
});
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
document.addEventListener('input', e => {
  if (e.target.id === 'atlas-q'){ aQ = e.target.value; drawAtlasGrid(); }
  if (e.target.id === 'glo-q'){ gQ = e.target.value; renderGlossary(); }
  if (e.target.id === 'qtext') onQuestion(e.target.value);
  if (e.target.dataset.slot){ const k = e.target.dataset.slot; S[k] = e.target.value; autoKeys.delete(k); e.target.closest('.slot').classList.remove('auto'); saveStudio(); clearTimeout(qTimer); qTimer = setTimeout(() => { renderCanvas(); renderClaim(); }, 200); }
});
window.addEventListener('hashchange', route);
document.addEventListener('toggle', e => { if (e.target.classList?.contains('mapd')) mapOpen = e.target.open; }, true);
const sp = $('#splash'); if (sp) {
let seen = false; try { seen = sessionStorage.getItem('r2.splash') === '1'; sessionStorage.setItem('r2.splash','1'); } catch {}
const hideSplash = () => { sp.classList.add('gone'); setTimeout(() => sp.remove(), 600); };
if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) sp.remove(); else { setTimeout(hideSplash, 2300); sp.addEventListener('click', hideSplash); } }
const saved = store.get('path', []);
if (Array.isArray(saved) && saved.length){ replay(saved); }
applyLang();
if (path.length && location.hash === '#navigate') toast(t('resumed'));
}
