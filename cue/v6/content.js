// Historical 60-card backing bank. The unified V6.0 reader uses active-deck.js (100 cards).
// V6 broad first-review deck; 2026-12-06. No V6.5 scope is selected yet.
export const content = {
  "V6-01": {
    "topic": "ben",
    "questionEn": "How would you explain ELM technically, and why should a customer pay for it?",
    "questionKo": "ELM을 기술적으로 어떻게 설명하고, 고객은 무엇에 비용을 지불해야 하나요?",
    "en": "BEN publicly describes ELM as proprietary engagement technology, without enough detail to identify a particular foundation-model architecture. I would separate the underlying model from the retrieval, interaction, governance and application layers. The customer value should be a dependable business outcome: for example, a supported answer or a controlled step in an existing workflow. I would first ask which capabilities BEN owns, which depend on partners, and where customer evidence shows an advantage. Then I would compare the full workflow against a simpler baseline, measuring completion, errors, latency and cost. I would describe the value using those results, rather than assume that a proprietary name proves technical superiority.",
    "ko": "공개 자료에서 BEN은 ELM을 독점 인게이지먼트 기술로 설명하지만, 특정 기반 모델의 내부 구조를 판단할 만큼 세부 정보를 공개하지는 않습니다. 저는 기반 모델과 검색, 상호작용, 거버넌스, 애플리케이션 계층을 구분하겠습니다. 고객이 구매할 가치는 근거 있는 답변이나 기존 업무의 통제된 실행처럼 신뢰할 수 있는 업무 결과여야 합니다. 먼저 BEN이 직접 보유한 역량, 파트너에 의존하는 부분, 고객 검증에서 드러난 강점을 확인하겠습니다. 이후 더 단순한 기준 시스템과 업무 전체를 비교해 완료율, 오류, 지연과 비용을 측정하고, 독점 명칭 자체보다 그 결과로 가치를 설명하겠습니다.",
    "followup": {
      "questionEn": "Is ELM a replacement for a general-purpose LLM?",
      "questionKo": "ELM은 범용 LLM의 대체재인가요?",
      "en": "I cannot establish that from the public description. I would ask how ELM uses or supplies language models and which parts of the stack are proprietary. That distinction affects the roadmap, licensing, evaluation and deployment choices.",
      "ko": "공개 설명만으로는 단정할 수 없습니다. ELM이 언어 모델을 어떻게 사용하거나 제공하는지, 어느 계층이 독자 기술인지 묻겠습니다. 이 구분에 따라 로드맵, 라이선스, 평가와 배포 선택이 달라집니다."
    },
    "refs": [
      "ben"
    ],
    "legacy": "CEO25",
    "bridgeKo": "기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.",
    "bridgeEn": "Connect enterprise product and production-AI experience; verify ELM internals and current contracts.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-02": {
    "topic": "ben",
    "questionEn": "What would you inspect first before changing our AI platform?",
    "questionKo": "AI 플랫폼을 바꾸기 전에 무엇부터 확인하겠습니까?",
    "en": "I would begin with one important customer journey and follow a real request through the system. I would inspect the data sources, permission checks, model and prompt versions, retrieval results, tool calls and operational traces. I would also reproduce the current evaluation and understand its failure cases. Within an initial two-week discovery period, my proposed output would be a dependency map, a repeatable baseline and a small improvement experiment, not an immediate rewrite. If the main problem is stale data or an unreliable integration, changing the model may add cost without solving it. I would agree with Product and the CEO on the customer problem and the evidence needed for the next investment.",
    "ko": "중요한 고객 여정 하나를 정하고 실제 요청이 시스템을 통과하는 과정을 추적하겠습니다. 데이터 출처, 권한 검사, 모델·프롬프트 버전, 검색 결과, 도구 호출과 운영 추적 기록을 확인하겠습니다. 현재 평가를 재현하고 실패 유형도 파악하겠습니다. 초기 2주 탐색의 제안 산출물은 의존성 지도, 반복 가능한 기준 평가와 작은 개선 실험입니다. 핵심 문제가 오래된 데이터나 불안정한 연동이라면 모델 교체는 문제 해결 없이 비용만 늘릴 수 있습니다. Product와 CEO와 함께 해결할 고객 문제와 다음 투자에 필요한 증거를 합의하겠습니다.",
    "followup": {
      "questionEn": "We do not have good traces. Do you stop delivery?",
      "questionKo": "추적 기록이 부족하면 전달을 중단합니까?",
      "en": "I would instrument a narrow path while maintaining the current service. Request IDs, stage timings, errors and tool outcomes are a useful starting point. Sensitive content should be redacted. The first goal is enough visibility to make the next change safely.",
      "ko": "현재 서비스를 유지하면서 좁은 경로에 관측 기능을 추가하겠습니다. 요청 ID, 단계별 시간, 오류와 도구 실행 결과부터 수집하고 민감 내용은 가리겠습니다. 다음 변경을 안전하게 판단할 정도의 가시성이 우선입니다."
    },
    "refs": [
      "ben"
    ],
    "legacy": "CEO26",
    "bridgeKo": "기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.",
    "bridgeEn": "Connect enterprise product and production-AI experience; verify ELM internals and current contracts.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-03": {
    "topic": "ben",
    "questionEn": "I need an impressive AI demo in two weeks and revenue in six. What do you commit to?",
    "questionKo": "2주 안에 인상적인 AI 데모, 6주 안에 매출이 필요합니다. 무엇을 약속합니까?",
    "en": "I would agree on one buyer, one workflow and what the demo must prove. My proposed two-week commitment would be a bounded prototype with approved data, a visible evidence trail and a baseline comparison, subject to access being available. For six weeks, I would target a customer pilot with named acceptance criteria, integration owners and a commercial partner responsible for conversion. Revenue depends on customer procurement and product readiness, so I would make those dependencies explicit rather than guarantee a result engineering cannot control. I would show the CEO a short weekly decision report: what works, what fails, what changed and which decision is needed next.",
    "ko": "구매자 한 곳, 업무 하나, 데모가 입증할 내용을 합의하겠습니다. 필요한 접근이 가능하다는 조건으로 2주에는 승인된 데이터, 근거 추적과 기준 비교를 갖춘 제한된 프로토타입을 제안하겠습니다. 6주에는 수용 기준, 연동 담당자와 전환 책임을 가진 사업 파트너가 정해진 고객 파일럿을 목표로 하겠습니다. 매출은 조달과 제품 준비에도 영향을 받으므로 엔지니어링이 통제할 수 없는 결과를 보장하는 대신 의존성을 명시하겠습니다. CEO에게 매주 작동하는 것, 실패한 것, 바뀐 것과 필요한 결정을 짧게 보고하겠습니다.",
    "followup": {
      "questionEn": "That sounds cautious. Are you willing to move fast?",
      "questionKo": "너무 신중한데 빠르게 움직일 의지가 있습니까?",
      "en": "Yes. I would make the smallest useful path work quickly and expose the hard dependency early. That lets us remove a blocker or reduce scope within days, rather than discover at launch that the demo cannot perform the promised action.",
      "ko": "있습니다. 가장 작지만 유용한 경로를 빨리 작동시키고 어려운 의존성을 초기에 드러내겠습니다. 출시 직전에 약속한 실행이 불가능함을 아는 대신 며칠 안에 장애물을 제거하거나 범위를 줄일 수 있습니다."
    },
    "refs": [
      "ben"
    ],
    "legacy": "CEO36",
    "bridgeKo": "기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.",
    "bridgeEn": "Connect enterprise product and production-AI experience; verify ELM internals and current contracts.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-04": {
    "topic": "ben",
    "questionEn": "How would you benchmark ELM against an external model?",
    "questionKo": "ELM과 외부 모델을 어떻게 비교하겠습니까?",
    "en": "I'd compare complete workflows on the same permitted data and representative tasks. I'd separate model quality from retrieval, tooling and user-interface effects. The scorecard would include accepted task completion, unsupported claims, action correctness, latency and cost per accepted outcome. I'd hold the evaluation set out from tuning, review difficult cases with domain users and record model, prompt and data versions. A proprietary label alone isn't evidence of superiority.",
    "ko": "동일한 허용 데이터와 대표 작업으로 전체 업무 흐름을 비교하겠습니다. 모델 품질과 검색·도구·화면의 효과를 분리하고 수용된 작업 완료, 근거 없는 주장, 실행 정확성, 지연과 수용 결과당 비용을 보겠습니다. 평가셋은 튜닝에서 분리하고 도메인 사용자와 어려운 사례를 검토하며 모델·프롬프트·데이터 버전을 기록하겠습니다. 독점 명칭 자체가 우수성의 근거는 아닙니다.",
    "followup": {
      "questionEn": "What if a public benchmark favours ELM?",
      "questionKo": "공개 벤치마크에서 ELM이 우세하면 충분합니까?",
      "en": "It is useful evidence for the tested task, not proof of customer value. I would check task relevance, leakage, operating cost and uncertainty, then validate the customer workflow.",
      "ko": "시험한 작업의 근거이지 고객 가치의 증명은 아닙니다. 작업 적합성, 누출, 운영 비용과 불확실성을 검토한 뒤 고객 업무에서 검증하겠습니다."
    },
    "refs": [
      "ben",
      "eval"
    ],
    "bridgeKo": "기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.",
    "bridgeEn": "Connect enterprise product and production-AI experience; verify ELM internals and current contracts.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-05": {
    "topic": "ben",
    "questionEn": "What would you ask the AI/ML lead before committing the roadmap?",
    "questionKo": "로드맵을 약속하기 전에 AI/ML 리더에게 무엇을 묻겠습니까?",
    "en": "I'd ask which parts of ELM are owned internally, which are licensed, and what deployment, training-data and model-version constraints apply. I'd clarify the inference contract, evaluation ownership, failure behaviour and release compatibility. I'd then agree on software-versus-model responsibilities and one measurable customer journey. Those answers shape integration effort and risk; I wouldn't infer a base architecture or parameter count from marketing language.",
    "ko": "ELM 중 직접 보유한 부분과 라이선스 의존 부분, 배포·학습 데이터·모델 버전의 제약을 묻겠습니다. 추론 계약, 평가 책임, 실패 동작과 릴리스 호환성을 확인하고 모델·소프트웨어 책임과 측정 가능한 고객 여정을 합의하겠습니다. 이런 정보가 연동 노력과 위험을 결정하며 마케팅 표현에서 기반 구조나 파라미터 수를 추정하지 않겠습니다.",
    "followup": {
      "questionEn": "Who owns a bad answer in production?",
      "questionKo": "운영에서 잘못된 답변이 나오면 누가 책임집니까?",
      "en": "We trace the failing boundary together. Software owns context assembly and integration behaviour in its scope; AI/ML owns its model work. A named incident owner coordinates recovery across both.",
      "ko": "실패한 경계를 함께 추적합니다. 소프트웨어는 범위 내 맥락 구성과 연동 동작을, AI/ML은 모델 작업을 책임집니다. 지정한 대응 책임자가 양측의 복구를 조율합니다."
    },
    "refs": [
      "ben"
    ],
    "bridgeKo": "기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.",
    "bridgeEn": "Connect enterprise product and production-AI experience; verify ELM internals and current contracts.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-06": {
    "topic": "cataneo",
    "questionEn": "What would your first BEN and Cataneo integration look like?",
    "questionKo": "BEN과 Cataneo를 연결하는 첫 제품을 어떻게 설계하겠습니까?",
    "en": "I would propose a read-first campaign assistant inside the existing media workflow. MYDAS publicly covers inventory, traffic, campaign management and sales. A user could ask for campaign options within a budget and date range. The assistant would retrieve approved commercial rules, query current operational data through an agreed integration contract, and produce a traceable draft. MYDAS would remain the system of record. Any reservation or booking would require explicit authorization and server-side validation. I would start with one customer workflow and compare preparation time, correction rate and user acceptance against the existing process. This is a proposed pilot, not a claim about BEN’s current implementation.",
    "ko": "기존 미디어 업무 안에서 먼저 조회 중심의 캠페인 어시스턴트를 제안하겠습니다. MYDAS의 공개 기능은 재고, 트래픽, 캠페인 관리와 영업을 포함합니다. 사용자가 예산과 기간에 맞는 캠페인 옵션을 요청하면, 승인된 영업 규칙을 검색하고 합의된 연동 계약으로 현재 운영 데이터를 조회해 출처를 확인할 수 있는 초안을 만듭니다. 기준 원장은 MYDAS에 두고 예약이나 부킹은 명시적인 권한과 서버 검증을 거치겠습니다. 한 고객의 한 업무로 시작해 기존 대비 준비 시간, 수정률과 사용자 수용을 비교하겠습니다. 이는 제안하는 파일럿이며 BEN의 현재 구현을 설명하는 것은 아닙니다.",
    "followup": {
      "questionEn": "Why not let the agent book immediately?",
      "questionKo": "에이전트가 즉시 부킹하게 하면 안 되나요?",
      "en": "A plausible recommendation is different from an authorized transaction. Inventory, price, contract rules and permissions may have changed. I would first prove that drafts help users, then enable a narrowly scoped action through the authoritative business service with approval and audit.",
      "ko": "그럴듯한 추천과 승인된 거래는 다릅니다. 재고, 가격, 계약 규칙과 권한이 바뀔 수 있습니다. 초안의 가치를 먼저 검증하고 기준 업무 서비스를 통해 승인과 감사가 가능한 제한된 실행을 열겠습니다."
    },
    "refs": [
      "mydas"
    ],
    "legacy": "CEO27",
    "bridgeKo": "VNTG의 API 중심 기업 연동·DataForge 경험을 연결합니다. Cataneo 현재 API·배포 구조는 가정하지 않습니다.",
    "bridgeEn": "Connect VNTG enterprise integration and DataForge; do not assume current Cataneo APIs or topology.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-07": {
    "topic": "cataneo",
    "questionEn": "Would you integrate MYDAS through APIs, MCP, or direct database access?",
    "questionKo": "MYDAS 연동에 API, MCP, 직접 DB 접근 중 무엇을 선택하겠습니까?",
    "en": "I would first discover the interfaces Cataneo actually supports. A versioned business API is usually a clear boundary for operational reads and commands. MCP can expose selected tools to an agent, but it does not replace business rules, authorization or the underlying integration contract. I would put a small adapter between the agent and MYDAS so that domain objects, errors and permissions remain explicit. If only exports are available, the pilot should be limited to supported read-only use with visible freshness. I would not make a language model responsible for constructing arbitrary database writes. Interface availability should determine the pilot’s scope before we promise an end-to-end transaction.",
    "ko": "먼저 Cataneo가 실제 지원하는 인터페이스를 확인하겠습니다. 버전이 있는 업무 API는 운영 조회와 명령의 경계를 명확히 하기 좋습니다. MCP는 선택한 도구를 에이전트에 노출할 수 있지만 업무 규칙, 권한 검사나 원래 연동 계약을 대신하지는 않습니다. 에이전트와 MYDAS 사이에 작은 어댑터를 두어 도메인 객체, 오류와 권한을 명시하겠습니다. 내보내기 파일만 가능하다면 데이터 신선도를 표시하는 조회용 파일럿으로 제한하겠습니다. 언어 모델에 임의의 DB 쓰기를 맡기지 않고, 인터페이스 가용성을 확인한 뒤 거래 자동화 범위를 약속하겠습니다.",
    "followup": {
      "questionEn": "There is no API documentation. Can you still deliver in two weeks?",
      "questionKo": "API 문서가 없어도 2주 안에 전달할 수 있습니까?",
      "en": "I could target a bounded prototype using an approved export or sandbox, with the limitation visible. I would not promise production writes before validating the contract, permissions and recovery behavior with Cataneo’s engineers.",
      "ko": "승인된 내보내기 데이터나 샌드박스로 범위를 제한한 프로토타입을 목표로 할 수 있습니다. Cataneo 엔지니어와 계약, 권한과 복구 동작을 검증하기 전 운영 쓰기를 약속하지는 않겠습니다."
    },
    "refs": [
      "mydas"
    ],
    "legacy": "CEO28",
    "bridgeKo": "VNTG의 API 중심 기업 연동·DataForge 경험을 연결합니다. Cataneo 현재 API·배포 구조는 가정하지 않습니다.",
    "bridgeEn": "Connect VNTG enterprise integration and DataForge; do not assume current Cataneo APIs or topology.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-08": {
    "topic": "cataneo",
    "questionEn": "How would you prevent an agent from double-booking advertising inventory?",
    "questionKo": "에이전트의 광고 재고 중복 부킹을 어떻게 막겠습니까?",
    "en": "The inventory system must enforce the invariant, not the prompt. I would use a business command that rechecks availability, price, permissions and the user’s approval at commit time. Where supported, a version check or reservation token can detect conflicts. I would attach an idempotency key to the business operation and record the outcome. If a request times out after it may have succeeded, I would look up that outcome before retrying. An agent should never interpret a timeout as proof that nothing happened. When a conflict occurs, it should refresh the options and ask for a new decision rather than silently choose a different booking.",
    "ko": "중복 예약을 막는 규칙은 프롬프트가 아니라 재고 시스템이 보장해야 합니다. 확정 시점에 가용성, 가격, 권한과 사용자 승인을 다시 검사하는 업무 명령을 사용하겠습니다. 지원된다면 버전 검사나 예약 토큰으로 충돌을 감지하고, 업무 작업에 멱등 키를 붙여 결과를 기록하겠습니다. 실행은 성공했을 수 있는데 응답만 시간 초과했다면 재시도 전에 결과를 조회하겠습니다. 에이전트가 시간 초과를 미실행의 증거로 판단해서는 안 됩니다. 충돌이 나면 옵션을 새로 조회하고 다시 결정받도록 하겠습니다.",
    "followup": {
      "questionEn": "Can we promise exactly-once execution?",
      "questionKo": "정확히 한 번 실행을 보장한다고 말할 수 있습니까?",
      "en": "I would state the precise guarantee at the business boundary. Retries plus a durable idempotency record and transactional checks can prevent duplicate business effects within a defined scope. Distributed delivery by itself does not prove exactly-once effects.",
      "ko": "업무 경계에서 보장하는 범위를 정확히 말하겠습니다. 재시도, 영속 멱등 기록과 트랜잭션 검증으로 정해진 범위의 중복 업무 효과를 막을 수 있지만, 분산 전달 자체가 정확히 한 번의 효과를 증명하지는 않습니다."
    },
    "refs": [
      "mydas"
    ],
    "legacy": "CEO29",
    "bridgeKo": "VNTG의 API 중심 기업 연동·DataForge 경험을 연결합니다. Cataneo 현재 API·배포 구조는 가정하지 않습니다.",
    "bridgeEn": "Connect VNTG enterprise integration and DataForge; do not assume current Cataneo APIs or topology.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-09": {
    "topic": "cataneo",
    "questionEn": "How would you connect MYDAS, MYTOS and agency workflows?",
    "questionKo": "MYDAS·MYTOS와 대행사 업무를 어떻게 연결하겠습니까?",
    "en": "I'd first map the business objects and authoritative owners: campaign, order, inventory, content, rights, schedule and invoice. Cataneo publicly describes MYDAS around ad operations, MYTOS around content and scheduling, and AMM around agency exchange. I'd confirm today's supported contracts rather than assume endpoints. An AI assistant could explain options across these domains, but rights checks, booking and financial changes should remain validated business operations.",
    "ko": "캠페인·주문·재고·콘텐츠·권리·편성·청구 객체와 기준 책임자를 먼저 정리하겠습니다. Cataneo는 공개적으로 MYDAS를 광고 운영, MYTOS를 콘텐츠·편성, AMM을 대행사 교환 도구로 설명합니다. API 주소를 가정하지 않고 현재 지원 계약을 확인하겠습니다. AI는 영역 간 선택지를 설명할 수 있지만 권리 확인·부킹·재무 변경은 검증된 업무 연산에 남겨야 합니다.",
    "followup": {
      "questionEn": "Would MYOC and MYFC share the same permissions?",
      "questionKo": "MYOC와 MYFC에 같은 권한을 적용합니까?",
      "en": "Not automatically. Planning and financial workflows can have different roles and approval rules. I would confirm the current products, data ownership and authorization boundaries with Cataneo.",
      "ko": "자동으로 같게 두지 않습니다. 계획과 재무 업무는 역할과 승인 규칙이 다를 수 있습니다. Cataneo와 현재 제품·데이터 소유·권한 경계를 확인하겠습니다."
    },
    "refs": [
      "mydas",
      "mytos",
      "amm",
      "myoc",
      "myfc"
    ],
    "bridgeKo": "VNTG의 API 중심 기업 연동·DataForge 경험을 연결합니다. Cataneo 현재 API·배포 구조는 가정하지 않습니다.",
    "bridgeEn": "Connect VNTG enterprise integration and DataForge; do not assume current Cataneo APIs or topology.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-10": {
    "topic": "cataneo",
    "questionEn": "Where should optimization end and generative AI begin?",
    "questionKo": "최적화와 생성형 AI의 역할은 어떻게 구분합니까?",
    "en": "I'd let language models interpret a brief and explain options, while an appropriate optimization service evaluates allocations against explicit constraints. Budget, inventory, rights, timing and contractual limits need deterministic validation. I'd compare the proposed plan with the existing workflow on feasible allocations, accepted proposals and correction effort. I wouldn't equate a fluent explanation with an optimal schedule or claim revenue uplift without a sound evaluation design.",
    "ko": "언어 모델은 요청을 해석하고 선택지를 설명하게 하고, 적절한 최적화 서비스가 명시적 제약 아래 배분을 평가하게 하겠습니다. 예산·재고·권리·시간·계약 한도는 결정적인 검증이 필요합니다. 가능한 배분, 수용 제안과 수정 노력으로 기존 업무와 비교하겠습니다. 유창한 설명을 최적 편성과 동일시하거나 타당한 평가 없이 매출 상승을 주장하지 않겠습니다.",
    "followup": {
      "questionEn": "How would OCI and Oracle Database affect your integration design?",
      "questionKo": "OCI와 Oracle Database가 연동 설계에 어떤 영향을 줍니까?",
      "en": "BEN's November 30 announcement describes MYDAS on OCI with Oracle Database and ongoing OKE work. I'd verify the deployed topology, supported interfaces and team ownership before proposing changes, then fit the AI service to those constraints rather than assume a new cloud migration is required.",
      "ko": "BEN의 11월 30일 발표는 MYDAS의 OCI·Oracle Database와 진행 중인 OKE 작업을 설명합니다. 배포 구조·지원 인터페이스·팀 책임을 확인한 뒤 AI를 제약에 맞추고 새 클라우드 전환이 필요하다고 가정하지 않겠습니다."
    },
    "refs": [
      "mydas",
      "ben",
      "oci"
    ],
    "bridgeKo": "VNTG의 API 중심 기업 연동·DataForge 경험을 연결합니다. Cataneo 현재 API·배포 구조는 가정하지 않습니다.",
    "bridgeEn": "Connect VNTG enterprise integration and DataForge; do not assume current Cataneo APIs or topology.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-11": {
    "topic": "fundamentals",
    "questionEn": "Explain a transformer and autoregressive generation.",
    "questionKo": "트랜스포머와 자기회귀 생성을 설명해 주세요.",
    "en": "A transformer uses attention and feed-forward layers to build context-dependent representations. A decoder-only autoregressive model predicts a distribution for the next token from preceding tokens, then repeats. Attention links relevant positions; positional information represents order. Training prediction and production behaviour are different concerns: next-token likelihood alone does not establish factual truth or safe tool use. I would evaluate the task around the model, not just its architecture.",
    "ko": "트랜스포머는 어텐션과 피드포워드 층으로 맥락에 따른 표현을 만듭니다. 디코더 자기회귀 모델은 앞선 토큰에서 다음 토큰의 분포를 예측하고 반복합니다. 어텐션은 관련 위치를 연결하고 위치 정보는 순서를 표현합니다. 다음 토큰 가능성만으로 사실성이나 안전한 도구 실행이 보장되지는 않으므로 모델 구조뿐 아니라 실제 작업을 평가하겠습니다.",
    "followup": {
      "questionEn": "Is attention an explanation of why an answer is true?",
      "questionKo": "어텐션이 답변의 진실성을 설명합니까?",
      "en": "No. Attention weights describe an internal computation, not verified evidence or a complete causal explanation. I would require source support and task-level checks.",
      "ko": "아닙니다. 어텐션 가중치는 내부 계산이지 검증된 근거나 완전한 인과 설명은 아닙니다. 출처와 작업 수준의 검증이 필요합니다."
    },
    "refs": [
      "transformer"
    ],
    "bridgeKo": "모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다.",
    "bridgeEn": "Theory and design discussion, not a claim of personally training a foundation model.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-12": {
    "topic": "fundamentals",
    "questionEn": "Why does tokenization matter for Korean enterprise documents?",
    "questionKo": "한국어 기업 문서에서 토큰화가 왜 중요합니까?",
    "en": "Tokenization converts text into model inputs and affects context use, cost and extraction behaviour. Korean, mixed scripts, identifiers and tables can consume tokens differently from English prose. I would inspect actual document distributions rather than estimate from character count alone. Truncation must preserve field context and provenance. The tokenizer and model must remain compatible, and a tokenizer change needs regression tests on critical identifiers and numerical fields.",
    "ko": "토큰화는 텍스트를 모델 입력으로 바꾸며 문맥 사용량·비용·추출 동작에 영향을 줍니다. 한국어·혼합 문자·식별자·표는 영어 문장과 토큰 소비가 다릅니다. 글자 수만으로 추정하지 않고 실제 문서 분포를 보겠습니다. 잘라낼 때 필드 맥락과 출처를 유지하고 모델·토크나이저 호환성을 지키며 변경 시 식별자·수치 필드를 회귀 검증하겠습니다.",
    "followup": {
      "questionEn": "Can you swap tokenizers to save money?",
      "questionKo": "비용을 줄이려고 토크나이저만 교체해도 됩니까?",
      "en": "Not casually. Token IDs and embeddings are coupled to training. Any adaptation needs compatible model changes and evaluation; cheaper token counts alone do not justify it.",
      "ko": "쉽게 바꾸면 안 됩니다. 토큰 ID와 임베딩은 학습에 연결됩니다. 호환되는 모델 변경과 평가가 필요하며 토큰 수 절약만으로 정당화되지 않습니다."
    },
    "refs": [
      "hf"
    ],
    "bridgeKo": "모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다.",
    "bridgeEn": "Theory and design discussion, not a claim of personally training a foundation model.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-13": {
    "topic": "fundamentals",
    "questionEn": "How do temperature and sampling affect reliability?",
    "questionKo": "temperature와 샘플링은 신뢰성에 어떤 영향을 줍니까?",
    "en": "Temperature rescales logits before sampling; lower settings generally concentrate probability while higher settings broaden it. Top-k or top-p restrict candidate choices in different ways. These controls affect variability, not whether a statement is supported. For extraction and operational tasks I would seek stable outputs, validate the schema and check evidence. Low temperature is not a substitute for authorization, calculation or factual evaluation.",
    "ko": "temperature는 샘플링 전에 로짓을 조정하며 낮추면 대체로 확률이 집중되고 높이면 넓어집니다. top-k와 top-p는 서로 다른 방식으로 후보를 제한합니다. 변동성을 조정할 뿐 근거를 보장하지는 않습니다. 추출·운영 업무에서는 안정적인 출력과 스키마·근거 검증을 사용하고 권한·계산·사실 평가를 낮은 temperature로 대체하지 않겠습니다.",
    "followup": {
      "questionEn": "Does temperature zero guarantee identical results?",
      "questionKo": "temperature 0이면 항상 동일합니까?",
      "en": "Not across every implementation or deployment. Hardware, kernels and serving changes may affect results. I would version the environment and test tolerated variation on critical tasks.",
      "ko": "모든 구현·배포에서 보장되지는 않습니다. 하드웨어·커널·서빙 변경이 영향을 줄 수 있어 환경 버전을 기록하고 중요 작업의 허용 변동을 시험하겠습니다."
    },
    "refs": [
      "hf"
    ],
    "bridgeKo": "모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다.",
    "bridgeEn": "Theory and design discussion, not a claim of personally training a foundation model.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-14": {
    "topic": "fundamentals",
    "questionEn": "What does the training loss tell you, and what does it miss?",
    "questionKo": "학습 loss로 무엇을 알 수 있고 무엇은 알 수 없습니까?",
    "en": "Cross-entropy measures how well predicted token probabilities fit target sequences. A lower training loss may reflect useful learning, memorization or leakage. I would inspect held-out loss, data quality and task outcomes together. For enterprise products, field correctness, grounded answers, action validity and user acceptance need separate measures. A model can become better at imitating text while still failing the customer workflow.",
    "ko": "교차 엔트로피는 예측 토큰 확률이 정답 시퀀스에 얼마나 맞는지 측정합니다. 낮은 학습 loss는 학습·암기·누출을 모두 반영할 수 있어 분리 평가 loss, 데이터 품질과 작업 결과를 함께 보겠습니다. 기업용 제품은 필드 정확성·근거 답변·실행 타당성·사용자 수용을 별도로 측정해야 합니다. 문장 모방이 좋아져도 고객 업무에는 실패할 수 있습니다.",
    "followup": {
      "questionEn": "Would you ship the checkpoint with the lowest loss?",
      "questionKo": "loss가 가장 낮은 체크포인트를 출시합니까?",
      "en": "Only if held-out task quality, safety, latency and cost also meet the release criteria. The selection rule should be agreed before comparing candidates.",
      "ko": "분리된 작업 품질·안전·지연·비용도 출시 기준을 만족할 때입니다. 후보를 비교하기 전에 선정 규칙을 합의해야 합니다."
    },
    "refs": [
      "hf"
    ],
    "bridgeKo": "모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다.",
    "bridgeEn": "Theory and design discussion, not a claim of personally training a foundation model.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-15": {
    "topic": "fundamentals",
    "questionEn": "Is a larger context window a replacement for retrieval?",
    "questionKo": "큰 context window가 검색을 대체합니까?",
    "en": "Not in every workflow. A larger window can include more material but adds cost and may not make the model use the right evidence. Retrieval supports selection, freshness and permission boundaries when designed properly. I would compare long-context, retrieval and hybrid designs on representative tasks, including missing evidence and conflicting versions. The goal is an accepted answer at a sustainable cost, not maximum tokens.",
    "ko": "항상 그렇지는 않습니다. 큰 문맥은 더 많은 자료를 담지만 비용이 늘고 올바른 근거 사용을 보장하지 않습니다. 잘 설계한 검색은 선택·최신성·권한 경계를 지원합니다. 근거 누락과 버전 충돌을 포함한 대표 작업에서 긴 문맥·검색·혼합 구조를 비교하겠습니다. 목표는 토큰 최대화가 아니라 지속 가능한 비용의 수용 답변입니다.",
    "followup": {
      "questionEn": "What would you test first?",
      "questionKo": "무엇을 먼저 시험합니까?",
      "en": "Evidence recall, source correctness and answer quality as relevant material moves through the context, followed by latency and cost under realistic load.",
      "ko": "관련 자료의 문맥 내 위치를 바꾸며 근거 회수·출처 정확성·답변 품질을 보고 실제 부하의 지연·비용을 측정하겠습니다."
    },
    "refs": [
      "rag"
    ],
    "bridgeKo": "모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다.",
    "bridgeEn": "Theory and design discussion, not a claim of personally training a foundation model.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-16": {
    "topic": "rag",
    "questionEn": "When would you use RAG, fine-tuning, and live tools in ELM?",
    "questionKo": "ELM에서 RAG, 미세조정과 실시간 도구를 언제 사용하겠습니까?",
    "en": "I would classify the problem first. Changing knowledge with a need for provenance points toward retrieval. Current inventory, prices and account state require authoritative live queries. Repeated failures in task behavior or output format may justify fine-tuning after a prompting baseline. These mechanisms can coexist, but I would not train changing commercial facts into a model and expect reliable freshness. For each failure, I would ask whether the evidence was missing, retrieved incorrectly, interpreted incorrectly or acted on incorrectly. That diagnosis tells us whether to improve ingestion, retrieval, the model, validation or integration. The best architecture is the smallest one that meets the agreed task requirements.",
    "ko": "먼저 문제를 분류하겠습니다. 지식이 바뀌고 출처가 필요하면 검색을 검토하고, 현재 재고·가격·계정 상태는 기준 시스템의 실시간 조회를 사용하겠습니다. 반복되는 업무 행동이나 출력 형식 문제가 있다면 프롬프트 기준선 이후 미세조정을 검토하겠습니다. 세 방식은 함께 쓸 수 있지만 계속 바뀌는 영업 사실을 모델에 학습시켜 최신성을 기대하지는 않겠습니다. 실패할 때 근거가 없었는지, 잘못 검색했는지, 해석이나 실행에서 틀렸는지 나누겠습니다. 그래야 수집, 검색, 모델, 검증과 연동 중 개선할 지점을 찾을 수 있습니다. 합의한 업무 요건을 만족하는 최소한의 구조를 선택하겠습니다.",
    "followup": {
      "questionEn": "Why not fine-tune all customer documents?",
      "questionKo": "고객 문서를 모두 미세조정에 넣으면 안 됩니까?",
      "en": "It would complicate deletion, updates, permissions and customer separation, while still not guaranteeing accurate recall. I would separate knowledge access from behavior adaptation and require explicit data rights and a measurable benefit before training.",
      "ko": "삭제, 업데이트, 권한과 고객 분리가 복잡해지고 정확한 기억도 보장되지 않습니다. 지식 접근과 행동 적응을 분리하고 학습 데이터의 이용 권한과 측정 가능한 효과를 확인한 뒤 학습하겠습니다."
    },
    "refs": [
      "rag"
    ],
    "legacy": "CEO30",
    "bridgeKo": "EdenTnS의 온톨로지·벡터 검색을 연결합니다. 검색 품질과 생성 품질을 나눠 설명합니다.",
    "bridgeEn": "Connect EdenTnS ontology-backed retrieval; separate retrieval quality from generated-answer quality.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-17": {
    "topic": "rag",
    "questionEn": "How does ontology-backed retrieval improve on a vector database alone?",
    "questionKo": "온톨로지 결합 검색은 벡터 DB만 사용하는 것과 어떻게 다릅니까?",
    "en": "My EdenTnS work combines domain ontology with vector retrieval so that relationships between documents can influence search. The recorded scope includes an IDP module, similar systems completed for two local governments and an energy data-governance multi-agent initiative still in progress. Conceptually, vector search finds semantic similarity, while explicit entities and relationships can constrain or expand a query around a project, organization or document relationship. I would explain the advantage with a concrete query and a baseline comparison, not assume that a graph always improves retrieval. Source version, access rights and evidence links remain essential. I would avoid claiming a particular graph database, ranking formula or improvement percentage unless I can substantiate it.",
    "ko": "EdenTnS에서는 도메인 온톨로지와 벡터 검색을 결합해 문서 간 관계가 검색에 반영되도록 했습니다. 기록된 범위는 IDP 내부 모듈, 지자체 2곳의 유사 시스템 구축 완료, 진행 중인 에너지 데이터 거버넌스 멀티에이전트 과제입니다. 개념적으로 벡터 검색은 의미 유사도를 찾고 명시적인 개체·관계는 사업, 조직이나 문서 관계를 기준으로 질의를 제한하거나 확장할 수 있습니다. 그래프가 항상 유리하다고 가정하기보다 구체 질의와 기준 검색 비교로 설명하겠습니다. 원문 버전, 권한과 근거 연결은 여전히 필요하며, 입증할 수 없는 그래프 DB명·랭킹 식·개선율은 주장하지 않겠습니다.",
    "followup": {
      "questionEn": "Give me a concrete retrieval example.",
      "questionKo": "구체적인 검색 예시를 들어 주세요.",
      "en": "For an illustrative IDP query, a user might ask for the amendment connected to a particular contract. Similar wording alone may retrieve the original contract or another client’s version. An authorized entity relationship plus version and date filters can narrow the candidate evidence before ranking.",
      "ko": "설명용 IDP 예시로 특정 계약에 연결된 변경 문서를 찾는 요청이 있습니다. 유사 문구만으로는 원계약이나 다른 고객 버전이 나올 수 있습니다. 권한이 있는 개체 관계와 버전·날짜 필터로 후보 근거를 좁힌 후 랭킹할 수 있습니다."
    },
    "refs": [
      "rag"
    ],
    "legacy": "CEO40",
    "bridgeKo": "EdenTnS의 온톨로지·벡터 검색을 연결합니다. 검색 품질과 생성 품질을 나눠 설명합니다.",
    "bridgeEn": "Connect EdenTnS ontology-backed retrieval; separate retrieval quality from generated-answer quality.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-18": {
    "topic": "rag",
    "questionEn": "How would you design chunking and hybrid retrieval?",
    "questionKo": "청킹과 하이브리드 검색을 어떻게 설계합니까?",
    "en": "I'd preserve document structure, tables, headings and stable source identifiers. Chunk size and overlap would be tested against the real questions, not fixed by habit. Lexical retrieval helps exact codes and names; dense retrieval helps semantic matches. I would combine candidates, deduplicate, rerank where it helps and pass only permitted evidence to generation. Evaluation should isolate retrieval recall from answer quality so we can locate the failure.",
    "ko": "문서 구조·표·제목과 안정적인 출처 ID를 보존하겠습니다. 청크 크기와 중첩은 습관으로 정하지 않고 실제 질문으로 시험합니다. 어휘 검색은 코드·이름, 밀집 검색은 의미 연결에 유리합니다. 후보 결합·중복 제거·필요한 재순위화를 거쳐 허용 근거만 생성에 전달하고 검색 회수와 답변 품질을 분리 평가하겠습니다.",
    "followup": {
      "questionEn": "Why not retrieve more chunks every time?",
      "questionKo": "항상 더 많은 청크를 가져오면 안 됩니까?",
      "en": "More context can add noise, latency and conflicting evidence. I would measure marginal value and use relevance thresholds or abstention rather than fill the window.",
      "ko": "잡음·지연·근거 충돌이 늘 수 있습니다. 추가 가치와 관련성을 측정하고 문맥을 채우기보다 임계값과 답변 보류를 쓰겠습니다."
    },
    "refs": [
      "rag",
      "eval"
    ],
    "bridgeKo": "EdenTnS의 온톨로지·벡터 검색을 연결합니다. 검색 품질과 생성 품질을 나눠 설명합니다.",
    "bridgeEn": "Connect EdenTnS ontology-backed retrieval; separate retrieval quality from generated-answer quality.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-19": {
    "topic": "rag",
    "questionEn": "How would you stop RAG from leaking tenant data?",
    "questionKo": "RAG의 고객 간 데이터 누출을 어떻게 막습니까?",
    "en": "Authorization must constrain retrieval before evidence reaches the model. I would attach tenant and document permissions to indexed content, enforce them in the retrieval path and revalidate source access when serving references. Caches, rerankers, logs and evaluation datasets must preserve the same boundary. I would test negative cases explicitly: a relevant document that the user is not allowed to see must not appear in context or citations.",
    "ko": "근거가 모델에 닿기 전에 권한으로 검색을 제한해야 합니다. 색인에 고객·문서 권한을 붙이고 검색 경로에서 강제하며 출처 제공 때도 접근을 재확인하겠습니다. 캐시·재순위화·로그·평가 데이터에도 같은 경계가 필요합니다. 관련성이 높아도 권한 없는 문서는 문맥·인용에 나오지 않는지 부정 사례를 시험하겠습니다.",
    "followup": {
      "questionEn": "Can a system prompt enforce that boundary?",
      "questionKo": "시스템 프롬프트로 권한 경계를 지킬 수 있습니까?",
      "en": "It can describe policy, but enforcement belongs in trusted software. The model must never receive data the caller is unauthorized to access.",
      "ko": "정책 설명은 가능하지만 강제는 신뢰할 수 있는 소프트웨어가 해야 합니다. 호출자가 권한 없는 데이터를 모델에 전달하면 안 됩니다."
    },
    "refs": [
      "owasp"
    ],
    "bridgeKo": "EdenTnS의 온톨로지·벡터 검색을 연결합니다. 검색 품질과 생성 품질을 나눠 설명합니다.",
    "bridgeEn": "Connect EdenTnS ontology-backed retrieval; separate retrieval quality from generated-answer quality.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-20": {
    "topic": "rag",
    "questionEn": "How do you evaluate and refresh a RAG system?",
    "questionKo": "RAG를 어떻게 평가하고 최신화합니까?",
    "en": "I'd maintain versioned questions with expected evidence, accepted answers and permission cases. Retrieval metrics, answer faithfulness, correctness and abstention need separate review. Automated judging helps scale, but I'd calibrate it with human assessments and difficult examples. Updates require versioned documents, incremental indexing, deletion propagation and cache invalidation. I'd compare old and new indexes before promotion and keep a rollback path.",
    "ko": "기대 근거·수용 답변·권한 사례가 있는 질문을 버전 관리하겠습니다. 검색 지표·근거 충실도·정답성·보류 판단을 따로 봅니다. 자동 평가는 사람 평가와 어려운 사례로 보정합니다. 문서 버전·증분 색인·삭제 전파·캐시 무효화가 필요하며 승격 전에 이전 색인과 비교하고 롤백 경로를 유지하겠습니다.",
    "followup": {
      "questionEn": "Is an LLM judge sufficient for release?",
      "questionKo": "LLM 평가자만으로 출시해도 됩니까?",
      "en": "Not for every risk. I'd check judge bias and disagreements, and keep deterministic checks and human review for material errors or irreversible actions.",
      "ko": "모든 위험에 충분하지는 않습니다. 평가자 편향·불일치를 확인하고 중대한 오류나 되돌리기 어려운 실행은 결정적 검증·사람 검토를 유지하겠습니다."
    },
    "refs": [
      "eval",
      "rag"
    ],
    "bridgeKo": "EdenTnS의 온톨로지·벡터 검색을 연결합니다. 검색 품질과 생성 품질을 나눠 설명합니다.",
    "bridgeEn": "Connect EdenTnS ontology-backed retrieval; separate retrieval quality from generated-answer quality.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-21": {
    "topic": "training",
    "questionEn": "Would you use LoRA or QLoRA for a document-processing model?",
    "questionKo": "문서 처리 모델에 LoRA나 QLoRA를 사용하겠습니까?",
    "en": "I would consider adaptation only after identifying a repeatable task failure that retrieval and prompting do not solve. LoRA trains low-rank updates while keeping the base weights frozen. QLoRA uses a frozen, four-bit quantized base with trainable adapters, which can reduce training memory. For IDP, a candidate use might be consistent field extraction or domain-specific output behavior, rather than storing changing facts. I would compare an unchanged baseline, a prompt or retrieval improvement and an adapter candidate on a held-out set. The decision would depend on measured extraction quality, operational simplicity and total cost.",
    "ko": "검색과 프롬프트로 해결되지 않는 반복적인 업무 실패를 확인한 뒤 적응 학습을 검토하겠습니다. LoRA는 기반 가중치를 고정하고 낮은 rank의 갱신을 학습합니다. QLoRA는 고정된 4비트 양자화 기반 모델과 학습 가능한 어댑터를 사용해 학습 메모리를 줄일 수 있습니다. IDP에서는 바뀌는 사실을 저장하기보다 일관된 필드 추출이나 도메인 출력 행동이 후보입니다. 미변경 기준 모델, 프롬프트·검색 개선, 어댑터 후보를 분리된 평가셋으로 비교하겠습니다. 측정된 추출 품질, 운영 복잡도와 총비용을 기준으로 결정하겠습니다.",
    "followup": {
      "questionEn": "Explain the low-rank update precisely.",
      "questionKo": "낮은 rank의 갱신을 정확하게 설명해 주세요.",
      "en": "For a weight matrix W, LoRA represents an update as a scaled product B times A, with a rank much smaller than the original dimensions. W stays frozen and the adapter parameters are trained. Rank, target layers and data quality are experimental choices, not universal defaults.",
      "ko": "가중치 행렬 W에 대해 LoRA는 원래 차원보다 작은 rank를 가진 B와 A의 곱을 스케일링해 갱신을 표현합니다. W는 고정하고 어댑터 파라미터를 학습합니다. rank, 적용 계층과 데이터 품질은 보편 상수가 아니라 실험 항목입니다."
    },
    "refs": [
      "lora",
      "qlora"
    ],
    "legacy": "CEO41",
    "bridgeKo": "LoRA/QLoRA·H100 구성·학습 실행 성과는 미확인입니다. 실험 제안으로 설명합니다.",
    "bridgeEn": "Specific training runs and H100 configuration are unconfirmed; explain an experimental proposal.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-22": {
    "topic": "training",
    "questionEn": "When would you build an in-house LLM instead of adapting a model?",
    "questionKo": "자체 LLM 개발과 기존 모델 적응을 어떻게 선택합니까?",
    "en": "I'd compare strategic control, data rights, task quality, deployment constraints and total lifecycle cost. Training from scratch needs a credible data and compute programme, research capacity and ongoing evaluation. An existing licensed model with retrieval or adaptation may solve the product problem sooner. I'd start with a measured baseline and fund the smallest experiment that tests our differentiation. My application-AI experience doesn't establish a foundation-model training record.",
    "ko": "전략적 통제·데이터 권리·작업 품질·배포 제약·생애 비용을 비교하겠습니다. 처음부터 학습하려면 데이터·연산·연구 역량·지속 평가 계획이 필요합니다. 라이선스 모델에 검색·적응을 적용하는 편이 빠를 수 있습니다. 기준 모델과 차별화를 검증할 최소 실험부터 시작하며, 애플리케이션 AI 경험을 기반 모델 학습 이력으로 주장하지 않겠습니다.",
    "followup": {
      "questionEn": "What is the stop condition?",
      "questionKo": "중단 기준은 무엇입니까?",
      "en": "An agreed quality or control advantage that fails to justify lifecycle cost after the bounded experiment. Ownership alone is not a business outcome.",
      "ko": "제한된 실험 뒤 합의한 품질·통제 이점이 생애 비용을 정당화하지 못하면 중단합니다. 자체 보유 자체가 사업 성과는 아닙니다."
    },
    "refs": [
      "lora",
      "qlora"
    ],
    "bridgeKo": "LoRA/QLoRA·H100 구성·학습 실행 성과는 미확인입니다. 실험 제안으로 설명합니다.",
    "bridgeEn": "Specific training runs and H100 configuration are unconfirmed; explain an experimental proposal.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-23": {
    "topic": "training",
    "questionEn": "How would you prepare training data without leakage?",
    "questionKo": "데이터 누출 없이 학습 데이터를 어떻게 준비합니까?",
    "en": "I'd verify rights, provenance, sensitive-data handling and label quality before training. I'd split by the unit that can leak: document family, customer, time period or source, not just random rows. Near-duplicate detection matters when templates repeat. Evaluation examples must not enter training or prompt development indirectly. I'd keep data versions, removal procedures and an audit trail so a useful model doesn't depend on uncontrolled data reuse.",
    "ko": "학습 전에 권리·출처·민감정보 처리·라벨 품질을 확인하겠습니다. 행을 무작위로 나누는 것보다 문서 계열·고객·기간·출처처럼 누출 가능한 단위로 분리합니다. 반복 양식의 근접 중복을 찾고 평가 예제가 학습·프롬프트 개발에 간접 유입되지 않게 하며 데이터 버전·삭제 절차·감사 기록을 유지하겠습니다.",
    "followup": {
      "questionEn": "Why is a random split risky for IDP?",
      "questionKo": "IDP에서 무작위 분리가 왜 위험합니까?",
      "en": "Near-identical templates or pages can enter both sets and inflate performance. I would hold out relevant document families and test unseen layouts.",
      "ko": "거의 같은 양식·페이지가 양쪽에 들어가 성능이 부풀 수 있습니다. 문서 계열을 분리하고 미지의 레이아웃을 시험하겠습니다."
    },
    "refs": [
      "hf",
      "eval"
    ],
    "bridgeKo": "LoRA/QLoRA·H100 구성·학습 실행 성과는 미확인입니다. 실험 제안으로 설명합니다.",
    "bridgeEn": "Specific training runs and H100 configuration are unconfirmed; explain an experimental proposal.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-24": {
    "topic": "training",
    "questionEn": "How do pretraining, SFT and preference optimization differ?",
    "questionKo": "사전학습·SFT·선호 최적화의 차이는 무엇입니까?",
    "en": "Pretraining learns broad patterns from a large corpus through a prediction objective. Supervised fine-tuning teaches desired responses from examples. Preference optimization uses comparisons or rewards to shape behaviour. These stages solve different problems and do not automatically add current factual knowledge or secure tool execution. I would choose a stage based on measured failures, available data and licensing, then test regressions and deployment cost before promotion.",
    "ko": "사전학습은 대규모 말뭉치와 예측 목적을 통해 넓은 패턴을 학습합니다. SFT는 예제로 원하는 응답을 가르치고 선호 최적화는 비교·보상을 통해 행동을 조정합니다. 현재 사실이나 안전한 도구 실행을 자동 보장하지는 않습니다. 측정된 실패·데이터·라이선스로 단계를 선택하고 승격 전에 회귀와 배포 비용을 시험하겠습니다.",
    "followup": {
      "questionEn": "Can you claim RLHF experience from using an API?",
      "questionKo": "API를 사용했다면 RLHF 경험이라고 말할 수 있습니까?",
      "en": "No. Integrating a model is different from running its training programme. I would state my actual architecture and implementation contribution and discuss training as a proposed approach.",
      "ko": "아닙니다. 모델 연동과 학습 수행은 다릅니다. 실제 설계·구현 기여를 말하고 학습은 제안 방식으로 구분하겠습니다."
    },
    "refs": [
      "hf"
    ],
    "bridgeKo": "LoRA/QLoRA·H100 구성·학습 실행 성과는 미확인입니다. 실험 제안으로 설명합니다.",
    "bridgeEn": "Specific training runs and H100 configuration are unconfirmed; explain an experimental proposal.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-25": {
    "topic": "training",
    "questionEn": "What would a defensible fine-tuning experiment look like?",
    "questionKo": "타당한 미세조정 실험을 어떻게 설계합니까?",
    "en": "I'd define a repeatable failure and freeze a held-out evaluation set. I'd compare the base model, improved prompting or retrieval, and an adapter candidate under the same task conditions. I'd track data version, rank, target layers, learning settings and checkpoints. Promotion requires task improvement without unacceptable regressions in safety, latency or cost. I'd start small and stop if simpler changes deliver the same value.",
    "ko": "반복 실패를 정의하고 분리 평가셋을 고정하겠습니다. 같은 조건에서 기반 모델, 프롬프트·검색 개선과 어댑터 후보를 비교합니다. 데이터 버전·rank·적용 계층·학습 설정·체크포인트를 기록하고 안전·지연·비용의 허용 불가 회귀 없이 작업이 개선될 때 승격하겠습니다. 단순한 변경으로 같은 가치를 내면 학습을 중단합니다.",
    "followup": {
      "questionEn": "Which rank is best?",
      "questionKo": "어떤 rank가 가장 좋습니까?",
      "en": "There is no universal best rank. I would choose candidates within the memory budget and compare held-out task quality and serving complexity.",
      "ko": "보편적인 최적 rank는 없습니다. 메모리 예산 내 후보로 분리 작업 품질과 서빙 복잡도를 비교하겠습니다."
    },
    "refs": [
      "lora",
      "qlora"
    ],
    "bridgeKo": "LoRA/QLoRA·H100 구성·학습 실행 성과는 미확인입니다. 실험 제안으로 설명합니다.",
    "bridgeEn": "Specific training runs and H100 configuration are unconfirmed; explain an experimental proposal.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-26": {
    "topic": "serving",
    "questionEn": "How would you reduce inference cost without hurting product quality?",
    "questionKo": "제품 품질을 해치지 않고 추론 비용을 어떻게 낮춥니까?",
    "en": "I would profile the end-to-end path first: queueing, retrieval, prefill, generation and tool latency. Then I would reduce unnecessary context and repeated calls before changing model size or precision. A smaller model, routing, caching or quantization should earn its place through the same quality evaluation. For serving, batching can improve throughput but may worsen waiting time, so I would test realistic concurrency and tail latency. I would compare cost per accepted task, not only token price or GPU utilization. If a cheaper model increases retries or human review, it may make the product more expensive. I would keep a reliable fallback for cases outside the optimized path.",
    "ko": "먼저 대기열, 검색, prefill, 생성과 도구 지연을 포함한 전체 경로를 측정하겠습니다. 모델 크기나 정밀도를 바꾸기 전에 불필요한 문맥과 반복 호출을 줄이겠습니다. 소형 모델, 라우팅, 캐시와 양자화는 동일 품질 평가를 통과할 때 채택하겠습니다. 배칭은 처리량을 늘릴 수 있지만 대기 시간을 악화시킬 수 있으므로 실제 동시성과 꼬리 지연을 시험하겠습니다. 토큰 단가나 GPU 사용률보다 수용된 업무당 비용을 비교하겠습니다. 싼 모델이 재시도와 검토를 늘리면 제품 비용은 오를 수 있습니다. 최적화 경로를 벗어나는 사례에는 신뢰할 수 있는 대체 경로를 두겠습니다.",
    "followup": {
      "questionEn": "GPU utilization is low. Should we just increase batching?",
      "questionKo": "GPU 사용률이 낮으면 배치만 키우면 됩니까?",
      "en": "I would first check whether the bottleneck is CPU parsing, I/O, tool calls or demand. Then I would sweep concurrency and batch settings under a latency budget. Utilization is a diagnostic metric, not the customer objective.",
      "ko": "CPU 파싱, 입출력, 도구 호출이나 수요가 병목인지 먼저 보겠습니다. 이후 지연 예산 안에서 동시성과 배치를 바꿔 시험하겠습니다. 사용률은 진단 지표이며 고객 목표 자체는 아닙니다."
    },
    "refs": [
      "serving"
    ],
    "legacy": "CEO34",
    "bridgeKo": "Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다.",
    "bridgeEn": "Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-27": {
    "topic": "serving",
    "questionEn": "How would you run DocuOps on H100 infrastructure?",
    "questionKo": "H100 기반에서 DocuOps를 어떻게 운영하겠습니까?",
    "en": "For DocuOps, I would start with a reference deployment for a proof-oriented document workflow. I would separate document intake and CPU parsing from GPU model work, then connect the stages through durable jobs and bounded queues. I would first confirm the exact H100 configuration, model, context length and concurrency. Memory must cover weights, runtime overhead and the KV cache, with headroom for the workload. I would benchmark realistic documents and burst traffic, measuring accepted documents per hour, tail latency and cost. An H100 does not solve poor parsing, unnecessary model calls or a slow review step.",
    "ko": "DocuOps는 근거 중심의 문서 업무를 처리하는 참조 배포 구조에서 시작하겠습니다. 문서 접수·CPU 파싱과 GPU 모델 처리를 분리하고 영속 작업과 한도가 있는 대기열로 연결하겠습니다. 먼저 정확한 H100 구성, 모델, 문맥 길이와 동시성을 확인하겠습니다. 가중치, 런타임 오버헤드와 KV 캐시를 포함해 메모리를 산정하고 여유를 두겠습니다. 실제 문서와 집중 유입으로 시간당 수용 문서, 꼬리 지연과 원가를 측정하겠습니다. H100이 파싱 문제, 불필요한 모델 호출이나 검토 병목을 해결해 주지는 않습니다.",
    "followup": {
      "questionEn": "How much GPU memory do you need?",
      "questionKo": "GPU 메모리는 얼마나 필요합니까?",
      "en": "As a rough weight-only estimate, parameters times bytes per parameter is a starting point: a hypothetical eight-billion-parameter BF16 model is about sixteen billion bytes before overhead. KV cache, activations, batch size and runtime allocations are additional. I would measure the actual deployment before committing capacity.",
      "ko": "대략적인 가중치만 보면 파라미터 수에 파라미터당 바이트를 곱합니다. 예시로 80억 파라미터 BF16 모델은 오버헤드 전 약 160억 바이트입니다. KV 캐시, 활성값, 배치와 런타임 할당은 별도이므로 실제 배포를 측정한 뒤 용량을 약속하겠습니다."
    },
    "refs": [
      "serving"
    ],
    "legacy": "CEO42",
    "bridgeKo": "Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다.",
    "bridgeEn": "Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-28": {
    "topic": "serving",
    "questionEn": "Explain KV cache and batching in an LLM server.",
    "questionKo": "LLM 서빙의 KV 캐시와 배칭을 설명해 주세요.",
    "en": "KV cache retains attention keys and values for preceding tokens so generation avoids recomputing them at every step. It consumes memory as concurrent sequences and context grow. Batching improves resource use but can affect waiting time and fairness. I would benchmark representative prompt and output lengths, arrivals and cancellation. Prefix reuse requires correct isolation and exact compatibility; it is not permission to reuse private context across users.",
    "ko": "KV 캐시는 이전 토큰의 어텐션 key·value를 보관해 생성 단계의 반복 계산을 줄입니다. 동시 시퀀스와 문맥이 늘면 메모리도 늘어납니다. 배칭은 자원 활용을 높이지만 대기·공정성에 영향을 줍니다. 실제 입력·출력 길이, 유입과 취소를 시험하고 prefix 재사용에도 격리·호환성을 지켜 사용자 간 비공개 맥락을 섞지 않겠습니다.",
    "followup": {
      "questionEn": "Why can throughput improve while user latency gets worse?",
      "questionKo": "처리량이 늘어도 사용자 지연은 왜 나빠집니까?",
      "en": "Queueing and batching can increase waiting time even when aggregate token throughput rises. I would inspect per-request latency and tail behaviour, not only total tokens per second.",
      "ko": "전체 토큰 처리량이 늘어도 큐·배칭 대기가 증가할 수 있습니다. 초당 토큰뿐 아니라 요청별 지연과 꼬리 지연을 보겠습니다."
    },
    "refs": [
      "serving"
    ],
    "bridgeKo": "Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다.",
    "bridgeEn": "Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-29": {
    "topic": "serving",
    "questionEn": "How would you choose precision and quantization?",
    "questionKo": "정밀도와 양자화를 어떻게 선택합니까?",
    "en": "I'd compare weight memory, runtime support, task quality and latency on the actual deployment. Lower-bit weights can reduce storage and bandwidth needs, but kernels, hardware and workload determine speed. Numeric extraction, rare terms and long-context tasks need explicit regression checks. I'd separate training-time methods such as QLoRA from serving-time quantization decisions and measure accepted outcomes per cost, not assume fewer bits always win.",
    "ko": "실제 배포에서 가중치 메모리·런타임 지원·작업 품질·지연을 비교하겠습니다. 저비트 가중치는 저장·대역폭을 줄일 수 있지만 속도는 커널·하드웨어·부하에 달려 있습니다. 수치 추출·희귀어·긴 문맥을 회귀 검증하고 QLoRA 같은 학습 방식과 서빙 양자화 선택을 구분해 수용 결과당 비용으로 평가하겠습니다.",
    "followup": {
      "questionEn": "Does four-bit storage mean four-bit arithmetic everywhere?",
      "questionKo": "4비트 저장이면 모든 연산이 4비트입니까?",
      "en": "No. Dequantization, compute precision, adapters and runtime allocations can use different representations. I would inspect the supported implementation and measure actual memory.",
      "ko": "아닙니다. 역양자화·연산·어댑터·런타임 할당은 다른 표현을 쓸 수 있습니다. 지원 구현을 확인하고 실제 메모리를 측정하겠습니다."
    },
    "refs": [
      "qlora",
      "serving"
    ],
    "bridgeKo": "Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다.",
    "bridgeEn": "Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-30": {
    "topic": "serving",
    "questionEn": "How would you design capacity and admission control?",
    "questionKo": "용량과 유입 제어를 어떻게 설계합니까?",
    "en": "I'd model workload distributions: prompt length, output length, document pages, OCR needs and burst arrivals. I'd define latency targets, bounded queues, concurrency limits and overload behaviour, then load-test the full pipeline. Monthly document totals are not GPU benchmarks. I'd monitor queue age and work in progress, reserve headroom and define when to defer, reject or route work. Scaling must protect downstream systems as well as inference.",
    "ko": "입력·출력 길이, 문서 페이지, OCR와 집중 유입의 분포를 보겠습니다. 지연 목표·제한 큐·동시성·과부하 동작을 정하고 전체 경로를 부하 시험합니다. 월 문서 합계는 GPU 벤치마크가 아닙니다. 큐 대기와 진행량·여유를 관측하고 지연·거절·라우팅 조건을 정하며 추론뿐 아니라 후단도 보호하겠습니다.",
    "followup": {
      "questionEn": "Would adding H100s solve the bottleneck?",
      "questionKo": "H100을 더 넣으면 병목이 해결됩니까?",
      "en": "Only if GPU capacity is the constraint. Parsing, external APIs, storage or human review may dominate. I would profile the end-to-end workflow first.",
      "ko": "GPU가 제약일 때만 그렇습니다. 파싱·외부 API·저장소·사람 검토가 지배적일 수 있어 전체 경로를 먼저 프로파일링하겠습니다."
    },
    "refs": [
      "serving"
    ],
    "bridgeKo": "Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다.",
    "bridgeEn": "Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-31": {
    "topic": "agents",
    "questionEn": "Where would you use agents instead of a deterministic workflow?",
    "questionKo": "결정적 워크플로 대신 에이전트를 어디에 사용하겠습니까?",
    "en": "I would use a fixed workflow when the steps and rules are known, and an agent when selecting the next information source or tool genuinely depends on the evolving task. For a campaign assistant, planning and comparing options may benefit from an agent, while authorization, inventory checks and booking should remain controlled services. I would define a small tool set, explicit state, a step and cost budget, and clear stopping conditions. Multiple agents are justified only if separate responsibilities or parallel work improve measured outcomes enough to cover the extra complexity. My default would be one bounded agent inside a reliable workflow, with expansion driven by evaluation.",
    "ko": "단계와 규칙이 정해져 있으면 고정 워크플로를 쓰고, 진행 상황에 따라 다음 정보원이나 도구를 골라야 할 때 에이전트를 사용하겠습니다. 캠페인 어시스턴트에서는 기획과 옵션 비교에 에이전트가 도움이 될 수 있지만 권한, 재고 검증과 부킹은 통제된 서비스로 두겠습니다. 작은 도구 집합, 명시적 상태, 단계·비용 한도와 종료 조건을 정하겠습니다. 다중 에이전트는 역할 분리나 병렬 작업의 효과가 추가 복잡도를 상쇄할 때 사용하겠습니다. 기본은 신뢰할 수 있는 워크플로 안의 제한된 단일 에이전트이고, 확장은 평가 결과로 결정하겠습니다.",
    "followup": {
      "questionEn": "Our competitors say they use autonomous multi-agent AI.",
      "questionKo": "경쟁사는 자율 멀티에이전트 AI를 내세웁니다.",
      "en": "I would ask which customer tasks it completes better. We can test a multi-agent candidate against a simpler baseline on the same cases, including failure recovery and cost. The architecture label should not substitute for a product result.",
      "ko": "고객의 어떤 업무를 더 잘 끝내는지 보겠습니다. 같은 사례에서 다중 에이전트와 단순한 기준 구조를 비교하고 복구와 비용까지 평가하겠습니다. 구조의 명칭보다 제품 결과로 판단하겠습니다."
    },
    "refs": [
      "owasp"
    ],
    "legacy": "CEO31",
    "bridgeKo": "IDP의 분류·추출·검증·연동과 근거 중심 multi-turn·multi-chat 설계 설명을 연결합니다.",
    "bridgeEn": "Connect IDP classification, extraction, validation and integration to evidence-led context and workflow design.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-32": {
    "topic": "agents",
    "questionEn": "What do you mean by proof-based agentic document processing?",
    "questionKo": "Proof-based 에이전트 문서 처리란 무엇을 의미합니까?",
    "en": "Here, proof-based means that an output or proposed action carries inspectable evidence and validation results; it is not a claim of formal mathematical proof. In a reference architecture, the extractor returns fields together with document identifiers, page or region references and versions. A verifier checks schema, cross-field rules and whether the cited evidence supports the value. The orchestrator only advances when the required checks pass or a reviewer resolves the exception. Agents can help with ambiguous classification or evidence gathering, but workflow state and permissions belong to the runtime. This makes it possible to explain a result, reproduce a failure and prevent an unsupported statement from automatically becoming a business action.",
    "ko": "여기서 proof-based는 출력이나 실행 제안에 확인 가능한 근거와 검증 결과가 붙는다는 뜻이며 수학적 형식 증명을 의미하지는 않습니다. 참조 구조에서 추출기는 필드와 함께 문서 식별자, 페이지·영역과 버전을 반환합니다. 검증기는 스키마, 필드 간 규칙과 인용 근거가 값을 뒷받침하는지 검사합니다. 오케스트레이터는 필요한 검사가 통과하거나 검토자가 예외를 해결해야 다음 단계로 갑니다. 에이전트가 모호한 분류나 근거 수집을 도울 수 있지만 업무 상태와 권한은 런타임이 관리합니다. 결과 설명과 장애 재현이 가능해지고 근거 없는 진술이 자동 업무 실행으로 이어지는 것을 막을 수 있습니다.",
    "followup": {
      "questionEn": "Is an evidence link enough to trust an answer?",
      "questionKo": "근거 링크가 있으면 답변을 신뢰해도 됩니까?",
      "en": "No. The link must resolve to the right version and the passage must support the specific claim. Numerical and business-rule checks should run separately. A model can cite a real document and still misread it.",
      "ko": "아닙니다. 올바른 버전의 원문으로 연결되고 해당 구간이 구체 주장을 뒷받침해야 합니다. 수치·업무 규칙도 별도로 검사합니다. 모델이 실제 문서를 인용하고도 잘못 읽을 수 있습니다."
    },
    "refs": [
      "owasp"
    ],
    "legacy": "CEO43",
    "bridgeKo": "IDP의 분류·추출·검증·연동과 근거 중심 multi-turn·multi-chat 설계 설명을 연결합니다.",
    "bridgeEn": "Connect IDP classification, extraction, validation and integration to evidence-led context and workflow design.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-33": {
    "topic": "agents",
    "questionEn": "How would you support multi-turn and multiple chats without mixing context or actions?",
    "questionKo": "Multi-turn·multi-chat 환경에서 문맥과 실행을 어떻게 분리합니까?",
    "en": "I would separate conversational history from durable task state. Each request should identify the tenant, user, conversation and business task. In a multi-turn task, a clarification updates explicit fields rather than relying only on a long transcript. Multiple chats may refer to the same document, but they should not silently share private memory or approvals. Shared evidence can be reused only when permissions and versions match. Before a write, the system rechecks current state and confirms the exact action. I would test chat switching, concurrent edits, stale summaries, reconnects and duplicate submissions. That gives each chat enough context while keeping the shared business state consistent.",
    "ko": "대화 이력과 영속 업무 상태를 분리하겠습니다. 요청에는 고객, 사용자, 대화와 업무 ID가 있어야 합니다. 여러 턴의 명확화는 긴 대화문에만 의존하지 않고 명시적인 필드를 갱신합니다. 여러 채팅이 같은 문서를 참조할 수는 있지만 비공개 기억이나 승인을 조용히 공유해서는 안 됩니다. 근거는 권한과 버전이 맞을 때만 재사용하고, 쓰기 전에는 현재 상태와 구체 실행을 다시 확인하겠습니다. 채팅 전환, 동시 수정, 오래된 요약, 재접속과 중복 제출을 시험하겠습니다. 이렇게 하면 각 채팅에 필요한 문맥을 제공하면서 공유 업무 상태의 일관성을 유지할 수 있습니다.",
    "followup": {
      "questionEn": "What if the user changes an amount in another chat?",
      "questionKo": "다른 채팅에서 사용자가 금액을 바꾸면요?",
      "en": "The business task needs a version check. An earlier approval for a different amount should not authorize the updated action. I would show the conflict, refresh the relevant state and obtain approval for the current payload before committing.",
      "ko": "업무 객체의 버전을 확인해야 합니다. 다른 금액에 대한 이전 승인으로 변경된 실행을 허용해서는 안 됩니다. 충돌을 알리고 상태를 갱신한 뒤 현재 실행 내용에 승인을 받겠습니다."
    },
    "refs": [
      "owasp"
    ],
    "legacy": "CEO44",
    "bridgeKo": "IDP의 분류·추출·검증·연동과 근거 중심 multi-turn·multi-chat 설계 설명을 연결합니다.",
    "bridgeEn": "Connect IDP classification, extraction, validation and integration to evidence-led context and workflow design.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-34": {
    "topic": "agents",
    "questionEn": "When should an agent plan, and when should software decide?",
    "questionKo": "에이전트의 계획과 소프트웨어 결정을 어떻게 나눕니까?",
    "en": "An agent can interpret an ambiguous goal and select among permitted steps. Trusted software should enforce permissions, budgets, schemas, execution limits and business invariants. I would start with a deterministic workflow and add planning only where variability justifies it. Plans need bounded execution, observable state and a safe stop. A capable planner does not gain authority to invent tools, alter policy or commit irreversible changes.",
    "ko": "에이전트는 모호한 목표를 해석하고 허용 단계에서 선택할 수 있습니다. 권한·예산·스키마·실행 한도·업무 불변 조건은 신뢰 소프트웨어가 강제해야 합니다. 결정적 흐름에서 시작해 변동성이 정당화할 때 계획을 더하고 제한 실행·관측 상태·안전 중단을 둡니다. 계획 능력이 도구·정책·불가역 실행 권한을 뜻하지는 않습니다.",
    "followup": {
      "questionEn": "Would multiple agents be more accurate?",
      "questionKo": "멀티에이전트면 더 정확합니까?",
      "en": "Not automatically. Coordination adds latency, cost and correlated errors. I would compare a single-agent or deterministic baseline and add roles only when measured benefit exceeds the overhead.",
      "ko": "자동으로 그렇지는 않습니다. 조율은 지연·비용·상관 오류를 더합니다. 단일 에이전트·결정적 기준선과 비교해 효과가 부담보다 클 때 역할을 늘리겠습니다."
    },
    "refs": [
      "owasp"
    ],
    "bridgeKo": "IDP의 분류·추출·검증·연동과 근거 중심 multi-turn·multi-chat 설계 설명을 연결합니다.",
    "bridgeEn": "Connect IDP classification, extraction, validation and integration to evidence-led context and workflow design.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-35": {
    "topic": "agents",
    "questionEn": "How would you persist and recover an agent workflow?",
    "questionKo": "에이전트 업무의 상태 저장과 복구를 어떻게 설계합니까?",
    "en": "I'd represent durable task state separately from conversation text. Each step records its input version, action identity, outcome and approval state. On restart, the workflow resumes from verified state rather than replaying all tool calls. External side effects need idempotency and reconciliation; long-running tasks need deadlines and cancellation. I'd test crashes before and after commitment because a timeout does not prove an operation failed.",
    "ko": "영속 작업 상태와 대화 텍스트를 분리하겠습니다. 단계별 입력 버전·실행 ID·결과·승인 상태를 기록하고 재시작 시 도구 호출 전체 재생이 아니라 확인된 상태에서 이어갑니다. 외부 효과에는 멱등성과 대사가, 장기 작업에는 기한·취소가 필요합니다. timeout만으로 실패를 단정할 수 없어 커밋 전후 장애를 시험하겠습니다.",
    "followup": {
      "questionEn": "Can a chat history be the transaction log?",
      "questionKo": "채팅 이력을 거래 로그로 써도 됩니까?",
      "en": "No. It can provide context, but authoritative action state needs structured, validated records and access controls. A conversational summary can omit a committed side effect.",
      "ko": "아닙니다. 맥락은 제공하지만 실행 기준 상태에는 구조화·검증된 기록과 접근 통제가 필요합니다. 대화 요약은 커밋된 외부 효과를 누락할 수 있습니다."
    },
    "refs": [
      "kafka",
      "owasp"
    ],
    "bridgeKo": "IDP의 분류·추출·검증·연동과 근거 중심 multi-turn·multi-chat 설계 설명을 연결합니다.",
    "bridgeEn": "Connect IDP classification, extraction, validation and integration to evidence-led context and workflow design.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-36": {
    "topic": "production",
    "questionEn": "What evidence would make you comfortable shipping an AI feature?",
    "questionKo": "AI 기능 출시를 결정할 때 어떤 증거가 필요합니까?",
    "en": "I would define the task and the failure severity before looking at a demo. The evaluation should include representative customer cases, ambiguous requests, missing evidence and prohibited actions. I would measure task completion, source support, tool-argument correctness, human correction effort, latency and cost per accepted outcome. Critical authorization or transaction failures should be launch blockers rather than disappear inside an average score. I would use a limited pilot, inspect failure traces and compare against the existing workflow. A model judge can help scale review, but it needs calibration against domain reviewers. The launch decision should name the supported scope, remaining risks and the owner of production monitoring.",
    "ko": "데모를 보기 전에 업무와 실패의 심각도를 정의하겠습니다. 대표 고객 사례뿐 아니라 모호한 요청, 근거 부족과 금지된 행동도 평가에 넣겠습니다. 업무 완료, 출처 뒷받침, 도구 인자 정확성, 사람의 수정량, 지연과 수용된 결과당 비용을 측정하겠습니다. 치명적인 권한·거래 실패는 평균 점수에 묻히게 하지 않고 출시 차단 조건으로 두겠습니다. 제한된 파일럿에서 실패 기록을 보고 기존 업무와 비교하겠습니다. 모델 평가자는 전문가 평가와 보정해 사용하고, 출시 시 지원 범위와 잔여 위험, 운영 감시 책임자를 명확히 하겠습니다.",
    "followup": {
      "questionEn": "Give me a target number now.",
      "questionKo": "지금 목표 수치를 말해 보세요.",
      "en": "I would not invent a universal accuracy target without the task and baseline. I would agree on specific launch thresholds with Product and the customer, including zero tolerance for defined unauthorized actions in the tested set. Passing the set does not prove zero future risk.",
      "ko": "업무와 기준선 없이 보편적인 정확도 목표를 만들지는 않겠습니다. Product·고객과 구체 기준을 정하고, 평가셋의 명시된 무단 실행은 허용하지 않겠습니다. 평가 통과가 미래 위험이 0이라는 뜻은 아닙니다."
    },
    "refs": [
      "eval"
    ],
    "legacy": "CEO33",
    "bridgeKo": "EdenTnS 고객 운영을 연결하되 처리 성공률 약 98%와 정확도·무인 처리율을 구분합니다.",
    "bridgeEn": "Connect EdenTnS production use; distinguish approximately 98% processing success from accuracy or autonomy.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-37": {
    "topic": "production",
    "questionEn": "What belongs in an AI release evaluation?",
    "questionKo": "AI 출시 평가에는 무엇이 포함되어야 합니까?",
    "en": "I'd combine representative held-out tasks, adversarial cases and operational checks. The evaluation should separate extraction or answer correctness, source support, action validity and appropriate abstention. I'd include permission failures, missing evidence, unsupported languages and downstream outages. Targets come from customer risk and business needs. Automated scores help find regressions, while important disagreements need human review and reproducible traces.",
    "ko": "대표 분리 작업, 공격적 사례와 운영 검증을 결합하겠습니다. 추출·답변 정확성, 출처 근거, 실행 타당성과 적절한 보류를 나눠 평가합니다. 권한 실패·근거 누락·미지원 언어·후단 장애도 포함합니다. 고객 위험·사업 요구에서 목표를 정하고 자동 점수로 회귀를 찾되 중요한 불일치는 사람 검토와 재현 기록이 필요합니다.",
    "followup": {
      "questionEn": "What if quality and latency move in opposite directions?",
      "questionKo": "품질과 지연이 반대로 움직이면 어떻게 합니까?",
      "en": "I'd evaluate the feasible trade-off against agreed task criteria. A faster invalid action is not progress; a slower result may also be unusable. The owner makes the choice explicitly.",
      "ko": "합의한 작업 기준에서 가능한 절충을 평가합니다. 빠른 무효 실행도, 사용할 수 없을 만큼 느린 결과도 개선이 아니므로 책임자가 명시적으로 선택해야 합니다."
    },
    "refs": [
      "eval",
      "owasp"
    ],
    "bridgeKo": "EdenTnS 고객 운영을 연결하되 처리 성공률 약 98%와 정확도·무인 처리율을 구분합니다.",
    "bridgeEn": "Connect EdenTnS production use; distinguish approximately 98% processing success from accuracy or autonomy.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-38": {
    "topic": "production",
    "questionEn": "How would you monitor quality drift after launch?",
    "questionKo": "출시 후 품질 드리프트를 어떻게 관측합니까?",
    "en": "I'd watch input distributions, retrieval coverage, exceptions, corrections and accepted outcomes by customer and task. Changes in forms, policies or upstream systems can reduce quality even when weights stay fixed. I'd sample with appropriate privacy controls and investigate slices rather than rely on an average. A review process should decide whether to repair data, prompts, software or the model. Feedback is evidence to validate, not automatically training truth.",
    "ko": "고객·작업별 입력 분포, 검색 범위, 예외·수정·수용 결과를 보겠습니다. 가중치가 고정돼도 양식·정책·상위 시스템 변화로 품질이 떨어질 수 있습니다. 개인정보 통제 아래 표본과 세부 집단을 조사해 데이터·프롬프트·소프트웨어·모델 중 수정 대상을 정하겠습니다. 피드백은 검증할 근거이지 자동 학습 정답은 아닙니다.",
    "followup": {
      "questionEn": "Would every thumbs-down become a training example?",
      "questionKo": "모든 부정 피드백을 학습 예제로 씁니까?",
      "en": "No. It may indicate usability, policy disagreement or malicious input rather than model error. I would verify the label and apply consent, rights and data-quality rules.",
      "ko": "아닙니다. 모델 오류가 아니라 사용성·정책 이견·악성 입력일 수 있습니다. 라벨과 동의·권리·데이터 품질을 확인하겠습니다."
    },
    "refs": [
      "eval",
      "owasp"
    ],
    "bridgeKo": "EdenTnS 고객 운영을 연결하되 처리 성공률 약 98%와 정확도·무인 처리율을 구분합니다.",
    "bridgeEn": "Connect EdenTnS production use; distinguish approximately 98% processing success from accuracy or autonomy.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-39": {
    "topic": "production",
    "questionEn": "How would you canary and roll back an AI feature?",
    "questionKo": "AI 기능을 어떻게 카나리 배포하고 롤백합니까?",
    "en": "I'd version the model, prompts, retrieval index, tool schemas and application together as a release manifest. I'd test in a sandbox, then shadow or canary limited traffic with clear promotion and stop criteria. Rollback must restore compatible components and address already committed side effects separately. I'd avoid sending real write actions during shadow testing and make fallback behaviour visible to users and support teams.",
    "ko": "모델·프롬프트·검색 색인·도구 스키마·애플리케이션을 릴리스 명세로 함께 버전 관리하겠습니다. 샌드박스 이후 제한 트래픽에 shadow·카나리를 적용하고 승격·중단 기준을 둡니다. 롤백은 호환 구성으로 복구하되 이미 커밋된 효과는 별도 처리해야 합니다. shadow에서 실제 쓰기를 실행하지 않고 fallback을 사용자·지원팀에 명확히 알리겠습니다.",
    "followup": {
      "questionEn": "Is rolling back weights enough?",
      "questionKo": "가중치 롤백만 하면 됩니까?",
      "en": "No. An index, prompt or tool contract may have changed too. I would restore a tested compatible release and reconcile actions already taken.",
      "ko": "아닙니다. 색인·프롬프트·도구 계약도 바뀔 수 있어 검증된 호환 릴리스를 복구하고 이미 실행한 작업을 대사하겠습니다."
    },
    "refs": [
      "k8s",
      "eval"
    ],
    "bridgeKo": "EdenTnS 고객 운영을 연결하되 처리 성공률 약 98%와 정확도·무인 처리율을 구분합니다.",
    "bridgeEn": "Connect EdenTnS production use; distinguish approximately 98% processing success from accuracy or autonomy.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-40": {
    "topic": "production",
    "questionEn": "What would you trace in production AI?",
    "questionKo": "운영 AI에서 무엇을 추적하겠습니까?",
    "en": "I'd link a request to retrieval, model calls, tool actions and the final customer outcome using trace IDs. I'd record versions, timings, token use, errors and approval events, while minimizing or redacting sensitive content. Metrics should distinguish queueing, inference and downstream delays. Traces help diagnose failure and demonstrate evidence; they shouldn't become an uncontrolled copy of customer documents. I'd set access, retention and incident-use rules.",
    "ko": "trace ID로 요청·검색·모델 호출·도구 실행·최종 고객 결과를 연결하겠습니다. 민감 내용을 최소화·가림 처리하면서 버전·시간·토큰·오류·승인을 기록합니다. 큐·추론·후단 지연을 구분하고 장애 진단과 근거에 쓰되 고객 문서의 무통제 복제본이 되지 않게 접근·보존·장애 사용 규칙을 두겠습니다.",
    "followup": {
      "questionEn": "Would you log every prompt verbatim?",
      "questionKo": "모든 프롬프트를 원문으로 남깁니까?",
      "en": "Not by default. I would prefer structured metadata and controlled samples, with redaction and explicit access where content is necessary for investigation.",
      "ko": "기본으로 그렇게 하지 않습니다. 구조화 메타데이터와 통제 표본을 우선하고 조사에 내용이 필요하면 가림 처리와 명시적 접근을 적용하겠습니다."
    },
    "refs": [
      "otel",
      "owasp"
    ],
    "bridgeKo": "EdenTnS 고객 운영을 연결하되 처리 성공률 약 98%와 정확도·무인 처리율을 구분합니다.",
    "bridgeEn": "Connect EdenTnS production use; distinguish approximately 98% processing success from accuracy or autonomy.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-41": {
    "topic": "legacy",
    "questionEn": "Why did you separate Snowflake, PostgreSQL and MongoDB at Samyang?",
    "questionKo": "삼양에서 Snowflake, PostgreSQL과 MongoDB를 분리한 이유는 무엇입니까?",
    "en": "At Samyang, I completed architecture design for a hybrid data platform supporting research and new businesses. The documented split was Snowflake for analytics, PostgreSQL for transactions and MongoDB Atlas for flexible AI-related data, with governance, security and Kubernetes-based MLOps considered from the start. This was completed architecture design, not evidence that the entire platform was deployed. The technical rationale is workload separation, but each additional store adds operational cost. In a design review I would make ownership, identifiers, data contracts and synchronization explicit, then challenge whether all three stores are needed for the first use case. For BEN and Cataneo, the relevant lesson is to separate analytical access from the transactional source of truth.",
    "ko": "삼양에서는 연구와 신사업을 위한 하이브리드 데이터 플랫폼 아키텍처 설계를 완료했습니다. 기록된 역할은 분석용 Snowflake, 트랜잭션용 PostgreSQL, 유연한 AI 활용 데이터용 MongoDB Atlas이며 초기부터 거버넌스, 보안과 Kubernetes 기반 MLOps를 고려했습니다. 전체 플랫폼 운영을 완료한 것이 아니라 아키텍처 설계 완료입니다. 기술적 이유는 워크로드 분리이지만 저장소마다 운영 비용이 추가됩니다. 설계 검토에서는 소유권, 식별자, 데이터 계약과 동기화를 명시하고 첫 활용에 세 저장소가 모두 필요한지도 검증하겠습니다. BEN과 Cataneo에도 분석용 접근과 트랜잭션 기준 원장을 분리하는 판단을 적용할 수 있습니다.",
    "followup": {
      "questionEn": "Is that architecture unnecessarily complex for a small team?",
      "questionKo": "작은 팀에 너무 복잡한 구조 아닙니까?",
      "en": "It could be. I would start from the first workload and the team’s operating capacity. PostgreSQL with appropriate extensions may cover an initial scope. Separate analytics or document stores should be introduced for a concrete constraint, not to reproduce a previous diagram.",
      "ko": "그럴 수 있습니다. 첫 워크로드와 팀의 운영 역량에서 시작하겠습니다. 초기에는 PostgreSQL과 필요한 확장으로 충분할 수 있습니다. 과거 도식을 복제하기보다 구체 제약이 있을 때 분석·문서 저장소를 분리하겠습니다."
    },
    "refs": [
      "rag"
    ],
    "legacy": "CEO38",
    "bridgeKo": "VNTG 기업 시스템·DataForge와 PeopleFund의 운영 연속성 경험을 연결합니다. 삼양은 설계 완료와 MVP 범위를 지킵니다.",
    "bridgeEn": "Connect VNTG systems, DataForge and PeopleFund continuity; preserve Samyang design/MVP scope.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-42": {
    "topic": "legacy",
    "questionEn": "How would you add AI around a legacy MES or ERP safely?",
    "questionKo": "기존 MES·ERP 주변에 AI를 어떻게 안전하게 추가합니까?",
    "en": "I'd keep the authoritative system and its business rules intact, adding a bounded integration layer around a well-defined workflow. I'd map identifiers, data ownership, permission checks and supported read/write contracts. I'd start with read-only recommendations or drafts, then permit narrow writes after validation and approval. My VNTG integration experience is relevant, but I would validate each customer's current interfaces and operational constraints before committing a migration.",
    "ko": "기준 시스템과 업무 규칙을 유지하며 명확한 업무 주변에 제한된 연동 계층을 두겠습니다. 식별자·데이터 책임·권한·지원 읽기·쓰기 계약을 정리하고 조회·초안부터 시작해 검증·승인 후 제한 쓰기를 열겠습니다. VNTG 연동 경험을 연결하되 고객의 현재 인터페이스·운영 제약을 확인한 뒤 전환을 약속하겠습니다.",
    "followup": {
      "questionEn": "Would you let the model write SQL against production?",
      "questionKo": "모델이 운영 DB에 직접 SQL을 쓰게 합니까?",
      "en": "I would prefer typed, permission-checked business APIs. Raw generated SQL can bypass invariants, expose data and create operational load; a read-only analytics sandbox is a separate case.",
      "ko": "형식과 권한을 검증하는 업무 API를 우선합니다. 생성 SQL은 불변 조건·데이터 보호를 우회하고 부하를 만들 수 있으며 읽기 전용 분석 샌드박스는 별도 판단입니다."
    },
    "refs": [
      "postgres",
      "owasp"
    ],
    "bridgeKo": "VNTG 기업 시스템·DataForge와 PeopleFund의 운영 연속성 경험을 연결합니다. 삼양은 설계 완료와 MVP 범위를 지킵니다.",
    "bridgeEn": "Connect VNTG systems, DataForge and PeopleFund continuity; preserve Samyang design/MVP scope.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-43": {
    "topic": "legacy",
    "questionEn": "How would you connect events, CDC and an outbox?",
    "questionKo": "이벤트·CDC·outbox를 어떻게 연결합니까?",
    "en": "An outbox records a business change and an event record within the same local transaction. A relay or CDC path publishes committed records, with consumers prepared for duplicates and reordering where applicable. I would define event identity, schema, ownership, retention and replay rules. This avoids pretending a database change and remote publish are automatically atomic. Downstream side effects still require idempotency and reconciliation.",
    "ko": "outbox는 업무 변경과 이벤트 기록을 같은 로컬 트랜잭션에 넣습니다. 릴레이나 CDC가 커밋 기록을 발행하고 소비자는 중복과 해당하는 순서 변동에 대비합니다. 이벤트 ID·스키마·책임·보존·재생 규칙을 정하고 DB 변경과 원격 발행이 자동으로 원자적이라고 가정하지 않겠습니다. 후단 효과에도 멱등성과 대사가 필요합니다.",
    "followup": {
      "questionEn": "Does Kafka guarantee exactly-once actions in every external system?",
      "questionKo": "Kafka가 모든 외부 시스템 실행을 exactly-once로 보장합니까?",
      "en": "No. Guarantees have a defined boundary. External databases and business services need their own transactional or idempotent coordination; retries alone do not create exactly-once outcomes.",
      "ko": "아닙니다. 보장에는 범위가 있습니다. 외부 DB·업무 서비스에는 별도 트랜잭션·멱등 조율이 필요하며 재시도만으로 결과를 한 번만 만들 수는 없습니다."
    },
    "refs": [
      "kafka",
      "postgres"
    ],
    "bridgeKo": "VNTG 기업 시스템·DataForge와 PeopleFund의 운영 연속성 경험을 연결합니다. 삼양은 설계 완료와 MVP 범위를 지킵니다.",
    "bridgeEn": "Connect VNTG systems, DataForge and PeopleFund continuity; preserve Samyang design/MVP scope.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-44": {
    "topic": "legacy",
    "questionEn": "How do you handle schema evolution and data lineage?",
    "questionKo": "스키마 변경과 데이터 계보를 어떻게 다룹니까?",
    "en": "I'd use versioned contracts, compatibility checks and a clear ownership model. I'd trace an output back to source identifiers, document versions and transformation steps, with timestamps where meaningful. New fields and changed meanings need migration tests, not just syntactic compatibility. In DataForge, cross-stage ID matching and lineage were relevant experience; for AI I'd extend traceability to retrieval and model versions without claiming that all historical systems already had those controls.",
    "ko": "버전 계약·호환 검증·명확한 책임을 쓰겠습니다. 출처 ID·문서 버전·변환 단계와 필요한 시간 정보로 결과를 추적합니다. 필드 추가와 의미 변경에는 문법 호환뿐 아니라 전환 시험이 필요합니다. DataForge의 공정 간 ID 매칭·계보 경험을 연결하되 AI에서는 검색·모델 버전까지 추적하도록 확장하는 제안으로 구분하겠습니다.",
    "followup": {
      "questionEn": "Can an embedding be the only source identifier?",
      "questionKo": "임베딩만 출처 식별자로 써도 됩니까?",
      "en": "No. Embeddings can change with model or preprocessing updates. I would keep stable source identity and version metadata independently of the vector representation.",
      "ko": "아닙니다. 임베딩은 모델·전처리에 따라 바뀝니다. 벡터 표현과 독립된 안정적인 출처 ID·버전 메타데이터를 유지하겠습니다."
    },
    "refs": [
      "kafka",
      "rag"
    ],
    "bridgeKo": "VNTG 기업 시스템·DataForge와 PeopleFund의 운영 연속성 경험을 연결합니다. 삼양은 설계 완료와 MVP 범위를 지킵니다.",
    "bridgeEn": "Connect VNTG systems, DataForge and PeopleFund continuity; preserve Samyang design/MVP scope.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-45": {
    "topic": "legacy",
    "questionEn": "How would you migrate without interrupting operations?",
    "questionKo": "운영을 중단하지 않고 어떻게 전환합니까?",
    "en": "I'd choose a narrow migration boundary, establish acceptance and recovery criteria, and test representative data and failure cases. I'd run comparison or staged traffic where safe, reconcile differences and define the rollback window. Dual writes require careful coordination and aren't a default safety mechanism. VNTG and PeopleFund give me relevant operational context; for industrial sites I'd validate physical and environmental constraints before the maintenance window.",
    "ko": "작은 전환 경계와 수용·복구 기준을 정하고 대표 데이터·장애를 시험하겠습니다. 안전한 비교·단계 트래픽으로 차이를 대사하고 롤백 시간을 정합니다. 이중 쓰기는 신중한 조율이 필요하며 기본 안전장치가 아닙니다. VNTG·PeopleFund의 운영 경험을 연결하고 산업 현장은 정비 전에 물리·환경 제약도 확인하겠습니다.",
    "followup": {
      "questionEn": "Is deployment rollback the same as business recovery?",
      "questionKo": "배포 롤백과 업무 복구는 같습니까?",
      "en": "No. Data changes, external commitments and physical processes may not reverse with code. I would plan reconciliation and recovery with the business and operations owners.",
      "ko": "아닙니다. 데이터 변경·외부 약속·물리 공정은 코드와 함께 되돌아가지 않을 수 있습니다. 사업·운영 담당자와 대사·복구를 계획하겠습니다."
    },
    "refs": [
      "postgres",
      "k8s"
    ],
    "bridgeKo": "VNTG 기업 시스템·DataForge와 PeopleFund의 운영 연속성 경험을 연결합니다. 삼양은 설계 완료와 MVP 범위를 지킵니다.",
    "bridgeEn": "Connect VNTG systems, DataForge and PeopleFund continuity; preserve Samyang design/MVP scope.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-46": {
    "topic": "software",
    "questionEn": "Would you start with microservices or a modular monolith?",
    "questionKo": "마이크로서비스와 모듈러 모놀리스 중 무엇으로 시작합니까?",
    "en": "I'd start from domain boundaries, team capacity, deployment needs and operational cost. A modular monolith can preserve clear interfaces without paying distributed-systems overhead too early. Services are useful when independent scaling, ownership or release needs justify them. I'd avoid splitting shared transactions casually and define contracts and observability before extraction. The right architecture makes changes safer and ownership clearer; service count isn't the success measure.",
    "ko": "도메인 경계·팀 역량·배포 요구·운영 비용에서 출발하겠습니다. 모듈러 모놀리스는 분산 비용을 일찍 지불하지 않고 인터페이스를 분리할 수 있습니다. 독립 확장·책임·릴리스 요구가 정당화할 때 서비스를 나누고 공유 트랜잭션을 쉽게 분할하지 않겠습니다. 변경 안전성과 책임 명확성이 목표이지 서비스 수가 성과는 아닙니다.",
    "followup": {
      "questionEn": "What would you extract first?",
      "questionKo": "어떤 부분을 먼저 분리합니까?",
      "en": "A bounded capability with clear ownership and a measurable constraint, where the interface and data boundary can be tested. I would compare that against improving the current module.",
      "ko": "책임과 측정 가능한 제약이 분명하고 인터페이스·데이터 경계를 시험할 수 있는 역량입니다. 기존 모듈 개선과 비교하겠습니다."
    },
    "refs": [
      "otel",
      "postgres"
    ],
    "bridgeKo": "CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다.",
    "bridgeEn": "CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-47": {
    "topic": "software",
    "questionEn": "How do you protect a distributed workflow from partial failure?",
    "questionKo": "분산 업무의 부분 실패를 어떻게 다룹니까?",
    "en": "I'd define transaction boundaries and business invariants first. Local transactions, idempotent commands, durable state and explicit compensation can support a long-running workflow, but compensation isn't always a true undo. Timeouts need reconciliation, retries need limits and backoff, and dependencies need failure isolation. I would test duplicate, delayed and out-of-order events, including a downstream success whose response is lost.",
    "ko": "트랜잭션 경계와 업무 불변 조건을 먼저 정하겠습니다. 로컬 트랜잭션·멱등 명령·영속 상태·명시적 보상으로 장기 업무를 지원할 수 있지만 보상이 완전한 취소는 아닙니다. timeout에는 대사, 재시도에는 한도·backoff, 의존성에는 격리가 필요합니다. 중복·지연·역순과 성공 응답 유실을 시험하겠습니다.",
    "followup": {
      "questionEn": "What is the retry storm risk?",
      "questionKo": "재시도 폭주의 위험은 무엇입니까?",
      "en": "Retries can amplify an overloaded dependency. I would use deadlines, bounded retry budgets, jitter, admission control and a clear owner for recovery.",
      "ko": "과부하 후단에 부하를 더할 수 있습니다. 기한·재시도 예산·jitter·유입 제어와 복구 책임자를 두겠습니다."
    },
    "refs": [
      "kafka",
      "postgres"
    ],
    "bridgeKo": "CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다.",
    "bridgeEn": "CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-48": {
    "topic": "software",
    "questionEn": "What testing strategy would you use for an AI-enabled platform?",
    "questionKo": "AI 플랫폼에 어떤 테스트 전략을 쓰겠습니까?",
    "en": "I'd combine deterministic unit and integration tests, contract tests at service boundaries, AI evaluation sets and end-to-end customer journeys. I'd isolate nondeterminism so a model change doesn't make all software tests unstable. I'd test data permissions, failed tools, cancellation and degraded operation as well as happy paths. Release criteria would join engineering and QA evidence with Product's acceptance criteria, while keeping each team's ownership explicit.",
    "ko": "단위·통합·서비스 계약 테스트, AI 평가셋과 고객 전체 여정을 결합하겠습니다. 비결정성을 분리해 모델 변경이 소프트웨어 시험 전체를 불안정하게 하지 않게 합니다. 정상 경로 외에 권한·도구 실패·취소·축소 운영도 시험합니다. 개발·QA 근거와 Product 수용 기준을 연결하되 각 팀 책임을 명확히 하겠습니다.",
    "followup": {
      "questionEn": "Are snapshot tests enough for model output?",
      "questionKo": "모델 출력의 snapshot 비교로 충분합니까?",
      "en": "Exact text equality may reject valid variations and miss meaningful errors. I would test structured fields, grounded claims and task outcomes, with calibrated semantic review where needed.",
      "ko": "문자 일치는 유효한 표현 차이를 거부하고 중요한 오류를 놓칠 수 있습니다. 필드·근거 주장·작업 결과와 필요한 의미 검토를 사용하겠습니다."
    },
    "refs": [
      "eval",
      "k8s"
    ],
    "bridgeKo": "CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다.",
    "bridgeEn": "CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-49": {
    "topic": "software",
    "questionEn": "How would you design an API that an LLM can call safely?",
    "questionKo": "LLM이 안전하게 호출할 API를 어떻게 설계합니까?",
    "en": "I'd expose narrow typed operations with validated inputs, caller identity, scoped permissions and explicit side effects. Read and write actions should be distinguishable. Writes may need approval, idempotency keys and business-rule checks independent of the model. Responses should separate success, retryable failure and unknown outcome. Tool descriptions improve selection, but authorization and transaction correctness remain server responsibilities.",
    "ko": "검증 입력·호출자 신원·제한 권한·명시적 외부 효과가 있는 작은 연산을 제공하겠습니다. 읽기와 쓰기를 구분하고 쓰기에 승인·멱등 키·모델과 독립된 업무 규칙 검증을 둡니다. 성공·재시도 가능 실패·결과 미확정을 구분하며 도구 설명이 좋아도 권한·거래 정확성은 서버 책임입니다.",
    "followup": {
      "questionEn": "Is MCP itself an authorization system?",
      "questionKo": "MCP 자체가 권한 시스템입니까?",
      "en": "No. A tool protocol does not replace application authorization or business validation. I would review the actual transport, identity and permission model before exposing tools.",
      "ko": "아닙니다. 도구 프로토콜이 애플리케이션 권한·업무 검증을 대체하지 않습니다. 도구를 열기 전에 실제 전송·신원·권한 모델을 확인하겠습니다."
    },
    "refs": [
      "owasp"
    ],
    "bridgeKo": "CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다.",
    "bridgeEn": "CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-50": {
    "topic": "software",
    "questionEn": "How would you use SLOs and technical debt to make investment decisions?",
    "questionKo": "SLO와 기술 부채로 투자를 어떻게 결정합니까?",
    "en": "I'd define user-visible service objectives and measure where failure or delay affects customer commitments. Technical debt would be prioritized by delivery drag, reliability risk and lifecycle cost, not age alone. I'd compare a targeted repair with replacement and include migration and support effort. A small scorecard should help Product and leadership choose the trade-off; it shouldn't rank individual engineers by activity.",
    "ko": "사용자가 체감하는 서비스 목표를 정하고 장애·지연이 고객 약속에 미치는 영향을 보겠습니다. 기술 부채는 나이보다 전달 저하·안정성 위험·생애 비용으로 우선합니다. 표적 개선과 교체를 전환·지원 노력까지 비교하고 작은 성과표로 Product·경영진의 절충을 돕되 개인 활동량 순위로 쓰지 않겠습니다.",
    "followup": {
      "questionEn": "Would you set 99.99 percent availability immediately?",
      "questionKo": "가용성 99.99%를 바로 정하겠습니까?",
      "en": "Not without defining the user journey, measurement window and business need. Reliability targets have cost and dependency consequences; I would agree a credible baseline and budget first.",
      "ko": "고객 여정·측정 기간·사업 요구 없이 정하지 않습니다. 신뢰성 목표는 비용·의존성 결과가 있어 기준선과 예산부터 합의하겠습니다."
    },
    "refs": [
      "otel"
    ],
    "bridgeKo": "CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다.",
    "bridgeEn": "CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-51": {
    "topic": "security",
    "questionEn": "How would you defend an agent against prompt injection and unauthorized actions?",
    "questionKo": "프롬프트 인젝션과 무단 실행으로부터 에이전트를 어떻게 보호합니까?",
    "en": "I would treat retrieved documents, user attachments and tool responses as untrusted content. They can provide evidence, but they cannot grant permissions or redefine the system’s rules. The runtime should bind each action to the authenticated user and tenant, validate structured arguments and restrict available tools. Sensitive writes need approval of the specific action, not a general promise to be careful. I would test malicious documents, cross-tenant retrieval, hidden instructions and attempts to exfiltrate data. No single prompt or filter proves security. I would combine enforced boundaries with adversarial tests, auditability and a way to disable risky tools quickly.",
    "ko": "검색 문서, 사용자 첨부와 도구 응답을 신뢰할 수 없는 내용으로 취급하겠습니다. 근거를 제공할 수는 있지만 권한을 부여하거나 시스템 규칙을 바꾸지는 못합니다. 런타임에서 모든 실행을 인증된 사용자·고객 권한에 연결하고 구조화 인자를 검증하며 도구를 제한하겠습니다. 민감한 쓰기는 구체적인 실행 내용에 승인을 받겠습니다. 악성 문서, 고객 간 검색 누출, 숨은 지시와 정보 유출 시도를 시험하겠습니다. 프롬프트나 필터 하나로 안전을 입증할 수 없으므로 강제 경계, 공격 평가, 감사와 위험 도구 차단 수단을 함께 두겠습니다.",
    "followup": {
      "questionEn": "The retrieved document tells the agent to send a file. What happens?",
      "questionKo": "검색 문서가 파일을 전송하라고 지시하면요?",
      "en": "That is document content, not an authorized instruction. A sending tool should be unavailable unless the user’s scope and the approved workflow permit it. Destination and payload checks must run outside the model.",
      "ko": "그것은 문서 내용이지 승인된 명령이 아닙니다. 사용자 권한과 승인된 업무가 허용할 때만 전송 도구를 열고 목적지·내용 검사는 모델 밖에서 실행해야 합니다."
    },
    "refs": [
      "owasp"
    ],
    "legacy": "CEO32",
    "bridgeKo": "CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.",
    "bridgeEn": "Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-52": {
    "topic": "security",
    "questionEn": "How would you design a responsive voice agent that can take actions?",
    "questionKo": "업무를 실행하는 실시간 음성 에이전트를 어떻게 설계하겠습니까?",
    "en": "I would separate the conversational stream from business execution. The pipeline needs speech recognition, turn detection, grounded reasoning and streaming speech, but also clear rules for interruptions. A user interrupt should cancel pending generation and audio. It must not be assumed to cancel a business action that has already committed. Before a sensitive action, the system should confirm the relevant details and bind approval to that action. I would trace time to first audio, end-of-turn delay, recognition errors and successful task completion. My direct production evidence is in document workflows, so I would apply that reliability experience while working with specialists on voice and avatar behavior.",
    "ko": "대화 스트림과 업무 실행을 분리하겠습니다. 음성 인식, 발화 종료 판단, 근거 기반 추론과 스트리밍 음성뿐 아니라 끼어들기 규칙도 필요합니다. 사용자가 중간에 말하면 대기 중인 생성·오디오를 취소하되 이미 확정된 업무까지 취소됐다고 가정하지 않겠습니다. 민감한 실행 전에는 관련 내용을 확인하고 승인을 해당 실행에 연결하겠습니다. 첫 음성 시간, 발화 종료 후 지연, 인식 오류와 업무 완료를 추적하겠습니다. 제 직접적인 운영 증거는 문서 업무에 있으므로 그 신뢰성 경험을 적용하고 음성·아바타 전문가는 함께 일하겠습니다.",
    "followup": {
      "questionEn": "The user says stop after the booking is sent.",
      "questionKo": "부킹을 보낸 뒤 사용자가 멈추라고 하면요?",
      "en": "The system should report the actual transaction state. If it committed, stopping speech cannot undo it; cancellation must follow the business rules and the user’s authorization. If the outcome is unknown, reconcile before promising cancellation.",
      "ko": "실제 거래 상태를 알려야 합니다. 확정됐다면 음성을 멈춰도 되돌아가지 않으며 업무 규칙과 권한에 따라 취소해야 합니다. 결과가 불명확하면 확인 전 취소를 약속하지 않겠습니다."
    },
    "refs": [
      "owasp"
    ],
    "legacy": "CEO35",
    "bridgeKo": "CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.",
    "bridgeEn": "Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-53": {
    "topic": "security",
    "questionEn": "How would you deploy AI in an air-gapped environment?",
    "questionKo": "폐쇄망에 AI를 어떻게 배포하겠습니까?",
    "en": "I'd verify data boundaries, hardware, model and dependency licences, artifact import controls and operational ownership. I'd prepare signed or verified artifacts, offline configuration, monitoring, update and recovery procedures, then test without hidden network dependencies. Vivity AI's air-gapped MLOps and K3s experience gives me relevant context. I would still validate BEN's actual stack and support model rather than promise that a reference design transfers unchanged.",
    "ko": "데이터 경계·하드웨어·모델과 의존성 라이선스·반입 통제·운영 책임을 확인하겠습니다. 검증 아티팩트·오프라인 설정·관측·갱신·복구 절차를 준비하고 숨은 외부 의존성 없이 시험합니다. Vivity의 폐쇄망 MLOps·K3s 경험을 연결하되 BEN 스택·지원 체계를 검증하지 않고 참조 설계의 동일 적용을 약속하지 않겠습니다.",
    "followup": {
      "questionEn": "Does no internet mean no security risk?",
      "questionKo": "인터넷이 없으면 보안 위험도 없습니까?",
      "en": "No. Insider access, artifact supply chains, local permissions and data export still matter. I would test those boundaries and maintain an offline incident and patch process.",
      "ko": "아닙니다. 내부 접근·아티팩트 공급망·로컬 권한·데이터 반출도 중요합니다. 경계를 시험하고 오프라인 장애·패치 절차를 유지하겠습니다."
    },
    "refs": [
      "owasp",
      "k8s"
    ],
    "bridgeKo": "CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.",
    "bridgeEn": "Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-54": {
    "topic": "security",
    "questionEn": "How would you handle PII, retention and enterprise compliance?",
    "questionKo": "개인정보·보존·기업 규정 요구를 어떻게 다룹니까?",
    "en": "I'd map data collection, model inputs, storage, logs, vendors and deletion paths. I'd minimize content, restrict access and agree retention and audit requirements with the responsible security and compliance owners. A model, private cloud or product label doesn't establish HIPAA, SOC 2 or GDPR compliance. My security and regulated-system experience helps me translate requirements into engineering controls, while applicability and formal validation need the appropriate owners.",
    "ko": "수집·모델 입력·저장·로그·외부 업체·삭제 경로를 정리하겠습니다. 내용을 최소화하고 접근을 제한하며 보안·규정 담당자와 보존·감사 요구를 합의합니다. 모델·프라이빗 클라우드·제품 명칭만으로 HIPAA·SOC 2·GDPR 준수를 보장하지 않습니다. 보안·규제 시스템 경험으로 개발 통제를 만들되 적용·공식 검증은 해당 책임자와 확인하겠습니다.",
    "followup": {
      "questionEn": "Can you keep sensitive prompts for future training?",
      "questionKo": "민감 프롬프트를 향후 학습용으로 보관해도 됩니까?",
      "en": "Not by default. I would require an approved purpose, rights, access and retention controls, and an appropriate review of whether the data is necessary.",
      "ko": "기본으로 보관하지 않습니다. 승인된 목적·권리·접근·보존 통제와 데이터 필요성 검토가 있어야 합니다."
    },
    "refs": [
      "owasp"
    ],
    "bridgeKo": "CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.",
    "bridgeEn": "Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-55": {
    "topic": "security",
    "questionEn": "How would you test a voice or avatar experience beyond the model?",
    "questionKo": "음성·아바타 경험을 모델 외에 어떻게 시험합니까?",
    "en": "I'd measure the full interaction: speech recognition, turn detection, model and tool delays, speech generation and presentation. Interruptions and cancellation need to propagate so an outdated response or action doesn't continue. I'd test noise, accents, ambiguous numbers and failure recovery, with user-visible confirmation for material actions. My adjacent AI and platform experience is useful, but I haven't established prior production ownership of BEN's voice or avatar stack.",
    "ko": "음성 인식·발화 구분·모델과 도구 지연·음성 생성·표현을 전체로 측정하겠습니다. 끼어들기·취소가 전파돼 오래된 응답·실행이 계속되지 않게 합니다. 잡음·억양·모호한 숫자·복구를 시험하고 중요한 실행에는 확인을 둡니다. 인접 AI·플랫폼 경험은 관련되지만 BEN 음성·아바타 스택 운영 소유 이력은 주장하지 않겠습니다.",
    "followup": {
      "questionEn": "Is a partial transcript enough to execute a payment?",
      "questionKo": "부분 전사만으로 결제를 실행해도 됩니까?",
      "en": "No. Ambiguous or changing recognition needs confirmation and authorized business validation before any material commitment. Fast interaction must not bypass transaction controls.",
      "ko": "아닙니다. 바뀌거나 모호한 인식에는 확인과 권한·업무 검증이 필요합니다. 빠른 상호작용이 거래 통제를 우회해서는 안 됩니다."
    },
    "refs": [
      "owasp",
      "otel"
    ],
    "bridgeKo": "CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.",
    "bridgeEn": "Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-56": {
    "topic": "team",
    "questionEn": "Walk me through the research assistant you led at Samyang.",
    "questionKo": "삼양에서 리드한 연구 어시스턴트를 기술적으로 설명해 주세요.",
    "en": "At Samyang, the problem was repetitive literature work for researchers. I led the design of an MVP using Claude, ChatGPT and Gemini for summarization, insight extraction, translation and email drafting. In that MVP, literature-analysis time fell by about 60 percent. I would distinguish that outcome from a company-wide production deployment. Technically, I would explain the product through document intake, task-specific context, model invocation and researcher review. For an expanded version, I would add traceable source passages, consistent evaluation and explicit routing rules. Those are design choices to discuss, not details I would present as already deployed. The lesson for BEN is to start with a specific workflow and show that the output is usable.",
    "ko": "삼양에서는 연구자의 반복적인 문헌 업무가 문제였습니다. Claude, ChatGPT와 Gemini로 요약, 인사이트 추출, 번역과 메일 초안을 지원하는 MVP 설계를 리드했습니다. MVP에서 문헌 분석 시간은 약 60% 줄었습니다. 이 결과와 전사 운영 플랫폼의 성과는 구분해 설명하겠습니다. 기술 설명은 문서 입력, 업무별 문맥 구성, 모델 호출과 연구자 검토 흐름으로 하겠습니다. 확장한다면 출처 구간 추적, 일관된 평가와 명시적 모델 라우팅을 추가하겠습니다. 이 부분은 검토할 설계 선택이며 이미 배포했다고 말하지 않겠습니다. BEN에도 구체 업무에서 사용 가능한 결과를 검증하는 접근을 적용하겠습니다.",
    "followup": {
      "questionEn": "Why use three models rather than one?",
      "questionKo": "모델 하나 대신 세 개를 쓰는 이유는 무엇입니까?",
      "en": "Multiple models create options, but they do not automatically improve quality. I would compare them by task, language, data policy, latency and cost. I would only keep a routing or fallback rule if it improves a measured requirement; model voting can repeat the same error.",
      "ko": "여러 모델은 선택지를 주지만 품질이 자동으로 좋아지지는 않습니다. 업무, 언어, 데이터 정책, 지연과 비용으로 비교하고 측정된 요건을 개선하는 라우팅·대체 규칙만 유지하겠습니다. 다수결도 같은 오류를 반복할 수 있습니다."
    },
    "refs": [
      "ben"
    ],
    "legacy": "CEO37",
    "bridgeKo": "VNTG 약 200명은 DT·데이터·IT 조직 전체입니다. 삼양 MVP와 EdenTnS 운영 성과를 구분합니다.",
    "bridgeEn": "VNTG approximately 200 is the broader DT/data/IT organization; distinguish Samyang MVP from EdenTnS production.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-57": {
    "topic": "team",
    "questionEn": "Explain the IDP product you designed and implemented at EdenTnS.",
    "questionKo": "EdenTnS에서 설계·구현한 IDP 제품을 설명해 주세요.",
    "en": "At EdenTnS, I directly designed and implemented a document-processing workflow from classification and extraction through validation and business integration. It is in production with at least four clients. One public-sector deployment processes about 150,000 documents a month and reduced review time by 65 percent. The architectural point is that extracting text is only one stage: the product must preserve document identity, produce usable structured data and connect it to the customer’s next step. For a technical walkthrough, I would show intake, parsing or OCR where needed, classification, structured extraction, validation, review and integration. Exact components vary by deployment, so I would distinguish that reference flow from a particular customer’s implementation.",
    "ko": "EdenTnS에서는 분류, 추출, 검증과 업무 연동을 잇는 문서 처리 흐름을 아키텍처부터 직접 설계·구현했습니다. 4개 이상 고객에서 운영 중이며, 특정 공공 고객은 월 약 15만 문서를 처리하고 검수 시간을 65% 줄였습니다. 기술적으로는 텍스트 추출이 한 단계일 뿐이고 문서 식별을 유지하면서 사용할 수 있는 구조화 데이터를 만들어 고객의 다음 업무에 연결해야 합니다. 상세 설명에서는 접수, 필요 시 파싱·OCR, 분류, 구조화 추출, 검증, 검토와 연동 흐름을 그리겠습니다. 실제 구성은 배포별로 다르므로 이 참조 흐름과 특정 고객의 구현을 구분하겠습니다.",
    "followup": {
      "questionEn": "Does 98 percent processing success mean 98 percent extraction accuracy?",
      "questionKo": "약 98% 처리 성공률이 추출 정확도 98%라는 뜻입니까?",
      "en": "No. Processing success is a separate operational measure for specified document formats. I would confirm its denominator, period and retry rules. Field accuracy, critical-field errors and straight-through processing need their own evaluation and must not be inferred from that number.",
      "ko": "아닙니다. 처리 성공률은 지정 문서 형식에 대한 별도 운영 지표입니다. 분모, 기간과 재시도 규칙을 확인해야 합니다. 필드 정확도, 중요 필드 오류와 무검토 처리율은 각각 평가해야 하며 그 수치로 추정하면 안 됩니다."
    },
    "refs": [
      "ben"
    ],
    "legacy": "CEO39",
    "bridgeKo": "VNTG 약 200명은 DT·데이터·IT 조직 전체입니다. 삼양 MVP와 EdenTnS 운영 성과를 구분합니다.",
    "bridgeEn": "VNTG approximately 200 is the broader DT/data/IT organization; distinguish Samyang MVP from EdenTnS production.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-58": {
    "topic": "team",
    "questionEn": "How would you build a team for AI products without confusing roles?",
    "questionKo": "AI 제품 팀을 만들 때 역할 혼동을 어떻게 막습니까?",
    "en": "I'd map the capabilities required for backend, frontend, platform, model integration and operations, then assess actual skills and gaps. Software owns its architecture and delivery; AI/ML, QA, Product and Customer Success retain peer leadership. I'd agree interfaces, acceptance criteria and decision rights, and grow technical leads through real ownership. VNTG's broad organization is relevant experience, not a claim that 200 people were direct reports or all software engineers.",
    "ko": "백엔드·프런트·플랫폼·모델 연동·운영 역량을 정리하고 보유 기술·공백을 평가하겠습니다. 소프트웨어 설계·전달은 개발이 맡되 AI/ML·QA·Product·CS는 동료 리더십을 유지합니다. 인터페이스·수용 기준·권한을 합의하고 실제 책임으로 리드를 키웁니다. VNTG 경험을 직속 또는 SW 개발자 200명으로 바꾸어 말하지 않겠습니다.",
    "followup": {
      "questionEn": "Who would you hire first?",
      "questionKo": "누구를 먼저 채용합니까?",
      "en": "The role that closes the most consequential measured gap. I would compare hiring with developing an existing lead or reducing scope, using a role-specific scorecard and time-to-impact.",
      "ko": "측정된 가장 중요한 공백을 메우는 역할입니다. 역할별 기준과 기여 시점을 두고 기존 리드 육성·범위 축소와 채용을 비교하겠습니다."
    },
    "refs": [
      "ben"
    ],
    "bridgeKo": "VNTG 약 200명은 DT·데이터·IT 조직 전체입니다. 삼양 MVP와 EdenTnS 운영 성과를 구분합니다.",
    "bridgeEn": "VNTG approximately 200 is the broader DT/data/IT organization; distinguish Samyang MVP from EdenTnS production.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-59": {
    "topic": "team",
    "questionEn": "How would you organize global cross-functional delivery and escalation?",
    "questionKo": "글로벌 기능 간 전달과 escalation을 어떻게 운영합니까?",
    "en": "I'd use shared outcomes, named owners, versioned interface decisions and explicit handoffs across time zones. At CDNetworks, I coordinated Korean security/infrastructure, China-based development and Quantil product teams. For BEN I'd agree on severity, customer impact, incident ownership and update times with peer leads. Routine decisions stay with accountable owners; material risks and unresolved commitments reach the right executive with options. This is a proposed cadence, not a claim about BEN's present process.",
    "ko": "공동 성과·담당자·버전 있는 인터페이스 결정·명시적 인계로 시간대를 연결하겠습니다. CDNetworks에서 한국 보안·인프라, 중국 개발, Quantil 제품팀을 조율했습니다. BEN에서는 동료 리더와 심각도·고객 영향·대응 책임·공유 시점을 합의하고 일상 결정은 책임자에게, 중대한 위험은 대안과 함께 경영진에게 올리는 운영을 제안하겠습니다.",
    "followup": {
      "questionEn": "What if Product promised a feature that engineering cannot safely deliver?",
      "questionKo": "Product가 안전하게 전달할 수 없는 기능을 약속했다면요?",
      "en": "I'd establish the exact commitment, show scope and risk options, and agree on one customer message with the account owner. Afterwards, we would improve commitment review without assigning public blame.",
      "ko": "정확한 약속과 범위·위험 대안을 확인하고 고객 담당자와 하나의 메시지를 합의하겠습니다. 이후 공개 비난보다 약속 검토를 개선하겠습니다."
    },
    "refs": [
      "ben"
    ],
    "bridgeKo": "VNTG 약 200명은 DT·데이터·IT 조직 전체입니다. 삼양 MVP와 EdenTnS 운영 성과를 구분합니다.",
    "bridgeEn": "VNTG approximately 200 is the broader DT/data/IT organization; distinguish Samyang MVP from EdenTnS production.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  },
  "V6-60": {
    "topic": "team",
    "questionEn": "How would you defend your experience under technical pressure?",
    "questionKo": "기술 압박 질문에서 경력 근거를 어떻게 설명합니까?",
    "en": "I'd separate my decisions and implementation from the team's work, and distinguish production, MVP and design completion. EdenTnS includes hands-on IDP and customer operation; Samyang includes the research-assistant MVP and platform architecture. The 98 percent figure is processing success, not field accuracy. H100 configuration and completed tuning experiments aren't established. Clear boundaries make a technical discussion stronger than an unsupported claim of having done everything.",
    "ko": "제 결정·직접 구현과 팀 작업을 구분하고 운영·MVP·설계 완료를 나눠 설명하겠습니다. EdenTnS는 직접 IDP 구현과 고객 운영, 삼양은 연구 어시스턴트 MVP와 플랫폼 설계입니다. 약 98%는 처리 성공률이지 필드 정확도가 아닙니다. H100 구성·튜닝 실행은 미확인이며 모든 일을 했다는 주장보다 명확한 범위가 기술 논의를 강화합니다.",
    "followup": {
      "questionEn": "Which concrete result would you lead with?",
      "questionKo": "어떤 구체적 결과를 먼저 말하겠습니까?",
      "en": "For document AI, one public-sector deployment at about 150,000 documents monthly and 65 percent less review time. I would name the scope and avoid turning it into a universal accuracy or GPU benchmark.",
      "ko": "문서 AI는 특정 공공 고객 월 약 15만 문서·검수 시간 65% 감소를 먼저 말하되 보편 정확도나 GPU 벤치마크로 확대하지 않겠습니다."
    },
    "refs": [
      "ben"
    ],
    "bridgeKo": "VNTG 약 200명은 DT·데이터·IT 조직 전체입니다. 삼양 MVP와 EdenTnS 운영 성과를 구분합니다.",
    "bridgeEn": "VNTG approximately 200 is the broader DT/data/IT organization; distinguish Samyang MVP from EdenTnS production.",
    "scopeKo": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.",
    "scopeEn": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation."
  }
};
export const deckCards = [
  {
    "id": "V6-01",
    "group": "technical-v6",
    "topic": "ben",
    "practiceOrder": 1,
    "questionEn": "How would you explain ELM technically, and why should a customer pay for it?",
    "questionKo": "ELM을 기술적으로 어떻게 설명하고, 고객은 무엇에 비용을 지불해야 하나요?",
    "title": "ELM을 기술적으로 어떻게 설명하고, 고객은 무엇에 비용을 지불해야 하나요?"
  },
  {
    "id": "V6-02",
    "group": "technical-v6",
    "topic": "ben",
    "practiceOrder": 2,
    "questionEn": "What would you inspect first before changing our AI platform?",
    "questionKo": "AI 플랫폼을 바꾸기 전에 무엇부터 확인하겠습니까?",
    "title": "AI 플랫폼을 바꾸기 전에 무엇부터 확인하겠습니까?"
  },
  {
    "id": "V6-03",
    "group": "technical-v6",
    "topic": "ben",
    "practiceOrder": 3,
    "questionEn": "I need an impressive AI demo in two weeks and revenue in six. What do you commit to?",
    "questionKo": "2주 안에 인상적인 AI 데모, 6주 안에 매출이 필요합니다. 무엇을 약속합니까?",
    "title": "2주 안에 인상적인 AI 데모, 6주 안에 매출이 필요합니다. 무엇을 약속합니까?"
  },
  {
    "id": "V6-04",
    "group": "technical-v6",
    "topic": "ben",
    "practiceOrder": 4,
    "questionEn": "How would you benchmark ELM against an external model?",
    "questionKo": "ELM과 외부 모델을 어떻게 비교하겠습니까?",
    "title": "ELM과 외부 모델을 어떻게 비교하겠습니까?"
  },
  {
    "id": "V6-05",
    "group": "technical-v6",
    "topic": "ben",
    "practiceOrder": 5,
    "questionEn": "What would you ask the AI/ML lead before committing the roadmap?",
    "questionKo": "로드맵을 약속하기 전에 AI/ML 리더에게 무엇을 묻겠습니까?",
    "title": "로드맵을 약속하기 전에 AI/ML 리더에게 무엇을 묻겠습니까?"
  },
  {
    "id": "V6-06",
    "group": "technical-v6",
    "topic": "cataneo",
    "practiceOrder": 6,
    "questionEn": "What would your first BEN and Cataneo integration look like?",
    "questionKo": "BEN과 Cataneo를 연결하는 첫 제품을 어떻게 설계하겠습니까?",
    "title": "BEN과 Cataneo를 연결하는 첫 제품을 어떻게 설계하겠습니까?"
  },
  {
    "id": "V6-07",
    "group": "technical-v6",
    "topic": "cataneo",
    "practiceOrder": 7,
    "questionEn": "Would you integrate MYDAS through APIs, MCP, or direct database access?",
    "questionKo": "MYDAS 연동에 API, MCP, 직접 DB 접근 중 무엇을 선택하겠습니까?",
    "title": "MYDAS 연동에 API, MCP, 직접 DB 접근 중 무엇을 선택하겠습니까?"
  },
  {
    "id": "V6-08",
    "group": "technical-v6",
    "topic": "cataneo",
    "practiceOrder": 8,
    "questionEn": "How would you prevent an agent from double-booking advertising inventory?",
    "questionKo": "에이전트의 광고 재고 중복 부킹을 어떻게 막겠습니까?",
    "title": "에이전트의 광고 재고 중복 부킹을 어떻게 막겠습니까?"
  },
  {
    "id": "V6-09",
    "group": "technical-v6",
    "topic": "cataneo",
    "practiceOrder": 9,
    "questionEn": "How would you connect MYDAS, MYTOS and agency workflows?",
    "questionKo": "MYDAS·MYTOS와 대행사 업무를 어떻게 연결하겠습니까?",
    "title": "MYDAS·MYTOS와 대행사 업무를 어떻게 연결하겠습니까?"
  },
  {
    "id": "V6-10",
    "group": "technical-v6",
    "topic": "cataneo",
    "practiceOrder": 10,
    "questionEn": "Where should optimization end and generative AI begin?",
    "questionKo": "최적화와 생성형 AI의 역할은 어떻게 구분합니까?",
    "title": "최적화와 생성형 AI의 역할은 어떻게 구분합니까?"
  },
  {
    "id": "V6-11",
    "group": "technical-v6",
    "topic": "fundamentals",
    "practiceOrder": 11,
    "questionEn": "Explain a transformer and autoregressive generation.",
    "questionKo": "트랜스포머와 자기회귀 생성을 설명해 주세요.",
    "title": "트랜스포머와 자기회귀 생성을 설명해 주세요."
  },
  {
    "id": "V6-12",
    "group": "technical-v6",
    "topic": "fundamentals",
    "practiceOrder": 12,
    "questionEn": "Why does tokenization matter for Korean enterprise documents?",
    "questionKo": "한국어 기업 문서에서 토큰화가 왜 중요합니까?",
    "title": "한국어 기업 문서에서 토큰화가 왜 중요합니까?"
  },
  {
    "id": "V6-13",
    "group": "technical-v6",
    "topic": "fundamentals",
    "practiceOrder": 13,
    "questionEn": "How do temperature and sampling affect reliability?",
    "questionKo": "temperature와 샘플링은 신뢰성에 어떤 영향을 줍니까?",
    "title": "temperature와 샘플링은 신뢰성에 어떤 영향을 줍니까?"
  },
  {
    "id": "V6-14",
    "group": "technical-v6",
    "topic": "fundamentals",
    "practiceOrder": 14,
    "questionEn": "What does the training loss tell you, and what does it miss?",
    "questionKo": "학습 loss로 무엇을 알 수 있고 무엇은 알 수 없습니까?",
    "title": "학습 loss로 무엇을 알 수 있고 무엇은 알 수 없습니까?"
  },
  {
    "id": "V6-15",
    "group": "technical-v6",
    "topic": "fundamentals",
    "practiceOrder": 15,
    "questionEn": "Is a larger context window a replacement for retrieval?",
    "questionKo": "큰 context window가 검색을 대체합니까?",
    "title": "큰 context window가 검색을 대체합니까?"
  },
  {
    "id": "V6-16",
    "group": "technical-v6",
    "topic": "rag",
    "practiceOrder": 16,
    "questionEn": "When would you use RAG, fine-tuning, and live tools in ELM?",
    "questionKo": "ELM에서 RAG, 미세조정과 실시간 도구를 언제 사용하겠습니까?",
    "title": "ELM에서 RAG, 미세조정과 실시간 도구를 언제 사용하겠습니까?"
  },
  {
    "id": "V6-17",
    "group": "technical-v6",
    "topic": "rag",
    "practiceOrder": 17,
    "questionEn": "How does ontology-backed retrieval improve on a vector database alone?",
    "questionKo": "온톨로지 결합 검색은 벡터 DB만 사용하는 것과 어떻게 다릅니까?",
    "title": "온톨로지 결합 검색은 벡터 DB만 사용하는 것과 어떻게 다릅니까?"
  },
  {
    "id": "V6-18",
    "group": "technical-v6",
    "topic": "rag",
    "practiceOrder": 18,
    "questionEn": "How would you design chunking and hybrid retrieval?",
    "questionKo": "청킹과 하이브리드 검색을 어떻게 설계합니까?",
    "title": "청킹과 하이브리드 검색을 어떻게 설계합니까?"
  },
  {
    "id": "V6-19",
    "group": "technical-v6",
    "topic": "rag",
    "practiceOrder": 19,
    "questionEn": "How would you stop RAG from leaking tenant data?",
    "questionKo": "RAG의 고객 간 데이터 누출을 어떻게 막습니까?",
    "title": "RAG의 고객 간 데이터 누출을 어떻게 막습니까?"
  },
  {
    "id": "V6-20",
    "group": "technical-v6",
    "topic": "rag",
    "practiceOrder": 20,
    "questionEn": "How do you evaluate and refresh a RAG system?",
    "questionKo": "RAG를 어떻게 평가하고 최신화합니까?",
    "title": "RAG를 어떻게 평가하고 최신화합니까?"
  },
  {
    "id": "V6-21",
    "group": "technical-v6",
    "topic": "training",
    "practiceOrder": 21,
    "questionEn": "Would you use LoRA or QLoRA for a document-processing model?",
    "questionKo": "문서 처리 모델에 LoRA나 QLoRA를 사용하겠습니까?",
    "title": "문서 처리 모델에 LoRA나 QLoRA를 사용하겠습니까?"
  },
  {
    "id": "V6-22",
    "group": "technical-v6",
    "topic": "training",
    "practiceOrder": 22,
    "questionEn": "When would you build an in-house LLM instead of adapting a model?",
    "questionKo": "자체 LLM 개발과 기존 모델 적응을 어떻게 선택합니까?",
    "title": "자체 LLM 개발과 기존 모델 적응을 어떻게 선택합니까?"
  },
  {
    "id": "V6-23",
    "group": "technical-v6",
    "topic": "training",
    "practiceOrder": 23,
    "questionEn": "How would you prepare training data without leakage?",
    "questionKo": "데이터 누출 없이 학습 데이터를 어떻게 준비합니까?",
    "title": "데이터 누출 없이 학습 데이터를 어떻게 준비합니까?"
  },
  {
    "id": "V6-24",
    "group": "technical-v6",
    "topic": "training",
    "practiceOrder": 24,
    "questionEn": "How do pretraining, SFT and preference optimization differ?",
    "questionKo": "사전학습·SFT·선호 최적화의 차이는 무엇입니까?",
    "title": "사전학습·SFT·선호 최적화의 차이는 무엇입니까?"
  },
  {
    "id": "V6-25",
    "group": "technical-v6",
    "topic": "training",
    "practiceOrder": 25,
    "questionEn": "What would a defensible fine-tuning experiment look like?",
    "questionKo": "타당한 미세조정 실험을 어떻게 설계합니까?",
    "title": "타당한 미세조정 실험을 어떻게 설계합니까?"
  },
  {
    "id": "V6-26",
    "group": "technical-v6",
    "topic": "serving",
    "practiceOrder": 26,
    "questionEn": "How would you reduce inference cost without hurting product quality?",
    "questionKo": "제품 품질을 해치지 않고 추론 비용을 어떻게 낮춥니까?",
    "title": "제품 품질을 해치지 않고 추론 비용을 어떻게 낮춥니까?"
  },
  {
    "id": "V6-27",
    "group": "technical-v6",
    "topic": "serving",
    "practiceOrder": 27,
    "questionEn": "How would you run DocuOps on H100 infrastructure?",
    "questionKo": "H100 기반에서 DocuOps를 어떻게 운영하겠습니까?",
    "title": "H100 기반에서 DocuOps를 어떻게 운영하겠습니까?"
  },
  {
    "id": "V6-28",
    "group": "technical-v6",
    "topic": "serving",
    "practiceOrder": 28,
    "questionEn": "Explain KV cache and batching in an LLM server.",
    "questionKo": "LLM 서빙의 KV 캐시와 배칭을 설명해 주세요.",
    "title": "LLM 서빙의 KV 캐시와 배칭을 설명해 주세요."
  },
  {
    "id": "V6-29",
    "group": "technical-v6",
    "topic": "serving",
    "practiceOrder": 29,
    "questionEn": "How would you choose precision and quantization?",
    "questionKo": "정밀도와 양자화를 어떻게 선택합니까?",
    "title": "정밀도와 양자화를 어떻게 선택합니까?"
  },
  {
    "id": "V6-30",
    "group": "technical-v6",
    "topic": "serving",
    "practiceOrder": 30,
    "questionEn": "How would you design capacity and admission control?",
    "questionKo": "용량과 유입 제어를 어떻게 설계합니까?",
    "title": "용량과 유입 제어를 어떻게 설계합니까?"
  },
  {
    "id": "V6-31",
    "group": "technical-v6",
    "topic": "agents",
    "practiceOrder": 31,
    "questionEn": "Where would you use agents instead of a deterministic workflow?",
    "questionKo": "결정적 워크플로 대신 에이전트를 어디에 사용하겠습니까?",
    "title": "결정적 워크플로 대신 에이전트를 어디에 사용하겠습니까?"
  },
  {
    "id": "V6-32",
    "group": "technical-v6",
    "topic": "agents",
    "practiceOrder": 32,
    "questionEn": "What do you mean by proof-based agentic document processing?",
    "questionKo": "Proof-based 에이전트 문서 처리란 무엇을 의미합니까?",
    "title": "Proof-based 에이전트 문서 처리란 무엇을 의미합니까?"
  },
  {
    "id": "V6-33",
    "group": "technical-v6",
    "topic": "agents",
    "practiceOrder": 33,
    "questionEn": "How would you support multi-turn and multiple chats without mixing context or actions?",
    "questionKo": "Multi-turn·multi-chat 환경에서 문맥과 실행을 어떻게 분리합니까?",
    "title": "Multi-turn·multi-chat 환경에서 문맥과 실행을 어떻게 분리합니까?"
  },
  {
    "id": "V6-34",
    "group": "technical-v6",
    "topic": "agents",
    "practiceOrder": 34,
    "questionEn": "When should an agent plan, and when should software decide?",
    "questionKo": "에이전트의 계획과 소프트웨어 결정을 어떻게 나눕니까?",
    "title": "에이전트의 계획과 소프트웨어 결정을 어떻게 나눕니까?"
  },
  {
    "id": "V6-35",
    "group": "technical-v6",
    "topic": "agents",
    "practiceOrder": 35,
    "questionEn": "How would you persist and recover an agent workflow?",
    "questionKo": "에이전트 업무의 상태 저장과 복구를 어떻게 설계합니까?",
    "title": "에이전트 업무의 상태 저장과 복구를 어떻게 설계합니까?"
  },
  {
    "id": "V6-36",
    "group": "technical-v6",
    "topic": "production",
    "practiceOrder": 36,
    "questionEn": "What evidence would make you comfortable shipping an AI feature?",
    "questionKo": "AI 기능 출시를 결정할 때 어떤 증거가 필요합니까?",
    "title": "AI 기능 출시를 결정할 때 어떤 증거가 필요합니까?"
  },
  {
    "id": "V6-37",
    "group": "technical-v6",
    "topic": "production",
    "practiceOrder": 37,
    "questionEn": "What belongs in an AI release evaluation?",
    "questionKo": "AI 출시 평가에는 무엇이 포함되어야 합니까?",
    "title": "AI 출시 평가에는 무엇이 포함되어야 합니까?"
  },
  {
    "id": "V6-38",
    "group": "technical-v6",
    "topic": "production",
    "practiceOrder": 38,
    "questionEn": "How would you monitor quality drift after launch?",
    "questionKo": "출시 후 품질 드리프트를 어떻게 관측합니까?",
    "title": "출시 후 품질 드리프트를 어떻게 관측합니까?"
  },
  {
    "id": "V6-39",
    "group": "technical-v6",
    "topic": "production",
    "practiceOrder": 39,
    "questionEn": "How would you canary and roll back an AI feature?",
    "questionKo": "AI 기능을 어떻게 카나리 배포하고 롤백합니까?",
    "title": "AI 기능을 어떻게 카나리 배포하고 롤백합니까?"
  },
  {
    "id": "V6-40",
    "group": "technical-v6",
    "topic": "production",
    "practiceOrder": 40,
    "questionEn": "What would you trace in production AI?",
    "questionKo": "운영 AI에서 무엇을 추적하겠습니까?",
    "title": "운영 AI에서 무엇을 추적하겠습니까?"
  },
  {
    "id": "V6-41",
    "group": "technical-v6",
    "topic": "legacy",
    "practiceOrder": 41,
    "questionEn": "Why did you separate Snowflake, PostgreSQL and MongoDB at Samyang?",
    "questionKo": "삼양에서 Snowflake, PostgreSQL과 MongoDB를 분리한 이유는 무엇입니까?",
    "title": "삼양에서 Snowflake, PostgreSQL과 MongoDB를 분리한 이유는 무엇입니까?"
  },
  {
    "id": "V6-42",
    "group": "technical-v6",
    "topic": "legacy",
    "practiceOrder": 42,
    "questionEn": "How would you add AI around a legacy MES or ERP safely?",
    "questionKo": "기존 MES·ERP 주변에 AI를 어떻게 안전하게 추가합니까?",
    "title": "기존 MES·ERP 주변에 AI를 어떻게 안전하게 추가합니까?"
  },
  {
    "id": "V6-43",
    "group": "technical-v6",
    "topic": "legacy",
    "practiceOrder": 43,
    "questionEn": "How would you connect events, CDC and an outbox?",
    "questionKo": "이벤트·CDC·outbox를 어떻게 연결합니까?",
    "title": "이벤트·CDC·outbox를 어떻게 연결합니까?"
  },
  {
    "id": "V6-44",
    "group": "technical-v6",
    "topic": "legacy",
    "practiceOrder": 44,
    "questionEn": "How do you handle schema evolution and data lineage?",
    "questionKo": "스키마 변경과 데이터 계보를 어떻게 다룹니까?",
    "title": "스키마 변경과 데이터 계보를 어떻게 다룹니까?"
  },
  {
    "id": "V6-45",
    "group": "technical-v6",
    "topic": "legacy",
    "practiceOrder": 45,
    "questionEn": "How would you migrate without interrupting operations?",
    "questionKo": "운영을 중단하지 않고 어떻게 전환합니까?",
    "title": "운영을 중단하지 않고 어떻게 전환합니까?"
  },
  {
    "id": "V6-46",
    "group": "technical-v6",
    "topic": "software",
    "practiceOrder": 46,
    "questionEn": "Would you start with microservices or a modular monolith?",
    "questionKo": "마이크로서비스와 모듈러 모놀리스 중 무엇으로 시작합니까?",
    "title": "마이크로서비스와 모듈러 모놀리스 중 무엇으로 시작합니까?"
  },
  {
    "id": "V6-47",
    "group": "technical-v6",
    "topic": "software",
    "practiceOrder": 47,
    "questionEn": "How do you protect a distributed workflow from partial failure?",
    "questionKo": "분산 업무의 부분 실패를 어떻게 다룹니까?",
    "title": "분산 업무의 부분 실패를 어떻게 다룹니까?"
  },
  {
    "id": "V6-48",
    "group": "technical-v6",
    "topic": "software",
    "practiceOrder": 48,
    "questionEn": "What testing strategy would you use for an AI-enabled platform?",
    "questionKo": "AI 플랫폼에 어떤 테스트 전략을 쓰겠습니까?",
    "title": "AI 플랫폼에 어떤 테스트 전략을 쓰겠습니까?"
  },
  {
    "id": "V6-49",
    "group": "technical-v6",
    "topic": "software",
    "practiceOrder": 49,
    "questionEn": "How would you design an API that an LLM can call safely?",
    "questionKo": "LLM이 안전하게 호출할 API를 어떻게 설계합니까?",
    "title": "LLM이 안전하게 호출할 API를 어떻게 설계합니까?"
  },
  {
    "id": "V6-50",
    "group": "technical-v6",
    "topic": "software",
    "practiceOrder": 50,
    "questionEn": "How would you use SLOs and technical debt to make investment decisions?",
    "questionKo": "SLO와 기술 부채로 투자를 어떻게 결정합니까?",
    "title": "SLO와 기술 부채로 투자를 어떻게 결정합니까?"
  },
  {
    "id": "V6-51",
    "group": "technical-v6",
    "topic": "security",
    "practiceOrder": 51,
    "questionEn": "How would you defend an agent against prompt injection and unauthorized actions?",
    "questionKo": "프롬프트 인젝션과 무단 실행으로부터 에이전트를 어떻게 보호합니까?",
    "title": "프롬프트 인젝션과 무단 실행으로부터 에이전트를 어떻게 보호합니까?"
  },
  {
    "id": "V6-52",
    "group": "technical-v6",
    "topic": "security",
    "practiceOrder": 52,
    "questionEn": "How would you design a responsive voice agent that can take actions?",
    "questionKo": "업무를 실행하는 실시간 음성 에이전트를 어떻게 설계하겠습니까?",
    "title": "업무를 실행하는 실시간 음성 에이전트를 어떻게 설계하겠습니까?"
  },
  {
    "id": "V6-53",
    "group": "technical-v6",
    "topic": "security",
    "practiceOrder": 53,
    "questionEn": "How would you deploy AI in an air-gapped environment?",
    "questionKo": "폐쇄망에 AI를 어떻게 배포하겠습니까?",
    "title": "폐쇄망에 AI를 어떻게 배포하겠습니까?"
  },
  {
    "id": "V6-54",
    "group": "technical-v6",
    "topic": "security",
    "practiceOrder": 54,
    "questionEn": "How would you handle PII, retention and enterprise compliance?",
    "questionKo": "개인정보·보존·기업 규정 요구를 어떻게 다룹니까?",
    "title": "개인정보·보존·기업 규정 요구를 어떻게 다룹니까?"
  },
  {
    "id": "V6-55",
    "group": "technical-v6",
    "topic": "security",
    "practiceOrder": 55,
    "questionEn": "How would you test a voice or avatar experience beyond the model?",
    "questionKo": "음성·아바타 경험을 모델 외에 어떻게 시험합니까?",
    "title": "음성·아바타 경험을 모델 외에 어떻게 시험합니까?"
  },
  {
    "id": "V6-56",
    "group": "technical-v6",
    "topic": "team",
    "practiceOrder": 56,
    "questionEn": "Walk me through the research assistant you led at Samyang.",
    "questionKo": "삼양에서 리드한 연구 어시스턴트를 기술적으로 설명해 주세요.",
    "title": "삼양에서 리드한 연구 어시스턴트를 기술적으로 설명해 주세요."
  },
  {
    "id": "V6-57",
    "group": "technical-v6",
    "topic": "team",
    "practiceOrder": 57,
    "questionEn": "Explain the IDP product you designed and implemented at EdenTnS.",
    "questionKo": "EdenTnS에서 설계·구현한 IDP 제품을 설명해 주세요.",
    "title": "EdenTnS에서 설계·구현한 IDP 제품을 설명해 주세요."
  },
  {
    "id": "V6-58",
    "group": "technical-v6",
    "topic": "team",
    "practiceOrder": 58,
    "questionEn": "How would you build a team for AI products without confusing roles?",
    "questionKo": "AI 제품 팀을 만들 때 역할 혼동을 어떻게 막습니까?",
    "title": "AI 제품 팀을 만들 때 역할 혼동을 어떻게 막습니까?"
  },
  {
    "id": "V6-59",
    "group": "technical-v6",
    "topic": "team",
    "practiceOrder": 59,
    "questionEn": "How would you organize global cross-functional delivery and escalation?",
    "questionKo": "글로벌 기능 간 전달과 escalation을 어떻게 운영합니까?",
    "title": "글로벌 기능 간 전달과 escalation을 어떻게 운영합니까?"
  },
  {
    "id": "V6-60",
    "group": "technical-v6",
    "topic": "team",
    "practiceOrder": 60,
    "questionEn": "How would you defend your experience under technical pressure?",
    "questionKo": "기술 압박 질문에서 경력 근거를 어떻게 설명합니까?",
    "title": "기술 압박 질문에서 경력 근거를 어떻게 설명합니까?"
  }
];
export const topics = [
  {
    "id": "ben",
    "en": "BEN / ELM & Product",
    "ko": "BEN·ELM·제품"
  },
  {
    "id": "cataneo",
    "en": "Cataneo / Media integration",
    "ko": "Cataneo·미디어 연동"
  },
  {
    "id": "fundamentals",
    "en": "LLM fundamentals",
    "ko": "LLM 핵심 이론"
  },
  {
    "id": "rag",
    "en": "RAG / Knowledge",
    "ko": "RAG·지식·평가"
  },
  {
    "id": "training",
    "en": "In-house LLM / Adaptation",
    "ko": "자체 LLM·튜닝"
  },
  {
    "id": "serving",
    "en": "Inference / GPU / Cost",
    "ko": "추론·GPU·비용"
  },
  {
    "id": "agents",
    "en": "Agents / Context / Workflow",
    "ko": "에이전트·맥락·업무"
  },
  {
    "id": "production",
    "en": "AI production / Evaluation",
    "ko": "AI 운영·평가·관측"
  },
  {
    "id": "legacy",
    "en": "Legacy / Data integration",
    "ko": "레거시·데이터 연동"
  },
  {
    "id": "software",
    "en": "Software / Platform engineering",
    "ko": "소프트웨어·플랫폼"
  },
  {
    "id": "security",
    "en": "Security / Private / Voice",
    "ko": "보안·폐쇄망·음성"
  },
  {
    "id": "team",
    "en": "Team / Delivery / Experience",
    "ko": "팀 구축·실행·경력"
  }
];
export const keywords = {
  "V6-01": {
    "question": {
      "en": [
        "ELM",
        "customer",
        "explain"
      ],
      "ko": [
        "ELM",
        "비용",
        "고객"
      ]
    },
    "answer": {
      "en": [
        "ELM",
        "model",
        "retrieval",
        "governance",
        "latency"
      ],
      "ko": [
        "ELM",
        "모델",
        "검색",
        "거버넌스",
        "지연"
      ]
    }
  },
  "V6-01-f1": {
    "question": {
      "en": [
        "ELM",
        "replacement",
        "general-purpose"
      ],
      "ko": [
        "ELM",
        "LLM의",
        "대체재인가요"
      ]
    },
    "answer": {
      "en": [
        "ELM",
        "cannot",
        "establish",
        "public",
        "description"
      ],
      "ko": [
        "ELM",
        "모델",
        "설명만으로는",
        "단정할",
        "없습니다"
      ]
    }
  },
  "V6-02": {
    "question": {
      "en": [
        "inspect",
        "before",
        "changing"
      ],
      "ko": [
        "플랫폼을",
        "바꾸기",
        "무엇부터"
      ]
    },
    "answer": {
      "en": [
        "model",
        "retrieval",
        "integration",
        "cost",
        "baseline"
      ],
      "ko": [
        "모델",
        "검색",
        "연동",
        "비용",
        "기준"
      ]
    }
  },
  "V6-02-f1": {
    "question": {
      "en": [
        "have",
        "good",
        "traces"
      ],
      "ko": [
        "기록이",
        "부족하면",
        "전달을"
      ]
    },
    "answer": {
      "en": [
        "instrument",
        "narrow",
        "path",
        "while",
        "maintaining"
      ],
      "ko": [
        "서비스를",
        "유지하면서",
        "경로에",
        "기능을",
        "추가하겠습니다"
      ]
    }
  },
  "V6-03": {
    "question": {
      "en": [
        "need",
        "impressive",
        "demo"
      ],
      "ko": [
        "인상적인",
        "매출이",
        "필요합니다"
      ]
    },
    "answer": {
      "en": [
        "integration",
        "baseline",
        "customer",
        "agree",
        "one"
      ],
      "ko": [
        "연동",
        "책임",
        "기준",
        "고객",
        "구매자"
      ]
    }
  },
  "V6-03-f1": {
    "question": {
      "en": [
        "sounds",
        "cautious",
        "willing"
      ],
      "ko": [
        "신중한데",
        "빠르게",
        "움직일"
      ]
    },
    "answer": {
      "en": [
        "Yes",
        "make",
        "smallest",
        "path",
        "work"
      ],
      "ko": [
        "있습니다",
        "작지만",
        "유용한",
        "경로를",
        "작동시키고"
      ]
    }
  },
  "V6-04": {
    "question": {
      "en": [
        "ELM",
        "model",
        "benchmark"
      ],
      "ko": [
        "ELM",
        "모델",
        "어떻게"
      ]
    },
    "answer": {
      "en": [
        "model",
        "retrieval",
        "latency",
        "cost",
        "compare"
      ],
      "ko": [
        "모델",
        "검색",
        "지연",
        "비용",
        "동일한"
      ]
    }
  },
  "V6-04-f1": {
    "question": {
      "en": [
        "ELM",
        "public",
        "benchmark"
      ],
      "ko": [
        "ELM",
        "벤치마크에서",
        "우세하면"
      ]
    },
    "answer": {
      "en": [
        "cost",
        "customer",
        "evidence",
        "tested",
        "task"
      ],
      "ko": [
        "비용",
        "고객",
        "시험한",
        "작업의",
        "근거이지"
      ]
    }
  },
  "V6-05": {
    "question": {
      "en": [
        "ask",
        "lead",
        "before"
      ],
      "ko": [
        "로드맵을",
        "약속하기",
        "리더에게"
      ]
    },
    "answer": {
      "en": [
        "ELM",
        "model",
        "integration",
        "ownership",
        "customer"
      ],
      "ko": [
        "ELM",
        "모델",
        "연동",
        "책임",
        "고객"
      ]
    }
  },
  "V6-05-f1": {
    "question": {
      "en": [
        "Who",
        "owns",
        "bad"
      ],
      "ko": [
        "책임",
        "운영에서",
        "잘못된"
      ]
    },
    "answer": {
      "en": [
        "model",
        "integration",
        "trace",
        "failing",
        "boundary"
      ],
      "ko": [
        "모델",
        "연동",
        "책임",
        "실패한",
        "경계를"
      ]
    }
  },
  "V6-06": {
    "question": {
      "en": [
        "BEN",
        "Cataneo",
        "integration"
      ],
      "ko": [
        "BEN과",
        "Cataneo를",
        "연결하는"
      ]
    },
    "answer": {
      "en": [
        "MYDAS",
        "inventory",
        "booking",
        "propose",
        "read-first"
      ],
      "ko": [
        "MYDAS",
        "재고",
        "부킹",
        "승인",
        "미디어"
      ]
    }
  },
  "V6-06-f1": {
    "question": {
      "en": [
        "agent",
        "book"
      ],
      "ko": [
        "부킹",
        "에이전트가",
        "되나요"
      ]
    },
    "answer": {
      "en": [
        "inventory",
        "transaction",
        "approval",
        "plausible",
        "recommendation"
      ],
      "ko": [
        "재고",
        "거래",
        "승인",
        "그럴듯한",
        "추천과"
      ]
    }
  },
  "V6-07": {
    "question": {
      "en": [
        "MYDAS",
        "MCP",
        "integrate"
      ],
      "ko": [
        "MYDAS",
        "API",
        "연동에"
      ]
    },
    "answer": {
      "en": [
        "MYDAS",
        "API",
        "MCP",
        "transaction",
        "discover"
      ],
      "ko": [
        "MYDAS",
        "API",
        "거래",
        "Cataneo가",
        "지원하는"
      ]
    }
  },
  "V6-07-f1": {
    "question": {
      "en": [
        "API",
        "There",
        "documentation"
      ],
      "ko": [
        "API",
        "문서가",
        "없어도"
      ]
    },
    "answer": {
      "en": [
        "could",
        "target",
        "bounded",
        "prototype",
        "using"
      ],
      "ko": [
        "승인",
        "내보내기",
        "데이터나",
        "샌드박스로",
        "범위를"
      ]
    }
  },
  "V6-08": {
    "question": {
      "en": [
        "inventory",
        "booking",
        "prevent"
      ],
      "ko": [
        "재고",
        "부킹",
        "에이전트의"
      ]
    },
    "answer": {
      "en": [
        "inventory",
        "booking",
        "approval",
        "system",
        "must"
      ],
      "ko": [
        "재고",
        "승인",
        "예약을",
        "규칙은",
        "프롬프트가"
      ]
    }
  },
  "V6-08-f1": {
    "question": {
      "en": [
        "promise",
        "exactly-once",
        "execution"
      ],
      "ko": [
        "정확히",
        "실행을",
        "보장한다고"
      ]
    },
    "answer": {
      "en": [
        "state",
        "precise",
        "guarantee",
        "business",
        "boundary"
      ],
      "ko": [
        "경계에서",
        "보장하는",
        "범위를",
        "정확히",
        "말하겠습니다"
      ]
    }
  },
  "V6-09": {
    "question": {
      "en": [
        "MYDAS",
        "MYTOS",
        "connect"
      ],
      "ko": [
        "MYDAS",
        "MYTOS",
        "대행사"
      ]
    },
    "answer": {
      "en": [
        "MYDAS",
        "MYTOS",
        "AMM",
        "inventory",
        "booking"
      ],
      "ko": [
        "MYDAS",
        "MYTOS",
        "AMM",
        "API",
        "재고"
      ]
    }
  },
  "V6-09-f1": {
    "question": {
      "en": [
        "MYOC",
        "MYFC",
        "share"
      ],
      "ko": [
        "MYOC와",
        "MYFC에",
        "권한을"
      ]
    },
    "answer": {
      "en": [
        "approval",
        "automatically",
        "Planning",
        "financial",
        "workflows"
      ],
      "ko": [
        "승인",
        "자동으로",
        "않습니다",
        "계획과",
        "업무는"
      ]
    }
  },
  "V6-10": {
    "question": {
      "en": [
        "optimization",
        "Where",
        "end"
      ],
      "ko": [
        "최적화",
        "생성형",
        "AI의"
      ]
    },
    "answer": {
      "en": [
        "inventory",
        "optimization",
        "constraints",
        "rights",
        "language"
      ],
      "ko": [
        "재고",
        "최적화",
        "제약",
        "권리",
        "모델은"
      ]
    }
  },
  "V6-10-f1": {
    "question": {
      "en": [
        "OCI",
        "Oracle",
        "Database"
      ],
      "ko": [
        "OCI",
        "Oracle",
        "Database가"
      ]
    },
    "answer": {
      "en": [
        "MYDAS",
        "constraints",
        "OCI",
        "Oracle",
        "BEN's"
      ],
      "ko": [
        "MYDAS",
        "제약",
        "OCI",
        "Oracle",
        "BEN의"
      ]
    }
  },
  "V6-11": {
    "question": {
      "en": [
        "transformer",
        "Explain",
        "autoregressive"
      ],
      "ko": [
        "트랜스포머",
        "자기회귀",
        "생성을"
      ]
    },
    "answer": {
      "en": [
        "transformer",
        "attention",
        "tokens",
        "context",
        "uses"
      ],
      "ko": [
        "트랜스포머",
        "어텐션",
        "토큰",
        "피드포워드",
        "층으로"
      ]
    }
  },
  "V6-11-f1": {
    "question": {
      "en": [
        "attention",
        "explanation",
        "answer"
      ],
      "ko": [
        "어텐션",
        "답변의",
        "진실성을"
      ]
    },
    "answer": {
      "en": [
        "attention",
        "evidence",
        "weights",
        "describe",
        "internal"
      ],
      "ko": [
        "어텐션",
        "근거",
        "아닙니다",
        "가중치는",
        "계산이지"
      ]
    }
  },
  "V6-12": {
    "question": {
      "en": [
        "tokenization",
        "does",
        "matter"
      ],
      "ko": [
        "토큰",
        "한국어",
        "문서에서"
      ]
    },
    "answer": {
      "en": [
        "tokens",
        "tokenization",
        "context",
        "converts",
        "text"
      ],
      "ko": [
        "토큰",
        "문맥",
        "텍스트를",
        "입력으로",
        "바꾸며"
      ]
    }
  },
  "V6-12-f1": {
    "question": {
      "en": [
        "swap",
        "tokenizers",
        "save"
      ],
      "ko": [
        "비용을",
        "줄이려고",
        "토크나이저만"
      ]
    },
    "answer": {
      "en": [
        "embeddings",
        "casually",
        "Token",
        "IDs",
        "coupled"
      ],
      "ko": [
        "토큰",
        "임베딩",
        "바꾸면",
        "됩니다",
        "ID와"
      ]
    }
  },
  "V6-13": {
    "question": {
      "en": [
        "sampling",
        "Temperature",
        "affect"
      ],
      "ko": [
        "샘플링",
        "temperature와",
        "신뢰성에"
      ]
    },
    "answer": {
      "en": [
        "sampling",
        "Temperature",
        "evidence",
        "rescales",
        "logits"
      ],
      "ko": [
        "샘플링",
        "근거",
        "temperature는",
        "로짓을",
        "조정하며"
      ]
    }
  },
  "V6-13-f1": {
    "question": {
      "en": [
        "Temperature",
        "Does",
        "zero"
      ],
      "ko": [
        "temperature",
        "0이면",
        "동일합니까"
      ]
    },
    "answer": {
      "en": [
        "across",
        "every",
        "implementation",
        "deployment",
        "Hardware"
      ],
      "ko": [
        "배포에서",
        "보장되지는",
        "않습니다",
        "하드웨어",
        "변경이"
      ]
    }
  },
  "V6-14": {
    "question": {
      "en": [
        "loss",
        "does",
        "training"
      ],
      "ko": [
        "loss",
        "무엇을",
        "무엇은"
      ]
    },
    "answer": {
      "en": [
        "loss",
        "Cross-entropy",
        "measures",
        "well",
        "predicted"
      ],
      "ko": [
        "토큰",
        "loss",
        "근거",
        "엔트로피는",
        "확률이"
      ]
    }
  },
  "V6-14-f1": {
    "question": {
      "en": [
        "loss",
        "ship",
        "checkpoint"
      ],
      "ko": [
        "loss",
        "체크포인트를",
        "출시합니까"
      ]
    },
    "answer": {
      "en": [
        "Only",
        "held-out",
        "task",
        "quality",
        "safety"
      ],
      "ko": [
        "분리된",
        "비용도",
        "기준을",
        "만족할",
        "때입니다"
      ]
    }
  },
  "V6-15": {
    "question": {
      "en": [
        "context",
        "retrieval",
        "larger"
      ],
      "ko": [
        "검색",
        "context",
        "window가"
      ]
    },
    "answer": {
      "en": [
        "tokens",
        "context",
        "retrieval",
        "evidence",
        "every"
      ],
      "ko": [
        "토큰",
        "문맥",
        "검색",
        "근거",
        "그렇지는"
      ]
    }
  },
  "V6-15-f1": {
    "question": {
      "en": [
        "test"
      ],
      "ko": [
        "무엇을",
        "시험합니까"
      ]
    },
    "answer": {
      "en": [
        "context",
        "evidence",
        "recall",
        "source",
        "correctness"
      ],
      "ko": [
        "문맥",
        "근거",
        "자료의",
        "위치를",
        "바꾸며"
      ]
    }
  },
  "V6-16": {
    "question": {
      "en": [
        "RAG",
        "use",
        "fine-tuning"
      ],
      "ko": [
        "RAG",
        "ELM에서",
        "미세조정과"
      ]
    },
    "answer": {
      "en": [
        "retrieval",
        "evidence",
        "classify",
        "problem",
        "Changing"
      ],
      "ko": [
        "검색",
        "근거",
        "문제를",
        "분류하겠습니다",
        "지식이"
      ]
    }
  },
  "V6-16-f1": {
    "question": {
      "en": [
        "fine-tune",
        "all",
        "customer"
      ],
      "ko": [
        "고객",
        "문서를",
        "미세조정에"
      ]
    },
    "answer": {
      "en": [
        "permissions",
        "complicate",
        "deletion",
        "updates",
        "customer"
      ],
      "ko": [
        "권한",
        "고객",
        "업데이트",
        "분리가",
        "복잡해지고"
      ]
    }
  },
  "V6-17": {
    "question": {
      "en": [
        "retrieval",
        "ontology",
        "vector"
      ],
      "ko": [
        "검색",
        "온톨로지",
        "벡터"
      ]
    },
    "answer": {
      "en": [
        "retrieval",
        "ontology",
        "vector",
        "evidence",
        "EdenTnS"
      ],
      "ko": [
        "검색",
        "온톨로지",
        "벡터",
        "근거",
        "권한"
      ]
    }
  },
  "V6-17-f1": {
    "question": {
      "en": [
        "retrieval",
        "Give",
        "concrete"
      ],
      "ko": [
        "검색",
        "구체적인",
        "예시를"
      ]
    },
    "answer": {
      "en": [
        "evidence",
        "illustrative",
        "IDP",
        "query",
        "user"
      ],
      "ko": [
        "근거",
        "권한",
        "고객",
        "설명용",
        "IDP"
      ]
    }
  },
  "V6-18": {
    "question": {
      "en": [
        "retrieval",
        "design",
        "chunking"
      ],
      "ko": [
        "검색",
        "청킹과",
        "하이브리드"
      ]
    },
    "answer": {
      "en": [
        "retrieval",
        "chunk",
        "evidence",
        "evaluation",
        "rerank"
      ],
      "ko": [
        "검색",
        "청크",
        "근거",
        "평가",
        "재순위화"
      ]
    }
  },
  "V6-18-f1": {
    "question": {
      "en": [
        "retrieve",
        "chunks",
        "every"
      ],
      "ko": [
        "청크",
        "가져오면",
        "됩니까"
      ]
    },
    "answer": {
      "en": [
        "evidence",
        "context",
        "add",
        "noise",
        "latency"
      ],
      "ko": [
        "근거",
        "충돌이",
        "있습니다",
        "가치와",
        "관련성을"
      ]
    }
  },
  "V6-19": {
    "question": {
      "en": [
        "RAG",
        "tenant",
        "stop"
      ],
      "ko": [
        "RAG",
        "고객",
        "데이터"
      ]
    },
    "answer": {
      "en": [
        "retrieval",
        "evidence",
        "permissions",
        "tenant",
        "evaluation"
      ],
      "ko": [
        "검색",
        "근거",
        "권한",
        "고객",
        "색인"
      ]
    }
  },
  "V6-19-f1": {
    "question": {
      "en": [
        "system",
        "prompt",
        "enforce"
      ],
      "ko": [
        "권한",
        "시스템",
        "프롬프트로"
      ]
    },
    "answer": {
      "en": [
        "describe",
        "policy",
        "but",
        "enforcement",
        "belongs"
      ],
      "ko": [
        "권한",
        "설명은",
        "가능하지만",
        "강제는",
        "신뢰할"
      ]
    }
  },
  "V6-20": {
    "question": {
      "en": [
        "RAG",
        "evaluate",
        "refresh"
      ],
      "ko": [
        "RAG",
        "평가",
        "어떻게"
      ]
    },
    "answer": {
      "en": [
        "retrieval",
        "evidence",
        "indexing",
        "maintain",
        "versioned"
      ],
      "ko": [
        "검색",
        "근거",
        "권한",
        "색인",
        "평가"
      ]
    }
  },
  "V6-20-f1": {
    "question": {
      "en": [
        "LLM",
        "judge",
        "sufficient"
      ],
      "ko": [
        "평가",
        "LLM",
        "출시해도"
      ]
    },
    "answer": {
      "en": [
        "every",
        "risk",
        "check",
        "judge"
      ],
      "ko": [
        "평가",
        "위험에",
        "충분하지는",
        "않습니다",
        "불일치를"
      ]
    }
  },
  "V6-21": {
    "question": {
      "en": [
        "LoRA",
        "QLoRA",
        "use"
      ],
      "ko": [
        "LoRA",
        "QLoRA",
        "모델에"
      ]
    },
    "answer": {
      "en": [
        "LoRA",
        "QLoRA",
        "rank",
        "weights",
        "adapters"
      ],
      "ko": [
        "LoRA",
        "QLoRA",
        "rank",
        "가중치",
        "어댑터"
      ]
    }
  },
  "V6-21-f1": {
    "question": {
      "en": [
        "rank",
        "Explain",
        "update"
      ],
      "ko": [
        "rank",
        "갱신을",
        "정확하게"
      ]
    },
    "answer": {
      "en": [
        "LoRA",
        "rank",
        "data",
        "weight",
        "matrix"
      ],
      "ko": [
        "LoRA",
        "rank",
        "가중치",
        "어댑터",
        "학습"
      ]
    }
  },
  "V6-22": {
    "question": {
      "en": [
        "build",
        "in-house",
        "LLM"
      ],
      "ko": [
        "LLM",
        "개발과",
        "적응을"
      ]
    },
    "answer": {
      "en": [
        "training",
        "data",
        "evaluation",
        "baseline",
        "compare"
      ],
      "ko": [
        "학습",
        "데이터",
        "평가",
        "기준",
        "라이선스"
      ]
    }
  },
  "V6-22-f1": {
    "question": {
      "en": [
        "stop",
        "condition"
      ],
      "ko": [
        "기준",
        "무엇입니까"
      ]
    },
    "answer": {
      "en": [
        "agreed",
        "quality",
        "control",
        "advantage",
        "fails"
      ],
      "ko": [
        "제한된",
        "합의한",
        "이점이",
        "비용을",
        "정당화하지"
      ]
    }
  },
  "V6-23": {
    "question": {
      "en": [
        "training",
        "data",
        "prepare"
      ],
      "ko": [
        "학습",
        "데이터",
        "데이터를"
      ]
    },
    "answer": {
      "en": [
        "training",
        "data",
        "evaluation",
        "verify",
        "rights"
      ],
      "ko": [
        "학습",
        "데이터",
        "평가",
        "민감정보",
        "품질을"
      ]
    }
  },
  "V6-23-f1": {
    "question": {
      "en": [
        "random",
        "split",
        "risky"
      ],
      "ko": [
        "IDP에서",
        "무작위",
        "분리가"
      ]
    },
    "answer": {
      "en": [
        "Near-identical",
        "templates",
        "pages",
        "enter",
        "sets"
      ],
      "ko": [
        "페이지가",
        "양쪽에",
        "들어가",
        "성능이",
        "있습니다"
      ]
    }
  },
  "V6-24": {
    "question": {
      "en": [
        "pretraining",
        "SFT",
        "preference"
      ],
      "ko": [
        "학습",
        "SFT",
        "최적화의"
      ]
    },
    "answer": {
      "en": [
        "data",
        "licensing",
        "Pretraining",
        "learns",
        "broad"
      ],
      "ko": [
        "학습",
        "데이터",
        "라이선스",
        "대규모",
        "말뭉치와"
      ]
    }
  },
  "V6-24-f1": {
    "question": {
      "en": [
        "claim",
        "RLHF",
        "experience"
      ],
      "ko": [
        "API를",
        "사용했다면",
        "RLHF"
      ]
    },
    "answer": {
      "en": [
        "training",
        "Integrating",
        "model",
        "different",
        "running"
      ],
      "ko": [
        "학습",
        "아닙니다",
        "연동과",
        "수행은",
        "다릅니다"
      ]
    }
  },
  "V6-25": {
    "question": {
      "en": [
        "defensible",
        "fine-tuning",
        "experiment"
      ],
      "ko": [
        "타당한",
        "미세조정",
        "실험을"
      ]
    },
    "answer": {
      "en": [
        "rank",
        "data",
        "evaluation",
        "checkpoints",
        "define"
      ],
      "ko": [
        "rank",
        "어댑터",
        "학습",
        "데이터",
        "평가"
      ]
    }
  },
  "V6-25-f1": {
    "question": {
      "en": [
        "rank",
        "best"
      ],
      "ko": [
        "rank",
        "좋습니까"
      ]
    },
    "answer": {
      "en": [
        "rank",
        "memory",
        "There",
        "universal",
        "best"
      ],
      "ko": [
        "rank",
        "메모리",
        "보편적인",
        "없습니다",
        "후보로"
      ]
    }
  },
  "V6-26": {
    "question": {
      "en": [
        "cost",
        "reduce",
        "inference"
      ],
      "ko": [
        "비용",
        "품질을",
        "해치지"
      ]
    },
    "answer": {
      "en": [
        "GPU",
        "latency",
        "throughput",
        "batching",
        "concurrency"
      ],
      "ko": [
        "GPU",
        "캐시",
        "지연",
        "처리량",
        "배칭"
      ]
    }
  },
  "V6-26-f1": {
    "question": {
      "en": [
        "GPU",
        "batching",
        "utilization"
      ],
      "ko": [
        "GPU",
        "사용률이",
        "낮으면"
      ]
    },
    "answer": {
      "en": [
        "latency",
        "concurrency",
        "check",
        "whether",
        "bottleneck"
      ],
      "ko": [
        "지연",
        "동시성",
        "CPU",
        "입출력",
        "호출이나"
      ]
    }
  },
  "V6-27": {
    "question": {
      "en": [
        "H100",
        "run",
        "DocuOps"
      ],
      "ko": [
        "H100",
        "기반에서",
        "DocuOps를"
      ]
    },
    "answer": {
      "en": [
        "GPU",
        "H100",
        "memory",
        "weights",
        "cache"
      ],
      "ko": [
        "GPU",
        "H100",
        "메모리",
        "가중치",
        "캐시"
      ]
    }
  },
  "V6-27-f1": {
    "question": {
      "en": [
        "GPU",
        "memory",
        "much"
      ],
      "ko": [
        "GPU",
        "메모리",
        "얼마나"
      ]
    },
    "answer": {
      "en": [
        "cache",
        "rough",
        "weight-only",
        "estimate",
        "parameters"
      ],
      "ko": [
        "가중치",
        "캐시",
        "대략적인",
        "파라미터",
        "파라미터당"
      ]
    }
  },
  "V6-28": {
    "question": {
      "en": [
        "cache",
        "batching",
        "Explain"
      ],
      "ko": [
        "캐시",
        "배칭",
        "LLM"
      ]
    },
    "answer": {
      "en": [
        "memory",
        "cache",
        "batching",
        "retains",
        "attention"
      ],
      "ko": [
        "메모리",
        "캐시",
        "배칭",
        "토큰의",
        "어텐션"
      ]
    }
  },
  "V6-28-f1": {
    "question": {
      "en": [
        "latency",
        "throughput",
        "improve"
      ],
      "ko": [
        "지연",
        "처리량",
        "늘어도"
      ]
    },
    "answer": {
      "en": [
        "latency",
        "throughput",
        "batching",
        "Queueing",
        "increase"
      ],
      "ko": [
        "지연",
        "처리량",
        "배칭",
        "큐",
        "늘어도"
      ]
    }
  },
  "V6-29": {
    "question": {
      "en": [
        "quantization",
        "choose",
        "precision"
      ],
      "ko": [
        "양자화",
        "정밀도와",
        "어떻게"
      ]
    },
    "answer": {
      "en": [
        "memory",
        "weights",
        "latency",
        "cost",
        "quantization"
      ],
      "ko": [
        "메모리",
        "가중치",
        "지연",
        "비용",
        "양자화"
      ]
    }
  },
  "V6-29-f1": {
    "question": {
      "en": [
        "Does",
        "four-bit",
        "storage"
      ],
      "ko": [
        "4비트",
        "저장이면",
        "연산이"
      ]
    },
    "answer": {
      "en": [
        "memory",
        "Dequantization",
        "compute",
        "precision",
        "adapters"
      ],
      "ko": [
        "메모리",
        "양자화",
        "아닙니다",
        "어댑터",
        "런타임"
      ]
    }
  },
  "V6-30": {
    "question": {
      "en": [
        "design",
        "capacity",
        "admission"
      ],
      "ko": [
        "용량과",
        "제어를",
        "어떻게"
      ]
    },
    "answer": {
      "en": [
        "GPU",
        "latency",
        "concurrency",
        "queue",
        "model"
      ],
      "ko": [
        "GPU",
        "지연",
        "동시성",
        "큐",
        "페이지"
      ]
    }
  },
  "V6-30-f1": {
    "question": {
      "en": [
        "adding",
        "H100s",
        "solve"
      ],
      "ko": [
        "H100",
        "넣으면",
        "병목이"
      ]
    },
    "answer": {
      "en": [
        "GPU",
        "Only",
        "capacity",
        "constraint",
        "Parsing"
      ],
      "ko": [
        "GPU",
        "제약일",
        "그렇습니다",
        "API",
        "저장소"
      ]
    }
  },
  "V6-31": {
    "question": {
      "en": [
        "workflow",
        "Where",
        "use"
      ],
      "ko": [
        "에이전트",
        "결정적",
        "워크플로"
      ]
    },
    "answer": {
      "en": [
        "agent",
        "workflow",
        "state",
        "use",
        "fixed"
      ],
      "ko": [
        "에이전트",
        "상태",
        "권한",
        "단계와",
        "규칙이"
      ]
    }
  },
  "V6-31-f1": {
    "question": {
      "en": [
        "agent",
        "competitors",
        "say"
      ],
      "ko": [
        "에이전트",
        "경쟁사는",
        "AI를"
      ]
    },
    "answer": {
      "en": [
        "agent",
        "recovery",
        "ask",
        "customer",
        "tasks"
      ],
      "ko": [
        "에이전트",
        "업무",
        "복구",
        "고객의",
        "끝내는지"
      ]
    }
  },
  "V6-32": {
    "question": {
      "en": [
        "mean",
        "proof-based",
        "agentic"
      ],
      "ko": [
        "에이전트",
        "Proof-based",
        "처리란"
      ]
    },
    "answer": {
      "en": [
        "workflow",
        "state",
        "evidence",
        "permissions",
        "Here"
      ],
      "ko": [
        "에이전트",
        "업무",
        "상태",
        "근거",
        "권한"
      ]
    }
  },
  "V6-32-f1": {
    "question": {
      "en": [
        "evidence",
        "link",
        "enough"
      ],
      "ko": [
        "근거",
        "링크가",
        "있으면"
      ]
    },
    "answer": {
      "en": [
        "link",
        "must",
        "resolve",
        "right",
        "version"
      ],
      "ko": [
        "업무",
        "아닙니다",
        "올바른",
        "버전의",
        "원문으로"
      ]
    }
  },
  "V6-33": {
    "question": {
      "en": [
        "context",
        "support",
        "multi-turn"
      ],
      "ko": [
        "Multi-turn",
        "multi-chat",
        "환경에서"
      ]
    },
    "answer": {
      "en": [
        "state",
        "evidence",
        "permissions",
        "context",
        "separate"
      ],
      "ko": [
        "업무",
        "상태",
        "근거",
        "권한",
        "승인"
      ]
    }
  },
  "V6-33-f1": {
    "question": {
      "en": [
        "user",
        "changes",
        "amount"
      ],
      "ko": [
        "채팅에서",
        "사용자가",
        "금액을"
      ]
    },
    "answer": {
      "en": [
        "state",
        "approval",
        "business",
        "task",
        "needs"
      ],
      "ko": [
        "업무",
        "상태",
        "승인",
        "객체의",
        "버전을"
      ]
    }
  },
  "V6-34": {
    "question": {
      "en": [
        "agent",
        "plan",
        "software"
      ],
      "ko": [
        "에이전트",
        "계획과",
        "소프트웨어"
      ]
    },
    "answer": {
      "en": [
        "agent",
        "workflow",
        "state",
        "permissions",
        "interpret"
      ],
      "ko": [
        "에이전트",
        "업무",
        "상태",
        "권한",
        "모호한"
      ]
    }
  },
  "V6-34-f1": {
    "question": {
      "en": [
        "multiple",
        "agents",
        "accurate"
      ],
      "ko": [
        "에이전트",
        "정확합니까"
      ]
    },
    "answer": {
      "en": [
        "agent",
        "automatically",
        "Coordination",
        "adds",
        "latency"
      ],
      "ko": [
        "에이전트",
        "자동으로",
        "그렇지는",
        "않습니다",
        "조율은"
      ]
    }
  },
  "V6-35": {
    "question": {
      "en": [
        "agent",
        "workflow",
        "persist"
      ],
      "ko": [
        "에이전트",
        "업무",
        "상태"
      ]
    },
    "answer": {
      "en": [
        "workflow",
        "state",
        "approval",
        "idempotency",
        "cancellation"
      ],
      "ko": [
        "상태",
        "승인",
        "멱등",
        "취소",
        "텍스트를"
      ]
    }
  },
  "V6-35-f1": {
    "question": {
      "en": [
        "chat",
        "history",
        "transaction"
      ],
      "ko": [
        "이력을",
        "로그로",
        "됩니까"
      ]
    },
    "answer": {
      "en": [
        "state",
        "context",
        "provide",
        "but",
        "authoritative"
      ],
      "ko": [
        "상태",
        "맥락",
        "아닙니다",
        "제공하지만",
        "구조화"
      ]
    }
  },
  "V6-36": {
    "question": {
      "en": [
        "evidence",
        "make",
        "comfortable"
      ],
      "ko": [
        "출시를",
        "결정할",
        "증거가"
      ]
    },
    "answer": {
      "en": [
        "evaluation",
        "evidence",
        "correctness",
        "source",
        "actions"
      ],
      "ko": [
        "평가",
        "근거",
        "정확성",
        "출처",
        "지연"
      ]
    }
  },
  "V6-36-f1": {
    "question": {
      "en": [
        "Give",
        "target",
        "number"
      ],
      "ko": [
        "수치를",
        "보세요"
      ]
    },
    "answer": {
      "en": [
        "actions",
        "invent",
        "universal",
        "accuracy",
        "target"
      ],
      "ko": [
        "평가",
        "실행",
        "업무와",
        "기준선",
        "보편적인"
      ]
    }
  },
  "V6-37": {
    "question": {
      "en": [
        "evaluation",
        "belongs",
        "release"
      ],
      "ko": [
        "평가",
        "무엇이",
        "포함되어야"
      ]
    },
    "answer": {
      "en": [
        "evaluation",
        "evidence",
        "correctness",
        "source",
        "traces"
      ],
      "ko": [
        "평가",
        "근거",
        "정확성",
        "출처",
        "실행"
      ]
    }
  },
  "V6-37-f1": {
    "question": {
      "en": [
        "latency",
        "quality",
        "move"
      ],
      "ko": [
        "지연",
        "품질과",
        "반대로"
      ]
    },
    "answer": {
      "en": [
        "evaluate",
        "feasible",
        "trade-off",
        "against"
      ],
      "ko": [
        "평가",
        "실행",
        "합의한",
        "기준에서",
        "가능한"
      ]
    }
  },
  "V6-38": {
    "question": {
      "en": [
        "drift",
        "monitor",
        "quality"
      ],
      "ko": [
        "드리프트",
        "어떻게",
        "관측합니까"
      ]
    },
    "answer": {
      "en": [
        "evidence",
        "privacy",
        "watch",
        "input",
        "distributions"
      ],
      "ko": [
        "근거",
        "개인정보",
        "작업별",
        "결과를",
        "보겠습니다"
      ]
    }
  },
  "V6-38-f1": {
    "question": {
      "en": [
        "every",
        "thumbs-down",
        "become"
      ],
      "ko": [
        "피드백을",
        "예제로",
        "씁니까"
      ]
    },
    "answer": {
      "en": [
        "may",
        "indicate",
        "usability",
        "policy",
        "disagreement"
      ],
      "ko": [
        "아닙니다",
        "오류가",
        "아니라",
        "사용성",
        "입력일"
      ]
    }
  },
  "V6-39": {
    "question": {
      "en": [
        "canary",
        "roll",
        "back"
      ],
      "ko": [
        "카나리",
        "롤백",
        "기능을"
      ]
    },
    "answer": {
      "en": [
        "actions",
        "version",
        "canary",
        "rollback",
        "model"
      ],
      "ko": [
        "실행",
        "버전",
        "카나리",
        "롤백",
        "프롬프트"
      ]
    }
  },
  "V6-39-f1": {
    "question": {
      "en": [
        "rolling",
        "back",
        "weights"
      ],
      "ko": [
        "롤백",
        "가중치",
        "됩니까"
      ]
    },
    "answer": {
      "en": [
        "actions",
        "index",
        "prompt",
        "tool",
        "contract"
      ],
      "ko": [
        "실행",
        "아닙니다",
        "프롬프트",
        "계약도",
        "검증된"
      ]
    }
  },
  "V6-40": {
    "question": {
      "en": [
        "trace",
        "production"
      ],
      "ko": [
        "추적",
        "AI에서",
        "무엇을"
      ]
    },
    "answer": {
      "en": [
        "evidence",
        "actions",
        "traces",
        "link",
        "request"
      ],
      "ko": [
        "근거",
        "실행",
        "버전",
        "지연",
        "trace"
      ]
    }
  },
  "V6-40-f1": {
    "question": {
      "en": [
        "log",
        "every",
        "prompt"
      ],
      "ko": [
        "프롬프트를",
        "원문으로",
        "남깁니까"
      ]
    },
    "answer": {
      "en": [
        "default",
        "prefer",
        "structured",
        "metadata",
        "controlled"
      ],
      "ko": [
        "기본으로",
        "그렇게",
        "않습니다",
        "구조화",
        "메타데이터와"
      ]
    }
  },
  "V6-41": {
    "question": {
      "en": [
        "did",
        "separate",
        "Snowflake"
      ],
      "ko": [
        "삼양에서",
        "Snowflake",
        "PostgreSQL과"
      ]
    },
    "answer": {
      "en": [
        "data",
        "identifiers",
        "Samyang",
        "completed",
        "architecture"
      ],
      "ko": [
        "데이터",
        "트랜잭션",
        "식별자",
        "삼양에서는",
        "연구와"
      ]
    }
  },
  "V6-41-f1": {
    "question": {
      "en": [
        "architecture",
        "unnecessarily",
        "complex"
      ],
      "ko": [
        "복잡한",
        "아닙니까"
      ]
    },
    "answer": {
      "en": [
        "could",
        "start",
        "workload",
        "team’s",
        "operating"
      ],
      "ko": [
        "있습니다",
        "워크로드와",
        "역량에서",
        "시작하겠습니다",
        "초기에는"
      ]
    }
  },
  "V6-42": {
    "question": {
      "en": [
        "add",
        "legacy",
        "MES"
      ],
      "ko": [
        "MES",
        "ERP",
        "주변에"
      ]
    },
    "answer": {
      "en": [
        "data",
        "identifiers",
        "migration",
        "keep",
        "authoritative"
      ],
      "ko": [
        "데이터",
        "식별자",
        "전환",
        "시스템과",
        "규칙을"
      ]
    }
  },
  "V6-42-f1": {
    "question": {
      "en": [
        "model",
        "write"
      ],
      "ko": [
        "모델이",
        "DB에",
        "SQL을"
      ]
    },
    "answer": {
      "en": [
        "data",
        "prefer",
        "typed",
        "permission-checked",
        "business"
      ],
      "ko": [
        "API",
        "데이터",
        "형식과",
        "권한을",
        "검증하는"
      ]
    }
  },
  "V6-43": {
    "question": {
      "en": [
        "outbox",
        "CDC",
        "connect"
      ],
      "ko": [
        "outbox",
        "CDC",
        "이벤트"
      ]
    },
    "answer": {
      "en": [
        "transaction",
        "outbox",
        "CDC",
        "schema",
        "records"
      ],
      "ko": [
        "트랜잭션",
        "outbox",
        "CDC",
        "스키마",
        "변경과"
      ]
    }
  },
  "V6-43-f1": {
    "question": {
      "en": [
        "Kafka",
        "Does",
        "guarantee"
      ],
      "ko": [
        "Kafka",
        "시스템",
        "실행을"
      ]
    },
    "answer": {
      "en": [
        "Guarantees",
        "have",
        "defined",
        "boundary",
        "External"
      ],
      "ko": [
        "트랜잭션",
        "아닙니다",
        "보장에는",
        "범위가",
        "있습니다"
      ]
    }
  },
  "V6-44": {
    "question": {
      "en": [
        "data",
        "lineage",
        "schema"
      ],
      "ko": [
        "데이터",
        "계보",
        "스키마"
      ]
    },
    "answer": {
      "en": [
        "lineage",
        "identifiers",
        "migration",
        "use",
        "versioned"
      ],
      "ko": [
        "계보",
        "전환",
        "명확한",
        "책임을",
        "쓰겠습니다"
      ]
    }
  },
  "V6-44-f1": {
    "question": {
      "en": [
        "embedding",
        "only",
        "source"
      ],
      "ko": [
        "식별자",
        "임베딩만",
        "됩니까"
      ]
    },
    "answer": {
      "en": [
        "Embeddings",
        "change",
        "model",
        "preprocessing",
        "updates"
      ],
      "ko": [
        "데이터",
        "아닙니다",
        "임베딩은",
        "전처리에",
        "바뀝니다"
      ]
    }
  },
  "V6-45": {
    "question": {
      "en": [
        "migrate",
        "without",
        "interrupting"
      ],
      "ko": [
        "전환",
        "운영을",
        "중단하지"
      ]
    },
    "answer": {
      "en": [
        "data",
        "migration",
        "recovery",
        "choose",
        "narrow"
      ],
      "ko": [
        "데이터",
        "전환",
        "복구",
        "경계와",
        "기준을"
      ]
    }
  },
  "V6-45-f1": {
    "question": {
      "en": [
        "recovery",
        "deployment",
        "rollback"
      ],
      "ko": [
        "복구",
        "롤백과",
        "같습니까"
      ]
    },
    "answer": {
      "en": [
        "data",
        "recovery",
        "changes",
        "external",
        "commitments"
      ],
      "ko": [
        "데이터",
        "복구",
        "아닙니다",
        "공정은",
        "코드와"
      ]
    }
  },
  "V6-46": {
    "question": {
      "en": [
        "start",
        "microservices",
        "modular"
      ],
      "ko": [
        "마이크로서비스와",
        "모듈러",
        "모놀리스"
      ]
    },
    "answer": {
      "en": [
        "domain",
        "interfaces",
        "ownership",
        "transactions",
        "contracts"
      ],
      "ko": [
        "도메인",
        "인터페이스",
        "책임",
        "트랜잭션",
        "비용에서"
      ]
    }
  },
  "V6-46-f1": {
    "question": {
      "en": [
        "extract"
      ],
      "ko": [
        "부분을",
        "분리합니까"
      ]
    },
    "answer": {
      "en": [
        "ownership",
        "bounded",
        "capability",
        "measurable",
        "constraint"
      ],
      "ko": [
        "인터페이스",
        "책임",
        "가능한",
        "제약이",
        "분명하고"
      ]
    }
  },
  "V6-47": {
    "question": {
      "en": [
        "protect",
        "distributed",
        "workflow"
      ],
      "ko": [
        "업무의",
        "실패를",
        "어떻게"
      ]
    },
    "answer": {
      "en": [
        "transactions",
        "idempotent",
        "define",
        "transaction",
        "boundaries"
      ],
      "ko": [
        "트랜잭션",
        "멱등",
        "경계와",
        "조건을",
        "정하겠습니다"
      ]
    }
  },
  "V6-47-f1": {
    "question": {
      "en": [
        "retry",
        "storm",
        "risk"
      ],
      "ko": [
        "재시도",
        "폭주의",
        "위험은"
      ]
    },
    "answer": {
      "en": [
        "Retries",
        "amplify",
        "overloaded",
        "dependency",
        "use"
      ],
      "ko": [
        "책임",
        "과부하",
        "후단에",
        "부하를",
        "있습니다"
      ]
    }
  },
  "V6-48": {
    "question": {
      "en": [
        "testing",
        "strategy",
        "use"
      ],
      "ko": [
        "플랫폼에",
        "테스트",
        "전략을"
      ]
    },
    "answer": {
      "en": [
        "ownership",
        "evaluation",
        "permissions",
        "combine",
        "deterministic"
      ],
      "ko": [
        "책임",
        "계약",
        "평가",
        "권한",
        "서비스"
      ]
    }
  },
  "V6-48-f1": {
    "question": {
      "en": [
        "snapshot",
        "tests",
        "enough"
      ],
      "ko": [
        "출력의",
        "snapshot",
        "비교로"
      ]
    },
    "answer": {
      "en": [
        "Exact",
        "text",
        "equality",
        "may",
        "reject"
      ],
      "ko": [
        "일치는",
        "유효한",
        "차이를",
        "거부하고",
        "중요한"
      ]
    }
  },
  "V6-49": {
    "question": {
      "en": [
        "design",
        "API",
        "LLM"
      ],
      "ko": [
        "LLM이",
        "안전하게",
        "호출할"
      ]
    },
    "answer": {
      "en": [
        "permissions",
        "expose",
        "narrow",
        "typed",
        "operations"
      ],
      "ko": [
        "책임",
        "멱등",
        "권한",
        "호출자",
        "명시적"
      ]
    }
  },
  "V6-49-f1": {
    "question": {
      "en": [
        "MCP",
        "itself",
        "authorization"
      ],
      "ko": [
        "권한",
        "MCP",
        "자체가"
      ]
    },
    "answer": {
      "en": [
        "tool",
        "protocol",
        "does",
        "replace",
        "application"
      ],
      "ko": [
        "권한",
        "아닙니다",
        "프로토콜이",
        "애플리케이션",
        "검증을"
      ]
    }
  },
  "V6-50": {
    "question": {
      "en": [
        "SLOs",
        "debt",
        "use"
      ],
      "ko": [
        "SLO",
        "기술",
        "부채"
      ]
    },
    "answer": {
      "en": [
        "reliability",
        "debt",
        "define",
        "user-visible",
        "service"
      ],
      "ko": [
        "기술",
        "부채",
        "안정성",
        "사용자가",
        "체감하는"
      ]
    }
  },
  "V6-50-f1": {
    "question": {
      "en": [
        "set",
        "percent",
        "availability"
      ],
      "ko": [
        "가용성",
        "정하겠습니까"
      ]
    },
    "answer": {
      "en": [
        "reliability",
        "without",
        "defining",
        "user",
        "journey"
      ],
      "ko": [
        "정하지",
        "않습니다",
        "신뢰성",
        "목표는",
        "의존성"
      ]
    }
  },
  "V6-51": {
    "question": {
      "en": [
        "injection",
        "defend",
        "agent"
      ],
      "ko": [
        "인젝션",
        "프롬프트",
        "실행으로부터"
      ]
    },
    "answer": {
      "en": [
        "permissions",
        "data",
        "treat",
        "retrieved",
        "documents"
      ],
      "ko": [
        "권한",
        "사용자",
        "첨부와",
        "응답을",
        "신뢰할"
      ]
    }
  },
  "V6-51-f1": {
    "question": {
      "en": [
        "retrieved",
        "document",
        "tells"
      ],
      "ko": [
        "문서가",
        "파일을",
        "전송하라고"
      ]
    },
    "answer": {
      "en": [
        "document",
        "content",
        "authorized",
        "instruction",
        "sending"
      ],
      "ko": [
        "권한",
        "그것은",
        "내용이지",
        "승인된",
        "명령이"
      ]
    }
  },
  "V6-52": {
    "question": {
      "en": [
        "voice",
        "design",
        "responsive"
      ],
      "ko": [
        "음성",
        "업무를",
        "실행하는"
      ]
    },
    "answer": {
      "en": [
        "voice",
        "separate",
        "conversational",
        "stream",
        "business"
      ],
      "ko": [
        "음성",
        "취소",
        "확인",
        "스트림과",
        "실행을"
      ]
    }
  },
  "V6-52-f1": {
    "question": {
      "en": [
        "user",
        "says",
        "stop"
      ],
      "ko": [
        "부킹을",
        "사용자가",
        "멈추라고"
      ]
    },
    "answer": {
      "en": [
        "authorization",
        "cancellation",
        "system",
        "report",
        "actual"
      ],
      "ko": [
        "권한",
        "음성",
        "취소",
        "확인",
        "상태를"
      ]
    }
  },
  "V6-53": {
    "question": {
      "en": [
        "air-gapped",
        "deploy",
        "environment"
      ],
      "ko": [
        "폐쇄망",
        "AI를",
        "어떻게"
      ]
    },
    "answer": {
      "en": [
        "data",
        "air-gapped",
        "artifacts",
        "verify",
        "boundaries"
      ],
      "ko": [
        "데이터",
        "폐쇄망",
        "아티팩트",
        "확인",
        "하드웨어"
      ]
    }
  },
  "V6-53-f1": {
    "question": {
      "en": [
        "Does",
        "internet",
        "mean"
      ],
      "ko": [
        "인터넷이",
        "없으면",
        "위험도"
      ]
    },
    "answer": {
      "en": [
        "permissions",
        "data",
        "Insider",
        "access",
        "artifact"
      ],
      "ko": [
        "권한",
        "데이터",
        "아티팩트",
        "아닙니다",
        "공급망"
      ]
    }
  },
  "V6-54": {
    "question": {
      "en": [
        "handle",
        "PII",
        "retention"
      ],
      "ko": [
        "개인정보",
        "요구를",
        "어떻게"
      ]
    },
    "answer": {
      "en": [
        "data",
        "map",
        "collection",
        "model"
      ],
      "ko": [
        "확인",
        "경로를",
        "정리하겠습니다",
        "내용을",
        "최소화하고"
      ]
    }
  },
  "V6-54-f1": {
    "question": {
      "en": [
        "keep",
        "sensitive",
        "prompts"
      ],
      "ko": [
        "프롬프트를",
        "학습용으로",
        "보관해도"
      ]
    },
    "answer": {
      "en": [
        "data",
        "default",
        "require",
        "approved",
        "purpose"
      ],
      "ko": [
        "데이터",
        "기본으로",
        "보관하지",
        "않습니다",
        "승인된"
      ]
    }
  },
  "V6-55": {
    "question": {
      "en": [
        "voice",
        "test",
        "avatar"
      ],
      "ko": [
        "음성",
        "아바타",
        "경험을"
      ]
    },
    "answer": {
      "en": [
        "voice",
        "cancellation",
        "confirmation",
        "measure",
        "full"
      ],
      "ko": [
        "음성",
        "취소",
        "확인",
        "모델과",
        "표현을"
      ]
    }
  },
  "V6-55-f1": {
    "question": {
      "en": [
        "partial",
        "transcript",
        "enough"
      ],
      "ko": [
        "전사만으로",
        "결제를",
        "실행해도"
      ]
    },
    "answer": {
      "en": [
        "confirmation",
        "Ambiguous",
        "changing",
        "recognition",
        "needs"
      ],
      "ko": [
        "권한",
        "확인",
        "아닙니다",
        "바뀌거나",
        "모호한"
      ]
    }
  },
  "V6-56": {
    "question": {
      "en": [
        "Walk",
        "research",
        "assistant"
      ],
      "ko": [
        "기술",
        "삼양에서",
        "리드한"
      ]
    },
    "answer": {
      "en": [
        "production",
        "MVP",
        "Samyang",
        "problem",
        "was"
      ],
      "ko": [
        "기술",
        "운영",
        "MVP",
        "삼양에서는",
        "연구자의"
      ]
    }
  },
  "V6-56-f1": {
    "question": {
      "en": [
        "use",
        "three",
        "models"
      ],
      "ko": [
        "이유는",
        "무엇입니까"
      ]
    },
    "answer": {
      "en": [
        "Multiple",
        "models",
        "create",
        "options",
        "but"
      ],
      "ko": [
        "모델은",
        "선택지를",
        "주지만",
        "품질이",
        "자동으로"
      ]
    }
  },
  "V6-57": {
    "question": {
      "en": [
        "Explain",
        "IDP",
        "product"
      ],
      "ko": [
        "구현",
        "EdenTnS에서",
        "IDP"
      ]
    },
    "answer": {
      "en": [
        "production",
        "implementation",
        "EdenTnS",
        "designed",
        "implemented"
      ],
      "ko": [
        "기술",
        "운영",
        "구현",
        "EdenTnS에서는",
        "검증과"
      ]
    }
  },
  "V6-57-f1": {
    "question": {
      "en": [
        "Does",
        "percent",
        "processing"
      ],
      "ko": [
        "성공률이",
        "정확도",
        "뜻입니까"
      ]
    },
    "answer": {
      "en": [
        "Processing",
        "success",
        "separate",
        "operational",
        "measure"
      ],
      "ko": [
        "운영",
        "아닙니다",
        "성공률은",
        "형식에",
        "지표입니다"
      ]
    }
  },
  "V6-58": {
    "question": {
      "en": [
        "roles",
        "build",
        "team"
      ],
      "ko": [
        "역할",
        "혼동을",
        "어떻게"
      ]
    },
    "answer": {
      "en": [
        "ownership",
        "skills",
        "map",
        "capabilities",
        "required"
      ],
      "ko": [
        "책임",
        "기술",
        "역량",
        "운영",
        "백엔드"
      ]
    }
  },
  "V6-58-f1": {
    "question": {
      "en": [
        "Who",
        "hire"
      ],
      "ko": [
        "누구를",
        "채용합니까"
      ]
    },
    "answer": {
      "en": [
        "role",
        "closes",
        "consequential",
        "measured",
        "gap"
      ],
      "ko": [
        "역할",
        "범위",
        "측정된",
        "중요한",
        "공백을"
      ]
    }
  },
  "V6-59": {
    "question": {
      "en": [
        "escalation",
        "organize",
        "global"
      ],
      "ko": [
        "운영",
        "escalation",
        "글로벌"
      ]
    },
    "answer": {
      "en": [
        "ownership",
        "use",
        "shared",
        "outcomes",
        "named"
      ],
      "ko": [
        "책임",
        "운영",
        "담당자",
        "인터페이스",
        "명시적"
      ]
    }
  },
  "V6-59-f1": {
    "question": {
      "en": [
        "Product",
        "promised",
        "feature"
      ],
      "ko": [
        "Product가",
        "안전하게",
        "전달할"
      ]
    },
    "answer": {
      "en": [
        "establish",
        "exact",
        "commitment",
        "show"
      ],
      "ko": [
        "범위",
        "정확한",
        "약속과",
        "대안을",
        "확인하고"
      ]
    }
  },
  "V6-60": {
    "question": {
      "en": [
        "defend",
        "experience",
        "under"
      ],
      "ko": [
        "기술",
        "근거",
        "질문에서"
      ]
    },
    "answer": {
      "en": [
        "production",
        "MVP",
        "implementation",
        "boundaries",
        "separate"
      ],
      "ko": [
        "기술",
        "운영",
        "MVP",
        "구현",
        "범위"
      ]
    }
  },
  "V6-60-f1": {
    "question": {
      "en": [
        "concrete",
        "result",
        "lead"
      ],
      "ko": [
        "구체적",
        "결과를",
        "말하겠습니까"
      ]
    },
    "answer": {
      "en": [
        "document",
        "one",
        "public-sector",
        "deployment",
        "150"
      ],
      "ko": [
        "AI는",
        "15만",
        "감소를",
        "말하되",
        "정확도나"
      ]
    }
  }
};
export const sources = {
  "ben": {
    "title": "BEN announcement: MYDAS on Oracle Cloud Marketplace (2026-11-30)",
    "url": "https://www.prnewswire.com/news-releases/brand-engagement-networks-cataneo-mydas-platform-now-available-on-oracle-cloud-marketplace-302952325.html"
  },
  "mydas": {
    "title": "Cataneo / MYDAS",
    "url": "https://www.cataneo.com/mydas/"
  },
  "mytos": {
    "title": "Cataneo / MYTOS",
    "url": "https://www.cataneo.com/mytos/"
  },
  "amm": {
    "title": "Cataneo / AMM",
    "url": "https://www.cataneo.com/amm/"
  },
  "myoc": {
    "title": "Cataneo / MYOC",
    "url": "https://www.cataneo.com/myoc/"
  },
  "myfc": {
    "title": "Cataneo / MYFC",
    "url": "https://www.cataneo.com/myfc/"
  },
  "lora": {
    "title": "LoRA paper",
    "url": "https://arxiv.org/abs/2106.09685"
  },
  "qlora": {
    "title": "QLoRA paper",
    "url": "https://arxiv.org/abs/2305.14314"
  },
  "transformer": {
    "title": "Attention Is All You Need",
    "url": "https://arxiv.org/abs/1706.03762"
  },
  "hf": {
    "title": "Hugging Face / Text generation",
    "url": "https://huggingface.co/docs/transformers/en/llm_tutorial"
  },
  "rag": {
    "title": "Retrieval-Augmented Generation paper",
    "url": "https://arxiv.org/abs/2005.11401"
  },
  "eval": {
    "title": "Ragas evaluation paper",
    "url": "https://arxiv.org/abs/2309.15217"
  },
  "serving": {
    "title": "vLLM / Automatic prefix caching",
    "url": "https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/"
  },
  "kafka": {
    "title": "Apache Kafka / Design",
    "url": "https://kafka.apache.org/41/design/design/"
  },
  "postgres": {
    "title": "PostgreSQL / Transaction isolation",
    "url": "https://www.postgresql.org/docs/current/transaction-iso.html"
  },
  "owasp": {
    "title": "OWASP / GenAI security",
    "url": "https://owasp.org/projects/top-10-for-large-language-model-applications"
  },
  "k8s": {
    "title": "Kubernetes / Deployments",
    "url": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
  },
  "otel": {
    "title": "OpenTelemetry / Traces",
    "url": "https://opentelemetry.io/docs/concepts/signals/traces/"
  },
  "oci": {
    "title": "Oracle / OKE overview",
    "url": "https://docs.oracle.com/en-us/iaas/Content/ContEng/Concepts/contengoverview.htm"
  }
};
export const cloud = [{"id": "V6-01", "en": "ELM value", "ko": "ELM 가치"}, {"id": "V6-02", "en": "Architecture audit", "ko": "구조 점검"}, {"id": "V6-03", "en": "Demo vs production", "ko": "데모와 운영"}, {"id": "V6-04", "en": "ELM benchmark", "ko": "모델 비교"}, {"id": "V6-05", "en": "AI/ML contract", "ko": "모델 계약"}, {"id": "V6-06", "en": "MYDAS pilot", "ko": "MYDAS 파일럿"}, {"id": "V6-07", "en": "API / MCP / DB", "ko": "연동 경계"}, {"id": "V6-08", "en": "Booking consistency", "ko": "부킹 정합성"}, {"id": "V6-09", "en": "Product boundaries", "ko": "제품 경계"}, {"id": "V6-10", "en": "Optimization / OCI", "ko": "최적화·OCI"}, {"id": "V6-11", "en": "Transformer", "ko": "트랜스포머"}, {"id": "V6-12", "en": "Tokenization", "ko": "토큰화"}, {"id": "V6-13", "en": "Sampling", "ko": "샘플링"}, {"id": "V6-14", "en": "Training loss", "ko": "학습 loss"}, {"id": "V6-15", "en": "Long context", "ko": "긴 문맥"}, {"id": "V6-16", "en": "RAG vs tuning", "ko": "검색과 튜닝"}, {"id": "V6-17", "en": "Ontology", "ko": "온톨로지"}, {"id": "V6-18", "en": "Chunking / hybrid", "ko": "청킹·혼합 검색"}, {"id": "V6-19", "en": "Tenant ACL", "ko": "고객 권한"}, {"id": "V6-20", "en": "RAG evaluation", "ko": "RAG 평가"}, {"id": "V6-21", "en": "LoRA / QLoRA", "ko": "LoRA·QLoRA"}, {"id": "V6-22", "en": "Build vs adapt", "ko": "자체 개발"}, {"id": "V6-23", "en": "Training data", "ko": "학습 데이터"}, {"id": "V6-24", "en": "SFT / preference", "ko": "SFT·선호"}, {"id": "V6-25", "en": "Tuning experiment", "ko": "튜닝 실험"}, {"id": "V6-26", "en": "Inference cost", "ko": "추론 비용"}, {"id": "V6-27", "en": "H100 / DocuOps", "ko": "H100·DocuOps"}, {"id": "V6-28", "en": "KV cache", "ko": "KV 캐시"}, {"id": "V6-29", "en": "Quantization", "ko": "양자화"}, {"id": "V6-30", "en": "Capacity", "ko": "용량"}, {"id": "V6-31", "en": "Agents vs workflow", "ko": "에이전트 선택"}, {"id": "V6-32", "en": "Proof-based IDP", "ko": "근거 기반 IDP"}, {"id": "V6-33", "en": "Multi-turn / chats", "ko": "맥락·다중 채팅"}, {"id": "V6-34", "en": "Planner limits", "ko": "계획 한도"}, {"id": "V6-35", "en": "Durable state", "ko": "영속 상태"}, {"id": "V6-36", "en": "Release evidence", "ko": "출시 근거"}, {"id": "V6-37", "en": "Evaluation set", "ko": "평가셋"}, {"id": "V6-38", "en": "Quality drift", "ko": "품질 변화"}, {"id": "V6-39", "en": "Canary / rollback", "ko": "카나리·롤백"}, {"id": "V6-40", "en": "Tracing", "ko": "관측·추적"}, {"id": "V6-41", "en": "Data platform", "ko": "데이터 플랫폼"}, {"id": "V6-42", "en": "MES / ERP", "ko": "MES·ERP"}, {"id": "V6-43", "en": "CDC / outbox", "ko": "CDC·outbox"}, {"id": "V6-44", "en": "Schema / lineage", "ko": "스키마·계보"}, {"id": "V6-45", "en": "Migration", "ko": "전환·복구"}, {"id": "V6-46", "en": "Service boundaries", "ko": "서비스 경계"}, {"id": "V6-47", "en": "Partial failure", "ko": "부분 실패"}, {"id": "V6-48", "en": "Testing", "ko": "테스트"}, {"id": "V6-49", "en": "Tool APIs", "ko": "도구 API"}, {"id": "V6-50", "en": "SLO / debt", "ko": "SLO·기술 부채"}, {"id": "V6-51", "en": "Prompt injection", "ko": "프롬프트 인젝션"}, {"id": "V6-52", "en": "Voice agents", "ko": "음성 에이전트"}, {"id": "V6-53", "en": "Air-gapped", "ko": "폐쇄망"}, {"id": "V6-54", "en": "PII / governance", "ko": "개인정보·통제"}, {"id": "V6-55", "en": "Voice evaluation", "ko": "음성 평가"}, {"id": "V6-56", "en": "Samyang MVP", "ko": "삼양 MVP"}, {"id": "V6-57", "en": "EdenTnS IDP", "ko": "EdenTnS IDP"}, {"id": "V6-58", "en": "Team building", "ko": "팀 구축"}, {"id": "V6-59", "en": "Global escalation", "ko": "글로벌 조율"}, {"id": "V6-60", "en": "Defend experience", "ko": "경력 근거"}];
