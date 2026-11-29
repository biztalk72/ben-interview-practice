import {answerFor} from '../answer-state.js?v=20261129-1';
const $=id=>document.getElementById(id),dialog=$('focusDialog');
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cards=[],answers={},records={},deck='core',language='en',questions=[],items=[],selected=null;
try{const saved=JSON.parse(localStorage.getItem('ben-practice-v1')||'{}');records=saved.records||{};language=localStorage.getItem('ben-cue-language')||'en';if(!['en','ko','both'].includes(language))language='en';}catch{}
$('language').value=language;
function pair(card){return answerFor(answers[card.id],records[card.id]||{});}
function family(card){const p=pair(card);return [{id:card.id,parent:card.id,questionEn:card.questionEn||card.title,questionKo:card.questionKo||card.title,en:p.en,ko:p.ko,kind:'본 질문',label:'본 질문'},...(answers[card.id].followups||[]).map((f,i)=>({...f,id:`${card.id}-f${i+1}`,parent:card.id,kind:'후속',label:`후속 질문 ${i+1}`}))];}
function display(item){return language==='ko'?{q:item.questionKo,a:item.ko}:{q:item.questionEn,a:item.en};}
function mini(item,active=false){const d=display(item);return `<button class="mini-card" data-card="${escapeHTML(item.id)}" ${active?'aria-current="true"':''}><span class="mini-label">${escapeHTML(item.label)}</span><p class="mini-question" lang="${language==='ko'?'ko':'en'}">${escapeHTML(d.q)}</p><p class="mini-answer">${escapeHTML(d.a)}</p></button>`;}
function renderFeed(){
 questions=cards.filter(c=>deck==='core'?c.ceoCore:deck==='technical'?!c.ceoCore:true).sort((a,b)=>a.practiceOrder-b.practiceOrder);items=questions.flatMap(family);
 $('count').textContent=`본 질문 ${questions.length}개 · 후속 포함 ${items.length}개 카드`;
 $('feed').innerHTML=questions.map((card,i)=>{const f=family(card),item=f[0],d=display(item);return `<section class="question-group" aria-label="질문 ${i+1}"><p class="group-heading">${String(i+1).padStart(2,'0')} · ${escapeHTML(card.id)}</p><button class="cue-tile" data-card="${escapeHTML(item.id)}"><p class="tile-question" lang="${language==='ko'?'ko':'en'}">${escapeHTML(d.q)}</p><p class="answer-label">${language==='ko'?'답변':'Answer'}</p><p class="tile-answer" lang="${language==='ko'?'ko':'en'}">${escapeHTML(d.a)}</p>${language==='both'?`<div class="tile-translation"><p>${escapeHTML(item.questionKo)}</p><p class="tile-answer" lang="ko">${escapeHTML(item.ko)}</p></div>`:''}</button><div class="horizontal-strip followup-strip" aria-label="후속 질문 가로 스크롤">${f.slice(1).map(x=>mini(x)).join('')}</div></section>`;}).join('');
}
function relatedItems(item){const i=questions.findIndex(c=>c.id===item.parent),result=[];if(i>0)result.push({...family(questions[i-1])[0],label:'이전 본 질문'});result.push(...family(questions[i]));if(i<questions.length-1)result.push({...family(questions[i+1])[0],label:'다음 본 질문'});return result;}
function renderFocus(item){
 selected=item.id;const d=display(item),i=items.findIndex(x=>x.id===selected);
 $('focusPosition').textContent=`${item.label} · ${i+1} / ${items.length}`;
 $('focusCard').innerHTML=`<h2 class="focus-question" lang="${language==='ko'?'ko':'en'}">${escapeHTML(d.q)}</h2><p class="focus-answer" lang="${language==='ko'?'ko':'en'}">${escapeHTML(d.a)}</p>${language==='both'?`<div class="translation" lang="ko"><h3 class="focus-question">${escapeHTML(item.questionKo)}</h3><p class="focus-answer">${escapeHTML(item.ko)}</p></div>`:''}`;
 $('focusCard').scrollTop=0;$('previous').disabled=i===0;$('next').disabled=i===items.length-1;
 $('relatedCards').innerHTML=relatedItems(item).map(x=>mini(x,x.id===selected)).join('');
 requestAnimationFrame(()=>{$('relatedCards').querySelector('[aria-current="true"]')?.scrollIntoView({block:'nearest',inline:'center',behavior:'auto'});highlightCenter();});
 history.replaceState(null,'','#'+encodeURIComponent(selected));
}
function highlightCenter(){const rail=$('relatedCards'),r=rail.getBoundingClientRect(),center=r.left+r.width/2;let nearest=null,distance=Infinity;for(const card of rail.querySelectorAll('.mini-card')){const b=card.getBoundingClientRect(),d=Math.abs(b.left+b.width/2-center);if(d<distance){distance=d;nearest=card;}}for(const card of rail.querySelectorAll('.mini-card'))card.classList.toggle('is-centered',card===nearest);}
let scrollFrame=0;$('relatedCards').addEventListener('scroll',()=>{cancelAnimationFrame(scrollFrame);scrollFrame=requestAnimationFrame(highlightCenter);},{passive:true});
function openCard(id){const item=items.find(x=>x.id===id);if(!item)return;renderFocus(item);if(!dialog.open){dialog.showModal();document.body.style.overflow='hidden';}$('focusCard').focus({preventScroll:true});}
function step(delta){const i=items.findIndex(x=>x.id===selected),next=items[i+delta];if(next)openCard(next.id);}
$('feed').addEventListener('click',e=>{const b=e.target.closest('[data-card]');if(b)openCard(b.dataset.card);});
$('relatedCards').addEventListener('click',e=>{const b=e.target.closest('[data-card]');if(b)openCard(b.dataset.card);});
$('previous').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('closeFocus').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{document.body.style.overflow='';selected=null;history.replaceState(null,'',location.pathname+location.search);});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1);}});
for(const [id,direction] of [['relatedPrevious',-1],['relatedNext',1]])$(id).onclick=()=>$('relatedCards').scrollBy({left:direction*Math.min(innerWidth*.72,272),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('deck').onchange=e=>{deck=e.target.value;renderFeed();};
$('language').onchange=e=>{language=e.target.value;try{localStorage.setItem('ben-cue-language',language);}catch{}renderFeed();};
async function init(){try{const responses=await Promise.all([fetch('../content.json',{cache:'no-cache'}),fetch('../answers.json',{cache:'no-cache'})]);if(responses.some(r=>!r.ok))throw Error('load');const [c,a]=await Promise.all(responses.map(r=>r.json()));cards=c.cards.filter(c=>c.group==='ceo');answers=a.answers;const id=decodeURIComponent(location.hash.slice(1)),target=cards.find(c=>id===c.id||id.startsWith(c.id+'-f'));if(target&&!target.ceoCore){deck='technical';$('deck').value=deck;}renderFeed();if(id)openCard(id);if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js?v=20261129-1').catch(()=>{});}catch{$('feed').innerHTML='<p>카드를 불러오지 못했습니다. 연결을 확인한 뒤 새로고침해 주세요.</p>';}}
init();
