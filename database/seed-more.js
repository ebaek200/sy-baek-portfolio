const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'sy-baek.db'));

const insert = db.prepare(`INSERT OR IGNORE INTO articles (category, slug, title_ko, title_en, title_zh, title_hi, content_ko, content_en, tags, thumbnail) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '')`);

const articles = [
  // ── Theory ──
  ['theory', 'javascript-closures', 'JavaScript 클로저 완벽 이해',
   'Understanding JavaScript Closures', 'JavaScript闭包完全理解', 'JavaScript क्लोज़र की समझ',
   `# JavaScript 클로저\n\n클로저는 함수와 그 함수가 선언된 렉시컬 환경의 조합입니다.\n\n## 기본 개념\n\n\`\`\`javascript\nfunction outer() {\n  let count = 0;\n  return function inner() {\n    count++;\n    return count;\n  };\n}\n\nconst counter = outer();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2\n\`\`\`\n\n## 실전 활용\n\n### 데이터 은닉\n\`\`\`javascript\nfunction createUser(name) {\n  let _name = name;\n  return {\n    getName: () => _name,\n    setName: (n) => { _name = n; }\n  };\n}\n\`\`\`\n\n### 이벤트 핸들러\n\`\`\`javascript\nfor (let i = 0; i < 5; i++) {\n  setTimeout(() => console.log(i), i * 100);\n}\n\`\`\`\n\n> 클로저는 JavaScript의 핵심 패턴이며, React Hooks도 클로저 기반입니다.`,
   `# JavaScript Closures\n\nA closure is the combination of a function and the lexical environment within which it was declared.`,
   '["JavaScript","Closures","Frontend","Patterns"]'],

  ['theory', 'rest-api-design', 'REST API 설계 베스트 프랙티스',
   'REST API Design Best Practices', 'REST API设计最佳实践', 'REST API डिज़ाइन',
   `# REST API 설계\n\n좋은 REST API를 설계하는 핵심 원칙을 다룹니다.\n\n## URI 설계\n\n\`\`\`\nGET    /api/users          # 목록 조회\nGET    /api/users/:id       # 단일 조회\nPOST   /api/users           # 생성\nPUT    /api/users/:id       # 수정\nDELETE /api/users/:id       # 삭제\n\`\`\`\n\n## HTTP 상태 코드\n\n| 코드 | 의미 |\n|------|------|\n| 200 | 성공 |\n| 201 | 생성됨 |\n| 400 | 잘못된 요청 |\n| 401 | 인증 필요 |\n| 404 | 찾을 수 없음 |\n| 500 | 서버 오류 |\n\n## Express 구현 예시\n\n\`\`\`javascript\nconst express = require('express');\nconst router = express.Router();\n\nrouter.get('/users', (req, res) => {\n  const { page = 1, limit = 20 } = req.query;\n  const users = db.prepare('SELECT * FROM users LIMIT ? OFFSET ?')\n    .all(limit, (page - 1) * limit);\n  res.json({ data: users, page, limit });\n});\n\`\`\`\n\n> API 설계는 프론트엔드와 백엔드의 계약서입니다.`,
   `# REST API Design Best Practices\n\nCore principles for designing good REST APIs.`,
   '["REST","API","Backend","Express","HTTP"]'],

  ['theory', 'database-indexing', 'DB 인덱스의 원리와 최적화',
   'Database Indexing: Principles and Optimization', '数据库索引原理与优化', 'डेटाबेस इंडेक्सिंग',
   `# DB 인덱스 최적화\n\n데이터베이스 인덱스가 쿼리 성능에 미치는 영향을 분석합니다.\n\n## B-Tree 인덱스\n\n대부분의 RDBMS는 B-Tree 기반 인덱스를 사용합니다.\n\n\`\`\`sql\n-- 인덱스 생성\nCREATE INDEX idx_users_email ON users(email);\n\n-- 복합 인덱스\nCREATE INDEX idx_articles_cat_date ON articles(category, created_at DESC);\n\`\`\`\n\n## SQLite에서의 인덱스\n\n\`\`\`sql\n-- 실행 계획 확인\nEXPLAIN QUERY PLAN SELECT * FROM articles WHERE category = 'theory';\n\n-- 인덱스 효과 측정\n.timer on\nSELECT * FROM articles WHERE slug = 'test';\n\`\`\`\n\n## 인덱스 주의사항\n\n1. **과도한 인덱스** — INSERT/UPDATE 성능 저하\n2. **선택도(Selectivity)** — 고유 값이 많은 컬럼에 효과적\n3. **커버링 인덱스** — 필요한 컬럼을 인덱스에 모두 포함\n\n> 1GB RAM 서버에서는 인덱스 최적화가 곧 서버 최적화입니다.`,
   `# Database Indexing\n\nAnalyzing the impact of database indexes on query performance.`,
   '["Database","SQL","SQLite","Performance","Backend"]'],

  ['theory', 'nginx-reverse-proxy', 'Nginx 리버스 프록시 완전 정복',
   'Complete Guide to Nginx Reverse Proxy', 'Nginx反向代理完全指南', 'Nginx रिवर्स प्रॉक्सी गाइड',
   `# Nginx 리버스 프록시\n\nNode.js 앞단에 Nginx를 두는 이유와 설정법을 다룹니다.\n\n## 왜 Nginx인가?\n\n- **정적 파일** — Node.js보다 10배 빠른 처리\n- **SSL 종료** — Let's Encrypt 인증서 관리\n- **로드 밸런싱** — 다중 인스턴스 분배\n- **보안** — DDoS 방어, rate limiting\n\n## 기본 설정\n\n\`\`\`nginx\nserver {\n    listen 443 ssl;\n    server_name example.com;\n\n    ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;\n    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;\n\n    location / {\n        proxy_pass http://localhost:3000;\n        proxy_http_version 1.1;\n        proxy_set_header Upgrade $http_upgrade;\n        proxy_set_header Connection 'upgrade';\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n    }\n\n    location /static/ {\n        alias /var/www/static/;\n        expires 30d;\n    }\n}\n\`\`\`\n\n## 성능 튜닝\n\n\`\`\`nginx\nworker_processes auto;\nworker_connections 1024;\ngzip on;\ngzip_types text/css application/javascript;\n\`\`\``,
   `# Nginx Reverse Proxy\n\nWhy and how to put Nginx in front of Node.js.`,
   '["Nginx","DevOps","Server","SSL","Performance"]'],

  ['theory', 'ssh-security-hardening', 'SSH 보안 강화 가이드',
   'SSH Security Hardening Guide', 'SSH安全加固指南', 'SSH सुरक्षा गाइड',
   `# SSH 보안 강화\n\n서버 접속의 첫 관문, SSH를 안전하게 설정하는 방법입니다.\n\n## 기본 보안 설정\n\n\`\`\`bash\n# /etc/ssh/sshd_config\nPermitRootLogin no\nPasswordAuthentication no\nPubkeyAuthentication yes\nMaxAuthTries 3\nClientAliveInterval 300\n\`\`\`\n\n## SSH 키 관리\n\n\`\`\`bash\n# 키 생성 (Ed25519 권장)\nssh-keygen -t ed25519 -C "my-server"\n\n# 서버에 키 복사\nssh-copy-id -i ~/.ssh/id_ed25519.pub user@server\n\n# SSH config 설정\nHost my-server\n    HostName 10.0.0.1\n    User ubuntu\n    IdentityFile ~/.ssh/id_ed25519\n    Port 22\n\`\`\`\n\n## fail2ban 설정\n\n\`\`\`bash\nsudo apt install fail2ban\nsudo systemctl enable fail2ban\n\`\`\`\n\n> 키 기반 인증 + fail2ban 조합이면 99%의 브루트포스 공격을 차단할 수 있습니다.`,
   `# SSH Security Hardening\n\nSecuring the first gateway to your server.`,
   '["SSH","Security","Linux","Server","DevOps"]'],

  // ── Practice ──
  ['practice', 'esp32-wifi-clock', 'ESP8266 WiFi 시계 만들기',
   'Building a WiFi Clock with ESP8266', 'ESP8266 WiFi时钟制作', 'ESP8266 WiFi घड़ी',
   `# ESP8266 WiFi 시계\n\nESP8266과 OLED 디스플레이로 NTP 시계를 만듭니다.\n\n## 부품 목록\n\n| 부품 | 모델 |\n|------|------|\n| MCU | ESP8266MOD (Ideaspark) |\n| 디스플레이 | 0.96" OLED SSD1306 |\n| 프로토콜 | I2C |\n\n## 핵심 코드\n\n\`\`\`cpp\n#include <ESP8266WiFi.h>\n#include <NTPClient.h>\n#include <Wire.h>\n#include <Adafruit_SSD1306.h>\n\nWiFiUDP ntpUDP;\nNTPClient timeClient(ntpUDP, "pool.ntp.org", 32400); // KST\n\nvoid setup() {\n  WiFi.begin(ssid, password);\n  timeClient.begin();\n  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);\n}\n\nvoid loop() {\n  timeClient.update();\n  display.clearDisplay();\n  display.setTextSize(2);\n  display.println(timeClient.getFormattedTime());\n  display.display();\n  delay(1000);\n}\n\`\`\`\n\n## 추가 기능\n\n- 웹 대시보드 (ESP8266WebServer)\n- mDNS (clock.local)\n- WiFi 재접속 로직`,
   `# ESP8266 WiFi Clock\n\nBuilding an NTP clock with ESP8266 and OLED display.`,
   '["ESP8266","Arduino","IoT","Hardware","NTP"]'],

  ['practice', 'arduino-motor-controller', 'Arduino UNO R4 WiFi 모터 컨트롤러',
   'Arduino UNO R4 WiFi Motor Controller', 'Arduino UNO R4 WiFi电机控制器', 'Arduino मोटर कंट्रोलर',
   `# Arduino R4 WiFi 모터 컨트롤러\n\nUNO R4 WiFi로 2채널 모터를 웹으로 제어합니다.\n\n## 하드웨어\n\n- **보드**: Arduino UNO R4 WiFi (RA4M1 + ESP32-S3)\n- **LED**: 12x8 매트릭스 (내장)\n- **모터**: 2채널 독립 제어\n\n## 핵심 기능\n\n1. **웹 제어** — 스마트폰에서 타이머 설정\n2. **LED 바** — 남은 시간 시각화 (12x8 매트릭스)\n3. **독립 타이머** — 모터1, 모터2 별도 제어\n\n\`\`\`cpp\n#include <WiFiS3.h>\n#include "Arduino_LED_Matrix.h"\n\nArduinoLEDMatrix matrix;\nWiFiServer server(80);\n\nvoid setup() {\n  matrix.begin();\n  WiFi.begin(ssid, pass);\n  server.begin();\n}\n\`\`\`\n\n> 향후 10대 x 2모터, 릴레이 AC 220V 제어로 확장 예정`,
   `# Arduino UNO R4 WiFi Motor Controller\n\nWeb-controlled dual motor system with LED timer bar.`,
   '["Arduino","WiFi","IoT","Motor","Hardware"]'],

  ['practice', 'lets-encrypt-ssl', 'Let\'s Encrypt SSL 인증서 자동화',
   'Let\'s Encrypt SSL Certificate Automation', 'Let\'s Encrypt SSL证书自动化', 'Let\'s Encrypt SSL',
   `# Let's Encrypt SSL 자동화\n\n무료 SSL 인증서 발급부터 자동 갱신까지.\n\n## Certbot 설치\n\n\`\`\`bash\nsudo apt install certbot python3-certbot-nginx\n\`\`\`\n\n## 인증서 발급\n\n\`\`\`bash\n# Nginx 플러그인으로 자동 설정\nsudo certbot --nginx -d example.com -d www.example.com\n\n# 와일드카드 (DNS 챌린지 필요)\nsudo certbot certonly --manual --preferred-challenges dns -d *.example.com\n\`\`\`\n\n## 자동 갱신\n\n\`\`\`bash\n# 갱신 테스트\nsudo certbot renew --dry-run\n\n# crontab 설정\n0 3 * * * certbot renew --quiet --post-hook "systemctl reload nginx"\n\`\`\`\n\n## 인증서 확인\n\n\`\`\`bash\nsudo certbot certificates\nopenssl x509 -in /etc/letsencrypt/live/example.com/cert.pem -text -noout\n\`\`\`\n\n> Let's Encrypt는 90일 유효. 자동 갱신 설정이 필수입니다.`,
   `# Let's Encrypt SSL Automation\n\nFrom free SSL certificate issuance to automatic renewal.`,
   '["SSL","Security","Nginx","Certbot","DevOps"]'],

  // ── Claude ──
  ['claude', 'claude-mcp-guide', 'MCP(Model Context Protocol) 활용 가이드',
   'MCP (Model Context Protocol) Guide', 'MCP模型上下文协议指南', 'MCP गाइड',
   `# MCP 활용 가이드\n\nClaude Code의 능력을 확장하는 MCP를 소개합니다.\n\n## MCP란?\n\nModel Context Protocol은 Claude가 외부 도구와 소통하는 표준 프로토콜입니다.\n\n## 설정 방법\n\n\`\`\`json\n// .claude/settings.json\n{\n  "mcpServers": {\n    "filesystem": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/dir"]\n    },\n    "github": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-github"]\n    }\n  }\n}\n\`\`\`\n\n## 주요 MCP 서버\n\n| 서버 | 기능 |\n|------|------|\n| filesystem | 파일 시스템 접근 |\n| github | GitHub API 연동 |\n| sqlite | DB 직접 조작 |\n| puppeteer | 웹 브라우징 |\n\n## 실전 예시\n\n\`\`\`\n# Claude에게 요청\n"GitHub에서 이슈 목록 가져와"\n→ MCP가 GitHub API 호출\n→ 결과를 Claude가 분석\n\`\`\`\n\n> MCP는 Claude를 단순 코딩 도구에서 통합 자동화 에이전트로 진화시킵니다.`,
   `# MCP Guide\n\nExtending Claude Code's capabilities through MCP.`,
   '["Claude","MCP","AI","Automation","Tools"]'],

  ['claude', 'claude-bedrock-streaming', 'AWS Bedrock + Claude SSE 스트리밍 구현',
   'AWS Bedrock + Claude SSE Streaming', 'AWS Bedrock + Claude SSE流式传输', 'AWS Bedrock SSE स्ट्रीमिंग',
   `# Bedrock SSE 스트리밍\n\nAWS Bedrock에서 Claude API를 실시간 스트리밍으로 연동합니다.\n\n## 왜 스트리밍?\n\n- **UX 향상** — 사용자가 즉시 응답을 확인\n- **TTFB 단축** — 첫 토큰까지 1-2초\n- **긴 응답** — 타임아웃 없이 전체 응답 수신\n\n## 서버 구현\n\n\`\`\`javascript\nconst { BedrockRuntimeClient, ConverseStreamCommand } = require('@aws-sdk/client-bedrock-runtime');\n\nconst client = new BedrockRuntimeClient({ region: 'us-east-1' });\n\napp.post('/api/interpret', async (req, res) => {\n  res.setHeader('Content-Type', 'text/event-stream');\n  res.setHeader('Cache-Control', 'no-cache');\n\n  const command = new ConverseStreamCommand({\n    modelId: 'global.anthropic.claude-sonnet-4-6',\n    messages: [{ role: 'user', content: [{ text: req.body.prompt }] }],\n    inferenceConfig: { temperature: 0.2 }\n  });\n\n  const response = await client.send(command);\n  for await (const event of response.stream) {\n    if (event.contentBlockDelta) {\n      res.write(\`data: \${JSON.stringify({ text: event.contentBlockDelta.delta.text })}\\n\\n\`);\n    }\n  }\n  res.write('data: [DONE]\\n\\n');\n  res.end();\n});\n\`\`\`\n\n## 클라이언트\n\n\`\`\`javascript\nconst evtSource = new EventSource('/api/interpret');\nevtSource.onmessage = (e) => {\n  if (e.data === '[DONE]') return evtSource.close();\n  const { text } = JSON.parse(e.data);\n  outputDiv.textContent += text;\n};\n\`\`\``,
   `# Bedrock SSE Streaming\n\nReal-time Claude API streaming via AWS Bedrock.`,
   '["AWS Bedrock","Claude","SSE","Streaming","Node.js"]'],

  ['claude', 'claude-prompt-engineering', '프롬프트 엔지니어링 실전 패턴',
   'Practical Prompt Engineering Patterns', '提示工程实战模式', 'प्रॉम्प्ट इंजीनियरिंग',
   `# 프롬프트 엔지니어링\n\nClaude에게 더 좋은 결과를 얻기 위한 실전 기법입니다.\n\n## 핵심 원칙\n\n### 1. 역할 부여\n\`\`\`\n당신은 10년 경력의 Node.js 시니어 개발자입니다.\n다음 코드를 리뷰하고 개선점을 제안해주세요.\n\`\`\`\n\n### 2. 구조화된 출력\n\`\`\`\n다음 JSON 형식으로 응답해주세요:\n{\n  "summary": "요약",\n  "issues": ["문제점1", "문제점2"],\n  "suggestions": ["개선안1", "개선안2"]\n}\n\`\`\`\n\n### 3. Few-shot 예시\n\`\`\`\n입력: "사과" → 출력: "fruit"\n입력: "강아지" → 출력: "animal"\n입력: "자동차" → 출력: ?\n\`\`\`\n\n### 4. Chain of Thought\n\`\`\`\n단계별로 생각해주세요:\n1. 먼저 문제를 분석합니다\n2. 가능한 해결 방법을 나열합니다\n3. 최적의 방법을 선택합니다\n4. 구현합니다\n\`\`\`\n\n## temperature 가이드\n\n| 값 | 용도 |\n|-----|------|\n| 0.0 | 코드, 수학, 팩트 |\n| 0.2 | 분석, 요약 |\n| 0.7 | 창작, 대화 |\n| 1.0 | 브레인스토밍 |`,
   `# Prompt Engineering\n\nPractical techniques for better Claude results.`,
   '["Claude","Prompt","AI","Engineering","Patterns"]'],

  // ── Portfolio ──
  ['portfolio', 'sybaek-engineering-site', 'sy-baek.shop 기술 커뮤니티 구축기',
   'Building sy-baek.shop Engineering Community', '构建sy-baek.shop技术社区', 'sy-baek.shop निर्माण',
   `# sy-baek.shop 구축기\n\nOracle Cloud 무료 서버에 기술 엔지니어링 커뮤니티를 구축한 과정입니다.\n\n## 기술 결정\n\n| 항목 | 선택 | 이유 |\n|------|------|------|\n| 서버 | Oracle Cloud Always Free | 영구 무료, 1 OCPU/1GB |\n| 런타임 | Node.js + Express | 경량, SQLite 호환 |\n| DB | better-sqlite3 | 1GB RAM 최적화 |\n| 렌더링 | EJS (SSR) | SEO + 빠른 초기 로딩 |\n| 스타일 | Vanilla CSS | 프레임워크 없이 경량화 |\n\n## 아키텍처\n\n\`\`\`\nNginx (SSL/Static) → Express:3000 → SQLite\n                    ↓\n               EJS Templates → HTML Response\n\`\`\`\n\n## 핵심 기능\n\n- 7개 섹션 (이론/실무/Claude/포트폴리오/커뮤니티/QnA/소개)\n- 4개국어 지원 (한/영/중/힌디)\n- 다크/라이트 테마 토글\n- Markdown 렌더링 + 코드 하이라이팅\n\n> 1GB RAM 서버에서도 충분히 빠른 웹사이트를 만들 수 있습니다.`,
   `# Building sy-baek.shop\n\nBuilding a tech engineering community on Oracle Cloud free tier.`,
   '["Node.js","Oracle Cloud","Full-Stack","Community","Portfolio"]'],

  ['portfolio', 'hackintosh-dual-boot', 'Dell Precision 3630 해킨토시 듀얼부트',
   'Dell Precision 3630 Hackintosh Dual Boot', 'Dell Precision 3630黑苹果双系统', 'Dell Hackintosh ड्यूअल बूट',
   `# 해킨토시 듀얼부트\n\nDell Precision 3630에서 Ventura와 Sequoia를 모두 운용한 기록입니다.\n\n## 시스템 스펙\n\n| 부품 | 모델 |\n|------|------|\n| CPU | Intel Xeon E-2136 (6C/12T) |\n| GPU | AMD RX 5700 XT 8GB |\n| RAM | 32GB DDR4 ECC |\n| WiFi | Broadcom BCM94360 |\n| SSD | NVMe 512GB x2 |\n\n## OpenCore 버전\n\n| OS | OC | Kexts |\n|-----|------|-------|\n| Ventura 13.x | 1.0.2+ | 10개 |\n| Sequoia 15.x | 1.0.7 | 14개 |\n\n## Sequoia WiFi 해결\n\nSequoia에서 OCLP가 해킨토시를 거부하므로, OpenCore kext injection으로 우회했습니다.\n\n\`\`\`xml\n<!-- config.plist -->\n<key>Block</key>\n<array>\n  <dict>\n    <key>Identifier</key>\n    <string>com.apple.iokit.IOSkywalkFamily</string>\n    <key>Enabled</key>\n    <true/>\n  </dict>\n</array>\n\`\`\`\n\n> WiFi 문제가 해킨토시 Sequoia의 최대 난관이었습니다.`,
   `# Dell Precision 3630 Hackintosh\n\nRunning both Ventura and Sequoia on Dell Precision 3630.`,
   '["Hackintosh","OpenCore","macOS","Ventura","Sequoia"]'],
];

articles.forEach(a => insert.run(...a));

console.log('Additional seed complete:', articles.length, 'articles inserted');
db.close();
