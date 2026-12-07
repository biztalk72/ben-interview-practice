# BEN Technical Interview V6.0 · Focused 100 · KO / EN

Updated: 2026-12-07 (KST).

120 complete bilingual candidates → 100 main question/answer cards, each with one follow-up question and answer.

Four priorities: AI software stack; AI production; LLM fine-tuning; legacy/media integration. Docker, Kubernetes, ML/DL and AWS/GCP are connected to those priorities.

Original reference schematics distinguish data, control, artifacts, failure/recovery and decision edges. Numbers guide explanation rather than runtime chronology. Vendor sources do not establish BEN internals or unconfirmed candidate experience.

## AI 소프트웨어 스택 / AI software stack · 34

### 1. How would you explain ELM technically, and why should a customer pay for it? (V6-01)

BEN publicly describes ELM as proprietary engagement technology, without enough detail to identify a particular foundation-model architecture. I would separate the underlying model from the retrieval, interaction, governance and application layers. The customer value should be a dependable business outcome: for example, a supported answer or a controlled step in an existing workflow. I would first ask which capabilities BEN owns, which depend on partners, and where customer evidence shows an advantage. Then I would compare the full workflow against a simpler baseline, measuring completion, errors, latency and cost. I would describe the value using those results, rather than assume that a proprietary name proves technical superiority.

**ELM을 기술적으로 어떻게 설명하고, 고객은 무엇에 비용을 지불해야 하나요?**

공개 자료에서 BEN은 ELM을 독점 인게이지먼트 기술로 설명하지만, 특정 기반 모델의 내부 구조를 판단할 만큼 세부 정보를 공개하지는 않습니다. 저는 기반 모델과 검색, 상호작용, 거버넌스, 애플리케이션 계층을 구분하겠습니다. 고객이 구매할 가치는 근거 있는 답변이나 기존 업무의 통제된 실행처럼 신뢰할 수 있는 업무 결과여야 합니다. 먼저 BEN이 직접 보유한 역량, 파트너에 의존하는 부분, 고객 검증에서 드러난 강점을 확인하겠습니다. 이후 더 단순한 기준 시스템과 업무 전체를 비교해 완료율, 오류, 지연과 비용을 측정하고, 독점 명칭 자체보다 그 결과로 가치를 설명하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-01.svg)

**Follow-up: Is ELM a replacement for a general-purpose LLM?**

I cannot establish that from the public description. I would ask how ELM uses or supplies language models and which parts of the stack are proprietary. That distinction affects the roadmap, licensing, evaluation and deployment choices.

**후속 질문: ELM은 범용 LLM의 대체재인가요?**

공개 설명만으로는 단정할 수 없습니다. ELM이 언어 모델을 어떻게 사용하거나 제공하는지, 어느 계층이 독자 기술인지 묻겠습니다. 이 구분에 따라 로드맵, 라이선스, 평가와 배포 선택이 달라집니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect enterprise product and production-AI experience; verify ELM internals and current contracts.
  기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [BEN announcement: MYDAS on Oracle Cloud Marketplace (2026-11-30)](https://www.prnewswire.com/news-releases/brand-engagement-networks-cataneo-mydas-platform-now-available-on-oracle-cloud-marketplace-302952325.html)

### 2. What would you inspect first before changing our AI platform? (V6-02)

I would begin with one important customer journey and follow a real request through the system. I would inspect the data sources, permission checks, model and prompt versions, retrieval results, tool calls and operational traces. I would also reproduce the current evaluation and understand its failure cases. Within an initial two-week discovery period, my proposed output would be a dependency map, a repeatable baseline and a small improvement experiment, not an immediate rewrite. If the main problem is stale data or an unreliable integration, changing the model may add cost without solving it. I would agree with Product and the CEO on the customer problem and the evidence needed for the next investment.

**AI 플랫폼을 바꾸기 전에 무엇부터 확인하겠습니까?**

중요한 고객 여정 하나를 정하고 실제 요청이 시스템을 통과하는 과정을 추적하겠습니다. 데이터 출처, 권한 검사, 모델·프롬프트 버전, 검색 결과, 도구 호출과 운영 추적 기록을 확인하겠습니다. 현재 평가를 재현하고 실패 유형도 파악하겠습니다. 초기 2주 탐색의 제안 산출물은 의존성 지도, 반복 가능한 기준 평가와 작은 개선 실험입니다. 핵심 문제가 오래된 데이터나 불안정한 연동이라면 모델 교체는 문제 해결 없이 비용만 늘릴 수 있습니다. Product와 CEO와 함께 해결할 고객 문제와 다음 투자에 필요한 증거를 합의하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-02.svg)

**Follow-up: We do not have good traces. Do you stop delivery?**

I would instrument a narrow path while maintaining the current service. Request IDs, stage timings, errors and tool outcomes are a useful starting point. Sensitive content should be redacted. The first goal is enough visibility to make the next change safely.

**후속 질문: 추적 기록이 부족하면 전달을 중단합니까?**

현재 서비스를 유지하면서 좁은 경로에 관측 기능을 추가하겠습니다. 요청 ID, 단계별 시간, 오류와 도구 실행 결과부터 수집하고 민감 내용은 가리겠습니다. 다음 변경을 안전하게 판단할 정도의 가시성이 우선입니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect enterprise product and production-AI experience; verify ELM internals and current contracts.
  기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [BEN announcement: MYDAS on Oracle Cloud Marketplace (2026-11-30)](https://www.prnewswire.com/news-releases/brand-engagement-networks-cataneo-mydas-platform-now-available-on-oracle-cloud-marketplace-302952325.html)

### 3. How would you benchmark ELM against an external model? (V6-04)

I'd compare complete workflows on the same permitted data and representative tasks. I'd separate model quality from retrieval, tooling and user-interface effects. The scorecard would include accepted task completion, unsupported claims, action correctness, latency and cost per accepted outcome. I'd hold the evaluation set out from tuning, review difficult cases with domain users and record model, prompt and data versions. A proprietary label alone isn't evidence of superiority.

**ELM과 외부 모델을 어떻게 비교하겠습니까?**

동일한 허용 데이터와 대표 작업으로 전체 업무 흐름을 비교하겠습니다. 모델 품질과 검색·도구·화면의 효과를 분리하고 수용된 작업 완료, 근거 없는 주장, 실행 정확성, 지연과 수용 결과당 비용을 보겠습니다. 평가셋은 튜닝에서 분리하고 도메인 사용자와 어려운 사례를 검토하며 모델·프롬프트·데이터 버전을 기록하겠습니다. 독점 명칭 자체가 우수성의 근거는 아닙니다.

![Reference schematic](../cue/v6.2/diagrams/V6-04.svg)

**Follow-up: What if a public benchmark favours ELM?**

It is useful evidence for the tested task, not proof of customer value. I would check task relevance, leakage, operating cost and uncertainty, then validate the customer workflow.

**후속 질문: 공개 벤치마크에서 ELM이 우세하면 충분합니까?**

시험한 작업의 근거이지 고객 가치의 증명은 아닙니다. 작업 적합성, 누출, 운영 비용과 불확실성을 검토한 뒤 고객 업무에서 검증하겠습니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect enterprise product and production-AI experience; verify ELM internals and current contracts.
  기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [BEN announcement: MYDAS on Oracle Cloud Marketplace (2026-11-30)](https://www.prnewswire.com/news-releases/brand-engagement-networks-cataneo-mydas-platform-now-available-on-oracle-cloud-marketplace-302952325.html), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217)

### 4. Explain a transformer and autoregressive generation. (V6-11)

A transformer uses attention and feed-forward layers to build context-dependent representations. A decoder-only autoregressive model predicts a distribution for the next token from preceding tokens, then repeats. Attention links relevant positions; positional information represents order. Training prediction and production behaviour are different concerns: next-token likelihood alone does not establish factual truth or safe tool use. I would evaluate the task around the model, not just its architecture.

**트랜스포머와 자기회귀 생성을 설명해 주세요.**

트랜스포머는 어텐션과 피드포워드 층으로 맥락에 따른 표현을 만듭니다. 디코더 자기회귀 모델은 앞선 토큰에서 다음 토큰의 분포를 예측하고 반복합니다. 어텐션은 관련 위치를 연결하고 위치 정보는 순서를 표현합니다. 다음 토큰 가능성만으로 사실성이나 안전한 도구 실행이 보장되지는 않으므로 모델 구조뿐 아니라 실제 작업을 평가하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-11.svg)

**Follow-up: Is attention an explanation of why an answer is true?**

No. Attention weights describe an internal computation, not verified evidence or a complete causal explanation. I would require source support and task-level checks.

**후속 질문: 어텐션이 답변의 진실성을 설명합니까?**

아닙니다. 어텐션 가중치는 내부 계산이지 검증된 근거나 완전한 인과 설명은 아닙니다. 출처와 작업 수준의 검증이 필요합니다.

**Whiteboard / 도해 포인트**

- Canonical teaching view; modern decoder variants differ in norm and position encoding.
  학습용 대표 구조이며 현대 디코더의 정규화·위치 인코딩은 모델마다 다릅니다.
- Attention = softmax((QKᵀ / √dₖ) + mask)V; a token mask is not tenant authorization.
  어텐션 식의 토큰 마스크는 테넌트 권한 검증이 아닙니다.
- Expand first: one block, then cache reuse, then the application trust boundary.
  먼저 블록 하나를 그리고 캐시 재사용·애플리케이션 신뢰 경계로 확장하세요.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Attention Is All You Need · original paper](https://arxiv.org/abs/1706.03762), [Attention Is All You Need](https://arxiv.org/abs/1706.03762)

### 5. What does the training loss tell you, and what does it miss? (V6-14)

Cross-entropy measures how well predicted token probabilities fit target sequences. A lower training loss may reflect useful learning, memorization or leakage. I would inspect held-out loss, data quality and task outcomes together. For enterprise products, field correctness, grounded answers, action validity and user acceptance need separate measures. A model can become better at imitating text while still failing the customer workflow.

**학습 loss로 무엇을 알 수 있고 무엇은 알 수 없습니까?**

교차 엔트로피는 예측 토큰 확률이 정답 시퀀스에 얼마나 맞는지 측정합니다. 낮은 학습 loss는 학습·암기·누출을 모두 반영할 수 있어 분리 평가 loss, 데이터 품질과 작업 결과를 함께 보겠습니다. 기업용 제품은 필드 정확성·근거 답변·실행 타당성·사용자 수용을 별도로 측정해야 합니다. 문장 모방이 좋아져도 고객 업무에는 실패할 수 있습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-14.svg)

**Follow-up: Would you ship the checkpoint with the lowest loss?**

Only if held-out task quality, safety, latency and cost also meet the release criteria. The selection rule should be agreed before comparing candidates.

**후속 질문: loss가 가장 낮은 체크포인트를 출시합니까?**

분리된 작업 품질·안전·지연·비용도 출시 기준을 만족할 때입니다. 후보를 비교하기 전에 선정 규칙을 합의해야 합니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Theory and design discussion, not a claim of personally training a foundation model.
  모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Hugging Face / Text generation](https://huggingface.co/docs/transformers/en/llm_tutorial)

### 6. Is a larger context window a replacement for retrieval? (V6-15)

Not in every workflow. A larger window can include more material but adds cost and may not make the model use the right evidence. Retrieval supports selection, freshness and permission boundaries when designed properly. I would compare long-context, retrieval and hybrid designs on representative tasks, including missing evidence and conflicting versions. The goal is an accepted answer at a sustainable cost, not maximum tokens.

**큰 context window가 검색을 대체합니까?**

항상 그렇지는 않습니다. 큰 문맥은 더 많은 자료를 담지만 비용이 늘고 올바른 근거 사용을 보장하지 않습니다. 잘 설계한 검색은 선택·최신성·권한 경계를 지원합니다. 근거 누락과 버전 충돌을 포함한 대표 작업에서 긴 문맥·검색·혼합 구조를 비교하겠습니다. 목표는 토큰 최대화가 아니라 지속 가능한 비용의 수용 답변입니다.

![Reference schematic](../cue/v6.2/diagrams/V6-15.svg)

**Follow-up: What would you test first?**

Evidence recall, source correctness and answer quality as relevant material moves through the context, followed by latency and cost under realistic load.

**후속 질문: 무엇을 먼저 시험합니까?**

관련 자료의 문맥 내 위치를 바꾸며 근거 회수·출처 정확성·답변 품질을 보고 실제 부하의 지연·비용을 측정하겠습니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Theory and design discussion, not a claim of personally training a foundation model.
  모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

### 7. When would you use RAG, fine-tuning, and live tools in ELM? (V6-16)

I would classify the problem first. Changing knowledge with a need for provenance points toward retrieval. Current inventory, prices and account state require authoritative live queries. Repeated failures in task behavior or output format may justify fine-tuning after a prompting baseline. These mechanisms can coexist, but I would not train changing commercial facts into a model and expect reliable freshness. For each failure, I would ask whether the evidence was missing, retrieved incorrectly, interpreted incorrectly or acted on incorrectly. That diagnosis tells us whether to improve ingestion, retrieval, the model, validation or integration. The best architecture is the smallest one that meets the agreed task requirements.

**ELM에서 RAG, 미세조정과 실시간 도구를 언제 사용하겠습니까?**

먼저 문제를 분류하겠습니다. 지식이 바뀌고 출처가 필요하면 검색을 검토하고, 현재 재고·가격·계정 상태는 기준 시스템의 실시간 조회를 사용하겠습니다. 반복되는 업무 행동이나 출력 형식 문제가 있다면 프롬프트 기준선 이후 미세조정을 검토하겠습니다. 세 방식은 함께 쓸 수 있지만 계속 바뀌는 영업 사실을 모델에 학습시켜 최신성을 기대하지는 않겠습니다. 실패할 때 근거가 없었는지, 잘못 검색했는지, 해석이나 실행에서 틀렸는지 나누겠습니다. 그래야 수집, 검색, 모델, 검증과 연동 중 개선할 지점을 찾을 수 있습니다. 합의한 업무 요건을 만족하는 최소한의 구조를 선택하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-16.svg)

**Follow-up: Why not fine-tune all customer documents?**

It would complicate deletion, updates, permissions and customer separation, while still not guaranteeing accurate recall. I would separate knowledge access from behavior adaptation and require explicit data rights and a measurable benefit before training.

**후속 질문: 고객 문서를 모두 미세조정에 넣으면 안 됩니까?**

삭제, 업데이트, 권한과 고객 분리가 복잡해지고 정확한 기억도 보장되지 않습니다. 지식 접근과 행동 적응을 분리하고 학습 데이터의 이용 권한과 측정 가능한 효과를 확인한 뒤 학습하겠습니다.

**Whiteboard / 도해 포인트**

- These are alternatives chosen by failure mechanism, not mandatory stages in a pipeline.
  실패 원인별 대안이며 모두 거쳐야 하는 처리 단계가 아닙니다.
- Use an agent only when variable planning earns its extra risk and operating cost.
  가변 계획이 추가 위험·운영 비용을 정당화할 때 에이전트를 사용합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

### 8. How does ontology-backed retrieval improve on a vector database alone? (V6-17)

My EdenTnS work combines domain ontology with vector retrieval so that relationships between documents can influence search. The recorded scope includes an IDP module, similar systems completed for two local governments and an energy data-governance multi-agent initiative still in progress. Conceptually, vector search finds semantic similarity, while explicit entities and relationships can constrain or expand a query around a project, organization or document relationship. I would explain the advantage with a concrete query and a baseline comparison, not assume that a graph always improves retrieval. Source version, access rights and evidence links remain essential. I would avoid claiming a particular graph database, ranking formula or improvement percentage unless I can substantiate it.

**온톨로지 결합 검색은 벡터 DB만 사용하는 것과 어떻게 다릅니까?**

EdenTnS에서는 도메인 온톨로지와 벡터 검색을 결합해 문서 간 관계가 검색에 반영되도록 했습니다. 기록된 범위는 IDP 내부 모듈, 지자체 2곳의 유사 시스템 구축 완료, 진행 중인 에너지 데이터 거버넌스 멀티에이전트 과제입니다. 개념적으로 벡터 검색은 의미 유사도를 찾고 명시적인 개체·관계는 사업, 조직이나 문서 관계를 기준으로 질의를 제한하거나 확장할 수 있습니다. 그래프가 항상 유리하다고 가정하기보다 구체 질의와 기준 검색 비교로 설명하겠습니다. 원문 버전, 권한과 근거 연결은 여전히 필요하며, 입증할 수 없는 그래프 DB명·랭킹 식·개선율은 주장하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-17.svg)

**Follow-up: Give me a concrete retrieval example.**

For an illustrative IDP query, a user might ask for the amendment connected to a particular contract. Similar wording alone may retrieve the original contract or another client’s version. An authorized entity relationship plus version and date filters can narrow the candidate evidence before ranking.

**후속 질문: 구체적인 검색 예시를 들어 주세요.**

설명용 IDP 예시로 특정 계약에 연결된 변경 문서를 찾는 요청이 있습니다. 유사 문구만으로는 원계약이나 다른 고객 버전이 나올 수 있습니다. 권한이 있는 개체 관계와 버전·날짜 필터로 후보 근거를 좁힌 후 랭킹할 수 있습니다.

**Whiteboard / 도해 포인트**

- Ingestion is asynchronous; a query does not parse every source document again.
  수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다.
- Filter before exposing context; use current authority for sensitive decisions.
  문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다.
- For ontology questions, add entity relationships alongside lexical and vector indexes.
  온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401), [AWS · Bedrock overview](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

### 9. How would you design chunking and hybrid retrieval? (V6-18)

I'd preserve document structure, tables, headings and stable source identifiers. Chunk size and overlap would be tested against the real questions, not fixed by habit. Lexical retrieval helps exact codes and names; dense retrieval helps semantic matches. I would combine candidates, deduplicate, rerank where it helps and pass only permitted evidence to generation. Evaluation should isolate retrieval recall from answer quality so we can locate the failure.

**청킹과 하이브리드 검색을 어떻게 설계합니까?**

문서 구조·표·제목과 안정적인 출처 ID를 보존하겠습니다. 청크 크기와 중첩은 습관으로 정하지 않고 실제 질문으로 시험합니다. 어휘 검색은 코드·이름, 밀집 검색은 의미 연결에 유리합니다. 후보 결합·중복 제거·필요한 재순위화를 거쳐 허용 근거만 생성에 전달하고 검색 회수와 답변 품질을 분리 평가하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-18.svg)

**Follow-up: Why not retrieve more chunks every time?**

More context can add noise, latency and conflicting evidence. I would measure marginal value and use relevance thresholds or abstention rather than fill the window.

**후속 질문: 항상 더 많은 청크를 가져오면 안 됩니까?**

잡음·지연·근거 충돌이 늘 수 있습니다. 추가 가치와 관련성을 측정하고 문맥을 채우기보다 임계값과 답변 보류를 쓰겠습니다.

**Whiteboard / 도해 포인트**

- Ingestion is asynchronous; a query does not parse every source document again.
  수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다.
- Filter before exposing context; use current authority for sensitive decisions.
  문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다.
- For ontology questions, add entity relationships alongside lexical and vector indexes.
  온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401), [AWS · Bedrock overview](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217)

### 10. How would you stop RAG from leaking tenant data? (V6-19)

Authorization must constrain retrieval before evidence reaches the model. I would attach tenant and document permissions to indexed content, enforce them in the retrieval path and revalidate source access when serving references. Caches, rerankers, logs and evaluation datasets must preserve the same boundary. I would test negative cases explicitly: a relevant document that the user is not allowed to see must not appear in context or citations.

**RAG의 고객 간 데이터 누출을 어떻게 막습니까?**

근거가 모델에 닿기 전에 권한으로 검색을 제한해야 합니다. 색인에 고객·문서 권한을 붙이고 검색 경로에서 강제하며 출처 제공 때도 접근을 재확인하겠습니다. 캐시·재순위화·로그·평가 데이터에도 같은 경계가 필요합니다. 관련성이 높아도 권한 없는 문서는 문맥·인용에 나오지 않는지 부정 사례를 시험하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-19.svg)

**Follow-up: Can a system prompt enforce that boundary?**

It can describe policy, but enforcement belongs in trusted software. The model must never receive data the caller is unauthorized to access.

**후속 질문: 시스템 프롬프트로 권한 경계를 지킬 수 있습니까?**

정책 설명은 가능하지만 강제는 신뢰할 수 있는 소프트웨어가 해야 합니다. 호출자가 권한 없는 데이터를 모델에 전달하면 안 됩니다.

**Whiteboard / 도해 포인트**

- Ingestion is asynchronous; a query does not parse every source document again.
  수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다.
- Filter before exposing context; use current authority for sensitive decisions.
  문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다.
- For ontology questions, add entity relationships alongside lexical and vector indexes.
  온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401), [AWS · Bedrock overview](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 11. How do you evaluate and refresh a RAG system? (V6-20)

I'd maintain versioned questions with expected evidence, accepted answers and permission cases. Retrieval metrics, answer faithfulness, correctness and abstention need separate review. Automated judging helps scale, but I'd calibrate it with human assessments and difficult examples. Updates require versioned documents, incremental indexing, deletion propagation and cache invalidation. I'd compare old and new indexes before promotion and keep a rollback path.

**RAG를 어떻게 평가하고 최신화합니까?**

기대 근거·수용 답변·권한 사례가 있는 질문을 버전 관리하겠습니다. 검색 지표·근거 충실도·정답성·보류 판단을 따로 봅니다. 자동 평가는 사람 평가와 어려운 사례로 보정합니다. 문서 버전·증분 색인·삭제 전파·캐시 무효화가 필요하며 승격 전에 이전 색인과 비교하고 롤백 경로를 유지하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-20.svg)

**Follow-up: Is an LLM judge sufficient for release?**

Not for every risk. I'd check judge bias and disagreements, and keep deterministic checks and human review for material errors or irreversible actions.

**후속 질문: LLM 평가자만으로 출시해도 됩니까?**

모든 위험에 충분하지는 않습니다. 평가자 편향·불일치를 확인하고 중대한 오류나 되돌리기 어려운 실행은 결정적 검증·사람 검토를 유지하겠습니다.

**Whiteboard / 도해 포인트**

- Ingestion is asynchronous; a query does not parse every source document again.
  수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다.
- Filter before exposing context; use current authority for sensitive decisions.
  문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다.
- For ontology questions, add entity relationships alongside lexical and vector indexes.
  온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401), [AWS · Bedrock overview](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

### 12. How would you reduce inference cost without hurting product quality? (V6-26)

I would profile the end-to-end path first: queueing, retrieval, prefill, generation and tool latency. Then I would reduce unnecessary context and repeated calls before changing model size or precision. A smaller model, routing, caching or quantization should earn its place through the same quality evaluation. For serving, batching can improve throughput but may worsen waiting time, so I would test realistic concurrency and tail latency. I would compare cost per accepted task, not only token price or GPU utilization. If a cheaper model increases retries or human review, it may make the product more expensive. I would keep a reliable fallback for cases outside the optimized path.

**제품 품질을 해치지 않고 추론 비용을 어떻게 낮춥니까?**

먼저 대기열, 검색, prefill, 생성과 도구 지연을 포함한 전체 경로를 측정하겠습니다. 모델 크기나 정밀도를 바꾸기 전에 불필요한 문맥과 반복 호출을 줄이겠습니다. 소형 모델, 라우팅, 캐시와 양자화는 동일 품질 평가를 통과할 때 채택하겠습니다. 배칭은 처리량을 늘릴 수 있지만 대기 시간을 악화시킬 수 있으므로 실제 동시성과 꼬리 지연을 시험하겠습니다. 토큰 단가나 GPU 사용률보다 수용된 업무당 비용을 비교하겠습니다. 싼 모델이 재시도와 검토를 늘리면 제품 비용은 오를 수 있습니다. 최적화 경로를 벗어나는 사례에는 신뢰할 수 있는 대체 경로를 두겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-26.svg)

**Follow-up: GPU utilization is low. Should we just increase batching?**

I would first check whether the bottleneck is CPU parsing, I/O, tool calls or demand. Then I would sweep concurrency and batch settings under a latency budget. Utilization is a diagnostic metric, not the customer objective.

**후속 질문: GPU 사용률이 낮으면 배치만 키우면 됩니까?**

CPU 파싱, 입출력, 도구 호출이나 수요가 병목인지 먼저 보겠습니다. 이후 지연 예산 안에서 동시성과 배치를 바꿔 시험하겠습니다. 사용률은 진단 지표이며 고객 목표 자체는 아닙니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.
  Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [vLLM / Automatic prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)

### 13. How would you run DocuOps on H100 infrastructure? (V6-27)

For DocuOps, I would start with a reference deployment for a proof-oriented document workflow. I would separate document intake and CPU parsing from GPU model work, then connect the stages through durable jobs and bounded queues. I would first confirm the exact H100 configuration, model, context length and concurrency. Memory must cover weights, runtime overhead and the KV cache, with headroom for the workload. I would benchmark realistic documents and burst traffic, measuring accepted documents per hour, tail latency and cost. An H100 does not solve poor parsing, unnecessary model calls or a slow review step.

**H100 기반에서 DocuOps를 어떻게 운영하겠습니까?**

DocuOps는 근거 중심의 문서 업무를 처리하는 참조 배포 구조에서 시작하겠습니다. 문서 접수·CPU 파싱과 GPU 모델 처리를 분리하고 영속 작업과 한도가 있는 대기열로 연결하겠습니다. 먼저 정확한 H100 구성, 모델, 문맥 길이와 동시성을 확인하겠습니다. 가중치, 런타임 오버헤드와 KV 캐시를 포함해 메모리를 산정하고 여유를 두겠습니다. 실제 문서와 집중 유입으로 시간당 수용 문서, 꼬리 지연과 원가를 측정하겠습니다. H100이 파싱 문제, 불필요한 모델 호출이나 검토 병목을 해결해 주지는 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-27.svg)

**Follow-up: How much GPU memory do you need?**

As a rough weight-only estimate, parameters times bytes per parameter is a starting point: a hypothetical eight-billion-parameter BF16 model is about sixteen billion bytes before overhead. KV cache, activations, batch size and runtime allocations are additional. I would measure the actual deployment before committing capacity.

**후속 질문: GPU 메모리는 얼마나 필요합니까?**

대략적인 가중치만 보면 파라미터 수에 파라미터당 바이트를 곱합니다. 예시로 80억 파라미터 BF16 모델은 오버헤드 전 약 160억 바이트입니다. KV 캐시, 활성값, 배치와 런타임 할당은 별도이므로 실제 배포를 측정한 뒤 용량을 약속하겠습니다.

**Whiteboard / 도해 포인트**

- CPU parsing, GPU inference and human review are separate capacity stages.
  CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다.
- An H100 is an optional proposed inference target, not a confirmed deployment count.
  H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다.
- Processing success is not field accuracy; acknowledge only after durable completion.
  처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [vLLM / Automatic prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)

### 14. Explain KV cache and batching in an LLM server. (V6-28)

KV cache retains attention keys and values for preceding tokens so generation avoids recomputing them at every step. It consumes memory as concurrent sequences and context grow. Batching improves resource use but can affect waiting time and fairness. I would benchmark representative prompt and output lengths, arrivals and cancellation. Prefix reuse requires correct isolation and exact compatibility; it is not permission to reuse private context across users.

**LLM 서빙의 KV 캐시와 배칭을 설명해 주세요.**

KV 캐시는 이전 토큰의 어텐션 key·value를 보관해 생성 단계의 반복 계산을 줄입니다. 동시 시퀀스와 문맥이 늘면 메모리도 늘어납니다. 배칭은 자원 활용을 높이지만 대기·공정성에 영향을 줍니다. 실제 입력·출력 길이, 유입과 취소를 시험하고 prefix 재사용에도 격리·호환성을 지켜 사용자 간 비공개 맥락을 섞지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-28.svg)

**Follow-up: Why can throughput improve while user latency gets worse?**

Queueing and batching can increase waiting time even when aggregate token throughput rises. I would inspect per-request latency and tail behaviour, not only total tokens per second.

**후속 질문: 처리량이 늘어도 사용자 지연은 왜 나빠집니까?**

전체 토큰 처리량이 늘어도 큐·배칭 대기가 증가할 수 있습니다. 초당 토큰뿐 아니라 요청별 지연과 꼬리 지연을 보겠습니다.

**Whiteboard / 도해 포인트**

- KV bytes ≈ 2 × layers × tokens × KV heads × head dimension × bytes, summed over sequences.
  KV 바이트는 계층·토큰·KV 헤드·헤드 차원·자료형 바이트에 비례하며 시퀀스별 합산합니다.
- Weights, activations and allocator overhead are additional; throughput and latency are different objectives.
  가중치·활성값·할당 부하는 추가이며 처리량·지연은 다른 목표입니다.
- Speculative sampling needs its acceptance correction; the optional branch is not ordinary decoding.
  추측 샘플링에는 수락 교정이 필요하며 선택 분기는 일반 디코딩과 다릅니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [GQA · original paper](https://arxiv.org/abs/2305.13245), [Speculative decoding · original paper](https://arxiv.org/abs/2211.17192), [vLLM / Automatic prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)

### 15. How would you choose precision and quantization? (V6-29)

I'd compare weight memory, runtime support, task quality and latency on the actual deployment. Lower-bit weights can reduce storage and bandwidth needs, but kernels, hardware and workload determine speed. Numeric extraction, rare terms and long-context tasks need explicit regression checks. I'd separate training-time methods such as QLoRA from serving-time quantization decisions and measure accepted outcomes per cost, not assume fewer bits always win.

**정밀도와 양자화를 어떻게 선택합니까?**

실제 배포에서 가중치 메모리·런타임 지원·작업 품질·지연을 비교하겠습니다. 저비트 가중치는 저장·대역폭을 줄일 수 있지만 속도는 커널·하드웨어·부하에 달려 있습니다. 수치 추출·희귀어·긴 문맥을 회귀 검증하고 QLoRA 같은 학습 방식과 서빙 양자화 선택을 구분해 수용 결과당 비용으로 평가하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-29.svg)

**Follow-up: Does four-bit storage mean four-bit arithmetic everywhere?**

No. Dequantization, compute precision, adapters and runtime allocations can use different representations. I would inspect the supported implementation and measure actual memory.

**후속 질문: 4비트 저장이면 모든 연산이 4비트입니까?**

아닙니다. 역양자화·연산·어댑터·런타임 할당은 다른 표현을 쓸 수 있습니다. 지원 구현을 확인하고 실제 메모리를 측정하겠습니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.
  Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [QLoRA paper](https://arxiv.org/abs/2305.14314), [vLLM / Automatic prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)

### 16. How would you design capacity and admission control? (V6-30)

I'd model workload distributions: prompt length, output length, document pages, OCR needs and burst arrivals. I'd define latency targets, bounded queues, concurrency limits and overload behaviour, then load-test the full pipeline. Monthly document totals are not GPU benchmarks. I'd monitor queue age and work in progress, reserve headroom and define when to defer, reject or route work. Scaling must protect downstream systems as well as inference.

**용량과 유입 제어를 어떻게 설계합니까?**

입력·출력 길이, 문서 페이지, OCR와 집중 유입의 분포를 보겠습니다. 지연 목표·제한 큐·동시성·과부하 동작을 정하고 전체 경로를 부하 시험합니다. 월 문서 합계는 GPU 벤치마크가 아닙니다. 큐 대기와 진행량·여유를 관측하고 지연·거절·라우팅 조건을 정하며 추론뿐 아니라 후단도 보호하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-30.svg)

**Follow-up: Would adding H100s solve the bottleneck?**

Only if GPU capacity is the constraint. Parsing, external APIs, storage or human review may dominate. I would profile the end-to-end workflow first.

**후속 질문: H100을 더 넣으면 병목이 해결됩니까?**

GPU가 제약일 때만 그렇습니다. 파싱·외부 API·저장소·사람 검토가 지배적일 수 있어 전체 경로를 먼저 프로파일링하겠습니다.

**Whiteboard / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

[Official original schematic / 공식 원본](https://kubernetes.io/docs/concepts/architecture/)

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Kubernetes · cluster architecture and schematic](https://kubernetes.io/docs/concepts/architecture/), [Kubernetes · Service](https://kubernetes.io/docs/concepts/services-networking/service/), [Kubernetes · Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/), [Kubernetes · disruptions and PDB limits](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/), [vLLM / Automatic prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)

### 17. Would you start with microservices or a modular monolith? (V6-46)

I'd start from domain boundaries, team capacity, deployment needs and operational cost. A modular monolith can preserve clear interfaces without paying distributed-systems overhead too early. Services are useful when independent scaling, ownership or release needs justify them. I'd avoid splitting shared transactions casually and define contracts and observability before extraction. The right architecture makes changes safer and ownership clearer; service count isn't the success measure.

**마이크로서비스와 모듈러 모놀리스 중 무엇으로 시작합니까?**

도메인 경계·팀 역량·배포 요구·운영 비용에서 출발하겠습니다. 모듈러 모놀리스는 분산 비용을 일찍 지불하지 않고 인터페이스를 분리할 수 있습니다. 독립 확장·책임·릴리스 요구가 정당화할 때 서비스를 나누고 공유 트랜잭션을 쉽게 분할하지 않겠습니다. 변경 안전성과 책임 명확성이 목표이지 서비스 수가 성과는 아닙니다.

![Reference schematic](../cue/v6.2/diagrams/V6-46.svg)

**Follow-up: What would you extract first?**

A bounded capability with clear ownership and a measurable constraint, where the interface and data boundary can be tested. I would compare that against improving the current module.

**후속 질문: 어떤 부분을 먼저 분리합니까?**

책임과 측정 가능한 제약이 분명하고 인터페이스·데이터 경계를 시험할 수 있는 역량입니다. 기존 모듈 개선과 비교하겠습니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.
  CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/), [PostgreSQL / Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

### 18. How do you protect a distributed workflow from partial failure? (V6-47)

I'd define transaction boundaries and business invariants first. Local transactions, idempotent commands, durable state and explicit compensation can support a long-running workflow, but compensation isn't always a true undo. Timeouts need reconciliation, retries need limits and backoff, and dependencies need failure isolation. I would test duplicate, delayed and out-of-order events, including a downstream success whose response is lost.

**분산 업무의 부분 실패를 어떻게 다룹니까?**

트랜잭션 경계와 업무 불변 조건을 먼저 정하겠습니다. 로컬 트랜잭션·멱등 명령·영속 상태·명시적 보상으로 장기 업무를 지원할 수 있지만 보상이 완전한 취소는 아닙니다. timeout에는 대사, 재시도에는 한도·backoff, 의존성에는 격리가 필요합니다. 중복·지연·역순과 성공 응답 유실을 시험하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-47.svg)

**Follow-up: What is the retry storm risk?**

Retries can amplify an overloaded dependency. I would use deadlines, bounded retry budgets, jitter, admission control and a clear owner for recovery.

**후속 질문: 재시도 폭주의 위험은 무엇입니까?**

과부하 후단에 부하를 더할 수 있습니다. 기한·재시도 예산·jitter·유입 제어와 복구 책임자를 두겠습니다.

**Whiteboard / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Samyang store separation is a design explanation; this is not its verified runtime topology.
  삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Apache Kafka · delivery semantics](https://kafka.apache.org/41/design/design/), [Apache Kafka / Design](https://kafka.apache.org/41/design/design/), [PostgreSQL / Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

### 19. What testing strategy would you use for an AI-enabled platform? (V6-48)

I'd combine deterministic unit and integration tests, contract tests at service boundaries, AI evaluation sets and end-to-end customer journeys. I'd isolate nondeterminism so a model change doesn't make all software tests unstable. I'd test data permissions, failed tools, cancellation and degraded operation as well as happy paths. Release criteria would join engineering and QA evidence with Product's acceptance criteria, while keeping each team's ownership explicit.

**AI 플랫폼에 어떤 테스트 전략을 쓰겠습니까?**

단위·통합·서비스 계약 테스트, AI 평가셋과 고객 전체 여정을 결합하겠습니다. 비결정성을 분리해 모델 변경이 소프트웨어 시험 전체를 불안정하게 하지 않게 합니다. 정상 경로 외에 권한·도구 실패·취소·축소 운영도 시험합니다. 개발·QA 근거와 Product 수용 기준을 연결하되 각 팀 책임을 명확히 하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-48.svg)

**Follow-up: Are snapshot tests enough for model output?**

Exact text equality may reject valid variations and miss meaningful errors. I would test structured fields, grounded claims and task outcomes, with calibrated semantic review where needed.

**후속 질문: 모델 출력의 snapshot 비교로 충분합니까?**

문자 일치는 유효한 표현 차이를 거부하고 중요한 오류를 놓칠 수 있습니다. 필드·근거 주장·작업 결과와 필요한 의미 검토를 사용하겠습니다.

**Whiteboard / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html), [AWS Well-Architected · disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

### 20. How would you design an API that an LLM can call safely? (V6-49)

I'd expose narrow typed operations with validated inputs, caller identity, scoped permissions and explicit side effects. Read and write actions should be distinguishable. Writes may need approval, idempotency keys and business-rule checks independent of the model. Responses should separate success, retryable failure and unknown outcome. Tool descriptions improve selection, but authorization and transaction correctness remain server responsibilities.

**LLM이 안전하게 호출할 API를 어떻게 설계합니까?**

검증 입력·호출자 신원·제한 권한·명시적 외부 효과가 있는 작은 연산을 제공하겠습니다. 읽기와 쓰기를 구분하고 쓰기에 승인·멱등 키·모델과 독립된 업무 규칙 검증을 둡니다. 성공·재시도 가능 실패·결과 미확정을 구분하며 도구 설명이 좋아도 권한·거래 정확성은 서버 책임입니다.

![Reference schematic](../cue/v6.2/diagrams/V6-49.svg)

**Follow-up: Is MCP itself an authorization system?**

No. A tool protocol does not replace application authorization or business validation. I would review the actual transport, identity and permission model before exposing tools.

**후속 질문: MCP 자체가 권한 시스템입니까?**

아닙니다. 도구 프로토콜이 애플리케이션 권한·업무 검증을 대체하지 않습니다. 도구를 열기 전에 실제 전송·신원·권한 모델을 확인하겠습니다.

**Whiteboard / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html)

### 21. How would you use SLOs and technical debt to make investment decisions? (V6-50)

I'd define user-visible service objectives and measure where failure or delay affects customer commitments. Technical debt would be prioritized by delivery drag, reliability risk and lifecycle cost, not age alone. I'd compare a targeted repair with replacement and include migration and support effort. A small scorecard should help Product and leadership choose the trade-off; it shouldn't rank individual engineers by activity.

**SLO와 기술 부채로 투자를 어떻게 결정합니까?**

사용자가 체감하는 서비스 목표를 정하고 장애·지연이 고객 약속에 미치는 영향을 보겠습니다. 기술 부채는 나이보다 전달 저하·안정성 위험·생애 비용으로 우선합니다. 표적 개선과 교체를 전환·지원 노력까지 비교하고 작은 성과표로 Product·경영진의 절충을 돕되 개인 활동량 순위로 쓰지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-50.svg)

**Follow-up: Would you set 99.99 percent availability immediately?**

Not without defining the user journey, measurement window and business need. Reliability targets have cost and dependency consequences; I would agree a credible baseline and budget first.

**후속 질문: 가용성 99.99%를 바로 정하겠습니까?**

고객 여정·측정 기간·사업 요구 없이 정하지 않습니다. 신뢰성 목표는 비용·의존성 결과가 있어 기준선과 예산부터 합의하겠습니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.
  CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/)

### 22. How would you draw a production AI software stack? (V6-61)

I'd separate the client and APIs, identity and policy, orchestration, retrieval and operational data, model serving, and infrastructure. Evaluation and observability span those layers. I'd draw trust boundaries and distinguish the software that proposes a result from the service that commits an action. Product requirements determine which components are necessary; a tool list alone isn't an architecture.

**운영 AI 소프트웨어 스택을 어떻게 그리겠습니까?**

클라이언트·API, 신원·정책, 오케스트레이션, 검색·운영 데이터, 모델 서빙과 인프라를 분리하겠습니다. 평가·관측은 여러 계층에 걸칩니다. 신뢰 경계를 그리고 결과 제안과 실행 커밋의 서비스를 구분하겠습니다. 필요한 구성요소는 제품 요구가 결정하며 도구 목록 자체가 아키텍처는 아닙니다.

![Reference schematic](../cue/v6.2/diagrams/V6-61.svg)

**Follow-up: Where would you enforce a customer permission?**

At the trusted API and data-access boundaries, including retrieval and tool execution. A model prompt can describe policy but cannot replace authorization.

**후속 질문: 고객 권한은 어디에서 강제합니까?**

검색과 도구 실행을 포함한 신뢰 API·데이터 접근 경계에서 강제합니다. 프롬프트의 정책 설명이 권한 검증을 대체하지는 않습니다.

**Whiteboard / 도해 포인트**

- Data path, control configuration and artifact distribution are separate edge types.
  요청 데이터·제어 설정·아티팩트 배포를 서로 다른 선으로 표시했습니다.
- Cloud Run, GKE, EKS or managed endpoints are deployment options, not mandatory stages.
  Cloud Run·GKE·EKS·관리형 엔드포인트는 배포 대안이지 필수 처리 단계가 아닙니다.
- IAM and service perimeters complement, not replace, tenant and business checks.
  IAM·서비스 경계는 테넌트·업무 검증을 대체하지 않고 보완합니다.

[Official original schematic / 공식 원본](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture)

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [AWS · Bedrock overview](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [Google Cloud · Cloud Run](https://cloud.google.com/run/docs/overview/what-is-cloud-run), [Google Cloud · GKE cluster architecture](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture), [Google Cloud · VPC Service Controls](https://cloud.google.com/vpc-service-controls/docs/overview), [Google Cloud · workload identity federation](https://cloud.google.com/iam/docs/workload-identity-federation), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/)

### 23. How would you separate the AI control plane and request path? (V6-62)

The request path handles authenticated inference, retrieval and tool execution under a selected configuration. The control plane manages versions, experiments, rollout policy and access configuration. I'd make promotion explicit and keep serving on a tested version if configuration services fail, subject to security policy. Shared telemetry connects the paths without allowing a live experiment to silently alter every production request.

**AI 제어 평면과 요청 처리 경로를 어떻게 구분합니까?**

요청 경로는 선택한 설정으로 인증된 추론·검색·도구 실행을 처리합니다. 제어 평면은 버전·실험·배포 정책·접근 설정을 관리합니다. 승격을 명확히 하고 설정 서비스 장애 때 보안 정책에 따라 검증 버전을 사용하게 하겠습니다. 공통 관측으로 연결하되 실험이 모든 운영 요청을 조용히 바꾸지 않게 합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-62.svg)

**Follow-up: Is the model registry the production service?**

No. It tracks artifacts and metadata; serving loads an approved artifact and handles requests. The release must connect both with a verified version and rollback path.

**후속 질문: 모델 레지스트리가 운영 서빙 서비스입니까?**

아닙니다. 레지스트리는 아티팩트·메타데이터를 추적하고 서빙은 승인된 아티팩트로 요청을 처리합니다. 검증 버전과 롤백 경로로 연결해야 합니다.

**Whiteboard / 도해 포인트**

- Data path, control configuration and artifact distribution are separate edge types.
  요청 데이터·제어 설정·아티팩트 배포를 서로 다른 선으로 표시했습니다.
- Cloud Run, GKE, EKS or managed endpoints are deployment options, not mandatory stages.
  Cloud Run·GKE·EKS·관리형 엔드포인트는 배포 대안이지 필수 처리 단계가 아닙니다.
- IAM and service perimeters complement, not replace, tenant and business checks.
  IAM·서비스 경계는 테넌트·업무 검증을 대체하지 않고 보완합니다.

[Official original schematic / 공식 원본](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture)

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [AWS · Bedrock overview](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [Google Cloud · Cloud Run](https://cloud.google.com/run/docs/overview/what-is-cloud-run), [Google Cloud · GKE cluster architecture](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture), [Google Cloud · VPC Service Controls](https://cloud.google.com/vpc-service-controls/docs/overview), [Google Cloud · workload identity federation](https://cloud.google.com/iam/docs/workload-identity-federation), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/)

### 24. How would you whiteboard the decoder inside an LLM service? (V6-73)

I would draw token embeddings and positional information, then repeated attention and feed-forward blocks with residual connections and normalization. In causal attention, each position can attend only to allowed preceding positions and itself. The attention calculation uses QKᵀ divided by the square root of the key dimension, a mask and softmax, followed by multiplication with V. The final projection gives next-token logits. The original Transformer is encoder-decoder; many language models use a decoder-only variant. Exact normalization order and position encoding depend on the model. I would connect this to context cost, KV-cache memory and inference latency rather than claim that BEN uses a specific architecture.

**LLM 서비스 내부의 디코더를 어떻게 설명하겠습니까?**

토큰 임베딩·위치 정보 뒤에 어텐션과 피드포워드 블록이 반복되고 잔차 연결·정규화가 배치되는 구조를 그리겠습니다. 인과 어텐션에서 각 위치는 허용된 앞선 위치와 자기 자신만 참조합니다. QKᵀ를 키 차원의 제곱근으로 나눈 뒤 마스크·소프트맥스를 적용하고 V를 곱합니다. 최종 투영은 다음 토큰 로짓을 만듭니다. 원 논문은 인코더-디코더 구조이고 많은 언어 모델은 디코더 전용 변형입니다. 정규화 순서와 위치 인코딩은 모델마다 다릅니다. 이를 문맥 비용·KV 캐시 메모리·추론 지연에 연결하되 BEN의 특정 구조를 단정하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-73.svg)

**Follow-up: Why is a causal mask not an authorization boundary?**

It controls which token positions interact, not which customer records the application is allowed to retrieve. Tenant permissions must be enforced before private data enters the context and again at action execution.

**후속 질문: 인과 마스크가 권한 경계가 아닌 이유는 무엇입니까?**

토큰 위치 간 참조를 제한할 뿐 어떤 고객 기록을 검색할 권한이 있는지 판단하지 않습니다. 비공개 데이터를 문맥에 넣기 전과 실제 실행 시 애플리케이션에서 테넌트 권한을 검증해야 합니다.

**Whiteboard / 도해 포인트**

- Canonical teaching view; modern decoder variants differ in norm and position encoding.
  학습용 대표 구조이며 현대 디코더의 정규화·위치 인코딩은 모델마다 다릅니다.
- Attention = softmax((QKᵀ / √dₖ) + mask)V; a token mask is not tenant authorization.
  어텐션 식의 토큰 마스크는 테넌트 권한 검증이 아닙니다.
- Expand first: one block, then cache reuse, then the application trust boundary.
  먼저 블록 하나를 그리고 캐시 재사용·애플리케이션 신뢰 경계로 확장하세요.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Attention Is All You Need · original paper](https://arxiv.org/abs/1706.03762)

### 25. How do MHA, MQA and GQA affect a production LLM server? (V6-74)

Multi-head attention gives each query head its own key and value heads. Multi-query attention shares one KV head across query heads; grouped-query attention shares KV heads within groups. For a conventional cache, KV bytes are approximately 2 × layers × cached tokens × KV heads × head dimension × bytes per element, summed across sequences. This excludes weights, activations and runtime overhead. GQA can reduce cache memory, but changing a trained model is not just a serving flag. I would benchmark actual token lengths, concurrency and quality before choosing a compatible model and serving configuration.

**MHA·MQA·GQA는 운영 LLM 서버에 어떤 영향을 줍니까?**

MHA는 쿼리 헤드마다 별도의 키·값 헤드를 두며 MQA는 하나의 KV 헤드를 공유하고 GQA는 그룹별로 KV 헤드를 공유합니다. 일반적인 캐시의 KV 바이트는 대략 2 × 계층 수 × 캐시 토큰 수 × KV 헤드 수 × 헤드 차원 × 원소당 바이트이며 시퀀스별로 합산합니다. 가중치·활성값·런타임 부하는 별도입니다. GQA는 캐시 메모리를 줄일 수 있지만 학습된 모델을 바꾸는 것이 단순한 서빙 플래그 변경은 아닙니다. 실제 토큰 길이·동시성·품질을 측정해 호환 모델과 서빙 설정을 선택하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-74.svg)

**Follow-up: Would more batching always reduce latency?**

No. Batching can improve throughput while increasing queueing or per-request latency. I would measure time to first token, inter-token latency and admission rejections under a realistic arrival process.

**후속 질문: 배치를 키우면 지연이 항상 줄어듭니까?**

아닙니다. 배칭으로 처리량이 좋아져도 대기와 개별 요청 지연이 증가할 수 있습니다. 실제 유입 패턴에서 첫 토큰 시간·토큰 간 지연·입장 거부를 측정하겠습니다.

**Whiteboard / 도해 포인트**

- KV bytes ≈ 2 × layers × tokens × KV heads × head dimension × bytes, summed over sequences.
  KV 바이트는 계층·토큰·KV 헤드·헤드 차원·자료형 바이트에 비례하며 시퀀스별 합산합니다.
- Weights, activations and allocator overhead are additional; throughput and latency are different objectives.
  가중치·활성값·할당 부하는 추가이며 처리량·지연은 다른 목표입니다.
- Speculative sampling needs its acceptance correction; the optional branch is not ordinary decoding.
  추측 샘플링에는 수락 교정이 필요하며 선택 분기는 일반 디코딩과 다릅니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [GQA · original paper](https://arxiv.org/abs/2305.13245), [Speculative decoding · original paper](https://arxiv.org/abs/2211.17192)

### 26. When would speculative decoding help an AI product? (V6-76)

A cheaper draft model proposes several tokens and the target model verifies them in a batch. An exact speculative-sampling algorithm includes acceptance and correction steps that preserve the target distribution under its assumptions; simply trusting draft tokens does not. The benefit depends on acceptance rate, draft overhead, hardware and workload. It is different from distillation, which trains a student model and may change quality. I would compare end-to-end token latency and cost against ordinary decoding, including low-acceptance and short-response cases, before deploying it.

**추측 디코딩은 언제 AI 제품에 도움이 됩니까?**

더 저렴한 초안 모델이 여러 토큰을 제안하면 목표 모델이 배치로 검증합니다. 정확한 추측 샘플링 알고리즘은 가정하에서 목표 분포를 보존하는 수락·교정 단계를 포함하며 초안 토큰을 그대로 신뢰하는 방식과 다릅니다. 효과는 수락률·초안 생성 부하·하드웨어·업무 패턴에 좌우됩니다. 학생 모델을 학습하고 품질이 달라질 수 있는 증류와도 다릅니다. 수락률이 낮거나 응답이 짧은 경우까지 포함해 일반 디코딩과 전체 지연·비용을 비교한 뒤 도입하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-76.svg)

**Follow-up: Would you promise a fixed speedup?**

No. I would report measured results for the selected models, batch policy and traffic distribution. A slower draft or low acceptance can eliminate the gain.

**후속 질문: 고정된 속도 향상을 약속하겠습니까?**

아닙니다. 선택한 모델·배치 정책·트래픽 분포에서 측정한 결과를 제시하겠습니다. 초안 생성이 느리거나 수락률이 낮으면 이점이 사라질 수 있습니다.

**Whiteboard / 도해 포인트**

- KV bytes ≈ 2 × layers × tokens × KV heads × head dimension × bytes, summed over sequences.
  KV 바이트는 계층·토큰·KV 헤드·헤드 차원·자료형 바이트에 비례하며 시퀀스별 합산합니다.
- Weights, activations and allocator overhead are additional; throughput and latency are different objectives.
  가중치·활성값·할당 부하는 추가이며 처리량·지연은 다른 목표입니다.
- Speculative sampling needs its acceptance correction; the optional branch is not ordinary decoding.
  추측 샘플링에는 수락 교정이 필요하며 선택 분기는 일반 디코딩과 다릅니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [GQA · original paper](https://arxiv.org/abs/2305.13245), [Speculative decoding · original paper](https://arxiv.org/abs/2211.17192)

### 27. What does Docker isolate, and what does it not isolate? (V6-85)

An image packages application files and dependencies; a container is a running isolated process with a writable layer. Linux namespaces provide isolated views and cgroups account for and limit resources. Containers normally share a host kernel, unlike a virtual machine with its own guest kernel. On a Mac, Linux containers generally run inside a Linux virtual machine. That distinction matters for security, GPU access and filesystem performance. I would use an unprivileged runtime configuration and explicit resource limits, and avoid presenting a container boundary as equivalent to a dedicated hardware boundary.

**Docker는 무엇을 격리하고 무엇은 격리하지 않습니까?**

이미지는 애플리케이션 파일·의존성을 담고 컨테이너는 쓰기 계층을 가진 실행 중인 격리 프로세스입니다. 리눅스 네임스페이스는 격리된 뷰를 제공하고 cgroup은 자원을 계측·제한합니다. 컨테이너는 일반적으로 호스트 커널을 공유하며 자체 게스트 커널을 쓰는 VM과 다릅니다. Mac의 리눅스 컨테이너는 보통 리눅스 VM 안에서 실행됩니다. 이 차이는 보안·GPU 접근·파일시스템 성능에 중요합니다. 비특권 실행과 명시적인 자원 제한을 적용하고 컨테이너 경계를 전용 하드웨어 격리와 동일시하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-85.svg)

**Follow-up: If the image works locally, is production reproducibility guaranteed?**

No. Architecture, drivers, external configuration, secrets, mounted data and service dependencies still differ. I would pin the image digest and test the deployment environment.

**후속 질문: 로컬에서 이미지가 실행되면 운영 재현성이 보장됩니까?**

아닙니다. CPU 아키텍처·드라이버·외부 설정·비밀값·마운트 데이터·서비스 의존성이 다를 수 있습니다. 이미지 다이제스트를 고정하고 배포 환경에서 검증하겠습니다.

**Whiteboard / 도해 포인트**

- A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.
  리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다.
- An image does not include the host GPU driver, and a writable layer is not durable storage.
  이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다.
- Image integrity, runtime authorization and model artifact integrity are distinct checks.
  이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Docker · containers and images](https://docs.docker.com/get-started/docker-overview/), [Docker · multi-stage builds](https://docs.docker.com/build/building/multi-stage/), [NVIDIA · Container Toolkit architecture](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/arch-overview.html), [Docker · resource constraints](https://docs.docker.com/engine/containers/resource_constraints/)

### 28. How would you build a reproducible and secure AI service image? (V6-86)

I would pin the base image and dependencies, use a multi-stage build where useful, and keep build tools and secrets out of the runtime layer. I would scan the image, generate an inventory such as an SBOM, and promote the same tested digest across environments. Model weights can be separately versioned artifacts rather than repeatedly baked into a huge image, provided loading, integrity and availability are controlled. The service runs as a non-root user with restricted write paths. A vulnerability scan is one gate, not proof that application permissions or model artifacts are safe.

**재현 가능하고 안전한 AI 서비스 이미지를 어떻게 만들겠습니까?**

기반 이미지·의존성을 고정하고 유효한 경우 멀티스테이지 빌드를 사용해 빌드 도구와 비밀값을 런타임 계층에서 제외하겠습니다. 이미지 스캔·SBOM 같은 구성 목록을 만들고 동일한 검증 다이제스트를 환경 간 승격하겠습니다. 모델 가중치는 로딩·무결성·가용성을 통제한다면 거대한 이미지에 반복 포함하는 대신 별도 버전 아티팩트로 둘 수 있습니다. 서비스는 비루트 사용자와 제한된 쓰기 경로로 실행합니다. 취약점 스캔은 하나의 관문이며 애플리케이션 권한이나 모델 아티팩트의 안전성을 증명하지는 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-86.svg)

**Follow-up: Can a secret copied in an earlier layer be removed safely by deleting it later?**

No. It may remain in image layers or build artifacts. I would use build-secret mechanisms and runtime secret injection, then rotate any exposed credentials.

**후속 질문: 앞 계층에 복사한 비밀값을 뒤에서 지우면 안전합니까?**

아닙니다. 이미지 계층이나 빌드 산출물에 남을 수 있습니다. 빌드 비밀값 전달 기능과 런타임 주입을 사용하고 노출된 자격증명은 교체하겠습니다.

**Whiteboard / 도해 포인트**

- A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.
  리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다.
- An image does not include the host GPU driver, and a writable layer is not durable storage.
  이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다.
- Image integrity, runtime authorization and model artifact integrity are distinct checks.
  이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Docker · containers and images](https://docs.docker.com/get-started/docker-overview/), [Docker · multi-stage builds](https://docs.docker.com/build/building/multi-stage/), [NVIDIA · Container Toolkit architecture](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/arch-overview.html)

### 29. How do networking and storage affect a containerized AI service? (V6-87)

I would distinguish container-local ports from published host ports, and use service discovery instead of assuming localhost means another container. The writable container layer is disposable; persistent data belongs in an appropriate volume or external store. Model artifacts should be versioned and integrity-checked, while caches need quotas and a clear lifecycle. I would test file permissions, concurrent writers and restart behavior. For a multi-instance service, a local volume is not automatically shared durable storage, and persisting a cache does not make it the authoritative database.

**컨테이너 AI 서비스에서 네트워크·스토리지를 어떻게 설계하겠습니까?**

컨테이너 내부 포트와 호스트에 게시한 포트를 구분하고 localhost가 다른 컨테이너라고 가정하지 않고 서비스 디스커버리를 사용하겠습니다. 컨테이너 쓰기 계층은 소모성이고 영속 데이터는 적절한 볼륨·외부 저장소에 둡니다. 모델 아티팩트는 버전·무결성을 검증하고 캐시는 할당량·수명 주기를 정하겠습니다. 파일 권한·동시 쓰기·재시작 동작을 시험합니다. 여러 인스턴스에서 로컬 볼륨이 자동으로 공유 영속 저장소가 되는 것은 아니며 캐시를 영속화해도 권위 있는 원장이 되지는 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-87.svg)

**Follow-up: Why can the service not reach its database through localhost?**

In separate network namespaces, localhost points to the service container itself. I would use the database service name and verify DNS, routes, credentials and access policy.

**후속 질문: 서비스가 localhost로 DB에 접근하지 못하는 이유는 무엇입니까?**

서로 다른 네트워크 네임스페이스에서 localhost는 해당 서비스 컨테이너 자신을 가리킵니다. DB 서비스 이름을 사용하고 DNS·경로·자격증명·접근 정책을 확인하겠습니다.

**Whiteboard / 도해 포인트**

- A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.
  리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다.
- An image does not include the host GPU driver, and a writable layer is not durable storage.
  이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다.
- Image integrity, runtime authorization and model artifact integrity are distinct checks.
  이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Docker · containers and images](https://docs.docker.com/get-started/docker-overview/), [Docker · multi-stage builds](https://docs.docker.com/build/building/multi-stage/), [NVIDIA · Container Toolkit architecture](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/arch-overview.html), [Docker · container networking](https://docs.docker.com/engine/network/), [Docker · volumes](https://docs.docker.com/engine/storage/volumes/)

### 30. How does Kubernetes turn a Deployment into running AI Pods? (V6-89)

I would draw the API server as the control entry point and etcd as cluster-state storage accessed through the API server. Controllers reconcile desired replicas; the scheduler assigns unscheduled Pods to suitable nodes; kubelet uses the container runtime to start and monitor workloads. These are control paths, separate from an inference request flowing through a load balancer, Service data plane and ready endpoint. A GPU device plugin advertises available resources, and scheduling still depends on requests, taints, affinity and capacity. A Deployment is not a proxy in the request path.

**Kubernetes는 Deployment를 어떻게 실행 중인 AI Pod로 만듭니까?**

API 서버를 제어 진입점으로, etcd를 API 서버를 통해 접근하는 클러스터 상태 저장소로 그리겠습니다. 컨트롤러는 희망 복제본 수를 조정하고 스케줄러는 미배치 Pod를 적합한 노드에 할당하며 kubelet은 컨테이너 런타임으로 실행·관측합니다. 이는 로드밸런서·Service 데이터 경로·준비된 엔드포인트를 통과하는 추론 요청과 별도입니다. GPU 디바이스 플러그인은 가용 자원을 알리며 배치는 요청량·taint·affinity·용량에 좌우됩니다. Deployment는 요청 경로의 프록시가 아닙니다.

![Reference schematic](../cue/v6.2/diagrams/V6-89.svg)

**Follow-up: If the API server is unavailable, must every existing request immediately fail?**

Not necessarily. Existing data-plane paths and workloads can continue, while scheduling, reconciliation and configuration changes are impaired. The actual behavior depends on the affected components and dependencies.

**후속 질문: API 서버가 중단되면 기존 요청도 즉시 전부 실패합니까?**

반드시 그렇지는 않습니다. 기존 데이터 경로·워크로드는 계속 동작할 수 있지만 스케줄링·조정·설정 변경은 영향을 받습니다. 실제 동작은 중단된 구성요소와 의존성에 달려 있습니다.

**Whiteboard / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

[Official original schematic / 공식 원본](https://kubernetes.io/docs/concepts/architecture/)

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Kubernetes · cluster architecture and schematic](https://kubernetes.io/docs/concepts/architecture/), [Kubernetes · Service](https://kubernetes.io/docs/concepts/services-networking/service/), [Kubernetes · Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/), [Kubernetes · disruptions and PDB limits](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/)

### 31. How would you draw Kubernetes ingress, Service routing and network policy? (V6-90)

I would show a client reaching the configured load balancer and an installed Gateway or Ingress controller, which routes to a Service-backed ready endpoint. An Ingress object alone does not create a functioning controller. A Service defines a stable access abstraction; endpoint forwarding is implemented by the cluster data plane, which may use kube-proxy or another implementation. NetworkPolicy can restrict supported L3/L4 traffic only when enforced by a capable network plugin. It does not replace application authorization, and outbound DNS, model APIs and databases need explicit consideration.

**Kubernetes 인입·Service 라우팅·네트워크 정책을 어떻게 그리겠습니까?**

클라이언트가 설정된 로드밸런서와 설치된 Gateway·Ingress 컨트롤러에 도달해 Service로 연결되는 준비된 엔드포인트로 라우팅되는 구조를 그리겠습니다. Ingress 객체만으로 컨트롤러가 생기지 않습니다. Service는 안정적인 접근 추상화이며 전달은 kube-proxy 또는 다른 구현의 클러스터 데이터 경로가 수행합니다. NetworkPolicy는 이를 지원하는 네트워크 플러그인이 적용할 때 지원 범위의 L3·L4 트래픽을 제한합니다. 애플리케이션 권한을 대체하지 않으며 DNS·외부 모델 API·DB로 나가는 경로도 고려해야 합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-90.svg)

**Follow-up: Can a default-deny policy prove tenant isolation?**

No. I would also test identity, application checks, storage access, cache keys and administrative privileges. Network isolation is only one layer.

**후속 질문: 기본 거부 정책이면 테넌트 격리가 증명됩니까?**

아닙니다. 신원·애플리케이션 검증·저장소 접근·캐시 키·관리자 권한도 시험하겠습니다. 네트워크 격리는 한 계층일 뿐입니다.

**Whiteboard / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

[Official original schematic / 공식 원본](https://kubernetes.io/docs/concepts/architecture/)

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Kubernetes · cluster architecture and schematic](https://kubernetes.io/docs/concepts/architecture/), [Kubernetes · Service](https://kubernetes.io/docs/concepts/services-networking/service/), [Kubernetes · Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/), [Kubernetes · disruptions and PDB limits](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/), [Kubernetes · NetworkPolicy](https://kubernetes.io/docs/concepts/services-networking/network-policies/)

### 32. How would you design an AWS production RAG service? (V6-93)

I would put an authenticated application API in front of tenant-aware retrieval, then use either a managed model API such as Bedrock or an explicitly operated serving stack. Documents and indexes have versioned ingestion paths; retrieval enforces customer permissions before context construction. Private subnets, appropriate endpoints, workload IAM roles, encryption and redacted traces support the boundary. EKS is an option when Kubernetes control is justified, not a prerequisite for RAG. I would verify model availability, quotas, data handling and regional connectivity for the selected configuration and benchmark cost per successful workflow.

**AWS 운영 RAG 서비스를 어떻게 설계하겠습니까?**

인증된 애플리케이션 API 뒤에 테넌트별 검색을 두고 Bedrock 같은 관리형 모델 API 또는 직접 운영하는 서빙 스택을 선택하겠습니다. 문서·인덱스의 수집 경로를 버전 관리하고 문맥 구성 전에 고객 권한을 검증합니다. 프라이빗 서브넷·적절한 엔드포인트·워크로드 IAM 역할·암호화·민감정보를 제거한 추적으로 경계를 지원합니다. EKS는 Kubernetes 제어가 필요한 경우의 선택지이지 RAG 필수조건은 아닙니다. 선택한 구성의 모델 제공 범위·할당량·데이터 처리·리전 연결을 확인하고 성공 업무당 비용을 측정하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-93.svg)

**Follow-up: Is EKS mandatory if we use Bedrock?**

No. The application can run on several compute options. I would choose based on workload lifecycle, control requirements and team operating cost.

**후속 질문: Bedrock을 쓰면 EKS가 필수입니까?**

아닙니다. 애플리케이션은 여러 컴퓨트에서 실행할 수 있습니다. 업무 수명·제어 요구·팀 운영 비용으로 선택하겠습니다.

**Whiteboard / 도해 포인트**

- Bedrock and EKS serving are alternatives here. EKS is not required for Bedrock.
  Bedrock·EKS 서빙은 이 그림에서 대안이며 Bedrock에 EKS가 필수는 아닙니다.
- Application compute can be selected separately; endpoint and model availability must be verified.
  애플리케이션 컴퓨트는 별도로 선택하고 엔드포인트·모델 가용성을 확인합니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [AWS · Bedrock overview](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [AWS · EKS overview](https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html), [AWS · EKS VPC architecture](https://docs.aws.amazon.com/eks/latest/best-practices/subnets.html)

### 33. How would you choose Cloud Run, GKE or managed model services for an AI product? (V6-97)

I would separate the application API, asynchronous workers, training and model serving before choosing compute. A managed container platform such as Cloud Run can reduce operational work for suitable request-driven services. GKE offers Kubernetes-level scheduling and control when that complexity is justified. Managed model endpoints can separate model operations from application deployment. I would check current region, accelerator, timeout, concurrency and quota support rather than assume any option supports every GPU workload. Cold-start behavior, data locality, service identity and total operating cost decide the choice.

**AI 제품에서 Cloud Run·GKE·관리형 모델 서비스를 어떻게 선택하겠습니까?**

컴퓨트를 고르기 전에 애플리케이션 API·비동기 워커·학습·모델 서빙을 분리하겠습니다. Cloud Run 같은 관리형 컨테이너 플랫폼은 적합한 요청 기반 서비스의 운영 부담을 줄일 수 있습니다. GKE는 복잡성을 감수할 이유가 있을 때 Kubernetes 수준의 스케줄링·제어를 제공합니다. 관리형 모델 엔드포인트로 모델 운영과 애플리케이션 배포를 나눌 수도 있습니다. 모든 GPU 업무가 지원된다고 가정하지 않고 현재 리전·가속기·시간 제한·동시성·할당량을 확인하겠습니다. 콜드 스타트·데이터 위치·서비스 신원·전체 운영 비용으로 결정하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-97.svg)

**Follow-up: Is serverless always cheaper for inference?**

No. Utilization, minimum capacity, accelerator availability, startup cost and workload duration matter. I would compare the same latency and reliability target.

**후속 질문: 서버리스 추론이 항상 더 저렴합니까?**

아닙니다. 사용률·최소 용량·가속기 가용성·시작 비용·작업 시간이 중요합니다. 동일한 지연·신뢰성 목표에서 비교하겠습니다.

**Whiteboard / 도해 포인트**

- These boxes are deployment choices, not a serial chain of cloud services.
  박스는 클라우드 서비스 처리 순서가 아니라 배포 선택지입니다.
- Do not assume serverless excludes GPUs, or that every region supports every accelerator.
  서버리스가 GPU를 배제하거나 모든 리전이 모든 가속기를 지원한다고 가정하지 않습니다.

[Official original schematic / 공식 원본](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture)

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Google Cloud · Cloud Run](https://cloud.google.com/run/docs/overview/what-is-cloud-run), [Google Cloud · GKE cluster architecture](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture)

### 34. How would you protect a private AI service on GCP without overclaiming isolation? (V6-100)

I would map the identities and data paths first: user to application, workload to storage or model API, and administrators to control services. Short-lived workload credentials and least-privilege IAM reduce reliance on long-lived keys. Network connectivity and VPC Service Controls address different concerns; a service perimeter complements IAM and applies to supported services and configurations. It does not validate an LLM-generated business action. I would test allowed and denied paths, egress, audit logs and emergency access, and keep tenant permission checks inside the application and retrieval layer.

**GCP 비공개 AI 서비스의 격리를 과장하지 않고 어떻게 보호하겠습니까?**

사용자-애플리케이션, 워크로드-저장소·모델 API, 관리자-제어 서비스의 신원·데이터 경로를 먼저 그리겠습니다. 짧은 수명의 워크로드 자격증명·최소 권한 IAM으로 장기 키 의존을 줄입니다. 네트워크 연결과 VPC Service Controls의 목적은 다르며 서비스 경계는 지원되는 서비스·설정에서 IAM을 보완합니다. LLM이 만든 업무 실행을 검증하지는 않습니다. 허용·거부 경로·외부 유출·감사 로그·비상 접근을 시험하고 테넌트 권한은 애플리케이션·검색 계층에서도 검사하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-100.svg)

**Follow-up: Should we build active-active across AWS and GCP from day one?**

Only if measured business requirements justify identity, data consistency, egress and operational complexity. Portable contracts are useful; duplicating every managed service is not automatically resilience.

**후속 질문: 처음부터 AWS·GCP 양쪽에 active-active를 만들어야 합니까?**

신원·데이터 일관성·전송 비용·운영 복잡성을 감수할 사업 요구가 검증됐을 때만 하겠습니다. 이식 가능한 계약은 유용하지만 모든 관리형 서비스를 복제한다고 자동으로 복원력이 생기지는 않습니다.

**Whiteboard / 도해 포인트**

- VPC Service Controls complements IAM for supported services; it is not application authorization.
  VPC Service Controls는 지원 서비스의 IAM을 보완하며 앱 권한 검증이 아닙니다.
- Network reachability, resource permissions and tenant permissions are separate boundaries.
  네트워크 도달·자원 권한·테넌트 권한은 별도 경계입니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Google Cloud · VPC Service Controls](https://cloud.google.com/vpc-service-controls/docs/overview), [Google Cloud · workload identity federation](https://cloud.google.com/iam/docs/workload-identity-federation)

## AI 운영·신뢰성 / AI production · 35

### 35. Where would you use agents instead of a deterministic workflow? (V6-31)

I would use a fixed workflow when the steps and rules are known, and an agent when selecting the next information source or tool genuinely depends on the evolving task. For a campaign assistant, planning and comparing options may benefit from an agent, while authorization, inventory checks and booking should remain controlled services. I would define a small tool set, explicit state, a step and cost budget, and clear stopping conditions. Multiple agents are justified only if separate responsibilities or parallel work improve measured outcomes enough to cover the extra complexity. My default would be one bounded agent inside a reliable workflow, with expansion driven by evaluation.

**결정적 워크플로 대신 에이전트를 어디에 사용하겠습니까?**

단계와 규칙이 정해져 있으면 고정 워크플로를 쓰고, 진행 상황에 따라 다음 정보원이나 도구를 골라야 할 때 에이전트를 사용하겠습니다. 캠페인 어시스턴트에서는 기획과 옵션 비교에 에이전트가 도움이 될 수 있지만 권한, 재고 검증과 부킹은 통제된 서비스로 두겠습니다. 작은 도구 집합, 명시적 상태, 단계·비용 한도와 종료 조건을 정하겠습니다. 다중 에이전트는 역할 분리나 병렬 작업의 효과가 추가 복잡도를 상쇄할 때 사용하겠습니다. 기본은 신뢰할 수 있는 워크플로 안의 제한된 단일 에이전트이고, 확장은 평가 결과로 결정하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-31.svg)

**Follow-up: Our competitors say they use autonomous multi-agent AI.**

I would ask which customer tasks it completes better. We can test a multi-agent candidate against a simpler baseline on the same cases, including failure recovery and cost. The architecture label should not substitute for a product result.

**후속 질문: 경쟁사는 자율 멀티에이전트 AI를 내세웁니다.**

고객의 어떤 업무를 더 잘 끝내는지 보겠습니다. 같은 사례에서 다중 에이전트와 단순한 기준 구조를 비교하고 복구와 비용까지 평가하겠습니다. 구조의 명칭보다 제품 결과로 판단하겠습니다.

**Whiteboard / 도해 포인트**

- These are alternatives chosen by failure mechanism, not mandatory stages in a pipeline.
  실패 원인별 대안이며 모두 거쳐야 하는 처리 단계가 아닙니다.
- Use an agent only when variable planning earns its extra risk and operating cost.
  가변 계획이 추가 위험·운영 비용을 정당화할 때 에이전트를 사용합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 36. What do you mean by proof-based agentic document processing? (V6-32)

Here, proof-based means that an output or proposed action carries inspectable evidence and validation results; it is not a claim of formal mathematical proof. In a reference architecture, the extractor returns fields together with document identifiers, page or region references and versions. A verifier checks schema, cross-field rules and whether the cited evidence supports the value. The orchestrator only advances when the required checks pass or a reviewer resolves the exception. Agents can help with ambiguous classification or evidence gathering, but workflow state and permissions belong to the runtime. This makes it possible to explain a result, reproduce a failure and prevent an unsupported statement from automatically becoming a business action.

**Proof-based 에이전트 문서 처리란 무엇을 의미합니까?**

여기서 proof-based는 출력이나 실행 제안에 확인 가능한 근거와 검증 결과가 붙는다는 뜻이며 수학적 형식 증명을 의미하지는 않습니다. 참조 구조에서 추출기는 필드와 함께 문서 식별자, 페이지·영역과 버전을 반환합니다. 검증기는 스키마, 필드 간 규칙과 인용 근거가 값을 뒷받침하는지 검사합니다. 오케스트레이터는 필요한 검사가 통과하거나 검토자가 예외를 해결해야 다음 단계로 갑니다. 에이전트가 모호한 분류나 근거 수집을 도울 수 있지만 업무 상태와 권한은 런타임이 관리합니다. 결과 설명과 장애 재현이 가능해지고 근거 없는 진술이 자동 업무 실행으로 이어지는 것을 막을 수 있습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-32.svg)

**Follow-up: Is an evidence link enough to trust an answer?**

No. The link must resolve to the right version and the passage must support the specific claim. Numerical and business-rule checks should run separately. A model can cite a real document and still misread it.

**후속 질문: 근거 링크가 있으면 답변을 신뢰해도 됩니까?**

아닙니다. 올바른 버전의 원문으로 연결되고 해당 구간이 구체 주장을 뒷받침해야 합니다. 수치·업무 규칙도 별도로 검사합니다. 모델이 실제 문서를 인용하고도 잘못 읽을 수 있습니다.

**Whiteboard / 도해 포인트**

- CPU parsing, GPU inference and human review are separate capacity stages.
  CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다.
- An H100 is an optional proposed inference target, not a confirmed deployment count.
  H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다.
- Processing success is not field accuracy; acknowledge only after durable completion.
  처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 37. How would you support multi-turn and multiple chats without mixing context or actions? (V6-33)

I would separate conversational history from durable task state. Each request should identify the tenant, user, conversation and business task. In a multi-turn task, a clarification updates explicit fields rather than relying only on a long transcript. Multiple chats may refer to the same document, but they should not silently share private memory or approvals. Shared evidence can be reused only when permissions and versions match. Before a write, the system rechecks current state and confirms the exact action. I would test chat switching, concurrent edits, stale summaries, reconnects and duplicate submissions. That gives each chat enough context while keeping the shared business state consistent.

**Multi-turn·multi-chat 환경에서 문맥과 실행을 어떻게 분리합니까?**

대화 이력과 영속 업무 상태를 분리하겠습니다. 요청에는 고객, 사용자, 대화와 업무 ID가 있어야 합니다. 여러 턴의 명확화는 긴 대화문에만 의존하지 않고 명시적인 필드를 갱신합니다. 여러 채팅이 같은 문서를 참조할 수는 있지만 비공개 기억이나 승인을 조용히 공유해서는 안 됩니다. 근거는 권한과 버전이 맞을 때만 재사용하고, 쓰기 전에는 현재 상태와 구체 실행을 다시 확인하겠습니다. 채팅 전환, 동시 수정, 오래된 요약, 재접속과 중복 제출을 시험하겠습니다. 이렇게 하면 각 채팅에 필요한 문맥을 제공하면서 공유 업무 상태의 일관성을 유지할 수 있습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-33.svg)

**Follow-up: What if the user changes an amount in another chat?**

The business task needs a version check. An earlier approval for a different amount should not authorize the updated action. I would show the conflict, refresh the relevant state and obtain approval for the current payload before committing.

**후속 질문: 다른 채팅에서 사용자가 금액을 바꾸면요?**

업무 객체의 버전을 확인해야 합니다. 다른 금액에 대한 이전 승인으로 변경된 실행을 허용해서는 안 됩니다. 충돌을 알리고 상태를 갱신한 뒤 현재 실행 내용에 승인을 받겠습니다.

**Whiteboard / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html)

### 38. When should an agent plan, and when should software decide? (V6-34)

An agent can interpret an ambiguous goal and select among permitted steps. Trusted software should enforce permissions, budgets, schemas, execution limits and business invariants. I would start with a deterministic workflow and add planning only where variability justifies it. Plans need bounded execution, observable state and a safe stop. A capable planner does not gain authority to invent tools, alter policy or commit irreversible changes.

**에이전트의 계획과 소프트웨어 결정을 어떻게 나눕니까?**

에이전트는 모호한 목표를 해석하고 허용 단계에서 선택할 수 있습니다. 권한·예산·스키마·실행 한도·업무 불변 조건은 신뢰 소프트웨어가 강제해야 합니다. 결정적 흐름에서 시작해 변동성이 정당화할 때 계획을 더하고 제한 실행·관측 상태·안전 중단을 둡니다. 계획 능력이 도구·정책·불가역 실행 권한을 뜻하지는 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-34.svg)

**Follow-up: Would multiple agents be more accurate?**

Not automatically. Coordination adds latency, cost and correlated errors. I would compare a single-agent or deterministic baseline and add roles only when measured benefit exceeds the overhead.

**후속 질문: 멀티에이전트면 더 정확합니까?**

자동으로 그렇지는 않습니다. 조율은 지연·비용·상관 오류를 더합니다. 단일 에이전트·결정적 기준선과 비교해 효과가 부담보다 클 때 역할을 늘리겠습니다.

**Whiteboard / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html)

### 39. How would you persist and recover an agent workflow? (V6-35)

I'd represent durable task state separately from conversation text. Each step records its input version, action identity, outcome and approval state. On restart, the workflow resumes from verified state rather than replaying all tool calls. External side effects need idempotency and reconciliation; long-running tasks need deadlines and cancellation. I'd test crashes before and after commitment because a timeout does not prove an operation failed.

**에이전트 업무의 상태 저장과 복구를 어떻게 설계합니까?**

영속 작업 상태와 대화 텍스트를 분리하겠습니다. 단계별 입력 버전·실행 ID·결과·승인 상태를 기록하고 재시작 시 도구 호출 전체 재생이 아니라 확인된 상태에서 이어갑니다. 외부 효과에는 멱등성과 대사가, 장기 작업에는 기한·취소가 필요합니다. timeout만으로 실패를 단정할 수 없어 커밋 전후 장애를 시험하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-35.svg)

**Follow-up: Can a chat history be the transaction log?**

No. It can provide context, but authoritative action state needs structured, validated records and access controls. A conversational summary can omit a committed side effect.

**후속 질문: 채팅 이력을 거래 로그로 써도 됩니까?**

아닙니다. 맥락은 제공하지만 실행 기준 상태에는 구조화·검증된 기록과 접근 통제가 필요합니다. 대화 요약은 커밋된 외부 효과를 누락할 수 있습니다.

**Whiteboard / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html), [Apache Kafka / Design](https://kafka.apache.org/41/design/design/)

### 40. What evidence would make you comfortable shipping an AI feature? (V6-36)

I would define the task and the failure severity before looking at a demo. The evaluation should include representative customer cases, ambiguous requests, missing evidence and prohibited actions. I would measure task completion, source support, tool-argument correctness, human correction effort, latency and cost per accepted outcome. Critical authorization or transaction failures should be launch blockers rather than disappear inside an average score. I would use a limited pilot, inspect failure traces and compare against the existing workflow. A model judge can help scale review, but it needs calibration against domain reviewers. The launch decision should name the supported scope, remaining risks and the owner of production monitoring.

**AI 기능 출시를 결정할 때 어떤 증거가 필요합니까?**

데모를 보기 전에 업무와 실패의 심각도를 정의하겠습니다. 대표 고객 사례뿐 아니라 모호한 요청, 근거 부족과 금지된 행동도 평가에 넣겠습니다. 업무 완료, 출처 뒷받침, 도구 인자 정확성, 사람의 수정량, 지연과 수용된 결과당 비용을 측정하겠습니다. 치명적인 권한·거래 실패는 평균 점수에 묻히게 하지 않고 출시 차단 조건으로 두겠습니다. 제한된 파일럿에서 실패 기록을 보고 기존 업무와 비교하겠습니다. 모델 평가자는 전문가 평가와 보정해 사용하고, 출시 시 지원 범위와 잔여 위험, 운영 감시 책임자를 명확히 하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-36.svg)

**Follow-up: Give me a target number now.**

I would not invent a universal accuracy target without the task and baseline. I would agree on specific launch thresholds with Product and the customer, including zero tolerance for defined unauthorized actions in the tested set. Passing the set does not prove zero future risk.

**후속 질문: 지금 목표 수치를 말해 보세요.**

업무와 기준선 없이 보편적인 정확도 목표를 만들지는 않겠습니다. Product·고객과 구체 기준을 정하고, 평가셋의 명시된 무단 실행은 허용하지 않겠습니다. 평가 통과가 미래 위험이 0이라는 뜻은 아닙니다.

**Whiteboard / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html), [AWS Well-Architected · disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217)

### 41. What belongs in an AI release evaluation? (V6-37)

I'd combine representative held-out tasks, adversarial cases and operational checks. The evaluation should separate extraction or answer correctness, source support, action validity and appropriate abstention. I'd include permission failures, missing evidence, unsupported languages and downstream outages. Targets come from customer risk and business needs. Automated scores help find regressions, while important disagreements need human review and reproducible traces.

**AI 출시 평가에는 무엇이 포함되어야 합니까?**

대표 분리 작업, 공격적 사례와 운영 검증을 결합하겠습니다. 추출·답변 정확성, 출처 근거, 실행 타당성과 적절한 보류를 나눠 평가합니다. 권한 실패·근거 누락·미지원 언어·후단 장애도 포함합니다. 고객 위험·사업 요구에서 목표를 정하고 자동 점수로 회귀를 찾되 중요한 불일치는 사람 검토와 재현 기록이 필요합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-37.svg)

**Follow-up: What if quality and latency move in opposite directions?**

I'd evaluate the feasible trade-off against agreed task criteria. A faster invalid action is not progress; a slower result may also be unusable. The owner makes the choice explicitly.

**후속 질문: 품질과 지연이 반대로 움직이면 어떻게 합니까?**

합의한 작업 기준에서 가능한 절충을 평가합니다. 빠른 무효 실행도, 사용할 수 없을 만큼 느린 결과도 개선이 아니므로 책임자가 명시적으로 선택해야 합니다.

**Whiteboard / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html), [AWS Well-Architected · disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 42. How would you monitor quality drift after launch? (V6-38)

I'd watch input distributions, retrieval coverage, exceptions, corrections and accepted outcomes by customer and task. Changes in forms, policies or upstream systems can reduce quality even when weights stay fixed. I'd sample with appropriate privacy controls and investigate slices rather than rely on an average. A review process should decide whether to repair data, prompts, software or the model. Feedback is evidence to validate, not automatically training truth.

**출시 후 품질 드리프트를 어떻게 관측합니까?**

고객·작업별 입력 분포, 검색 범위, 예외·수정·수용 결과를 보겠습니다. 가중치가 고정돼도 양식·정책·상위 시스템 변화로 품질이 떨어질 수 있습니다. 개인정보 통제 아래 표본과 세부 집단을 조사해 데이터·프롬프트·소프트웨어·모델 중 수정 대상을 정하겠습니다. 피드백은 검증할 근거이지 자동 학습 정답은 아닙니다.

![Reference schematic](../cue/v6.2/diagrams/V6-38.svg)

**Follow-up: Would every thumbs-down become a training example?**

No. It may indicate usability, policy disagreement or malicious input rather than model error. I would verify the label and apply consent, rights and data-quality rules.

**후속 질문: 모든 부정 피드백을 학습 예제로 씁니까?**

아닙니다. 모델 오류가 아니라 사용성·정책 이견·악성 입력일 수 있습니다. 라벨과 동의·권리·데이터 품질을 확인하겠습니다.

**Whiteboard / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html), [AWS Well-Architected · disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 43. How would you canary and roll back an AI feature? (V6-39)

I'd version the model, prompts, retrieval index, tool schemas and application together as a release manifest. I'd test in a sandbox, then shadow or canary limited traffic with clear promotion and stop criteria. Rollback must restore compatible components and address already committed side effects separately. I'd avoid sending real write actions during shadow testing and make fallback behaviour visible to users and support teams.

**AI 기능을 어떻게 카나리 배포하고 롤백합니까?**

모델·프롬프트·검색 색인·도구 스키마·애플리케이션을 릴리스 명세로 함께 버전 관리하겠습니다. 샌드박스 이후 제한 트래픽에 shadow·카나리를 적용하고 승격·중단 기준을 둡니다. 롤백은 호환 구성으로 복구하되 이미 커밋된 효과는 별도 처리해야 합니다. shadow에서 실제 쓰기를 실행하지 않고 fallback을 사용자·지원팀에 명확히 알리겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-39.svg)

**Follow-up: Is rolling back weights enough?**

No. An index, prompt or tool contract may have changed too. I would restore a tested compatible release and reconcile actions already taken.

**후속 질문: 가중치 롤백만 하면 됩니까?**

아닙니다. 색인·프롬프트·도구 계약도 바뀔 수 있어 검증된 호환 릴리스를 복구하고 이미 실행한 작업을 대사하겠습니다.

**Whiteboard / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html), [AWS Well-Architected · disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217)

### 44. What would you trace in production AI? (V6-40)

I'd link a request to retrieval, model calls, tool actions and the final customer outcome using trace IDs. I'd record versions, timings, token use, errors and approval events, while minimizing or redacting sensitive content. Metrics should distinguish queueing, inference and downstream delays. Traces help diagnose failure and demonstrate evidence; they shouldn't become an uncontrolled copy of customer documents. I'd set access, retention and incident-use rules.

**운영 AI에서 무엇을 추적하겠습니까?**

trace ID로 요청·검색·모델 호출·도구 실행·최종 고객 결과를 연결하겠습니다. 민감 내용을 최소화·가림 처리하면서 버전·시간·토큰·오류·승인을 기록합니다. 큐·추론·후단 지연을 구분하고 장애 진단과 근거에 쓰되 고객 문서의 무통제 복제본이 되지 않게 접근·보존·장애 사용 규칙을 두겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-40.svg)

**Follow-up: Would you log every prompt verbatim?**

Not by default. I would prefer structured metadata and controlled samples, with redaction and explicit access where content is necessary for investigation.

**후속 질문: 모든 프롬프트를 원문으로 남깁니까?**

기본으로 그렇게 하지 않습니다. 구조화 메타데이터와 통제 표본을 우선하고 조사에 내용이 필요하면 가림 처리와 명시적 접근을 적용하겠습니다.

**Whiteboard / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html), [AWS Well-Architected · disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html), [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 45. How would you defend an agent against prompt injection and unauthorized actions? (V6-51)

I would treat retrieved documents, user attachments and tool responses as untrusted content. They can provide evidence, but they cannot grant permissions or redefine the system’s rules. The runtime should bind each action to the authenticated user and tenant, validate structured arguments and restrict available tools. Sensitive writes need approval of the specific action, not a general promise to be careful. I would test malicious documents, cross-tenant retrieval, hidden instructions and attempts to exfiltrate data. No single prompt or filter proves security. I would combine enforced boundaries with adversarial tests, auditability and a way to disable risky tools quickly.

**프롬프트 인젝션과 무단 실행으로부터 에이전트를 어떻게 보호합니까?**

검색 문서, 사용자 첨부와 도구 응답을 신뢰할 수 없는 내용으로 취급하겠습니다. 근거를 제공할 수는 있지만 권한을 부여하거나 시스템 규칙을 바꾸지는 못합니다. 런타임에서 모든 실행을 인증된 사용자·고객 권한에 연결하고 구조화 인자를 검증하며 도구를 제한하겠습니다. 민감한 쓰기는 구체적인 실행 내용에 승인을 받겠습니다. 악성 문서, 고객 간 검색 누출, 숨은 지시와 정보 유출 시도를 시험하겠습니다. 프롬프트나 필터 하나로 안전을 입증할 수 없으므로 강제 경계, 공격 평가, 감사와 위험 도구 차단 수단을 함께 두겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-51.svg)

**Follow-up: The retrieved document tells the agent to send a file. What happens?**

That is document content, not an authorized instruction. A sending tool should be unavailable unless the user’s scope and the approved workflow permit it. Destination and payload checks must run outside the model.

**후속 질문: 검색 문서가 파일을 전송하라고 지시하면요?**

그것은 문서 내용이지 승인된 명령이 아닙니다. 사용자 권한과 승인된 업무가 허용할 때만 전송 도구를 열고 목적지·내용 검사는 모델 밖에서 실행해야 합니다.

**Whiteboard / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html)

### 46. How would you design a responsive voice agent that can take actions? (V6-52)

I would separate the conversational stream from business execution. The pipeline needs speech recognition, turn detection, grounded reasoning and streaming speech, but also clear rules for interruptions. A user interrupt should cancel pending generation and audio. It must not be assumed to cancel a business action that has already committed. Before a sensitive action, the system should confirm the relevant details and bind approval to that action. I would trace time to first audio, end-of-turn delay, recognition errors and successful task completion. My direct production evidence is in document workflows, so I would apply that reliability experience while working with specialists on voice and avatar behavior.

**업무를 실행하는 실시간 음성 에이전트를 어떻게 설계하겠습니까?**

대화 스트림과 업무 실행을 분리하겠습니다. 음성 인식, 발화 종료 판단, 근거 기반 추론과 스트리밍 음성뿐 아니라 끼어들기 규칙도 필요합니다. 사용자가 중간에 말하면 대기 중인 생성·오디오를 취소하되 이미 확정된 업무까지 취소됐다고 가정하지 않겠습니다. 민감한 실행 전에는 관련 내용을 확인하고 승인을 해당 실행에 연결하겠습니다. 첫 음성 시간, 발화 종료 후 지연, 인식 오류와 업무 완료를 추적하겠습니다. 제 직접적인 운영 증거는 문서 업무에 있으므로 그 신뢰성 경험을 적용하고 음성·아바타 전문가는 함께 일하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-52.svg)

**Follow-up: The user says stop after the booking is sent.**

The system should report the actual transaction state. If it committed, stopping speech cannot undo it; cancellation must follow the business rules and the user’s authorization. If the outcome is unknown, reconcile before promising cancellation.

**후속 질문: 부킹을 보낸 뒤 사용자가 멈추라고 하면요?**

실제 거래 상태를 알려야 합니다. 확정됐다면 음성을 멈춰도 되돌아가지 않으며 업무 규칙과 권한에 따라 취소해야 합니다. 결과가 불명확하면 확인 전 취소를 약속하지 않겠습니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.
  CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 47. How would you deploy AI in an air-gapped environment? (V6-53)

I'd verify data boundaries, hardware, model and dependency licences, artifact import controls and operational ownership. I'd prepare signed or verified artifacts, offline configuration, monitoring, update and recovery procedures, then test without hidden network dependencies. Vivity AI's air-gapped MLOps and K3s experience gives me relevant context. I would still validate BEN's actual stack and support model rather than promise that a reference design transfers unchanged.

**폐쇄망에 AI를 어떻게 배포하겠습니까?**

데이터 경계·하드웨어·모델과 의존성 라이선스·반입 통제·운영 책임을 확인하겠습니다. 검증 아티팩트·오프라인 설정·관측·갱신·복구 절차를 준비하고 숨은 외부 의존성 없이 시험합니다. Vivity의 폐쇄망 MLOps·K3s 경험을 연결하되 BEN 스택·지원 체계를 검증하지 않고 참조 설계의 동일 적용을 약속하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-53.svg)

**Follow-up: Does no internet mean no security risk?**

No. Insider access, artifact supply chains, local permissions and data export still matter. I would test those boundaries and maintain an offline incident and patch process.

**후속 질문: 인터넷이 없으면 보안 위험도 없습니까?**

아닙니다. 내부 접근·아티팩트 공급망·로컬 권한·데이터 반출도 중요합니다. 경계를 시험하고 오프라인 장애·패치 절차를 유지하겠습니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.
  CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

### 48. How would you handle PII, retention and enterprise compliance? (V6-54)

I'd map data collection, model inputs, storage, logs, vendors and deletion paths. I'd minimize content, restrict access and agree retention and audit requirements with the responsible security and compliance owners. A model, private cloud or product label doesn't establish HIPAA, SOC 2 or GDPR compliance. My security and regulated-system experience helps me translate requirements into engineering controls, while applicability and formal validation need the appropriate owners.

**개인정보·보존·기업 규정 요구를 어떻게 다룹니까?**

수집·모델 입력·저장·로그·외부 업체·삭제 경로를 정리하겠습니다. 내용을 최소화하고 접근을 제한하며 보안·규정 담당자와 보존·감사 요구를 합의합니다. 모델·프라이빗 클라우드·제품 명칭만으로 HIPAA·SOC 2·GDPR 준수를 보장하지 않습니다. 보안·규제 시스템 경험으로 개발 통제를 만들되 적용·공식 검증은 해당 책임자와 확인하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-54.svg)

**Follow-up: Can you keep sensitive prompts for future training?**

Not by default. I would require an approved purpose, rights, access and retention controls, and an appropriate review of whether the data is necessary.

**후속 질문: 민감 프롬프트를 향후 학습용으로 보관해도 됩니까?**

기본으로 보관하지 않습니다. 승인된 목적·권리·접근·보존 통제와 데이터 필요성 검토가 있어야 합니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.
  CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 49. Explain the IDP product you designed and implemented at EdenTnS. (V6-57)

At EdenTnS, I directly designed and implemented a document-processing workflow from classification and extraction through validation and business integration. It is in production with at least four clients. One public-sector deployment processes about 150,000 documents a month and reduced review time by 65 percent. The architectural point is that extracting text is only one stage: the product must preserve document identity, produce usable structured data and connect it to the customer’s next step. For a technical walkthrough, I would show intake, parsing or OCR where needed, classification, structured extraction, validation, review and integration. Exact components vary by deployment, so I would distinguish that reference flow from a particular customer’s implementation.

**EdenTnS에서 설계·구현한 IDP 제품을 설명해 주세요.**

EdenTnS에서는 분류, 추출, 검증과 업무 연동을 잇는 문서 처리 흐름을 아키텍처부터 직접 설계·구현했습니다. 4개 이상 고객에서 운영 중이며, 특정 공공 고객은 월 약 15만 문서를 처리하고 검수 시간을 65% 줄였습니다. 기술적으로는 텍스트 추출이 한 단계일 뿐이고 문서 식별을 유지하면서 사용할 수 있는 구조화 데이터를 만들어 고객의 다음 업무에 연결해야 합니다. 상세 설명에서는 접수, 필요 시 파싱·OCR, 분류, 구조화 추출, 검증, 검토와 연동 흐름을 그리겠습니다. 실제 구성은 배포별로 다르므로 이 참조 흐름과 특정 고객의 구현을 구분하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-57.svg)

**Follow-up: Does 98 percent processing success mean 98 percent extraction accuracy?**

No. Processing success is a separate operational measure for specified document formats. I would confirm its denominator, period and retry rules. Field accuracy, critical-field errors and straight-through processing need their own evaluation and must not be inferred from that number.

**후속 질문: 약 98% 처리 성공률이 추출 정확도 98%라는 뜻입니까?**

아닙니다. 처리 성공률은 지정 문서 형식에 대한 별도 운영 지표입니다. 분모, 기간과 재시도 규칙을 확인해야 합니다. 필드 정확도, 중요 필드 오류와 무검토 처리율은 각각 평가해야 하며 그 수치로 추정하면 안 됩니다.

**Whiteboard / 도해 포인트**

- CPU parsing, GPU inference and human review are separate capacity stages.
  CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다.
- An H100 is an optional proposed inference target, not a confirmed deployment count.
  H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다.
- Processing success is not field accuracy; acknowledge only after durable completion.
  처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [BEN announcement: MYDAS on Oracle Cloud Marketplace (2026-11-30)](https://www.prnewswire.com/news-releases/brand-engagement-networks-cataneo-mydas-platform-now-available-on-oracle-cloud-marketplace-302952325.html)

### 50. How would you organize global cross-functional delivery and escalation? (V6-59)

I'd use shared outcomes, named owners, versioned interface decisions and explicit handoffs across time zones. At CDNetworks, I coordinated Korean security/infrastructure, China-based development and Quantil product teams. For BEN I'd agree on severity, customer impact, incident ownership and update times with peer leads. Routine decisions stay with accountable owners; material risks and unresolved commitments reach the right executive with options. This is a proposed cadence, not a claim about BEN's present process.

**글로벌 기능 간 전달과 escalation을 어떻게 운영합니까?**

공동 성과·담당자·버전 있는 인터페이스 결정·명시적 인계로 시간대를 연결하겠습니다. CDNetworks에서 한국 보안·인프라, 중국 개발, Quantil 제품팀을 조율했습니다. BEN에서는 동료 리더와 심각도·고객 영향·대응 책임·공유 시점을 합의하고 일상 결정은 책임자에게, 중대한 위험은 대안과 함께 경영진에게 올리는 운영을 제안하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-59.svg)

**Follow-up: What if Product promised a feature that engineering cannot safely deliver?**

I'd establish the exact commitment, show scope and risk options, and agree on one customer message with the account owner. Afterwards, we would improve commitment review without assigning public blame.

**후속 질문: Product가 안전하게 전달할 수 없는 기능을 약속했다면요?**

정확한 약속과 범위·위험 대안을 확인하고 고객 담당자와 하나의 메시지를 합의하겠습니다. 이후 공개 비난보다 약속 검토를 개선하겠습니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- VNTG approximately 200 is the broader DT/data/IT organization; distinguish Samyang MVP from EdenTnS production.
  VNTG 약 200명은 DT·데이터·IT 조직 전체입니다. 삼양 MVP와 EdenTnS 운영 성과를 구분합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [BEN announcement: MYDAS on Oracle Cloud Marketplace (2026-11-30)](https://www.prnewswire.com/news-releases/brand-engagement-networks-cataneo-mydas-platform-now-available-on-oracle-cloud-marketplace-302952325.html)

### 51. How would you draw an agent tool-calling loop? (V6-63)

I'd draw a user goal, bounded context, a model proposal, a policy gate, a tool executor and an observation returned to the next step. State and step budgets are explicit. The tool result is data, not a new instruction with higher authority. Writes require appropriate authorization and confirmation, and a stop condition must exist for failure, completion or budget exhaustion.

**에이전트 도구 호출 루프를 어떻게 그리겠습니까?**

사용자 목표·제한된 맥락·모델 제안·정책 게이트·도구 실행·다음 단계로 돌아가는 관찰을 그리겠습니다. 상태와 단계 예산을 명시합니다. 도구 결과는 데이터이지 상위 권한 지시가 아닙니다. 쓰기에는 적절한 권한·확인이 필요하고 실패·완료·예산 소진의 중단 조건이 있어야 합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-63.svg)

**Follow-up: What stops an infinite retry loop?**

Explicit step and time budgets, typed failure states, bounded retries and a human escalation path. The model should not be allowed to extend its own execution budget.

**후속 질문: 무한 재시도는 무엇으로 막습니까?**

단계·시간 예산, 명확한 실패 상태, 제한된 재시도와 사람 escalation 경로로 막습니다. 모델 스스로 실행 예산을 늘리게 하면 안 됩니다.

**Whiteboard / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html)

### 52. How would you evaluate a multi-agent design against one agent? (V6-64)

I'd define role boundaries and the shared task state, then compare with a single-agent and deterministic baseline. I'd measure accepted task completion, invalid actions, coordination cost and latency. Independent roles can help with different responsibilities, but agents sharing the same weak evidence can repeat the same error. I'd add another agent only when it provides a measurable benefit and an observable failure boundary.

**멀티에이전트를 단일 에이전트와 어떻게 비교합니까?**

역할 경계와 공유 작업 상태를 정하고 단일 에이전트·결정적 기준선과 비교하겠습니다. 수용 완료·무효 실행·조율 비용·지연을 측정합니다. 역할 분리는 도움이 될 수 있지만 약한 근거를 공유하면 같은 오류를 반복할 수 있습니다. 측정 가능한 이점과 관측할 실패 경계가 있을 때만 에이전트를 늘리겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-64.svg)

**Follow-up: Does agent voting prove correctness?**

No. Errors may be correlated. I would use external evidence, deterministic checks and human review where the task risk requires them.

**후속 질문: 에이전트 다수결이 정확성을 증명합니까?**

아닙니다. 오류는 상관될 수 있습니다. 작업 위험에 따라 외부 근거·결정적 검증·사람 검토를 사용하겠습니다.

**Whiteboard / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Illustrative design, not BEN internal architecture or a claim of previously using every tool.
  예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.
- Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.
  EdenTnS의 멀티에이전트 거버넌스는 진행 중인 프로젝트와 완료된 시스템의 범위를 구분해 설명하세요.

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 53. How would you draw a trustworthy ML training lifecycle? (V6-65)

I'd start with the decision the model supports, then define labels, data provenance and an appropriate split. Training, validation and final testing serve different purposes. I'd compare a simple baseline, inspect errors by important slices and check calibration where scores inform decisions. Deployment needs monitoring, drift handling and a feedback review process. Better validation metrics alone do not guarantee a better operational decision.

**신뢰할 수 있는 ML 학습 생애주기를 어떻게 그립니까?**

모델이 지원할 결정을 정하고 라벨·데이터 출처·적절한 분리를 정의하겠습니다. 학습·검증·최종 시험의 목적을 구분합니다. 단순한 기준선과 비교하고 중요한 집단별 오류와 점수의 보정을 검토합니다. 배포에는 관측·드리프트·피드백 검토가 필요하며 검증 점수 향상이 운영 결정 개선을 자동 보장하지는 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-65.svg)

**Follow-up: How would you prevent leakage between video frames?**

I would split by a relevant independent unit such as scene, time, site or capture session, rather than randomly distribute near-identical frames across sets.

**후속 질문: 영상 프레임 간 누출을 어떻게 막습니까?**

거의 같은 프레임을 무작위 분배하지 않고 장면·시간·현장·촬영 세션 같은 독립 단위로 분리하겠습니다.

**Whiteboard / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

[Official original schematic / 공식 원본](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview), [Ultralytics performance metrics](https://docs.ultralytics.com/guides/yolo-performance-metrics/)

### 54. How would you choose a classifier threshold under asymmetric costs? (V6-66)

I'd compare false-positive and false-negative consequences with the business owner. Precision, recall and the confusion matrix describe different aspects of performance; accuracy can be misleading with imbalanced data. I'd choose a threshold on validation data, evaluate it on a held-out test set and consider a human-review band. The operating threshold is a product and risk decision, not a universal value of 0.5.

**오류 비용이 다른 분류기의 임계값을 어떻게 정합니까?**

사업 책임자와 오탐·미탐의 결과를 비교하겠습니다. 정밀도·재현율·혼동행렬은 다른 측면을 설명하며 불균형 데이터의 정확도는 오해를 줄 수 있습니다. 검증 데이터로 임계값을 정하고 분리 시험셋으로 평가하며 사람 검토 구간도 고려합니다. 운영 임계값은 제품·위험 결정이지 보편적인 0.5가 아닙니다.

![Reference schematic](../cue/v6.2/diagrams/V6-66.svg)

**Follow-up: Is the confidence score a guaranteed probability?**

No. It needs calibration and validation for the intended population. A high score can still be wrong after a distribution shift.

**후속 질문: confidence가 보장된 확률입니까?**

아닙니다. 대상 집단에 대한 보정·검증이 필요합니다. 분포가 바뀌면 높은 점수도 틀릴 수 있습니다.

**Whiteboard / 도해 포인트**

- Accuracy = (TP+TN)/N can hide failure on rare cases; inspect prevalence and slices.
  정확도는 희귀 사례 실패를 숨길 수 있으므로 발생 비율·구간을 봅니다.
- Precision, recall and calibration answer different questions. Threshold choice changes operating behavior.
  정밀도·재현율·확률 보정은 다른 질문이며 임계값은 운영 동작을 바꿉니다.
- The arrows organize metric dependencies; counts are not generated as sequential processing stages.
  화살표는 지표 의존성이고 건수를 순서대로 생성하는 처리 단계가 아닙니다.

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html), [Ultralytics performance metrics](https://docs.ultralytics.com/guides/yolo-performance-metrics/)

### 55. How would you whiteboard a Kubernetes inference deployment? (V6-67)

I'd draw the client, gateway, Service and model-serving Pods, with a Deployment managing replicas and rollout. I'd show the scheduler placing Pods on eligible GPU nodes, then add configuration, secrets, readiness and telemetry. Model loading and warm-up affect readiness, and autoscaling needs a meaningful signal. Kubernetes manages workloads; it does not automatically make model versions compatible or protect business transactions.

**Kubernetes 추론 배포를 화이트보드에 어떻게 그립니까?**

클라이언트·게이트웨이·Service·모델 서빙 Pod를 그리고 Deployment의 복제·배포 관리를 표시하겠습니다. 스케줄러의 GPU 노드 배치, 설정·비밀정보·준비 상태·관측도 더합니다. 모델 적재·워밍업은 readiness에 영향을 주고 자동 확장에는 적절한 신호가 필요합니다. K8s가 버전 호환이나 업무 거래를 자동 보장하지는 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-67.svg)

**Follow-up: Why not use CPU utilization alone to scale GPU serving?**

CPU load may miss GPU saturation and queued work. I would evaluate queue age, concurrency, GPU metrics and latency against the actual workload and warm-up time.

**후속 질문: GPU 서빙을 CPU 사용률만으로 확장하면 안 됩니까?**

GPU 포화와 대기를 놓칠 수 있습니다. 실제 부하·워밍업 시간을 기준으로 큐 대기·동시성·GPU 지표·지연을 평가하겠습니다.

**Whiteboard / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

[Official original schematic / 공식 원본](https://kubernetes.io/docs/concepts/architecture/)

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [Kubernetes · cluster architecture and schematic](https://kubernetes.io/docs/concepts/architecture/), [Kubernetes · Service](https://kubernetes.io/docs/concepts/services-networking/service/), [Kubernetes · Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/), [Kubernetes · disruptions and PDB limits](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [Kubernetes Service](https://kubernetes.io/docs/concepts/services-networking/service/)

### 56. How would you diagnose a failed Kubernetes rollout? (V6-68)

I'd distinguish scheduling, image startup, model loading, readiness and request-path failures. I'd inspect events, resources, logs and traces with the service owner. A failed readiness check should prevent traffic to an unready instance, while liveness should not repeatedly kill a healthy but slow startup. I'd stop promotion, assess available capacity and roll back a compatible release if needed. Database changes and completed actions require separate recovery.

**Kubernetes 롤아웃 실패를 어떻게 진단합니까?**

스케줄링·이미지 기동·모델 적재·readiness·요청 경로 실패를 구분하겠습니다. 담당자와 이벤트·자원·로그·trace를 확인합니다. 준비되지 않은 인스턴스에는 트래픽을 막되 liveness가 느린 정상 기동을 반복 종료하지 않게 합니다. 승격을 멈추고 용량을 평가해 호환 릴리스로 롤백하며 DB 변경·완료 실행은 별도 복구합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-68.svg)

**Follow-up: Does restarting a Pod solve an out-of-memory problem?**

Not if the same workload still exceeds the limit. I would measure model, cache and concurrency memory, then adjust capacity or admission control before retrying.

**후속 질문: Pod 재시작으로 OOM이 해결됩니까?**

같은 부하가 계속 한도를 넘으면 해결되지 않습니다. 모델·캐시·동시성 메모리를 측정하고 용량·유입 제어를 조정한 뒤 재시도하겠습니다.

**Whiteboard / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

[Official original schematic / 공식 원본](https://kubernetes.io/docs/concepts/architecture/)

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [Kubernetes · cluster architecture and schematic](https://kubernetes.io/docs/concepts/architecture/), [Kubernetes · Service](https://kubernetes.io/docs/concepts/services-networking/service/), [Kubernetes · Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/), [Kubernetes · disruptions and PDB limits](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/)

### 57. What would Kubeflow add to a Kubernetes ML platform? (V6-69)

Kubernetes provides workload orchestration; Kubeflow projects provide ML-oriented capabilities such as repeatable pipelines and training workflows. I'd choose the components we need rather than install a full platform by default. A pipeline can connect data preparation, training, evaluation and artifact promotion with recorded parameters and outputs. I'd verify the supported versions, access controls and operational burden. My Kubernetes experience does not establish that I deployed Kubeflow in production.

**Kubernetes ML 플랫폼에 Kubeflow가 무엇을 더합니까?**

Kubernetes는 워크로드를 관리하고 Kubeflow 프로젝트는 반복 가능한 파이프라인·학습 흐름 같은 ML 기능을 제공합니다. 전체 설치를 기본으로 하지 않고 필요한 구성요소를 고르겠습니다. 데이터 준비·학습·평가·아티팩트 승격을 파라미터·출력 기록과 연결하고 버전·권한·운영 부담을 확인합니다. Kubernetes 경험을 Kubeflow 운영 배포 경험으로 주장하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-69.svg)

**Follow-up: Is a completed pipeline run proof of model quality?**

No. It shows execution completed under its checks. Quality requires suitable evaluation data, criteria and review before an artifact is promoted to serving.

**후속 질문: 파이프라인 성공이 모델 품질의 증거입니까?**

아닙니다. 설정한 점검 아래 실행이 끝났다는 뜻입니다. 서빙 승격 전에 적절한 평가 데이터·기준·검토가 필요합니다.

**Whiteboard / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

[Official original schematic / 공식 원본](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview), [Kubeflow Pipelines overview](https://www.kubeflow.org/docs/components/pipelines/overview/), [Kubeflow Trainer overview](https://www.kubeflow.org/docs/components/trainer/overview/)

### 58. How would you handle retries, caching and promotion in an ML pipeline? (V6-70)

I'd give each component explicit inputs, outputs and versioned artifacts. A cache key must represent the dependencies that affect its result; changing data or code must not silently reuse a stale result. Retries need idempotent artifact handling and a clear policy for expensive training. An evaluation gate separates training completion from approved deployment. I'd retain lineage and support rollback of the tested serving package.

**ML 파이프라인의 재시도·캐싱·승격을 어떻게 다룹니까?**

구성요소별 입력·출력·버전 아티팩트를 명시하겠습니다. 캐시 키는 결과에 영향을 주는 의존성을 반영해야 하며 데이터·코드 변경에 오래된 결과를 재사용하면 안 됩니다. 재시도에는 멱등 아티팩트 처리와 고비용 학습 정책이 필요합니다. 평가 게이트로 학습 완료와 배포 승인을 나누고 계보·검증 서빙 패키지의 롤백을 유지하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-70.svg)

**Follow-up: Can every training task be retried automatically?**

No. Repeating an invalid configuration wastes resources. I would classify failures, cap the retry budget and checkpoint only where the training implementation supports correct recovery.

**후속 질문: 모든 학습 작업을 자동 재시도해도 됩니까?**

아닙니다. 잘못된 설정을 반복하면 자원이 낭비됩니다. 실패를 구분하고 재시도 예산을 제한하며 올바른 복구를 지원하는 구현에서 체크포인트를 사용하겠습니다.

**Whiteboard / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

[Official original schematic / 공식 원본](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview), [Kubeflow Pipelines overview](https://www.kubeflow.org/docs/components/pipelines/overview/), [Kubeflow Trainer overview](https://www.kubeflow.org/docs/components/trainer/overview/)

### 59. How would you explain YOLO detection and instance segmentation? (V6-71)

Detection returns object locations as bounding boxes with labels and scores. Instance segmentation also represents each object's shape with a mask or contour. I'd choose the task from the inspection decision: counting blocks may use boxes, while shape or overlap may require masks. I'd validate small objects, occlusion and stitched-image boundaries on representative site data. Architecture and post-processing details depend on the selected model and version.

**YOLO의 객체 탐지와 인스턴스 분할을 어떻게 설명합니까?**

탐지는 경계 상자·라벨·점수로 위치를 반환하고 인스턴스 분할은 마스크·윤곽으로 개별 형태도 표현합니다. 블록 개수에는 상자, 형태·겹침에는 마스크처럼 검사 결정에서 작업을 고르겠습니다. 실제 현장 자료의 작은 객체·가림·합성 영상 경계를 검증하고 구조·후처리는 선택 모델과 버전에 맞게 확인합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-71.svg)

**Follow-up: Do all YOLO versions require NMS?**

No universal assumption is safe. I would check the exact implementation and exported model, then evaluate duplicate suppression, latency and task quality for that configuration.

**후속 질문: 모든 YOLO 버전이 NMS를 요구합니까?**

보편적으로 가정하지 않겠습니다. 정확한 구현·내보낸 모델을 확인하고 해당 설정의 중복 억제·지연·작업 품질을 평가하겠습니다.

**Whiteboard / 도해 포인트**

- Not every YOLO version or task requires the same postprocessing or NMS.
  YOLO 버전·과제마다 후처리·NMS가 같지는 않습니다.
- 95% inspection decision accuracy is not mAP; ≤3 min assessment is not GPU-only latency.
  검사 판단 정확도 95%는 mAP가 아니며 3분 이내 평가 시간은 GPU 추론 시간만이 아닙니다.
- Split by site or session to avoid adjacent-frame leakage.
  인접 프레임 누출을 막기 위해 현장·세션별로 분리합니다.

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [Ultralytics object detection](https://docs.ultralytics.com/tasks/detect/), [Ultralytics instance segmentation](https://docs.ultralytics.com/tasks/segment/), [Ultralytics performance metrics](https://docs.ultralytics.com/guides/yolo-performance-metrics/)

### 60. How would you evaluate and deploy a shipyard vision model? (V6-72)

I'd evaluate per-class precision and recall, localization at relevant IoU thresholds, and the actual inspection decision. I'd also measure end-to-end time, including image stitching, inference, post-processing and review. I'd split evaluation by site or capture session to reduce leakage, then test target hardware and drift. Vivity's reported 95 percent inspection decision accuracy and time improvement are not automatically a published mAP score or a GPU-only latency benchmark.

**조선소 비전 모델을 어떻게 평가하고 배포합니까?**

클래스별 정밀도·재현율, 적절한 IoU의 위치 정확성과 실제 검사 판단을 평가하겠습니다. 영상 합성·추론·후처리·검토 전체 시간도 측정합니다. 현장·촬영 세션으로 평가를 분리해 누출을 줄이고 대상 하드웨어·드리프트를 시험합니다. Vivity의 검사 판단 정확도 95%와 시간 개선을 공개 mAP 점수나 GPU 단독 지연으로 바꾸지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-72.svg)

**Follow-up: Would you optimize mAP or the business decision first?**

I would define the decision and failure costs first, then use detection metrics to diagnose it. A higher average score can hide critical missed objects or an unusable workflow time.

**후속 질문: mAP와 업무 판단 중 무엇을 먼저 최적화합니까?**

결정과 오류 비용을 먼저 정하고 탐지 지표로 원인을 진단하겠습니다. 평균 점수가 높아도 중요한 미탐이나 사용할 수 없는 처리 시간이 숨을 수 있습니다.

**Whiteboard / 도해 포인트**

- Not every YOLO version or task requires the same postprocessing or NMS.
  YOLO 버전·과제마다 후처리·NMS가 같지는 않습니다.
- 95% inspection decision accuracy is not mAP; ≤3 min assessment is not GPU-only latency.
  검사 판단 정확도 95%는 mAP가 아니며 3분 이내 평가 시간은 GPU 추론 시간만이 아닙니다.
- Split by site or session to avoid adjacent-frame leakage.
  인접 프레임 누출을 막기 위해 현장·세션별로 분리합니다.

**Scope / 검증 범위:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**Sources / 출처:** [Ultralytics object detection](https://docs.ultralytics.com/tasks/detect/), [Ultralytics instance segmentation](https://docs.ultralytics.com/tasks/segment/), [Ultralytics performance metrics](https://docs.ultralytics.com/guides/yolo-performance-metrics/)

### 61. How would you safely turn structured LLM output into a business action? (V6-75)

I would separate syntax, schema, authorization and business validation. Constrained decoding can help produce a supported JSON shape, but it cannot prove that an account exists, inventory is available or the user may commit a booking. The application parses a bounded response, validates types and enums, checks permissions and live business invariants, and executes through an idempotent service. Unknown tools, extra privileged fields and stale versions are rejected. Irreversible or high-value actions require an explicit approval policy. Evaluation includes malformed output, correct-looking but unauthorized requests, timeouts and repeated execution.

**구조화된 LLM 출력을 어떻게 안전한 업무 실행으로 연결하겠습니까?**

문법·스키마·권한·업무 검증을 분리하겠습니다. 제약 디코딩은 지원되는 JSON 형태 생성에 도움이 되지만 계정 존재·재고 가용성·예약 실행 권한을 증명하지 못합니다. 애플리케이션에서 크기가 제한된 응답을 파싱하고 타입·열거형, 권한, 실시간 업무 불변 조건을 검증한 뒤 멱등 서비스로 실행합니다. 알 수 없는 도구·과도한 권한 필드·오래된 버전을 거부합니다. 되돌리기 어렵거나 고가인 작업에는 명시적인 승인 정책을 적용하고 형식 오류·그럴듯한 무권한 요청·시간 초과·중복 실행을 평가하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-75.svg)

**Follow-up: Is a valid JSON response safe to execute?**

No. Valid structure is only the first gate. Business ownership and current state decide whether an action is valid, and the model never grants itself permission.

**후속 질문: 올바른 JSON이면 안전하게 실행할 수 있습니까?**

아닙니다. 올바른 구조는 첫 관문일 뿐입니다. 실행 유효성은 업무 담당 서비스와 현재 상태가 판단하며 모델이 스스로 권한을 부여할 수 없습니다.

**Whiteboard / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html)

### 62. How would you evaluate a rare-event ML classifier in an AI workflow? (V6-77)

I would define the action and the cost of missed events and false alarms before choosing a metric. A majority-class predictor can look accurate while missing every rare case. I would inspect class prevalence, precision-recall curves, recall at an acceptable review load and performance by customer or site. Probability calibration needs a separate check on representative held-out data. Thresholds are chosen using expected harm, review capacity and business outcomes, then monitored after release. A good offline score is insufficient if changed prevalence or delayed labels make the operational decision unreliable.

**AI 업무 흐름에서 희귀 이벤트 분류기를 어떻게 평가하겠습니까?**

지표보다 먼저 실행 목적과 미탐·오탐의 비용을 정하겠습니다. 다수 클래스만 예측해도 정확도는 높아 보이지만 희귀 사례를 전부 놓칠 수 있습니다. 클래스 비율·정밀도-재현율 곡선·허용 검토량에서의 재현율·고객·현장별 성능을 확인하겠습니다. 확률 보정은 대표성 있는 미사용 데이터로 별도 검증합니다. 예상 피해·검토 역량·업무 결과를 기준으로 임계값을 정하고 출시 후에도 관측하겠습니다. 발생 비율 변화나 지연 라벨 때문에 운영 판단이 불안정하면 오프라인 점수만으로 충분하지 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-77.svg)

**Follow-up: ROC-AUC improved. Why might Product still reject the model?**

The operating point may create too many false alerts or miss costly cases. I would compare the actual review queue, decision thresholds and customer impact rather than rely on a global ranking score.

**후속 질문: ROC-AUC가 좋아졌는데 제품팀이 거부할 수 있는 이유는 무엇입니까?**

실제 운영 임계점에서 오탐이 너무 많거나 비용이 큰 사례를 놓칠 수 있습니다. 전체 순위 점수보다 실제 검토 큐·임계값·고객 영향을 비교하겠습니다.

**Whiteboard / 도해 포인트**

- Accuracy = (TP+TN)/N can hide failure on rare cases; inspect prevalence and slices.
  정확도는 희귀 사례 실패를 숨길 수 있으므로 발생 비율·구간을 봅니다.
- Precision, recall and calibration answer different questions. Threshold choice changes operating behavior.
  정밀도·재현율·확률 보정은 다른 질문이며 임계값은 운영 동작을 바꿉니다.
- The arrows organize metric dependencies; counts are not generated as sequential processing stages.
  화살표는 지표 의존성이고 건수를 순서대로 생성하는 처리 단계가 아닙니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html)

### 63. How do you prevent training-serving skew and future-data leakage? (V6-78)

I would version the feature definition and reuse equivalent transformations in training and serving. For each training example, a point-in-time join must use only feature values available at that prediction time, including ingestion delay. Historical offline records and low-latency online values serve different needs; an online latest-value store is not a historical training dataset. I would test null handling, categorical vocabularies, time zones and freshness, then compare sampled served features with reconstructed training features. A feature store supports consistency but does not automatically fix an incorrect temporal join.

**학습-서빙 불일치와 미래 데이터 누출을 어떻게 막겠습니까?**

피처 정의를 버전 관리하고 학습·서빙에 동등한 변환을 적용하겠습니다. 학습 예제별 시점 조인은 수집 지연까지 고려해 그 예측 시점에 이용 가능했던 값만 사용해야 합니다. 이력 기반 오프라인 기록과 저지연 온라인 값의 목적은 다르며 최신값 저장소가 이력 학습 데이터인 것은 아닙니다. 결측 처리·범주 사전·시간대·신선도를 검증하고 실제 서빙 피처 표본과 재구성한 학습 피처를 비교하겠습니다. 피처 스토어가 잘못된 시간 조인을 자동으로 해결하지는 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-78.svg)

**Follow-up: Would joining the latest customer status be safe?**

Not for a historical prediction if that status became available later. It can leak the outcome. I would join on event time and availability time under a documented policy.

**후속 질문: 고객의 최신 상태를 조인하면 안전합니까?**

과거 예측 시점보다 뒤에 이용 가능해진 상태라면 안전하지 않고 결과가 누출될 수 있습니다. 문서화한 정책에 따라 이벤트 시각과 이용 가능 시각을 함께 고려하겠습니다.

**Whiteboard / 도해 포인트**

- Latest online values must not be joined into a historical training example indiscriminately.
  온라인 최신 값을 과거 학습 예제에 무분별하게 조인하면 안 됩니다.
- Calibration and business threshold choice are separate from ranking metrics.
  확률 보정·업무 임계값 선택은 순위 지표와 별도입니다.

[Official original schematic / 공식 원본](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html)

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [AWS · Feature Store architecture](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html), [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html)

### 64. How would you monitor ML quality when labels arrive weeks later? (V6-79)

I would separate operational health, input or prediction drift, and eventual decision quality. Schema failures, missing features and latency are immediate signals. Distribution shifts indicate a change that needs investigation; they do not prove an accuracy drop. When labels arrive, I would join them to immutable prediction IDs and model versions, correct for incomplete observation windows, and evaluate customer and risk slices. Retraining requires verified data and a held-out improvement gate. I would avoid retraining automatically on every drift alert or treating user clicks as unquestioned ground truth.

**정답 라벨이 몇 주 뒤에 도착하면 ML 품질을 어떻게 관측하겠습니까?**

운영 상태·입력 또는 예측 분포 변화·최종 판단 품질을 나누겠습니다. 스키마 오류·피처 누락·지연은 즉시 확인할 수 있습니다. 분포 변화는 조사 신호이지 정확도 하락의 증명은 아닙니다. 라벨이 도착하면 불변 예측 ID·모델 버전에 조인하고 관측 기간이 덜 지난 표본을 구분해 고객·위험 구간별로 평가하겠습니다. 재학습에는 검증된 데이터와 미사용 평가 개선 기준이 필요합니다. 모든 드리프트 경고에 자동 재학습하거나 사용자 클릭을 무조건 정답으로 간주하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-79.svg)

**Follow-up: If drift is high but labeled quality is stable, do you roll back?**

Not automatically. I would check coverage, label delay and high-risk slices, then decide whether to continue, restrict or investigate. Drift and quality are related but different signals.

**후속 질문: 드리프트는 크지만 라벨 기반 품질은 안정적이면 롤백합니까?**

자동 롤백하지는 않습니다. 평가 범위·라벨 지연·고위험 구간을 확인한 뒤 유지·제한·조사 여부를 결정하겠습니다. 분포 변화와 품질은 관련이 있지만 다른 신호입니다.

**Whiteboard / 도해 포인트**

- Drift is a proxy signal, not labeled accuracy. Do not auto-retrain on every alert.
  드리프트는 대리 신호이지 라벨 정확도가 아니며 모든 경보에 자동 재학습하지 않습니다.
- Handle delayed or missing labels before comparing quality windows.
  품질 기간을 비교하기 전에 라벨 지연·누락을 다룹니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html)

### 65. How would you run an online experiment for an enterprise AI feature? (V6-80)

I would first pass offline safety and quality checks, then define one primary customer outcome, guardrails and a stable randomization unit. In a shared enterprise workflow, tenant or account assignment may reduce contamination compared with randomizing each request. I would record assignment, model and prompt versions, exposure and outcomes. I would agree on sample size, minimum detectable effect and stopping rules before observing results. Latency, cost, permission failures and escalation rates remain guardrails. A short canary tests rollout safety; it is not automatically a statistically valid A/B experiment.

**기업용 AI 기능의 온라인 실험을 어떻게 설계하겠습니까?**

오프라인 안전·품질 검증을 먼저 통과한 뒤 주요 고객 성과 하나, 보호 지표, 안정적인 무작위 배정 단위를 정하겠습니다. 공유되는 기업 업무에서는 요청별 배정보다 테넌트·계정별 배정이 실험 오염을 줄일 수 있습니다. 배정·모델·프롬프트 버전·노출·성과를 기록하고 결과를 보기 전에 표본 크기·최소 검출 효과·중단 규칙을 합의하겠습니다. 지연·비용·권한 오류·에스컬레이션 비율은 보호 지표입니다. 짧은 카나리는 배포 안전성 확인이며 곧바로 통계적으로 유효한 A/B 실험이 되지는 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-80.svg)

**Follow-up: Can we stop as soon as the dashboard turns green?**

Only under a pre-agreed valid sequential design or stopping rule. Repeatedly checking ordinary significance and stopping at a favorable moment can produce misleading conclusions.

**후속 질문: 대시보드가 좋아 보이면 즉시 실험을 끝내도 됩니까?**

미리 합의한 유효한 순차 검정이나 중단 규칙을 따를 때만 가능합니다. 일반 유의성을 반복 확인하다 유리한 순간에 중단하면 잘못된 결론을 낼 수 있습니다.

**Whiteboard / 도해 포인트**

- Canary rollout safety is not a substitute for a properly randomized experiment.
  카나리 배포 안전성은 적절한 무작위 실험을 대체하지 않습니다.
- Avoid repeatedly checking ordinary significance and stopping only at a favorable moment.
  일반 유의성을 반복 확인하다 유리한 순간에만 중단하지 않습니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

### 66. What would you check before deploying a GPU inference container? (V6-88)

I would validate GPU visibility, host-driver and container-runtime compatibility, framework and CUDA requirements, and model-loading memory on the target node. The container does not replace the host GPU driver. Startup should verify artifacts and warm the model before readiness passes. During termination, the service stops admitting new work, drains or safely cancels existing work within a bounded grace period, and records unfinished durable jobs for recovery. I would test cold starts, out-of-memory failures and interrupted requests, rather than only checking whether the process starts.

**GPU 추론 컨테이너를 배포하기 전에 무엇을 확인하겠습니까?**

대상 노드에서 GPU 노출·호스트 드라이버·컨테이너 런타임 호환성, 프레임워크·CUDA 요구와 모델 로딩 메모리를 검증하겠습니다. 컨테이너가 호스트 GPU 드라이버를 대체하지는 않습니다. 아티팩트 검증·모델 워밍업 후 준비 상태를 통과하게 하겠습니다. 종료할 때 신규 요청을 중단하고 제한된 유예 시간 안에 기존 작업을 마무리하거나 안전하게 취소하며, 미완료 영속 작업은 복구 가능하게 기록합니다. 프로세스 실행 여부만 보지 않고 콜드 스타트·메모리 부족·중단 요청을 시험하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-88.svg)

**Follow-up: Would you mark the model ready as soon as the HTTP port opens?**

No. A listening port does not prove the model is loaded or a representative request can succeed. Readiness must reflect the actual serving dependency.

**후속 질문: HTTP 포트가 열리자마자 모델이 준비됐다고 판단합니까?**

아닙니다. 포트가 열려도 모델 로딩이나 대표 요청 성공을 보장하지 못합니다. 준비 상태는 실제 서빙 의존성을 반영해야 합니다.

**Whiteboard / 도해 포인트**

- A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.
  리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다.
- An image does not include the host GPU driver, and a writable layer is not durable storage.
  이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다.
- Image integrity, runtime authorization and model artifact integrity are distinct checks.
  이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Docker · containers and images](https://docs.docker.com/get-started/docker-overview/), [Docker · multi-stage builds](https://docs.docker.com/build/building/multi-stage/), [NVIDIA · Container Toolkit architecture](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/arch-overview.html), [Kubernetes · startup, readiness and liveness](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/)

### 67. How would you scale GPU inference without creating a queueing collapse? (V6-91)

I would set realistic resource requests, enforce bounded admission and measure queue delay, token workload and service latency. The scheduler places Pods using requests and available resources; limits are runtime constraints, not a promise of reserved performance. HPA changes desired Pod replicas from configured metrics, while a node autoscaler addresses suitable node capacity. A new GPU node still needs provisioning, image pull, weight loading and warmup. I would keep enough baseline capacity for the SLO and use backpressure or a controlled fallback while scaling catches up.

**큐가 붕괴하지 않게 GPU 추론을 어떻게 확장하겠습니까?**

현실적인 자원 요청량과 유한 입장 제어를 설정하고 큐 지연·토큰 부하·서비스 지연을 측정하겠습니다. 스케줄러는 요청량·가용 자원으로 배치하며 limit은 런타임 제약이지 성능 예약 약속이 아닙니다. HPA는 설정된 지표로 희망 Pod 수를 바꾸고 노드 오토스케일러는 적합한 노드 용량을 다룹니다. 새 GPU 노드도 프로비저닝·이미지 다운로드·가중치 로딩·워밍업이 필요합니다. SLO를 위한 기본 용량을 확보하고 확장이 따라올 때까지 역압·통제된 대안을 사용하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-91.svg)

**Follow-up: Why did HPA add replicas but latency stay high?**

The Pods may be pending, warming, or blocked on a shared model endpoint, database or quota. More replicas cannot repair an unchanged downstream bottleneck.

**후속 질문: HPA가 복제본을 늘렸는데 지연이 그대로인 이유는 무엇입니까?**

Pod가 미배치·워밍업 상태이거나 공통 모델 엔드포인트·DB·할당량에 막혔을 수 있습니다. 하위 병목이 그대로면 복제본 증가로 해결되지 않습니다.

**Whiteboard / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

[Official original schematic / 공식 원본](https://kubernetes.io/docs/concepts/architecture/)

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Kubernetes · cluster architecture and schematic](https://kubernetes.io/docs/concepts/architecture/), [Kubernetes · Service](https://kubernetes.io/docs/concepts/services-networking/service/), [Kubernetes · Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/), [Kubernetes · disruptions and PDB limits](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/), [Kubernetes · requests and limits](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/)

### 68. How would you roll out a model service across zones safely? (V6-92)

I would keep healthy capacity during rollout, use meaningful startup and readiness probes, and distribute replicas across failure domains with enough available capacity. I would test traffic draining and compare model-version quality before promotion. A PodDisruptionBudget constrains supported voluntary evictions; it does not prevent involuntary node or zone failures and does not replace a Deployment rollout strategy. Model and prompt rollback must also remain compatible with data schemas and external side effects. The success condition is a recovered customer journey, not merely a green Pod count.

**여러 존의 모델 서비스를 어떻게 안전하게 배포하겠습니까?**

배포 중 정상 용량을 유지하고 의미 있는 startup·readiness probe를 사용하며 충분한 여유 용량과 함께 장애 도메인별로 복제본을 분산하겠습니다. 트래픽 배출과 버전별 모델 품질을 검증한 뒤 승격합니다. PDB는 지원되는 자발적 퇴거를 제한할 뿐 비자발적 노드·존 장애를 막거나 Deployment 배포 전략을 대체하지 않습니다. 모델·프롬프트 롤백은 데이터 스키마·외부 부수 효과와도 호환돼야 합니다. 정상 Pod 수보다 고객 여정 복구를 성공 기준으로 삼겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-92.svg)

**Follow-up: Would a PDB with minAvailable guarantee zone resilience?**

No. Placement, independent capacity, dependencies and failover behavior determine zone resilience. A PDB alone cannot create that architecture.

**후속 질문: minAvailable을 둔 PDB면 존 장애 복원력이 보장됩니까?**

아닙니다. 배치·독립 용량·의존성·장애 전환 동작이 복원력을 결정합니다. PDB만으로 해당 구조를 만들 수 없습니다.

**Whiteboard / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

[Official original schematic / 공식 원본](https://kubernetes.io/docs/concepts/architecture/)

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Kubernetes · cluster architecture and schematic](https://kubernetes.io/docs/concepts/architecture/), [Kubernetes · Service](https://kubernetes.io/docs/concepts/services-networking/service/), [Kubernetes · Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/), [Kubernetes · disruptions and PDB limits](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/)

### 69. How would you design disaster recovery for an AI platform on AWS? (V6-96)

I would agree on recovery time and acceptable data loss for each customer workflow, then identify its authoritative records, model artifacts, indexes, secrets and regional dependencies. Multi-zone availability does not equal multi-region recovery. Replication can copy corruption, so tested backups and restore procedures remain necessary. Rebuilt indexes must reproduce permissions and deletion state; a recovered model endpoint alone does not restore the business service. I would run a restore exercise, measure achieved RTO and RPO, and document quota, key access and failover limitations before promising a recovery objective.

**AWS AI 플랫폼의 재해 복구를 어떻게 설계하겠습니까?**

고객 업무별 복구 시간·허용 데이터 손실을 합의하고 원장·모델 아티팩트·인덱스·비밀값·리전 의존성을 식별하겠습니다. 멀티존 가용성이 멀티리전 복구와 같지는 않습니다. 복제는 손상도 전파할 수 있어 검증된 백업·복원 절차가 필요합니다. 재구축한 인덱스에도 권한·삭제 상태를 복원해야 하며 모델 엔드포인트만 복구해서 업무 서비스가 돌아오는 것은 아닙니다. 복원 훈련으로 실제 RTO·RPO를 측정하고 할당량·키 접근·장애 전환 한계를 문서화한 뒤 목표를 약속하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-96.svg)

**Follow-up: Would a successful backup job prove a successful recovery?**

No. I would verify restoration, decryption, application compatibility and a real customer transaction under the target recovery conditions.

**후속 질문: 백업 작업 성공이 복구 성공을 증명합니까?**

아닙니다. 목표 복구 조건에서 복원·복호화·애플리케이션 호환성·실제 고객 트랜잭션을 검증하겠습니다.

**Whiteboard / 도해 포인트**

- Availability across zones is different from disaster recovery across regions.
  존 가용성과 리전 재해 복구는 다릅니다.
- Replication can propagate corruption; a backup job must be followed by a tested restore.
  복제는 손상도 전파하므로 백업 작업 이후 실제 복원을 시험해야 합니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [AWS Well-Architected · disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html)

## LLM 파인튜닝 / LLM fine-tuning · 15

### 70. Would you use LoRA or QLoRA for a document-processing model? (V6-21)

I would consider adaptation only after identifying a repeatable task failure that retrieval and prompting do not solve. LoRA trains low-rank updates while keeping the base weights frozen. QLoRA uses a frozen, four-bit quantized base with trainable adapters, which can reduce training memory. For IDP, a candidate use might be consistent field extraction or domain-specific output behavior, rather than storing changing facts. I would compare an unchanged baseline, a prompt or retrieval improvement and an adapter candidate on a held-out set. The decision would depend on measured extraction quality, operational simplicity and total cost.

**문서 처리 모델에 LoRA나 QLoRA를 사용하겠습니까?**

검색과 프롬프트로 해결되지 않는 반복적인 업무 실패를 확인한 뒤 적응 학습을 검토하겠습니다. LoRA는 기반 가중치를 고정하고 낮은 rank의 갱신을 학습합니다. QLoRA는 고정된 4비트 양자화 기반 모델과 학습 가능한 어댑터를 사용해 학습 메모리를 줄일 수 있습니다. IDP에서는 바뀌는 사실을 저장하기보다 일관된 필드 추출이나 도메인 출력 행동이 후보입니다. 미변경 기준 모델, 프롬프트·검색 개선, 어댑터 후보를 분리된 평가셋으로 비교하겠습니다. 측정된 추출 품질, 운영 복잡도와 총비용을 기준으로 결정하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-21.svg)

**Follow-up: Explain the low-rank update precisely.**

For a weight matrix W, LoRA represents an update as a scaled product B times A, with a rank much smaller than the original dimensions. W stays frozen and the adapter parameters are trained. Rank, target layers and data quality are experimental choices, not universal defaults.

**후속 질문: 낮은 rank의 갱신을 정확하게 설명해 주세요.**

가중치 행렬 W에 대해 LoRA는 원래 차원보다 작은 rank를 가진 B와 A의 곱을 스케일링해 갱신을 표현합니다. W는 고정하고 어댑터 파라미터를 학습합니다. rank, 적용 계층과 데이터 품질은 보편 상수가 아니라 실험 항목입니다.

**Whiteboard / 도해 포인트**

- LoRA: y = Wx + sBAx. Frozen weights participate in forward computation.
  LoRA에서 동결 가중치도 순전파에 참여합니다.
- QLoRA reduces base-weight storage; activation, optimizer and serving-cache memory remain separate.
  QLoRA의 기반 저장량 감소와 활성값·옵티마이저·서빙 캐시 메모리는 별도입니다.
- Rank and target modules need experiments; no actual training run or GPU count is asserted.
  rank·대상 모듈은 실험 대상이며 실제 학습 수행·GPU 수를 주장하지 않습니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [LoRA · original paper](https://arxiv.org/abs/2106.09685), [QLoRA · original paper](https://arxiv.org/abs/2305.14314), [LoRA paper](https://arxiv.org/abs/2106.09685), [QLoRA paper](https://arxiv.org/abs/2305.14314)

### 71. When would you build an in-house LLM instead of adapting a model? (V6-22)

I'd compare strategic control, data rights, task quality, deployment constraints and total lifecycle cost. Training from scratch needs a credible data and compute programme, research capacity and ongoing evaluation. An existing licensed model with retrieval or adaptation may solve the product problem sooner. I'd start with a measured baseline and fund the smallest experiment that tests our differentiation. My application-AI experience doesn't establish a foundation-model training record.

**자체 LLM 개발과 기존 모델 적응을 어떻게 선택합니까?**

전략적 통제·데이터 권리·작업 품질·배포 제약·생애 비용을 비교하겠습니다. 처음부터 학습하려면 데이터·연산·연구 역량·지속 평가 계획이 필요합니다. 라이선스 모델에 검색·적응을 적용하는 편이 빠를 수 있습니다. 기준 모델과 차별화를 검증할 최소 실험부터 시작하며, 애플리케이션 AI 경험을 기반 모델 학습 이력으로 주장하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-22.svg)

**Follow-up: What is the stop condition?**

An agreed quality or control advantage that fails to justify lifecycle cost after the bounded experiment. Ownership alone is not a business outcome.

**후속 질문: 중단 기준은 무엇입니까?**

제한된 실험 뒤 합의한 품질·통제 이점이 생애 비용을 정당화하지 못하면 중단합니다. 자체 보유 자체가 사업 성과는 아닙니다.

**Whiteboard / 도해 포인트**

- These are alternatives chosen by failure mechanism, not mandatory stages in a pipeline.
  실패 원인별 대안이며 모두 거쳐야 하는 처리 단계가 아닙니다.
- Use an agent only when variable planning earns its extra risk and operating cost.
  가변 계획이 추가 위험·운영 비용을 정당화할 때 에이전트를 사용합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [LoRA paper](https://arxiv.org/abs/2106.09685), [QLoRA paper](https://arxiv.org/abs/2305.14314)

### 72. How would you prepare training data without leakage? (V6-23)

I'd verify rights, provenance, sensitive-data handling and label quality before training. I'd split by the unit that can leak: document family, customer, time period or source, not just random rows. Near-duplicate detection matters when templates repeat. Evaluation examples must not enter training or prompt development indirectly. I'd keep data versions, removal procedures and an audit trail so a useful model doesn't depend on uncontrolled data reuse.

**데이터 누출 없이 학습 데이터를 어떻게 준비합니까?**

학습 전에 권리·출처·민감정보 처리·라벨 품질을 확인하겠습니다. 행을 무작위로 나누는 것보다 문서 계열·고객·기간·출처처럼 누출 가능한 단위로 분리합니다. 반복 양식의 근접 중복을 찾고 평가 예제가 학습·프롬프트 개발에 간접 유입되지 않게 하며 데이터 버전·삭제 절차·감사 기록을 유지하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-23.svg)

**Follow-up: Why is a random split risky for IDP?**

Near-identical templates or pages can enter both sets and inflate performance. I would hold out relevant document families and test unseen layouts.

**후속 질문: IDP에서 무작위 분리가 왜 위험합니까?**

거의 같은 양식·페이지가 양쪽에 들어가 성능이 부풀 수 있습니다. 문서 계열을 분리하고 미지의 레이아웃을 시험하겠습니다.

**Whiteboard / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

[Official original schematic / 공식 원본](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview), [Hugging Face / Text generation](https://huggingface.co/docs/transformers/en/llm_tutorial), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217)

### 73. How do pretraining, SFT and preference optimization differ? (V6-24)

Pretraining learns broad patterns from a large corpus through a prediction objective. Supervised fine-tuning teaches desired responses from examples. Preference optimization uses comparisons or rewards to shape behaviour. These stages solve different problems and do not automatically add current factual knowledge or secure tool execution. I would choose a stage based on measured failures, available data and licensing, then test regressions and deployment cost before promotion.

**사전학습·SFT·선호 최적화의 차이는 무엇입니까?**

사전학습은 대규모 말뭉치와 예측 목적을 통해 넓은 패턴을 학습합니다. SFT는 예제로 원하는 응답을 가르치고 선호 최적화는 비교·보상을 통해 행동을 조정합니다. 현재 사실이나 안전한 도구 실행을 자동 보장하지는 않습니다. 측정된 실패·데이터·라이선스로 단계를 선택하고 승격 전에 회귀와 배포 비용을 시험하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-24.svg)

**Follow-up: Can you claim RLHF experience from using an API?**

No. Integrating a model is different from running its training programme. I would state my actual architecture and implementation contribution and discuss training as a proposed approach.

**후속 질문: API를 사용했다면 RLHF 경험이라고 말할 수 있습니까?**

아닙니다. 모델 연동과 학습 수행은 다릅니다. 실제 설계·구현 기여를 말하고 학습은 제안 방식으로 구분하겠습니다.

**Whiteboard / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

[Official original schematic / 공식 원본](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview), [Hugging Face / Text generation](https://huggingface.co/docs/transformers/en/llm_tutorial)

### 74. What would a defensible fine-tuning experiment look like? (V6-25)

I'd define a repeatable failure and freeze a held-out evaluation set. I'd compare the base model, improved prompting or retrieval, and an adapter candidate under the same task conditions. I'd track data version, rank, target layers, learning settings and checkpoints. Promotion requires task improvement without unacceptable regressions in safety, latency or cost. I'd start small and stop if simpler changes deliver the same value.

**타당한 미세조정 실험을 어떻게 설계합니까?**

반복 실패를 정의하고 분리 평가셋을 고정하겠습니다. 같은 조건에서 기반 모델, 프롬프트·검색 개선과 어댑터 후보를 비교합니다. 데이터 버전·rank·적용 계층·학습 설정·체크포인트를 기록하고 안전·지연·비용의 허용 불가 회귀 없이 작업이 개선될 때 승격하겠습니다. 단순한 변경으로 같은 가치를 내면 학습을 중단합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-25.svg)

**Follow-up: Which rank is best?**

There is no universal best rank. I would choose candidates within the memory budget and compare held-out task quality and serving complexity.

**후속 질문: 어떤 rank가 가장 좋습니까?**

보편적인 최적 rank는 없습니다. 메모리 예산 내 후보로 분리 작업 품질과 서빙 복잡도를 비교하겠습니다.

**Whiteboard / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

[Official original schematic / 공식 원본](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview), [LoRA paper](https://arxiv.org/abs/2106.09685), [QLoRA paper](https://arxiv.org/abs/2305.14314)

### 75. Walk through a fine-tuning training step, including gradients. (V6-81)

I would take a versioned batch, run a forward pass, compute a masked task loss, backpropagate through the graph and update only trainable parameters with the optimizer. I would clear gradients at the correct boundary, handle accumulation explicitly and record the effective batch size. With adapters, frozen weights still participate in the forward computation, while updates target the selected adapter parameters. Training mode affects dropout; evaluation uses appropriate inference settings and a held-out set. I would inspect loss, gradient norms and sample outputs rather than accept a decreasing loss as proof of better product behavior.

**그래디언트를 포함해 파인튜닝 학습 한 단계를 설명해 주세요.**

버전이 고정된 배치를 순전파하고 마스크를 반영한 과제 손실을 계산한 뒤 그래프를 역전파해 옵티마이저로 학습 가능 파라미터만 갱신하겠습니다. 올바른 경계에서 그래디언트를 초기화하고 누적 여부와 유효 배치 크기를 명시하겠습니다. 어댑터 학습에서는 동결 가중치도 순전파에 참여하지만 갱신은 선택한 어댑터 파라미터에 적용됩니다. 학습 모드는 드롭아웃에 영향을 주며 평가는 적절한 추론 설정과 미사용 데이터로 합니다. 손실 감소만으로 제품 개선을 단정하지 않고 그래디언트 노름과 출력 표본도 확인하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-81.svg)

**Follow-up: Does a larger gradient accumulation value make training identical to a larger batch?**

It can approximate an effective batch under compatible loss scaling, but normalization behavior, stochasticity and optimizer or scheduler step timing can differ. I would verify the actual implementation.

**후속 질문: 그래디언트 누적을 늘리면 더 큰 배치와 완전히 같습니까?**

적절한 손실 스케일링에서는 유효 배치를 근사하지만 정규화 동작·확률적 연산·옵티마이저나 스케줄러 실행 시점이 달라질 수 있습니다. 실제 구현을 확인하겠습니다.

**Whiteboard / 도해 포인트**

- Loss scaling and clipping order must match the framework and accumulation policy.
  손실 스케일링·클리핑 순서는 프레임워크·누적 정책과 맞아야 합니다.
- A decreasing training loss or successful step is not held-out quality evidence.
  학습 손실 감소·갱신 성공은 미사용 품질의 증거가 아닙니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [PyTorch · automatic differentiation](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html), [PyTorch · Automatic Mixed Precision](https://docs.pytorch.org/docs/stable/amp.html)

### 76. How would you diagnose overfitting in a document or language model? (V6-82)

I would compare training and validation curves on leakage-resistant splits and inspect errors by template, customer, language and document type. A widening gap suggests poor generalization, but mismatched distributions or label problems can create similar symptoms. I would test data cleanup, stronger coverage, lower learning rate, early stopping and appropriate regularization before adding model capacity. Dropout behaves differently in training and evaluation; normalization choices also matter. I would choose the checkpoint using validation criteria and reserve the final test set for the agreed assessment, rather than repeatedly tuning against it.

**문서·언어 모델의 과적합을 어떻게 진단하겠습니까?**

누출을 막은 분리 방식으로 학습·검증 곡선을 비교하고 양식·고객·언어·문서 유형별 오류를 보겠습니다. 격차 확대는 일반화 문제의 신호이지만 분포 불일치나 라벨 오류도 비슷한 증상을 만듭니다. 모델 크기를 늘리기 전에 데이터 정제·범위 확대·낮은 학습률·조기 종료·적절한 정규화를 시험하겠습니다. 드롭아웃은 학습과 평가 동작이 다르고 정규화 선택도 중요합니다. 검증 기준으로 체크포인트를 선택하고 최종 테스트 세트를 반복 튜닝에 사용하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-82.svg)

**Follow-up: Would zero training loss be a success criterion?**

No. It may mean memorization or an incorrectly masked task. Success is held-out task quality, safety and a useful customer outcome under deployment constraints.

**후속 질문: 학습 손실 0을 성공 기준으로 삼겠습니까?**

아닙니다. 암기나 잘못된 과제 마스킹의 결과일 수 있습니다. 성공은 배포 제약하에서의 미사용 과제 품질·안전성·고객 성과로 판단합니다.

**Whiteboard / 도해 포인트**

- Loss scaling and clipping order must match the framework and accumulation policy.
  손실 스케일링·클리핑 순서는 프레임워크·누적 정책과 맞아야 합니다.
- A decreasing training loss or successful step is not held-out quality evidence.
  학습 손실 감소·갱신 성공은 미사용 품질의 증거가 아닙니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [PyTorch · automatic differentiation](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html), [PyTorch · Automatic Mixed Precision](https://docs.pytorch.org/docs/stable/amp.html)

### 77. How would you choose distributed training parallelism for an LLM? (V6-83)

Data parallelism replicates the model and synchronizes gradients across different batches; it does not solve a model that cannot fit on one device by itself. FSDP-style approaches shard parameters, gradients and optimizer state, with communication and transient memory costs. Tensor parallelism splits layer computation, while pipeline parallelism partitions layers and introduces scheduling considerations. I would estimate weights, optimizer state, gradients and activations, then measure the interconnect, communication time and checkpoint cost. The simplest configuration that meets memory and throughput needs is my baseline, not the most complicated hybrid.

**LLM 분산 학습의 병렬화 방식을 어떻게 선택하겠습니까?**

데이터 병렬은 모델을 복제하고 서로 다른 배치의 그래디언트를 동기화하므로 한 장에 모델 자체가 들어가지 않는 문제를 단독으로 해결하지는 못합니다. FSDP 계열은 파라미터·그래디언트·옵티마이저 상태를 분할하지만 통신과 순간 메모리 비용이 있습니다. 텐서 병렬은 계층 연산을 나누고 파이프라인 병렬은 계층을 나누며 스케줄링을 고려해야 합니다. 가중치·옵티마이저 상태·그래디언트·활성값을 추산한 뒤 연결망·통신 시간·체크포인트 비용을 측정하겠습니다. 요구를 충족하는 가장 단순한 구성을 기준선으로 삼겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-83.svg)

**Follow-up: Would you claim that adding GPUs gives linear speedup?**

No. Synchronization, input throughput, memory traffic and network topology can dominate. I would report scaling efficiency for the measured configuration.

**후속 질문: GPU를 늘리면 선형으로 빨라진다고 말하겠습니까?**

아닙니다. 동기화·입력 처리량·메모리 전송·네트워크 토폴로지가 병목이 될 수 있습니다. 실제 구성에서 측정한 확장 효율을 제시하겠습니다.

**Whiteboard / 도해 포인트**

- Top path illustrates DDP; FSDP and tensor parallelism are separate alternatives, not stages after DDP.
  상단은 DDP 예시이며 FSDP·텐서 병렬은 뒤에 이어지는 단계가 아니라 별도 대안입니다.
- Replicating a model does not make a too-large model fit on one device.
  모델 복제만으로 한 장에 들어가지 않는 모델이 들어가지는 않습니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [PyTorch · Distributed Data Parallel](https://docs.pytorch.org/docs/stable/notes/ddp.html), [PyTorch · Fully Sharded Data Parallel](https://docs.pytorch.org/docs/stable/fsdp.html)

### 78. A fine-tuning run produces NaNs. How do you investigate? (V6-84)

I would preserve the failing batch and configuration, check input values and labels, then inspect loss computation, learning rate and gradient norms. Mixed precision uses selected operation dtypes; it does not mean every operation runs in a low-precision format. FP16 often needs gradient scaling; BF16 has a wider exponent range but is not universally immune to numerical problems. I would isolate the first non-finite operation, compare a higher-precision baseline, review accumulation and clipping, and restart from a valid checkpoint only after identifying the cause. Blindly retrying wastes compute and can hide corrupted data.

**파인튜닝 중 NaN이 발생하면 어떻게 조사하겠습니까?**

실패한 배치·설정을 보존하고 입력·라벨을 확인한 뒤 손실 계산·학습률·그래디언트 노름을 조사하겠습니다. 혼합 정밀도는 연산별 자료형 선택이지 모든 연산의 저정밀 실행이 아닙니다. FP16에는 흔히 그래디언트 스케일링이 필요하고 BF16은 지수 범위가 넓지만 모든 수치 문제를 막지는 못합니다. 처음 비유한 값이 생긴 연산을 찾고 고정밀 기준선·누적·클리핑을 비교한 뒤 원인을 확인해야 정상 체크포인트에서 재개하겠습니다. 무작정 재시도하면 연산을 낭비하고 데이터 손상을 숨길 수 있습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-84.svg)

**Follow-up: Does gradient clipping repair an invalid dataset?**

No. It limits gradient magnitude under defined conditions, but invalid values, incorrect labels and a broken objective require their own correction.

**후속 질문: 그래디언트 클리핑으로 잘못된 데이터셋을 고칠 수 있습니까?**

아닙니다. 정의된 조건에서 그래디언트 크기를 제한할 뿐이며 잘못된 값·라벨·학습 목적은 각각 수정해야 합니다.

**Whiteboard / 도해 포인트**

- Loss scaling and clipping order must match the framework and accumulation policy.
  손실 스케일링·클리핑 순서는 프레임워크·누적 정책과 맞아야 합니다.
- A decreasing training loss or successful step is not held-out quality evidence.
  학습 손실 감소·갱신 성공은 미사용 품질의 증거가 아닙니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [PyTorch · automatic differentiation](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html), [PyTorch · Automatic Mixed Precision](https://docs.pytorch.org/docs/stable/amp.html)

### 79. Where do managed ML services help, and what do they not solve? (V6-95)

I would use managed training and pipeline capabilities when they reduce environment, scheduling and artifact-management work for our team. The lifecycle still needs rights-cleared data, reproducible splits, versioned code and parameters, evaluation and an explicit promotion decision. A model registry records candidates and approvals; it is separate from a live serving endpoint. A feature store may help conventional ML consistency but is not mandatory for every LLM fine-tuning job. I would compare managed services with a Kubernetes-based platform using workload fit, security, data movement and operating cost rather than a longer tool list.

**관리형 ML 서비스는 어디에 유용하며 무엇을 해결하지 못합니까?**

관리형 학습·파이프라인이 팀의 환경·스케줄링·아티팩트 관리 부담을 줄일 때 사용하겠습니다. 그래도 권리가 확인된 데이터·재현 가능한 분리·코드·파라미터 버전·평가·명시적인 승격 결정은 필요합니다. 레지스트리는 후보·승인을 기록하며 실제 서빙 엔드포인트와 다릅니다. 피처 스토어는 전통 ML의 일관성에 유용할 수 있지만 모든 LLM 파인튜닝 작업에 필수는 아닙니다. 도구 수보다 업무 적합성·보안·데이터 이동·운영 비용으로 Kubernetes 기반 플랫폼과 비교하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-95.svg)

**Follow-up: Does a completed managed training job prove deployment readiness?**

No. It proves job completion under the service contract. We still need held-out quality, compatibility, safety, latency and cost gates.

**후속 질문: 관리형 학습 작업이 완료되면 배포 준비도 증명됩니까?**

아닙니다. 서비스 계약상 작업 완료를 의미합니다. 미사용 품질·호환성·안전성·지연·비용 기준은 별도로 통과해야 합니다.

**Whiteboard / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

[Official original schematic / 공식 원본](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview), [AWS · Feature Store architecture](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html)

### 80. How would you separate training, registration and serving in a GCP ML pipeline? (V6-99)

I would version the dataset snapshot, training image, code, tokenizer and parameters, then run training as an isolated job with controlled access. Evaluation produces artifacts and slice metrics; registration records a candidate, while promotion deploys an approved version to a serving target. The current Google Cloud ML product names and APIs must be checked for the selected service; the architecture should not depend on assuming a particular console label. I would preserve lineage across all stages and keep application rollout separate from model promotion when their compatibility allows it.

**GCP ML 파이프라인에서 학습·등록·서빙을 어떻게 분리하겠습니까?**

데이터 스냅샷·학습 이미지·코드·토크나이저·파라미터를 버전 관리하고 접근을 통제한 독립 작업으로 학습하겠습니다. 평가는 아티팩트·구간별 지표를 만들고 등록은 후보를 기록하며 승격은 승인 버전을 서빙 대상으로 배포합니다. 선택한 Google Cloud ML 서비스의 현재 제품명·API를 확인해야 하며 특정 콘솔 명칭 가정에 구조를 의존시키지 않겠습니다. 전 단계 계보를 유지하고 호환성이 허용하면 애플리케이션 출시와 모델 승격을 분리하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-99.svg)

**Follow-up: If the model is registered, should production automatically use it?**

No. Registration and approval are distinct from traffic promotion. Serving should use an explicit version with compatibility checks and a rollback route.

**후속 질문: 모델이 등록되면 운영에서 자동으로 사용해야 합니까?**

아닙니다. 등록·승인과 트래픽 승격은 다릅니다. 서빙은 호환성 검사·롤백 경로를 갖춘 명시적 버전을 사용해야 합니다.

**Whiteboard / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

[Official original schematic / 공식 원본](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview)

### 81. How would you prepare a multi-turn dataset for supervised fine-tuning? (V6-101)

I would define the target behavior and rights policy, preserve roles and tool messages in the model-compatible chat template, and split by customer, document family or time before generating near-duplicate examples. Tokenization, EOS handling, truncation and packing must match the selected training objective. For assistant-only training, loss masks exclude prompt or user tokens as intended; tool-call supervision needs its own clear contract. I would inspect decoded batches and labels before a costly run, remove sensitive data and keep held-out multilingual, safety and integration cases untouched.

**지도 파인튜닝을 위한 멀티턴 데이터셋을 어떻게 준비하겠습니까?**

목표 행동·데이터 권리 정책을 정하고 모델과 호환되는 채팅 템플릿에서 역할·도구 메시지를 보존하겠습니다. 유사 예제를 생성하기 전에 고객·문서 계열·시간 기준으로 분리합니다. 토큰화·EOS·잘림·패킹을 학습 목적에 맞춰야 합니다. assistant-only 학습은 의도대로 프롬프트·사용자 토큰 손실을 제외하며 도구 호출 지도에도 명확한 계약이 필요합니다. 비싼 학습 전에 디코딩한 배치·라벨을 검사하고 민감정보를 제거하며 다국어·안전·연동 미사용 사례는 보존하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-101.svg)

**Follow-up: What if validation includes another chunk of the same source document?**

That can leak document-specific patterns. I would group related examples before splitting, and evaluate generalization on genuinely unseen documents or customers.

**후속 질문: 같은 원본 문서의 다른 청크가 검증에 들어가면 어떻습니까?**

문서 특유의 패턴이 누출될 수 있습니다. 관련 예제를 먼저 묶고 분리한 뒤 실제 미사용 문서·고객에서 일반화를 평가하겠습니다.

**Whiteboard / 도해 포인트**

- Assistant-only masking depends on the chosen template and trainer support.
  어시스턴트 전용 마스킹은 템플릿·학습기 지원에 달려 있습니다.
- Packing must respect the intended sequence semantics; inspect actual labels and decoded batches.
  패킹이 의도한 시퀀스 의미를 지키는지 실제 라벨·디코딩 배치를 확인합니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer)

### 82. Which LoRA and QLoRA choices would you test rather than assume? (V6-102)

I would fix a baseline and compare target modules, rank, scaling, dropout, learning rate and data quality under a controlled budget. LoRA learns a low-rank update to selected weights; QLoRA combines quantized base-weight storage with trainable adapters and a suitable compute dtype. Rank is not a direct guarantee of quality, and reducing base-weight storage does not remove activation, optimizer or KV-cache costs. I would validate tool behavior, Korean and English performance, forgetting and deployment compatibility. My answer is an experimental design, not a claim that I completed a particular GPU configuration or training run.

**LoRA·QLoRA에서 무엇을 가정하지 않고 실험하겠습니까?**

기준선을 고정하고 제한된 예산에서 대상 모듈·rank·스케일·드롭아웃·학습률·데이터 품질을 비교하겠습니다. LoRA는 선택한 가중치의 저랭크 갱신을 학습하고 QLoRA는 양자화한 기반 가중치 저장과 학습 어댑터·적절한 연산 자료형을 조합합니다. rank가 품질을 보장하지 않으며 기반 가중치 저장량을 줄여도 활성값·옵티마이저·KV 캐시 비용이 사라지지 않습니다. 도구 동작·한영 성능·망각·배포 호환성을 검증하겠습니다. 특정 GPU 구성이나 학습 수행 실적이 아니라 실험 설계로 설명하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-102.svg)

**Follow-up: Would you merge every adapter into a quantized base for serving?**

No. Merge and requantization behavior depends on the stack and can change quality or memory. I would test merged and supported unmerged serving using the exact artifact versions.

**후속 질문: 모든 어댑터를 양자화 기반 모델에 병합해 서빙하겠습니까?**

아닙니다. 병합·재양자화 동작은 스택에 따라 다르고 품질·메모리가 달라질 수 있습니다. 정확한 아티팩트 버전으로 병합 방식과 지원되는 비병합 서빙을 시험하겠습니다.

**Whiteboard / 도해 포인트**

- LoRA: y = Wx + sBAx. Frozen weights participate in forward computation.
  LoRA에서 동결 가중치도 순전파에 참여합니다.
- QLoRA reduces base-weight storage; activation, optimizer and serving-cache memory remain separate.
  QLoRA의 기반 저장량 감소와 활성값·옵티마이저·서빙 캐시 메모리는 별도입니다.
- Rank and target modules need experiments; no actual training run or GPU count is asserted.
  rank·대상 모듈은 실험 대상이며 실제 학습 수행·GPU 수를 주장하지 않습니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [LoRA · original paper](https://arxiv.org/abs/2106.09685), [QLoRA · original paper](https://arxiv.org/abs/2305.14314)

### 83. When would you use SFT, DPO or a retrieval change? (V6-103)

I would start with the failure mechanism. Missing or stale facts usually call for a better data or retrieval path. Demonstrations of a desired format or tool behavior can support SFT. Preference optimization such as DPO uses chosen and rejected responses to shape relative preferences under its objective; it is not a factual database refresh. I would check preference-label consistency, reference-policy configuration and held-out safety and task results. I would not add preference training simply because a response is occasionally wrong or because another training stage sounds more advanced.

**언제 SFT·DPO·검색 개선을 각각 선택하겠습니까?**

실패 원인부터 확인하겠습니다. 누락·노후 사실은 대개 데이터·검색 경로를 개선해야 합니다. 원하는 형식·도구 행동의 시범 데이터는 SFT에 사용할 수 있습니다. DPO 같은 선호 최적화는 선택·거절 응답으로 목적함수하의 상대 선호를 조정하며 사실 DB 갱신이 아닙니다. 선호 라벨 일관성·참조 정책 설정·미사용 안전·과제 결과를 확인하겠습니다. 가끔 틀린 답을 하거나 추가 학습 단계가 고급스러워 보인다는 이유만으로 도입하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-103.svg)

**Follow-up: Could preference training amplify a wrong but polished answer?**

Yes, if annotators reward style over correctness. I would use evidence-based preference criteria and independent factual and action-validity evaluations.

**후속 질문: 선호 학습이 틀렸지만 매끄러운 답변을 강화할 수 있습니까?**

그렇습니다. 평가자가 정확성보다 문체에 보상하면 그럴 수 있습니다. 근거 중심 선호 기준과 독립적인 사실·실행 유효성 평가를 사용하겠습니다.

**Whiteboard / 도해 포인트**

- RAG, SFT and DPO solve different failure mechanisms; they are not mandatory consecutive stages.
  RAG·SFT·DPO는 다른 실패 원인을 다루며 필수 연속 단계가 아닙니다.
- Preference optimization does not update a factual database and can reward polished errors.
  선호 최적화는 사실 DB 갱신이 아니며 매끄러운 오류를 강화할 수 있습니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Direct Preference Optimization · original paper](https://arxiv.org/abs/2305.18290), [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401)

### 84. How would you stop fine-tuning from damaging existing product capabilities? (V6-104)

I would freeze a broad baseline evaluation before training: target tasks, Korean and English behavior, safety, retrieval use and tool contracts. I would compare candidate checkpoints by slice, not only the new task average. Data balance, learning rate, adapter scope and regularization are experimental controls; none guarantees zero forgetting. Promotion requires acceptable regression limits, and serving must retain a tested previous model, tokenizer and prompt bundle. If one customer improves while another regresses, I would consider tenant-specific routing or defer promotion rather than average away the damage.

**파인튜닝으로 기존 제품 역량이 손상되는 것을 어떻게 막겠습니까?**

학습 전에 목표 과제·한영 행동·안전·검색 사용·도구 계약을 포함한 기준 평가를 고정하겠습니다. 새 과제 평균만 보지 않고 구간별로 체크포인트를 비교합니다. 데이터 균형·학습률·어댑터 범위·정규화는 실험 통제이며 망각 0을 보장하지는 않습니다. 허용 회귀 한도를 통과해야 승격하고 검증된 이전 모델·토크나이저·프롬프트 묶음을 서빙에 남겨야 합니다. 한 고객은 개선되고 다른 고객은 악화되면 평균으로 숨기지 않고 테넌트별 라우팅이나 승격 보류를 고려하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-104.svg)

**Follow-up: Would a single improved benchmark justify replacing ELM globally?**

No. I would verify the actual ELM integration contract and customer slices, then use a controlled rollout. Public information does not establish BEN’s internal model structure.

**후속 질문: 벤치마크 하나가 좋아지면 ELM을 전 고객에게 교체해도 됩니까?**

아닙니다. 실제 ELM 연동 계약·고객 구간을 검증한 뒤 통제된 배포를 하겠습니다. 공개 정보만으로 BEN 내부 모델 구조는 확인되지 않습니다.

**Whiteboard / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

[Official original schematic / 공식 원본](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview)

## 레거시·미디어 연동 / Legacy / media integration · 16

### 85. What would your first BEN and Cataneo integration look like? (V6-06)

I would propose a read-first campaign assistant inside the existing media workflow. MYDAS publicly covers inventory, traffic, campaign management and sales. A user could ask for campaign options within a budget and date range. The assistant would retrieve approved commercial rules, query current operational data through an agreed integration contract, and produce a traceable draft. MYDAS would remain the system of record. Any reservation or booking would require explicit authorization and server-side validation. I would start with one customer workflow and compare preparation time, correction rate and user acceptance against the existing process. This is a proposed pilot, not a claim about BEN’s current implementation.

**BEN과 Cataneo를 연결하는 첫 제품을 어떻게 설계하겠습니까?**

기존 미디어 업무 안에서 먼저 조회 중심의 캠페인 어시스턴트를 제안하겠습니다. MYDAS의 공개 기능은 재고, 트래픽, 캠페인 관리와 영업을 포함합니다. 사용자가 예산과 기간에 맞는 캠페인 옵션을 요청하면, 승인된 영업 규칙을 검색하고 합의된 연동 계약으로 현재 운영 데이터를 조회해 출처를 확인할 수 있는 초안을 만듭니다. 기준 원장은 MYDAS에 두고 예약이나 부킹은 명시적인 권한과 서버 검증을 거치겠습니다. 한 고객의 한 업무로 시작해 기존 대비 준비 시간, 수정률과 사용자 수용을 비교하겠습니다. 이는 제안하는 파일럿이며 BEN의 현재 구현을 설명하는 것은 아닙니다.

![Reference schematic](../cue/v6.2/diagrams/V6-06.svg)

**Follow-up: Why not let the agent book immediately?**

A plausible recommendation is different from an authorized transaction. Inventory, price, contract rules and permissions may have changed. I would first prove that drafts help users, then enable a narrowly scoped action through the authoritative business service with approval and audit.

**후속 질문: 에이전트가 즉시 부킹하게 하면 안 되나요?**

그럴듯한 추천과 승인된 거래는 다릅니다. 재고, 가격, 계약 규칙과 권한이 바뀔 수 있습니다. 초안의 가치를 먼저 검증하고 기준 업무 서비스를 통해 승인과 감사가 가능한 제한된 실행을 열겠습니다.

**Whiteboard / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/), [System Design Primer · conceptual reference](https://github.com/donnemartin/system-design-primer), [Cataneo / MYDAS](https://www.cataneo.com/mydas/)

### 86. Would you integrate MYDAS through APIs, MCP, or direct database access? (V6-07)

I would first discover the interfaces Cataneo actually supports. A versioned business API is usually a clear boundary for operational reads and commands. MCP can expose selected tools to an agent, but it does not replace business rules, authorization or the underlying integration contract. I would put a small adapter between the agent and MYDAS so that domain objects, errors and permissions remain explicit. If only exports are available, the pilot should be limited to supported read-only use with visible freshness. I would not make a language model responsible for constructing arbitrary database writes. Interface availability should determine the pilot’s scope before we promise an end-to-end transaction.

**MYDAS 연동에 API, MCP, 직접 DB 접근 중 무엇을 선택하겠습니까?**

먼저 Cataneo가 실제 지원하는 인터페이스를 확인하겠습니다. 버전이 있는 업무 API는 운영 조회와 명령의 경계를 명확히 하기 좋습니다. MCP는 선택한 도구를 에이전트에 노출할 수 있지만 업무 규칙, 권한 검사나 원래 연동 계약을 대신하지는 않습니다. 에이전트와 MYDAS 사이에 작은 어댑터를 두어 도메인 객체, 오류와 권한을 명시하겠습니다. 내보내기 파일만 가능하다면 데이터 신선도를 표시하는 조회용 파일럿으로 제한하겠습니다. 언어 모델에 임의의 DB 쓰기를 맡기지 않고, 인터페이스 가용성을 확인한 뒤 거래 자동화 범위를 약속하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-07.svg)

**Follow-up: There is no API documentation. Can you still deliver in two weeks?**

I could target a bounded prototype using an approved export or sandbox, with the limitation visible. I would not promise production writes before validating the contract, permissions and recovery behavior with Cataneo’s engineers.

**후속 질문: API 문서가 없어도 2주 안에 전달할 수 있습니까?**

승인된 내보내기 데이터나 샌드박스로 범위를 제한한 프로토타입을 목표로 할 수 있습니다. Cataneo 엔지니어와 계약, 권한과 복구 동작을 검증하기 전 운영 쓰기를 약속하지는 않겠습니다.

**Whiteboard / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/), [System Design Primer · conceptual reference](https://github.com/donnemartin/system-design-primer), [Cataneo / MYDAS](https://www.cataneo.com/mydas/)

### 87. How would you prevent an agent from double-booking advertising inventory? (V6-08)

The inventory system must enforce the invariant, not the prompt. I would use a business command that rechecks availability, price, permissions and the user’s approval at commit time. Where supported, a version check or reservation token can detect conflicts. I would attach an idempotency key to the business operation and record the outcome. If a request times out after it may have succeeded, I would look up that outcome before retrying. An agent should never interpret a timeout as proof that nothing happened. When a conflict occurs, it should refresh the options and ask for a new decision rather than silently choose a different booking.

**에이전트의 광고 재고 중복 부킹을 어떻게 막겠습니까?**

중복 예약을 막는 규칙은 프롬프트가 아니라 재고 시스템이 보장해야 합니다. 확정 시점에 가용성, 가격, 권한과 사용자 승인을 다시 검사하는 업무 명령을 사용하겠습니다. 지원된다면 버전 검사나 예약 토큰으로 충돌을 감지하고, 업무 작업에 멱등 키를 붙여 결과를 기록하겠습니다. 실행은 성공했을 수 있는데 응답만 시간 초과했다면 재시도 전에 결과를 조회하겠습니다. 에이전트가 시간 초과를 미실행의 증거로 판단해서는 안 됩니다. 충돌이 나면 옵션을 새로 조회하고 다시 결정받도록 하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-08.svg)

**Follow-up: Can we promise exactly-once execution?**

I would state the precise guarantee at the business boundary. Retries plus a durable idempotency record and transactional checks can prevent duplicate business effects within a defined scope. Distributed delivery by itself does not prove exactly-once effects.

**후속 질문: 정확히 한 번 실행을 보장한다고 말할 수 있습니까?**

업무 경계에서 보장하는 범위를 정확히 말하겠습니다. 재시도, 영속 멱등 기록과 트랜잭션 검증으로 정해진 범위의 중복 업무 효과를 막을 수 있지만, 분산 전달 자체가 정확히 한 번의 효과를 증명하지는 않습니다.

**Whiteboard / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/), [System Design Primer · conceptual reference](https://github.com/donnemartin/system-design-primer), [Cataneo / MYDAS](https://www.cataneo.com/mydas/)

### 88. How would you connect MYDAS, MYTOS and agency workflows? (V6-09)

I'd first map the business objects and authoritative owners: campaign, order, inventory, content, rights, schedule and invoice. Cataneo publicly describes MYDAS around ad operations, MYTOS around content and scheduling, and AMM around agency exchange. I'd confirm today's supported contracts rather than assume endpoints. An AI assistant could explain options across these domains, but rights checks, booking and financial changes should remain validated business operations.

**MYDAS·MYTOS와 대행사 업무를 어떻게 연결하겠습니까?**

캠페인·주문·재고·콘텐츠·권리·편성·청구 객체와 기준 책임자를 먼저 정리하겠습니다. Cataneo는 공개적으로 MYDAS를 광고 운영, MYTOS를 콘텐츠·편성, AMM을 대행사 교환 도구로 설명합니다. API 주소를 가정하지 않고 현재 지원 계약을 확인하겠습니다. AI는 영역 간 선택지를 설명할 수 있지만 권리 확인·부킹·재무 변경은 검증된 업무 연산에 남겨야 합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-09.svg)

**Follow-up: Would MYOC and MYFC share the same permissions?**

Not automatically. Planning and financial workflows can have different roles and approval rules. I would confirm the current products, data ownership and authorization boundaries with Cataneo.

**후속 질문: MYOC와 MYFC에 같은 권한을 적용합니까?**

자동으로 같게 두지 않습니다. 계획과 재무 업무는 역할과 승인 규칙이 다를 수 있습니다. Cataneo와 현재 제품·데이터 소유·권한 경계를 확인하겠습니다.

**Whiteboard / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/), [System Design Primer · conceptual reference](https://github.com/donnemartin/system-design-primer), [Cataneo / MYDAS](https://www.cataneo.com/mydas/), [Cataneo / MYTOS](https://www.cataneo.com/mytos/), [Cataneo / AMM](https://www.cataneo.com/amm/), [Cataneo / MYOC](https://www.cataneo.com/myoc/), [Cataneo / MYFC](https://www.cataneo.com/myfc/)

### 89. Where should optimization end and generative AI begin? (V6-10)

I'd let language models interpret a brief and explain options, while an appropriate optimization service evaluates allocations against explicit constraints. Budget, inventory, rights, timing and contractual limits need deterministic validation. I'd compare the proposed plan with the existing workflow on feasible allocations, accepted proposals and correction effort. I wouldn't equate a fluent explanation with an optimal schedule or claim revenue uplift without a sound evaluation design.

**최적화와 생성형 AI의 역할은 어떻게 구분합니까?**

언어 모델은 요청을 해석하고 선택지를 설명하게 하고, 적절한 최적화 서비스가 명시적 제약 아래 배분을 평가하게 하겠습니다. 예산·재고·권리·시간·계약 한도는 결정적인 검증이 필요합니다. 가능한 배분, 수용 제안과 수정 노력으로 기존 업무와 비교하겠습니다. 유창한 설명을 최적 편성과 동일시하거나 타당한 평가 없이 매출 상승을 주장하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-10.svg)

**Follow-up: How would OCI and Oracle Database affect your integration design?**

BEN's November 30 announcement describes MYDAS on OCI with Oracle Database and ongoing OKE work. I'd verify the deployed topology, supported interfaces and team ownership before proposing changes, then fit the AI service to those constraints rather than assume a new cloud migration is required.

**후속 질문: OCI와 Oracle Database가 연동 설계에 어떤 영향을 줍니까?**

BEN의 11월 30일 발표는 MYDAS의 OCI·Oracle Database와 진행 중인 OKE 작업을 설명합니다. 배포 구조·지원 인터페이스·팀 책임을 확인한 뒤 AI를 제약에 맞추고 새 클라우드 전환이 필요하다고 가정하지 않겠습니다.

**Whiteboard / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/), [System Design Primer · conceptual reference](https://github.com/donnemartin/system-design-primer), [Cataneo / MYDAS](https://www.cataneo.com/mydas/), [BEN announcement: MYDAS on Oracle Cloud Marketplace (2026-11-30)](https://www.prnewswire.com/news-releases/brand-engagement-networks-cataneo-mydas-platform-now-available-on-oracle-cloud-marketplace-302952325.html), [Oracle / OKE overview](https://docs.oracle.com/en-us/iaas/Content/ContEng/Concepts/contengoverview.htm)

### 90. Why did you separate Snowflake, PostgreSQL and MongoDB at Samyang? (V6-41)

At Samyang, I completed architecture design for a hybrid data platform supporting research and new businesses. The documented split was Snowflake for analytics, PostgreSQL for transactions and MongoDB Atlas for flexible AI-related data, with governance, security and Kubernetes-based MLOps considered from the start. This was completed architecture design, not evidence that the entire platform was deployed. The technical rationale is workload separation, but each additional store adds operational cost. In a design review I would make ownership, identifiers, data contracts and synchronization explicit, then challenge whether all three stores are needed for the first use case. For BEN and Cataneo, the relevant lesson is to separate analytical access from the transactional source of truth.

**삼양에서 Snowflake, PostgreSQL과 MongoDB를 분리한 이유는 무엇입니까?**

삼양에서는 연구와 신사업을 위한 하이브리드 데이터 플랫폼 아키텍처 설계를 완료했습니다. 기록된 역할은 분석용 Snowflake, 트랜잭션용 PostgreSQL, 유연한 AI 활용 데이터용 MongoDB Atlas이며 초기부터 거버넌스, 보안과 Kubernetes 기반 MLOps를 고려했습니다. 전체 플랫폼 운영을 완료한 것이 아니라 아키텍처 설계 완료입니다. 기술적 이유는 워크로드 분리이지만 저장소마다 운영 비용이 추가됩니다. 설계 검토에서는 소유권, 식별자, 데이터 계약과 동기화를 명시하고 첫 활용에 세 저장소가 모두 필요한지도 검증하겠습니다. BEN과 Cataneo에도 분석용 접근과 트랜잭션 기준 원장을 분리하는 판단을 적용할 수 있습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-41.svg)

**Follow-up: Is that architecture unnecessarily complex for a small team?**

It could be. I would start from the first workload and the team’s operating capacity. PostgreSQL with appropriate extensions may cover an initial scope. Separate analytics or document stores should be introduced for a concrete constraint, not to reproduce a previous diagram.

**후속 질문: 작은 팀에 너무 복잡한 구조 아닙니까?**

그럴 수 있습니다. 첫 워크로드와 팀의 운영 역량에서 시작하겠습니다. 초기에는 PostgreSQL과 필요한 확장으로 충분할 수 있습니다. 과거 도식을 복제하기보다 구체 제약이 있을 때 분석·문서 저장소를 분리하겠습니다.

**Whiteboard / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Samyang store separation is a design explanation; this is not its verified runtime topology.
  삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Apache Kafka · delivery semantics](https://kafka.apache.org/41/design/design/), [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

### 91. How would you add AI around a legacy MES or ERP safely? (V6-42)

I'd keep the authoritative system and its business rules intact, adding a bounded integration layer around a well-defined workflow. I'd map identifiers, data ownership, permission checks and supported read/write contracts. I'd start with read-only recommendations or drafts, then permit narrow writes after validation and approval. My VNTG integration experience is relevant, but I would validate each customer's current interfaces and operational constraints before committing a migration.

**기존 MES·ERP 주변에 AI를 어떻게 안전하게 추가합니까?**

기준 시스템과 업무 규칙을 유지하며 명확한 업무 주변에 제한된 연동 계층을 두겠습니다. 식별자·데이터 책임·권한·지원 읽기·쓰기 계약을 정리하고 조회·초안부터 시작해 검증·승인 후 제한 쓰기를 열겠습니다. VNTG 연동 경험을 연결하되 고객의 현재 인터페이스·운영 제약을 확인한 뒤 전환을 약속하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-42.svg)

**Follow-up: Would you let the model write SQL against production?**

I would prefer typed, permission-checked business APIs. Raw generated SQL can bypass invariants, expose data and create operational load; a read-only analytics sandbox is a separate case.

**후속 질문: 모델이 운영 DB에 직접 SQL을 쓰게 합니까?**

형식과 권한을 검증하는 업무 API를 우선합니다. 생성 SQL은 불변 조건·데이터 보호를 우회하고 부하를 만들 수 있으며 읽기 전용 분석 샌드박스는 별도 판단입니다.

**Whiteboard / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Samyang store separation is a design explanation; this is not its verified runtime topology.
  삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Apache Kafka · delivery semantics](https://kafka.apache.org/41/design/design/), [PostgreSQL / Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

### 92. How would you connect events, CDC and an outbox? (V6-43)

An outbox records a business change and an event record within the same local transaction. A relay or CDC path publishes committed records, with consumers prepared for duplicates and reordering where applicable. I would define event identity, schema, ownership, retention and replay rules. This avoids pretending a database change and remote publish are automatically atomic. Downstream side effects still require idempotency and reconciliation.

**이벤트·CDC·outbox를 어떻게 연결합니까?**

outbox는 업무 변경과 이벤트 기록을 같은 로컬 트랜잭션에 넣습니다. 릴레이나 CDC가 커밋 기록을 발행하고 소비자는 중복과 해당하는 순서 변동에 대비합니다. 이벤트 ID·스키마·책임·보존·재생 규칙을 정하고 DB 변경과 원격 발행이 자동으로 원자적이라고 가정하지 않겠습니다. 후단 효과에도 멱등성과 대사가 필요합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-43.svg)

**Follow-up: Does Kafka guarantee exactly-once actions in every external system?**

No. Guarantees have a defined boundary. External databases and business services need their own transactional or idempotent coordination; retries alone do not create exactly-once outcomes.

**후속 질문: Kafka가 모든 외부 시스템 실행을 exactly-once로 보장합니까?**

아닙니다. 보장에는 범위가 있습니다. 외부 DB·업무 서비스에는 별도 트랜잭션·멱등 조율이 필요하며 재시도만으로 결과를 한 번만 만들 수는 없습니다.

**Whiteboard / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Samyang store separation is a design explanation; this is not its verified runtime topology.
  삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Apache Kafka · delivery semantics](https://kafka.apache.org/41/design/design/), [Apache Kafka / Design](https://kafka.apache.org/41/design/design/), [PostgreSQL / Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

### 93. How do you handle schema evolution and data lineage? (V6-44)

I'd use versioned contracts, compatibility checks and a clear ownership model. I'd trace an output back to source identifiers, document versions and transformation steps, with timestamps where meaningful. New fields and changed meanings need migration tests, not just syntactic compatibility. In DataForge, cross-stage ID matching and lineage were relevant experience; for AI I'd extend traceability to retrieval and model versions without claiming that all historical systems already had those controls.

**스키마 변경과 데이터 계보를 어떻게 다룹니까?**

버전 계약·호환 검증·명확한 책임을 쓰겠습니다. 출처 ID·문서 버전·변환 단계와 필요한 시간 정보로 결과를 추적합니다. 필드 추가와 의미 변경에는 문법 호환뿐 아니라 전환 시험이 필요합니다. DataForge의 공정 간 ID 매칭·계보 경험을 연결하되 AI에서는 검색·모델 버전까지 추적하도록 확장하는 제안으로 구분하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-44.svg)

**Follow-up: Can an embedding be the only source identifier?**

No. Embeddings can change with model or preprocessing updates. I would keep stable source identity and version metadata independently of the vector representation.

**후속 질문: 임베딩만 출처 식별자로 써도 됩니까?**

아닙니다. 임베딩은 모델·전처리에 따라 바뀝니다. 벡터 표현과 독립된 안정적인 출처 ID·버전 메타데이터를 유지하겠습니다.

**Whiteboard / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Samyang store separation is a design explanation; this is not its verified runtime topology.
  삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Apache Kafka · delivery semantics](https://kafka.apache.org/41/design/design/), [Apache Kafka / Design](https://kafka.apache.org/41/design/design/), [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

### 94. How would you migrate without interrupting operations? (V6-45)

I'd choose a narrow migration boundary, establish acceptance and recovery criteria, and test representative data and failure cases. I'd run comparison or staged traffic where safe, reconcile differences and define the rollback window. Dual writes require careful coordination and aren't a default safety mechanism. VNTG and PeopleFund give me relevant operational context; for industrial sites I'd validate physical and environmental constraints before the maintenance window.

**운영을 중단하지 않고 어떻게 전환합니까?**

작은 전환 경계와 수용·복구 기준을 정하고 대표 데이터·장애를 시험하겠습니다. 안전한 비교·단계 트래픽으로 차이를 대사하고 롤백 시간을 정합니다. 이중 쓰기는 신중한 조율이 필요하며 기본 안전장치가 아닙니다. VNTG·PeopleFund의 운영 경험을 연결하고 산업 현장은 정비 전에 물리·환경 제약도 확인하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-45.svg)

**Follow-up: Is deployment rollback the same as business recovery?**

No. Data changes, external commitments and physical processes may not reverse with code. I would plan reconciliation and recovery with the business and operations owners.

**후속 질문: 배포 롤백과 업무 복구는 같습니까?**

아닙니다. 데이터 변경·외부 약속·물리 공정은 코드와 함께 되돌아가지 않을 수 있습니다. 사업·운영 담당자와 대사·복구를 계획하겠습니다.

**Whiteboard / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Samyang store separation is a design explanation; this is not its verified runtime topology.
  삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다.

**Scope / 검증 범위:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**Sources / 출처:** [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Apache Kafka · delivery semantics](https://kafka.apache.org/41/design/design/), [PostgreSQL / Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

### 95. How would you build a recoverable document-processing workflow on AWS? (V6-94)

I would store the original artifact with a stable job identity, send an ingestion event to a durable queue and let bounded workers classify, extract and validate it. An orchestration layer can track state and human review, while a transactional record stores the result and idempotency state. With an SQS standard queue, consumers must tolerate redelivery. A visibility timeout is not a business transaction lock. Workers acknowledge only after the durable completion boundary; retries are bounded and exhausted jobs enter a monitored dead-letter path. Large documents travel as object references, not copied message bodies.

**AWS에서 복구 가능한 문서 처리 흐름을 어떻게 만들겠습니까?**

원본 아티팩트와 안정적인 작업 ID를 저장하고 영속 큐에 수집 이벤트를 보낸 뒤 제한된 워커가 분류·추출·검증하게 하겠습니다. 조율 계층이 상태·사람 검토를 관리하고 트랜잭션 기록에 결과·멱등 상태를 저장합니다. SQS 표준 큐에서는 재전달을 수용해야 합니다. visibility timeout은 업무 트랜잭션 락이 아닙니다. 영속 완료 경계 후에만 확인 처리하고 재시도 한도를 넘긴 작업은 관측되는 DLQ로 보냅니다. 대형 문서는 메시지 본문에 복사하지 않고 객체 참조로 전달합니다.

![Reference schematic](../cue/v6.2/diagrams/V6-94.svg)

**Follow-up: If the worker commits the result and crashes before deleting the message, what happens?**

The message may return. The consumer checks the stable job key and durable completion state, then returns the previous result without repeating an irreversible action.

**후속 질문: 결과 커밋 후 메시지 삭제 전에 워커가 죽으면 어떻게 됩니까?**

메시지가 다시 올 수 있습니다. 소비자가 안정적인 작업 키·영속 완료 상태를 확인해 되돌리기 어려운 작업을 반복하지 않고 이전 결과를 반환합니다.

**Whiteboard / 도해 포인트**

- CPU parsing, GPU inference and human review are separate capacity stages.
  CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다.
- An H100 is an optional proposed inference target, not a confirmed deployment count.
  H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다.
- Processing success is not field accuracy; acknowledge only after durable completion.
  처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

### 96. How would you make a Pub/Sub-driven AI integration safe to replay? (V6-98)

I would use stable event and entity identities, explicit schema versions, idempotent state transitions and a recoverable acknowledgment boundary. By default, delivery can repeat. Pub/Sub exactly-once delivery has documented subscription and regional conditions; it does not create a transaction spanning a subscription and our external booking database. I would record the business effect before acknowledging, handle duplicates and stale entity versions, and use a bounded retry and monitored dead-letter process. Ordered delivery, where configured, is not a substitute for business concurrency control.

**Pub/Sub 기반 AI 연동을 어떻게 안전하게 재처리하겠습니까?**

안정적인 이벤트·개체 ID, 명시적 스키마 버전, 멱등 상태 전이, 복구 가능한 확인 처리 경계를 사용하겠습니다. 기본적으로 재전달이 가능합니다. Pub/Sub의 exactly-once delivery에는 구독 방식·리전 조건이 있으며 구독과 외부 예약 DB에 걸친 트랜잭션을 만들어 주지는 않습니다. 업무 결과를 기록한 뒤 확인 처리하고 중복·오래된 개체 버전·재시도 한도·관측되는 DLQ를 다루겠습니다. 설정된 순서 보장도 업무 동시성 제어를 대체하지 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-98.svg)

**Follow-up: Can exactly-once delivery guarantee that a customer is charged once?**

Not by itself. The billing service needs its own idempotency key and transaction or reconciliation contract covering the external side effect.

**후속 질문: 정확히 한 번 전달이면 고객도 정확히 한 번만 결제됩니까?**

그 기능만으로는 안 됩니다. 결제 서비스 자체의 멱등 키와 외부 부수 효과를 다루는 트랜잭션·대조 계약이 필요합니다.

**Whiteboard / 도해 포인트**

- Exactly-once delivery has documented subscription and regional conditions.
  정확히 한 번 전달에는 문서화된 구독·리전 조건이 있습니다.
- It is not an atomic transaction between Pub/Sub and an external database or payment system.
  Pub/Sub와 외부 DB·결제 시스템 사이의 원자 트랜잭션은 아닙니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Google Cloud · exactly-once delivery conditions](https://cloud.google.com/pubsub/docs/exactly-once-delivery)

### 97. How would you integrate an AI campaign assistant with authoritative media booking? (V6-105)

I would separate recommendation from reservation. The assistant reads authorized inventory and campaign constraints through supported contracts, then creates a versioned proposal. A business service checks live availability, pricing rules and permissions at commit time, using an idempotency key and concurrency control. If the request times out, we query or reconcile the action identity before retrying. Compensation depends on the real business contract; cancellation is not always equivalent to erasing a booking. Cataneo’s exact APIs and transaction semantics must be confirmed with its owners rather than inferred from public product descriptions.

**AI 캠페인 어시스턴트를 권위 있는 미디어 예약 시스템과 어떻게 연동하겠습니까?**

추천과 예약을 분리하겠습니다. 어시스턴트는 지원되는 계약으로 허용된 재고·캠페인 제약을 읽고 버전이 있는 제안을 만듭니다. 업무 서비스가 커밋 시 실시간 가용성·가격 규칙·권한을 확인하고 멱등 키·동시성 제어를 적용합니다. 시간 초과면 재시도 전에 실행 ID를 조회·대조합니다. 보상 처리는 실제 업무 계약에 따라야 하며 취소가 예약 기록 삭제와 같지는 않습니다. Cataneo의 정확한 API·트랜잭션 의미는 공개 제품 설명에서 추정하지 않고 담당자와 확인하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-105.svg)

**Follow-up: Two assistants recommend the last slot. Who decides the winner?**

The authoritative booking transaction decides under its concurrency rules. The LLM proposal never reserves inventory by itself.

**후속 질문: 두 어시스턴트가 마지막 광고 구좌를 추천하면 누가 결정합니까?**

권위 있는 예약 트랜잭션이 동시성 규칙으로 결정합니다. LLM의 제안 자체가 재고를 예약하지는 않습니다.

**Whiteboard / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Samyang store separation is a design explanation; this is not its verified runtime topology.
  삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Apache Kafka · delivery semantics](https://kafka.apache.org/41/design/design/), [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/)

### 98. How would you design AI search over a media catalogue with rights restrictions? (V6-106)

I would preserve stable asset and version identities, separate descriptive metadata from rights and availability, and keep rights decisions in an authoritative service. Transcripts, captions and embeddings can support discovery, but retrieval filters must account for tenant access and the relevant territory, time and permitted use. The system returns cited asset versions and distinguishes search relevance from permission to publish or book. Missing or stale rights data causes a controlled refusal or review. I would verify Cataneo integration ownership and supported interfaces before promising any particular metadata field or workflow.

**권리 제한이 있는 미디어 카탈로그의 AI 검색을 어떻게 설계하겠습니까?**

안정적인 자산·버전 ID를 보존하고 설명 메타데이터와 권리·가용성을 분리하며 권리 판단은 권위 있는 서비스에 두겠습니다. 전사문·자막·임베딩으로 검색할 수 있지만 검색 필터는 테넌트 접근과 해당 지역·기간·허용 사용을 반영해야 합니다. 인용 가능한 자산 버전을 반환하고 검색 관련성과 게시·예약 권한을 구분합니다. 권리 정보가 없거나 오래되면 통제된 거절·검토로 보냅니다. 특정 필드·업무를 약속하기 전에 Cataneo 연동 담당·지원 인터페이스를 확인하겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-106.svg)

**Follow-up: Can similarity search determine whether content is licensed?**

No. Similarity supports discovery; licensing depends on authoritative rights records and current business policy.

**후속 질문: 유사도 검색으로 콘텐츠 라이선스를 판단할 수 있습니까?**

아닙니다. 유사도는 탐색을 지원하고 라이선스는 권위 있는 권리 기록·현재 업무 정책에 따라 판단해야 합니다.

**Whiteboard / 도해 포인트**

- Similarity supports discovery, not permission to publish or reserve.
  유사도는 탐색을 지원할 뿐 게시·예약 권한이 아닙니다.
- Exact metadata fields and rights interfaces must be confirmed with media-platform owners.
  정확한 메타데이터 필드·권리 인터페이스는 플랫폼 담당자와 확인해야 합니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/), [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401)

### 99. How would you keep a legacy database, search index and AI cache consistent enough? (V6-107)

I would define the database of record and an explicit freshness contract. CDC or an outbox can propagate versioned changes to derived indexes and caches, but those projections may lag. Consumers use entity versions and idempotent updates, while deletes and permission changes receive a clear propagation policy. At serving time, sensitive actions recheck the authority rather than trusting a stale search result. I would monitor lag, replay safely, and support reconciliation and index rebuilds. A successful CDC connector does not prove that every downstream cache or backup has applied a deletion.

**레거시 DB·검색 인덱스·AI 캐시의 일관성을 어떻게 관리하겠습니까?**

원장 DB와 명확한 신선도 계약을 정하겠습니다. CDC·아웃박스로 버전 변경을 파생 인덱스·캐시에 전파할 수 있지만 지연이 생깁니다. 소비자는 개체 버전·멱등 갱신을 사용하고 삭제·권한 변경의 전파 정책을 명시합니다. 민감한 실행은 오래된 검색 결과를 믿지 않고 원장에 재검증합니다. 지연을 관측하고 안전한 재처리·대조·인덱스 재구축을 지원하겠습니다. CDC 커넥터 성공이 모든 하위 캐시·백업의 삭제 반영을 증명하지는 않습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-107.svg)

**Follow-up: What if an embedding still exists after document access is revoked?**

I would block retrieval using current authorization, propagate revocation to derived stores and investigate lag. Deleting a source row alone is not an access-control strategy.

**후속 질문: 문서 접근을 회수했는데 임베딩이 남아 있으면 어떻게 합니까?**

현재 권한으로 검색을 차단하고 파생 저장소에 회수를 전파하며 지연을 조사하겠습니다. 원본 행 삭제만으로 접근 제어 전략이 완성되지는 않습니다.

**Whiteboard / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Samyang store separation is a design explanation; this is not its verified runtime topology.
  삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Apache Kafka · delivery semantics](https://kafka.apache.org/41/design/design/)

### 100. Design a multi-tenant media AI assistant and defend the first production milestone. (V6-108)

I would clarify tenant count, peak concurrency, document freshness, target latency, permitted actions and acceptable failure before drawing services. My first milestone would be an authenticated read-only workflow with permission-filtered evidence, citations and measurable completion. Ingestion, retrieval and model serving have separate scaling and version boundaries; traces connect them using a request identity. A later action phase adds typed business APIs, approval, idempotency and reconciliation. I would estimate capacity from measured request rates and service times, expose assumptions, and agree with Product on quality and cost gates. I would not start by rebuilding BEN or Cataneo internals we have not inspected.

**멀티테넌트 미디어 AI 어시스턴트를 설계하고 첫 운영 목표를 설명해 주세요.**

서비스를 그리기 전에 테넌트 수·최대 동시성·문서 신선도·목표 지연·허용 실행·허용 실패를 확인하겠습니다. 첫 목표는 인증·권한 필터·근거 인용·완료율 측정이 있는 읽기 전용 업무입니다. 수집·검색·모델 서빙의 확장·버전 경계를 분리하고 요청 ID로 추적을 연결합니다. 후속 실행 단계에는 타입이 있는 업무 API·승인·멱등·대조를 추가합니다. 측정한 유입량·처리 시간으로 용량을 추산하고 가정을 공개하며 제품팀과 품질·비용 기준을 합의하겠습니다. 내부를 살펴보지 않은 BEN·Cataneo 재구축부터 시작하지 않겠습니다.

![Reference schematic](../cue/v6.2/diagrams/V6-108.svg)

**Follow-up: The CEO wants an autonomous booking demo in two weeks. What do you commit to?**

I would propose a narrow sandbox demonstration with explicit limits and a read-only production pilot. Real booking requires verified contracts, authority, concurrency and recovery tests; I would state the remaining gates and a staged delivery plan.

**후속 질문: CEO가 2주 안에 자율 예약 데모를 원하면 무엇을 약속하겠습니까?**

범위가 명확한 샌드박스 시연과 운영 읽기 전용 파일럿을 제안하겠습니다. 실제 예약에는 검증된 계약·권한·동시성·복구 시험이 필요하므로 남은 관문과 단계별 전달 계획을 설명하겠습니다.

**Whiteboard / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.

**Scope / 검증 범위:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**Sources / 출처:** [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/), [System Design Primer · conceptual reference](https://github.com/donnemartin/system-design-primer)

