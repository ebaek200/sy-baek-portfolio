# sy-baek.shop — Portfolio Website

A personal portfolio website showcasing engineering projects, technical articles, and hardware designs.

**Live**: [sy-baek.shop](https://sy-baek.shop)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express |
| Template | EJS |
| Database | SQLite (better-sqlite3) |
| CSS | Custom (Dark/Light Theme) |
| Deploy | Oracle Cloud + Nginx + PM2 + Let's Encrypt |

## Features

- **7 Sections**: Home, Theory, Practice, Claude Lab, Portfolio, Community, Q&A
- **4 Languages**: Korean, English, Chinese, Hindi
- **Dark/Light Theme**: CSS variable-based toggle
- **19 Articles**: Tech theory, practical projects, AI experiments
- **Standalone Project Pages**:
  - SuperPower Battery — LTO + Supercap Hybrid (4 languages)
  - IMSAK POWER START — 18V Hybrid Jump Starter (4 languages)
  - The Better Farm — Smart Ginseng Grower (proposals, circuit diagrams)

## Project Structure

```
sy-baek/
├── server.js              # Express server
├── package.json
├── ecosystem.config.js    # PM2 config
├── routes/                # 8 route modules
│   ├── home.js
│   ├── theory.js
│   ├── practice.js
│   ├── claude.js
│   ├── portfolio.js
│   ├── community.js
│   ├── qna.js
│   └── about.js
├── views/                 # EJS templates
│   ├── layout.ejs
│   ├── home.ejs
│   ├── about.ejs
│   └── ...
├── middleware/
│   ├── i18n.js            # 4-language support
│   └── render.js
├── content/               # Article content (markdown)
├── database/
│   ├── schema.sql
│   ├── seed.js
│   └── seed-more.js
└── public/
    ├── css/main.css
    ├── js/
    ├── images/
    └── *.html             # Standalone project pages
```

## Getting Started

```bash
npm install
node database/seed.js       # Initialize DB
node database/seed-more.js  # Add more articles
npm start                   # http://localhost:3000
```

## Related Repositories

- [Smart-Ginseng-Grower-v4-ESP32S3](https://github.com/ebaek200/Smart-Ginseng-Grower-v4-ESP32S3) — ESP32-S3 KiCad EDA
- [Smart-Ginseng-Grower-v5-RaspberryPi](https://github.com/ebaek200/Smart-Ginseng-Grower-v5-RaspberryPi) — Raspberry Pi HAT KiCad EDA
- [Arduino-R4-WiFi-Motor-Controller](https://github.com/ebaek200/Arduino-R4-WiFi-Motor-Controller) — Arduino UNO R4 WiFi
- [ESP8266-WiFi-Clock](https://github.com/ebaek200/ESP8266-WiFi-Clock) — ESP8266 NTP Clock
- [DELL-Precision-3630-Hackintosh](https://github.com/ebaek200/DELL-Precision-3630-Hackintosh) — OpenCore EFI

## License

MIT
