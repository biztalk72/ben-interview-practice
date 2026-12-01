import {practiceAnswer} from '../focus.js?v=20261129-5';
import {highlight} from '../keywords.js?v=20261129-5';
import {answerFor} from '../answer-state.js?v=20261129-5';
import {questionDeck,relatedQuestions} from './navigation.js?v=20261129-5';
const $=id=>document.getElementById(id),stage=$('cardStage');
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cards=[],answers={},records={},questions=[],selected=null,deck='core',language='en',scrollTimer=0,fitFrame=0;
try{records=JSON.parse(localStorage.getItem('ben-practice-v1')||'{}').records||{};language=localStorage.getItem('ben-cue-language')||'en';if(!['en','ko','both'].includes(language))language='en';}catch{}
$('language').value=language;
const mainQuestion=card=>language==='ko'?(card.questionKo||card.title):(card.questionEn||card.title);
function qaHTML(qe,qk,en,ko,follow=false,key){const q=language==='ko'?qk:qe,a=language==='ko'?ko:en,tag=follow?'h3':'h2',cls=follow?'follow-question':'main-question';return `<${tag} class="${cls}" lang="${language==='ko'?'ko':'en'}">${highlight(q,key,language==='ko'?'ko':'en','question')}</${tag}><p class="answer" lang="${language==='ko'?'ko':'en'}">${highlight(a,key,language==='ko'?'ko':'en')}</p>${language==='both'?`<div class="translation" lang="ko"><${tag} class="${cls}">${highlight(qk,key,'ko','question')}</${tag}><p class="answer">${highlight(ko,key,'ko')}</p></div>`:''}`;}
function renderCards(){
 questions=questionDeck(cards,deck);if(!questions.some(c=>c.id===selected))selected=questions[0]?.id;
 stage.innerHTML=questions.map((card,i)=>{const base=practiceAnswer(card,answers[card.id]),pair=answerFor(base,records[card.id]||{});return `<article class="study-card" data-card="${card.id}" tabindex="-1" aria-label="질문 ${i+1}" aria-hidden="true"><p class="card-kicker"><span>${String(i+1).padStart(2,'0')} / ${questions.length}</span><span>${card.id} · ${language==='en'?'follow-ups':'후속'} ${(base.followups||[]).length}</span></p><section class="main-qa">${qaHTML(card.questionEn||card.title,card.questionKo||card.title,pair.en,pair.ko,false,card.id)}</section>${(base.followups||[]).map((f,j)=>`<section class="followup" data-follow="${j+1}"><p class="follow-label">${language==='en'?'FOLLOW-UP':'후속 질문'} ${j+1}</p>${qaHTML(f.questionEn,f.questionKo,f.en,f.ko,true,f.emphasisKey||card.id+'-f'+(j+1))}</section>`).join('')}</article>`;}).join('');
 $('questionCount').textContent=questions.length;
 $('questionButtons').innerHTML=questions.map((c,i)=>`<button class="question-button" data-select="${c.id}" title="${escapeHTML(mainQuestion(c))}" aria-label="${i+1}. ${escapeHTML(mainQuestion(c))}"><span class="nav-number">${String(i+1).padStart(2,'0')}</span><span class="nav-question" lang="${language==='ko'?'ko':'en'}">${escapeHTML(mainQuestion(c))}</span></button>`).join('');
 fitStage();selectCard(selected,{scroll:false,focus:false,force:true});
}
function fitStage(){cancelAnimationFrame(fitFrame);const width=stage.clientWidth,cardWidth=Math.min(760,Math.max(180,width-36));stage.style.setProperty('--card-width',cardWidth+'px');stage.style.setProperty('--side-padding',(width-cardWidth)/2+'px');fitFrame=requestAnimationFrame(()=>centerCard(selected,'auto'));}
function centerCard(id,behavior='smooth'){const card=stage.querySelector(`[data-card="${id}"]`);if(!card)return;stage.scrollTo({left:card.offsetLeft-(stage.clientWidth-card.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':behavior});}
function selectCard(id,{scroll=true,focus=true,force=false}={}){
 const index=questions.findIndex(c=>c.id===id);if(index<0)return;const changed=selected!==id;selected=id;
 const activeCard=stage.querySelector(`[data-card="${id}"]`);activeCard.setAttribute('aria-hidden','false');if(focus||(changed&&stage.contains(document.activeElement)))activeCard.focus({preventScroll:true});
 for(const card of stage.querySelectorAll('.study-card')){const active=card.dataset.card===id;card.classList.toggle('is-active',active);card.setAttribute('aria-hidden',String(!active));}
 for(const button of $('questionButtons').querySelectorAll('button')){if(button.dataset.select===id)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');}
 $('position').textContent=`${deck==='core'?'CEO 핵심':deck==='technical'?'기술 보충':'CEO 전체'} · ${index+1} / ${questions.length}`;
 $('previous').disabled=index===0;$('next').disabled=index===questions.length-1;
 if(changed||force){$('relatedCards').innerHTML=relatedQuestions(questions,id).map(({card,label})=>`<button class="related-card" data-select="${card.id}" ${card.id===id?'aria-current="true"':''}><span>${label}</span><p lang="${language==='ko'?'ko':'en'}">${escapeHTML(mainQuestion(card))}</p><p class="related-answer" lang="${language==='ko'?'ko':'en'}">${escapeHTML(answerFor(answers[card.id],records[card.id]||{})[language==='ko'?'ko':'en'])}</p></button>`).join('');requestAnimationFrame(()=>$('relatedCards').querySelector('[aria-current="true"]')?.scrollIntoView({block:'nearest',inline:'center',behavior:'auto'}));}
 if(scroll)centerCard(id);
 if(focus)activeCard.scrollTop=0;
 const button=$('questionButtons').querySelector('[aria-current="true"]');button?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});
 if($('versionTwo'))$('versionTwo').href='./v2/?v=20261129-5#'+id;if($('versionThree'))$('versionThree').href='./v3/?v=20261130-1#'+id;if($('versionFour'))$('versionFour').href='./v4/?v=20261130-4#'+id;if($('versionFive'))$('versionFive').href='./v5/?v=20261201-5#'+id;history.replaceState(null,'','#'+id);
}
function nearestCard(){const middle=stage.scrollLeft+stage.clientWidth/2;let best=null,distance=Infinity;for(const card of stage.querySelectorAll('.study-card')){const d=Math.abs(card.offsetLeft+card.offsetWidth/2-middle);if(d<distance){best=card;distance=d;}}return best?.dataset.card;}
function settleScroll(){clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{const id=nearestCard();if(id&&id!==selected)selectCard(id,{scroll:false,focus:false});},140);}
stage.addEventListener('scroll',settleScroll,{passive:true});
stage.addEventListener('click',e=>{const card=e.target.closest('[data-card]');if(card&&card.dataset.card!==selected)selectCard(card.dataset.card);});
for(const id of ['questionButtons','relatedCards'])$(id).addEventListener('click',e=>{const b=e.target.closest('[data-select]');if(b)selectCard(b.dataset.select);});
function step(delta){const i=questions.findIndex(c=>c.id===selected),next=questions[i+delta];if(next)selectCard(next.id);}
$('previous').onclick=()=>step(-1);$('next').onclick=()=>step(1);
for(const [id,direction] of [['relatedPrevious',-1],['relatedNext',1]])$(id).onclick=()=>$('relatedCards').scrollBy({left:direction*220,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('deck').onchange=e=>{deck=e.target.value;selected=null;renderCards();};
$('language').onchange=e=>{language=e.target.value;try{localStorage.setItem('ben-cue-language',language);}catch{}renderCards();};
document.addEventListener('keydown',e=>{if(e.target.closest('input,select,textarea')||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1);}});
new ResizeObserver(()=>{if(questions.length)fitStage();}).observe(stage);
async function init(){try{const responses=await Promise.all([fetch('../content.json',{cache:'no-cache'}),fetch('../answers.json',{cache:'no-cache'})]);if(responses.some(r=>!r.ok))throw Error('load');const [c,a]=await Promise.all(responses.map(r=>r.json()));cards=c.cards.filter(c=>c.group==='ceo');answers=a.answers;const hash=decodeURIComponent(location.hash.slice(1)),target=cards.find(c=>hash===c.id||hash.startsWith(c.id+'-f'));selected=target?.id||null;if(target&&!target.ceoCore){deck=['ben-technical','project-technical'].includes(target.ceoTrack)?'technical':'all';$('deck').value=deck;}renderCards();const follow=hash.match(/-f(\d+)$/);if(follow)requestAnimationFrame(()=>{const card=stage.querySelector(`[data-card="${selected}"]`),section=card?.querySelector(`[data-follow="${Number(follow[1])}"]`);if(section)card.scrollTop=section.offsetTop-18;});if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js?v=20261129-5').catch(()=>{});}catch{$('position').textContent='자료를 불러오지 못했습니다. 새로고침해 주세요.';}}
init();
