import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {content,keywords,extraCards} from '../cue/v3/content.js';
import {keywordSpans,highlight} from '../cue/v3/highlights.js';
import {practiceAnswer} from '../focus.js';
import {questionDeck} from '../cue/navigation.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const original=JSON.parse(read('answers.json')).answers,cards=JSON.parse(read('content.json')).cards;
const ids=[1,2,4,45,47,5,6,8,9,10,49,50,17,51,18,16,11,12,13,14,46,15,21,23,24].map(x=>'CEO'+x);
const pairs=Object.entries(content).flatMap(([id,b])=>[{key:id,...b},{key:id+'-f1',...b.followup}]);
const decode=s=>s.replace(/<strong class="intent-keyword">(.*?)<\/strong>/gs,'$1').replace(/&(amp|lt|gt|quot|#39);/g,(_,n)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'"}[n]));
test('V3 rewrites every question and answer in the core deck without changing source Korean or follow-up selection',()=>{
 assert.deepEqual(Object.keys(content),[...ids,'CEO53']);assert.equal(pairs.length,52);assert.equal(Object.keys(keywords).length,52);
 for(const id of ids){const b=content[id],c=cards.find(x=>x.id===id),f=original[id].followups[c.coreFollowupIndex];assert.equal(b.ko,original[id].ko);assert.equal(b.followup.ko,f.ko);assert.equal(b.followup.questionKo,f.questionKo);assert.notEqual(b.en,original[id].en);assert.notEqual(b.followup.en,f.en);assert.ok(b.en.includes('\n\n'));
 const view=practiceAnswer({...c,coreFollowupIndex:0},{en:b.en,ko:b.ko,followups:[b.followup]});assert.equal(view.followups.length,1);assert.equal(view.followups[0].en,b.followup.en);}
});
test('all curated bilingual phrases render exactly once without overlapping or changing the plain text',()=>{
 for(const p of pairs)for(const kind of ['question','answer'])for(const lang of ['en','ko']){const text=p[kind==='question'?(lang==='en'?'questionEn':'questionKo'):lang],terms=keywords[p.key][kind][lang],spans=keywordSpans(text,p.key,lang,kind);assert.equal(spans.length,terms.length,`${p.key}/${kind}/${lang}`);assert.equal(decode(highlight(text,p.key,lang,kind)),text);if(lang==='en'&&kind==='answer'){assert.ok(terms.length>=4,p.key);assert.ok(spans.reduce((n,s)=>n+s.end-s.start,0)/text.length<.42,p.key);}}
 assert.equal(decode(highlight('<script>x</script> & "hi"','unknown','en')),'<script>x</script> & "hi"');assert.equal(keywordSpans('business prioritiesXYZ','CEO1','en').length,0);
});
test('speaking answers use manageable chunks and preserve the material experience qualifications',()=>{
 for(const b of Object.values(content)){assert.ok(b.en.split(/\s+/).length<190);assert.ok(b.followup.en.split(/\s+/).length<75);}
 assert.match(content.CEO5.en,/around 200 people across digital transformation, data and IT/);assert.match(content.CEO5.followup.en,/isn't my direct-report count/);assert.match(content.CEO5.en,/45 percent/);assert.match(content.CEO51.en,/150,000 documents/);assert.match(content.CEO51.en,/65%/);assert.match(content.CEO51.en,/wouldn't present it as proof of revenue growth/);
 const incident=content.CEO21.en;assert.match(incident,/about four days/);assert.match(incident,/daily business impact/);assert.match(incident,/KRW 10 billion/);assert.match(incident,/USD 7.45 million/);assert.match(incident,/not a confirmed cumulative loss/);assert.match(incident,/plant Level 2, where frontline data is collected/);assert.match(incident,/can't identify a specific wrong decision/);assert.match(content.CEO16.en,/haven't owned a production voice or avatar platform/);
});
test('V3 isolates legacy answer edits and caches every new module; V1 and V2 link to V3',()=>{
 const app=read('cue/v3/app.js'),html=read('cue/v3/index.html'),sw=read('sw.js');assert.ok(!app.includes("getItem('ben-practice-v1')"));assert.ok(app.includes('Object.hasOwn(content,c.id)'));assert.ok(app.includes('coreFollowupIndex:0'));assert.ok(!html.includes('value="technical"'));assert.ok(!html.includes('value="all"'));
 for(const name of ['app.js','style.css','carousel-state.js','content.js','highlights.js'])assert.ok(sw.includes("'"+name+"'"));for(const version of ['cue','cue/v2']){assert.ok(read(version+'/index.html').includes('id="versionThree"'));assert.ok(read(version+'/app.js').includes("$('versionThree').href="));}
});

test('V3 adds the closing as visible question 26 without changing the shared core-25 deck',()=>{
 const deck=questionDeck([...cards,...extraCards].filter(c=>Object.hasOwn(content,c.id)),'core');
 assert.equal(deck.length,26);assert.equal(deck.at(-1).id,'CEO53');assert.equal(deck.at(-1).practiceOrder,26);assert.equal(questionDeck(cards,'core').length,25);assert.ok(!cards.some(c=>c.id==='CEO53'));
 assert.match(content.CEO53.en,/business priorities, product judgement and hands-on execution/);assert.match(content.CEO53.en,/customer commitments/);assert.match(content.CEO53.en,/Thank you for your time\./);assert.match(content.CEO53.ko,/시간 내주셔서 감사합니다/);assert.match(content.CEO53.followup.en,/take responsibility/);
 assert.ok(read('cue/v3/app.js').includes('[...c.cards,...extraCards]'));assert.ok(read('cue/v3/index.html').includes('26문답'));
});
