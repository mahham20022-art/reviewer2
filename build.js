/* Reviewer 2 · the guided path: idea → four lenses → your design → your plan (→ optional check). */
window.BUILD = (() => {
const {D, G} = window.MJ, F = window.FLOW;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st = {get(k,d){try{const v=localStorage.getItem('r2.'+k);return v==null?d:JSON.parse(v)}catch{return d}}, set(k,v){try{localStorage.setItem('r2.'+k,JSON.stringify(v))}catch{}}};

let lang = 'ar';
const L = o => o ? (o[lang] ?? o.en) : '';
const T = {
 ar:{steps:['الفكرة','العدسات','تصميمك','خطتك'], h1:'عندك فكرة؟ نحوّلها إلى بحث.', sub:'من فكرتك الأولى إلى تصميم لا يجد فيه المراجِع الثاني ثغرة. أربع خطوات، ولا تحتاج أن تعرف أسماء التصاميم.', start:'ابدأ', learn:'أو تعلّم المنهجيات بهدوء', resume:'أكمل من حيث توقفت',
   ideaQ:'ما الذي لاحظته؟', ideaH:'اكتبها كما تقولها لزميل. يمكنك تخطّي هذه الخطوة.', ideaP:'لاحظت أن من يأتون إلى المستشفى بالتاكسي يصلون بحال أفضل ممن يأتون على الحصان.', next:'التالي', skip:'تخطَّ', back:'رجوع', restart:'من البداية',
   lens:'العدسة', what:'ما هذه العدسة؟', eg:'مثال', sug:'مقترح من فكرتك',
   yours:'تصميمك', four:'دراسة واحدة، أربعة أوصاف', can:'يمكنك أن تكتب', cannot:'لا يمكنك أن تكتب', instead:'أو اختر بدلاً منه إذا', more:'ما هو، وحدوده، ومراجعه', buildPlan:'ابنِ خطتك', change:'غيّر إجاباتك',
   plan:'خطتك', pico:'سؤالك البحثي', P:'من؟ (المجتمع)', E:'ماذا؟ (التعرّض أو التدخل)', C:'مقارنة بماذا؟', O:'ما النتيجة؟', qs:'سؤالك في جملة', measure:'ما ستقيسه وتكتبه', enemies:'أربعة أعداء لكل إجابة، ودفاعك', guide:'اكتب وفق', copy:'انسخ الخطة', copied:'نُسخت الخطة',
   r2:'المراجِع الثاني', r2s:'الصق مسودة الملخص أو المنهجية، وسيقرؤها كمراجع صارم.', r2p:'الصق النص هنا…', r2go:'راجِع', vMaj:'مراجعة كبرى', vMin:'مراجعة صغرى', vOk:'جاهز تقريباً', found:'ملاحظات', fix:'اقتراح', apply:'انسخ النص بعد التصحيحات الآمنة', checklist:'البنود الأساسية في', present:'موجود', missing:'غير موجود', note:'فحص للصياغة والبنود الأساسية، لا للعلم نفسه. راجع القائمة الكاملة دائماً.',
   design:'التصميم المكتشف', none:'لا ملاحظات. ممتاز.', learnMore:'تعلّم أكثر', yourWords:'اكتب كلماتك، وسيُرسم تصميمك بها:'},
 en:{steps:['Idea','Lenses','Design','Plan'], h1:'Have an idea? Let’s turn it into research.', sub:'From your first idea to a design Reviewer 2 can’t fault. Four steps, no need to know the names of study designs.', start:'Start', learn:'or learn research methods at your own pace', resume:'Continue where you left off',
   ideaQ:'What did you notice?', ideaH:'Write it as you would tell a colleague. You can skip this step.', ideaP:'I noticed that people who come to hospital by taxi arrive in better shape than those who come on horseback.', next:'Next', skip:'Skip', back:'Back', restart:'Start over',
   lens:'Lens', what:'What is this lens?', eg:'e.g.', sug:'suggested from your idea',
   yours:'Your design', four:'One study, four labels', can:'You can write', cannot:'You cannot write', instead:'Or choose instead if', more:'What it is, its limits, its references', buildPlan:'Build your plan', change:'Change your answers',
   plan:'Your plan', pico:'Your research question', P:'Who? (population)', E:'What? (exposure or intervention)', C:'Compared with what?', O:'Which outcome?', qs:'Your question in one sentence', measure:'What you will measure and report', enemies:'Four threats to every answer, and your defence', guide:'Report with', copy:'Copy the plan', copied:'Plan copied',
   r2:'Reviewer 2', r2s:'Paste your draft abstract or methods, and it will read it like a strict reviewer.', r2p:'Paste your text here…', r2go:'Review', vMaj:'Major revision', vMin:'Minor revision', vOk:'Nearly ready', found:'Comments', fix:'Suggestion', apply:'Copy the text with the safe corrections', checklist:'Key items in', present:'present', missing:'missing', note:'A screen of wording and key items, not of the science itself. Always check the full checklist.',
   design:'Design detected', none:'No comments. Excellent.', learnMore:'Learn more', yourWords:'Type your own words, and your design is drawn with them:'},
};
const t = k => T[lang][k];

/* ---------- state ---------- */
let S0 = st.get('state', null);
let s = S0 || {screen:'home', idea:'', slots:{}, path:[], at:'P0', result:null, sug:null};
const save = () => st.set('state', s);
const PURPOSE_FROM_LINE = {aet:'explain', ther:'evaluate', dx:'test', px:'predict', desc:'describe', qual:'explore', syn:'review', mix:'explore'};

/* ---------- pieces ---------- */
const venn = (size=220) => `<svg viewBox="0 0 220 220" width="${size}" height="${size}" class="venn" aria-hidden="true">
  <circle cx="82" cy="82" r="62" style="fill:var(--k-p)"/><circle cx="138" cy="82" r="62" style="fill:var(--k-d)"/>
  <circle cx="82" cy="138" r="62" style="fill:var(--k-i)"/><circle cx="138" cy="138" r="62" style="fill:var(--k-t)"/>
  <circle cx="110" cy="110" r="27" class="vc"/>
  <text x="110" y="${lang==='ar'?115:114}" text-anchor="middle" class="vt">${lang==='ar'?'تصميمك':'design'}</text></svg>`;

function progress(){
  const idx = {home:-1, idea:0, lens:1, design:2, plan:3}[s.screen];
  return `<ol class="prog">${t('steps').map((n,i) => `<li class="${i<idx?'done':i===idx?'on':''}"><b>${i+1}</b><span>${n}</span></li>`).join('')}</ol>`;
}
function lensDots(){
  const order = ['purpose','data','intervention','time'], cur = F.S[s.at]?.lens;
  const seen = new Set(s.path.map(p => F.S[p.n].lens));
  return `<div class="ldots">${order.map(k => { const l = F.LENS[k]; return `<span class="${k===cur?'on':seen.has(k)?'seen':''}" style="--k:${l.c}"><i>${l.i}</i>${L(l.n)}</span>`; }).join('')}</div>`;
}

/* ---------- screens ---------- */
function home(){
  const resumable = s.path.length || s.result;
  return `<section class="home">
    <div class="hv">${venn(240)}</div>
    <h1>${t('h1')}</h1><p class="sub">${t('sub')}</p>
    <div class="row"><button class="go" data-b="start">${t('start')}</button>${resumable ? `<button class="ghost" data-b="resume">${t('resume')}</button>` : ''}</div>
    <a class="soft" href="#atlas">${t('learn')}</a>
  </section>`;
}
function idea(){
  return `${progress()}<section class="card step">
    <h2 class="q">${t('ideaQ')}</h2><p class="h">${t('ideaH')}</p>
    <textarea id="idea" dir="auto" rows="3" placeholder="${esc(t('ideaP'))}">${esc(s.idea)}</textarea>
    <div class="row end"><button class="ghost" data-b="home">${t('back')}</button><button class="go" data-b="ideaNext">${s.idea.trim() ? t('next') : t('skip')}</button></div>
  </section>`;
}
function lensScreen(){
  const n = F.S[s.at], l = F.LENS[n.lens];
  return `${progress()}<section class="card step" style="--k:${l.c}">
    ${lensDots()}
    <div class="lhead"><span class="lb"><i>${l.i}</i>${t('lens')} · ${L(l.n)}</span></div>
    <h2 class="q">${esc(L(n.q))}</h2>${n.h ? `<p class="h">${esc(L(n.h))}</p>` : ''}
    <div class="opts">${n.o.map((o,i) => `<button class="opt" data-o="${i}">${s.at==='P0' && s.sug===o.k ? `<em>${t('sug')}</em>` : ''}<b>${esc(L(o.t))}</b>${o.x ? `<small>${t('eg')}: ${esc(L(o.x))}</small>` : ''}</button>`).join('')}</div>
    <details class="learn"><summary>${t('what')}</summary><p>${esc(L(F.LEARN[n.lens]))}</p></details>
    <div class="row"><button class="ghost" data-b="lensBack">${t('back')}</button></div>
  </section>`;
}
function fourLabels(id){
  const f = F.FOUR[id], pk = s.path.length ? F.S.P0.o[s.path[0].i].k : null;
  const tags = [
    pk && ['purpose', F.LABEL[pk]],
    ['data', F.LABEL[f[0]]],
    ['intervention', F.LABEL[f[1]]],
    ['time', f[3] ? {en:`${F.LABEL[f[2]].en} · ${F.LABEL[f[3]].en}`, ar:`${F.LABEL[f[2]].ar} · ${F.LABEL[f[3]].ar}`} : F.LABEL[f[2]]],
  ].filter(Boolean);
  return `<div class="four"><small>${t('four')}</small><div>${tags.map(([k,v]) => `<span style="--k:${F.LENS[k].c}">${esc(L(v))}</span>`).join('<i>·</i>')}<i>·</i><b>${esc(L(D[id].n))}</b></div></div>`;
}
function claimsHTML(id){
  const sn = Studio.sentences(D[id], s.slots, lang);
  return `<div class="claims"><div class="y"><i>✓</i><span><b>${t('can')}</b>${esc(sn.yes)}</span></div><div class="n"><i>✕</i><span><b>${t('cannot')}</b><s>${esc(sn.no)}</s></span></div></div>`;
}
function design(){
  const id = s.result, d = D[id], sn = Studio.sentences(d, s.slots, lang);
  const last = F.S[s.path.at(-1).n], sib = last.o.filter(o => o.d && o.d !== id);
  return `${progress()}<section class="card step result" style="--c:${window.MJ.LINES.find(x=>x.id===d.line).c}">
    <small class="kick">${t('yours')}</small>
    <h2 class="dn">${esc(L(d.n))}</h2><p class="alt ${lang==='ar'?'en':''}">${esc(lang==='ar'?d.n.en:d.n.ar)}</p>
    ${fourLabels(id)}
    <p class="h" style="margin:4px 0 8px">${t('yourWords')}</p>
    <div class="pico mini">${['P','E','C','O'].map(k => `<label><span><b>${k}</b>${t(k)}</span><input data-sl="${k}" value="${esc(s.slots[k]||'')}"></label>`).join('')}</div>
    <div class="bpw" id="bp">${Studio.blueprint(id, d.line, s.slots, lang)}</div>
    <div id="claims">${claimsHTML(id)}</div>
    ${sib.length ? `<div class="alts"><small>${t('instead')}</small>${sib.map(o => `<button class="alt2" data-alt="${o.d}"><b>${esc(L(D[o.d].n))}</b><span>${esc(L(o.t))}</span></button>`).join('')}</div>` : ''}
    <details class="learn"><summary>${t('more')}</summary>
      <p><b>${esc(L(d.one))}</b></p><p>${esc(L(d.use))}</p><p>✓ ${esc(L(d.can))}</p><p>✕ ${esc(L(d.cannot))}</p>
      <p class="refs en">${d.s.map(k => esc(window.MJ.S[k])).join('<br>')}</p></details>
    <div class="row end"><button class="ghost" data-b="lensBack">${t('change')}</button><button class="go" data-b="plan">${t('buildPlan')} →</button></div>
  </section>`;
}
function questionSentence(){
  const d = D[s.result], x = s.slots, ar = lang === 'ar';
  const qq = v => v ? (ar ? `«${v}»` : v) : '…';
  const P = qq(x.P), E = qq(x.E), C = qq(x.C), O = qq(x.O);
  const line = d.line;
  if (line === 'dx') return ar ? `لدى ${P}، ما دقة ${E} في كشف ${O} مقارنة بـ${C}؟` : `In ${P}, how accurate is ${E} for detecting ${O}, against ${C}?`;
  if (line === 'px') return ar ? `لدى ${P}، هل يتنبأ ${E} بـ${O}؟` : `In ${P}, does ${E} predict ${O}?`;
  if (line === 'qual') return ar ? `كيف يعيش ${P} تجربة ${E}؟` : `How do ${P} experience ${E}?`;
  if (line === 'desc') return ar ? `ما مدى شيوع ${O} لدى ${P}؟` : `How common is ${O} in ${P}?`;
  if (line === 'ther') return ar ? `لدى ${P}، هل يغيّر ${E} النتيجة ${O} مقارنة بـ${C}؟` : `In ${P}, does ${E} change ${O} compared with ${C}?`;
  return ar ? `لدى ${P}، هل يرتبط ${E} بـ${O} مقارنة بـ${C}؟` : `In ${P}, is ${E} associated with ${O} compared with ${C}?`;
}
function plan(){
  const id = s.result, d = D[id], gl = d.g;
  return `${progress()}<section class="card step">
    <small class="kick">${t('plan')} · ${esc(L(d.n))}</small>
    <h2 class="q">${t('pico')}</h2>
    <div class="pico">${['P','E','C','O'].map(k => `<label><span><b>${k}</b>${t(k)}</span><input data-sl="${k}" value="${esc(s.slots[k]||'')}"></label>`).join('')}</div>
    <p class="qsent" id="qsent">${esc(questionSentence())}</p>
    <div class="blk"><small>${t('measure')}</small><p>${esc(L(F.MEAS[id]))}</p></div>
    <div class="blk"><small>${t('enemies')}</small><div class="en4">${F.defences(id).map(e => `<div><b>${esc(L(F.ENEMY[e.k]))}</b><span>${esc(L(e.d))}</span></div>`).join('')}</div></div>
    <div class="blk"><small>${t('guide')}</small><p><b class="en">${esc(gl)}</b> · <a href="https://www.equator-network.org" target="_blank" rel="noopener">equator-network.org</a></p></div>
    <div class="row end"><button class="ghost" data-b="design">${t('back')}</button><button class="go" data-b="copy">${t('copy')}</button></div>
  </section>
  <section class="card step r2">
    <div class="r2h"><span class="seal">R2</span><div><h2 class="q" style="margin:0">${t('r2')}</h2><p class="h" style="margin:2px 0 0">${t('r2s')}</p></div></div>
    <textarea id="draft" dir="auto" rows="5" placeholder="${esc(t('r2p'))}">${esc(st.get('draft',''))}</textarea>
    <div class="row end"><button class="go" data-b="review">${t('r2go')}</button></div>
    <div id="r2out"></div>
  </section>`;
}

/* ---------- Reviewer 2 output ---------- */
function review(){
  const txt = $('#draft').value; st.set('draft', txt);
  if (!txt.trim()) return;
  const r = RV.analyze(txt, s.result || undefined);
  const v = {major:t('vMaj'), minor:t('vMin'), accept:t('vOk')}[r.verdict];
  let html = '', last = 0;
  r.findings.filter(f => f.s >= 0).sort((a,b) => a.s-b.s).forEach((f,i) => { html += esc(txt.slice(last, f.s)) + `<mark class="${f.sev}">${esc(txt.slice(f.s, f.e))}</mark>`; last = f.e; });
  html += esc(txt.slice(last));
  $('#r2out').innerHTML = `
    <div class="verdict ${r.verdict}"><span class="stamp">${v}</span><span>${r.major} ${lang==='ar'?'كبرى':'major'} · ${r.minor} ${lang==='ar'?'صغرى':'minor'}</span></div>
    <p class="annot" dir="auto">${html}</p>
    ${r.findings.length ? `<ol class="fnd">${r.findings.map(f => `<li class="${f.sev}"><b>${esc(L(f.t))}</b>${f.hit ? ` <q>${esc(f.hit)}</q>` : ''}<span>${esc(L(f.w))}</span>${f.fix != null && f.fix !== undefined ? `<em>${t('fix')}: ${f.fix ? `«${esc(f.fix)}»` : '—'}</em>` : ''}</li>`).join('')}</ol>` : `<p>${t('none')}</p>`}
    ${r.findings.some(f => f.fix != null) ? `<button class="ghost" data-b="applyFix">${t('apply')}</button>` : ''}
    <div class="blk"><small>${t('checklist')} ${esc(r.guide.name)}</small><ul class="ck">${r.items.map(i => `<li class="${i.ok?'ok':'no'}">${i.ok?'✓':'○'} ${esc(L(i.n))}</li>`).join('')}</ul></div>
    <p class="note">${t('note')}</p>`;
  review.last = {txt, r};
}

/* ---------- render & events ---------- */
function render(){
  const el = $('#build'); if (!el) return;
  el.innerHTML = ({home, idea, lens:lensScreen, design, plan})[s.screen]();
  if (s.screen === 'plan' && st.get('draft','')) review();
}
function choose(i){
  const o = F.S[s.at].o[i];
  s.path.push({n:s.at, i});
  if (o.d){ s.result = o.d; s.screen = 'design'; } else s.at = o.next;
  save(); render(); window.scrollTo({top:0, behavior:'smooth'});
}
function lensBack(){
  if (s.screen === 'design'){ const p = s.path.pop(); s.at = p.n; s.result = null; s.screen = 'lens'; }
  else if (s.path.length){ const p = s.path.pop(); s.at = p.n; }
  else s.screen = 'idea';
  save(); render();
}
async function copyText(txt, ok){
  try { await navigator.clipboard.writeText(txt); toast(ok); }
  catch { const ta = document.createElement('textarea'); ta.value = txt; ta.className = 'copybox'; $('#build').append(ta); ta.select(); }
}
function planText(){
  const d = D[s.result], ar = lang === 'ar';
  return [
    `${t('plan')} — Reviewer 2`, '',
    s.idea ? `${t('ideaQ')} ${s.idea}` : '',
    `${t('qs')}: ${questionSentence()}`,
    `${t('yours')}: ${d.n.en} / ${d.n.ar}`,
    `${t('four')}: ${$('.four div')?.textContent || ''}`,
    `${t('measure')}: ${L(F.MEAS[s.result])}`,
    `${t('can')}: ${Studio.sentences(d, s.slots, lang).yes}`,
    `${t('cannot')}: ${Studio.sentences(d, s.slots, lang).no}`,
    `${t('enemies')}:`, ...F.defences(s.result).map(e => `  - ${L(F.ENEMY[e.k])}: ${L(e.d)}`),
    `${t('guide')}: ${d.g} (equator-network.org)`,
    `${ar?'المراجع':'References'}:`, ...d.s.map(k => '  - ' + window.MJ.S[k]),
  ].filter(x => x !== '').join('\n');
}
let bpT; let tt; function toast(m){ const e = $('#toast'); if (!e) return; e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2000); }

document.addEventListener('click', e => {
  const b = e.target.closest('[data-b],[data-o],[data-alt]'); if (!b || !b.closest('#build')) return;
  if (b.dataset.o != null) return choose(+b.dataset.o);
  if (b.dataset.alt){ s.result = b.dataset.alt; const last = s.path.at(-1); const i = F.S[last.n].o.findIndex(o => o.d === b.dataset.alt); if (i >= 0) last.i = i; save(); render(); return; }
  const a = b.dataset.b;
  if (a === 'start'){ s = {screen:'idea', idea:'', slots:{}, path:[], at:'P0', result:null, sug:null}; }
  else if (a === 'resume'){ s.screen = s.result ? 'design' : (s.path.length ? 'lens' : 'idea'); }
  else if (a === 'home'){ s.screen = 'home'; }
  else if (a === 'ideaNext'){
    s.idea = $('#idea').value.trim();
    if (s.idea){ const ex = Studio.extract(s.idea); s.slots = {...ex}; const line = Studio.detect(s.idea); s.sug = line ? PURPOSE_FROM_LINE[line] : null; }
    s.screen = 'lens'; s.at = 'P0'; s.path = []; s.result = null;
  }
  else if (a === 'lensBack') return lensBack();
  else if (a === 'design'){ s.screen = 'design'; }
  else if (a === 'plan'){ s.screen = 'plan'; }
  else if (a === 'copy') return copyText(planText(), t('copied'));
  else if (a === 'review') return review();
  else if (a === 'applyFix'){ const r = review.last; if (r) copyText(RV.rewrite(r.txt, r.r.findings), t('copied')); return; }
  save(); render(); window.scrollTo({top:0});
});
document.addEventListener('input', e => {
  if (e.target.id === 'idea'){ const nb = $('[data-b="ideaNext"]'); if (nb) nb.textContent = e.target.value.trim() ? t('next') : t('skip'); }
  if (e.target.dataset.sl){ s.slots[e.target.dataset.sl] = e.target.value; save(); const q = $('#qsent'); if (q) q.textContent = questionSentence();
    clearTimeout(bpT); bpT = setTimeout(() => { const bp = $('#bp'), c = $('#claims'); if (bp && s.result){ bp.innerHTML = Studio.blueprint(s.result, D[s.result].line, s.slots, lang); c.innerHTML = claimsHTML(s.result); } }, 150); }
});

return { render, setLang(l){ lang = l; render(); }, home(){ s.screen = 'home'; save(); render(); } };
})();
