// The underlying answer bank remains intact; focused CEO cards show one chosen follow-up.
export function practiceAnswer(card,base){
 if(!card?.ceoCore||!Number.isInteger(card.coreFollowupIndex)||!base)return base;
 if(base.focusedFor===card.id)return base;
 const i=card.coreFollowupIndex,f=base.followups?.[i];
 return {...base,focusedFor:card.id,followups:f?[{...f,emphasisKey:`${card.id}-f${i+1}`}]:[]};
}
