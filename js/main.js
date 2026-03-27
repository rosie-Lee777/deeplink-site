/* ===================================================
   Deeplink - Main JavaScript
   =================================================== */
(function () {
  'use strict';

  var currentLang = 'zh';

  /* ========== Platform SVG Icons ========== */
  var PLATFORM_ICONS = {
    TikTok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9a6.33 6.33 0 00-.79-.05A6.34 6.34 0 003.15 15.3a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.75a8.18 8.18 0 004.76 1.52V6.84a4.84 4.84 0 01-1-.15z"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
    Youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    Facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    X: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
  };

  var SERVICE_ICONS = {
    strategy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    matching: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    content: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
    analytics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>'
  };

  /* ========== Helper: wrap "AI." with gradient span ========== */
  function gradientAI(text) {
    return text.replace(/AI\./g, '<span class="ai-gradient">AI.</span>');
  }

  /* ========== DOM Ready ========== */
  document.addEventListener('DOMContentLoaded', function () {
    initAdBanner();
    initNav();
    initHero();
    initPlatforms();
    initCreators();
    initLogosCarousel();
    initServicesOverview();
    initProcessFlow();
    initGlobalMap();
    initCases();
    initServicesPage();
    initAboutPage();
    initFooter();
    initModal();
    initScrollAnimations();
    initLangToggle();
    applySEO();
  });

  /* ========== Ad Banner ========== */
  function initAdBanner() {
    var el = document.getElementById('ad-banner');
    if (!el || !SITE_CONTENT.adBanner.enabled) {
      if (el) el.style.display = 'none';
      return;
    }
    var d = SITE_CONTENT.adBanner;
    el.innerHTML =
      '<span class="ad-text" data-zh="' + d.text + '" data-en="' + d.textEn + '">' + d.text + '</span>' +
      '<a href="' + d.link + '" class="ad-link" data-zh="' + d.linkText + '" data-en="' + d.linkTextEn + '">' + d.linkText + '</a>' +
      '<button class="ad-banner-close" aria-label="Close">&times;</button>';
    el.querySelector('.ad-banner-close').addEventListener('click', function () {
      el.style.display = 'none';
    });
  }

  /* ========== Navigation ========== */
  function initNav() {
    var navLinksContainer = document.getElementById('nav-links');
    if (!navLinksContainer) return;
    var d = SITE_CONTENT.nav;
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    var html = '';
    d.items.forEach(function (item) {
      var active = currentPage === item.href ? ' active' : '';
      html += '<a href="' + item.href + '" class="nav-link' + active + '" data-zh="' + item.text + '" data-en="' + item.textEn + '">' + item.text + '</a>';
    });
    html += '<button class="btn-nav-cta btn-booking" data-zh="' + d.ctaText + '" data-en="' + d.ctaTextEn + '">' + d.ctaText + '</button>';
    navLinksContainer.innerHTML = html;

    var brand = document.getElementById('nav-brand');
    if (brand) brand.textContent = d.brand;

    var toggle = document.getElementById('mobile-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        navLinksContainer.classList.toggle('open');
      });
    }

    var header = document.querySelector('.header');
    window.addEventListener('scroll', function () {
      if (header) header.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  /* ========== Hero ========== */
  function initHero() {
    var el = document.getElementById('hero-content');
    if (!el) return;
    var d = SITE_CONTENT.hero;
    el.innerHTML =
      '<h1>' + gradientAI(d.line1) + '</h1>' +
      '<p class="hero-sub" data-zh="' + d.line2 + '" data-en="' + d.line2En + '">' + d.line2 + '</p>' +
      '<p class="hero-sub-en">' + gradientAI(d.line3) + '</p>' +
      '<button class="btn-primary btn-booking" data-zh="' + d.ctaText + '" data-en="' + d.ctaTextEn + '">' + d.ctaText + '</button>';
  }

  /* ========== Platforms ========== */
  function initPlatforms() {
    var el = document.getElementById('platforms-inner');
    if (!el) return;
    var html = '';
    SITE_CONTENT.platforms.forEach(function (name, i) {
      if (i > 0) html += '<span class="platform-dot"></span>';
      html += '<div class="platform-badge">' + (PLATFORM_ICONS[name] || '') + '<span>' + name + '</span></div>';
    });
    el.innerHTML = html;
  }

  /* ========== Creators ========== */
  function initCreators() {
    var title = document.getElementById('creators-title');
    var grid = document.getElementById('creators-grid');
    if (!grid) return;
    var d = SITE_CONTENT.creators;
    if (title) {
      title.setAttribute('data-zh', d.title);
      title.setAttribute('data-en', d.titleEn);
      title.textContent = d.title;
    }
    var html = '';
    d.items.forEach(function (item) {
      html +=
        '<div class="creator-card fade-in">' +
          '<div class="creator-card-img"><img src="' + item.image + '" alt="' + item.name + '" onerror="this.style.display=\'none\';this.parentElement.textContent=\'' + item.name + '\';"></div>' +
          '<div class="creator-card-info">' +
            '<div class="name">' + item.name + '</div>' +
            '<div class="meta"><span>' + item.platform + '</span><span>·</span><span>' + item.views + ' views</span></div>' +
          '</div>' +
        '</div>';
    });
    grid.innerHTML = html;
  }

  /* ========== Logos Carousel ========== */
  function initLogosCarousel() {
    var track = document.getElementById('logos-track');
    if (!track) return;
    var logos = SITE_CONTENT.clientLogos;
    var html = '';
    for (var r = 0; r < 2; r++) {
      logos.forEach(function (logo) {
        html +=
          '<div class="logo-item">' +
            '<img src="' + logo.image + '" alt="' + logo.name + '" onerror="this.style.display=\'none\';this.parentElement.textContent=\'' + logo.name + '\';">' +
          '</div>';
      });
    }
    track.innerHTML = html;
  }

  /* ========== Services Overview ========== */
  function initServicesOverview() {
    var title = document.getElementById('services-title');
    var boxes = document.getElementById('services-boxes');
    if (!title && !boxes) return;
    var d = SITE_CONTENT.services;
    if (title) {
      title.setAttribute('data-zh', d.title);
      title.setAttribute('data-en', d.titleEn);
      title.textContent = d.title;
    }
    if (boxes) {
      var html = '';
      d.boxes.forEach(function (box) {
        html +=
          '<div class="service-box fade-in">' +
            '<h3 data-zh="' + box.title + '" data-en="' + box.titleEn + '">' + box.title + '</h3>' +
            '<p data-zh="' + box.desc + '" data-en="' + box.descEn + '">' + box.desc + '</p>' +
          '</div>';
      });
      boxes.innerHTML = html;
    }
  }

  /* ========== Process Flow ========== */
  function initProcessFlow() {
    var el = document.getElementById('process-steps');
    if (!el) return;
    var steps = SITE_CONTENT.services.processSteps;

    // Insert curved SVG line before steps
    var flow = el.closest('.process-flow');
    if (flow && !flow.querySelector('.process-curve')) {
      var curveDiv = document.createElement('div');
      curveDiv.className = 'process-curve';
      curveDiv.innerHTML = '<svg viewBox="0 0 1000 40" preserveAspectRatio="none"><path d="M0 20 C 166 5, 333 35, 500 20 S 833 5, 1000 20" stroke="rgba(255,255,255,.18)" fill="none" stroke-width="1.5"/></svg>';
      flow.insertBefore(curveDiv, el);
    }

    var html = '';
    steps.forEach(function (step) {
      html +=
        '<div class="process-step fade-in">' +
          '<div class="process-step-dot"></div>' +
          '<div class="process-step-name" data-zh="' + step.name + '" data-en="' + step.nameEn + '">' + step.name + '</div>' +
          '<div class="process-step-desc" data-zh="' + step.desc + '" data-en="' + step.descEn + '">' + step.desc + '</div>' +
        '</div>';
    });
    el.innerHTML = html;
  }

  /* ========== Global Map ========== */
  function initGlobalMap() {
    var mapTitle = document.getElementById('map-title');
    var mapSub = document.getElementById('map-subtitle');
    var container = document.getElementById('map-container');
    if (!container) return;
    var d = SITE_CONTENT.globalResources;
    if (mapTitle) {
      mapTitle.setAttribute('data-zh', d.title);
      mapTitle.setAttribute('data-en', d.titleEn);
      mapTitle.textContent = d.title;
    }
    if (mapSub) {
      mapSub.setAttribute('data-zh', d.subtitle);
      mapSub.setAttribute('data-en', d.subtitleEn);
      mapSub.textContent = d.subtitle;
    }
    var dotsHtml = '<div class="map-bg"></div>';
    d.countries.forEach(function (c) {
      var label = c.name + ' ' + c.count.toLocaleString() + '+';
      var labelEn = c.nameEn + ' ' + c.count.toLocaleString() + '+';
      dotsHtml +=
        '<div class="map-dot" style="top:' + c.top + ';left:' + c.left + ';">' +
          '<div class="map-dot-pulse"></div>' +
          '<div class="map-dot-label" data-zh="' + label + '" data-en="' + labelEn + '">' + label + '</div>' +
        '</div>';
    });
    container.innerHTML = dotsHtml;

    var statsEl = document.getElementById('map-stats');
    if (statsEl) {
      statsEl.innerHTML = '';
    }
  }

  /* ========== Cases ========== */
  function initCases() {
    var quoteEl = document.getElementById('cases-quote');
    var gridEl = document.getElementById('cases-grid');
    if (!gridEl) return;
    var d = SITE_CONTENT.cases;
    if (quoteEl) {
      quoteEl.setAttribute('data-zh', d.sectionTitle);
      quoteEl.setAttribute('data-en', d.sectionTitleEn);
      quoteEl.textContent = d.sectionTitle;
    }
    var html = '';
    d.items.forEach(function (c) {
      var tags = '';
      c.tags.forEach(function (t) { tags += '<span class="case-card-tag">' + t + '</span>'; });
      html +=
        '<div class="case-card fade-in">' +
          '<div class="case-card-img"><img src="' + c.image + '" alt="' + c.title + '" onerror="this.style.display=\'none\';this.parentElement.textContent=\'Case Image\';"></div>' +
          '<div class="case-card-body">' +
            '<div class="case-card-tags">' + tags + '</div>' +
            '<h3 data-zh="' + c.title + '" data-en="' + c.titleEn + '">' + c.title + '</h3>' +
            '<p data-zh="' + c.desc + '" data-en="' + c.descEn + '">' + c.desc + '</p>' +
          '</div>' +
        '</div>';
    });
    gridEl.innerHTML = html;
  }

  /* ========== Services Page ========== */
  function initServicesPage() {
    var grid = document.getElementById('service-category-grid');
    if (!grid) return;
    var d = SITE_CONTENT.servicesPage;
    var html = '';
    d.categories.forEach(function (cat) {
      html +=
        '<div class="service-category-card fade-in">' +
          '<div class="service-icon">' + (SERVICE_ICONS[cat.icon] || '') + '</div>' +
          '<h3 data-zh="' + cat.title + '" data-en="' + cat.titleEn + '">' + cat.title + '</h3>' +
          '<p data-zh="' + cat.desc + '" data-en="' + cat.descEn + '">' + cat.desc + '</p>' +
        '</div>';
    });
    grid.innerHTML = html;
  }

  /* ========== About Page ========== */
  function initAboutPage() {
    var storyEl = document.getElementById('about-story');
    var statsEl = document.getElementById('about-stats');
    var valuesEl = document.getElementById('about-values');
    if (!storyEl && !statsEl && !valuesEl) return;
    var d = SITE_CONTENT.aboutPage;
    if (storyEl) {
      storyEl.setAttribute('data-zh', d.story);
      storyEl.setAttribute('data-en', d.storyEn);
      storyEl.textContent = d.story;
    }
    if (statsEl) {
      var html = '';
      d.stats.forEach(function (s) {
        html +=
          '<div class="stat-card fade-in">' +
            '<div class="stat-number" data-zh="' + s.number + '" data-en="' + (s.numberEn || s.number) + '">' + s.number + '</div>' +
            '<div class="stat-label" data-zh="' + s.label + '" data-en="' + s.labelEn + '">' + s.label + '</div>' +
          '</div>';
      });
      statsEl.innerHTML = html;
    }
    if (valuesEl) {
      var html2 = '';
      d.values.forEach(function (v) {
        html2 +=
          '<div class="value-card fade-in">' +
            '<h3 data-zh="' + v.title + '" data-en="' + v.titleEn + '">' + v.title + '</h3>' +
            '<p data-zh="' + v.desc + '" data-en="' + v.descEn + '">' + v.desc + '</p>' +
          '</div>';
      });
      valuesEl.innerHTML = html2;
    }
  }

  /* ========== Footer ========== */
  function initFooter() {
    var sloganEl = document.getElementById('footer-slogan');
    if (sloganEl) {
      sloganEl.setAttribute('data-zh', SITE_CONTENT.footer.slogan);
      sloganEl.setAttribute('data-en', SITE_CONTENT.footer.sloganEn);
      sloganEl.textContent = SITE_CONTENT.footer.slogan;
    }
    var copyEl = document.getElementById('footer-copyright');
    if (copyEl) copyEl.textContent = SITE_CONTENT.footer.copyright;
  }

  /* ========== Modal ========== */
  function initModal() {
    var overlay = document.getElementById('modal-overlay');
    if (!overlay) return;
    var d = SITE_CONTENT.bookingForm;
    var html =
      '<div class="modal">' +
        '<button class="modal-close">&times;</button>' +
        '<div id="form-content">' +
          '<h2 data-zh="' + d.title + '" data-en="' + d.titleEn + '">' + d.title + '</h2>' +
          '<p class="modal-sub" data-zh="' + d.subtitle + '" data-en="' + d.subtitleEn + '">' + d.subtitle + '</p>' +
          '<form id="booking-form">';
    d.fields.forEach(function (f) {
      html += '<div class="form-group"><label data-zh="' + f.label + '" data-en="' + f.labelEn + '">' + f.label + (f.required ? ' *' : '') + '</label>';
      if (f.type === 'textarea') {
        html += '<textarea name="' + f.name + '"' + (f.required ? ' required' : '') + '></textarea>';
      } else {
        html += '<input type="' + f.type + '" name="' + f.name + '"' + (f.required ? ' required' : '') + '>';
      }
      html += '</div>';
    });
    html +=
          '<button type="submit" class="form-submit" data-zh="' + d.submitText + '" data-en="' + d.submitTextEn + '">' + d.submitText + '</button>' +
          '</form>' +
        '</div>' +
        '<div class="form-success" id="form-success">' +
          '<div class="icon">✓</div>' +
          '<p data-zh="' + d.successMsg + '" data-en="' + d.successMsgEn + '">' + d.successMsg + '</p>' +
        '</div>' +
      '</div>';
    overlay.innerHTML = html;

    document.addEventListener('click', function (e) {
      if (e.target.classList.contains('btn-booking') || e.target.closest('.btn-booking')) {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
    overlay.querySelector('.modal-close').addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
    function closeModal() {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
    var form = document.getElementById('booking-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        document.getElementById('form-content').style.display = 'none';
        document.getElementById('form-success').classList.add('show');
        setTimeout(function () {
          closeModal();
          document.getElementById('form-content').style.display = '';
          document.getElementById('form-success').classList.remove('show');
          form.reset();
        }, 3000);
      });
    }
  }

  /* ========== Scroll Animations ========== */
  function initScrollAnimations() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.fade-in').forEach(function (el) { observer.observe(el); });

    var lineFill = document.querySelector('.process-line-fill');
    if (lineFill) {
      var lineObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) lineFill.classList.add('animate');
        });
      }, { threshold: 0.3 });
      lineObs.observe(lineFill.parentElement);
    }
  }

  /* ========== Language Toggle ========== */
  function initLangToggle() {
    document.addEventListener('click', function (e) {
      if (e.target.classList.contains('lang-btn')) {
        var lang = e.target.getAttribute('data-lang');
        if (lang) switchLang(lang);
      }
    });
  }

  function switchLang(lang) {
    currentLang = lang;
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    document.querySelectorAll('[data-' + lang + ']').forEach(function (el) {
      var val = el.getAttribute('data-' + lang);
      if (val) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = val;
        } else {
          el.textContent = val;
        }
      }
    });
    // Re-apply gradient for hero h1 after lang switch
    var heroH1 = document.querySelector('.hero-content h1');
    if (heroH1) {
      var d = SITE_CONTENT.hero;
      heroH1.innerHTML = gradientAI(lang === 'en' ? d.line1En : d.line1);
    }
    var heroSubEn = document.querySelector('.hero-sub-en');
    if (heroSubEn) {
      heroSubEn.innerHTML = gradientAI(SITE_CONTENT.hero.line3);
    }
    applySEO();
  }

  /* ========== SEO ========== */
  function applySEO() {
    if (typeof SEO_CONFIG === 'undefined') return;
    var page = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
    var cfg = SEO_CONFIG[page];
    if (!cfg) return;
    var isEn = currentLang === 'en';
    document.title = isEn ? (cfg.titleEn || cfg.title) : cfg.title;
    setMeta('description', isEn ? (cfg.descriptionEn || cfg.description) : cfg.description);
    setMeta('keywords', cfg.keywords);
  }

  function setMeta(name, content) {
    var el = document.querySelector('meta[name="' + name + '"]');
    if (el) { el.setAttribute('content', content); }
    else {
      var meta = document.createElement('meta');
      meta.name = name;
      meta.content = content;
      document.head.appendChild(meta);
    }
  }

})();
