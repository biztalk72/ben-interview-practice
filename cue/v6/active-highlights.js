import {keywords} from './active-deck.js?v=20261208-ceo';
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const escapeRegExp=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
export function keywordSpans(text,key,language,kind='answer'){
 text=String(text??'');const spans=[];
 for(const phrase of (keywords[key]?.[kind]?.[language]||[])){
  const pattern=escapeRegExp(phrase),re=new RegExp(language==='en'?`(?<![\\p{L}\\p{N}])${pattern}(?![\\p{L}\\p{N}])`:pattern,'iu'),match=re.exec(text);
  if(match){const start=match.index,end=start+match[0].length;if(!spans.some(s=>start<s.end&&end>s.start))spans.push({start,end,text:match[0]});}
 }
 return spans.sort((a,b)=>a.start-b.start);
}
export function highlight(text,key,language,kind='answer'){
 text=String(text??'');let html='',cursor=0;
 for(const span of keywordSpans(text,key,language,kind)){html+=escapeHTML(text.slice(cursor,span.start))+`<strong class="intent-keyword">${escapeHTML(text.slice(span.start,span.end))}</strong>`;cursor=span.end;}
 return html+escapeHTML(text.slice(cursor));
}
