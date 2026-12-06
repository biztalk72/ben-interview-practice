import * as previous from "../v6/content.js?v=20261206-61";
export const content = {...previous.content,...{
  "V6-61": {
    "topic": "ai-stack",
    "enTopic": "AI software stack",
    "koTopic": "AI 소프트웨어 스택",
    "questionEn": "How would you draw a production AI software stack?",
    "questionKo": "운영 AI 소프트웨어 스택을 어떻게 그리겠습니까?",
    "en": "I'd separate the client and APIs, identity and policy, orchestration, retrieval and operational data, model serving, and infrastructure. Evaluation and observability span those layers. I'd draw trust boundaries and distinguish the software that proposes a result from the service that commits an action. Product requirements determine which components are necessary; a tool list alone isn't an architecture.",
    "ko": "클라이언트·API, 신원·정책, 오케스트레이션, 검색·운영 데이터, 모델 서빙과 인프라를 분리하겠습니다. 평가·관측은 여러 계층에 걸칩니다. 신뢰 경계를 그리고 결과 제안과 실행 커밋의 서비스를 구분하겠습니다. 필요한 구성요소는 제품 요구가 결정하며 도구 목록 자체가 아키텍처는 아닙니다.",
    "followup": {
      "questionEn": "Where would you enforce a customer permission?",
      "questionKo": "고객 권한은 어디에서 강제합니까?",
      "en": "At the trusted API and data-access boundaries, including retrieval and tool execution. A model prompt can describe policy but cannot replace authorization.",
      "ko": "검색과 도구 실행을 포함한 신뢰 API·데이터 접근 경계에서 강제합니다. 프롬프트의 정책 설명이 권한 검증을 대체하지는 않습니다."
    },
    "bridgeKo": "삼양의 플랫폼 설계와 EdenTnS의 IDP·검색·업무 연동을 계층별로 연결하세요.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "owasp",
      "otel"
    ]
  },
  "V6-62": {
    "topic": "ai-stack",
    "enTopic": "AI software stack",
    "koTopic": "AI 소프트웨어 스택",
    "questionEn": "How would you separate the AI control plane and request path?",
    "questionKo": "AI 제어 평면과 요청 처리 경로를 어떻게 구분합니까?",
    "en": "The request path handles authenticated inference, retrieval and tool execution under a selected configuration. The control plane manages versions, experiments, rollout policy and access configuration. I'd make promotion explicit and keep serving on a tested version if configuration services fail, subject to security policy. Shared telemetry connects the paths without allowing a live experiment to silently alter every production request.",
    "ko": "요청 경로는 선택한 설정으로 인증된 추론·검색·도구 실행을 처리합니다. 제어 평면은 버전·실험·배포 정책·접근 설정을 관리합니다. 승격을 명확히 하고 설정 서비스 장애 때 보안 정책에 따라 검증 버전을 사용하게 하겠습니다. 공통 관측으로 연결하되 실험이 모든 운영 요청을 조용히 바꾸지 않게 합니다.",
    "followup": {
      "questionEn": "Is the model registry the production service?",
      "questionKo": "모델 레지스트리가 운영 서빙 서비스입니까?",
      "en": "No. It tracks artifacts and metadata; serving loads an approved artifact and handles requests. The release must connect both with a verified version and rollback path.",
      "ko": "아닙니다. 레지스트리는 아티팩트·메타데이터를 추적하고 서빙은 승인된 아티팩트로 요청을 처리합니다. 검증 버전과 롤백 경로로 연결해야 합니다."
    },
    "bridgeKo": "CDNetworks 플랫폼·CI/CD PoC와 Vivity의 모델 버전·배포 경험을 연결하되 특정 레지스트리 제품 사용은 단정하지 마세요.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "k8s",
      "otel"
    ]
  },
  "V6-63": {
    "topic": "agent-lab",
    "enTopic": "Agent architecture lab",
    "koTopic": "에이전트 설계 실습",
    "questionEn": "How would you draw an agent tool-calling loop?",
    "questionKo": "에이전트 도구 호출 루프를 어떻게 그리겠습니까?",
    "en": "I'd draw a user goal, bounded context, a model proposal, a policy gate, a tool executor and an observation returned to the next step. State and step budgets are explicit. The tool result is data, not a new instruction with higher authority. Writes require appropriate authorization and confirmation, and a stop condition must exist for failure, completion or budget exhaustion.",
    "ko": "사용자 목표·제한된 맥락·모델 제안·정책 게이트·도구 실행·다음 단계로 돌아가는 관찰을 그리겠습니다. 상태와 단계 예산을 명시합니다. 도구 결과는 데이터이지 상위 권한 지시가 아닙니다. 쓰기에는 적절한 권한·확인이 필요하고 실패·완료·예산 소진의 중단 조건이 있어야 합니다.",
    "followup": {
      "questionEn": "What stops an infinite retry loop?",
      "questionKo": "무한 재시도는 무엇으로 막습니까?",
      "en": "Explicit step and time budgets, typed failure states, bounded retries and a human escalation path. The model should not be allowed to extend its own execution budget.",
      "ko": "단계·시간 예산, 명확한 실패 상태, 제한된 재시도와 사람 escalation 경로로 막습니다. 모델 스스로 실행 예산을 늘리게 하면 안 됩니다."
    },
    "bridgeKo": "EdenTnS의 분류·추출·검증·업무 연동을 도구 호출과 검증 경계에 연결하세요.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "owasp"
    ]
  },
  "V6-64": {
    "topic": "agent-lab",
    "enTopic": "Agent architecture lab",
    "koTopic": "에이전트 설계 실습",
    "questionEn": "How would you evaluate a multi-agent design against one agent?",
    "questionKo": "멀티에이전트를 단일 에이전트와 어떻게 비교합니까?",
    "en": "I'd define role boundaries and the shared task state, then compare with a single-agent and deterministic baseline. I'd measure accepted task completion, invalid actions, coordination cost and latency. Independent roles can help with different responsibilities, but agents sharing the same weak evidence can repeat the same error. I'd add another agent only when it provides a measurable benefit and an observable failure boundary.",
    "ko": "역할 경계와 공유 작업 상태를 정하고 단일 에이전트·결정적 기준선과 비교하겠습니다. 수용 완료·무효 실행·조율 비용·지연을 측정합니다. 역할 분리는 도움이 될 수 있지만 약한 근거를 공유하면 같은 오류를 반복할 수 있습니다. 측정 가능한 이점과 관측할 실패 경계가 있을 때만 에이전트를 늘리겠습니다.",
    "followup": {
      "questionEn": "Does agent voting prove correctness?",
      "questionKo": "에이전트 다수결이 정확성을 증명합니까?",
      "en": "No. Errors may be correlated. I would use external evidence, deterministic checks and human review where the task risk requires them.",
      "ko": "아닙니다. 오류는 상관될 수 있습니다. 작업 위험에 따라 외부 근거·결정적 검증·사람 검토를 사용하겠습니다."
    },
    "bridgeKo": "EdenTnS의 멀티에이전트 거버넌스는 진행 중인 프로젝트와 완료된 시스템의 범위를 구분해 설명하세요.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "eval",
      "owasp"
    ]
  },
  "V6-65": {
    "topic": "ml",
    "enTopic": "Machine learning",
    "koTopic": "ML 학습·검증",
    "questionEn": "How would you draw a trustworthy ML training lifecycle?",
    "questionKo": "신뢰할 수 있는 ML 학습 생애주기를 어떻게 그립니까?",
    "en": "I'd start with the decision the model supports, then define labels, data provenance and an appropriate split. Training, validation and final testing serve different purposes. I'd compare a simple baseline, inspect errors by important slices and check calibration where scores inform decisions. Deployment needs monitoring, drift handling and a feedback review process. Better validation metrics alone do not guarantee a better operational decision.",
    "ko": "모델이 지원할 결정을 정하고 라벨·데이터 출처·적절한 분리를 정의하겠습니다. 학습·검증·최종 시험의 목적을 구분합니다. 단순한 기준선과 비교하고 중요한 집단별 오류와 점수의 보정을 검토합니다. 배포에는 관측·드리프트·피드백 검토가 필요하며 검증 점수 향상이 운영 결정 개선을 자동 보장하지는 않습니다.",
    "followup": {
      "questionEn": "How would you prevent leakage between video frames?",
      "questionKo": "영상 프레임 간 누출을 어떻게 막습니까?",
      "en": "I would split by a relevant independent unit such as scene, time, site or capture session, rather than randomly distribute near-identical frames across sets.",
      "ko": "거의 같은 프레임을 무작위 분배하지 않고 장면·시간·현장·촬영 세션 같은 독립 단위로 분리하겠습니다."
    },
    "bridgeKo": "Vivity의 조선소 영상 검사 경험을 데이터 분리·오류 분석·운영 판단으로 연결하세요.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "yolo-metrics"
    ]
  },
  "V6-66": {
    "topic": "ml",
    "enTopic": "Machine learning",
    "koTopic": "ML 학습·검증",
    "questionEn": "How would you choose a classifier threshold under asymmetric costs?",
    "questionKo": "오류 비용이 다른 분류기의 임계값을 어떻게 정합니까?",
    "en": "I'd compare false-positive and false-negative consequences with the business owner. Precision, recall and the confusion matrix describe different aspects of performance; accuracy can be misleading with imbalanced data. I'd choose a threshold on validation data, evaluate it on a held-out test set and consider a human-review band. The operating threshold is a product and risk decision, not a universal value of 0.5.",
    "ko": "사업 책임자와 오탐·미탐의 결과를 비교하겠습니다. 정밀도·재현율·혼동행렬은 다른 측면을 설명하며 불균형 데이터의 정확도는 오해를 줄 수 있습니다. 검증 데이터로 임계값을 정하고 분리 시험셋으로 평가하며 사람 검토 구간도 고려합니다. 운영 임계값은 제품·위험 결정이지 보편적인 0.5가 아닙니다.",
    "followup": {
      "questionEn": "Is the confidence score a guaranteed probability?",
      "questionKo": "confidence가 보장된 확률입니까?",
      "en": "No. It needs calibration and validation for the intended population. A high score can still be wrong after a distribution shift.",
      "ko": "아닙니다. 대상 집단에 대한 보정·검증이 필요합니다. 분포가 바뀌면 높은 점수도 틀릴 수 있습니다."
    },
    "bridgeKo": "EdenTnS의 처리 성공률 98%를 분류 정확도나 확률 보정 성과로 바꾸어 말하지 마세요.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "yolo-metrics"
    ]
  },
  "V6-67": {
    "topic": "k8s-lab",
    "enTopic": "Kubernetes deployment",
    "koTopic": "Kubernetes 배포",
    "questionEn": "How would you whiteboard a Kubernetes inference deployment?",
    "questionKo": "Kubernetes 추론 배포를 화이트보드에 어떻게 그립니까?",
    "en": "I'd draw the client, gateway, Service and model-serving Pods, with a Deployment managing replicas and rollout. I'd show the scheduler placing Pods on eligible GPU nodes, then add configuration, secrets, readiness and telemetry. Model loading and warm-up affect readiness, and autoscaling needs a meaningful signal. Kubernetes manages workloads; it does not automatically make model versions compatible or protect business transactions.",
    "ko": "클라이언트·게이트웨이·Service·모델 서빙 Pod를 그리고 Deployment의 복제·배포 관리를 표시하겠습니다. 스케줄러의 GPU 노드 배치, 설정·비밀정보·준비 상태·관측도 더합니다. 모델 적재·워밍업은 readiness에 영향을 주고 자동 확장에는 적절한 신호가 필요합니다. K8s가 버전 호환이나 업무 거래를 자동 보장하지는 않습니다.",
    "followup": {
      "questionEn": "Why not use CPU utilization alone to scale GPU serving?",
      "questionKo": "GPU 서빙을 CPU 사용률만으로 확장하면 안 됩니까?",
      "en": "CPU load may miss GPU saturation and queued work. I would evaluate queue age, concurrency, GPU metrics and latency against the actual workload and warm-up time.",
      "ko": "GPU 포화와 대기를 놓칠 수 있습니다. 실제 부하·워밍업 시간을 기준으로 큐 대기·동시성·GPU 지표·지연을 평가하겠습니다."
    },
    "bridgeKo": "Vivity의 Kubernetes·K3s 배포 경험을 연결하고 BEN의 실제 GPU·클러스터 구성은 확인하세요.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "k8s",
      "k8s-service"
    ]
  },
  "V6-68": {
    "topic": "k8s-lab",
    "enTopic": "Kubernetes deployment",
    "koTopic": "Kubernetes 배포",
    "questionEn": "How would you diagnose a failed Kubernetes rollout?",
    "questionKo": "Kubernetes 롤아웃 실패를 어떻게 진단합니까?",
    "en": "I'd distinguish scheduling, image startup, model loading, readiness and request-path failures. I'd inspect events, resources, logs and traces with the service owner. A failed readiness check should prevent traffic to an unready instance, while liveness should not repeatedly kill a healthy but slow startup. I'd stop promotion, assess available capacity and roll back a compatible release if needed. Database changes and completed actions require separate recovery.",
    "ko": "스케줄링·이미지 기동·모델 적재·readiness·요청 경로 실패를 구분하겠습니다. 담당자와 이벤트·자원·로그·trace를 확인합니다. 준비되지 않은 인스턴스에는 트래픽을 막되 liveness가 느린 정상 기동을 반복 종료하지 않게 합니다. 승격을 멈추고 용량을 평가해 호환 릴리스로 롤백하며 DB 변경·완료 실행은 별도 복구합니다.",
    "followup": {
      "questionEn": "Does restarting a Pod solve an out-of-memory problem?",
      "questionKo": "Pod 재시작으로 OOM이 해결됩니까?",
      "en": "Not if the same workload still exceeds the limit. I would measure model, cache and concurrency memory, then adjust capacity or admission control before retrying.",
      "ko": "같은 부하가 계속 한도를 넘으면 해결되지 않습니다. 모델·캐시·동시성 메모리를 측정하고 용량·유입 제어를 조정한 뒤 재시도하겠습니다."
    },
    "bridgeKo": "Vivity의 폐쇄망 운영·CDNetworks의 CI/CD PoC를 실제 수행 범위로 구분해 설명하세요.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "k8s",
      "otel"
    ]
  },
  "V6-69": {
    "topic": "kubeflow",
    "enTopic": "Kubeflow / MLOps",
    "koTopic": "Kubeflow·MLOps",
    "questionEn": "What would Kubeflow add to a Kubernetes ML platform?",
    "questionKo": "Kubernetes ML 플랫폼에 Kubeflow가 무엇을 더합니까?",
    "en": "Kubernetes provides workload orchestration; Kubeflow projects provide ML-oriented capabilities such as repeatable pipelines and training workflows. I'd choose the components we need rather than install a full platform by default. A pipeline can connect data preparation, training, evaluation and artifact promotion with recorded parameters and outputs. I'd verify the supported versions, access controls and operational burden. My Kubernetes experience does not establish that I deployed Kubeflow in production.",
    "ko": "Kubernetes는 워크로드를 관리하고 Kubeflow 프로젝트는 반복 가능한 파이프라인·학습 흐름 같은 ML 기능을 제공합니다. 전체 설치를 기본으로 하지 않고 필요한 구성요소를 고르겠습니다. 데이터 준비·학습·평가·아티팩트 승격을 파라미터·출력 기록과 연결하고 버전·권한·운영 부담을 확인합니다. Kubernetes 경험을 Kubeflow 운영 배포 경험으로 주장하지 않겠습니다.",
    "followup": {
      "questionEn": "Is a completed pipeline run proof of model quality?",
      "questionKo": "파이프라인 성공이 모델 품질의 증거입니까?",
      "en": "No. It shows execution completed under its checks. Quality requires suitable evaluation data, criteria and review before an artifact is promoted to serving.",
      "ko": "아닙니다. 설정한 점검 아래 실행이 끝났다는 뜻입니다. 서빙 승격 전에 적절한 평가 데이터·기준·검토가 필요합니다."
    },
    "bridgeKo": "Kubeflow는 면접용 설계·학습 범위입니다. Vivity의 Kubernetes 운영 경험과 동일시하지 마세요.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "kubeflow",
      "kubeflow-trainer"
    ]
  },
  "V6-70": {
    "topic": "kubeflow",
    "enTopic": "Kubeflow / MLOps",
    "koTopic": "Kubeflow·MLOps",
    "questionEn": "How would you handle retries, caching and promotion in an ML pipeline?",
    "questionKo": "ML 파이프라인의 재시도·캐싱·승격을 어떻게 다룹니까?",
    "en": "I'd give each component explicit inputs, outputs and versioned artifacts. A cache key must represent the dependencies that affect its result; changing data or code must not silently reuse a stale result. Retries need idempotent artifact handling and a clear policy for expensive training. An evaluation gate separates training completion from approved deployment. I'd retain lineage and support rollback of the tested serving package.",
    "ko": "구성요소별 입력·출력·버전 아티팩트를 명시하겠습니다. 캐시 키는 결과에 영향을 주는 의존성을 반영해야 하며 데이터·코드 변경에 오래된 결과를 재사용하면 안 됩니다. 재시도에는 멱등 아티팩트 처리와 고비용 학습 정책이 필요합니다. 평가 게이트로 학습 완료와 배포 승인을 나누고 계보·검증 서빙 패키지의 롤백을 유지하겠습니다.",
    "followup": {
      "questionEn": "Can every training task be retried automatically?",
      "questionKo": "모든 학습 작업을 자동 재시도해도 됩니까?",
      "en": "No. Repeating an invalid configuration wastes resources. I would classify failures, cap the retry budget and checkpoint only where the training implementation supports correct recovery.",
      "ko": "아닙니다. 잘못된 설정을 반복하면 자원이 낭비됩니다. 실패를 구분하고 재시도 예산을 제한하며 올바른 복구를 지원하는 구현에서 체크포인트를 사용하겠습니다."
    },
    "bridgeKo": "학습·설계 제안입니다. 미확인 분산 학습 실행·GPU 구성·Kubeflow 도입 성과는 추가하지 않습니다.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "kubeflow",
      "kubeflow-trainer"
    ]
  },
  "V6-71": {
    "topic": "yolo",
    "enTopic": "YOLO / Vision AI",
    "koTopic": "YOLO·비전 AI",
    "questionEn": "How would you explain YOLO detection and instance segmentation?",
    "questionKo": "YOLO의 객체 탐지와 인스턴스 분할을 어떻게 설명합니까?",
    "en": "Detection returns object locations as bounding boxes with labels and scores. Instance segmentation also represents each object's shape with a mask or contour. I'd choose the task from the inspection decision: counting blocks may use boxes, while shape or overlap may require masks. I'd validate small objects, occlusion and stitched-image boundaries on representative site data. Architecture and post-processing details depend on the selected model and version.",
    "ko": "탐지는 경계 상자·라벨·점수로 위치를 반환하고 인스턴스 분할은 마스크·윤곽으로 개별 형태도 표현합니다. 블록 개수에는 상자, 형태·겹침에는 마스크처럼 검사 결정에서 작업을 고르겠습니다. 실제 현장 자료의 작은 객체·가림·합성 영상 경계를 검증하고 구조·후처리는 선택 모델과 버전에 맞게 확인합니다.",
    "followup": {
      "questionEn": "Do all YOLO versions require NMS?",
      "questionKo": "모든 YOLO 버전이 NMS를 요구합니까?",
      "en": "No universal assumption is safe. I would check the exact implementation and exported model, then evaluate duplicate suppression, latency and task quality for that configuration.",
      "ko": "보편적으로 가정하지 않겠습니다. 정확한 구현·내보낸 모델을 확인하고 해당 설정의 중복 억제·지연·작업 품질을 평가하겠습니다."
    },
    "bridgeKo": "Vivity의 드론 합성 영상·블록 검출·세그멘테이션 경험을 연결합니다. 예시 이미지는 실제 고객 데이터가 아닙니다.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "yolo-detect",
      "yolo-segment"
    ]
  },
  "V6-72": {
    "topic": "yolo",
    "enTopic": "YOLO / Vision AI",
    "koTopic": "YOLO·비전 AI",
    "questionEn": "How would you evaluate and deploy a shipyard vision model?",
    "questionKo": "조선소 비전 모델을 어떻게 평가하고 배포합니까?",
    "en": "I'd evaluate per-class precision and recall, localization at relevant IoU thresholds, and the actual inspection decision. I'd also measure end-to-end time, including image stitching, inference, post-processing and review. I'd split evaluation by site or capture session to reduce leakage, then test target hardware and drift. Vivity's reported 95 percent inspection decision accuracy and time improvement are not automatically a published mAP score or a GPU-only latency benchmark.",
    "ko": "클래스별 정밀도·재현율, 적절한 IoU의 위치 정확성과 실제 검사 판단을 평가하겠습니다. 영상 합성·추론·후처리·검토 전체 시간도 측정합니다. 현장·촬영 세션으로 평가를 분리해 누출을 줄이고 대상 하드웨어·드리프트를 시험합니다. Vivity의 검사 판단 정확도 95%와 시간 개선을 공개 mAP 점수나 GPU 단독 지연으로 바꾸지 않겠습니다.",
    "followup": {
      "questionEn": "Would you optimize mAP or the business decision first?",
      "questionKo": "mAP와 업무 판단 중 무엇을 먼저 최적화합니까?",
      "en": "I would define the decision and failure costs first, then use detection metrics to diagnose it. A higher average score can hide critical missed objects or an unusable workflow time.",
      "ko": "결정과 오류 비용을 먼저 정하고 탐지 지표로 원인을 진단하겠습니다. 평균 점수가 높아도 중요한 미탐이나 사용할 수 없는 처리 시간이 숨을 수 있습니다."
    },
    "bridgeKo": "이력의 50~78%→95%는 검사 판단 정확도, 약 50분→3분 이내는 검사 1회 판단 시간입니다. mAP나 순수 추론 지연과 구분합니다.",
    "bridgeEn": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
    "scopeEn": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
    "scopeKo": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다.",
    "refs": [
      "yolo-metrics",
      "yolo-detect"
    ]
  }
}};
export const deckCards = [...previous.deckCards,...[
  {
    "id": "V6-61",
    "group": "technical-v6",
    "topic": "ai-stack",
    "practiceOrder": 61,
    "questionEn": "How would you draw a production AI software stack?",
    "questionKo": "운영 AI 소프트웨어 스택을 어떻게 그리겠습니까?",
    "title": "운영 AI 소프트웨어 스택을 어떻게 그리겠습니까?"
  },
  {
    "id": "V6-62",
    "group": "technical-v6",
    "topic": "ai-stack",
    "practiceOrder": 62,
    "questionEn": "How would you separate the AI control plane and request path?",
    "questionKo": "AI 제어 평면과 요청 처리 경로를 어떻게 구분합니까?",
    "title": "AI 제어 평면과 요청 처리 경로를 어떻게 구분합니까?"
  },
  {
    "id": "V6-63",
    "group": "technical-v6",
    "topic": "agent-lab",
    "practiceOrder": 63,
    "questionEn": "How would you draw an agent tool-calling loop?",
    "questionKo": "에이전트 도구 호출 루프를 어떻게 그리겠습니까?",
    "title": "에이전트 도구 호출 루프를 어떻게 그리겠습니까?"
  },
  {
    "id": "V6-64",
    "group": "technical-v6",
    "topic": "agent-lab",
    "practiceOrder": 64,
    "questionEn": "How would you evaluate a multi-agent design against one agent?",
    "questionKo": "멀티에이전트를 단일 에이전트와 어떻게 비교합니까?",
    "title": "멀티에이전트를 단일 에이전트와 어떻게 비교합니까?"
  },
  {
    "id": "V6-65",
    "group": "technical-v6",
    "topic": "ml",
    "practiceOrder": 65,
    "questionEn": "How would you draw a trustworthy ML training lifecycle?",
    "questionKo": "신뢰할 수 있는 ML 학습 생애주기를 어떻게 그립니까?",
    "title": "신뢰할 수 있는 ML 학습 생애주기를 어떻게 그립니까?"
  },
  {
    "id": "V6-66",
    "group": "technical-v6",
    "topic": "ml",
    "practiceOrder": 66,
    "questionEn": "How would you choose a classifier threshold under asymmetric costs?",
    "questionKo": "오류 비용이 다른 분류기의 임계값을 어떻게 정합니까?",
    "title": "오류 비용이 다른 분류기의 임계값을 어떻게 정합니까?"
  },
  {
    "id": "V6-67",
    "group": "technical-v6",
    "topic": "k8s-lab",
    "practiceOrder": 67,
    "questionEn": "How would you whiteboard a Kubernetes inference deployment?",
    "questionKo": "Kubernetes 추론 배포를 화이트보드에 어떻게 그립니까?",
    "title": "Kubernetes 추론 배포를 화이트보드에 어떻게 그립니까?"
  },
  {
    "id": "V6-68",
    "group": "technical-v6",
    "topic": "k8s-lab",
    "practiceOrder": 68,
    "questionEn": "How would you diagnose a failed Kubernetes rollout?",
    "questionKo": "Kubernetes 롤아웃 실패를 어떻게 진단합니까?",
    "title": "Kubernetes 롤아웃 실패를 어떻게 진단합니까?"
  },
  {
    "id": "V6-69",
    "group": "technical-v6",
    "topic": "kubeflow",
    "practiceOrder": 69,
    "questionEn": "What would Kubeflow add to a Kubernetes ML platform?",
    "questionKo": "Kubernetes ML 플랫폼에 Kubeflow가 무엇을 더합니까?",
    "title": "Kubernetes ML 플랫폼에 Kubeflow가 무엇을 더합니까?"
  },
  {
    "id": "V6-70",
    "group": "technical-v6",
    "topic": "kubeflow",
    "practiceOrder": 70,
    "questionEn": "How would you handle retries, caching and promotion in an ML pipeline?",
    "questionKo": "ML 파이프라인의 재시도·캐싱·승격을 어떻게 다룹니까?",
    "title": "ML 파이프라인의 재시도·캐싱·승격을 어떻게 다룹니까?"
  },
  {
    "id": "V6-71",
    "group": "technical-v6",
    "topic": "yolo",
    "practiceOrder": 71,
    "questionEn": "How would you explain YOLO detection and instance segmentation?",
    "questionKo": "YOLO의 객체 탐지와 인스턴스 분할을 어떻게 설명합니까?",
    "title": "YOLO의 객체 탐지와 인스턴스 분할을 어떻게 설명합니까?"
  },
  {
    "id": "V6-72",
    "group": "technical-v6",
    "topic": "yolo",
    "practiceOrder": 72,
    "questionEn": "How would you evaluate and deploy a shipyard vision model?",
    "questionKo": "조선소 비전 모델을 어떻게 평가하고 배포합니까?",
    "title": "조선소 비전 모델을 어떻게 평가하고 배포합니까?"
  }
]];
export const topics = [...previous.topics,...[
  {
    "id": "ai-stack",
    "en": "AI software stack",
    "ko": "AI 소프트웨어 스택"
  },
  {
    "id": "agent-lab",
    "en": "Agent architecture lab",
    "ko": "에이전트 설계 실습"
  },
  {
    "id": "ml",
    "en": "Machine learning",
    "ko": "ML 학습·검증"
  },
  {
    "id": "k8s-lab",
    "en": "Kubernetes deployment",
    "ko": "Kubernetes 배포"
  },
  {
    "id": "kubeflow",
    "en": "Kubeflow / MLOps",
    "ko": "Kubeflow·MLOps"
  },
  {
    "id": "yolo",
    "en": "YOLO / Vision AI",
    "ko": "YOLO·비전 AI"
  }
]];
export const keywords = {...previous.keywords,...{
  "V6-61": {
    "question": {
      "en": [
        "software",
        "stack"
      ],
      "ko": [
        "스택"
      ]
    },
    "answer": {
      "en": [
        "APIs",
        "identity",
        "orchestration",
        "retrieval",
        "serving"
      ],
      "ko": [
        "API",
        "신원",
        "정책",
        "오케스트레이션",
        "검색"
      ]
    }
  },
  "V6-61-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-62": {
    "question": {
      "en": [
        "control",
        "plane",
        "request"
      ],
      "ko": [
        "제어",
        "요청"
      ]
    },
    "answer": {
      "en": [
        "configuration",
        "versions",
        "promotion",
        "serving",
        "telemetry"
      ],
      "ko": [
        "설정",
        "버전",
        "승격",
        "서빙",
        "관측"
      ]
    }
  },
  "V6-62-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-63": {
    "question": {
      "en": [
        "agent",
        "loop"
      ],
      "ko": [
        "에이전트",
        "루프"
      ]
    },
    "answer": {
      "en": [
        "context",
        "proposal",
        "policy",
        "executor",
        "budgets"
      ],
      "ko": [
        "맥락",
        "제안",
        "정책",
        "실행",
        "예산"
      ]
    }
  },
  "V6-63-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-64": {
    "question": {
      "en": [
        "multi-agent",
        "agent"
      ],
      "ko": [
        "멀티에이전트",
        "단일"
      ]
    },
    "answer": {
      "en": [
        "boundaries",
        "baseline",
        "completion",
        "cost",
        "latency"
      ],
      "ko": [
        "경계",
        "기준선",
        "완료",
        "비용",
        "지연"
      ]
    }
  },
  "V6-64-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-65": {
    "question": {
      "en": [
        "ML",
        "lifecycle"
      ],
      "ko": [
        "ML",
        "생애주기"
      ]
    },
    "answer": {
      "en": [
        "labels",
        "split",
        "baseline",
        "calibration",
        "drift"
      ],
      "ko": [
        "라벨",
        "분리",
        "기준선",
        "보정",
        "드리프트"
      ]
    }
  },
  "V6-65-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-66": {
    "question": {
      "en": [
        "threshold",
        "costs"
      ],
      "ko": [
        "비용",
        "임계값"
      ]
    },
    "answer": {
      "en": [
        "precision",
        "recall",
        "accuracy",
        "threshold",
        "risk"
      ],
      "ko": [
        "오탐",
        "미탐",
        "정밀도",
        "재현율",
        "임계값"
      ]
    }
  },
  "V6-66-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-67": {
    "question": {
      "en": [
        "Kubernetes",
        "deployment"
      ],
      "ko": [
        "Kubernetes",
        "배포"
      ]
    },
    "answer": {
      "en": [
        "Service",
        "Pods",
        "Deployment",
        "GPU",
        "readiness"
      ],
      "ko": [
        "Service",
        "Pod",
        "Deployment",
        "GPU",
        "readiness"
      ]
    }
  },
  "V6-67-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-68": {
    "question": {
      "en": [
        "failed",
        "rollout"
      ],
      "ko": [
        "롤아웃",
        "실패"
      ]
    },
    "answer": {
      "en": [
        "scheduling",
        "readiness",
        "liveness",
        "capacity",
        "rollback"
      ],
      "ko": [
        "스케줄링",
        "readiness",
        "liveness",
        "용량",
        "롤백"
      ]
    }
  },
  "V6-68-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-69": {
    "question": {
      "en": [
        "Kubeflow",
        "Kubernetes"
      ],
      "ko": [
        "Kubeflow",
        "Kubernetes"
      ]
    },
    "answer": {
      "en": [
        "pipelines",
        "training",
        "evaluation",
        "artifact",
        "versions"
      ],
      "ko": [
        "파이프라인",
        "학습",
        "평가",
        "아티팩트",
        "버전"
      ]
    }
  },
  "V6-69-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-70": {
    "question": {
      "en": [
        "retries",
        "caching",
        "promotion"
      ],
      "ko": [
        "재시도",
        "캐싱",
        "승격"
      ]
    },
    "answer": {
      "en": [
        "inputs",
        "artifacts",
        "cache",
        "Retries",
        "lineage"
      ],
      "ko": [
        "입력",
        "아티팩트",
        "캐시",
        "평가",
        "계보"
      ]
    }
  },
  "V6-70-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-71": {
    "question": {
      "en": [
        "YOLO",
        "detection",
        "segmentation"
      ],
      "ko": [
        "YOLO",
        "탐지",
        "분할"
      ]
    },
    "answer": {
      "en": [
        "boxes",
        "labels",
        "mask",
        "occlusion",
        "version"
      ],
      "ko": [
        "상자",
        "라벨",
        "마스크",
        "가림",
        "버전"
      ]
    }
  },
  "V6-71-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  },
  "V6-72": {
    "question": {
      "en": [
        "evaluate",
        "deploy",
        "vision"
      ],
      "ko": [
        "평가",
        "배포",
        "비전"
      ]
    },
    "answer": {
      "en": [
        "precision",
        "recall",
        "IoU",
        "inspection",
        "leakage"
      ],
      "ko": [
        "정밀도",
        "재현율",
        "IoU",
        "검사",
        "누출"
      ]
    }
  },
  "V6-72-f1": {
    "question": {
      "en": [],
      "ko": []
    },
    "answer": {
      "en": [],
      "ko": []
    }
  }
}};
export const sources = {...previous.sources,...{
  "kubeflow": {
    "title": "Kubeflow Pipelines overview",
    "url": "https://www.kubeflow.org/docs/components/pipelines/overview/"
  },
  "kubeflow-trainer": {
    "title": "Kubeflow Trainer overview",
    "url": "https://www.kubeflow.org/docs/components/trainer/overview/"
  },
  "k8s-service": {
    "title": "Kubernetes Service",
    "url": "https://kubernetes.io/docs/concepts/services-networking/service/"
  },
  "yolo-detect": {
    "title": "Ultralytics object detection",
    "url": "https://docs.ultralytics.com/tasks/detect/"
  },
  "yolo-segment": {
    "title": "Ultralytics instance segmentation",
    "url": "https://docs.ultralytics.com/tasks/segment/"
  },
  "yolo-metrics": {
    "title": "Ultralytics performance metrics",
    "url": "https://docs.ultralytics.com/guides/yolo-performance-metrics/"
  }
}};
export const cloud = [...previous.cloud,...[
  {
    "id": "V6-61",
    "en": "AI software stack 1",
    "ko": "AI 소프트웨어 스택 1"
  },
  {
    "id": "V6-62",
    "en": "AI software stack 2",
    "ko": "AI 소프트웨어 스택 2"
  },
  {
    "id": "V6-63",
    "en": "Agent architecture lab 1",
    "ko": "에이전트 설계 실습 1"
  },
  {
    "id": "V6-64",
    "en": "Agent architecture lab 2",
    "ko": "에이전트 설계 실습 2"
  },
  {
    "id": "V6-65",
    "en": "Machine learning 1",
    "ko": "ML 학습·검증 1"
  },
  {
    "id": "V6-66",
    "en": "Machine learning 2",
    "ko": "ML 학습·검증 2"
  },
  {
    "id": "V6-67",
    "en": "Kubernetes deployment 1",
    "ko": "Kubernetes 배포 1"
  },
  {
    "id": "V6-68",
    "en": "Kubernetes deployment 2",
    "ko": "Kubernetes 배포 2"
  },
  {
    "id": "V6-69",
    "en": "Kubeflow / MLOps 1",
    "ko": "Kubeflow·MLOps 1"
  },
  {
    "id": "V6-70",
    "en": "Kubeflow / MLOps 2",
    "ko": "Kubeflow·MLOps 2"
  },
  {
    "id": "V6-71",
    "en": "YOLO / Vision AI 1",
    "ko": "YOLO·비전 AI 1"
  },
  {
    "id": "V6-72",
    "en": "YOLO / Vision AI 2",
    "ko": "YOLO·비전 AI 2"
  }
]];
