/* ============================================================
   上岸 · 申论专区 —— 每日《半月谈》推送数据
   ⚠️ 理想情况下由「每日半月谈推送」自动化任务每日更新；
      自动化任务暂不可用时，改为手动抓取真实文章后填写本文件。
   数据来源：半月谈（办刊宗旨：时事政策顾问，学习生活益友）
   说明：每篇 item 的 id 与 js/articles.js 中的文章 id 一一对应，
        点击标题会跳转到 reader.html?id=xxx 阅读页（可标黄/划线）。
   ============================================================ */
const SHENLUN_PUSH = {
  updated: "2026-12-14",
  source: "半月谈",
  categories: [
    {
      name: "时事政策",
      items: [
        {
          id: "2027-econ-policy",
          title: "推动经济持续向新向优向好发展——从中央政治局会议看2027年经济工作奋进方向",
          url: "http://www.banyuetan.org/yw/detail/20261208/1000200033137441796694211892818814_1.html",
          summary: "中央政治局会议分析研究2027年经济工作，总结“十五五”良好开局并部署明年重点任务。",
        },
        {
          id: "politburo-2027",
          title: "中共中央政治局召开会议 分析研究2027年经济工作 研究部署党风廉政建设和反腐败工作",
          url: "http://www.banyuetan.org/dyp/detail/20261207/1000200033135231796627269348716220_1.html",
          summary: "会议研究部署明年党风廉政建设和反腐败工作，强调加力稳就业、稳企业、稳市场、稳预期。",
        },
        {
          id: "power-after-retirement",
          title: "莫让“权力余温”变成贪腐温床",
          url: "http://www.banyuetan.org/jrt/detail/20261202/1000200033134991796175679704666533_1.html",
          summary: "部分领导干部“退而不休”，利用“权力余温”搞腐败，呈现圈层化、隐性化、期权化特点。",
        },
        {
          id: "party-new-fields",
          title: "突出抓好新兴领域党的建设",
          url: "http://www.banyuetan.org/jrt/detail/20261204/1000200033134991796346963936774965_1.html",
          summary: "突出抓好新兴领域党的建设，是回应群众期盼的必要之举。",
        },
      ],
    },
    {
      name: "基层治理",
      items: [
        {
          id: "rivers-lakes-governance",
          title: "家门口的河湖治得好不好，群众说了算",
          url: "http://www.banyuetan.org/pl/detail/20261203/1000200033136001796283387135681925_1.html",
          summary: "以北京北护城河、长河为代表的50个河湖登上美丽河湖优秀案例，河湖治理成效由群众评判。",
        },
        {
          id: "grain-drying",
          title: "白给我烘干塔我都不要，没地儿装！种粮大户晒粮难，卡在哪？",
          url: "http://www.banyuetan.org/pl/detail/20261204/1000200033136001796365288892702189_1.html",
          summary: "种粮大户自建晾晒场、装粮棚被拆引发热议，折射基层农业基础设施与公共服务短板。",
        },
      ],
    },
    {
      name: "经济与社会",
      items: [
        {
          id: "ai-word-of-year",
          title: "当AI成为各大年度流行语的“共同关注”，我们应看到什么？",
          url: "http://www.banyuetan.org/pl/detail/20261207/1000200033136001796626387008715138_1.html",
          summary: "2026年度词汇多与AI相关，引发对技术、人的价值与人机关系的再思考。",
        },
        {
          id: "grandparents-childcare",
          title: "当祖辈不愿带娃，家务事谁来兜底",
          url: "http://m.banyuetan.org/jrt/detail/20261209/1000200033134991796800127350841435_1.html",
          summary: "多地老人开始拒绝长期全天候带娃，传统家庭互助育娃模式面临新考验。",
        },
        {
          id: "resource-exhausted-cities",
          title: "全国资源枯竭城市转型发展观察",
          url: "http://www.banyuetan.org/dyp/detail/20261203/1000200033135231796279568424761198_1.html",
          summary: "资源枯竭城市更新旧动能、培育先进产能，实现“腾笼换鸟”“凤凰涅槃”。",
        },
        {
          id: "jiangxi-county-economy",
          title: "不追风口追特色，不守摊子搭台子——江西县域经济观察",
          url: "http://www.banyuetan.org/jrt/detail/20261201/1000200033134991796088742269713361_1.html",
          summary: "半月谈记者调研江西县域经济，县域发展需不盲目“追星”，以特色产业行稳致远。",
        },
      ],
    },
    {
      name: "教育改革",
      items: [
        {
          id: "gezhucao-education",
          title: "一首《割猪草》感动全网：山里的孩子们，需要怎样的教育？",
          url: "http://www.banyuetan.org/pl/detail/20261207/1000200033136001796626160274807043_1.html",
          summary: "没有华丽编曲的童谣从大凉山唱进百万人屏幕，引发对山里孩子教育的思考。",
        },
        {
          id: "paper-short-drama",
          title: "警惕非法出版物新变种：“纸质短剧”绕开监管流入校园",
          url: "http://www.banyuetan.org/pl/detail/20261204/1000200033136001796365006946784833_1.html",
          summary: "非法出版物渗透手段不断翻新，校园周边文化监管必须及时补位。",
        },
      ],
    },
    {
      name: "国际视野",
      items: [],
    },
    {
      name: "申论素材",
      items: [
        {
          id: "yuzhihua",
          title: "少讲“预制话”，多讲“真心话”",
          url: "http://www.banyuetan.org/pl/detail/20261130/1000200033136001796007193792696034_1.html",
          summary: "少一些照本宣科的“预制话”，多一些推心置腹的“真心话”，是话风更是作风的转变。",
        },
        {
          id: "jin-qu-mi-jing",
          title: "把禁区当“秘境”穿越，终要为任性买单",
          url: "http://www.banyuetan.org/pl/detail/20261201/1000200033136001796089392315650124_1.html",
          summary: "山川美景从不是法外之地，纵情山野绝不能逾越法律红线。",
        },
      ],
    },
  ],
};
