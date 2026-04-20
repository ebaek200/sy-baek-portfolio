const express = require('express');
const render = require('../middleware/render');

module.exports = (db) => {
  const router = express.Router();

  router.get('/', (req, res) => {
    const articles = db.prepare("SELECT * FROM articles WHERE category = 'practice' AND published = 1 ORDER BY created_at DESC").all();
    const lang = res.locals.lang;
    const featured = [
      { url: '/superpower-battery.html', title: 'SuperPower Battery',
        desc: { ko: '전동공구 차세대 배터리 — LTO + 슈퍼캡 하이브리드 설계', en: 'Next-Gen Power Tool Battery — LTO + Supercap Hybrid Design', zh: '电动工具下一代电池 — LTO + 超级电容混合设计', hi: 'पावर टूल बैटरी — LTO + सुपरकैप हाइब्रिड' },
        tags: ['LTO','Supercap','BMS','Hardware'], badge: 'FEATURED' },
      { url: '/imsak-jump-starter.html', title: 'IMSAK POWER START',
        desc: { ko: '18V 하이브리드 점프 스타터 — 18650 리튬 + 슈퍼캡', en: '18V Hybrid Jump Starter — 18650 Li-ion + Supercap', zh: '18V混合启动器 — 18650锂电 + 超级电容', hi: '18V हाइब्रिड जंप स्टार्टर — 18650 + सुपरकैप' },
        tags: ['Jump Starter','18650','Supercap','Product'], badge: 'SHOWCASE' },
      { url: '/smart-ginseng-grower.html', title: 'Smart Ginseng Grower v4',
        desc: { ko: '새싹인삼 스마트 재배기 — ESP32-S3 자동 환경 제어', en: 'Smart Ginseng Grower — ESP32-S3 Auto Environment Control', zh: '智能人参种植器 — ESP32-S3自动环境控制', hi: 'स्मार्ट जिनसेंग ग्रोअर — ESP32-S3 ऑटो कंट्रोल' },
        tags: ['ESP32-S3','KiCad','LED','SmartFarm'], badge: 'NEW PROJECT' },
      { url: '/indoor-farm-guide.html', title: 'Smart Indoor Farm Guide',
        desc: { ko: '실내 수경재배 7대 작물 — 수익성·재배 조건·시장 분석', en: 'Indoor Hydroponics Top 7 Crops — Profitability & Market Analysis', zh: '室内水培7大作物 — 收益性·市场分析', hi: 'इनडोर हाइड्रोपोनिक्स 7 फसल — लाभप्रदता और बाजार विश्लेषण' },
        tags: ['Hydroponics','LED','SmartFarm','CropGuide'], badge: 'GUIDE' }
    ];
    render(res, 'practice/index', { articles, featured, pageTitle: res.locals.t.nav.practice });
  });

  router.get('/:slug', (req, res) => {
    const article = db.prepare("SELECT * FROM articles WHERE slug = ? AND category = 'practice'").get(req.params.slug);
    if (!article) return res.status(404).render('404');
    db.prepare('UPDATE articles SET views = views + 1 WHERE id = ?').run(article.id);
    article.views++;
    render(res, 'theory/show', { article, pageTitle: article.title_ko });
  });

  return router;
};
