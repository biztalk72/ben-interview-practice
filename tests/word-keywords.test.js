import test from 'node:test';
import assert from 'node:assert/strict';
import {content} from '../cue/v3/content.js';
import {wordTokens,toggleOverride,interactiveHighlight,loadOverrides} from '../cue/v3/word-keywords.js';
const decode=s=>s.replace(/<[^>]*>/g,'').replace(/&(amp|lt|gt|quot|#39);/g,(_,n)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'"}[n]));
test('word highlighting preserves exact text, punctuation, line breaks and HTML escaping for all V3 pairs',()=>{
 for(const [key,p] of Object.entries(content))for(const [id,b] of [[key,p],[key+'-f1',p.followup]])for(const lang of ['en','ko'])for(const kind of ['question','answer']){const text=b[kind==='question'?(lang==='en'?'questionEn':'questionKo'):lang];assert.equal(decode(interactiveHighlight(text,id,lang,kind)),text);assert.ok(wordTokens(text,id,lang,kind).length>0);}
 const sample=`I'm checking 7.45 million, 150,000 documents & <script>alert("x")</script>.\n한국어 차폐.`;
 const html=interactiveHighlight(sample,'CEO21','en');assert.equal(decode(html),sample);assert.ok(!html.includes('<script>'));assert.ok(wordTokens(sample,'CEO21','en').some(t=>t.text==='7.45'));
});
test('new keywords and curated keywords toggle both ways and survive a JSON storage round trip',()=>{
 for(const selected of [true,false]){const overrides=loadOverrides(null),token=wordTokens(content.CEO1.en,'CEO1','en').find(t=>t.selected===selected);assert.ok(token);assert.equal(toggleOverride(overrides,token.id,token.baseline),!selected);const reloaded=loadOverrides(JSON.stringify(overrides));assert.equal(wordTokens(content.CEO1.en,'CEO1','en','answer',reloaded).find(t=>t.id===token.id).selected,!selected);assert.equal(toggleOverride(reloaded,token.id,token.baseline),selected);assert.equal(Object.keys(reloaded).length,0);}
});
test('manual changes stay scoped to one occurrence, question/answer, language and Q&A',()=>{
 const text='the team and the team',overrides=loadOverrides(null),tokens=wordTokens(text,'CEO1','en'),token=tokens[0];toggleOverride(overrides,token.id,token.baseline);assert.equal(wordTokens(text,'CEO1','en','answer',overrides)[0].selected,true);assert.equal(wordTokens(text,'CEO1','en','answer',overrides)[3].selected,false);
 for(const [id,lang,kind] of [['CEO2','en','answer'],['CEO1-f1','en','answer'],['CEO1','en','question'],['CEO1','ko','answer']])assert.equal(wordTokens(text,id,lang,kind,overrides)[0].selected,false);
 assert.equal(wordTokens('New wording','CEO1','en','answer',overrides)[0].selected,false);
});
test('invalid storage safely falls back without executable or prototype fields',()=>{
 for(const raw of ['invalid','null','[]','42','{"__proto__":true}','{"bad":false}'])assert.deepEqual(Object.keys(loadOverrides(raw)),[]);
 const t=wordTokens('test','CEO1','en')[0];assert.deepEqual(Object.keys(loadOverrides(JSON.stringify({[t.id]:'false'}))),[]);
});
