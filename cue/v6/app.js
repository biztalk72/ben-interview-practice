import {content,deckCards,topics,REVIEW_IDS,CEO_CORE_IDS} from './active-deck.js?v=20261208-ceo';
import {interactiveHighlight,loadOverrides,toggleOverride,STORAGE_KEY} from './active-keywords.js?v=20261208-ceo';
import {REVIEW_KEY,loadReview,reviewExport} from './active-review.js?v=20261208-ceo';
import {renderVisual,initVisuals,stopVisuals} from './visuals.js?v=20261208-ceo';
import {renderReferences} from './qa-references.js?v=20261208-ceo';
const $=id=>document.getElementById(id);
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let language='en',deck='core',reviewFilter='all',questions=[],index=0,overrides=loadOverrides(null),reviews=loadReview(null,REVIEW_IDS);
try{const stored=localStorage.getItem('ben-cue-v6-language');if(['en','ko','both'].includes(stored))language=stored;overrides=loadOverrides(localStorage.getItem(STORAGE_KEY));reviews=loadReview(localStorage.getItem(REVIEW_KEY),REVIEW_IDS);}catch{}
const title=c=>language==='ko'?c.questionKo:c.questionEn;
const highlight=(text,key,lang,kind='answer')=>interactiveHighlight(text,key,lang,kind,overrides);
function qa(pair,key,follow=false){const ko=language==='ko',lang=ko?'ko':'en',tag=follow?'h3':'h2',cls=follow?'follow-question':'main-question';return `<section class="qa-unit ${follow?'followup':'main-qa'}" data-qa="${key}">${follow?`<p class="follow-label">${ko?'후속 질문':'FOLLOW-UP'} ${safe(key.match(/-f(\d+)$/)?.[1]||'')}</p>`:''}<${tag} class="${cls}" lang="${lang}">${highlight(ko?pair.questionKo:pair.questionEn,key,lang,'question')}</${tag}><p class="answer" lang="${lang}">${highlight(pair[lang],key,lang)}</p>${language==='both'?`<section class="translation" lang="ko"><${tag} class="${cls}">${highlight(pair.questionKo,key,'ko','question')}</${tag}><p class="answer">${highlight(pair.ko,key,'ko')}</p></section>`:''}${!follow?renderVisual(key,language):''}${renderReferences(key,language)}</section>`;}
function reviewSummary(){const counts={focus:0,hold:0,exclude:0};for(const c of deckCards){const r=reviews[c.id];if(r?.status)counts[r.status]++;}$('reviewSummary').textContent=`집중 ${counts.focus} · 보류 ${counts.hold} · 제외 ${counts.exclude} / ${deckCards.length}`;}
function saveReviews(){try{localStorage.setItem(REVIEW_KEY,JSON.stringify(reviews));reviewSummary();}catch{$('reviewSummary').textContent='저장하지 못했습니다. 리뷰를 내보내 주세요.';}}
function render({focus=false}={}){stopVisuals();const c=questions[index];if(!c){$('cards').innerHTML='<p class="empty-state" role="status">선택된 문답이 없습니다. 범위나 리뷰 필터를 바꿔 주세요.</p>';$('position').textContent='0 / 0';$('questionPicker').value='';$('previous').disabled=$('next').disabled=true;return;}
 const b=content[c.id];$('cards').innerHTML=`<article class="study-card is-active" data-card="${c.id}" aria-label="${index+1} / ${questions.length}"><div class="card-body" tabindex="-1"><p class="card-kicker"><span>V6.0 · ${String(index+1).padStart(2,'0')} / ${questions.length}</span><span>${safe(topics.find(t=>t.id===c.topic)?.[language==='ko'?'ko':'en'])}</span></p>${c.ceoPriority?`<p class="ceo-priority-note">${language==='ko'?'CEO 후속 핵심':'CEO FOLLOW-UP PRIORITY'} ${c.ceoPriority} / 25${b.coachEn?' · '+safe(language==='ko'?b.coachKo:b.coachEn):''}</p>`:''}${qa(b,c.id)}${[b.followup,...(b.extraFollowups||[])].map((f,j)=>qa(f,c.id+'-f'+(j+1),true)).join('')}<section class="review-controls" aria-label="리뷰 선택">${[['focus','집중'],['hold','보류'],['exclude','제외']].map(([value,label])=>`<button data-review="${value}" aria-pressed="${reviews[c.id]?.status===value}">${label}</button>`).join('')}<label>연습 메모<textarea data-review-note aria-label="연습 메모" maxlength="3000" placeholder="더 깊게 볼 내용, 실제 사례, 제외 이유">${safe(reviews[c.id]?.note||'')}</textarea></label></section><details class="technical-notes"><summary>이력 연결 · 검증 범위</summary><p>${safe(language==='ko'?b.bridgeKo:b.bridgeEn)}</p><p>${safe(language==='ko'?b.scopeKo:b.scopeEn)}</p></details></div></article>`;
 for(const word of $('cards').querySelectorAll('[data-word]'))word.tabIndex=0;
 $('position').textContent=`${deck==='core'?'V6.0 전체':deck==='ceo-core'?'CEO 후속 핵심 25':topics.find(t=>t.id===deck)?.[language==='ko'?'ko':'en']} · ${index+1} / ${questions.length}`;$('questionPicker').value=c.id;$('previous').disabled=$('next').disabled=false;
 for(const button of $('questionButtons').querySelectorAll('[data-select]')){if(button.dataset.select===c.id)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');}
 $('questionButtons').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
 history.replaceState(null,'','#'+c.id);if(focus)$('cards').querySelector('.card-body').focus({preventScroll:true});
}
function refresh(preferredId){questions=deckCards.filter(c=>(deck==='core'||(deck==='ceo-core'?CEO_CORE_IDS.includes(c.id):c.topic===deck))&&(reviewFilter==='all'||reviews[c.id]?.status===reviewFilter));const found=questions.findIndex(c=>c.id===preferredId);index=found>=0?found:Math.min(index,Math.max(0,questions.length-1));
 $('questionPicker').innerHTML=questions.map((c,i)=>`<option value="${c.id}">${String(i+1).padStart(2,'0')} · ${safe(title(c))}</option>`).join('');$('questionCount').textContent=questions.length;
 $('questionButtons').innerHTML=questions.map((c,i)=>`<button class="question-button" data-select="${c.id}" title="${safe(title(c))}" aria-label="${i+1}. ${safe(title(c))}"><span class="nav-number">${String(i+1).padStart(2,'0')}</span><span class="nav-question" lang="${language==='ko'?'ko':'en'}">${safe(title(c))}</span></button>`).join('');render();}
function go(next){if(!questions.length)return;index=((next%questions.length)+questions.length)%questions.length;render({focus:true});}
$('previous').onclick=()=>go(index-1);$('next').onclick=()=>go(index+1);
$('questionButtons').onclick=e=>{const button=e.target.closest('[data-select]');if(button)go(questions.findIndex(c=>c.id===button.dataset.select));};
$('questionPicker').onchange=e=>go(questions.findIndex(c=>c.id===e.target.value));
$('deck').onchange=e=>{deck=e.target.value;index=0;refresh();};
$('language').onchange=e=>{const id=questions[index]?.id;language=e.target.value;try{localStorage.setItem('ben-cue-v6-language',language);}catch{}refresh(id);};
$('reviewFilter').onchange=e=>{reviewFilter=e.target.value;index=0;refresh();};
$('cards').addEventListener('click',e=>{const word=e.target.closest('[data-word]');if(word){if(e.detail>0&&window.getSelection()?.toString())return;const selected=toggleOverride(overrides,word.dataset.word,word.dataset.baseline==='true');word.classList.toggle('intent-keyword',selected);word.setAttribute('aria-pressed',String(selected));word.title=selected?'중요 키워드 해제':'중요 키워드 지정';try{localStorage.setItem(STORAGE_KEY,JSON.stringify(overrides));$('keywordHelp').textContent='단어 클릭·탭: 강조/해제 · 이 브라우저에 저장됨';}catch{$('keywordHelp').textContent='강조가 변경됐지만 저장하지 못했습니다.';}return;}
 const button=e.target.closest('[data-review]');if(!button)return;const id=questions[index].id;reviews[id]={status:reviews[id]?.status===button.dataset.review?'':button.dataset.review,note:reviews[id]?.note||''};saveReviews();for(const b of $('cards').querySelectorAll('[data-review]'))b.setAttribute('aria-pressed',String(b.dataset.review===reviews[id].status));if(reviewFilter!=='all')refresh();});
$('cards').addEventListener('input',e=>{if(!e.target.matches('[data-review-note]'))return;const id=questions[index].id;reviews[id]={status:reviews[id]?.status||'',note:e.target.value.slice(0,3000)};saveReviews();});
$('cards').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-word]')){e.preventDefault();e.target.click();}});
document.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const target=e.target instanceof Element?e.target:null;
 if(document.querySelector('dialog[open]')||target?.isContentEditable||target?.closest('select,input,textarea,[role="textbox"]'))return;
 e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1));
});
// Optional horizontal swipe changes the one active card; vertical reading remains native.
let touchStart=null;
$('cards').addEventListener('touchstart',e=>{if(e.touches.length!==1||e.target.closest('button,a,input,textarea,summary,.visual-figure,[data-word]'))return;touchStart={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
$('cards').addEventListener('touchend',e=>{if(!touchStart)return;const start=touchStart;touchStart=null;const t=e.changedTouches[0];if(t&&Math.abs(t.clientX-start.x)>65&&Math.abs(t.clientX-start.x)>Math.abs(t.clientY-start.y)*1.5)go(index+(t.clientX<start.x?1:-1));},{passive:true});
$('cards').addEventListener('touchcancel',()=>touchStart=null,{passive:true});
$('exportReview').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(reviewExport(reviews,deckCards),null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='BEN-V6.0-review.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('deck').innerHTML='<option value="core">전체 100문답 / All topics</option><option value="ceo-core">CEO 후속 · 핵심 25문답</option>'+topics.map(t=>`<option value="${t.id}">${safe(t.ko)} / ${safe(t.en)}</option>`).join('');$('language').value=language;
initVisuals();reviewSummary();refresh(location.hash.slice(1));
if('serviceWorker'in navigator)navigator.serviceWorker.register('../../sw.js?v=20261208-ceo').catch(()=>{});
