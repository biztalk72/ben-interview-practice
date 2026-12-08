# BEN V6.0 · CEO-informed technical interview · KO / EN

Updated 2026-12-08. Candidate-supplied CEO summary plus supplied resume; not a verified transcript. 100 cards, 25 priorities, 17 revised main Q&As and four additional pressure follow-ups.

[CEO debrief and preparation direction](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html)

## 1. How would you turn the Korea AI team into a delivery hub for BEN and Cataneo? (V6-108 · CEO priority 1)

I would begin with one revenue-relevant workflow and joint ownership with the product team that runs it. In the first two weeks, I would map the customer journey, existing automation, supported interfaces, data rights and the current baseline. My proposed first release would assist a bounded task inside the existing product, with evidence, permissions, operational telemetry and a clear support owner. A controlled pilot would measure completion, rework, adoption and cost per accepted outcome. Only after that would I expand write actions or reusable platform components. The Korea hub should multiply the product teams’ delivery capacity without becoming an unprioritized queue for every internal request.

**한국 AI 팀을 BEN·Cataneo의 전달 허브로 어떻게 만들겠습니까?**

매출과 연결되는 업무 하나를 정하고 해당 제품 운영팀과 공동 책임을 세우겠습니다. 초기 2주에는 고객 여정·기존 자동화·지원 인터페이스·데이터 권리·현재 기준선을 확인합니다. 첫 출시 제안은 기존 제품 안의 제한된 업무를 근거·권한·운영 관측·지원 담당자와 함께 보조하는 기능입니다. 통제된 파일럿에서 완료율·재작업·실제 사용·수용된 결과당 비용을 측정하고 이후 쓰기 실행·공통 플랫폼을 확대하겠습니다. 한국 허브는 제품팀의 전달 역량을 높여야 하며 모든 내부 요청이 우선순위 없이 쌓이는 대기열이 되어서는 안 됩니다.

![Reference schematic](../cue/v6/diagrams/V6-108.svg)

### Follow-up 1: The CEO wants a visible result in two weeks. What do you promise?

I would commit to a reviewed workflow map, baseline, interface-risk assessment and a bounded demonstration if access is available. A production commitment depends on verified contracts and acceptance gates. I would show a staged plan with named dependencies rather than turn a demo date into an unsupported revenue promise.

**CEO가 2주 안에 가시적인 결과를 요구하면 무엇을 약속하겠습니까?**

접근 권한이 확보된다면 검토한 업무 지도·기준선·인터페이스 위험 평가·제한된 시연을 약속하겠습니다. 운영 일정은 검증된 계약·수용 기준에 따라 정하고, 데모 날짜를 근거 없는 매출 약속으로 바꾸지 않겠습니다.

**Design notes / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.
- Lead with a measurable workflow, shared ownership and a thin first release.
  측정 가능한 업무·공동 책임·작은 첫 출시를 먼저 말하세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Cataneo / MYDAS](https://www.cataneo.com/mydas/), [Cataneo / MYTOS](https://www.cataneo.com/mytos/), [System Design Primer · conceptual reference](https://github.com/donnemartin/system-design-primer)

## 2. What would your first 30, 60 and 90 days look like after the CEO conversation? (V6-02 · CEO priority 2)

My proposal is discovery, a measured pilot and a supported release, with gates rather than unconditional dates. By day 30, I would aim to agree on one workflow, its business owner, baseline, interface contracts and team capability map. By day 60, I would target a narrow integrated pilot with customer or operator feedback, evaluation and failure recovery. By day 90, I would seek a production decision based on adoption, quality, support load and unit cost, followed by a playbook for the next product. Access, staffing and legacy dependencies must be reviewed before turning those targets into commitments. For six months, the goal would be repeatable delivery and demonstrated business value, not a fixed count of AI features.

**CEO 대화 이후 첫 30·60·90일을 어떻게 계획하겠습니까?**

조건 없는 날짜 약속보다 탐색·측정된 파일럿·지원 가능한 출시를 관문으로 나누겠습니다. 30일까지 업무 하나·사업 담당자·기준선·인터페이스 계약·팀 역량 지도를 합의하는 것이 제안 목표입니다. 60일까지 피드백·평가·실패 복구를 갖춘 좁은 연동 파일럿, 90일까지 실제 사용·품질·지원 부하·단위 비용에 따른 운영 결정을 목표로 하겠습니다. 접근·인력·레거시 의존성을 검토한 뒤 일정으로 확정해야 합니다. 6개월 목표는 AI 기능 수 자체보다 반복 가능한 전달과 검증된 사업 가치입니다.

![Reference schematic](../cue/v6/diagrams/V6-02.svg)

### Follow-up 1: What if there is no API documentation or clean architecture?

I would trace one representative workflow with the legacy owners, document observed contracts, and reproduce it in a sandbox. Missing documentation is a discovery cost; it does not justify bypassing authorization or writing directly into production tables.

**API 문서나 정리된 아키텍처가 없다면요?**

레거시 담당자와 대표 업무 하나를 추적해 관측한 계약을 문서화하고 샌드박스에서 재현하겠습니다. 문서 부족은 탐색 비용이지 권한 우회·운영 테이블 직접 쓰기의 근거가 아닙니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect enterprise product and production-AI experience; verify ELM internals and current contracts.
  기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.
- Present a conditional execution plan, not a platform rewrite.
  조건부 실행 계획으로 설명하고 플랫폼 재구축부터 약속하지 마세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Cataneo / MYDAS](https://www.cataneo.com/mydas/), [AWS · Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)

## 3. Which first AI use case would you choose for an established Cataneo product? (V6-06 · CEO priority 3)

I would compare a few observed pain points with the product owner before selecting one. A candidate is preparing a campaign brief or proposal from authorized documents and live product data, inside the operator’s current workflow. I would first check whether existing rules, search or automation already solve it. If language interpretation adds value, the assistant would produce cited drafts while the product keeps ownership of pricing, inventory and commitments. We would baseline preparation time, correction effort and completion, then test with a small operator group. This is a candidate design, not a claim that Cataneo currently exposes those exact APIs or lacks existing automation.

**기존 Cataneo 제품의 첫 AI 사례로 무엇을 선택하겠습니까?**

제품 담당자와 실제 불편 몇 가지를 비교한 뒤 하나를 선택하겠습니다. 후보는 기존 운영 흐름 안에서 허용된 문서·현재 제품 데이터를 사용해 캠페인 브리프·제안서를 준비하는 일입니다. 먼저 기존 규칙·검색·자동화로 이미 해결되는지 확인합니다. 언어 해석이 가치를 더한다면 출처 있는 초안을 만들되 가격·재고·약속은 제품 원장이 담당하게 합니다. 준비 시간·수정 노력·완료율의 기준선을 정하고 소규모 운영자 그룹으로 검증하겠습니다. 정확한 API가 이미 있거나 기존 자동화가 없다고 주장하는 것은 아닙니다.

![Reference schematic](../cue/v6/diagrams/V6-06.svg)

### Follow-up 1: Why not start with autonomous advertising bidding?

Bidding may require strict latency, budget and transaction guarantees. I would confirm the actual product path and isolate deterministic execution from language assistance. A useful low-risk workflow can establish data and integration quality before we extend authority.

**자율 광고 입찰부터 시작하지 않는 이유는 무엇입니까?**

입찰에는 엄격한 지연·예산·거래 보장이 필요할 수 있습니다. 실제 제품 경로를 확인하고 결정적 실행과 언어 보조를 분리하겠습니다. 저위험 업무로 데이터·연동 품질을 입증한 뒤 권한을 확대할 수 있습니다.

**Design notes / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.
- Discover a real pain point; do not assume that all existing automation needs an LLM.
  실제 불편을 찾고 기존 자동화 전체에 LLM이 필요하다고 가정하지 마세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Cataneo / MYDAS](https://www.cataneo.com/mydas/), [Cataneo / AMM](https://www.cataneo.com/amm/)

## 4. How would you integrate with a legacy media platform without clear API contracts? (V6-07 · CEO priority 4)

I would work with the platform owners to map supported reads, writes, identities, entity versions, errors and recovery behavior. The contract should specify authorization, idempotency, rate limits, sandbox fixtures and who supports each failure. An adapter can expose a narrow typed interface while preserving the legacy system as the authority. MCP can present tools consistently, but it does not create business guarantees or replace the underlying API. If an approved read-only export is the only starting point, I would label its freshness and limitations. I would not infer private Cataneo interfaces from public product pages.

**명확한 API 계약이 없는 레거시 미디어 플랫폼과 어떻게 연동하겠습니까?**

플랫폼 담당자와 지원 조회·쓰기·신원·개체 버전·오류·복구 동작을 확인하겠습니다. 계약에는 권한·멱등·호출 제한·샌드박스 예제·실패 지원 담당자를 명시합니다. 어댑터로 좁은 타입 인터페이스를 제공하되 레거시 원장의 권위를 유지합니다. MCP는 도구 표현을 통일할 수 있지만 업무 보장을 만들거나 원 API를 대체하지 않습니다. 승인된 읽기 전용 내보내기만 가능하면 신선도·한계를 표시하고 시작하겠습니다. 공개 제품 페이지에서 비공개 Cataneo 인터페이스를 추정하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-07.svg)

### Follow-up 1: Would direct database access be faster?

It may shorten a prototype while bypassing validation and support contracts. I would use it only within an explicitly approved read-only boundary where appropriate. Production writes belong to the authoritative business path or a reviewed integration contract.

**직접 DB 접근이 더 빠르지 않습니까?**

시제품은 빨라질 수 있지만 검증·지원 계약을 우회할 수 있습니다. 적절한 경우에도 명시적으로 승인된 읽기 경계에서만 사용하고 운영 쓰기는 권위 있는 업무 경로·검토된 연동 계약으로 처리하겠습니다.

**Design notes / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.
- Whiteboard the contract and ownership boundary before naming middleware.
  미들웨어 이름보다 계약·담당 경계를 먼저 그리세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Cataneo / MYDAS](https://www.cataneo.com/mydas/), [Cataneo / MYTOS](https://www.cataneo.com/mytos/), [Cataneo / AMM](https://www.cataneo.com/amm/)

## 5. Cataneo already automates workflows. Where does an LLM add value? (V6-10 · CEO priority 5)

I would distinguish language uncertainty from deterministic business logic. An LLM can help interpret an unstructured request, find evidence, explain a result or prepare a draft. Pricing rules, inventory constraints, optimization and transaction commits should stay with the services or solvers that own them. I would compare the AI-assisted workflow against the current product, including a simpler search or rules baseline. If it does not reduce effort or improve an accepted outcome after operating cost and review, I would not add the LLM. Existing automated booking is not proof of an LLM requirement.

**Cataneo가 이미 업무를 자동화하는데 LLM이 어디에 가치를 더합니까?**

언어의 불확실성과 결정적 업무 로직을 구분하겠습니다. LLM은 비정형 요청 해석·근거 탐색·결과 설명·초안 준비를 도울 수 있습니다. 가격 규칙·재고 제약·최적화·거래 커밋은 이를 담당하는 서비스·솔버에 남겨야 합니다. 현재 제품과 더 단순한 검색·규칙 기준선에 비교하고 운영 비용·검토까지 반영해 노력을 줄이거나 수용된 결과를 개선하지 못하면 LLM을 추가하지 않겠습니다. 기존 자동 예약이 LLM 필요성을 증명하지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-10.svg)

### Follow-up 1: Would you put a chat model in a real-time bidding decision loop?

Not by default. I would first establish latency and correctness constraints. Language assistance may belong before or after the critical loop, while bounded deterministic execution handles the actual decision.

**실시간 입찰 결정 루프에 채팅 모델을 넣겠습니까?**

기본 선택은 아닙니다. 지연·정확성 제약을 먼저 확인하겠습니다. 언어 보조는 핵심 루프 전후에 두고 실제 결정은 제한된 결정적 실행이 담당할 수 있습니다.

**Design notes / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.
- Explain the boundary between interpretation, optimization and transaction execution.
  해석·최적화·거래 실행의 경계를 설명하세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Cataneo / MYDAS](https://www.cataneo.com/mydas/), [Cataneo / AMM](https://www.cataneo.com/amm/)

## 6. How would you integrate an AI campaign assistant with authoritative media booking? (V6-105 · CEO priority 6)

I would separate recommendation from reservation. The assistant reads authorized inventory and campaign constraints through supported contracts, then creates a versioned proposal. A business service checks live availability, pricing rules and permissions at commit time, using an idempotency key and concurrency control. If the request times out, we query or reconcile the action identity before retrying. Compensation depends on the real business contract; cancellation is not always equivalent to erasing a booking. Cataneo’s exact APIs and transaction semantics must be confirmed with its owners rather than inferred from public product descriptions.

**AI 캠페인 어시스턴트를 권위 있는 미디어 예약 시스템과 어떻게 연동하겠습니까?**

추천과 예약을 분리하겠습니다. 어시스턴트는 지원되는 계약으로 허용된 재고·캠페인 제약을 읽고 버전이 있는 제안을 만듭니다. 업무 서비스가 커밋 시 실시간 가용성·가격 규칙·권한을 확인하고 멱등 키·동시성 제어를 적용합니다. 시간 초과면 재시도 전에 실행 ID를 조회·대조합니다. 보상 처리는 실제 업무 계약에 따라야 하며 취소가 예약 기록 삭제와 같지는 않습니다. Cataneo의 정확한 API·트랜잭션 의미는 공개 제품 설명에서 추정하지 않고 담당자와 확인하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-105.svg)

### Follow-up 1: Two assistants recommend the last slot. Who decides the winner?

The authoritative booking transaction decides under its concurrency rules. The LLM proposal never reserves inventory by itself.

**두 어시스턴트가 마지막 광고 구좌를 추천하면 누가 결정합니까?**

권위 있는 예약 트랜잭션이 동시성 규칙으로 결정합니다. LLM의 제안 자체가 재고를 예약하지는 않습니다.

**Design notes / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/)

## 7. How would you keep a legacy database, search index and AI cache consistent enough? (V6-107 · CEO priority 7)

I would define the database of record and an explicit freshness contract. CDC or an outbox can propagate versioned changes to derived indexes and caches, but those projections may lag. Consumers use entity versions and idempotent updates, while deletes and permission changes receive a clear propagation policy. At serving time, sensitive actions recheck the authority rather than trusting a stale search result. I would monitor lag, replay safely, and support reconciliation and index rebuilds. A successful CDC connector does not prove that every downstream cache or backup has applied a deletion.

**레거시 DB·검색 인덱스·AI 캐시의 일관성을 어떻게 관리하겠습니까?**

원장 DB와 명확한 신선도 계약을 정하겠습니다. CDC·아웃박스로 버전 변경을 파생 인덱스·캐시에 전파할 수 있지만 지연이 생깁니다. 소비자는 개체 버전·멱등 갱신을 사용하고 삭제·권한 변경의 전파 정책을 명시합니다. 민감한 실행은 오래된 검색 결과를 믿지 않고 원장에 재검증합니다. 지연을 관측하고 안전한 재처리·대조·인덱스 재구축을 지원하겠습니다. CDC 커넥터 성공이 모든 하위 캐시·백업의 삭제 반영을 증명하지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-107.svg)

### Follow-up 1: What if an embedding still exists after document access is revoked?

I would block retrieval using current authorization, propagate revocation to derived stores and investigate lag. Deleting a source row alone is not an access-control strategy.

**문서 접근을 회수했는데 임베딩이 남아 있으면 어떻게 합니까?**

현재 권한으로 검색을 차단하고 파생 저장소에 회수를 전파하며 지연을 조사하겠습니다. 원본 행 삭제만으로 접근 제어 전략이 완성되지는 않습니다.

**Design notes / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Apache Kafka · delivery semantics](https://kafka.apache.org/41/design/design/)

## 8. How does your API-first MES experience transfer to Cataneo integration? (V6-42 · CEO priority 8)

At VNTG, I worked on modernizing an existing .NET MES through API-first boundaries. The transferable lesson is to understand the process and preserve the system of record while exposing a controlled integration surface. For Cataneo, I would first learn the media workflow with its owners, then map identities, entities, state transitions and business rules. I would start with a narrow read path and add writes only through validated contracts with idempotency, audit and recovery. Manufacturing and media have different semantics, so I would transfer the integration discipline rather than claim the domains are identical or promise a rewrite before discovery.

**API-first MES 경험을 Cataneo 연동에 어떻게 적용하겠습니까?**

VNTG에서는 기존 .NET MES를 API-first 경계로 현대화하는 작업을 했습니다. 전이할 수 있는 교훈은 업무를 이해하고 원장을 유지하면서 통제된 연동 표면을 제공하는 것입니다. Cataneo에서는 담당자와 미디어 업무를 먼저 배우고 신원·개체·상태 전이·업무 규칙을 그리겠습니다. 좁은 조회부터 시작하고 쓰기는 멱등·감사·복구를 갖춘 검증 계약으로만 추가합니다. 제조·미디어의 의미는 다르므로 도메인이 같다고 주장하거나 탐색 전에 재구축을 약속하지 않고 연동 원칙을 적용하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-42.svg)

### Follow-up 1: Would you replace the legacy platform to make AI integration easier?

Not without evidence that an incremental adapter cannot meet the requirement. I would compare migration risk, customer disruption and support cost with the value of replacement.

**AI 연동을 쉽게 하려고 레거시 플랫폼을 교체하겠습니까?**

점진적 어댑터가 요구를 충족할 수 없다는 증거 없이 교체하지 않겠습니다. 전환 위험·고객 중단·지원 비용과 교체 가치를 비교하겠습니다.

**Design notes / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Use your .NET MES story as proof of integration discipline, not as proof of media expertise.
  .NET MES 경험은 연동 원칙의 증거로 쓰고 미디어 전문성의 증거로 과장하지 마세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Cataneo / MYDAS](https://www.cataneo.com/mydas/), [Cataneo / MYTOS](https://www.cataneo.com/mytos/), [Debezium · outbox event router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html), [Candidate-supplied English resume (2026-11) · attribution checked against the supplied file](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#evidence)

## 9. How would you take an AI feature from demonstration to a supported commercial release? (V6-03 · CEO priority 9)

I would make each stage produce different evidence. Discovery establishes the operator problem and baseline. A prototype tests the riskiest assumption with controlled data. A pilot integrates into a real workflow with named users, bounded permissions and support. A release needs reproducible evaluation, rollback, ownership, onboarding and a cost model. Commercial readiness also needs a product owner who can explain the buying or adoption decision. I would review usage and support after launch; delivery is not complete when a demo runs. For a small team, a narrow supported capability is more valuable than several impressive but unowned prototypes.

**AI 기능을 데모에서 지원 가능한 상용 출시까지 어떻게 가져가겠습니까?**

단계마다 다른 증거를 요구하겠습니다. 탐색에서는 운영자 문제·기준선을, 시제품에서는 통제된 데이터로 가장 위험한 가정을 검증합니다. 파일럿은 사용자·제한된 권한·지원 담당자가 있는 실제 업무에 연결합니다. 출시에는 재현 가능한 평가·롤백·담당·온보딩·비용 모델이 필요하며 제품 담당자가 구매·도입 이유도 설명할 수 있어야 합니다. 출시 후 사용·지원도 검토해야 하므로 데모 실행으로 전달이 끝나지 않습니다. 작은 팀에는 담당자가 없는 여러 시제품보다 좁고 지원 가능한 기능이 더 가치 있습니다.

![Reference schematic](../cue/v6/diagrams/V6-03.svg)

### Follow-up 1: The demo works. Why do we need more engineering?

A demo can hide permission failures, stale data, retries and support burden. I would demonstrate those failure paths and quantify the remaining release work instead of presenting an unexplained hardening phase.

**데모가 작동하는데 왜 추가 엔지니어링이 필요합니까?**

데모는 권한 오류·오래된 데이터·재시도·지원 부담을 숨길 수 있습니다. 막연히 안정화가 필요하다고 하지 않고 실패 경로를 시연하고 남은 출시 작업을 구체화하겠습니다.

**Design notes / 도해 포인트**

- Demo completion is not pilot, production or commercial acceptance.
  데모 완료는 파일럿·운영·상용 수용과 다릅니다.
- These are proposed evidence gates, not unconditional day-30/60/90 promises.
  제안된 증거 관문이며 무조건적인 30·60·90일 약속이 아닙니다.
- This directly addresses the commercialization gap reported in the CEO conversation.
  CEO 대화에서 언급된 상용화 경험의 공백에 직접 답하는 질문입니다.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [AWS · Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)

## 10. What evidence would justify releasing an AI feature into an acquired product? (V6-36 · CEO priority 10)

I would agree on a release scorecard with the product owner: successful task completion, critical errors, rework, real adoption, latency, support load and cost per accepted outcome. It should compare against the existing workflow and include permission failures, stale data, timeouts and recovery. A small pilot can validate safety and usability but may not prove a revenue uplift. I would make that evidence limit explicit. The release decision also needs an operating owner, customer communication and a tested rollback. I would stop or simplify a feature when the measured benefit does not justify its operating burden.

**인수한 제품에 AI 기능을 출시하려면 어떤 증거가 필요합니까?**

제품 담당자와 성공적 과제 완료·중요 오류·재작업·실제 사용·지연·지원 부하·수용 결과당 비용으로 출시 기준을 합의하겠습니다. 기존 업무와 비교하고 권한 오류·오래된 데이터·시간 초과·복구를 포함해야 합니다. 소규모 파일럿은 안전·사용성을 검증할 수 있지만 매출 증가를 증명하지 못할 수 있으며 그 한계를 명시하겠습니다. 운영 담당·고객 안내·검증된 롤백도 필요합니다. 측정 이익이 운영 부담을 정당화하지 못하면 기능을 중단하거나 단순화하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-36.svg)

### Follow-up 1: Can an improvement in model accuracy be the business case?

It is supporting evidence, not the whole case. I would connect the improvement to a user decision or workflow outcome, including added review and support cost.

**모델 정확도 개선을 사업 근거로 삼을 수 있습니까?**

보조 증거이지 전체 근거는 아닙니다. 추가 검토·지원 비용을 포함해 사용자 판단·업무 성과로 연결해야 합니다.

**Design notes / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.
- Use a release scorecard that Product and Operations can own with Engineering.
  제품·운영·엔지니어링이 공동 책임질 출시 기준을 사용하세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [AWS · Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)

## 11. How would you prove the economics of an AI workflow? (V6-26 · CEO priority 11)

I would measure the current workload, completion rate, time and error cost before proposing savings. The pilot should report accepted outcomes and real operating cost: inference, data work, integration, review, support and change management. Time released is useful capacity, but it is not automatically cash saved or revenue earned. I would separate measured results from assumptions and test sensitivity to usage and review rates. For example, cost per accepted outcome is more informative than cost per model call when many outputs need correction. I would recommend continuing, changing or stopping the use case using the agreed value threshold.

**AI 업무 흐름의 경제성을 어떻게 입증하겠습니까?**

절감액을 제안하기 전에 현재 업무량·완료율·시간·오류 비용을 측정하겠습니다. 파일럿은 수용된 결과와 추론·데이터 작업·연동·검토·지원·변화 관리까지 포함한 실제 운영 비용을 보고해야 합니다. 확보된 시간은 유용한 역량이지만 자동으로 현금 절감·매출이 되지는 않습니다. 실측과 가정을 분리하고 사용량·검토율의 민감도를 확인하겠습니다. 수정이 많은 경우 호출당 비용보다 수용 결과당 비용이 유용합니다. 합의한 가치 기준으로 지속·변경·중단을 권고하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-26.svg)

### Follow-up 1: The CEO wants fewer people. What reduction do you guarantee?

I would not guarantee a headcount number before measuring workload and control requirements. I would commit to transparent productivity and quality evidence, then work with leadership on how released capacity is actually used.

**CEO가 더 적은 인원을 원하면 어느 정도 감축을 보장하겠습니까?**

업무량·통제 요구를 측정하기 전에 인원 수를 보장하지 않겠습니다. 생산성·품질의 투명한 증거를 약속하고 확보된 역량을 실제로 어떻게 활용할지는 경영진과 결정하겠습니다.

**Design notes / 도해 포인트**

- Time saved is not automatically cash savings or additional revenue.
  시간 절감이 자동으로 현금 절감·추가 매출이 되지는 않습니다.
- Do not guarantee headcount reduction without workload and control evidence.
  업무량·통제 증거 없이 인원 감축을 보장하지 않습니다.
- Distinguish productivity, capacity, cash saving and revenue.
  생산성·확보 역량·현금 절감·매출을 구분하세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [AWS · Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)

## 12. How would you prioritize AI requests across several acquired products? (V6-50 · CEO priority 12)

I would use one visible intake with product sponsors, customer evidence and explicit ownership. Each request needs a baseline, expected value, integration readiness, risk, effort and ongoing support cost. A lightweight review selects the next small commitment; quarterly planning is useful, but a measured release should not wait for a large batch of work. I would cap work in progress and reserve agreed capacity for reliability. Product-specific adapters remain with their owners where possible, while the hub extracts shared capabilities only after repeated need is demonstrated. I would review outcomes and stop low-value work rather than protect a roadmap because it was announced.

**여러 인수 제품의 AI 요청을 어떻게 우선순위화하겠습니까?**

제품 후원자·고객 근거·명확한 담당자가 있는 공개된 단일 요청 창구를 쓰겠습니다. 요청마다 기준선·기대 가치·연동 준비도·위험·노력·지속 지원 비용을 요구합니다. 가벼운 검토로 다음 작은 약속을 정하고 분기 계획은 사용하되 측정된 출시는 큰 작업 묶음을 기다리지 않게 하겠습니다. 진행 중 작업을 제한하고 신뢰성 대응 용량을 합의해 남깁니다. 제품별 어댑터는 가능한 해당 담당자에게 두고 반복 수요가 입증된 부분만 허브 공통 역량으로 추출하겠습니다. 발표한 로드맵을 지키기 위해 저가치 작업을 지속하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-50.svg)

### Follow-up 1: How do you respond when every business unit says its request is urgent?

I would separate incidents and contractual deadlines from preferences, show the opportunity cost and ask the accountable sponsor to resolve the business trade-off. The team should not silently accept incompatible commitments.

**모든 사업부가 긴급하다고 하면 어떻게 하겠습니까?**

사고·계약 기한과 선호를 구분하고 기회비용을 보여준 뒤 책임 있는 후원자가 사업 절충을 결정하게 하겠습니다. 팀이 양립하지 않는 약속을 조용히 모두 수용해서는 안 됩니다.

### Follow-up 2: Your current company stopped its AI expansion. Why would an acquired traditional business be different?

I would not assume it is different merely because the company uses an AI label. I would validate a product sponsor, budget, access to real users, integration ownership and a reviewable commercial milestone. My reason for moving is to connect engineering to a sustained product strategy, not to criticize an established business for choosing its core market.

**현 회사도 AI 확장을 중단했는데 전통 기업을 인수한 BEN은 왜 다를까요?**

AI라는 이름을 쓴다는 이유만으로 다르다고 가정하지 않겠습니다. 제품 후원자·예산·실제 사용자 접근·연동 담당·검토 가능한 상용 목표를 확인하겠습니다. 이직 이유는 기존 기업의 핵심 사업 선택을 비난하는 것이 아니라 엔지니어링을 지속적인 제품 전략에 연결하기 위해서입니다.

**Design notes / 도해 포인트**

- Illustrative operating model, not BEN’s confirmed org chart or a staffing commitment.
  설명용 운영 모델이며 BEN의 확정 조직도·인력 약속이 아닙니다.
- One person can own multiple roles; ownership, backup and product handoff still need to be explicit.
  한 사람이 여러 역할을 맡아도 담당·대체 담당·제품 인계는 명시해야 합니다.
- Explain service intake, WIP limits and the decision owner.
  요청 접수·진행 작업 제한·의사결정 담당자를 설명하세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [AWS · Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)

## 13. Which hands-on delivery experience best prepares you to lead a small AI hub? (V6-57 · CEO priority 13)

At EdenTnS, the core team had four people including me. I designed and implemented document AI workflows that connect intake, parsing, structured extraction, validation and customer systems. In the CEO interview I described roughly ten solutions developed over about six months; I would distinguish prototypes, tailored solutions and supported production deployments rather than call all ten independent products. One public-sector workflow handles roughly 100,000 to 150,000 documents per month and reduced review time by about 65 percent. My contribution is the connection between architecture, implementation and the customer’s next operational step. For BEN, I would apply that discipline to a narrower media workflow with clear evidence and support ownership.

**소규모 AI 허브 리드에 가장 직접 연결되는 실무 전달 경험은 무엇입니까?**

EdenTnS의 핵심 팀은 저를 포함해 4명이었습니다. 접수·파싱·구조화 추출·검증·고객 시스템을 연결하는 문서 AI 흐름을 직접 설계·구현했습니다. CEO 면접에서는 약 6개월간 약 10개 솔루션을 개발했다고 설명했으며, 이를 모두 독립적인 운영 제품이라고 부르지 않고 시제품·고객별 솔루션·지원 가능한 운영 배포를 구분하겠습니다. 특정 공공 부문 업무는 월 약 10만~15만 문서를 처리하고 검토 시간을 약 65% 줄였습니다. 제 기여는 설계·구현을 고객의 다음 운영 단계까지 연결한 것입니다. BEN에서도 좁은 미디어 업무에 근거·지원 책임을 갖추는 방식으로 적용하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-57.svg)

### Follow-up 1: Did you personally build every component, and does processing success equal accuracy?

No. I would show my own architecture and implementation responsibilities separately from team output. Processing success, field accuracy and review-time reduction have different definitions; I would state the customer scope and measurement limits for each.

**모든 구성요소를 혼자 구현했으며 처리 성공률이 정확도와 같은가요?**

아닙니다. 제 설계·구현 책임과 팀 전체 산출물을 분리해 설명하겠습니다. 처리 성공률·필드 정확도·검토 시간 감소는 다른 지표이며 각각의 고객 범위·측정 한계를 밝히겠습니다.

### Follow-up 2: Are ten solutions in six months evidence of a product business, or just one-off SI work?

The count alone does not prove a product business. I would classify the work by prototype, customer-specific delivery and maintained production capability, then show reuse, acceptance and support ownership. My strongest evidence is the specific document workflow I designed and implemented and its stated customer outcomes; I would not present every team deliverable as an independent commercial product.

**6개월에 솔루션 10개라는 것이 제품 사업의 증거인가요, 일회성 SI인가요?**

숫자만으로 제품 사업이 입증되지는 않습니다. 시제품·고객별 전달·지속 운영 역량으로 분류하고 재사용·수용·지원 담당을 보여주겠습니다. 가장 강한 증거는 제가 설계·구현한 특정 문서 업무와 명시한 고객 성과이며 모든 팀 산출물을 독립 상용 제품으로 표현하지 않겠습니다.

**Design notes / 도해 포인트**

- CPU parsing, GPU inference and human review are separate capacity stages.
  CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다.
- An H100 is an optional proposed inference target, not a confirmed deployment count.
  H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다.
- Processing success is not field accuracy; acknowledge only after durable completion.
  처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다.
- Use an evidence-based STAR story: four-person team, your contribution, production scope and measured review effort.
  4명 팀·본인 기여·운영 범위·실측 검토 노력으로 STAR 사례를 말하세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Candidate-supplied English resume (2026-11) · attribution checked against the supplied file](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#evidence)

## 14. How would you build a high-performing AI hub with fewer than ten specialists? (V6-58 · CEO priority 14)

I would assess capabilities and delivery bottlenecks before assuming the existing team is weak or every role needs replacing. For the first workflow, I would name owners for product integration, AI evaluation, delivery reliability and customer acceptance. One person may cover several roles, but each critical area needs review and backup. I would pair specialists with experienced product engineers, establish contract tests and a lightweight release checklist, and limit concurrent projects. Hiring follows demonstrated gaps. I would use AI coding tools with review, tests and security boundaries; generated code does not remove the need for domain understanding or production accountability.

**10명 미만의 전문가로 고성과 AI 허브를 어떻게 만들겠습니까?**

기존 팀이 약하다거나 모든 역할을 교체해야 한다고 가정하기 전에 역량·전달 병목을 평가하겠습니다. 첫 업무에서 제품 연동·AI 평가·전달 신뢰성·고객 수용의 담당자를 정합니다. 한 사람이 여러 역할을 맡을 수 있지만 중요 영역에는 검토·대체 담당이 있어야 합니다. 전문가와 경험 있는 제품 엔지니어를 짝짓고 계약 테스트·가벼운 출시 점검을 만들며 동시 프로젝트를 제한하겠습니다. 채용은 확인된 격차에 따라 결정합니다. AI 코딩 도구도 검토·시험·보안 경계 안에서 사용하며 생성 코드가 도메인 이해·운영 책임을 없애지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-58.svg)

### Follow-up 1: You led a broader organization of about 200. Can you still work hands-on?

Yes, and I would use EdenTnS as the recent example, not present 200 people as my direct software reports. The VNTG number refers to the broader cross-functional organization. I would discuss the specific code, architecture and review responsibilities I owned in the four-person core team.

**약 200명 규모 조직 경험이 있는데 지금도 직접 구현할 수 있습니까?**

그렇습니다. 최근 사례로 EdenTnS를 들고 200명이 모두 제 직속 소프트웨어 개발자였다고 표현하지 않겠습니다. VNTG 수치는 더 넓은 기능 간 조직을 뜻합니다. 4명 핵심 팀에서 제가 담당한 코드·설계·검토 범위를 구체적으로 설명하겠습니다.

### Follow-up 2: Would you replace the existing AI specialists because they lack legacy integration experience?

Not on that description alone. I would observe delivery, identify strengths and pair AI specialists with product and integration owners. Targeted coaching, contract tests and experienced review may close the gap more effectively than broad replacement. Any staffing decision needs actual performance and capability evidence.

**기존 AI 전문가에게 레거시 연동 경험이 부족하면 교체하겠습니까?**

그 설명만으로 교체하지 않겠습니다. 전달 과정을 관찰해 강점을 찾고 AI 전문가를 제품·연동 담당자와 짝짓겠습니다. 구체적인 코칭·계약 테스트·경험 있는 검토로 격차를 더 효과적으로 메울 수 있습니다. 인력 결정에는 실제 성과·역량의 증거가 필요합니다.

**Design notes / 도해 포인트**

- Illustrative operating model, not BEN’s confirmed org chart or a staffing commitment.
  설명용 운영 모델이며 BEN의 확정 조직도·인력 약속이 아닙니다.
- One person can own multiple roles; ownership, backup and product handoff still need to be explicit.
  한 사람이 여러 역할을 맡아도 담당·대체 담당·제품 인계는 명시해야 합니다.
- Combine hands-on credibility with coaching and ownership; avoid criticizing the current team.
  실무 신뢰·코칭·담당 경계를 함께 보여주고 기존 팀을 평가절하하지 마세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [AWS · Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html), [Candidate-supplied English resume (2026-11) · attribution checked against the supplied file](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#evidence)

## 15. How would Korea and Cataneo work together without creating a consulting bottleneck? (V6-59 · CEO priority 15)

I would agree on a shared outcome and name a product sponsor, integration owner and operating owner on both sides. The hub would offer a small service catalogue: discovery, reusable evaluation or integration components, and supported delivery. Requests enter one prioritized backlog with agreed acceptance and handoff criteria. Across time zones, interface decisions, test fixtures and concise written handoffs reduce waiting. Severity, incident command and update times are agreed before launch. At CDNetworks, I coordinated Korean security/infrastructure, China-based development and Quantil product teams. I would apply that cross-time-zone delivery discipline here.

**한국 팀과 Cataneo가 컨설팅 병목 없이 어떻게 협업하게 하겠습니까?**

공동 성과를 합의하고 양쪽의 제품 후원자·연동 담당자·운영 담당자를 지정하겠습니다. 허브의 서비스는 탐색·공통 평가/연동 구성요소·지원 가능한 전달처럼 작고 명확하게 정의합니다. 요청은 수용·인계 기준이 있는 우선순위 백로그로 받습니다. 시간대 차이는 인터페이스 결정·시험 예제·간결한 서면 인계로 줄이고 출시 전에 심각도·대응 책임·업데이트 시점을 합의합니다. CDNetworks에서는 한국 보안·인프라, 중국 개발, Quantil 제품팀을 조율했습니다. 그 시간대 간 전달 원칙을 여기에 적용하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-59.svg)

### Follow-up 1: Who owns a production defect after the hub hands over a feature?

The ownership must be agreed before release. I would document incident routing, service boundaries and a support transition, while retaining an explicit escalation path for shared AI components. A handoff is not permission to abandon the customer.

**허브가 기능을 인계한 뒤 운영 결함은 누가 책임집니까?**

출시 전에 합의해야 합니다. 사고 전달·서비스 경계·지원 전환을 문서화하고 공통 AI 구성요소에는 명시적 에스컬레이션 경로를 남기겠습니다. 인계가 고객을 방치할 권한은 아닙니다.

### Follow-up 2: How much of this role should be direct customer work versus internal enablement?

I would agree that allocation with the CEO and product owners rather than invent a percentage. Discovery and acceptance need direct user contact, while reusable components, coaching and support need protected delivery capacity. I would ask about expected billable work, presales, incident support and internal product work, then make the allocation visible and revisit it against outcomes.

**이 역할의 직접 고객 업무와 내부 enablement 비중은 어느 정도여야 합니까?**

임의의 비율을 만들기보다 CEO·제품 담당자와 합의하겠습니다. 탐색·수용에는 직접 사용자 접점이 필요하고 공통 구성요소·코칭·지원에는 보호된 전달 용량이 필요합니다. 유상 업무·프리세일즈·사고 지원·내부 제품 업무의 기대치를 묻고 배분을 공개하며 성과에 따라 재검토하겠습니다.

**Design notes / 도해 포인트**

- Illustrative operating model, not BEN’s confirmed org chart or a staffing commitment.
  설명용 운영 모델이며 BEN의 확정 조직도·인력 약속이 아닙니다.
- One person can own multiple roles; ownership, backup and product handoff still need to be explicit.
  한 사람이 여러 역할을 맡아도 담당·대체 담당·제품 인계는 명시해야 합니다.
- Show joint product ownership, an intake contract, handoffs and escalation.
  공동 제품 책임·요청 계약·인계·에스컬레이션을 보여주세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [AWS · Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html), [Candidate-supplied English resume (2026-11) · attribution checked against the supplied file](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#evidence)

## 16. How would you win adoption for AI in a traditional media workflow? (V6-80 · CEO priority 16)

I would observe operators doing the current job and involve a few respected users in selecting the first problem. The assistant should fit the current workflow, expose its evidence and let users correct or reject suggestions. I would measure adoption by actual repeated use and successful task completion, not training attendance or feature availability. A pilot would compare time, rework and critical errors against the existing process, with clear support and a manual fallback. Where a larger controlled experiment is appropriate, I would define assignment and stopping rules in advance. The goal is earned trust and a better workflow, not forcing a chat interface onto every user.

**전통적인 미디어 업무에서 AI 도입과 실제 사용을 어떻게 이끌겠습니까?**

운영자의 현재 업무를 관찰하고 신뢰받는 사용자 몇 명을 첫 문제 선정에 참여시키겠습니다. 어시스턴트는 현재 흐름에 맞고 근거를 보여주며 제안을 수정·거절할 수 있어야 합니다. 도입률은 교육 참석·기능 제공이 아니라 반복 사용·성공적 과제 완료로 측정합니다. 파일럿에서는 기존 절차 대비 시간·재작업·중요 오류를 비교하고 지원·수동 대안을 명확히 합니다. 더 큰 통제 실험이 적절하면 배정·중단 규칙을 미리 정하겠습니다. 목표는 모든 사용자에게 채팅창을 강요하는 것이 아니라 신뢰·업무 개선을 얻는 것입니다.

![Reference schematic](../cue/v6/diagrams/V6-80.svg)

### Follow-up 1: What if employees resist because they expect job cuts?

I would not make employment promises outside my authority. I would clarify the pilot’s scope with leadership, involve users in evaluating the change and report actual benefits and workload effects transparently.

**직원들이 감원을 예상해 저항하면 어떻게 하겠습니까?**

제 권한 밖의 고용 약속을 하지 않겠습니다. 경영진과 파일럿 범위를 명확히 하고 사용자를 변화 평가에 참여시키며 실제 이익·업무 영향을 투명하게 보고하겠습니다.

**Design notes / 도해 포인트**

- Canary rollout safety is not a substitute for a properly randomized experiment.
  카나리 배포 안전성은 적절한 무작위 실험을 대체하지 않습니다.
- Avoid repeatedly checking ordinary significance and stopping only at a favorable moment.
  일반 유의성을 반복 확인하다 유리한 순간에만 중단하지 않습니다.
- Change management, workflow fit and human review are engineering delivery concerns.
  변화 관리·업무 적합성·사람 검토도 엔지니어링 전달의 일부입니다.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## 17. How would you design an API that an LLM can call safely? (V6-49 · CEO priority 17)

I'd expose narrow typed operations with validated inputs, caller identity, scoped permissions and explicit side effects. Read and write actions should be distinguishable. Writes may need approval, idempotency keys and business-rule checks independent of the model. Responses should separate success, retryable failure and unknown outcome. Tool descriptions improve selection, but authorization and transaction correctness remain server responsibilities.

**LLM이 안전하게 호출할 API를 어떻게 설계합니까?**

검증 입력·호출자 신원·제한 권한·명시적 외부 효과가 있는 작은 연산을 제공하겠습니다. 읽기와 쓰기를 구분하고 쓰기에 승인·멱등 키·모델과 독립된 업무 규칙 검증을 둡니다. 성공·재시도 가능 실패·결과 미확정을 구분하며 도구 설명이 좋아도 권한·거래 정확성은 서버 책임입니다.

![Reference schematic](../cue/v6/diagrams/V6-49.svg)

### Follow-up 1: Is MCP itself an authorization system?

No. A tool protocol does not replace application authorization or business validation. I would review the actual transport, identity and permission model before exposing tools.

**MCP 자체가 권한 시스템입니까?**

아닙니다. 도구 프로토콜이 애플리케이션 권한·업무 검증을 대체하지 않습니다. 도구를 열기 전에 실제 전송·신원·권한 모델을 확인하겠습니다.

**Design notes / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 18. How would you persist and recover an agent workflow? (V6-35 · CEO priority 18)

I'd represent durable task state separately from conversation text. Each step records its input version, action identity, outcome and approval state. On restart, the workflow resumes from verified state rather than replaying all tool calls. External side effects need idempotency and reconciliation; long-running tasks need deadlines and cancellation. I'd test crashes before and after commitment because a timeout does not prove an operation failed.

**에이전트 업무의 상태 저장과 복구를 어떻게 설계합니까?**

영속 작업 상태와 대화 텍스트를 분리하겠습니다. 단계별 입력 버전·실행 ID·결과·승인 상태를 기록하고 재시작 시 도구 호출 전체 재생이 아니라 확인된 상태에서 이어갑니다. 외부 효과에는 멱등성과 대사가, 장기 작업에는 기한·취소가 필요합니다. timeout만으로 실패를 단정할 수 없어 커밋 전후 장애를 시험하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-35.svg)

### Follow-up 1: Can a chat history be the transaction log?

No. It can provide context, but authoritative action state needs structured, validated records and access controls. A conversational summary can omit a committed side effect.

**채팅 이력을 거래 로그로 써도 됩니까?**

아닙니다. 맥락은 제공하지만 실행 기준 상태에는 구조화·검증된 기록과 접근 통제가 필요합니다. 대화 요약은 커밋된 외부 효과를 누락할 수 있습니다.

**Design notes / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Apache Kafka / Design](https://kafka.apache.org/41/design/design/), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 19. How would you canary and roll back an AI feature? (V6-39 · CEO priority 19)

I'd version the model, prompts, retrieval index, tool schemas and application together as a release manifest. I'd test in a sandbox, then shadow or canary limited traffic with clear promotion and stop criteria. Rollback must restore compatible components and address already committed side effects separately. I'd avoid sending real write actions during shadow testing and make fallback behaviour visible to users and support teams.

**AI 기능을 어떻게 카나리 배포하고 롤백합니까?**

모델·프롬프트·검색 색인·도구 스키마·애플리케이션을 릴리스 명세로 함께 버전 관리하겠습니다. 샌드박스 이후 제한 트래픽에 shadow·카나리를 적용하고 승격·중단 기준을 둡니다. 롤백은 호환 구성으로 복구하되 이미 커밋된 효과는 별도 처리해야 합니다. shadow에서 실제 쓰기를 실행하지 않고 fallback을 사용자·지원팀에 명확히 알리겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-39.svg)

### Follow-up 1: Is rolling back weights enough?

No. An index, prompt or tool contract may have changed too. I would restore a tested compatible release and reconcile actions already taken.

**가중치 롤백만 하면 됩니까?**

아닙니다. 색인·프롬프트·도구 계약도 바뀔 수 있어 검증된 호환 릴리스를 복구하고 이미 실행한 작업을 대사하겠습니다.

**Design notes / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217)

## 20. What would you trace in production AI? (V6-40 · CEO priority 20)

I'd link a request to retrieval, model calls, tool actions and the final customer outcome using trace IDs. I'd record versions, timings, token use, errors and approval events, while minimizing or redacting sensitive content. Metrics should distinguish queueing, inference and downstream delays. Traces help diagnose failure and demonstrate evidence; they shouldn't become an uncontrolled copy of customer documents. I'd set access, retention and incident-use rules.

**운영 AI에서 무엇을 추적하겠습니까?**

trace ID로 요청·검색·모델 호출·도구 실행·최종 고객 결과를 연결하겠습니다. 민감 내용을 최소화·가림 처리하면서 버전·시간·토큰·오류·승인을 기록합니다. 큐·추론·후단 지연을 구분하고 장애 진단과 근거에 쓰되 고객 문서의 무통제 복제본이 되지 않게 접근·보존·장애 사용 규칙을 두겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-40.svg)

### Follow-up 1: Would you log every prompt verbatim?

Not by default. I would prefer structured metadata and controlled samples, with redaction and explicit access where content is necessary for investigation.

**모든 프롬프트를 원문으로 남깁니까?**

기본으로 그렇게 하지 않습니다. 구조화 메타데이터와 통제 표본을 우선하고 조사에 내용이 필요하면 가림 처리와 명시적 접근을 적용하겠습니다.

**Design notes / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 21. When would the Korea hub use rules, RAG, fine-tuning or agents? (V6-16 · CEO priority 21)

I would classify the failure before choosing a technique. Stable business rules belong in software. Missing current facts call for an authoritative read or permission-filtered retrieval. Repeatable behavior or format gaps may justify an evaluated fine-tuning experiment. Variable planning may justify an agent only if it beats a bounded workflow on accepted outcomes, cost and failure recovery. The hub should share evaluation and safe integration components without forcing every product onto one model or framework. I would start with the simplest maintainable baseline and add model complexity only when measured evidence supports it.

**한국 허브는 언제 규칙·RAG·파인튜닝·에이전트를 선택해야 합니까?**

기법보다 실패 원인을 먼저 분류하겠습니다. 안정적인 업무 규칙은 소프트웨어에, 최신 사실 누락은 원장 조회·권한 필터 검색에 맡깁니다. 반복적인 행동·형식 격차는 평가된 파인튜닝 실험의 근거가 될 수 있습니다. 가변 계획은 에이전트가 제한된 흐름보다 수용 결과·비용·실패 복구에서 나을 때만 도입합니다. 허브는 평가·안전한 연동 구성요소를 공유하되 모든 제품에 하나의 모델·프레임워크를 강제하지 않아야 합니다. 가장 단순하고 유지 가능한 기준선에서 시작해 측정 증거가 있을 때 복잡성을 더하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-16.svg)

### Follow-up 1: If everyone asks for an agent, would you standardize on a multi-agent platform?

Not before testing the actual workflows. I would standardize contracts, permissions and evaluation first; agent topology is an implementation choice, not the business objective.

**모두 에이전트를 원하면 멀티에이전트 플랫폼으로 표준화하겠습니까?**

실제 업무를 시험하기 전에는 하지 않겠습니다. 계약·권한·평가부터 표준화하고 에이전트 토폴로지는 사업 목표가 아닌 구현 선택으로 다루겠습니다.

**Design notes / 도해 포인트**

- These are alternatives chosen by failure mechanism, not mandatory stages in a pipeline.
  실패 원인별 대안이며 모두 거쳐야 하는 처리 단계가 아닙니다.
- Use an agent only when variable planning earns its extra risk and operating cost.
  가변 계획이 추가 위험·운영 비용을 정당화할 때 에이전트를 사용합니다.
- The strongest technical answer may be a smaller, safer solution.
  더 작고 안전한 해결책이 가장 강한 기술 답변일 수 있습니다.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401), [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 22. What would a defensible fine-tuning experiment look like? (V6-25 · CEO priority 22)

I'd define a repeatable failure and freeze a held-out evaluation set. I'd compare the base model, improved prompting or retrieval, and an adapter candidate under the same task conditions. I'd track data version, rank, target layers, learning settings and checkpoints. Promotion requires task improvement without unacceptable regressions in safety, latency or cost. I'd start small and stop if simpler changes deliver the same value.

**타당한 미세조정 실험을 어떻게 설계합니까?**

반복 실패를 정의하고 분리 평가셋을 고정하겠습니다. 같은 조건에서 기반 모델, 프롬프트·검색 개선과 어댑터 후보를 비교합니다. 데이터 버전·rank·적용 계층·학습 설정·체크포인트를 기록하고 안전·지연·비용의 허용 불가 회귀 없이 작업이 개선될 때 승격하겠습니다. 단순한 변경으로 같은 가치를 내면 학습을 중단합니다.

![Reference schematic](../cue/v6/diagrams/V6-25.svg)

### Follow-up 1: Which rank is best?

There is no universal best rank. I would choose candidates within the memory budget and compare held-out task quality and serving complexity.

**어떤 rank가 가장 좋습니까?**

보편적인 최적 rank는 없습니다. 메모리 예산 내 후보로 분리 작업 품질과 서빙 복잡도를 비교하겠습니다.

**Design notes / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [LoRA paper](https://arxiv.org/abs/2106.09685), [QLoRA paper](https://arxiv.org/abs/2305.14314)

## 23. Would you prioritize building an in-house LLM for BEN now? (V6-22 · CEO priority 23)

Based on the priorities described in the CEO conversation, I would first establish the product workflow, integration and measurable value. I would inspect what ELM actually provides and compare the current stack with simpler alternatives before recommending new training. An in-house model needs a concrete advantage in quality, control, deployment or economics, plus rights-cleared data and a team able to operate it. Adapting an existing model may be enough; retrieval or a deterministic service may solve the issue without training. I would present a measured build, adapt or buy decision and its opportunity cost against commercial delivery.

**지금 BEN에서 자체 LLM 구축을 최우선으로 하겠습니까?**

CEO 대화의 우선순위를 기준으로 먼저 제품 업무·연동·측정 가능한 가치를 확립하겠습니다. 새 학습을 권고하기 전에 ELM이 실제 제공하는 역량을 확인하고 현재 스택과 단순한 대안을 비교합니다. 자체 모델에는 품질·통제·배포·경제성의 구체적 이점, 권리가 확인된 데이터, 운영 가능한 팀이 필요합니다. 기존 모델 조정이면 충분하거나 검색·결정적 서비스로 학습 없이 해결될 수 있습니다. 상용 전달의 기회비용과 함께 구축·조정·구매 결정을 실측으로 제시하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-22.svg)

### Follow-up 1: How do you show AI depth without claiming research you did not do?

I would explain the data, objective, evaluation, memory and serving trade-offs, then distinguish the experiment I propose from the production work I have actually owned. Technical judgment is more useful than inventing a training run.

**수행하지 않은 연구를 주장하지 않고 AI 깊이를 어떻게 보여주겠습니까?**

데이터·목적함수·평가·메모리·서빙 절충을 설명하고 제안 실험과 실제 담당한 운영 업무를 구분하겠습니다. 학습 수행 이력을 만드는 것보다 기술 판단을 보여주는 편이 유용합니다.

**Design notes / 도해 포인트**

- These are alternatives chosen by failure mechanism, not mandatory stages in a pipeline.
  실패 원인별 대안이며 모두 거쳐야 하는 처리 단계가 아닙니다.
- Use an agent only when variable planning earns its extra risk and operating cost.
  가변 계획이 추가 위험·운영 비용을 정당화할 때 에이전트를 사용합니다.
- Keep fine-tuning depth available, but justify it against the delivery bottleneck.
  파인튜닝 깊이를 준비하되 전달 병목에 비춰 필요성을 설명하세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [LoRA · original paper](https://arxiv.org/abs/2106.09685), [QLoRA · original paper](https://arxiv.org/abs/2305.14314)

## 24. How would you position ELM within the CEO’s product-integration strategy? (V6-01 · CEO priority 24)

I would treat ELM as a capability to investigate within a complete customer workflow, not assume it must become a standalone model business. The engineering question is what it contributes to interpretation, interaction or reliable task completion when connected to a product such as Cataneo. I would verify which model, retrieval, speech and governance components BEN owns, how they are deployed and what the evaluation shows. If a smaller component or external model meets the need better, the decision should follow customer value, control and operating economics. The interview summary does not establish ELM’s internal architecture.

**CEO의 제품 연동 전략에서 ELM의 역할을 어떻게 설명하겠습니까?**

ELM을 반드시 독립 모델 사업으로 만들어야 한다고 가정하지 않고 전체 고객 업무 안에서 확인할 역량으로 보겠습니다. 엔지니어링 관점에서는 Cataneo 같은 제품에 연결했을 때 해석·상호작용·신뢰할 수 있는 과제 완료에 무엇을 더하는지가 핵심입니다. BEN이 보유한 모델·검색·음성·거버넌스 구성요소, 배포 방식, 평가 결과를 확인하겠습니다. 더 작은 구성요소·외부 모델이 적합하면 고객 가치·통제·운영 경제성에 따라 선택해야 합니다. 면접 요약은 ELM 내부 구조를 입증하지 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-01.svg)

### Follow-up 1: Does the CEO discussion prove that ELM should be abandoned?

No. It suggests a business priority, not a completed technical assessment. I would inspect the assets and evidence with the team before deciding what to reuse, improve or retire.

**CEO 대화로 ELM을 포기해야 한다고 단정할 수 있습니까?**

아닙니다. 사업 우선순위를 시사할 뿐 기술 평가가 완료된 것은 아닙니다. 팀과 자산·증거를 확인한 뒤 재사용·개선·종료를 결정하겠습니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect enterprise product and production-AI experience; verify ELM internals and current contracts.
  기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.
- Connect technical assets to business delivery without pre-judging the team or model.
  팀·모델을 미리 단정하지 않고 기술 자산을 사업 전달에 연결하세요.

**Scope:** Answer revised using the candidate-supplied CEO debrief. The meeting summary is not a verified transcript or an official filing. Proposed plans and integration contracts remain subject to validation.

지원자가 제공한 CEO 면접 요약을 반영한 답변입니다. 요약은 검증된 녹취·공식 공시가 아니며 제안 일정·연동 계약은 추가 확인이 필요합니다.

**References:** [CEO interview debrief · candidate-supplied summary recorded 2026-12-08 (not a verified transcript)](https://biztalk72.github.io/ben-interview-practice/cue/v6/ceo-briefing.html#interview), [BEN announcement: MYDAS on Oracle Cloud Marketplace (2026-11-30)](https://www.prnewswire.com/news-releases/brand-engagement-networks-cataneo-mydas-platform-now-available-on-oracle-cloud-marketplace-302952325.html)

## 25. How would you benchmark ELM against an external model? (V6-04 · CEO priority 25)

I'd compare complete workflows on the same permitted data and representative tasks. I'd separate model quality from retrieval, tooling and user-interface effects. The scorecard would include accepted task completion, unsupported claims, action correctness, latency and cost per accepted outcome. I'd hold the evaluation set out from tuning, review difficult cases with domain users and record model, prompt and data versions. A proprietary label alone isn't evidence of superiority.

**ELM과 외부 모델을 어떻게 비교하겠습니까?**

동일한 허용 데이터와 대표 작업으로 전체 업무 흐름을 비교하겠습니다. 모델 품질과 검색·도구·화면의 효과를 분리하고 수용된 작업 완료, 근거 없는 주장, 실행 정확성, 지연과 수용 결과당 비용을 보겠습니다. 평가셋은 튜닝에서 분리하고 도메인 사용자와 어려운 사례를 검토하며 모델·프롬프트·데이터 버전을 기록하겠습니다. 독점 명칭 자체가 우수성의 근거는 아닙니다.

![Reference schematic](../cue/v6/diagrams/V6-04.svg)

### Follow-up 1: What if a public benchmark favours ELM?

It is useful evidence for the tested task, not proof of customer value. I would check task relevance, leakage, operating cost and uncertainty, then validate the customer workflow.

**공개 벤치마크에서 ELM이 우세하면 충분합니까?**

시험한 작업의 근거이지 고객 가치의 증명은 아닙니다. 작업 적합성, 누출, 운영 비용과 불확실성을 검토한 뒤 고객 업무에서 검증하겠습니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect enterprise product and production-AI experience; verify ELM internals and current contracts.
  기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [BEN announcement: MYDAS on Oracle Cloud Marketplace (2026-11-30)](https://www.prnewswire.com/news-releases/brand-engagement-networks-cataneo-mydas-platform-now-available-on-oracle-cloud-marketplace-302952325.html), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217)

## 26. Explain a transformer and autoregressive generation. (V6-11)

A transformer uses attention and feed-forward layers to build context-dependent representations. A decoder-only autoregressive model predicts a distribution for the next token from preceding tokens, then repeats. Attention links relevant positions; positional information represents order. Training prediction and production behaviour are different concerns: next-token likelihood alone does not establish factual truth or safe tool use. I would evaluate the task around the model, not just its architecture.

**트랜스포머와 자기회귀 생성을 설명해 주세요.**

트랜스포머는 어텐션과 피드포워드 층으로 맥락에 따른 표현을 만듭니다. 디코더 자기회귀 모델은 앞선 토큰에서 다음 토큰의 분포를 예측하고 반복합니다. 어텐션은 관련 위치를 연결하고 위치 정보는 순서를 표현합니다. 다음 토큰 가능성만으로 사실성이나 안전한 도구 실행이 보장되지는 않으므로 모델 구조뿐 아니라 실제 작업을 평가하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-11.svg)

### Follow-up 1: Is attention an explanation of why an answer is true?

No. Attention weights describe an internal computation, not verified evidence or a complete causal explanation. I would require source support and task-level checks.

**어텐션이 답변의 진실성을 설명합니까?**

아닙니다. 어텐션 가중치는 내부 계산이지 검증된 근거나 완전한 인과 설명은 아닙니다. 출처와 작업 수준의 검증이 필요합니다.

**Design notes / 도해 포인트**

- Canonical teaching view; modern decoder variants differ in norm and position encoding.
  학습용 대표 구조이며 현대 디코더의 정규화·위치 인코딩은 모델마다 다릅니다.
- Attention = softmax((QKᵀ / √dₖ) + mask)V; a token mask is not tenant authorization.
  어텐션 식의 토큰 마스크는 테넌트 권한 검증이 아닙니다.
- Expand first: one block, then cache reuse, then the application trust boundary.
  먼저 블록 하나를 그리고 캐시 재사용·애플리케이션 신뢰 경계로 확장하세요.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Attention Is All You Need](https://arxiv.org/abs/1706.03762)

## 27. What does the training loss tell you, and what does it miss? (V6-14)

Cross-entropy measures how well predicted token probabilities fit target sequences. A lower training loss may reflect useful learning, memorization or leakage. I would inspect held-out loss, data quality and task outcomes together. For enterprise products, field correctness, grounded answers, action validity and user acceptance need separate measures. A model can become better at imitating text while still failing the customer workflow.

**학습 loss로 무엇을 알 수 있고 무엇은 알 수 없습니까?**

교차 엔트로피는 예측 토큰 확률이 정답 시퀀스에 얼마나 맞는지 측정합니다. 낮은 학습 loss는 학습·암기·누출을 모두 반영할 수 있어 분리 평가 loss, 데이터 품질과 작업 결과를 함께 보겠습니다. 기업용 제품은 필드 정확성·근거 답변·실행 타당성·사용자 수용을 별도로 측정해야 합니다. 문장 모방이 좋아져도 고객 업무에는 실패할 수 있습니다.

![Reference schematic](../cue/v6/diagrams/V6-14.svg)

### Follow-up 1: Would you ship the checkpoint with the lowest loss?

Only if held-out task quality, safety, latency and cost also meet the release criteria. The selection rule should be agreed before comparing candidates.

**loss가 가장 낮은 체크포인트를 출시합니까?**

분리된 작업 품질·안전·지연·비용도 출시 기준을 만족할 때입니다. 후보를 비교하기 전에 선정 규칙을 합의해야 합니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Theory and design discussion, not a claim of personally training a foundation model.
  모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Hugging Face / Text generation](https://huggingface.co/docs/transformers/en/llm_tutorial)

## 28. Is a larger context window a replacement for retrieval? (V6-15)

Not in every workflow. A larger window can include more material but adds cost and may not make the model use the right evidence. Retrieval supports selection, freshness and permission boundaries when designed properly. I would compare long-context, retrieval and hybrid designs on representative tasks, including missing evidence and conflicting versions. The goal is an accepted answer at a sustainable cost, not maximum tokens.

**큰 context window가 검색을 대체합니까?**

항상 그렇지는 않습니다. 큰 문맥은 더 많은 자료를 담지만 비용이 늘고 올바른 근거 사용을 보장하지 않습니다. 잘 설계한 검색은 선택·최신성·권한 경계를 지원합니다. 근거 누락과 버전 충돌을 포함한 대표 작업에서 긴 문맥·검색·혼합 구조를 비교하겠습니다. 목표는 토큰 최대화가 아니라 지속 가능한 비용의 수용 답변입니다.

![Reference schematic](../cue/v6/diagrams/V6-15.svg)

### Follow-up 1: What would you test first?

Evidence recall, source correctness and answer quality as relevant material moves through the context, followed by latency and cost under realistic load.

**무엇을 먼저 시험합니까?**

관련 자료의 문맥 내 위치를 바꾸며 근거 회수·출처 정확성·답변 품질을 보고 실제 부하의 지연·비용을 측정하겠습니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Theory and design discussion, not a claim of personally training a foundation model.
  모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

## 29. How does ontology-backed retrieval improve on a vector database alone? (V6-17)

My EdenTnS work combines domain ontology with vector retrieval so that relationships between documents can influence search. The recorded scope includes an IDP module, similar systems completed for two local governments and an energy data-governance multi-agent initiative still in progress. Conceptually, vector search finds semantic similarity, while explicit entities and relationships can constrain or expand a query around a project, organization or document relationship. I would explain the advantage with a concrete query and a baseline comparison, not assume that a graph always improves retrieval. Source version, access rights and evidence links remain essential. I would avoid claiming a particular graph database, ranking formula or improvement percentage unless I can substantiate it.

**온톨로지 결합 검색은 벡터 DB만 사용하는 것과 어떻게 다릅니까?**

EdenTnS에서는 도메인 온톨로지와 벡터 검색을 결합해 문서 간 관계가 검색에 반영되도록 했습니다. 기록된 범위는 IDP 내부 모듈, 지자체 2곳의 유사 시스템 구축 완료, 진행 중인 에너지 데이터 거버넌스 멀티에이전트 과제입니다. 개념적으로 벡터 검색은 의미 유사도를 찾고 명시적인 개체·관계는 사업, 조직이나 문서 관계를 기준으로 질의를 제한하거나 확장할 수 있습니다. 그래프가 항상 유리하다고 가정하기보다 구체 질의와 기준 검색 비교로 설명하겠습니다. 원문 버전, 권한과 근거 연결은 여전히 필요하며, 입증할 수 없는 그래프 DB명·랭킹 식·개선율은 주장하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-17.svg)

### Follow-up 1: Give me a concrete retrieval example.

For an illustrative IDP query, a user might ask for the amendment connected to a particular contract. Similar wording alone may retrieve the original contract or another client’s version. An authorized entity relationship plus version and date filters can narrow the candidate evidence before ranking.

**구체적인 검색 예시를 들어 주세요.**

설명용 IDP 예시로 특정 계약에 연결된 변경 문서를 찾는 요청이 있습니다. 유사 문구만으로는 원계약이나 다른 고객 버전이 나올 수 있습니다. 권한이 있는 개체 관계와 버전·날짜 필터로 후보 근거를 좁힌 후 랭킹할 수 있습니다.

**Design notes / 도해 포인트**

- Ingestion is asynchronous; a query does not parse every source document again.
  수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다.
- Filter before exposing context; use current authority for sensitive decisions.
  문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다.
- For ontology questions, add entity relationships alongside lexical and vector indexes.
  온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

## 30. How would you design chunking and hybrid retrieval? (V6-18)

I'd preserve document structure, tables, headings and stable source identifiers. Chunk size and overlap would be tested against the real questions, not fixed by habit. Lexical retrieval helps exact codes and names; dense retrieval helps semantic matches. I would combine candidates, deduplicate, rerank where it helps and pass only permitted evidence to generation. Evaluation should isolate retrieval recall from answer quality so we can locate the failure.

**청킹과 하이브리드 검색을 어떻게 설계합니까?**

문서 구조·표·제목과 안정적인 출처 ID를 보존하겠습니다. 청크 크기와 중첩은 습관으로 정하지 않고 실제 질문으로 시험합니다. 어휘 검색은 코드·이름, 밀집 검색은 의미 연결에 유리합니다. 후보 결합·중복 제거·필요한 재순위화를 거쳐 허용 근거만 생성에 전달하고 검색 회수와 답변 품질을 분리 평가하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-18.svg)

### Follow-up 1: Why not retrieve more chunks every time?

More context can add noise, latency and conflicting evidence. I would measure marginal value and use relevance thresholds or abstention rather than fill the window.

**항상 더 많은 청크를 가져오면 안 됩니까?**

잡음·지연·근거 충돌이 늘 수 있습니다. 추가 가치와 관련성을 측정하고 문맥을 채우기보다 임계값과 답변 보류를 쓰겠습니다.

**Design notes / 도해 포인트**

- Ingestion is asynchronous; a query does not parse every source document again.
  수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다.
- Filter before exposing context; use current authority for sensitive decisions.
  문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다.
- For ontology questions, add entity relationships alongside lexical and vector indexes.
  온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217)

## 31. How would you stop RAG from leaking tenant data? (V6-19)

Authorization must constrain retrieval before evidence reaches the model. I would attach tenant and document permissions to indexed content, enforce them in the retrieval path and revalidate source access when serving references. Caches, rerankers, logs and evaluation datasets must preserve the same boundary. I would test negative cases explicitly: a relevant document that the user is not allowed to see must not appear in context or citations.

**RAG의 고객 간 데이터 누출을 어떻게 막습니까?**

근거가 모델에 닿기 전에 권한으로 검색을 제한해야 합니다. 색인에 고객·문서 권한을 붙이고 검색 경로에서 강제하며 출처 제공 때도 접근을 재확인하겠습니다. 캐시·재순위화·로그·평가 데이터에도 같은 경계가 필요합니다. 관련성이 높아도 권한 없는 문서는 문맥·인용에 나오지 않는지 부정 사례를 시험하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-19.svg)

### Follow-up 1: Can a system prompt enforce that boundary?

It can describe policy, but enforcement belongs in trusted software. The model must never receive data the caller is unauthorized to access.

**시스템 프롬프트로 권한 경계를 지킬 수 있습니까?**

정책 설명은 가능하지만 강제는 신뢰할 수 있는 소프트웨어가 해야 합니다. 호출자가 권한 없는 데이터를 모델에 전달하면 안 됩니다.

**Design notes / 도해 포인트**

- Ingestion is asynchronous; a query does not parse every source document again.
  수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다.
- Filter before exposing context; use current authority for sensitive decisions.
  문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다.
- For ontology questions, add entity relationships alongside lexical and vector indexes.
  온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 32. How do you evaluate and refresh a RAG system? (V6-20)

I'd maintain versioned questions with expected evidence, accepted answers and permission cases. Retrieval metrics, answer faithfulness, correctness and abstention need separate review. Automated judging helps scale, but I'd calibrate it with human assessments and difficult examples. Updates require versioned documents, incremental indexing, deletion propagation and cache invalidation. I'd compare old and new indexes before promotion and keep a rollback path.

**RAG를 어떻게 평가하고 최신화합니까?**

기대 근거·수용 답변·권한 사례가 있는 질문을 버전 관리하겠습니다. 검색 지표·근거 충실도·정답성·보류 판단을 따로 봅니다. 자동 평가는 사람 평가와 어려운 사례로 보정합니다. 문서 버전·증분 색인·삭제 전파·캐시 무효화가 필요하며 승격 전에 이전 색인과 비교하고 롤백 경로를 유지하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-20.svg)

### Follow-up 1: Is an LLM judge sufficient for release?

Not for every risk. I'd check judge bias and disagreements, and keep deterministic checks and human review for material errors or irreversible actions.

**LLM 평가자만으로 출시해도 됩니까?**

모든 위험에 충분하지는 않습니다. 평가자 편향·불일치를 확인하고 중대한 오류나 되돌리기 어려운 실행은 결정적 검증·사람 검토를 유지하겠습니다.

**Design notes / 도해 포인트**

- Ingestion is asynchronous; a query does not parse every source document again.
  수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다.
- Filter before exposing context; use current authority for sensitive decisions.
  문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다.
- For ontology questions, add entity relationships alongside lexical and vector indexes.
  온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

## 33. How would you run DocuOps on H100 infrastructure? (V6-27)

For DocuOps, I would start with a reference deployment for a proof-oriented document workflow. I would separate document intake and CPU parsing from GPU model work, then connect the stages through durable jobs and bounded queues. I would first confirm the exact H100 configuration, model, context length and concurrency. Memory must cover weights, runtime overhead and the KV cache, with headroom for the workload. I would benchmark realistic documents and burst traffic, measuring accepted documents per hour, tail latency and cost. An H100 does not solve poor parsing, unnecessary model calls or a slow review step.

**H100 기반에서 DocuOps를 어떻게 운영하겠습니까?**

DocuOps는 근거 중심의 문서 업무를 처리하는 참조 배포 구조에서 시작하겠습니다. 문서 접수·CPU 파싱과 GPU 모델 처리를 분리하고 영속 작업과 한도가 있는 대기열로 연결하겠습니다. 먼저 정확한 H100 구성, 모델, 문맥 길이와 동시성을 확인하겠습니다. 가중치, 런타임 오버헤드와 KV 캐시를 포함해 메모리를 산정하고 여유를 두겠습니다. 실제 문서와 집중 유입으로 시간당 수용 문서, 꼬리 지연과 원가를 측정하겠습니다. H100이 파싱 문제, 불필요한 모델 호출이나 검토 병목을 해결해 주지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-27.svg)

### Follow-up 1: How much GPU memory do you need?

As a rough weight-only estimate, parameters times bytes per parameter is a starting point: a hypothetical eight-billion-parameter BF16 model is about sixteen billion bytes before overhead. KV cache, activations, batch size and runtime allocations are additional. I would measure the actual deployment before committing capacity.

**GPU 메모리는 얼마나 필요합니까?**

대략적인 가중치만 보면 파라미터 수에 파라미터당 바이트를 곱합니다. 예시로 80억 파라미터 BF16 모델은 오버헤드 전 약 160억 바이트입니다. KV 캐시, 활성값, 배치와 런타임 할당은 별도이므로 실제 배포를 측정한 뒤 용량을 약속하겠습니다.

**Design notes / 도해 포인트**

- CPU parsing, GPU inference and human review are separate capacity stages.
  CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다.
- An H100 is an optional proposed inference target, not a confirmed deployment count.
  H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다.
- Processing success is not field accuracy; acknowledge only after durable completion.
  처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [vLLM / Automatic prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)

## 34. Explain KV cache and batching in an LLM server. (V6-28)

KV cache retains attention keys and values for preceding tokens so generation avoids recomputing them at every step. It consumes memory as concurrent sequences and context grow. Batching improves resource use but can affect waiting time and fairness. I would benchmark representative prompt and output lengths, arrivals and cancellation. Prefix reuse requires correct isolation and exact compatibility; it is not permission to reuse private context across users.

**LLM 서빙의 KV 캐시와 배칭을 설명해 주세요.**

KV 캐시는 이전 토큰의 어텐션 key·value를 보관해 생성 단계의 반복 계산을 줄입니다. 동시 시퀀스와 문맥이 늘면 메모리도 늘어납니다. 배칭은 자원 활용을 높이지만 대기·공정성에 영향을 줍니다. 실제 입력·출력 길이, 유입과 취소를 시험하고 prefix 재사용에도 격리·호환성을 지켜 사용자 간 비공개 맥락을 섞지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-28.svg)

### Follow-up 1: Why can throughput improve while user latency gets worse?

Queueing and batching can increase waiting time even when aggregate token throughput rises. I would inspect per-request latency and tail behaviour, not only total tokens per second.

**처리량이 늘어도 사용자 지연은 왜 나빠집니까?**

전체 토큰 처리량이 늘어도 큐·배칭 대기가 증가할 수 있습니다. 초당 토큰뿐 아니라 요청별 지연과 꼬리 지연을 보겠습니다.

**Design notes / 도해 포인트**

- KV bytes ≈ 2 × layers × tokens × KV heads × head dimension × bytes, summed over sequences.
  KV 바이트는 계층·토큰·KV 헤드·헤드 차원·자료형 바이트에 비례하며 시퀀스별 합산합니다.
- Weights, activations and allocator overhead are additional; throughput and latency are different objectives.
  가중치·활성값·할당 부하는 추가이며 처리량·지연은 다른 목표입니다.
- Speculative sampling needs its acceptance correction; the optional branch is not ordinary decoding.
  추측 샘플링에는 수락 교정이 필요하며 선택 분기는 일반 디코딩과 다릅니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [vLLM / Automatic prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)

## 35. How would you choose precision and quantization? (V6-29)

I'd compare weight memory, runtime support, task quality and latency on the actual deployment. Lower-bit weights can reduce storage and bandwidth needs, but kernels, hardware and workload determine speed. Numeric extraction, rare terms and long-context tasks need explicit regression checks. I'd separate training-time methods such as QLoRA from serving-time quantization decisions and measure accepted outcomes per cost, not assume fewer bits always win.

**정밀도와 양자화를 어떻게 선택합니까?**

실제 배포에서 가중치 메모리·런타임 지원·작업 품질·지연을 비교하겠습니다. 저비트 가중치는 저장·대역폭을 줄일 수 있지만 속도는 커널·하드웨어·부하에 달려 있습니다. 수치 추출·희귀어·긴 문맥을 회귀 검증하고 QLoRA 같은 학습 방식과 서빙 양자화 선택을 구분해 수용 결과당 비용으로 평가하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-29.svg)

### Follow-up 1: Does four-bit storage mean four-bit arithmetic everywhere?

No. Dequantization, compute precision, adapters and runtime allocations can use different representations. I would inspect the supported implementation and measure actual memory.

**4비트 저장이면 모든 연산이 4비트입니까?**

아닙니다. 역양자화·연산·어댑터·런타임 할당은 다른 표현을 쓸 수 있습니다. 지원 구현을 확인하고 실제 메모리를 측정하겠습니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.
  Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [QLoRA paper](https://arxiv.org/abs/2305.14314), [vLLM / Automatic prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)

## 36. How would you design capacity and admission control? (V6-30)

I'd model workload distributions: prompt length, output length, document pages, OCR needs and burst arrivals. I'd define latency targets, bounded queues, concurrency limits and overload behaviour, then load-test the full pipeline. Monthly document totals are not GPU benchmarks. I'd monitor queue age and work in progress, reserve headroom and define when to defer, reject or route work. Scaling must protect downstream systems as well as inference.

**용량과 유입 제어를 어떻게 설계합니까?**

입력·출력 길이, 문서 페이지, OCR와 집중 유입의 분포를 보겠습니다. 지연 목표·제한 큐·동시성·과부하 동작을 정하고 전체 경로를 부하 시험합니다. 월 문서 합계는 GPU 벤치마크가 아닙니다. 큐 대기와 진행량·여유를 관측하고 지연·거절·라우팅 조건을 정하며 추론뿐 아니라 후단도 보호하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-30.svg)

### Follow-up 1: Would adding H100s solve the bottleneck?

Only if GPU capacity is the constraint. Parsing, external APIs, storage or human review may dominate. I would profile the end-to-end workflow first.

**H100을 더 넣으면 병목이 해결됩니까?**

GPU가 제약일 때만 그렇습니다. 파싱·외부 API·저장소·사람 검토가 지배적일 수 있어 전체 경로를 먼저 프로파일링하겠습니다.

**Design notes / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [vLLM / Automatic prefix caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)

## 37. Would you start with microservices or a modular monolith? (V6-46)

I'd start from domain boundaries, team capacity, deployment needs and operational cost. A modular monolith can preserve clear interfaces without paying distributed-systems overhead too early. Services are useful when independent scaling, ownership or release needs justify them. I'd avoid splitting shared transactions casually and define contracts and observability before extraction. The right architecture makes changes safer and ownership clearer; service count isn't the success measure.

**마이크로서비스와 모듈러 모놀리스 중 무엇으로 시작합니까?**

도메인 경계·팀 역량·배포 요구·운영 비용에서 출발하겠습니다. 모듈러 모놀리스는 분산 비용을 일찍 지불하지 않고 인터페이스를 분리할 수 있습니다. 독립 확장·책임·릴리스 요구가 정당화할 때 서비스를 나누고 공유 트랜잭션을 쉽게 분할하지 않겠습니다. 변경 안전성과 책임 명확성이 목표이지 서비스 수가 성과는 아닙니다.

![Reference schematic](../cue/v6/diagrams/V6-46.svg)

### Follow-up 1: What would you extract first?

A bounded capability with clear ownership and a measurable constraint, where the interface and data boundary can be tested. I would compare that against improving the current module.

**어떤 부분을 먼저 분리합니까?**

책임과 측정 가능한 제약이 분명하고 인터페이스·데이터 경계를 시험할 수 있는 역량입니다. 기존 모듈 개선과 비교하겠습니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.
  CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/), [PostgreSQL / Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

## 38. How do you protect a distributed workflow from partial failure? (V6-47)

I'd define transaction boundaries and business invariants first. Local transactions, idempotent commands, durable state and explicit compensation can support a long-running workflow, but compensation isn't always a true undo. Timeouts need reconciliation, retries need limits and backoff, and dependencies need failure isolation. I would test duplicate, delayed and out-of-order events, including a downstream success whose response is lost.

**분산 업무의 부분 실패를 어떻게 다룹니까?**

트랜잭션 경계와 업무 불변 조건을 먼저 정하겠습니다. 로컬 트랜잭션·멱등 명령·영속 상태·명시적 보상으로 장기 업무를 지원할 수 있지만 보상이 완전한 취소는 아닙니다. timeout에는 대사, 재시도에는 한도·backoff, 의존성에는 격리가 필요합니다. 중복·지연·역순과 성공 응답 유실을 시험하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-47.svg)

### Follow-up 1: What is the retry storm risk?

Retries can amplify an overloaded dependency. I would use deadlines, bounded retry budgets, jitter, admission control and a clear owner for recovery.

**재시도 폭주의 위험은 무엇입니까?**

과부하 후단에 부하를 더할 수 있습니다. 기한·재시도 예산·jitter·유입 제어와 복구 책임자를 두겠습니다.

**Design notes / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Apache Kafka / Design](https://kafka.apache.org/41/design/design/), [PostgreSQL / Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

## 39. What testing strategy would you use for an AI-enabled platform? (V6-48)

I'd combine deterministic unit and integration tests, contract tests at service boundaries, AI evaluation sets and end-to-end customer journeys. I'd isolate nondeterminism so a model change doesn't make all software tests unstable. I'd test data permissions, failed tools, cancellation and degraded operation as well as happy paths. Release criteria would join engineering and QA evidence with Product's acceptance criteria, while keeping each team's ownership explicit.

**AI 플랫폼에 어떤 테스트 전략을 쓰겠습니까?**

단위·통합·서비스 계약 테스트, AI 평가셋과 고객 전체 여정을 결합하겠습니다. 비결정성을 분리해 모델 변경이 소프트웨어 시험 전체를 불안정하게 하지 않게 합니다. 정상 경로 외에 권한·도구 실패·취소·축소 운영도 시험합니다. 개발·QA 근거와 Product 수용 기준을 연결하되 각 팀 책임을 명확히 하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-48.svg)

### Follow-up 1: Are snapshot tests enough for model output?

Exact text equality may reject valid variations and miss meaningful errors. I would test structured fields, grounded claims and task outcomes, with calibrated semantic review where needed.

**모델 출력의 snapshot 비교로 충분합니까?**

문자 일치는 유효한 표현 차이를 거부하고 중요한 오류를 놓칠 수 있습니다. 필드·근거 주장·작업 결과와 필요한 의미 검토를 사용하겠습니다.

**Design notes / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

## 40. How would you draw a production AI software stack? (V6-61)

I'd separate the client and APIs, identity and policy, orchestration, retrieval and operational data, model serving, and infrastructure. Evaluation and observability span those layers. I'd draw trust boundaries and distinguish the software that proposes a result from the service that commits an action. Product requirements determine which components are necessary; a tool list alone isn't an architecture.

**운영 AI 소프트웨어 스택을 어떻게 그리겠습니까?**

클라이언트·API, 신원·정책, 오케스트레이션, 검색·운영 데이터, 모델 서빙과 인프라를 분리하겠습니다. 평가·관측은 여러 계층에 걸칩니다. 신뢰 경계를 그리고 결과 제안과 실행 커밋의 서비스를 구분하겠습니다. 필요한 구성요소는 제품 요구가 결정하며 도구 목록 자체가 아키텍처는 아닙니다.

![Reference schematic](../cue/v6/diagrams/V6-61.svg)

### Follow-up 1: Where would you enforce a customer permission?

At the trusted API and data-access boundaries, including retrieval and tool execution. A model prompt can describe policy but cannot replace authorization.

**고객 권한은 어디에서 강제합니까?**

검색과 도구 실행을 포함한 신뢰 API·데이터 접근 경계에서 강제합니다. 프롬프트의 정책 설명이 권한 검증을 대체하지는 않습니다.

**Design notes / 도해 포인트**

- Data path, control configuration and artifact distribution are separate edge types.
  요청 데이터·제어 설정·아티팩트 배포를 서로 다른 선으로 표시했습니다.
- Cloud Run, GKE, EKS or managed endpoints are deployment options, not mandatory stages.
  Cloud Run·GKE·EKS·관리형 엔드포인트는 배포 대안이지 필수 처리 단계가 아닙니다.
- IAM and service perimeters complement, not replace, tenant and business checks.
  IAM·서비스 경계는 테넌트·업무 검증을 대체하지 않고 보완합니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/)

## 41. How would you separate the AI control plane and request path? (V6-62)

The request path handles authenticated inference, retrieval and tool execution under a selected configuration. The control plane manages versions, experiments, rollout policy and access configuration. I'd make promotion explicit and keep serving on a tested version if configuration services fail, subject to security policy. Shared telemetry connects the paths without allowing a live experiment to silently alter every production request.

**AI 제어 평면과 요청 처리 경로를 어떻게 구분합니까?**

요청 경로는 선택한 설정으로 인증된 추론·검색·도구 실행을 처리합니다. 제어 평면은 버전·실험·배포 정책·접근 설정을 관리합니다. 승격을 명확히 하고 설정 서비스 장애 때 보안 정책에 따라 검증 버전을 사용하게 하겠습니다. 공통 관측으로 연결하되 실험이 모든 운영 요청을 조용히 바꾸지 않게 합니다.

![Reference schematic](../cue/v6/diagrams/V6-62.svg)

### Follow-up 1: Is the model registry the production service?

No. It tracks artifacts and metadata; serving loads an approved artifact and handles requests. The release must connect both with a verified version and rollback path.

**모델 레지스트리가 운영 서빙 서비스입니까?**

아닙니다. 레지스트리는 아티팩트·메타데이터를 추적하고 서빙은 승인된 아티팩트로 요청을 처리합니다. 검증 버전과 롤백 경로로 연결해야 합니다.

**Design notes / 도해 포인트**

- Data path, control configuration and artifact distribution are separate edge types.
  요청 데이터·제어 설정·아티팩트 배포를 서로 다른 선으로 표시했습니다.
- Cloud Run, GKE, EKS or managed endpoints are deployment options, not mandatory stages.
  Cloud Run·GKE·EKS·관리형 엔드포인트는 배포 대안이지 필수 처리 단계가 아닙니다.
- IAM and service perimeters complement, not replace, tenant and business checks.
  IAM·서비스 경계는 테넌트·업무 검증을 대체하지 않고 보완합니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/)

## 42. How would you whiteboard the decoder inside an LLM service? (V6-73)

I would draw token embeddings and positional information, then repeated attention and feed-forward blocks with residual connections and normalization. In causal attention, each position can attend only to allowed preceding positions and itself. The attention calculation uses QKᵀ divided by the square root of the key dimension, a mask and softmax, followed by multiplication with V. The final projection gives next-token logits. The original Transformer is encoder-decoder; many language models use a decoder-only variant. Exact normalization order and position encoding depend on the model. I would connect this to context cost, KV-cache memory and inference latency rather than claim that BEN uses a specific architecture.

**LLM 서비스 내부의 디코더를 어떻게 설명하겠습니까?**

토큰 임베딩·위치 정보 뒤에 어텐션과 피드포워드 블록이 반복되고 잔차 연결·정규화가 배치되는 구조를 그리겠습니다. 인과 어텐션에서 각 위치는 허용된 앞선 위치와 자기 자신만 참조합니다. QKᵀ를 키 차원의 제곱근으로 나눈 뒤 마스크·소프트맥스를 적용하고 V를 곱합니다. 최종 투영은 다음 토큰 로짓을 만듭니다. 원 논문은 인코더-디코더 구조이고 많은 언어 모델은 디코더 전용 변형입니다. 정규화 순서와 위치 인코딩은 모델마다 다릅니다. 이를 문맥 비용·KV 캐시 메모리·추론 지연에 연결하되 BEN의 특정 구조를 단정하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-73.svg)

### Follow-up 1: Why is a causal mask not an authorization boundary?

It controls which token positions interact, not which customer records the application is allowed to retrieve. Tenant permissions must be enforced before private data enters the context and again at action execution.

**인과 마스크가 권한 경계가 아닌 이유는 무엇입니까?**

토큰 위치 간 참조를 제한할 뿐 어떤 고객 기록을 검색할 권한이 있는지 판단하지 않습니다. 비공개 데이터를 문맥에 넣기 전과 실제 실행 시 애플리케이션에서 테넌트 권한을 검증해야 합니다.

**Design notes / 도해 포인트**

- Canonical teaching view; modern decoder variants differ in norm and position encoding.
  학습용 대표 구조이며 현대 디코더의 정규화·위치 인코딩은 모델마다 다릅니다.
- Attention = softmax((QKᵀ / √dₖ) + mask)V; a token mask is not tenant authorization.
  어텐션 식의 토큰 마스크는 테넌트 권한 검증이 아닙니다.
- Expand first: one block, then cache reuse, then the application trust boundary.
  먼저 블록 하나를 그리고 캐시 재사용·애플리케이션 신뢰 경계로 확장하세요.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Attention Is All You Need · original paper](https://arxiv.org/abs/1706.03762)

## 43. What does Docker isolate, and what does it not isolate? (V6-85)

An image packages application files and dependencies; a container is a running isolated process with a writable layer. Linux namespaces provide isolated views and cgroups account for and limit resources. Containers normally share a host kernel, unlike a virtual machine with its own guest kernel. On a Mac, Linux containers generally run inside a Linux virtual machine. That distinction matters for security, GPU access and filesystem performance. I would use an unprivileged runtime configuration and explicit resource limits, and avoid presenting a container boundary as equivalent to a dedicated hardware boundary.

**Docker는 무엇을 격리하고 무엇은 격리하지 않습니까?**

이미지는 애플리케이션 파일·의존성을 담고 컨테이너는 쓰기 계층을 가진 실행 중인 격리 프로세스입니다. 리눅스 네임스페이스는 격리된 뷰를 제공하고 cgroup은 자원을 계측·제한합니다. 컨테이너는 일반적으로 호스트 커널을 공유하며 자체 게스트 커널을 쓰는 VM과 다릅니다. Mac의 리눅스 컨테이너는 보통 리눅스 VM 안에서 실행됩니다. 이 차이는 보안·GPU 접근·파일시스템 성능에 중요합니다. 비특권 실행과 명시적인 자원 제한을 적용하고 컨테이너 경계를 전용 하드웨어 격리와 동일시하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-85.svg)

### Follow-up 1: If the image works locally, is production reproducibility guaranteed?

No. Architecture, drivers, external configuration, secrets, mounted data and service dependencies still differ. I would pin the image digest and test the deployment environment.

**로컬에서 이미지가 실행되면 운영 재현성이 보장됩니까?**

아닙니다. CPU 아키텍처·드라이버·외부 설정·비밀값·마운트 데이터·서비스 의존성이 다를 수 있습니다. 이미지 다이제스트를 고정하고 배포 환경에서 검증하겠습니다.

**Design notes / 도해 포인트**

- A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.
  리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다.
- An image does not include the host GPU driver, and a writable layer is not durable storage.
  이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다.
- Image integrity, runtime authorization and model artifact integrity are distinct checks.
  이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Docker · containers and images](https://docs.docker.com/get-started/docker-overview/), [Docker · resource constraints](https://docs.docker.com/engine/containers/resource_constraints/)

## 44. How would you build a reproducible and secure AI service image? (V6-86)

I would pin the base image and dependencies, use a multi-stage build where useful, and keep build tools and secrets out of the runtime layer. I would scan the image, generate an inventory such as an SBOM, and promote the same tested digest across environments. Model weights can be separately versioned artifacts rather than repeatedly baked into a huge image, provided loading, integrity and availability are controlled. The service runs as a non-root user with restricted write paths. A vulnerability scan is one gate, not proof that application permissions or model artifacts are safe.

**재현 가능하고 안전한 AI 서비스 이미지를 어떻게 만들겠습니까?**

기반 이미지·의존성을 고정하고 유효한 경우 멀티스테이지 빌드를 사용해 빌드 도구와 비밀값을 런타임 계층에서 제외하겠습니다. 이미지 스캔·SBOM 같은 구성 목록을 만들고 동일한 검증 다이제스트를 환경 간 승격하겠습니다. 모델 가중치는 로딩·무결성·가용성을 통제한다면 거대한 이미지에 반복 포함하는 대신 별도 버전 아티팩트로 둘 수 있습니다. 서비스는 비루트 사용자와 제한된 쓰기 경로로 실행합니다. 취약점 스캔은 하나의 관문이며 애플리케이션 권한이나 모델 아티팩트의 안전성을 증명하지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-86.svg)

### Follow-up 1: Can a secret copied in an earlier layer be removed safely by deleting it later?

No. It may remain in image layers or build artifacts. I would use build-secret mechanisms and runtime secret injection, then rotate any exposed credentials.

**앞 계층에 복사한 비밀값을 뒤에서 지우면 안전합니까?**

아닙니다. 이미지 계층이나 빌드 산출물에 남을 수 있습니다. 빌드 비밀값 전달 기능과 런타임 주입을 사용하고 노출된 자격증명은 교체하겠습니다.

**Design notes / 도해 포인트**

- A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.
  리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다.
- An image does not include the host GPU driver, and a writable layer is not durable storage.
  이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다.
- Image integrity, runtime authorization and model artifact integrity are distinct checks.
  이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Docker · multi-stage builds](https://docs.docker.com/build/building/multi-stage/)

## 45. How do networking and storage affect a containerized AI service? (V6-87)

I would distinguish container-local ports from published host ports, and use service discovery instead of assuming localhost means another container. The writable container layer is disposable; persistent data belongs in an appropriate volume or external store. Model artifacts should be versioned and integrity-checked, while caches need quotas and a clear lifecycle. I would test file permissions, concurrent writers and restart behavior. For a multi-instance service, a local volume is not automatically shared durable storage, and persisting a cache does not make it the authoritative database.

**컨테이너 AI 서비스에서 네트워크·스토리지를 어떻게 설계하겠습니까?**

컨테이너 내부 포트와 호스트에 게시한 포트를 구분하고 localhost가 다른 컨테이너라고 가정하지 않고 서비스 디스커버리를 사용하겠습니다. 컨테이너 쓰기 계층은 소모성이고 영속 데이터는 적절한 볼륨·외부 저장소에 둡니다. 모델 아티팩트는 버전·무결성을 검증하고 캐시는 할당량·수명 주기를 정하겠습니다. 파일 권한·동시 쓰기·재시작 동작을 시험합니다. 여러 인스턴스에서 로컬 볼륨이 자동으로 공유 영속 저장소가 되는 것은 아니며 캐시를 영속화해도 권위 있는 원장이 되지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-87.svg)

### Follow-up 1: Why can the service not reach its database through localhost?

In separate network namespaces, localhost points to the service container itself. I would use the database service name and verify DNS, routes, credentials and access policy.

**서비스가 localhost로 DB에 접근하지 못하는 이유는 무엇입니까?**

서로 다른 네트워크 네임스페이스에서 localhost는 해당 서비스 컨테이너 자신을 가리킵니다. DB 서비스 이름을 사용하고 DNS·경로·자격증명·접근 정책을 확인하겠습니다.

**Design notes / 도해 포인트**

- A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.
  리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다.
- An image does not include the host GPU driver, and a writable layer is not durable storage.
  이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다.
- Image integrity, runtime authorization and model artifact integrity are distinct checks.
  이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Docker · container networking](https://docs.docker.com/engine/network/), [Docker · volumes](https://docs.docker.com/engine/storage/volumes/)

## 46. How does Kubernetes turn a Deployment into running AI Pods? (V6-89)

I would draw the API server as the control entry point and etcd as cluster-state storage accessed through the API server. Controllers reconcile desired replicas; the scheduler assigns unscheduled Pods to suitable nodes; kubelet uses the container runtime to start and monitor workloads. These are control paths, separate from an inference request flowing through a load balancer, Service data plane and ready endpoint. A GPU device plugin advertises available resources, and scheduling still depends on requests, taints, affinity and capacity. A Deployment is not a proxy in the request path.

**Kubernetes는 Deployment를 어떻게 실행 중인 AI Pod로 만듭니까?**

API 서버를 제어 진입점으로, etcd를 API 서버를 통해 접근하는 클러스터 상태 저장소로 그리겠습니다. 컨트롤러는 희망 복제본 수를 조정하고 스케줄러는 미배치 Pod를 적합한 노드에 할당하며 kubelet은 컨테이너 런타임으로 실행·관측합니다. 이는 로드밸런서·Service 데이터 경로·준비된 엔드포인트를 통과하는 추론 요청과 별도입니다. GPU 디바이스 플러그인은 가용 자원을 알리며 배치는 요청량·taint·affinity·용량에 좌우됩니다. Deployment는 요청 경로의 프록시가 아닙니다.

![Reference schematic](../cue/v6/diagrams/V6-89.svg)

### Follow-up 1: If the API server is unavailable, must every existing request immediately fail?

Not necessarily. Existing data-plane paths and workloads can continue, while scheduling, reconciliation and configuration changes are impaired. The actual behavior depends on the affected components and dependencies.

**API 서버가 중단되면 기존 요청도 즉시 전부 실패합니까?**

반드시 그렇지는 않습니다. 기존 데이터 경로·워크로드는 계속 동작할 수 있지만 스케줄링·조정·설정 변경은 영향을 받습니다. 실제 동작은 중단된 구성요소와 의존성에 달려 있습니다.

**Design notes / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Kubernetes · cluster architecture and schematic](https://kubernetes.io/docs/concepts/architecture/)

## 47. How would you draw Kubernetes ingress, Service routing and network policy? (V6-90)

I would show a client reaching the configured load balancer and an installed Gateway or Ingress controller, which routes to a Service-backed ready endpoint. An Ingress object alone does not create a functioning controller. A Service defines a stable access abstraction; endpoint forwarding is implemented by the cluster data plane, which may use kube-proxy or another implementation. NetworkPolicy can restrict supported L3/L4 traffic only when enforced by a capable network plugin. It does not replace application authorization, and outbound DNS, model APIs and databases need explicit consideration.

**Kubernetes 인입·Service 라우팅·네트워크 정책을 어떻게 그리겠습니까?**

클라이언트가 설정된 로드밸런서와 설치된 Gateway·Ingress 컨트롤러에 도달해 Service로 연결되는 준비된 엔드포인트로 라우팅되는 구조를 그리겠습니다. Ingress 객체만으로 컨트롤러가 생기지 않습니다. Service는 안정적인 접근 추상화이며 전달은 kube-proxy 또는 다른 구현의 클러스터 데이터 경로가 수행합니다. NetworkPolicy는 이를 지원하는 네트워크 플러그인이 적용할 때 지원 범위의 L3·L4 트래픽을 제한합니다. 애플리케이션 권한을 대체하지 않으며 DNS·외부 모델 API·DB로 나가는 경로도 고려해야 합니다.

![Reference schematic](../cue/v6/diagrams/V6-90.svg)

### Follow-up 1: Can a default-deny policy prove tenant isolation?

No. I would also test identity, application checks, storage access, cache keys and administrative privileges. Network isolation is only one layer.

**기본 거부 정책이면 테넌트 격리가 증명됩니까?**

아닙니다. 신원·애플리케이션 검증·저장소 접근·캐시 키·관리자 권한도 시험하겠습니다. 네트워크 격리는 한 계층일 뿐입니다.

**Design notes / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Kubernetes · Service](https://kubernetes.io/docs/concepts/services-networking/service/), [Kubernetes · NetworkPolicy](https://kubernetes.io/docs/concepts/services-networking/network-policies/)

## 48. How would you design an AWS production RAG service? (V6-93)

I would put an authenticated application API in front of tenant-aware retrieval, then use either a managed model API such as Bedrock or an explicitly operated serving stack. Documents and indexes have versioned ingestion paths; retrieval enforces customer permissions before context construction. Private subnets, appropriate endpoints, workload IAM roles, encryption and redacted traces support the boundary. EKS is an option when Kubernetes control is justified, not a prerequisite for RAG. I would verify model availability, quotas, data handling and regional connectivity for the selected configuration and benchmark cost per successful workflow.

**AWS 운영 RAG 서비스를 어떻게 설계하겠습니까?**

인증된 애플리케이션 API 뒤에 테넌트별 검색을 두고 Bedrock 같은 관리형 모델 API 또는 직접 운영하는 서빙 스택을 선택하겠습니다. 문서·인덱스의 수집 경로를 버전 관리하고 문맥 구성 전에 고객 권한을 검증합니다. 프라이빗 서브넷·적절한 엔드포인트·워크로드 IAM 역할·암호화·민감정보를 제거한 추적으로 경계를 지원합니다. EKS는 Kubernetes 제어가 필요한 경우의 선택지이지 RAG 필수조건은 아닙니다. 선택한 구성의 모델 제공 범위·할당량·데이터 처리·리전 연결을 확인하고 성공 업무당 비용을 측정하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-93.svg)

### Follow-up 1: Is EKS mandatory if we use Bedrock?

No. The application can run on several compute options. I would choose based on workload lifecycle, control requirements and team operating cost.

**Bedrock을 쓰면 EKS가 필수입니까?**

아닙니다. 애플리케이션은 여러 컴퓨트에서 실행할 수 있습니다. 업무 수명·제어 요구·팀 운영 비용으로 선택하겠습니다.

**Design notes / 도해 포인트**

- Bedrock and EKS serving are alternatives here. EKS is not required for Bedrock.
  Bedrock·EKS 서빙은 이 그림에서 대안이며 Bedrock에 EKS가 필수는 아닙니다.
- Application compute can be selected separately; endpoint and model availability must be verified.
  애플리케이션 컴퓨트는 별도로 선택하고 엔드포인트·모델 가용성을 확인합니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [AWS · Bedrock overview](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [AWS · EKS overview](https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html), [AWS · EKS VPC architecture](https://docs.aws.amazon.com/eks/latest/best-practices/subnets.html)

## 49. How would you choose Cloud Run, GKE or managed model services for an AI product? (V6-97)

I would separate the application API, asynchronous workers, training and model serving before choosing compute. A managed container platform such as Cloud Run can reduce operational work for suitable request-driven services. GKE offers Kubernetes-level scheduling and control when that complexity is justified. Managed model endpoints can separate model operations from application deployment. I would check current region, accelerator, timeout, concurrency and quota support rather than assume any option supports every GPU workload. Cold-start behavior, data locality, service identity and total operating cost decide the choice.

**AI 제품에서 Cloud Run·GKE·관리형 모델 서비스를 어떻게 선택하겠습니까?**

컴퓨트를 고르기 전에 애플리케이션 API·비동기 워커·학습·모델 서빙을 분리하겠습니다. Cloud Run 같은 관리형 컨테이너 플랫폼은 적합한 요청 기반 서비스의 운영 부담을 줄일 수 있습니다. GKE는 복잡성을 감수할 이유가 있을 때 Kubernetes 수준의 스케줄링·제어를 제공합니다. 관리형 모델 엔드포인트로 모델 운영과 애플리케이션 배포를 나눌 수도 있습니다. 모든 GPU 업무가 지원된다고 가정하지 않고 현재 리전·가속기·시간 제한·동시성·할당량을 확인하겠습니다. 콜드 스타트·데이터 위치·서비스 신원·전체 운영 비용으로 결정하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-97.svg)

### Follow-up 1: Is serverless always cheaper for inference?

No. Utilization, minimum capacity, accelerator availability, startup cost and workload duration matter. I would compare the same latency and reliability target.

**서버리스 추론이 항상 더 저렴합니까?**

아닙니다. 사용률·최소 용량·가속기 가용성·시작 비용·작업 시간이 중요합니다. 동일한 지연·신뢰성 목표에서 비교하겠습니다.

**Design notes / 도해 포인트**

- These boxes are deployment choices, not a serial chain of cloud services.
  박스는 클라우드 서비스 처리 순서가 아니라 배포 선택지입니다.
- Do not assume serverless excludes GPUs, or that every region supports every accelerator.
  서버리스가 GPU를 배제하거나 모든 리전이 모든 가속기를 지원한다고 가정하지 않습니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Google Cloud · Cloud Run](https://cloud.google.com/run/docs/overview/what-is-cloud-run), [Google Cloud · GKE cluster architecture](https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture)

## 50. How would you protect a private AI service on GCP without overclaiming isolation? (V6-100)

I would map the identities and data paths first: user to application, workload to storage or model API, and administrators to control services. Short-lived workload credentials and least-privilege IAM reduce reliance on long-lived keys. Network connectivity and VPC Service Controls address different concerns; a service perimeter complements IAM and applies to supported services and configurations. It does not validate an LLM-generated business action. I would test allowed and denied paths, egress, audit logs and emergency access, and keep tenant permission checks inside the application and retrieval layer.

**GCP 비공개 AI 서비스의 격리를 과장하지 않고 어떻게 보호하겠습니까?**

사용자-애플리케이션, 워크로드-저장소·모델 API, 관리자-제어 서비스의 신원·데이터 경로를 먼저 그리겠습니다. 짧은 수명의 워크로드 자격증명·최소 권한 IAM으로 장기 키 의존을 줄입니다. 네트워크 연결과 VPC Service Controls의 목적은 다르며 서비스 경계는 지원되는 서비스·설정에서 IAM을 보완합니다. LLM이 만든 업무 실행을 검증하지는 않습니다. 허용·거부 경로·외부 유출·감사 로그·비상 접근을 시험하고 테넌트 권한은 애플리케이션·검색 계층에서도 검사하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-100.svg)

### Follow-up 1: Should we build active-active across AWS and GCP from day one?

Only if measured business requirements justify identity, data consistency, egress and operational complexity. Portable contracts are useful; duplicating every managed service is not automatically resilience.

**처음부터 AWS·GCP 양쪽에 active-active를 만들어야 합니까?**

신원·데이터 일관성·전송 비용·운영 복잡성을 감수할 사업 요구가 검증됐을 때만 하겠습니다. 이식 가능한 계약은 유용하지만 모든 관리형 서비스를 복제한다고 자동으로 복원력이 생기지는 않습니다.

**Design notes / 도해 포인트**

- VPC Service Controls complements IAM for supported services; it is not application authorization.
  VPC Service Controls는 지원 서비스의 IAM을 보완하며 앱 권한 검증이 아닙니다.
- Network reachability, resource permissions and tenant permissions are separate boundaries.
  네트워크 도달·자원 권한·테넌트 권한은 별도 경계입니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Google Cloud · VPC Service Controls](https://cloud.google.com/vpc-service-controls/docs/overview), [Google Cloud · workload identity federation](https://cloud.google.com/iam/docs/workload-identity-federation)

## 51. Where would you use agents instead of a deterministic workflow? (V6-31)

I would use a fixed workflow when the steps and rules are known, and an agent when selecting the next information source or tool genuinely depends on the evolving task. For a campaign assistant, planning and comparing options may benefit from an agent, while authorization, inventory checks and booking should remain controlled services. I would define a small tool set, explicit state, a step and cost budget, and clear stopping conditions. Multiple agents are justified only if separate responsibilities or parallel work improve measured outcomes enough to cover the extra complexity. My default would be one bounded agent inside a reliable workflow, with expansion driven by evaluation.

**결정적 워크플로 대신 에이전트를 어디에 사용하겠습니까?**

단계와 규칙이 정해져 있으면 고정 워크플로를 쓰고, 진행 상황에 따라 다음 정보원이나 도구를 골라야 할 때 에이전트를 사용하겠습니다. 캠페인 어시스턴트에서는 기획과 옵션 비교에 에이전트가 도움이 될 수 있지만 권한, 재고 검증과 부킹은 통제된 서비스로 두겠습니다. 작은 도구 집합, 명시적 상태, 단계·비용 한도와 종료 조건을 정하겠습니다. 다중 에이전트는 역할 분리나 병렬 작업의 효과가 추가 복잡도를 상쇄할 때 사용하겠습니다. 기본은 신뢰할 수 있는 워크플로 안의 제한된 단일 에이전트이고, 확장은 평가 결과로 결정하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-31.svg)

### Follow-up 1: Our competitors say they use autonomous multi-agent AI.

I would ask which customer tasks it completes better. We can test a multi-agent candidate against a simpler baseline on the same cases, including failure recovery and cost. The architecture label should not substitute for a product result.

**경쟁사는 자율 멀티에이전트 AI를 내세웁니다.**

고객의 어떤 업무를 더 잘 끝내는지 보겠습니다. 같은 사례에서 다중 에이전트와 단순한 기준 구조를 비교하고 복구와 비용까지 평가하겠습니다. 구조의 명칭보다 제품 결과로 판단하겠습니다.

**Design notes / 도해 포인트**

- These are alternatives chosen by failure mechanism, not mandatory stages in a pipeline.
  실패 원인별 대안이며 모두 거쳐야 하는 처리 단계가 아닙니다.
- Use an agent only when variable planning earns its extra risk and operating cost.
  가변 계획이 추가 위험·운영 비용을 정당화할 때 에이전트를 사용합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 52. What do you mean by proof-based agentic document processing? (V6-32)

Here, proof-based means that an output or proposed action carries inspectable evidence and validation results; it is not a claim of formal mathematical proof. In a reference architecture, the extractor returns fields together with document identifiers, page or region references and versions. A verifier checks schema, cross-field rules and whether the cited evidence supports the value. The orchestrator only advances when the required checks pass or a reviewer resolves the exception. Agents can help with ambiguous classification or evidence gathering, but workflow state and permissions belong to the runtime. This makes it possible to explain a result, reproduce a failure and prevent an unsupported statement from automatically becoming a business action.

**Proof-based 에이전트 문서 처리란 무엇을 의미합니까?**

여기서 proof-based는 출력이나 실행 제안에 확인 가능한 근거와 검증 결과가 붙는다는 뜻이며 수학적 형식 증명을 의미하지는 않습니다. 참조 구조에서 추출기는 필드와 함께 문서 식별자, 페이지·영역과 버전을 반환합니다. 검증기는 스키마, 필드 간 규칙과 인용 근거가 값을 뒷받침하는지 검사합니다. 오케스트레이터는 필요한 검사가 통과하거나 검토자가 예외를 해결해야 다음 단계로 갑니다. 에이전트가 모호한 분류나 근거 수집을 도울 수 있지만 업무 상태와 권한은 런타임이 관리합니다. 결과 설명과 장애 재현이 가능해지고 근거 없는 진술이 자동 업무 실행으로 이어지는 것을 막을 수 있습니다.

![Reference schematic](../cue/v6/diagrams/V6-32.svg)

### Follow-up 1: Is an evidence link enough to trust an answer?

No. The link must resolve to the right version and the passage must support the specific claim. Numerical and business-rule checks should run separately. A model can cite a real document and still misread it.

**근거 링크가 있으면 답변을 신뢰해도 됩니까?**

아닙니다. 올바른 버전의 원문으로 연결되고 해당 구간이 구체 주장을 뒷받침해야 합니다. 수치·업무 규칙도 별도로 검사합니다. 모델이 실제 문서를 인용하고도 잘못 읽을 수 있습니다.

**Design notes / 도해 포인트**

- CPU parsing, GPU inference and human review are separate capacity stages.
  CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다.
- An H100 is an optional proposed inference target, not a confirmed deployment count.
  H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다.
- Processing success is not field accuracy; acknowledge only after durable completion.
  처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 53. How would you support multi-turn and multiple chats without mixing context or actions? (V6-33)

I would separate conversational history from durable task state. Each request should identify the tenant, user, conversation and business task. In a multi-turn task, a clarification updates explicit fields rather than relying only on a long transcript. Multiple chats may refer to the same document, but they should not silently share private memory or approvals. Shared evidence can be reused only when permissions and versions match. Before a write, the system rechecks current state and confirms the exact action. I would test chat switching, concurrent edits, stale summaries, reconnects and duplicate submissions. That gives each chat enough context while keeping the shared business state consistent.

**Multi-turn·multi-chat 환경에서 문맥과 실행을 어떻게 분리합니까?**

대화 이력과 영속 업무 상태를 분리하겠습니다. 요청에는 고객, 사용자, 대화와 업무 ID가 있어야 합니다. 여러 턴의 명확화는 긴 대화문에만 의존하지 않고 명시적인 필드를 갱신합니다. 여러 채팅이 같은 문서를 참조할 수는 있지만 비공개 기억이나 승인을 조용히 공유해서는 안 됩니다. 근거는 권한과 버전이 맞을 때만 재사용하고, 쓰기 전에는 현재 상태와 구체 실행을 다시 확인하겠습니다. 채팅 전환, 동시 수정, 오래된 요약, 재접속과 중복 제출을 시험하겠습니다. 이렇게 하면 각 채팅에 필요한 문맥을 제공하면서 공유 업무 상태의 일관성을 유지할 수 있습니다.

![Reference schematic](../cue/v6/diagrams/V6-33.svg)

### Follow-up 1: What if the user changes an amount in another chat?

The business task needs a version check. An earlier approval for a different amount should not authorize the updated action. I would show the conflict, refresh the relevant state and obtain approval for the current payload before committing.

**다른 채팅에서 사용자가 금액을 바꾸면요?**

업무 객체의 버전을 확인해야 합니다. 다른 금액에 대한 이전 승인으로 변경된 실행을 허용해서는 안 됩니다. 충돌을 알리고 상태를 갱신한 뒤 현재 실행 내용에 승인을 받겠습니다.

**Design notes / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 54. When should an agent plan, and when should software decide? (V6-34)

An agent can interpret an ambiguous goal and select among permitted steps. Trusted software should enforce permissions, budgets, schemas, execution limits and business invariants. I would start with a deterministic workflow and add planning only where variability justifies it. Plans need bounded execution, observable state and a safe stop. A capable planner does not gain authority to invent tools, alter policy or commit irreversible changes.

**에이전트의 계획과 소프트웨어 결정을 어떻게 나눕니까?**

에이전트는 모호한 목표를 해석하고 허용 단계에서 선택할 수 있습니다. 권한·예산·스키마·실행 한도·업무 불변 조건은 신뢰 소프트웨어가 강제해야 합니다. 결정적 흐름에서 시작해 변동성이 정당화할 때 계획을 더하고 제한 실행·관측 상태·안전 중단을 둡니다. 계획 능력이 도구·정책·불가역 실행 권한을 뜻하지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-34.svg)

### Follow-up 1: Would multiple agents be more accurate?

Not automatically. Coordination adds latency, cost and correlated errors. I would compare a single-agent or deterministic baseline and add roles only when measured benefit exceeds the overhead.

**멀티에이전트면 더 정확합니까?**

자동으로 그렇지는 않습니다. 조율은 지연·비용·상관 오류를 더합니다. 단일 에이전트·결정적 기준선과 비교해 효과가 부담보다 클 때 역할을 늘리겠습니다.

**Design notes / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 55. What belongs in an AI release evaluation? (V6-37)

I'd combine representative held-out tasks, adversarial cases and operational checks. The evaluation should separate extraction or answer correctness, source support, action validity and appropriate abstention. I'd include permission failures, missing evidence, unsupported languages and downstream outages. Targets come from customer risk and business needs. Automated scores help find regressions, while important disagreements need human review and reproducible traces.

**AI 출시 평가에는 무엇이 포함되어야 합니까?**

대표 분리 작업, 공격적 사례와 운영 검증을 결합하겠습니다. 추출·답변 정확성, 출처 근거, 실행 타당성과 적절한 보류를 나눠 평가합니다. 권한 실패·근거 누락·미지원 언어·후단 장애도 포함합니다. 고객 위험·사업 요구에서 목표를 정하고 자동 점수로 회귀를 찾되 중요한 불일치는 사람 검토와 재현 기록이 필요합니다.

![Reference schematic](../cue/v6/diagrams/V6-37.svg)

### Follow-up 1: What if quality and latency move in opposite directions?

I'd evaluate the feasible trade-off against agreed task criteria. A faster invalid action is not progress; a slower result may also be unusable. The owner makes the choice explicitly.

**품질과 지연이 반대로 움직이면 어떻게 합니까?**

합의한 작업 기준에서 가능한 절충을 평가합니다. 빠른 무효 실행도, 사용할 수 없을 만큼 느린 결과도 개선이 아니므로 책임자가 명시적으로 선택해야 합니다.

**Design notes / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 56. How would you monitor quality drift after launch? (V6-38)

I'd watch input distributions, retrieval coverage, exceptions, corrections and accepted outcomes by customer and task. Changes in forms, policies or upstream systems can reduce quality even when weights stay fixed. I'd sample with appropriate privacy controls and investigate slices rather than rely on an average. A review process should decide whether to repair data, prompts, software or the model. Feedback is evidence to validate, not automatically training truth.

**출시 후 품질 드리프트를 어떻게 관측합니까?**

고객·작업별 입력 분포, 검색 범위, 예외·수정·수용 결과를 보겠습니다. 가중치가 고정돼도 양식·정책·상위 시스템 변화로 품질이 떨어질 수 있습니다. 개인정보 통제 아래 표본과 세부 집단을 조사해 데이터·프롬프트·소프트웨어·모델 중 수정 대상을 정하겠습니다. 피드백은 검증할 근거이지 자동 학습 정답은 아닙니다.

![Reference schematic](../cue/v6/diagrams/V6-38.svg)

### Follow-up 1: Would every thumbs-down become a training example?

No. It may indicate usability, policy disagreement or malicious input rather than model error. I would verify the label and apply consent, rights and data-quality rules.

**모든 부정 피드백을 학습 예제로 씁니까?**

아닙니다. 모델 오류가 아니라 사용성·정책 이견·악성 입력일 수 있습니다. 라벨과 동의·권리·데이터 품질을 확인하겠습니다.

**Design notes / 도해 포인트**

- Canary safety and a statistically valid A/B experiment answer different questions.
  카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다.
- Distribution drift is an investigation signal; it does not by itself prove quality loss.
  분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다.
- Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.
  멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 57. How would you defend an agent against prompt injection and unauthorized actions? (V6-51)

I would treat retrieved documents, user attachments and tool responses as untrusted content. They can provide evidence, but they cannot grant permissions or redefine the system’s rules. The runtime should bind each action to the authenticated user and tenant, validate structured arguments and restrict available tools. Sensitive writes need approval of the specific action, not a general promise to be careful. I would test malicious documents, cross-tenant retrieval, hidden instructions and attempts to exfiltrate data. No single prompt or filter proves security. I would combine enforced boundaries with adversarial tests, auditability and a way to disable risky tools quickly.

**프롬프트 인젝션과 무단 실행으로부터 에이전트를 어떻게 보호합니까?**

검색 문서, 사용자 첨부와 도구 응답을 신뢰할 수 없는 내용으로 취급하겠습니다. 근거를 제공할 수는 있지만 권한을 부여하거나 시스템 규칙을 바꾸지는 못합니다. 런타임에서 모든 실행을 인증된 사용자·고객 권한에 연결하고 구조화 인자를 검증하며 도구를 제한하겠습니다. 민감한 쓰기는 구체적인 실행 내용에 승인을 받겠습니다. 악성 문서, 고객 간 검색 누출, 숨은 지시와 정보 유출 시도를 시험하겠습니다. 프롬프트나 필터 하나로 안전을 입증할 수 없으므로 강제 경계, 공격 평가, 감사와 위험 도구 차단 수단을 함께 두겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-51.svg)

### Follow-up 1: The retrieved document tells the agent to send a file. What happens?

That is document content, not an authorized instruction. A sending tool should be unavailable unless the user’s scope and the approved workflow permit it. Destination and payload checks must run outside the model.

**검색 문서가 파일을 전송하라고 지시하면요?**

그것은 문서 내용이지 승인된 명령이 아닙니다. 사용자 권한과 승인된 업무가 허용할 때만 전송 도구를 열고 목적지·내용 검사는 모델 밖에서 실행해야 합니다.

**Design notes / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 58. How would you design a responsive voice agent that can take actions? (V6-52)

I would separate the conversational stream from business execution. The pipeline needs speech recognition, turn detection, grounded reasoning and streaming speech, but also clear rules for interruptions. A user interrupt should cancel pending generation and audio. It must not be assumed to cancel a business action that has already committed. Before a sensitive action, the system should confirm the relevant details and bind approval to that action. I would trace time to first audio, end-of-turn delay, recognition errors and successful task completion. My direct production evidence is in document workflows, so I would apply that reliability experience while working with specialists on voice and avatar behavior.

**업무를 실행하는 실시간 음성 에이전트를 어떻게 설계하겠습니까?**

대화 스트림과 업무 실행을 분리하겠습니다. 음성 인식, 발화 종료 판단, 근거 기반 추론과 스트리밍 음성뿐 아니라 끼어들기 규칙도 필요합니다. 사용자가 중간에 말하면 대기 중인 생성·오디오를 취소하되 이미 확정된 업무까지 취소됐다고 가정하지 않겠습니다. 민감한 실행 전에는 관련 내용을 확인하고 승인을 해당 실행에 연결하겠습니다. 첫 음성 시간, 발화 종료 후 지연, 인식 오류와 업무 완료를 추적하겠습니다. 제 직접적인 운영 증거는 문서 업무에 있으므로 그 신뢰성 경험을 적용하고 음성·아바타 전문가는 함께 일하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-52.svg)

### Follow-up 1: The user says stop after the booking is sent.

The system should report the actual transaction state. If it committed, stopping speech cannot undo it; cancellation must follow the business rules and the user’s authorization. If the outcome is unknown, reconcile before promising cancellation.

**부킹을 보낸 뒤 사용자가 멈추라고 하면요?**

실제 거래 상태를 알려야 합니다. 확정됐다면 음성을 멈춰도 되돌아가지 않으며 업무 규칙과 권한에 따라 취소해야 합니다. 결과가 불명확하면 확인 전 취소를 약속하지 않겠습니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.
  CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 59. How would you deploy AI in an air-gapped environment? (V6-53)

I'd verify data boundaries, hardware, model and dependency licences, artifact import controls and operational ownership. I'd prepare signed or verified artifacts, offline configuration, monitoring, update and recovery procedures, then test without hidden network dependencies. Vivity AI's air-gapped MLOps and K3s experience gives me relevant context. I would still validate BEN's actual stack and support model rather than promise that a reference design transfers unchanged.

**폐쇄망에 AI를 어떻게 배포하겠습니까?**

데이터 경계·하드웨어·모델과 의존성 라이선스·반입 통제·운영 책임을 확인하겠습니다. 검증 아티팩트·오프라인 설정·관측·갱신·복구 절차를 준비하고 숨은 외부 의존성 없이 시험합니다. Vivity의 폐쇄망 MLOps·K3s 경험을 연결하되 BEN 스택·지원 체계를 검증하지 않고 참조 설계의 동일 적용을 약속하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-53.svg)

### Follow-up 1: Does no internet mean no security risk?

No. Insider access, artifact supply chains, local permissions and data export still matter. I would test those boundaries and maintain an offline incident and patch process.

**인터넷이 없으면 보안 위험도 없습니까?**

아닙니다. 내부 접근·아티팩트 공급망·로컬 권한·데이터 반출도 중요합니다. 경계를 시험하고 오프라인 장애·패치 절차를 유지하겠습니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.
  CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

## 60. How would you handle PII, retention and enterprise compliance? (V6-54)

I'd map data collection, model inputs, storage, logs, vendors and deletion paths. I'd minimize content, restrict access and agree retention and audit requirements with the responsible security and compliance owners. A model, private cloud or product label doesn't establish HIPAA, SOC 2 or GDPR compliance. My security and regulated-system experience helps me translate requirements into engineering controls, while applicability and formal validation need the appropriate owners.

**개인정보·보존·기업 규정 요구를 어떻게 다룹니까?**

수집·모델 입력·저장·로그·외부 업체·삭제 경로를 정리하겠습니다. 내용을 최소화하고 접근을 제한하며 보안·규정 담당자와 보존·감사 요구를 합의합니다. 모델·프라이빗 클라우드·제품 명칭만으로 HIPAA·SOC 2·GDPR 준수를 보장하지 않습니다. 보안·규제 시스템 경험으로 개발 통제를 만들되 적용·공식 검증은 해당 책임자와 확인하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-54.svg)

### Follow-up 1: Can you keep sensitive prompts for future training?

Not by default. I would require an approved purpose, rights, access and retention controls, and an appropriate review of whether the data is necessary.

**민감 프롬프트를 향후 학습용으로 보관해도 됩니까?**

기본으로 보관하지 않습니다. 승인된 목적·권리·접근·보존 통제와 데이터 필요성 검토가 있어야 합니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Separate actual experience from proposed design. Public descriptions do not establish internal implementation.
  실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.
- Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.
  CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 61. How would you draw an agent tool-calling loop? (V6-63)

I'd draw a user goal, bounded context, a model proposal, a policy gate, a tool executor and an observation returned to the next step. State and step budgets are explicit. The tool result is data, not a new instruction with higher authority. Writes require appropriate authorization and confirmation, and a stop condition must exist for failure, completion or budget exhaustion.

**에이전트 도구 호출 루프를 어떻게 그리겠습니까?**

사용자 목표·제한된 맥락·모델 제안·정책 게이트·도구 실행·다음 단계로 돌아가는 관찰을 그리겠습니다. 상태와 단계 예산을 명시합니다. 도구 결과는 데이터이지 상위 권한 지시가 아닙니다. 쓰기에는 적절한 권한·확인이 필요하고 실패·완료·예산 소진의 중단 조건이 있어야 합니다.

![Reference schematic](../cue/v6/diagrams/V6-63.svg)

### Follow-up 1: What stops an infinite retry loop?

Explicit step and time budgets, typed failure states, bounded retries and a human escalation path. The model should not be allowed to extend its own execution budget.

**무한 재시도는 무엇으로 막습니까?**

단계·시간 예산, 명확한 실패 상태, 제한된 재시도와 사람 escalation 경로로 막습니다. 모델 스스로 실행 예산을 늘리게 하면 안 됩니다.

**Design notes / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 62. How would you evaluate a multi-agent design against one agent? (V6-64)

I'd define role boundaries and the shared task state, then compare with a single-agent and deterministic baseline. I'd measure accepted task completion, invalid actions, coordination cost and latency. Independent roles can help with different responsibilities, but agents sharing the same weak evidence can repeat the same error. I'd add another agent only when it provides a measurable benefit and an observable failure boundary.

**멀티에이전트를 단일 에이전트와 어떻게 비교합니까?**

역할 경계와 공유 작업 상태를 정하고 단일 에이전트·결정적 기준선과 비교하겠습니다. 수용 완료·무효 실행·조율 비용·지연을 측정합니다. 역할 분리는 도움이 될 수 있지만 약한 근거를 공유하면 같은 오류를 반복할 수 있습니다. 측정 가능한 이점과 관측할 실패 경계가 있을 때만 에이전트를 늘리겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-64.svg)

### Follow-up 1: Does agent voting prove correctness?

No. Errors may be correlated. I would use external evidence, deterministic checks and human review where the task risk requires them.

**에이전트 다수결이 정확성을 증명합니까?**

아닙니다. 오류는 상관될 수 있습니다. 작업 위험에 따라 외부 근거·결정적 검증·사람 검토를 사용하겠습니다.

**Design notes / 도해 포인트**

- Decision map, not a runtime request path: explain these dimensions and their trade-offs.
  런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요.
- Illustrative design, not BEN internal architecture or a claim of previously using every tool.
  예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.
- Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.
  EdenTnS의 멀티에이전트 거버넌스는 진행 중인 프로젝트와 완료된 시스템의 범위를 구분해 설명하세요.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Ragas evaluation paper](https://arxiv.org/abs/2309.15217), [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 63. How would you draw a trustworthy ML training lifecycle? (V6-65)

I'd start with the decision the model supports, then define labels, data provenance and an appropriate split. Training, validation and final testing serve different purposes. I'd compare a simple baseline, inspect errors by important slices and check calibration where scores inform decisions. Deployment needs monitoring, drift handling and a feedback review process. Better validation metrics alone do not guarantee a better operational decision.

**신뢰할 수 있는 ML 학습 생애주기를 어떻게 그립니까?**

모델이 지원할 결정을 정하고 라벨·데이터 출처·적절한 분리를 정의하겠습니다. 학습·검증·최종 시험의 목적을 구분합니다. 단순한 기준선과 비교하고 중요한 집단별 오류와 점수의 보정을 검토합니다. 배포에는 관측·드리프트·피드백 검토가 필요하며 검증 점수 향상이 운영 결정 개선을 자동 보장하지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-65.svg)

### Follow-up 1: How would you prevent leakage between video frames?

I would split by a relevant independent unit such as scene, time, site or capture session, rather than randomly distribute near-identical frames across sets.

**영상 프레임 간 누출을 어떻게 막습니까?**

거의 같은 프레임을 무작위 분배하지 않고 장면·시간·현장·촬영 세션 같은 독립 단위로 분리하겠습니다.

**Design notes / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Ultralytics performance metrics](https://docs.ultralytics.com/guides/yolo-performance-metrics/)

## 64. How would you choose a classifier threshold under asymmetric costs? (V6-66)

I'd compare false-positive and false-negative consequences with the business owner. Precision, recall and the confusion matrix describe different aspects of performance; accuracy can be misleading with imbalanced data. I'd choose a threshold on validation data, evaluate it on a held-out test set and consider a human-review band. The operating threshold is a product and risk decision, not a universal value of 0.5.

**오류 비용이 다른 분류기의 임계값을 어떻게 정합니까?**

사업 책임자와 오탐·미탐의 결과를 비교하겠습니다. 정밀도·재현율·혼동행렬은 다른 측면을 설명하며 불균형 데이터의 정확도는 오해를 줄 수 있습니다. 검증 데이터로 임계값을 정하고 분리 시험셋으로 평가하며 사람 검토 구간도 고려합니다. 운영 임계값은 제품·위험 결정이지 보편적인 0.5가 아닙니다.

![Reference schematic](../cue/v6/diagrams/V6-66.svg)

### Follow-up 1: Is the confidence score a guaranteed probability?

No. It needs calibration and validation for the intended population. A high score can still be wrong after a distribution shift.

**confidence가 보장된 확률입니까?**

아닙니다. 대상 집단에 대한 보정·검증이 필요합니다. 분포가 바뀌면 높은 점수도 틀릴 수 있습니다.

**Design notes / 도해 포인트**

- Accuracy = (TP+TN)/N can hide failure on rare cases; inspect prevalence and slices.
  정확도는 희귀 사례 실패를 숨길 수 있으므로 발생 비율·구간을 봅니다.
- Precision, recall and calibration answer different questions. Threshold choice changes operating behavior.
  정밀도·재현율·확률 보정은 다른 질문이며 임계값은 운영 동작을 바꿉니다.
- The arrows organize metric dependencies; counts are not generated as sequential processing stages.
  화살표는 지표 의존성이고 건수를 순서대로 생성하는 처리 단계가 아닙니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Ultralytics performance metrics](https://docs.ultralytics.com/guides/yolo-performance-metrics/)

## 65. How would you whiteboard a Kubernetes inference deployment? (V6-67)

I'd draw the client, gateway, Service and model-serving Pods, with a Deployment managing replicas and rollout. I'd show the scheduler placing Pods on eligible GPU nodes, then add configuration, secrets, readiness and telemetry. Model loading and warm-up affect readiness, and autoscaling needs a meaningful signal. Kubernetes manages workloads; it does not automatically make model versions compatible or protect business transactions.

**Kubernetes 추론 배포를 화이트보드에 어떻게 그립니까?**

클라이언트·게이트웨이·Service·모델 서빙 Pod를 그리고 Deployment의 복제·배포 관리를 표시하겠습니다. 스케줄러의 GPU 노드 배치, 설정·비밀정보·준비 상태·관측도 더합니다. 모델 적재·워밍업은 readiness에 영향을 주고 자동 확장에는 적절한 신호가 필요합니다. K8s가 버전 호환이나 업무 거래를 자동 보장하지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-67.svg)

### Follow-up 1: Why not use CPU utilization alone to scale GPU serving?

CPU load may miss GPU saturation and queued work. I would evaluate queue age, concurrency, GPU metrics and latency against the actual workload and warm-up time.

**GPU 서빙을 CPU 사용률만으로 확장하면 안 됩니까?**

GPU 포화와 대기를 놓칠 수 있습니다. 실제 부하·워밍업 시간을 기준으로 큐 대기·동시성·GPU 지표·지연을 평가하겠습니다.

**Design notes / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [Kubernetes Service](https://kubernetes.io/docs/concepts/services-networking/service/)

## 66. How would you diagnose a failed Kubernetes rollout? (V6-68)

I'd distinguish scheduling, image startup, model loading, readiness and request-path failures. I'd inspect events, resources, logs and traces with the service owner. A failed readiness check should prevent traffic to an unready instance, while liveness should not repeatedly kill a healthy but slow startup. I'd stop promotion, assess available capacity and roll back a compatible release if needed. Database changes and completed actions require separate recovery.

**Kubernetes 롤아웃 실패를 어떻게 진단합니까?**

스케줄링·이미지 기동·모델 적재·readiness·요청 경로 실패를 구분하겠습니다. 담당자와 이벤트·자원·로그·trace를 확인합니다. 준비되지 않은 인스턴스에는 트래픽을 막되 liveness가 느린 정상 기동을 반복 종료하지 않게 합니다. 승격을 멈추고 용량을 평가해 호환 릴리스로 롤백하며 DB 변경·완료 실행은 별도 복구합니다.

![Reference schematic](../cue/v6/diagrams/V6-68.svg)

### Follow-up 1: Does restarting a Pod solve an out-of-memory problem?

Not if the same workload still exceeds the limit. I would measure model, cache and concurrency memory, then adjust capacity or admission control before retrying.

**Pod 재시작으로 OOM이 해결됩니까?**

같은 부하가 계속 한도를 넘으면 해결되지 않습니다. 모델·캐시·동시성 메모리를 측정하고 용량·유입 제어를 조정한 뒤 재시도하겠습니다.

**Design notes / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [OpenTelemetry / Traces](https://opentelemetry.io/docs/concepts/signals/traces/)

## 67. What would Kubeflow add to a Kubernetes ML platform? (V6-69)

Kubernetes provides workload orchestration; Kubeflow projects provide ML-oriented capabilities such as repeatable pipelines and training workflows. I'd choose the components we need rather than install a full platform by default. A pipeline can connect data preparation, training, evaluation and artifact promotion with recorded parameters and outputs. I'd verify the supported versions, access controls and operational burden. My Kubernetes experience does not establish that I deployed Kubeflow in production.

**Kubernetes ML 플랫폼에 Kubeflow가 무엇을 더합니까?**

Kubernetes는 워크로드를 관리하고 Kubeflow 프로젝트는 반복 가능한 파이프라인·학습 흐름 같은 ML 기능을 제공합니다. 전체 설치를 기본으로 하지 않고 필요한 구성요소를 고르겠습니다. 데이터 준비·학습·평가·아티팩트 승격을 파라미터·출력 기록과 연결하고 버전·권한·운영 부담을 확인합니다. Kubernetes 경험을 Kubeflow 운영 배포 경험으로 주장하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-69.svg)

### Follow-up 1: Is a completed pipeline run proof of model quality?

No. It shows execution completed under its checks. Quality requires suitable evaluation data, criteria and review before an artifact is promoted to serving.

**파이프라인 성공이 모델 품질의 증거입니까?**

아닙니다. 설정한 점검 아래 실행이 끝났다는 뜻입니다. 서빙 승격 전에 적절한 평가 데이터·기준·검토가 필요합니다.

**Design notes / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Kubeflow Pipelines overview](https://www.kubeflow.org/docs/components/pipelines/overview/), [Kubeflow Trainer overview](https://www.kubeflow.org/docs/components/trainer/overview/)

## 68. How would you handle retries, caching and promotion in an ML pipeline? (V6-70)

I'd give each component explicit inputs, outputs and versioned artifacts. A cache key must represent the dependencies that affect its result; changing data or code must not silently reuse a stale result. Retries need idempotent artifact handling and a clear policy for expensive training. An evaluation gate separates training completion from approved deployment. I'd retain lineage and support rollback of the tested serving package.

**ML 파이프라인의 재시도·캐싱·승격을 어떻게 다룹니까?**

구성요소별 입력·출력·버전 아티팩트를 명시하겠습니다. 캐시 키는 결과에 영향을 주는 의존성을 반영해야 하며 데이터·코드 변경에 오래된 결과를 재사용하면 안 됩니다. 재시도에는 멱등 아티팩트 처리와 고비용 학습 정책이 필요합니다. 평가 게이트로 학습 완료와 배포 승인을 나누고 계보·검증 서빙 패키지의 롤백을 유지하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-70.svg)

### Follow-up 1: Can every training task be retried automatically?

No. Repeating an invalid configuration wastes resources. I would classify failures, cap the retry budget and checkpoint only where the training implementation supports correct recovery.

**모든 학습 작업을 자동 재시도해도 됩니까?**

아닙니다. 잘못된 설정을 반복하면 자원이 낭비됩니다. 실패를 구분하고 재시도 예산을 제한하며 올바른 복구를 지원하는 구현에서 체크포인트를 사용하겠습니다.

**Design notes / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Kubeflow Pipelines overview](https://www.kubeflow.org/docs/components/pipelines/overview/), [Kubeflow Trainer overview](https://www.kubeflow.org/docs/components/trainer/overview/)

## 69. How would you explain YOLO detection and instance segmentation? (V6-71)

Detection returns object locations as bounding boxes with labels and scores. Instance segmentation also represents each object's shape with a mask or contour. I'd choose the task from the inspection decision: counting blocks may use boxes, while shape or overlap may require masks. I'd validate small objects, occlusion and stitched-image boundaries on representative site data. Architecture and post-processing details depend on the selected model and version.

**YOLO의 객체 탐지와 인스턴스 분할을 어떻게 설명합니까?**

탐지는 경계 상자·라벨·점수로 위치를 반환하고 인스턴스 분할은 마스크·윤곽으로 개별 형태도 표현합니다. 블록 개수에는 상자, 형태·겹침에는 마스크처럼 검사 결정에서 작업을 고르겠습니다. 실제 현장 자료의 작은 객체·가림·합성 영상 경계를 검증하고 구조·후처리는 선택 모델과 버전에 맞게 확인합니다.

![Reference schematic](../cue/v6/diagrams/V6-71.svg)

### Follow-up 1: Do all YOLO versions require NMS?

No universal assumption is safe. I would check the exact implementation and exported model, then evaluate duplicate suppression, latency and task quality for that configuration.

**모든 YOLO 버전이 NMS를 요구합니까?**

보편적으로 가정하지 않겠습니다. 정확한 구현·내보낸 모델을 확인하고 해당 설정의 중복 억제·지연·작업 품질을 평가하겠습니다.

**Design notes / 도해 포인트**

- Not every YOLO version or task requires the same postprocessing or NMS.
  YOLO 버전·과제마다 후처리·NMS가 같지는 않습니다.
- 95% inspection decision accuracy is not mAP; ≤3 min assessment is not GPU-only latency.
  검사 판단 정확도 95%는 mAP가 아니며 3분 이내 평가 시간은 GPU 추론 시간만이 아닙니다.
- Split by site or session to avoid adjacent-frame leakage.
  인접 프레임 누출을 막기 위해 현장·세션별로 분리합니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Ultralytics object detection](https://docs.ultralytics.com/tasks/detect/), [Ultralytics instance segmentation](https://docs.ultralytics.com/tasks/segment/)

## 70. How would you evaluate and deploy a shipyard vision model? (V6-72)

I'd evaluate per-class precision and recall, localization at relevant IoU thresholds, and the actual inspection decision. I'd also measure end-to-end time, including image stitching, inference, post-processing and review. I'd split evaluation by site or capture session to reduce leakage, then test target hardware and drift. Vivity's reported 95 percent inspection decision accuracy and time improvement are not automatically a published mAP score or a GPU-only latency benchmark.

**조선소 비전 모델을 어떻게 평가하고 배포합니까?**

클래스별 정밀도·재현율, 적절한 IoU의 위치 정확성과 실제 검사 판단을 평가하겠습니다. 영상 합성·추론·후처리·검토 전체 시간도 측정합니다. 현장·촬영 세션으로 평가를 분리해 누출을 줄이고 대상 하드웨어·드리프트를 시험합니다. Vivity의 검사 판단 정확도 95%와 시간 개선을 공개 mAP 점수나 GPU 단독 지연으로 바꾸지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-72.svg)

### Follow-up 1: Would you optimize mAP or the business decision first?

I would define the decision and failure costs first, then use detection metrics to diagnose it. A higher average score can hide critical missed objects or an unusable workflow time.

**mAP와 업무 판단 중 무엇을 먼저 최적화합니까?**

결정과 오류 비용을 먼저 정하고 탐지 지표로 원인을 진단하겠습니다. 평균 점수가 높아도 중요한 미탐이나 사용할 수 없는 처리 시간이 숨을 수 있습니다.

**Design notes / 도해 포인트**

- Not every YOLO version or task requires the same postprocessing or NMS.
  YOLO 버전·과제마다 후처리·NMS가 같지는 않습니다.
- 95% inspection decision accuracy is not mAP; ≤3 min assessment is not GPU-only latency.
  검사 판단 정확도 95%는 mAP가 아니며 3분 이내 평가 시간은 GPU 추론 시간만이 아닙니다.
- Split by site or session to avoid adjacent-frame leakage.
  인접 프레임 누출을 막기 위해 현장·세션별로 분리합니다.

**Scope:** Illustrative design, not BEN internal architecture or a claim of previously using every tool.

예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.

**References:** [Ultralytics performance metrics](https://docs.ultralytics.com/guides/yolo-performance-metrics/), [Ultralytics object detection](https://docs.ultralytics.com/tasks/detect/)

## 71. How would you safely turn structured LLM output into a business action? (V6-75)

I would separate syntax, schema, authorization and business validation. Constrained decoding can help produce a supported JSON shape, but it cannot prove that an account exists, inventory is available or the user may commit a booking. The application parses a bounded response, validates types and enums, checks permissions and live business invariants, and executes through an idempotent service. Unknown tools, extra privileged fields and stale versions are rejected. Irreversible or high-value actions require an explicit approval policy. Evaluation includes malformed output, correct-looking but unauthorized requests, timeouts and repeated execution.

**구조화된 LLM 출력을 어떻게 안전한 업무 실행으로 연결하겠습니까?**

문법·스키마·권한·업무 검증을 분리하겠습니다. 제약 디코딩은 지원되는 JSON 형태 생성에 도움이 되지만 계정 존재·재고 가용성·예약 실행 권한을 증명하지 못합니다. 애플리케이션에서 크기가 제한된 응답을 파싱하고 타입·열거형, 권한, 실시간 업무 불변 조건을 검증한 뒤 멱등 서비스로 실행합니다. 알 수 없는 도구·과도한 권한 필드·오래된 버전을 거부합니다. 되돌리기 어렵거나 고가인 작업에는 명시적인 승인 정책을 적용하고 형식 오류·그럴듯한 무권한 요청·시간 초과·중복 실행을 평가하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-75.svg)

### Follow-up 1: Is a valid JSON response safe to execute?

No. Valid structure is only the first gate. Business ownership and current state decide whether an action is valid, and the model never grants itself permission.

**올바른 JSON이면 안전하게 실행할 수 있습니까?**

아닙니다. 올바른 구조는 첫 관문일 뿐입니다. 실행 유효성은 업무 담당 서비스와 현재 상태가 판단하며 모델이 스스로 권한을 부여할 수 없습니다.

**Design notes / 도해 포인트**

- The model proposes; application and business services authorize and commit.
  모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다.
- JSON validity and prompt instructions do not grant permissions.
  JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다.
- Persist action state across crashes and reconcile uncertain commits before repeating writes.
  장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [OWASP · LLM prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## 72. How would you evaluate a rare-event ML classifier in an AI workflow? (V6-77)

I would define the action and the cost of missed events and false alarms before choosing a metric. A majority-class predictor can look accurate while missing every rare case. I would inspect class prevalence, precision-recall curves, recall at an acceptable review load and performance by customer or site. Probability calibration needs a separate check on representative held-out data. Thresholds are chosen using expected harm, review capacity and business outcomes, then monitored after release. A good offline score is insufficient if changed prevalence or delayed labels make the operational decision unreliable.

**AI 업무 흐름에서 희귀 이벤트 분류기를 어떻게 평가하겠습니까?**

지표보다 먼저 실행 목적과 미탐·오탐의 비용을 정하겠습니다. 다수 클래스만 예측해도 정확도는 높아 보이지만 희귀 사례를 전부 놓칠 수 있습니다. 클래스 비율·정밀도-재현율 곡선·허용 검토량에서의 재현율·고객·현장별 성능을 확인하겠습니다. 확률 보정은 대표성 있는 미사용 데이터로 별도 검증합니다. 예상 피해·검토 역량·업무 결과를 기준으로 임계값을 정하고 출시 후에도 관측하겠습니다. 발생 비율 변화나 지연 라벨 때문에 운영 판단이 불안정하면 오프라인 점수만으로 충분하지 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-77.svg)

### Follow-up 1: ROC-AUC improved. Why might Product still reject the model?

The operating point may create too many false alerts or miss costly cases. I would compare the actual review queue, decision thresholds and customer impact rather than rely on a global ranking score.

**ROC-AUC가 좋아졌는데 제품팀이 거부할 수 있는 이유는 무엇입니까?**

실제 운영 임계점에서 오탐이 너무 많거나 비용이 큰 사례를 놓칠 수 있습니다. 전체 순위 점수보다 실제 검토 큐·임계값·고객 영향을 비교하겠습니다.

**Design notes / 도해 포인트**

- Accuracy = (TP+TN)/N can hide failure on rare cases; inspect prevalence and slices.
  정확도는 희귀 사례 실패를 숨길 수 있으므로 발생 비율·구간을 봅니다.
- Precision, recall and calibration answer different questions. Threshold choice changes operating behavior.
  정밀도·재현율·확률 보정은 다른 질문이며 임계값은 운영 동작을 바꿉니다.
- The arrows organize metric dependencies; counts are not generated as sequential processing stages.
  화살표는 지표 의존성이고 건수를 순서대로 생성하는 처리 단계가 아닙니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [scikit-learn · model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html)

## 73. How do you prevent training-serving skew and future-data leakage? (V6-78)

I would version the feature definition and reuse equivalent transformations in training and serving. For each training example, a point-in-time join must use only feature values available at that prediction time, including ingestion delay. Historical offline records and low-latency online values serve different needs; an online latest-value store is not a historical training dataset. I would test null handling, categorical vocabularies, time zones and freshness, then compare sampled served features with reconstructed training features. A feature store supports consistency but does not automatically fix an incorrect temporal join.

**학습-서빙 불일치와 미래 데이터 누출을 어떻게 막겠습니까?**

피처 정의를 버전 관리하고 학습·서빙에 동등한 변환을 적용하겠습니다. 학습 예제별 시점 조인은 수집 지연까지 고려해 그 예측 시점에 이용 가능했던 값만 사용해야 합니다. 이력 기반 오프라인 기록과 저지연 온라인 값의 목적은 다르며 최신값 저장소가 이력 학습 데이터인 것은 아닙니다. 결측 처리·범주 사전·시간대·신선도를 검증하고 실제 서빙 피처 표본과 재구성한 학습 피처를 비교하겠습니다. 피처 스토어가 잘못된 시간 조인을 자동으로 해결하지는 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-78.svg)

### Follow-up 1: Would joining the latest customer status be safe?

Not for a historical prediction if that status became available later. It can leak the outcome. I would join on event time and availability time under a documented policy.

**고객의 최신 상태를 조인하면 안전합니까?**

과거 예측 시점보다 뒤에 이용 가능해진 상태라면 안전하지 않고 결과가 누출될 수 있습니다. 문서화한 정책에 따라 이벤트 시각과 이용 가능 시각을 함께 고려하겠습니다.

**Design notes / 도해 포인트**

- Latest online values must not be joined into a historical training example indiscriminately.
  온라인 최신 값을 과거 학습 예제에 무분별하게 조인하면 안 됩니다.
- Calibration and business threshold choice are separate from ranking metrics.
  확률 보정·업무 임계값 선택은 순위 지표와 별도입니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [AWS · Feature Store architecture](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html)

## 74. How would you monitor ML quality when labels arrive weeks later? (V6-79)

I would separate operational health, input or prediction drift, and eventual decision quality. Schema failures, missing features and latency are immediate signals. Distribution shifts indicate a change that needs investigation; they do not prove an accuracy drop. When labels arrive, I would join them to immutable prediction IDs and model versions, correct for incomplete observation windows, and evaluate customer and risk slices. Retraining requires verified data and a held-out improvement gate. I would avoid retraining automatically on every drift alert or treating user clicks as unquestioned ground truth.

**정답 라벨이 몇 주 뒤에 도착하면 ML 품질을 어떻게 관측하겠습니까?**

운영 상태·입력 또는 예측 분포 변화·최종 판단 품질을 나누겠습니다. 스키마 오류·피처 누락·지연은 즉시 확인할 수 있습니다. 분포 변화는 조사 신호이지 정확도 하락의 증명은 아닙니다. 라벨이 도착하면 불변 예측 ID·모델 버전에 조인하고 관측 기간이 덜 지난 표본을 구분해 고객·위험 구간별로 평가하겠습니다. 재학습에는 검증된 데이터와 미사용 평가 개선 기준이 필요합니다. 모든 드리프트 경고에 자동 재학습하거나 사용자 클릭을 무조건 정답으로 간주하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-79.svg)

### Follow-up 1: If drift is high but labeled quality is stable, do you roll back?

Not automatically. I would check coverage, label delay and high-risk slices, then decide whether to continue, restrict or investigate. Drift and quality are related but different signals.

**드리프트는 크지만 라벨 기반 품질은 안정적이면 롤백합니까?**

자동 롤백하지는 않습니다. 평가 범위·라벨 지연·고위험 구간을 확인한 뒤 유지·제한·조사 여부를 결정하겠습니다. 분포 변화와 품질은 관련이 있지만 다른 신호입니다.

**Design notes / 도해 포인트**

- Drift is a proxy signal, not labeled accuracy. Do not auto-retrain on every alert.
  드리프트는 대리 신호이지 라벨 정확도가 아니며 모든 경보에 자동 재학습하지 않습니다.
- Handle delayed or missing labels before comparing quality windows.
  품질 기간을 비교하기 전에 라벨 지연·누락을 다룹니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## 75. What would you check before deploying a GPU inference container? (V6-88)

I would validate GPU visibility, host-driver and container-runtime compatibility, framework and CUDA requirements, and model-loading memory on the target node. The container does not replace the host GPU driver. Startup should verify artifacts and warm the model before readiness passes. During termination, the service stops admitting new work, drains or safely cancels existing work within a bounded grace period, and records unfinished durable jobs for recovery. I would test cold starts, out-of-memory failures and interrupted requests, rather than only checking whether the process starts.

**GPU 추론 컨테이너를 배포하기 전에 무엇을 확인하겠습니까?**

대상 노드에서 GPU 노출·호스트 드라이버·컨테이너 런타임 호환성, 프레임워크·CUDA 요구와 모델 로딩 메모리를 검증하겠습니다. 컨테이너가 호스트 GPU 드라이버를 대체하지는 않습니다. 아티팩트 검증·모델 워밍업 후 준비 상태를 통과하게 하겠습니다. 종료할 때 신규 요청을 중단하고 제한된 유예 시간 안에 기존 작업을 마무리하거나 안전하게 취소하며, 미완료 영속 작업은 복구 가능하게 기록합니다. 프로세스 실행 여부만 보지 않고 콜드 스타트·메모리 부족·중단 요청을 시험하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-88.svg)

### Follow-up 1: Would you mark the model ready as soon as the HTTP port opens?

No. A listening port does not prove the model is loaded or a representative request can succeed. Readiness must reflect the actual serving dependency.

**HTTP 포트가 열리자마자 모델이 준비됐다고 판단합니까?**

아닙니다. 포트가 열려도 모델 로딩이나 대표 요청 성공을 보장하지 못합니다. 준비 상태는 실제 서빙 의존성을 반영해야 합니다.

**Design notes / 도해 포인트**

- A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.
  리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다.
- An image does not include the host GPU driver, and a writable layer is not durable storage.
  이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다.
- Image integrity, runtime authorization and model artifact integrity are distinct checks.
  이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [NVIDIA · Container Toolkit architecture](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/arch-overview.html), [Kubernetes · startup, readiness and liveness](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/)

## 76. How would you scale GPU inference without creating a queueing collapse? (V6-91)

I would set realistic resource requests, enforce bounded admission and measure queue delay, token workload and service latency. The scheduler places Pods using requests and available resources; limits are runtime constraints, not a promise of reserved performance. HPA changes desired Pod replicas from configured metrics, while a node autoscaler addresses suitable node capacity. A new GPU node still needs provisioning, image pull, weight loading and warmup. I would keep enough baseline capacity for the SLO and use backpressure or a controlled fallback while scaling catches up.

**큐가 붕괴하지 않게 GPU 추론을 어떻게 확장하겠습니까?**

현실적인 자원 요청량과 유한 입장 제어를 설정하고 큐 지연·토큰 부하·서비스 지연을 측정하겠습니다. 스케줄러는 요청량·가용 자원으로 배치하며 limit은 런타임 제약이지 성능 예약 약속이 아닙니다. HPA는 설정된 지표로 희망 Pod 수를 바꾸고 노드 오토스케일러는 적합한 노드 용량을 다룹니다. 새 GPU 노드도 프로비저닝·이미지 다운로드·가중치 로딩·워밍업이 필요합니다. SLO를 위한 기본 용량을 확보하고 확장이 따라올 때까지 역압·통제된 대안을 사용하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-91.svg)

### Follow-up 1: Why did HPA add replicas but latency stay high?

The Pods may be pending, warming, or blocked on a shared model endpoint, database or quota. More replicas cannot repair an unchanged downstream bottleneck.

**HPA가 복제본을 늘렸는데 지연이 그대로인 이유는 무엇입니까?**

Pod가 미배치·워밍업 상태이거나 공통 모델 엔드포인트·DB·할당량에 막혔을 수 있습니다. 하위 병목이 그대로면 복제본 증가로 해결되지 않습니다.

**Design notes / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Kubernetes · requests and limits](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/), [Kubernetes · Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/)

## 77. How would you roll out a model service across zones safely? (V6-92)

I would keep healthy capacity during rollout, use meaningful startup and readiness probes, and distribute replicas across failure domains with enough available capacity. I would test traffic draining and compare model-version quality before promotion. A PodDisruptionBudget constrains supported voluntary evictions; it does not prevent involuntary node or zone failures and does not replace a Deployment rollout strategy. Model and prompt rollback must also remain compatible with data schemas and external side effects. The success condition is a recovered customer journey, not merely a green Pod count.

**여러 존의 모델 서비스를 어떻게 안전하게 배포하겠습니까?**

배포 중 정상 용량을 유지하고 의미 있는 startup·readiness probe를 사용하며 충분한 여유 용량과 함께 장애 도메인별로 복제본을 분산하겠습니다. 트래픽 배출과 버전별 모델 품질을 검증한 뒤 승격합니다. PDB는 지원되는 자발적 퇴거를 제한할 뿐 비자발적 노드·존 장애를 막거나 Deployment 배포 전략을 대체하지 않습니다. 모델·프롬프트 롤백은 데이터 스키마·외부 부수 효과와도 호환돼야 합니다. 정상 Pod 수보다 고객 여정 복구를 성공 기준으로 삼겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-92.svg)

### Follow-up 1: Would a PDB with minAvailable guarantee zone resilience?

No. Placement, independent capacity, dependencies and failover behavior determine zone resilience. A PDB alone cannot create that architecture.

**minAvailable을 둔 PDB면 존 장애 복원력이 보장됩니까?**

아닙니다. 배치·독립 용량·의존성·장애 전환 동작이 복원력을 결정합니다. PDB만으로 해당 구조를 만들 수 없습니다.

**Design notes / 도해 포인트**

- Solid arrows are an illustrative request path; dashed arrows are control operations.
  실선은 예시 요청 경로이고 점선은 제어 동작입니다.
- Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.
  Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다.
- Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.
  Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다.
- PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.
  PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Kubernetes · disruptions and PDB limits](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/)

## 78. How would you design disaster recovery for an AI platform on AWS? (V6-96)

I would agree on recovery time and acceptable data loss for each customer workflow, then identify its authoritative records, model artifacts, indexes, secrets and regional dependencies. Multi-zone availability does not equal multi-region recovery. Replication can copy corruption, so tested backups and restore procedures remain necessary. Rebuilt indexes must reproduce permissions and deletion state; a recovered model endpoint alone does not restore the business service. I would run a restore exercise, measure achieved RTO and RPO, and document quota, key access and failover limitations before promising a recovery objective.

**AWS AI 플랫폼의 재해 복구를 어떻게 설계하겠습니까?**

고객 업무별 복구 시간·허용 데이터 손실을 합의하고 원장·모델 아티팩트·인덱스·비밀값·리전 의존성을 식별하겠습니다. 멀티존 가용성이 멀티리전 복구와 같지는 않습니다. 복제는 손상도 전파할 수 있어 검증된 백업·복원 절차가 필요합니다. 재구축한 인덱스에도 권한·삭제 상태를 복원해야 하며 모델 엔드포인트만 복구해서 업무 서비스가 돌아오는 것은 아닙니다. 복원 훈련으로 실제 RTO·RPO를 측정하고 할당량·키 접근·장애 전환 한계를 문서화한 뒤 목표를 약속하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-96.svg)

### Follow-up 1: Would a successful backup job prove a successful recovery?

No. I would verify restoration, decryption, application compatibility and a real customer transaction under the target recovery conditions.

**백업 작업 성공이 복구 성공을 증명합니까?**

아닙니다. 목표 복구 조건에서 복원·복호화·애플리케이션 호환성·실제 고객 트랜잭션을 검증하겠습니다.

**Design notes / 도해 포인트**

- Availability across zones is different from disaster recovery across regions.
  존 가용성과 리전 재해 복구는 다릅니다.
- Replication can propagate corruption; a backup job must be followed by a tested restore.
  복제는 손상도 전파하므로 백업 작업 이후 실제 복원을 시험해야 합니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [AWS Well-Architected · disaster recovery](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html)

## 79. Would you use LoRA or QLoRA for a document-processing model? (V6-21)

I would consider adaptation only after identifying a repeatable task failure that retrieval and prompting do not solve. LoRA trains low-rank updates while keeping the base weights frozen. QLoRA uses a frozen, four-bit quantized base with trainable adapters, which can reduce training memory. For IDP, a candidate use might be consistent field extraction or domain-specific output behavior, rather than storing changing facts. I would compare an unchanged baseline, a prompt or retrieval improvement and an adapter candidate on a held-out set. The decision would depend on measured extraction quality, operational simplicity and total cost.

**문서 처리 모델에 LoRA나 QLoRA를 사용하겠습니까?**

검색과 프롬프트로 해결되지 않는 반복적인 업무 실패를 확인한 뒤 적응 학습을 검토하겠습니다. LoRA는 기반 가중치를 고정하고 낮은 rank의 갱신을 학습합니다. QLoRA는 고정된 4비트 양자화 기반 모델과 학습 가능한 어댑터를 사용해 학습 메모리를 줄일 수 있습니다. IDP에서는 바뀌는 사실을 저장하기보다 일관된 필드 추출이나 도메인 출력 행동이 후보입니다. 미변경 기준 모델, 프롬프트·검색 개선, 어댑터 후보를 분리된 평가셋으로 비교하겠습니다. 측정된 추출 품질, 운영 복잡도와 총비용을 기준으로 결정하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-21.svg)

### Follow-up 1: Explain the low-rank update precisely.

For a weight matrix W, LoRA represents an update as a scaled product B times A, with a rank much smaller than the original dimensions. W stays frozen and the adapter parameters are trained. Rank, target layers and data quality are experimental choices, not universal defaults.

**낮은 rank의 갱신을 정확하게 설명해 주세요.**

가중치 행렬 W에 대해 LoRA는 원래 차원보다 작은 rank를 가진 B와 A의 곱을 스케일링해 갱신을 표현합니다. W는 고정하고 어댑터 파라미터를 학습합니다. rank, 적용 계층과 데이터 품질은 보편 상수가 아니라 실험 항목입니다.

**Design notes / 도해 포인트**

- LoRA: y = Wx + sBAx. Frozen weights participate in forward computation.
  LoRA에서 동결 가중치도 순전파에 참여합니다.
- QLoRA reduces base-weight storage; activation, optimizer and serving-cache memory remain separate.
  QLoRA의 기반 저장량 감소와 활성값·옵티마이저·서빙 캐시 메모리는 별도입니다.
- Rank and target modules need experiments; no actual training run or GPU count is asserted.
  rank·대상 모듈은 실험 대상이며 실제 학습 수행·GPU 수를 주장하지 않습니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [LoRA paper](https://arxiv.org/abs/2106.09685), [QLoRA paper](https://arxiv.org/abs/2305.14314)

## 80. How would you prepare training data without leakage? (V6-23)

I'd verify rights, provenance, sensitive-data handling and label quality before training. I'd split by the unit that can leak: document family, customer, time period or source, not just random rows. Near-duplicate detection matters when templates repeat. Evaluation examples must not enter training or prompt development indirectly. I'd keep data versions, removal procedures and an audit trail so a useful model doesn't depend on uncontrolled data reuse.

**데이터 누출 없이 학습 데이터를 어떻게 준비합니까?**

학습 전에 권리·출처·민감정보 처리·라벨 품질을 확인하겠습니다. 행을 무작위로 나누는 것보다 문서 계열·고객·기간·출처처럼 누출 가능한 단위로 분리합니다. 반복 양식의 근접 중복을 찾고 평가 예제가 학습·프롬프트 개발에 간접 유입되지 않게 하며 데이터 버전·삭제 절차·감사 기록을 유지하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-23.svg)

### Follow-up 1: Why is a random split risky for IDP?

Near-identical templates or pages can enter both sets and inflate performance. I would hold out relevant document families and test unseen layouts.

**IDP에서 무작위 분리가 왜 위험합니까?**

거의 같은 양식·페이지가 양쪽에 들어가 성능이 부풀 수 있습니다. 문서 계열을 분리하고 미지의 레이아웃을 시험하겠습니다.

**Design notes / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Hugging Face / Text generation](https://huggingface.co/docs/transformers/en/llm_tutorial), [Ragas evaluation paper](https://arxiv.org/abs/2309.15217)

## 81. How do pretraining, SFT and preference optimization differ? (V6-24)

Pretraining learns broad patterns from a large corpus through a prediction objective. Supervised fine-tuning teaches desired responses from examples. Preference optimization uses comparisons or rewards to shape behaviour. These stages solve different problems and do not automatically add current factual knowledge or secure tool execution. I would choose a stage based on measured failures, available data and licensing, then test regressions and deployment cost before promotion.

**사전학습·SFT·선호 최적화의 차이는 무엇입니까?**

사전학습은 대규모 말뭉치와 예측 목적을 통해 넓은 패턴을 학습합니다. SFT는 예제로 원하는 응답을 가르치고 선호 최적화는 비교·보상을 통해 행동을 조정합니다. 현재 사실이나 안전한 도구 실행을 자동 보장하지는 않습니다. 측정된 실패·데이터·라이선스로 단계를 선택하고 승격 전에 회귀와 배포 비용을 시험하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-24.svg)

### Follow-up 1: Can you claim RLHF experience from using an API?

No. Integrating a model is different from running its training programme. I would state my actual architecture and implementation contribution and discuss training as a proposed approach.

**API를 사용했다면 RLHF 경험이라고 말할 수 있습니까?**

아닙니다. 모델 연동과 학습 수행은 다릅니다. 실제 설계·구현 기여를 말하고 학습은 제안 방식으로 구분하겠습니다.

**Design notes / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Hugging Face / Text generation](https://huggingface.co/docs/transformers/en/llm_tutorial)

## 82. Walk through a fine-tuning training step, including gradients. (V6-81)

I would take a versioned batch, run a forward pass, compute a masked task loss, backpropagate through the graph and update only trainable parameters with the optimizer. I would clear gradients at the correct boundary, handle accumulation explicitly and record the effective batch size. With adapters, frozen weights still participate in the forward computation, while updates target the selected adapter parameters. Training mode affects dropout; evaluation uses appropriate inference settings and a held-out set. I would inspect loss, gradient norms and sample outputs rather than accept a decreasing loss as proof of better product behavior.

**그래디언트를 포함해 파인튜닝 학습 한 단계를 설명해 주세요.**

버전이 고정된 배치를 순전파하고 마스크를 반영한 과제 손실을 계산한 뒤 그래프를 역전파해 옵티마이저로 학습 가능 파라미터만 갱신하겠습니다. 올바른 경계에서 그래디언트를 초기화하고 누적 여부와 유효 배치 크기를 명시하겠습니다. 어댑터 학습에서는 동결 가중치도 순전파에 참여하지만 갱신은 선택한 어댑터 파라미터에 적용됩니다. 학습 모드는 드롭아웃에 영향을 주며 평가는 적절한 추론 설정과 미사용 데이터로 합니다. 손실 감소만으로 제품 개선을 단정하지 않고 그래디언트 노름과 출력 표본도 확인하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-81.svg)

### Follow-up 1: Does a larger gradient accumulation value make training identical to a larger batch?

It can approximate an effective batch under compatible loss scaling, but normalization behavior, stochasticity and optimizer or scheduler step timing can differ. I would verify the actual implementation.

**그래디언트 누적을 늘리면 더 큰 배치와 완전히 같습니까?**

적절한 손실 스케일링에서는 유효 배치를 근사하지만 정규화 동작·확률적 연산·옵티마이저나 스케줄러 실행 시점이 달라질 수 있습니다. 실제 구현을 확인하겠습니다.

**Design notes / 도해 포인트**

- Loss scaling and clipping order must match the framework and accumulation policy.
  손실 스케일링·클리핑 순서는 프레임워크·누적 정책과 맞아야 합니다.
- A decreasing training loss or successful step is not held-out quality evidence.
  학습 손실 감소·갱신 성공은 미사용 품질의 증거가 아닙니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [PyTorch · automatic differentiation](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html)

## 83. How would you diagnose overfitting in a document or language model? (V6-82)

I would compare training and validation curves on leakage-resistant splits and inspect errors by template, customer, language and document type. A widening gap suggests poor generalization, but mismatched distributions or label problems can create similar symptoms. I would test data cleanup, stronger coverage, lower learning rate, early stopping and appropriate regularization before adding model capacity. Dropout behaves differently in training and evaluation; normalization choices also matter. I would choose the checkpoint using validation criteria and reserve the final test set for the agreed assessment, rather than repeatedly tuning against it.

**문서·언어 모델의 과적합을 어떻게 진단하겠습니까?**

누출을 막은 분리 방식으로 학습·검증 곡선을 비교하고 양식·고객·언어·문서 유형별 오류를 보겠습니다. 격차 확대는 일반화 문제의 신호이지만 분포 불일치나 라벨 오류도 비슷한 증상을 만듭니다. 모델 크기를 늘리기 전에 데이터 정제·범위 확대·낮은 학습률·조기 종료·적절한 정규화를 시험하겠습니다. 드롭아웃은 학습과 평가 동작이 다르고 정규화 선택도 중요합니다. 검증 기준으로 체크포인트를 선택하고 최종 테스트 세트를 반복 튜닝에 사용하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-82.svg)

### Follow-up 1: Would zero training loss be a success criterion?

No. It may mean memorization or an incorrectly masked task. Success is held-out task quality, safety and a useful customer outcome under deployment constraints.

**학습 손실 0을 성공 기준으로 삼겠습니까?**

아닙니다. 암기나 잘못된 과제 마스킹의 결과일 수 있습니다. 성공은 배포 제약하에서의 미사용 과제 품질·안전성·고객 성과로 판단합니다.

**Design notes / 도해 포인트**

- Loss scaling and clipping order must match the framework and accumulation policy.
  손실 스케일링·클리핑 순서는 프레임워크·누적 정책과 맞아야 합니다.
- A decreasing training loss or successful step is not held-out quality evidence.
  학습 손실 감소·갱신 성공은 미사용 품질의 증거가 아닙니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [PyTorch · automatic differentiation](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html)

## 84. How would you choose distributed training parallelism for an LLM? (V6-83)

Data parallelism replicates the model and synchronizes gradients across different batches; it does not solve a model that cannot fit on one device by itself. FSDP-style approaches shard parameters, gradients and optimizer state, with communication and transient memory costs. Tensor parallelism splits layer computation, while pipeline parallelism partitions layers and introduces scheduling considerations. I would estimate weights, optimizer state, gradients and activations, then measure the interconnect, communication time and checkpoint cost. The simplest configuration that meets memory and throughput needs is my baseline, not the most complicated hybrid.

**LLM 분산 학습의 병렬화 방식을 어떻게 선택하겠습니까?**

데이터 병렬은 모델을 복제하고 서로 다른 배치의 그래디언트를 동기화하므로 한 장에 모델 자체가 들어가지 않는 문제를 단독으로 해결하지는 못합니다. FSDP 계열은 파라미터·그래디언트·옵티마이저 상태를 분할하지만 통신과 순간 메모리 비용이 있습니다. 텐서 병렬은 계층 연산을 나누고 파이프라인 병렬은 계층을 나누며 스케줄링을 고려해야 합니다. 가중치·옵티마이저 상태·그래디언트·활성값을 추산한 뒤 연결망·통신 시간·체크포인트 비용을 측정하겠습니다. 요구를 충족하는 가장 단순한 구성을 기준선으로 삼겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-83.svg)

### Follow-up 1: Would you claim that adding GPUs gives linear speedup?

No. Synchronization, input throughput, memory traffic and network topology can dominate. I would report scaling efficiency for the measured configuration.

**GPU를 늘리면 선형으로 빨라진다고 말하겠습니까?**

아닙니다. 동기화·입력 처리량·메모리 전송·네트워크 토폴로지가 병목이 될 수 있습니다. 실제 구성에서 측정한 확장 효율을 제시하겠습니다.

**Design notes / 도해 포인트**

- Top path illustrates DDP; FSDP and tensor parallelism are separate alternatives, not stages after DDP.
  상단은 DDP 예시이며 FSDP·텐서 병렬은 뒤에 이어지는 단계가 아니라 별도 대안입니다.
- Replicating a model does not make a too-large model fit on one device.
  모델 복제만으로 한 장에 들어가지 않는 모델이 들어가지는 않습니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [PyTorch · Distributed Data Parallel](https://docs.pytorch.org/docs/stable/notes/ddp.html), [PyTorch · Fully Sharded Data Parallel](https://docs.pytorch.org/docs/stable/fsdp.html)

## 85. A fine-tuning run produces NaNs. How do you investigate? (V6-84)

I would preserve the failing batch and configuration, check input values and labels, then inspect loss computation, learning rate and gradient norms. Mixed precision uses selected operation dtypes; it does not mean every operation runs in a low-precision format. FP16 often needs gradient scaling; BF16 has a wider exponent range but is not universally immune to numerical problems. I would isolate the first non-finite operation, compare a higher-precision baseline, review accumulation and clipping, and restart from a valid checkpoint only after identifying the cause. Blindly retrying wastes compute and can hide corrupted data.

**파인튜닝 중 NaN이 발생하면 어떻게 조사하겠습니까?**

실패한 배치·설정을 보존하고 입력·라벨을 확인한 뒤 손실 계산·학습률·그래디언트 노름을 조사하겠습니다. 혼합 정밀도는 연산별 자료형 선택이지 모든 연산의 저정밀 실행이 아닙니다. FP16에는 흔히 그래디언트 스케일링이 필요하고 BF16은 지수 범위가 넓지만 모든 수치 문제를 막지는 못합니다. 처음 비유한 값이 생긴 연산을 찾고 고정밀 기준선·누적·클리핑을 비교한 뒤 원인을 확인해야 정상 체크포인트에서 재개하겠습니다. 무작정 재시도하면 연산을 낭비하고 데이터 손상을 숨길 수 있습니다.

![Reference schematic](../cue/v6/diagrams/V6-84.svg)

### Follow-up 1: Does gradient clipping repair an invalid dataset?

No. It limits gradient magnitude under defined conditions, but invalid values, incorrect labels and a broken objective require their own correction.

**그래디언트 클리핑으로 잘못된 데이터셋을 고칠 수 있습니까?**

아닙니다. 정의된 조건에서 그래디언트 크기를 제한할 뿐이며 잘못된 값·라벨·학습 목적은 각각 수정해야 합니다.

**Design notes / 도해 포인트**

- Loss scaling and clipping order must match the framework and accumulation policy.
  손실 스케일링·클리핑 순서는 프레임워크·누적 정책과 맞아야 합니다.
- A decreasing training loss or successful step is not held-out quality evidence.
  학습 손실 감소·갱신 성공은 미사용 품질의 증거가 아닙니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [PyTorch · Automatic Mixed Precision](https://docs.pytorch.org/docs/stable/amp.html)

## 86. Where do managed ML services help, and what do they not solve? (V6-95)

I would use managed training and pipeline capabilities when they reduce environment, scheduling and artifact-management work for our team. The lifecycle still needs rights-cleared data, reproducible splits, versioned code and parameters, evaluation and an explicit promotion decision. A model registry records candidates and approvals; it is separate from a live serving endpoint. A feature store may help conventional ML consistency but is not mandatory for every LLM fine-tuning job. I would compare managed services with a Kubernetes-based platform using workload fit, security, data movement and operating cost rather than a longer tool list.

**관리형 ML 서비스는 어디에 유용하며 무엇을 해결하지 못합니까?**

관리형 학습·파이프라인이 팀의 환경·스케줄링·아티팩트 관리 부담을 줄일 때 사용하겠습니다. 그래도 권리가 확인된 데이터·재현 가능한 분리·코드·파라미터 버전·평가·명시적인 승격 결정은 필요합니다. 레지스트리는 후보·승인을 기록하며 실제 서빙 엔드포인트와 다릅니다. 피처 스토어는 전통 ML의 일관성에 유용할 수 있지만 모든 LLM 파인튜닝 작업에 필수는 아닙니다. 도구 수보다 업무 적합성·보안·데이터 이동·운영 비용으로 Kubernetes 기반 플랫폼과 비교하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-95.svg)

### Follow-up 1: Does a completed managed training job prove deployment readiness?

No. It proves job completion under the service contract. We still need held-out quality, compatibility, safety, latency and cost gates.

**관리형 학습 작업이 완료되면 배포 준비도 증명됩니까?**

아닙니다. 서비스 계약상 작업 완료를 의미합니다. 미사용 품질·호환성·안전성·지연·비용 기준은 별도로 통과해야 합니다.

**Design notes / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [AWS · Feature Store architecture](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html), [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## 87. How would you separate training, registration and serving in a GCP ML pipeline? (V6-99)

I would version the dataset snapshot, training image, code, tokenizer and parameters, then run training as an isolated job with controlled access. Evaluation produces artifacts and slice metrics; registration records a candidate, while promotion deploys an approved version to a serving target. The current Google Cloud ML product names and APIs must be checked for the selected service; the architecture should not depend on assuming a particular console label. I would preserve lineage across all stages and keep application rollout separate from model promotion when their compatibility allows it.

**GCP ML 파이프라인에서 학습·등록·서빙을 어떻게 분리하겠습니까?**

데이터 스냅샷·학습 이미지·코드·토크나이저·파라미터를 버전 관리하고 접근을 통제한 독립 작업으로 학습하겠습니다. 평가는 아티팩트·구간별 지표를 만들고 등록은 후보를 기록하며 승격은 승인 버전을 서빙 대상으로 배포합니다. 선택한 Google Cloud ML 서비스의 현재 제품명·API를 확인해야 하며 특정 콘솔 명칭 가정에 구조를 의존시키지 않겠습니다. 전 단계 계보를 유지하고 호환성이 허용하면 애플리케이션 출시와 모델 승격을 분리하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-99.svg)

### Follow-up 1: If the model is registered, should production automatically use it?

No. Registration and approval are distinct from traffic promotion. Serving should use an explicit version with compatibility checks and a rollback route.

**모델이 등록되면 운영에서 자동으로 사용해야 합니까?**

아닙니다. 등록·승인과 트래픽 승격은 다릅니다. 서빙은 호환성 검사·롤백 경로를 갖춘 명시적 버전을 사용해야 합니다.

**Design notes / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Google Cloud · managed training (current documentation)](https://cloud.google.com/vertex-ai/docs/training/overview), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## 88. How would you prepare a multi-turn dataset for supervised fine-tuning? (V6-101)

I would define the target behavior and rights policy, preserve roles and tool messages in the model-compatible chat template, and split by customer, document family or time before generating near-duplicate examples. Tokenization, EOS handling, truncation and packing must match the selected training objective. For assistant-only training, loss masks exclude prompt or user tokens as intended; tool-call supervision needs its own clear contract. I would inspect decoded batches and labels before a costly run, remove sensitive data and keep held-out multilingual, safety and integration cases untouched.

**지도 파인튜닝을 위한 멀티턴 데이터셋을 어떻게 준비하겠습니까?**

목표 행동·데이터 권리 정책을 정하고 모델과 호환되는 채팅 템플릿에서 역할·도구 메시지를 보존하겠습니다. 유사 예제를 생성하기 전에 고객·문서 계열·시간 기준으로 분리합니다. 토큰화·EOS·잘림·패킹을 학습 목적에 맞춰야 합니다. assistant-only 학습은 의도대로 프롬프트·사용자 토큰 손실을 제외하며 도구 호출 지도에도 명확한 계약이 필요합니다. 비싼 학습 전에 디코딩한 배치·라벨을 검사하고 민감정보를 제거하며 다국어·안전·연동 미사용 사례는 보존하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-101.svg)

### Follow-up 1: What if validation includes another chunk of the same source document?

That can leak document-specific patterns. I would group related examples before splitting, and evaluate generalization on genuinely unseen documents or customers.

**같은 원본 문서의 다른 청크가 검증에 들어가면 어떻습니까?**

문서 특유의 패턴이 누출될 수 있습니다. 관련 예제를 먼저 묶고 분리한 뒤 실제 미사용 문서·고객에서 일반화를 평가하겠습니다.

**Design notes / 도해 포인트**

- Assistant-only masking depends on the chosen template and trainer support.
  어시스턴트 전용 마스킹은 템플릿·학습기 지원에 달려 있습니다.
- Packing must respect the intended sequence semantics; inspect actual labels and decoded batches.
  패킹이 의도한 시퀀스 의미를 지키는지 실제 라벨·디코딩 배치를 확인합니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer)

## 89. Which LoRA and QLoRA choices would you test rather than assume? (V6-102)

I would fix a baseline and compare target modules, rank, scaling, dropout, learning rate and data quality under a controlled budget. LoRA learns a low-rank update to selected weights; QLoRA combines quantized base-weight storage with trainable adapters and a suitable compute dtype. Rank is not a direct guarantee of quality, and reducing base-weight storage does not remove activation, optimizer or KV-cache costs. I would validate tool behavior, Korean and English performance, forgetting and deployment compatibility. My answer is an experimental design, not a claim that I completed a particular GPU configuration or training run.

**LoRA·QLoRA에서 무엇을 가정하지 않고 실험하겠습니까?**

기준선을 고정하고 제한된 예산에서 대상 모듈·rank·스케일·드롭아웃·학습률·데이터 품질을 비교하겠습니다. LoRA는 선택한 가중치의 저랭크 갱신을 학습하고 QLoRA는 양자화한 기반 가중치 저장과 학습 어댑터·적절한 연산 자료형을 조합합니다. rank가 품질을 보장하지 않으며 기반 가중치 저장량을 줄여도 활성값·옵티마이저·KV 캐시 비용이 사라지지 않습니다. 도구 동작·한영 성능·망각·배포 호환성을 검증하겠습니다. 특정 GPU 구성이나 학습 수행 실적이 아니라 실험 설계로 설명하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-102.svg)

### Follow-up 1: Would you merge every adapter into a quantized base for serving?

No. Merge and requantization behavior depends on the stack and can change quality or memory. I would test merged and supported unmerged serving using the exact artifact versions.

**모든 어댑터를 양자화 기반 모델에 병합해 서빙하겠습니까?**

아닙니다. 병합·재양자화 동작은 스택에 따라 다르고 품질·메모리가 달라질 수 있습니다. 정확한 아티팩트 버전으로 병합 방식과 지원되는 비병합 서빙을 시험하겠습니다.

**Design notes / 도해 포인트**

- LoRA: y = Wx + sBAx. Frozen weights participate in forward computation.
  LoRA에서 동결 가중치도 순전파에 참여합니다.
- QLoRA reduces base-weight storage; activation, optimizer and serving-cache memory remain separate.
  QLoRA의 기반 저장량 감소와 활성값·옵티마이저·서빙 캐시 메모리는 별도입니다.
- Rank and target modules need experiments; no actual training run or GPU count is asserted.
  rank·대상 모듈은 실험 대상이며 실제 학습 수행·GPU 수를 주장하지 않습니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [LoRA · original paper](https://arxiv.org/abs/2106.09685), [QLoRA · original paper](https://arxiv.org/abs/2305.14314)

## 90. When would you use SFT, DPO or a retrieval change? (V6-103)

I would start with the failure mechanism. Missing or stale facts usually call for a better data or retrieval path. Demonstrations of a desired format or tool behavior can support SFT. Preference optimization such as DPO uses chosen and rejected responses to shape relative preferences under its objective; it is not a factual database refresh. I would check preference-label consistency, reference-policy configuration and held-out safety and task results. I would not add preference training simply because a response is occasionally wrong or because another training stage sounds more advanced.

**언제 SFT·DPO·검색 개선을 각각 선택하겠습니까?**

실패 원인부터 확인하겠습니다. 누락·노후 사실은 대개 데이터·검색 경로를 개선해야 합니다. 원하는 형식·도구 행동의 시범 데이터는 SFT에 사용할 수 있습니다. DPO 같은 선호 최적화는 선택·거절 응답으로 목적함수하의 상대 선호를 조정하며 사실 DB 갱신이 아닙니다. 선호 라벨 일관성·참조 정책 설정·미사용 안전·과제 결과를 확인하겠습니다. 가끔 틀린 답을 하거나 추가 학습 단계가 고급스러워 보인다는 이유만으로 도입하지 않겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-103.svg)

### Follow-up 1: Could preference training amplify a wrong but polished answer?

Yes, if annotators reward style over correctness. I would use evidence-based preference criteria and independent factual and action-validity evaluations.

**선호 학습이 틀렸지만 매끄러운 답변을 강화할 수 있습니까?**

그렇습니다. 평가자가 정확성보다 문체에 보상하면 그럴 수 있습니다. 근거 중심 선호 기준과 독립적인 사실·실행 유효성 평가를 사용하겠습니다.

**Design notes / 도해 포인트**

- RAG, SFT and DPO solve different failure mechanisms; they are not mandatory consecutive stages.
  RAG·SFT·DPO는 다른 실패 원인을 다루며 필수 연속 단계가 아닙니다.
- Preference optimization does not update a factual database and can reward polished errors.
  선호 최적화는 사실 DB 갱신이 아니며 매끄러운 오류를 강화할 수 있습니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Direct Preference Optimization · original paper](https://arxiv.org/abs/2305.18290)

## 91. How would you stop fine-tuning from damaging existing product capabilities? (V6-104)

I would freeze a broad baseline evaluation before training: target tasks, Korean and English behavior, safety, retrieval use and tool contracts. I would compare candidate checkpoints by slice, not only the new task average. Data balance, learning rate, adapter scope and regularization are experimental controls; none guarantees zero forgetting. Promotion requires acceptable regression limits, and serving must retain a tested previous model, tokenizer and prompt bundle. If one customer improves while another regresses, I would consider tenant-specific routing or defer promotion rather than average away the damage.

**파인튜닝으로 기존 제품 역량이 손상되는 것을 어떻게 막겠습니까?**

학습 전에 목표 과제·한영 행동·안전·검색 사용·도구 계약을 포함한 기준 평가를 고정하겠습니다. 새 과제 평균만 보지 않고 구간별로 체크포인트를 비교합니다. 데이터 균형·학습률·어댑터 범위·정규화는 실험 통제이며 망각 0을 보장하지는 않습니다. 허용 회귀 한도를 통과해야 승격하고 검증된 이전 모델·토크나이저·프롬프트 묶음을 서빙에 남겨야 합니다. 한 고객은 개선되고 다른 고객은 악화되면 평균으로 숨기지 않고 테넌트별 라우팅이나 승격 보류를 고려하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-104.svg)

### Follow-up 1: Would a single improved benchmark justify replacing ELM globally?

No. I would verify the actual ELM integration contract and customer slices, then use a controlled rollout. Public information does not establish BEN’s internal model structure.

**벤치마크 하나가 좋아지면 ELM을 전 고객에게 교체해도 됩니까?**

아닙니다. 실제 ELM 연동 계약·고객 구간을 검증한 뒤 통제된 배포를 하겠습니다. 공개 정보만으로 BEN 내부 모델 구조는 확인되지 않습니다.

**Design notes / 도해 포인트**

- A finished job or registry entry is not automatic permission to serve traffic.
  작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다.
- Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.
  최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다.
- Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.
  Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Hugging Face TRL · SFT Trainer](https://huggingface.co/docs/trl/sft_trainer), [Google Cloud · MLOps reference architecture](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## 92. How would you prevent an agent from double-booking advertising inventory? (V6-08)

The inventory system must enforce the invariant, not the prompt. I would use a business command that rechecks availability, price, permissions and the user’s approval at commit time. Where supported, a version check or reservation token can detect conflicts. I would attach an idempotency key to the business operation and record the outcome. If a request times out after it may have succeeded, I would look up that outcome before retrying. An agent should never interpret a timeout as proof that nothing happened. When a conflict occurs, it should refresh the options and ask for a new decision rather than silently choose a different booking.

**에이전트의 광고 재고 중복 부킹을 어떻게 막겠습니까?**

중복 예약을 막는 규칙은 프롬프트가 아니라 재고 시스템이 보장해야 합니다. 확정 시점에 가용성, 가격, 권한과 사용자 승인을 다시 검사하는 업무 명령을 사용하겠습니다. 지원된다면 버전 검사나 예약 토큰으로 충돌을 감지하고, 업무 작업에 멱등 키를 붙여 결과를 기록하겠습니다. 실행은 성공했을 수 있는데 응답만 시간 초과했다면 재시도 전에 결과를 조회하겠습니다. 에이전트가 시간 초과를 미실행의 증거로 판단해서는 안 됩니다. 충돌이 나면 옵션을 새로 조회하고 다시 결정받도록 하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-08.svg)

### Follow-up 1: Can we promise exactly-once execution?

I would state the precise guarantee at the business boundary. Retries plus a durable idempotency record and transactional checks can prevent duplicate business effects within a defined scope. Distributed delivery by itself does not prove exactly-once effects.

**정확히 한 번 실행을 보장한다고 말할 수 있습니까?**

업무 경계에서 보장하는 범위를 정확히 말하겠습니다. 재시도, 영속 멱등 기록과 트랜잭션 검증으로 정해진 범위의 중복 업무 효과를 막을 수 있지만, 분산 전달 자체가 정확히 한 번의 효과를 증명하지는 않습니다.

**Design notes / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Cataneo / MYDAS](https://www.cataneo.com/mydas/)

## 93. How would you connect MYDAS, MYTOS and agency workflows? (V6-09)

I'd first map the business objects and authoritative owners: campaign, order, inventory, content, rights, schedule and invoice. Cataneo publicly describes MYDAS around ad operations, MYTOS around content and scheduling, and AMM around agency exchange. I'd confirm today's supported contracts rather than assume endpoints. An AI assistant could explain options across these domains, but rights checks, booking and financial changes should remain validated business operations.

**MYDAS·MYTOS와 대행사 업무를 어떻게 연결하겠습니까?**

캠페인·주문·재고·콘텐츠·권리·편성·청구 객체와 기준 책임자를 먼저 정리하겠습니다. Cataneo는 공개적으로 MYDAS를 광고 운영, MYTOS를 콘텐츠·편성, AMM을 대행사 교환 도구로 설명합니다. API 주소를 가정하지 않고 현재 지원 계약을 확인하겠습니다. AI는 영역 간 선택지를 설명할 수 있지만 권리 확인·부킹·재무 변경은 검증된 업무 연산에 남겨야 합니다.

![Reference schematic](../cue/v6/diagrams/V6-09.svg)

### Follow-up 1: Would MYOC and MYFC share the same permissions?

Not automatically. Planning and financial workflows can have different roles and approval rules. I would confirm the current products, data ownership and authorization boundaries with Cataneo.

**MYOC와 MYFC에 같은 권한을 적용합니까?**

자동으로 같게 두지 않습니다. 계획과 재무 업무는 역할과 승인 규칙이 다를 수 있습니다. Cataneo와 현재 제품·데이터 소유·권한 경계를 확인하겠습니다.

**Design notes / 도해 포인트**

- Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.
  제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다.
- Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.
  검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다.
- Media products may have distinct owners and contracts; avoid direct cross-product database writes.
  미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Cataneo / MYDAS](https://www.cataneo.com/mydas/), [Cataneo / MYTOS](https://www.cataneo.com/mytos/), [Cataneo / AMM](https://www.cataneo.com/amm/), [Cataneo / MYOC](https://www.cataneo.com/myoc/), [Cataneo / MYFC](https://www.cataneo.com/myfc/)

## 94. Why did you separate Snowflake, PostgreSQL and MongoDB at Samyang? (V6-41)

At Samyang, I completed architecture design for a hybrid data platform supporting research and new businesses. The documented split was Snowflake for analytics, PostgreSQL for transactions and MongoDB Atlas for flexible AI-related data, with governance, security and Kubernetes-based MLOps considered from the start. This was completed architecture design, not evidence that the entire platform was deployed. The technical rationale is workload separation, but each additional store adds operational cost. In a design review I would make ownership, identifiers, data contracts and synchronization explicit, then challenge whether all three stores are needed for the first use case. For BEN and Cataneo, the relevant lesson is to separate analytical access from the transactional source of truth.

**삼양에서 Snowflake, PostgreSQL과 MongoDB를 분리한 이유는 무엇입니까?**

삼양에서는 연구와 신사업을 위한 하이브리드 데이터 플랫폼 아키텍처 설계를 완료했습니다. 기록된 역할은 분석용 Snowflake, 트랜잭션용 PostgreSQL, 유연한 AI 활용 데이터용 MongoDB Atlas이며 초기부터 거버넌스, 보안과 Kubernetes 기반 MLOps를 고려했습니다. 전체 플랫폼 운영을 완료한 것이 아니라 아키텍처 설계 완료입니다. 기술적 이유는 워크로드 분리이지만 저장소마다 운영 비용이 추가됩니다. 설계 검토에서는 소유권, 식별자, 데이터 계약과 동기화를 명시하고 첫 활용에 세 저장소가 모두 필요한지도 검증하겠습니다. BEN과 Cataneo에도 분석용 접근과 트랜잭션 기준 원장을 분리하는 판단을 적용할 수 있습니다.

![Reference schematic](../cue/v6/diagrams/V6-41.svg)

### Follow-up 1: Is that architecture unnecessarily complex for a small team?

It could be. I would start from the first workload and the team’s operating capacity. PostgreSQL with appropriate extensions may cover an initial scope. Separate analytics or document stores should be introduced for a concrete constraint, not to reproduce a previous diagram.

**작은 팀에 너무 복잡한 구조 아닙니까?**

그럴 수 있습니다. 첫 워크로드와 팀의 운영 역량에서 시작하겠습니다. 초기에는 PostgreSQL과 필요한 확장으로 충분할 수 있습니다. 과거 도식을 복제하기보다 구체 제약이 있을 때 분석·문서 저장소를 분리하겠습니다.

**Design notes / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.
- Samyang store separation is a design explanation; this is not its verified runtime topology.
  삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

## 95. How would you connect events, CDC and an outbox? (V6-43)

An outbox records a business change and an event record within the same local transaction. A relay or CDC path publishes committed records, with consumers prepared for duplicates and reordering where applicable. I would define event identity, schema, ownership, retention and replay rules. This avoids pretending a database change and remote publish are automatically atomic. Downstream side effects still require idempotency and reconciliation.

**이벤트·CDC·outbox를 어떻게 연결합니까?**

outbox는 업무 변경과 이벤트 기록을 같은 로컬 트랜잭션에 넣습니다. 릴레이나 CDC가 커밋 기록을 발행하고 소비자는 중복과 해당하는 순서 변동에 대비합니다. 이벤트 ID·스키마·책임·보존·재생 규칙을 정하고 DB 변경과 원격 발행이 자동으로 원자적이라고 가정하지 않겠습니다. 후단 효과에도 멱등성과 대사가 필요합니다.

![Reference schematic](../cue/v6/diagrams/V6-43.svg)

### Follow-up 1: Does Kafka guarantee exactly-once actions in every external system?

No. Guarantees have a defined boundary. External databases and business services need their own transactional or idempotent coordination; retries alone do not create exactly-once outcomes.

**Kafka가 모든 외부 시스템 실행을 exactly-once로 보장합니까?**

아닙니다. 보장에는 범위가 있습니다. 외부 DB·업무 서비스에는 별도 트랜잭션·멱등 조율이 필요하며 재시도만으로 결과를 한 번만 만들 수는 없습니다.

**Design notes / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Apache Kafka / Design](https://kafka.apache.org/41/design/design/), [PostgreSQL / Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

## 96. How do you handle schema evolution and data lineage? (V6-44)

I'd use versioned contracts, compatibility checks and a clear ownership model. I'd trace an output back to source identifiers, document versions and transformation steps, with timestamps where meaningful. New fields and changed meanings need migration tests, not just syntactic compatibility. In DataForge, cross-stage ID matching and lineage were relevant experience; for AI I'd extend traceability to retrieval and model versions without claiming that all historical systems already had those controls.

**스키마 변경과 데이터 계보를 어떻게 다룹니까?**

버전 계약·호환 검증·명확한 책임을 쓰겠습니다. 출처 ID·문서 버전·변환 단계와 필요한 시간 정보로 결과를 추적합니다. 필드 추가와 의미 변경에는 문법 호환뿐 아니라 전환 시험이 필요합니다. DataForge의 공정 간 ID 매칭·계보 경험을 연결하되 AI에서는 검색·모델 버전까지 추적하도록 확장하는 제안으로 구분하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-44.svg)

### Follow-up 1: Can an embedding be the only source identifier?

No. Embeddings can change with model or preprocessing updates. I would keep stable source identity and version metadata independently of the vector representation.

**임베딩만 출처 식별자로 써도 됩니까?**

아닙니다. 임베딩은 모델·전처리에 따라 바뀝니다. 벡터 표현과 독립된 안정적인 출처 ID·버전 메타데이터를 유지하겠습니다.

**Design notes / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [Apache Kafka / Design](https://kafka.apache.org/41/design/design/), [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)

## 97. How would you migrate without interrupting operations? (V6-45)

I'd choose a narrow migration boundary, establish acceptance and recovery criteria, and test representative data and failure cases. I'd run comparison or staged traffic where safe, reconcile differences and define the rollback window. Dual writes require careful coordination and aren't a default safety mechanism. VNTG and PeopleFund give me relevant operational context; for industrial sites I'd validate physical and environmental constraints before the maintenance window.

**운영을 중단하지 않고 어떻게 전환합니까?**

작은 전환 경계와 수용·복구 기준을 정하고 대표 데이터·장애를 시험하겠습니다. 안전한 비교·단계 트래픽으로 차이를 대사하고 롤백 시간을 정합니다. 이중 쓰기는 신중한 조율이 필요하며 기본 안전장치가 아닙니다. VNTG·PeopleFund의 운영 경험을 연결하고 산업 현장은 정비 전에 물리·환경 제약도 확인하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-45.svg)

### Follow-up 1: Is deployment rollback the same as business recovery?

No. Data changes, external commitments and physical processes may not reverse with code. I would plan reconciliation and recovery with the business and operations owners.

**배포 롤백과 업무 복구는 같습니까?**

아닙니다. 데이터 변경·외부 약속·물리 공정은 코드와 함께 되돌아가지 않을 수 있습니다. 사업·운영 담당자와 대사·복구를 계획하겠습니다.

**Design notes / 도해 포인트**

- The outbox is committed with the business change; the relay is not a distributed atomic transaction.
  아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다.
- Indexes and caches are derived, not the authority for bookings or permissions.
  인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다.

**Scope:** Separate actual experience from proposed design. Public descriptions do not establish internal implementation.

실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다.

**References:** [PostgreSQL / Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html), [Kubernetes / Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

## 98. How would you build a recoverable document-processing workflow on AWS? (V6-94)

I would store the original artifact with a stable job identity, send an ingestion event to a durable queue and let bounded workers classify, extract and validate it. An orchestration layer can track state and human review, while a transactional record stores the result and idempotency state. With an SQS standard queue, consumers must tolerate redelivery. A visibility timeout is not a business transaction lock. Workers acknowledge only after the durable completion boundary; retries are bounded and exhausted jobs enter a monitored dead-letter path. Large documents travel as object references, not copied message bodies.

**AWS에서 복구 가능한 문서 처리 흐름을 어떻게 만들겠습니까?**

원본 아티팩트와 안정적인 작업 ID를 저장하고 영속 큐에 수집 이벤트를 보낸 뒤 제한된 워커가 분류·추출·검증하게 하겠습니다. 조율 계층이 상태·사람 검토를 관리하고 트랜잭션 기록에 결과·멱등 상태를 저장합니다. SQS 표준 큐에서는 재전달을 수용해야 합니다. visibility timeout은 업무 트랜잭션 락이 아닙니다. 영속 완료 경계 후에만 확인 처리하고 재시도 한도를 넘긴 작업은 관측되는 DLQ로 보냅니다. 대형 문서는 메시지 본문에 복사하지 않고 객체 참조로 전달합니다.

![Reference schematic](../cue/v6/diagrams/V6-94.svg)

### Follow-up 1: If the worker commits the result and crashes before deleting the message, what happens?

The message may return. The consumer checks the stable job key and durable completion state, then returns the previous result without repeating an irreversible action.

**결과 커밋 후 메시지 삭제 전에 워커가 죽으면 어떻게 됩니까?**

메시지가 다시 올 수 있습니다. 소비자가 안정적인 작업 키·영속 완료 상태를 확인해 되돌리기 어려운 작업을 반복하지 않고 이전 결과를 반환합니다.

**Design notes / 도해 포인트**

- CPU parsing, GPU inference and human review are separate capacity stages.
  CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다.
- An H100 is an optional proposed inference target, not a confirmed deployment count.
  H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다.
- Processing success is not field accuracy; acknowledge only after durable completion.
  처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [AWS · SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html)

## 99. How would you make a Pub/Sub-driven AI integration safe to replay? (V6-98)

I would use stable event and entity identities, explicit schema versions, idempotent state transitions and a recoverable acknowledgment boundary. By default, delivery can repeat. Pub/Sub exactly-once delivery has documented subscription and regional conditions; it does not create a transaction spanning a subscription and our external booking database. I would record the business effect before acknowledging, handle duplicates and stale entity versions, and use a bounded retry and monitored dead-letter process. Ordered delivery, where configured, is not a substitute for business concurrency control.

**Pub/Sub 기반 AI 연동을 어떻게 안전하게 재처리하겠습니까?**

안정적인 이벤트·개체 ID, 명시적 스키마 버전, 멱등 상태 전이, 복구 가능한 확인 처리 경계를 사용하겠습니다. 기본적으로 재전달이 가능합니다. Pub/Sub의 exactly-once delivery에는 구독 방식·리전 조건이 있으며 구독과 외부 예약 DB에 걸친 트랜잭션을 만들어 주지는 않습니다. 업무 결과를 기록한 뒤 확인 처리하고 중복·오래된 개체 버전·재시도 한도·관측되는 DLQ를 다루겠습니다. 설정된 순서 보장도 업무 동시성 제어를 대체하지 않습니다.

![Reference schematic](../cue/v6/diagrams/V6-98.svg)

### Follow-up 1: Can exactly-once delivery guarantee that a customer is charged once?

Not by itself. The billing service needs its own idempotency key and transaction or reconciliation contract covering the external side effect.

**정확히 한 번 전달이면 고객도 정확히 한 번만 결제됩니까?**

그 기능만으로는 안 됩니다. 결제 서비스 자체의 멱등 키와 외부 부수 효과를 다루는 트랜잭션·대조 계약이 필요합니다.

**Design notes / 도해 포인트**

- Exactly-once delivery has documented subscription and regional conditions.
  정확히 한 번 전달에는 문서화된 구독·리전 조건이 있습니다.
- It is not an atomic transaction between Pub/Sub and an external database or payment system.
  Pub/Sub와 외부 DB·결제 시스템 사이의 원자 트랜잭션은 아닙니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Google Cloud · exactly-once delivery conditions](https://cloud.google.com/pubsub/docs/exactly-once-delivery)

## 100. How would you design AI search over a media catalogue with rights restrictions? (V6-106)

I would preserve stable asset and version identities, separate descriptive metadata from rights and availability, and keep rights decisions in an authoritative service. Transcripts, captions and embeddings can support discovery, but retrieval filters must account for tenant access and the relevant territory, time and permitted use. The system returns cited asset versions and distinguishes search relevance from permission to publish or book. Missing or stale rights data causes a controlled refusal or review. I would verify Cataneo integration ownership and supported interfaces before promising any particular metadata field or workflow.

**권리 제한이 있는 미디어 카탈로그의 AI 검색을 어떻게 설계하겠습니까?**

안정적인 자산·버전 ID를 보존하고 설명 메타데이터와 권리·가용성을 분리하며 권리 판단은 권위 있는 서비스에 두겠습니다. 전사문·자막·임베딩으로 검색할 수 있지만 검색 필터는 테넌트 접근과 해당 지역·기간·허용 사용을 반영해야 합니다. 인용 가능한 자산 버전을 반환하고 검색 관련성과 게시·예약 권한을 구분합니다. 권리 정보가 없거나 오래되면 통제된 거절·검토로 보냅니다. 특정 필드·업무를 약속하기 전에 Cataneo 연동 담당·지원 인터페이스를 확인하겠습니다.

![Reference schematic](../cue/v6/diagrams/V6-106.svg)

### Follow-up 1: Can similarity search determine whether content is licensed?

No. Similarity supports discovery; licensing depends on authoritative rights records and current business policy.

**유사도 검색으로 콘텐츠 라이선스를 판단할 수 있습니까?**

아닙니다. 유사도는 탐색을 지원하고 라이선스는 권위 있는 권리 기록·현재 업무 정책에 따라 판단해야 합니다.

**Design notes / 도해 포인트**

- Similarity supports discovery, not permission to publish or reserve.
  유사도는 탐색을 지원할 뿐 게시·예약 권한이 아닙니다.
- Exact metadata fields and rights interfaces must be confirmed with media-platform owners.
  정확한 메타데이터 필드·권리 인터페이스는 플랫폼 담당자와 확인해야 합니다.

**Scope:** Reference design, not a verified BEN or Cataneo internal topology. Validate service versions, region support and actual integration contracts.

참고 설계이며 BEN·Cataneo 내부 구조가 확인된 것은 아닙니다. 서비스 버전·리전 지원·실제 연동 계약을 확인해야 합니다.

**References:** [Cataneo · MYDAS public product scope](https://www.cataneo.com/mydas/), [Retrieval-Augmented Generation · original paper](https://arxiv.org/abs/2005.11401)

