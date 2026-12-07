// Original, source-linked teaching schematics. Edge types describe semantics, not chronology.
export const diagrams = [
  {
    "id": "V6-01",
    "titleEn": "How would you explain ELM technically, and why should a customer pay for it?",
    "titleKo": "ELM을 기술적으로 어떻게 설명하고, 고객은 무엇에 비용을 지불해야 하나요?",
    "nodes": [
      {
        "en": "Customer goal",
        "ko": "고객 목표",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "ELM capability",
        "ko": "ELM 기능",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Evidence",
        "ko": "근거",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Policy",
        "ko": "정책",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Business outcome",
        "ko": "사업 성과",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Connect enterprise product and production-AI experience; verify ELM internals and current contracts.",
        "ko": "기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다."
      }
    ],
    "refs": [
      "ben"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-02",
    "titleEn": "What would you inspect first before changing our AI platform?",
    "titleKo": "AI 플랫폼을 바꾸기 전에 무엇부터 확인하겠습니까?",
    "nodes": [
      {
        "en": "As-is system",
        "ko": "현재 시스템",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Contracts",
        "ko": "계약",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Owners",
        "ko": "담당자",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Risks",
        "ko": "위험",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Priorities",
        "ko": "우선순위",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Connect enterprise product and production-AI experience; verify ELM internals and current contracts.",
        "ko": "기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다."
      }
    ],
    "refs": [
      "ben"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-04",
    "titleEn": "How would you benchmark ELM against an external model?",
    "titleKo": "ELM과 외부 모델을 어떻게 비교하겠습니까?",
    "nodes": [
      {
        "en": "Shared evaluation",
        "ko": "동일 평가",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Baseline",
        "ko": "기준선",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Candidate",
        "ko": "후보",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Cost & latency",
        "ko": "비용·지연",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Decision",
        "ko": "결정",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Connect enterprise product and production-AI experience; verify ELM internals and current contracts.",
        "ko": "기업용 제품·운영 AI 경험을 연결합니다. ELM 내부 구조·모델 크기·현재 API는 확인 대상입니다."
      }
    ],
    "refs": [
      "ben",
      "eval"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-11",
    "nodes": [
      {
        "id": "n0",
        "en": "Tokens + position",
        "ko": "토큰·위치 정보",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Q / K / V projections",
        "ko": "Q·K·V 투영",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Masked attention",
        "ko": "마스크 어텐션",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Residual + norm",
        "ko": "잔차·정규화",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Feed-forward block",
        "ko": "피드포워드 블록",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Residual + norm",
        "ko": "잔차·정규화",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Vocabulary logits",
        "ko": "어휘 로짓",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Next-token sampling",
        "ko": "다음 토큰 샘플링",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "KV cache",
        "ko": "KV 캐시",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Causal position mask",
        "ko": "인과 위치 마스크",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Model-specific block × L",
        "ko": "모델별 블록 L회",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Application ACL",
        "ko": "애플리케이션 권한",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "embeddings",
        "ko": "임베딩"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "Q K V",
        "ko": "Q K V"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "attention output",
        "ko": "어텐션 출력"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "block state",
        "ko": "블록 상태"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "FFN output",
        "ko": "FFN 출력"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "after L blocks",
        "ko": "L개 블록 이후"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "distribution",
        "ko": "분포"
      },
      {
        "from": "n1",
        "to": "n8",
        "type": "artifact",
        "en": "append K V",
        "ko": "K·V 추가"
      },
      {
        "from": "n8",
        "to": "n2",
        "type": "data",
        "en": "cached K V",
        "ko": "기존 K·V"
      },
      {
        "from": "n9",
        "to": "n2",
        "type": "control",
        "en": "future positions blocked",
        "ko": "미래 위치 차단"
      },
      {
        "from": "n10",
        "to": "n3",
        "type": "control",
        "en": "variant / repeat",
        "ko": "변형·반복"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "authorize context first",
        "ko": "문맥 권한 선검증"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "data",
        "en": "residual path",
        "ko": "잔차 경로"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "data",
        "en": "residual path",
        "ko": "잔차 경로"
      }
    ],
    "notes": [
      {
        "en": "Canonical teaching view; modern decoder variants differ in norm and position encoding.",
        "ko": "학습용 대표 구조이며 현대 디코더의 정규화·위치 인코딩은 모델마다 다릅니다."
      },
      {
        "en": "Attention = softmax((QKᵀ / √dₖ) + mask)V; a token mask is not tenant authorization.",
        "ko": "어텐션 식의 토큰 마스크는 테넌트 권한 검증이 아닙니다."
      },
      {
        "en": "Expand first: one block, then cache reuse, then the application trust boundary.",
        "ko": "먼저 블록 하나를 그리고 캐시 재사용·애플리케이션 신뢰 경계로 확장하세요."
      }
    ],
    "refs": [
      "attention",
      "transformer"
    ],
    "kind": "schematic",
    "titleEn": "Explain a transformer and autoregressive generation.",
    "titleKo": "트랜스포머와 자기회귀 생성을 설명해 주세요."
  },
  {
    "id": "V6-14",
    "titleEn": "What does the training loss tell you, and what does it miss?",
    "titleKo": "학습 loss로 무엇을 알 수 있고 무엇은 알 수 없습니까?",
    "nodes": [
      {
        "en": "Training loss",
        "ko": "학습 손실",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Held-out loss",
        "ko": "검증 손실",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Task evaluation",
        "ko": "과제 평가",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Leakage check",
        "ko": "누출 점검",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Business metric",
        "ko": "사업 지표",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Theory and design discussion, not a claim of personally training a foundation model.",
        "ko": "모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다."
      }
    ],
    "refs": [
      "hf"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-15",
    "titleEn": "Is a larger context window a replacement for retrieval?",
    "titleKo": "큰 context window가 검색을 대체합니까?",
    "nodes": [
      {
        "en": "User query",
        "ko": "사용자 질의",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Long context",
        "ko": "긴 문맥",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Retrieval",
        "ko": "검색",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Hybrid context",
        "ko": "혼합 문맥",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Cost & relevance",
        "ko": "비용·관련성",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Theory and design discussion, not a claim of personally training a foundation model.",
        "ko": "모델 이론을 설명하는 학습·설계 답변입니다. 직접 기반 모델 학습을 수행했다는 뜻이 아닙니다."
      }
    ],
    "refs": [
      "rag"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-16",
    "nodes": [
      {
        "id": "n0",
        "en": "Observed failure",
        "ko": "관측한 실패",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Missing current facts",
        "ko": "최신 사실 누락",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Wrong format / behavior",
        "ko": "형식·행동 오류",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "External action needed",
        "ko": "외부 실행 필요",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Improve data / RAG",
        "ko": "데이터·RAG 개선",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "SFT / adapter experiment",
        "ko": "SFT·어댑터 실험",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Typed tool API",
        "ko": "타입 도구 API",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Deterministic baseline",
        "ko": "결정적 기준선",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Held-out comparison",
        "ko": "미사용 비교 평가",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Permission + risk gate",
        "ko": "권한·위험 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Cost / latency budget",
        "ko": "비용·지연 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Promote or defer",
        "ko": "승격·보류",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "diagnose",
        "ko": "진단"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "diagnose",
        "ko": "진단"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "diagnose",
        "ko": "진단"
      },
      {
        "from": "n1",
        "to": "n4",
        "type": "decision",
        "en": "data path",
        "ko": "데이터 경로"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "decision",
        "en": "behavior path",
        "ko": "행동 경로"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "decision",
        "en": "action path",
        "ko": "실행 경로"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "baseline",
        "ko": "기준선"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n8",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n6",
        "to": "n9",
        "type": "control",
        "en": "never self-authorize",
        "ko": "스스로 권한 부여 금지"
      },
      {
        "from": "n8",
        "to": "n11",
        "type": "decision",
        "en": "measured improvement",
        "ko": "측정한 개선"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "control",
        "en": "budget",
        "ko": "예산"
      }
    ],
    "notes": [
      {
        "en": "These are alternatives chosen by failure mechanism, not mandatory stages in a pipeline.",
        "ko": "실패 원인별 대안이며 모두 거쳐야 하는 처리 단계가 아닙니다."
      },
      {
        "en": "Use an agent only when variable planning earns its extra risk and operating cost.",
        "ko": "가변 계획이 추가 위험·운영 비용을 정당화할 때 에이전트를 사용합니다."
      }
    ],
    "refs": [
      "sft",
      "ragpaper62",
      "owasp",
      "rag"
    ],
    "kind": "schematic",
    "titleEn": "When would you use RAG, fine-tuning, and live tools in ELM?",
    "titleKo": "ELM에서 RAG, 미세조정과 실시간 도구를 언제 사용하겠습니까?"
  },
  {
    "id": "V6-17",
    "nodes": [
      {
        "id": "n0",
        "en": "Document versions",
        "ko": "문서 버전",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Parse / chunk",
        "ko": "파싱·청킹",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Embedding + index",
        "ko": "임베딩·인덱스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Index / ACL metadata",
        "ko": "인덱스·권한 메타데이터",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "User + tenant identity",
        "ko": "사용자·테넌트 신원",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Authorize query",
        "ko": "질의 권한 검증",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Hybrid retrieval",
        "ko": "혼합 검색",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Rerank + context",
        "ko": "재정렬·문맥",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Model API / server",
        "ko": "모델 API·서버",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Cited response",
        "ko": "근거 인용 응답",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Evidence evaluation",
        "ko": "근거 평가",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Deletion / freshness feed",
        "ko": "삭제·신선도 변경",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "versioned input",
        "ko": "버전 입력"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "chunks",
        "ko": "청크"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "derived index",
        "ko": "파생 인덱스"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "identity + query",
        "ko": "신원·질의"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "tenant filter",
        "ko": "테넌트 필터"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "data",
        "en": "allowed candidates",
        "ko": "허용 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "retrieved evidence",
        "ko": "검색 근거"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "data",
        "en": "bounded context",
        "ko": "제한된 문맥"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "answer + citations",
        "ko": "답변·출처"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "control",
        "en": "sampled evaluation",
        "ko": "표본 평가"
      },
      {
        "from": "n11",
        "to": "n3",
        "type": "control",
        "en": "revoke / update",
        "ko": "회수·갱신"
      }
    ],
    "notes": [
      {
        "en": "Ingestion is asynchronous; a query does not parse every source document again.",
        "ko": "수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다."
      },
      {
        "en": "Filter before exposing context; use current authority for sensitive decisions.",
        "ko": "문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다."
      },
      {
        "en": "For ontology questions, add entity relationships alongside lexical and vector indexes.",
        "ko": "온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요."
      }
    ],
    "refs": [
      "ragpaper62",
      "bedrock",
      "rag"
    ],
    "kind": "schematic",
    "titleEn": "How does ontology-backed retrieval improve on a vector database alone?",
    "titleKo": "온톨로지 결합 검색은 벡터 DB만 사용하는 것과 어떻게 다릅니까?"
  },
  {
    "id": "V6-18",
    "nodes": [
      {
        "id": "n0",
        "en": "Document versions",
        "ko": "문서 버전",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Parse / chunk",
        "ko": "파싱·청킹",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Embedding + index",
        "ko": "임베딩·인덱스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Index / ACL metadata",
        "ko": "인덱스·권한 메타데이터",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "User + tenant identity",
        "ko": "사용자·테넌트 신원",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Authorize query",
        "ko": "질의 권한 검증",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Hybrid retrieval",
        "ko": "혼합 검색",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Rerank + context",
        "ko": "재정렬·문맥",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Model API / server",
        "ko": "모델 API·서버",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Cited response",
        "ko": "근거 인용 응답",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Evidence evaluation",
        "ko": "근거 평가",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Deletion / freshness feed",
        "ko": "삭제·신선도 변경",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "versioned input",
        "ko": "버전 입력"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "chunks",
        "ko": "청크"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "derived index",
        "ko": "파생 인덱스"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "identity + query",
        "ko": "신원·질의"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "tenant filter",
        "ko": "테넌트 필터"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "data",
        "en": "allowed candidates",
        "ko": "허용 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "retrieved evidence",
        "ko": "검색 근거"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "data",
        "en": "bounded context",
        "ko": "제한된 문맥"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "answer + citations",
        "ko": "답변·출처"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "control",
        "en": "sampled evaluation",
        "ko": "표본 평가"
      },
      {
        "from": "n11",
        "to": "n3",
        "type": "control",
        "en": "revoke / update",
        "ko": "회수·갱신"
      }
    ],
    "notes": [
      {
        "en": "Ingestion is asynchronous; a query does not parse every source document again.",
        "ko": "수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다."
      },
      {
        "en": "Filter before exposing context; use current authority for sensitive decisions.",
        "ko": "문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다."
      },
      {
        "en": "For ontology questions, add entity relationships alongside lexical and vector indexes.",
        "ko": "온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요."
      }
    ],
    "refs": [
      "ragpaper62",
      "bedrock",
      "rag",
      "eval"
    ],
    "kind": "schematic",
    "titleEn": "How would you design chunking and hybrid retrieval?",
    "titleKo": "청킹과 하이브리드 검색을 어떻게 설계합니까?"
  },
  {
    "id": "V6-19",
    "nodes": [
      {
        "id": "n0",
        "en": "Document versions",
        "ko": "문서 버전",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Parse / chunk",
        "ko": "파싱·청킹",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Embedding + index",
        "ko": "임베딩·인덱스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Index / ACL metadata",
        "ko": "인덱스·권한 메타데이터",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "User + tenant identity",
        "ko": "사용자·테넌트 신원",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Authorize query",
        "ko": "질의 권한 검증",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Hybrid retrieval",
        "ko": "혼합 검색",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Rerank + context",
        "ko": "재정렬·문맥",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Model API / server",
        "ko": "모델 API·서버",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Cited response",
        "ko": "근거 인용 응답",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Evidence evaluation",
        "ko": "근거 평가",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Deletion / freshness feed",
        "ko": "삭제·신선도 변경",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "versioned input",
        "ko": "버전 입력"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "chunks",
        "ko": "청크"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "derived index",
        "ko": "파생 인덱스"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "identity + query",
        "ko": "신원·질의"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "tenant filter",
        "ko": "테넌트 필터"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "data",
        "en": "allowed candidates",
        "ko": "허용 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "retrieved evidence",
        "ko": "검색 근거"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "data",
        "en": "bounded context",
        "ko": "제한된 문맥"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "answer + citations",
        "ko": "답변·출처"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "control",
        "en": "sampled evaluation",
        "ko": "표본 평가"
      },
      {
        "from": "n11",
        "to": "n3",
        "type": "control",
        "en": "revoke / update",
        "ko": "회수·갱신"
      }
    ],
    "notes": [
      {
        "en": "Ingestion is asynchronous; a query does not parse every source document again.",
        "ko": "수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다."
      },
      {
        "en": "Filter before exposing context; use current authority for sensitive decisions.",
        "ko": "문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다."
      },
      {
        "en": "For ontology questions, add entity relationships alongside lexical and vector indexes.",
        "ko": "온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요."
      }
    ],
    "refs": [
      "ragpaper62",
      "bedrock",
      "owasp"
    ],
    "kind": "schematic",
    "titleEn": "How would you stop RAG from leaking tenant data?",
    "titleKo": "RAG의 고객 간 데이터 누출을 어떻게 막습니까?"
  },
  {
    "id": "V6-20",
    "nodes": [
      {
        "id": "n0",
        "en": "Document versions",
        "ko": "문서 버전",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Parse / chunk",
        "ko": "파싱·청킹",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Embedding + index",
        "ko": "임베딩·인덱스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Index / ACL metadata",
        "ko": "인덱스·권한 메타데이터",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "User + tenant identity",
        "ko": "사용자·테넌트 신원",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Authorize query",
        "ko": "질의 권한 검증",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Hybrid retrieval",
        "ko": "혼합 검색",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Rerank + context",
        "ko": "재정렬·문맥",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Model API / server",
        "ko": "모델 API·서버",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Cited response",
        "ko": "근거 인용 응답",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Evidence evaluation",
        "ko": "근거 평가",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Deletion / freshness feed",
        "ko": "삭제·신선도 변경",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "versioned input",
        "ko": "버전 입력"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "chunks",
        "ko": "청크"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "derived index",
        "ko": "파생 인덱스"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "identity + query",
        "ko": "신원·질의"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "tenant filter",
        "ko": "테넌트 필터"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "data",
        "en": "allowed candidates",
        "ko": "허용 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "retrieved evidence",
        "ko": "검색 근거"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "data",
        "en": "bounded context",
        "ko": "제한된 문맥"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "answer + citations",
        "ko": "답변·출처"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "control",
        "en": "sampled evaluation",
        "ko": "표본 평가"
      },
      {
        "from": "n11",
        "to": "n3",
        "type": "control",
        "en": "revoke / update",
        "ko": "회수·갱신"
      }
    ],
    "notes": [
      {
        "en": "Ingestion is asynchronous; a query does not parse every source document again.",
        "ko": "수집은 비동기이며 질의마다 모든 원본을 다시 파싱하지 않습니다."
      },
      {
        "en": "Filter before exposing context; use current authority for sensitive decisions.",
        "ko": "문맥 노출 전에 필터링하고 민감 판단은 현재 원장에 확인합니다."
      },
      {
        "en": "For ontology questions, add entity relationships alongside lexical and vector indexes.",
        "ko": "온톨로지는 키워드·벡터 인덱스 옆에 개체 관계로 추가해 설명하세요."
      }
    ],
    "refs": [
      "ragpaper62",
      "bedrock",
      "eval",
      "rag"
    ],
    "kind": "schematic",
    "titleEn": "How do you evaluate and refresh a RAG system?",
    "titleKo": "RAG를 어떻게 평가하고 최신화합니까?"
  },
  {
    "id": "V6-26",
    "titleEn": "How would you reduce inference cost without hurting product quality?",
    "titleKo": "제품 품질을 해치지 않고 추론 비용을 어떻게 낮춥니까?",
    "nodes": [
      {
        "en": "Trace & profile",
        "ko": "추적·프로파일",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Smaller model",
        "ko": "소형 모델",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Cache & batch",
        "ko": "캐시·배칭",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Quality evaluation",
        "ko": "품질 평가",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Cost per outcome",
        "ko": "성과당 비용",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.",
        "ko": "Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다."
      }
    ],
    "refs": [
      "serving"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-27",
    "nodes": [
      {
        "id": "n0",
        "en": "Versioned documents",
        "ko": "버전 문서",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Durable job queue",
        "ko": "영속 작업 큐",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Classify / parse",
        "ko": "분류·파싱",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Extract / model step",
        "ko": "추출·모델 단계",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Source evidence links",
        "ko": "원본 근거 연결",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Schema / rule validation",
        "ko": "스키마·규칙 검증",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Human exception review",
        "ko": "사람 예외 검토",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Business result store",
        "ko": "업무 결과 저장",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Job ID / state machine",
        "ko": "작업 ID·상태 머신",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Bounded retries / DLQ",
        "ko": "제한 재시도·DLQ",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Artifact versions",
        "ko": "아티팩트 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Latency / success traces",
        "ko": "지연·성공 추적",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "object reference",
        "ko": "객체 참조"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "claim job",
        "ko": "작업 수신"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "parsed content",
        "ko": "파싱 내용"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "claims + spans",
        "ko": "주장·원문 위치"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "proof linked",
        "ko": "근거 연결"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "uncertain / invalid",
        "ko": "불확실·오류"
      },
      {
        "from": "n5",
        "to": "n7",
        "type": "data",
        "en": "validated result",
        "ko": "검증 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "approved correction",
        "ko": "승인 수정"
      },
      {
        "from": "n8",
        "to": "n7",
        "type": "control",
        "en": "idempotent commit",
        "ko": "멱등 커밋"
      },
      {
        "from": "n9",
        "to": "n1",
        "type": "failure",
        "en": "retry policy",
        "ko": "재시도 정책"
      },
      {
        "from": "n10",
        "to": "n3",
        "type": "artifact",
        "en": "model / prompt",
        "ko": "모델·프롬프트"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "outcome",
        "ko": "결과"
      }
    ],
    "notes": [
      {
        "en": "CPU parsing, GPU inference and human review are separate capacity stages.",
        "ko": "CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다."
      },
      {
        "en": "An H100 is an optional proposed inference target, not a confirmed deployment count.",
        "ko": "H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다."
      },
      {
        "en": "Processing success is not field accuracy; acknowledge only after durable completion.",
        "ko": "처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다."
      }
    ],
    "refs": [
      "sqs",
      "mlops",
      "serving"
    ],
    "kind": "schematic",
    "titleEn": "How would you run DocuOps on H100 infrastructure?",
    "titleKo": "H100 기반에서 DocuOps를 어떻게 운영하겠습니까?"
  },
  {
    "id": "V6-28",
    "nodes": [
      {
        "id": "n0",
        "en": "Prompt tokens",
        "ko": "프롬프트 토큰",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Prefill batch",
        "ko": "프리필 배치",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "K V cache per layer",
        "ko": "계층별 KV 캐시",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Decode scheduler",
        "ko": "디코드 스케줄러",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "New query token",
        "ko": "새 쿼리 토큰",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Attention + logits",
        "ko": "어텐션·로짓",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Sample next token",
        "ko": "다음 토큰 샘플링",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Append K V / repeat",
        "ko": "KV 추가·반복",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Admission + memory limit",
        "ko": "입장·메모리 제한",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "KV-head architecture",
        "ko": "KV 헤드 구조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Draft model optional",
        "ko": "초안 모델 선택",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Target verification",
        "ko": "목표 모델 검증",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "initial context",
        "ko": "초기 문맥"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "cache K V",
        "ko": "KV 저장"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "data",
        "en": "reuse past K V",
        "ko": "기존 KV 재사용"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "select active sequence",
        "ko": "시퀀스 선택"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "one new token",
        "ko": "새 토큰 하나"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "logits",
        "ko": "로짓"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "accepted token",
        "ko": "수락 토큰"
      },
      {
        "from": "n7",
        "to": "n2",
        "type": "artifact",
        "en": "append state",
        "ko": "상태 추가"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "control",
        "en": "until stop",
        "ko": "중단까지 반복"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "capacity guard",
        "ko": "용량 보호"
      },
      {
        "from": "n9",
        "to": "n2",
        "type": "control",
        "en": "MHA MQA GQA",
        "ko": "헤드 구조"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "data",
        "en": "draft tokens",
        "ko": "초안 토큰"
      },
      {
        "from": "n11",
        "to": "n6",
        "type": "control",
        "en": "exact accept / correct",
        "ko": "수락·교정"
      }
    ],
    "notes": [
      {
        "en": "KV bytes ≈ 2 × layers × tokens × KV heads × head dimension × bytes, summed over sequences.",
        "ko": "KV 바이트는 계층·토큰·KV 헤드·헤드 차원·자료형 바이트에 비례하며 시퀀스별 합산합니다."
      },
      {
        "en": "Weights, activations and allocator overhead are additional; throughput and latency are different objectives.",
        "ko": "가중치·활성값·할당 부하는 추가이며 처리량·지연은 다른 목표입니다."
      },
      {
        "en": "Speculative sampling needs its acceptance correction; the optional branch is not ordinary decoding.",
        "ko": "추측 샘플링에는 수락 교정이 필요하며 선택 분기는 일반 디코딩과 다릅니다."
      }
    ],
    "refs": [
      "gqa",
      "speculative",
      "serving"
    ],
    "kind": "schematic",
    "titleEn": "Explain KV cache and batching in an LLM server.",
    "titleKo": "LLM 서빙의 KV 캐시와 배칭을 설명해 주세요."
  },
  {
    "id": "V6-29",
    "titleEn": "How would you choose precision and quantization?",
    "titleKo": "정밀도와 양자화를 어떻게 선택합니까?",
    "nodes": [
      {
        "en": "BF16 baseline",
        "ko": "BF16 기준선",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Quantized weights",
        "ko": "양자화 가중치",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Supported kernel",
        "ko": "지원 커널",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Task regression",
        "ko": "과제 회귀 평가",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Benchmark",
        "ko": "벤치마크",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Connect Vivity deployment and EdenTnS operation; monthly document volume is not an H100 benchmark.",
        "ko": "Vivity의 배포 경험과 EdenTnS 운영을 연결합니다. 월 문서량은 H100 성능 측정치가 아닙니다."
      }
    ],
    "refs": [
      "qlora",
      "serving"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-30",
    "nodes": [
      {
        "id": "n0",
        "en": "Client / load balancer",
        "ko": "클라이언트·LB",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Ingress / Gateway controller",
        "ko": "인입·Gateway 컨트롤러",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Service endpoint routing",
        "ko": "Service 엔드포인트 전달",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Ready inference Pods",
        "ko": "준비된 추론 Pod",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "API server",
        "ko": "API 서버",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "etcd cluster state",
        "ko": "etcd 클러스터 상태",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Controllers / Deployment",
        "ko": "컨트롤러·Deployment",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Scheduler",
        "ko": "스케줄러",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Node kubelet / runtime",
        "ko": "노드 kubelet·런타임",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "GPU device plugin",
        "ko": "GPU 디바이스 플러그인",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "HPA / node autoscaler",
        "ko": "HPA·노드 오토스케일러",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Queue / readiness metrics",
        "ko": "큐·준비 상태 지표",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "TLS request",
        "ko": "TLS 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "routing",
        "ko": "라우팅"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "ready endpoint",
        "ko": "준비된 엔드포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "cluster state",
        "ko": "클러스터 상태"
      },
      {
        "from": "n6",
        "to": "n4",
        "type": "control",
        "en": "reconcile objects",
        "ko": "객체 조정"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "bind Pod to node",
        "ko": "Pod 노드 할당"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "control",
        "en": "assigned Pod spec",
        "ko": "할당된 Pod 명세"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "start / observe",
        "ko": "시작·관측"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "device resources",
        "ko": "디바이스 자원"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "replicas / capacity",
        "ko": "복제본·용량"
      },
      {
        "from": "n11",
        "to": "n10",
        "type": "control",
        "en": "configured metrics",
        "ko": "설정된 지표"
      },
      {
        "from": "n3",
        "to": "n11",
        "type": "data",
        "en": "health / load",
        "ko": "상태·부하"
      }
    ],
    "notes": [
      {
        "en": "Solid arrows are an illustrative request path; dashed arrows are control operations.",
        "ko": "실선은 예시 요청 경로이고 점선은 제어 동작입니다."
      },
      {
        "en": "Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.",
        "ko": "Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다."
      },
      {
        "en": "Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.",
        "ko": "Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다."
      },
      {
        "en": "PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.",
        "ko": "PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다."
      }
    ],
    "refs": [
      "k8sarch",
      "k8sservice",
      "hpa",
      "k8sdisrupt",
      "serving"
    ],
    "original": {
      "title": "Kubernetes · official cluster diagram",
      "page": "https://kubernetes.io/docs/concepts/architecture/",
      "image": "https://kubernetes.io/images/docs/kubernetes-cluster-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you design capacity and admission control?",
    "titleKo": "용량과 유입 제어를 어떻게 설계합니까?"
  },
  {
    "id": "V6-46",
    "titleEn": "Would you start with microservices or a modular monolith?",
    "titleKo": "마이크로서비스와 모듈러 모놀리스 중 무엇으로 시작합니까?",
    "nodes": [
      {
        "en": "Domain boundaries",
        "ko": "도메인 경계",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Modular monolith",
        "ko": "모듈형 모놀리스",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Service option",
        "ko": "서비스 후보",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Team capacity",
        "ko": "팀 역량",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Measured choice",
        "ko": "측정 후 선택",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.",
        "ko": "CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다."
      }
    ],
    "refs": [
      "otel",
      "postgres"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-47",
    "nodes": [
      {
        "id": "n0",
        "en": "Legacy system of record",
        "ko": "레거시 원장",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Business transaction",
        "ko": "업무 트랜잭션",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Outbox in same database",
        "ko": "동일 DB 아웃박스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "CDC / relay",
        "ko": "CDC·릴레이",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned event log",
        "ko": "버전 이벤트 로그",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Idempotent consumer",
        "ko": "멱등 소비자",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Derived index / cache",
        "ko": "파생 인덱스·캐시",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "AI read API",
        "ko": "AI 조회 API",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authorized write service",
        "ko": "권한 검증 쓰기 서비스",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Action ID / reconcile",
        "ko": "실행 ID·대조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delete / ACL changes",
        "ko": "삭제·권한 변경",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Lag + rebuild monitoring",
        "ko": "지연·재구축 관측",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "business update",
        "ko": "업무 갱신"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "atomic transaction",
        "ko": "원자 트랜잭션"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "committed outbox",
        "ko": "커밋된 아웃박스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "at-least-once relay",
        "ko": "재전달 가능 릴레이"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "entity + version",
        "ko": "개체·버전"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "artifact",
        "en": "projection update",
        "ko": "파생 뷰 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "possibly stale read",
        "ko": "지연 가능한 조회"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "action request only",
        "ko": "실행 요청만"
      },
      {
        "from": "n8",
        "to": "n0",
        "type": "control",
        "en": "recheck current authority",
        "ko": "현재 원장 재확인"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "idempotency / recovery",
        "ko": "멱등·복구"
      },
      {
        "from": "n10",
        "to": "n5",
        "type": "control",
        "en": "revoke / tombstone",
        "ko": "회수·삭제 표식"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "data",
        "en": "lag / reconciliation",
        "ko": "지연·대조"
      }
    ],
    "notes": [
      {
        "en": "The outbox is committed with the business change; the relay is not a distributed atomic transaction.",
        "ko": "아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다."
      },
      {
        "en": "Indexes and caches are derived, not the authority for bookings or permissions.",
        "ko": "인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다."
      },
      {
        "en": "Samyang store separation is a design explanation; this is not its verified runtime topology.",
        "ko": "삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다."
      }
    ],
    "refs": [
      "debezium",
      "kafka62",
      "kafka",
      "postgres"
    ],
    "kind": "schematic",
    "titleEn": "How do you protect a distributed workflow from partial failure?",
    "titleKo": "분산 업무의 부분 실패를 어떻게 다룹니까?"
  },
  {
    "id": "V6-48",
    "nodes": [
      {
        "id": "n0",
        "en": "Version manifest",
        "ko": "버전 명세",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Offline task evaluation",
        "ko": "오프라인 과제 평가",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Security / action tests",
        "ko": "보안·실행 시험",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Release decision",
        "ko": "출시 결정",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Read-only shadow",
        "ko": "읽기 전용 섀도",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Bounded canary",
        "ko": "제한된 카나리",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Production traffic",
        "ko": "운영 트래픽",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Outcome + slice metrics",
        "ko": "성과·구간 지표",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Trace + redacted logs",
        "ko": "추적·민감정보 제거 로그",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Previous compatible bundle",
        "ko": "이전 호환 묶음",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delayed verified labels",
        "ko": "지연 검증 라벨",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Restore / rollback exercise",
        "ko": "복원·롤백 훈련",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible bundle",
        "ko": "재현 묶음"
      },
      {
        "from": "n1",
        "to": "n3",
        "type": "decision",
        "en": "quality gate",
        "ko": "품질 관문"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "decision",
        "en": "safety gate",
        "ko": "안전 관문"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "approved experiment",
        "ko": "승인 실험"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "no shadow writes",
        "ko": "섀도 쓰기 금지"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "measured promotion",
        "ko": "측정 후 승격"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "business outcome",
        "ko": "업무 결과"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "data",
        "en": "request trace",
        "ko": "요청 추적"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "failure",
        "en": "pause / rollback",
        "ko": "일시 정지·롤백"
      },
      {
        "from": "n9",
        "to": "n6",
        "type": "failure",
        "en": "compatible fallback",
        "ko": "호환 대안"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "data",
        "en": "eventual truth",
        "ko": "나중에 확인된 정답"
      },
      {
        "from": "n11",
        "to": "n9",
        "type": "control",
        "en": "prove recovery",
        "ko": "복구 검증"
      }
    ],
    "notes": [
      {
        "en": "Canary safety and a statistically valid A/B experiment answer different questions.",
        "ko": "카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다."
      },
      {
        "en": "Distribution drift is an investigation signal; it does not by itself prove quality loss.",
        "ko": "분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다."
      },
      {
        "en": "Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.",
        "ko": "멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다."
      }
    ],
    "refs": [
      "mlops",
      "skmetrics",
      "awsdr",
      "eval",
      "k8s"
    ],
    "kind": "schematic",
    "titleEn": "What testing strategy would you use for an AI-enabled platform?",
    "titleKo": "AI 플랫폼에 어떤 테스트 전략을 쓰겠습니까?"
  },
  {
    "id": "V6-49",
    "nodes": [
      {
        "id": "n0",
        "en": "Authenticated goal",
        "ko": "인증된 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Scoped conversation state",
        "ko": "범위 제한 대화 상태",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model proposal",
        "ko": "모델 제안",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Typed request validation",
        "ko": "타입 요청 검증",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Policy + live invariants",
        "ko": "정책·현재 불변 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business tool service",
        "ko": "업무 도구 서비스",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Idempotent result commit",
        "ko": "멱등 결과 커밋",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Observation / response",
        "ko": "관측·응답",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Durable action identity",
        "ko": "영속 실행 ID",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Human approval gate",
        "ko": "사람 승인 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Token / step / time budget",
        "ko": "토큰·단계·시간 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Timeout reconciliation",
        "ko": "시간 초과 대조",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "tenant + session",
        "ko": "테넌트·세션"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "allowed context",
        "ko": "허용 문맥"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "proposed arguments",
        "ko": "제안 인자"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "schema valid only",
        "ko": "스키마만 유효"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "authorize execution",
        "ko": "실행 권한 검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "transaction result",
        "ko": "트랜잭션 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "durable outcome",
        "ko": "영속 결과"
      },
      {
        "from": "n7",
        "to": "n1",
        "type": "data",
        "en": "bounded next turn",
        "ko": "제한된 다음 턴"
      },
      {
        "from": "n8",
        "to": "n6",
        "type": "control",
        "en": "deduplicate",
        "ko": "중복 방지"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "high-risk approval",
        "ko": "고위험 승인"
      },
      {
        "from": "n10",
        "to": "n2",
        "type": "control",
        "en": "stop / deny",
        "ko": "중단·거부"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "failure",
        "en": "query before retry",
        "ko": "재시도 전 조회"
      }
    ],
    "notes": [
      {
        "en": "The model proposes; application and business services authorize and commit.",
        "ko": "모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다."
      },
      {
        "en": "JSON validity and prompt instructions do not grant permissions.",
        "ko": "JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다."
      },
      {
        "en": "Persist action state across crashes and reconcile uncertain commits before repeating writes.",
        "ko": "장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다."
      }
    ],
    "refs": [
      "owasp",
      "sqs"
    ],
    "kind": "schematic",
    "titleEn": "How would you design an API that an LLM can call safely?",
    "titleKo": "LLM이 안전하게 호출할 API를 어떻게 설계합니까?"
  },
  {
    "id": "V6-50",
    "titleEn": "How would you use SLOs and technical debt to make investment decisions?",
    "titleKo": "SLO와 기술 부채로 투자를 어떻게 결정합니까?",
    "nodes": [
      {
        "en": "User SLO",
        "ko": "사용자 SLO",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Constraint",
        "ko": "병목",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Debt options",
        "ko": "부채 개선 후보",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Investment",
        "ko": "투자",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Measure impact",
        "ko": "영향 측정",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "CDNetworks P3 was a container CI/CD PoC; proposed design techniques are not all past production claims.",
        "ko": "CDNetworks P3는 컨테이너 CI/CD PoC입니다. 모든 설계 기법을 과거 운영 적용으로 주장하지 않습니다."
      }
    ],
    "refs": [
      "otel"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-61",
    "nodes": [
      {
        "id": "n0",
        "en": "User / tenant identity",
        "ko": "사용자·테넌트 신원",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Application API",
        "ko": "애플리케이션 API",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Policy / orchestration",
        "ko": "정책·오케스트레이션",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Model API / self-hosting",
        "ko": "모델 API·자체 서빙",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Retrieval + ACL",
        "ko": "검색·권한",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business tool adapter",
        "ko": "업무 도구 어댑터",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Authoritative systems",
        "ko": "권위 있는 원장",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Evidence / result",
        "ko": "근거·결과",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Config + model registry",
        "ko": "설정·모델 레지스트리",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Workload IAM identity",
        "ko": "워크로드 IAM 신원",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Telemetry + eval gates",
        "ko": "관측·평가 관문",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Object / artifact store",
        "ko": "객체·아티팩트 저장",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "authenticated request",
        "ko": "인증 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "bounded request",
        "ko": "제한된 요청"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "authorized context",
        "ko": "허용 문맥"
      },
      {
        "from": "n2",
        "to": "n4",
        "type": "data",
        "en": "scoped query",
        "ko": "범위 제한 질의"
      },
      {
        "from": "n4",
        "to": "n3",
        "type": "data",
        "en": "evidence",
        "ko": "근거"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "data",
        "en": "proposal only",
        "ko": "제안만"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "validate + commit",
        "ko": "검증·커밋"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "authoritative result",
        "ko": "원장 결과"
      },
      {
        "from": "n8",
        "to": "n2",
        "type": "control",
        "en": "promoted config",
        "ko": "승격 설정"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "least privilege",
        "ko": "최소 권한"
      },
      {
        "from": "n3",
        "to": "n10",
        "type": "data",
        "en": "latency / outcome",
        "ko": "지연·성과"
      },
      {
        "from": "n11",
        "to": "n3",
        "type": "artifact",
        "en": "versioned weights",
        "ko": "버전 가중치"
      }
    ],
    "notes": [
      {
        "en": "Data path, control configuration and artifact distribution are separate edge types.",
        "ko": "요청 데이터·제어 설정·아티팩트 배포를 서로 다른 선으로 표시했습니다."
      },
      {
        "en": "Cloud Run, GKE, EKS or managed endpoints are deployment options, not mandatory stages.",
        "ko": "Cloud Run·GKE·EKS·관리형 엔드포인트는 배포 대안이지 필수 처리 단계가 아닙니다."
      },
      {
        "en": "IAM and service perimeters complement, not replace, tenant and business checks.",
        "ko": "IAM·서비스 경계는 테넌트·업무 검증을 대체하지 않고 보완합니다."
      }
    ],
    "refs": [
      "bedrock",
      "cloudrun",
      "gkearch",
      "vpcsc",
      "wif",
      "owasp",
      "otel"
    ],
    "original": {
      "title": "Google Cloud · official GKE diagram",
      "page": "https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture",
      "image": "https://docs.cloud.google.com/static/kubernetes-engine/images/gke-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you draw a production AI software stack?",
    "titleKo": "운영 AI 소프트웨어 스택을 어떻게 그리겠습니까?"
  },
  {
    "id": "V6-62",
    "nodes": [
      {
        "id": "n0",
        "en": "User / tenant identity",
        "ko": "사용자·테넌트 신원",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Application API",
        "ko": "애플리케이션 API",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Policy / orchestration",
        "ko": "정책·오케스트레이션",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Model API / self-hosting",
        "ko": "모델 API·자체 서빙",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Retrieval + ACL",
        "ko": "검색·권한",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business tool adapter",
        "ko": "업무 도구 어댑터",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Authoritative systems",
        "ko": "권위 있는 원장",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Evidence / result",
        "ko": "근거·결과",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Config + model registry",
        "ko": "설정·모델 레지스트리",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Workload IAM identity",
        "ko": "워크로드 IAM 신원",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Telemetry + eval gates",
        "ko": "관측·평가 관문",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Object / artifact store",
        "ko": "객체·아티팩트 저장",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "authenticated request",
        "ko": "인증 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "bounded request",
        "ko": "제한된 요청"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "authorized context",
        "ko": "허용 문맥"
      },
      {
        "from": "n2",
        "to": "n4",
        "type": "data",
        "en": "scoped query",
        "ko": "범위 제한 질의"
      },
      {
        "from": "n4",
        "to": "n3",
        "type": "data",
        "en": "evidence",
        "ko": "근거"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "data",
        "en": "proposal only",
        "ko": "제안만"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "validate + commit",
        "ko": "검증·커밋"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "authoritative result",
        "ko": "원장 결과"
      },
      {
        "from": "n8",
        "to": "n2",
        "type": "control",
        "en": "promoted config",
        "ko": "승격 설정"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "least privilege",
        "ko": "최소 권한"
      },
      {
        "from": "n3",
        "to": "n10",
        "type": "data",
        "en": "latency / outcome",
        "ko": "지연·성과"
      },
      {
        "from": "n11",
        "to": "n3",
        "type": "artifact",
        "en": "versioned weights",
        "ko": "버전 가중치"
      }
    ],
    "notes": [
      {
        "en": "Data path, control configuration and artifact distribution are separate edge types.",
        "ko": "요청 데이터·제어 설정·아티팩트 배포를 서로 다른 선으로 표시했습니다."
      },
      {
        "en": "Cloud Run, GKE, EKS or managed endpoints are deployment options, not mandatory stages.",
        "ko": "Cloud Run·GKE·EKS·관리형 엔드포인트는 배포 대안이지 필수 처리 단계가 아닙니다."
      },
      {
        "en": "IAM and service perimeters complement, not replace, tenant and business checks.",
        "ko": "IAM·서비스 경계는 테넌트·업무 검증을 대체하지 않고 보완합니다."
      }
    ],
    "refs": [
      "bedrock",
      "cloudrun",
      "gkearch",
      "vpcsc",
      "wif",
      "k8s",
      "otel"
    ],
    "original": {
      "title": "Google Cloud · official GKE diagram",
      "page": "https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture",
      "image": "https://docs.cloud.google.com/static/kubernetes-engine/images/gke-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you separate the AI control plane and request path?",
    "titleKo": "AI 제어 평면과 요청 처리 경로를 어떻게 구분합니까?"
  },
  {
    "id": "V6-73",
    "nodes": [
      {
        "id": "n0",
        "en": "Tokens + position",
        "ko": "토큰·위치 정보",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Q / K / V projections",
        "ko": "Q·K·V 투영",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Masked attention",
        "ko": "마스크 어텐션",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Residual + norm",
        "ko": "잔차·정규화",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Feed-forward block",
        "ko": "피드포워드 블록",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Residual + norm",
        "ko": "잔차·정규화",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Vocabulary logits",
        "ko": "어휘 로짓",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Next-token sampling",
        "ko": "다음 토큰 샘플링",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "KV cache",
        "ko": "KV 캐시",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Causal position mask",
        "ko": "인과 위치 마스크",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Model-specific block × L",
        "ko": "모델별 블록 L회",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Application ACL",
        "ko": "애플리케이션 권한",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "embeddings",
        "ko": "임베딩"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "Q K V",
        "ko": "Q K V"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "attention output",
        "ko": "어텐션 출력"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "block state",
        "ko": "블록 상태"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "FFN output",
        "ko": "FFN 출력"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "after L blocks",
        "ko": "L개 블록 이후"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "distribution",
        "ko": "분포"
      },
      {
        "from": "n1",
        "to": "n8",
        "type": "artifact",
        "en": "append K V",
        "ko": "K·V 추가"
      },
      {
        "from": "n8",
        "to": "n2",
        "type": "data",
        "en": "cached K V",
        "ko": "기존 K·V"
      },
      {
        "from": "n9",
        "to": "n2",
        "type": "control",
        "en": "future positions blocked",
        "ko": "미래 위치 차단"
      },
      {
        "from": "n10",
        "to": "n3",
        "type": "control",
        "en": "variant / repeat",
        "ko": "변형·반복"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "authorize context first",
        "ko": "문맥 권한 선검증"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "data",
        "en": "residual path",
        "ko": "잔차 경로"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "data",
        "en": "residual path",
        "ko": "잔차 경로"
      }
    ],
    "notes": [
      {
        "en": "Canonical teaching view; modern decoder variants differ in norm and position encoding.",
        "ko": "학습용 대표 구조이며 현대 디코더의 정규화·위치 인코딩은 모델마다 다릅니다."
      },
      {
        "en": "Attention = softmax((QKᵀ / √dₖ) + mask)V; a token mask is not tenant authorization.",
        "ko": "어텐션 식의 토큰 마스크는 테넌트 권한 검증이 아닙니다."
      },
      {
        "en": "Expand first: one block, then cache reuse, then the application trust boundary.",
        "ko": "먼저 블록 하나를 그리고 캐시 재사용·애플리케이션 신뢰 경계로 확장하세요."
      }
    ],
    "refs": [
      "attention"
    ],
    "kind": "schematic",
    "titleEn": "How would you whiteboard the decoder inside an LLM service?",
    "titleKo": "LLM 서비스 내부의 디코더를 어떻게 설명하겠습니까?"
  },
  {
    "id": "V6-74",
    "nodes": [
      {
        "id": "n0",
        "en": "Prompt tokens",
        "ko": "프롬프트 토큰",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Prefill batch",
        "ko": "프리필 배치",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "K V cache per layer",
        "ko": "계층별 KV 캐시",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Decode scheduler",
        "ko": "디코드 스케줄러",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "New query token",
        "ko": "새 쿼리 토큰",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Attention + logits",
        "ko": "어텐션·로짓",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Sample next token",
        "ko": "다음 토큰 샘플링",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Append K V / repeat",
        "ko": "KV 추가·반복",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Admission + memory limit",
        "ko": "입장·메모리 제한",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "KV-head architecture",
        "ko": "KV 헤드 구조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Draft model optional",
        "ko": "초안 모델 선택",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Target verification",
        "ko": "목표 모델 검증",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "initial context",
        "ko": "초기 문맥"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "cache K V",
        "ko": "KV 저장"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "data",
        "en": "reuse past K V",
        "ko": "기존 KV 재사용"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "select active sequence",
        "ko": "시퀀스 선택"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "one new token",
        "ko": "새 토큰 하나"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "logits",
        "ko": "로짓"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "accepted token",
        "ko": "수락 토큰"
      },
      {
        "from": "n7",
        "to": "n2",
        "type": "artifact",
        "en": "append state",
        "ko": "상태 추가"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "control",
        "en": "until stop",
        "ko": "중단까지 반복"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "capacity guard",
        "ko": "용량 보호"
      },
      {
        "from": "n9",
        "to": "n2",
        "type": "control",
        "en": "MHA MQA GQA",
        "ko": "헤드 구조"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "data",
        "en": "draft tokens",
        "ko": "초안 토큰"
      },
      {
        "from": "n11",
        "to": "n6",
        "type": "control",
        "en": "exact accept / correct",
        "ko": "수락·교정"
      }
    ],
    "notes": [
      {
        "en": "KV bytes ≈ 2 × layers × tokens × KV heads × head dimension × bytes, summed over sequences.",
        "ko": "KV 바이트는 계층·토큰·KV 헤드·헤드 차원·자료형 바이트에 비례하며 시퀀스별 합산합니다."
      },
      {
        "en": "Weights, activations and allocator overhead are additional; throughput and latency are different objectives.",
        "ko": "가중치·활성값·할당 부하는 추가이며 처리량·지연은 다른 목표입니다."
      },
      {
        "en": "Speculative sampling needs its acceptance correction; the optional branch is not ordinary decoding.",
        "ko": "추측 샘플링에는 수락 교정이 필요하며 선택 분기는 일반 디코딩과 다릅니다."
      }
    ],
    "refs": [
      "gqa",
      "speculative"
    ],
    "kind": "schematic",
    "titleEn": "How do MHA, MQA and GQA affect a production LLM server?",
    "titleKo": "MHA·MQA·GQA는 운영 LLM 서버에 어떤 영향을 줍니까?"
  },
  {
    "id": "V6-76",
    "nodes": [
      {
        "id": "n0",
        "en": "Prompt tokens",
        "ko": "프롬프트 토큰",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Prefill batch",
        "ko": "프리필 배치",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "K V cache per layer",
        "ko": "계층별 KV 캐시",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Decode scheduler",
        "ko": "디코드 스케줄러",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "New query token",
        "ko": "새 쿼리 토큰",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Attention + logits",
        "ko": "어텐션·로짓",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Sample next token",
        "ko": "다음 토큰 샘플링",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Append K V / repeat",
        "ko": "KV 추가·반복",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Admission + memory limit",
        "ko": "입장·메모리 제한",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "KV-head architecture",
        "ko": "KV 헤드 구조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Draft model optional",
        "ko": "초안 모델 선택",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Target verification",
        "ko": "목표 모델 검증",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "initial context",
        "ko": "초기 문맥"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "cache K V",
        "ko": "KV 저장"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "data",
        "en": "reuse past K V",
        "ko": "기존 KV 재사용"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "select active sequence",
        "ko": "시퀀스 선택"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "one new token",
        "ko": "새 토큰 하나"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "logits",
        "ko": "로짓"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "accepted token",
        "ko": "수락 토큰"
      },
      {
        "from": "n7",
        "to": "n2",
        "type": "artifact",
        "en": "append state",
        "ko": "상태 추가"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "control",
        "en": "until stop",
        "ko": "중단까지 반복"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "capacity guard",
        "ko": "용량 보호"
      },
      {
        "from": "n9",
        "to": "n2",
        "type": "control",
        "en": "MHA MQA GQA",
        "ko": "헤드 구조"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "data",
        "en": "draft tokens",
        "ko": "초안 토큰"
      },
      {
        "from": "n11",
        "to": "n6",
        "type": "control",
        "en": "exact accept / correct",
        "ko": "수락·교정"
      }
    ],
    "notes": [
      {
        "en": "KV bytes ≈ 2 × layers × tokens × KV heads × head dimension × bytes, summed over sequences.",
        "ko": "KV 바이트는 계층·토큰·KV 헤드·헤드 차원·자료형 바이트에 비례하며 시퀀스별 합산합니다."
      },
      {
        "en": "Weights, activations and allocator overhead are additional; throughput and latency are different objectives.",
        "ko": "가중치·활성값·할당 부하는 추가이며 처리량·지연은 다른 목표입니다."
      },
      {
        "en": "Speculative sampling needs its acceptance correction; the optional branch is not ordinary decoding.",
        "ko": "추측 샘플링에는 수락 교정이 필요하며 선택 분기는 일반 디코딩과 다릅니다."
      }
    ],
    "refs": [
      "gqa",
      "speculative"
    ],
    "kind": "schematic",
    "titleEn": "When would speculative decoding help an AI product?",
    "titleKo": "추측 디코딩은 언제 AI 제품에 도움이 됩니까?"
  },
  {
    "id": "V6-85",
    "nodes": [
      {
        "id": "n0",
        "en": "Source + locked deps",
        "ko": "소스·고정 의존성",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Build stage",
        "ko": "빌드 단계",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Runtime image digest",
        "ko": "런타임 이미지 다이제스트",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Registry / scan / SBOM",
        "ko": "레지스트리·스캔·SBOM",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Container process",
        "ko": "컨테이너 프로세스",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Namespaces + cgroups",
        "ko": "네임스페이스·cgroup",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Host Linux kernel",
        "ko": "호스트 리눅스 커널",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Host GPU driver",
        "ko": "호스트 GPU 드라이버",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Versioned model store",
        "ko": "버전 모델 저장소",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Volume / external DB",
        "ko": "볼륨·외부 DB",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Runtime secrets",
        "ko": "런타임 비밀값",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Readiness + drain",
        "ko": "준비 상태·작업 배출",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "runtime artifacts only",
        "ko": "런타임 산출물만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "immutable digest",
        "ko": "불변 다이제스트"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "pull approved image",
        "ko": "승인 이미지 가져오기"
      },
      {
        "from": "n5",
        "to": "n4",
        "type": "control",
        "en": "isolation / limits",
        "ko": "격리·제한"
      },
      {
        "from": "n4",
        "to": "n6",
        "type": "data",
        "en": "system calls",
        "ko": "시스템 호출"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "compatible GPU runtime",
        "ko": "호환 GPU 런타임"
      },
      {
        "from": "n8",
        "to": "n4",
        "type": "artifact",
        "en": "weights + hash",
        "ko": "가중치·해시"
      },
      {
        "from": "n4",
        "to": "n9",
        "type": "data",
        "en": "persistent state",
        "ko": "영속 상태"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "inject, do not bake",
        "ko": "포함하지 않고 주입"
      },
      {
        "from": "n11",
        "to": "n4",
        "type": "control",
        "en": "load / serve / stop",
        "ko": "로딩·서빙·중단"
      }
    ],
    "notes": [
      {
        "en": "A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.",
        "ko": "리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다."
      },
      {
        "en": "An image does not include the host GPU driver, and a writable layer is not durable storage.",
        "ko": "이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다."
      },
      {
        "en": "Image integrity, runtime authorization and model artifact integrity are distinct checks.",
        "ko": "이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다."
      }
    ],
    "refs": [
      "docker",
      "dockerbuild",
      "dockergpu",
      "dockerlimits"
    ],
    "kind": "schematic",
    "titleEn": "What does Docker isolate, and what does it not isolate?",
    "titleKo": "Docker는 무엇을 격리하고 무엇은 격리하지 않습니까?"
  },
  {
    "id": "V6-86",
    "nodes": [
      {
        "id": "n0",
        "en": "Source + locked deps",
        "ko": "소스·고정 의존성",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Build stage",
        "ko": "빌드 단계",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Runtime image digest",
        "ko": "런타임 이미지 다이제스트",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Registry / scan / SBOM",
        "ko": "레지스트리·스캔·SBOM",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Container process",
        "ko": "컨테이너 프로세스",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Namespaces + cgroups",
        "ko": "네임스페이스·cgroup",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Host Linux kernel",
        "ko": "호스트 리눅스 커널",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Host GPU driver",
        "ko": "호스트 GPU 드라이버",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Versioned model store",
        "ko": "버전 모델 저장소",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Volume / external DB",
        "ko": "볼륨·외부 DB",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Runtime secrets",
        "ko": "런타임 비밀값",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Readiness + drain",
        "ko": "준비 상태·작업 배출",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "runtime artifacts only",
        "ko": "런타임 산출물만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "immutable digest",
        "ko": "불변 다이제스트"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "pull approved image",
        "ko": "승인 이미지 가져오기"
      },
      {
        "from": "n5",
        "to": "n4",
        "type": "control",
        "en": "isolation / limits",
        "ko": "격리·제한"
      },
      {
        "from": "n4",
        "to": "n6",
        "type": "data",
        "en": "system calls",
        "ko": "시스템 호출"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "compatible GPU runtime",
        "ko": "호환 GPU 런타임"
      },
      {
        "from": "n8",
        "to": "n4",
        "type": "artifact",
        "en": "weights + hash",
        "ko": "가중치·해시"
      },
      {
        "from": "n4",
        "to": "n9",
        "type": "data",
        "en": "persistent state",
        "ko": "영속 상태"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "inject, do not bake",
        "ko": "포함하지 않고 주입"
      },
      {
        "from": "n11",
        "to": "n4",
        "type": "control",
        "en": "load / serve / stop",
        "ko": "로딩·서빙·중단"
      }
    ],
    "notes": [
      {
        "en": "A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.",
        "ko": "리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다."
      },
      {
        "en": "An image does not include the host GPU driver, and a writable layer is not durable storage.",
        "ko": "이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다."
      },
      {
        "en": "Image integrity, runtime authorization and model artifact integrity are distinct checks.",
        "ko": "이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다."
      }
    ],
    "refs": [
      "docker",
      "dockerbuild",
      "dockergpu"
    ],
    "kind": "schematic",
    "titleEn": "How would you build a reproducible and secure AI service image?",
    "titleKo": "재현 가능하고 안전한 AI 서비스 이미지를 어떻게 만들겠습니까?"
  },
  {
    "id": "V6-87",
    "nodes": [
      {
        "id": "n0",
        "en": "Source + locked deps",
        "ko": "소스·고정 의존성",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Build stage",
        "ko": "빌드 단계",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Runtime image digest",
        "ko": "런타임 이미지 다이제스트",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Registry / scan / SBOM",
        "ko": "레지스트리·스캔·SBOM",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Container process",
        "ko": "컨테이너 프로세스",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Namespaces + cgroups",
        "ko": "네임스페이스·cgroup",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Host Linux kernel",
        "ko": "호스트 리눅스 커널",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Host GPU driver",
        "ko": "호스트 GPU 드라이버",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Versioned model store",
        "ko": "버전 모델 저장소",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Volume / external DB",
        "ko": "볼륨·외부 DB",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Runtime secrets",
        "ko": "런타임 비밀값",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Readiness + drain",
        "ko": "준비 상태·작업 배출",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "runtime artifacts only",
        "ko": "런타임 산출물만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "immutable digest",
        "ko": "불변 다이제스트"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "pull approved image",
        "ko": "승인 이미지 가져오기"
      },
      {
        "from": "n5",
        "to": "n4",
        "type": "control",
        "en": "isolation / limits",
        "ko": "격리·제한"
      },
      {
        "from": "n4",
        "to": "n6",
        "type": "data",
        "en": "system calls",
        "ko": "시스템 호출"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "compatible GPU runtime",
        "ko": "호환 GPU 런타임"
      },
      {
        "from": "n8",
        "to": "n4",
        "type": "artifact",
        "en": "weights + hash",
        "ko": "가중치·해시"
      },
      {
        "from": "n4",
        "to": "n9",
        "type": "data",
        "en": "persistent state",
        "ko": "영속 상태"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "inject, do not bake",
        "ko": "포함하지 않고 주입"
      },
      {
        "from": "n11",
        "to": "n4",
        "type": "control",
        "en": "load / serve / stop",
        "ko": "로딩·서빙·중단"
      }
    ],
    "notes": [
      {
        "en": "A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.",
        "ko": "리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다."
      },
      {
        "en": "An image does not include the host GPU driver, and a writable layer is not durable storage.",
        "ko": "이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다."
      },
      {
        "en": "Image integrity, runtime authorization and model artifact integrity are distinct checks.",
        "ko": "이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다."
      }
    ],
    "refs": [
      "docker",
      "dockerbuild",
      "dockergpu",
      "dockernet",
      "dockervol"
    ],
    "kind": "schematic",
    "titleEn": "How do networking and storage affect a containerized AI service?",
    "titleKo": "컨테이너 AI 서비스에서 네트워크·스토리지를 어떻게 설계하겠습니까?"
  },
  {
    "id": "V6-89",
    "nodes": [
      {
        "id": "n0",
        "en": "Client / load balancer",
        "ko": "클라이언트·LB",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Ingress / Gateway controller",
        "ko": "인입·Gateway 컨트롤러",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Service endpoint routing",
        "ko": "Service 엔드포인트 전달",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Ready inference Pods",
        "ko": "준비된 추론 Pod",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "API server",
        "ko": "API 서버",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "etcd cluster state",
        "ko": "etcd 클러스터 상태",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Controllers / Deployment",
        "ko": "컨트롤러·Deployment",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Scheduler",
        "ko": "스케줄러",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Node kubelet / runtime",
        "ko": "노드 kubelet·런타임",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "GPU device plugin",
        "ko": "GPU 디바이스 플러그인",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "HPA / node autoscaler",
        "ko": "HPA·노드 오토스케일러",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Queue / readiness metrics",
        "ko": "큐·준비 상태 지표",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "TLS request",
        "ko": "TLS 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "routing",
        "ko": "라우팅"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "ready endpoint",
        "ko": "준비된 엔드포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "cluster state",
        "ko": "클러스터 상태"
      },
      {
        "from": "n6",
        "to": "n4",
        "type": "control",
        "en": "reconcile objects",
        "ko": "객체 조정"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "bind Pod to node",
        "ko": "Pod 노드 할당"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "control",
        "en": "assigned Pod spec",
        "ko": "할당된 Pod 명세"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "start / observe",
        "ko": "시작·관측"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "device resources",
        "ko": "디바이스 자원"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "replicas / capacity",
        "ko": "복제본·용량"
      },
      {
        "from": "n11",
        "to": "n10",
        "type": "control",
        "en": "configured metrics",
        "ko": "설정된 지표"
      },
      {
        "from": "n3",
        "to": "n11",
        "type": "data",
        "en": "health / load",
        "ko": "상태·부하"
      }
    ],
    "notes": [
      {
        "en": "Solid arrows are an illustrative request path; dashed arrows are control operations.",
        "ko": "실선은 예시 요청 경로이고 점선은 제어 동작입니다."
      },
      {
        "en": "Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.",
        "ko": "Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다."
      },
      {
        "en": "Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.",
        "ko": "Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다."
      },
      {
        "en": "PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.",
        "ko": "PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다."
      }
    ],
    "refs": [
      "k8sarch",
      "k8sservice",
      "hpa",
      "k8sdisrupt"
    ],
    "original": {
      "title": "Kubernetes · official cluster diagram",
      "page": "https://kubernetes.io/docs/concepts/architecture/",
      "image": "https://kubernetes.io/images/docs/kubernetes-cluster-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How does Kubernetes turn a Deployment into running AI Pods?",
    "titleKo": "Kubernetes는 Deployment를 어떻게 실행 중인 AI Pod로 만듭니까?"
  },
  {
    "id": "V6-90",
    "nodes": [
      {
        "id": "n0",
        "en": "Client / load balancer",
        "ko": "클라이언트·LB",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Ingress / Gateway controller",
        "ko": "인입·Gateway 컨트롤러",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Service endpoint routing",
        "ko": "Service 엔드포인트 전달",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Ready inference Pods",
        "ko": "준비된 추론 Pod",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "API server",
        "ko": "API 서버",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "etcd cluster state",
        "ko": "etcd 클러스터 상태",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Controllers / Deployment",
        "ko": "컨트롤러·Deployment",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Scheduler",
        "ko": "스케줄러",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Node kubelet / runtime",
        "ko": "노드 kubelet·런타임",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "GPU device plugin",
        "ko": "GPU 디바이스 플러그인",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "HPA / node autoscaler",
        "ko": "HPA·노드 오토스케일러",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Queue / readiness metrics",
        "ko": "큐·준비 상태 지표",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "TLS request",
        "ko": "TLS 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "routing",
        "ko": "라우팅"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "ready endpoint",
        "ko": "준비된 엔드포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "cluster state",
        "ko": "클러스터 상태"
      },
      {
        "from": "n6",
        "to": "n4",
        "type": "control",
        "en": "reconcile objects",
        "ko": "객체 조정"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "bind Pod to node",
        "ko": "Pod 노드 할당"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "control",
        "en": "assigned Pod spec",
        "ko": "할당된 Pod 명세"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "start / observe",
        "ko": "시작·관측"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "device resources",
        "ko": "디바이스 자원"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "replicas / capacity",
        "ko": "복제본·용량"
      },
      {
        "from": "n11",
        "to": "n10",
        "type": "control",
        "en": "configured metrics",
        "ko": "설정된 지표"
      },
      {
        "from": "n3",
        "to": "n11",
        "type": "data",
        "en": "health / load",
        "ko": "상태·부하"
      }
    ],
    "notes": [
      {
        "en": "Solid arrows are an illustrative request path; dashed arrows are control operations.",
        "ko": "실선은 예시 요청 경로이고 점선은 제어 동작입니다."
      },
      {
        "en": "Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.",
        "ko": "Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다."
      },
      {
        "en": "Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.",
        "ko": "Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다."
      },
      {
        "en": "PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.",
        "ko": "PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다."
      }
    ],
    "refs": [
      "k8sarch",
      "k8sservice",
      "hpa",
      "k8sdisrupt",
      "k8snet"
    ],
    "original": {
      "title": "Kubernetes · official cluster diagram",
      "page": "https://kubernetes.io/docs/concepts/architecture/",
      "image": "https://kubernetes.io/images/docs/kubernetes-cluster-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you draw Kubernetes ingress, Service routing and network policy?",
    "titleKo": "Kubernetes 인입·Service 라우팅·네트워크 정책을 어떻게 그리겠습니까?"
  },
  {
    "id": "V6-93",
    "nodes": [
      {
        "id": "n0",
        "en": "Authenticated client",
        "ko": "인증 클라이언트",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Application API compute",
        "ko": "애플리케이션 API 컴퓨트",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Tenant retrieval service",
        "ko": "테넌트 검색 서비스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Versioned search index",
        "ko": "버전 검색 인덱스",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "S3 document artifacts",
        "ko": "S3 문서 아티팩트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Managed model: Bedrock",
        "ko": "관리형 모델·Bedrock",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Self-hosted model: EKS",
        "ko": "자체 서빙·EKS",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Cited / validated response",
        "ko": "인용·검증 응답",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "IAM workload role",
        "ko": "IAM 워크로드 역할",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "VPC / private endpoints",
        "ko": "VPC·프라이빗 엔드포인트",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "CloudWatch / traces",
        "ko": "CloudWatch·추적",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Quota / region gate",
        "ko": "할당량·리전 관문",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "authenticated request",
        "ko": "인증 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "tenant query",
        "ko": "테넌트 질의"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "ACL-filtered retrieval",
        "ko": "권한 필터 검색"
      },
      {
        "from": "n4",
        "to": "n3",
        "type": "artifact",
        "en": "versioned ingestion",
        "ko": "버전 수집"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "data",
        "en": "option A context",
        "ko": "대안 A 문맥"
      },
      {
        "from": "n2",
        "to": "n6",
        "type": "data",
        "en": "option B context",
        "ko": "대안 B 문맥"
      },
      {
        "from": "n5",
        "to": "n7",
        "type": "data",
        "en": "model output",
        "ko": "모델 출력"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "model output",
        "ko": "모델 출력"
      },
      {
        "from": "n8",
        "to": "n2",
        "type": "control",
        "en": "least-privilege role",
        "ko": "최소 권한 역할"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "configured connectivity",
        "ko": "설정된 연결"
      },
      {
        "from": "n1",
        "to": "n10",
        "type": "data",
        "en": "redacted telemetry",
        "ko": "민감정보 제거 관측"
      },
      {
        "from": "n11",
        "to": "n5",
        "type": "control",
        "en": "verify support",
        "ko": "지원 확인"
      }
    ],
    "notes": [
      {
        "en": "Bedrock and EKS serving are alternatives here. EKS is not required for Bedrock.",
        "ko": "Bedrock·EKS 서빙은 이 그림에서 대안이며 Bedrock에 EKS가 필수는 아닙니다."
      },
      {
        "en": "Application compute can be selected separately; endpoint and model availability must be verified.",
        "ko": "애플리케이션 컴퓨트는 별도로 선택하고 엔드포인트·모델 가용성을 확인합니다."
      }
    ],
    "refs": [
      "bedrock",
      "eks",
      "eksvpc"
    ],
    "kind": "schematic",
    "titleEn": "How would you design an AWS production RAG service?",
    "titleKo": "AWS 운영 RAG 서비스를 어떻게 설계하겠습니까?"
  },
  {
    "id": "V6-97",
    "nodes": [
      {
        "id": "n0",
        "en": "AI workload requirement",
        "ko": "AI 업무 요구",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Request-driven API",
        "ko": "요청 기반 API",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Custom scheduling need",
        "ko": "커스텀 스케줄링 요구",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Managed model operation",
        "ko": "관리형 모델 운영",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Cloud Run option",
        "ko": "Cloud Run 대안",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "GKE option",
        "ko": "GKE 대안",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Managed model endpoint",
        "ko": "관리형 모델 엔드포인트",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Data locality / IAM",
        "ko": "데이터 위치·IAM",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Accelerator / quota check",
        "ko": "가속기·할당량 확인",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Cold-start / SLO test",
        "ko": "콜드 스타트·SLO 시험",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Total operating cost",
        "ko": "전체 운영 비용",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Selected deployment",
        "ko": "선택한 배포",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "lifecycle",
        "ko": "수명 주기"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "control needs",
        "ko": "제어 요구"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "ownership",
        "ko": "담당 경계"
      },
      {
        "from": "n1",
        "to": "n4",
        "type": "decision",
        "en": "managed containers",
        "ko": "관리형 컨테이너"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "decision",
        "en": "Kubernetes control",
        "ko": "Kubernetes 제어"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "decision",
        "en": "model endpoint",
        "ko": "모델 엔드포인트"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "control",
        "en": "data boundary",
        "ko": "데이터 경계"
      },
      {
        "from": "n8",
        "to": "n11",
        "type": "control",
        "en": "verify current support",
        "ko": "현재 지원 확인"
      },
      {
        "from": "n9",
        "to": "n11",
        "type": "decision",
        "en": "measured SLO",
        "ko": "실측 SLO"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "decision",
        "en": "full cost",
        "ko": "전체 비용"
      },
      {
        "from": "n4",
        "to": "n9",
        "type": "decision",
        "en": "benchmark option",
        "ko": "대안 측정"
      },
      {
        "from": "n5",
        "to": "n9",
        "type": "decision",
        "en": "benchmark option",
        "ko": "대안 측정"
      }
    ],
    "notes": [
      {
        "en": "These boxes are deployment choices, not a serial chain of cloud services.",
        "ko": "박스는 클라우드 서비스 처리 순서가 아니라 배포 선택지입니다."
      },
      {
        "en": "Do not assume serverless excludes GPUs, or that every region supports every accelerator.",
        "ko": "서버리스가 GPU를 배제하거나 모든 리전이 모든 가속기를 지원한다고 가정하지 않습니다."
      }
    ],
    "refs": [
      "cloudrun",
      "gkearch"
    ],
    "original": {
      "title": "Google Cloud · official GKE diagram",
      "page": "https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-architecture",
      "image": "https://docs.cloud.google.com/static/kubernetes-engine/images/gke-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you choose Cloud Run, GKE or managed model services for an AI product?",
    "titleKo": "AI 제품에서 Cloud Run·GKE·관리형 모델 서비스를 어떻게 선택하겠습니까?"
  },
  {
    "id": "V6-100",
    "nodes": [
      {
        "id": "n0",
        "en": "End-user identity",
        "ko": "최종 사용자 신원",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Application auth / tenant",
        "ko": "앱 인증·테넌트",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Workload identity",
        "ko": "워크로드 신원",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Short-lived credential",
        "ko": "단기 자격증명",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "IAM resource permission",
        "ko": "IAM 자원 권한",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Supported data service",
        "ko": "지원되는 데이터 서비스",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Service perimeter policy",
        "ko": "서비스 경계 정책",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Network connectivity",
        "ko": "네트워크 연결",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Retrieval ACL check",
        "ko": "검색 접근 권한 검사",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Authorized model context",
        "ko": "권한 검증 문맥",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Typed action validation",
        "ko": "타입 실행 검증",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Audit / denied-path tests",
        "ko": "감사·거부 경로 시험",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "user request",
        "ko": "사용자 요청"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "control",
        "en": "federation / token",
        "ko": "연동·토큰"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "resource authorization",
        "ko": "자원 권한 검증"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "least privilege",
        "ko": "최소 권한"
      },
      {
        "from": "n6",
        "to": "n5",
        "type": "control",
        "en": "supported perimeter checks",
        "ko": "지원 경계 검사"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "data",
        "en": "configured network path",
        "ko": "설정된 네트워크 경로"
      },
      {
        "from": "n1",
        "to": "n8",
        "type": "control",
        "en": "tenant scope",
        "ko": "테넌트 범위"
      },
      {
        "from": "n5",
        "to": "n8",
        "type": "data",
        "en": "retrieved records",
        "ko": "검색 기록"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "allowed evidence",
        "ko": "허용 근거"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "data",
        "en": "proposal, not authority",
        "ko": "제안·권한 아님"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "data",
        "en": "action audit",
        "ko": "실행 감사"
      }
    ],
    "notes": [
      {
        "en": "VPC Service Controls complements IAM for supported services; it is not application authorization.",
        "ko": "VPC Service Controls는 지원 서비스의 IAM을 보완하며 앱 권한 검증이 아닙니다."
      },
      {
        "en": "Network reachability, resource permissions and tenant permissions are separate boundaries.",
        "ko": "네트워크 도달·자원 권한·테넌트 권한은 별도 경계입니다."
      }
    ],
    "refs": [
      "vpcsc",
      "wif"
    ],
    "kind": "schematic",
    "titleEn": "How would you protect a private AI service on GCP without overclaiming isolation?",
    "titleKo": "GCP 비공개 AI 서비스의 격리를 과장하지 않고 어떻게 보호하겠습니까?"
  },
  {
    "id": "V6-31",
    "nodes": [
      {
        "id": "n0",
        "en": "Observed failure",
        "ko": "관측한 실패",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Missing current facts",
        "ko": "최신 사실 누락",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Wrong format / behavior",
        "ko": "형식·행동 오류",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "External action needed",
        "ko": "외부 실행 필요",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Improve data / RAG",
        "ko": "데이터·RAG 개선",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "SFT / adapter experiment",
        "ko": "SFT·어댑터 실험",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Typed tool API",
        "ko": "타입 도구 API",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Deterministic baseline",
        "ko": "결정적 기준선",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Held-out comparison",
        "ko": "미사용 비교 평가",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Permission + risk gate",
        "ko": "권한·위험 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Cost / latency budget",
        "ko": "비용·지연 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Promote or defer",
        "ko": "승격·보류",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "diagnose",
        "ko": "진단"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "diagnose",
        "ko": "진단"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "diagnose",
        "ko": "진단"
      },
      {
        "from": "n1",
        "to": "n4",
        "type": "decision",
        "en": "data path",
        "ko": "데이터 경로"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "decision",
        "en": "behavior path",
        "ko": "행동 경로"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "decision",
        "en": "action path",
        "ko": "실행 경로"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "baseline",
        "ko": "기준선"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n8",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n6",
        "to": "n9",
        "type": "control",
        "en": "never self-authorize",
        "ko": "스스로 권한 부여 금지"
      },
      {
        "from": "n8",
        "to": "n11",
        "type": "decision",
        "en": "measured improvement",
        "ko": "측정한 개선"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "control",
        "en": "budget",
        "ko": "예산"
      }
    ],
    "notes": [
      {
        "en": "These are alternatives chosen by failure mechanism, not mandatory stages in a pipeline.",
        "ko": "실패 원인별 대안이며 모두 거쳐야 하는 처리 단계가 아닙니다."
      },
      {
        "en": "Use an agent only when variable planning earns its extra risk and operating cost.",
        "ko": "가변 계획이 추가 위험·운영 비용을 정당화할 때 에이전트를 사용합니다."
      }
    ],
    "refs": [
      "sft",
      "ragpaper62",
      "owasp"
    ],
    "kind": "schematic",
    "titleEn": "Where would you use agents instead of a deterministic workflow?",
    "titleKo": "결정적 워크플로 대신 에이전트를 어디에 사용하겠습니까?"
  },
  {
    "id": "V6-32",
    "nodes": [
      {
        "id": "n0",
        "en": "Versioned documents",
        "ko": "버전 문서",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Durable job queue",
        "ko": "영속 작업 큐",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Classify / parse",
        "ko": "분류·파싱",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Extract / model step",
        "ko": "추출·모델 단계",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Source evidence links",
        "ko": "원본 근거 연결",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Schema / rule validation",
        "ko": "스키마·규칙 검증",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Human exception review",
        "ko": "사람 예외 검토",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Business result store",
        "ko": "업무 결과 저장",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Job ID / state machine",
        "ko": "작업 ID·상태 머신",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Bounded retries / DLQ",
        "ko": "제한 재시도·DLQ",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Artifact versions",
        "ko": "아티팩트 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Latency / success traces",
        "ko": "지연·성공 추적",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "object reference",
        "ko": "객체 참조"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "claim job",
        "ko": "작업 수신"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "parsed content",
        "ko": "파싱 내용"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "claims + spans",
        "ko": "주장·원문 위치"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "proof linked",
        "ko": "근거 연결"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "uncertain / invalid",
        "ko": "불확실·오류"
      },
      {
        "from": "n5",
        "to": "n7",
        "type": "data",
        "en": "validated result",
        "ko": "검증 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "approved correction",
        "ko": "승인 수정"
      },
      {
        "from": "n8",
        "to": "n7",
        "type": "control",
        "en": "idempotent commit",
        "ko": "멱등 커밋"
      },
      {
        "from": "n9",
        "to": "n1",
        "type": "failure",
        "en": "retry policy",
        "ko": "재시도 정책"
      },
      {
        "from": "n10",
        "to": "n3",
        "type": "artifact",
        "en": "model / prompt",
        "ko": "모델·프롬프트"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "outcome",
        "ko": "결과"
      }
    ],
    "notes": [
      {
        "en": "CPU parsing, GPU inference and human review are separate capacity stages.",
        "ko": "CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다."
      },
      {
        "en": "An H100 is an optional proposed inference target, not a confirmed deployment count.",
        "ko": "H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다."
      },
      {
        "en": "Processing success is not field accuracy; acknowledge only after durable completion.",
        "ko": "처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다."
      }
    ],
    "refs": [
      "sqs",
      "mlops",
      "owasp"
    ],
    "kind": "schematic",
    "titleEn": "What do you mean by proof-based agentic document processing?",
    "titleKo": "Proof-based 에이전트 문서 처리란 무엇을 의미합니까?"
  },
  {
    "id": "V6-33",
    "nodes": [
      {
        "id": "n0",
        "en": "Authenticated goal",
        "ko": "인증된 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Scoped conversation state",
        "ko": "범위 제한 대화 상태",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model proposal",
        "ko": "모델 제안",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Typed request validation",
        "ko": "타입 요청 검증",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Policy + live invariants",
        "ko": "정책·현재 불변 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business tool service",
        "ko": "업무 도구 서비스",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Idempotent result commit",
        "ko": "멱등 결과 커밋",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Observation / response",
        "ko": "관측·응답",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Durable action identity",
        "ko": "영속 실행 ID",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Human approval gate",
        "ko": "사람 승인 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Token / step / time budget",
        "ko": "토큰·단계·시간 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Timeout reconciliation",
        "ko": "시간 초과 대조",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "tenant + session",
        "ko": "테넌트·세션"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "allowed context",
        "ko": "허용 문맥"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "proposed arguments",
        "ko": "제안 인자"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "schema valid only",
        "ko": "스키마만 유효"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "authorize execution",
        "ko": "실행 권한 검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "transaction result",
        "ko": "트랜잭션 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "durable outcome",
        "ko": "영속 결과"
      },
      {
        "from": "n7",
        "to": "n1",
        "type": "data",
        "en": "bounded next turn",
        "ko": "제한된 다음 턴"
      },
      {
        "from": "n8",
        "to": "n6",
        "type": "control",
        "en": "deduplicate",
        "ko": "중복 방지"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "high-risk approval",
        "ko": "고위험 승인"
      },
      {
        "from": "n10",
        "to": "n2",
        "type": "control",
        "en": "stop / deny",
        "ko": "중단·거부"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "failure",
        "en": "query before retry",
        "ko": "재시도 전 조회"
      }
    ],
    "notes": [
      {
        "en": "The model proposes; application and business services authorize and commit.",
        "ko": "모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다."
      },
      {
        "en": "JSON validity and prompt instructions do not grant permissions.",
        "ko": "JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다."
      },
      {
        "en": "Persist action state across crashes and reconcile uncertain commits before repeating writes.",
        "ko": "장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다."
      }
    ],
    "refs": [
      "owasp",
      "sqs"
    ],
    "kind": "schematic",
    "titleEn": "How would you support multi-turn and multiple chats without mixing context or actions?",
    "titleKo": "Multi-turn·multi-chat 환경에서 문맥과 실행을 어떻게 분리합니까?"
  },
  {
    "id": "V6-34",
    "nodes": [
      {
        "id": "n0",
        "en": "Authenticated goal",
        "ko": "인증된 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Scoped conversation state",
        "ko": "범위 제한 대화 상태",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model proposal",
        "ko": "모델 제안",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Typed request validation",
        "ko": "타입 요청 검증",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Policy + live invariants",
        "ko": "정책·현재 불변 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business tool service",
        "ko": "업무 도구 서비스",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Idempotent result commit",
        "ko": "멱등 결과 커밋",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Observation / response",
        "ko": "관측·응답",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Durable action identity",
        "ko": "영속 실행 ID",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Human approval gate",
        "ko": "사람 승인 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Token / step / time budget",
        "ko": "토큰·단계·시간 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Timeout reconciliation",
        "ko": "시간 초과 대조",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "tenant + session",
        "ko": "테넌트·세션"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "allowed context",
        "ko": "허용 문맥"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "proposed arguments",
        "ko": "제안 인자"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "schema valid only",
        "ko": "스키마만 유효"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "authorize execution",
        "ko": "실행 권한 검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "transaction result",
        "ko": "트랜잭션 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "durable outcome",
        "ko": "영속 결과"
      },
      {
        "from": "n7",
        "to": "n1",
        "type": "data",
        "en": "bounded next turn",
        "ko": "제한된 다음 턴"
      },
      {
        "from": "n8",
        "to": "n6",
        "type": "control",
        "en": "deduplicate",
        "ko": "중복 방지"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "high-risk approval",
        "ko": "고위험 승인"
      },
      {
        "from": "n10",
        "to": "n2",
        "type": "control",
        "en": "stop / deny",
        "ko": "중단·거부"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "failure",
        "en": "query before retry",
        "ko": "재시도 전 조회"
      }
    ],
    "notes": [
      {
        "en": "The model proposes; application and business services authorize and commit.",
        "ko": "모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다."
      },
      {
        "en": "JSON validity and prompt instructions do not grant permissions.",
        "ko": "JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다."
      },
      {
        "en": "Persist action state across crashes and reconcile uncertain commits before repeating writes.",
        "ko": "장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다."
      }
    ],
    "refs": [
      "owasp",
      "sqs"
    ],
    "kind": "schematic",
    "titleEn": "When should an agent plan, and when should software decide?",
    "titleKo": "에이전트의 계획과 소프트웨어 결정을 어떻게 나눕니까?"
  },
  {
    "id": "V6-35",
    "nodes": [
      {
        "id": "n0",
        "en": "Authenticated goal",
        "ko": "인증된 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Scoped conversation state",
        "ko": "범위 제한 대화 상태",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model proposal",
        "ko": "모델 제안",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Typed request validation",
        "ko": "타입 요청 검증",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Policy + live invariants",
        "ko": "정책·현재 불변 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business tool service",
        "ko": "업무 도구 서비스",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Idempotent result commit",
        "ko": "멱등 결과 커밋",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Observation / response",
        "ko": "관측·응답",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Durable action identity",
        "ko": "영속 실행 ID",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Human approval gate",
        "ko": "사람 승인 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Token / step / time budget",
        "ko": "토큰·단계·시간 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Timeout reconciliation",
        "ko": "시간 초과 대조",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "tenant + session",
        "ko": "테넌트·세션"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "allowed context",
        "ko": "허용 문맥"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "proposed arguments",
        "ko": "제안 인자"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "schema valid only",
        "ko": "스키마만 유효"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "authorize execution",
        "ko": "실행 권한 검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "transaction result",
        "ko": "트랜잭션 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "durable outcome",
        "ko": "영속 결과"
      },
      {
        "from": "n7",
        "to": "n1",
        "type": "data",
        "en": "bounded next turn",
        "ko": "제한된 다음 턴"
      },
      {
        "from": "n8",
        "to": "n6",
        "type": "control",
        "en": "deduplicate",
        "ko": "중복 방지"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "high-risk approval",
        "ko": "고위험 승인"
      },
      {
        "from": "n10",
        "to": "n2",
        "type": "control",
        "en": "stop / deny",
        "ko": "중단·거부"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "failure",
        "en": "query before retry",
        "ko": "재시도 전 조회"
      }
    ],
    "notes": [
      {
        "en": "The model proposes; application and business services authorize and commit.",
        "ko": "모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다."
      },
      {
        "en": "JSON validity and prompt instructions do not grant permissions.",
        "ko": "JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다."
      },
      {
        "en": "Persist action state across crashes and reconcile uncertain commits before repeating writes.",
        "ko": "장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다."
      }
    ],
    "refs": [
      "owasp",
      "sqs",
      "kafka"
    ],
    "kind": "schematic",
    "titleEn": "How would you persist and recover an agent workflow?",
    "titleKo": "에이전트 업무의 상태 저장과 복구를 어떻게 설계합니까?"
  },
  {
    "id": "V6-36",
    "nodes": [
      {
        "id": "n0",
        "en": "Version manifest",
        "ko": "버전 명세",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Offline task evaluation",
        "ko": "오프라인 과제 평가",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Security / action tests",
        "ko": "보안·실행 시험",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Release decision",
        "ko": "출시 결정",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Read-only shadow",
        "ko": "읽기 전용 섀도",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Bounded canary",
        "ko": "제한된 카나리",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Production traffic",
        "ko": "운영 트래픽",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Outcome + slice metrics",
        "ko": "성과·구간 지표",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Trace + redacted logs",
        "ko": "추적·민감정보 제거 로그",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Previous compatible bundle",
        "ko": "이전 호환 묶음",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delayed verified labels",
        "ko": "지연 검증 라벨",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Restore / rollback exercise",
        "ko": "복원·롤백 훈련",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible bundle",
        "ko": "재현 묶음"
      },
      {
        "from": "n1",
        "to": "n3",
        "type": "decision",
        "en": "quality gate",
        "ko": "품질 관문"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "decision",
        "en": "safety gate",
        "ko": "안전 관문"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "approved experiment",
        "ko": "승인 실험"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "no shadow writes",
        "ko": "섀도 쓰기 금지"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "measured promotion",
        "ko": "측정 후 승격"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "business outcome",
        "ko": "업무 결과"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "data",
        "en": "request trace",
        "ko": "요청 추적"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "failure",
        "en": "pause / rollback",
        "ko": "일시 정지·롤백"
      },
      {
        "from": "n9",
        "to": "n6",
        "type": "failure",
        "en": "compatible fallback",
        "ko": "호환 대안"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "data",
        "en": "eventual truth",
        "ko": "나중에 확인된 정답"
      },
      {
        "from": "n11",
        "to": "n9",
        "type": "control",
        "en": "prove recovery",
        "ko": "복구 검증"
      }
    ],
    "notes": [
      {
        "en": "Canary safety and a statistically valid A/B experiment answer different questions.",
        "ko": "카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다."
      },
      {
        "en": "Distribution drift is an investigation signal; it does not by itself prove quality loss.",
        "ko": "분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다."
      },
      {
        "en": "Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.",
        "ko": "멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다."
      }
    ],
    "refs": [
      "mlops",
      "skmetrics",
      "awsdr",
      "eval"
    ],
    "kind": "schematic",
    "titleEn": "What evidence would make you comfortable shipping an AI feature?",
    "titleKo": "AI 기능 출시를 결정할 때 어떤 증거가 필요합니까?"
  },
  {
    "id": "V6-37",
    "nodes": [
      {
        "id": "n0",
        "en": "Version manifest",
        "ko": "버전 명세",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Offline task evaluation",
        "ko": "오프라인 과제 평가",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Security / action tests",
        "ko": "보안·실행 시험",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Release decision",
        "ko": "출시 결정",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Read-only shadow",
        "ko": "읽기 전용 섀도",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Bounded canary",
        "ko": "제한된 카나리",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Production traffic",
        "ko": "운영 트래픽",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Outcome + slice metrics",
        "ko": "성과·구간 지표",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Trace + redacted logs",
        "ko": "추적·민감정보 제거 로그",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Previous compatible bundle",
        "ko": "이전 호환 묶음",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delayed verified labels",
        "ko": "지연 검증 라벨",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Restore / rollback exercise",
        "ko": "복원·롤백 훈련",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible bundle",
        "ko": "재현 묶음"
      },
      {
        "from": "n1",
        "to": "n3",
        "type": "decision",
        "en": "quality gate",
        "ko": "품질 관문"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "decision",
        "en": "safety gate",
        "ko": "안전 관문"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "approved experiment",
        "ko": "승인 실험"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "no shadow writes",
        "ko": "섀도 쓰기 금지"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "measured promotion",
        "ko": "측정 후 승격"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "business outcome",
        "ko": "업무 결과"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "data",
        "en": "request trace",
        "ko": "요청 추적"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "failure",
        "en": "pause / rollback",
        "ko": "일시 정지·롤백"
      },
      {
        "from": "n9",
        "to": "n6",
        "type": "failure",
        "en": "compatible fallback",
        "ko": "호환 대안"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "data",
        "en": "eventual truth",
        "ko": "나중에 확인된 정답"
      },
      {
        "from": "n11",
        "to": "n9",
        "type": "control",
        "en": "prove recovery",
        "ko": "복구 검증"
      }
    ],
    "notes": [
      {
        "en": "Canary safety and a statistically valid A/B experiment answer different questions.",
        "ko": "카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다."
      },
      {
        "en": "Distribution drift is an investigation signal; it does not by itself prove quality loss.",
        "ko": "분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다."
      },
      {
        "en": "Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.",
        "ko": "멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다."
      }
    ],
    "refs": [
      "mlops",
      "skmetrics",
      "awsdr",
      "eval",
      "owasp"
    ],
    "kind": "schematic",
    "titleEn": "What belongs in an AI release evaluation?",
    "titleKo": "AI 출시 평가에는 무엇이 포함되어야 합니까?"
  },
  {
    "id": "V6-38",
    "nodes": [
      {
        "id": "n0",
        "en": "Version manifest",
        "ko": "버전 명세",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Offline task evaluation",
        "ko": "오프라인 과제 평가",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Security / action tests",
        "ko": "보안·실행 시험",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Release decision",
        "ko": "출시 결정",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Read-only shadow",
        "ko": "읽기 전용 섀도",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Bounded canary",
        "ko": "제한된 카나리",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Production traffic",
        "ko": "운영 트래픽",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Outcome + slice metrics",
        "ko": "성과·구간 지표",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Trace + redacted logs",
        "ko": "추적·민감정보 제거 로그",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Previous compatible bundle",
        "ko": "이전 호환 묶음",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delayed verified labels",
        "ko": "지연 검증 라벨",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Restore / rollback exercise",
        "ko": "복원·롤백 훈련",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible bundle",
        "ko": "재현 묶음"
      },
      {
        "from": "n1",
        "to": "n3",
        "type": "decision",
        "en": "quality gate",
        "ko": "품질 관문"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "decision",
        "en": "safety gate",
        "ko": "안전 관문"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "approved experiment",
        "ko": "승인 실험"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "no shadow writes",
        "ko": "섀도 쓰기 금지"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "measured promotion",
        "ko": "측정 후 승격"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "business outcome",
        "ko": "업무 결과"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "data",
        "en": "request trace",
        "ko": "요청 추적"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "failure",
        "en": "pause / rollback",
        "ko": "일시 정지·롤백"
      },
      {
        "from": "n9",
        "to": "n6",
        "type": "failure",
        "en": "compatible fallback",
        "ko": "호환 대안"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "data",
        "en": "eventual truth",
        "ko": "나중에 확인된 정답"
      },
      {
        "from": "n11",
        "to": "n9",
        "type": "control",
        "en": "prove recovery",
        "ko": "복구 검증"
      }
    ],
    "notes": [
      {
        "en": "Canary safety and a statistically valid A/B experiment answer different questions.",
        "ko": "카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다."
      },
      {
        "en": "Distribution drift is an investigation signal; it does not by itself prove quality loss.",
        "ko": "분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다."
      },
      {
        "en": "Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.",
        "ko": "멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다."
      }
    ],
    "refs": [
      "mlops",
      "skmetrics",
      "awsdr",
      "eval",
      "owasp"
    ],
    "kind": "schematic",
    "titleEn": "How would you monitor quality drift after launch?",
    "titleKo": "출시 후 품질 드리프트를 어떻게 관측합니까?"
  },
  {
    "id": "V6-39",
    "nodes": [
      {
        "id": "n0",
        "en": "Version manifest",
        "ko": "버전 명세",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Offline task evaluation",
        "ko": "오프라인 과제 평가",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Security / action tests",
        "ko": "보안·실행 시험",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Release decision",
        "ko": "출시 결정",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Read-only shadow",
        "ko": "읽기 전용 섀도",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Bounded canary",
        "ko": "제한된 카나리",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Production traffic",
        "ko": "운영 트래픽",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Outcome + slice metrics",
        "ko": "성과·구간 지표",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Trace + redacted logs",
        "ko": "추적·민감정보 제거 로그",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Previous compatible bundle",
        "ko": "이전 호환 묶음",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delayed verified labels",
        "ko": "지연 검증 라벨",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Restore / rollback exercise",
        "ko": "복원·롤백 훈련",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible bundle",
        "ko": "재현 묶음"
      },
      {
        "from": "n1",
        "to": "n3",
        "type": "decision",
        "en": "quality gate",
        "ko": "품질 관문"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "decision",
        "en": "safety gate",
        "ko": "안전 관문"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "approved experiment",
        "ko": "승인 실험"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "no shadow writes",
        "ko": "섀도 쓰기 금지"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "measured promotion",
        "ko": "측정 후 승격"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "business outcome",
        "ko": "업무 결과"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "data",
        "en": "request trace",
        "ko": "요청 추적"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "failure",
        "en": "pause / rollback",
        "ko": "일시 정지·롤백"
      },
      {
        "from": "n9",
        "to": "n6",
        "type": "failure",
        "en": "compatible fallback",
        "ko": "호환 대안"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "data",
        "en": "eventual truth",
        "ko": "나중에 확인된 정답"
      },
      {
        "from": "n11",
        "to": "n9",
        "type": "control",
        "en": "prove recovery",
        "ko": "복구 검증"
      }
    ],
    "notes": [
      {
        "en": "Canary safety and a statistically valid A/B experiment answer different questions.",
        "ko": "카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다."
      },
      {
        "en": "Distribution drift is an investigation signal; it does not by itself prove quality loss.",
        "ko": "분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다."
      },
      {
        "en": "Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.",
        "ko": "멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다."
      }
    ],
    "refs": [
      "mlops",
      "skmetrics",
      "awsdr",
      "k8s",
      "eval"
    ],
    "kind": "schematic",
    "titleEn": "How would you canary and roll back an AI feature?",
    "titleKo": "AI 기능을 어떻게 카나리 배포하고 롤백합니까?"
  },
  {
    "id": "V6-40",
    "nodes": [
      {
        "id": "n0",
        "en": "Version manifest",
        "ko": "버전 명세",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Offline task evaluation",
        "ko": "오프라인 과제 평가",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Security / action tests",
        "ko": "보안·실행 시험",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Release decision",
        "ko": "출시 결정",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Read-only shadow",
        "ko": "읽기 전용 섀도",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Bounded canary",
        "ko": "제한된 카나리",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Production traffic",
        "ko": "운영 트래픽",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Outcome + slice metrics",
        "ko": "성과·구간 지표",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Trace + redacted logs",
        "ko": "추적·민감정보 제거 로그",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Previous compatible bundle",
        "ko": "이전 호환 묶음",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delayed verified labels",
        "ko": "지연 검증 라벨",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Restore / rollback exercise",
        "ko": "복원·롤백 훈련",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible bundle",
        "ko": "재현 묶음"
      },
      {
        "from": "n1",
        "to": "n3",
        "type": "decision",
        "en": "quality gate",
        "ko": "품질 관문"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "decision",
        "en": "safety gate",
        "ko": "안전 관문"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "control",
        "en": "approved experiment",
        "ko": "승인 실험"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "no shadow writes",
        "ko": "섀도 쓰기 금지"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "measured promotion",
        "ko": "측정 후 승격"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "business outcome",
        "ko": "업무 결과"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "data",
        "en": "request trace",
        "ko": "요청 추적"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "failure",
        "en": "pause / rollback",
        "ko": "일시 정지·롤백"
      },
      {
        "from": "n9",
        "to": "n6",
        "type": "failure",
        "en": "compatible fallback",
        "ko": "호환 대안"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "data",
        "en": "eventual truth",
        "ko": "나중에 확인된 정답"
      },
      {
        "from": "n11",
        "to": "n9",
        "type": "control",
        "en": "prove recovery",
        "ko": "복구 검증"
      }
    ],
    "notes": [
      {
        "en": "Canary safety and a statistically valid A/B experiment answer different questions.",
        "ko": "카나리 안전성과 통계적으로 유효한 A/B 실험은 다른 질문에 답합니다."
      },
      {
        "en": "Distribution drift is an investigation signal; it does not by itself prove quality loss.",
        "ko": "분포 변화는 조사 신호이며 그 자체로 품질 손실의 증거가 아닙니다."
      },
      {
        "en": "Multi-zone operation and backups do not prove cross-region recovery; test the customer journey.",
        "ko": "멀티존 운영·백업만으로 교차 리전 복구가 증명되지 않으며 고객 여정을 시험해야 합니다."
      }
    ],
    "refs": [
      "mlops",
      "skmetrics",
      "awsdr",
      "otel",
      "owasp"
    ],
    "kind": "schematic",
    "titleEn": "What would you trace in production AI?",
    "titleKo": "운영 AI에서 무엇을 추적하겠습니까?"
  },
  {
    "id": "V6-51",
    "nodes": [
      {
        "id": "n0",
        "en": "Authenticated goal",
        "ko": "인증된 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Scoped conversation state",
        "ko": "범위 제한 대화 상태",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model proposal",
        "ko": "모델 제안",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Typed request validation",
        "ko": "타입 요청 검증",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Policy + live invariants",
        "ko": "정책·현재 불변 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business tool service",
        "ko": "업무 도구 서비스",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Idempotent result commit",
        "ko": "멱등 결과 커밋",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Observation / response",
        "ko": "관측·응답",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Durable action identity",
        "ko": "영속 실행 ID",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Human approval gate",
        "ko": "사람 승인 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Token / step / time budget",
        "ko": "토큰·단계·시간 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Timeout reconciliation",
        "ko": "시간 초과 대조",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "tenant + session",
        "ko": "테넌트·세션"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "allowed context",
        "ko": "허용 문맥"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "proposed arguments",
        "ko": "제안 인자"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "schema valid only",
        "ko": "스키마만 유효"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "authorize execution",
        "ko": "실행 권한 검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "transaction result",
        "ko": "트랜잭션 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "durable outcome",
        "ko": "영속 결과"
      },
      {
        "from": "n7",
        "to": "n1",
        "type": "data",
        "en": "bounded next turn",
        "ko": "제한된 다음 턴"
      },
      {
        "from": "n8",
        "to": "n6",
        "type": "control",
        "en": "deduplicate",
        "ko": "중복 방지"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "high-risk approval",
        "ko": "고위험 승인"
      },
      {
        "from": "n10",
        "to": "n2",
        "type": "control",
        "en": "stop / deny",
        "ko": "중단·거부"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "failure",
        "en": "query before retry",
        "ko": "재시도 전 조회"
      }
    ],
    "notes": [
      {
        "en": "The model proposes; application and business services authorize and commit.",
        "ko": "모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다."
      },
      {
        "en": "JSON validity and prompt instructions do not grant permissions.",
        "ko": "JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다."
      },
      {
        "en": "Persist action state across crashes and reconcile uncertain commits before repeating writes.",
        "ko": "장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다."
      }
    ],
    "refs": [
      "owasp",
      "sqs"
    ],
    "kind": "schematic",
    "titleEn": "How would you defend an agent against prompt injection and unauthorized actions?",
    "titleKo": "프롬프트 인젝션과 무단 실행으로부터 에이전트를 어떻게 보호합니까?"
  },
  {
    "id": "V6-52",
    "titleEn": "How would you design a responsive voice agent that can take actions?",
    "titleKo": "업무를 실행하는 실시간 음성 에이전트를 어떻게 설계하겠습니까?",
    "nodes": [
      {
        "en": "ASR",
        "ko": "음성 인식",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Turn handling",
        "ko": "발화 제어",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Model & retrieval",
        "ko": "모델·검색",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "TTS & avatar",
        "ko": "음성·아바타",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Cancel stale output",
        "ko": "지난 출력 취소",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.",
        "ko": "CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다."
      }
    ],
    "refs": [
      "owasp"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-53",
    "titleEn": "How would you deploy AI in an air-gapped environment?",
    "titleKo": "폐쇄망에 AI를 어떻게 배포하겠습니까?",
    "nodes": [
      {
        "en": "Artifact rights",
        "ko": "아티팩트 권리",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Signed import",
        "ko": "서명 반입",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Offline cluster",
        "ko": "폐쇄망 클러스터",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Monitoring",
        "ko": "관측",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Approved patches",
        "ko": "승인 패치",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.",
        "ko": "CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다."
      }
    ],
    "refs": [
      "owasp",
      "k8s"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-54",
    "titleEn": "How would you handle PII, retention and enterprise compliance?",
    "titleKo": "개인정보·보존·기업 규정 요구를 어떻게 다룹니까?",
    "nodes": [
      {
        "en": "Data collection",
        "ko": "데이터 수집",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Model processing",
        "ko": "모델 처리",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Logging",
        "ko": "로그",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Storage",
        "ko": "저장",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Deletion controls",
        "ko": "삭제 통제",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "Connect CDNetworks security and Vivity air-gapped deployment; do not claim BEN voice ownership or compliance certification.",
        "ko": "CDNetworks 보안·Vivity 폐쇄망을 연결합니다. BEN 음성·아바타 운영 소유나 규정 인증을 주장하지 않습니다."
      }
    ],
    "refs": [
      "owasp"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-57",
    "nodes": [
      {
        "id": "n0",
        "en": "Versioned documents",
        "ko": "버전 문서",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Durable job queue",
        "ko": "영속 작업 큐",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Classify / parse",
        "ko": "분류·파싱",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Extract / model step",
        "ko": "추출·모델 단계",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Source evidence links",
        "ko": "원본 근거 연결",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Schema / rule validation",
        "ko": "스키마·규칙 검증",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Human exception review",
        "ko": "사람 예외 검토",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Business result store",
        "ko": "업무 결과 저장",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Job ID / state machine",
        "ko": "작업 ID·상태 머신",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Bounded retries / DLQ",
        "ko": "제한 재시도·DLQ",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Artifact versions",
        "ko": "아티팩트 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Latency / success traces",
        "ko": "지연·성공 추적",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "object reference",
        "ko": "객체 참조"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "claim job",
        "ko": "작업 수신"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "parsed content",
        "ko": "파싱 내용"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "claims + spans",
        "ko": "주장·원문 위치"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "proof linked",
        "ko": "근거 연결"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "uncertain / invalid",
        "ko": "불확실·오류"
      },
      {
        "from": "n5",
        "to": "n7",
        "type": "data",
        "en": "validated result",
        "ko": "검증 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "approved correction",
        "ko": "승인 수정"
      },
      {
        "from": "n8",
        "to": "n7",
        "type": "control",
        "en": "idempotent commit",
        "ko": "멱등 커밋"
      },
      {
        "from": "n9",
        "to": "n1",
        "type": "failure",
        "en": "retry policy",
        "ko": "재시도 정책"
      },
      {
        "from": "n10",
        "to": "n3",
        "type": "artifact",
        "en": "model / prompt",
        "ko": "모델·프롬프트"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "outcome",
        "ko": "결과"
      }
    ],
    "notes": [
      {
        "en": "CPU parsing, GPU inference and human review are separate capacity stages.",
        "ko": "CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다."
      },
      {
        "en": "An H100 is an optional proposed inference target, not a confirmed deployment count.",
        "ko": "H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다."
      },
      {
        "en": "Processing success is not field accuracy; acknowledge only after durable completion.",
        "ko": "처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다."
      }
    ],
    "refs": [
      "sqs",
      "mlops",
      "ben"
    ],
    "kind": "schematic",
    "titleEn": "Explain the IDP product you designed and implemented at EdenTnS.",
    "titleKo": "EdenTnS에서 설계·구현한 IDP 제품을 설명해 주세요."
  },
  {
    "id": "V6-59",
    "titleEn": "How would you organize global cross-functional delivery and escalation?",
    "titleKo": "글로벌 기능 간 전달과 escalation을 어떻게 운영합니까?",
    "nodes": [
      {
        "en": "Global owners",
        "ko": "글로벌 담당",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Structured handoff",
        "ko": "구조화 인계",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Severity",
        "ko": "심각도",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Incident owner",
        "ko": "사고 담당",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Executive alignment",
        "ko": "경영진 정렬",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Separate actual experience from proposed design. Public descriptions do not establish internal implementation.",
        "ko": "실제 경력과 일반 설계 제안을 구분해 답변하세요. 공개 자료는 내부 구현의 증명이 아닙니다."
      },
      {
        "en": "VNTG approximately 200 is the broader DT/data/IT organization; distinguish Samyang MVP from EdenTnS production.",
        "ko": "VNTG 약 200명은 DT·데이터·IT 조직 전체입니다. 삼양 MVP와 EdenTnS 운영 성과를 구분합니다."
      }
    ],
    "refs": [
      "ben"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-63",
    "nodes": [
      {
        "id": "n0",
        "en": "Authenticated goal",
        "ko": "인증된 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Scoped conversation state",
        "ko": "범위 제한 대화 상태",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model proposal",
        "ko": "모델 제안",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Typed request validation",
        "ko": "타입 요청 검증",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Policy + live invariants",
        "ko": "정책·현재 불변 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business tool service",
        "ko": "업무 도구 서비스",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Idempotent result commit",
        "ko": "멱등 결과 커밋",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Observation / response",
        "ko": "관측·응답",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Durable action identity",
        "ko": "영속 실행 ID",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Human approval gate",
        "ko": "사람 승인 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Token / step / time budget",
        "ko": "토큰·단계·시간 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Timeout reconciliation",
        "ko": "시간 초과 대조",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "tenant + session",
        "ko": "테넌트·세션"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "allowed context",
        "ko": "허용 문맥"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "proposed arguments",
        "ko": "제안 인자"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "schema valid only",
        "ko": "스키마만 유효"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "authorize execution",
        "ko": "실행 권한 검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "transaction result",
        "ko": "트랜잭션 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "durable outcome",
        "ko": "영속 결과"
      },
      {
        "from": "n7",
        "to": "n1",
        "type": "data",
        "en": "bounded next turn",
        "ko": "제한된 다음 턴"
      },
      {
        "from": "n8",
        "to": "n6",
        "type": "control",
        "en": "deduplicate",
        "ko": "중복 방지"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "high-risk approval",
        "ko": "고위험 승인"
      },
      {
        "from": "n10",
        "to": "n2",
        "type": "control",
        "en": "stop / deny",
        "ko": "중단·거부"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "failure",
        "en": "query before retry",
        "ko": "재시도 전 조회"
      }
    ],
    "notes": [
      {
        "en": "The model proposes; application and business services authorize and commit.",
        "ko": "모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다."
      },
      {
        "en": "JSON validity and prompt instructions do not grant permissions.",
        "ko": "JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다."
      },
      {
        "en": "Persist action state across crashes and reconcile uncertain commits before repeating writes.",
        "ko": "장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다."
      }
    ],
    "refs": [
      "owasp",
      "sqs"
    ],
    "kind": "schematic",
    "titleEn": "How would you draw an agent tool-calling loop?",
    "titleKo": "에이전트 도구 호출 루프를 어떻게 그리겠습니까?"
  },
  {
    "id": "V6-64",
    "titleEn": "How would you evaluate a multi-agent design against one agent?",
    "titleKo": "멀티에이전트를 단일 에이전트와 어떻게 비교합니까?",
    "nodes": [
      {
        "en": "Single-agent baseline",
        "ko": "단일 에이전트 기준",
        "id": "n0",
        "x": 50,
        "y": 150
      },
      {
        "en": "Role boundaries",
        "ko": "역할 경계",
        "id": "n1",
        "x": 340,
        "y": 150
      },
      {
        "en": "Multi-agent candidate",
        "ko": "멀티에이전트 후보",
        "id": "n2",
        "x": 630,
        "y": 150
      },
      {
        "en": "Cost & completion",
        "ko": "비용·완료율",
        "id": "n3",
        "x": 920,
        "y": 150
      },
      {
        "en": "Measured choice",
        "ko": "측정 후 선택",
        "id": "n4",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Acceptance evidence",
        "ko": "수용 기준의 증거",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Failure / rollback decision",
        "ko": "실패·롤백 판단",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Owner + boundary review",
        "ko": "담당자·경계 검토",
        "x": 920,
        "y": 340
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n0",
        "to": "n4",
        "type": "decision",
        "en": "review",
        "ko": "검토"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "decision",
        "en": "verify",
        "ko": "검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "gate unmet",
        "ko": "기준 미달"
      },
      {
        "from": "n7",
        "to": "n5",
        "type": "control",
        "en": "accountability",
        "ko": "담당 확인"
      }
    ],
    "notes": [
      {
        "en": "Decision map, not a runtime request path: explain these dimensions and their trade-offs.",
        "ko": "런타임 요청 경로가 아닌 판단 지도입니다. 각 관점과 절충을 설명하세요."
      },
      {
        "en": "Illustrative design, not BEN internal architecture or a claim of previously using every tool.",
        "ko": "예시 설계이며 BEN 내부 구조나 모든 도구의 과거 사용 이력을 뜻하지 않습니다."
      },
      {
        "en": "Use the supplied resume for actual experience; distinguish the architecture proposed here from unconfirmed tool adoption.",
        "ko": "EdenTnS의 멀티에이전트 거버넌스는 진행 중인 프로젝트와 완료된 시스템의 범위를 구분해 설명하세요."
      }
    ],
    "refs": [
      "eval",
      "owasp"
    ],
    "kind": "decision"
  },
  {
    "id": "V6-65",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights-cleared data",
        "ko": "권리 확인 데이터",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Dedup + group split",
        "ko": "중복 제거·그룹 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Chat template / masks",
        "ko": "채팅 템플릿·마스크",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Training job",
        "ko": "학습 작업",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned checkpoint",
        "ko": "버전 체크포인트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Held-out evaluation",
        "ko": "미사용 평가",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Approval / registry",
        "ko": "승인·레지스트리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Serving rollout",
        "ko": "서빙 배포",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Dataset / code manifest",
        "ko": "데이터·코드 명세",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / cache policy",
        "ko": "재시도·캐시 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Previous known-good",
        "ko": "이전 검증 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Production feedback",
        "ko": "운영 피드백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "provenance",
        "ko": "출처"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "train split only",
        "ko": "학습 분리만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "token batches",
        "ko": "토큰 배치"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "checkpoint",
        "ko": "체크포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "decision",
        "en": "quality / safety gate",
        "ko": "품질·안전 관문"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "explicit promotion",
        "ko": "명시적 승격"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n9",
        "to": "n3",
        "type": "control",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "failure",
        "en": "rollback route",
        "ko": "롤백 경로"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "observations",
        "ko": "관측 결과"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "verify before reuse",
        "ko": "재사용 전 검증"
      }
    ],
    "notes": [
      {
        "en": "A finished job or registry entry is not automatic permission to serve traffic.",
        "ko": "작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다."
      },
      {
        "en": "Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.",
        "ko": "최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다."
      },
      {
        "en": "Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.",
        "ko": "Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다."
      }
    ],
    "refs": [
      "sft",
      "mlops",
      "gcptrain",
      "yolo-metrics"
    ],
    "original": {
      "title": "Google Cloud · official MLOps CT diagram",
      "page": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "image": "https://docs.cloud.google.com/static/architecture/images/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning-3-ml-automation-ct.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you draw a trustworthy ML training lifecycle?",
    "titleKo": "신뢰할 수 있는 ML 학습 생애주기를 어떻게 그립니까?"
  },
  {
    "id": "V6-66",
    "nodes": [
      {
        "id": "n0",
        "en": "Held-out labeled cases",
        "ko": "미사용 라벨 사례",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Prediction scores",
        "ko": "예측 점수",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Threshold choice",
        "ko": "임계값 선택",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Predicted positive",
        "ko": "양성 예측",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "True positive TP",
        "ko": "진양성 TP",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "False positive FP",
        "ko": "위양성 FP",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "False negative FN",
        "ko": "위음성 FN",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "True negative TN",
        "ko": "진음성 TN",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Precision = TP/(TP+FP)",
        "ko": "정밀도 = TP/(TP+FP)",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Recall = TP/(TP+FN)",
        "ko": "재현율 = TP/(TP+FN)",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Calibration check",
        "ko": "확률 보정 검사",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Cost + human review band",
        "ko": "비용·사람 검토 구간",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "fixed test population",
        "ko": "고정 평가 모집단"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "score distribution",
        "ko": "점수 분포"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "decision",
        "en": "operating threshold",
        "ko": "운영 임계값"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "decision",
        "en": "actual positive",
        "ko": "실제 양성"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "failure",
        "en": "actual negative",
        "ko": "실제 음성"
      },
      {
        "from": "n2",
        "to": "n6",
        "type": "failure",
        "en": "missed positive",
        "ko": "놓친 양성"
      },
      {
        "from": "n2",
        "to": "n7",
        "type": "decision",
        "en": "correct negative",
        "ko": "올바른 음성"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "data",
        "en": "true positives",
        "ko": "진양성"
      },
      {
        "from": "n5",
        "to": "n8",
        "type": "data",
        "en": "false positives",
        "ko": "위양성"
      },
      {
        "from": "n4",
        "to": "n9",
        "type": "data",
        "en": "true positives",
        "ko": "진양성"
      },
      {
        "from": "n6",
        "to": "n9",
        "type": "data",
        "en": "false negatives",
        "ko": "위음성"
      },
      {
        "from": "n1",
        "to": "n10",
        "type": "decision",
        "en": "probability reliability",
        "ko": "확률 신뢰성"
      },
      {
        "from": "n11",
        "to": "n2",
        "type": "control",
        "en": "asymmetric risk",
        "ko": "비대칭 위험"
      }
    ],
    "notes": [
      {
        "en": "Accuracy = (TP+TN)/N can hide failure on rare cases; inspect prevalence and slices.",
        "ko": "정확도는 희귀 사례 실패를 숨길 수 있으므로 발생 비율·구간을 봅니다."
      },
      {
        "en": "Precision, recall and calibration answer different questions. Threshold choice changes operating behavior.",
        "ko": "정밀도·재현율·확률 보정은 다른 질문이며 임계값은 운영 동작을 바꿉니다."
      },
      {
        "en": "The arrows organize metric dependencies; counts are not generated as sequential processing stages.",
        "ko": "화살표는 지표 의존성이고 건수를 순서대로 생성하는 처리 단계가 아닙니다."
      }
    ],
    "refs": [
      "skmetrics",
      "yolo-metrics"
    ],
    "kind": "schematic",
    "titleEn": "How would you choose a classifier threshold under asymmetric costs?",
    "titleKo": "오류 비용이 다른 분류기의 임계값을 어떻게 정합니까?"
  },
  {
    "id": "V6-67",
    "nodes": [
      {
        "id": "n0",
        "en": "Client / load balancer",
        "ko": "클라이언트·LB",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Ingress / Gateway controller",
        "ko": "인입·Gateway 컨트롤러",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Service endpoint routing",
        "ko": "Service 엔드포인트 전달",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Ready inference Pods",
        "ko": "준비된 추론 Pod",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "API server",
        "ko": "API 서버",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "etcd cluster state",
        "ko": "etcd 클러스터 상태",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Controllers / Deployment",
        "ko": "컨트롤러·Deployment",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Scheduler",
        "ko": "스케줄러",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Node kubelet / runtime",
        "ko": "노드 kubelet·런타임",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "GPU device plugin",
        "ko": "GPU 디바이스 플러그인",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "HPA / node autoscaler",
        "ko": "HPA·노드 오토스케일러",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Queue / readiness metrics",
        "ko": "큐·준비 상태 지표",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "TLS request",
        "ko": "TLS 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "routing",
        "ko": "라우팅"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "ready endpoint",
        "ko": "준비된 엔드포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "cluster state",
        "ko": "클러스터 상태"
      },
      {
        "from": "n6",
        "to": "n4",
        "type": "control",
        "en": "reconcile objects",
        "ko": "객체 조정"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "bind Pod to node",
        "ko": "Pod 노드 할당"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "control",
        "en": "assigned Pod spec",
        "ko": "할당된 Pod 명세"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "start / observe",
        "ko": "시작·관측"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "device resources",
        "ko": "디바이스 자원"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "replicas / capacity",
        "ko": "복제본·용량"
      },
      {
        "from": "n11",
        "to": "n10",
        "type": "control",
        "en": "configured metrics",
        "ko": "설정된 지표"
      },
      {
        "from": "n3",
        "to": "n11",
        "type": "data",
        "en": "health / load",
        "ko": "상태·부하"
      }
    ],
    "notes": [
      {
        "en": "Solid arrows are an illustrative request path; dashed arrows are control operations.",
        "ko": "실선은 예시 요청 경로이고 점선은 제어 동작입니다."
      },
      {
        "en": "Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.",
        "ko": "Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다."
      },
      {
        "en": "Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.",
        "ko": "Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다."
      },
      {
        "en": "PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.",
        "ko": "PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다."
      }
    ],
    "refs": [
      "k8sarch",
      "k8sservice",
      "hpa",
      "k8sdisrupt",
      "k8s",
      "k8s-service"
    ],
    "original": {
      "title": "Kubernetes · official cluster diagram",
      "page": "https://kubernetes.io/docs/concepts/architecture/",
      "image": "https://kubernetes.io/images/docs/kubernetes-cluster-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you whiteboard a Kubernetes inference deployment?",
    "titleKo": "Kubernetes 추론 배포를 화이트보드에 어떻게 그립니까?"
  },
  {
    "id": "V6-68",
    "nodes": [
      {
        "id": "n0",
        "en": "Client / load balancer",
        "ko": "클라이언트·LB",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Ingress / Gateway controller",
        "ko": "인입·Gateway 컨트롤러",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Service endpoint routing",
        "ko": "Service 엔드포인트 전달",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Ready inference Pods",
        "ko": "준비된 추론 Pod",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "API server",
        "ko": "API 서버",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "etcd cluster state",
        "ko": "etcd 클러스터 상태",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Controllers / Deployment",
        "ko": "컨트롤러·Deployment",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Scheduler",
        "ko": "스케줄러",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Node kubelet / runtime",
        "ko": "노드 kubelet·런타임",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "GPU device plugin",
        "ko": "GPU 디바이스 플러그인",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "HPA / node autoscaler",
        "ko": "HPA·노드 오토스케일러",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Queue / readiness metrics",
        "ko": "큐·준비 상태 지표",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "TLS request",
        "ko": "TLS 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "routing",
        "ko": "라우팅"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "ready endpoint",
        "ko": "준비된 엔드포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "cluster state",
        "ko": "클러스터 상태"
      },
      {
        "from": "n6",
        "to": "n4",
        "type": "control",
        "en": "reconcile objects",
        "ko": "객체 조정"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "bind Pod to node",
        "ko": "Pod 노드 할당"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "control",
        "en": "assigned Pod spec",
        "ko": "할당된 Pod 명세"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "start / observe",
        "ko": "시작·관측"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "device resources",
        "ko": "디바이스 자원"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "replicas / capacity",
        "ko": "복제본·용량"
      },
      {
        "from": "n11",
        "to": "n10",
        "type": "control",
        "en": "configured metrics",
        "ko": "설정된 지표"
      },
      {
        "from": "n3",
        "to": "n11",
        "type": "data",
        "en": "health / load",
        "ko": "상태·부하"
      }
    ],
    "notes": [
      {
        "en": "Solid arrows are an illustrative request path; dashed arrows are control operations.",
        "ko": "실선은 예시 요청 경로이고 점선은 제어 동작입니다."
      },
      {
        "en": "Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.",
        "ko": "Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다."
      },
      {
        "en": "Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.",
        "ko": "Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다."
      },
      {
        "en": "PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.",
        "ko": "PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다."
      }
    ],
    "refs": [
      "k8sarch",
      "k8sservice",
      "hpa",
      "k8sdisrupt",
      "k8s",
      "otel"
    ],
    "original": {
      "title": "Kubernetes · official cluster diagram",
      "page": "https://kubernetes.io/docs/concepts/architecture/",
      "image": "https://kubernetes.io/images/docs/kubernetes-cluster-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you diagnose a failed Kubernetes rollout?",
    "titleKo": "Kubernetes 롤아웃 실패를 어떻게 진단합니까?"
  },
  {
    "id": "V6-69",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights-cleared data",
        "ko": "권리 확인 데이터",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Dedup + group split",
        "ko": "중복 제거·그룹 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Chat template / masks",
        "ko": "채팅 템플릿·마스크",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Training job",
        "ko": "학습 작업",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned checkpoint",
        "ko": "버전 체크포인트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Held-out evaluation",
        "ko": "미사용 평가",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Approval / registry",
        "ko": "승인·레지스트리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Serving rollout",
        "ko": "서빙 배포",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Dataset / code manifest",
        "ko": "데이터·코드 명세",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / cache policy",
        "ko": "재시도·캐시 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Previous known-good",
        "ko": "이전 검증 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Production feedback",
        "ko": "운영 피드백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "provenance",
        "ko": "출처"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "train split only",
        "ko": "학습 분리만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "token batches",
        "ko": "토큰 배치"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "checkpoint",
        "ko": "체크포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "decision",
        "en": "quality / safety gate",
        "ko": "품질·안전 관문"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "explicit promotion",
        "ko": "명시적 승격"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n9",
        "to": "n3",
        "type": "control",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "failure",
        "en": "rollback route",
        "ko": "롤백 경로"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "observations",
        "ko": "관측 결과"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "verify before reuse",
        "ko": "재사용 전 검증"
      }
    ],
    "notes": [
      {
        "en": "A finished job or registry entry is not automatic permission to serve traffic.",
        "ko": "작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다."
      },
      {
        "en": "Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.",
        "ko": "최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다."
      },
      {
        "en": "Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.",
        "ko": "Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다."
      }
    ],
    "refs": [
      "sft",
      "mlops",
      "gcptrain",
      "kubeflow",
      "kubeflow-trainer"
    ],
    "original": {
      "title": "Google Cloud · official MLOps CT diagram",
      "page": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "image": "https://docs.cloud.google.com/static/architecture/images/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning-3-ml-automation-ct.svg"
    },
    "kind": "schematic",
    "titleEn": "What would Kubeflow add to a Kubernetes ML platform?",
    "titleKo": "Kubernetes ML 플랫폼에 Kubeflow가 무엇을 더합니까?"
  },
  {
    "id": "V6-70",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights-cleared data",
        "ko": "권리 확인 데이터",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Dedup + group split",
        "ko": "중복 제거·그룹 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Chat template / masks",
        "ko": "채팅 템플릿·마스크",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Training job",
        "ko": "학습 작업",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned checkpoint",
        "ko": "버전 체크포인트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Held-out evaluation",
        "ko": "미사용 평가",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Approval / registry",
        "ko": "승인·레지스트리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Serving rollout",
        "ko": "서빙 배포",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Dataset / code manifest",
        "ko": "데이터·코드 명세",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / cache policy",
        "ko": "재시도·캐시 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Previous known-good",
        "ko": "이전 검증 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Production feedback",
        "ko": "운영 피드백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "provenance",
        "ko": "출처"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "train split only",
        "ko": "학습 분리만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "token batches",
        "ko": "토큰 배치"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "checkpoint",
        "ko": "체크포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "decision",
        "en": "quality / safety gate",
        "ko": "품질·안전 관문"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "explicit promotion",
        "ko": "명시적 승격"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n9",
        "to": "n3",
        "type": "control",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "failure",
        "en": "rollback route",
        "ko": "롤백 경로"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "observations",
        "ko": "관측 결과"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "verify before reuse",
        "ko": "재사용 전 검증"
      }
    ],
    "notes": [
      {
        "en": "A finished job or registry entry is not automatic permission to serve traffic.",
        "ko": "작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다."
      },
      {
        "en": "Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.",
        "ko": "최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다."
      },
      {
        "en": "Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.",
        "ko": "Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다."
      }
    ],
    "refs": [
      "sft",
      "mlops",
      "gcptrain",
      "kubeflow",
      "kubeflow-trainer"
    ],
    "original": {
      "title": "Google Cloud · official MLOps CT diagram",
      "page": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "image": "https://docs.cloud.google.com/static/architecture/images/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning-3-ml-automation-ct.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you handle retries, caching and promotion in an ML pipeline?",
    "titleKo": "ML 파이프라인의 재시도·캐싱·승격을 어떻게 다룹니까?"
  },
  {
    "id": "V6-71",
    "nodes": [
      {
        "id": "n0",
        "en": "Site / capture session",
        "ko": "현장·촬영 세션",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Image stitching",
        "ko": "영상 스티칭",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model input transform",
        "ko": "모델 입력 변환",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "YOLO task model",
        "ko": "YOLO 과제 모델",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Boxes + classes + scores",
        "ko": "상자·클래스·점수",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Instance masks option",
        "ko": "인스턴스 마스크 선택",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Task-specific postprocess",
        "ko": "과제별 후처리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Count / shape decision",
        "ko": "개수·형상 판단",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Occlusion / stitch errors",
        "ko": "가림·스티칭 오류",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Human exception review",
        "ko": "사람 예외 검토",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Held-out site evaluation",
        "ko": "미사용 현장 평가",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "End-to-end assessment time",
        "ko": "전체 평가 소요 시간",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "source images",
        "ko": "원본 영상"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "stitched input",
        "ko": "결합 입력"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "normalized tensor",
        "ko": "정규화 텐서"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "detection output",
        "ko": "탐지 출력"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "data",
        "en": "segmentation model only",
        "ko": "분할 모델인 경우"
      },
      {
        "from": "n4",
        "to": "n6",
        "type": "data",
        "en": "version-specific rules",
        "ko": "버전별 규칙"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "masks",
        "ko": "마스크"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "decision evidence",
        "ko": "판단 근거"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "failure",
        "en": "uncertain cases",
        "ko": "불확실 사례"
      },
      {
        "from": "n7",
        "to": "n10",
        "type": "decision",
        "en": "precision recall IoU",
        "ko": "정밀도·재현율·IoU"
      },
      {
        "from": "n9",
        "to": "n7",
        "type": "control",
        "en": "approved correction",
        "ko": "승인 교정"
      },
      {
        "from": "n0",
        "to": "n11",
        "type": "control",
        "en": "measure entire workflow",
        "ko": "전체 업무 시간 측정"
      }
    ],
    "notes": [
      {
        "en": "Not every YOLO version or task requires the same postprocessing or NMS.",
        "ko": "YOLO 버전·과제마다 후처리·NMS가 같지는 않습니다."
      },
      {
        "en": "95% inspection decision accuracy is not mAP; ≤3 min assessment is not GPU-only latency.",
        "ko": "검사 판단 정확도 95%는 mAP가 아니며 3분 이내 평가 시간은 GPU 추론 시간만이 아닙니다."
      },
      {
        "en": "Split by site or session to avoid adjacent-frame leakage.",
        "ko": "인접 프레임 누출을 막기 위해 현장·세션별로 분리합니다."
      }
    ],
    "refs": [
      "yolo-detect",
      "yolo-segment",
      "yolo-metrics"
    ],
    "kind": "schematic",
    "titleEn": "How would you explain YOLO detection and instance segmentation?",
    "titleKo": "YOLO의 객체 탐지와 인스턴스 분할을 어떻게 설명합니까?"
  },
  {
    "id": "V6-72",
    "nodes": [
      {
        "id": "n0",
        "en": "Site / capture session",
        "ko": "현장·촬영 세션",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Image stitching",
        "ko": "영상 스티칭",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model input transform",
        "ko": "모델 입력 변환",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "YOLO task model",
        "ko": "YOLO 과제 모델",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Boxes + classes + scores",
        "ko": "상자·클래스·점수",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Instance masks option",
        "ko": "인스턴스 마스크 선택",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Task-specific postprocess",
        "ko": "과제별 후처리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Count / shape decision",
        "ko": "개수·형상 판단",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Occlusion / stitch errors",
        "ko": "가림·스티칭 오류",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Human exception review",
        "ko": "사람 예외 검토",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Held-out site evaluation",
        "ko": "미사용 현장 평가",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "End-to-end assessment time",
        "ko": "전체 평가 소요 시간",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "source images",
        "ko": "원본 영상"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "stitched input",
        "ko": "결합 입력"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "normalized tensor",
        "ko": "정규화 텐서"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "detection output",
        "ko": "탐지 출력"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "data",
        "en": "segmentation model only",
        "ko": "분할 모델인 경우"
      },
      {
        "from": "n4",
        "to": "n6",
        "type": "data",
        "en": "version-specific rules",
        "ko": "버전별 규칙"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "masks",
        "ko": "마스크"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "decision evidence",
        "ko": "판단 근거"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "failure",
        "en": "uncertain cases",
        "ko": "불확실 사례"
      },
      {
        "from": "n7",
        "to": "n10",
        "type": "decision",
        "en": "precision recall IoU",
        "ko": "정밀도·재현율·IoU"
      },
      {
        "from": "n9",
        "to": "n7",
        "type": "control",
        "en": "approved correction",
        "ko": "승인 교정"
      },
      {
        "from": "n0",
        "to": "n11",
        "type": "control",
        "en": "measure entire workflow",
        "ko": "전체 업무 시간 측정"
      }
    ],
    "notes": [
      {
        "en": "Not every YOLO version or task requires the same postprocessing or NMS.",
        "ko": "YOLO 버전·과제마다 후처리·NMS가 같지는 않습니다."
      },
      {
        "en": "95% inspection decision accuracy is not mAP; ≤3 min assessment is not GPU-only latency.",
        "ko": "검사 판단 정확도 95%는 mAP가 아니며 3분 이내 평가 시간은 GPU 추론 시간만이 아닙니다."
      },
      {
        "en": "Split by site or session to avoid adjacent-frame leakage.",
        "ko": "인접 프레임 누출을 막기 위해 현장·세션별로 분리합니다."
      }
    ],
    "refs": [
      "yolo-detect",
      "yolo-segment",
      "yolo-metrics"
    ],
    "kind": "schematic",
    "titleEn": "How would you evaluate and deploy a shipyard vision model?",
    "titleKo": "조선소 비전 모델을 어떻게 평가하고 배포합니까?"
  },
  {
    "id": "V6-75",
    "nodes": [
      {
        "id": "n0",
        "en": "Authenticated goal",
        "ko": "인증된 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Scoped conversation state",
        "ko": "범위 제한 대화 상태",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model proposal",
        "ko": "모델 제안",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Typed request validation",
        "ko": "타입 요청 검증",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Policy + live invariants",
        "ko": "정책·현재 불변 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business tool service",
        "ko": "업무 도구 서비스",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Idempotent result commit",
        "ko": "멱등 결과 커밋",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Observation / response",
        "ko": "관측·응답",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Durable action identity",
        "ko": "영속 실행 ID",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Human approval gate",
        "ko": "사람 승인 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Token / step / time budget",
        "ko": "토큰·단계·시간 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Timeout reconciliation",
        "ko": "시간 초과 대조",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "tenant + session",
        "ko": "테넌트·세션"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "allowed context",
        "ko": "허용 문맥"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "proposed arguments",
        "ko": "제안 인자"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "schema valid only",
        "ko": "스키마만 유효"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "authorize execution",
        "ko": "실행 권한 검증"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "transaction result",
        "ko": "트랜잭션 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "durable outcome",
        "ko": "영속 결과"
      },
      {
        "from": "n7",
        "to": "n1",
        "type": "data",
        "en": "bounded next turn",
        "ko": "제한된 다음 턴"
      },
      {
        "from": "n8",
        "to": "n6",
        "type": "control",
        "en": "deduplicate",
        "ko": "중복 방지"
      },
      {
        "from": "n9",
        "to": "n5",
        "type": "control",
        "en": "high-risk approval",
        "ko": "고위험 승인"
      },
      {
        "from": "n10",
        "to": "n2",
        "type": "control",
        "en": "stop / deny",
        "ko": "중단·거부"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "failure",
        "en": "query before retry",
        "ko": "재시도 전 조회"
      }
    ],
    "notes": [
      {
        "en": "The model proposes; application and business services authorize and commit.",
        "ko": "모델은 제안하고 애플리케이션·업무 서비스가 승인·커밋합니다."
      },
      {
        "en": "JSON validity and prompt instructions do not grant permissions.",
        "ko": "JSON 유효성·프롬프트 지시가 권한을 부여하지 않습니다."
      },
      {
        "en": "Persist action state across crashes and reconcile uncertain commits before repeating writes.",
        "ko": "장애 후 실행 상태를 보존하고 불확실한 커밋은 쓰기 반복 전에 대조합니다."
      }
    ],
    "refs": [
      "owasp",
      "sqs"
    ],
    "kind": "schematic",
    "titleEn": "How would you safely turn structured LLM output into a business action?",
    "titleKo": "구조화된 LLM 출력을 어떻게 안전한 업무 실행으로 연결하겠습니까?"
  },
  {
    "id": "V6-77",
    "nodes": [
      {
        "id": "n0",
        "en": "Held-out labeled cases",
        "ko": "미사용 라벨 사례",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Prediction scores",
        "ko": "예측 점수",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Threshold choice",
        "ko": "임계값 선택",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Predicted positive",
        "ko": "양성 예측",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "True positive TP",
        "ko": "진양성 TP",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "False positive FP",
        "ko": "위양성 FP",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "False negative FN",
        "ko": "위음성 FN",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "True negative TN",
        "ko": "진음성 TN",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Precision = TP/(TP+FP)",
        "ko": "정밀도 = TP/(TP+FP)",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Recall = TP/(TP+FN)",
        "ko": "재현율 = TP/(TP+FN)",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Calibration check",
        "ko": "확률 보정 검사",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Cost + human review band",
        "ko": "비용·사람 검토 구간",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "fixed test population",
        "ko": "고정 평가 모집단"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "score distribution",
        "ko": "점수 분포"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "decision",
        "en": "operating threshold",
        "ko": "운영 임계값"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "decision",
        "en": "actual positive",
        "ko": "실제 양성"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "failure",
        "en": "actual negative",
        "ko": "실제 음성"
      },
      {
        "from": "n2",
        "to": "n6",
        "type": "failure",
        "en": "missed positive",
        "ko": "놓친 양성"
      },
      {
        "from": "n2",
        "to": "n7",
        "type": "decision",
        "en": "correct negative",
        "ko": "올바른 음성"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "data",
        "en": "true positives",
        "ko": "진양성"
      },
      {
        "from": "n5",
        "to": "n8",
        "type": "data",
        "en": "false positives",
        "ko": "위양성"
      },
      {
        "from": "n4",
        "to": "n9",
        "type": "data",
        "en": "true positives",
        "ko": "진양성"
      },
      {
        "from": "n6",
        "to": "n9",
        "type": "data",
        "en": "false negatives",
        "ko": "위음성"
      },
      {
        "from": "n1",
        "to": "n10",
        "type": "decision",
        "en": "probability reliability",
        "ko": "확률 신뢰성"
      },
      {
        "from": "n11",
        "to": "n2",
        "type": "control",
        "en": "asymmetric risk",
        "ko": "비대칭 위험"
      }
    ],
    "notes": [
      {
        "en": "Accuracy = (TP+TN)/N can hide failure on rare cases; inspect prevalence and slices.",
        "ko": "정확도는 희귀 사례 실패를 숨길 수 있으므로 발생 비율·구간을 봅니다."
      },
      {
        "en": "Precision, recall and calibration answer different questions. Threshold choice changes operating behavior.",
        "ko": "정밀도·재현율·확률 보정은 다른 질문이며 임계값은 운영 동작을 바꿉니다."
      },
      {
        "en": "The arrows organize metric dependencies; counts are not generated as sequential processing stages.",
        "ko": "화살표는 지표 의존성이고 건수를 순서대로 생성하는 처리 단계가 아닙니다."
      }
    ],
    "refs": [
      "skmetrics"
    ],
    "kind": "schematic",
    "titleEn": "How would you evaluate a rare-event ML classifier in an AI workflow?",
    "titleKo": "AI 업무 흐름에서 희귀 이벤트 분류기를 어떻게 평가하겠습니까?"
  },
  {
    "id": "V6-78",
    "nodes": [
      {
        "id": "n0",
        "en": "Event-time records",
        "ko": "이벤트 시각 기록",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Availability-time filter",
        "ko": "이용 가능 시각 필터",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Point-in-time join",
        "ko": "시점 조인",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Offline training set",
        "ko": "오프라인 학습 세트",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Shared feature definition",
        "ko": "공통 피처 정의",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Online latest values",
        "ko": "온라인 최신 값",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Live prediction",
        "ko": "실시간 예측",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Versioned prediction log",
        "ko": "버전 예측 로그",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Later labels",
        "ko": "뒤에 도착한 라벨",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Calibration / thresholds",
        "ko": "보정·임계값",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Cost + review capacity",
        "ko": "비용·검토 역량",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Decision outcome",
        "ko": "판단 결과",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "event / ingestion time",
        "ko": "이벤트·수집 시각"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "known-at cutoff",
        "ko": "이용 가능 시점"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "historical values",
        "ko": "이력 값"
      },
      {
        "from": "n4",
        "to": "n2",
        "type": "control",
        "en": "equivalent transforms",
        "ko": "동등 변환"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "equivalent transforms",
        "ko": "동등 변환"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "fresh values",
        "ko": "신선한 값"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "artifact",
        "en": "model + feature versions",
        "ko": "모델·피처 버전"
      },
      {
        "from": "n8",
        "to": "n7",
        "type": "data",
        "en": "join by prediction ID",
        "ko": "예측 ID 조인"
      },
      {
        "from": "n7",
        "to": "n9",
        "type": "data",
        "en": "held-out predictions",
        "ko": "미사용 예측"
      },
      {
        "from": "n10",
        "to": "n9",
        "type": "control",
        "en": "asymmetric costs",
        "ko": "비대칭 비용"
      },
      {
        "from": "n9",
        "to": "n11",
        "type": "decision",
        "en": "operating point",
        "ko": "운영 임계점"
      }
    ],
    "notes": [
      {
        "en": "Latest online values must not be joined into a historical training example indiscriminately.",
        "ko": "온라인 최신 값을 과거 학습 예제에 무분별하게 조인하면 안 됩니다."
      },
      {
        "en": "Calibration and business threshold choice are separate from ranking metrics.",
        "ko": "확률 보정·업무 임계값 선택은 순위 지표와 별도입니다."
      }
    ],
    "refs": [
      "featurestore",
      "skmetrics"
    ],
    "original": {
      "title": "AWS · official Feature Store diagram",
      "page": "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html",
      "image": "https://docs.aws.amazon.com/images/sagemaker/latest/dg/images/feature-store/feature-store-overview.png"
    },
    "kind": "schematic",
    "titleEn": "How do you prevent training-serving skew and future-data leakage?",
    "titleKo": "학습-서빙 불일치와 미래 데이터 누출을 어떻게 막겠습니까?"
  },
  {
    "id": "V6-79",
    "nodes": [
      {
        "id": "n0",
        "en": "Live features / schema",
        "ko": "실시간 피처·스키마",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Prediction + version log",
        "ko": "예측·버전 로그",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Input / score drift",
        "ko": "입력·점수 드리프트",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Operational alarms",
        "ko": "운영 경보",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Delayed labels",
        "ko": "지연 라벨",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Join by prediction ID",
        "ko": "예측 ID 조인",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Mature evaluation window",
        "ko": "관측 완료 기간",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Quality by risk slice",
        "ko": "위험 구간별 품질",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Verified feedback set",
        "ko": "검증 피드백 세트",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Candidate retraining",
        "ko": "후보 재학습",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Held-out release gate",
        "ko": "미사용 출시 관문",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Continue / restrict / rollback",
        "ko": "유지·제한·롤백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "live request",
        "ko": "실시간 요청"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "data",
        "en": "distribution",
        "ko": "분포"
      },
      {
        "from": "n1",
        "to": "n3",
        "type": "data",
        "en": "latency / errors",
        "ko": "지연·오류"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "labels arrive later",
        "ko": "늦게 오는 라벨"
      },
      {
        "from": "n1",
        "to": "n5",
        "type": "artifact",
        "en": "immutable prediction",
        "ko": "불변 예측"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "complete cohorts",
        "ko": "관측 완료 집단"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "decision",
        "en": "task outcomes",
        "ko": "과제 결과"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "data",
        "en": "verified examples",
        "ko": "검증 예제"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "artifact",
        "en": "training candidates",
        "ko": "학습 후보"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "decision",
        "en": "independent evaluation",
        "ko": "독립 평가"
      },
      {
        "from": "n2",
        "to": "n11",
        "type": "decision",
        "en": "investigate, not proof",
        "ko": "조사 신호·증거 아님"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "decision",
        "en": "measured risk",
        "ko": "측정한 위험"
      }
    ],
    "notes": [
      {
        "en": "Drift is a proxy signal, not labeled accuracy. Do not auto-retrain on every alert.",
        "ko": "드리프트는 대리 신호이지 라벨 정확도가 아니며 모든 경보에 자동 재학습하지 않습니다."
      },
      {
        "en": "Handle delayed or missing labels before comparing quality windows.",
        "ko": "품질 기간을 비교하기 전에 라벨 지연·누락을 다룹니다."
      }
    ],
    "refs": [
      "mlops",
      "skmetrics"
    ],
    "kind": "schematic",
    "titleEn": "How would you monitor ML quality when labels arrive weeks later?",
    "titleKo": "정답 라벨이 몇 주 뒤에 도착하면 ML 품질을 어떻게 관측하겠습니까?"
  },
  {
    "id": "V6-80",
    "nodes": [
      {
        "id": "n0",
        "en": "Offline safety gate",
        "ko": "오프라인 안전 관문",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Tenant / account unit",
        "ko": "테넌트·계정 단위",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Stable random assignment",
        "ko": "안정적 무작위 배정",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Exposure + version log",
        "ko": "노출·버전 로그",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Control workflow",
        "ko": "대조군 업무",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Candidate workflow",
        "ko": "후보군 업무",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Primary customer outcome",
        "ko": "주요 고객 성과",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Cost / latency guardrails",
        "ko": "비용·지연 보호 지표",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Power / sample plan",
        "ko": "검정력·표본 계획",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Pre-agreed stopping rule",
        "ko": "사전 중단 규칙",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Contamination checks",
        "ko": "실험 오염 검사",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Ship / continue / reject",
        "ko": "출시·지속·거부",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n2",
        "type": "control",
        "en": "permission to experiment",
        "ko": "실험 허용"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "stable unit identity",
        "ko": "안정 단위 ID"
      },
      {
        "from": "n2",
        "to": "n4",
        "type": "control",
        "en": "control assignment",
        "ko": "대조 배정"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "control",
        "en": "candidate assignment",
        "ko": "후보 배정"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "assignment record",
        "ko": "배정 기록"
      },
      {
        "from": "n4",
        "to": "n6",
        "type": "data",
        "en": "observed outcomes",
        "ko": "관측 성과"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "observed outcomes",
        "ko": "관측 성과"
      },
      {
        "from": "n5",
        "to": "n7",
        "type": "data",
        "en": "guardrails",
        "ko": "보호 지표"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "control",
        "en": "valid design",
        "ko": "유효한 설계"
      },
      {
        "from": "n9",
        "to": "n11",
        "type": "decision",
        "en": "stopping criterion",
        "ko": "중단 기준"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "decision",
        "en": "validity check",
        "ko": "타당성 검사"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "decision",
        "en": "effect + uncertainty",
        "ko": "효과·불확실성"
      }
    ],
    "notes": [
      {
        "en": "Canary rollout safety is not a substitute for a properly randomized experiment.",
        "ko": "카나리 배포 안전성은 적절한 무작위 실험을 대체하지 않습니다."
      },
      {
        "en": "Avoid repeatedly checking ordinary significance and stopping only at a favorable moment.",
        "ko": "일반 유의성을 반복 확인하다 유리한 순간에만 중단하지 않습니다."
      }
    ],
    "refs": [
      "mlops"
    ],
    "kind": "schematic",
    "titleEn": "How would you run an online experiment for an enterprise AI feature?",
    "titleKo": "기업용 AI 기능의 온라인 실험을 어떻게 설계하겠습니까?"
  },
  {
    "id": "V6-88",
    "nodes": [
      {
        "id": "n0",
        "en": "Source + locked deps",
        "ko": "소스·고정 의존성",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Build stage",
        "ko": "빌드 단계",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Runtime image digest",
        "ko": "런타임 이미지 다이제스트",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Registry / scan / SBOM",
        "ko": "레지스트리·스캔·SBOM",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Container process",
        "ko": "컨테이너 프로세스",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Namespaces + cgroups",
        "ko": "네임스페이스·cgroup",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Host Linux kernel",
        "ko": "호스트 리눅스 커널",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Host GPU driver",
        "ko": "호스트 GPU 드라이버",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Versioned model store",
        "ko": "버전 모델 저장소",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Volume / external DB",
        "ko": "볼륨·외부 DB",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Runtime secrets",
        "ko": "런타임 비밀값",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Readiness + drain",
        "ko": "준비 상태·작업 배출",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "runtime artifacts only",
        "ko": "런타임 산출물만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "artifact",
        "en": "immutable digest",
        "ko": "불변 다이제스트"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "pull approved image",
        "ko": "승인 이미지 가져오기"
      },
      {
        "from": "n5",
        "to": "n4",
        "type": "control",
        "en": "isolation / limits",
        "ko": "격리·제한"
      },
      {
        "from": "n4",
        "to": "n6",
        "type": "data",
        "en": "system calls",
        "ko": "시스템 호출"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "compatible GPU runtime",
        "ko": "호환 GPU 런타임"
      },
      {
        "from": "n8",
        "to": "n4",
        "type": "artifact",
        "en": "weights + hash",
        "ko": "가중치·해시"
      },
      {
        "from": "n4",
        "to": "n9",
        "type": "data",
        "en": "persistent state",
        "ko": "영속 상태"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "inject, do not bake",
        "ko": "포함하지 않고 주입"
      },
      {
        "from": "n11",
        "to": "n4",
        "type": "control",
        "en": "load / serve / stop",
        "ko": "로딩·서빙·중단"
      }
    ],
    "notes": [
      {
        "en": "A Linux container normally shares the host kernel; Mac Linux containers generally use a Linux VM.",
        "ko": "리눅스 컨테이너는 일반적으로 호스트 커널을 공유하고 Mac에서는 보통 리눅스 VM을 사용합니다."
      },
      {
        "en": "An image does not include the host GPU driver, and a writable layer is not durable storage.",
        "ko": "이미지가 호스트 GPU 드라이버를 포함하는 것은 아니며 쓰기 계층은 영속 저장소가 아닙니다."
      },
      {
        "en": "Image integrity, runtime authorization and model artifact integrity are distinct checks.",
        "ko": "이미지 무결성·런타임 권한·모델 아티팩트 무결성은 별도 검사입니다."
      }
    ],
    "refs": [
      "docker",
      "dockerbuild",
      "dockergpu",
      "k8sprobe"
    ],
    "kind": "schematic",
    "titleEn": "What would you check before deploying a GPU inference container?",
    "titleKo": "GPU 추론 컨테이너를 배포하기 전에 무엇을 확인하겠습니까?"
  },
  {
    "id": "V6-91",
    "nodes": [
      {
        "id": "n0",
        "en": "Client / load balancer",
        "ko": "클라이언트·LB",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Ingress / Gateway controller",
        "ko": "인입·Gateway 컨트롤러",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Service endpoint routing",
        "ko": "Service 엔드포인트 전달",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Ready inference Pods",
        "ko": "준비된 추론 Pod",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "API server",
        "ko": "API 서버",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "etcd cluster state",
        "ko": "etcd 클러스터 상태",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Controllers / Deployment",
        "ko": "컨트롤러·Deployment",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Scheduler",
        "ko": "스케줄러",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Node kubelet / runtime",
        "ko": "노드 kubelet·런타임",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "GPU device plugin",
        "ko": "GPU 디바이스 플러그인",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "HPA / node autoscaler",
        "ko": "HPA·노드 오토스케일러",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Queue / readiness metrics",
        "ko": "큐·준비 상태 지표",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "TLS request",
        "ko": "TLS 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "routing",
        "ko": "라우팅"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "ready endpoint",
        "ko": "준비된 엔드포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "cluster state",
        "ko": "클러스터 상태"
      },
      {
        "from": "n6",
        "to": "n4",
        "type": "control",
        "en": "reconcile objects",
        "ko": "객체 조정"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "bind Pod to node",
        "ko": "Pod 노드 할당"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "control",
        "en": "assigned Pod spec",
        "ko": "할당된 Pod 명세"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "start / observe",
        "ko": "시작·관측"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "device resources",
        "ko": "디바이스 자원"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "replicas / capacity",
        "ko": "복제본·용량"
      },
      {
        "from": "n11",
        "to": "n10",
        "type": "control",
        "en": "configured metrics",
        "ko": "설정된 지표"
      },
      {
        "from": "n3",
        "to": "n11",
        "type": "data",
        "en": "health / load",
        "ko": "상태·부하"
      }
    ],
    "notes": [
      {
        "en": "Solid arrows are an illustrative request path; dashed arrows are control operations.",
        "ko": "실선은 예시 요청 경로이고 점선은 제어 동작입니다."
      },
      {
        "en": "Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.",
        "ko": "Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다."
      },
      {
        "en": "Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.",
        "ko": "Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다."
      },
      {
        "en": "PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.",
        "ko": "PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다."
      }
    ],
    "refs": [
      "k8sarch",
      "k8sservice",
      "hpa",
      "k8sdisrupt",
      "k8sresources"
    ],
    "original": {
      "title": "Kubernetes · official cluster diagram",
      "page": "https://kubernetes.io/docs/concepts/architecture/",
      "image": "https://kubernetes.io/images/docs/kubernetes-cluster-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you scale GPU inference without creating a queueing collapse?",
    "titleKo": "큐가 붕괴하지 않게 GPU 추론을 어떻게 확장하겠습니까?"
  },
  {
    "id": "V6-92",
    "nodes": [
      {
        "id": "n0",
        "en": "Client / load balancer",
        "ko": "클라이언트·LB",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Ingress / Gateway controller",
        "ko": "인입·Gateway 컨트롤러",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Service endpoint routing",
        "ko": "Service 엔드포인트 전달",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Ready inference Pods",
        "ko": "준비된 추론 Pod",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "API server",
        "ko": "API 서버",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "etcd cluster state",
        "ko": "etcd 클러스터 상태",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Controllers / Deployment",
        "ko": "컨트롤러·Deployment",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Scheduler",
        "ko": "스케줄러",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Node kubelet / runtime",
        "ko": "노드 kubelet·런타임",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "GPU device plugin",
        "ko": "GPU 디바이스 플러그인",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "HPA / node autoscaler",
        "ko": "HPA·노드 오토스케일러",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Queue / readiness metrics",
        "ko": "큐·준비 상태 지표",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "TLS request",
        "ko": "TLS 요청"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "routing",
        "ko": "라우팅"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "ready endpoint",
        "ko": "준비된 엔드포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "cluster state",
        "ko": "클러스터 상태"
      },
      {
        "from": "n6",
        "to": "n4",
        "type": "control",
        "en": "reconcile objects",
        "ko": "객체 조정"
      },
      {
        "from": "n7",
        "to": "n4",
        "type": "control",
        "en": "bind Pod to node",
        "ko": "Pod 노드 할당"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "control",
        "en": "assigned Pod spec",
        "ko": "할당된 Pod 명세"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "start / observe",
        "ko": "시작·관측"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "device resources",
        "ko": "디바이스 자원"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "control",
        "en": "replicas / capacity",
        "ko": "복제본·용량"
      },
      {
        "from": "n11",
        "to": "n10",
        "type": "control",
        "en": "configured metrics",
        "ko": "설정된 지표"
      },
      {
        "from": "n3",
        "to": "n11",
        "type": "data",
        "en": "health / load",
        "ko": "상태·부하"
      }
    ],
    "notes": [
      {
        "en": "Solid arrows are an illustrative request path; dashed arrows are control operations.",
        "ko": "실선은 예시 요청 경로이고 점선은 제어 동작입니다."
      },
      {
        "en": "Service is an abstraction; forwarding may be kube-proxy or another data-plane implementation.",
        "ko": "Service는 추상화이며 전달은 kube-proxy 또는 다른 데이터 경로가 수행합니다."
      },
      {
        "en": "Ingress requires an installed controller; HPA cannot instantly provision and warm a GPU node.",
        "ko": "Ingress에는 설치된 컨트롤러가 필요하며 HPA가 GPU 노드를 즉시 준비시키지는 못합니다."
      },
      {
        "en": "PDB constrains supported voluntary evictions, not involuntary zone failure or all rollout actions.",
        "ko": "PDB는 지원되는 자발적 퇴거를 제한하며 존 장애·모든 배포 동작을 막지는 않습니다."
      }
    ],
    "refs": [
      "k8sarch",
      "k8sservice",
      "hpa",
      "k8sdisrupt"
    ],
    "original": {
      "title": "Kubernetes · official cluster diagram",
      "page": "https://kubernetes.io/docs/concepts/architecture/",
      "image": "https://kubernetes.io/images/docs/kubernetes-cluster-architecture.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you roll out a model service across zones safely?",
    "titleKo": "여러 존의 모델 서비스를 어떻게 안전하게 배포하겠습니까?"
  },
  {
    "id": "V6-96",
    "nodes": [
      {
        "id": "n0",
        "en": "Customer RTO / RPO",
        "ko": "고객 RTO·RPO",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Authoritative records",
        "ko": "권위 있는 원장",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Model + config artifacts",
        "ko": "모델·설정 아티팩트",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Permission / deletion state",
        "ko": "권한·삭제 상태",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Replication policy",
        "ko": "복제 정책",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Independent backups",
        "ko": "독립 백업",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Recovery environment",
        "ko": "복구 환경",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Keys / secrets / quotas",
        "ko": "키·비밀값·할당량",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Restore + reconcile",
        "ko": "복원·대조",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Rebuild derived indexes",
        "ko": "파생 인덱스 재구축",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Customer transaction test",
        "ko": "고객 트랜잭션 시험",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Measured recovery report",
        "ko": "실측 복구 보고",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n4",
        "type": "control",
        "en": "business objective",
        "ko": "사업 목표"
      },
      {
        "from": "n1",
        "to": "n4",
        "type": "artifact",
        "en": "state replication",
        "ko": "상태 복제"
      },
      {
        "from": "n1",
        "to": "n5",
        "type": "artifact",
        "en": "point-in-time backup",
        "ko": "시점 백업"
      },
      {
        "from": "n2",
        "to": "n6",
        "type": "artifact",
        "en": "versioned deployment",
        "ko": "버전 배포"
      },
      {
        "from": "n3",
        "to": "n9",
        "type": "artifact",
        "en": "current access state",
        "ko": "현재 접근 상태"
      },
      {
        "from": "n5",
        "to": "n8",
        "type": "artifact",
        "en": "restore snapshot",
        "ko": "스냅샷 복원"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "artifact",
        "en": "replicated state",
        "ko": "복제 상태"
      },
      {
        "from": "n7",
        "to": "n6",
        "type": "control",
        "en": "usable credentials",
        "ko": "유효 자격증명"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "reconciled source",
        "ko": "대조된 원천"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "decision",
        "en": "workflow recovered",
        "ko": "업무 복구 확인"
      },
      {
        "from": "n6",
        "to": "n10",
        "type": "control",
        "en": "available capacity",
        "ko": "가용 용량"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "decision",
        "en": "actual RTO RPO",
        "ko": "실제 RTO·RPO"
      }
    ],
    "notes": [
      {
        "en": "Availability across zones is different from disaster recovery across regions.",
        "ko": "존 가용성과 리전 재해 복구는 다릅니다."
      },
      {
        "en": "Replication can propagate corruption; a backup job must be followed by a tested restore.",
        "ko": "복제는 손상도 전파하므로 백업 작업 이후 실제 복원을 시험해야 합니다."
      }
    ],
    "refs": [
      "awsdr"
    ],
    "kind": "schematic",
    "titleEn": "How would you design disaster recovery for an AI platform on AWS?",
    "titleKo": "AWS AI 플랫폼의 재해 복구를 어떻게 설계하겠습니까?"
  },
  {
    "id": "V6-21",
    "nodes": [
      {
        "id": "n0",
        "en": "Input activation x",
        "ko": "입력 활성값 x",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Frozen base W",
        "ko": "동결 기반 W",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Low-rank A",
        "ko": "저랭크 A",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Low-rank B",
        "ko": "저랭크 B",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Base output Wx",
        "ko": "기반 출력 Wx",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Adapter output BAx",
        "ko": "어댑터 출력 BAx",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Sum / scale",
        "ko": "합산·스케일",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Task loss",
        "ko": "과제 손실",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Gradient update A B",
        "ko": "A·B 그래디언트 갱신",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Quantized base storage",
        "ko": "양자화 기반 저장",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Compute dtype",
        "ko": "연산 자료형",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Held-out regression",
        "ko": "미사용 회귀 평가",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "base branch",
        "ko": "기반 분기"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "data",
        "en": "adapter branch",
        "ko": "어댑터 분기"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "rank r",
        "ko": "rank r"
      },
      {
        "from": "n1",
        "to": "n4",
        "type": "data",
        "en": "frozen forward",
        "ko": "동결 순전파"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "data",
        "en": "low-rank update",
        "ko": "저랭크 갱신"
      },
      {
        "from": "n4",
        "to": "n6",
        "type": "data",
        "en": "base contribution",
        "ko": "기반 기여"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "scaled update",
        "ko": "스케일 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "prediction",
        "ko": "예측"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "backprop",
        "ko": "역전파"
      },
      {
        "from": "n8",
        "to": "n2",
        "type": "control",
        "en": "update A",
        "ko": "A 갱신"
      },
      {
        "from": "n9",
        "to": "n1",
        "type": "artifact",
        "en": "QLoRA base option",
        "ko": "QLoRA 기반 선택"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "control",
        "en": "not all math is 4-bit",
        "ko": "전체 4비트 연산 아님"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "decision",
        "en": "quality gate",
        "ko": "품질 기준"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "update B",
        "ko": "B 갱신"
      }
    ],
    "notes": [
      {
        "en": "LoRA: y = Wx + sBAx. Frozen weights participate in forward computation.",
        "ko": "LoRA에서 동결 가중치도 순전파에 참여합니다."
      },
      {
        "en": "QLoRA reduces base-weight storage; activation, optimizer and serving-cache memory remain separate.",
        "ko": "QLoRA의 기반 저장량 감소와 활성값·옵티마이저·서빙 캐시 메모리는 별도입니다."
      },
      {
        "en": "Rank and target modules need experiments; no actual training run or GPU count is asserted.",
        "ko": "rank·대상 모듈은 실험 대상이며 실제 학습 수행·GPU 수를 주장하지 않습니다."
      }
    ],
    "refs": [
      "lora62",
      "qlora62",
      "lora",
      "qlora"
    ],
    "kind": "schematic",
    "titleEn": "Would you use LoRA or QLoRA for a document-processing model?",
    "titleKo": "문서 처리 모델에 LoRA나 QLoRA를 사용하겠습니까?"
  },
  {
    "id": "V6-22",
    "nodes": [
      {
        "id": "n0",
        "en": "Observed failure",
        "ko": "관측한 실패",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Missing current facts",
        "ko": "최신 사실 누락",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Wrong format / behavior",
        "ko": "형식·행동 오류",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "External action needed",
        "ko": "외부 실행 필요",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Improve data / RAG",
        "ko": "데이터·RAG 개선",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "SFT / adapter experiment",
        "ko": "SFT·어댑터 실험",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Typed tool API",
        "ko": "타입 도구 API",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Deterministic baseline",
        "ko": "결정적 기준선",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Held-out comparison",
        "ko": "미사용 비교 평가",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Permission + risk gate",
        "ko": "권한·위험 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Cost / latency budget",
        "ko": "비용·지연 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Promote or defer",
        "ko": "승격·보류",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "diagnose",
        "ko": "진단"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "diagnose",
        "ko": "진단"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "diagnose",
        "ko": "진단"
      },
      {
        "from": "n1",
        "to": "n4",
        "type": "decision",
        "en": "data path",
        "ko": "데이터 경로"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "decision",
        "en": "behavior path",
        "ko": "행동 경로"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "decision",
        "en": "action path",
        "ko": "실행 경로"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "baseline",
        "ko": "기준선"
      },
      {
        "from": "n4",
        "to": "n8",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n8",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n6",
        "to": "n9",
        "type": "control",
        "en": "never self-authorize",
        "ko": "스스로 권한 부여 금지"
      },
      {
        "from": "n8",
        "to": "n11",
        "type": "decision",
        "en": "measured improvement",
        "ko": "측정한 개선"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "control",
        "en": "budget",
        "ko": "예산"
      }
    ],
    "notes": [
      {
        "en": "These are alternatives chosen by failure mechanism, not mandatory stages in a pipeline.",
        "ko": "실패 원인별 대안이며 모두 거쳐야 하는 처리 단계가 아닙니다."
      },
      {
        "en": "Use an agent only when variable planning earns its extra risk and operating cost.",
        "ko": "가변 계획이 추가 위험·운영 비용을 정당화할 때 에이전트를 사용합니다."
      }
    ],
    "refs": [
      "sft",
      "ragpaper62",
      "owasp",
      "lora",
      "qlora"
    ],
    "kind": "schematic",
    "titleEn": "When would you build an in-house LLM instead of adapting a model?",
    "titleKo": "자체 LLM 개발과 기존 모델 적응을 어떻게 선택합니까?"
  },
  {
    "id": "V6-23",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights-cleared data",
        "ko": "권리 확인 데이터",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Dedup + group split",
        "ko": "중복 제거·그룹 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Chat template / masks",
        "ko": "채팅 템플릿·마스크",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Training job",
        "ko": "학습 작업",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned checkpoint",
        "ko": "버전 체크포인트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Held-out evaluation",
        "ko": "미사용 평가",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Approval / registry",
        "ko": "승인·레지스트리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Serving rollout",
        "ko": "서빙 배포",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Dataset / code manifest",
        "ko": "데이터·코드 명세",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / cache policy",
        "ko": "재시도·캐시 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Previous known-good",
        "ko": "이전 검증 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Production feedback",
        "ko": "운영 피드백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "provenance",
        "ko": "출처"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "train split only",
        "ko": "학습 분리만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "token batches",
        "ko": "토큰 배치"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "checkpoint",
        "ko": "체크포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "decision",
        "en": "quality / safety gate",
        "ko": "품질·안전 관문"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "explicit promotion",
        "ko": "명시적 승격"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n9",
        "to": "n3",
        "type": "control",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "failure",
        "en": "rollback route",
        "ko": "롤백 경로"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "observations",
        "ko": "관측 결과"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "verify before reuse",
        "ko": "재사용 전 검증"
      }
    ],
    "notes": [
      {
        "en": "A finished job or registry entry is not automatic permission to serve traffic.",
        "ko": "작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다."
      },
      {
        "en": "Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.",
        "ko": "최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다."
      },
      {
        "en": "Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.",
        "ko": "Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다."
      }
    ],
    "refs": [
      "sft",
      "mlops",
      "gcptrain",
      "hf",
      "eval"
    ],
    "original": {
      "title": "Google Cloud · official MLOps CT diagram",
      "page": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "image": "https://docs.cloud.google.com/static/architecture/images/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning-3-ml-automation-ct.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you prepare training data without leakage?",
    "titleKo": "데이터 누출 없이 학습 데이터를 어떻게 준비합니까?"
  },
  {
    "id": "V6-24",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights-cleared data",
        "ko": "권리 확인 데이터",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Dedup + group split",
        "ko": "중복 제거·그룹 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Chat template / masks",
        "ko": "채팅 템플릿·마스크",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Training job",
        "ko": "학습 작업",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned checkpoint",
        "ko": "버전 체크포인트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Held-out evaluation",
        "ko": "미사용 평가",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Approval / registry",
        "ko": "승인·레지스트리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Serving rollout",
        "ko": "서빙 배포",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Dataset / code manifest",
        "ko": "데이터·코드 명세",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / cache policy",
        "ko": "재시도·캐시 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Previous known-good",
        "ko": "이전 검증 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Production feedback",
        "ko": "운영 피드백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "provenance",
        "ko": "출처"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "train split only",
        "ko": "학습 분리만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "token batches",
        "ko": "토큰 배치"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "checkpoint",
        "ko": "체크포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "decision",
        "en": "quality / safety gate",
        "ko": "품질·안전 관문"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "explicit promotion",
        "ko": "명시적 승격"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n9",
        "to": "n3",
        "type": "control",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "failure",
        "en": "rollback route",
        "ko": "롤백 경로"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "observations",
        "ko": "관측 결과"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "verify before reuse",
        "ko": "재사용 전 검증"
      }
    ],
    "notes": [
      {
        "en": "A finished job or registry entry is not automatic permission to serve traffic.",
        "ko": "작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다."
      },
      {
        "en": "Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.",
        "ko": "최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다."
      },
      {
        "en": "Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.",
        "ko": "Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다."
      }
    ],
    "refs": [
      "sft",
      "mlops",
      "gcptrain",
      "hf"
    ],
    "original": {
      "title": "Google Cloud · official MLOps CT diagram",
      "page": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "image": "https://docs.cloud.google.com/static/architecture/images/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning-3-ml-automation-ct.svg"
    },
    "kind": "schematic",
    "titleEn": "How do pretraining, SFT and preference optimization differ?",
    "titleKo": "사전학습·SFT·선호 최적화의 차이는 무엇입니까?"
  },
  {
    "id": "V6-25",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights-cleared data",
        "ko": "권리 확인 데이터",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Dedup + group split",
        "ko": "중복 제거·그룹 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Chat template / masks",
        "ko": "채팅 템플릿·마스크",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Training job",
        "ko": "학습 작업",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned checkpoint",
        "ko": "버전 체크포인트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Held-out evaluation",
        "ko": "미사용 평가",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Approval / registry",
        "ko": "승인·레지스트리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Serving rollout",
        "ko": "서빙 배포",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Dataset / code manifest",
        "ko": "데이터·코드 명세",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / cache policy",
        "ko": "재시도·캐시 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Previous known-good",
        "ko": "이전 검증 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Production feedback",
        "ko": "운영 피드백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "provenance",
        "ko": "출처"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "train split only",
        "ko": "학습 분리만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "token batches",
        "ko": "토큰 배치"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "checkpoint",
        "ko": "체크포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "decision",
        "en": "quality / safety gate",
        "ko": "품질·안전 관문"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "explicit promotion",
        "ko": "명시적 승격"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n9",
        "to": "n3",
        "type": "control",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "failure",
        "en": "rollback route",
        "ko": "롤백 경로"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "observations",
        "ko": "관측 결과"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "verify before reuse",
        "ko": "재사용 전 검증"
      }
    ],
    "notes": [
      {
        "en": "A finished job or registry entry is not automatic permission to serve traffic.",
        "ko": "작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다."
      },
      {
        "en": "Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.",
        "ko": "최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다."
      },
      {
        "en": "Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.",
        "ko": "Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다."
      }
    ],
    "refs": [
      "sft",
      "mlops",
      "gcptrain",
      "lora",
      "qlora"
    ],
    "original": {
      "title": "Google Cloud · official MLOps CT diagram",
      "page": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "image": "https://docs.cloud.google.com/static/architecture/images/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning-3-ml-automation-ct.svg"
    },
    "kind": "schematic",
    "titleEn": "What would a defensible fine-tuning experiment look like?",
    "titleKo": "타당한 미세조정 실험을 어떻게 설계합니까?"
  },
  {
    "id": "V6-81",
    "nodes": [
      {
        "id": "n0",
        "en": "Versioned batch",
        "ko": "버전 배치",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Forward model",
        "ko": "모델 순전파",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Masked task loss",
        "ko": "마스크 과제 손실",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Autograd backward",
        "ko": "자동 미분 역전파",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Accumulated gradients",
        "ko": "누적 그래디언트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Unscale / inspect / clip",
        "ko": "스케일 복원·검사·클리핑",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Optimizer step",
        "ko": "옵티마이저 갱신",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Clear at update boundary",
        "ko": "갱신 경계에서 초기화",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Trainable params only",
        "ko": "학습 가능 파라미터만",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "AMP dtype policy",
        "ko": "AMP 자료형 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Non-finite detection",
        "ko": "비유한 값 감지",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Held-out eval mode",
        "ko": "평가 모드·미사용 평가",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "inputs / labels",
        "ko": "입력·라벨"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "predictions",
        "ko": "예측"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "scalar objective",
        "ko": "스칼라 목적"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "gradients",
        "ko": "그래디언트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "update boundary",
        "ko": "갱신 경계"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "valid gradients",
        "ko": "유효 그래디언트"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "control",
        "en": "update selected weights",
        "ko": "선택 가중치 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "prepare next update",
        "ko": "다음 갱신 준비"
      },
      {
        "from": "n9",
        "to": "n1",
        "type": "control",
        "en": "selected operation dtypes",
        "ko": "연산별 자료형"
      },
      {
        "from": "n10",
        "to": "n6",
        "type": "failure",
        "en": "skip / diagnose",
        "ko": "건너뛰기·조사"
      },
      {
        "from": "n1",
        "to": "n11",
        "type": "decision",
        "en": "generalization check",
        "ko": "일반화 검사"
      }
    ],
    "notes": [
      {
        "en": "Loss scaling and clipping order must match the framework and accumulation policy.",
        "ko": "손실 스케일링·클리핑 순서는 프레임워크·누적 정책과 맞아야 합니다."
      },
      {
        "en": "A decreasing training loss or successful step is not held-out quality evidence.",
        "ko": "학습 손실 감소·갱신 성공은 미사용 품질의 증거가 아닙니다."
      }
    ],
    "refs": [
      "autograd",
      "amp"
    ],
    "kind": "schematic",
    "titleEn": "Walk through a fine-tuning training step, including gradients.",
    "titleKo": "그래디언트를 포함해 파인튜닝 학습 한 단계를 설명해 주세요."
  },
  {
    "id": "V6-82",
    "nodes": [
      {
        "id": "n0",
        "en": "Versioned batch",
        "ko": "버전 배치",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Forward model",
        "ko": "모델 순전파",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Masked task loss",
        "ko": "마스크 과제 손실",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Autograd backward",
        "ko": "자동 미분 역전파",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Accumulated gradients",
        "ko": "누적 그래디언트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Unscale / inspect / clip",
        "ko": "스케일 복원·검사·클리핑",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Optimizer step",
        "ko": "옵티마이저 갱신",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Clear at update boundary",
        "ko": "갱신 경계에서 초기화",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Trainable params only",
        "ko": "학습 가능 파라미터만",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "AMP dtype policy",
        "ko": "AMP 자료형 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Non-finite detection",
        "ko": "비유한 값 감지",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Held-out eval mode",
        "ko": "평가 모드·미사용 평가",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "inputs / labels",
        "ko": "입력·라벨"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "predictions",
        "ko": "예측"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "scalar objective",
        "ko": "스칼라 목적"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "gradients",
        "ko": "그래디언트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "update boundary",
        "ko": "갱신 경계"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "valid gradients",
        "ko": "유효 그래디언트"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "control",
        "en": "update selected weights",
        "ko": "선택 가중치 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "prepare next update",
        "ko": "다음 갱신 준비"
      },
      {
        "from": "n9",
        "to": "n1",
        "type": "control",
        "en": "selected operation dtypes",
        "ko": "연산별 자료형"
      },
      {
        "from": "n10",
        "to": "n6",
        "type": "failure",
        "en": "skip / diagnose",
        "ko": "건너뛰기·조사"
      },
      {
        "from": "n1",
        "to": "n11",
        "type": "decision",
        "en": "generalization check",
        "ko": "일반화 검사"
      }
    ],
    "notes": [
      {
        "en": "Loss scaling and clipping order must match the framework and accumulation policy.",
        "ko": "손실 스케일링·클리핑 순서는 프레임워크·누적 정책과 맞아야 합니다."
      },
      {
        "en": "A decreasing training loss or successful step is not held-out quality evidence.",
        "ko": "학습 손실 감소·갱신 성공은 미사용 품질의 증거가 아닙니다."
      }
    ],
    "refs": [
      "autograd",
      "amp"
    ],
    "kind": "schematic",
    "titleEn": "How would you diagnose overfitting in a document or language model?",
    "titleKo": "문서·언어 모델의 과적합을 어떻게 진단하겠습니까?"
  },
  {
    "id": "V6-83",
    "nodes": [
      {
        "id": "n0",
        "en": "Data shard A",
        "ko": "데이터 조각 A",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Full model replica A",
        "ko": "전체 모델 복제 A",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Data shard B",
        "ko": "데이터 조각 B",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Full model replica B",
        "ko": "전체 모델 복제 B",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Local gradients A",
        "ko": "로컬 그래디언트 A",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Gradient collective",
        "ko": "그래디언트 집합 통신",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Local gradients B",
        "ko": "로컬 그래디언트 B",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Synchronized update",
        "ko": "동기화 갱신",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "FSDP state sharding",
        "ko": "FSDP 상태 분할",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Tensor layer partition",
        "ko": "텐서 계층 분할",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Interconnect budget",
        "ko": "연결망 예산",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Checkpoint restore",
        "ko": "체크포인트 복원",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "batch A",
        "ko": "배치 A"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "batch B",
        "ko": "배치 B"
      },
      {
        "from": "n1",
        "to": "n4",
        "type": "data",
        "en": "backward",
        "ko": "역전파"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "data",
        "en": "backward",
        "ko": "역전파"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "all-reduce example",
        "ko": "all-reduce 예시"
      },
      {
        "from": "n6",
        "to": "n5",
        "type": "data",
        "en": "all-reduce example",
        "ko": "all-reduce 예시"
      },
      {
        "from": "n5",
        "to": "n7",
        "type": "control",
        "en": "consistent parameters",
        "ko": "일치 파라미터"
      },
      {
        "from": "n8",
        "to": "n11",
        "type": "artifact",
        "en": "sharded state option",
        "ko": "분할 상태 대안"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "decision",
        "en": "communication trade-off",
        "ko": "통신 절충"
      },
      {
        "from": "n10",
        "to": "n5",
        "type": "control",
        "en": "network constraint",
        "ko": "네트워크 제약"
      },
      {
        "from": "n7",
        "to": "n1",
        "type": "control",
        "en": "same update",
        "ko": "동일 갱신"
      },
      {
        "from": "n7",
        "to": "n3",
        "type": "control",
        "en": "same update",
        "ko": "동일 갱신"
      }
    ],
    "notes": [
      {
        "en": "Top path illustrates DDP; FSDP and tensor parallelism are separate alternatives, not stages after DDP.",
        "ko": "상단은 DDP 예시이며 FSDP·텐서 병렬은 뒤에 이어지는 단계가 아니라 별도 대안입니다."
      },
      {
        "en": "Replicating a model does not make a too-large model fit on one device.",
        "ko": "모델 복제만으로 한 장에 들어가지 않는 모델이 들어가지는 않습니다."
      }
    ],
    "refs": [
      "ddp",
      "fsdp"
    ],
    "kind": "schematic",
    "titleEn": "How would you choose distributed training parallelism for an LLM?",
    "titleKo": "LLM 분산 학습의 병렬화 방식을 어떻게 선택하겠습니까?"
  },
  {
    "id": "V6-84",
    "nodes": [
      {
        "id": "n0",
        "en": "Versioned batch",
        "ko": "버전 배치",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Forward model",
        "ko": "모델 순전파",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Masked task loss",
        "ko": "마스크 과제 손실",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Autograd backward",
        "ko": "자동 미분 역전파",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Accumulated gradients",
        "ko": "누적 그래디언트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Unscale / inspect / clip",
        "ko": "스케일 복원·검사·클리핑",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Optimizer step",
        "ko": "옵티마이저 갱신",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Clear at update boundary",
        "ko": "갱신 경계에서 초기화",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Trainable params only",
        "ko": "학습 가능 파라미터만",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "AMP dtype policy",
        "ko": "AMP 자료형 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Non-finite detection",
        "ko": "비유한 값 감지",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Held-out eval mode",
        "ko": "평가 모드·미사용 평가",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "inputs / labels",
        "ko": "입력·라벨"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "predictions",
        "ko": "예측"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "scalar objective",
        "ko": "스칼라 목적"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "gradients",
        "ko": "그래디언트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "update boundary",
        "ko": "갱신 경계"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "valid gradients",
        "ko": "유효 그래디언트"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "control",
        "en": "update selected weights",
        "ko": "선택 가중치 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "prepare next update",
        "ko": "다음 갱신 준비"
      },
      {
        "from": "n9",
        "to": "n1",
        "type": "control",
        "en": "selected operation dtypes",
        "ko": "연산별 자료형"
      },
      {
        "from": "n10",
        "to": "n6",
        "type": "failure",
        "en": "skip / diagnose",
        "ko": "건너뛰기·조사"
      },
      {
        "from": "n1",
        "to": "n11",
        "type": "decision",
        "en": "generalization check",
        "ko": "일반화 검사"
      }
    ],
    "notes": [
      {
        "en": "Loss scaling and clipping order must match the framework and accumulation policy.",
        "ko": "손실 스케일링·클리핑 순서는 프레임워크·누적 정책과 맞아야 합니다."
      },
      {
        "en": "A decreasing training loss or successful step is not held-out quality evidence.",
        "ko": "학습 손실 감소·갱신 성공은 미사용 품질의 증거가 아닙니다."
      }
    ],
    "refs": [
      "autograd",
      "amp"
    ],
    "kind": "schematic",
    "titleEn": "A fine-tuning run produces NaNs. How do you investigate?",
    "titleKo": "파인튜닝 중 NaN이 발생하면 어떻게 조사하겠습니까?"
  },
  {
    "id": "V6-95",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights-cleared data",
        "ko": "권리 확인 데이터",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Dedup + group split",
        "ko": "중복 제거·그룹 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Chat template / masks",
        "ko": "채팅 템플릿·마스크",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Training job",
        "ko": "학습 작업",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned checkpoint",
        "ko": "버전 체크포인트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Held-out evaluation",
        "ko": "미사용 평가",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Approval / registry",
        "ko": "승인·레지스트리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Serving rollout",
        "ko": "서빙 배포",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Dataset / code manifest",
        "ko": "데이터·코드 명세",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / cache policy",
        "ko": "재시도·캐시 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Previous known-good",
        "ko": "이전 검증 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Production feedback",
        "ko": "운영 피드백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "provenance",
        "ko": "출처"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "train split only",
        "ko": "학습 분리만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "token batches",
        "ko": "토큰 배치"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "checkpoint",
        "ko": "체크포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "decision",
        "en": "quality / safety gate",
        "ko": "품질·안전 관문"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "explicit promotion",
        "ko": "명시적 승격"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n9",
        "to": "n3",
        "type": "control",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "failure",
        "en": "rollback route",
        "ko": "롤백 경로"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "observations",
        "ko": "관측 결과"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "verify before reuse",
        "ko": "재사용 전 검증"
      }
    ],
    "notes": [
      {
        "en": "A finished job or registry entry is not automatic permission to serve traffic.",
        "ko": "작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다."
      },
      {
        "en": "Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.",
        "ko": "최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다."
      },
      {
        "en": "Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.",
        "ko": "Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다."
      }
    ],
    "refs": [
      "sft",
      "mlops",
      "gcptrain",
      "featurestore"
    ],
    "original": {
      "title": "Google Cloud · official MLOps CT diagram",
      "page": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "image": "https://docs.cloud.google.com/static/architecture/images/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning-3-ml-automation-ct.svg"
    },
    "kind": "schematic",
    "titleEn": "Where do managed ML services help, and what do they not solve?",
    "titleKo": "관리형 ML 서비스는 어디에 유용하며 무엇을 해결하지 못합니까?"
  },
  {
    "id": "V6-99",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights-cleared data",
        "ko": "권리 확인 데이터",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Dedup + group split",
        "ko": "중복 제거·그룹 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Chat template / masks",
        "ko": "채팅 템플릿·마스크",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Training job",
        "ko": "학습 작업",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned checkpoint",
        "ko": "버전 체크포인트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Held-out evaluation",
        "ko": "미사용 평가",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Approval / registry",
        "ko": "승인·레지스트리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Serving rollout",
        "ko": "서빙 배포",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Dataset / code manifest",
        "ko": "데이터·코드 명세",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / cache policy",
        "ko": "재시도·캐시 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Previous known-good",
        "ko": "이전 검증 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Production feedback",
        "ko": "운영 피드백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "provenance",
        "ko": "출처"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "train split only",
        "ko": "학습 분리만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "token batches",
        "ko": "토큰 배치"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "checkpoint",
        "ko": "체크포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "decision",
        "en": "quality / safety gate",
        "ko": "품질·안전 관문"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "explicit promotion",
        "ko": "명시적 승격"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n9",
        "to": "n3",
        "type": "control",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "failure",
        "en": "rollback route",
        "ko": "롤백 경로"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "observations",
        "ko": "관측 결과"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "verify before reuse",
        "ko": "재사용 전 검증"
      }
    ],
    "notes": [
      {
        "en": "A finished job or registry entry is not automatic permission to serve traffic.",
        "ko": "작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다."
      },
      {
        "en": "Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.",
        "ko": "최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다."
      },
      {
        "en": "Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.",
        "ko": "Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다."
      }
    ],
    "refs": [
      "sft",
      "mlops",
      "gcptrain"
    ],
    "original": {
      "title": "Google Cloud · official MLOps CT diagram",
      "page": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "image": "https://docs.cloud.google.com/static/architecture/images/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning-3-ml-automation-ct.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you separate training, registration and serving in a GCP ML pipeline?",
    "titleKo": "GCP ML 파이프라인에서 학습·등록·서빙을 어떻게 분리하겠습니까?"
  },
  {
    "id": "V6-101",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights / PII review",
        "ko": "권리·개인정보 검토",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Group / time split",
        "ko": "그룹·시간 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Role + tool messages",
        "ko": "역할·도구 메시지",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Model chat template",
        "ko": "모델 채팅 템플릿",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Tokenizer + EOS",
        "ko": "토크나이저·EOS",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Packing / truncation",
        "ko": "패킹·잘림",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Assistant loss mask",
        "ko": "어시스턴트 손실 마스크",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Decoded batch inspection",
        "ko": "디코딩 배치 검사",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Supervised training loss",
        "ko": "지도 학습 손실",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Held-out multilingual set",
        "ko": "미사용 다국어 세트",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Version manifest",
        "ko": "버전 명세",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Leakage rejection",
        "ko": "누출 거부",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "cleared examples",
        "ko": "권리 확인 예제"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "training partition",
        "ko": "학습 분리"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "preserve structure",
        "ko": "구조 보존"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "serialized conversation",
        "ko": "직렬화 대화"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "tokens",
        "ko": "토큰"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "positions",
        "ko": "위치"
      },
      {
        "from": "n6",
        "to": "n8",
        "type": "control",
        "en": "include intended targets",
        "ko": "의도한 대상만 포함"
      },
      {
        "from": "n5",
        "to": "n7",
        "type": "decision",
        "en": "inspect tokens + labels",
        "ko": "토큰·라벨 검사"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "approve objective",
        "ko": "목적 검증"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "decision",
        "en": "evaluate separately",
        "ko": "별도 평가"
      },
      {
        "from": "n10",
        "to": "n4",
        "type": "artifact",
        "en": "tokenizer / template hash",
        "ko": "토크나이저·템플릿 해시"
      },
      {
        "from": "n11",
        "to": "n1",
        "type": "failure",
        "en": "group before split",
        "ko": "분리 전 그룹화"
      }
    ],
    "notes": [
      {
        "en": "Assistant-only masking depends on the chosen template and trainer support.",
        "ko": "어시스턴트 전용 마스킹은 템플릿·학습기 지원에 달려 있습니다."
      },
      {
        "en": "Packing must respect the intended sequence semantics; inspect actual labels and decoded batches.",
        "ko": "패킹이 의도한 시퀀스 의미를 지키는지 실제 라벨·디코딩 배치를 확인합니다."
      }
    ],
    "refs": [
      "sft"
    ],
    "kind": "schematic",
    "titleEn": "How would you prepare a multi-turn dataset for supervised fine-tuning?",
    "titleKo": "지도 파인튜닝을 위한 멀티턴 데이터셋을 어떻게 준비하겠습니까?"
  },
  {
    "id": "V6-102",
    "nodes": [
      {
        "id": "n0",
        "en": "Input activation x",
        "ko": "입력 활성값 x",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Frozen base W",
        "ko": "동결 기반 W",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Low-rank A",
        "ko": "저랭크 A",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Low-rank B",
        "ko": "저랭크 B",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Base output Wx",
        "ko": "기반 출력 Wx",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Adapter output BAx",
        "ko": "어댑터 출력 BAx",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Sum / scale",
        "ko": "합산·스케일",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Task loss",
        "ko": "과제 손실",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Gradient update A B",
        "ko": "A·B 그래디언트 갱신",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Quantized base storage",
        "ko": "양자화 기반 저장",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Compute dtype",
        "ko": "연산 자료형",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Held-out regression",
        "ko": "미사용 회귀 평가",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "base branch",
        "ko": "기반 분기"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "data",
        "en": "adapter branch",
        "ko": "어댑터 분기"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "rank r",
        "ko": "rank r"
      },
      {
        "from": "n1",
        "to": "n4",
        "type": "data",
        "en": "frozen forward",
        "ko": "동결 순전파"
      },
      {
        "from": "n3",
        "to": "n5",
        "type": "data",
        "en": "low-rank update",
        "ko": "저랭크 갱신"
      },
      {
        "from": "n4",
        "to": "n6",
        "type": "data",
        "en": "base contribution",
        "ko": "기반 기여"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "scaled update",
        "ko": "스케일 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "prediction",
        "ko": "예측"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "backprop",
        "ko": "역전파"
      },
      {
        "from": "n8",
        "to": "n2",
        "type": "control",
        "en": "update A",
        "ko": "A 갱신"
      },
      {
        "from": "n9",
        "to": "n1",
        "type": "artifact",
        "en": "QLoRA base option",
        "ko": "QLoRA 기반 선택"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "control",
        "en": "not all math is 4-bit",
        "ko": "전체 4비트 연산 아님"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "decision",
        "en": "quality gate",
        "ko": "품질 기준"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "update B",
        "ko": "B 갱신"
      }
    ],
    "notes": [
      {
        "en": "LoRA: y = Wx + sBAx. Frozen weights participate in forward computation.",
        "ko": "LoRA에서 동결 가중치도 순전파에 참여합니다."
      },
      {
        "en": "QLoRA reduces base-weight storage; activation, optimizer and serving-cache memory remain separate.",
        "ko": "QLoRA의 기반 저장량 감소와 활성값·옵티마이저·서빙 캐시 메모리는 별도입니다."
      },
      {
        "en": "Rank and target modules need experiments; no actual training run or GPU count is asserted.",
        "ko": "rank·대상 모듈은 실험 대상이며 실제 학습 수행·GPU 수를 주장하지 않습니다."
      }
    ],
    "refs": [
      "lora62",
      "qlora62"
    ],
    "kind": "schematic",
    "titleEn": "Which LoRA and QLoRA choices would you test rather than assume?",
    "titleKo": "LoRA·QLoRA에서 무엇을 가정하지 않고 실험하겠습니까?"
  },
  {
    "id": "V6-103",
    "nodes": [
      {
        "id": "n0",
        "en": "Failure diagnosis",
        "ko": "실패 진단",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Missing / stale facts",
        "ko": "누락·오래된 사실",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Desired behavior examples",
        "ko": "원하는 행동 예제",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Chosen / rejected pairs",
        "ko": "선택·거절 응답 쌍",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Data / RAG repair",
        "ko": "데이터·RAG 개선",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "SFT objective",
        "ko": "SFT 목적함수",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Policy + reference scores",
        "ko": "정책·참조 점수",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "DPO preference objective",
        "ko": "DPO 선호 목적함수",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Evidence-based labeling",
        "ko": "근거 기반 라벨링",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Held-out task + safety",
        "ko": "미사용 과제·안전",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Regression limits",
        "ko": "회귀 한도",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Promotion decision",
        "ko": "승격 결정",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "decision",
        "en": "knowledge issue",
        "ko": "지식 문제"
      },
      {
        "from": "n0",
        "to": "n2",
        "type": "decision",
        "en": "behavior issue",
        "ko": "행동 문제"
      },
      {
        "from": "n0",
        "to": "n3",
        "type": "decision",
        "en": "preference issue",
        "ko": "선호 문제"
      },
      {
        "from": "n1",
        "to": "n4",
        "type": "decision",
        "en": "refresh evidence",
        "ko": "근거 갱신"
      },
      {
        "from": "n2",
        "to": "n5",
        "type": "artifact",
        "en": "demonstrations",
        "ko": "시범 데이터"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "artifact",
        "en": "preference pairs",
        "ko": "선호 쌍"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "relative likelihoods",
        "ko": "상대 우도"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "control",
        "en": "correctness over style",
        "ko": "문체보다 정확성"
      },
      {
        "from": "n4",
        "to": "n9",
        "type": "decision",
        "en": "compare candidate",
        "ko": "후보 비교"
      },
      {
        "from": "n5",
        "to": "n9",
        "type": "decision",
        "en": "compare candidate",
        "ko": "후보 비교"
      },
      {
        "from": "n7",
        "to": "n9",
        "type": "decision",
        "en": "compare candidate",
        "ko": "후보 비교"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "control",
        "en": "protect baseline",
        "ko": "기존 성능 보호"
      },
      {
        "from": "n9",
        "to": "n11",
        "type": "decision",
        "en": "measured improvement",
        "ko": "측정한 개선"
      }
    ],
    "notes": [
      {
        "en": "RAG, SFT and DPO solve different failure mechanisms; they are not mandatory consecutive stages.",
        "ko": "RAG·SFT·DPO는 다른 실패 원인을 다루며 필수 연속 단계가 아닙니다."
      },
      {
        "en": "Preference optimization does not update a factual database and can reward polished errors.",
        "ko": "선호 최적화는 사실 DB 갱신이 아니며 매끄러운 오류를 강화할 수 있습니다."
      }
    ],
    "refs": [
      "dpo",
      "sft",
      "ragpaper62"
    ],
    "kind": "schematic",
    "titleEn": "When would you use SFT, DPO or a retrieval change?",
    "titleKo": "언제 SFT·DPO·검색 개선을 각각 선택하겠습니까?"
  },
  {
    "id": "V6-104",
    "nodes": [
      {
        "id": "n0",
        "en": "Rights-cleared data",
        "ko": "권리 확인 데이터",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Dedup + group split",
        "ko": "중복 제거·그룹 분리",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Chat template / masks",
        "ko": "채팅 템플릿·마스크",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Training job",
        "ko": "학습 작업",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned checkpoint",
        "ko": "버전 체크포인트",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Held-out evaluation",
        "ko": "미사용 평가",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Approval / registry",
        "ko": "승인·레지스트리",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Serving rollout",
        "ko": "서빙 배포",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Dataset / code manifest",
        "ko": "데이터·코드 명세",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / cache policy",
        "ko": "재시도·캐시 정책",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Previous known-good",
        "ko": "이전 검증 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Production feedback",
        "ko": "운영 피드백",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "provenance",
        "ko": "출처"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "train split only",
        "ko": "학습 분리만"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "token batches",
        "ko": "토큰 배치"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "artifact",
        "en": "checkpoint",
        "ko": "체크포인트"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "candidate",
        "ko": "후보"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "decision",
        "en": "quality / safety gate",
        "ko": "품질·안전 관문"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "explicit promotion",
        "ko": "명시적 승격"
      },
      {
        "from": "n8",
        "to": "n3",
        "type": "artifact",
        "en": "reproducible inputs",
        "ko": "재현 입력"
      },
      {
        "from": "n9",
        "to": "n3",
        "type": "control",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n7",
        "type": "failure",
        "en": "rollback route",
        "ko": "롤백 경로"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "observations",
        "ko": "관측 결과"
      },
      {
        "from": "n11",
        "to": "n0",
        "type": "control",
        "en": "verify before reuse",
        "ko": "재사용 전 검증"
      }
    ],
    "notes": [
      {
        "en": "A finished job or registry entry is not automatic permission to serve traffic.",
        "ko": "작업 완료·레지스트리 등록은 자동 트래픽 승격이 아닙니다."
      },
      {
        "en": "Keep final test data outside iterative tuning; track tokenizer, template and adapter versions.",
        "ko": "최종 테스트는 반복 튜닝과 분리하고 토크나이저·템플릿·어댑터 버전을 기록합니다."
      },
      {
        "en": "Kubeflow or a managed service can orchestrate this lifecycle; use is a proposal unless verified.",
        "ko": "Kubeflow·관리형 서비스로 조율할 수 있지만 확인 전에는 도입 제안입니다."
      }
    ],
    "refs": [
      "sft",
      "mlops",
      "gcptrain"
    ],
    "original": {
      "title": "Google Cloud · official MLOps CT diagram",
      "page": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "image": "https://docs.cloud.google.com/static/architecture/images/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning-3-ml-automation-ct.svg"
    },
    "kind": "schematic",
    "titleEn": "How would you stop fine-tuning from damaging existing product capabilities?",
    "titleKo": "파인튜닝으로 기존 제품 역량이 손상되는 것을 어떻게 막겠습니까?"
  },
  {
    "id": "V6-06",
    "nodes": [
      {
        "id": "n0",
        "en": "Tenant + campaign goal",
        "ko": "테넌트·캠페인 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "AI assistant / ELM adapter",
        "ko": "AI·ELM 어댑터",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Read contract / gateway",
        "ko": "조회 계약·게이트웨이",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Catalogue / inventory",
        "ko": "카탈로그·재고",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Evidence + constraints",
        "ko": "근거·제약 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Optimizer or rules",
        "ko": "최적화·규칙",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Versioned proposal",
        "ko": "버전 제안",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Human approval",
        "ko": "사람 승인",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authoritative booking API",
        "ko": "권위 있는 예약 API",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Transaction / concurrency",
        "ko": "트랜잭션·동시성",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Action receipt / reconcile",
        "ko": "실행 결과·대조",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Rights + current policy",
        "ko": "권리·현재 정책",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "authorized goal",
        "ko": "허용 목표"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "read request",
        "ko": "조회 요청"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "supported interface",
        "ko": "지원 인터페이스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "metadata / availability",
        "ko": "메타데이터·가용성"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "hard constraints",
        "ko": "필수 제약"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "feasible candidate",
        "ko": "실행 가능 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "approval policy",
        "ko": "승인 정책"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "explicit commit",
        "ko": "명시적 커밋"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "idempotent transaction",
        "ko": "멱등 트랜잭션"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "data",
        "en": "receipt",
        "ko": "결과 확인"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "control",
        "en": "recheck live rights",
        "ko": "실시간 권리 확인"
      },
      {
        "from": "n10",
        "to": "n8",
        "type": "failure",
        "en": "query uncertain action",
        "ko": "불확실 실행 조회"
      }
    ],
    "notes": [
      {
        "en": "Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.",
        "ko": "제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다."
      },
      {
        "en": "Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.",
        "ko": "검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다."
      },
      {
        "en": "Media products may have distinct owners and contracts; avoid direct cross-product database writes.",
        "ko": "미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다."
      }
    ],
    "refs": [
      "cataneo62",
      "primer62",
      "mydas"
    ],
    "kind": "schematic",
    "titleEn": "What would your first BEN and Cataneo integration look like?",
    "titleKo": "BEN과 Cataneo를 연결하는 첫 제품을 어떻게 설계하겠습니까?"
  },
  {
    "id": "V6-07",
    "nodes": [
      {
        "id": "n0",
        "en": "Tenant + campaign goal",
        "ko": "테넌트·캠페인 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "AI assistant / ELM adapter",
        "ko": "AI·ELM 어댑터",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Read contract / gateway",
        "ko": "조회 계약·게이트웨이",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Catalogue / inventory",
        "ko": "카탈로그·재고",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Evidence + constraints",
        "ko": "근거·제약 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Optimizer or rules",
        "ko": "최적화·규칙",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Versioned proposal",
        "ko": "버전 제안",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Human approval",
        "ko": "사람 승인",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authoritative booking API",
        "ko": "권위 있는 예약 API",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Transaction / concurrency",
        "ko": "트랜잭션·동시성",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Action receipt / reconcile",
        "ko": "실행 결과·대조",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Rights + current policy",
        "ko": "권리·현재 정책",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "authorized goal",
        "ko": "허용 목표"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "read request",
        "ko": "조회 요청"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "supported interface",
        "ko": "지원 인터페이스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "metadata / availability",
        "ko": "메타데이터·가용성"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "hard constraints",
        "ko": "필수 제약"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "feasible candidate",
        "ko": "실행 가능 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "approval policy",
        "ko": "승인 정책"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "explicit commit",
        "ko": "명시적 커밋"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "idempotent transaction",
        "ko": "멱등 트랜잭션"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "data",
        "en": "receipt",
        "ko": "결과 확인"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "control",
        "en": "recheck live rights",
        "ko": "실시간 권리 확인"
      },
      {
        "from": "n10",
        "to": "n8",
        "type": "failure",
        "en": "query uncertain action",
        "ko": "불확실 실행 조회"
      }
    ],
    "notes": [
      {
        "en": "Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.",
        "ko": "제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다."
      },
      {
        "en": "Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.",
        "ko": "검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다."
      },
      {
        "en": "Media products may have distinct owners and contracts; avoid direct cross-product database writes.",
        "ko": "미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다."
      }
    ],
    "refs": [
      "cataneo62",
      "primer62",
      "mydas"
    ],
    "kind": "schematic",
    "titleEn": "Would you integrate MYDAS through APIs, MCP, or direct database access?",
    "titleKo": "MYDAS 연동에 API, MCP, 직접 DB 접근 중 무엇을 선택하겠습니까?"
  },
  {
    "id": "V6-08",
    "nodes": [
      {
        "id": "n0",
        "en": "Tenant + campaign goal",
        "ko": "테넌트·캠페인 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "AI assistant / ELM adapter",
        "ko": "AI·ELM 어댑터",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Read contract / gateway",
        "ko": "조회 계약·게이트웨이",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Catalogue / inventory",
        "ko": "카탈로그·재고",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Evidence + constraints",
        "ko": "근거·제약 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Optimizer or rules",
        "ko": "최적화·규칙",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Versioned proposal",
        "ko": "버전 제안",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Human approval",
        "ko": "사람 승인",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authoritative booking API",
        "ko": "권위 있는 예약 API",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Transaction / concurrency",
        "ko": "트랜잭션·동시성",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Action receipt / reconcile",
        "ko": "실행 결과·대조",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Rights + current policy",
        "ko": "권리·현재 정책",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "authorized goal",
        "ko": "허용 목표"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "read request",
        "ko": "조회 요청"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "supported interface",
        "ko": "지원 인터페이스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "metadata / availability",
        "ko": "메타데이터·가용성"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "hard constraints",
        "ko": "필수 제약"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "feasible candidate",
        "ko": "실행 가능 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "approval policy",
        "ko": "승인 정책"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "explicit commit",
        "ko": "명시적 커밋"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "idempotent transaction",
        "ko": "멱등 트랜잭션"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "data",
        "en": "receipt",
        "ko": "결과 확인"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "control",
        "en": "recheck live rights",
        "ko": "실시간 권리 확인"
      },
      {
        "from": "n10",
        "to": "n8",
        "type": "failure",
        "en": "query uncertain action",
        "ko": "불확실 실행 조회"
      }
    ],
    "notes": [
      {
        "en": "Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.",
        "ko": "제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다."
      },
      {
        "en": "Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.",
        "ko": "검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다."
      },
      {
        "en": "Media products may have distinct owners and contracts; avoid direct cross-product database writes.",
        "ko": "미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다."
      }
    ],
    "refs": [
      "cataneo62",
      "primer62",
      "mydas"
    ],
    "kind": "schematic",
    "titleEn": "How would you prevent an agent from double-booking advertising inventory?",
    "titleKo": "에이전트의 광고 재고 중복 부킹을 어떻게 막겠습니까?"
  },
  {
    "id": "V6-09",
    "nodes": [
      {
        "id": "n0",
        "en": "Tenant + campaign goal",
        "ko": "테넌트·캠페인 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "AI assistant / ELM adapter",
        "ko": "AI·ELM 어댑터",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Read contract / gateway",
        "ko": "조회 계약·게이트웨이",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Catalogue / inventory",
        "ko": "카탈로그·재고",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Evidence + constraints",
        "ko": "근거·제약 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Optimizer or rules",
        "ko": "최적화·규칙",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Versioned proposal",
        "ko": "버전 제안",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Human approval",
        "ko": "사람 승인",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authoritative booking API",
        "ko": "권위 있는 예약 API",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Transaction / concurrency",
        "ko": "트랜잭션·동시성",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Action receipt / reconcile",
        "ko": "실행 결과·대조",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Rights + current policy",
        "ko": "권리·현재 정책",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "authorized goal",
        "ko": "허용 목표"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "read request",
        "ko": "조회 요청"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "supported interface",
        "ko": "지원 인터페이스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "metadata / availability",
        "ko": "메타데이터·가용성"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "hard constraints",
        "ko": "필수 제약"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "feasible candidate",
        "ko": "실행 가능 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "approval policy",
        "ko": "승인 정책"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "explicit commit",
        "ko": "명시적 커밋"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "idempotent transaction",
        "ko": "멱등 트랜잭션"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "data",
        "en": "receipt",
        "ko": "결과 확인"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "control",
        "en": "recheck live rights",
        "ko": "실시간 권리 확인"
      },
      {
        "from": "n10",
        "to": "n8",
        "type": "failure",
        "en": "query uncertain action",
        "ko": "불확실 실행 조회"
      }
    ],
    "notes": [
      {
        "en": "Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.",
        "ko": "제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다."
      },
      {
        "en": "Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.",
        "ko": "검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다."
      },
      {
        "en": "Media products may have distinct owners and contracts; avoid direct cross-product database writes.",
        "ko": "미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다."
      }
    ],
    "refs": [
      "cataneo62",
      "primer62",
      "mydas",
      "mytos",
      "amm",
      "myoc",
      "myfc"
    ],
    "kind": "schematic",
    "titleEn": "How would you connect MYDAS, MYTOS and agency workflows?",
    "titleKo": "MYDAS·MYTOS와 대행사 업무를 어떻게 연결하겠습니까?"
  },
  {
    "id": "V6-10",
    "nodes": [
      {
        "id": "n0",
        "en": "Tenant + campaign goal",
        "ko": "테넌트·캠페인 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "AI assistant / ELM adapter",
        "ko": "AI·ELM 어댑터",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Read contract / gateway",
        "ko": "조회 계약·게이트웨이",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Catalogue / inventory",
        "ko": "카탈로그·재고",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Evidence + constraints",
        "ko": "근거·제약 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Optimizer or rules",
        "ko": "최적화·규칙",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Versioned proposal",
        "ko": "버전 제안",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Human approval",
        "ko": "사람 승인",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authoritative booking API",
        "ko": "권위 있는 예약 API",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Transaction / concurrency",
        "ko": "트랜잭션·동시성",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Action receipt / reconcile",
        "ko": "실행 결과·대조",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Rights + current policy",
        "ko": "권리·현재 정책",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "authorized goal",
        "ko": "허용 목표"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "read request",
        "ko": "조회 요청"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "supported interface",
        "ko": "지원 인터페이스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "metadata / availability",
        "ko": "메타데이터·가용성"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "hard constraints",
        "ko": "필수 제약"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "feasible candidate",
        "ko": "실행 가능 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "approval policy",
        "ko": "승인 정책"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "explicit commit",
        "ko": "명시적 커밋"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "idempotent transaction",
        "ko": "멱등 트랜잭션"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "data",
        "en": "receipt",
        "ko": "결과 확인"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "control",
        "en": "recheck live rights",
        "ko": "실시간 권리 확인"
      },
      {
        "from": "n10",
        "to": "n8",
        "type": "failure",
        "en": "query uncertain action",
        "ko": "불확실 실행 조회"
      }
    ],
    "notes": [
      {
        "en": "Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.",
        "ko": "제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다."
      },
      {
        "en": "Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.",
        "ko": "검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다."
      },
      {
        "en": "Media products may have distinct owners and contracts; avoid direct cross-product database writes.",
        "ko": "미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다."
      }
    ],
    "refs": [
      "cataneo62",
      "primer62",
      "mydas",
      "ben",
      "oci"
    ],
    "kind": "schematic",
    "titleEn": "Where should optimization end and generative AI begin?",
    "titleKo": "최적화와 생성형 AI의 역할은 어떻게 구분합니까?"
  },
  {
    "id": "V6-41",
    "nodes": [
      {
        "id": "n0",
        "en": "Legacy system of record",
        "ko": "레거시 원장",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Business transaction",
        "ko": "업무 트랜잭션",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Outbox in same database",
        "ko": "동일 DB 아웃박스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "CDC / relay",
        "ko": "CDC·릴레이",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned event log",
        "ko": "버전 이벤트 로그",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Idempotent consumer",
        "ko": "멱등 소비자",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Derived index / cache",
        "ko": "파생 인덱스·캐시",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "AI read API",
        "ko": "AI 조회 API",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authorized write service",
        "ko": "권한 검증 쓰기 서비스",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Action ID / reconcile",
        "ko": "실행 ID·대조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delete / ACL changes",
        "ko": "삭제·권한 변경",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Lag + rebuild monitoring",
        "ko": "지연·재구축 관측",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "business update",
        "ko": "업무 갱신"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "atomic transaction",
        "ko": "원자 트랜잭션"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "committed outbox",
        "ko": "커밋된 아웃박스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "at-least-once relay",
        "ko": "재전달 가능 릴레이"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "entity + version",
        "ko": "개체·버전"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "artifact",
        "en": "projection update",
        "ko": "파생 뷰 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "possibly stale read",
        "ko": "지연 가능한 조회"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "action request only",
        "ko": "실행 요청만"
      },
      {
        "from": "n8",
        "to": "n0",
        "type": "control",
        "en": "recheck current authority",
        "ko": "현재 원장 재확인"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "idempotency / recovery",
        "ko": "멱등·복구"
      },
      {
        "from": "n10",
        "to": "n5",
        "type": "control",
        "en": "revoke / tombstone",
        "ko": "회수·삭제 표식"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "data",
        "en": "lag / reconciliation",
        "ko": "지연·대조"
      }
    ],
    "notes": [
      {
        "en": "The outbox is committed with the business change; the relay is not a distributed atomic transaction.",
        "ko": "아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다."
      },
      {
        "en": "Indexes and caches are derived, not the authority for bookings or permissions.",
        "ko": "인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다."
      },
      {
        "en": "Samyang store separation is a design explanation; this is not its verified runtime topology.",
        "ko": "삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다."
      }
    ],
    "refs": [
      "debezium",
      "kafka62",
      "rag"
    ],
    "kind": "schematic",
    "titleEn": "Why did you separate Snowflake, PostgreSQL and MongoDB at Samyang?",
    "titleKo": "삼양에서 Snowflake, PostgreSQL과 MongoDB를 분리한 이유는 무엇입니까?"
  },
  {
    "id": "V6-42",
    "nodes": [
      {
        "id": "n0",
        "en": "Legacy system of record",
        "ko": "레거시 원장",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Business transaction",
        "ko": "업무 트랜잭션",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Outbox in same database",
        "ko": "동일 DB 아웃박스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "CDC / relay",
        "ko": "CDC·릴레이",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned event log",
        "ko": "버전 이벤트 로그",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Idempotent consumer",
        "ko": "멱등 소비자",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Derived index / cache",
        "ko": "파생 인덱스·캐시",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "AI read API",
        "ko": "AI 조회 API",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authorized write service",
        "ko": "권한 검증 쓰기 서비스",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Action ID / reconcile",
        "ko": "실행 ID·대조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delete / ACL changes",
        "ko": "삭제·권한 변경",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Lag + rebuild monitoring",
        "ko": "지연·재구축 관측",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "business update",
        "ko": "업무 갱신"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "atomic transaction",
        "ko": "원자 트랜잭션"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "committed outbox",
        "ko": "커밋된 아웃박스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "at-least-once relay",
        "ko": "재전달 가능 릴레이"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "entity + version",
        "ko": "개체·버전"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "artifact",
        "en": "projection update",
        "ko": "파생 뷰 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "possibly stale read",
        "ko": "지연 가능한 조회"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "action request only",
        "ko": "실행 요청만"
      },
      {
        "from": "n8",
        "to": "n0",
        "type": "control",
        "en": "recheck current authority",
        "ko": "현재 원장 재확인"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "idempotency / recovery",
        "ko": "멱등·복구"
      },
      {
        "from": "n10",
        "to": "n5",
        "type": "control",
        "en": "revoke / tombstone",
        "ko": "회수·삭제 표식"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "data",
        "en": "lag / reconciliation",
        "ko": "지연·대조"
      }
    ],
    "notes": [
      {
        "en": "The outbox is committed with the business change; the relay is not a distributed atomic transaction.",
        "ko": "아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다."
      },
      {
        "en": "Indexes and caches are derived, not the authority for bookings or permissions.",
        "ko": "인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다."
      },
      {
        "en": "Samyang store separation is a design explanation; this is not its verified runtime topology.",
        "ko": "삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다."
      }
    ],
    "refs": [
      "debezium",
      "kafka62",
      "postgres",
      "owasp"
    ],
    "kind": "schematic",
    "titleEn": "How would you add AI around a legacy MES or ERP safely?",
    "titleKo": "기존 MES·ERP 주변에 AI를 어떻게 안전하게 추가합니까?"
  },
  {
    "id": "V6-43",
    "nodes": [
      {
        "id": "n0",
        "en": "Legacy system of record",
        "ko": "레거시 원장",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Business transaction",
        "ko": "업무 트랜잭션",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Outbox in same database",
        "ko": "동일 DB 아웃박스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "CDC / relay",
        "ko": "CDC·릴레이",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned event log",
        "ko": "버전 이벤트 로그",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Idempotent consumer",
        "ko": "멱등 소비자",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Derived index / cache",
        "ko": "파생 인덱스·캐시",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "AI read API",
        "ko": "AI 조회 API",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authorized write service",
        "ko": "권한 검증 쓰기 서비스",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Action ID / reconcile",
        "ko": "실행 ID·대조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delete / ACL changes",
        "ko": "삭제·권한 변경",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Lag + rebuild monitoring",
        "ko": "지연·재구축 관측",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "business update",
        "ko": "업무 갱신"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "atomic transaction",
        "ko": "원자 트랜잭션"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "committed outbox",
        "ko": "커밋된 아웃박스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "at-least-once relay",
        "ko": "재전달 가능 릴레이"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "entity + version",
        "ko": "개체·버전"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "artifact",
        "en": "projection update",
        "ko": "파생 뷰 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "possibly stale read",
        "ko": "지연 가능한 조회"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "action request only",
        "ko": "실행 요청만"
      },
      {
        "from": "n8",
        "to": "n0",
        "type": "control",
        "en": "recheck current authority",
        "ko": "현재 원장 재확인"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "idempotency / recovery",
        "ko": "멱등·복구"
      },
      {
        "from": "n10",
        "to": "n5",
        "type": "control",
        "en": "revoke / tombstone",
        "ko": "회수·삭제 표식"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "data",
        "en": "lag / reconciliation",
        "ko": "지연·대조"
      }
    ],
    "notes": [
      {
        "en": "The outbox is committed with the business change; the relay is not a distributed atomic transaction.",
        "ko": "아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다."
      },
      {
        "en": "Indexes and caches are derived, not the authority for bookings or permissions.",
        "ko": "인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다."
      },
      {
        "en": "Samyang store separation is a design explanation; this is not its verified runtime topology.",
        "ko": "삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다."
      }
    ],
    "refs": [
      "debezium",
      "kafka62",
      "kafka",
      "postgres"
    ],
    "kind": "schematic",
    "titleEn": "How would you connect events, CDC and an outbox?",
    "titleKo": "이벤트·CDC·outbox를 어떻게 연결합니까?"
  },
  {
    "id": "V6-44",
    "nodes": [
      {
        "id": "n0",
        "en": "Legacy system of record",
        "ko": "레거시 원장",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Business transaction",
        "ko": "업무 트랜잭션",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Outbox in same database",
        "ko": "동일 DB 아웃박스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "CDC / relay",
        "ko": "CDC·릴레이",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned event log",
        "ko": "버전 이벤트 로그",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Idempotent consumer",
        "ko": "멱등 소비자",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Derived index / cache",
        "ko": "파생 인덱스·캐시",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "AI read API",
        "ko": "AI 조회 API",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authorized write service",
        "ko": "권한 검증 쓰기 서비스",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Action ID / reconcile",
        "ko": "실행 ID·대조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delete / ACL changes",
        "ko": "삭제·권한 변경",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Lag + rebuild monitoring",
        "ko": "지연·재구축 관측",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "business update",
        "ko": "업무 갱신"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "atomic transaction",
        "ko": "원자 트랜잭션"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "committed outbox",
        "ko": "커밋된 아웃박스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "at-least-once relay",
        "ko": "재전달 가능 릴레이"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "entity + version",
        "ko": "개체·버전"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "artifact",
        "en": "projection update",
        "ko": "파생 뷰 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "possibly stale read",
        "ko": "지연 가능한 조회"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "action request only",
        "ko": "실행 요청만"
      },
      {
        "from": "n8",
        "to": "n0",
        "type": "control",
        "en": "recheck current authority",
        "ko": "현재 원장 재확인"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "idempotency / recovery",
        "ko": "멱등·복구"
      },
      {
        "from": "n10",
        "to": "n5",
        "type": "control",
        "en": "revoke / tombstone",
        "ko": "회수·삭제 표식"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "data",
        "en": "lag / reconciliation",
        "ko": "지연·대조"
      }
    ],
    "notes": [
      {
        "en": "The outbox is committed with the business change; the relay is not a distributed atomic transaction.",
        "ko": "아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다."
      },
      {
        "en": "Indexes and caches are derived, not the authority for bookings or permissions.",
        "ko": "인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다."
      },
      {
        "en": "Samyang store separation is a design explanation; this is not its verified runtime topology.",
        "ko": "삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다."
      }
    ],
    "refs": [
      "debezium",
      "kafka62",
      "kafka",
      "rag"
    ],
    "kind": "schematic",
    "titleEn": "How do you handle schema evolution and data lineage?",
    "titleKo": "스키마 변경과 데이터 계보를 어떻게 다룹니까?"
  },
  {
    "id": "V6-45",
    "nodes": [
      {
        "id": "n0",
        "en": "Legacy system of record",
        "ko": "레거시 원장",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Business transaction",
        "ko": "업무 트랜잭션",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Outbox in same database",
        "ko": "동일 DB 아웃박스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "CDC / relay",
        "ko": "CDC·릴레이",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned event log",
        "ko": "버전 이벤트 로그",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Idempotent consumer",
        "ko": "멱등 소비자",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Derived index / cache",
        "ko": "파생 인덱스·캐시",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "AI read API",
        "ko": "AI 조회 API",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authorized write service",
        "ko": "권한 검증 쓰기 서비스",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Action ID / reconcile",
        "ko": "실행 ID·대조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delete / ACL changes",
        "ko": "삭제·권한 변경",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Lag + rebuild monitoring",
        "ko": "지연·재구축 관측",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "business update",
        "ko": "업무 갱신"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "atomic transaction",
        "ko": "원자 트랜잭션"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "committed outbox",
        "ko": "커밋된 아웃박스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "at-least-once relay",
        "ko": "재전달 가능 릴레이"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "entity + version",
        "ko": "개체·버전"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "artifact",
        "en": "projection update",
        "ko": "파생 뷰 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "possibly stale read",
        "ko": "지연 가능한 조회"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "action request only",
        "ko": "실행 요청만"
      },
      {
        "from": "n8",
        "to": "n0",
        "type": "control",
        "en": "recheck current authority",
        "ko": "현재 원장 재확인"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "idempotency / recovery",
        "ko": "멱등·복구"
      },
      {
        "from": "n10",
        "to": "n5",
        "type": "control",
        "en": "revoke / tombstone",
        "ko": "회수·삭제 표식"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "data",
        "en": "lag / reconciliation",
        "ko": "지연·대조"
      }
    ],
    "notes": [
      {
        "en": "The outbox is committed with the business change; the relay is not a distributed atomic transaction.",
        "ko": "아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다."
      },
      {
        "en": "Indexes and caches are derived, not the authority for bookings or permissions.",
        "ko": "인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다."
      },
      {
        "en": "Samyang store separation is a design explanation; this is not its verified runtime topology.",
        "ko": "삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다."
      }
    ],
    "refs": [
      "debezium",
      "kafka62",
      "postgres",
      "k8s"
    ],
    "kind": "schematic",
    "titleEn": "How would you migrate without interrupting operations?",
    "titleKo": "운영을 중단하지 않고 어떻게 전환합니까?"
  },
  {
    "id": "V6-94",
    "nodes": [
      {
        "id": "n0",
        "en": "Versioned documents",
        "ko": "버전 문서",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Durable job queue",
        "ko": "영속 작업 큐",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Classify / parse",
        "ko": "분류·파싱",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Extract / model step",
        "ko": "추출·모델 단계",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Source evidence links",
        "ko": "원본 근거 연결",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Schema / rule validation",
        "ko": "스키마·규칙 검증",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Human exception review",
        "ko": "사람 예외 검토",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Business result store",
        "ko": "업무 결과 저장",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Job ID / state machine",
        "ko": "작업 ID·상태 머신",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Bounded retries / DLQ",
        "ko": "제한 재시도·DLQ",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Artifact versions",
        "ko": "아티팩트 버전",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Latency / success traces",
        "ko": "지연·성공 추적",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "object reference",
        "ko": "객체 참조"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "claim job",
        "ko": "작업 수신"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "parsed content",
        "ko": "파싱 내용"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "claims + spans",
        "ko": "주장·원문 위치"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "proof linked",
        "ko": "근거 연결"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "failure",
        "en": "uncertain / invalid",
        "ko": "불확실·오류"
      },
      {
        "from": "n5",
        "to": "n7",
        "type": "data",
        "en": "validated result",
        "ko": "검증 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "approved correction",
        "ko": "승인 수정"
      },
      {
        "from": "n8",
        "to": "n7",
        "type": "control",
        "en": "idempotent commit",
        "ko": "멱등 커밋"
      },
      {
        "from": "n9",
        "to": "n1",
        "type": "failure",
        "en": "retry policy",
        "ko": "재시도 정책"
      },
      {
        "from": "n10",
        "to": "n3",
        "type": "artifact",
        "en": "model / prompt",
        "ko": "모델·프롬프트"
      },
      {
        "from": "n7",
        "to": "n11",
        "type": "data",
        "en": "outcome",
        "ko": "결과"
      }
    ],
    "notes": [
      {
        "en": "CPU parsing, GPU inference and human review are separate capacity stages.",
        "ko": "CPU 파싱·GPU 추론·사람 검토는 별도 용량 단계입니다."
      },
      {
        "en": "An H100 is an optional proposed inference target, not a confirmed deployment count.",
        "ko": "H100은 제안 가능한 추론 대상이며 확인된 배포 수량이 아닙니다."
      },
      {
        "en": "Processing success is not field accuracy; acknowledge only after durable completion.",
        "ko": "처리 성공률은 필드 정확도가 아니며 영속 완료 후 확인 처리합니다."
      }
    ],
    "refs": [
      "sqs",
      "mlops"
    ],
    "kind": "schematic",
    "titleEn": "How would you build a recoverable document-processing workflow on AWS?",
    "titleKo": "AWS에서 복구 가능한 문서 처리 흐름을 어떻게 만들겠습니까?"
  },
  {
    "id": "V6-98",
    "nodes": [
      {
        "id": "n0",
        "en": "Producer + event ID",
        "ko": "생산자·이벤트 ID",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Pub/Sub topic",
        "ko": "Pub/Sub 토픽",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Subscription delivery",
        "ko": "구독 전달",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Bounded AI worker",
        "ko": "제한된 AI 워커",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Schema / version check",
        "ko": "스키마·버전 확인",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Business DB transaction",
        "ko": "업무 DB 트랜잭션",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Durable completion record",
        "ko": "영속 완료 기록",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Acknowledge message",
        "ko": "메시지 확인 처리",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Idempotency key",
        "ko": "멱등 키",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Retry / dead-letter",
        "ko": "재시도·DLQ",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Replay / reconcile",
        "ko": "재처리·대조",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "External side effects",
        "ko": "외부 부수 효과",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "versioned event",
        "ko": "버전 이벤트"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "subscription contract",
        "ko": "구독 계약"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "delivery may repeat",
        "ko": "재전달 가능"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "validate input",
        "ko": "입력 검증"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "apply change",
        "ko": "변경 적용"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "artifact",
        "en": "atomic local result",
        "ko": "로컬 원자 결과"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "ack after commit",
        "ko": "커밋 후 확인"
      },
      {
        "from": "n8",
        "to": "n5",
        "type": "control",
        "en": "deduplicate",
        "ko": "중복 방지"
      },
      {
        "from": "n9",
        "to": "n2",
        "type": "failure",
        "en": "bounded retry",
        "ko": "제한 재시도"
      },
      {
        "from": "n10",
        "to": "n6",
        "type": "control",
        "en": "inspect uncertain state",
        "ko": "불확실 상태 확인"
      },
      {
        "from": "n5",
        "to": "n11",
        "type": "control",
        "en": "own action contract",
        "ko": "별도 실행 계약"
      }
    ],
    "notes": [
      {
        "en": "Exactly-once delivery has documented subscription and regional conditions.",
        "ko": "정확히 한 번 전달에는 문서화된 구독·리전 조건이 있습니다."
      },
      {
        "en": "It is not an atomic transaction between Pub/Sub and an external database or payment system.",
        "ko": "Pub/Sub와 외부 DB·결제 시스템 사이의 원자 트랜잭션은 아닙니다."
      }
    ],
    "refs": [
      "pubsub"
    ],
    "kind": "schematic",
    "titleEn": "How would you make a Pub/Sub-driven AI integration safe to replay?",
    "titleKo": "Pub/Sub 기반 AI 연동을 어떻게 안전하게 재처리하겠습니까?"
  },
  {
    "id": "V6-105",
    "nodes": [
      {
        "id": "n0",
        "en": "Legacy system of record",
        "ko": "레거시 원장",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Business transaction",
        "ko": "업무 트랜잭션",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Outbox in same database",
        "ko": "동일 DB 아웃박스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "CDC / relay",
        "ko": "CDC·릴레이",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned event log",
        "ko": "버전 이벤트 로그",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Idempotent consumer",
        "ko": "멱등 소비자",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Derived index / cache",
        "ko": "파생 인덱스·캐시",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "AI read API",
        "ko": "AI 조회 API",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authorized write service",
        "ko": "권한 검증 쓰기 서비스",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Action ID / reconcile",
        "ko": "실행 ID·대조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delete / ACL changes",
        "ko": "삭제·권한 변경",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Lag + rebuild monitoring",
        "ko": "지연·재구축 관측",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "business update",
        "ko": "업무 갱신"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "atomic transaction",
        "ko": "원자 트랜잭션"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "committed outbox",
        "ko": "커밋된 아웃박스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "at-least-once relay",
        "ko": "재전달 가능 릴레이"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "entity + version",
        "ko": "개체·버전"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "artifact",
        "en": "projection update",
        "ko": "파생 뷰 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "possibly stale read",
        "ko": "지연 가능한 조회"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "action request only",
        "ko": "실행 요청만"
      },
      {
        "from": "n8",
        "to": "n0",
        "type": "control",
        "en": "recheck current authority",
        "ko": "현재 원장 재확인"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "idempotency / recovery",
        "ko": "멱등·복구"
      },
      {
        "from": "n10",
        "to": "n5",
        "type": "control",
        "en": "revoke / tombstone",
        "ko": "회수·삭제 표식"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "data",
        "en": "lag / reconciliation",
        "ko": "지연·대조"
      }
    ],
    "notes": [
      {
        "en": "The outbox is committed with the business change; the relay is not a distributed atomic transaction.",
        "ko": "아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다."
      },
      {
        "en": "Indexes and caches are derived, not the authority for bookings or permissions.",
        "ko": "인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다."
      },
      {
        "en": "Samyang store separation is a design explanation; this is not its verified runtime topology.",
        "ko": "삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다."
      }
    ],
    "refs": [
      "debezium",
      "kafka62",
      "cataneo62"
    ],
    "kind": "schematic",
    "titleEn": "How would you integrate an AI campaign assistant with authoritative media booking?",
    "titleKo": "AI 캠페인 어시스턴트를 권위 있는 미디어 예약 시스템과 어떻게 연동하겠습니까?"
  },
  {
    "id": "V6-106",
    "nodes": [
      {
        "id": "n0",
        "en": "Versioned media assets",
        "ko": "버전 미디어 자산",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Transcript / captions",
        "ko": "전사문·자막",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Descriptive search index",
        "ko": "설명 검색 인덱스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "User + tenant query",
        "ko": "사용자·테넌트 질의",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Rights authority",
        "ko": "권리 원장",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Territory / time / use",
        "ko": "지역·기간·용도",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Authorized retrieval",
        "ko": "권한 검증 검색",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Cited asset versions",
        "ko": "출처 자산 버전",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "AI answer / proposal",
        "ko": "AI 답변·제안",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Publish / booking gate",
        "ko": "게시·예약 관문",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Stale / unknown rights",
        "ko": "오래된·불명확 권리",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Review or refusal",
        "ko": "검토·거절",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "artifact",
        "en": "derived text",
        "ko": "파생 텍스트"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "searchable evidence",
        "ko": "검색 근거"
      },
      {
        "from": "n3",
        "to": "n6",
        "type": "data",
        "en": "identity + query",
        "ko": "신원·질의"
      },
      {
        "from": "n2",
        "to": "n6",
        "type": "data",
        "en": "candidates",
        "ko": "후보"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "control",
        "en": "current rights",
        "ko": "현재 권리"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "control",
        "en": "filter access",
        "ko": "접근 필터"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "allowed results",
        "ko": "허용 결과"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "data",
        "en": "cited context",
        "ko": "출처 문맥"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "proposal only",
        "ko": "제안만"
      },
      {
        "from": "n4",
        "to": "n9",
        "type": "control",
        "en": "recheck intended use",
        "ko": "의도한 사용 재확인"
      },
      {
        "from": "n10",
        "to": "n11",
        "type": "failure",
        "en": "do not infer license",
        "ko": "라이선스 추정 금지"
      }
    ],
    "notes": [
      {
        "en": "Similarity supports discovery, not permission to publish or reserve.",
        "ko": "유사도는 탐색을 지원할 뿐 게시·예약 권한이 아닙니다."
      },
      {
        "en": "Exact metadata fields and rights interfaces must be confirmed with media-platform owners.",
        "ko": "정확한 메타데이터 필드·권리 인터페이스는 플랫폼 담당자와 확인해야 합니다."
      }
    ],
    "refs": [
      "cataneo62",
      "ragpaper62"
    ],
    "kind": "schematic",
    "titleEn": "How would you design AI search over a media catalogue with rights restrictions?",
    "titleKo": "권리 제한이 있는 미디어 카탈로그의 AI 검색을 어떻게 설계하겠습니까?"
  },
  {
    "id": "V6-107",
    "nodes": [
      {
        "id": "n0",
        "en": "Legacy system of record",
        "ko": "레거시 원장",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "Business transaction",
        "ko": "업무 트랜잭션",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Outbox in same database",
        "ko": "동일 DB 아웃박스",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "CDC / relay",
        "ko": "CDC·릴레이",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Versioned event log",
        "ko": "버전 이벤트 로그",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Idempotent consumer",
        "ko": "멱등 소비자",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Derived index / cache",
        "ko": "파생 인덱스·캐시",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "AI read API",
        "ko": "AI 조회 API",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authorized write service",
        "ko": "권한 검증 쓰기 서비스",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Action ID / reconcile",
        "ko": "실행 ID·대조",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Delete / ACL changes",
        "ko": "삭제·권한 변경",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Lag + rebuild monitoring",
        "ko": "지연·재구축 관측",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "business update",
        "ko": "업무 갱신"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "artifact",
        "en": "atomic transaction",
        "ko": "원자 트랜잭션"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "committed outbox",
        "ko": "커밋된 아웃박스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "at-least-once relay",
        "ko": "재전달 가능 릴레이"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "entity + version",
        "ko": "개체·버전"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "artifact",
        "en": "projection update",
        "ko": "파생 뷰 갱신"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "data",
        "en": "possibly stale read",
        "ko": "지연 가능한 조회"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "action request only",
        "ko": "실행 요청만"
      },
      {
        "from": "n8",
        "to": "n0",
        "type": "control",
        "en": "recheck current authority",
        "ko": "현재 원장 재확인"
      },
      {
        "from": "n9",
        "to": "n8",
        "type": "control",
        "en": "idempotency / recovery",
        "ko": "멱등·복구"
      },
      {
        "from": "n10",
        "to": "n5",
        "type": "control",
        "en": "revoke / tombstone",
        "ko": "회수·삭제 표식"
      },
      {
        "from": "n6",
        "to": "n11",
        "type": "data",
        "en": "lag / reconciliation",
        "ko": "지연·대조"
      }
    ],
    "notes": [
      {
        "en": "The outbox is committed with the business change; the relay is not a distributed atomic transaction.",
        "ko": "아웃박스는 업무 변경과 함께 커밋되지만 릴레이가 분산 원자 트랜잭션은 아닙니다."
      },
      {
        "en": "Indexes and caches are derived, not the authority for bookings or permissions.",
        "ko": "인덱스·캐시는 파생 저장소이며 예약·권한의 원장이 아닙니다."
      },
      {
        "en": "Samyang store separation is a design explanation; this is not its verified runtime topology.",
        "ko": "삼양 저장소 분리는 설계 설명이며 실제 운영 토폴로지로 검증된 그림은 아닙니다."
      }
    ],
    "refs": [
      "debezium",
      "kafka62"
    ],
    "kind": "schematic",
    "titleEn": "How would you keep a legacy database, search index and AI cache consistent enough?",
    "titleKo": "레거시 DB·검색 인덱스·AI 캐시의 일관성을 어떻게 관리하겠습니까?"
  },
  {
    "id": "V6-108",
    "nodes": [
      {
        "id": "n0",
        "en": "Tenant + campaign goal",
        "ko": "테넌트·캠페인 목표",
        "x": 50,
        "y": 150
      },
      {
        "id": "n1",
        "en": "AI assistant / ELM adapter",
        "ko": "AI·ELM 어댑터",
        "x": 340,
        "y": 150
      },
      {
        "id": "n2",
        "en": "Read contract / gateway",
        "ko": "조회 계약·게이트웨이",
        "x": 630,
        "y": 150
      },
      {
        "id": "n3",
        "en": "Catalogue / inventory",
        "ko": "카탈로그·재고",
        "x": 920,
        "y": 150
      },
      {
        "id": "n4",
        "en": "Evidence + constraints",
        "ko": "근거·제약 조건",
        "x": 50,
        "y": 340
      },
      {
        "id": "n5",
        "en": "Optimizer or rules",
        "ko": "최적화·규칙",
        "x": 340,
        "y": 340
      },
      {
        "id": "n6",
        "en": "Versioned proposal",
        "ko": "버전 제안",
        "x": 630,
        "y": 340
      },
      {
        "id": "n7",
        "en": "Human approval",
        "ko": "사람 승인",
        "x": 920,
        "y": 340
      },
      {
        "id": "n8",
        "en": "Authoritative booking API",
        "ko": "권위 있는 예약 API",
        "x": 50,
        "y": 530
      },
      {
        "id": "n9",
        "en": "Transaction / concurrency",
        "ko": "트랜잭션·동시성",
        "x": 340,
        "y": 530
      },
      {
        "id": "n10",
        "en": "Action receipt / reconcile",
        "ko": "실행 결과·대조",
        "x": 630,
        "y": 530
      },
      {
        "id": "n11",
        "en": "Rights + current policy",
        "ko": "권리·현재 정책",
        "x": 920,
        "y": 530
      }
    ],
    "edges": [
      {
        "from": "n0",
        "to": "n1",
        "type": "data",
        "en": "authorized goal",
        "ko": "허용 목표"
      },
      {
        "from": "n1",
        "to": "n2",
        "type": "data",
        "en": "read request",
        "ko": "조회 요청"
      },
      {
        "from": "n2",
        "to": "n3",
        "type": "data",
        "en": "supported interface",
        "ko": "지원 인터페이스"
      },
      {
        "from": "n3",
        "to": "n4",
        "type": "data",
        "en": "metadata / availability",
        "ko": "메타데이터·가용성"
      },
      {
        "from": "n4",
        "to": "n5",
        "type": "data",
        "en": "hard constraints",
        "ko": "필수 제약"
      },
      {
        "from": "n5",
        "to": "n6",
        "type": "data",
        "en": "feasible candidate",
        "ko": "실행 가능 후보"
      },
      {
        "from": "n6",
        "to": "n7",
        "type": "control",
        "en": "approval policy",
        "ko": "승인 정책"
      },
      {
        "from": "n7",
        "to": "n8",
        "type": "control",
        "en": "explicit commit",
        "ko": "명시적 커밋"
      },
      {
        "from": "n8",
        "to": "n9",
        "type": "data",
        "en": "idempotent transaction",
        "ko": "멱등 트랜잭션"
      },
      {
        "from": "n9",
        "to": "n10",
        "type": "data",
        "en": "receipt",
        "ko": "결과 확인"
      },
      {
        "from": "n11",
        "to": "n8",
        "type": "control",
        "en": "recheck live rights",
        "ko": "실시간 권리 확인"
      },
      {
        "from": "n10",
        "to": "n8",
        "type": "failure",
        "en": "query uncertain action",
        "ko": "불확실 실행 조회"
      }
    ],
    "notes": [
      {
        "en": "Proposed integration boundary; exact BEN / Cataneo APIs and deployment internals are unverified.",
        "ko": "제안 연동 경계이며 BEN·Cataneo의 정확한 API·배포 내부는 미확인입니다."
      },
      {
        "en": "Catalogue relevance is not a rights decision; a proposal is not an inventory reservation.",
        "ko": "검색 관련성은 권리 판단이 아니며 제안은 재고 예약이 아닙니다."
      },
      {
        "en": "Media products may have distinct owners and contracts; avoid direct cross-product database writes.",
        "ko": "미디어 제품별 담당·계약을 확인하고 제품 간 직접 DB 쓰기를 피합니다."
      }
    ],
    "refs": [
      "cataneo62",
      "primer62"
    ],
    "kind": "schematic",
    "titleEn": "Design a multi-tenant media AI assistant and defend the first production milestone.",
    "titleKo": "멀티테넌트 미디어 AI 어시스턴트를 설계하고 첫 운영 목표를 설명해 주세요."
  }
];
