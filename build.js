/* Reviewer 2 · the guided path: idea → what I understood → four lenses → your design → your plan, plus a front door to the draft check.
   Every screen has its own address (#build/…), so the phone's back button, reload and shared links all work. */
window.BUILD = (() => {
const {D} = window.MJ, F = window.FLOW;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st = {get(k,d){try{const v=localStorage.getItem('r2.'+k);return v==null?d:JSON.parse(v)}catch{return d}}, set(k,v){try{localStorage.setItem('r2.'+k,JSON.stringify(v))}catch{}}};
const APP = 'https://mahham20022-art.github.io/reviewer2/';

let lang = 'ar';
const L = o => o ? (o[lang] ?? o.en) : '';
const T = {
 ar:{steps:['الفكرة','العدسات','تصميمك','خطتك'],
   h1:'عندك فكرة بحث؟', sub:'اكتبها كما تقولها لزميل. نحوّلها في أربع خطوات إلى تصميم دراسة لا يجد فيه المراجِع الثاني ثغرة.',
   ideaP:'مثلاً: لاحظت أن مرضى السكتة الذين يصلون بالإسعاف يتلقّون علاج الإذابة أسرع ممن يأتون بسيارة خاصة.',
   ex:['مرضى السكتة الذين يصلون بالإسعاف يتلقّون علاج الإذابة أسرع ممن يأتون بسيارة خاصة','هل يقصّر التحريك المبكر مدة البقاء في العناية المركزة مقارنة بالرعاية المعتادة؟','كيف تعيش الأمهات الشابات مع الصرع؟'],
   exL:'أو جرّب مثالاً:', start:'ابدأ', noIdea:'ليس عندي فكرة مكتوبة بعد', resumeL:'بحثك المحفوظ', resume:'أكمل',
   door:'عندك مسودة جاهزة؟', doorS:'الصق الملخص أو المنهجية، ودع المراجِع الثاني يقرؤها قبل المحكّم.', doorGo:'افحص مسودتي',
   learn:'أو تعلّم تصاميم البحث بهدوء', lenses4:'أربع عدسات تحدد كل تصميم',
   conf:'هكذا فهمت فكرتك', confS:'صحّح ما يلزم. كل خانة اختيارية، لكنها تجعل خطتك بكلماتك أنت.', ok:'صحيح، تابع', back:'رجوع',
   P:'من تدرس؟', E:'ما الذي يختلف بينهم؟', C:'مقارنة بمن؟', O:'ما النتيجة التي تهمك؟', opt:'اختياري',
   Ph:'المجتمع', Eh:'التعرّض أو التدخل', Ch:'المقارنة', Oh:'النتيجة',
   lens:'العدسة', what:'لماذا هذا السؤال؟', eg:'مثال', sug:'الأقرب لفكرتك', skipped:'لا يلزم لسؤالك',
   yours:'تصميمك', four:'أربعة أوصاف', ceil:'أقوى ما يسمح به', can:'تستطيع أن تكتب', cannot:'لا تستطيع أن تكتب', qs:'سؤالك في جملة',
   instead:'أو بدلاً منه، إذا', more:'ما هو، وحدوده، ومراجعه', words:'عدّل كلماتك', buildPlan:'ابنِ خطتك', change:'غيّر إجاباتك', share:'شارك', shared:'نُسخ الرابط',
   rungs:['يصف','يربط','سبب بافتراضات','سبب'], kOnly:{acc:'يقيس الدقة، لا فائدة المريض', pred:'يتنبأ، ولا يثبت سبباً', mean:'يفهم المعنى، ولا يعدّ', syn:'قوته من قوة الدراسات المضمّنة', mix:'يجمع الأرقام والمعنى'},
   plan:'خطتك', measure:'ما ستقيسه وتكتبه', enemies:'أربعة أعداء لكل إجابة، ودفاعك', guide:'اكتب وفق', copy:'انسخ الخطة', copied:'نُسخت',
   toR2:'كتبت شيئاً؟ دع المراجِع الثاني يقرؤه', toR2go:'افحص المسودة',
   r2:'المراجِع الثاني', r2s:'الصق الملخص أو المنهجية، وسيقرؤه كمحكّم صارم: الصياغة، وحدود التصميم، والبنود الأساسية.', r2p:'الصق النص هنا…', r2go:'راجِع', samples:'جرّب نصاً:',
   asD:'يُقرأ على أنه', auto:'يُكتشف من النص', clearD:'اكتشف من النص',
   vMaj:'مراجعة كبرى', vMin:'مراجعة صغرى', vOk:'جاهز تقريباً', maj:'كبرى', minr:'صغرى', fix:'اقتراح', apply:'انسخ النص بعد التصحيحات الآمنة', checklist:'البنود الأساسية في', none:'لا ملاحظات على الصياغة.',
   note:'فحص للصياغة والبنود الأساسية، لا للعلم نفسه. راجع القائمة الكاملة للإرشاد دائماً.', home:'الرئيسية'},
 en:{steps:['Idea','Lenses','Design','Plan'],
   h1:'Have a research idea?', sub:'Write it the way you would tell a colleague. In four steps it becomes a study design Reviewer 2 can’t fault.',
   ideaP:'e.g. I noticed that stroke patients who arrive by ambulance receive thrombolysis faster than those who come by private car.',
   ex:['Stroke patients who arrive by ambulance receive thrombolysis faster than those who come by private car','Does early mobilisation shorten ICU stay compared with usual care?','How do ICU nurses perceive family presence during resuscitation?'],
   exL:'or try an example:', start:'Start', noIdea:'I have no written idea yet', resumeL:'Your saved study', resume:'Continue',
   door:'Already have a draft?', doorS:'Paste your abstract or methods and let Reviewer 2 read it before the journal does.', doorGo:'Check my draft',
   learn:'or learn study designs at your own pace', lenses4:'Four lenses define every design',
   conf:'Here is how I read your idea', confS:'Correct anything that is off. Every box is optional, but it puts your plan in your own words.', ok:'Looks right, continue', back:'Back',
   P:'Who are you studying?', E:'What differs between them?', C:'Compared with whom?', O:'Which outcome matters?', opt:'optional',
   Ph:'Population', Eh:'Exposure or intervention', Ch:'Comparison', Oh:'Outcome',
   lens:'Lens', what:'Why this question?', eg:'e.g.', sug:'closest to your idea', skipped:'not needed for your question',
   yours:'Your design', four:'Four labels', ceil:'Strongest claim it allows', can:'You can write', cannot:'You cannot write', qs:'Your question in one sentence',
   instead:'Or instead, if', more:'What it is, its limits, its references', words:'Edit your words', buildPlan:'Build your plan', change:'Change your answers', share:'Share', shared:'Link copied',
   rungs:['Describe','Associate','Cause, with assumptions','Cause'], kOnly:{acc:'Measures accuracy, not patient benefit', pred:'Predicts; does not show cause', mean:'Understands meaning; does not count', syn:'As strong as the studies it includes', mix:'Combines numbers and meaning'},
   plan:'Your plan', measure:'What you will measure and report', enemies:'Four threats to every answer, and your defence', guide:'Report with', copy:'Copy the plan', copied:'Copied',
   toR2:'Written something? Let Reviewer 2 read it', toR2go:'Check the draft',
   r2:'Reviewer 2', r2s:'Paste your abstract or methods. It reads like a strict reviewer: wording, the limits of your design, and the key reporting items.', r2p:'Paste your text here…', r2go:'Review', samples:'Try a text:',
   asD:'Read as', auto:'detected from the text', clearD:'detect from the text',
   vMaj:'Major revision', vMin:'Minor revision', vOk:'Nearly ready', maj:'major', minr:'minor', fix:'Suggestion', apply:'Copy the text with the safe corrections', checklist:'Key items in', none:'No comments on the wording.',
   note:'A screen of wording and key items, not of the science itself. Always check the guideline’s full checklist.', home:'Home'},
};
const t = k => T[lang][k];
const fwd = () => lang === 'ar' ? '←' : '→';

/* ---------- state ---------- */
const blank = () => ({screen:'home', idea:'', slots:{}, trail:[], at:'P0', result:null, sug:null, useDesign:true});
let s = Object.assign(blank(), st.get('state', {}) || {});
if (s.path && !s.trail) s.trail = s.path.map(p => ({n:p.n, i:p.i}));
delete s.path;
const save = () => st.set('state', s);
const PURPOSE_FROM_LINE = {aet:'explain', ther:'evaluate', dx:'test', px:'predict', desc:'describe', qual:'explore', syn:'review', mix:'explore'};
const ORDER = ['purpose','data','intervention','time'];

/* the answered steps that lead to the step you are on (or to the result) */
const pathTo = at => { const k = s.trail.findIndex(p => p.n === at); return k < 0 ? s.trail.slice() : s.trail.slice(0, k); };
const path = () => s.screen === 'lens' ? pathTo(s.at) : s.trail;

/* ---------- navigation: the address is the source of truth for the screen ---------- */
function go(sub, replace){
  const h = '#build' + (sub ? '/' + sub : '');
  if (location.hash === h) return route(sub || '');
  if (replace) history.replaceState(null, '', h), route(sub || ''); else location.hash = h;
}
function route(sub){
  const [scr, arg] = (sub || '').split('/');
  if (scr === 'idea') s.screen = 'confirm';
  else if (scr === 'lens' && F.S[arg]){ s.screen = 'lens'; s.at = arg; s.result = null; }
  else if (scr === 'design' && D[arg]){ s.screen = 'design'; s.result = arg; }
  else if (scr === 'plan' && s.result) s.screen = 'plan';
  else if (scr === 'review') s.screen = 'review';
  else s.screen = 'home';
  save(); render();
}

/* ---------- pieces ---------- */
function steps(i){
  return `<ol class="prog" aria-label="${lang==='ar'?'الخطوات':'Steps'}">${t('steps').map((n,k) => `<li class="${k<i?'done':k===i?'on':''}"${k===i?' aria-current="step"':''}><b>${k+1}</b><span>${n}</span></li>`).join('')}</ol>`;
}
function lensBar(){
  const cur = F.S[s.at].lens, ci = ORDER.indexOf(cur), seen = new Set(pathTo(s.at).map(p => F.S[p.n].lens));
  return `<ol class="lbar">${ORDER.map((k,i) => { const l = F.LENS[k];
    const cls = k === cur ? 'on' : seen.has(k) ? 'done' : i < ci ? 'skip' : '';
    return `<li class="${cls}" style="--k:${l.c}"${k===cur?' aria-current="step"':''}><i>${cls==='done'||cls==='skip'?'✓':l.i}</i><span>${L(l.n)}</span>${cls==='skip'?`<small>${t('skipped')}</small>`:''}</li>`; }).join('')}</ol>`;
}
const fourDots = () => `<div class="lens4">${ORDER.map(k => { const l = F.LENS[k]; return `<span style="--k:${l.c}"><i>${l.i}</i>${L(l.n)}</span>`; }).join('')}</div>`;

/* ---------- screens ---------- */
function home(){
  const has = s.result || s.trail.length;
  return `<section class="home">
    <div class="hero">
      <div class="tile" aria-hidden="true"><svg viewBox="0 0 220 220"><g class="pr">
        <circle class="pc a" cx="82" cy="82" r="62" fill="#C2465A"/><circle class="pc b" cx="138" cy="82" r="62" fill="#D29A2E"/>
        <circle class="pc c" cx="82" cy="138" r="62" fill="#2E9A90"/><circle class="pc d" cx="138" cy="138" r="62" fill="#5F64C2"/></g>
        <circle cx="110" cy="110" r="27" fill="#0E1424" stroke="#fff" stroke-width="3"/><text x="110" y="118" text-anchor="middle" class="pt">R2</text></svg></div>
      <p class="wm" dir="ltr">Reviewer<b>2</b></p>
      <p class="wm-ar">المراجِع الثاني <span>·</span> <small>${lang==='ar'?'بوصلة تصميم البحث':'Research design compass'}</small></p>
      <svg class="trace" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20 H600" class="tl"/>
        <g class="tci"><path d="M110 20 H190" style="stroke:var(--k-i)"/><rect x="144" y="15" width="10" height="10" style="fill:var(--k-i)"/>
        <path d="M230 20 H310" style="stroke:var(--k-p)"/><rect x="265" y="15" width="10" height="10" style="fill:var(--k-p)"/>
        <path d="M350 20 H440" style="stroke:var(--k-d)"/><rect x="390" y="15" width="10" height="10" style="fill:var(--k-d)"/>
        <path d="M470 20 H530" style="stroke:var(--k-t)"/><rect x="495" y="15" width="10" height="10" style="fill:var(--k-t)"/></g>
        <path d="M552 20 l14 -9 l14 9 l-14 9 z" class="td"/></svg>
    </div>
    <h1 tabindex="-1">${t('h1')}</h1><p class="sub">${t('sub')}</p>
    ${has ? `<button class="resume" data-b="resume"><span><small>${t('resumeL')}</small><b>${s.result ? esc(L(D[s.result].n)) : esc(s.idea || L(F.S[s.at]?.q))}</b></span><em>${t('resume')} ${fwd()}</em></button>` : ''}
    <div class="ideabox">
      <textarea id="idea" dir="auto" rows="3" aria-label="${esc(t('h1'))}" placeholder="${esc(t('ideaP'))}">${esc(s.idea)}</textarea>
      <div class="exs"><small>${t('exL')}</small>${t('ex').map((x,i) => `<button type="button" class="chip" data-ex="${i}">${esc(x)}</button>`).join('')}</div>
      <div class="row"><button class="go" data-b="start">${t('start')} ${fwd()}</button><button class="link" data-b="noidea">${t('noIdea')}</button></div>
    </div>
    ${fourDots()}
    <button class="door" data-b="door"><span class="seal">R2</span><span><b>${t('door')}</b><small>${t('doorS')}</small></span><em>${t('doorGo')} ${fwd()}</em></button>
    <a class="soft" href="#atlas">${t('learn')}</a>
  </section>`;
}
function slotInputs(cls=''){
  return `<div class="pico ${cls}">${['P','E','C','O'].map(k => `<label><span><b>${k}</b>${t(k)}<small>${t(k+'h')}</small></span><input data-sl="${k}" dir="auto" value="${esc(s.slots[k]||'')}" placeholder="${t('opt')}"></label>`).join('')}</div>`;
}
function confirm(){
  return `${steps(0)}<section class="card step">
    <h2 class="q" tabindex="-1">${t('conf')}</h2>
    ${s.idea ? `<blockquote dir="auto">${esc(s.idea)}</blockquote>` : ''}
    <p class="h">${t('confS')}</p>
    ${slotInputs()}
    <div class="row end"><button class="ghost" data-b="home">${t('back')}</button><button class="go" data-b="confirmed">${t('ok')} ${fwd()}</button></div>
  </section>`;
}
function lensScreen(){
  const n = F.S[s.at], l = F.LENS[n.lens];
  const idx = n.o.map((o,i) => i);
  if (s.at === 'P0' && s.sug){ const j = n.o.findIndex(o => o.k === s.sug); if (j > 0){ idx.splice(j,1); idx.unshift(j); } }
  return `${steps(1)}<section class="card step" style="--k:${l.c}">
    ${lensBar()}
    <h2 class="q" tabindex="-1">${esc(L(n.q))}</h2>${n.h ? `<p class="h">${esc(L(n.h))}</p>` : ''}
    <div class="opts">${idx.map(i => { const o = n.o[i], sg = s.at === 'P0' && s.sug === o.k;
      return `<button class="opt${sg?' sug':''}" data-o="${i}">${sg ? `<em>${t('sug')}</em>` : ''}<b>${esc(L(o.t))}</b>${o.x ? `<small>${t('eg')}: ${esc(L(o.x))}</small>` : ''}</button>`; }).join('')}</div>
    <details class="learn"><summary>${t('what')}</summary><p>${esc(L(F.LEARN[n.lens]))}</p></details>
    <div class="row"><button class="ghost" data-b="lensBack">${t('back')}</button></div>
  </section>`;
}
function ladder(d){
  if (d.lvl) return `<div class="ladder" role="img" aria-label="${esc(t('ceil'))}: ${esc(t('rungs')[d.lvl-1])}"><small>${t('ceil')}</small><ol>${t('rungs').map((r,i) => `<li class="${i<d.lvl?'on':''}${i===d.lvl-1?' top':''}">${r}</li>`).join('')}</ol></div>`;
  return `<div class="ladder k"><small>${t('ceil')}</small><p>${t('kOnly')[d.k]}</p></div>`;
}
function fourLabels(id){
  const f = F.FOUR[id], p0 = path()[0], pk = p0 && p0.n === 'P0' ? F.S.P0.o[p0.i].k : null;
  const tags = [
    ['purpose', pk ? F.LABEL[pk] : null],
    ['data', F.LABEL[f[0]]],
    ['intervention', F.LABEL[f[1]]],
    ['time', f[3] ? {en:`${F.LABEL[f[2]].en}, ${F.LABEL[f[3]].en.toLowerCase()}`, ar:`${F.LABEL[f[2]].ar}، ${F.LABEL[f[3]].ar}`} : F.LABEL[f[2]]],
  ].filter(x => x[1]);
  return `<div class="four"><small>${t('four')}</small><div>${tags.map(([k,v]) => `<span style="--k:${F.LENS[k].c}"><i>${F.LENS[k].i}</i>${esc(L(v))}</span>`).join('')}</div></div>`;
}
function claimsHTML(id){
  const sn = Studio.sentences(D[id], s.slots, lang);
  return `<div class="claims"><div class="y"><i>✓</i><span><b>${t('can')}</b>${esc(sn.yes)}</span></div><div class="n"><i>✕</i><span><b>${t('cannot')}</b><s>${esc(sn.no)}</s></span></div></div>`;
}
function questionSentence(){
  const d = D[s.result], x = s.slots, ar = lang === 'ar';
  const q = v => ar ? `«${v}»` : `“${v}”`;
  const tag = (k, base) => x[k] ? `${base} ${q(x[k])}` : `[${base}]`;
  const P = x.P ? (ar ? q(x.P) : x.P) : `[${t('Ph')}]`;
  const C = x.C ? q(x.C) : `[${ar ? 'المقارنة' : 'the comparison'}]`;
  const E = ar ? tag('E', d.line === 'ther' ? 'التدخل' : d.line === 'dx' ? 'الاختبار' : 'التعرّض') : tag('E', d.line === 'ther' ? 'the intervention' : d.line === 'dx' ? 'the test' : 'the exposure');
  const O = ar ? tag('O', d.line === 'dx' ? 'الحالة' : 'النتيجة') : tag('O', d.line === 'dx' ? 'the condition' : 'the outcome');
  switch (d.line){
    case 'dx':   return ar ? `لدى ${P}، ما دقة ${E} في كشف ${O}، مقابل ${C}؟` : `In ${P}, how accurate is ${E} for detecting ${O}, against ${C}?`;
    case 'px':   return ar ? `لدى ${P}، هل يتنبأ ${E} بـ${O}؟` : `In ${P}, does ${E} predict ${O}?`;
    case 'qual': return ar ? `كيف يعيش ${P} تجربة ${x.E ? q(x.E) : '[التجربة]'}؟` : `How do ${P} experience ${x.E ? q(x.E) : '[the experience]'}?`;
    case 'desc': return ar ? `ما مدى شيوع ${O} لدى ${P}؟` : `How common is ${O} in ${P}?`;
    case 'syn':  return ar ? `ماذا تقول الدراسات عن ${E} مقابل ${C} في ${O}؟` : `What do studies show about ${E} versus ${C} on ${O}?`;
    case 'ther': return ar ? `لدى ${P}، هل يغيّر ${E} ${O} مقارنة مع ${C}؟` : `In ${P}, does ${E} change ${O} compared with ${C}?`;
    default:     return ar ? `لدى ${P}، هل يرتبط ${E} بـ${O} مقارنة مع ${C}؟` : `In ${P}, is ${E} associated with ${O} compared with ${C}?`;
  }
}
function design(){
  const id = s.result, d = D[id], line = window.MJ.LINES.find(x => x.id === d.line);
  const last = s.trail.at(-1), node = last && F.S[last.n], sib = node && node.o.some(o => o.d === id) ? node.o.filter(o => o.d && o.d !== id) : [];
  return `${steps(2)}<section class="card step result">
    <div class="sharecard" id="card">
      <small class="kick"><i style="background:${line.c}"></i>${t('yours')}</small>
      <h2 class="dn" tabindex="-1">${esc(L(d.n))}</h2><p class="alt" dir="${lang==='ar'?'ltr':'rtl'}">${esc(lang==='ar'?d.n.en:d.n.ar)}</p>
      ${ladder(d)}
      <div id="claims">${claimsHTML(id)}</div>
      <p class="qsent" id="qsent" dir="auto"><small>${t('qs')}</small>${esc(questionSentence())}</p>
      <p class="brandline">${lang==='ar'?'المراجِع الثاني':'Reviewer 2'}</p>
    </div>
    <div class="row end"><button class="ghost" data-b="share">${t('share')}</button><button class="go" data-b="plan">${t('buildPlan')} ${fwd()}</button></div>
    <div class="bpw" id="bp" style="--c:${line.c}">${Studio.blueprint(id, d.line, s.slots, lang)}</div>
    ${fourLabels(id)}
    <details class="learn"><summary>${t('words')}</summary>${slotInputs('mini')}</details>
    ${sib.length ? `<div class="alts"><small>${t('instead')}</small>${sib.map(o => `<button class="alt2" data-alt="${o.d}"><b>${esc(L(D[o.d].n))}</b><span>${esc(L(o.t))}</span></button>`).join('')}</div>` : ''}
    <details class="learn"><summary>${t('more')}</summary>
      <p><b>${esc(L(d.one))}</b></p><p>${esc(L(d.use))}</p><p>✓ ${esc(L(d.can))}</p><p>✕ ${esc(L(d.cannot))}</p>
      <p class="refs" dir="ltr">${d.s.map(k => esc(window.MJ.S[k])).join('<br>')}</p></details>
    ${s.trail.length ? `<div class="row"><button class="ghost" data-b="lensBack">${t('change')}</button></div>` : ''}
  </section>`;
}
function plan(){
  const id = s.result, d = D[id];
  return `${steps(3)}<section class="card step">
    <small class="kick">${t('plan')} · ${esc(L(d.n))}</small>
    <h2 class="q" tabindex="-1">${t('qs')}</h2>
    <p class="qsent" id="qsent" dir="auto">${esc(questionSentence())}</p>
    ${slotInputs()}
    <div class="blk"><small>${t('measure')}</small><p>${esc(L(F.MEAS[id]))}</p></div>
    <div class="blk"><small>${t('enemies')}</small><div class="en4">${F.defences(id).map(e => `<div><b>${esc(L(F.ENEMY[e.k]))}</b><span>${esc(L(e.d))}</span></div>`).join('')}</div></div>
    <div class="blk"><small>${t('guide')}</small><p><b dir="ltr">${esc(d.g)}</b> · <a href="https://www.equator-network.org" target="_blank" rel="noopener">equator-network.org</a></p></div>
    <div class="row end"><button class="ghost" data-b="toDesign">${t('back')}</button><button class="go" data-b="copy">${t('copy')}</button></div>
  </section>
  <button class="door" data-b="door"><span class="seal">R2</span><span><b>${t('toR2')}</b></span><em>${t('toR2go')} ${fwd()}</em></button>`;
}
function review(){
  const ov = s.useDesign && s.result ? s.result : null;
  return `<section class="card step r2">
    <div class="r2h"><span class="seal">R2</span><div><h2 class="q" tabindex="-1" style="margin:0">${t('r2')}</h2><p class="h" style="margin:2px 0 0">${t('r2s')}</p></div></div>
    <textarea id="draft" dir="auto" rows="7" placeholder="${esc(t('r2p'))}">${esc(st.get('draft',''))}</textarea>
    <div class="exs"><small>${t('samples')}</small>${RV.SAMPLES[lang === 'ar' ? 'ar' : 'en'].map((x,i) => `<button type="button" class="chip" data-sample="${i}">${esc(x.t)}</button>`).join('')}</div>
    <p class="asd">${t('asD')}: ${ov ? `<b>${esc(L(D[ov].n))}</b> <button class="link" data-b="autoD">${t('clearD')}</button>` : `<span>${t('auto')}</span>`}</p>
    <div class="row end"><button class="ghost" data-b="r2back">${t('back')}</button><button class="go" data-b="review">${t('r2go')}</button></div>
    <div id="r2out" aria-live="polite"></div>
  </section>`;
}

/* ---------- Reviewer 2 output ---------- */
function runReview(){
  const ta = $('#draft'); if (!ta) return;
  const txt = ta.value; st.set('draft', txt);
  if (!txt.trim()){ $('#r2out').innerHTML = ''; return; }
  const r = RV.analyze(txt, s.useDesign && s.result ? s.result : undefined);
  const v = {major:t('vMaj'), minor:t('vMin'), accept:t('vOk')}[r.verdict];
  let html = '', last = 0;
  r.findings.filter(f => f.s >= 0).sort((a,b) => a.s-b.s).forEach(f => { html += esc(txt.slice(last, f.s)) + `<mark class="${f.sev}">${esc(txt.slice(f.s, f.e))}</mark>`; last = f.e; });
  html += esc(txt.slice(last));
  const q = x => lang === 'ar' ? `«${x}»` : `“${x}”`;
  $('#r2out').innerHTML = `
    <div class="verdict ${r.verdict}"><span class="stamp">${v}</span><span>${r.major} ${t('maj')} · ${r.minor} ${t('minr')}${r.design && D[r.design] ? ` · ${esc(L(D[r.design].n))}` : ''}</span></div>
    <p class="annot" dir="auto">${html}</p>
    ${r.findings.length ? `<ol class="fnd">${r.findings.map(f => `<li class="${f.sev}"><b>${esc(L(f.t))}</b>${f.hit ? ` <q dir="auto">${esc(f.hit)}</q>` : ''}<span>${esc(L(f.w))}</span>${f.fix != null ? `<em>${t('fix')}: ${f.fix ? `<span dir="auto">${esc(q(f.fix))}</span>` : '—'}</em>` : ''}</li>`).join('')}</ol>` : `<p>${t('none')}</p>`}
    ${r.findings.some(f => f.fix) ? `<button class="ghost" data-b="applyFix">${t('apply')}</button>` : ''}
    <div class="blk"><small>${t('checklist')} ${esc(r.guide.name)}</small><ul class="ck">${r.items.map(i => `<li class="${i.ok?'ok':'no'}">${i.ok?'✓':'○'} ${esc(L(i.n))}</li>`).join('')}</ul></div>
    <p class="note">${t('note')}</p>`;
  runReview.last = {txt, r};
}

/* ---------- render ---------- */
function render(){
  const el = $('#build'); if (!el) return;
  if (s.screen === 'lens' && !F.S[s.at]) s.screen = 'home';
  if ((s.screen === 'design' || s.screen === 'plan') && !D[s.result]) s.screen = 'home';
  el.innerHTML = ({home, confirm, lens:lensScreen, design, plan, review})[s.screen]();
  if (s.screen === 'review' && st.get('draft','').trim()) runReview();
  const h = el.querySelector('[tabindex="-1"]');
  if (h && document.activeElement !== $('#lang')) h.focus({preventScroll:true});
}
function choose(i){
  const o = F.S[s.at].o[i];
  s.trail = pathTo(s.at); s.trail.push({n:s.at, i});
  save();
  if (o.d) go('design/' + o.d); else go('lens/' + o.next);
}
function lensBack(){
  if (s.screen === 'design'){ const p = s.trail.at(-1); return p ? go('lens/' + p.n) : go(''); }
  const p = pathTo(s.at); if (p.length) return go('lens/' + p.at(-1).n);
  go(s.idea ? 'idea' : '');
}
async function copyText(txt, ok){
  try { await navigator.clipboard.writeText(txt); toast(ok); }
  catch { const ta = document.createElement('textarea'); ta.value = txt; ta.className = 'copybox'; $('#build').append(ta); ta.select(); }
}
function planText(){
  const d = D[s.result], ar = lang === 'ar', f = F.FOUR[s.result];
  const four = [F.LABEL[f[0]], F.LABEL[f[1]], F.LABEL[f[2]], f[3] && F.LABEL[f[3]]].filter(Boolean).map(L).join(ar ? '، ' : ', ');
  const sn = Studio.sentences(d, s.slots, lang);
  return [
    `${t('plan')}: ${L(d.n)} (${ar ? d.n.en : d.n.ar})`, '',
    s.idea ? `${ar?'الفكرة':'Idea'}: ${s.idea}` : '',
    `${t('qs')}: ${questionSentence()}`,
    ...['P','E','C','O'].filter(k => s.slots[k]).map(k => `${k} (${t(k+'h')}): ${s.slots[k]}`),
    `${t('four')}: ${four}`,
    `${t('ceil')}: ${d.lvl ? t('rungs')[d.lvl-1] : t('kOnly')[d.k]}`,
    `${t('measure')}: ${L(F.MEAS[s.result])}`,
    `✓ ${t('can')}: ${sn.yes}`,
    `✕ ${t('cannot')}: ${sn.no}`,
    `${t('enemies')}:`, ...F.defences(s.result).map(e => `  - ${L(F.ENEMY[e.k])}: ${L(e.d)}`),
    `${t('guide')}: ${d.g} (equator-network.org)`,
    `${ar?'المراجع':'References'}:`, ...d.s.map(k => '  - ' + window.MJ.S[k]),
    '', `${ar ? 'المراجِع الثاني' : 'Reviewer 2'} · ${APP}`,
  ].filter(x => x !== '').join('\n');
}
async function share(){
  const d = D[s.result], url = APP + '#build/design/' + s.result, sn = Studio.sentences(d, {}, lang);
  const text = `${L(d.n)}: ${t('can')}: ${sn.yes}`;
  if (navigator.share){ try { await navigator.share({title: L(d.n) + ' · Reviewer 2', text, url}); return; } catch(e){ if (e.name === 'AbortError') return; } }
  copyText(url, t('shared'));
}
let tt; function toast(m){ const e = $('#toast'); if (!e) return; e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2000); }
let bpT;
function redraw(){
  const q = $('#qsent'); if (q && s.result){ const sm = q.querySelector('small'); q.textContent = questionSentence(); if (sm) q.prepend(sm); }
  clearTimeout(bpT); bpT = setTimeout(() => { const bp = $('#bp'), c = $('#claims'); if (bp && s.result){ bp.innerHTML = Studio.blueprint(s.result, D[s.result].line, s.slots, lang); } if (c && s.result) c.innerHTML = claimsHTML(s.result); }, 150);
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-b],[data-o],[data-alt],[data-ex],[data-sample]'); if (!b || !b.closest('#build')) return;
  if (b.dataset.o != null) return choose(+b.dataset.o);
  if (b.dataset.ex != null){ const ta = $('#idea'); ta.value = t('ex')[+b.dataset.ex]; s.idea = ta.value; save(); ta.focus(); return; }
  if (b.dataset.sample != null){ const ta = $('#draft'); ta.value = RV.SAMPLES[lang === 'ar' ? 'ar' : 'en'][+b.dataset.sample].x; st.set('draft', ta.value); s.useDesign = false; save(); render(); $('#r2out')?.scrollIntoView({block:'start', behavior:'smooth'}); return; }
  if (b.dataset.alt){ const last = s.trail.at(-1), i = F.S[last.n].o.findIndex(o => o.d === b.dataset.alt); if (i >= 0) last.i = i; save(); return go('design/' + b.dataset.alt, true); }
  const a = b.dataset.b;
  if (a === 'start'){
    const idea = ($('#idea')?.value || '').trim();
    const keep = idea && idea === s.idea && Object.keys(s.slots).length;
    s = Object.assign(blank(), {idea, slots: keep ? s.slots : (idea ? {...Studio.extract(idea)} : {})});
    const line = idea ? Studio.detect(idea) : null; s.sug = line ? PURPOSE_FROM_LINE[line] : null;
    save(); return go(idea ? 'idea' : 'lens/P0');
  }
  if (a === 'noidea'){ s = blank(); save(); return go('lens/P0'); }
  if (a === 'resume') return go(s.result ? 'design/' + s.result : s.trail.length ? 'lens/' + s.at : 'idea');
  if (a === 'door'){ s.useDesign = true; save(); return go('review'); }
  if (a === 'home') return go('');
  if (a === 'confirmed') return go('lens/P0');
  if (a === 'lensBack') return lensBack();
  if (a === 'plan') return go('plan');
  if (a === 'toDesign') return go('design/' + s.result);
  if (a === 'share') return share();
  if (a === 'copy') return copyText(planText(), t('copied'));
  if (a === 'review') return runReview();
  if (a === 'autoD'){ s.useDesign = false; save(); render(); return; }
  if (a === 'r2back'){ return history.length > 1 ? history.back() : go(''); }
  if (a === 'applyFix'){ const r = runReview.last; if (r) copyText(RV.rewrite(r.txt, r.r.findings), t('copied')); return; }
});
document.addEventListener('input', e => {
  if (!e.target.closest('#build')) return;
  if (e.target.id === 'idea'){ s.idea = e.target.value; save(); }
  if (e.target.id === 'draft') st.set('draft', e.target.value);
  if (e.target.dataset.sl){ const v = e.target.value.trim(); if (v) s.slots[e.target.dataset.sl] = v; else delete s.slots[e.target.dataset.sl]; save(); redraw(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)){ if (e.target.id === 'idea') $('[data-b="start"]')?.click(); if (e.target.id === 'draft') runReview(); }
});

return { render, route, setLang(l){ lang = l; render(); }, home(){ go(''); } };
})();
