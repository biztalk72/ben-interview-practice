import {keywordSpans} from './active-highlights.js?v=20261208-ceo';
export const STORAGE_KEY='ben-cue-v6-word-keywords-v1';
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Each occurrence belongs to its exact Q&A, language and text position.
export function loadOverrides(raw){
 const result=Object.create(null);
 try{const parsed=JSON.parse(raw||'{}');if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))return result;
 for(const [id,value] of Object.entries(parsed)){if(typeof value!=='boolean')continue;try{const p=JSON.parse(id);if(Array.isArray(p)&&p.length===6&&/^V6-\d{2,3}(?:-f[1-3])?$/.test(p[0])&&['en','ko'].includes(p[1])&&['question','answer'].includes(p[2])&&Number.isSafeInteger(p[3])&&p[3]>=0&&Number.isSafeInteger(p[4])&&p[4]>p[3]&&typeof p[5]==='string'&&p[5].length===p[4]-p[3])result[id]=value;}catch{}}
 }catch{}return result;
}
export function wordTokens(text,key,language,kind='answer',overrides={}){
 text=String(text??'');const spans=keywordSpans(text,key,language,kind);
 return [...text.matchAll(/[\p{L}\p{N}]+(?:['’.,\-][\p{L}\p{N}]+)*%?/gu)].map(m=>{
  const start=m.index,end=start+m[0].length,id=JSON.stringify([key,language,kind,start,end,m[0]]),baseline=spans.some(s=>start<s.end&&end>s.start);
  return {id,start,end,text:m[0],baseline,selected:Object.hasOwn(overrides,id)?overrides[id]:baseline};
 });
}
export function toggleOverride(overrides,id,baseline){
 const selected=!(Object.hasOwn(overrides,id)?overrides[id]:baseline);
 if(selected===baseline)delete overrides[id];else overrides[id]=selected;
 return selected;
}
export function interactiveHighlight(text,key,language,kind='answer',overrides={}){
 text=String(text??'');let html='',cursor=0;
 for(const token of wordTokens(text,key,language,kind,overrides)){
  html+=escapeHTML(text.slice(cursor,token.start))+`<span role="button" tabindex="-1" class="keyword-word${token.selected?' intent-keyword':''}" aria-pressed="${token.selected}" title="${token.selected?'중요 키워드 해제':'중요 키워드 지정'}" data-word="${escapeHTML(token.id)}" data-baseline="${token.baseline}">${escapeHTML(token.text)}</span>`;cursor=token.end;
 }
 return html+escapeHTML(text.slice(cursor));
}
