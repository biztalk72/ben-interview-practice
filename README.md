# BEN Interview Practice

A responsive Korean/English interview practice app for desktop and mobile. Independent preparation material, not an official BEN product. The five-stage sequence is a preparation simulation inferred from a supplied job description.

## Features

The original HR, five-stage, technical, STAR, pressure, cue-card and guide categories are available in a desktop sidebar and a mobile category drawer. The content is a separate question card, answer card and 1–3 follow-up Q&A cards. A folded question list remains available within each category. Language display can be Korean, English, or both. Timer, notes, STAR and evidence are folded away. **전체 영어 질답 듣기** plays all 132 paired cards and their 164 follow-up pairs; **현재 라운드 듣기** plays the current filtered selection. Guides and cue cards are outside the full dialogue playlist. Device-local English edits are used; outdated English is explicitly counted and excluded until regenerated. Pause/stop controls stay visible at the bottom.

- First interview: November 23, 2026, HR Director. Dedicated culture-fit, size, technology, motivation and logistics deck; stage-by-stage preparation roadmap.
- 23 early-round questions integrated from the supplied Interview Complete PDF, with 11 candidate questions and 3 closing scripts; existing five-stage, ELM, pressure, STAR, cue-card and preparation materials remain accessible.
- 132 substantive Korean/English model-answer pairs shown before coaching notes.
- Editable paired answers with debounced bidirectional Korean/English translation, last-edit-wins protection, stale-target detection, and bounded undo history.
- Search, favorites, practiced markers, answer hiding, 60/90/120-second timer, and personal notes.
- English neural TTS with Kokoro (default), six US/UK voices, and optional browser voices. Korean uses browser TTS. Voice/rate selection, pause/resume/stop, repeat, continuous playback.
- Device-local progress and both edited languages with JSON backup/import; no account, analytics, or server-side storage.
- Installable manifest and service-worker offline reading after initial online load.
- Static study and browser TTS have no CDN dependency. Neural TTS and optional local translation download model/runtime assets; no API key is required.

## Cue-card versions

- `cue/`: V1 study layout; `cue/v2/`: V2 carousel with a vertical question index.
- `cue/v3/`: a separate carousel with 26 English/Korean questions and answers plus 26 representative follow-ups (the original core 25, followed by a strengths-led closing and thank-you card). English aims for natural C1–C2 executive speech, with short speaking paragraphs. Main answers are generally 97–114 words; the incident answer retains additional factual context.
- V3 uses explicit intent phrases in questions and decision/action/evidence phrases in answers, in bold burgundy. Main English answers highlight roughly 17–28% of characters. Korean meaning is retained and highlighting expanded. This is editorial language targeting, not a formal CEFR assessment.
- In V3, click/tap a word in a main or follow-up question/answer to toggle its burgundy keyword emphasis, including preselected keywords. Enter/Space works on focused words. Changes persist in this browser only, per occurrence, Q&A and language; dragging and selecting text do not mark words. Storage failures are reported in the footer.
- V3 keeps an independent language preference and uses its authored answers, so saved V1/V2 edits cannot silently replace the new English. V1/V2 answers and saved records remain available in those versions. Version links preserve the selected core question.

## V4 JD / Specialty revision (2026-11-30)

`cue/v4/` contains 26 revised bilingual main Q&As and 26 follow-ups, based on the supplied Director of Engineering JD and the candidate's resume/portfolio. It emphasizes software leadership, production AI integration, enterprise deployment, global peer collaboration, direct customer engagement and reusable enablement. AI/ML, QA, Product and Customer Success retain their own leadership. Questions cover customer-facing time allocation (to be agreed, not an invented historical percentage), escalation, real-time SLOs, release operations and commercialization. Samyang MVP/design work is distinguished from EdenTnS production deployments; unknown ELM internals, GPU configurations and tuning runs are not asserted.

V4 has its own language and clicked-keyword storage; V3 selections remain in V3. The authored bilingual PDF is available from the V4 header. Its default highlights match V4's curated phrases; browser-local word edits are separate.

## Run locally

```sh
python3 -m http.server 4173
```

Open http://localhost:4173. Use HTTPS or localhost for service workers. A direct `file://` open cannot load the JSON/module reliably.

## Publish

GitHub Pages: deploy `main` branch, `/` root. All asset links are relative and work under `/ben-interview-practice/`.

## TTS and storage limits

English defaults to Kokoro-82M v1.0 q8 via kokoro-js 1.2.1 in a Web Worker. First use downloads roughly 100 MB from Hugging Face plus the ONNX runtime (Transformers.js 3.5.1) from jsDelivr. Inference runs locally; answer text is not sent to a TTS server. Settings offer Heart, Bella, Michael, Fenrir, Emma and George, with a preview button. Browser TTS remains selectable and Korean uses browser TTS. Browser voices depend on OS/browser installation; some may use the OS vendor's network service. Mobile playback requires a user gesture and may pause on screen lock or app switching. Offline reading is separate from offline voice availability. Device-local records do not sync automatically: export a backup, transfer it, and import on another device. Import merges known card records and replaces values for matching IDs.

## Content

Source preparation material reviewed on 2026-11-20. Examples must be checked against the candidate's actual experience. Company technology claims are distinguished from proposed system designs and unpublished details. Original resumes, portfolio PDFs, contact details, and local attachment paths are not included.

## Third-party license

`vendor/marked.js` — Marked 17.0.5, MIT; see `vendor/MARKED-LICENSE.md`.

## Automatic bidirectional updates

Press **자동번역 켜기** once. Supported desktop browsers use their built-in Translator API. Other browsers use a module Web Worker with Transformers.js 3.8.1, ONNX Runtime WASM (one thread), and `Xenova/opus-mt-ko-en` q8, revision `d9fa1ac6008242100fecb4fff9b0a5917a1be81f`. First model/runtime download is roughly 150 MB; the app does not download weights until translation is requested. The model is retrieved from Hugging Face and the WASM binary from jsDelivr. Translation inference runs locally; answer text is not posted to a translation server. Device RAM, browser support and network policy may limit initialization; existing answers are retained on failure. Physical iOS/Android devices have not been verified.

For English-to-Korean fallback, the app uses `noticemkjung/opus-mt-tc-big-en-ko-ONNX` q8 at `aea67600956847d47609f96b364f33a734007d50`. That conversion omits tokenizer assets. Local tokenizer JSON preserves the original English SentencePiece source IDs and scores, appends EOS, and decodes using the separate Korean target vocabulary. Using one shared ID map produced invalid repetition in browser QA; source IDs are regression-tested against the original SentencePiece model. See `vendor/EN-KO-TOKENIZER-NOTICE.md`. Only one translation direction's WASM pipeline is retained at a time to reduce memory use. Model downloads can be several hundred MB for the reverse direction.

After a 1.2-second typing pause, enabled translation refreshes the opposite language from whichever language was last edited. It is machine translation, not interview-coach rewriting, and terms, numbers and pronouns require review. The curated initial pairs are authored separately. The target language is marked outdated until updated and its TTS is blocked until synchronized. Every manual edit advances a revision, so old translation responses cannot overwrite later edits in either language. Generated results do not trigger reverse translation, avoiding feedback loops.

Edits remain private to local browser storage; they are not pushed to the public GitHub repo. Export/import backs up both languages and history. Returning to the model answer or restoring the previous revision is supported.

### Tests

```sh
npm test
npm run check
```

Tests cover paired-answer coverage, stale-response rejection, concurrent manual edits, history, backup compatibility and model-context chunking. Browser QA also exercises actual native and WASM translation and responsive editing.

### Translation references

- https://developer.chrome.com/docs/ai/translator-api
- https://huggingface.co/docs/transformers.js
- https://huggingface.co/Xenova/opus-mt-ko-en
- `vendor/transformers.min.js`: Transformers.js 3.8.1, Apache-2.0; see `vendor/TRANSFORMERS-LICENSE`.

### Neural TTS references and license

- https://github.com/hexgrad/kokoro/tree/main/kokoro.js
- https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX
- `vendor/kokoro.web.js`: kokoro-js 1.2.1, Apache-2.0; see `vendor/KOKORO-LICENSE`. Bundled dependencies retain their embedded license notices.
- English-to-Korean base model: https://huggingface.co/Helsinki-NLP/opus-mt-tc-big-en-ko (CC-BY-4.0).

### Source integration (2026-11-23)

The supplied 17-page Interview Complete PDF contributes 23 mapped early-round answers, their bilingual follow-ups, 11 candidate questions with candidate follow-through (not invented interviewer responses), and 3 closing statements. Existing card IDs are reused where questions overlap so personal records survive the update. Metrics keep their original definitions: the roughly 200-person organization includes DT/data/IT; processing success is not model accuracy; design completion is not full production rollout. Career-transition and personnel examples remain drafts to verify before use. The original PDF and local attachment paths are not published.

Browser QA verifies native translation in both directions, the separate-tokenizer WASM English→Korean path, real Kokoro audio output, responsive layouts, voice selection persistence and playlist sequencing. Physical mobile-device performance and uninterrupted playback while the screen is locked are not established.

The sidebar opens with all 23 PDF early-round questions as numbered direct links. Selecting one opens its question/answer/follow-up cards immediately. English is the initial display language (a one-time preference migration), and English comes before Korean in bilingual answers and follow-ups. The other categories remain available below the PDF question list.

### CEO focus (2026-11-25)

CEO preparation adds 24 bilingual question/answer cards with 49 follow-up pairs, cue cards inside coaching details, a preparation map and bilingual questions to ask the CEO. CEO cards are directly selectable at the top of the sidebar, have a dedicated English playlist and lead the full English playlist. Historical HR/PDF materials remain available. A root visit moves to the CEO deck once, while explicit deep links and personal edits are preserved.

The scenarios discuss proposed leadership actions and are not statements about BEN's internal staffing or organization. Private interview comments are not published. Past achievements are kept separate from proposed plans; headcount scope, processing success and production boundaries retain their definitions. CEO21 now uses an anonymized candidate-reported steel-plant network incident. Approximate interruption duration, daily business impact and shielding changes come from the candidate; pre-change approval authority, the full failure propagation, cumulative loss and recurrence are not asserted. USD is an illustrative conversion using the 2026-11-20 H.10 reference rate, not incident-date FX or independently verified accounting loss.

Company context checked on 2026-11-25: the official leadership page and the official second-quarter 2026 update, linked inside CEOGUIDE1. Possible CEO interests are preparation inferences, not a confirmed interview agenda or reporting structure.

Speech and translation chunking preserve decimal numbers, abbreviations and version strings; a complete-playlist regression checks that no words disappear before TTS.

CEO21 reflects the candidate clarification: no particular wrong decision is identified; the regret concerns the depth of implementation-detail coverage within the limited turnaround window. Recovery actions remain historical, while earlier planning of critical checks is a proposed improvement.

## 2026-11-27 CEO technical expansion

CEO preparation now includes 44 bilingual main answers and 89 follow-up pairs, plus four guides. CEO25–36 cover ELM, MYDAS integration, API/MCP boundaries, transactional safety, RAG/tuning, agents, evaluation, inference cost and voice. CEO37–44 cover Samyang and EdenTnS, IDP, ontology retrieval, LoRA/QLoRA, H100 reference serving, proof-based processing and multi-turn/multi-chat state.

The sidebar retains direct selection for all 44 CEO and 23 earlier-round questions. Separate technical and project practice buttons select 12- and 8-question decks; “현재 라운드 듣기” plays the selected deck. The complete CEO PDF is linked from the main screen under `documents/`.

Project facts follow the supplied resume and portfolio. Samyang's research tool is an MVP and its data platform reached architecture-design completion; EdenTnS IDP is in customer production. DocuOps/H100 and LoRA/QLoRA are reference architecture and experiment discussions, not claims of a verified GPU configuration or completed tuning run. “Proof-based” denotes inspectable evidence and validation, not mathematical proof. ELM internals, MYDAS interfaces and proposed pilot designs are distinguished from public product descriptions. Existing personal edits and the corrected CEO21 incident account are preserved.

## 2026-11-27 card layout restored

Restored the expanded question/answer/follow-up cards. Removed paragraph accordions, expand/collapse-all controls and breadcrumbs. Kept top and bottom previous/next question controls with deck-aware page counts and boundary states. Answer content, editing, translation and audio remain unchanged.

## 2026-11-29 CEO leadership, culture and product focus

The default CEO deck now prioritizes 32 leadership, culture, CEO-partnership and product questions. Eight bilingual questions (CEO45–52) and sixteen follow-up pairs were added. The introduction now leads with customer outcomes and team leadership. All 20 technical questions remain available in a separate supplemental sidebar section, collapsed by default. The main CEO audio button plays the 32-question core; the complete English playlist keeps core questions before technical supplements.

`ceoCore` and `practiceOrder` define membership and order while preserving stable IDs, saved edits and the corrected CEO21 incident account. The first root visit after this update focuses on the core deck; explicit hashes remain authoritative. The site retains expanded Q&A cards and previous/next buttons without breadcrumbs or expand/collapse controls. The new PDF presents the core 32 first and the technical 20 as supplemental chapters. Culture and product questions are preparation scenarios, not a confirmed BEN evaluation rubric or description of internal culture.

## Cue-card website — centered question families

The standalone `cue/` experience displays one question family at the center: main question and answer, followed by its complete follow-up questions and answers on the same card. It no longer uses a vertical feed or modal. The central stage is a horizontally scrollable, snapping card carousel; adjacent cards remain visible as previews. A vertical question-button rail stays on the right (number buttons on mobile). Selecting any question or horizontally swiping the stage updates the central card, current position and active navigation button.

A separate horizontal preview rail includes the previous/current/next question plus up to three curated topic links within the current deck. Related previews include both question and a short answer preview. The core 32, technical 20 and all-52 decks, English/Korean/bilingual modes and private saved main-answer edits remain available. Old follow-up deep links resolve to their parent card and the corresponding follow-up section. No breadcrumbs or expand/collapse controls were added.

## Cue-card versions

The established centered-family layout remains V1 at `cue/`. V2 at `cue/v2/` is a separate cover-flow carousel: the full active question family is centered, adjacent cards are scaled and rotated previews, and pointer dragging, touch swipes, horizontal trackpad gestures, arrows, pagination dots and a direct question picker navigate cyclically. No automatic playback is used. Each active card retains its full answer and follow-ups with internal vertical scrolling. V1 and V2 have reciprocal links that preserve the current question ID and share the same data, language preference and private main-answer edits. Reduced-motion preferences disable visual transitions.

V2 also includes V1's right-side vertical question index. Question buttons, carousel gestures, arrows, pagination dots and the direct picker share the same selection state. The index follows deck/language changes, keeps the active question visible, and becomes a compact numbered rail on mobile.

## CEO final-round focus — 25 questions and intent keywords

The default deck now contains 25 main questions and one selected follow-up per question, centered on the judgement a product-minded CEO might assess in a later/final Director of Software Engineering round. Overlapping early-hours, title, generic technical and repeat case questions were removed from the default practice sequence. The complete source bank remains available as archived material; technical browsing still contains the original 20 technical/project questions.

`coreFollowupIndex` and the idempotent `practiceAnswer` view select a representative follow-up without rewriting the source answer bank or the candidate's saved edits. Core English listening follows the same 25+25 selection. `keyword-data.js` stores manually selected question-intent and answer-response phrases for all 50 focused Q&A pairs in both languages. `keywords.js` safely escapes text and wraps only the first occurrence of each curated phrase in burgundy bold markup. It does not infer or color generic words across unrelated questions. Updated personal answers are highlighted only where those curated expressions still occur. Text, financial definitions, translation input and speech content remain plain and unchanged.

## V5 keyword cloud

`cue/v5/` keeps V4's 26 bilingual question families and carousel, with smaller sentence text and at most three question/five answer recall words highlighted by default. A bilingual cloud provides one direct target per question; the active cloud term, right index and carousel stay synchronized. Clicked words use separate V5 browser storage. The PDF button opens the existing V4 content PDF.

V5 update (2026-12-02): card 26 closing uses cream, and CEO question cards 24/27 use blue with explicit labels. The final card contains the three approved B2 candidate questions and their follow-ups in English/Korean; it does not invent CEO answers. The header opens the updated V5 PDF, including the same questions and color distinction. Existing keyword selections remain device-local.

## V6 technical first review (2026-12-06)

`cue/v6/` provides 60 bilingual main Q&As and 60 follow-ups across 12 topics: BEN/ELM, Cataneo/media integration, LLM fundamentals, RAG, in-house model adaptation, inference/GPU/cost, agents/context, production evaluation, legacy/data, software/platform, security/voice, and team/experience. Twenty prior technical cards were rechecked and forty theory/design cards added. Designs and unknown ELM, GPU and training details remain separate from actual candidate experience. Cataneo product pages and the issuer's 2026-11-30 announcement inform the product context; links are available per card.

The candidate can mark focus/hold/exclude and add notes per card, filter the deck, and export a versioned JSON review. Review and keyword state stay in this browser, independently from prior versions. Exported review or selected card IDs can be supplied to prepare V6.5; V6.5 is not automatically generated or published. The bilingual Markdown study document is linked in the header.


### V6.1 Visual technical practice

`cue/v6.1/` preserves the 60 V6 bilingual answers and adds 12 Q&As on the AI software stack, agent design, ML, Kubernetes, Kubeflow and YOLO. Every card has a bilingual conceptual SVG, opt-in step playback, an SVG download and an enlarged drawing canvas (mouse/touch, undo, clear, hide reference). Drawings persist in the current tab only. V6 review and keyword storage are shared for the unchanged IDs; V6.1 exports all 72 review records for the later V6.5 scope review. Diagrams are illustrative; BEN internals and unconfirmed project/tool adoption are not asserted. YOLO imagery is synthetic. Reduced-motion users retain static step highlighting.


### V6.2 Focused Technical 100 (2026-12-07)

`cue/v6.2/` selects 100 complete bilingual main/follow-up Q&As from a 120-candidate pool. The four tracks are AI software stack (34), AI production (35), LLM fine-tuning (15), and legacy/media integration (16). Docker, ML/DL, Kubernetes and AWS/GCP are explained within these workflows. The 20 deferred candidates and selection reasons are retained in `documents/authoring/BEN_V6.2_Candidate_Pool_120_KO_EN.json`. Existing V6/V6.1 remain available.

Every selected card has bilingual SVG downloads, typed and labeled graph edges, source links, design notes and an enlarged drawing dialog with zoom. Eighty-six maps are technical reference schematics; fourteen are decision maps rather than invented runtime topologies. Official Kubernetes, GKE, MLOps and AWS Feature Store diagrams can be compared through publisher-hosted originals. `cue/v6.2/references.html` groups the user-provided repositories and records source/selection scope; stars and update timestamps are not repeated as current facts. Shared review storage loads all 120 candidate IDs so saving this narrower selection does not discard deferred V6.1 notes; exports contain the selected 100. Keyword storage supports three-digit IDs. Drawings are per-tab and are cleared by refresh.


### Unified V6.0 reader (2026-12-07)

`cue/v6/` is the canonical V6.0 entry point for the selected 100 cards. `cue/v6.0/`, `cue/v6.1/` and `cue/v6.2/` redirect to it while preserving question hashes. Historical data modules remain immutable backing banks so imports, annotation offsets and stored review IDs remain compatible. The header has one V6 version. The keyword cloud, adjacent-card carousel previews and dot strip are removed. One card fills the available viewport with internal vertical scrolling; the right question index, language/topic/review filters, previous/next navigation, keyword toggles and whiteboard remain. Each main and follow-up Q&A has a visible reference list beneath it. Reference lists use the corresponding authored card sources; follow-ups inherit parent sources when a separate list is not authored. Review exports are labeled V6.0.

### CEO debrief overlay (2026-12-08)

The canonical V6.0 reader incorporates the candidate-supplied CEO summary through a separate 17-Q&A revision overlay. The source is a recollection, not a verified transcript or official corporate disclosure. The 100-card count and storage IDs remain stable. Commercialization (`V6-03`) and lean-team delivery (`V6-58`) return; GQA (`V6-74`) and speculative decoding (`V6-76`) remain in the historical banks as deferred advanced material. The first 25 cards and an optional CEO-core filter emphasize product integration, business evidence, operating ownership and global hub delivery. Four extra pressure follow-ups cover SI versus product evidence, current-employer strategy, existing specialists and direct-customer allocation.

`ceo-briefing.html` separates reported discussion, inference and a conditional 30/60/90-day proposal, with a download and questions to clarify the next round. The supplied resume was checked for the CDNetworks/Quantil cross-regional attribution; that experience is not reassigned to EdenTnS. Main and follow-up references link the debrief or career evidence where appropriate. All current diagrams are exported to `cue/v6/diagrams/` and reflect revised titles and source notes; the hub, commercialization and economics maps are updated. Keyboard navigation, the right index, single-card layout, review notes and clicked-keyword storage remain available. The published deck remains V6.0, not V6.5.
