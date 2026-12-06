import {renderVisual,initVisuals,stopVisuals} from './visuals.js?v=20261206-61';
import {practiceAnswer} from '../../focus.js?v=20261129-5';
import {interactiveHighlight,loadOverrides,toggleOverride,STORAGE_KEY} from './word-keywords.js?v=20261206-61';
import {content,deckCards,cloud,topics,sources} from './content.js?v=20261206-61';
import {questionDeck,relatedQuestions} from './navigation.js?v=20261206-61';
import {wrapIndex,visibleCards} from './carousel-state.js?v=20261206-61';
import {REVIEW_KEY,loadReview,reviewExport} from './review.js?v=20261206-61';
const $=id=>document.getElementById(id),stage=$('carousel'),container=$('cards');
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cards=[],answers={},questions=[],index=0,deck='core',language='en',cardWidth=650,nodes=new Map(),needed=new Set(),drag=null,suppressClick=false,wheelSum=0,wheelTime=0,wheelLock=0,renderRevision=0;
try{language=localStorage.getItem('ben-cue-v6-language')||'en';if(!['en','ko','both'].includes(language))language='en';}catch{}
let keywordOverrides=loadOverrides(null);
try{keywordOverrides=loadOverrides(localStorage.getItem(STORAGE_KEY));}catch{$('keywordHelp').textContent='단어 클릭·탭으로 강조/해제 · 현재 브라우저에서 저장할 수 없습니다.';}
const highlight=(text,key,lang,kind='answer')=>interactiveHighlight(text,key,lang,kind,keywordOverrides);
$('language').value=language;
let reviews=loadReview(null,deckCards.map(c=>c.id));try{reviews=loadReview(localStorage.getItem(REVIEW_KEY),deckCards.map(c=>c.id));}catch{}
let reviewFilter='all';
function reviewSummary(){const counts={focus:0,hold:0,exclude:0};for(const r of Object.values(reviews))if(r.status)counts[r.status]++;$('reviewSummary').textContent=`1차 리뷰 · 집중 ${counts.focus} · 보류 ${counts.hold} · 제외 ${counts.exclude} / ${deckCards.length}`;}
function saveReviews(){try{localStorage.setItem(REVIEW_KEY,JSON.stringify(reviews));reviewSummary();}catch{$('reviewSummary').textContent='저장하지 못했습니다. 현재 리뷰를 내보내 주세요.';}}
const question=c=>language==='ko'?(c.questionKo||c.title):(c.questionEn||c.title);
function qa(qe,qk,en,ko,follow=false,key){const tag=follow?'h3':'h2',cls=follow?'follow-question':'main-question',koFirst=language==='ko';return `<${tag} class="${cls}" lang="${koFirst?'ko':'en'}">${highlight(koFirst?qk:qe,key,koFirst?'ko':'en','question')}</${tag}>${!follow?renderVisual(key,language):''}<p class="answer" lang="${koFirst?'ko':'en'}">${highlight(koFirst?ko:en,key,koFirst?'ko':'en')}</p>${language==='both'?`<section class="translation" lang="ko"><${tag} class="${cls}">${highlight(qk,key,'ko','question')}</${tag}><p class="answer">${highlight(ko,key,'ko')}</p></section>`:''}`;}
function makeCard(c,i){const base=practiceAnswer(c,answers[c.id]),pair=base,node=document.createElement('article');node.className='carousel-card';node.dataset.card=c.id;node.setAttribute('aria-roledescription','스라이드');node.setAttribute('aria-label',`${i+1} / ${questions.length}`);node.setAttribute('aria-hidden','true');
 node.innerHTML=`<div class="card-body" tabindex="-1"><p class="card-kicker"><span>${String(i+1).padStart(2,'0')} / ${questions.length}</span><span>${c.id} · ${language==='en'?'FOLLOW-UPS':'후속'} ${(base.followups||[]).length}</span></p>${qa(c.questionEn||c.title,c.questionKo||c.title,pair.en,pair.ko,false,c.id)}${(base.followups||[]).map((f,j)=>`<section class="followup" data-follow="${j+1}"><p class="follow-label">${language==='en'?'FOLLOW-UP':'후속 질문'} ${j+1}</p>${qa(f.questionEn,f.questionKo,f.en,f.ko,true,f.emphasisKey||c.id+'-f'+(j+1))}</section>`).join('')}<section class="review-controls" aria-label="리뷰 선택">${[['focus','집중'],['hold','보류'],['exclude','제외']].map(([value,label])=>`<button data-review="${value}" aria-pressed="${reviews[c.id]?.status===value}">${label}</button>`).join('')}<label>V6.5에 남길 메모<textarea data-review-note aria-label="V6.5 리뷰 메모" maxlength="3000" placeholder="더 깊게 볼 내용, 실제 사례, 제외 이유">${safe(reviews[c.id]?.note||'')}</textarea></label></section><details class="technical-notes"><summary>이력 연결 · 검증 범위 · 참고 자료</summary><p>${safe(language==='en'?content[c.id].bridgeEn:content[c.id].bridgeKo)}</p><p>${safe(language==='en'?content[c.id].scopeEn:content[c.id].scopeKo)}</p><ul>${content[c.id].refs.map(id=>`<li><a href="${safe(sources[id].url)}" target="_blank" rel="noopener">${safe(sources[id].title)}</a></li>`).join('')}</ul></details></div>`;return node;}
function place(node,offset,dragX=0){const abs=Math.abs(offset);node.dataset.offset=offset;node.style.setProperty('--x',(offset*cardWidth*.74+dragX)+'px');node.style.setProperty('--scale',abs===0?1:abs===1?.85:.71);node.style.setProperty('--turn',offset===0?'0deg':(offset>0?-16:16)+'deg');node.style.setProperty('--opacity',abs===0?1:abs===1?.65:abs===2?.28:0);node.style.setProperty('--z',10-abs);}
function layout(dragX=0){for(const node of nodes.values())place(node,Number(node.dataset.offset)||0,dragX);}
function size(){const width=stage.clientWidth;cardWidth=Math.min(680,Math.max(225,width*(width<700?.82:.56)));stage.style.setProperty('--card-width',cardWidth+'px');layout();}
function render({delta=0,rebuild=false,focus=true}={}){
 stopVisuals();if(!questions.length)return;const revision=++renderRevision;
 if(rebuild||Math.abs(delta)>2){container.innerHTML='';nodes.clear();}
 const visible=visibleCards(questions,index),initial=nodes.size===0;needed=new Set(visible.map(x=>x.card.id));
 for(const x of visible){let node=nodes.get(x.card.id);if(!node){node=makeCard(x.card,x.index);nodes.set(x.card.id,node);place(node,initial?x.offset:x.offset+delta);container.append(node);}}
 const active=nodes.get(questions[index].id);active.setAttribute('aria-hidden','false');
 if(focus){const body=active.querySelector('.card-body');body.scrollTop=0;body.focus({preventScroll:true});}
 for(const [id,node] of nodes){const selected=id===questions[index].id;node.classList.toggle('is-active',selected);node.setAttribute('aria-hidden',String(!selected));for(const word of node.querySelectorAll('[data-word]'))word.tabIndex=selected?0:-1;if(!needed.has(id)){place(node,Number(node.dataset.offset)-delta);setTimeout(()=>{if(!needed.has(id)&&nodes.get(id)===node){node.remove();nodes.delete(id);}},420);}}
 requestAnimationFrame(()=>{if(revision!==renderRevision)return;for(const x of visible){const node=nodes.get(x.card.id);if(node)place(node,x.offset);}});
 $('position').textContent=`${deck==='core'?'V6.1 전체':(topics.find(t=>t.id===deck)?.ko||'V6')} · ${index+1} / ${questions.length}`;
 for(const b of $('keywordCloud').querySelectorAll('button')){if(b.dataset.select===questions[index].id)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');}
 $('versionFive').href='../v5/?v=20261206-61';
 $('cardCount').textContent=`${String(index+1).padStart(2,'0')} / ${questions.length}`;$('questionPicker').value=questions[index].id;
 for(const b of $('dots').querySelectorAll('button')){if(b.dataset.select===questions[index].id)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');}
 for(const b of $('questionButtons').querySelectorAll('button')){if(b.dataset.select===questions[index].id)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');}
 $('questionButtons').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});
 $('dots').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest',inline:'center',behavior:'auto'});
 $('related').innerHTML=relatedQuestions(questions,questions[index].id).filter(x=>x.card.id!==questions[index].id).map(x=>`<button data-select="${x.card.id}" title="${safe(question(x.card))}"><span>${x.label}</span>${safe(question(x.card))}</button>`).join('');
 history.replaceState(null,'','#'+questions[index].id);
}
function refresh(){stopVisuals();questions=questionDeck(cards,deck).filter(c=>reviewFilter==='all'||reviews[c.id]?.status===reviewFilter);$('keywordCloud').innerHTML=cloud.filter(x=>questions.some(c=>c.id===x.id)).map((x,i)=>`<button data-select="${x.id}" class="cloud-word weight-${i%3}" title="${safe(question(questions.find(c=>c.id===x.id)))}" aria-label="${i+1}. ${safe(language==='ko'?x.ko:x.en)}"><span>${String(i+1).padStart(2,'0')}</span>${safe(language==='ko'?x.ko:x.en)}</button>`).join('');index=wrapIndex(index,questions.length);$('questionPicker').innerHTML=questions.map((c,i)=>`<option value="${c.id}">${String(i+1).padStart(2,'0')} · ${safe(question(c))}</option>`).join('');$('dots').innerHTML=questions.map((c,i)=>`<button class="dot" data-select="${c.id}" title="${safe(question(c))}" aria-label="${i+1}. ${safe(question(c))}"></button>`).join('');$('questionCount').textContent=questions.length;$('questionButtons').innerHTML=questions.map((c,i)=>`<button class="question-button" data-select="${c.id}" title="${safe(question(c))}" aria-label="${i+1}. ${safe(question(c))}"><span class="nav-number">${String(i+1).padStart(2,'0')}</span><span class="nav-question" lang="${language==='ko'?'ko':'en'}">${safe(question(c))}</span></button>`).join('');if(!questions.length){container.innerHTML='';nodes.clear();$('position').textContent='선택된 문답이 없습니다. 범위나 리뷰 필터를 바꿔 주세요.';$('related').innerHTML='';$('cardCount').textContent='0 / 0';return;}render({rebuild:true,focus:false});size();}
function go(next){if(!questions.length)return;let delta=next-index;const target=wrapIndex(next,questions.length);delta=target-index;if(delta>questions.length/2)delta-=questions.length;if(delta<-questions.length/2)delta+=questions.length;index=target;render({delta});}
function step(delta){go(index+delta);}
$('previous').onclick=()=>step(-1);$('next').onclick=()=>step(1);
for(const id of ['dots','related','questionButtons','keywordCloud'])$(id).addEventListener('click',e=>{const b=e.target.closest('[data-select]');if(b)go(questions.findIndex(c=>c.id===b.dataset.select));});
container.addEventListener('click',e=>{
 if(suppressClick)return;const node=e.target.closest('[data-card]');
 if(node&&node.dataset.card!==questions[index]?.id){go(questions.findIndex(c=>c.id===node.dataset.card));return;}
 const word=e.target.closest('[data-word]');if(!word||!node?.classList.contains('is-active'))return;
 if(e.detail>0&&window.getSelection()?.toString())return;
 const selected=toggleOverride(keywordOverrides,word.dataset.word,word.dataset.baseline==='true');
 word.classList.toggle('intent-keyword',selected);word.setAttribute('aria-pressed',String(selected));word.title=selected?'중요 키워드 해제':'중요 키워드 지정';
 try{localStorage.setItem(STORAGE_KEY,JSON.stringify(keywordOverrides));$('keywordHelp').textContent='단어 클릭·탭: 강조/해제 · 이 브라우저에 저장됨';}
 catch{$('keywordHelp').textContent='강조가 변경됐지만 저장하지 못했습니다. 새로고침하면 사라질 수 있습니다.';}
});
container.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-word]')){e.preventDefault();e.target.click();}});
$('questionPicker').onchange=e=>go(questions.findIndex(c=>c.id===e.target.value));
$('deck').onchange=e=>{deck=e.target.value;index=0;refresh();};
$('language').onchange=e=>{language=e.target.value;try{localStorage.setItem('ben-cue-v6-language',language);}catch{}refresh();};
document.addEventListener('keydown',e=>{if(e.target.closest('select,input,textarea,dialog')||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1);}});
stage.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button,select,a,input,textarea,canvas,summary,.visual-figure'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,start:performance.now(),horizontal:false};});
stage.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.lastX=e.clientX;if(!drag.horizontal&&Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.2){drag.horizontal=true;stage.classList.add('is-dragging');try{stage.setPointerCapture(e.pointerId);}catch{}}if(drag.horizontal){e.preventDefault();layout(Math.max(-cardWidth*.85,Math.min(cardWidth*.85,dx)));}});
function finishDrag(e,cancel=false){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;stage.classList.remove('is-dragging');try{if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);}catch{}if(!d.horizontal)return;suppressClick=true;setTimeout(()=>suppressClick=false,250);const dx=d.lastX-d.x,velocity=Math.abs(dx)/Math.max(1,performance.now()-d.start);if(!cancel&&(Math.abs(dx)>45||(Math.abs(dx)>22&&velocity>.35)))step(dx<0?1:-1);else layout();}
stage.addEventListener('pointerup',e=>finishDrag(e));stage.addEventListener('pointercancel',e=>finishDrag(e,true));
stage.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<3)return;e.preventDefault();const now=performance.now();if(now<wheelLock)return;if(now-wheelTime>220)wheelSum=0;wheelTime=now;wheelSum+=e.deltaX;if(Math.abs(wheelSum)>55){step(wheelSum>0?1:-1);wheelSum=0;wheelLock=now+550;}},{passive:false});
new ResizeObserver(size).observe(stage);
function init(){cards=deckCards;answers=Object.fromEntries(Object.entries(content).map(([id,b])=>[id,{en:b.en,ko:b.ko,followups:[{...b.followup,emphasisKey:id+'-f1'}]}]));$('deck').innerHTML='<option value="core">전체 72문답 / All topics</option>'+topics.map(t=>`<option value="${t.id}">${safe(t.ko)} / ${safe(t.en)}</option>`).join('');questions=questionDeck(cards,deck);index=Math.max(0,questions.findIndex(c=>c.id===location.hash.slice(1)));reviewSummary();refresh();if('serviceWorker'in navigator)navigator.serviceWorker.register('../../sw.js?v=20261206-61').catch(()=>{});}
container.addEventListener('click',e=>{const button=e.target.closest('[data-review]');const card=e.target.closest('.carousel-card.is-active');if(!button||!card)return;const id=card.dataset.card;reviews[id]={status:reviews[id]?.status===button.dataset.review?'':button.dataset.review,note:reviews[id]?.note||''};saveReviews();for(const b of card.querySelectorAll('[data-review]'))b.setAttribute('aria-pressed',String(b.dataset.review===reviews[id].status));if(reviewFilter!=='all')refresh();});
container.addEventListener('input',e=>{if(!e.target.matches('[data-review-note]'))return;const id=e.target.closest('[data-card]').dataset.card;reviews[id]={status:reviews[id]?.status||'',note:e.target.value.slice(0,3000)};saveReviews();});
$('reviewFilter').onchange=e=>{reviewFilter=e.target.value;index=0;refresh();};
$('exportReview').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(reviewExport(reviews,deckCards),null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='BEN-V6.1-review.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
initVisuals();
init();
