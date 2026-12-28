type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "weekly-report",
    "name": [
      "Weekly marketing report loop",
      "주간 마케팅 리포트 루프"
    ],
    "steps": [
      "Pull spend, channel performance and signup numbers into the live report. Explain every large change and check the biggest bets from last week. Write the investment call for next week and assign one owner.",
      "Write the investment call for next week and assign one owner."
    ],
    "measurement": [
      "Report refreshed weekly with every paid channel and signup to paying team conversion visible, readable in two minutes.",
      "리포트가 매주 갱신되고 유료 채널과 가입에서 유료 팀까지의 전환이 보이며 2분 안에 읽힌다."
    ],
    "channels": [
      "analytics",
      "docs",
      "slack"
    ]
  },
  {
    "id": "paid-creative",
    "name": [
      "Paid creative test loop",
      "유료 광고 소재 테스트 루프"
    ],
    "steps": [
      "Brief three hooks from one product truth and cut the assets. Launch on YouTube and Instagram with one variable and a fixed weekly budget. Kill weak cuts after seven days, scale winners and log the learning.",
      "Kill weak cuts after seven days, scale winners and log the learning."
    ],
    "measurement": [
      "Cost per signup and cost per paying team by creative and placement, reviewed each week.",
      "소재와 지면별 가입당 비용, 유료 팀당 비용을 매주 확인한다."
    ],
    "channels": [
      "youtube",
      "instagram",
      "googleads"
    ]
  },
  {
    "id": "launch",
    "name": [
      "Product launch loop",
      "제품 출시 실행 루프"
    ],
    "steps": [
      "Turn the release and customer insight into one clear story. Build the calendar and assets for site, social, community and blog. Brief each channel, ship on launch day and read signups and activation.",
      "Brief each channel, ship on launch day and read signups and activation."
    ],
    "measurement": [
      "Day one and week one signups, activated users and channel mix per launch.",
      "출시별 당일과 첫 주 가입, 활성 사용자, 채널 구성을 본다."
    ],
    "channels": [
      "docs",
      "slack",
      "product"
    ]
  },
  {
    "id": "stories",
    "name": [
      "Customer story loop",
      "고객 사례 콘텐츠 루프"
    ],
    "steps": [
      "Interview a paying team and record quotes and numbers. Draft the case study and get customer approval on every fact. Publish on the site and cut blog and social versions.",
      "Publish on the site and cut blog and social versions."
    ],
    "measurement": [
      "Stories published, time from first interview to live, and signups that touch a story page.",
      "발행된 사례 수, 인터뷰부터 게시까지 걸린 시간, 사례 페이지를 거친 가입 수를 본다."
    ],
    "channels": [
      "gmail",
      "docs",
      "webflow"
    ]
  },
  {
    "id": "partners",
    "name": [
      "Creator and media partner loop",
      "크리에이터·매체 협업 루프"
    ],
    "steps": [
      "Scout creators and publications whose audience ships product. Send a short brief with deliverables, terms and a tracked link. Launch the work, check signups by link and renew or stop.",
      "Launch the work, check signups by link and renew or stop."
    ],
    "measurement": [
      "Signed partnerships, cost per placement and signups or paying teams credited by tracked link.",
      "체결된 협업 수, 지면당 비용, 추적 링크로 잡힌 가입과 유료 팀을 본다."
    ],
    "channels": [
      "gmail",
      "x",
      "analytics"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "baseline": "weekly-report",
  "metrics-report": "weekly-report",
  "weekly-review": "weekly-report",
  "attribution-sync": "weekly-report",
  "monthly-rebalance": "weekly-report",
  "demo-videos": "paid-creative",
  "youtube-ads": "paid-creative",
  "instagram-ads": "paid-creative",
  "signup-test": "paid-creative",
  "free-to-pro": "paid-creative",
  "message-map": "launch",
  "launch-sprint": "launch",
  "ooh-moment": "launch",
  "merch-drop": "launch",
  "customer-interviews": "stories",
  "case-studies": "stories",
  "editorial-pitches": "partners",
  "creator-seeding": "partners"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
