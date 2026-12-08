// Historical banks stay immutable. This overlay applies the candidate's CEO debrief.
import * as selected from '../v6.2/content.js?v=20261208-ceo';
import * as historical from './content.js?v=20261208-ceo';
import {revisions} from './ceo-review.js?v=20261208-ceo';
export const CEO_CORE_IDS=['V6-108','V6-02','V6-06','V6-07','V6-10','V6-105','V6-107','V6-42','V6-03','V6-36','V6-26','V6-50','V6-57','V6-58','V6-59','V6-80','V6-49','V6-35','V6-39','V6-40','V6-16','V6-25','V6-22','V6-01','V6-04'];
export const DEFERRED_IDS=['V6-74','V6-76'];
export const topics=selected.topics;
export const REVIEW_IDS=selected.REVIEW_IDS;
export const sources={...selected.sources,'ceo-interview':{title:'CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)',url:'https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview'},'candidate-resume':{title:'Candidate-supplied English resume (2026-11) · attribution checked against the supplied file',url:'https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#evidence'},'aws-wellarchitected':{title:'AWS · Well-Architected Framework',url:'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html'}};
const restored=['V6-03','V6-58'].map(id=>({id,topic:'production',subtopic:'commercial-delivery',practiceOrder:0,...historical.content[id]}));
const list=[...selected.deckCards.filter(c=>!DEFERRED_IDS.includes(c.id)),...restored];
const priority=new Map(CEO_CORE_IDS.map((id,i)=>[id,i+1]));
list.sort((a,b)=>(priority.get(a.id)||1000)-(priority.get(b.id)||1000)||(a.practiceOrder||999)-(b.practiceOrder||999));
export const content=Object.fromEntries(list.map(c=>{const base=selected.content[c.id]||historical.content[c.id],r=revisions[c.id];return [c.id,{...base,...r,topic:c.id==='V6-03'||c.id==='V6-58'?'production':c.topic,scopeEn:r?'Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.':base.scopeEn,scopeKo:r?'지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.':base.scopeKo}];}));
export const deckCards=list.map((c,i)=>({...c,topic:content[c.id].topic,questionEn:content[c.id].questionEn,questionKo:content[c.id].questionKo,title:content[c.id].questionEn,practiceOrder:i+1,ceoPriority:priority.get(c.id)||null}));
export const keywords={...selected.keywords};
const domain=['AI','ELM','Cataneo','MCP','API','API-first','RAG','LLM','SFT','LoRA','QLoRA','idempotency','authority','permissions','workflow','owner','baseline','pilot','release','adoption','rework','support','cost','accepted','evidence','integration','contract','recovery','small','four','production','scope','validate','value','risk','team','customer','AI','ELM','Cataneo','연동','계약','권한','근거','기준선','파일럿','출시','운영','담당','책임','비용','수용','재작업','복구','멱등','검증','데이터','작은','4명','상용','원장','제품','고객'];
for(const [id,r] of Object.entries(revisions))for(const [key,b] of [[id,r],[id+'-f1',r.followup],...(r.extraFollowups||[]).map((f,i)=>[id+'-f'+(i+2),f])]){keywords[key]={question:{},answer:{}};for(const lang of ['en','ko'])for(const kind of ['question','answer']){const text=b[kind==='question'?(lang==='en'?'questionEn':'questionKo'):lang];keywords[key][kind][lang]=[...new Set(domain)].filter(w=>lang==='en'?new RegExp('(^|[^a-z])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z]|$)','i').test(text):text.includes(w)).slice(0,kind==='question'?7:11);}}
