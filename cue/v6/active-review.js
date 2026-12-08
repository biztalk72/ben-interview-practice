import {reviewExport as historicalExport} from '../v6.2/review.js?v=20261207-60';
export {REVIEW_KEY,loadReview} from '../v6.2/review.js?v=20261207-60';
export const reviewExport=(records,cards)=>({...historicalExport(records,cards),version:'V6.0',purpose:'CEO-debrief-informed technical interview preparation; user review records retained'});
