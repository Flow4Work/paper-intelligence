export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview Paper with an agent",
    "ko": "에이전트와 페이퍼 직접 써보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Build one real screen with Paper MCP.",
      "Note what feels clear and what confuses a new user."
    ],
    "stepsKo": [
      "페이퍼 MCP로 실제 화면 하나 만들어 보기",
      "처음 쓰는 사람이 헷갈릴 지점 적어두기"
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "baseline",
    "phase": 0,
    "start": 2,
    "end": 12,
    "kind": "analytics",
    "en": "Baseline spend and channel data",
    "ko": "채널별 지출 기준선 잡기",
    "channels": [
      "analytics",
      "googleads"
    ],
    "steps": [
      "Pull 90 days of spend, traffic and signups.",
      "Split it by channel, campaign and signup source."
    ],
    "stepsKo": [
      "최근 90일 지출과 유입 가입 기록 모으기",
      "채널과 캠페인, 가입 경로별로 나누기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "metrics-report",
    "phase": 0,
    "start": 8,
    "end": 25,
    "kind": "building",
    "en": "Build the marketing report",
    "ko": "마케팅 리포트 만들기",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Ship one live dashboard for spend and signups.",
      "Add views for active users and paying teams."
    ],
    "stepsKo": [
      "지출과 가입을 한 화면에서 보는 대시보드 만들기",
      "활성 사용자와 유료 팀 지표도 붙이기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline"
    ]
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 8,
    "end": 90,
    "kind": "monitoring",
    "en": "Run the weekly growth review",
    "ko": "주간 마케팅 리뷰 운영",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Review spend, channel and signup numbers weekly.",
      "Log one decision and one owner for each surprise."
    ],
    "stepsKo": [
      "매주 지출과 채널 가입 지표 함께 보기",
      "달라진 점마다 결정과 담당자 한 줄 남기기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline",
      "metrics-report"
    ],
    "repeatEvery": 7
  },
  {
    "id": "message-map",
    "phase": 0,
    "start": 5,
    "end": 16,
    "kind": "planning",
    "en": "Map the Paper message",
    "ko": "페이퍼 핵심 메시지 정리",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "List who buys, why, and the proof points.",
      "Keep one primary line for every channel."
    ],
    "stepsKo": [
      "누가 왜 사는지와 근거 자료 한 장 정리",
      "채널마다 같은 핵심 문장 하나로 맞추기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "customer-interviews"
    ]
  },
  {
    "id": "customer-interviews",
    "phase": 0,
    "start": 3,
    "end": 16,
    "kind": "research",
    "en": "Interview five paying teams",
    "ko": "유료 팀 다섯 곳 인터뷰",
    "channels": [
      "gmail",
      "slack"
    ],
    "steps": [
      "Ask how five teams found Paper and stayed.",
      "Record the exact words they use about it."
    ],
    "stepsKo": [
      "페이퍼를 알게 된 경로와 남은 이유 묻기",
      "고객이 쓰는 표현 그대로 기록하기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "attribution-sync",
    "phase": 0,
    "start": 14,
    "end": 30,
    "kind": "partner",
    "en": "Align attribution with Ops",
    "ko": "운영팀과 성과 측정 기준 맞추기",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Agree one source of truth for channel attribution.",
      "Write the shared definitions into the report."
    ],
    "stepsKo": [
      "채널 기여 기준을 운영팀과 하나로 맞추기",
      "합의한 정의를 리포트에 그대로 적기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline",
      "metrics-report"
    ]
  },
  {
    "id": "demo-videos",
    "phase": 1,
    "start": 14,
    "end": 34,
    "kind": "video",
    "en": "Cut short agent demo videos",
    "ko": "에이전트 시연 영상 만들기",
    "channels": [
      "youtube",
      "product"
    ],
    "steps": [
      "Record three short demos of agents on the canvas.",
      "Edit vertical cuts for YouTube and Instagram."
    ],
    "stepsKo": [
      "캔버스 위 에이전트 시연 영상 세 편 찍기",
      "유튜브와 인스타용 세로 컷으로 편집하기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "message-map"
    ]
  },
  {
    "id": "youtube-ads",
    "phase": 1,
    "start": 16,
    "end": 40,
    "kind": "campaign",
    "en": "Test paid YouTube creatives",
    "ko": "유튜브 광고 소재 테스트",
    "channels": [
      "youtube",
      "googleads"
    ],
    "steps": [
      "Launch three YouTube ad concepts and watch spend.",
      "Kill the weakest after seven days and reallocate."
    ],
    "stepsKo": [
      "유튜브 광고 소재 세 개로 테스트 시작",
      "7일 뒤 성과 낮은 소재 끄고 예산 옮기기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "demo-videos",
      "message-map",
      "baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "signup-test",
    "phase": 2,
    "start": 24,
    "end": 42,
    "kind": "testing",
    "en": "Test the signup page message",
    "ko": "가입 페이지 메시지 실험",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Run an A/B test on the signup page headline.",
      "Hold it two weeks or until the sample settles."
    ],
    "stepsKo": [
      "가입 페이지 첫 문장 A/B 테스트 돌리기",
      "표본이 찰 때까지 2주간 유지하기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "message-map",
      "metrics-report"
    ]
  },
  {
    "id": "creator-seeding",
    "phase": 1,
    "start": 19,
    "end": 48,
    "kind": "seeding",
    "en": "Seed creator sponsorships",
    "ko": "크리에이터 협찬 첫 제안",
    "channels": [
      "youtube",
      "instagram"
    ],
    "steps": [
      "Send ten creator briefs with clear terms and goals.",
      "Track replies, terms and published dates in one sheet."
    ],
    "stepsKo": [
      "조건과 목표를 담은 협찬 제안 열 곳에 보내기",
      "회신과 조건, 게시일을 한 표에 정리하기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "demo-videos",
      "message-map"
    ]
  },
  {
    "id": "instagram-ads",
    "phase": 1,
    "start": 24,
    "end": 52,
    "kind": "campaign",
    "en": "Scale winning Instagram ads",
    "ko": "인스타그램 광고 확장하기",
    "channels": [
      "instagram",
      "meta"
    ],
    "steps": [
      "Move budget to the best performing Instagram cuts.",
      "Test one new placement each week."
    ],
    "stepsKo": [
      "성과 좋은 인스타 소재에 예산 몰아주기",
      "매주 새 지면 하나씩 추가로 테스트하기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "youtube-ads",
      "demo-videos"
    ]
  },
  {
    "id": "case-studies",
    "phase": 2,
    "start": 30,
    "end": 58,
    "kind": "documentation",
    "en": "Publish customer stories",
    "ko": "고객 사례 글 발행하기",
    "channels": [
      "docs"
    ],
    "steps": [
      "Publish two customer stories with real numbers.",
      "Cut each into a short social and blog version."
    ],
    "stepsKo": [
      "숫자와 함께 고객 사례 두 편 발행하기",
      "각 사례를 숏폼과 블로그용으로 다시 쓰기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "customer-interviews",
      "message-map"
    ]
  },
  {
    "id": "monthly-rebalance",
    "phase": 3,
    "start": 30,
    "end": 90,
    "kind": "analytics",
    "en": "Rebalance spend every month",
    "ko": "매달 예산 재배분하기",
    "channels": [
      "analytics",
      "googleads"
    ],
    "steps": [
      "Recheck channel returns and move next month budget.",
      "Record the reason for every shift in the report."
    ],
    "stepsKo": [
      "채널 수익률 다시 보고 다음 달 예산 옮기기",
      "옮긴 이유를 리포트에 한 줄씩 남기기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-review",
      "metrics-report",
      "attribution-sync"
    ],
    "repeatEvery": 30
  },
  {
    "id": "editorial-pitches",
    "phase": 1,
    "start": 33,
    "end": 62,
    "kind": "partner",
    "en": "Pitch editorial partnerships",
    "ko": "매체 협업 제안하기",
    "channels": [
      "gmail",
      "x"
    ],
    "steps": [
      "Pitch three newsletters and design publications.",
      "Offer a unique angle and a simple tracking link."
    ],
    "stepsKo": [
      "뉴스레터와 디자인 매체 세 곳에 제안하기",
      "차별화된 주제와 추적 링크로 제안하기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "case-studies",
      "message-map"
    ]
  },
  {
    "id": "merch-drop",
    "phase": 2,
    "start": 58,
    "end": 84,
    "kind": "campaign",
    "en": "Launch the merch store",
    "ko": "머치 스토어 오픈하기",
    "channels": [
      "x"
    ],
    "steps": [
      "Set up the merch store and a seasonal drop.",
      "Run one launch post and a limited print run."
    ],
    "stepsKo": [
      "머치 스토어 열고 시즌 한정 판매 준비하기",
      "출시 공지 한 번과 소량 제작으로 시작하기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "message-map",
      "case-studies"
    ]
  },
  {
    "id": "launch-sprint",
    "phase": 2,
    "start": 45,
    "end": 72,
    "kind": "event",
    "en": "Run a product launch sprint",
    "ko": "제품 출시 캠페인 운영",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Build the launch calendar, story and channel assets.",
      "Brief every channel and ship on one day."
    ],
    "stepsKo": [
      "출시 일정과 스토리, 채널 자산 한 번에 준비",
      "모든 채널에 공지하고 하루에 함께 내보내기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "message-map",
      "demo-videos",
      "case-studies"
    ]
  },
  {
    "id": "ooh-moment",
    "phase": 1,
    "start": 50,
    "end": 80,
    "kind": "campaign",
    "en": "Plan an out-of-home moment",
    "ko": "오프라인 야외 캠페인 기획",
    "channels": [
      "docs",
      "instagram"
    ],
    "steps": [
      "Scope one out-of-home placement with the brand designer.",
      "Track visits with a unique link or QR code."
    ],
    "stepsKo": [
      "브랜드 디자이너와 야외 매체 한 곳 기획하기",
      "전용 링크나 QR 코드로 유입 확인하기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "message-map",
      "launch-sprint"
    ]
  },
  {
    "id": "free-to-pro",
    "phase": 2,
    "start": 36,
    "end": 62,
    "kind": "conversion",
    "en": "Turn free teams into Pro",
    "ko": "무료 팀을 프로로 전환",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Add a Pro upgrade prompt for active free teams.",
      "Test copy that names the tool limits plainly."
    ],
    "stepsKo": [
      "활발한 무료 팀에 프로 안내 넣어보기",
      "도구 한도가 걸리는 지점에서 안내 보여주기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "metrics-report",
      "signup-test",
      "case-studies"
    ],
    "repeatEvery": 7
  }
];

const roadmapVersion = "20261228-paper-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'paper-growth-strategy-v1';
    const revisionKey = 'paper-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Install Paper Desktop, connect an agent over MCP and ship one real screen from canvas to code. It is the fastest way to feel what Paper offers that a Figma file does not, and where a first time user gets stuck.",
    "briefKo": "페이퍼 데스크톱을 설치하고 MCP로 에이전트를 연결해 실제 화면 하나를 캔버스에서 코드까지 만들어 본다. 피그마 파일과 무엇이 다른지, 처음 쓰는 사람이 어디서 막히는지 가장 빨리 느끼는 방법이다.",
    "kpi": "One real screen built end to end and a written list of first run friction points.",
    "kpiKo": "실제 화면 하나를 끝까지 만들고 첫 사용 시 걸리는 지점을 목록으로 남긴다.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Export the last 90 days of ad spend, site traffic and signup records and put them in one sheet. Mark every gap so later reports never mix guesses with real data.",
    "briefKo": "최근 90일 광고 지출, 사이트 유입, 가입 기록을 내려받아 한 장에 모은다. 빠진 구간은 표시해 두어 이후 리포트가 추측과 실제 데이터를 섞지 않게 한다.",
    "kpi": "A 90 day baseline sheet covering spend, sessions and signups per channel.",
    "kpiKo": "채널별 지출, 세션, 가입을 담은 90일 기준표 한 장.",
    "gate": "Strategy and Ops confirm spend numbers match their books.",
    "gateKo": "전략운영팀이 지출 숫자가 장부와 맞는지 확인한다.",
    "url": "/market-research/channels"
  },
  "metrics-report": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the baseline into one report that shows spend, channel performance and conversion to active users and paying teams. It should answer where the next dollar goes, not just what happened.",
    "briefKo": "기준선을 지출, 채널 성과, 활성 사용자와 유료 팀 전환이 한눈에 보이는 리포트로 만든다. 무슨 일이 있었는지가 아니라 다음 예산을 어디에 둘지 답해야 한다.",
    "kpi": "Report refreshed weekly, covering every paid channel and signup to paying team conversion.",
    "kpiKo": "매주 갱신되고 모든 유료 채널과 가입에서 유료 팀까지의 전환을 담은 리포트.",
    "gate": "Reviewed once by Strategy and Ops for metric definitions.",
    "gateKo": "지표 정의를 전략운영팀이 한 번 검토한다.",
    "url": "/market-research/channels"
  },
  "weekly-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A 30 minute Monday loop that reads the report, explains every large move and records what changes. Findings feed the monthly budget shift.",
    "briefKo": "월요일 30분 동안 리포트를 읽고 큰 변화마다 이유를 적고 바꿀 것을 정하는 루프. 여기서 나온 발견이 매달 예산 재배분으로 이어진다.",
    "kpi": "Weekly notes shipped every week with a decision on each large change.",
    "kpiKo": "매주 리뷰 노트를 남기고 큰 변화마다 결정을 기록한다.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "message-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write one page on who buys Paper, why they pick it over a Figma file and which proof points hold up. Keep one primary line that every channel, ad and launch reuses.",
    "briefKo": "누가 왜 페이퍼를 피그마 파일 대신 고르는지, 어떤 근거가 실제로 먹히는지 한 장으로 적는다. 모든 채널과 광고, 출시가 같은 핵심 문장 하나를 재사용하게 한다.",
    "kpi": "One message map signed off by the founders with a primary line and three proof points.",
    "kpiKo": "창업자 확인을 받은 메시지 맵 한 장과 핵심 문장, 근거 세 가지.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "customer-interviews": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Talk to five paying teams about how they found Paper, why they upgraded and what almost stopped them. Capture exact quotes for case studies and launch stories.",
    "briefKo": "유료 팀 다섯 곳과 페이퍼를 알게 된 경로, 업그레이드 이유, 망설인 지점을 이야기한다. 고객 사례와 출시 스토리에 그대로 쓸 인용을 정확히 기록한다.",
    "kpi": "Five interviews completed with a quote bank and three recurring reasons teams pay.",
    "kpiKo": "인터뷰 다섯 건과 인용 모음, 유료 전환 이유 세 가지.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "attribution-sync": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Sit with Strategy and Operations to agree how signups and paying teams get credited to channels, including creator links and unpaid mentions. Write down shared data and tooling needs in one place.",
    "briefKo": "전략운영팀과 만나 크리에이터 링크와 비유료 언급까지 포함해 가입과 유료 팀을 채널에 어떻게 돌릴지 합의한다. 공유 데이터와 필요한 도구를 한 문서에 적는다.",
    "kpi": "One written attribution definition signed off by Strategy and Ops and applied to the report.",
    "kpiKo": "전략운영팀이 확인한 기여 기준 문서 하나가 리포트에 적용된다.",
    "gate": "Both teams see the same paying team count from the same source.",
    "gateKo": "두 팀이 같은 원천에서 같은 유료 팀 수를 본다.",
    "url": "/market-research/channels"
  },
  "demo-videos": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record short screen demos of the moments that sell Paper: an agent reading and writing on the HTML canvas, components synced to a codebase, real data in layers. Cut them silent friendly for paid tests and the launch library.",
    "briefKo": "페이퍼를 팔아 주는 순간을 짧게 녹화한다. HTML 캔버스에서 에이전트가 읽고 쓰는 장면, 코드베이스와 동기화되는 컴포넌트, 레이어에 들어온 실제 데이터. 광고 테스트와 출시용으로 소리 없이 봐도 통하게 자른다.",
    "kpi": "Three demo films delivered with vertical and horizontal cuts.",
    "kpiKo": "가로와 세로 컷을 갖춘 시연 영상 세 편.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "youtube-ads": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run three distinct hooks against the same signup page on YouTube, fixed weekly budget, one creative variable at a time. Judge on signups and activated users, not views.",
    "briefKo": "같은 가입 페이지로 유튜브에서 훅 세 가지를 돌린다. 주간 예산은 고정하고 소재 변수는 한 번에 하나만 바꾼다. 조회수가 아니라 가입과 활성 사용자로 판단한다.",
    "kpi": "Cost per signup and cost per activated user by creative, one clear winner after three weeks.",
    "kpiKo": "소재별 가입당 비용과 활성 사용자당 비용, 3주 뒤 승자 한 개.",
    "gate": "Spend stays inside the weekly cap until a winner clears the cost per signup target.",
    "gateKo": "승자가 가입당 비용 목표를 통과할 때까지 주간 예산 상한을 지킨다.",
    "url": "/market-research/channels"
  },
  "signup-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test a plain outcome headline against the current one on the signup and download page, keeping layout and traffic mix fixed. Stop when the sample reaches the pre agreed size or two weeks pass.",
    "briefKo": "가입과 다운로드 페이지에서 결과를 바로 말하는 헤드라인을 현재 문장과 비교한다. 레이아웃과 유입 구성은 고정한다. 표본이 채워지거나 2주가 지나면 멈춘다.",
    "kpi": "Lift in signup_completed rate at 95 percent confidence or a clear no result call.",
    "kpiKo": "95% 신뢰 수준의 가입 완료율 상승 또는 명확한 무효 판정.",
    "gate": "Ship only if the variant wins on signups without hurting signup_started to signup_completed rate.",
    "gateKo": "가입 시작에서 완료로 가는 비율을 해치지 않고 가입이 늘 때만 반영한다.",
    "url": "/market-research/opportunities"
  },
  "creator-seeding": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pick ten design and coding creators whose audience ships product, send each a short brief with the story, deliverables, terms and a tracked link. Start with five so the brief improves from early replies.",
    "briefKo": "제품을 만드는 사람들이 보는 디자인과 코딩 크리에이터 열 곳을 고른다. 각자에게 스토리, 결과물, 조건, 추적 링크를 담은 짧은 제안을 보낸다. 먼저 다섯 곳에 보내고 회신을 보고 제안을 다듬는다.",
    "kpi": "Ten briefs sent, at least three signed, every placement measured by tracked signups.",
    "kpiKo": "제안 열 건 발송, 세 건 이상 체결, 모든 지면을 추적 가입으로 측정.",
    "gate": "No creator spend without agreed deliverables, date and tracked link.",
    "gateKo": "결과물, 게시일, 추적 링크가 합의되지 않으면 지출하지 않는다.",
    "url": "/creator-scout"
  },
  "instagram-ads": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Take the winning hooks from YouTube and rebuild them for Instagram feed, stories and reels, then scale only the cuts that keep cost per signup inside target. Keep one fresh test alive while scaling the winner.",
    "briefKo": "유튜브에서 이긴 훅을 인스타 피드, 스토리, 릴스에 맞게 다시 만든다. 가입당 비용이 목표 안에 남는 소재만 키운다. 승자를 키우는 동안 새 테스트 하나는 계속 돌린다.",
    "kpi": "Cost per signup and cost per paying team by placement, with a documented scale or stop call.",
    "kpiKo": "지면별 가입당 비용과 유료 팀당 비용, 확장 또는 중단 결정 기록.",
    "gate": "Only scale after a creative beats the YouTube baseline cost per signup for two weeks.",
    "gateKo": "2주 연속 유튜브 기준 가입당 비용을 이긴 소재만 확장한다.",
    "url": "/market-research/channels"
  },
  "case-studies": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the interviews into two customer stories with the team name, what they ship, the before and after workflow and real numbers the customer approves. These should also help sales conversations move forward.",
    "briefKo": "인터뷰를 고객 사례 두 편으로 만든다. 팀 이름, 무엇을 만드는지, 이전과 이후 작업 방식, 고객이 확인한 실제 숫자를 담는다. 영업 대화도 앞으로 나아가게 해야 한다.",
    "kpi": "Two approved stories live on the site plus eight social cutdowns.",
    "kpiKo": "사이트에 올라간 승인된 사례 두 편과 숏폼 여덟 개.",
    "gate": "Customer signs off every number and quote before publishing.",
    "gateKo": "발행 전에 모든 숫자와 인용을 고객이 확인한다.",
    "url": "/market-research/search"
  },
  "monthly-rebalance": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "At the start of each month compare cost per paying team by channel and move next month budget toward what works. Note the bet in the report so next month can judge it.",
    "briefKo": "매달 초 채널별 유료 팀당 비용을 비교하고 다음 달 예산을 성과 좋은 곳으로 옮긴다. 이번 베팅의 이유를 리포트에 적어 다음 달에 판정한다.",
    "kpi": "One reallocation memo per month with channel level cost per paying team.",
    "kpiKo": "매달 채널별 유료 팀당 비용이 담긴 예산 재배분 메모 한 장.",
    "gate": "No channel moves more than 30 percent up or down in a single month.",
    "gateKo": "한 달에 채널 예산을 30% 넘게 늘리거나 줄이지 않는다.",
    "url": "/market-research/channels"
  },
  "editorial-pitches": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pitch design newsletters, podcasts and publications with a Paper specific angle such as designing with agents or the HTML canvas, not a generic shout out. Give every placement its own tracked link.",
    "briefKo": "디자인 뉴스레터, 팟캐스트, 매체에 에이전트와 함께 설계하기나 HTML 캔버스처럼 페이퍼만의 각도로 제안한다. 단순 홍보 요청은 보내지 않는다. 모든 지면에 전용 추적 링크를 붙인다.",
    "kpi": "Three pitches out, at least one placement live, referrals and signups tracked by link.",
    "kpiKo": "제안 세 건 발송, 한 건 이상 게재, 링크별 유입과 가입 측정.",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "merch-drop": {
    "priority": "P2",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Open the merch collection as a seasonal drop with a small ordered run and a page in Paper's own visual language. Merch is brand advertising, so judge it by reach and community response as well as sell through.",
    "briefKo": "머치 컬렉션을 시즌 한정 판매로 연다. 소량 주문 제작으로 시작하고 페이지는 페이퍼의 시각 언어로 만든다. 머치는 브랜드 광고이므로 판매량과 함께 도달과 커뮤니티 반응으로 평가한다.",
    "kpi": "Store live, first seasonal order placed, sell through tracked against run size.",
    "kpiKo": "스토어 오픈, 첫 시즌 주문 완료, 제작 수량 대비 판매율 측정.",
    "gate": "Order quantity locked only after design and vendor cost per unit are approved.",
    "gateKo": "디자인과 업체 단가가 승인된 뒤에만 주문 수량을 확정한다.",
    "url": "/"
  },
  "launch-sprint": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pick an upcoming Paper release from the roadmap and run it like a launch: one story, a dated calendar, assets for site, social, community and email, one owner per channel. Land the same message everywhere on the same day.",
    "briefKo": "로드맵에서 다가오는 페이퍼 릴리스 하나를 골라 출시처럼 운영한다. 스토리 하나, 날짜가 박힌 일정, 사이트와 소셜, 커뮤니티, 이메일 자산, 채널별 담당자 한 명. 같은 날 같은 메시지로 내보낸다.",
    "kpi": "One launch shipped with a single story, a full asset kit and a day one signup and activation read.",
    "kpiKo": "스토리 하나와 전체 자산 키트로 출시를 마치고 당일 가입과 활성화를 확인한다.",
    "gate": "Every channel asset approved and scheduled 48 hours before launch day.",
    "gateKo": "출시일 48시간 전까지 모든 채널 자산을 승인하고 예약한다.",
    "url": "/market-research/opportunities"
  },
  "ooh-moment": {
    "priority": "P2",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pick one out-of-home placement tied to a moment where designers gather, with the brand designer on the creative, in the spirit of Paper's Config swarm. Give it a measurable entry point so brand work is also judged on traffic and signups.",
    "briefKo": "디자이너가 모이는 순간에 맞춘 야외 매체 한 곳을 브랜드 디자이너와 함께 기획한다. 페이퍼가 Config에서 했던 방식처럼 한다. 측정 가능한 입구를 만들어 브랜드 작업도 유입과 가입으로 평가한다.",
    "kpi": "One placement scoped and quoted with a tracked entry point and a post campaign traffic read.",
    "kpiKo": "추적 입구를 포함해 범위와 견적을 낸 매체 한 곳, 캠페인 후 유입 분석.",
    "gate": "No placement booked before budget and tracked link are signed off.",
    "gateKo": "예산과 추적 링크가 승인되기 전에는 매체를 예약하지 않는다.",
    "url": "/market-research/competitors"
  },
  "free-to-pro": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Find where active free teams hit free limits such as the weekly MCP call allowance and image generation, then test an in product prompt that states the limit and the Pro benefit plainly. Measure upgrades to paying teams, not clicks.",
    "briefKo": "활발한 무료 팀이 주간 MCP 호출 한도와 이미지 생성 같은 무료 한도에 부딪히는 지점을 찾는다. 한도와 프로 혜택을 담백하게 적은 제품 내 안내를 테스트한다. 클릭이 아니라 유료 팀 전환으로 측정한다.",
    "kpi": "Free team to paying team conversion rate by prompt variant over a four week test.",
    "kpiKo": "4주 테스트 동안 안내 문구별 무료 팀에서 유료 팀 전환율.",
    "gate": "Roll back if upgrades drop or prompted teams churn well above control.",
    "gateKo": "업그레이드가 줄거나 안내를 본 팀 이탈이 대조군보다 크게 높으면 되돌린다.",
    "url": "/market-research/opportunities"
  }
};
