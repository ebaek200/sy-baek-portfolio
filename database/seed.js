const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'sy-baek.db'));
const schema = require('fs').readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
db.exec(schema);

const insert = db.prepare(`INSERT OR IGNORE INTO articles (category, slug, title_ko, title_en, title_zh, title_hi, content_ko, content_en, tags, thumbnail) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '')`);

const articles = [
  ['theory', 'nodejs-event-loop', 'Node.js 이벤트 루프의 이해',
   'Understanding the Node.js Event Loop', 'Node.js事件循环的理解', 'Node.js इवेंट लूप की समझ',
   `# Node.js 이벤트 루프\n\nNode.js의 핵심인 이벤트 루프를 깊이 이해합니다.\n\n## 이벤트 루프란?\n\nNode.js는 싱글 스레드 기반의 비동기 I/O를 처리하는 런타임입니다.\n\n\`\`\`javascript\nconst fs = require('fs');\n\nconsole.log('Start');\n\nfs.readFile('file.txt', (err, data) => {\n  console.log('File read complete');\n});\n\nconsole.log('End');\n// Output: Start → End → File read complete\n\`\`\`\n\n## 이벤트 루프의 6단계\n\n1. **Timers** — setTimeout, setInterval 콜백 실행\n2. **Pending callbacks** — 시스템 레벨 콜백\n3. **Idle, prepare** — 내부 전용\n4. **Poll** — 새로운 I/O 이벤트 수집\n5. **Check** — setImmediate 콜백 실행\n6. **Close callbacks** — close 이벤트 콜백\n\n> 이벤트 루프를 이해하면 Node.js의 비동기 패턴을 완벽하게 활용할 수 있습니다.`,
   `# Node.js Event Loop\n\nDeep dive into the core of Node.js — the Event Loop.\n\n## What is the Event Loop?\n\nNode.js is a single-threaded runtime that handles async I/O.\n\n\`\`\`javascript\nconst fs = require('fs');\n\nconsole.log('Start');\n\nfs.readFile('file.txt', (err, data) => {\n  console.log('File read complete');\n});\n\nconsole.log('End');\n// Output: Start → End → File read complete\n\`\`\``,
   '["Node.js","JavaScript","Backend","Event Loop"]'],

  ['theory', 'linux-process-management', 'Linux 프로세스 관리 완벽 가이드',
   'Complete Guide to Linux Process Management', 'Linux进程管理完全指南', 'Linux प्रोसेस मैनेजमेंट गाइड',
   `# Linux 프로세스 관리\n\n서버 운영에 필수적인 Linux 프로세스 관리를 다룹니다.\n\n## 프로세스 확인\n\n\`\`\`bash\n# 실행 중인 프로세스 확인\nps aux\n\n# 실시간 모니터링\ntop\nhtop\n\n# 특정 프로세스 찾기\nps aux | grep nginx\n\`\`\`\n\n## PM2로 Node.js 관리\n\n\`\`\`bash\npm2 start app.js --name "my-app"\npm2 list\npm2 logs my-app\npm2 restart my-app\n\`\`\`\n\n## systemctl 서비스 관리\n\n\`\`\`bash\nsudo systemctl start nginx\nsudo systemctl enable nginx\nsudo systemctl status nginx\n\`\`\``,
   `# Linux Process Management\n\nEssential Linux process management for server operations.`,
   '["Linux","Server","DevOps","PM2"]'],

  ['practice', 'hackintosh-opencore-guide', 'Hackintosh OpenCore 완전 정복',
   'Hackintosh OpenCore Complete Guide', 'Hackintosh OpenCore完全指南', 'Hackintosh OpenCore पूर्ण गाइड',
   `# Hackintosh OpenCore 가이드\n\nDell Precision 3630에 macOS Sequoia를 설치한 실전 기록입니다.\n\n## 하드웨어 구성\n\n| 부품 | 모델 |\n|------|------|\n| CPU | Xeon E-2136 |\n| GPU | RX 5700 XT |\n| WiFi | BCM94360 |\n| RAM | 32GB DDR4 |\n\n## 핵심 포인트\n\n1. **OpenCore 1.0.7** — 최신 안정 버전\n2. **WiFi 해결** — OC kext injection으로 OCLP 우회\n3. **6개 SSDT** — 하드웨어 레벨 ACPI 패치\n\n\`\`\`bash\n# SSDT 컴파일\ncd EFI/OC/ACPI/src\nfor f in *.dsl; do iasl "$f"; done\nmv *.aml ../\n\`\`\`\n\n> 자세한 EFI 구성은 [GitHub 저장소](https://github.com/ebaek200/DELL-Precision-3630-Sequoia)를 참조하세요.`,
   `# Hackintosh OpenCore Guide\n\nReal-world guide for installing macOS Sequoia on Dell Precision 3630.`,
   '["Hackintosh","OpenCore","macOS","Hardware"]'],

  ['claude', 'claude-code-intro', 'Claude Code 완벽 가이드 — AI와 함께 코딩하기',
   'Claude Code Complete Guide — Coding with AI', 'Claude Code完全指南 — 与AI一起编程', 'Claude Code पूर्ण गाइड',
   `# Claude Code 완벽 가이드\n\nAnthropicの Claude Code는 터미널에서 직접 AI와 대화하며 코딩하는 도구입니다.\n\n## 설치\n\n\`\`\`bash\nnpm install -g @anthropic-ai/claude-code\nclaude\n\`\`\`\n\n## 핵심 기능\n\n### 파일 읽기/쓰기\nClaude가 직접 파일을 읽고, 수정하고, 생성합니다.\n\n### 터미널 명령 실행\n\`\`\`bash\n# Claude에게 요청하면 직접 실행\n"서버 상태 확인해줘"\n→ ssh k-saju "pm2 list"\n\`\`\`\n\n### MCP (Model Context Protocol)\n외부 도구와 연동하여 Claude의 능력을 확장합니다.\n\n## 실전 활용\n\n- 서버 배포 자동화\n- 코드 리뷰 + 리팩토링\n- 버그 디버깅\n- 문서 생성\n\n> Claude Code는 단순한 코파일럿이 아닌, **자율 에이전트**입니다.`,
   `# Claude Code Complete Guide\n\nClaude Code by Anthropic is a terminal-based AI coding assistant.`,
   '["Claude","AI","Claude Code","MCP","Anthropic"]'],

  ['portfolio', 'damwon-fortune-platform', '담원(炎垣) — 동양 점술 플랫폼',
   'Damwon — Oriental Fortune Platform', '炎垣 — 东方占卜平台', 'दम्वोन — पूर्वी भविष्यफल मंच',
   `# 담원(炎垣)\n\n동양의 지혜와 서양의 직관을 결합한 점술 서비스 플랫폼입니다.\n\n## 기술 스택\n\n- **Backend**: Node.js + Express + SQLite\n- **AI**: AWS Bedrock Claude Sonnet 4.6 (실시간 SSE 스트리밍)\n- **결제**: 토스페이먼츠 (카드 결제)\n- **인프라**: AWS EC2 + Nginx + PM2\n- **다국어**: 10개국어 i18n\n\n## 서비스 구성\n\n| 서비스 | 설명 |\n|--------|------|\n| 주역 64괘 | 카드 기반 주역 점 |\n| 육효 점법 | 척전법 기반 6효 해석 |\n| 매화역수 | 수리 운세 + 작괘 체용 |\n| 유니버셜 타로 | 78장 셀틱 크로스 |\n\n## 핵심 구현\n\n\`\`\`javascript\n// Bedrock SSE 스트리밍\nconst command = new ConverseStreamCommand({\n  modelId: 'global.anthropic.claude-sonnet-4-6',\n  messages: [{ role: 'user', content: [{ text: prompt }] }],\n  inferenceConfig: { temperature: 0.2 }\n});\n\`\`\`\n\n> [k-saju.shop](https://k-saju.shop)에서 서비스 운영 중`,
   `# Damwon (炎垣)\n\nA fortune-telling platform combining Eastern wisdom and Western intuition.`,
   '["Node.js","AWS Bedrock","Claude AI","Full-Stack","Production"]'],

  ['portfolio', 'oracle-cloud-free-server', 'Oracle Cloud 무료 서버 구축기',
   'Building a Free Server on Oracle Cloud', 'Oracle Cloud免费服务器搭建', 'Oracle Cloud मुफ्त सर्वर',
   `# Oracle Cloud 무료 서버 구축\n\nAWS Free Tier 대신 Oracle Cloud Always Free를 활용한 서버 구축 과정입니다.\n\n## 왜 Oracle Cloud?\n\n| | AWS Free | Oracle Always Free |\n|---|---|---|\n| 기간 | 12개월 | **영구** |\n| RAM | 1GB | **최대 24GB** |\n| 트래픽 | 15GB/월 | **10TB/월** |\n\n## 구축 과정\n\n1. Oracle Cloud 가입 (춘천 리전)\n2. VM.Standard.E2.1.Micro 인스턴스 생성\n3. Ubuntu 24.04 + Nginx + Node.js 설치\n4. Let's Encrypt SSL 인증서\n5. 도메인 연결 (Cafe24 DNS)\n\n\`\`\`bash\n# Nginx + Certbot 설치\nsudo apt install -y nginx certbot python3-certbot-nginx\n\n# SSL 발급\nsudo certbot --nginx -d sy-baek.shop -d www.sy-baek.shop\n\`\`\``,
   `# Building a Free Server on Oracle Cloud\n\nUsing Oracle Cloud Always Free instead of AWS Free Tier.`,
   '["Oracle Cloud","Server","DevOps","Nginx","SSL"]']
];

articles.forEach(a => insert.run(...a));

console.log('Seed complete:', articles.length, 'articles inserted');
db.close();
