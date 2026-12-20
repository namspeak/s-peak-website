(() => {
  'use strict';

  // Vietnamese copy lives in the HTML and is captured on load; this holds English only.
  const EN = {
    metaTitle: 'Client testimonials | Nam Nguyen · S-PEAK',
    metaDescription: 'Post-course reports, training partner endorsements and learner stories from programmes designed and facilitated by Nam Nguyen.',
    skipLink: 'Skip to main content',
    brandAria: 'S-PEAK, back to homepage',
    primaryNavAria: 'Primary navigation',
    langGroupAria: 'Choose language',
    menuToggleAria: 'Navigation menu',
    navPrograms: 'Programmes',
    navCommunity: 'Community',
    navPractice: 'Practice & Mentoring',
    navResources: 'Book & Resources',
    navAbout: 'About Nam Nguyen',
    navFanpage: 'Fanpage',
    navFbNam: 'Nam Nguyen Facebook',
    headerCta: 'Work with Nam',
    breadcrumbHome: 'S-PEAK Home',
    breadcrumbAbout: 'Nam Nguyen profile',
    breadcrumbCurrent: 'Client testimonials',

    heroEyebrow: 'Client testimonials',
    langSwitchInline: 'Phiên bản tiếng Việt',
    heroTitleA: 'What companies, partners and learners',
    heroTitleB: 'say after the programme.',
    heroLead: 'Post-course survey results, endorsements from international training partners and stories from S-PEAK learners, kept in the writers’ original words.',
    ctaReports: 'See training reports',
    ctaProfile: 'Facilitator profile',
    ctaConsult: 'Inquire for training & coaching',
    heroQuoteRole: 'Training partner in Asia Pacific',
    stageVideoCap: 'Click to watch it here',
    clientsLabel: 'Companies and organisations Nam has worked with',
    reelAria: 'Class and event photos',
    metricsAria: 'Figures drawn from training reports',
    metric1Label: 'Post-course survey reports (2025–2026)',
    metric2Label: 'Facilitator satisfaction across all 7 programmes',
    metric3Label: 'Average rating Cegos recorded for Nam (97%)',
    metric4Label: 'LSP managers in a 30-day leadership programme',

    jumpAria: 'Page sections',
    jump1: 'Partner endorsements',
    jump2: 'Corporate training reports',
    jump3: 'S-PEAK learners',
    jump4: '1-1 Coaching',

    partnersEyebrow: '01 · Partners and clients',
    partnersHeading: 'Endorsements from training partners',
    partnersSub: 'International training firms that bring Nam in to facilitate for their clients, and a corporate client that ran a leadership programme with him.',
    ddiNote: 'Nam has been certified as DDI’s Facilitator (1 of only 9 Vietnamese).',
    cegosNote: 'Nam has been a partner and “top of mind” facilitator/trainer for Cegos’s clients in APAC (Siemens Energy, Hitachi, HSBC, etc.).',
    talentvisNote: 'Nam has been a partner and “top of mind” for Talentvis clients in Vietnam.',
    lspTag: 'Corporate client · Petrochemicals',
    lspNote: 'Nam has delivered a 30-day leadership training programme for 150 managers at LSP.',
    readMore: 'Read in full',
    readLess: 'Show less',

    reportsEyebrow: '02 · Post-course reports',
    reportsHeading: 'How corporate learners rated the programmes',
    reportsSub: 'Each bar is the average rating on a 5-point scale shown as a percentage (5/5 = 100%). Comments stay in the language of the original report.',
    mDate: 'Date',
    mDuration: 'Duration',
    mVenue: 'Venue',
    mSurvey: 'Survey',
    mLearners: 'Learners',
    mFormat: 'Format',
    mReflection: 'End-of-course reflection',
    v5h: '5 hours',
    v1d: '1 training day',
    v2d: '2 training days',
    v3d: '3 training days',
    vHcm: 'Ho Chi Minh City',
    vHanoi: 'Hanoi',
    vPharmaSurvey: '28 of 53 learners responded',
    vMcgSurvey: '20 survey responses · 17 post-training assessments',
    vScaDate: 'January–February 2026, 3 phases',
    vScaFormat: '3 days in person · 2 Zoom sessions · 2 days in person',
    vFglVenue: 'Bien Hoa 1 Industrial Park, Dong Nai',
    vFglReflection: '18 of 21 learners (85.7%)',
    vOcbLearners: '46 learners',
    vSvpVenue: 'SVP office',
    vQlSurvey: '25 of 26 learners responded',
    scoreFacilitator: 'Facilitator satisfaction',
    scoreAvg5: 'Average across 5 survey areas (99%)',
    scoreAll: 'Satisfaction in all 5 survey areas',
    scoreApply: 'Likelihood to apply and to recommend',
    mcgExtra: 'Post-training assessment: average 92.6/100, 15 of 17 scored 90 or above, five scored 100.',
    fglExtra: 'More than 61% of learners reported growth of over 50% after the programme.',
    chartTitle: 'Post-course survey results',
    lblOverall: 'Overall satisfaction',
    lblFacilitator: 'Facilitator',
    lblContent: 'Training content',
    lblOrg: 'Organisation',
    lblApply: 'Likelihood to apply',
    lblRecommend: 'Likelihood to recommend',
    likedMost: 'What learners liked most',
    fullReport: 'Read the full report',
    hLikedAll: 'Other favourite parts',
    hSuggestions: 'Suggestions for future programmes',
    hExpert: 'Facilitator’s professional recommendations',
    hExpertEn: 'Expert recommendation',
    hEvaluation: 'Course evaluation',
    hAssessment: 'Post-training assessment',
    hStrengths: 'Key strengths demonstrated',
    hValued: 'What participants valued most',
    hSatisfaction: 'Satisfaction and feedback',
    hTransform: 'Observed capability shifts',
    hSchedule: 'Delivery schedule',
    hEndReport: 'End of program report',
    hGrowth: 'Self-reported growth levels',
    hValue: 'Value learners gained',
    scaTitle: 'Training Transformation Programme',
    qlClient: 'Company in Ho Chi Minh City',
    qlTitle: 'People and Team Management',

    speakEyebrow: '03 · Public Speaking · S-PEAK',
    speakHeading: 'S-PEAK learners tell their own story',
    speakSub: 'Recap videos, learner videos and posts learners shared themselves after DARE TO S-PEAK and S-PEAK Keynote Masterclass.',
    videosHeading: 'Recap and learner videos',
    videosHint: 'Click a video to play it here.',
    vidK03: 'K03 learners share',
    playDare: 'Play DARE TO S-PEAK recap video',
    playK03: 'Play K03 recap video',
    playK03t: 'Play K03 learner video',
    playTram: 'Play Tram Nguyen’s video',
    playTrinh: 'Play Tuyet Trinh’s video',
    openDieuLinh: 'Open Dieu Linh’s video on Google Drive',
    openNgocAnh: 'Open Ngoc Anh’s video on Google Drive',
    openThuyLinh: 'Open Thuy Linh’s video on Google Drive',
    postsHeading: 'What learners wrote on Facebook',
    postsHint: 'Swipe or use the arrows to see more. Click an image to read the full post (in Vietnamese).',
    carouselPrev: 'Previous post',
    carouselNext: 'Next post',
    carouselAria: 'Student posts on Facebook',
    viewPost: 'View original post ↗',
    tagMessage: 'Message',
    tagComment: 'Comments',
    podcastHeading: 'Nam on podcasts and talk shows',

    coachEyebrow: '04 · 1-1 Coaching',
    coachHeadingA: 'Results from',
    coachHeadingB: '1-1 coaching clients',
    coachSub: 'Figures shared by clients after working 1-1 with Nam.',
    trinhResult: 'VND in revenue',
    trinhDetail: 'Reached after just over 45 days of coaching.',
    nhanResult: 'VND in revenue',
    nhanDetail: 'Reached after just over 30 days of coaching.',
    tramRole: 'Author · Creative Director, Umedia',
    tramResult: 'income, promoted',
    tramDetail1: '30% higher income and promoted to Creative Director after 2 months of coaching.',
    tramDetail2: 'From struggling to find words to confidently training more than 50 people after 4 months. Now writing her first book.',
    thaoResult: 'income',
    thaoDetail: 'Reached after 3 months, within a one-year 1-1 coaching and mentoring path.',
    since1225: 'Coaching since December 2025',
    since0225: 'Coaching since February 2025',
    since1023: 'Coaching since October 2023',
    watchVideo: 'Watch her video ↗',

    finalEyebrow: 'Work with Nam Nguyen',
    finalHeading: 'Want a report like these for your team’s next programme?',
    finalDesc: 'Leave your details and Nam will talk through your team’s goals and propose a programme design in Vietnamese or English.',
    finalCtaPrimary: 'Request a consultation',
    finalCtaProfile: 'View facilitator profile',
    footerNavAria: 'Footer navigation',
    footerTagline: 'Speak what you believe. Connect with your audience. Create meaningful influence.',
    lightboxAria: 'Image viewer',
    closeAria: 'Close',

    consultTitle: 'Inquire for Training & Coaching',
    consultCloseAria: 'Close dialog',
    consultProgramLabel: 'Area of interest',
    consultProgramPlaceholder: 'Select an option',
    consultOptCorp: 'Corporate Training / Keynote & Facilitation',
    consultOptDare: 'Course: DARE TO S-PEAK',
    consultOptMasterclass: 'Advanced: S-PEAK Keynote Masterclass',
    consultOptSignature: 'Group Coaching: S-PEAK Signature Program',
    consultOptOneOnOne: '1-1 Coaching & Mentoring',
    consultNameLabel: 'Full name',
    consultEmailLabel: 'Email',
    consultPhoneLabel: 'Phone number',
    consultSubmit: 'Send inquiry'
  };

  const VI_EXTRA = {
    readLess: 'Thu gọn'
  };

  const STORAGE_KEY = 'speak_profile_lang';
  const root = document.documentElement;
  const header = document.querySelector('[data-site-header]');
  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-navigation');
  const langButtons = Array.from(document.querySelectorAll('[data-set-lang]'));
  const inlineLangToggle = document.querySelector('[data-toggle-lang]');
  const consultStatus = document.querySelector('[data-consult-status]');
  let currentLang = 'vi';

  // Capture Vietnamese strings from the markup so switching back needs no second dictionary.
  const VI = {
    metaTitle: document.title,
    metaDescription: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
    ...VI_EXTRA
  };
  const capture = (selector, dataKey, read) => {
    document.querySelectorAll(selector).forEach((el) => {
      const key = el.dataset[dataKey];
      if (!(key in VI)) VI[key] = read(el);
    });
  };
  capture('[data-i18n]', 'i18n', (el) => el.textContent);
  capture('[data-i18n-aria]', 'i18nAria', (el) => el.getAttribute('aria-label') || '');
  capture('[data-i18n-alt]', 'i18nAlt', (el) => el.getAttribute('alt') || '');

  const dictFor = (lang) => (lang === 'en' ? EN : VI);

  /* Header height drives the sticky jump navigation offset */
  const syncHeaderHeight = () => {
    if (header) root.style.setProperty('--t-header-h', `${header.offsetHeight}px`);
  };
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight, { passive: true });

  /* Drawer behaviour matched to profile.css 1120px breakpoint */
  const closeDrawer = () => {
    if (!header || !menuToggle || !navigation) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    header.classList.remove('is-menu-open');
    document.body.classList.remove('menu-open');
  };

  if (menuToggle && navigation && header) {
    menuToggle.addEventListener('click', () => {
      window.setTimeout(() => {
        if (menuToggle.getAttribute('aria-expanded') === 'true') {
          const firstLink = navigation.querySelector('a');
          if (firstLink) firstLink.focus();
        }
      }, 20);
    });
    header.addEventListener('focusout', () => {
      window.setTimeout(() => {
        if (
          menuToggle.getAttribute('aria-expanded') === 'true' &&
          document.activeElement &&
          !header.contains(document.activeElement)
        ) {
          closeDrawer();
        }
      }, 0);
    });
    window.matchMedia('(min-width: 1121px)').addEventListener('change', (event) => {
      if (event.matches) closeDrawer();
    });
  }

  /* Read-more toggles on partner quotes */
  const moreToggles = Array.from(document.querySelectorAll('[data-more-toggle]'));
  const renderToggle = (btn) => {
    const target = document.getElementById(btn.getAttribute('aria-controls'));
    const open = target?.classList.contains('is-open');
    const label = btn.querySelector('[data-i18n]');
    const dict = dictFor(currentLang);
    if (label) label.textContent = open ? dict.readLess : dict.readMore;
    const arrow = btn.querySelector('[aria-hidden="true"]');
    if (arrow) arrow.textContent = open ? '↑' : '↓';
    btn.setAttribute('aria-expanded', String(Boolean(open)));
  };
  moreToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('aria-controls'));
      if (!target) return;
      target.classList.toggle('is-open');
      renderToggle(btn);
    });
  });

  /* Hide the toggle when a quote already fits */
  const checkClamps = () => {
    moreToggles.forEach((btn) => {
      const target = document.getElementById(btn.getAttribute('aria-controls'));
      if (!target || target.classList.contains('is-open')) return;
      target.style.maxHeight = '';
      target.classList.remove('is-fit');
      const fits = target.scrollHeight <= target.clientHeight + 4;
      btn.hidden = fits;
      target.classList.toggle('is-fit', fits);
      if (fits) target.style.maxHeight = 'none';
    });
  };

  /* Language */
  const applyLanguage = (lang, updateUrl = true) => {
    const nextLang = lang === 'en' ? 'en' : 'vi';
    currentLang = nextLang;
    const dict = dictFor(nextLang);
    root.lang = nextLang;
    document.title = dict.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.metaDescription);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.setAttribute('aria-label', dict[key]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.setAttribute('alt', dict[key]);
    });
    document.querySelectorAll('[data-lang-only]').forEach((el) => {
      el.hidden = el.dataset.langOnly !== nextLang;
    });

    langButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.setLang === nextLang)));
    moreToggles.forEach(renderToggle);

    if (updateUrl && window.history?.replaceState) {
      const url = new URL(window.location.href);
      if (nextLang === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      window.history.replaceState({}, '', url.toString());
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch (_) {
      // storage unavailable
    }
    window.requestAnimationFrame(checkClamps);
  };

  langButtons.forEach((btn) => btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang, true)));
  if (inlineLangToggle) {
    inlineLangToggle.addEventListener('click', () => applyLanguage(currentLang === 'vi' ? 'en' : 'vi', true));
  }

  /* Consultation status messages come from app.js in Vietnamese */
  if (consultStatus && window.MutationObserver) {
    const statusMapEn = {
      'Đang gửi thông tin…': 'Sending inquiry…',
      'Cảm ơn bạn! S-PEAK đã nhận thông tin và sẽ liên hệ tư vấn sớm.':
        'Thank you! S-PEAK has received your details and will be in touch shortly.',
      'Chưa gửi được thông tin. Vui lòng thử lại hoặc liên hệ qua Fanpage S-PEAK.':
        'Could not send your inquiry. Please try again or reach out via the S-PEAK Fanpage.',
      'Biểu mẫu chưa được kết nối nên thông tin chưa được gửi đi. Vui lòng liên hệ qua Fanpage S-PEAK.':
        'The form endpoint is currently unavailable. Please contact us via the S-PEAK Fanpage.'
    };
    new MutationObserver(() => {
      if (currentLang !== 'en') return;
      const txt = consultStatus.textContent.trim();
      if (statusMapEn[txt]) consultStatus.textContent = statusMapEn[txt];
    }).observe(consultStatus, { childList: true, characterData: true, subtree: true });
  }

  /* Score bars animate in when visible */
  const charts = Array.from(document.querySelectorAll('[data-score-chart]'));
  if ('IntersectionObserver' in window) {
    const chartObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        chartObserver.unobserve(entry.target);
      });
    }, { threshold: 0.25 });
    charts.forEach((chart) => chartObserver.observe(chart));
  } else {
    charts.forEach((chart) => chart.classList.add('is-visible'));
  }

  /* Jump navigation highlights the section in view */
  const jumpLinks = Array.from(document.querySelectorAll('[data-jumpnav] a'));
  const sections = jumpLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        jumpLinks.forEach((link) => {
          const active = link.getAttribute('href') === id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* YouTube cards load the player only on click */
  document.querySelectorAll('[data-youtube]').forEach((frame) => {
    const button = frame.querySelector('.t-video-play');
    if (!button) return;
    button.addEventListener('click', () => {
      const id = frame.dataset.youtube;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = button.getAttribute('aria-label') || 'YouTube video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      frame.replaceChildren(iframe);
      iframe.focus();
    });
  });

  /* Lightbox for learner post screenshots */
  const lightbox = document.getElementById('t-lightbox');
  if (lightbox && typeof lightbox.showModal === 'function') {
    const lbImg = lightbox.querySelector('[data-lightbox-img]');
    const lbTitle = lightbox.querySelector('[data-lightbox-title]');
    const lbLink = lightbox.querySelector('[data-lightbox-link]');
    let lastTrigger = null;

    document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const img = trigger.querySelector('img');
        const figure = trigger.closest('figure');
        const link = figure?.querySelector('figcaption a');
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
        lbTitle.textContent = figure?.querySelector('figcaption strong')?.textContent || '';
        if (link) {
          lbLink.href = link.href;
          lbLink.hidden = false;
        } else {
          lbLink.hidden = true;
        }
        lastTrigger = trigger;
        lightbox.showModal();
        lightbox.querySelector('.t-lightbox-scroll').scrollTop = 0;
      });
    });

    lightbox.querySelector('[data-lightbox-close]').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('close', () => {
      lbImg.removeAttribute('src');
      if (lastTrigger) lastTrigger.focus();
    });
  } else if (lightbox) {
    // Old browsers: open the image itself
    document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const img = trigger.querySelector('img');
        window.open(img.src, '_blank', 'noopener');
      });
    });
  }

  /* Stage hero: floating photos drift at different speeds while scrolling */
  const floats = Array.from(document.querySelectorAll('[data-float-layer] [data-depth]'));
  const stage = document.querySelector('.t-stage');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (floats.length && stage && !calm.matches) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.min(window.scrollY, stage.offsetHeight);
      floats.forEach((el) => {
        el.style.setProperty('--py', `${(-y * parseFloat(el.dataset.depth)).toFixed(1)}px`);
      });
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* Initial language: ?lang= first, then the choice saved on any S-PEAK sub-page */
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  let initialLang = 'vi';
  if (urlLang === 'en' || urlLang === 'vi') {
    initialLang = urlLang;
  } else {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === 'en') initialLang = 'en';
    } catch (_) {
      // default vi
    }
  }

  /* Carousel bài Facebook: nút ‹ ›, phím mũi tên, bộ đếm "3 / 16" */
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const track = root.querySelector('[data-carousel-track]');
    const slides = [...track.querySelectorAll('[data-slide]')];
    const count = root.querySelector('[data-carousel-count]');
    const prev = root.querySelector('[data-carousel-prev]');
    const next = root.querySelector('[data-carousel-next]');
    if (!track || !slides.length) return;
    const current = () => {
      const left = track.getBoundingClientRect().left;
      let best = 0, dist = Infinity;
      slides.forEach((sl, i) => {
        const d = Math.abs(sl.getBoundingClientRect().left - left);
        if (d < dist) { dist = d; best = i; }
      });
      return best;
    };
    const go = (i) => {
      const idx = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[idx].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
    };
    const update = () => {
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      const i = atEnd ? slides.length - 1 : current();
      if (count) count.textContent = (i + 1) + ' / ' + slides.length;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = atEnd;
    };
    prev && prev.addEventListener('click', () => go(current() - 1));
    next && next.addEventListener('click', () => go(current() + 1));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    });
    let t = null;
    track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(update, 80); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
  applyLanguage(initialLang, false);
  window.addEventListener('load', checkClamps);
})();
