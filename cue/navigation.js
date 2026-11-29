const topics=[
 ['CEO45','CEO46','CEO14','CEO47','CEO48','CEO9','CEO10','CEO52'],
 ['CEO49','CEO50','CEO17','CEO51','CEO18','CEO16','CEO11'],
 ['CEO5','CEO6','CEO7','CEO8','CEO12','CEO13','CEO15','CEO19','CEO21','CEO22'],
 ['CEO1','CEO2','CEO3','CEO4','CEO20','CEO23','CEO24','CEO52'],
 ['CEO25','CEO26','CEO27','CEO28','CEO29','CEO30','CEO31','CEO32','CEO33','CEO34','CEO35','CEO36'],
 ['CEO37','CEO38','CEO39','CEO40','CEO41','CEO42','CEO43','CEO44']
];
export function questionDeck(cards,deck){return cards.filter(c=>deck==='core'?c.ceoCore:deck==='technical'?['ben-technical','project-technical'].includes(c.ceoTrack):true).sort((a,b)=>a.practiceOrder-b.practiceOrder);}
export function relatedQuestions(cards,id){
 const i=cards.findIndex(c=>c.id===id);if(i<0)return [];
 const result=[],seen=new Set(),add=(card,label)=>{if(card&&!seen.has(card.id)){seen.add(card.id);result.push({card,label});}};
 add(cards[i-1],'이전 질문');add(cards[i],'현재 질문');add(cards[i+1],'다음 질문');
 const groups=topics.filter(group=>group.includes(id));
 const candidates=cards.map((card,index)=>({card,index,score:groups.filter(group=>group.includes(card.id)).length})).filter(x=>x.score&&!seen.has(x.card.id)).sort((a,b)=>b.score-a.score||Math.abs(a.index-i)-Math.abs(b.index-i));
 for(const x of candidates.slice(0,3))add(x.card,'연관 질문');
 return result;
}
