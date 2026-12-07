export const REVIEW_KEY='ben-tech-v6-review-v1';
export const statuses=['focus','hold','exclude'];
export function loadReview(raw,ids){const out=Object.create(null);try{const p=JSON.parse(raw||'{}');for(const id of ids){const r=p?.[id];if(!r||typeof r!=='object')continue;out[id]={status:statuses.includes(r.status)?r.status:'',note:typeof r.note==='string'?r.note.slice(0,3000):''};}}catch{}return out;}
export function reviewExport(records,cards){return {version:'V6.2',purpose:'First interactive scope review for V6.5; no automatic publication',exportedAt:new Date().toISOString(),questions:cards.map(c=>({id:c.id,topic:c.topic,questionEn:c.questionEn,questionKo:c.questionKo,status:records[c.id]?.status||'',note:records[c.id]?.note||''}))};}
