// Candidate-supplied CEO summary and resume; recorded 2026-12-08. Not a verified transcript.
export const revisions = {
  "V6-108": {
    "questionEn": "How would you turn the Korea AI team into a delivery hub for BEN and Cataneo?",
    "questionKo": "한국 AI 팀을 BEN·Cataneo의 전달 허브로 어떻게 만들겠습니까?",
    "en": "I would begin with one revenue-relevant workflow and joint ownership with the product team that runs it. In the first two weeks, I would map the customer journey, existing automation, supported interfaces, data rights and the current baseline. My proposed first release would assist a bounded task inside the existing product, with evidence, permissions, operational telemetry and a clear support owner. A controlled pilot would measure completion, rework, adoption and cost per accepted outcome. Only after that would I expand write actions or reusable platform components. The Korea hub should multiply the product teams’ delivery capacity without becoming an unprioritized queue for every internal request.",
    "ko": "매출과 연결되는 업무 하나를 정하고 해당 제품 운영팀과 공동 책임을 세우겠습니다. 초기 2주에는 고객 여정·기존 자동화·지원 인터페이스·데이터 권리·현재 기준선을 확인합니다. 첫 출시 제안은 기존 제품 안의 제한된 업무를 근거·권한·운영 관측·지원 담당자와 함께 보조하는 기능입니다. 통제된 파일럿에서 완료율·재작업·실제 사용·수용된 결과당 비용을 측정하고 이후 쓰기 실행·공통 플랫폼을 확대하겠습니다. 한국 허브는 제품팀의 전달 역량을 높여야 하며 모든 내부 요청이 우선순위 없이 쌓이는 대기열이 되어서는 안 됩니다.",
    "followup": {
      "questionEn": "The CEO wants a visible result in two weeks. What do you promise?",
      "questionKo": "CEO가 2주 안에 가시적인 결과를 요구하면 무엇을 약속하겠습니까?",
      "en": "I would commit to a reviewed workflow map, baseline, interface-risk assessment and a bounded demonstration if access is available. A production commitment depends on verified contracts and acceptance gates. I would show a staged plan with named dependencies rather than turn a demo date into an unsupported revenue promise.",
      "ko": "접근 권한이 확보된다면 검토한 업무 지도·기준선·인터페이스 위험 평가·제한된 시연을 약속하겠습니다. 운영 일정은 검증된 계약·수용 기준에 따라 정하고, 데모 날짜를 근거 없는 매출 약속으로 바꾸지 않겠습니다."
    },
    "coachEn": "Lead with a measurable workflow, shared ownership and a thin first release.",
    "coachKo": "측정 가능한 업무·공동 책임·작은 첫 출시를 먼저 말하세요.",
    "refs": [
      "ceo-interview",
      "mydas",
      "mytos",
      "primer62"
    ]
  },
  "V6-02": {
    "questionEn": "What would your first 30, 60 and 90 days look like after the CEO conversation?",
    "questionKo": "CEO 대화 이후 첫 30·60·90일을 어떻게 계획하겠습니까?",
    "en": "My proposal is discovery, a measured pilot and a supported release, with gates rather than unconditional dates. By day 30, I would aim to agree on one workflow, its business owner, baseline, interface contracts and team capability map. By day 60, I would target a narrow integrated pilot with customer or operator feedback, evaluation and failure recovery. By day 90, I would seek a production decision based on adoption, quality, support load and unit cost, followed by a playbook for the next product. Access, staffing and legacy dependencies must be reviewed before turning those targets into commitments. For six months, the goal would be repeatable delivery and demonstrated business value, not a fixed count of AI features.",
    "ko": "조건 없는 날짜 약속보다 탐색·측정된 파일럿·지원 가능한 출시를 관문으로 나누겠습니다. 30일까지 업무 하나·사업 담당자·기준선·인터페이스 계약·팀 역량 지도를 합의하는 것이 제안 목표입니다. 60일까지 피드백·평가·실패 복구를 갖춘 좁은 연동 파일럿, 90일까지 실제 사용·품질·지원 부하·단위 비용에 따른 운영 결정을 목표로 하겠습니다. 접근·인력·레거시 의존성을 검토한 뒤 일정으로 확정해야 합니다. 6개월 목표는 AI 기능 수 자체보다 반복 가능한 전달과 검증된 사업 가치입니다.",
    "followup": {
      "questionEn": "What if there is no API documentation or clean architecture?",
      "questionKo": "API 문서나 정리된 아키텍처가 없다면요?",
      "en": "I would trace one representative workflow with the legacy owners, document observed contracts, and reproduce it in a sandbox. Missing documentation is a discovery cost; it does not justify bypassing authorization or writing directly into production tables.",
      "ko": "레거시 담당자와 대표 업무 하나를 추적해 관측한 계약을 문서화하고 샌드박스에서 재현하겠습니다. 문서 부족은 탐색 비용이지 권한 우회·운영 테이블 직접 쓰기의 근거가 아닙니다."
    },
    "coachEn": "Present a conditional execution plan, not a platform rewrite.",
    "coachKo": "조건부 실행 계획으로 설명하고 플랫폼 재구축부터 약속하지 마세요.",
    "refs": [
      "ceo-interview",
      "mydas",
      "aws-wellarchitected"
    ]
  },
  "V6-06": {
    "questionEn": "Which first AI use case would you choose for an established Cataneo product?",
    "questionKo": "기존 Cataneo 제품의 첫 AI 사례로 무엇을 선택하겠습니까?",
    "en": "I would compare a few observed pain points with the product owner before selecting one. A candidate is preparing a campaign brief or proposal from authorized documents and live product data, inside the operator’s current workflow. I would first check whether existing rules, search or automation already solve it. If language interpretation adds value, the assistant would produce cited drafts while the product keeps ownership of pricing, inventory and commitments. We would baseline preparation time, correction effort and completion, then test with a small operator group. This is a candidate design, not a claim that Cataneo currently exposes those exact APIs or lacks existing automation.",
    "ko": "제품 담당자와 실제 불편 몇 가지를 비교한 뒤 하나를 선택하겠습니다. 후보는 기존 운영 흐름 안에서 허용된 문서·현재 제품 데이터를 사용해 캠페인 브리프·제안서를 준비하는 일입니다. 먼저 기존 규칙·검색·자동화로 이미 해결되는지 확인합니다. 언어 해석이 가치를 더한다면 출처 있는 초안을 만들되 가격·재고·약속은 제품 원장이 담당하게 합니다. 준비 시간·수정 노력·완료율의 기준선을 정하고 소규모 운영자 그룹으로 검증하겠습니다. 정확한 API가 이미 있거나 기존 자동화가 없다고 주장하는 것은 아닙니다.",
    "followup": {
      "questionEn": "Why not start with autonomous advertising bidding?",
      "questionKo": "자율 광고 입찰부터 시작하지 않는 이유는 무엇입니까?",
      "en": "Bidding may require strict latency, budget and transaction guarantees. I would confirm the actual product path and isolate deterministic execution from language assistance. A useful low-risk workflow can establish data and integration quality before we extend authority.",
      "ko": "입찰에는 엄격한 지연·예산·거래 보장이 필요할 수 있습니다. 실제 제품 경로를 확인하고 결정적 실행과 언어 보조를 분리하겠습니다. 저위험 업무로 데이터·연동 품질을 입증한 뒤 권한을 확대할 수 있습니다."
    },
    "coachEn": "Discover a real pain point; do not assume that all existing automation needs an LLM.",
    "coachKo": "실제 불편을 찾고 기존 자동화 전체에 LLM이 필요하다고 가정하지 마세요.",
    "refs": [
      "ceo-interview",
      "mydas",
      "amm"
    ]
  },
  "V6-07": {
    "questionEn": "How would you integrate with a legacy media platform without clear API contracts?",
    "questionKo": "명확한 API 계약이 없는 레거시 미디어 플랫폼과 어떻게 연동하겠습니까?",
    "en": "I would work with the platform owners to map supported reads, writes, identities, entity versions, errors and recovery behavior. The contract should specify authorization, idempotency, rate limits, sandbox fixtures and who supports each failure. An adapter can expose a narrow typed interface while preserving the legacy system as the authority. MCP can present tools consistently, but it does not create business guarantees or replace the underlying API. If an approved read-only export is the only starting point, I would label its freshness and limitations. I would not infer private Cataneo interfaces from public product pages.",
    "ko": "플랫폼 담당자와 지원 조회·쓰기·신원·개체 버전·오류·복구 동작을 확인하겠습니다. 계약에는 권한·멱등·호출 제한·샌드박스 예제·실패 지원 담당자를 명시합니다. 어댑터로 좁은 타입 인터페이스를 제공하되 레거시 원장의 권위를 유지합니다. MCP는 도구 표현을 통일할 수 있지만 업무 보장을 만들거나 원 API를 대체하지 않습니다. 승인된 읽기 전용 내보내기만 가능하면 신선도·한계를 표시하고 시작하겠습니다. 공개 제품 페이지에서 비공개 Cataneo 인터페이스를 추정하지 않겠습니다.",
    "followup": {
      "questionEn": "Would direct database access be faster?",
      "questionKo": "직접 DB 접근이 더 빠르지 않습니까?",
      "en": "It may shorten a prototype while bypassing validation and support contracts. I would use it only within an explicitly approved read-only boundary where appropriate. Production writes belong to the authoritative business path or a reviewed integration contract.",
      "ko": "시제품은 빨라질 수 있지만 검증·지원 계약을 우회할 수 있습니다. 적절한 경우에도 명시적으로 승인된 읽기 경계에서만 사용하고 운영 쓰기는 권위 있는 업무 경로·검토된 연동 계약으로 처리하겠습니다."
    },
    "coachEn": "Whiteboard the contract and ownership boundary before naming middleware.",
    "coachKo": "미들웨어 이름보다 계약·담당 경계를 먼저 그리세요.",
    "refs": [
      "ceo-interview",
      "mydas",
      "mytos",
      "amm"
    ]
  },
  "V6-10": {
    "questionEn": "Cataneo already automates workflows. Where does an LLM add value?",
    "questionKo": "Cataneo가 이미 업무를 자동화하는데 LLM이 어디에 가치를 더합니까?",
    "en": "I would distinguish language uncertainty from deterministic business logic. An LLM can help interpret an unstructured request, find evidence, explain a result or prepare a draft. Pricing rules, inventory constraints, optimization and transaction commits should stay with the services or solvers that own them. I would compare the AI-assisted workflow against the current product, including a simpler search or rules baseline. If it does not reduce effort or improve an accepted outcome after operating cost and review, I would not add the LLM. Existing automated booking is not proof of an LLM requirement.",
    "ko": "언어의 불확실성과 결정적 업무 로직을 구분하겠습니다. LLM은 비정형 요청 해석·근거 탐색·결과 설명·초안 준비를 도울 수 있습니다. 가격 규칙·재고 제약·최적화·거래 커밋은 이를 담당하는 서비스·솔버에 남겨야 합니다. 현재 제품과 더 단순한 검색·규칙 기준선에 비교하고 운영 비용·검토까지 반영해 노력을 줄이거나 수용된 결과를 개선하지 못하면 LLM을 추가하지 않겠습니다. 기존 자동 예약이 LLM 필요성을 증명하지는 않습니다.",
    "followup": {
      "questionEn": "Would you put a chat model in a real-time bidding decision loop?",
      "questionKo": "실시간 입찰 결정 루프에 채팅 모델을 넣겠습니까?",
      "en": "Not by default. I would first establish latency and correctness constraints. Language assistance may belong before or after the critical loop, while bounded deterministic execution handles the actual decision.",
      "ko": "기본 선택은 아닙니다. 지연·정확성 제약을 먼저 확인하겠습니다. 언어 보조는 핵심 루프 전후에 두고 실제 결정은 제한된 결정적 실행이 담당할 수 있습니다."
    },
    "coachEn": "Explain the boundary between interpretation, optimization and transaction execution.",
    "coachKo": "해석·최적화·거래 실행의 경계를 설명하세요.",
    "refs": [
      "ceo-interview",
      "mydas",
      "amm"
    ]
  },
  "V6-03": {
    "questionEn": "How would you take an AI feature from demonstration to a supported commercial release?",
    "questionKo": "AI 기능을 데모에서 지원 가능한 상용 출시까지 어떻게 가져가겠습니까?",
    "en": "I would make each stage produce different evidence. Discovery establishes the operator problem and baseline. A prototype tests the riskiest assumption with controlled data. A pilot integrates into a real workflow with named users, bounded permissions and support. A release needs reproducible evaluation, rollback, ownership, onboarding and a cost model. Commercial readiness also needs a product owner who can explain the buying or adoption decision. I would review usage and support after launch; delivery is not complete when a demo runs. For a small team, a narrow supported capability is more valuable than several impressive but unowned prototypes.",
    "ko": "단계마다 다른 증거를 요구하겠습니다. 탐색에서는 운영자 문제·기준선을, 시제품에서는 통제된 데이터로 가장 위험한 가정을 검증합니다. 파일럿은 사용자·제한된 권한·지원 담당자가 있는 실제 업무에 연결합니다. 출시에는 재현 가능한 평가·롤백·담당·온보딩·비용 모델이 필요하며 제품 담당자가 구매·도입 이유도 설명할 수 있어야 합니다. 출시 후 사용·지원도 검토해야 하므로 데모 실행으로 전달이 끝나지 않습니다. 작은 팀에는 담당자가 없는 여러 시제품보다 좁고 지원 가능한 기능이 더 가치 있습니다.",
    "followup": {
      "questionEn": "The demo works. Why do we need more engineering?",
      "questionKo": "데모가 작동하는데 왜 추가 엔지니어링이 필요합니까?",
      "en": "A demo can hide permission failures, stale data, retries and support burden. I would demonstrate those failure paths and quantify the remaining release work instead of presenting an unexplained hardening phase.",
      "ko": "데모는 권한 오류·오래된 데이터·재시도·지원 부담을 숨길 수 있습니다. 막연히 안정화가 필요하다고 하지 않고 실패 경로를 시연하고 남은 출시 작업을 구체화하겠습니다."
    },
    "coachEn": "This directly addresses the commercialization gap reported in the CEO conversation.",
    "coachKo": "CEO 대화에서 언급된 상용화 경험의 공백에 직접 답하는 질문입니다.",
    "refs": [
      "ceo-interview",
      "aws-wellarchitected"
    ]
  },
  "V6-36": {
    "questionEn": "What evidence would justify releasing an AI feature into an acquired product?",
    "questionKo": "인수한 제품에 AI 기능을 출시하려면 어떤 증거가 필요합니까?",
    "en": "I would agree on a release scorecard with the product owner: successful task completion, critical errors, rework, real adoption, latency, support load and cost per accepted outcome. It should compare against the existing workflow and include permission failures, stale data, timeouts and recovery. A small pilot can validate safety and usability but may not prove a revenue uplift. I would make that evidence limit explicit. The release decision also needs an operating owner, customer communication and a tested rollback. I would stop or simplify a feature when the measured benefit does not justify its operating burden.",
    "ko": "제품 담당자와 성공적 과제 완료·중요 오류·재작업·실제 사용·지연·지원 부하·수용 결과당 비용으로 출시 기준을 합의하겠습니다. 기존 업무와 비교하고 권한 오류·오래된 데이터·시간 초과·복구를 포함해야 합니다. 소규모 파일럿은 안전·사용성을 검증할 수 있지만 매출 증가를 증명하지 못할 수 있으며 그 한계를 명시하겠습니다. 운영 담당·고객 안내·검증된 롤백도 필요합니다. 측정 이익이 운영 부담을 정당화하지 못하면 기능을 중단하거나 단순화하겠습니다.",
    "followup": {
      "questionEn": "Can an improvement in model accuracy be the business case?",
      "questionKo": "모델 정확도 개선을 사업 근거로 삼을 수 있습니까?",
      "en": "It is supporting evidence, not the whole case. I would connect the improvement to a user decision or workflow outcome, including added review and support cost.",
      "ko": "보조 증거이지 전체 근거는 아닙니다. 추가 검토·지원 비용을 포함해 사용자 판단·업무 성과로 연결해야 합니다."
    },
    "coachEn": "Use a release scorecard that Product and Operations can own with Engineering.",
    "coachKo": "제품·운영·엔지니어링이 공동 책임질 출시 기준을 사용하세요.",
    "refs": [
      "ceo-interview",
      "mlops",
      "aws-wellarchitected"
    ]
  },
  "V6-26": {
    "questionEn": "How would you prove the economics of an AI workflow?",
    "questionKo": "AI 업무 흐름의 경제성을 어떻게 입증하겠습니까?",
    "en": "I would measure the current workload, completion rate, time and error cost before proposing savings. The pilot should report accepted outcomes and real operating cost: inference, data work, integration, review, support and change management. Time released is useful capacity, but it is not automatically cash saved or revenue earned. I would separate measured results from assumptions and test sensitivity to usage and review rates. For example, cost per accepted outcome is more informative than cost per model call when many outputs need correction. I would recommend continuing, changing or stopping the use case using the agreed value threshold.",
    "ko": "절감액을 제안하기 전에 현재 업무량·완료율·시간·오류 비용을 측정하겠습니다. 파일럿은 수용된 결과와 추론·데이터 작업·연동·검토·지원·변화 관리까지 포함한 실제 운영 비용을 보고해야 합니다. 확보된 시간은 유용한 역량이지만 자동으로 현금 절감·매출이 되지는 않습니다. 실측과 가정을 분리하고 사용량·검토율의 민감도를 확인하겠습니다. 수정이 많은 경우 호출당 비용보다 수용 결과당 비용이 유용합니다. 합의한 가치 기준으로 지속·변경·중단을 권고하겠습니다.",
    "followup": {
      "questionEn": "The CEO wants fewer people. What reduction do you guarantee?",
      "questionKo": "CEO가 더 적은 인원을 원하면 어느 정도 감축을 보장하겠습니까?",
      "en": "I would not guarantee a headcount number before measuring workload and control requirements. I would commit to transparent productivity and quality evidence, then work with leadership on how released capacity is actually used.",
      "ko": "업무량·통제 요구를 측정하기 전에 인원 수를 보장하지 않겠습니다. 생산성·품질의 투명한 증거를 약속하고 확보된 역량을 실제로 어떻게 활용할지는 경영진과 결정하겠습니다."
    },
    "coachEn": "Distinguish productivity, capacity, cash saving and revenue.",
    "coachKo": "생산성·확보 역량·현금 절감·매출을 구분하세요.",
    "refs": [
      "ceo-interview",
      "aws-wellarchitected"
    ]
  },
  "V6-50": {
    "questionEn": "How would you prioritize AI requests across several acquired products?",
    "questionKo": "여러 인수 제품의 AI 요청을 어떻게 우선순위화하겠습니까?",
    "en": "I would use one visible intake with product sponsors, customer evidence and explicit ownership. Each request needs a baseline, expected value, integration readiness, risk, effort and ongoing support cost. A lightweight review selects the next small commitment; quarterly planning is useful, but a measured release should not wait for a large batch of work. I would cap work in progress and reserve agreed capacity for reliability. Product-specific adapters remain with their owners where possible, while the hub extracts shared capabilities only after repeated need is demonstrated. I would review outcomes and stop low-value work rather than protect a roadmap because it was announced.",
    "ko": "제품 후원자·고객 근거·명확한 담당자가 있는 공개된 단일 요청 창구를 쓰겠습니다. 요청마다 기준선·기대 가치·연동 준비도·위험·노력·지속 지원 비용을 요구합니다. 가벼운 검토로 다음 작은 약속을 정하고 분기 계획은 사용하되 측정된 출시는 큰 작업 묶음을 기다리지 않게 하겠습니다. 진행 중 작업을 제한하고 신뢰성 대응 용량을 합의해 남깁니다. 제품별 어댑터는 가능한 해당 담당자에게 두고 반복 수요가 입증된 부분만 허브 공통 역량으로 추출하겠습니다. 발표한 로드맵을 지키기 위해 저가치 작업을 지속하지 않겠습니다.",
    "followup": {
      "questionEn": "How do you respond when every business unit says its request is urgent?",
      "questionKo": "모든 사업부가 긴급하다고 하면 어떻게 하겠습니까?",
      "en": "I would separate incidents and contractual deadlines from preferences, show the opportunity cost and ask the accountable sponsor to resolve the business trade-off. The team should not silently accept incompatible commitments.",
      "ko": "사고·계약 기한과 선호를 구분하고 기회비용을 보여준 뒤 책임 있는 후원자가 사업 절충을 결정하게 하겠습니다. 팀이 양립하지 않는 약속을 조용히 모두 수용해서는 안 됩니다."
    },
    "coachEn": "Explain service intake, WIP limits and the decision owner.",
    "coachKo": "요청 접수·진행 작업 제한·의사결정 담당자를 설명하세요.",
    "refs": [
      "ceo-interview",
      "aws-wellarchitected"
    ],
    "extraFollowups": [
      {
        "questionEn": "Your current company stopped its AI expansion. Why would an acquired traditional business be different?",
        "questionKo": "현 회사도 AI 확장을 중단했는데 전통 기업을 인수한 BEN은 왜 다를까요?",
        "en": "I would not assume it is different merely because the company uses an AI label. I would validate a product sponsor, budget, access to real users, integration ownership and a reviewable commercial milestone. My reason for moving is to connect engineering to a sustained product strategy, not to criticize an established business for choosing its core market.",
        "ko": "AI라는 이름을 쓴다는 이유만으로 다르다고 가정하지 않겠습니다. 제품 후원자·예산·실제 사용자 접근·연동 담당·검토 가능한 상용 목표를 확인하겠습니다. 이직 이유는 기존 기업의 핵심 사업 선택을 비난하는 것이 아니라 엔지니어링을 지속적인 제품 전략에 연결하기 위해서입니다."
      }
    ]
  },
  "V6-57": {
    "questionEn": "Which hands-on delivery experience best prepares you to lead a small AI hub?",
    "questionKo": "소규모 AI 허브 리드에 가장 직접 연결되는 실무 전달 경험은 무엇입니까?",
    "en": "At EdenTnS, the core team had four people including me. I designed and implemented document AI workflows that connect intake, parsing, structured extraction, validation and customer systems. In the CEO interview I described roughly ten solutions developed over about six months; I would distinguish prototypes, tailored solutions and supported production deployments rather than call all ten independent products. One public-sector workflow handles roughly 100,000 to 150,000 documents per month and reduced review time by about 65 percent. My contribution is the connection between architecture, implementation and the customer’s next operational step. For BEN, I would apply that discipline to a narrower media workflow with clear evidence and support ownership.",
    "ko": "EdenTnS의 핵심 팀은 저를 포함해 4명이었습니다. 접수·파싱·구조화 추출·검증·고객 시스템을 연결하는 문서 AI 흐름을 직접 설계·구현했습니다. CEO 면접에서는 약 6개월간 약 10개 솔루션을 개발했다고 설명했으며, 이를 모두 독립적인 운영 제품이라고 부르지 않고 시제품·고객별 솔루션·지원 가능한 운영 배포를 구분하겠습니다. 특정 공공 부문 업무는 월 약 10만~15만 문서를 처리하고 검토 시간을 약 65% 줄였습니다. 제 기여는 설계·구현을 고객의 다음 운영 단계까지 연결한 것입니다. BEN에서도 좁은 미디어 업무에 근거·지원 책임을 갖추는 방식으로 적용하겠습니다.",
    "followup": {
      "questionEn": "Did you personally build every component, and does processing success equal accuracy?",
      "questionKo": "모든 구성요소를 혼자 구현했으며 처리 성공률이 정확도와 같은가요?",
      "en": "No. I would show my own architecture and implementation responsibilities separately from team output. Processing success, field accuracy and review-time reduction have different definitions; I would state the customer scope and measurement limits for each.",
      "ko": "아닙니다. 제 설계·구현 책임과 팀 전체 산출물을 분리해 설명하겠습니다. 처리 성공률·필드 정확도·검토 시간 감소는 다른 지표이며 각각의 고객 범위·측정 한계를 밝히겠습니다."
    },
    "coachEn": "Use an evidence-based STAR story: four-person team, your contribution, production scope and measured review effort.",
    "coachKo": "4명 팀·본인 기여·운영 범위·실측 검토 노력으로 STAR 사례를 말하세요.",
    "refs": [
      "ceo-interview",
      "candidate-resume"
    ],
    "extraFollowups": [
      {
        "questionEn": "Are ten solutions in six months evidence of a product business, or just one-off SI work?",
        "questionKo": "6개월에 솔루션 10개라는 것이 제품 사업의 증거인가요, 일회성 SI인가요?",
        "en": "The count alone does not prove a product business. I would classify the work by prototype, customer-specific delivery and maintained production capability, then show reuse, acceptance and support ownership. My strongest evidence is the specific document workflow I designed and implemented and its stated customer outcomes; I would not present every team deliverable as an independent commercial product.",
        "ko": "숫자만으로 제품 사업이 입증되지는 않습니다. 시제품·고객별 전달·지속 운영 역량으로 분류하고 재사용·수용·지원 담당을 보여주겠습니다. 가장 강한 증거는 제가 설계·구현한 특정 문서 업무와 명시한 고객 성과이며 모든 팀 산출물을 독립 상용 제품으로 표현하지 않겠습니다."
      }
    ]
  },
  "V6-58": {
    "questionEn": "How would you build a high-performing AI hub with fewer than ten specialists?",
    "questionKo": "10명 미만의 전문가로 고성과 AI 허브를 어떻게 만들겠습니까?",
    "en": "I would assess capabilities and delivery bottlenecks before assuming the existing team is weak or every role needs replacing. For the first workflow, I would name owners for product integration, AI evaluation, delivery reliability and customer acceptance. One person may cover several roles, but each critical area needs review and backup. I would pair specialists with experienced product engineers, establish contract tests and a lightweight release checklist, and limit concurrent projects. Hiring follows demonstrated gaps. I would use AI coding tools with review, tests and security boundaries; generated code does not remove the need for domain understanding or production accountability.",
    "ko": "기존 팀이 약하다거나 모든 역할을 교체해야 한다고 가정하기 전에 역량·전달 병목을 평가하겠습니다. 첫 업무에서 제품 연동·AI 평가·전달 신뢰성·고객 수용의 담당자를 정합니다. 한 사람이 여러 역할을 맡을 수 있지만 중요 영역에는 검토·대체 담당이 있어야 합니다. 전문가와 경험 있는 제품 엔지니어를 짝짓고 계약 테스트·가벼운 출시 점검을 만들며 동시 프로젝트를 제한하겠습니다. 채용은 확인된 격차에 따라 결정합니다. AI 코딩 도구도 검토·시험·보안 경계 안에서 사용하며 생성 코드가 도메인 이해·운영 책임을 없애지는 않습니다.",
    "followup": {
      "questionEn": "You led a broader organization of about 200. Can you still work hands-on?",
      "questionKo": "약 200명 규모 조직 경험이 있는데 지금도 직접 구현할 수 있습니까?",
      "en": "Yes, and I would use EdenTnS as the recent example, not present 200 people as my direct software reports. The VNTG number refers to the broader cross-functional organization. I would discuss the specific code, architecture and review responsibilities I owned in the four-person core team.",
      "ko": "그렇습니다. 최근 사례로 EdenTnS를 들고 200명이 모두 제 직속 소프트웨어 개발자였다고 표현하지 않겠습니다. VNTG 수치는 더 넓은 기능 간 조직을 뜻합니다. 4명 핵심 팀에서 제가 담당한 코드·설계·검토 범위를 구체적으로 설명하겠습니다."
    },
    "coachEn": "Combine hands-on credibility with coaching and ownership; avoid criticizing the current team.",
    "coachKo": "실무 신뢰·코칭·담당 경계를 함께 보여주고 기존 팀을 평가절하하지 마세요.",
    "refs": [
      "ceo-interview",
      "aws-wellarchitected",
      "candidate-resume"
    ],
    "extraFollowups": [
      {
        "questionEn": "Would you replace the existing AI specialists because they lack legacy integration experience?",
        "questionKo": "기존 AI 전문가에게 레거시 연동 경험이 부족하면 교체하겠습니까?",
        "en": "Not on that description alone. I would observe delivery, identify strengths and pair AI specialists with product and integration owners. Targeted coaching, contract tests and experienced review may close the gap more effectively than broad replacement. Any staffing decision needs actual performance and capability evidence.",
        "ko": "그 설명만으로 교체하지 않겠습니다. 전달 과정을 관찰해 강점을 찾고 AI 전문가를 제품·연동 담당자와 짝짓겠습니다. 구체적인 코칭·계약 테스트·경험 있는 검토로 격차를 더 효과적으로 메울 수 있습니다. 인력 결정에는 실제 성과·역량의 증거가 필요합니다."
      }
    ]
  },
  "V6-59": {
    "questionEn": "How would Korea and Cataneo work together without creating a consulting bottleneck?",
    "questionKo": "한국 팀과 Cataneo가 컨설팅 병목 없이 어떻게 협업하게 하겠습니까?",
    "en": "I would agree on a shared outcome and name a product sponsor, integration owner and operating owner on both sides. The hub would offer a small service catalogue: discovery, reusable evaluation or integration components, and supported delivery. Requests enter one prioritized backlog with agreed acceptance and handoff criteria. Across time zones, interface decisions, test fixtures and concise written handoffs reduce waiting. Severity, incident command and update times are agreed before launch. At CDNetworks, I coordinated Korean security/infrastructure, China-based development and Quantil product teams. I would apply that cross-time-zone delivery discipline here.",
    "ko": "공동 성과를 합의하고 양쪽의 제품 후원자·연동 담당자·운영 담당자를 지정하겠습니다. 허브의 서비스는 탐색·공통 평가/연동 구성요소·지원 가능한 전달처럼 작고 명확하게 정의합니다. 요청은 수용·인계 기준이 있는 우선순위 백로그로 받습니다. 시간대 차이는 인터페이스 결정·시험 예제·간결한 서면 인계로 줄이고 출시 전에 심각도·대응 책임·업데이트 시점을 합의합니다. CDNetworks에서는 한국 보안·인프라, 중국 개발, Quantil 제품팀을 조율했습니다. 그 시간대 간 전달 원칙을 여기에 적용하겠습니다.",
    "followup": {
      "questionEn": "Who owns a production defect after the hub hands over a feature?",
      "questionKo": "허브가 기능을 인계한 뒤 운영 결함은 누가 책임집니까?",
      "en": "The ownership must be agreed before release. I would document incident routing, service boundaries and a support transition, while retaining an explicit escalation path for shared AI components. A handoff is not permission to abandon the customer.",
      "ko": "출시 전에 합의해야 합니다. 사고 전달·서비스 경계·지원 전환을 문서화하고 공통 AI 구성요소에는 명시적 에스컬레이션 경로를 남기겠습니다. 인계가 고객을 방치할 권한은 아닙니다."
    },
    "coachEn": "Show joint product ownership, an intake contract, handoffs and escalation.",
    "coachKo": "공동 제품 책임·요청 계약·인계·에스컬레이션을 보여주세요.",
    "refs": [
      "ceo-interview",
      "aws-wellarchitected",
      "candidate-resume"
    ],
    "extraFollowups": [
      {
        "questionEn": "How much of this role should be direct customer work versus internal enablement?",
        "questionKo": "이 역할의 직접 고객 업무와 내부 enablement 비중은 어느 정도여야 합니까?",
        "en": "I would agree that allocation with the CEO and product owners rather than invent a percentage. Discovery and acceptance need direct user contact, while reusable components, coaching and support need protected delivery capacity. I would ask about expected billable work, presales, incident support and internal product work, then make the allocation visible and revisit it against outcomes.",
        "ko": "임의의 비율을 만들기보다 CEO·제품 담당자와 합의하겠습니다. 탐색·수용에는 직접 사용자 접점이 필요하고 공통 구성요소·코칭·지원에는 보호된 전달 용량이 필요합니다. 유상 업무·프리세일즈·사고 지원·내부 제품 업무의 기대치를 묻고 배분을 공개하며 성과에 따라 재검토하겠습니다."
      }
    ]
  },
  "V6-80": {
    "questionEn": "How would you win adoption for AI in a traditional media workflow?",
    "questionKo": "전통적인 미디어 업무에서 AI 도입과 실제 사용을 어떻게 이끌겠습니까?",
    "en": "I would observe operators doing the current job and involve a few respected users in selecting the first problem. The assistant should fit the current workflow, expose its evidence and let users correct or reject suggestions. I would measure adoption by actual repeated use and successful task completion, not training attendance or feature availability. A pilot would compare time, rework and critical errors against the existing process, with clear support and a manual fallback. Where a larger controlled experiment is appropriate, I would define assignment and stopping rules in advance. The goal is earned trust and a better workflow, not forcing a chat interface onto every user.",
    "ko": "운영자의 현재 업무를 관찰하고 신뢰받는 사용자 몇 명을 첫 문제 선정에 참여시키겠습니다. 어시스턴트는 현재 흐름에 맞고 근거를 보여주며 제안을 수정·거절할 수 있어야 합니다. 도입률은 교육 참석·기능 제공이 아니라 반복 사용·성공적 과제 완료로 측정합니다. 파일럿에서는 기존 절차 대비 시간·재작업·중요 오류를 비교하고 지원·수동 대안을 명확히 합니다. 더 큰 통제 실험이 적절하면 배정·중단 규칙을 미리 정하겠습니다. 목표는 모든 사용자에게 채팅창을 강요하는 것이 아니라 신뢰·업무 개선을 얻는 것입니다.",
    "followup": {
      "questionEn": "What if employees resist because they expect job cuts?",
      "questionKo": "직원들이 감원을 예상해 저항하면 어떻게 하겠습니까?",
      "en": "I would not make employment promises outside my authority. I would clarify the pilot’s scope with leadership, involve users in evaluating the change and report actual benefits and workload effects transparently.",
      "ko": "제 권한 밖의 고용 약속을 하지 않겠습니다. 경영진과 파일럿 범위를 명확히 하고 사용자를 변화 평가에 참여시키며 실제 이익·업무 영향을 투명하게 보고하겠습니다."
    },
    "coachEn": "Change management, workflow fit and human review are engineering delivery concerns.",
    "coachKo": "변화 관리·업무 적합성·사람 검토도 엔지니어링 전달의 일부입니다.",
    "refs": [
      "ceo-interview",
      "mlops"
    ]
  },
  "V6-42": {
    "questionEn": "How does your API-first MES experience transfer to Cataneo integration?",
    "questionKo": "API-first MES 경험을 Cataneo 연동에 어떻게 적용하겠습니까?",
    "en": "At VNTG, I worked on modernizing an existing .NET MES through API-first boundaries. The transferable lesson is to understand the process and preserve the system of record while exposing a controlled integration surface. For Cataneo, I would first learn the media workflow with its owners, then map identities, entities, state transitions and business rules. I would start with a narrow read path and add writes only through validated contracts with idempotency, audit and recovery. Manufacturing and media have different semantics, so I would transfer the integration discipline rather than claim the domains are identical or promise a rewrite before discovery.",
    "ko": "VNTG에서는 기존 .NET MES를 API-first 경계로 현대화하는 작업을 했습니다. 전이할 수 있는 교훈은 업무를 이해하고 원장을 유지하면서 통제된 연동 표면을 제공하는 것입니다. Cataneo에서는 담당자와 미디어 업무를 먼저 배우고 신원·개체·상태 전이·업무 규칙을 그리겠습니다. 좁은 조회부터 시작하고 쓰기는 멱등·감사·복구를 갖춘 검증 계약으로만 추가합니다. 제조·미디어의 의미는 다르므로 도메인이 같다고 주장하거나 탐색 전에 재구축을 약속하지 않고 연동 원칙을 적용하겠습니다.",
    "followup": {
      "questionEn": "Would you replace the legacy platform to make AI integration easier?",
      "questionKo": "AI 연동을 쉽게 하려고 레거시 플랫폼을 교체하겠습니까?",
      "en": "Not without evidence that an incremental adapter cannot meet the requirement. I would compare migration risk, customer disruption and support cost with the value of replacement.",
      "ko": "점진적 어댑터가 요구를 충족할 수 없다는 증거 없이 교체하지 않겠습니다. 전환 위험·고객 중단·지원 비용과 교체 가치를 비교하겠습니다."
    },
    "coachEn": "Use your .NET MES story as proof of integration discipline, not as proof of media expertise.",
    "coachKo": ".NET MES 경험은 연동 원칙의 증거로 쓰고 미디어 전문성의 증거로 과장하지 마세요.",
    "refs": [
      "ceo-interview",
      "mydas",
      "mytos",
      "debezium",
      "candidate-resume"
    ]
  },
  "V6-16": {
    "questionEn": "When would the Korea hub use rules, RAG, fine-tuning or agents?",
    "questionKo": "한국 허브는 언제 규칙·RAG·파인튜닝·에이전트를 선택해야 합니까?",
    "en": "I would classify the failure before choosing a technique. Stable business rules belong in software. Missing current facts call for an authoritative read or permission-filtered retrieval. Repeatable behavior or format gaps may justify an evaluated fine-tuning experiment. Variable planning may justify an agent only if it beats a bounded workflow on accepted outcomes, cost and failure recovery. The hub should share evaluation and safe integration components without forcing every product onto one model or framework. I would start with the simplest maintainable baseline and add model complexity only when measured evidence supports it.",
    "ko": "기법보다 실패 원인을 먼저 분류하겠습니다. 안정적인 업무 규칙은 소프트웨어에, 최신 사실 누락은 원장 조회·권한 필터 검색에 맡깁니다. 반복적인 행동·형식 격차는 평가된 파인튜닝 실험의 근거가 될 수 있습니다. 가변 계획은 에이전트가 제한된 흐름보다 수용 결과·비용·실패 복구에서 나을 때만 도입합니다. 허브는 평가·안전한 연동 구성요소를 공유하되 모든 제품에 하나의 모델·프레임워크를 강제하지 않아야 합니다. 가장 단순하고 유지 가능한 기준선에서 시작해 측정 증거가 있을 때 복잡성을 더하겠습니다.",
    "followup": {
      "questionEn": "If everyone asks for an agent, would you standardize on a multi-agent platform?",
      "questionKo": "모두 에이전트를 원하면 멀티에이전트 플랫폼으로 표준화하겠습니까?",
      "en": "Not before testing the actual workflows. I would standardize contracts, permissions and evaluation first; agent topology is an implementation choice, not the business objective.",
      "ko": "실제 업무를 시험하기 전에는 하지 않겠습니다. 계약·권한·평가부터 표준화하고 에이전트 토폴로지는 사업 목표가 아닌 구현 선택으로 다루겠습니다."
    },
    "coachEn": "The strongest technical answer may be a smaller, safer solution.",
    "coachKo": "더 작고 안전한 해결책이 가장 강한 기술 답변일 수 있습니다.",
    "refs": [
      "ceo-interview",
      "ragpaper62",
      "sft",
      "owasp"
    ]
  },
  "V6-22": {
    "questionEn": "Would you prioritize building an in-house LLM for BEN now?",
    "questionKo": "지금 BEN에서 자체 LLM 구축을 최우선으로 하겠습니까?",
    "en": "Based on the priorities described in the CEO conversation, I would first establish the product workflow, integration and measurable value. I would inspect what ELM actually provides and compare the current stack with simpler alternatives before recommending new training. An in-house model needs a concrete advantage in quality, control, deployment or economics, plus rights-cleared data and a team able to operate it. Adapting an existing model may be enough; retrieval or a deterministic service may solve the issue without training. I would present a measured build, adapt or buy decision and its opportunity cost against commercial delivery.",
    "ko": "CEO 대화의 우선순위를 기준으로 먼저 제품 업무·연동·측정 가능한 가치를 확립하겠습니다. 새 학습을 권고하기 전에 ELM이 실제 제공하는 역량을 확인하고 현재 스택과 단순한 대안을 비교합니다. 자체 모델에는 품질·통제·배포·경제성의 구체적 이점, 권리가 확인된 데이터, 운영 가능한 팀이 필요합니다. 기존 모델 조정이면 충분하거나 검색·결정적 서비스로 학습 없이 해결될 수 있습니다. 상용 전달의 기회비용과 함께 구축·조정·구매 결정을 실측으로 제시하겠습니다.",
    "followup": {
      "questionEn": "How do you show AI depth without claiming research you did not do?",
      "questionKo": "수행하지 않은 연구를 주장하지 않고 AI 깊이를 어떻게 보여주겠습니까?",
      "en": "I would explain the data, objective, evaluation, memory and serving trade-offs, then distinguish the experiment I propose from the production work I have actually owned. Technical judgment is more useful than inventing a training run.",
      "ko": "데이터·목적함수·평가·메모리·서빙 절충을 설명하고 제안 실험과 실제 담당한 운영 업무를 구분하겠습니다. 학습 수행 이력을 만드는 것보다 기술 판단을 보여주는 편이 유용합니다."
    },
    "coachEn": "Keep fine-tuning depth available, but justify it against the delivery bottleneck.",
    "coachKo": "파인튜닝 깊이를 준비하되 전달 병목에 비춰 필요성을 설명하세요.",
    "refs": [
      "ceo-interview",
      "lora62",
      "qlora62"
    ]
  },
  "V6-01": {
    "questionEn": "How would you position ELM within the CEO’s product-integration strategy?",
    "questionKo": "CEO의 제품 연동 전략에서 ELM의 역할을 어떻게 설명하겠습니까?",
    "en": "I would treat ELM as a capability to investigate within a complete customer workflow, not assume it must become a standalone model business. The engineering question is what it contributes to interpretation, interaction or reliable task completion when connected to a product such as Cataneo. I would verify which model, retrieval, speech and governance components BEN owns, how they are deployed and what the evaluation shows. If a smaller component or external model meets the need better, the decision should follow customer value, control and operating economics. The interview summary does not establish ELM’s internal architecture.",
    "ko": "ELM을 반드시 독립 모델 사업으로 만들어야 한다고 가정하지 않고 전체 고객 업무 안에서 확인할 역량으로 보겠습니다. 엔지니어링 관점에서는 Cataneo 같은 제품에 연결했을 때 해석·상호작용·신뢰할 수 있는 과제 완료에 무엇을 더하는지가 핵심입니다. BEN이 보유한 모델·검색·음성·거버넌스 구성요소, 배포 방식, 평가 결과를 확인하겠습니다. 더 작은 구성요소·외부 모델이 적합하면 고객 가치·통제·운영 경제성에 따라 선택해야 합니다. 면접 요약은 ELM 내부 구조를 입증하지 않습니다.",
    "followup": {
      "questionEn": "Does the CEO discussion prove that ELM should be abandoned?",
      "questionKo": "CEO 대화로 ELM을 포기해야 한다고 단정할 수 있습니까?",
      "en": "No. It suggests a business priority, not a completed technical assessment. I would inspect the assets and evidence with the team before deciding what to reuse, improve or retire.",
      "ko": "아닙니다. 사업 우선순위를 시사할 뿐 기술 평가가 완료된 것은 아닙니다. 팀과 자산·증거를 확인한 뒤 재사용·개선·종료를 결정하겠습니다."
    },
    "coachEn": "Connect technical assets to business delivery without pre-judging the team or model.",
    "coachKo": "팀·모델을 미리 단정하지 않고 기술 자산을 사업 전달에 연결하세요.",
    "refs": [
      "ceo-interview",
      "ben"
    ]
  }
};
