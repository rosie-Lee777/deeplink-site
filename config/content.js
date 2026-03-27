/**
 * ===================================================
 *  Deeplink 网站内容配置文件
 *  修改此文件即可更新网站所有可变内容，无需改动代码
 * ===================================================
 */
const SITE_CONTENT = {

  /* ========== 广告横幅 ========== */
  adBanner: {
    enabled: true,
    text: "🔥 限时优惠：新客户首次合作享专属折扣",
    textEn: "🔥 Limited Offer: Exclusive discount for new clients",
    link: "#booking",
    linkText: "立即咨询 →",
    linkTextEn: "Inquire Now →"
  },

  /* ========== 导航栏 ========== */
  nav: {
    brand: "Deeplink",
    logo: "",
    items: [
      { text: "案例",   textEn: "Cases",    href: "cases.html" },
      { text: "服务",   textEn: "Services", href: "services.html" },
      { text: "关于我们", textEn: "About",  href: "about.html" }
    ],
    ctaText: "预约会议",
    ctaTextEn: "Book Meeting"
  },

  /* ========== Hero 区域 ========== */
  hero: {
    line1: "AI. 驱动品牌的全球化红人营销",
    line1En: "AI. Driven Global Influencer Marketing",
    line2: "让你的品牌影响力实现指数级增长",
    line2En: "Exponential growth for your brand influence",
    line3: "Brand Impact with AI. Technology Driven, Empowerment, Succeed",
    ctaText: "预约会议",
    ctaTextEn: "Book Meeting"
  },

  /* ========== 平台展示 ========== */
  platforms: ["TikTok", "Instagram", "Youtube", "Facebook", "X"],

  /* ========== 破百万达人视频 ========== */
  creators: {
    title: "破百万达人视频展示",
    titleEn: "Viral Creator Videos (1M+ Views)",
    items: [
      { image: "assets/creators/creator-01.jpg", name: "@creator_1", views: "1.2M", platform: "TikTok" },
      { image: "assets/creators/creator-02.jpg", name: "@creator_2", views: "3.5M", platform: "Instagram" },
      { image: "assets/creators/creator-03.jpg", name: "@creator_3", views: "2.1M", platform: "Youtube" },
      { image: "assets/creators/creator-04.jpg", name: "@creator_4", views: "5.0M", platform: "TikTok" },
      { image: "assets/creators/creator-05.jpg", name: "@creator_5", views: "1.8M", platform: "Instagram" },
      { image: "assets/creators/creator-06.jpg", name: "@creator_6", views: "4.2M", platform: "Youtube" },
      { image: "assets/creators/creator-07.jpg", name: "@creator_7", views: "2.7M", platform: "TikTok" },
      { image: "assets/creators/creator-08.jpg", name: "@creator_8", views: "6.1M", platform: "Facebook" }
    ]
  },

  /* ========== 服务客户 Logo（添加更多只需往数组追加） ========== */
  clientLogos: [
    { name: "Brand A", image: "assets/logos/logo-01.png" },
    { name: "Brand B", image: "assets/logos/logo-02.png" },
    { name: "Brand C", image: "assets/logos/logo-03.png" },
    { name: "Brand D", image: "assets/logos/logo-04.png" },
    { name: "Brand E", image: "assets/logos/logo-05.png" },
    { name: "Brand F", image: "assets/logos/logo-06.png" },
    { name: "Brand G", image: "assets/logos/logo-07.png" },
    { name: "Brand H", image: "assets/logos/logo-08.png" }
  ],

  /* ========== 服务内容 ========== */
  services: {
    title: "覆盖全流程的一站式达人营销服务",
    titleEn: "End-to-End Influencer Marketing Services",
    boxes: [
      {
        title: "梳理营销策略",
        titleEn: "Marketing Strategy",
        desc: "深度分析品牌调性、目标市场与竞品策略，制定精准的达人营销方案",
        descEn: "In-depth brand & market analysis to develop precise influencer marketing plans"
      },
      {
        title: "落地营销方案",
        titleEn: "Campaign Execution",
        desc: "从达人筛选到内容发布，全流程专业执行，确保营销效果最大化",
        descEn: "Professional end-to-end execution from creator selection to content publishing"
      }
    ],
    processSteps: [
      { name: "策略梳理", nameEn: "Strategy",       desc: "根据品牌目标定制营销策略",       descEn: "Custom strategy based on brand goals" },
      { name: "冷名单标准", nameEn: "Cold List",    desc: "AI筛选匹配度最高的达人",         descEn: "AI-powered creator matching" },
      { name: "合作立项", nameEn: "Project Setup",  desc: "确认合作细节与项目排期",         descEn: "Confirm details & timeline" },
      { name: "提报达人", nameEn: "Creator Brief",  desc: "向达人发送合作brief",            descEn: "Send brief to creators" },
      { name: "内容审核", nameEn: "Content Review", desc: "严格审核内容质量与合规性",       descEn: "Rigorous quality & compliance review" },
      { name: "发布",     nameEn: "Publish",        desc: "多平台协同发布",                 descEn: "Coordinated multi-platform publishing" },
      { name: "数据回收", nameEn: "Analytics",      desc: "全维度数据追踪与效果评估",       descEn: "Comprehensive tracking & ROI analysis" }
    ]
  },

  /* ========== 全球资源（修改 count 即可更新页面数字） ========== */
  globalResources: {
    title: "全球达人资源网络",
    titleEn: "Global Creator Network",
    subtitle: "覆盖200+国家和地区的优质达人",
    subtitleEn: "Premium creators across 200+ countries and regions",
    countries: [
      { name: "美国",     nameEn: "USA",          count: 50000, top: "38%", left: "18%" },
      { name: "加拿大",   nameEn: "Canada",       count: 15000, top: "28%", left: "20%" },
      { name: "英国",     nameEn: "UK",           count: 20000, top: "30%", left: "46%" },
      { name: "法国",     nameEn: "France",       count: 12000, top: "35%", left: "47%" },
      { name: "德国",     nameEn: "Germany",      count: 10000, top: "32%", left: "50%" },
      { name: "日本",     nameEn: "Japan",        count: 18000, top: "38%", left: "82%" },
      { name: "韩国",     nameEn: "South Korea",  count: 15000, top: "40%", left: "80%" },
      { name: "澳大利亚", nameEn: "Australia",    count: 8000,  top: "72%", left: "80%" },
      { name: "巴西",     nameEn: "Brazil",       count: 12000, top: "62%", left: "30%" },
      { name: "印度",     nameEn: "India",        count: 25000, top: "45%", left: "68%" },
      { name: "东南亚",   nameEn: "Southeast Asia", count: 20000, top: "52%", left: "76%" },
      { name: "中东",     nameEn: "Middle East",  count: 8000,  top: "42%", left: "58%" }
    ]
  },

  /* ========== 合作案例 ========== */
  cases: {
    sectionTitle: "我们不只提供服务，我们与你并肩同行",
    sectionTitleEn: "We don't just provide services — we walk alongside you",
    items: [
      {
        title: "某美妆品牌TikTok营销",
        titleEn: "Beauty Brand TikTok Campaign",
        desc: "通过50+达人矩阵，实现品牌曝光量破亿，ROI达到5.2x",
        descEn: "50+ creator matrix achieved 100M+ impressions, 5.2x ROI",
        image: "assets/cases/case-01.jpg",
        tags: ["TikTok", "美妆"]
      },
      {
        title: "科技产品全球推广",
        titleEn: "Tech Product Global Launch",
        desc: "覆盖北美、欧洲、东南亚三大市场，视频总播放量超5000万",
        descEn: "NA, EU, SEA markets with 50M+ total views",
        image: "assets/cases/case-02.jpg",
        tags: ["Youtube", "科技"]
      },
      {
        title: "时尚品牌Instagram种草",
        titleEn: "Fashion Brand Instagram Seeding",
        desc: "联动30+时尚博主，带动品牌搜索量增长300%",
        descEn: "30+ fashion creators drove 300% brand search growth",
        image: "assets/cases/case-03.jpg",
        tags: ["Instagram", "时尚"]
      },
      {
        title: "食品品牌跨平台营销",
        titleEn: "Food Brand Cross-Platform Campaign",
        desc: "TikTok+Instagram双平台联动，销售转化率提升180%",
        descEn: "TikTok + Instagram synergy, 180% sales conversion lift",
        image: "assets/cases/case-04.jpg",
        tags: ["TikTok", "Instagram"]
      }
    ]
  },

  /* ========== 服务页详细内容 ========== */
  servicesPage: {
    title: "我们的服务",
    titleEn: "Our Services",
    subtitle: "为品牌提供从策略到执行的全链路达人营销解决方案",
    subtitleEn: "Full-chain influencer marketing solutions from strategy to execution",
    categories: [
      {
        title: "达人营销策略咨询",
        titleEn: "Strategy Consulting",
        desc: "基于AI数据分析，为品牌量身定制达人营销策略，包括目标人群分析、平台选择、预算分配与KPI设定",
        descEn: "AI-powered custom strategies: audience analysis, platform selection, budget & KPIs",
        icon: "strategy"
      },
      {
        title: "达人筛选与匹配",
        titleEn: "Creator Discovery & Matching",
        desc: "运用AI技术从百万达人库中精准匹配，确保达人调性与品牌高度契合",
        descEn: "AI precision matching from 1M+ creator database for perfect brand-creator fit",
        icon: "matching"
      },
      {
        title: "内容创意与制作",
        titleEn: "Content Creation",
        desc: "专业内容团队协助达人创作高质量营销内容，把控品牌调性与传播效果",
        descEn: "Professional team supports creators in producing high-quality brand content",
        icon: "content"
      },
      {
        title: "数据监控与优化",
        titleEn: "Data & Optimization",
        desc: "实时数据监控面板，追踪关键指标，动态优化投放策略",
        descEn: "Real-time dashboards, key metric tracking, dynamic strategy optimization",
        icon: "analytics"
      }
    ]
  },

  /* ========== 关于我们页 ========== */
  aboutPage: {
    title: "关于 Deeplink",
    titleEn: "About Deeplink",
    subtitle: "AI驱动的全球达人营销领导者",
    subtitleEn: "Leading AI-Driven Global Influencer Marketing Platform",
    story: "Deeplink成立于2023年，致力于通过AI技术重新定义达人营销。我们连接全球优质创作者与品牌，打造高效、精准、可量化的营销解决方案。目前已服务超过500个品牌，覆盖30+国家和地区。",
    storyEn: "Founded in 2023, Deeplink redefines influencer marketing through AI. We connect premium global creators with brands for efficient, precise, and measurable marketing solutions. We've served 500+ brands across 30+ countries.",
    stats: [
      { number: "100,000+", label: "全球达人资源", labelEn: "Global Creators" },
      { number: "500+",     label: "服务品牌",     labelEn: "Brands Served" },
      { number: "30+",      label: "覆盖国家",     labelEn: "Countries" },
      { number: "10亿+",    label: "总曝光量",     labelEn: "Impressions", numberEn: "1B+" }
    ],
    values: [
      { title: "AI驱动",   titleEn: "AI-Driven",     desc: "用技术提升营销效率与精准度", descEn: "Technology-enhanced marketing efficiency & precision" },
      { title: "全球视野", titleEn: "Global Vision",  desc: "连接世界各地的优质达人资源", descEn: "Connecting premium creators worldwide" },
      { title: "数据为本", titleEn: "Data-First",     desc: "一切决策基于数据洞察与分析", descEn: "All decisions powered by data insights" },
      { title: "共创共赢", titleEn: "Win-Win",        desc: "与品牌和达人共同成长",       descEn: "Growing together with brands & creators" }
    ]
  },

  /* ========== 预约表单 ========== */
  bookingForm: {
    title: "预约会议",
    titleEn: "Book a Meeting",
    subtitle: "留下您的信息，我们将在24小时内与您联系",
    subtitleEn: "Leave your info — we'll reach out within 24 hours",
    fields: [
      { name: "name",    label: "姓名",              labelEn: "Name",         type: "text",     required: true },
      { name: "company", label: "公司",              labelEn: "Company",      type: "text",     required: true },
      { name: "contact", label: "联系方式（手机/邮箱）", labelEn: "Phone / Email", type: "text",     required: true },
      { name: "needs",   label: "需求描述",          labelEn: "Requirements", type: "textarea", required: false }
    ],
    submitText: "提交",
    submitTextEn: "Submit",
    successMsg: "✓ 提交成功！我们将在24小时内与您联系。",
    successMsgEn: "✓ Submitted! We'll contact you within 24 hours."
  },

  /* ========== 页脚 ========== */
  footer: {
    copyright: "© 2024 Deeplink. All rights reserved.",
    email: "contact@deeplink.com",
    slogan: "AI驱动品牌的全球化红人营销",
    sloganEn: "AI-Driven Global Influencer Marketing"
  }
};
